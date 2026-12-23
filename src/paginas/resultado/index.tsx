import { useEffect, useState } from 'preact/hooks';

import LZString from 'lz-string';

import Skeleton from '@mui/material/Skeleton';

import sorteador from '../../logica/sorteador';
import processadorDeResultados from '../../logica/processador-de-resultados';

import { TabsResultados } from './tabs';

export const Resultado = ({
	regras = ''
}: any) => {
	const [processouAsRegras, setProcessouAsRegras] = useState(false);
	const [dadosProcessados, setDadosProcessados]: any = useState({})
	const [regrasProcessadas, setRegrasProcessadas]: any = useState({})

	useEffect(() => {
		let regrasProcessadasLocal: any = '{}';

		try {
			regrasProcessadasLocal = LZString.decompressFromEncodedURIComponent(regras);
		} catch (err) {
			console.log('Erro ao processar as regras:', err);
		}

		try {
			regrasProcessadasLocal = JSON.parse(regrasProcessadasLocal);
		} catch (err) {
			console.log('Erro ao processar as regras:', err);
		}

		const seed = regrasProcessadasLocal?.seed || 2000;
		const regrasAplicadas = regrasProcessadasLocal?.regras || {};

		const dadosProcessadosLocal = sorteador(seed, regrasAplicadas);

		dadosProcessadosLocal.vagasProcessadas = processadorDeResultados(dadosProcessadosLocal.vagasProcessadas);

		setDadosProcessados(
			dadosProcessadosLocal
		);
		setRegrasProcessadas(
			regrasProcessadasLocal
		);
		setProcessouAsRegras(true);
	}, []);

	if (processouAsRegras) {
		return (
			<TabsResultados resultados={dadosProcessados?.vagasProcessadas} regras={regrasProcessadas} />
		);
	}
	return (
		<Skeleton variant="rectangular" width='100%' height={350} />
	);
};
