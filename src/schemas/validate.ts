import { createRequire } from "node:module";
import type { ErrorObject, ValidateFunction } from "ajv/dist/ajv.js";
import { modelSchemas, type ModelSchemaName } from "./schemas.js";

type AjvConstructor = new (options: { allErrors: boolean; strict: boolean; addUsedSchema: boolean }) => {
  compile: (schema: object) => ValidateFunction;
};

const require = createRequire(import.meta.url);
const Ajv = require("ajv") as AjvConstructor;
const ajv = new Ajv({ allErrors: true, strict: false, addUsedSchema: false });

const validators = Object.fromEntries(
  Object.entries(modelSchemas).map(([name, schema]) => [name, ajv.compile(schema)])
) as Record<ModelSchemaName, ValidateFunction>;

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
      : (validators[kind].errors ?? []).map((error: ErrorObject) => `${error.instancePath || "/"} ${error.message ?? "is invalid"}`)
  };
}

export function assertValidModel(kind: ModelSchemaName, value: unknown): void {
  const result = validateModel(kind, value);
  if (!result.valid) {
    throw new Error(`${kind} validation failed: ${result.errors.join("; ")}`);
  }
}
