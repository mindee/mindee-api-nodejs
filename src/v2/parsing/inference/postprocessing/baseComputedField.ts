import type { PostprocessingError } from "./postprocessingError.js";

/**
 * Base class for all computed fields.
 */
export abstract class BaseComputedField {
  /**
   * Error produced during postprocessing, if any.
   */
  error?: PostprocessingError;
}
