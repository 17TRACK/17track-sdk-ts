import { test } from 'node:test';

import { assertMatchesType, checkTestServer, testClient } from './setup';

test("get (method)", async (t) => {
  if (!(await checkTestServer())) return t.skip();
  const client = testClient();
  const result = await client.quota.get();
  assertMatchesType(result);
});
