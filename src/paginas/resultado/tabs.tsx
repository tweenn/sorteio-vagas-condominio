import { useState } from 'preact/hooks';

import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

import { TabelaResultados } from './tabela-resultados';
import { Mapas } from './mapas';
import { Configuracao } from './configuracao';

interface TabPanelProps {
	children?: React.ReactNode;
	index: number;
	value: number;
};

const CustomTabPanel = (props: TabPanelProps) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role="tabpanel"
			hidden={value !== index}
			tabIndex={0}
			id={`tabpanel-resultados-${index}`}
			aria-labelledby={`tab-resultados-${index}`}
			{...other}
		>
			{value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
		</div>
	);
};

const a11yProps = (index: number) => {
	return {
		id: `tab-resultados-${index}`,
		'aria-controls': `tabpanel-resultados-${index}`,
	};
};

export const TabsResultados = ({
	resultados = {},
	regras = {}
}: any) => {
	const [value, setValue] = useState(0);

	const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
		setValue(newValue);
	};

	return (
		<Box sx={{ width: '100%' }}>
			<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
				<Tabs value={value} onChange={handleChange} aria-label="tab de resultados">
					<Tab label="Resultado Carros" {...a11yProps(0)} />
					<Tab label="Mapas" {...a11yProps(1)} />
					<Tab label="Configuração" {...a11yProps(2)} />
				</Tabs>
			</Box>
			<CustomTabPanel value={value} index={0}>
				<TabelaResultados resultados={resultados} />
			</CustomTabPanel>
			<CustomTabPanel value={value} index={1}>
				<Mapas resultados={resultados} />
			</CustomTabPanel>
			<CustomTabPanel value={value} index={2}>
				<Configuracao regras={regras} />
			</CustomTabPanel>
		</Box>
	);
};
