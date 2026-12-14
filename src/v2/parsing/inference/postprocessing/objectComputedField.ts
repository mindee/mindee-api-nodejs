import { BaseComputedField } from "./baseComputedField.js";
import type { ComputedFields } from "./computedFields.js";

/**
 * Holds a dictionary of sub-fields.
 */
export class ObjectComputedField extends BaseComputedField {
  /**
   * Dictionary of sub-fields. Can be undefined if an error occurred.
   */
  fields?: ComputedFields;
}
