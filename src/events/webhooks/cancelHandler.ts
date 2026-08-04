/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { HttpRequest } from '../../core';
import { JSONBig } from '../../jsonBigInt';
import { validateAndMap } from '../../schema';
import { createUnknownEvent } from '../unknownEvent';
import { cancelEventParsingResultSchema } from './cancelEventParsingResult';
import { CancelParsingResult } from './cancelParsingResult';

/** Cancel lifecycle events. */
export class CancelHandler {
  /**
   * Parses the webhook event from the incoming request.
   *
   * @param request The incoming HttpRequest
   * @returns WebhookEventParsingResult if valid, UnknownEvent otherwise
   */
  public parseEvent(request: HttpRequest): CancelParsingResult {
    const requestBody = request.body;

    if (requestBody === undefined) {
      return createUnknownEvent('Missing request body');
    }
    if (requestBody.type !== 'text') {
      return createUnknownEvent('Invalid request body type');
    }

    try {
      const parsedRequestBody = JSONBig.parse(requestBody.content);

      const validationResult = validateAndMap(
        parsedRequestBody,
        cancelEventParsingResultSchema
      );

      if (validationResult.errors) {
        return createUnknownEvent(requestBody.content);
      }

      return validationResult.result;
    } catch (error) {
      return createUnknownEvent(requestBody.content);
    }
  }
}
