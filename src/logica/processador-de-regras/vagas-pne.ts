const vagasPne = (
	vagasEmbaralhadas: any,
	regrasEmbaralhadas: any,
	vagasOcupadas: number[],
	moradoresSorteados: string[],
	vagasProcessadas: any
) => {
	const vagasPne = [
		...vagasEmbaralhadas.vagasPne,
	];
	const moradoresVagasPne = [
		...regrasEmbaralhadas.vagasPne,
	];
	const vagasDeInteresseDoCondominio = {
		cobertas: [
			...regrasEmbaralhadas.vagasDeInteresseDoCondominio.cobertas,
		],
		descobertas: [
			...regrasEmbaralhadas.vagasDeInteresseDoCondominio.descobertas,
		],
	};

	const todosOsMoradoresDeVagasCobertas = regrasEmbaralhadas.vagasCobertas;
	const todosOsMoradoresDeVagasDescobertas =
		regrasEmbaralhadas.vagasDescobertas;

	vagasPne.forEach((vaga: number) => {
		const morador = moradoresVagasPne.shift();

		vagasProcessadas[`pne-${vaga}`] = morador;
		moradoresSorteados.push(morador);

		if (todosOsMoradoresDeVagasCobertas.includes(morador)) {
			const vaga = vagasDeInteresseDoCondominio.cobertas.shift();
			vagasProcessadas[vaga] = 'condomínio';
			vagasOcupadas.push(vaga);
		} else if (todosOsMoradoresDeVagasDescobertas.includes(morador)) {
			const vaga = vagasDeInteresseDoCondominio.descobertas.shift();
			vagasProcessadas[vaga] = 'condomínio';
			vagasOcupadas.push(vaga);
		} else {
			console.log('Algo deu errado no sorteio PNE', morador);
		}
	});

	return {
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas,
	};
};

export default vagasPne;
