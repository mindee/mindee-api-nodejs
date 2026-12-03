import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ocr } from "@/v2/product/index.js";

describe("MindeeV2 - OCR Parameters", () => {
  const modelIdValue = "test-model-id";

  it("should init with only required parameters", () => {
    const productParams = new ocr.OcrParameters({
      modelId: modelIdValue,
    });

    const requestParams = productParams.getRequestParameters();
    assert.strictEqual(requestParams["model_id"], modelIdValue);
    assert.strictEqual("alias" in requestParams, false);
    assert.strictEqual("webhook_ids" in requestParams, false);
  });

  it("should init with all parameters", () => {
    const productParams = new ocr.OcrParameters({
      modelId: modelIdValue,
      alias: "test-alias",
      webhookIds: ["webhook-1", "webhook-2"],
    });

    const requestParams = productParams.getRequestParameters();
    assert.strictEqual(requestParams["model_id"], modelIdValue);
    assert.strictEqual(requestParams["alias"], "test-alias");
    assert.strictEqual(requestParams["webhook_ids"], "webhook-1,webhook-2");
  });

  describe("Invalid Options", () => {
    it("should not set invalid options", () => {
      const productParams = new ocr.OcrParameters({
        modelId: modelIdValue,
        // @ts-expect-error - rag is not a valid option
        rag: true,
      });
      assert.strictEqual(productParams.modelId, modelIdValue);
      // @ts-expect-error - rag is not a valid option
      assert.strictEqual(productParams.rag, undefined);
    });
  });
});
