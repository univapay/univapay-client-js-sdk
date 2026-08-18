/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  BankTransferLedgerBankLedgerType,
  BankTransferLedgerList,
  BankTransferLedgerMode,
  Charge,
  ChargeCaptureRequest,
  ChargeCreateRequest,
  ChargeList,
  ChargeMode,
  ChargesApi,
  ChargeStatus,
  ChargeTransactionTokenType,
  ChargeUpdateRequest,
  CursorDirectionQuery,
  CustomsDeclarationCreateRequest,
  CustomsDeclarationPatchRequest,
  CustomsDeclarationWebhookData,
  CustomsDeclarationWebhookStatus,
  IssuerToken,
  IssuerTokenCallMethod,
  IssuerTokenPaymentType,
  ModeQuery,
  ThreeDsIssuerToken,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('ChargesApi', () => {
  let controller : ChargesApi;

  beforeAll(() => {
    controller = new ChargesApi(testClient);
  });

  it('should Test createCharge', async () => {
    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: ChargeCreateRequest = {
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      amount: 1000,
      currency: 'JPY',
      metadata: {
        orderId: '12345',
      },
      redirect: {
        endpoint: 'https://test.url/',
      },
    };

    const response = await makeApiCall(
      () => controller.createCharge(idempotencyKey, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Charge = {
      id: '11ef32c2-4010-a312-aaff-4b63e4d5f92d',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      transactionTokenType: ChargeTransactionTokenType.Recurring,
      subscriptionId: null,
      merchantTransactionId: null,
      requestedAmount: 1000,
      requestedCurrency: 'JPY',
      requestedAmountFormatted: 1000,
      chargedAmount: null,
      chargedCurrency: null,
      chargedAmountFormatted: null,
      feeAmount: null,
      feeCurrency: null,
      feeAmountFormatted: null,
      onlyDirectCurrency: false,
      captureAt: null,
      descriptor: null,
      descriptorPhoneNumber: null,
      status: ChargeStatus.Pending,
      error: null,
      metadata: {
        orderId: '12345',
      },
      mode: ChargeMode.Test,
      createdOn: '2024-06-25T07:12:15.16452Z',
      redirect: {
        endpoint: 'https://test.url/',
        redirectId: '11ef32c2-40cf-f772-8325-1798abb1110d',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listAllCharges', async () => {
    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const lastFour = '4242';

    const name = 'TARO YAMADA';

    const expMonth = 12;

    const expYear = 2026;

    const from = '2026-04-01T00:00:00Z';

    const to = '2026-04-30T23:59:59.999000Z';

    const email = 'user@example.com';

    const phone = '+8108012341234';

    const amountFrom = 1000;

    const amountTo = 5000;

    const currency = 'JPY';

    const mode = ModeQuery.Live;

    const metadata = 'order_id: 12345';

    const transactionTokenId = 'f33b673e-564c-4645-ae17-ca03846a86b7';

    const response = await makeApiCall(
      () => controller.listAllCharges(
        limit,
        cursor,
        cursorDirection,
        lastFour,
        name,
        expMonth,
        expYear,
        from,
        to,
        email,
        phone,
        amountFrom,
        amountTo,
        currency,
        mode,
        metadata,
        transactionTokenId
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ChargeList = {
      items: [
        {
          id: '11ef3500-1a2b-4c3d-8e4f-a1b2c3d4e5f0',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef3501-2b3c-4d5e-9f60-b2c3d4e5f011',
          transactionTokenType: ChargeTransactionTokenType.OneTime,
          subscriptionId: null,
          merchantTransactionId: null,
          requestedAmount: 1000,
          requestedCurrency: 'JPY',
          requestedAmountFormatted: 1000,
          chargedAmount: 1000,
          chargedCurrency: 'JPY',
          chargedAmountFormatted: 1000,
          feeAmount: null,
          feeCurrency: null,
          feeAmountFormatted: null,
          onlyDirectCurrency: false,
          captureAt: null,
          descriptor: null,
          descriptorPhoneNumber: null,
          status: ChargeStatus.Successful,
          error: {
          },
          metadata: {
            orderId: 'ORD-2001',
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-09T07:35:50.000000Z',
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_TEST店舗',
          redirect: {
          },
        },
        {
          id: '11ef3502-3c4d-5e6f-a071-c3d4e5f01122',
          storeId: '22af6520-d53e-764d-9d4e-ef01b66fa6d1',
          transactionTokenId: '11ef3503-4d5e-6f70-b182-d4e5f0112233',
          transactionTokenType: ChargeTransactionTokenType.Recurring,
          subscriptionId: null,
          merchantTransactionId: null,
          requestedAmount: 1250,
          requestedCurrency: 'USD',
          requestedAmountFormatted: 12.5,
          chargedAmount: 1250,
          chargedCurrency: 'USD',
          chargedAmountFormatted: 12.5,
          feeAmount: null,
          feeCurrency: null,
          feeAmountFormatted: null,
          onlyDirectCurrency: false,
          captureAt: null,
          descriptor: null,
          descriptorPhoneNumber: null,
          status: ChargeStatus.Successful,
          error: {
          },
          metadata: {
            orderId: 'ORD-2002',
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-10T10:20:11.000000Z',
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_Online店舗',
          redirect: {
          },
        },
        {
          id: '11ef3504-5e6f-7081-c293-e5f001223344',
          storeId: '33af7631-e64f-875e-ae5f-f012c77fb7e2',
          transactionTokenId: '11ef3505-6f70-8192-d3a4-f00112233455',
          transactionTokenType: ChargeTransactionTokenType.OneTime,
          subscriptionId: null,
          merchantTransactionId: null,
          requestedAmount: 5000,
          requestedCurrency: 'JPY',
          requestedAmountFormatted: 5000,
          chargedAmount: 5000,
          chargedCurrency: 'JPY',
          chargedAmountFormatted: 5000,
          feeAmount: null,
          feeCurrency: null,
          feeAmountFormatted: null,
          onlyDirectCurrency: false,
          captureAt: null,
          descriptor: null,
          descriptorPhoneNumber: null,
          status: ChargeStatus.Successful,
          error: {
          },
          metadata: {
            orderId: 'ORD-2003',
          },
          mode: ChargeMode.Live,
          createdOn: '2026-04-11T14:22:08.000000Z',
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_Osaka店舗',
          redirect: {
          },
        }
      ],
      hasMore: false,
      totalHits: 3,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listStoreCharges', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const limit = 10;

    const cursor = '3541d4fa-596d-428e-8a36-f274e1b3d505';

    const cursorDirection = CursorDirectionQuery.Desc;

    const lastFour = '4242';

    const name = 'TARO YAMADA';

    const expMonth = 12;

    const expYear = 2026;

    const from = '2026-04-01T00:00:00Z';

    const to = '2026-04-30T23:59:59.999000Z';

    const email = 'user@example.com';

    const phone = '+8108012341234';

    const amountFrom = 1000;

    const amountTo = 5000;

    const currency = 'JPY';

    const mode = ModeQuery.Live;

    const metadata = 'order_id: 12345';

    const transactionTokenId = 'f33b673e-564c-4645-ae17-ca03846a86b7';

    const response = await makeApiCall(
      () => controller.listStoreCharges(
        storeId,
        limit,
        cursor,
        cursorDirection,
        lastFour,
        name,
        expMonth,
        expYear,
        from,
        to,
        email,
        phone,
        amountFrom,
        amountTo,
        currency,
        mode,
        metadata,
        transactionTokenId
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ChargeList = {
      items: [
        {
          id: '11ef32c4-9ea8-169c-a6c8-bfc29867a226',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef32c4-9e89-0cac-bd63-17b9a26af61b',
          transactionTokenType: ChargeTransactionTokenType.OneTime,
          subscriptionId: null,
          merchantTransactionId: null,
          requestedAmount: 1000,
          requestedCurrency: 'JPY',
          requestedAmountFormatted: 1000,
          chargedAmount: 1000,
          chargedCurrency: 'JPY',
          chargedAmountFormatted: 1000,
          feeAmount: null,
          feeCurrency: null,
          feeAmountFormatted: null,
          onlyDirectCurrency: false,
          captureAt: null,
          descriptor: null,
          descriptorPhoneNumber: null,
          status: ChargeStatus.Successful,
          error: {
          },
          metadata: {
            univapayName: 'taro yamada',
            univapayPhoneNumber: '8029854583',
          },
          mode: ChargeMode.Test,
          createdOn: '2024-06-25T07:29:12.854865Z',
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_TEST店舗',
          redirect: {
          },
        },
        {
          id: '11ef32c3-3cfe-3bc0-abed-0bb96f792078',
          storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
          transactionTokenId: '11ef32c3-3cdd-df92-9dce-c346b9fdf088',
          transactionTokenType: ChargeTransactionTokenType.OneTime,
          subscriptionId: null,
          merchantTransactionId: null,
          requestedAmount: 1000,
          requestedCurrency: 'JPY',
          requestedAmountFormatted: 1000,
          chargedAmount: 1000,
          chargedCurrency: 'JPY',
          chargedAmountFormatted: 1000,
          feeAmount: null,
          feeCurrency: null,
          feeAmountFormatted: null,
          onlyDirectCurrency: false,
          captureAt: null,
          descriptor: null,
          descriptorPhoneNumber: null,
          status: ChargeStatus.Successful,
          error: {
          },
          metadata: {
            orderId: '12345',
          },
          mode: ChargeMode.Test,
          createdOn: '2024-06-25T07:19:19.507637Z',
          merchantName: '管理画面ガイド',
          storeName: '管理画面ガイド_TEST店舗',
          redirect: {
          },
        }
      ],
      hasMore: false,
      totalHits: 2,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getCharge', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const polling = true;

    const response = await makeApiCall(
      () => controller.getCharge(storeId, id, polling)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Charge = {
      id: '11ef32c2-4010-a312-aaff-4b63e4d5f92d',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      transactionTokenType: ChargeTransactionTokenType.Recurring,
      subscriptionId: null,
      merchantTransactionId: null,
      requestedAmount: 1000,
      requestedCurrency: 'JPY',
      requestedAmountFormatted: 1000,
      chargedAmount: 1000,
      chargedCurrency: 'JPY',
      chargedAmountFormatted: 1000,
      feeAmount: null,
      feeCurrency: null,
      feeAmountFormatted: null,
      onlyDirectCurrency: false,
      captureAt: null,
      descriptor: null,
      descriptorPhoneNumber: null,
      status: ChargeStatus.Successful,
      error: null,
      metadata: {
        orderId: '12345',
      },
      mode: ChargeMode.Test,
      createdOn: '2024-06-25T07:12:15.16452Z',
      redirect: {
        endpoint: 'https://test.url/',
        redirectId: '11ef32c2-40cf-f772-8325-1798abb1110d',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateCharge', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: ChargeUpdateRequest = {
      metadata: {
        orderId: '1234',
      },
    };

    const response = await makeApiCall(
      () => controller.updateCharge(storeId, id, idempotencyKey, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: Charge = {
      id: '11ef32c2-4010-a312-aaff-4b63e4d5f92d',
      storeId: '11edf541-c42d-653c-8c3d-dfe0a55f95c0',
      transactionTokenId: '11ef32a7-3a71-8662-803f-1bc27702eeec',
      transactionTokenType: ChargeTransactionTokenType.Recurring,
      subscriptionId: null,
      merchantTransactionId: null,
      requestedAmount: 1000,
      requestedCurrency: 'JPY',
      requestedAmountFormatted: 1000,
      chargedAmount: 1000,
      chargedCurrency: 'JPY',
      chargedAmountFormatted: 1000,
      feeAmount: null,
      feeCurrency: null,
      feeAmountFormatted: null,
      onlyDirectCurrency: false,
      captureAt: null,
      descriptor: null,
      descriptorPhoneNumber: null,
      status: ChargeStatus.Successful,
      error: null,
      metadata: {
        orderId: '1234',
      },
      mode: ChargeMode.Test,
      createdOn: '2024-06-25T07:12:15.16452Z',
      redirect: {
        endpoint: 'https://test.url/',
        redirectId: '11ef32c2-40cf-f772-8325-1798abb1110d',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test captureCharge', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const body: ChargeCaptureRequest = {
      amount: 1000,
      currency: 'JPY',
    };

    const response = await makeApiCall(
      () => controller.captureCharge(storeId, id, idempotencyKey, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected = {  };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getChargeIssuerToken', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.getChargeIssuerToken(storeId, id)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: IssuerToken = {
      paymentType: IssuerTokenPaymentType.Online,
      issuerToken: 'http://test.com/action',
      callMethod: IssuerTokenCallMethod.HttpPost,
      payload: {
        requestData: 'example_value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getChargeThreeDsIssuerToken', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.getChargeThreeDsIssuerToken(storeId, id)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ThreeDsIssuerToken = {
      paymentType: 'card',
      issuerToken: 'http://test.com/action',
      callMethod: 'http_post',
      contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
      payload: {
        requestData: 'example_value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listBankTransferLedgers', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const id = 'c4e87129-cad4-47fb-8ded-b4c0a4ae0dd4';

    const response = await makeApiCall(
      () => controller.listBankTransferLedgers(storeId, id)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankTransferLedgerList = {
      items: [
        {
          bankLedgerType: BankTransferLedgerBankLedgerType.Payment,
          amount: 1000,
          balance: 0,
          virtualBankAccountHolderName: 'test holder name',
          virtualBankAccountNumber: '1234567',
          virtualAccountId: 'test account id',
          transactionDate: '2024-06-25',
          transactionTimestamp: '2024-06-25T07:29:16.367347Z',
          mode: BankTransferLedgerMode.Test,
          createdOn: '2024-06-25T07:29:16.373181Z',
        },
        {
          bankLedgerType: BankTransferLedgerBankLedgerType.Deposit,
          amount: 1000,
          balance: 1000,
          virtualBankAccountHolderName: 'test holder name',
          virtualBankAccountNumber: '1234567',
          virtualAccountId: 'test account id',
          transactionDate: '2024-06-25',
          transactionTimestamp: '2024-06-25T07:29:16.36731Z',
          mode: BankTransferLedgerMode.Test,
          createdOn: '2024-06-25T07:29:16.368093Z',
        }
      ],
      hasMore: false,
      totalHits: 2,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test createCustomsDeclaration', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const body: CustomsDeclarationCreateRequest = {
      customs: 'TOKYO',
      merchantCustomsNo: '1234567890',
      certificateId: 'AB1234567',
      certificateName: 'TARO YAMADA',
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.createCustomsDeclaration(
        storeId,
        chargeId,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: CustomsDeclarationWebhookData = {
      id: '11ef0000-0000-4000-8000-000000000040',
      chargeId: '11ef0000-0000-4000-8000-000000000001',
      merchantId: '11ef0000-0000-4000-8000-000000000020',
      storeId: '11ef0000-0000-4000-8000-000000000022',
      mode: 'test',
      gateway: 'wechat_online',
      declaration: {
        customs: 'TOKYO',
        merchantCustomsNo: '1234567890',
        certificateId: 'AB1234567',
        certificateName: 'TARO YAMADA',
      },
      declarationResult: {
      },
      status: CustomsDeclarationWebhookStatus.Pending,
      error: null,
      createdOn: '2026-04-09T07:35:50.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test createCustomsDeclaration1', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const body: CustomsDeclarationCreateRequest = {
      customs: 'TOKYO',
      merchantCustomsNo: '1234567890',
      certificateId: 'AB1234567',
      certificateName: 'TARO YAMADA',
    };

    // Build a one-off client with Prefer: code=201 so Prism returns the 201 response
    const preferredController = new ChargesApi(
      testClient.withConfiguration({ unstable_httpClientOptions: { headers: { Prefer: 'code=201' } } })
    );

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => preferredController.createCustomsDeclaration(
        storeId,
        chargeId,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: CustomsDeclarationWebhookData = {
      id: '11ef0000-0000-4000-8000-000000000040',
      chargeId: '11ef0000-0000-4000-8000-000000000001',
      merchantId: '11ef0000-0000-4000-8000-000000000020',
      storeId: '11ef0000-0000-4000-8000-000000000022',
      mode: 'test',
      gateway: 'wechat_online',
      declaration: {
        customs: 'TOKYO',
        merchantCustomsNo: '1234567890',
        certificateId: 'AB1234567',
        certificateName: 'TARO YAMADA',
      },
      declarationResult: {
      },
      status: CustomsDeclarationWebhookStatus.Pending,
      error: null,
      createdOn: '2026-04-09T07:35:50.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getCustomsDeclaration', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const id = '11ef0000-0000-4000-8000-000000000040';

    const polling = false;

    const response = await makeApiCall(
      () => controller.getCustomsDeclaration(storeId, chargeId, id, polling)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: CustomsDeclarationWebhookData = {
      id: '11ef0000-0000-4000-8000-000000000040',
      chargeId: '11ef0000-0000-4000-8000-000000000001',
      merchantId: '11ef0000-0000-4000-8000-000000000020',
      storeId: '11ef0000-0000-4000-8000-000000000022',
      mode: 'test',
      gateway: 'wechat_online',
      declaration: {
        customs: 'TOKYO',
        merchantCustomsNo: '1234567890',
        certificateId: 'AB1234567',
        certificateName: 'TARO YAMADA',
      },
      declarationResult: {
        approvingAuthority: 'TOKYO',
        tradeId: 'wx_trade_12345',
        transactionId: 'wx_txn_12345',
        chargeTransactionId: 'wx_charge_12345',
      },
      status: CustomsDeclarationWebhookStatus.Successful,
      error: null,
      createdOn: '2026-04-09T07:35:50.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test patchCustomsDeclaration', async () => {
    const storeId = '0cab399b-5621-425b-993b-f8507eba1e78';

    const chargeId = '6efb4e5c-690a-40f3-a4f1-0e19c5f84e98';

    const id = '11ef0000-0000-4000-8000-000000000040';

    const body: CustomsDeclarationPatchRequest = {
      merchantCustomsNo: '1234567891',
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.patchCustomsDeclaration(
        storeId,
        chargeId,
        id,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: CustomsDeclarationWebhookData = {
      id: '11ef0000-0000-4000-8000-000000000040',
      chargeId: '11ef0000-0000-4000-8000-000000000001',
      merchantId: '11ef0000-0000-4000-8000-000000000020',
      storeId: '11ef0000-0000-4000-8000-000000000022',
      mode: 'test',
      gateway: 'wechat_online',
      declaration: {
        customs: 'TOKYO',
        merchantCustomsNo: '1234567891',
        certificateId: 'AB1234567',
        certificateName: 'TARO YAMADA',
      },
      declarationResult: {
      },
      status: CustomsDeclarationWebhookStatus.Pending,
      error: null,
      createdOn: '2026-04-09T07:35:50.000000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
