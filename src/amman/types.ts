import { TransactionSignature } from "@trezoa/web3.js";

export type TransactionSignatureWithBlock = {
  block: number;
  signature: TransactionSignature;
};
