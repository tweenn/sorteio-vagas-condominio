import Box from '@mui/material/Box';

import { ControladorSeed } from './controlador-seed';
import { VagasInteresseCondominio } from './vagas-condominio';

export const Outros = () => {
	return (
		<Box
			sx={{
				px: 4,
			}}
		>
			<ControladorSeed />

			<VagasInteresseCondominio />
		</Box>
	);
};
