import { StringDict } from "#parsing/stringDict.js";
import { BaseComputedField } from "./baseComputedField.js";
import type { SimpleComputedField } from "./simpleComputedField.js";
import { ObjectComputedField } from "./objectComputedField.js";
import { createComputedField } from "./computedFieldFactory.js";

/**
 * Holds a list of computed items.
 */
export class ListComputedField extends BaseComputedField {
  /**
   * List of computed items.
   */
  items?: Array<SimpleComputedField | ListComputedField | ObjectComputedField>;

  constructor(serverResponse: StringDict) {
    super(serverResponse);
    if (Array.isArray(serverResponse["items"])) {
      this.items = serverResponse["items"].map(
        (item: any) => createComputedField(item)
      );
    }
  }

  /**
   * Returns a readable representation of the list items, indented relative to its parent context.
   *
   * @param indent Indent level of the parent context (each level equals two spaces).
   */
  toString(indent: number = 0): string {
    if (!this.items || this.items.length === 0) {
      return "\n";
    }

    const padding = "  ".repeat(indent + 1);
    const parts: string[] = [""];
    for (const item of this.items) {
      if (!item) continue;

      if (item instanceof ObjectComputedField) {
        parts.push(item.toStringFromList(indent + 1));
      } else if (item instanceof ListComputedField) {
        parts.push(item.toString(indent + 1));
      } else {
        parts.push(item.toString());
      }
    }
    return parts.join(`\n${padding}* `);
  }
}
