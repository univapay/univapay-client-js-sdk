import axios from 'axios';
import http from 'http';
import app from './apps/chargeApp';

let server: http.Server;
const PORT = 4000;
const BASE_URL = `http://localhost:${PORT}`;

beforeAll((done) => {
  server = app.listen(PORT, () => {
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

describe('framework integration test', () => {
  it(`should respond with 200 for valid OrderCreated event`, async () => {
    const payload = '{"id":"11ef0000-0000-4000-8000-000000000001","event":"charge_updated","data":{"id":"6efb4e5c-690a-40f3-a4f1-0e19c5f84e98","store_id":"11edf541-c42d-653c-8c3d-dfe0a55f95c0","transaction_token_id":"11ef32a7-3a71-8662-803f-1bc27702eeec","transaction_token_type":"recurring","subscription_id":"11ef335e-9aa5-c54a-8313-7f9847da313a","requested_amount":1250,"requested_currency":"USD","requested_amount_formatted":12.5,"charged_amount":1250,"charged_currency":"USD","charged_amount_formatted":12.5,"only_direct_currency":false,"status":"successful","error":null,"mode":"test","created_on":"2024-06-26T01:51:30.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}},"created_on":"2026-04-09T07:35:50.000000Z","exampleAdditionalProperty":{"key1":"val1","key2":"val2"}}';
    const res = await axios.post(`${BASE_URL}/webhooks`, payload, {
      headers: {
        'Content-Type': 'application/json'},
    });

    expect(res.status).toBe(200);
  });
});
