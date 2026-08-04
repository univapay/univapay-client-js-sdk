import { SubscriptionHandler, SubscriptionParsingResult } from '../../../src';
import { HttpRequest } from '../../../src/core';

describe('SubscriptionHandler Tests', () => {
  it(`should return the 'SubscriptionCreated' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"subscription_created","data":{"id":"11ef335e-9aa5-c54a-8313-7f9847da313a","store_id":"11edf541-c42d-653c-8c3d-dfe0a55f95c0","transaction_token_id":"11ef32a7-3a71-8662-803f-1bc27702eeec","amount":1250,"currency":"USD","amount_formatted":12.5,"schedule_settings":{"start_on":"2024-07-01","zone_id":"Asia/Tokyo","preserve_end_of_month":false,"retry_interval":"P7D","termination_mode":"on_next_payment"},"only_direct_currency":false,"first_charge_authorization_only":false,"status":"current","metadata":{"order_id":"12345"},"mode":"test","created_on":"2024-06-26T01:51:28.627023Z","period":"monthly","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(SubscriptionParsingResult.isSubscriptionCreatedEvent(result)).toBe(true);
  });

  it(`should return the 'SubscriptionPayment' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"subscription_payment","data":{"id":"11ef335e-9aa5-c54a-8313-7f9847da313a","store_id":"11edf541-c42d-653c-8c3d-dfe0a55f95c0","transaction_token_id":"11ef32a7-3a71-8662-803f-1bc27702eeec","amount":1250,"currency":"USD","amount_formatted":12.5,"schedule_settings":{"start_on":"2024-07-01","zone_id":"Asia/Tokyo","preserve_end_of_month":false,"retry_interval":"P7D","termination_mode":"on_next_payment"},"only_direct_currency":false,"first_charge_authorization_only":false,"status":"current","metadata":{"order_id":"12345"},"mode":"test","created_on":"2024-06-26T01:51:28.627023Z","period":"monthly","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(SubscriptionParsingResult.isSubscriptionPaymentEvent(result)).toBe(true);
  });

  it(`should return the 'SubscriptionCompleted' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"subscription_completed","data":{"id":"11ef335e-9aa5-c54a-8313-7f9847da313a","store_id":"11edf541-c42d-653c-8c3d-dfe0a55f95c0","transaction_token_id":"11ef32a7-3a71-8662-803f-1bc27702eeec","amount":1250,"currency":"USD","amount_formatted":12.5,"schedule_settings":{"start_on":"2024-07-01","zone_id":"Asia/Tokyo","preserve_end_of_month":false,"retry_interval":"P7D","termination_mode":"on_next_payment"},"only_direct_currency":false,"first_charge_authorization_only":false,"status":"current","metadata":{"order_id":"12345"},"mode":"test","created_on":"2024-06-26T01:51:28.627023Z","period":"monthly","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(SubscriptionParsingResult.isSubscriptionCompletedEvent(result)).toBe(true);
  });

  it(`should return the 'SubscriptionFailure' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"subscription_failure","data":{"id":"11ef335e-9aa5-c54a-8313-7f9847da313a","store_id":"11edf541-c42d-653c-8c3d-dfe0a55f95c0","transaction_token_id":"11ef32a7-3a71-8662-803f-1bc27702eeec","amount":1250,"currency":"USD","amount_formatted":12.5,"schedule_settings":{"start_on":"2024-07-01","zone_id":"Asia/Tokyo","preserve_end_of_month":false,"retry_interval":"P7D","termination_mode":"on_next_payment"},"only_direct_currency":false,"first_charge_authorization_only":false,"status":"current","metadata":{"order_id":"12345"},"mode":"test","created_on":"2024-06-26T01:51:28.627023Z","period":"monthly","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(SubscriptionParsingResult.isSubscriptionFailureEvent(result)).toBe(true);
  });

  it(`should return the 'SubscriptionCanceled' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"subscription_canceled","data":{"id":"11ef335e-9aa5-c54a-8313-7f9847da313a","store_id":"11edf541-c42d-653c-8c3d-dfe0a55f95c0","transaction_token_id":"11ef32a7-3a71-8662-803f-1bc27702eeec","amount":1250,"currency":"USD","amount_formatted":12.5,"schedule_settings":{"start_on":"2024-07-01","zone_id":"Asia/Tokyo","preserve_end_of_month":false,"retry_interval":"P7D","termination_mode":"on_next_payment"},"only_direct_currency":false,"first_charge_authorization_only":false,"status":"current","metadata":{"order_id":"12345"},"mode":"test","created_on":"2024-06-26T01:51:28.627023Z","period":"monthly","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(SubscriptionParsingResult.isSubscriptionCanceledEvent(result)).toBe(true);
  });

  it(`should return the 'SubscriptionSuspended' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"subscription_suspended","data":{"id":"11ef335e-9aa5-c54a-8313-7f9847da313a","store_id":"11edf541-c42d-653c-8c3d-dfe0a55f95c0","transaction_token_id":"11ef32a7-3a71-8662-803f-1bc27702eeec","amount":1250,"currency":"USD","amount_formatted":12.5,"schedule_settings":{"start_on":"2024-07-01","zone_id":"Asia/Tokyo","preserve_end_of_month":false,"retry_interval":"P7D","termination_mode":"on_next_payment"},"only_direct_currency":false,"first_charge_authorization_only":false,"status":"current","metadata":{"order_id":"12345"},"mode":"test","created_on":"2024-06-26T01:51:28.627023Z","period":"monthly","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(SubscriptionParsingResult.isSubscriptionSuspendedEvent(result)).toBe(true);
  });

  it(`should return the 'Unknown' event for empty payload`, () => {
    const result = parsePayload('');
    expect(SubscriptionParsingResult.isEventTypeUnknown(result)).toBe(true);
  });
});

function setupRequest(payload: string): HttpRequest {
  return {
    method: 'POST',
    url: 'https://example.com/webhook',
    headers: {
      'Content-Type': 'application/json',
    },
    body: {
      type: 'text',
      content: payload,
    },
  };
}

function parsePayload(payload: string) {
  const req = setupRequest(payload);
  const handler = new SubscriptionHandler();
  return handler.parseEvent(req);
}
