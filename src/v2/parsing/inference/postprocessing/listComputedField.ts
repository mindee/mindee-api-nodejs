import { BaseComputedField } from "./baseComputedField.js";
import type { SimpleComputedField } from "./simpleComputedField.js";
import type { ObjectComputedField } from "./objectComputedField.js";

/**
 * Holds a list of computed items.
 */
export class ListComputedField extends BaseComputedField {
  /**
   * List of computed items.
   */
  items?: Array<SimpleComputedField | ListComputedField | ObjectComputedField>;
}
