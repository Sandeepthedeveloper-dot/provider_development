// // utils/sqlDb.js
// const sql = require('mssql');

// const config = {
//   user: 'saadmin',
//   password: 'G8r!xN2#qP9$uL7@wT5',
//   database: 'n8naisqldb',
//   server: 'n8naisqlserver.database.windows.net',
//   port: 1433,
//   options: {
//     encrypt: true,
//     trustServerCertificate: false
//   }
// };

// let poolPromise = null;

// async function getPool() {
//   if (!poolPromise) {
//     poolPromise = sql.connect(config);
//   }
//   return poolPromise;
// }

// async function findCustomerByMemberId(memberID) {
//   try {
//     const pool = await getPool();
//     const result = await pool.request()
//       .input('memberID', sql.Int, memberID)
//       .query('SELECT * FROM HealthcareMembers WHERE MemberID = @memberID');

//     if (result.recordset.length === 0) return null;

//     const row = result.recordset[0];

//     // Map SQL result to your app format
//     return {
//       memberID: row.MemberID,
//       name: `${row.FirstName} ${row.LastName}`,
//       dob: row.DOB,
//       planId: row.PlanName,   // ✅ use PlanName as planId for RAG pipeline
//       address: row.FullAddress
//     };
//   } catch (err) {
//     console.error('❌ SQL Error:', err);
//     throw err;
//   }
// }

// module.exports = { getPool, findCustomerByMemberId };





// // utils/sqlDb.js
// const sql = require('mssql');
// require('dotenv').config();  // Load from .env

// const config = {
//   user: process.env.AZURE_SQL_USER,
//   password: process.env.AZURE_SQL_PASSWORD,
//   database: process.env.AZURE_SQL_DB,
//   server: process.env.AZURE_SQL_SERVER,
//   port: parseInt(process.env.AZURE_SQL_PORT, 10) || 1433,
//   options: {
//     encrypt: true,
//     trustServerCertificate: false
//   }
// };

// let poolPromise = null;

// async function getPool() {
//   if (!poolPromise) {
//     poolPromise = sql.connect(config);
//   }
//   return poolPromise;
// }

// async function findCustomerByMemberId(memberID) {
//   try {
//     const pool = await getPool();
//     const result = await pool.request()
//       .input('memberID', sql.Int, memberID)
//       .query('SELECT * FROM HealthcareMembers WHERE MemberID = @memberID');

//     if (result.recordset.length === 0) return null;

//     const row = result.recordset[0];

//     return {
//       memberID: row.MemberID,
//       name: `${row.FirstName} ${row.LastName}`,
//       dob: row.DOB,
//       planId: row.PlanName,  // ✅ Used as plan_id
//       address: row.FullAddress
//     };
//   } catch (err) {
//     console.error('❌ SQL Error:', err);
//     throw err;
//   }
// }

// module.exports = { getPool, findCustomerByMemberId };









// const sql = require("mssql");

// const config = {
//   user: process.env.SQL_USER,
//   password: process.env.SQL_PASSWORD,
//   server: process.env.SQL_SERVER,
//   port: Number(process.env.SQL_PORT ),
//   database: process.env.SQL_DATABASE,
//   options: {
//     encrypt: true, // Azure SQL requires this
//     trustServerCertificate: false
//   }
// };

// async function findCustomerByMemberId(memberId) {
//   try {
//     const pool = await sql.connect(config);
//     // const result = await pool.request()
//     //   .input("memberId", sql.VarChar, memberId)
//     //   .query(`
//     //     SELECT * FROM HealthcareMembers WHERE MemberID = @memberId
//     //   `);


//     const result = await pool.request()
//   .input("memberId", sql.VarChar, memberId)
//   .query(`
//     SELECT * 
//     FROM [dbo].[healthcare_members]
//     WHERE MemberID = @memberId
//   `);


//     if (result.recordset.length === 0) return null;

//     const row = result.recordset[0];

//     return {
//       name: `${row.FirstName} ${row.LastName}`,
//       dob: row.DOB,
//       address: row.FullAddress,
//       planId: row.PlanName
//     };
//   } catch (err) {
//     console.error("❌ SQL Error:", err);
//     throw err;
//   } finally {
//     await sql.close();
//   }
// }

