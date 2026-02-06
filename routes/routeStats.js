const stats = {};

function initRoute(routeId) {
  if (!stats[routeId]) {
    stats[routeId] = {
      attempts: 0,
      success: 0,
      failed: 0,
      totalProfit: 0,
      bestProfit: -Infinity,
      worstProfit: Infinity,
      avgLatency: 0
    };
  }
}

function record(route) {
  initRoute(route.routeId);

  const s = stats[route.routeId];
  s.attempts++;

  if (route.failed) {
    s.failed++;
    return;
  }

  s.success++;
  s.totalProfit += route.profit;
  s.bestProfit = Math.max(s.bestProfit, route.profit);
  s.worstProfit = Math.min(s.worstProfit, route.profit);
  s.avgLatency =
    (s.avgLatency * (s.success - 1) + route.latency) / s.success;
}

function snapshot() {
  return JSON.parse(JSON.stringify(stats));
}

module.exports = {
  record,
  snapshot
};