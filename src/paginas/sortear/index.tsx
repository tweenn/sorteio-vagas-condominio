import { useEffect } from 'preact/compat';

import { TabSorteio } from './tabs';

export const Sortear = () => {
	useEffect(() => {
		window.REGRAS_SORTEIO = {
			seed: {
				isRandom: true,
				value: 2500
			},
			vagasDeInteresseDoCondominio: {
				cobertas: [],
				descobertas: []
			},
		};
	}, []);

	return (
		<TabSorteio />
	);
};