// async function checkMemberEligibility(memberId, dob) {
//   const pool = await sql.connect(config);
//   const result = await pool.request()
//     .input("MemberID", sql.VarChar, memberId)
//     .input("DateOfBirth", sql.Date, dob)
//     .execute("sp_provider_member_eligiblity_check");
//   await sql.close();
//   return result.recordset;
// }

// async function checkProviderClaimStatus(tin, memberId, dob, dos = null) {
//   const pool = await sql.connect(config);
//   const req = pool.request()
//     .input("BillingProviderTIN", sql.VarChar, tin)
//     .input("MemberID", sql.VarChar, memberId)
//     .input("DateOfBirth", sql.Date, dob);
//   if (dos) req.input("DateOfService", sql.Date, dos);
//   const result = await req.execute("sp_provider_claims_status_check");
//   await sql.close();
//   return result.recordset;
// }





// module.exports = {
//   findCustomerByMemberId,
//   checkMemberEligibility,
//   checkProviderClaimStatus
// };



//  New_Schema_RAG_reteival_azure_SQL\utils\sqlDb.js


// const sql = require("mssql");

// const config = {
//   user: process.env.SQL_USER,
//   password: process.env.SQL_PASSWORD,
//   server: process.env.SQL_SERVER,
//   port: Number(process.env.SQL_PORT),
//   database: process.env.SQL_DATABASE,
//   options: {
//     encrypt: true, // Azure SQL requires this
//     trustServerCertificate: true,
//   },
// };

// // Utility to log queries in a structured way
// function logQuery(label, data) {
//   console.log(`\n📡 [${label}]`, JSON.stringify(data, null, 2));
// }

// async function logSqlContext(pool) {
//   const ctx = await pool.request().query(`
//     SELECT @@SERVERNAME AS server_name, DB_NAME() AS db_name, SUSER_SNAME() AS login_name
//   `);
//   console.log("🧭 SQL Context:", ctx.recordset[0]);
// }


// async function findCustomerByMemberId(memberId) {
//   console.log(`🔎 findCustomerByMemberId() called with MemberID=${memberId}`);
//   try {
//     const pool = await sql.connect(config);
//     logQuery("SQL Query", {
//       statement: "SELECT * FROM [dbo].[healthcare_members] WHERE MemberID=@memberId",
//       parameters: { memberId },
//     });

//     const result = await pool
//       .request()
//       .input("memberId", sql.VarChar, memberId)
//       .query(`SELECT * FROM [dbo].[healthcare_members] WHERE MemberID = @memberId`);

//     console.log(`✅ Query returned ${result.recordset.length} row(s)`);
//     if (result.recordset.length === 0) return null;

//     const row = result.recordset[0];
//     logQuery("SQL Row Result", row);

//     return {
//       name: `${row.FirstName} ${row.LastName}`,
//       dob: row.DOB,
//       address: row.FullAddress,
//       planId: row.PlanName,
//     };
//   } catch (err) {
//     console.error("❌ SQL Error in findCustomerByMemberId:", err);
//     throw err;
//   } finally {
//     await sql.close();
//   }
// }

// // async function checkMemberEligibility(memberId, dob) {
// //   console.log(`🔎 checkMemberEligibility() called with MemberID=${memberId}, DOB=${dob}`);
// //   try {
// //     const pool = await sql.connect(config);
// //     logQuery("Stored Procedure Call", {
// //       procedure: "sp_provider_member_eligiblity_check",
// //       parameters: { MemberID: memberId, DateOfBirth: dob },
// //     });

// //     // const result = await pool
// //     //   .request()
// //     //   .input("MemberID", sql.VarChar, memberId)
// //     //   .input("DateOfBirth", sql.Date, dob)
// //     //   .execute("sp_provider_member_eligiblity_check");



// // // OR if you want to be very strict and safe:
// // const [month, day, year] = dob.split("/");
// // const isoDob = new Date(`${year}-${month}-${day}`);

// // const result = await pool
// //   .request()
// //   .input("MemberID", sql.VarChar, memberId)
// //   .input("DateOfBirth", sql.Date, isoDob)
// //   .execute("sp_provider_member_eligiblity_check");


