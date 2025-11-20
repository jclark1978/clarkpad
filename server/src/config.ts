import dotenv from "dotenv";
import path from "node:path";

dotenv.config();

const DEFAULT_PORT = 5175;
const DEFAULT_VAULT = path.resolve(process.cwd(), "vault");

export const config = {
  port: Number(process.env.CLARKPAD_PORT || DEFAULT_PORT),
  vaultRoot: process.env.CLARKPAD_VAULT_ROOT
    ? path.resolve(process.env.CLARKPAD_VAULT_ROOT)
    : DEFAULT_VAULT
};

