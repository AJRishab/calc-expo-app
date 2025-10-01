const { evaluateExpression, parseNumberString } = require('../calculator');

describe('calculator engine', () => {
	it('evaluates simple addition', () => {
		expect(evaluateExpression([1, '+', 2])).toBe(3);
	});

	it('respects operator precedence', () => {
		expect(evaluateExpression([2, '+', 3, '×', 4])).toBe(14);
	});

	it('handles division by zero', () => {
		expect(evaluateExpression([7, '÷', 0])).toBe('Error');
	});

	it('parses number strings', () => {
		expect(parseNumberString('12.34')).toBeCloseTo(12.34);
		expect(parseNumberString('abc')).toBeNaN();
	});
});

