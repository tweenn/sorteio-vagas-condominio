import { regras, vagasCarro } from '../../data/regras';
import { embaralhador } from './embaralhador';

// import { regrasAdicionais } from '../../data/regras-adicionais';

let seed = 20;
const embaralhamento = (array: any[]) => embaralhador(array, seed);

const embaralharRegra = (regra: any = {}) => {
	const regrasEmbaralhadas: any = {};

	Object.entries(regra).forEach(([key, value]: any) => {
		let processedValue = value;

		if (Array.isArray(value[0])) {
			processedValue = value.map((subValue: any[]) =>
				embaralhamento(subValue)
			);
		}
		regrasEmbaralhadas[key] = embaralhamento(processedValue);
	});

	return regrasEmbaralhadas;
};

export default (overwrittenSeed?: number, regrasDoUsuario: any = {}) => {
	if (overwrittenSeed) {
		seed = overwrittenSeed;
	}

	const regrasDesembaralhadas = structuredClone(
		Object.assign(
			regras,
			// regrasAdicionais,
			regrasDoUsuario
		)
	);

	const vagasEmbaralhadas: any = embaralharRegra(structuredClone(vagasCarro));
	const regrasEmbaralhadas: any = embaralharRegra(
		structuredClone(regrasDesembaralhadas)
	);
	const vagasOcupadas: number[] = [];
	const moradoresSorteados: string[] = [];
	const vagasProcessadas: any = {};

	return {
		regrasDesembaralhadas,
		vagasEmbaralhadas,
		regrasEmbaralhadas,
		vagasOcupadas,
		moradoresSorteados,
		vagasProcessadas,
	};
};
