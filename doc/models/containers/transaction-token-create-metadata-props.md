
# Transaction Token Create Metadata Props

Alias of GenericMetadataValue, retained because this schema name is part of the published SDK surface. Do not narrow it — see GenericMetadataValue for the contract.

## Class Name

`TransactionTokenCreateMetadataProps`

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
const value: TransactionTokenCreateMetadataProps = 'sale';
```

## number

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateMetadataProps = 10;
```

## number

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateMetadataProps = 10.5;
```

## boolean

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateMetadataProps = true;
```

## GenericMetadataArrayItem[]

### Initialization Code

#### Example

```ts
const value: TransactionTokenCreateMetadataProps = [
  'sale',
  'promo'
];
```

