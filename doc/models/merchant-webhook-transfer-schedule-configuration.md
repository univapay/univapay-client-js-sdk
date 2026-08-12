
# Merchant Webhook Transfer Schedule Configuration

Transfer schedule configuration inherited by the merchant.

*This model accepts additional fields of type unknown.*

## Structure

`MerchantWebhookTransferScheduleConfiguration`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `waitPeriod` | `string \| undefined` | Optional | ISO-8601 period before charges become payable. |
| `period` | `string \| undefined` | Optional | Transfer period selected for payouts. |
| `fullPeriodRequired` | `boolean \| null \| undefined` | Optional | Whether the first transfer period must be fully completed. |
| `dayOfWeek` | `string \| null \| undefined` | Optional | Payout day of week when using weekly schedules. |
| `weekOfMonth` | `number \| null \| undefined` | Optional | Week of month used by monthly schedules. |
| `dayOfMonth` | `number \| null \| undefined` | Optional | Day of month used by monthly schedules. |
| `weeklyClosingDay` | `string \| null \| undefined` | Optional | Weekly closing day for balance aggregation. |
| `weeklyPayoutDay` | `string \| null \| undefined` | Optional | Weekly payout day. |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  MerchantWebhookTransferScheduleConfiguration,
} from 'univapay-client-sdk';

const merchantWebhookTransferScheduleConfiguration: MerchantWebhookTransferScheduleConfiguration = {
  waitPeriod: 'P7D',
  period: 'weekly',
  fullPeriodRequired: false,
  weeklyClosingDay: 'sunday',
  weeklyPayoutDay: 'friday',
};
```

