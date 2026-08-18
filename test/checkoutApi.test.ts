/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CheckoutApi,
  CheckoutBankTransferMatchAmount,
  CheckoutInfo,
  CheckoutMode,
  CheckoutPaymentType,
  CheckoutRecurringTokenPrivilege,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('CheckoutApi', () => {
  let controller : CheckoutApi;

  beforeAll(() => {
    controller = new CheckoutApi(testClient);
  });

  it('should Test getCheckoutInfo', async () => {
    const response = await makeApiCall(() => controller.getCheckoutInfo());

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: CheckoutInfo = {
      mode: CheckoutMode.Test,
      recurringTokenPrivilege: CheckoutRecurringTokenPrivilege.None,
      name: 'Test store',
      cardConfiguration: {
        enabled: true,
        debitEnabled: true,
        prepaidEnabled: true,
        debitAuthorizationEnabled: false,
        prepaidAuthorizationEnabled: false,
        onlyDirectCurrency: false,
        forbiddenCardBrands: null,
        allowedCountriesByIp: null,
        foreignCardsAllowed: true,
        failOnNewEmail: null,
        cardLimit: null,
        allowEmptyCvv: null,
        allowDirectTokenCreation: true,
        threeDsRequired: false,
        threeDsAddressRequired: false,
        threeDsSkipEnabled: false,
        threeDsPhoneNumberRequired: true,
      },
      subscriptionConfiguration: {
        enabled: true,
      },
      installmentsConfiguration: {
        enabled: true,
        cardProcessor: {
          revolving: true,
          fixedCycle: true,
        },
        supportedPaymentTypes: [
          CheckoutPaymentType.Card
        ],
        minChargeAmount: {
          amount: 1000,
          amountFormatted: 1000,
          currency: 'JPY',
        },
        maxPayoutPeriod: 'P2Y',
        onlyWithProcessor: true,
      },
      subscriptionPlanConfiguration: {
        enabled: true,
        fixedCycle: true,
        fixedCycleAmount: true,
        supportedPaymentTypes: [
          CheckoutPaymentType.Card
        ],
        minChargeAmount: null,
        maxPayoutPeriod: null,
      },
      checkoutConfiguration: {
        ecEmail: {
          enabled: false,
        },
        ecProducts: {
          enabled: false,
        },
      },
      qrScanConfiguration: {
        enabled: true,
        forbiddenQrScanGateways: null,
      },
      convenienceConfiguration: {
        enabled: true,
        expiration: 'PT720H',
        expirationTimeShift: {
          enabled: false,
        },
      },
      paidyConfiguration: {
        enabled: true,
      },
      paidyPublicKey: null,
      logoImage: null,
      theme: {
        colors: {
          mainBackground: '#FFFFFF',
          secondaryBackground: '#F5F8FC',
          mainColor: '#4C5F85',
          mainText: '#FFFFFF',
          primaryText: '#4C5F85',
          secondaryText: '#4C5F85',
          baseText: '#4C5F85',
          bodyBackground: '#FFFFFF',
        },
      },
      recurringCardChargeCvvConfirmation: {
        enabled: false,
        threshold: null,
      },
      onlineConfiguration: {
        enabled: true,
      },
      bankTransferConfiguration: {
        enabled: true,
        matchAmount: CheckoutBankTransferMatchAmount.Disabled,
        expiration: 'PT72H',
        expirationTimeShift: {
          enabled: false,
        },
        virtualBankAccountsThreshold: 5,
        virtualBankAccountsFetchCount: 10,
        defaultExtensionPeriod: 'PT168H',
        maximumExtensionPeriod: 'PT168H',
        automaticExtensionEnabled: false,
        chargeRequestNotificationEnabled: false,
        chargeRequestCanceledNotificationEnabled: false,
        chargeExpiredNotificationEnabled: false,
        depositReceivedNotificationEnabled: false,
        depositInsufficientNotificationEnabled: false,
        depositExceededNotificationEnabled: false,
        extensionNotificationEnabled: false,
        remindNotificationPeriod: 'PT168H',
        remindNotificationEnabled: false,
      },
      supportedBrands: [
        {
          paymentType: CheckoutPaymentType.Card,
          brand: 'visa',
          cardBrand: 'visa',
          dynamicInfo: false,
          supportAuthCapture: true,
          requiresFullName: false,
          requiresCvv: true,
          countriesAllowed: null,
          supportedCurrencies: null,
          cvvAuth: false,
          installmentCapable: true,
          mcpCapable: false,
          mcpOnly: false,
        },
        {
          paymentType: CheckoutPaymentType.QrMerchant,
          brand: 'alipay_merchant_qr',
          qrBrand: 'alipay_merchant_qr',
          dynamicInfo: false,
          supportAuthCapture: false,
          requiresFullName: false,
          requiresCvv: false,
          countriesAllowed: null,
          supportedCurrencies: null,
          cvvAuth: false,
          installmentCapable: false,
          mcpCapable: false,
          mcpOnly: false,
        }
      ],
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
