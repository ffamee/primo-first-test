const getValue = (collection: number[], idx: number): number => {
	return idx < 0 || idx >= collection.length ? -1 : (collection.at(idx) ?? -1);
};

export function merge(
	col_1: number[],
	col_2: number[],
	col_3: number[],
): number[] {
	const mergedCollection: number[] = [];
	let i = 0;
	let j = col_2.length - 1;
	let k = 0;

	while (i < col_1.length || j >= 0 || k < col_3.length) {
		const val1 = getValue(col_1, i);
		const val2 = getValue(col_2, j);
		const val3 = getValue(col_3, k);

		if (
			val1 != -1 &&
			(val2 == -1 || val1 <= val2) &&
			(val3 == -1 || val1 <= val3)
		) {
			mergedCollection.push(val1);
			i++;
		} else if (
			val2 != -1 &&
			(val1 == -1 || val2 <= val1) &&
			(val3 == -1 || val2 <= val3)
		) {
			mergedCollection.push(val2);
			j--;
		} else if (
			val3 != -1 &&
			(val1 == -1 || val3 <= val1) &&
			(val2 == -1 || val3 <= val2)
		) {
			mergedCollection.push(val3);
			k++;
		}
	}
	return mergedCollection;
}

console.log(merge([1, 4, 7], [8, 6, 5], [3, 6, 9]));
