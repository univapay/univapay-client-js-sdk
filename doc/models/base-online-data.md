
# Base Online Data

Base Online Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`BaseOnlineData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `brand` | [`BaseOnlineDataBrand \| undefined`](../../doc/models/base-online-data-brand.md) | Optional | Base Online Data Brand schema. `alipay_china`, `alipay_hk`, `gcash`, `dana`, `truemoney`, `kakaopay`, `tng`, `rabbit_line_pay`, `bpi`, `boost`, `tinaba`, `naver_pay`, `toss_pay`, `maya`, `grab_sg`, `kredivo_id`, `k_plus`, and `kaspi_kz` are Alipay+ regional wallets routed through the `alipay_plus_online` gateway family. |
| `callMethod` | [`BaseOnlineDataCallMethod \| undefined`](../../doc/models/base-online-data-call-method.md) | Optional | Base Online Data Call Method schema. |
| `osType` | [`BaseOnlineDataOsType \| null \| undefined`](../../doc/models/base-online-data-os-type.md) | Optional | Base Online Data Os Type schema. |
| `userIdentifier` | `string \| null \| undefined` | Optional | Consumer specific identifier required by some gateways for fraud prevention. |
| `userIdentifierSource` | [`BaseOnlineDataUserIdentifierSource \| null \| undefined`](../../doc/models/base-online-data-user-identifier-source.md) | Optional | The source of the user identifier |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import { BaseOnlineData } from 'univapay-client-sdk';

const baseOnlineData: BaseOnlineData = {
};
```

