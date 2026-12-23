import LZString from 'lz-string';

import embaralhador from '../embaralhador';

import {
	vagasCobertas,
	vagasDescobertas,
	vagasDuplasCobertas,
	vagasDuplasDescobertas,
	vagasDuplasMistas,
	vagasPne,
} from '../processador-de-regras';

let vagasEmbaralhadas: any;
let regrasEmbaralhadas: any;
let vagasOcupadas: number[];
let moradoresSorteados: string[];
let vagasProcessadas: any;

const sortear = (
	funcaoDeSorteio: any
) => {
	const resultados = funcaoDeSorteio(
		vagasEmbaralhadas,
		regrasEmbaralhadas,
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas
	);

	vagasOcupadas = resultados.vagasOcupadas;
	moradoresSorteados = resultados.moradoresSorteados;
	vagasProcessadas = resultados.vagasProcessadas;
};

export default (seed = 20, regrasDoUsuario: any = {}) => {
	const dadosEmbaralhados = embaralhador(seed, regrasDoUsuario);

	const regrasDesembaralhadas = { ...dadosEmbaralhados.regrasDesembaralhadas };
	delete (regrasDesembaralhadas.vagasCobertas);
	delete (regrasDesembaralhadas.vagasDescobertas);

	vagasEmbaralhadas = dadosEmbaralhados.vagasEmbaralhadas;
	regrasEmbaralhadas = dadosEmbaralhados.regrasEmbaralhadas;
	vagasOcupadas = dadosEmbaralhados.vagasOcupadas;
	moradoresSorteados = dadosEmbaralhados.moradoresSorteados;
	vagasProcessadas = dadosEmbaralhados.vagasProcessadas;

	[
		vagasPne,
		vagasDuplasMistas,
		vagasDuplasCobertas,
		vagasDuplasDescobertas,
		vagasDescobertas,
		vagasCobertas,
	].forEach(funcaoDeSorteio => { sortear(funcaoDeSorteio) });

	const toEncode = LZString.compressToEncodedURIComponent(
		JSON.stringify(
			{
				seed,
				regras: regrasDesembaralhadas
			}
		)
	);

	return {
		vagasProcessadas,
		codigo: toEncode
	};
};
