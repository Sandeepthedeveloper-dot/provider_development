




// New_Schema_RAG_reteival_azure_SQL/routes/provider_Eligibility.js
const express = require("express");
const { checkMemberEligibility } = require("../utils/sqlDb");
const router = express.Router();

function isoOnly(v) {
  if (!v) return null;
  const d = (v instanceof Date) ? v : new Date(v);
  return isNaN(d) ? null : d.toISOString().slice(0, 10);
}

router.get("/", (req, res) => {
  res.json({ status: "ok", message: "✅ provider-claim-status endpoint is live FOR NEW SQL dto connection " });
});


router.post("/", async (req, res) => {
  console.log("📥 Incoming provider-eligibility request:");
  console.log("📥 Headers:", req.headers);
  console.log("📥 Raw Body:", JSON.stringify(req.body, null, 2));

  try {
    let member_id, dob;
    let toolCallId = "no-id";

    if (req.body?.member_id && req.body?.dob) {
      member_id = req.body.member_id;
      dob = req.body.dob;
    } else if (req.body?.message?.toolCalls?.[0]?.function?.arguments) {
      const args = req.body.message.toolCalls[0].function.arguments;
      toolCallId = req.body.message.toolCalls[0].id || "no-id";
      const parsed = typeof args === "string" ? JSON.parse(args) : args;
      member_id = parsed.member_id;
      dob = parsed.dob;
      console.log("🛠️ Extracted from toolCalls:", { member_id, dob });
    }

    if (!member_id || !dob) {
      console.warn("⚠️ Missing required fields:", { member_id, dob });
      const payload = {
        status: "ERROR",
        message: "Member ID and Date of Birth are required."
      };
      return res.status(200).json(
        toolCallId === "no-id" ? payload : { results: [{ toolCallId, result: payload }] }
      );
    }

    const rows = await checkMemberEligibility(member_id, dob);
    console.log("📊 Raw SQL rows:", rows);
    console.log(`📊 SQL returned count=${rows?.length ?? 0}`);

    if (!Array.isArray(rows) || rows.length === 0 || String(rows[0].Status).toLowerCase() === "not found") {
      const payload = {
        status: "NOT_FOUND",
        message: "The member was not found. Please confirm the details."
      };
      return res.status(200).json(
        toolCallId === "no-id" ? payload : { results: [{ toolCallId, result: payload }] }
      );
    }

    const row = rows[0];
    const effective = isoOnly(row.EffectiveDate) || "N/A";
    const expiration = isoOnly(row.ExpirationDate) || "N/A";
    const plan = row.PlanName ?? "N/A";

    const payload = {
      status: "FOUND",
      message: `Member is eligible from ${effective} to ${expiration} with plan ${plan}`,
      effective_date: isoOnly(row.EffectiveDate),
      expiration_date: isoOnly(row.ExpirationDate),
      plan_name: row.PlanName ?? null
    };

    console.log("📤 Sending response to Vapi:", payload);
    return res.status(200).json(
      toolCallId === "no-id" ? payload : { results: [{ toolCallId, result: payload }] }
    );

  } catch (err) {
    console.error("❌ Eligibility check error:", err);
    const payload = { status: "ERROR", message: "Internal server error" };
    return res.status(500).json({ results: [{ toolCallId: "no-id", result: payload }] });
  }
});

module.exports = router;
