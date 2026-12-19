# Térreo

### Vagas Descobertas

```js
vagas = new Array(49).fill(3).map((value, index) => value + index);
```

### Vagas Cobertas

```js
// Só digitar as 4 vagas
```

# Segundo Pavimento

### Vagas Descobertas

```js
vagas = new Array(27)
	.fill(new Array(2).fill(54))
	.map((value, index) =>
		value.map((subValue, subIndex) => subValue + index * 2 + subIndex),
	);
```

# Terceiro Pavimento

### Vagas Descobertas

```js
vagas = new Array(27)
	.fill(new Array(2).fill(108))
	.map((value, index) =>
		value.map((subValue, subIndex) => subValue + index * 2 + subIndex),
	);
```

# Quarto Pavimento

### Vagas Descobertas

```js
vagas = new Array(27)
	.fill(new Array(2).fill(164))
	.map((value, index) =>
		value.map((subValue, subIndex) => subValue + index * 2 + subIndex),
	);
```

# Quinto Pavimento

### Vagas Cobertas

### Vagas Duplas Cobertas

```js
vagas = new Array(8)
	.fill(new Array(2).fill(260))
	.map((value, index) =>
		value.map((subValue, subIndex) => subValue + index * 2 + subIndex),
	);
```

### Vagas Mistas

```js
vagas = new Array(6)
	.fill({
		coberta: 220,
		descoberta: 220,
	})
	.map((value, index) => {
		return {
			descoberta: value.descoberta + index * 2,
			coberta: value.coberta + 1 + index * 2,
		};
	});
```

### Vagas Descobertas

```js
vagas = new Array(14)
	.fill(new Array(2).fill(232))
	.map((value, index) =>
		value.map((subValue, subIndex) => subValue + index * 2 + subIndex),
	);
```

# Sexto Pavimento

### Vagas Descobertas

```js
vagas = new Array(18).fill(276).map((value, index) => value + index);
vagas = new Array(7).fill(298).map((value, index) => value + index);
```

### Vagas Duplas Descobertas

```js
vagas = new Array(2)
	.fill(new Array(2).fill(294))
	.map((value, index) =>
		value.map((subValue, subIndex) => subValue + index * 2 + subIndex),
	);
```
