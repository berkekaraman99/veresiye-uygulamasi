import mariadb, { type Pool, type QueryOptions } from "mariadb";
import {
  createTableCustomers,
  createTableReceipts,
  createCustomerIndex,
  createReceiptIndexOne,
  createReceiptIndexTwo,
} from "../constants/database_create_schemas";

let pool: Pool | undefined;

const getPool = () => {
  if (!pool) {
    throw new Error(
      "Veritabanı henüz başlatılmadı (initializeDatabase çağrılmadı)",
    );
  }
  return pool;
};

// Repository'ler `db.query(...)` kullanmaya aynen devam eder.
// Havuz import sırasında değil, ayarlar yüklendikten sonra oluşturulur.
export const db = {
  query: <T = any>(sql: string | QueryOptions, values?: any): Promise<T> =>
    getPool().query(sql, values),
};

const requireEnv = (key: string) => {
  const value = process.env[key];
  if (!value)
    throw new Error(`Eksik ayar: ${key} (.env dosyasını kontrol edin)`);
  return value;
};

export const initializeDatabase = async () => {
  // HOST/USER/PASSWORD yerine DB_ öneki: USER gibi isimler işletim sisteminin
  // kendi ortam değişkenleriyle çakışır ve .env'deki değer yok sayılır.
  const base = {
    host: requireEnv("DB_HOST"),
    port: Number(process.env.DB_PORT ?? 3306),
    user: requireEnv("DB_USER"),
    password: requireEnv("DB_PASSWORD"),
  };
  const database = requireEnv("DB_NAME");
  if (!/^[A-Za-z0-9_]+$/.test(database)) {
    throw new Error("DB_NAME yalnızca harf, rakam ve alt çizgi içerebilir");
  }

  // 1) Veritabanı yoksa oluştur (yetki yoksa atlanır, bağlanırken net hata alınır)
  try {
    const admin = await mariadb.createConnection(base);
    try {
      await admin.query(`CREATE DATABASE IF NOT EXISTS \`${database}\``);
    } finally {
      await admin.end();
    }
  } catch (err) {
    console.warn("Veritabanı oluşturma adımı atlandı:", (err as Error).message);
  }

  // 2) Havuzu kur ve tabloları oluştur
  pool = mariadb.createPool({
    ...base,
    database,
    connectionLimit: 5,
    multipleStatements: false,
    bigIntAsNumber: true,
    decimalAsNumber: true,
  });

  const conn = await pool.getConnection(); // MariaDB'ye ulaşılamıyorsa burada hata verir
  try {
    await conn.query(createTableCustomers);
    await conn.query(createTableReceipts);
    await conn.query(createCustomerIndex);
    await conn.query(createReceiptIndexOne);
    await conn.query(createReceiptIndexTwo);
  } finally {
    conn.release();
  }
};

export const closeDatabase = async () => {
  await pool?.end();
  pool = undefined;
};
