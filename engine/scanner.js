const routes = require("../routes/routes.config");
const runRoute = require("../routes/route.engine");

async function scan() {
  const results = [];

  for (const routeConfig of routes) {
    const res = await runRoute(routeConfig);

    // 🚨 HARD FILTER — DO NOT PUSH NULL
    if (!res) continue;

    results.push(res);
  }

  return results;
}

module.exports = scan;