import {
	regras,
	vagasCarro,
	vagasPorPavimento
} from '../../data/regras';

const resultadosReprocessados: any = {};
const resultadosPorMorador: any = {};

const processadorDeVagasDuplas = (vagasDuplas: any[]) => {
	vagasDuplas.forEach((vagas: any) => {
		let vagaFrente;
		let vagaTras;

		if (Array.isArray(vagas)) {
			vagaFrente = vagas[0];
			vagaTras = vagas[1];
		} else {
			vagaFrente = vagas.coberta;
			vagaTras = vagas.descoberta;
		}

		resultadosReprocessados[vagaFrente].tipo = 'dupla';
		resultadosReprocessados[vagaTras].tipo = 'dupla';

		const moradorVagaFrente = resultadosReprocessados[vagaFrente];
		const moradorVagaTras = resultadosReprocessados[vagaTras];

		resultadosReprocessados[vagaFrente].parceiro = {
			apartamento: moradorVagaTras.apartamento,
			bloco: moradorVagaTras.bloco,
			unidade: moradorVagaTras.unidade,
		};
		resultadosReprocessados[vagaTras].parceiro = {
			apartamento: moradorVagaFrente.apartamento,
			bloco: moradorVagaFrente.bloco,
			unidade: moradorVagaFrente.unidade,
		};
	});
};

const processadorDeDuplas = (parcerias: any[]) => {
	parcerias.forEach((moradores: any[]) => {
		const vagaCarroFrente = resultadosPorMorador[
			moradores[0]
		];
		const vagaCarroTras = resultadosPorMorador[
			moradores[1]
		];

		const dadosMoradorFrente = resultadosReprocessados[vagaCarroFrente];

		if (dadosMoradorFrente?.parceiro?.apartamento === moradores[1]) {
			resultadosReprocessados[vagaCarroFrente].tipoParceria = 'parceria fixa';
			resultadosReprocessados[vagaCarroTras].tipoParceria = 'parceria fixa';
		}
	});
};

export const processadorDeResultados = (resultados: any) => {
	Object.entries(resultados)
		.forEach(([vaga, apartamento]: any) => {
			const ehVagaCoberta = vaga.includes('pne')
				? false
				: regras.vagasCobertas?.includes(apartamento);

			const bloco = apartamento.includes('A')
				? 'A - Caminho'
				: 'B - Destino'
			
			const unidade = `${apartamento}`
				.replace('A', '')
				.replace('B', '');
			
			let pavimento = 'Térreo';

			for (let i = 0; i < vagasPorPavimento.length; i++) {
				const regra = vagasPorPavimento[i];

				if ((vaga >= regra.vagas.carro.primeira) && (vaga <= regra.vagas.carro.ultima)) {
					pavimento = regra.pavimento;
					i = vagasPorPavimento.length;
				}
			}

			resultadosReprocessados[vaga] = {
				tipo: 'comum',
				pavimento,
				parceiro: undefined,
				tipoParceria: 'aleatório',
				vaga,
				apartamento,
				bloco,
				unidade,
				ehVagaCoberta,
			};
		});
	
	processadorDeVagasDuplas(vagasCarro.vagasDuplasCobertas);
	processadorDeVagasDuplas(vagasCarro.vagasDuplasDescobertas);
	processadorDeVagasDuplas(vagasCarro.vagasDuplasMistas);

	Object.entries(resultadosReprocessados)
		.forEach(([vaga, dadosMorador]: any) => {
			resultadosPorMorador[dadosMorador.apartamento] = vaga;
		});

	processadorDeDuplas(regras.vagasDuplasCobertas);
	processadorDeDuplas(regras.vagasDuplasDescobertas);
	processadorDeDuplas(regras.vagasDuplasMistas);

	return resultadosReprocessados;
};

export default processadorDeResultados
