import Ajv from "ajv";
import { modelSchemas, type ModelSchemaName } from "./schemas.js";

const ajv = new Ajv({ allErrors: true, strict: false });

const validators = Object.fromEntries(
  Object.entries(modelSchemas).map(([name, schema]) => [name, ajv.compile(schema)])
) as Record<ModelSchemaName, ReturnType<Ajv["compile"]>>;

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateModel(kind: ModelSchemaName, value: unknown): ValidationResult {
  const valid = validators[kind](value);
  return {
    valid,
    errors: valid
      ? []
      : (validators[kind].errors ?? []).map((error) => `${error.instancePath || "/"} ${error.message ?? "is invalid"}`)
  };
}

export function assertValidModel(kind: ModelSchemaName, value: unknown): void {
  const result = validateModel(kind, value);
  if (!result.valid) {
    throw new Error(`${kind} validation failed: ${result.errors.join("; ")}`);
  }
}

