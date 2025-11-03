// Campaign factory contract
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "./Campaign.sol";

contract CampaignFactory {
    address[] public allCampaigns;

    // buat notifikasi handler untuk pembuatan camapign jika berhasil
    event CampaignCreated(address indexed campaign, address indexed owner);

    function createCampaign(
        string memory title,
        string memory description,
        uint256 goal,
        uint256 duration
    )  external {
        // assign ke dalam instance campaign
        Campaign newCampaign = new Campaign(
            msg.sender,
            title,
            description,
            goal,
            duration
        );

        // registry - simpan alamat
        allCampaigns.push(address(newCampaign));

        // kirim notif bahwa campaign telah di buat
        emit CampaignCreated(address(newCampaign), msg.sender);

    }
}