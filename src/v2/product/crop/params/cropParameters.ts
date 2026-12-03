import {
  BaseClassifierProductParameters,
  BaseClassifierProductParametersConstructor,
} from "@/v2/clientOptions/baseClassifierProductParameters.js";
import { logger } from "@/logger.js";

/**
 * Parameters for sending a file to a Crop product.
 */
export class CropParameters extends BaseClassifierProductParameters {
  constructor(params: BaseClassifierProductParametersConstructor & {}) {
    super({ ...params });
    logger.debug("Crop parameters initialized.");
  }
}
