import { StringDict } from "#parsing/stringDict.js";
import { BaseComputedField } from "./baseComputedField.js";
import { ComputedFields } from "./computedFields.js";
import type { SimpleComputedField } from "./simpleComputedField.js";
import type { ListComputedField } from "./listComputedField.js";

/**
 * Holds a dictionary of sub-fields.
 */
export class ObjectComputedField extends BaseComputedField {
  /**
   * Dictionary of sub-fields. Can be undefined if an error occurred.
   */
  fields?: ComputedFields;

  constructor(serverResponse: StringDict) {
    super(serverResponse);
    if (serverResponse["fields"]) {
      this.fields = new ComputedFields(serverResponse["fields"]);
    }
  }

  /**
   * Returns a sub-field as a `SimpleComputedField`, or throws if the type mismatches.
   */
  getSimpleField(fieldName: string): SimpleComputedField {
    if (this.fields === undefined) {
      throw new Error(`The field '${fieldName}' was not found.`);
    }
    return this.fields.getSimpleField(fieldName);
  }

  /**
   * Returns a sub-field as an `ObjectComputedField`, or throws if the type mismatches.
   */
  getObjectField(fieldName: string): ObjectComputedField {
    if (this.fields === undefined) {
      throw new Error(`The field '${fieldName}' was not found.`);
    }
    return this.fields.getObjectField(fieldName);
  }

  /**
   * Returns a sub-field as a `ListComputedField`, or throws if the type mismatches.
   */
  getListField(fieldName: string): ListComputedField {
    if (this.fields === undefined) {
      throw new Error(`The field '${fieldName}' was not found.`);
    }
    return this.fields.getListField(fieldName);
  }

  /**
   * Returns a readable representation of the sub-fields, indented relative to its parent context.
   *
   * @param indent Indent level of the parent context (each level equals two spaces).
   */
  toString(indent: number = 0): string {
    return this.fields !== undefined ? this.fields.toString(indent + 1) : "";
  }

  /**
   * Returns a readable representation suitable for embedding directly after a list bullet, where
   * the bullet marker already accounts for one level of visual indentation.
   *
   * @param indent Indent level of the parent context (each level equals two spaces).
   */
  toStringFromList(indent: number): string {
    return this.fields !== undefined ? this.fields.toString(indent + 1).trimStart() : "";
  }
}
