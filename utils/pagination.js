import { ValidationError } from './errors.js';

export const DEFAULT_LIMIT = 30;
export const MAX_LIMIT = 100;
export const DEFAULT_SKIP = 0;

/**
 * Validates and parses limit and skip query parameters for pagination.
 */
export function parsePaginationParams(query = {}) {
  let limit = DEFAULT_LIMIT;
  let skip = DEFAULT_SKIP;

  if (query.limit !== undefined) {
    if (Array.isArray(query.limit) || typeof query.limit === 'object') {
      throw new ValidationError('Invalid limit parameter: must be a single integer.');
    }
    const rawLimit = String(query.limit).trim();
    if (!/^-?\d+$/.test(rawLimit)) {
      throw new ValidationError(
        `Invalid limit parameter '${rawLimit}'. Must be an integer between 1 and ${MAX_LIMIT}.`
      );
    }
    limit = Number(rawLimit);
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
      throw new ValidationError(
        `Invalid limit parameter '${rawLimit}'. Must be between 1 and ${MAX_LIMIT}.`
      );
    }
  }

  if (query.skip !== undefined) {
    if (Array.isArray(query.skip) || typeof query.skip === 'object') {
      throw new ValidationError('Invalid skip parameter: must be a single integer.');
    }
    const rawSkip = String(query.skip).trim();
    if (!/^-?\d+$/.test(rawSkip)) {
      throw new ValidationError(
        `Invalid skip parameter '${rawSkip}'. Must be a non-negative integer.`
      );
    }
    skip = Number(rawSkip);
    if (!Number.isSafeInteger(skip) || skip < 0) {
      throw new ValidationError(
        `Invalid skip parameter '${rawSkip}'. Must be a non-negative integer.`
      );
    }
  }

  return { limit, skip };
}

/**
 * Validates and parses numeric resource IDs from route parameters.
 */
export function parseNumericId(rawId, resourceName = 'Resource') {
  const value = String(rawId ?? '').trim();
  if (!/^\d+$/.test(value)) {
    throw new ValidationError(
      `Invalid ${resourceName} ID '${value}'. ID must be a positive integer.`
    );
  }

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    throw new ValidationError(
      `Invalid ${resourceName} ID '${value}'. ID must be a positive integer.`
    );
  }

  return parsed;
}
