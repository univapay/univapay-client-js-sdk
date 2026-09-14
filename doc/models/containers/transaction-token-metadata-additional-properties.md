
# Transaction Token Metadata Additional Properties

Alias of GenericMetadataValue, retained because this schema name is part of the published SDK surface. Do not narrow it — see GenericMetadataValue for the contract.

## Class Name

`TransactionTokenMetadataAdditionalProperties`

## Cases

| Type |
|  --- |
| `string \| null` |
| `number` |
| `number` |
| `boolean` |
| [`GenericMetadataArrayItem[]`](../../../doc/models/containers/generic-metadata-array-item.md) |

## string | null

### Initialization Code

#### Example

```ts
const value: TransactionTokenMetadataAdditionalProperties = 'sale';
```

## number

### Initialization Code

#### Example

```ts
const value: TransactionTokenMetadataAdditionalProperties = 10;
```

## number

### Initialization Code

#### Example

```ts
const value: TransactionTokenMetadataAdditionalProperties = 10.5;
```

## boolean

### Initialization Code

#### Example

```ts
const value: TransactionTokenMetadataAdditionalProperties = true;
```

## GenericMetadataArrayItem[]

### Initialization Code

#### Example

```ts
const value: TransactionTokenMetadataAdditionalProperties = [
  'sale',
  'promo'
];
```

