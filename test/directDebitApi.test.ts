/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CursorDirectionQuery,
  DirectDebitApi,
  DirectDebitBankAccount,
  DirectDebitBankAccountCreateRequest,
  DirectDebitBankAccountList,
  DirectDebitBankAccountStatus,
  DirectDebitBankAccountType,
  DirectDebitBankAccountUpdateRequest,
  DirectDebitBankTransfer,
  DirectDebitBankTransferCreateRequest,
  DirectDebitBankTransferError,
  DirectDebitBankTransferList,
  DirectDebitBankTransferLock,
  DirectDebitBankTransferPatchRequest,
  DirectDebitBankTransferStatus,
  DirectDebitDebitDate,
  DirectDebitMerchantConfiguration,
  DirectDebitNotificationConfiguration,
  DirectDebitRegistrationOrigin,
  DirectDebitSchedule,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('DirectDebitApi', () => {
  let controller : DirectDebitApi;

  beforeAll(() => {
    controller = new DirectDebitApi(testClient);
  });

  it('should Test getDirectDebitConfiguration', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const response = await makeApiCall(
      () => controller.getDirectDebitConfiguration(merchantId)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitMerchantConfiguration = {
      legacyId: '1283794',
      enabled: true,
      debitDate: DirectDebitDebitDate.Fourteen,
      consignorCode: '135456',
      classifier: '99',
      signature: 'モモサン',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getDirectDebitNotificationConfiguration', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const response = await makeApiCall(
      () => controller.getDirectDebitNotificationConfiguration(merchantId)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitNotificationConfiguration = {
      notifyDeadlineMailing: true,
      notifyDeadlineDebit: true,
      notifyDebitUpdate: false,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getDirectDebitCurrentSchedule', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const response = await makeApiCall(
      () => controller.getDirectDebitCurrentSchedule(merchantId)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitSchedule = {
      merchantBankAccountTransferDate: '2026-03-14',
      merchantBankAccountRegistrationDeadline: '2026-02-20',
      merchantBankTransferUploadDeadline: '2026-03-04',
      platformResultRegistrationDate: '2026-03-24',
      platformScheduledPayout: '2026-03-31',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listDirectDebitBankAccounts', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const limit = 10;

    const cursor = '1098116';

    const cursorDirection = CursorDirectionQuery.Desc;

    const userNumber = 'SD02688328';

    const bankAccountId = '1098116';

    const bankCode = '0012';

    const bankName = 'ﾗｸﾃﾝｷﾞﾝｺｳ';

    const branchCode = '120';

    const bankAccountType = DirectDebitBankAccountType.Regular;

    const bankAccountNumber = '1234567';

    const bankAccountName = 'ﾀﾅｶﾕﾐｺ';

    const registrationOrigin = DirectDebitRegistrationOrigin.MerchantConsole;

    const bankAccountStatus = DirectDebitBankAccountStatus.Active;

    const from = '2026-04-01T00:00:00.000Z';

    const to = '2026-04-30T23:59:59.999Z';

    const response = await makeApiCall(
      () => controller.listDirectDebitBankAccounts(
        merchantId,
        limit,
        cursor,
        cursorDirection,
        userNumber,
        bankAccountId,
        bankCode,
        bankName,
        branchCode,
        bankAccountType,
        bankAccountNumber,
        bankAccountName,
        registrationOrigin,
        bankAccountStatus,
        from,
        to
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankAccountList = {
      items: [
        {
          id: '1098116',
          legacyStoreId: '1283794',
          merchantId: '01234567-89ab-cdef-0123-456789abcdef',
          userNumber: 'SD02688328',
          bankCode: '0012',
          bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
          branchCode: '120',
          bankAccountType: DirectDebitBankAccountType.Regular,
          bankAccountName: 'ﾀﾅｶﾕﾐｺ',
          bankAccountNumber: '1234567',
          registrationOrigin: DirectDebitRegistrationOrigin.MerchantConsole,
          status: DirectDebitBankAccountStatus.Active,
          createdOn: '2026-04-09T07:35:50.000Z',
          updatedOn: '2026-04-09T07:35:50.000Z',
        },
        {
          id: '1098117',
          legacyStoreId: '1283794',
          merchantId: '01234567-89ab-cdef-0123-456789abcdef',
          userNumber: 'SD02688329',
          bankCode: '0009',
          bankName: 'ﾐﾂｲｽﾐﾄﾓ',
          branchCode: '221',
          bankAccountType: DirectDebitBankAccountType.Current,
          bankAccountName: 'ｽｽﾞｷﾀﾛｳ',
          bankAccountNumber: '7654321',
          registrationOrigin: DirectDebitRegistrationOrigin.Anywhere,
          status: DirectDebitBankAccountStatus.Inactive,
          createdOn: '2026-04-10T09:12:04.000Z',
          updatedOn: '2026-04-12T11:03:41.000Z',
        }
      ],
      hasMore: false,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test createDirectDebitBankAccount', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const body: DirectDebitBankAccountCreateRequest = {
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.createDirectDebitBankAccount(
        merchantId,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankAccount = {
      id: '1098116',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      registrationOrigin: DirectDebitRegistrationOrigin.MerchantConsole,
      status: DirectDebitBankAccountStatus.Active,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-09T07:35:50.000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getDirectDebitBankAccount', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const bankAccountId = '1098116';

    const response = await makeApiCall(
      () => controller.getDirectDebitBankAccount(merchantId, bankAccountId)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankAccount = {
      id: '1098116',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      registrationOrigin: DirectDebitRegistrationOrigin.MerchantConsole,
      status: DirectDebitBankAccountStatus.Active,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-09T07:35:50.000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateDirectDebitBankAccount', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const bankAccountId = '1098116';

    const body: DirectDebitBankAccountUpdateRequest = {
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.updateDirectDebitBankAccount(
        merchantId,
        bankAccountId,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankAccount = {
      id: '1098116',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      registrationOrigin: DirectDebitRegistrationOrigin.MerchantConsole,
      status: DirectDebitBankAccountStatus.Active,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-09T07:35:50.000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test deactivateDirectDebitBankAccount', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const bankAccountId = '1098116';

    const response = await makeApiCall(
      () => controller.deactivateDirectDebitBankAccount(
        merchantId,
        bankAccountId
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankAccount = {
      id: '1098116',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      registrationOrigin: DirectDebitRegistrationOrigin.MerchantConsole,
      status: DirectDebitBankAccountStatus.Inactive,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-14T02:11:07.000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test reenableDirectDebitBankAccount', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const bankAccountId = '1098116';

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.reenableDirectDebitBankAccount(
        merchantId,
        bankAccountId,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankAccount = {
      id: '1098116',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      registrationOrigin: DirectDebitRegistrationOrigin.MerchantConsole,
      status: DirectDebitBankAccountStatus.Active,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-09T07:35:50.000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test createDirectDebitBankTransfer', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const bankAccountId = '1098116';

    const body: DirectDebitBankTransferCreateRequest = {
      amount: BigInt(1000),
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.createDirectDebitBankTransfer(
        merchantId,
        bankAccountId,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankTransfer = {
      id: '2594976',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      bankAccountId: '1098116',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      amount: BigInt(1000),
      debitDate: DirectDebitDebitDate.Fourteen,
      calculatedDebitDate: '2026-03-14',
      lock: DirectDebitBankTransferLock.Unlocked,
      status: DirectDebitBankTransferStatus.Awaiting,
      error: null,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-09T07:35:50.000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test listDirectDebitBankTransfers', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const limit = 10;

    const cursor = '1098116';

    const cursorDirection = CursorDirectionQuery.Desc;

    const bankTransferId = '2594976';

    const bankTransferStart = '2026-01';

    const bankTransferEnd = '2026-03';

    const debitDate = DirectDebitDebitDate.Fourteen;

    const userNumber = 'SD02688328';

    const bankAccountNumber = '1234567';

    const bankAccountName = 'ﾀﾅｶﾕﾐｺ';

    const lockStatus = DirectDebitBankTransferLock.Unlocked;

    const bankTransferStatus = DirectDebitBankTransferStatus.Awaiting;

    const response = await makeApiCall(
      () => controller.listDirectDebitBankTransfers(
        merchantId,
        limit,
        cursor,
        cursorDirection,
        bankTransferId,
        bankTransferStart,
        bankTransferEnd,
        debitDate,
        userNumber,
        bankAccountNumber,
        bankAccountName,
        lockStatus,
        bankTransferStatus
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankTransferList = {
      items: [
        {
          id: '2594976',
          legacyStoreId: '1283794',
          merchantId: '01234567-89ab-cdef-0123-456789abcdef',
          bankAccountId: '1098116',
          userNumber: 'SD02688328',
          bankCode: '0012',
          bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
          branchCode: '120',
          bankAccountType: DirectDebitBankAccountType.Regular,
          bankAccountName: 'ﾀﾅｶﾕﾐｺ',
          bankAccountNumber: '1234567',
          amount: BigInt(1000),
          debitDate: DirectDebitDebitDate.Fourteen,
          calculatedDebitDate: '2026-03-14',
          lock: DirectDebitBankTransferLock.Unlocked,
          status: DirectDebitBankTransferStatus.Awaiting,
          error: null,
          createdOn: '2026-04-09T07:35:50.000Z',
          updatedOn: '2026-04-09T07:35:50.000Z',
        },
        {
          id: '2594977',
          legacyStoreId: '1283794',
          merchantId: '01234567-89ab-cdef-0123-456789abcdef',
          bankAccountId: '1098117',
          userNumber: 'SD02688329',
          bankCode: '0009',
          bankName: 'ﾐﾂｲｽﾐﾄﾓ',
          branchCode: '221',
          bankAccountType: DirectDebitBankAccountType.Current,
          bankAccountName: 'ｽｽﾞｷﾀﾛｳ',
          bankAccountNumber: '7654321',
          amount: BigInt(1850),
          debitDate: DirectDebitDebitDate.TwentySeven,
          calculatedDebitDate: '2026-03-27',
          lock: DirectDebitBankTransferLock.Locked,
          status: DirectDebitBankTransferStatus.Failed,
          error: DirectDebitBankTransferError.InsufficientFunds,
          createdOn: '2026-04-10T09:12:04.000Z',
          updatedOn: '2026-04-12T11:03:41.000Z',
        }
      ],
      hasMore: false,
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test getDirectDebitBankTransfer', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const bankTransferId = '2594976';

    const response = await makeApiCall(
      () => controller.getDirectDebitBankTransfer(merchantId, bankTransferId)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankTransfer = {
      id: '2594976',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      bankAccountId: '1098116',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      amount: BigInt(1000),
      debitDate: DirectDebitDebitDate.Fourteen,
      calculatedDebitDate: '2026-03-14',
      lock: DirectDebitBankTransferLock.Unlocked,
      status: DirectDebitBankTransferStatus.Awaiting,
      error: null,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-09T07:35:50.000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test updateDirectDebitBankTransfer', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const bankTransferId = '2594976';

    const body: DirectDebitBankTransferPatchRequest = {
      amount: BigInt(1850),
    };

    const idempotencyKey = 'f64be872-353d-4c3c-84cb-3dc617fe89f7';

    const response = await makeApiCall(
      () => controller.updateDirectDebitBankTransfer(
        merchantId,
        bankTransferId,
        body,
        idempotencyKey
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DirectDebitBankTransfer = {
      id: '2594976',
      legacyStoreId: '1283794',
      merchantId: '01234567-89ab-cdef-0123-456789abcdef',
      bankAccountId: '1098116',
      userNumber: 'SD02688328',
      bankCode: '0012',
      bankName: 'ﾗｸﾃﾝｷﾞﾝｺｳ',
      branchCode: '120',
      bankAccountType: DirectDebitBankAccountType.Regular,
      bankAccountName: 'ﾀﾅｶﾕﾐｺ',
      bankAccountNumber: '1234567',
      amount: BigInt(1000),
      debitDate: DirectDebitDebitDate.Fourteen,
      calculatedDebitDate: '2026-03-14',
      lock: DirectDebitBankTransferLock.Unlocked,
      status: DirectDebitBankTransferStatus.Awaiting,
      error: null,
      createdOn: '2026-04-09T07:35:50.000Z',
      updatedOn: '2026-04-09T07:35:50.000Z',
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test deleteDirectDebitBankTransfer', async () => {
    const merchantId = '01234567-89ab-cdef-0123-456789abcdef';

    const bankTransferId = '2594976';

    const response = await makeApiCall(
      () => controller.deleteDirectDebitBankTransfer(
        merchantId,
        bankTransferId
      )
    );

    expect(response.statusCode).toBe(204);
  });
});
