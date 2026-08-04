/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  lazy,
  optional,
  Schema,
  typedExpandoObject,
  unknown,
} from '../schema.js';
import { GenericMetadata, genericMetadataSchema } from './genericMetadata.js';

/** Request payload for updating charge metadata. */
export interface ChargeUpdateRequest {
  /** A free-form dictionary for custom metadata. */
  metadata?: GenericMetadata;
  additionalProperties?: Record<string, unknown>;
}

export const chargeUpdateRequestSchema: Schema<ChargeUpdateRequest> = lazy(() =>
  typedExpandoObject(
    { metadata: ['metadata', optional(genericMetadataSchema)] },
    'additionalProperties',
    optional(unknown())
  )
);
