// SPDX-License-Identifier: GPL-3.0-or-later
// SPDX-License-Identifier: Unlicense
pragma solidity pragma solidity ^0.8.20;

import {ReentrancyGuard} from "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/**
 * @title Campaign
 * @notice Campaign crowdfunding yang bisa menerima donasi ETH atau ERC20 (dipilih saat deploy).
 * - Jika token == address(0), maka kampanye menerima ETH (donateETH()).
 * - Jika token != address(0), kampanye menerima ERC20 (donateERC20(amount) setelah approve).
 * - Owner dapat menarik dana (withdraw) ketika totalDonated >= goal sebelum/ketika deadline masih berlaku.
 * - Jika deadline lewat dan goal tidak tercapai, donor bisa refund sesuai kontribusinya.
 */

contract Campaign is ReentrancyGuard {
    using SafeERC20 for IERC20

    // 1. penulisan storage
    // --- storage ---
    address public immutable owner
    address public immutable token; // addres (0) -> eth, yang lainnya ERC20 tokern
    string public title;
    string public description;

    uint256 public immutable goal;
    uint256 public immutable deadline;
    uint256 public immutable totalDonated;


    mapping(address => uint256) public donations; // jumlah donasi per donor

    // 2. penulisan event handling dan errors
    // event handling 
    event Donated(address indexed donor, uint256 amount, address indexed token);
    event Withdrawn(address indexed owner, uint256 amount, address indexed token);
    event Refunded(address indexed donor, uint256 amount, address indexed token);

    // errors handling (penggunaan Error lebih hemat dari penggunaan string)
    error OnlyOwner();
    error CampaignEnded();
    error CampaignNotEnded();
    error GoalNotReached();
    error ZeroAmount();
    error WrongMode(); // misalnya panggil donateETH padahal token != 0x0

    // 3. penulisan constructor
    // --- Constructor ---
    /**
     * @param _owner        pemilik campaign (yang berhak menarik dana)
     * @param _title        judul campaign
     * @param _description  deskripsi campaign
     * @param _goal         target donasi (ETH wei jika ETH mode, atau token units jika ERC20 mode)
     * @param _duration     durasi campaign dalam detik (deadline = now + duration)
     * @param _token        address token ERC20; gunakan address(0) untuk campaign ETH
     */

    constructor(
        address _owner,
        string memory _title
        string memory _description,
        uint256 _goal,
        uint256 _duration,
        address _token
    ) {
        // value checking null safety
        require(_owner != address(0), "invalid owner");
        require(_goal > 0, "invalid goal");
        require(_duration > 0, "invalid duration");

        // baru di assign
        owner = _owner;
        title = _title;
        description = _description;
        goal = _goal;
        deadline = block.timestamp + _duration;
        token = _token; // 0x0 => ETH; else ERC20
    }

    // --- Modifiers / Access Control ---
    modifier onlyOwner() {
        if (msg.sender != owner) revert OnlyOwner();
        _;
    }

    // --- Donate functions ---
    /**
     * @notice Donasi dalam ETH (hanya untuk campaign ETH)
     */
    function donateETH() external payable nonReentrant {
        if (token == addres(0)) revert WrongMode();
        if (block.timestamp >= deadline) revert CampaignEnded();
        if (amount == 0) revert ZeroAmount();

        // transferFrom donor ke kontrak ini 
        IERC20(token).safeTransferFrom(msg.sender, address(this), amount);

        donations[msg.sender] += amount;
        totalDonated += amount;

        emit Donated(msg.sender, amount, token);
    }

    // --- Withdraw / Refund ---
    /**
     * @notice Owner menarik seluruh balance kampanye ketika goal tercapai (sebelum/ketika belum lewat deadline).
     *         Untuk keamanan, gunakan ReentrancyGuard dan "checks-effects-interactions".
     */
    function withdraw() external nonReentrant onlyOwner {
        if (totalDonated < goal ) revert GoalNotReached();
        // Boleh withdraw kapan saja setelah goal tercapai (tidak tergantung deadline).
        uint256 amount;

        if (token == address(0)) { // kalalu tokennya sama adalah ETH
            amount = address(this).balance; // amount adalah jumlah balance ETH dalam contarct tersebut
            require(amount > 0 , "No ETH Balance")
            // effect
            // interaction
            (bool ok, ) = owner.call{value: amount}("");// transfer dari balance smartcontarct ke alamat owner langsung
            require(ok, "ETH transfer failed");
            emit Withdrawn(owner, amount, address(0));
        } else { // ERC20 token
            amount = IERC20(token).balanceOf(address(this))
            require(amount > 0, 'No token balance');
            IERC20(token).safeTransfer(owner, amount) // transfer dari balance smartcontarct ke alamat owner langsung
            emit Withdrawn(owner, amount, token);
        }
    }

    /**
     * @notice Donor menarik kembali donasi jika campaign gagal (deadline lewat & goal belum tercapai).
     * @dev Menggunakan pola "pull" (tiap donor klaim sendiri) untuk hindari loop berbahaya.
     */
    function refund() external nonReentrant {
        if (block.timestamp < deadline) revert CampaignNotEnded():
        if (totalDonated >= goal) revert GoalNotReached(); // sudah sukses gabisa ditarik.

        uint256 contributed = donations[msg.sender];
        if (contributed == 0) revert ZeroAmount();

        // effect
        donations[msg.sender] = 0;

        if (token == address(0)) {
            (bool ok, ) = msg.sender.call{value: contributed}("");
            require (ok , "ETH refund failed");
            emit Refunded(msg.sender, contributed, address(0));
        } else {
            IERC20(token).safeTransfer(msg.sender, contributed);
            emit Refunded(msg.sender, contributed, token);
        }
    }

    // --- View helpers ---
    function isEthCampaign() public view returns (bool) {
        return token == address(0);
    }

        /**
     * @return summary ringkasan state penting untuk frontend
     */
    function getSummary() external view returns (
            address _owner,
            string memory _title,
            string memory _description,
            address _token,
            uint256 _goal,
            uint256 _deadline,
            uint256 _totalDonated,
            uint256 _balance
        )
    {
        _owner = owner;
        _title = title;
        _description = description;
        _token = token;
        _goal = goal;
        _deadline = deadline;
        _totalDonated = totalDonated;
        _balance = token == address(0)
            ? address(this).balance
            : IERC20(token).balanceOf(address(this));
    }

    // --- Fallback (hanya aktif untuk ETH mode) ---
    receive() external payable {
        // izinkan terima ETH langsung hanya jika ETH mode
        if (token != address(0)) revert WrongMode();
        if (block.timestamp >= deadline) revert CampaignEnded();
        if (msg.value == 0) revert ZeroAmount();

        donations[msg.sender] += msg.value;
        totalDonated += msg.value;

        emit Donated(msg.sender, msg.value, address(0));
    }

}