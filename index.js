const scan = require("./engine/scanner");
const gate = require("./engine/gate");
const cooldown = require("./engine/cooldown");
const execute = require("./executor/dry");

async function main() {
  const routes = await scan();
  for (const r of routes) {
    if (gate(r) && cooldown(r.routeId)) {
      await execute(r);
    }
  }
}

setInterval(main, 1200);