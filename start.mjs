// Wrapper: restore the legacy Node transport (no Bun needed in this container),
// then load the real gateway CLI. CLI args are passed through via process.argv.
process.env.OUR_FREE_MODEL_FREE_TRANSPORT = "node";
await import("./packages/standalone/cli.mjs");
