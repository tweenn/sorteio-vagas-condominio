import Box from '@mui/material/Box';

export const Configuracao = ({ regras = {} }: any) => {
	return (
		<Box
			sx={{
				flexGrow: 1,
			}}
		>
			<pre>
				<code>{JSON.stringify(regras, null, 2)}</code>
			</pre>
		</Box>
	);
};
