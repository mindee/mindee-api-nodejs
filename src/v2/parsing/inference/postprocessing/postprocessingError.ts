import { StringDict } from "#parsing/stringDict.js";

/**
 * Represents an error produced during postprocessing execution.
 */
export class PostprocessingError {
  /**
   * A machine-readable code specific to the occurrence of the problem.
   */
  code?: string;

  /**
   * A human-readable explanation specific to the occurrence of the problem.
   */
  detail?: string;

  /**
   * A short, human-readable summary of the problem.
   */
  title?: string;

  constructor(serverResponse: StringDict) {
    this.code = serverResponse["code"];
    this.detail = serverResponse["detail"];
    this.title = serverResponse["title"];
  }

  /**
   * Returns a readable representation of the error.
   */
  toString(): string {
    if (!this.code) {
      return this.detail ?? "";
    }
    return `[${this.code}] ${this.title ?? ""}: ${this.detail ?? ""}`;
  }
}
