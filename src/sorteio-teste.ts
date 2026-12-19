import embaralhador from './embaralhador';

import {
	vagasCobertas,
	vagasDescobertas,
	vagasPne,
} from './processador-de-regras';

export default () => {
	let {
		vagasEmbaralhadas,
		regrasEmbaralhadas,
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas
	} = embaralhador(500);

	let resultadoVagasPne = vagasPne(
		vagasEmbaralhadas,
		regrasEmbaralhadas,
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas
	);

	vagasOcupadas = resultadoVagasPne.vagasOcupadas;
	moradoresSorteados = resultadoVagasPne.moradoresSorteados;
	vagasProcessadas = resultadoVagasPne.vagasProcessadas;

	let resultadoVagasDescobertas = vagasDescobertas(
		vagasEmbaralhadas,
		regrasEmbaralhadas,
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas
	);

	vagasOcupadas = resultadoVagasDescobertas.vagasOcupadas;
	moradoresSorteados = resultadoVagasDescobertas.moradoresSorteados;
	vagasProcessadas = resultadoVagasDescobertas.vagasProcessadas;

	let resultadoVagasCobertas = vagasCobertas(
		vagasEmbaralhadas,
		regrasEmbaralhadas,
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas
	);

	vagasOcupadas = resultadoVagasCobertas.vagasOcupadas;
	moradoresSorteados = resultadoVagasCobertas.moradoresSorteados;
	vagasProcessadas = resultadoVagasCobertas.vagasProcessadas;

	console.log(vagasOcupadas);
	console.log(moradoresSorteados);
	console.log(vagasProcessadas);
	console.log(Object.keys(vagasProcessadas).length)
};
