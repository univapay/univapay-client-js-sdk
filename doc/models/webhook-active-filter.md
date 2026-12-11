
# Webhook Active Filter

Filter webhooks by active status. A webhook stopped after failed deliveries is `inactive`.

## Enumeration

`WebhookActiveFilter`

## Fields

| Name |
|  --- |
| `Active` |
| `Inactive` |
| `All` |

## Example

```ts
import { WebhookActiveFilter } from 'univapay-client-sdk';

const webhookActiveFilter = WebhookActiveFilter.Active;
```

