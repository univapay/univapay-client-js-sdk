
# Base Online Data

Base Online Data schema.

*This model accepts additional fields of type unknown.*

## Structure

`BaseOnlineData`

## Fields

| Name | Type | Tags | Description |
|  --- | --- | --- | --- |
| `brand` | [`BaseOnlineDataBrand \| undefined`](../../doc/models/base-online-data-brand.md) | Optional | Base Online Data Brand schema. |
| `callMethod` | [`BaseOnlineDataCallMethod \| undefined`](../../doc/models/base-online-data-call-method.md) | Optional | Base Online Data Call Method schema. |
| `osType` | [`BaseOnlineDataOsType \| null \| undefined`](../../doc/models/base-online-data-os-type.md) | Optional | Base Online Data Os Type schema. |
| `userIdentifier` | `string \| null \| undefined` | Optional | Consumer specific identifier required by some gateways for fraud prevention. |
| `userIdentifierSource` | [`BaseOnlineDataUserIdentifierSource \| null \| undefined`](../../doc/models/base-online-data-user-identifier-source.md) | Optional | The source of the user identifier |
| `additionalProperties` | `Record<string, unknown>` | Optional | - |

## Example

```ts
import {
  BaseOnlineData,
  BaseOnlineDataBrand,
  BaseOnlineDataCallMethod,
  BaseOnlineDataOsType,
  BaseOnlineDataUserIdentifierSource,
} from 'univapay-client-sdk';

const baseOnlineData: BaseOnlineData = {
  brand: BaseOnlineDataBrand.PayPayOnline,
  callMethod: BaseOnlineDataCallMethod.Web,
  osType: BaseOnlineDataOsType.Android,
  userIdentifier: 'user_identifier4',
  userIdentifierSource: BaseOnlineDataUserIdentifierSource.Provided,
  additionalProperties: {
    'exampleAdditionalProperty': { 'key1': 'val1', 'key2': 'val2' }
  },
};
```

