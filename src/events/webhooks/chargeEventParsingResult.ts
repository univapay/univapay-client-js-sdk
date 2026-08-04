/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  ChargeWebhookEvent,
  chargeWebhookEventSchema,
} from '../../models/chargeWebhookEvent.js';
import {
  isMappedValueValidForSchema,
  lazy,
  oneOf,
  Schema,
} from '../../schema.js';

/** This is a container type for one-of types. */
export type ChargeEventParsingResult = ChargeWebhookEvent;

const discriminatorMap = {
  'charge_updated': chargeWebhookEventSchema,
  'charge_finished': chargeWebhookEventSchema,
};

export const chargeEventParsingResultSchema: Schema<ChargeEventParsingResult> = lazy(
  () => oneOf([chargeWebhookEventSchema], discriminatorMap, 'event')
);

export namespace ChargeEventParsingResult {
  /**
   * Validation method to narrow down union type to ChargeWebhookEvent type case.
   *
   * Fired whenever a charge transitions to a new status (e.g., `pending` → `awaiting`). The `data` field
   * contains the full Charge object at the time of the event.
   */
  export function isChargeWebhookEvent(
    value: unknown
  ): value is ChargeWebhookEvent {
    return isMappedValueValidForSchema(value, chargeWebhookEventSchema);
  }
}
