// di dalam Home component (client component)
import { useEffect, useState } from "react";
import { erc20Contract } from "../app/lib/contarcts.js";

const [tokenName, setTokenName] = useState<string>();

useEffect(() => {
  const run = async () => {
    try {
      const c = erc20Contract("0xYourTokenAddress");
      const n = await c.read.name();
      setTokenName(n);
    } catch {}
  };
  run();
}, []);
