import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useEffect, useState } from 'preact/hooks';

export const TabelaResultadoCarros = ({ resultados = {} }: any) => {
	const [dadosTabela, setDadosTabel]: any[] = useState([]);

	useEffect(() => {
		const resultadosComoArray = Object.entries(resultados).map(
			([_vaga, dados]) => dados
		);

		setDadosTabel(resultadosComoArray);
	}, []);

	return (
		<Box
			sx={{
				flexGrow: 1,
			}}
		>
			<TableContainer component={Paper}>
				<Table
					sx={{
						minWidth: 650,
					}}
					aria-label='resultados do sorteio'
				>
					<TableHead>
						<TableRow>
							<TableCell>Vaga</TableCell>
							<TableCell align='right'>Unidade</TableCell>
							<TableCell align='right'>Bloco</TableCell>
							<TableCell align='right'>Disposição</TableCell>
							<TableCell align='right'>Pavimento</TableCell>
							<TableCell align='right'>Vaga Coberta</TableCell>
							<TableCell align='right'>Parceiro</TableCell>
							<TableCell align='right'>
								Tipo de Parceria
							</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{dadosTabela.map((dados: any) => (
							<TableRow
								key={dados?.vaga}
								sx={{
									'&:last-child td, &:last-child th': {
										border: 0,
									},
								}}
							>
								<TableCell component='th' scope='row'>
									{dados.vaga}
								</TableCell>
								<TableCell align='right'>
									{dados.unidade}
								</TableCell>
								<TableCell align='right'>
									{dados.bloco}
								</TableCell>
								<TableCell align='right'>
									{dados.tipo}
								</TableCell>
								<TableCell align='right'>
									{dados.pavimento}
								</TableCell>
								<TableCell align='right'>
									{dados?.ehVagaCoberta ? 'Sim' : 'Não'}
								</TableCell>
								<TableCell align='right'>
									{dados?.parceiro?.apartamento || ''}
								</TableCell>
								<TableCell align='right'>
									{dados.tipoParceria}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</Box>
	);
};
