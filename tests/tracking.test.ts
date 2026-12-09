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
  const result = await client.tracking.list({ number: "x", carrier: 0, data_origin: "Api", package_status: "NotFound", register_time_from: "x", register_time_to: "x", tracking_status: "Tracking", sync_status: true, track_time_from: "x", track_time_to: "x", push_time_from: "x", push_time_to: "x", push_status: "NotPushed", push_status_code: 0, stop_track_time_from: "x", stop_track_time_to: "x", page_no: 0, order_by: "RegisterTimeAsc" });
  assertMatchesType(result);
});

test("delete (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.delete([{ number: "x" }]);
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
  const result = await client.tracking.changeInfo([{ number: "x", items: {} as any }]);
  assertMatchesType(result);
});

test("getInfo (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.getInfo([{ number: "x" }]);
  assertMatchesType(result);
});

test("getRealTimeInfo (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.tracking.getRealTimeInfo([{ number: "x" }]);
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
