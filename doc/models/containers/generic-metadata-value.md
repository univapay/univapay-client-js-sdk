
# Generic Metadata Value

Allowed values for metadata properties. Values may be a string, number, boolean, null, or an array of any of the above — but not a nested object; the server rejects metadata whose direct property values are JSON objects.

## Class Name

`GenericMetadataValue`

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
const value: GenericMetadataValue = 'sale';
```

## number

### Initialization Code

#### Example

```ts
const value: GenericMetadataValue = 10;
```

## number

### Initialization Code

#### Example

```ts
const value: GenericMetadataValue = 10.5;
```

## boolean

### Initialization Code

#### Example

```ts
const value: GenericMetadataValue = true;
```

## GenericMetadataArrayItem[]

### Initialization Code

#### Example

```ts
const value: GenericMetadataValue = [
  'sale',
  'promo'
];
```

