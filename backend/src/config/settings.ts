import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";

// Uygulamanın kendi ayarları (parola hash'i ve JWT anahtarı).
// .env yerine kullanıcı verisi klasöründe tutulur: kurulu bir uygulamada .env düzenlenmez.

interface Settings {
  passwordHash?: string;
  jwtSecret: string;
}

let filePath = "";
let settings: Settings | undefined;

const save = () => {
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(settings, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, filePath); // yarım yazılmış dosya kalmasın
};

export const initSettings = (dataDir: string) => {
  fs.mkdirSync(dataDir, { recursive: true });
  filePath = path.join(dataDir, "settings.json");

  if (fs.existsSync(filePath)) {
    settings = JSON.parse(fs.readFileSync(filePath, "utf8")) as Settings;
  } else {
    settings = { jwtSecret: randomBytes(48).toString("hex") };
    save();
  }

  // Eski .env tabanlı kurulumdan geçiş: mevcut parolanız korunur.
  if (!settings.passwordHash && process.env.APP_PASSWORD_HASH) {
    settings.passwordHash = process.env.APP_PASSWORD_HASH;
    save();
  }
};

const current = (): Settings => {
  if (!settings)
    throw new Error("Ayarlar yüklenmedi (initSettings çağrılmadı)");
  return settings;
};

export const isPasswordSet = () => !!current().passwordHash;
export const getPasswordHash = () => current().passwordHash;
export const getJwtSecret = () => current().jwtSecret;

export const setPasswordHash = (hash: string) => {
  current().passwordHash = hash;
  save();
};
