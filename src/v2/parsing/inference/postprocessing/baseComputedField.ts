import { StringDict } from "#parsing/stringDict.js";
import { PostprocessingError } from "./postprocessingError.js";

/**
 * Base class for all computed fields.
 */
export abstract class BaseComputedField {
  /**
   * Error produced during postprocessing, if any.
   */
  error?: PostprocessingError;

  constructor(serverResponse: StringDict) {
    if (serverResponse["error"]) {
      this.error = new PostprocessingError(serverResponse["error"]);
    }
  }
}
