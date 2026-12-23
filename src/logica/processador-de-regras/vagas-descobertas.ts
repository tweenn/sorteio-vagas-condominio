const vagasDescobertas = (
	vagasEmbaralhadas: any,
	regrasEmbaralhadas: any,
	vagasOcupadas: number[],
	moradoresSorteados: string[],
	vagasProcessadas: any
) => {
	const todasAsVagasDescobertas = vagasEmbaralhadas.vagasDescobertas.filter(
		(vagaDescoberta: number) => {
			return !vagasOcupadas.includes(vagaDescoberta);
		}
	);
	const todosOsMoradoresDeVagasDescobertas =
		regrasEmbaralhadas.vagasDescobertas.filter(
			(moradorVagaDescoberta: string) => {
				return !moradoresSorteados.includes(moradorVagaDescoberta);
			}
		);

	todasAsVagasDescobertas.forEach((vagaDescoberta: number) => {
		if (todosOsMoradoresDeVagasDescobertas.length > 0) {
			const morador = todosOsMoradoresDeVagasDescobertas.shift();
			vagasProcessadas[vagaDescoberta] = morador;
			vagasOcupadas.push(vagaDescoberta);
			moradoresSorteados.push(morador);
		}
	});

	return {
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas,
	};
};

export default vagasDescobertas;
