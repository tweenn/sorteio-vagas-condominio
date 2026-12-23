/**
 * Adapted to TS from:
 * @url https://stackoverflow.com/a/53758827
 */
const randomizador = (seed: number) => {
	const x = Math.sin(seed++) * 10000;
	return x - Math.floor(x);
};

export const embaralhador = (array: any[], seed: number) => {
	let m: any = array.length,
		t: any,
		i: any;
	while (m) {
		i = Math.floor(randomizador(seed) * m--);

		// And swap it with the current element.
		t = array[m];
		array[m] = array[i];
		array[i] = t;
		++seed;
	}

	return array;
};
