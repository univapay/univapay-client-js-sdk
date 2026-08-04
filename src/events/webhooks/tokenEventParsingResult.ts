/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  TokenWebhookEvent,
  tokenWebhookEventSchema,
} from '../../models/tokenWebhookEvent.js';
import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';

/** This is a container type for one-of types. */
export type TokenEventParsingResult = TokenWebhookEvent;

const discriminatorMap = {
  'token_created': tokenWebhookEventSchema,
  'token_updated': tokenWebhookEventSchema,
  'token_three_d_s_updated': tokenWebhookEventSchema,
  'token_cvv_auth_updated': tokenWebhookEventSchema,
  'token_cvv_auth_check_updated': tokenWebhookEventSchema,
  'token_replaced': tokenWebhookEventSchema,
  'recurring_token_deleted': tokenWebhookEventSchema,
};

export const tokenEventParsingResultSchema: Schema<TokenEventParsingResult> = lazy(
  () => oneOf([tokenWebhookEventSchema], discriminatorMap, 'event')
);

export namespace TokenEventParsingResult {
  /**
   * Validation method to narrow down union type to TokenWebhookEvent type case.
   *
   * Fired when a new transaction token is created. The `data` field contains the full TransactionToken
   * object.
   */
  export function isTokenWebhookEvent(
    value: unknown
  ): value is TokenWebhookEvent {
    return isMappedValueValidForSchema(value, tokenWebhookEventSchema);
  }
}
