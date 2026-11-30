const bcrypt = require("bcrypt");
bcrypt.hash(process.argv[2], 12).then(console.log);
