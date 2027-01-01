import assert from "node:assert/strict";
import { setImmediate } from "node:timers/promises";
import test from "node:test";
import axios from "axios";
import httpLayer from "../src/services/httpClient.js";

const response = (config, data) => ({
  config,
  data,
  status: 200,
  statusText: "OK",
  headers: {},
});

test("overlapping requests complete independently without loader delay timers", async (context) => {
  const timers = context.mock.method(globalThis, "setTimeout");
  const pending = new Map();
  const adapter = (config) => new Promise((resolve) => {
    pending.set(config.url, () => resolve(response(config, { url: config.url })));
  });

  const first = httpLayer.getRequest("/first", { adapter });
  let secondFinished = false;
  const second = httpLayer.getRequest("/second", { adapter }).then((data) => {
    secondFinished = true;
    return data;
  });
  await setImmediate();

  pending.get("/first")();
  assert.deepEqual(await first, { url: "/first" });
  assert.equal(secondFinished, false);
  pending.get("/second")();
  assert.deepEqual(await second, { url: "/second" });
  assert.equal(timers.mock.callCount(), 0);
});

test("navigation cancellation stays identifiable and does not log a request failure", async (context) => {
  const errors = context.mock.method(console, "error", () => {});
  const controller = new AbortController();
  const request = httpLayer.getRequest("/cancelled", {
    signal: controller.signal,
    adapter: (config) => new Promise((resolve, reject) => {
      config.signal.addEventListener("abort", () => reject(new axios.CanceledError()), { once: true });
    }),
  });
  const rejection = assert.rejects(request, (error) => axios.isCancel(error));
  await setImmediate();
  controller.abort();
  await rejection;
  assert.equal(errors.mock.callCount(), 0);
});

test("HTTP failures still reject with the server error message", async () => {
  await assert.rejects(
    httpLayer.getRequest("/failed", {
      adapter: async () => {
        throw new axios.AxiosError("Request failed", "ERR_BAD_RESPONSE", {}, null, {
          status: 503,
          statusText: "Service Unavailable",
          data: { message: "Portfolio unavailable" },
        });
      },
    }),
    { message: "Portfolio unavailable" },
  );
});
