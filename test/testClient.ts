/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Client, Configuration, Environment } from '../src';

export const testClient = new Client(createConfigurationFromEnvironment());

function createConfigurationFromEnvironment(): Partial<Configuration> {
  const config: Partial<Configuration> = {};

  const environment = process.env.UNIVAPAY_CLIENT_SDK_ENVIRONMENT;
  const baseUrl = process.env.UNIVAPAY_CLIENT_SDK_BASE_URL;
  const directDebitBaseUrl = process.env.UNIVAPAY_CLIENT_SDK_DIRECT_DEBIT_BASE_URL;
  const timeout = process.env.UNIVAPAY_CLIENT_SDK_TIMEOUT;
  const secretKey = process.env.UNIVAPAY_CLIENT_SDK_SECRET_KEY;
  const jwtToken = process.env.UNIVAPAY_CLIENT_SDK_JWT_TOKEN;

  if (environment !== undefined) {
    config.environment = environment as Environment;
  }

  if (baseUrl !== undefined) {
    config.baseUrl = baseUrl;
  }

  if (directDebitBaseUrl !== undefined) {
    config.directDebitBaseUrl = directDebitBaseUrl;
  }

  if (timeout !== undefined && timeout !== '') {
    config.timeout = parseInt(timeout);
  }

  if (secretKey !== undefined && jwtToken !== undefined) {
    config.bearerAuthCredentials = { secretKey, jwtToken };
  }

  return config;
}
