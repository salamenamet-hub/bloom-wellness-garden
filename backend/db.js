const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "gateway01.ap-northeast-1.prod.aws.tidbcloud.com",
  port: 4000,
  user: "4NRuwey2egQUjjY.root",
  password: "mBHJw4AIGJKOAM8K",
  database: "bloom_db"
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
    return;
  }

  console.log("Bloom database connected successfully! 🌸");
});

module.exports = db;
