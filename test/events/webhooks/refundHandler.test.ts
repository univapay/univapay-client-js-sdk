import { RefundHandler, RefundParsingResult } from '../../../src';
import { HttpRequest } from '../../../src/core';

describe('RefundHandler Tests', () => {
  it(`should return the 'RefundFinished' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"refund_finished","data":{"id":"b4d9fea9-c9b3-4e76-a25d-b61f7e4821b6","store_id":"76cf4a64-02bc-4cb3-9a28-74622e5928a1","charge_id":"6efb4e5c-690a-40f3-a4f1-0e19c5f84e98","status":"successful","amount":1000,"currency":"JPY","amount_formatted":1000,"reason":"customer_request","message":"Customer returned item","error":null,"metadata":{"order_id":"order_12345"},"mode":"live","created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:36:00.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(RefundParsingResult.isRefundFinishedEvent(result)).toBe(true);
  });

  it(`should return the 'Unknown' event for empty payload`, () => {
    const result = parsePayload('');
    expect(RefundParsingResult.isEventTypeUnknown(result)).toBe(true);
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
  const handler = new RefundHandler();
  return handler.parseEvent(req);
}
