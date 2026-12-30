import { loadEnvFile } from "node:process";
import path from 'node:path';

const envPath = path.resolve(import.meta.dirname, '..', '..', '.env');
loadEnvFile(envPath);

interface Config {
    dmApiBase: string;
    apiKey: string;
}

const config: Config = {
    dmApiBase: process.env.DM_API_BASE || "TBD",
    apiKey: process.env.API_KEY || "TBD"
}

export default config;