import { num } from "./utils.ts";

export const NODE_ENV = process.env["NODE_ENV"] || "development";

export const HOST = process.env["HOST"] || "http://localhost:3000";

export const BIND_ADDRESS = process.env["BIND_ADDRESS"] || "127.0.0.1";

export const PORT = num(process.env["PORT"] || "3000");

export const HMR_PORT = num(process.env["HMR_PORT"] || "24678");

export const ASSET_HOST = process.env["ASSET_HOST"] || "/";

export const DB_URL = process.env["DB_URL"] || "file:libsql/local.db";

export const DB_TOKEN = process.env["DB_TOKEN"];

export const REDIS_URL = process.env["REDIS_URL"] || "redis://localhost:6379";

export const MQ_CONCURRENCY = num(process.env["MQ_CONCURRENCY"] || "5");

export const MQ_PREFIX = process.env["MQ_PREFIX"] || "bull";

export const RESEND_API_KEY = process.env["RESEND_API_KEY"];

export const MAIL_FROM = process.env["MAIL_FROM"] || "dev@localhost";
