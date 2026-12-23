### Código Comum

```js
processaApartamento = (prefixo, torre, apto, index) => {
	if (prefixo === 0) {
		prefixo = '';
	}
	let apartamento = `0${apto + index}`.slice(-2);
	apartamento = `${prefixo}${apartamento}${torre}`;

	if (apartamento.startsWith('0')) {
		apartamento = apartamento.replace('0', '');
	}
	return apartamento;
};

torres = [
	'A',
	'B',
];

apartamentos = new Array(10).fill(1);
```

# Vagas Descobertas

```js
andares = new Array(6).fill(0).map((andar, index) => andar + index);

vagas = torres.flatMap((torre) => {
	return andares.flatMap((andar, indexAndar) => {
		return [
			...apartamentos,
		]
			.map((apartamento, index) =>
				processaApartamento(andar, torre, apartamento, index)
			)
			.filter((vaga) => {
				return ![
					`4${torre}`,
					`501${torre}`,
					`502${torre}`,
					`509${torre}`,
				].includes(vaga);
			});
	});
});

console.log(vagas);
```

# Vagas Cobertas

```js
andares = new Array(11).fill(5).map((andar, index) => andar + index);

vagas = torres.flatMap((torre) => {
	return andares.flatMap((andar, indexAndar) => {
		return [
			...apartamentos,
		]
			.map((apartamento, index) =>
				processaApartamento(andar, torre, apartamento, index)
			)
			.filter((vaga) => {
				return ![
					`503${torre}`,
					`504${torre}`,
					`505${torre}`,
					`506${torre}`,
					`507${torre}`,
					`508${torre}`,
					`510${torre}`,
					// Só o B não tem esse do 15
					`1501B`,
					`1502B`,
					`1503B`,
					`1504B`,
					`1505B`,
					`1506B`,
					// A & B não tem esses do 15
					`1507${torre}`,
					`1508${torre}`,
					`1509${torre}`,
					`1510${torre}`,
				].includes(vaga);
			});
	});
});

console.log(vagas);
```
