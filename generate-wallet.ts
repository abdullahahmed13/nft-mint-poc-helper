import { generateSigner } from "@metaplex-foundation/umi";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";
import { writeFileSync } from "fs";

const umi = createUmi("https://api.mainnet-beta.solana.com").use(mplTokenMetadata());

const signer = generateSigner(umi);

// Save as array of numbers (same format as Solana CLI wallet.json)
const secretBytes = Array.from(signer.secretKey);
writeFileSync("./wallet.json", JSON.stringify(secretBytes));

console.log("✅ Wallet generated");
console.log("Address:", signer.publicKey);
console.log("Saved to wallet.json");
console.log("\nFund this address with ~0.02 SOL before minting");
