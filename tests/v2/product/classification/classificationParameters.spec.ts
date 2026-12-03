import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { classification } from "@/v2/product/index.js";
import { MindeeConfigurationError } from "@/errors/index.js";

describe("MindeeV2 - Classification Parameters", () => {
  const modelIdValue = "test-model-id";

  it("should init with only required parameters", () => {
    const productParams = new classification.ClassificationParameters({
      modelId: modelIdValue,
    });

    const requestParams = productParams.getRequestParameters();
    assert.strictEqual(requestParams["model_id"], modelIdValue);
    assert.strictEqual("alias" in requestParams, false);
    assert.strictEqual("webhook_ids" in requestParams, false);
    assert.strictEqual("extraction_text_context" in requestParams, false);
  });

  it("should init with all parameters", () => {
    const productParams = new classification.ClassificationParameters({
      modelId: modelIdValue,
      alias: "test-alias",
      webhookIds: ["webhook-1", "webhook-2"],
      extractionTextContext: "context",
    });

    const requestParams = productParams.getRequestParameters();
    assert.strictEqual(requestParams["model_id"], modelIdValue);
    assert.strictEqual(requestParams["alias"], "test-alias");
    assert.strictEqual(requestParams["webhook_ids"], "webhook-1,webhook-2");
    assert.strictEqual(requestParams["extraction_text_context"], "context");
  });

  describe("Invalid Options", () => {
    it("should not set invalid options", () => {
      const productParams = new classification.ClassificationParameters({
        modelId: modelIdValue,
        // @ts-expect-error - rag is not a valid option
        rag: true,
      });
      assert.strictEqual(productParams.modelId, modelIdValue);
      // @ts-expect-error - rag is not a valid option
      assert.strictEqual(productParams.rag, undefined);
    });

    it("should throw MindeeConfigurationError if extractionTextContext is not a string", () => {
      assert.throws(
        () => {
          // eslint-disable-next-line sonarjs/constructor-for-side-effects
          new classification.ClassificationParameters({
            modelId: modelIdValue,
            // @ts-expect-error - invalid type for extractionTextContext
            extractionTextContext: 123,
          });
        },
        MindeeConfigurationError
      );
    });
  });
});
