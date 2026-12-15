import { StringDict } from "#parsing/stringDict.js";
import { BaseComputedField } from "./baseComputedField.js";

/**
 * Holds a single primitive computed value.
 */
export class SimpleComputedField extends BaseComputedField {
  /**
   * Field value, one of: string, boolean, number, null.
   */
  value?: string | number | boolean | null;

  constructor(serverResponse: StringDict) {
    super(serverResponse);
    this.value = serverResponse["value"] ?? null;
  }

  /**
   * Returns a readable scalar representation.
   */
  toString(): string {
    if (this.value === null || this.value === undefined) {
      return "";
    }
    if (typeof this.value === "number" && Number.isInteger(this.value)) {
      return this.value.toString() + ".0";
    }
    if (typeof this.value === "boolean") {
      return this.value ? "True" : "False";
    }
    return this.value.toString();
  }
}
