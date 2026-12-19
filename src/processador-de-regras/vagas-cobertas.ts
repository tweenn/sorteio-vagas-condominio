const vagasCobertas = (
	vagasEmbaralhadas: any,
	regrasEmbaralhadas: any,
	vagasOcupadas: number[],
	moradoresSorteados: string[],
	vagasProcessadas: any
) => {
	const todasAsVagasCobertas = vagasEmbaralhadas.vagasCobertas
		.filter((vagaDescoberta: number) => {
			return !vagasOcupadas.includes(vagaDescoberta);
		});
	const todosOsMoradoresDeVagasCobertas = regrasEmbaralhadas.vagasCobertas
		.filter((moradorVagaCoberta: string) => {
			return !moradoresSorteados.includes(moradorVagaCoberta);
		});
	
	console.log(todasAsVagasCobertas.length, todosOsMoradoresDeVagasCobertas.length)

	todasAsVagasCobertas
		.forEach((vagaCoberta: number) => {
			const morador = todosOsMoradoresDeVagasCobertas.shift();
			vagasProcessadas[morador] = vagaCoberta;
			vagasOcupadas.push(vagaCoberta);
			moradoresSorteados.push(morador);
		});
	
	return {
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas,
	}
};

export default vagasCobertas;
