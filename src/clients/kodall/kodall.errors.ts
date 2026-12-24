import type { Problem, Validation } from "@kodall/kodall-client/dist/types.js";

export type KodallErrorPayload = Problem | Validation;

export class KodallApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly payload?: KodallErrorPayload | string,
  ) {
    super(message);
    this.name = "KodallApiError";
  }
}