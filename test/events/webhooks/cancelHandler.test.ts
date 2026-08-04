import { CancelHandler, CancelParsingResult } from '../../../src';
import { HttpRequest } from '../../../src/core';

describe('CancelHandler Tests', () => {
  it(`should return the 'CancelFinished' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"cancel_finished","data":{"id":"a1b2c3d4-e5f6-7890-abcd-ef1234567890","charge_id":"6efb4e5c-690a-40f3-a4f1-0e19c5f84e98","store_id":"76cf4a64-02bc-4cb3-9a28-74622e5928a1","status":"successful","error":null,"metadata":{"order_id":"order_12345"},"mode":"live","created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:36:00.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(CancelParsingResult.isCancelFinishedEvent(result)).toBe(true);
  });

  it(`should return the 'Unknown' event for empty payload`, () => {
    const result = parsePayload('');
    expect(CancelParsingResult.isEventTypeUnknown(result)).toBe(true);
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
  const handler = new CancelHandler();
  return handler.parseEvent(req);
}
