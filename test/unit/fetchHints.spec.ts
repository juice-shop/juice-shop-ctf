/*
 * Copyright (c) 2016-2025 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import assert from "node:assert";
import { describe, it } from "node:test";
import fetchHints from "../../lib/fetchHints";

describe("Hints", () => {
  it("should be fetched from the given URL", async () => {
    const result = await fetchHints("http://localhost:3000", false, false, {
      fetch: async () => {
        return new Response(JSON.stringify({ data: { h1: {}, h2: {} } }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    });

    assert.deepEqual(result, { h1: {}, h2: {} });
  });

  it("should strip trailing slashes from the given URL", async () => {
    let requestedUrl = "";
    const result = await fetchHints("http://localhost:3000///", false, false, {
      fetch: async (url) => {
        requestedUrl = url as string;
        return new Response(JSON.stringify({ data: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    });

    assert.equal(requestedUrl, "http://localhost:3000/api/Hints");
    assert.deepEqual(result, []);
  });

  it("should log retrieval error to console", async () => {
    await assert.rejects(
      () => fetchHints("http://localhost:3000", false, false, {
        fetch: async () => {
          throw new Error("Argh!");
        }
      }),
      /Failed to fetch hints from API! Argh! /
    );
  });
});
