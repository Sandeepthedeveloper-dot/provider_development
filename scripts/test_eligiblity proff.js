// C:\p1_p2_p3\p1_p2_p3\scripts\test_eligibility_proc.js

require("dotenv").config();
const sql = require("mssql");

const config = {
  user: process.env.SQL_USER,
  password: process.env.SQL_PASSWORD,
  server: process.env.SQL_SERVER,
  port: Number(process.env.SQL_PORT),
  database: process.env.SQL_DATABASE,
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
};

async function testEligibility(memberId, dob) {
  console.log(`\n📡 Running eligibility check for MemberID=${memberId}, DOB=${dob}`);

  try {
    const pool = await sql.connect(config);

    // ✅ Use VarChar to see if date parsing is the problem
    const result = await pool
      .request()
      .input("MemberID", sql.VarChar, memberId)
      .input("DateOfBirth", sql.VarChar, dob)  // 👈 NOTE: testing VarChar
      .execute("sp_provider_member_eligiblity_check");

    console.log("📊 Raw Result:", result.recordset);
    console.table(result.recordset);

    await pool.close();
  } catch (err) {
    console.error("❌ SQL Error:", err);
  } finally {
    try {
      await sql.close();
    } catch {}
  }
}

async function run() {
  console.log("🔌 Connecting to SQL...");

  await testEligibility("IIS090551", "07/31/1963"); // ✅ Active
  await testEligibility("IIS090551", "07/22/1963"); // ❌ Inactive
  await testEligibility("681101816", "04/11/1985"); // ❌ Inactive
  await testEligibility("681252398", "09/30/1969"); // ✅ Active
  await testEligibility("681252398", "07/31/1963"); // ❌ Inactive
}

run();
