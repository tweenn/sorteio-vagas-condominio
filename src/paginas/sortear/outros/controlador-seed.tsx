import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { useState } from 'preact/compat';

import NumberField from '../../componentes/number-field';

export const ControladorSeed = () => {
	const [randomSeed, setRadnomSeed] = useState(
		window.REGRAS_SORTEIO.seed.isRandom
	);

	const label = {
		slotProps: {
			input: {
				'aria-label': 'Switch demo',
			},
		},
	};

	const handleChange = (_evt: React.SyntheticEvent) => {
		const value = !randomSeed;
		setRadnomSeed(value);

		const numberInput: any = document.querySelector('#random-seed');

		window.REGRAS_SORTEIO.seed.isRandom = value;

		if (value) {
			window.REGRAS_SORTEIO.seed.value = 2500; // Have to make this random
		} else {
			window.REGRAS_SORTEIO.seed.value = numberInput?.value;
		}
	};

	const handleNumberInput = (value: any) => {
		window.REGRAS_SORTEIO.seed.value = value;
	};

	return (
		<>
			<h2>Seed:</h2>

			<FormControlLabel
				sx={{
					pb: 4,
					pt: 0,
				}}
				control={
					<Switch
						{...label}
						defaultChecked={randomSeed}
						onChange={handleChange}
						name='Seed Randômica'
					/>
				}
				label='Seed Randômica'
			/>

			<br />
			<NumberField
				id='random-seed'
				disabled={randomSeed}
				label='Valor fixo de Seed'
				min={1}
				max={99999999}
				locale={'pt-BR'}
				format={{
					style: 'decimal',
				}}
				defaultValue={window.REGRAS_SORTEIO.seed.value}
				onValueChange={handleNumberInput}
			/>
			<br />
		</>
	);
};
