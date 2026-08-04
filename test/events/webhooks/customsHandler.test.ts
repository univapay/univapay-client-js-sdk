import { CustomsHandler, CustomsParsingResult } from '../../../src';
import { HttpRequest } from '../../../src/core';

describe('CustomsHandler Tests', () => {
  it(`should return the 'CustomsDeclarationFinished' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"customs_declaration_finished","data":{"id":"11ef0000-0000-4000-8000-000000000040","charge_id":"11ef0000-0000-4000-8000-000000000001","merchant_id":"11ef0000-0000-4000-8000-000000000020","store_id":"11ef0000-0000-4000-8000-000000000022","mode":"test","gateway":"wechat_online","declaration":{"customs":"TOKYO","merchant_customs_no":"1234567890","certificate_id":"AB1234567","certificate_name":"TARO YAMADA"},"declaration_result":{"approving_authority":"TOKYO","trade_id":"wx_trade_12345","transaction_id":"wx_txn_12345","charge_transaction_id":"wx_charge_12345"},"status":"successful","created_on":"2026-04-09T07:35:50.000000Z","platform_id":"00000550-0000-0000-0000-000000000000","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(CustomsParsingResult.isCustomsDeclarationFinishedEvent(result)).toBe(true);
  });

  it(`should return the 'Unknown' event for empty payload`, () => {
    const result = parsePayload('');
    expect(CustomsParsingResult.isEventTypeUnknown(result)).toBe(true);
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
  const handler = new CustomsHandler();
  return handler.parseEvent(req);
}
