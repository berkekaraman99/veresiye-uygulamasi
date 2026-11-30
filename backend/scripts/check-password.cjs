require("dotenv").config();
const bcrypt = require("bcrypt");

const password = process.argv[2];
const hash = process.env.APP_PASSWORD_HASH;

if (!hash) {
  console.log(".env'den APP_PASSWORD_HASH okunamadı");
  process.exit(1);
}

console.log("Hash uzunluğu:", hash.length, "(60 olmalı)");
console.log("Hash başlangıcı:", hash.slice(0, 7), "($2b$12$ olmalı)");
bcrypt.compare(password, hash).then((ok) => console.log("Eşleşme:", ok));