// //     console.log(`✅ Eligibility procedure returned ${result.recordset.length} row(s)`);
// //     logQuery("Eligibility Recordset", result.recordset);

// //     return result.recordset;
// //   } catch (err) {
// //     console.error("❌ SQL Error in checkMemberEligibility:", err);
// //     throw err;
// //   } finally {
// //     await sql.close();
// //   }
// // }

// async function checkMemberEligibility(memberId, dob) {
//   console.log(`🔎 checkMemberEligibility() called with MemberID=${memberId}, DOB=${dob}`);

//   try {
//     const pool = await sql.connect(config);

//     // ✅ Normalize the date to ISO format for SQL
//     const [month, day, year] = dob.split("/");
//     const isoDob = new Date(`${year}-${month}-${day}`);

//     if (isNaN(isoDob)) {
//       throw new Error(`❌ Invalid DOB format received: ${dob}`);
//     }

//     logQuery("Stored Procedure Call", {
//       procedure: "sp_provider_member_eligiblity_check",
//       parameters: { MemberID: memberId, DateOfBirth: isoDob.toISOString().split("T")[0] },
//     });

//     const result = await pool
//       .request()
//       .input("MemberID", sql.VarChar, memberId)
//       .input("DateOfBirth", sql.Date, isoDob)  // ✅ Proper Date object here
//       .execute("sp_provider_member_eligiblity_check");

//     console.log(`✅ Eligibility procedure returned ${result.recordset.length} row(s)`);
//     logQuery("Eligibility Recordset", result.recordset);

//     return result.recordset;
//   } catch (err) {
//     console.error("❌ SQL Error in checkMemberEligibility:", err);
//     throw err;
//   } finally {
//     await sql.close();
//   }
// }


// async function checkProviderClaimStatus(tin, memberId, dob, dos = null) {
//   console.log(
//     `🔎 checkProviderClaimStatus() called with TIN=${tin}, MemberID=${memberId}, DOB=${dob}, DOS=${dos || "N/A"}`
//   );

//   let pool;
//   try {
//     pool = await sql.connect(config);

//     const req = pool.request()
//       // 🔴 FIX: the proc expects @ProviderTIN, NOT @BillingProviderTIN
//       .input("ProviderTIN", sql.VarChar, tin)
//       .input("MemberID", sql.VarChar, memberId)
//       // .input("DateOfBirth", sql.VarChar, dob);
//       .input("DateOfBirth", sql.Date, new Date(dob + "T00:00:00"))


//     if (dos) req.input("DateOfService", sql.Date, dos);

//     console.log("📡 [Stored Procedure Call]", JSON.stringify({
//       procedure: "sp_provider_claims_status_check",
//       parameters: {
//         ProviderTIN: tin,
//         MemberID: memberId,
//         DateOfBirth: dob,
//         DateOfService: dos || null,
//       }
//     }, null, 2));

//     const result = await req.execute("sp_provider_claims_status_check");

//     console.log(`✅ Claim status procedure returned ${result.recordset.length} row(s)`);
//     console.log("📡 [Claim Status Recordset]", result.recordset);

//     return result.recordset;
//   } catch (err) {
//     console.error("❌ SQL Error in checkProviderClaimStatus:", err);
//     throw err;
//   } finally {
//     try { await sql.close(); } catch {}
//   }
// }



// module.exports = {
//   findCustomerByMemberId,
//   checkMemberEligibility,
//   checkProviderClaimStatus,
// };








// New_Schema_RAG_reteival_azure_SQL/utils/sqlDb.js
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

function logQuery(label, data) {
  console.log(`\n📡 [${label}]`, JSON.stringify(data, null, 2));
}

// ✅ Robust DOB normalizer -> always return a Date in UTC (no TZ drift)
function normalizeDob(dob) {
  if (dob instanceof Date && !isNaN(dob)) {
    // convert to UTC midnight
    return new Date(Date.UTC(dob.getFullYear(), dob.getMonth(), dob.getDate()));
  }

  const s = String(dob || "").trim();
  let m;

  // YYYY-MM-DD
  m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) {
    const [, y, mo, d] = m.map(Number);
    return new Date(Date.UTC(y, mo - 1, d));
  }

  // MM/DD/YYYY
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    const [, mo, d, y] = m.map(Number);
    return new Date(Date.UTC(y, mo - 1, d));
  }

  // Natural language (e.g., "July 31 1963")
  const parsed = new Date(s);
  if (!isNaN(parsed)) {
    return new Date(Date.UTC(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()));
  }

  throw new Error(`Invalid DOB format: ${dob}`);
}

