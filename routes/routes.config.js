module.exports = [

  // ORCA — SOL / USDC
  {
    routeId: "ORCA_SOL_USDC_R1",
    pool: "ORCA_SOL_USDC",
    path: ["USDC", "SOL", "USDC"],
    startAmount: 1000
  },
  {
    routeId: "ORCA_SOL_USDC_R2",
    pool: "ORCA_SOL_USDC",
    path: ["USDC", "SOL", "JUP", "USDC"],
    startAmount: 1000
  },
  {
    routeId: "ORCA_SOL_USDC_R3",
    pool: "ORCA_SOL_USDC",
    path: ["USDC", "JUP", "SOL", "USDC"],
    startAmount: 1000
  },

  // RAYDIUM — SOL / USDC
  {
    routeId: "RAYDIUM_SOL_USDC_R1",
    pool: "RAYDIUM_SOL_USDC",
    path: ["USDC", "SOL", "USDC"],
    startAmount: 1000
  },
  {
    routeId: "RAYDIUM_SOL_USDC_R2",
    pool: "RAYDIUM_SOL_USDC",
    path: ["USDC", "SOL", "JUP", "USDC"],
    startAmount: 1000
  },
  {
    routeId: "RAYDIUM_SOL_USDC_R3",
    pool: "RAYDIUM_SOL_USDC",
    path: ["USDC", "JUP", "SOL", "USDC"],
    startAmount: 1000
  },

  // ORCA — SOL / JUP
  {
    routeId: "ORCA_SOL_JUP_R1",
    pool: "ORCA_SOL_JUP",
    path: ["JUP", "SOL", "JUP"],
    startAmount: 1000
  },
  {
    routeId: "ORCA_SOL_JUP_R2",
    pool: "ORCA_SOL_JUP",
    path: ["JUP", "SOL", "USDC", "JUP"],
    startAmount: 1000
  },
  {
    routeId: "ORCA_SOL_JUP_R3",
    pool: "ORCA_SOL_JUP",
    path: ["JUP", "USDC", "SOL", "JUP"],
    startAmount: 1000
  }

];