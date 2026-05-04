import { expect, test, describe } from "bun:test";
import { merge } from "./index";

describe("Test Merge function", () => {
	test("should merge three sorted arrays correctly", () => {
		const col_1 = [1, 4, 7];
		const col_2 = [8, 6, 5];
		const col_3 = [3, 6, 9];
		const result = merge(col_1, col_2, col_3);
		expect(result).toEqual([1, 3, 4, 5, 6, 6, 7, 8, 9]);
	});

	test("should handle empty arrays", () => {
		const col_1: number[] = [];
		const col_2: number[] = [];
		const col_3: number[] = [];
		const result = merge(col_1, col_2, col_3);
		expect(result).toEqual([]);
	});

	test("should handle arrays of different lengths", () => {
		const col_1: number[] = [1, 2];
		const col_2: number[] = [99, 5, 4, 0];
		const col_3: number[] = [];
		const result = merge(col_1, col_2, col_3);
		expect(result).toEqual([0, 1, 2, 4, 5, 99]);
	});

	test("should handle arrays with duplicate values", () => {
		const col_1: number[] = [1, 2, 2];
		const col_2: number[] = [2, 2];
		const col_3: number[] = [1, 4];
		const result = merge(col_1, col_2, col_3);
		expect(result).toEqual([1, 1, 2, 2, 2, 2, 4]);
	});
});
