import { BankTransferHandler, BankTransferParsingResult } from '../../../src';
import { HttpRequest } from '../../../src/core';

describe('BankTransferHandler Tests', () => {
  it(`should return the 'BankTransferStatusUpdated' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"bank_transfer_status_updated","data":{"id":"11ef0000-0000-4000-8000-000000000002","charge_id":"11ef0000-0000-4000-8000-000000000001","payment_status":"insufficient","latest_deposit_date":"2026-04-09T07:35:50.000000Z","created_on":"2026-04-09T07:35:50.000000Z","latest_deposit_amount":600,"balance":400,"currency":"JPY","amount":1000,"amount_difference":-400,"token_metadata":{"order_id":"12345"},"charge_metadata":{"order_id":"order_12345"},"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(BankTransferParsingResult.isBankTransferStatusUpdatedEvent(result)).toBe(true);
  });

  it(`should return the 'Unknown' event for empty payload`, () => {
    const result = parsePayload('');
    expect(BankTransferParsingResult.isEventTypeUnknown(result)).toBe(true);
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
  const handler = new BankTransferHandler();
  return handler.parseEvent(req);
}
