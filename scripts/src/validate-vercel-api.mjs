import assert from "node:assert/strict";
import { IncomingMessage, ServerResponse } from "node:http";
import { Duplex } from "node:stream";
import app from "../../api/[...path].mjs";

// Exercise the actual deployed entry in memory, without opening a port or
// sending email. Invalid submissions return before SMTP is consulted.
async function invoke(method, url, body, headers = {}) {
  const chunks = [];
  const socket = new Duplex({
    read() {},
    write(chunk, encoding, callback) {
      chunks.push(Buffer.from(chunk));
      callback();
    },
  });
  const request = new IncomingMessage(socket);
  // Model a fully parsed HTTP message. Async authentication outlives the body
  // stream; an incomplete fake IncomingMessage otherwise destroys its socket.
  request.complete = true;
  request.method = method;
  request.url = url;
  const payload = body === undefined ? undefined : JSON.stringify(body);
  request.headers = payload === undefined ? { host: "localhost" } : {
    host: "localhost",
    "content-type": "application/json",
    "content-length": String(Buffer.byteLength(payload)),
  };
  Object.assign(request.headers, headers);
  const response = new ServerResponse(request);
  response.assignSocket(socket);
  let timer;
  const finished = new Promise((resolve, reject) => {
    timer = setTimeout(() => reject(new Error(`API request timed out: ${url}`)), 3000);
    response.once("finish", resolve);
    response.once("error", reject);
  });
  try {
    app(request, response);
    if (payload !== undefined) request.push(payload);
    request.push(null);
    await finished;
    const raw = Buffer.concat(chunks).toString("utf8");
    return {
      status: response.statusCode,
      headers: response.getHeaders(),
      body: JSON.parse(raw.slice(raw.indexOf("\r\n\r\n") + 4)),
    };
  } finally {
    clearTimeout(timer);
    socket.destroy();
  }
}

assert.equal(typeof app, "function");
const health = await invoke("GET", "/api/healthz");
assert.equal(health.status, 200);
assert.deepEqual(health.body, { status: "ok" });
const invalid = await invoke("POST", "/api/contact", {});
assert.equal(invalid.status, 400);
assert.equal(invalid.body.success, false);
const missingDelivery = await invoke("POST", "/api/contact", {
  name: "API validation",
  email: "validation@example.com",
  container: "20 ft",
});
assert.equal(missingDelivery.status, 400);
assert.match(missingDelivery.body.error, /Delivery city and ZIP or postal code/);
const badCountry = await invoke("GET", "/api/sales-notifications?country=GB");
assert.equal(badCountry.status, 400);
if (!process.env.DATABASE_URL) {
  const noDatabase = await invoke("GET", "/api/sales-notifications?country=US");
  assert.equal(noDatabase.status, 503);
}
for (const [method, url, body] of [
  ["GET", "/api/admin/session"],
  ["GET", "/api/admin/sales"],
  ["POST", "/api/admin/sales", {}],
  ["PUT", "/api/admin/sales/1", {}],
  ["PATCH", "/api/admin/sales/1/visibility", { displayApproved: true }],
]) {
  const result = await invoke(method, url, body);
  assert.ok([401, 503].includes(result.status), `${method} ${url} must deny anonymous access`);
}
console.log("Vercel API entry verified: health, contact validation and sales isolation passed; no email sent.");

const untrustedOrigin = await invoke("POST", "/api/contact", {}, { origin: "https://untrusted.example" });
assert.equal(untrustedOrigin.status, 403);
assert.equal(untrustedOrigin.headers["access-control-allow-origin"], undefined);
for (let attempt = 0; attempt < 4; attempt++) {
  const bot = await invoke("POST", "/api/contact", { website_url: "filled by a bot" }, { origin: "https://www.builtboxcontainer.com" });
  assert.deepEqual(bot.body, { success: true });
  assert.equal(bot.headers["access-control-allow-origin"], "https://www.builtboxcontainer.com");
}
const throttled = await invoke("POST", "/api/contact", {});
assert.equal(throttled.status, 429);
assert.ok(Number(throttled.headers["retry-after"]) > 0);
console.log("Contact security checks passed: same-origin CORS, blocked cross-origin POST, honeypot and throttling. No email sent.");
