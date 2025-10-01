function evaluateExpression(tokens) {
	if (!Array.isArray(tokens) || tokens.length === 0) return 0;
	const outputQueue = [];
	const operatorStack = [];
	const precedence = { '+': 1, '-': 1, '×': 2, '*': 2, '÷': 2, '/': 2 };
	const applyOp = (op, a, b) => {
		switch (op) {
			case '+':
				return a + b;
			case '-':
				return a - b;
			case '×':
			case '*':
				return a * b;
			case '÷':
			case '/':
				if (b === 0) return NaN;
				return a / b;
			default:
				return b;
		}
	};

	for (const token of tokens) {
		if (typeof token === 'number') {
			outputQueue.push(token);
		} else if (token in precedence) {
			while (
				operatorStack.length &&
				operatorStack[operatorStack.length - 1] in precedence &&
				precedence[operatorStack[operatorStack.length - 1]] >= precedence[token]
			) {
				const op = operatorStack.pop();
				const b = outputQueue.pop();
				const a = outputQueue.pop();
				outputQueue.push(applyOp(op, a, b));
			}
			operatorStack.push(token);
		}
	}

	while (operatorStack.length) {
		const op = operatorStack.pop();
		const b = outputQueue.pop();
		const a = outputQueue.pop();
		outputQueue.push(applyOp(op, a, b));
	}

	const result = outputQueue.pop();
	if (Number.isNaN(result)) return 'Error';
	return Number.isFinite(result) ? Number(result.toPrecision(12)) : result;
}

function parseNumberString(str) {
	if (typeof str !== 'string') return NaN;
	const value = parseFloat(str);
	return Number.isFinite(value) ? value : NaN;
}

module.exports = { evaluateExpression, parseNumberString };

