const vagasCobertas = (
	vagasEmbaralhadas: any,
	regrasEmbaralhadas: any,
	vagasOcupadas: number[],
	moradoresSorteados: string[],
	vagasProcessadas: any
) => {
	const todasAsVagasCobertas = vagasEmbaralhadas.vagasCobertas.filter(
		(vagaDescoberta: number) => {
			return !vagasOcupadas.includes(vagaDescoberta);
		}
	);
	const todosOsMoradoresDeVagasCobertas =
		regrasEmbaralhadas.vagasCobertas.filter(
			(moradorVagaCoberta: string) => {
				return !moradoresSorteados.includes(moradorVagaCoberta);
			}
		);

	todasAsVagasCobertas.forEach((vagaCoberta: number) => {
		if (todosOsMoradoresDeVagasCobertas.length > 0) {
			const morador = todosOsMoradoresDeVagasCobertas.shift();
			vagasProcessadas[vagaCoberta] = morador;
			vagasOcupadas.push(vagaCoberta);
			moradoresSorteados.push(morador);
		}
	});

	return {
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas,
	};
};

export default vagasCobertas;
