
// C:\p1_p2_p3\p1_p2_p3\server.js
require('dotenv').config(); // Load .env FIRST

const express = require('express');



// ✅ Make sure these match your actual file names exactly:
const providerEligibility = require("./routes/provider_Eligibility");
const providerClaimStatus = require("./routes/provider_ClaimStatus");

const app = express();
const PORT = process.env.PORT ;


console.log('🚪 PORT =', PORT);

// ✅ Middleware
app.use(express.json());

// ✅ Mount routes

app.use('/provider-eligibility', providerEligibility);
app.use('/provider-claim-status', providerClaimStatus);

// ✅ Root health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "✅ API server is running" });
});

// ✅ Add console logs for debugging
console.log("📡 provider-eligibility route mounted at /provider-eligibility");
console.log("📡 provider-claim-status route mounted at /provider-claim-status");



app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});