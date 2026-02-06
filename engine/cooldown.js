const lastUsed = {};

module.exports = function cooldown(routeId) {
  const now = Date.now();
  if (lastUsed[routeId] && now - lastUsed[routeId] < 6000) {
    return false;
  }
  lastUsed[routeId] = now;
  return true;
};
