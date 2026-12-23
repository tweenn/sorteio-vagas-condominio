const vagasDuplasDescobertas = (
	vagasEmbaralhadas: any,
	regrasEmbaralhadas: any,
	vagasOcupadas: number[],
	moradoresSorteados: string[],
	vagasProcessadas: any
) => {
	const todasAsVagasDuplasDescobertas =
		vagasEmbaralhadas.vagasDuplasDescobertas.filter(
			(vagaDuplaDescoberta: number[]) => {
				const foiSorteada = vagaDuplaDescoberta.reduce(
					(acumulador, valor) => {
						if (vagasOcupadas.includes(valor)) {
							acumulador = true;
						}

						return acumulador;
					},
					false
				);

				/**
				 * Como filtros funcionam da seguinte forma:
				 * Verdadeiro retorna o valor
				 * Falso remove o valor do array
				 * Caso a vaga tenha sido sorteada, o valor tem que ser invertido
				 * já que se passado diretamente, o valor da vaga sorteada seria
				 * retornado e as vagas disponíveis ficariam de fora
				 */
				return !foiSorteada;
			}
		);
	const todosOsMoradoresDeVagasDuplasDescobertas =
		regrasEmbaralhadas.vagasDuplasDescobertas.filter(
			(moradorVagaDuplaDescoberta: string[]) => {
				const foiSorteado = moradorVagaDuplaDescoberta.reduce(
					(acumulador, valor) => {
						if (moradoresSorteados.includes(valor)) {
							acumulador = true;
						}

						return acumulador;
					},
					false
				);

				/**
				 * Como filtros funcionam da seguinte forma:
				 * Verdadeiro retorna o valor
				 * Falso remove o valor do array
				 * Caso o morador tenha sido sorteada, o valor tem que ser invertido
				 * já que se passado diretamente, o valor do morador sorteado seria
				 * retornado e os moradores disponíveis ficariam de fora
				 */
				return !foiSorteado;
			}
		);

	todosOsMoradoresDeVagasDuplasDescobertas.forEach((moradores: string[]) => {
		if (todasAsVagasDuplasDescobertas.length > 0) {
			const vagas: number[] = todasAsVagasDuplasDescobertas.shift();
			moradores.forEach((morador, index) => {
				const vaga = vagas[index];
				vagasProcessadas[vaga] = morador;
				vagasOcupadas.push(vaga);
				moradoresSorteados.push(morador);
			});
		}
	});

	return {
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas,
	};
};

export default vagasDuplasDescobertas;
