const axios = require("axios");
const https = require("https");

const agent = new https.Agent({
  rejectUnauthorized: false,
});

const JUPITER_IP_URL = "https://142.251.43.174/v6/quote";

module.exports = async function getQuote({
  inputMint,
  outputMint,
  amount,
  slippageBps = 50,
}) {
  try {
    const res = await axios.get(JUPITER_IP_URL, {
      params: {
        inputMint,
        outputMint,
        amount: Math.floor(amount),
        slippageBps,
      },
      headers: {
        Host: "quote-api.jup.ag",
      },
      httpsAgent: agent,
      timeout: 5000,
    });

    return res.data?.data?.[0] || null;
  } catch (err) {
    return null;
  }
};