import {
  BaseClassifierProductParameters,
  BaseClassifierProductParametersConstructor,
} from "@/v2/clientOptions/baseClassifierProductParameters.js";
import { logger } from "@/logger.js";

/**
 * Parameters for sending a file to a Classification product.
 */
export class ClassificationParameters extends BaseClassifierProductParameters {
  constructor(params: BaseClassifierProductParametersConstructor & {}) {
    super({ ...params });
    logger.debug("Classification parameters initialized.");
  }
}
