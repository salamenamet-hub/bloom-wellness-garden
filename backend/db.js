const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "gateway01.ap-northeast-1.prod.aws.tidbcloud.com",
  port: 4000,
  user: "4NRuwey2egQUjjY.root",
  password: "mBHJw4AIGJKOAM8K",
  database: "bloom_db"
  
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 4000,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    minVersion: "TLSv1.2"
  }
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
    return;
  }

  console.log("Bloom cloud database connected securely! 🌸");
});

module.exports = db;

});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
    return;
  }

  console.log("Bloom database connected successfully! 🌸");
});

module.exports = db;
