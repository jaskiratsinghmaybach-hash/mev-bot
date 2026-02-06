const getQuote = require("../utils/jupiterQuote");
const pools = require("../pools/pools");

module.exports = async function runRoute(routeConfig) {
  const startTime = Date.now();

  // Route header (always visible)
  console.log(
    `[ROUTE] ${routeConfig.routeId} | ${routeConfig.path.join(" → ")}`
  );

  // Starting capital for this route
  let amount = routeConfig.startAmount;

  // Get pool definition
  const pool = pools[routeConfig.pool];
  if (!pool) {
    console.log("  ❌ Pool not found");
    return null;
  }

  // Walk through the path hop-by-hop
  for (let i = 0; i < routeConfig.path.length - 1; i++) {
    const fromToken = routeConfig.path[i];
    const toToken = routeConfig.path[i + 1];

    // Safety checks
    if (!pool.mints[fromToken] || !pool.mints[toToken]) {
      console.log(`  ❌ Mint missing for ${fromToken} → ${toToken}`);
      return null;
    }

    // Get real Jupiter quote
    const quote = await getQuote({
      inputMint: pool.mints[fromToken],
      outputMint: pool.mints[toToken],
      amount: Math.floor(amount),
    });

    if (!quote || !quote.outAmount) {
      console.log("❌ Quote failed");
      
      return {
        routeId: routeConfig.routeId,
        failed: true,
        profit: 0,
        latency: Date.now() - startTime
      };
    }

    // Update amount for next hop
    amount = Number(quote.outAmount);

    console.log(
      `  hop ${i + 1}: ${fromToken} → ${toToken} | out: ${amount}`
    );
  }

  // Final calculations
  const latency = Date.now() - startTime;
  const profit = amount - routeConfig.startAmount;

  // OPTION B: print only profitable routes
  if (profit > 0) {
    console.log(
      `  💰 PROFIT → +${profit.toFixed(4)} | latency: ${latency}ms`
    );
  }

  // Return structured result (used later by gate / executor)
  return {
    routeId: routeConfig.routeId,
    failed: false,
    profit,
    latency
  };
};