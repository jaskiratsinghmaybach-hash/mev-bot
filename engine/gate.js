const config = require("../config/config");

module.exports = function gate(route) {
  // 🚨 HARD GUARD (MOST IMPORTANT LINE)
  if (!route) return false;

  if (route.latency > config.MAX_LATENCY_MS) return false;
  if (route.worstProfit < config.MIN_PROFIT_USD) return false;

  return true;
};