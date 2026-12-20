const base = process.env.SMOKE_BASE || "http://localhost:3000";

const routes = [
  ["/", 200],
  ["/en", 200],
  ["/services", 200],
  ["/services/birth-certificate", 200],
  ["/village/story", 200],
  ["/notices", 200],
  ["/works", 200],
  ["/contact", 200],
  ["/search?q=birth", 200],
  ["/this-page-does-not-exist", 404],
];

let failed = 0;

for (const [path, expected] of routes) {
  try {
    const response = await fetch(base + path);
    const ok = response.status === expected;
    if (!ok) failed += 1;
    console.log(`${response.status} ${path} expected ${expected}${ok ? "" : " FAIL"}`);
  } catch (error) {
    failed += 1;
    console.log(`ERR ${path} ${error instanceof Error ? error.message : "request failed"}`);
  }
}

if (failed) {
  console.log(`smoke failed: ${failed}`);
  process.exit(1);
}

console.log("smoke passed");
