import type { SimpleComputedField } from "./simpleComputedField.js";
import type { ListComputedField } from "./listComputedField.js";
import type { ObjectComputedField } from "./objectComputedField.js";

/**
 * Outputs produced by active postprocessings, keyed by name.
 */
export class ComputedFields extends Map<string, SimpleComputedField | ListComputedField | ObjectComputedField> {
}
