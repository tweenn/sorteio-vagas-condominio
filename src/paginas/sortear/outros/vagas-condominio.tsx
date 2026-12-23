import IconAdd from '@mui/icons-material/Add';
import IconDelete from '@mui/icons-material/Delete';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import { useState } from 'preact/compat';

import { vagasCarro } from '../../../data/regras';
import NumberField from '../../componentes/number-field';

export const VagasInteresseCondominio = () => {
	const [vagasCobertas, setVagasCobertas]: any = useState(
		window.REGRAS_SORTEIO.vagasDeInteresseDoCondominio.cobertas
	);
	const [vagasDescobertas, setVagasDescobertas]: any = useState(
		window.REGRAS_SORTEIO.vagasDeInteresseDoCondominio.descobertas
	);

	const handleAdd = () => {
		const vaga = (document.querySelector('#numbero-vaga-condominio') as any)
			?.value;

		if (
			vagasCarro.vagasCobertas.includes(Number.parseInt(vaga, 10)) &&
			!vagasCobertas.includes(vaga)
		) {
			setVagasCobertas([
				...vagasCobertas,
				vaga,
			]);

			window.REGRAS_SORTEIO.vagasDeInteresseDoCondominio.cobertas = [
				...vagasCobertas,
				vaga,
			];
		}

		if (
			vagasCarro.vagasDescobertas.includes(Number.parseInt(vaga, 10)) &&
			!vagasDescobertas.includes(vaga)
		) {
			setVagasDescobertas([
				...vagasDescobertas,
				vaga,
			]);

			window.REGRAS_SORTEIO.vagasDeInteresseDoCondominio.descobertas = [
				...vagasDescobertas,
				vaga,
			];
		}
	};

	const handleDelete = (vaga: string) => {
		if (vagasCobertas.includes(vaga)) {
			setVagasCobertas(
				vagasCobertas.filter(
					(vagaAnalisada: string) => vagaAnalisada !== vaga
				)
			);
		}
		if (vagasDescobertas.includes(vaga)) {
			setVagasDescobertas(
				vagasDescobertas.filter(
					(vagaAnalisada: string) => vagaAnalisada !== vaga
				)
			);
		}
	};

	return (
		<>
			<h2 style='padding-top: 2em'>Vagas de Interesse do Condomínio:</h2>

			<br />
			<NumberField
				id='numbero-vaga-condominio'
				label='Número da Vaga'
				min={1}
				max={304}
				locale={'pt-BR'}
				format={{
					style: 'decimal',
				}}
			/>

			<Fab
				sx={{
					ml: 4,
				}}
				size='large'
				color='primary'
				aria-label='adicionar apto.'
				onClick={handleAdd}
			>
				<IconAdd />
			</Fab>

			{vagasCobertas.length > 0 && (
				<>
					<h4>Vagas Cobertas</h4>
					<Stack
						sx={{
							maxWidth: '40em',
							flexWrap: 'wrap',
						}}
						direction='row'
						spacing={1}
					>
						{vagasCobertas.map((vaga: string) => {
							return (
								<Chip
									sx={{
										ml: '0 !important',
										mr: '1em !important',
										mb: '1em !important',
									}}
									key={vaga}
									deleteIcon={<IconDelete />}
									color='info'
									label={`Vaga ${vaga}`}
									onDelete={() => {
										handleDelete(vaga);
									}}
								/>
							);
						})}
					</Stack>
				</>
			)}

			{vagasDescobertas.length > 0 && (
				<>
					<h4>Vagas Descobertas</h4>
					<Stack
						sx={{
							maxWidth: '40em',
							flexWrap: 'wrap',
						}}
						direction='row'
						spacing={1}
					>
						{vagasDescobertas.map((vaga: string) => {
							return (
								<Chip
									sx={{
										ml: '0 !important',
										mr: '1em !important',
										mb: '1em !important',
									}}
									key={vaga}
									deleteIcon={<IconDelete />}
									color='info'
									label={`Vaga ${vaga}`}
									onDelete={() => {
										handleDelete(vaga);
									}}
								/>
							);
						})}
					</Stack>
				</>
			)}
		</>
	);
};
