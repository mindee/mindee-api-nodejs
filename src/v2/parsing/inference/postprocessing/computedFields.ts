import { StringDict } from "#parsing/stringDict.js";
import type { SimpleComputedField } from "./simpleComputedField.js";
import type { ListComputedField } from "./listComputedField.js";
import type { ObjectComputedField } from "./objectComputedField.js";
import { createComputedField } from "./computedFieldFactory.js";

/**
 * Outputs produced by active postprocessings, keyed by name.
 */
export class ComputedFields extends Map<string, SimpleComputedField | ListComputedField | ObjectComputedField> {
  constructor(serverResponse: StringDict) {
    super(Object.entries(serverResponse).map(([key, value]) => {
      return [key, createComputedField(value)] as const;
    }));
  }

  /**
   * Returns a field as a `SimpleComputedField`, or throws if the type mismatches.
   */
  getSimpleField(fieldName: string): SimpleComputedField {
    const field = this.get(fieldName);
    if (field === undefined) {
      throw new Error(`The field '${fieldName}' was not found.`);
    }
    if (field.constructor.name !== "SimpleComputedField") {
      throw new Error(`The field '${fieldName}' is not a SimpleComputedField.`);
    }
    return field as SimpleComputedField;
  }

  /**
   * Returns a field as an `ObjectComputedField`, or throws if the type mismatches.
   */
  getObjectField(fieldName: string): ObjectComputedField {
    const field = this.get(fieldName);
    if (field === undefined) {
      throw new Error(`The field '${fieldName}' was not found.`);
    }
    if (field.constructor.name !== "ObjectComputedField") {
      throw new Error(`The field '${fieldName}' is not an ObjectComputedField.`);
    }
    return field as ObjectComputedField;
  }

  /**
   * Returns a field as a `ListComputedField`, or throws if the type mismatches.
   */
  getListField(fieldName: string): ListComputedField {
    const field = this.get(fieldName);
    if (field === undefined) {
      throw new Error(`The field '${fieldName}' was not found.`);
    }
    if (field.constructor.name !== "ListComputedField") {
      throw new Error(`The field '${fieldName}' is not a ListComputedField.`);
    }
    return field as ListComputedField;
  }

  /**
   * Returns a readable representation of the computed fields, indented relative to its parent
   * context.
   *
   * @param indent Indent level of the parent context (each level equals two spaces).
   */
  toString(indent: number = 0): string {
    if (this.size === 0) {
      return "";
    }

    const padding = "  ".repeat(indent);
    const lines: string[] = [];

    for (const [fieldKey, fieldValue] of this.entries()) {
      let line = `${padding}:${fieldKey}:`;

      if (fieldValue.constructor.name === "ListComputedField") {
        const listField = fieldValue as ListComputedField;
        if (Array.isArray(listField.items) && listField.items.length > 0) {
          line += listField.toString(indent);
        }
      } else if (fieldValue.constructor.name === "ObjectComputedField") {
        line += "\n" + (fieldValue as ObjectComputedField).toString(indent);
      } else if (fieldValue.constructor.name === "SimpleComputedField") {
        const val = (fieldValue as SimpleComputedField).toString();
        line += val.length > 0 ? " " + val : "";
      }

      lines.push(line);
    }

    return lines.join("\n").trimEnd();
  }
}
