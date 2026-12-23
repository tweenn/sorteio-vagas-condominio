import Box from '@mui/material/Box';
import { ErrorBoundary, LocationProvider, Route, Router } from 'preact-iso';

import { Navegacao } from './paginas/componentes/navegacao';
import { Home } from './paginas/home';
import { Resultado } from './paginas/resultado';
import { Sortear } from './paginas/sortear';

export const App = () => {
	return (
		<LocationProvider>
			<ErrorBoundary onError={(e) => console.log(`lol: ${e}`)}>
				<Navegacao />
				<Box
					component='main'
					sx={{
						p: 5,
						pt: 12,
					}}
				>
					<Router
						onRouteChange={(url) =>
							console.log('Route changed to', url)
						}
						onLoadStart={(url) =>
							console.log('Starting to load', url)
						}
						onLoadEnd={(url) =>
							console.log('Finished loading', url)
						}
					>
						<Route
							path='/resultado/:regras'
							component={Resultado}
						/>
						<Route path='/sortear' component={Sortear} />
						<Route default component={Home} />
					</Router>
				</Box>
			</ErrorBoundary>
		</LocationProvider>
	);
};
