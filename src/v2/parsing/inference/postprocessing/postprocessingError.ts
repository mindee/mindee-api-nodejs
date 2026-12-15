import { StringDict } from "#parsing/stringDict.js";

/**
 * Represents an error produced during postprocessing execution.
 */
export class PostprocessingError {
  /**
   * Postprocessing error code.
   */
  code?: string;

  /**
   * Postprocessing error message.
   */
  message?: string;

  constructor(serverResponse: StringDict) {
    this.code = serverResponse["code"];
    this.message = serverResponse["message"];
  }

  /**
   * Returns a readable representation of the error.
   */
  toString(): string {
    if (!this.code) {
      return this.message ?? "";
    }
    return `[${this.code}] ${this.message ?? ""}`;
  }
}