function isoDateOnly(date) {
  if (!(date instanceof Date) || isNaN(date)) return null;
  return date.toISOString().slice(0, 10);
}

async function findCustomerByMemberId(memberId) {
  console.log(`🔎 findCustomerByMemberId() called with MemberID=${memberId}`);
  try {
    const pool = await sql.connect(config);
    logQuery("SQL Query", {
      statement: "SELECT * FROM [dbo].[healthcare_members] WHERE MemberID=@memberId",
      parameters: { memberId },
    });

    const result = await pool
      .request()
      .input("memberId", sql.VarChar, memberId)
      .query(`SELECT * FROM [dbo].[healthcare_members] WHERE MemberID = @memberId`);

    console.log(`✅ Query returned ${result.recordset.length} row(s)`);
    if (result.recordset.length === 0) return null;

    const row = result.recordset[0];
    logQuery("SQL Row Result", row);

    return {
      name: `${row.FirstName} ${row.LastName}`,
      dob: row.DOB,
      address: row.FullAddress,
      planId: row.PlanName,
    };
  } catch (err) {
    console.error("❌ SQL Error in findCustomerByMemberId:", err);
    throw err;
  } finally {
    await sql.close();
  }
}

async function checkMemberEligibility(memberId, dob) {
  console.log(`🔎 checkMemberEligibility() called with MemberID=${memberId}, DOB=${dob}`);
  try {
    const pool = await sql.connect(config);

    const dobDate = normalizeDob(dob);        // ✅ robust parsing
    const dobIso = isoDateOnly(dobDate);

    logQuery("Stored Procedure Call", {
      procedure: "sp_provider_member_eligiblity_check",
      parameters: { MemberID: memberId, DateOfBirth: dobIso },
    });

    const result = await pool
      .request()
      .input("MemberID", sql.VarChar, memberId)
      .input("DateOfBirth", sql.Date, dobDate) // ✅ pass a Date object
      .execute("sp_provider_member_eligiblity_check");

    console.log(`✅ Eligibility procedure returned ${result.recordset.length} row(s)`);
    logQuery("Eligibility Recordset", result.recordset);

    return result.recordset;
  } catch (err) {
    console.error("❌ SQL Error in checkMemberEligibility:", err);
    throw err;
  } finally {
    await sql.close();
  }
}

async function checkProviderClaimStatus(tin, memberId, dob, dos = null) {
  console.log(
    `🔎 checkProviderClaimStatus() called with TIN=${tin}, MemberID=${memberId}, DOB=${dob}, DOS=${dos || "N/A"}`
  );

  let pool;
  try {
    pool = await sql.connect(config);

    const dobDate = normalizeDob(dob);          // ✅ reuse robust parsing
    const dosDate = dos ? normalizeDob(dos) : null;

    const req = pool
      .request()
      // NOTE: your proc expects @ProviderTIN
      .input("ProviderTIN", sql.VarChar, tin)
      .input("MemberID", sql.VarChar, memberId)
      .input("DateOfBirth", sql.Date, dobDate);

    if (dosDate) req.input("DateOfService", sql.Date, dosDate);

    logQuery("Stored Procedure Call", {
      procedure: "sp_provider_claims_status_check",
      parameters: {
        ProviderTIN: tin,
        MemberID: memberId,
        DateOfBirth: isoDateOnly(dobDate),
        DateOfService: dosDate ? isoDateOnly(dosDate) : null,
      },
    });

    const result = await req.execute("sp_provider_claims_status_check");

    console.log(`✅ Claim status procedure returned ${result.recordset.length} row(s)`);
    logQuery("Claim Status Recordset", result.recordset);

    return result.recordset;
  } catch (err) {
    console.error("❌ SQL Error in checkProviderClaimStatus:", err);
    throw err;
  } finally {
    try { await sql.close(); } catch {}
  }
}

module.exports = {
  findCustomerByMemberId,
  checkMemberEligibility,
  checkProviderClaimStatus,
};
