import { Connection, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";
import { readFileSync } from "fs";

const raw = JSON.parse(readFileSync("./wallet.json", "utf-8"));
const pubkey = new PublicKey(
  // derive pubkey from secret — UMI does this internally
  // easier: just read address from the previous generate step output
  process.argv[2]  // pass address as CLI arg
);

const conn = new Connection("https://api.mainnet-beta.solana.com");
const balance = await conn.getBalance(pubkey);
console.log(`Balance: ${balance / LAMPORTS_PER_SOL} SOL`);
