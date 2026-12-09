import { test } from 'node:test';

import { assertMatchesType, checkTestServer, testClient } from './setup';

test("list (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.airCargo.list({});
  assertMatchesType(result);
});

test("list (method, all params)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.airCargo.list({ number: "x", icao: "x", register_time_from: "x", register_time_to: "x", track_time_from: "x", track_time_to: "x", tracking_status: "Tracking", push_time_from: "x", push_time_to: "x", push_status: "NotPushed", stop_track_time_from: "x", stop_track_time_to: "x", package_status: "NotFound", order_by: "RegisterTimeAsc", page_no: 0 });
  assertMatchesType(result);
});

test("delete (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.airCargo.delete([{ number: "x" }]);
  assertMatchesType(result);
});

test("getInfo (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.airCargo.getInfo([{ number: "x" }]);
  assertMatchesType(result);
});

test("push (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.airCargo.push([{ number: "x" }]);
  assertMatchesType(result);
});

test("register (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.airCargo.register([{ number: "x" }]);
  assertMatchesType(result);
});

test("retrack (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.airCargo.retrack([{ number: "x" }]);
  assertMatchesType(result);
});

test("stop (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.airCargo.stop([{ number: "x" }]);
  assertMatchesType(result);
});
