/**
 * Custom test (not auto-generated): verifies APIMatic dynamic error messages.
 *
 * Forces Prism to return the 400 BadRequest example via `Prefer: code=400` and
 * asserts two things:
 *   1. the thrown error's MESSAGE is interpolated from the response body
 *      (contains the `code`), proving the x-operation-settings ErrorTemplates
 *      took effect;
 *   2. the full typed `errors[]` array is still accessible on the exception,
 *      proving the array is not lost (templates only shape the message string).
 */

import { ApiError, ChargesApi } from '../src';
import { testClient } from './testClient.js';

describe('Dynamic error messages', () => {
  const controller = new ChargesApi(
    testClient.withConfiguration({
      unstable_httpClientOptions: { headers: { Prefer: 'code=400' } },
    })
  );

  it('interpolates the response code into the exception message and preserves errors[]', async () => {
    expect.assertions(4);

    try {
      await controller.createCharge();
    } catch (error) {
      const apiError = error as ApiError<{
        status: string;
        code: string;
        errors?: Array<{ field?: string; reason?: string }>;
      }>;

      // 1. Dynamic message: the template "{$response.body#/code}" was interpolated.
      expect(apiError.statusCode).toBe(400);
      expect(apiError.message).toContain('VALIDATION_ERROR');

      // 2. Array preserved: full typed errors[] is readable off the exception.
      const errors = apiError.result.errors ?? [];
      expect(errors.length).toBeGreaterThanOrEqual(1);
      expect(errors[0].reason).toBe('INVALID_CARD_NUMBER');
    }
  });
});
