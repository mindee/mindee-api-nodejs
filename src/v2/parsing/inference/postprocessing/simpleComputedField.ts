import { BaseComputedField } from "./baseComputedField.js";

/**
 * Holds a single primitive computed value.
 */
export class SimpleComputedField extends BaseComputedField {
  /**
   * Field value, one of: string, boolean, number, null.
   */
  value?: string | number | boolean | null;
}
