import path from "node:path";
import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import { promises as fs } from "node:fs";
import { StringDict } from "@/parsing/index.js";
import { V2_PRODUCT_PATH } from "../../../index.js";
import { extraction } from "@/v2/product/index.js";

let expectedDataSchemaDict: StringDict;
let expectedDataSchemaString: string;
let expectedDataSchemaObject: extraction.params.DataSchema;

describe("MindeeV2 - Extraction Parameters", () => {
  const modelId = "test-model-id";
  before(async () => {
    const fileContents = await fs.readFile(
      path.join(V2_PRODUCT_PATH, "extraction/data_schema_replace_param.json")
    );
    expectedDataSchemaDict = JSON.parse(fileContents.toString());
    expectedDataSchemaString = JSON.stringify(expectedDataSchemaDict);
    expectedDataSchemaObject = new extraction.params.DataSchema(expectedDataSchemaDict);
  });

  it("should init with only required parameters", () => {
    const productParams = new extraction.ExtractionParameters({
      modelId: modelId,
    });
    const requestParams = productParams.getRequestParameters();
    assert.strictEqual(requestParams["model_id"], modelId);
    assert.strictEqual("alias" in requestParams, false);
    assert.strictEqual("webhook_ids" in requestParams, false);
    assert.strictEqual("rag" in requestParams, false);
    assert.strictEqual("raw_text" in requestParams, false);
    assert.strictEqual("polygon" in requestParams, false);
    assert.strictEqual("confidence" in requestParams, false);
    assert.strictEqual("text_context" in requestParams, false);
    assert.strictEqual("data_schema" in requestParams, false);
  });

  it("should init with all parameters", () => {
    const productParams = new extraction.ExtractionParameters({
      modelId: modelId,
      alias: "test-alias",
      webhookIds: ["webhook-1", "webhook-2"],
      rag: true,
      rawText: false,
      polygon: true,
      confidence: false,
      textContext: "test context",
      dataSchema: expectedDataSchemaString,
    });

    const requestParams = productParams.getRequestParameters();
    assert.strictEqual(requestParams["model_id"], modelId);
    assert.strictEqual(requestParams["alias"], "test-alias");
    assert.strictEqual(requestParams["webhook_ids"], "webhook-1,webhook-2");
    assert.strictEqual(requestParams["rag"], "true");
    assert.strictEqual(requestParams["raw_text"], "false");
    assert.strictEqual(requestParams["polygon"], "true");
    assert.strictEqual(requestParams["confidence"], "false");
    assert.strictEqual(requestParams["text_context"], "test context");
    assert.strictEqual(requestParams["data_schema"], expectedDataSchemaString);
  });

  describe("Data Schema", () => {


    it("should leave unset when not provided", () => {
      const productParams = new extraction.ExtractionParameters({
        modelId: modelId,
      });
      const requestParams = productParams.getRequestParameters();
      assert.strictEqual("data_schema" in requestParams, false);
      assert.strictEqual(productParams.dataSchema, undefined);
    });

    it("should initialize from a string", () => {
      const productParams = new extraction.ExtractionParameters({
        modelId: modelId,
        dataSchema: expectedDataSchemaString,
      });
      const requestParams = productParams.getRequestParameters();
      assert.strictEqual(requestParams["data_schema"], expectedDataSchemaString);
      assert.strictEqual(productParams.dataSchema?.toString(), expectedDataSchemaString);
    });

    it("should initialize from a dictionary", () => {
      const productParams = new extraction.ExtractionParameters({
        modelId: modelId,
        dataSchema: expectedDataSchemaDict,
      });
      const requestParams = productParams.getRequestParameters();
      assert.strictEqual(requestParams["data_schema"], expectedDataSchemaString);
      assert.strictEqual(productParams.dataSchema?.toString(), expectedDataSchemaString);
    });

    it("should initialize from an object instance", () => {
      const productParams = new extraction.ExtractionParameters({
        modelId: modelId,
        dataSchema: expectedDataSchemaObject,
      });
      const requestParams = productParams.getRequestParameters();
      assert.strictEqual(requestParams["data_schema"], expectedDataSchemaString);
      assert.strictEqual(productParams.dataSchema?.toString(), expectedDataSchemaString);
    });
  });
});
