import { render } from 'preact';
import './index.css';
import { App } from './app.tsx';

import sorteioTeste from './sorteio-teste.ts';

sorteioTeste();
render(<App />, document.getElementById('app')!);
