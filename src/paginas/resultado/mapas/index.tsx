import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useEffect, useState } from 'preact/hooks';
import type * as React from 'react';

import { vagasPorPavimento } from '../../../data/regras';
import { mapa as mapaSegundoAndar } from './garagem-andar-2';
import { mapa as mapaTerceiroAndar } from './garagem-andar-3';
import { mapa as mapaQuartoAndar } from './garagem-andar-4';
import { mapa as mapaQuintoAndar } from './garagem-andar-5';
import { mapa as mapaSextoAndar } from './garagem-andar-6';
import { mapa as mapaTerreo } from './garagem-terreo';

interface TabPanelProps {
	children?: React.ReactNode;
	index: number;
	value: number;
}

const TabPanel = (props: TabPanelProps) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role='tabpanel'
			hidden={value !== index}
			id={`tabpanel-mapas-${index}`}
			aria-labelledby={`tab-mapas-${index}`}
			{...other}
		>
			{value === index && (
				<Box
					sx={{
						p: 3,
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
		id: `tab-mapas-${index}`,
		'aria-controls': `tabpanel-mapas-${index}`,
	};
};

const stringToHtmlElement = (html = '') => {
	const parser = new DOMParser();

	return parser.parseFromString(html, 'text/html');
};

export const Mapas = ({ resultados = {} }: any) => {
	const [value, setValue] = useState(0);

	const [mapaTerreoProcessado, setMapaTerreoProcessado]: any = useState('');
	const [mapaSegundoAndarProcessado, setMapaSegundoAndarProcessado]: any =
		useState('');
	const [mapaTerceiroAndarProcessado, setMapaTerceiroAndarProcessado]: any =
		useState('');
	const [mapaQuartoAndarProcessado, setMapaQuartoAndarProcessado]: any =
		useState('');
	const [mapaQuintoAndarProcessado, setMapaQuintoAndarProcessado]: any =
		useState('');
	const [mapaSextoAndarProcessado, setMapaSextoAndarProcessado]: any =
		useState('');

	useEffect(() => {
		const dadosMapasPorPavimento: any = {
			Térreo: {
				setter: setMapaTerreoProcessado,
				mapa: stringToHtmlElement(mapaTerreo),
			},
			'2º Andar': {
				setter: setMapaSegundoAndarProcessado,
				mapa: stringToHtmlElement(mapaSegundoAndar),
			},
			'3º Andar': {
				setter: setMapaTerceiroAndarProcessado,
				mapa: stringToHtmlElement(mapaTerceiroAndar),
			},
			'4º Andar': {
				setter: setMapaQuartoAndarProcessado,
				mapa: stringToHtmlElement(mapaQuartoAndar),
			},
			'5º Andar': {
				setter: setMapaQuintoAndarProcessado,
				mapa: stringToHtmlElement(mapaQuintoAndar),
			},
			'6º Andar': {
				setter: setMapaSextoAndarProcessado,
				mapa: stringToHtmlElement(mapaSextoAndar),
			},
		};

		vagasPorPavimento.forEach((regraDoPavimento: any, index) => {
			const dadosMapa =
				dadosMapasPorPavimento[regraDoPavimento.pavimento];

			const mapa = dadosMapa.mapa;

			const primeiraVaga = regraDoPavimento.vagas.carro.primeira;
			const ultimaVaga = regraDoPavimento.vagas.carro.ultima;

			for (let i = primeiraVaga; i <= ultimaVaga; i++) {
				const vaga = i;
				const apto =
					resultados[vaga].apartamento === 'condomínio'
						? 'condo'
						: resultados[vaga].apartamento;
				const y = (vaga.toString().length - apto.length) * 3.5;

				const newText = document.createElement('tspan');
				newText.setAttribute('x', y.toString());
				newText.setAttribute('y', '15');
				newText.textContent = apto;

				const seletorVaga = mapa.querySelector(`#vaga_${vaga} text`);

				if (seletorVaga) {
					seletorVaga?.append(newText);
				}
			}

			if (index === 0) {
				for (let i = 1; i <= 4; i++) {
					const vaga = `pne-${i}`;
					const apto = resultados[vaga].apartamento;
					const y = apto.length * -1.75;

					const newText = document.createElement('tspan');
					newText.setAttribute('x', y.toString());
					newText.setAttribute('y', '30');
					newText.textContent = apto;

					const seletorVaga = mapa.querySelector(
						`#vaga_${vaga} text`
					);

					if (seletorVaga) {
						seletorVaga?.append(newText);
					}
				}
			}

			const svg = mapa.querySelector('body');
			dadosMapa.setter(svg?.innerHTML);
		});
	}, []);

	const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
		setValue(newValue);
	};

	return (
		<Box
			sx={{
				flexGrow: 1,
				bgcolor: 'background.paper',
				display: 'flex',
				height: 'auto',
			}}
		>
			<Tabs
				orientation='vertical'
				variant='scrollable'
				value={value}
				onChange={handleChange}
				aria-label='Vertical tabs example'
				sx={{
					borderRight: 1,
					borderColor: 'divider',
				}}
			>
				<Tab label='Térreo' {...a11yProps(0)} />
				<Tab label='2º Andar' {...a11yProps(1)} />
				<Tab label='3º Andar' {...a11yProps(2)} />
				<Tab label='4º Andar' {...a11yProps(3)} />
				<Tab label='5º Andar' {...a11yProps(4)} />
				<Tab label='6º Andar' {...a11yProps(5)} />
			</Tabs>
			<TabPanel value={value} index={0}>
				<div
					dangerouslySetInnerHTML={{
						__html: mapaTerreoProcessado,
					}}
				></div>
			</TabPanel>
			<TabPanel value={value} index={1}>
				<div
					dangerouslySetInnerHTML={{
						__html: mapaSegundoAndarProcessado,
					}}
				></div>
			</TabPanel>
			<TabPanel value={value} index={2}>
				<div
					dangerouslySetInnerHTML={{
						__html: mapaTerceiroAndarProcessado,
					}}
				></div>
			</TabPanel>
			<TabPanel value={value} index={3}>
				<div
					dangerouslySetInnerHTML={{
						__html: mapaQuartoAndarProcessado,
					}}
				></div>
			</TabPanel>
			<TabPanel value={value} index={4}>
				<div
					dangerouslySetInnerHTML={{
						__html: mapaQuintoAndarProcessado,
					}}
				></div>
			</TabPanel>
			<TabPanel value={value} index={5}>
				<div
					dangerouslySetInnerHTML={{
						__html: mapaSextoAndarProcessado,
					}}
				></div>
			</TabPanel>
		</Box>
	);
};
