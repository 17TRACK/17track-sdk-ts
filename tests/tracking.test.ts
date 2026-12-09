import { test } from 'node:test';

import { assertMatchesType, checkTestServer, testClient } from './setup';

test("list (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.list({});
  assertMatchesType(result);
});

test("list (method, all params)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.list({ number: "x", carrier: 0, register_time_from: "x", register_time_to: "x", tracking_time_from: "x", tracking_time_to: "x", push_time_from: "x", push_time_to: "x", push_state: 0, stop_time_from: "x", stop_time_to: "x", package_state: 0, tracking_state: 0, page_no: 0 });
  assertMatchesType(result);
});

test("delete (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.delete([{ number: "x", carrier: 0 }]);
  assertMatchesType(result);
});

test("changeCarrier (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.changeCarrier([{ number: "x", carrier_new: 0 }]);
  assertMatchesType(result);
});

test("changeInfo (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.changeInfo({ number: "x", items: {} as any });
  assertMatchesType(result);
});

test("changeInfo (method, all params)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.changeInfo({ number: "x", items: { tag: "x", param: "x" }, carrier: 0 });
  assertMatchesType(result);
});

test("getInfo (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.getInfo([{ number: "x" }]);
  assertMatchesType(result);
});

test("push (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.push([{ number: "x" }]);
  assertMatchesType(result);
});

test("register (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.register([{ number: "x" }]);
  assertMatchesType(result);
});

test("retrack (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.retrack([{ number: "x" }]);
  assertMatchesType(result);
});

test("stop (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.stop([{ number: "x" }]);
  assertMatchesType(result);
});
