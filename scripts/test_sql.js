// // C:\p1_p2_p3\p1_p2_p3\scripts\read_sql.js

// /**
//  * ✅ Detailed MSSQL Reader Script
//  * -------------------------------------
//  * - Connects to your SQL Server
//  * - Lists all tables in the database
//  * - Reads data from a specific table
//  * - Closes the connection gracefully
//  */

// require("dotenv").config();
// const sql = require("mssql");

// // ✅ 1. SQL connection config (use .env variables or hardcode them)
// const config = {
//   server: process.env.SQL_SERVER ,
//   database: process.env.SQL_DATABASE ,
//   user: process.env.SQL_USER ,
//   password: process.env.SQL_PASSWORD ,
//   port: parseInt(process.env.SQL_PORT) || 1433,
//   options: {
//     encrypt: true,               // Needed for Azure / internal secure servers
//     trustServerCertificate: true // Set true for internal/self-signed certs
//   }
// };

// async function readDatabase() {
//   try {
//     console.log("🔌 Connecting to SQL Server...");
//     const pool = await sql.connect(config);
//     console.log("✅ Connected successfully!");

//     // ✅ 2. List all tables in this database
//     console.log("\n📊 Listing all tables in the database...");
//     const tablesResult = await pool.request().query(`
//       SELECT TABLE_SCHEMA, TABLE_NAME
//       FROM INFORMATION_SCHEMA.TABLES
//       WHERE TABLE_TYPE = 'BASE TABLE'
//       ORDER BY TABLE_SCHEMA, TABLE_NAME;
//     `);
//     console.table(tablesResult.recordset);

//     // ✅ 3. OPTIONAL: Choose a table and read data from it
//     // Replace 'YourTableName' below with one of the tables you see printed above
//     const tableName = "salesforce_config"; // 👈 UPDATE this

//     console.log(`\n📥 Reading top 10 rows from [${tableName}]...`);
//     const dataResult = await pool.request().query(`
//       SELECT TOP 10 *
//       FROM [${tableName}]
//     `);

//     if (dataResult.recordset.length === 0) {
//       console.log("⚠️ No rows found in this table.");
//     } else {
//       console.table(dataResult.recordset);
//     }

//     // ✅ 4. Close the connection
//     await pool.close();
//     console.log("\n🔌 Connection closed. ✅ Done!");

//   } catch (err) {
//     console.error("❌ Error:", err.message);
//     console.error(err);
//   }
// }

// readDatabase();


// scripts/debug_sp.js
require("dotenv").config();
const sql = require("mssql");

const config = {
  server: process.env.SQL_SERVER,
  database: process.env.SQL_DATABASE,
  user: process.env.SQL_USER,
  password: process.env.SQL_PASSWORD,
  port: parseInt(process.env.SQL_PORT) || 1433,
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
};

async function testSP() {
  try {
    console.log("🔌 Connecting to SQL...");
    const pool = await sql.connect(config);

    const testCases = [
      { memberId: "DC1234", dob: "1988-05-19" },
      { memberId: "AB5678", dob: "1992-03-10" },
      { memberId: "XY9999", dob: "1975-11-25" },
      { memberId: "ZZ0000", dob: "2000-01-01" }, // not found
    ];

    for (const test of testCases) {
      console.log("\n📡 Running eligibility check:", test);
      const result = await pool
        .request()
        .input("MemberID", sql.VarChar, test.memberId)
        .input("DateOfBirth", sql.Date, test.dob)
        .execute("sp_provider_member_eligiblity_check");

      console.log("📊 Raw Result:", result.recordset);
    }

    // ✅ Now test claim status
    const claimCases = [
      { tin: "123456789", memberId: "DC1234", dob: "1988-05-19" },
      { tin: "987654321", memberId: "AB5678", dob: "1992-03-10" },
      { tin: "555555555", memberId: "XY9999", dob: "1975-11-25" },
      { tin: "111111111", memberId: "ZZ0000", dob: "2000-01-01" }, // not found
    ];

    for (const test of claimCases) {
      console.log("\n📡 Running claim status check:", test);
      const result = await pool
        .request()
        .input("BillingProviderTIN", sql.VarChar, test.tin)
        .input("MemberID", sql.VarChar, test.memberId)
        .input("DateOfBirth", sql.Date, test.dob)
        .execute("sp_provider_claims_status_check");

      console.log("📊 Raw Result:", result.recordset);
    }

    await pool.close();
    console.log("\n✅ Done");
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

testSP();
