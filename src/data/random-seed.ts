/**
 * Adapted to TS from:
 * @url https://stackoverflow.com/a/53758827
 */
const random = (seed: number) => {
	const x = Math.sin(seed++) * 10000;
	return x - Math.floor(x);
};

export const embaralhar = (array: any[], seed: number) => {
	let m = array.length, t, i;
	while (m) {
		i = Math.floor(random(seed) * m--);

		// And swap it with the current element.
		t = array[m];
		array[m] = array[i];
		array[i] = t;
		++seed;
	};

	return array;
};
