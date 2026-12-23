import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useState } from 'preact/hooks';

import { Outros } from './outros';

interface TabPanelProps {
	children?: React.ReactNode;
	index: number;
	value: number;
}

const CustomTabPanel = (props: TabPanelProps) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role='tabpanel'
			hidden={value !== index}
			id={`tabpanel-sorteio-${index}`}
			aria-labelledby={`tab-sorteio-${index}`}
			{...other}
		>
			{value === index && (
				<Box
					sx={{
						pt: 3,
					}}
				>
					{children}
				</Box>
			)}
		</div>
	);
};

const a11yProps = (index: number) => {
	return {
		id: `tab-sorteio-${index}`,
		'aria-controls': `tabpanel-sorteio-${index}`,
	};
};

export const TabSorteio = () => {
	const [value, setValue] = useState(0);

	const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
		setValue(newValue);
	};

	return (
		<Box
			sx={{
				width: '100%',
			}}
		>
			<Box
				sx={{
					borderBottom: 1,
					borderColor: 'divider',
				}}
			>
				<Tabs
					value={value}
					onChange={handleChange}
					aria-label='tab de config para sorteio'
				>
					<Tab label='Carros' {...a11yProps(0)} />
					<Tab label='Motos' {...a11yProps(1)} />
					<Tab label='Outros' {...a11yProps(2)} />
				</Tabs>
			</Box>
			<CustomTabPanel value={value} index={0}>
				{/* <TabelaResultadoCarros resultados={resultados} /> */}
			</CustomTabPanel>
			<CustomTabPanel value={value} index={1}>
				{/* <Mapas resultados={resultados} /> */}
			</CustomTabPanel>
			<CustomTabPanel value={value} index={2}>
				<Outros />
			</CustomTabPanel>
		</Box>
	);
};
