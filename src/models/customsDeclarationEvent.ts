/**
 * UnivapayClientSdk
 *
 * This file was automatically generated for Univapay by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Schema, stringEnum } from '../schema.js';

/**
 * Enum for CustomsDeclarationEvent
 */
export enum CustomsDeclarationEvent {
  CustomsDeclarationFinished = 'customs_declaration_finished',
}

/**
 * Schema for CustomsDeclarationEvent
 */
export const customsDeclarationEventSchema: Schema<CustomsDeclarationEvent> = stringEnum(
  CustomsDeclarationEvent
);
