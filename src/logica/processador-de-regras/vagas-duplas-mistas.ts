const vagasDuplasMistas = (
	vagasEmbaralhadas: any,
	regrasEmbaralhadas: any,
	vagasOcupadas: number[],
	moradoresSorteados: string[],
	vagasProcessadas: any
) => {
	const todasAsVagasDuplasMistas = vagasEmbaralhadas.vagasDuplasMistas.filter(
		(vagaDuplaDescoberta: any) => {
			const vagaCoberta = vagaDuplaDescoberta.coberta;
			const vagaDescoberta = vagaDuplaDescoberta.descoberta;

			/**
			 * Como filtros funcionam da seguinte forma:
			 * Verdadeiro retorna o valor
			 * Falso remove o valor do array
			 * Caso a vaga tenha sido sorteada, o valor tem que ser invertido
			 * já que se passado diretamente, o valor da vaga sorteada seria
			 * retornado e as vagas disponíveis ficariam de fora
			 */
			return !(
				vagasOcupadas.includes(vagaCoberta) ||
				vagasOcupadas.includes(vagaDescoberta)
			);
		}
	);
	const todosOsMoradoresDeVagasDuplasMistas =
		regrasEmbaralhadas.vagasDuplasMistas.filter(
			(moradorVagaDuplaMista: string[]) => {
				const foiSorteado = moradorVagaDuplaMista.reduce(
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

	todosOsMoradoresDeVagasDuplasMistas.forEach((moradores: string[]) => {
		if (todasAsVagasDuplasMistas.length > 0) {
			const vagas: any = todasAsVagasDuplasMistas.shift();

			moradores.forEach((morador) => {
				let indexVaga = 'coberta';

				if (regrasEmbaralhadas.vagasDescobertas.includes(morador)) {
					indexVaga = 'descoberta';
				}

				const vaga = vagas[indexVaga];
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

export default vagasDuplasMistas;
