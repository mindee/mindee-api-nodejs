/**
 * Factory helper.
 */
import { StringDict } from "#parsing/stringDict.js";
import { SimpleComputedField } from "./simpleComputedField.js";
import { ListComputedField } from "./listComputedField.js";
import { ObjectComputedField } from "./objectComputedField.js";

/**
 * Create a computed field from a raw value.
 *
 * Handles both the wrapped shape used for top-level `computed_fields` entries
 * (an object with a `value`, `items`, or `fields` key, plus an optional `error`),
 * and the implicit shape used for nested object sub-fields (a bare scalar, array,
 * or plain object).
 *
 * @param rawValue Raw value from the server response.
 */
export function createComputedField(
  rawValue: any
): SimpleComputedField | ListComputedField | ObjectComputedField {
  if (Array.isArray(rawValue)) {
    return new ListComputedField({ items: rawValue });
  }

  if (rawValue !== null && typeof rawValue === "object") {
    const serverResponse = rawValue as StringDict;
    if ("items" in serverResponse) {
      return new ListComputedField(serverResponse);
    }
    if ("fields" in serverResponse) {
      return new ObjectComputedField(serverResponse);
    }
    if ("value" in serverResponse) {
      return new SimpleComputedField(serverResponse);
    }
    return new ObjectComputedField({ fields: serverResponse });
  }

  return new SimpleComputedField({ value: rawValue });
}
