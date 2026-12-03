import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { PollingOptions } from "@/v2/index.js";
import { MindeeConfigurationError } from "@/errors/index.js";

describe("MindeeV2 - Polling Options", () => {

  it("provides sensible defaults", () => {
    const pollingOptions1 = new PollingOptions();
    assert.strictEqual(pollingOptions1.delaySec, 1.5);
    assert.strictEqual(pollingOptions1.initialDelaySec, 2);
    assert.strictEqual(pollingOptions1.maxRetries, 80);

    const pollingOptions2 = new PollingOptions({});
    assert.strictEqual(pollingOptions2.delaySec, 1.5);
    assert.strictEqual(pollingOptions2.initialDelaySec, 2);
    assert.strictEqual(pollingOptions2.maxRetries, 80);
  });

  it("allows custom values", () => {
    const pollingOptions = new PollingOptions({
      delaySec: 2,
      initialDelaySec: 5,
      maxRetries: 90,
    });
    assert.strictEqual(pollingOptions.delaySec, 2);
    assert.strictEqual(pollingOptions.initialDelaySec, 5);
    assert.strictEqual(pollingOptions.maxRetries, 90);
  });

  it("raises an error with invalid options", () => {
    assert.throws(
      () => {
        // eslint-disable-next-line sonarjs/constructor-for-side-effects
        new PollingOptions({ initialDelaySec: -1.0, delaySec: 1.5, maxRetries: 80 });
      },
      MindeeConfigurationError
    );
    assert.throws(
      () => {
        // eslint-disable-next-line sonarjs/constructor-for-side-effects
        new PollingOptions({ initialDelaySec: 2.0, delaySec: -1.5, maxRetries: 80 });
      },
      MindeeConfigurationError
    );
    assert.throws(
      () => {
        // eslint-disable-next-line sonarjs/constructor-for-side-effects
        new PollingOptions({ initialDelaySec: 2.0, delaySec: 1.5, maxRetries: -1 });
      },
      MindeeConfigurationError
    );
  });
});
