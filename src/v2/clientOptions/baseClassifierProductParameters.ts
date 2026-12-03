import { MindeeConfigurationError } from "@/errors/index.js";
import {
  BaseProductParameters,
  BaseProductParametersConstructor,
} from "./baseProductParameters.js";

/**
 * Constructor parameters for BaseClassifierProductParameters and its subclasses.
 */
export interface BaseClassifierProductParametersConstructor
  extends BaseProductParametersConstructor {
  /**
   * Pass additional context to the extraction model chained to this utility inference.
   */
  extractionTextContext?: string;
}

/**
 * Base parameters for classification-based products.
 */
export abstract class BaseClassifierProductParameters extends BaseProductParameters {
  /**
   * Pass additional context to the extraction model chained to this utility inference.
   */
  extractionTextContext?: string;

  protected constructor(params: BaseClassifierProductParametersConstructor) {
    super(params);
    if (params.extractionTextContext !== undefined && params.extractionTextContext !== null) {
      if (typeof params.extractionTextContext !== "string") {
        throw new MindeeConfigurationError("extractionTextContext must be a string");
      }
      this.extractionTextContext = params.extractionTextContext;
    }
  }

  getRequestParameters(): Record<string, string> {
    const parameters = super.getRequestParameters();
    if (this.extractionTextContext !== undefined && this.extractionTextContext !== null) {
      parameters["extraction_text_context"] = this.extractionTextContext;
    }
    return parameters;
  }
}
