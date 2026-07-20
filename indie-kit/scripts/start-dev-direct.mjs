delete process.env.NODE_PATH;
delete process.env.NODE_OPTIONS;
process.env.NEXT_TELEMETRY_DISABLED = "1";

console.log("loading next dev");
const { nextDev } = await import("../node_modules/next/dist/cli/next-dev.js");

console.log("starting next dev");
await nextDev({ port: 3000, hostname: undefined, webpack: true }, "cli", ".");
