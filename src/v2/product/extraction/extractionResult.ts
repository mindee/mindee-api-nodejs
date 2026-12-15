import { InferenceFields } from "#v2/parsing/inference/field/index.js";
import { StringDict } from "#parsing/stringDict.js";
import { RawText } from "#v2/parsing/inference/field/rawText.js";
import { RagMetadata } from "#v2/parsing/inference/field/ragMetadata.js";
import { ComputedFields } from "#v2/parsing/inference/postprocessing/index.js";

/**
 * Extraction result payload containing fields and optional extras.
 */
export class ExtractionResult {
  /**
   * Fields contained in the inference.
   */
  public fields: InferenceFields;

  /**
   * Raw text extracted from all pages.
   */
  public rawText?: RawText;

  /**
   * RAG metadata.
   */
  public rag?: RagMetadata;

  /**
   * Each postprocessing's computed field, if at least one postprocessing is active.
   */
  public computedFields?: ComputedFields;

  constructor(serverResponse: StringDict) {
    this.fields = new InferenceFields(serverResponse["fields"]);
    if (serverResponse["raw_text"]) {
      this.rawText = new RawText(serverResponse["raw_text"]);
    }
    if (serverResponse["rag"]) {
      this.rag = new RagMetadata(serverResponse["rag"]);
    }
    if (serverResponse["computed_fields"]) {
      this.computedFields = new ComputedFields(serverResponse["computed_fields"]);
    }
  }

  /**
   * Returns a readable representation of extracted fields.
   */
  toString(): string {
    let result = `Fields\n======\n${this.fields}`;
    if (this.computedFields !== undefined && this.computedFields.size > 0) {
      result += `\n\nComputed Fields\n===============\n${this.computedFields}`;
    }
    return result;
  }
}
