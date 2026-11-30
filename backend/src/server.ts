import dotenv from "dotenv";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { createApp } from "./app";
import { closeDatabase, initializeDatabase } from "./config/mariadb";
import { initSettings } from "./config/settings";

export interface StartOptions {
  /** settings.json gibi kalıcı dosyaların tutulacağı klasör */
  dataDir: string;
  host?: string;
  /** 0 = boş bir port seç */
  port?: number;
  /** Derlenmiş frontend klasörü (verilirse Express onu da servis eder) */
  staticDir?: string;
  /** Okunacak .env dosyası (verilmezse çalışma klasöründeki .env) */
  envFile?: string;
}

export const startServer = async (opts: StartOptions) => {
  dotenv.config({ path: opts.envFile, quiet: true });

  initSettings(opts.dataDir);
  await initializeDatabase();

  const app = createApp({ staticDir: opts.staticDir });
  const host = opts.host ?? "127.0.0.1";

  const server = await new Promise<Server>((resolve, reject) => {
    const s = app.listen(opts.port ?? 0, host, (err?: Error) =>
      err ? reject(err) : resolve(s),
    );
    s.once("error", reject);
  });

  return {
    port: (server.address() as AddressInfo).port,
    close: async () => {
      await new Promise<void>((resolve) => server.close(() => resolve()));
      await closeDatabase();
    },
  };
};
