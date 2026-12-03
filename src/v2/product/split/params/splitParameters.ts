import {
  BaseClassifierProductParameters,
  BaseClassifierProductParametersConstructor,
} from "@/v2/clientOptions/baseClassifierProductParameters.js";
import { logger } from "@/logger.js";

/**
 * Parameters for sending a file to a Split product.
 */
export class SplitParameters extends BaseClassifierProductParameters {
  constructor(params: BaseClassifierProductParametersConstructor & {}) {
    super({ ...params });
    logger.debug("Split parameters initialized.");
  }
}
