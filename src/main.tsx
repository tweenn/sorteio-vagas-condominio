import { render } from 'preact';
import './index.css';
import { App } from './app.tsx';

import testRun from './test-run.ts';

testRun();
render(<App />, document.getElementById('app')!);
