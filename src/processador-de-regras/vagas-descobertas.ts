const vagasDescobertas = (
	vagasEmbaralhadas: any,
	regrasEmbaralhadas: any,
	vagasOcupadas: number[],
	moradoresSorteados: string[],
	vagasProcessadas: any
) => {
	const todasAsVagasDescobertas = vagasEmbaralhadas.vagasDescobertas
		.filter((vagaDescoberta: number) => {
			return !vagasOcupadas.includes(vagaDescoberta);
		});
	const todosOsMoradoresDeVagasDescobertas = regrasEmbaralhadas.vagasDescobertas
		.filter((moradorVagaDescoberta: string) => {
			return !moradoresSorteados.includes(moradorVagaDescoberta);
		});
	
	console.log(todasAsVagasDescobertas.length, todosOsMoradoresDeVagasDescobertas.length)

	todasAsVagasDescobertas
		.forEach((vagaDescoberta: number) => {
			const morador = todosOsMoradoresDeVagasDescobertas.shift();
			vagasProcessadas[morador] = vagaDescoberta;
			vagasOcupadas.push(vagaDescoberta);
			moradoresSorteados.push(morador);
		});
	
	return {
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas,
	}
};

export default vagasDescobertas;
