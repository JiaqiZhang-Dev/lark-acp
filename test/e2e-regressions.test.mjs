import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { getStoredSession } from "../dist/src/acp/session.js";
import { buildBotChatLink } from "../dist/src/feishu/client.js";
import { defaultConfig } from "../dist/src/config.js";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.resolve(testDir, "../dist/bin/lark-acp.js");

test("builds a Feishu Bot AppLink with openId", () => {
  assert.equal(
    buildBotChatLink("ou_test/user"),
    "https://applink.feishu.cn/client/chat/open?openId=ou_test%2Fuser",
  );
});

test("resumes stored sessions by default", () => {
  assert.equal(defaultConfig().session.resumeStoredSessions, true);
});

test("skips stored session lookup when resume is disabled", () => {
  let lookupCount = 0;
  const storedSession = { userId: "user", sessionId: "session", lastUsedAt: Date.now() };
  const store = {
    get() {
      lookupCount += 1;
      return storedSession;
    },
  };

  assert.equal(getStoredSession(store, "user", false), undefined);
  assert.equal(lookupCount, 0);
  assert.equal(getStoredSession(store, "user", true), storedSession);
  assert.equal(lookupCount, 1);
});

test("accepts and documents the fresh-session CLI option", () => {
  const result = spawnSync(process.execPath, [cliPath, "--fresh-session", "--help"], { encoding: "utf-8" });

  assert.equal(result.status, 0);
  assert.match(result.stdout, /--fresh-session\s+Do not resume stored ACP sessions/);
});
