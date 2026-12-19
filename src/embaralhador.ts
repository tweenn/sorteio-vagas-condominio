import {
	regras,
	vagasCarro
} from './data/regras';

import { embaralhar } from './data/random-seed';

import { regrasAdicionais } from './data/regras-adicionais';

let seed = 20;
const embaralhamento = (array: any[]) => embaralhar(array, seed);

const embaralharRegra = (regra: any = {}) => {
	const regrasEmbaralhadas: any = {};

	Object.entries(regra).forEach(([key, value]: any) => {
		let processedValue = value;

		if (Array.isArray(value[0])) {
			processedValue = value.map((subValue: any[]) => embaralhamento(subValue));
		}
		regrasEmbaralhadas[key] = embaralhamento(processedValue);
	});

	return regrasEmbaralhadas;
}

export default (overwrittenSeed?: number, regrasDoUsuario: any = {}) => {
	if (overwrittenSeed) {
		seed = overwrittenSeed;
	}

	const regrasFinais = {
		...regras,
		...regrasAdicionais, // Deletar depois
		...regrasDoUsuario,
	};
	
	const vagasEmbaralhadas: any = embaralharRegra(vagasCarro);
	const regrasEmbaralhadas: any = embaralharRegra(regrasFinais);
	const vagasOcupadas: number[] = [];
	const moradoresSorteados: string[] = [];
	const vagasProcessadas: any = {}

	return {
		vagasEmbaralhadas,
		regrasEmbaralhadas,
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas
	};
};
