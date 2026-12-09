<p align="right">
  <strong>English</strong> | <a href="./README.zh-CN.md">简体中文</a>
</p>

# 17TRACK Official TypeScript / JavaScript SDK

[![CI](https://github.com/17TRACK/17track-sdk-ts/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/17TRACK/17track-sdk-ts/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-v2.4.0-FF6A00.svg)](https://github.com/17TRACK/17track-sdk-ts/releases)
[![API](https://img.shields.io/badge/17TRACK%20API-v2.4%20%2B%20AWB%20v2.0-blue.svg)](https://api.17track.net/en/doc)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

Official 17TRACK API SDK for TypeScript and JavaScript (Node.js 18+, Bun, Deno, Edge)

Track global shipments across **3,645+ carriers** worldwide with standardized statuses, milestone timelines, webhooks, real-time queries, and **IATA Air Cargo (AWB) tracking**.

- **API Documentation:** https://api.17track.net/en/doc
- **Current Branch:** `main` — Latest (Tracking API 2.4 + Air Cargo API 2.0)
- **Default Endpoint:** `https://api.17track.net/track/v2.4` (Air Cargo automatically routes to `/awb/v2/*`)
- **Authentication:** Header `17token` (automatically reads `17TRACK_API_KEY` environment variable)

---

## Installation

```bash
# npm
npm install @17track/sdk@^2.4.0

# pnpm / bun / yarn
pnpm add @17track/sdk@^2.4.0
bun add @17track/sdk@^2.4.0
yarn add @17track/sdk@^2.4.0
```

> Zero runtime dependencies. Built on standard Web `fetch` and pure JS constant-time SHA-256 — works natively on **Node.js 18+, Bun, Deno, Cloudflare Workers, and Vercel Edge**.

---

## Quick Start

```ts
import { TrackingClient, verifyWebhookSignature } from "@17track/sdk";

// Reads 17TRACK_API_KEY from env automatically (or pass apiKey)
const client = new TrackingClient({
  apiKey: process.env["17TRACK_API_KEY"],
});

// 1. Register tracking numbers (up to 40 per batch)
const reg = await client.tracking.register([
  { number: "RR123456789CN", carrier: 3011, tag: "ORDER-2026-001" },
]);
console.log(reg.data.accepted);

// 2. Get tracking details
const info = await client.tracking.getInfo([
  { number: "RR123456789CN", carrier: 3011 },
]);
console.log(info.data.accepted);

// 3. Real-time query (integer cacheLevel: 0 = Standard 3h cache, 1 = Instant live fetch)
const rt = await client.tracking.getRealTimeInfo([
  { number: "RR123456789CN", carrier: 3011, cacheLevel: 0 },
]);

// 4. Check account quota
const quota = await client.quota.get();
console.log(quota.data.quota_remain);

// 5. Air Cargo AWB 2.0 (/awb/v2/*)
const awb = await client.airCargo.register([{ number: "172-56846414" }]);
console.log(awb.data.accepted);

// Webhook signature verification (constant-time SHA-256)
const ok = verifyWebhookSignature(rawRequestBody, signHeader, process.env["17TRACK_API_KEY"]!);
```

---

## Important API Notes

- **`cacheLevel` is an integer** on `/getRealTimeTrackInfo`: `0` = Standard (3h cache, default, 1 quota), `1` = Instant (live carrier fetch, 10 quotas).
- **Date filter format on `/gettracklist`**: pass UTC timestamps **without** trailing `Z` (accepted formats: `yyyy-MM-dd`, `yyyy/MM/dd`, `yyyy-MM-dd HH:mm:ss`, `yyyy-MM-dd'T'HH:mm:ss`).
- **Batch limits**: up to **40 tracking numbers** per batch request (and **1** per real-time lookup).
- **Automatic retries**: transient `429` and `5xx` responses retry automatically with backoff (configurable via `maxRetries`, default `2`).
- **Webhook signature formula**: `sha256("{rawRequestBody}/{apiKey}")` (lowercase hex compared against the `sign` header in constant time).
- **Custom base URL**: pass a custom `baseUrl` / `baseURL` (or `_17TRACK_BASE_URL` for CLI) when targeting staging/sandbox endpoints.

---

## API Versions & Branch Matrix

Versioning follows **`API_MAJOR.API_MINOR.SDK_PATCH`** — pick the major.minor matching your 17TRACK API version:

| API Version | Branch | SDK Version | Package / Module | Endpoint Prefix | Status |
| --- | --- | --- | --- | --- | --- |
| `v2.4` | `main` | `v2.4.0` | `@17track/sdk` | `/track/v2.4` + `/awb/v2` | Latest (Tracking API 2.4 + Air Cargo API 2.0) |
| `v2.2` | `api/v2.2` | `v2.2.0` | `@17track/sdk` | `/track/v2.2` | Legacy (Tracking API 2.2) |
| `v2.1` | `api/v2.1` | `v2.1.0` | `@17track/sdk` | `/track/v2.1` | Legacy (Tracking API 2.1) |
| `v2.0` | `api/v2.0` | `v2.0.0` | `@17track/sdk` | `/track/v2` | Legacy (Tracking API 2.0) |
| `v1.0` | `api/v1.0` | `v1.0.0` | `@17track/sdk` | `/track/v1` | Deprecated (Tracking API 1.0) |

---

## Generated Repository Notice

This repository is published automatically from the official 17TRACK OpenAPI specifications and verified end-to-end before every release. Please open an [Issue](https://github.com/17TRACK/17track-sdk-ts/issues) for bug reports or questions rather than editing generated code directly.

See [CHANGELOG.md](./CHANGELOG.md), [CONTRIBUTING.md](./CONTRIBUTING.md), and [LICENSE](./LICENSE) (MIT).
