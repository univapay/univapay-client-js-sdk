import { TokenHandler, TokenParsingResult } from '../../../src';
import { HttpRequest } from '../../../src/core';

describe('TokenHandler Tests', () => {
  it(`should return the 'TokenCreated' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"token_created","data":{"id":"6426bbd2-17bd-41bf-883b-1fe970db48ee","store_id":"fc264608-9a9e-495e-844e-a08129a81af4","email":"test@univapay.com","payment_type":"card","active":true,"mode":"live","type":"recurring","confirmed":true,"metadata":{"customer_id":"cust_12345"},"created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:35:50.000000Z","data":{"card":{"cardholder":"TARO YAMADA","exp_month":12,"exp_year":2026,"brand":"visa","last_four":"4242","card_bin":"card_bin0","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"cvv_authorize":{"enabled":true,"status":"current","charge_id":null,"credentials_id":null,"currency":"JPY","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"billing":null,"cvv_authorize_check":null,"three_ds":null,"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(TokenParsingResult.isTokenCreatedEvent(result)).toBe(true);
  });

  it(`should return the 'TokenUpdated' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"token_updated","data":{"id":"6426bbd2-17bd-41bf-883b-1fe970db48ee","store_id":"fc264608-9a9e-495e-844e-a08129a81af4","email":"test@univapay.com","payment_type":"card","active":true,"mode":"live","type":"recurring","confirmed":true,"metadata":{"customer_id":"cust_12345"},"created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:35:50.000000Z","data":{"card":{"cardholder":"TARO YAMADA","exp_month":12,"exp_year":2026,"brand":"visa","last_four":"4242","card_bin":"card_bin0","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"cvv_authorize":{"enabled":true,"status":"current","charge_id":null,"credentials_id":null,"currency":"JPY","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"billing":null,"cvv_authorize_check":null,"three_ds":null,"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(TokenParsingResult.isTokenUpdatedEvent(result)).toBe(true);
  });

  it(`should return the 'TokenThreeDsUpdated' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"token_three_d_s_updated","data":{"id":"6426bbd2-17bd-41bf-883b-1fe970db48ee","store_id":"fc264608-9a9e-495e-844e-a08129a81af4","email":"test@univapay.com","payment_type":"card","active":true,"mode":"live","type":"recurring","confirmed":true,"metadata":{"customer_id":"cust_12345"},"created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:35:50.000000Z","data":{"card":{"cardholder":"TARO YAMADA","exp_month":12,"exp_year":2026,"brand":"visa","last_four":"4242","card_bin":"card_bin0","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"cvv_authorize":{"enabled":true,"status":"current","charge_id":null,"credentials_id":null,"currency":"JPY","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"billing":null,"cvv_authorize_check":null,"three_ds":null,"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(TokenParsingResult.isTokenThreeDsUpdatedEvent(result)).toBe(true);
  });

  it(`should return the 'TokenCvvAuthUpdated' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"token_cvv_auth_updated","data":{"id":"6426bbd2-17bd-41bf-883b-1fe970db48ee","store_id":"fc264608-9a9e-495e-844e-a08129a81af4","email":"test@univapay.com","payment_type":"card","active":true,"mode":"live","type":"recurring","confirmed":true,"metadata":{"customer_id":"cust_12345"},"created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:35:50.000000Z","data":{"card":{"cardholder":"TARO YAMADA","exp_month":12,"exp_year":2026,"brand":"visa","last_four":"4242","card_bin":"card_bin0","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"cvv_authorize":{"enabled":true,"status":"current","charge_id":null,"credentials_id":null,"currency":"JPY","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"billing":null,"cvv_authorize_check":null,"three_ds":null,"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(TokenParsingResult.isTokenCvvAuthUpdatedEvent(result)).toBe(true);
  });

  it(`should return the 'TokenCvvAuthCheckUpdated' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"token_cvv_auth_check_updated","data":{"id":"6426bbd2-17bd-41bf-883b-1fe970db48ee","store_id":"fc264608-9a9e-495e-844e-a08129a81af4","email":"test@univapay.com","payment_type":"card","active":true,"mode":"live","type":"recurring","confirmed":true,"metadata":{"customer_id":"cust_12345"},"created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:35:50.000000Z","data":{"card":{"cardholder":"TARO YAMADA","exp_month":12,"exp_year":2026,"brand":"visa","last_four":"4242","card_bin":"card_bin0","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"cvv_authorize":{"enabled":true,"status":"current","charge_id":null,"credentials_id":null,"currency":"JPY","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"billing":null,"cvv_authorize_check":null,"three_ds":null,"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(TokenParsingResult.isTokenCvvAuthCheckUpdatedEvent(result)).toBe(true);
  });

  it(`should return the 'TokenReplaced' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"token_replaced","data":{"id":"6426bbd2-17bd-41bf-883b-1fe970db48ee","store_id":"fc264608-9a9e-495e-844e-a08129a81af4","email":"test@univapay.com","payment_type":"card","active":true,"mode":"live","type":"recurring","confirmed":true,"metadata":{"customer_id":"cust_12345"},"created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:35:50.000000Z","data":{"card":{"cardholder":"TARO YAMADA","exp_month":12,"exp_year":2026,"brand":"visa","last_four":"4242","card_bin":"card_bin0","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"cvv_authorize":{"enabled":true,"status":"current","charge_id":null,"credentials_id":null,"currency":"JPY","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"billing":null,"cvv_authorize_check":null,"three_ds":null,"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(TokenParsingResult.isTokenReplacedEvent(result)).toBe(true);
  });

  it(`should return the 'RecurringTokenDeleted' event`, () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"recurring_token_deleted","data":{"id":"6426bbd2-17bd-41bf-883b-1fe970db48ee","store_id":"fc264608-9a9e-495e-844e-a08129a81af4","email":"test@univapay.com","payment_type":"card","active":true,"mode":"live","type":"recurring","confirmed":true,"metadata":{"customer_id":"cust_12345"},"created_on":"2026-04-09T07:35:50.000000Z","updated_on":"2026-04-09T07:35:50.000000Z","data":{"card":{"cardholder":"TARO YAMADA","exp_month":12,"exp_year":2026,"brand":"visa","last_four":"4242","card_bin":"card_bin0","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"cvv_authorize":{"enabled":true,"status":"current","charge_id":null,"credentials_id":null,"currency":"JPY","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"billing":null,"cvv_authorize_check":null,"three_ds":null,"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const result = parsePayload(payload);
    expect(TokenParsingResult.isRecurringTokenDeletedEvent(result)).toBe(true);
  });

  it(`should return the 'Unknown' event for empty payload`, () => {
    const result = parsePayload('');
    expect(TokenParsingResult.isEventTypeUnknown(result)).toBe(true);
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
  const handler = new TokenHandler();
  return handler.parseEvent(req);
}
