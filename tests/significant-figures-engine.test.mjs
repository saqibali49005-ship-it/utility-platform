import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Decimal = require('../vendor/decimal-10.6.0.js');
const engine = require('../significant-figures-engine.js');

assert.equal(engine.normalizeNumeric(' 1,234.50 '), '1234.50');
assert.equal(engine.significantCount('0.004560'), 4);
assert.equal(engine.significantCount('1.20e3'), 3);
assert.equal(engine.significantCount('0'), 1);
assert.equal(engine.roundToSig('9.996', 3), '1.00e+1');
assert.equal(engine.formatForSig('10', 2), '1.0e+1');
assert.equal(engine.roundToSig('1e-200', 2), '1.0e-200');

assert.deepEqual(engine.calculate('count', { number: '0.004560' }), {
  ok: true, value: '4', subtitle: 'significant figures', fullPrecision: '0.004560', count: '4',
  explanation: {
    kind: 'count',
    rule: 'Count significant digits from the first non-zero digit.',
    steps: [
      'Read the original input one character at a time.',
      'Exclude leading zeros because they only locate the decimal point.',
      'Count non-zero digits, zeros between significant digits, and trailing decimal zeros.',
      'Total: 4 significant figures.'
    ],
    rawInput: '0.004560',
    significantCount: 4
  }
});
assert.deepEqual(engine.calculate('round', { number: '9.996', target: '3' }), {
  ok: true, value: '1.00e+1', subtitle: '3 significant figures', fullPrecision: '9.996', count: '3',
  explanation: {
    kind: 'round',
    rule: 'Round to the requested number of significant figures using HALF_UP.',
    steps: [
      'Start at the first non-zero digit in 9.996.',
      'Keep 3 significant digits; the last kept digit is 9.',
      'The next digit is 6; HALF_UP rounds the last kept digit up.',
      'Reported result: 1.00e+1.'
    ],
    rawInput: '9.996',
    significantCount: 3,
    rounding: 'HALF_UP'
  }
});
assert.equal(engine.calculate('add', { expression: '12.11 + 18.0' }).value, '30.1');
assert.equal(engine.parseExpression('1.2e3 + 1.2e3', ['+']).a, '1.2e3');
assert.equal(engine.parseExpression('1.2e3 + 1.2e3', ['+']).b, '1.2e3');
assert.equal(engine.calculate('add', { expression: '1.2e3 + 1.2e3' }).value, '2.4e+3');
assert.equal(engine.calculate('add', { expression: '1.2e3 + 12' }).value, '1.2e+3');
assert.equal(engine.calculate('add', { expression: '1.2e3 - 1.3e3' }).value, '-1e+2');
assert.equal(engine.calculate('multiply', { expression: '2.50 × 4.0' }).value, '1.0e+1');
assert.equal(engine.calculate('multiply', { expression: '6.0 ÷ 2.0' }).value, '3.0');

/* Arithmetic precision is sufficient for up to 100 significant digits per operand. */
const fiftyDigitOperand = '1.' + '2'.repeat(49);
const fiftyDigitUnity = '1.' + '0'.repeat(49);
const fiftyDigitProduct = engine.calculate('multiply', {
  expression: fiftyDigitOperand + ' × ' + fiftyDigitUnity
});
assert.equal(fiftyDigitProduct.ok, true);
assert.equal(fiftyDigitProduct.count, '50');
assert.equal(fiftyDigitProduct.fullPrecision, fiftyDigitOperand);
assert.equal(fiftyDigitProduct.value, fiftyDigitOperand);
const overLimitOperand = '1.' + '2'.repeat(100);
const overLimitProduct = engine.calculate('multiply', {
  expression: overLimitOperand + ' × 1.0'
});
assert.equal(overLimitProduct.ok, false);
assert.match(overLimitProduct.error, /up to 100 significant figures per operand/i);
assert.equal(engine.calculate('add', { expression: '1 + 2 × 3' }).ok, false);
assert.equal(engine.calculate('multiply', { expression: '1 ÷ 0' }).error, 'Division by zero is not allowed.');
assert.equal(engine.calculate('round', { number: '5', target: '101' }).ok, false);
assert.equal(engine.calculate('count', { number: '' }).error, 'Enter a number.');

assert.equal(engine.execute({ operation: 'count', params: { number: '0.004560' } }).data.value, '4');
assert.equal(engine.execute({ operation: 'add', params: { expression: '12.11 + 18.0' } }).data.value, '30.1');
assert.equal(engine.execute({ operation: 'multiply', params: { expression: '2.50 × 4.0' } }).data.value, '1.0e+1');
assert.equal(engine.execute({ operation: 'round', params: { number: '9.996', target: '3' } }).data.value, '1.00e+1');
assert.equal(engine.execute({ operation: 'divide' }).error.code, 'INVALID_INPUT');
assert.equal(engine.contractVersion, 1);

/* Half-up ties, including negative values and IEEE-754-sensitive decimal literals. */
assert.equal(engine.roundToSig('1.25', 2), '1.3');
assert.equal(engine.roundToSig('-1.25', 2), '-1.3');
assert.equal(engine.roundToSig('2.675', 3), '2.68');
assert.equal(engine.roundToSig('1.005', 3), '1.01');

/* Carry and notation retain the requested number of significant digits. */
assert.equal(engine.roundToSig('9.996', 3), '1.00e+1');
assert.equal(engine.roundToSig('99.96', 3), '1.00e+2');
assert.equal(engine.roundToSig('123.45', 3), '123');
assert.equal(engine.roundToSig('1249.5', 3), '1.25e+3');
assert.equal(engine.roundToSig('120.0', 3), '1.20e+2');

/* Source notation governs significant-zero interpretation. */
assert.equal(engine.significantCount('1200.'), 4);
assert.equal(engine.significantCount('1.200e3'), 4);
assert.throws(() => engine.roundToSig('1200', 2), /ambiguous/i);
assert.equal(engine.calculate('count', { number: '1200' }).ok, false);
assert.equal(engine.calculate('count', { number: '1,234.50' }).value, '6');
assert.equal(engine.calculate('count', { number: '1,2,3.4' }).ok, false);
assert.equal(engine.calculate('count', { number: '12,34' }).ok, false);
assert.equal(engine.calculate('count', { number: '1.2,34' }).ok, false);
assert.throws(() => engine.normalizeNumeric('1.2,34'), /thousands separators/i);

/* Grouped operands use the same strict thousands-separator rules as standalone input. */
assert.equal(engine.calculate('add', { expression: '1,234.50 + 20.0' }).value, '1254.5');
assert.equal(engine.calculate('multiply', { expression: '1,234.50 × 2.0' }).value, '2.5e+3');
assert.equal(engine.calculate('multiply', { expression: '-1,234.50 × +2.0' }).value, '-2.5e+3');
assert.equal(engine.calculate('add', { expression: '1,234.50e+2 + 20.0' }).fullPrecision, '123470');
assert.equal(engine.calculate('add', { expression: '1,2,3.4 + 5.0' }).ok, false);
assert.equal(engine.calculate('add', { expression: '12,34 + 5.0' }).ok, false);
assert.equal(engine.calculate('add', { expression: '1234,567 + 5.0' }).ok, false);
assert.equal(engine.calculate('add', { expression: '1e1,000 + 5.0' }).ok, false);

/* Grouped expression operands are accepted only with strict three-digit grouping. */
assert.equal(engine.parseExpression('1,234.50 + 20.0', ['+']).a, '1234.50');
assert.equal(engine.calculate('add', { expression: '1,234.50e+2 + 20.0' }).fullPrecision, '123470');
assert.equal(engine.calculate('multiply', { expression: '1,234.50 × 2.0' }).value, '2.5e+3');
assert.equal(engine.calculate('multiply', { expression: '-1,234.50 × +2.0' }).value, '-2.5e+3');
for (const expression of ['1,2,3.4 + 5.0', '12,34 + 5.0', '1234,567 + 5.0', '1e1,000 + 5.0']) {
  assert.equal(engine.calculate('add', { expression }).ok, false, expression);
}
assert.throws(() => engine.normalizeNumeric('1e1,000'), /thousands separators/i);

/* Grouped tokens validate thousands separators in the mantissa and reject commas in exponents. */
assert.equal(engine.normalizeNumeric('1,234.50e+2'), '1234.50e+2');
assert.throws(() => engine.normalizeNumeric('1e1,000'), /thousands separators/i);
assert.throws(() => engine.normalizeNumeric('1,23.4'), /thousands separators/i);

/* Grouped expressions and invalid exponent grouping are covered at the engine boundary. */
assert.equal(engine.parseExpression('1,234.50 + 20.0', ['+']).a, '1234.50');
assert.equal(engine.calculate('add', { expression: '1,234.50e+2 + 20.0' }).fullPrecision, '123470');
assert.equal(engine.calculate('multiply', { expression: '1,234.50 × 2.0' }).value, '2.5e+3');
assert.equal(engine.calculate('multiply', { expression: '-1,234.50 × +2.0' }).value, '-2.5e+3');
for (const expression of ['1,2,3.4 + 5.0', '12,34 + 5.0', '1234,567 + 5.0', '1e1,000 + 5.0']) {
  assert.equal(engine.calculate('add', { expression }).ok, false, expression);
}
assert.throws(() => engine.normalizeNumeric('1e1,000'), /thousands separators/i);

/* Full precision is exact for terminating arithmetic and explicitly capped for recurring division. */
assert.equal(engine.calculate('add', { expression: '100.0 - 99.9' }).fullPrecision, '0.1');
assert.equal(engine.calculate('add', { expression: '12.11 + 18.0' }).fullPrecision, '30.11');
assert.equal(engine.calculate('multiply', { expression: '2.50 × 4.0' }).fullPrecision, '10');
assert.equal(engine.calculate('multiply', { expression: '6.0 ÷ 2.0' }).fullPrecision, '3');
assert.equal(engine.calculate('multiply', { expression: '1 ÷ 2' }).fullPrecision, '0.5');
assert.equal(engine.calculate('multiply', { expression: '1 ÷ 2' }).fullPrecisionLabel, 'Exact decimal result');
const recurringDivision = engine.calculate('multiply', { expression: '1 ÷ 7' });
assert.equal(recurringDivision.fullPrecisionLabel, 'Calculator precision (40 significant digits)');
assert.equal(recurringDivision.fullPrecision.replace(/[.e+-]/gi, '').replace(/^0+/, '').length, 40);
const negativeRecurringDivision = engine.calculate('multiply', { expression: '-1 ÷ 7' });
assert.equal(negativeRecurringDivision.fullPrecisionLabel, 'Calculator precision (40 significant digits)');
assert.equal(negativeRecurringDivision.fullPrecision.replace(/[.e+-]/gi, '').replace(/^0+/, '').length, 40);

/* Cloned arithmetic configuration remains independent from later changes to the vendor default. */
const vendorPrecision = Decimal.precision;
const vendorRounding = Decimal.rounding;
try {
  Decimal.set({ precision: 3, rounding: Decimal.ROUND_DOWN });
  const isolatedRecurringDivision = engine.calculate('multiply', { expression: '1 ÷ 7' });
  assert.equal(isolatedRecurringDivision.fullPrecisionLabel, 'Calculator precision (40 significant digits)');
  assert.equal(isolatedRecurringDivision.fullPrecision.replace(/[.e+-]/gi, '').replace(/^0+/, '').length, 40);
  const narrowClone = Decimal.clone({ precision: 3, rounding: Decimal.ROUND_HALF_UP });
  assert.equal(new narrowClone(1).dividedBy(7).toString(), '0.143');
} finally {
  Decimal.set({ precision: vendorPrecision, rounding: vendorRounding });
}


/* Digit breakdown preserves original input characters and notation semantics. */
assert.deepEqual(engine.analyzeDigits('0.004560'), {
  raw: '0.004560',
  ambiguous: false,
  significantCount: 4,
  tokens: [
    { char: '0', index: 0, kind: 'leading-zero', explanation: 'Leading zero is a placeholder and is not significant.' },
    { char: '.', index: 1, kind: 'syntax', explanation: 'Formatting character; it is not a significant digit.' },
    { char: '0', index: 2, kind: 'leading-zero', explanation: 'Leading zero is a placeholder and is not significant.' },
    { char: '0', index: 3, kind: 'leading-zero', explanation: 'Leading zero is a placeholder and is not significant.' },
    { char: '4', index: 4, kind: 'significant', explanation: 'Non-zero digits are significant.' },
    { char: '5', index: 5, kind: 'significant', explanation: 'Non-zero digits are significant.' },
    { char: '6', index: 6, kind: 'significant', explanation: 'Non-zero digits are significant.' },
    { char: '0', index: 7, kind: 'significant', explanation: 'Trailing zeros after a decimal point are significant.' }
  ]
});
assert.deepEqual(
  engine.analyzeDigits('1002').tokens.map(({ char, index, kind }) => ({ char, index, kind })),
  [
    { char: '1', index: 0, kind: 'significant' },
    { char: '0', index: 1, kind: 'significant' },
    { char: '0', index: 2, kind: 'significant' },
    { char: '2', index: 3, kind: 'significant' }
  ]
);
assert.deepEqual(
  engine.analyzeDigits('1200').tokens.map(({ char, index, kind }) => ({ char, index, kind })),
  [
    { char: '1', index: 0, kind: 'significant' },
    { char: '2', index: 1, kind: 'significant' },
    { char: '0', index: 2, kind: 'ambiguous-trailing-zero' },
    { char: '0', index: 3, kind: 'ambiguous-trailing-zero' }
  ]
);
assert.equal(engine.analyzeDigits('1200').ambiguous, true);
assert.equal(engine.analyzeDigits('1200').significantCount, null);
assert.equal(engine.analyzeDigits('1200.').significantCount, 4);
assert.deepEqual(
  engine.analyzeDigits('1.200e3').tokens.map(({ char, index, kind }) => ({ char, index, kind })),
  [
    { char: '1', index: 0, kind: 'significant' },
    { char: '.', index: 1, kind: 'syntax' },
    { char: '2', index: 2, kind: 'significant' },
    { char: '0', index: 3, kind: 'significant' },
    { char: '0', index: 4, kind: 'significant' },
    { char: 'e', index: 5, kind: 'syntax' },
    { char: '3', index: 6, kind: 'exponent' }
  ]
);
assert.deepEqual(
  engine.analyzeDigits('-0.03040e2').tokens.map(({ char, index, kind }) => ({ char, index, kind })),
  [
    { char: '-', index: 0, kind: 'syntax' },
    { char: '0', index: 1, kind: 'leading-zero' },
    { char: '.', index: 2, kind: 'syntax' },
    { char: '0', index: 3, kind: 'leading-zero' },
    { char: '3', index: 4, kind: 'significant' },
    { char: '0', index: 5, kind: 'significant' },
    { char: '4', index: 6, kind: 'significant' },
    { char: '0', index: 7, kind: 'significant' },
    { char: 'e', index: 8, kind: 'syntax' },
    { char: '2', index: 9, kind: 'exponent' }
  ]
);
assert.deepEqual(
  engine.analyzeDigits('1,234.50').tokens.map(({ char, index, kind }) => ({ char, index, kind })),
  [
    { char: '1', index: 0, kind: 'significant' },
    { char: ',', index: 1, kind: 'syntax' },
    { char: '2', index: 2, kind: 'significant' },
    { char: '3', index: 3, kind: 'significant' },
    { char: '4', index: 4, kind: 'significant' },
    { char: '.', index: 5, kind: 'syntax' },
    { char: '5', index: 6, kind: 'significant' },
    { char: '0', index: 7, kind: 'significant' }
  ]
);
assert.equal(engine.analyzeDigits('1,234.50').significantCount, 6);


/* Explanations expose the same precision choices and exact results as the calculator output. */
const countExplanation = engine.calculate('count', { number: '0.004560' }).explanation;
assert.equal(countExplanation.kind, 'count');
assert.match(countExplanation.steps.join(' '), /4 significant figures/i);
const roundExplanation = engine.calculate('round', { number: '1.25', target: '2' }).explanation;
assert.equal(roundExplanation.rounding, 'HALF_UP');
assert.match(roundExplanation.steps.join(' '), /next digit is 5/i);
assert.equal(engine.calculate('round', { number: '1.25', target: '2' }).value, '1.3');
const negativeTieExplanation = engine.calculate('round', { number: '-1.25', target: '2' }).explanation;
assert.match(negativeTieExplanation.steps.join(' '), /HALF_UP/i);

const additionExplanation = engine.calculate('add', { expression: '18.0 + 1.013' });
assert.equal(additionExplanation.fullPrecision, '19.013');
assert.equal(additionExplanation.value, '19.0');
assert.equal(additionExplanation.explanation.rawResult, '19.013');
assert.equal(additionExplanation.explanation.limitingPrecision, '1 decimal place');
assert.match(additionExplanation.explanation.steps.join(' '), /18.0.*tenths|18.0.*1 decimal place/i);

const subtractionExplanation = engine.calculate('add', { expression: '100.0 - 99.9' });
assert.equal(subtractionExplanation.fullPrecision, '0.1');
assert.equal(subtractionExplanation.explanation.kind, 'add-subtract');
assert.match(subtractionExplanation.explanation.steps.join(' '), /HALF_UP/);

const multiplicationExplanation = engine.calculate('multiply', { expression: '4.56 × 1.4' });
assert.equal(multiplicationExplanation.explanation.rawResult, '6.384');
assert.equal(multiplicationExplanation.value, '6.4');
assert.equal(multiplicationExplanation.explanation.limitingPrecision, '2 significant figures');
assert.match(multiplicationExplanation.explanation.steps.join(' '), /1.4.*2/);

const terminatingDivisionExplanation = engine.calculate('multiply', { expression: '1 ÷ 2' });
assert.equal(terminatingDivisionExplanation.fullPrecision, '0.5');
assert.equal(terminatingDivisionExplanation.explanation.divisionNote, 'The division terminates exactly as a decimal.');
const recurringDivisionExplanation = engine.calculate('multiply', { expression: '1 ÷ 7' });
assert.equal(recurringDivisionExplanation.fullPrecisionLabel, 'Calculator precision (40 significant digits)');
assert.equal(recurringDivisionExplanation.explanation.rawResult, recurringDivisionExplanation.fullPrecision);
assert.match(recurringDivisionExplanation.explanation.divisionNote, /40 significant digits/);
assert.equal(engine.execute({ operation: 'multiply', params: { expression: '4.56 × 1.4' } }).data.explanation.kind, 'multiply-divide');
assert.equal(engine.contractVersion, 1);




/* Additional digit-analysis edge cases retain source indexes and explain notation. */
assert.equal(engine.analyzeDigits('   +0.0500  ').raw, '   +0.0500  ');
assert.deepEqual(
  engine.analyzeDigits('   +0.0500  ').tokens.map(({ char, index, kind }) => ({ char, index, kind })),
  [
    { char: '+', index: 3, kind: 'syntax' },
    { char: '0', index: 4, kind: 'leading-zero' },
    { char: '.', index: 5, kind: 'syntax' },
    { char: '0', index: 6, kind: 'leading-zero' },
    { char: '5', index: 7, kind: 'significant' },
    { char: '0', index: 8, kind: 'significant' },
    { char: '0', index: 9, kind: 'significant' }
  ]
);
assert.equal(engine.analyzeDigits('0').significantCount, 1);
assert.equal(engine.analyzeDigits('0.000').significantCount, 1);
assert.equal(engine.analyzeDigits('1e-3').significantCount, 1);
const negativeExponentTokens = engine.analyzeDigits('1e-3').tokens;
assert.equal(negativeExponentTokens.filter(token => token.kind === 'exponent').length, 1);
assert.equal(negativeExponentTokens.find(token => token.char === '-').kind, 'syntax');
assert.throws(() => engine.analyzeDigits('1,2,3'), /thousands separators/i);
assert.throws(() => engine.analyzeDigits('1e2,000'), /thousands separators/i);
assert.equal(engine.analyzeDigits('1000e0').ambiguous, false);
assert.equal(engine.analyzeDigits('1000e0').significantCount, 4);


const scientificSmallExponent = engine.analyzeDigits('1.200e-3');
assert.equal(scientificSmallExponent.significantCount, 4);
assert.equal(scientificSmallExponent.tokens.filter(token=>token.kind==='significant').length, 4);
const wholeNumberWithExponent = engine.analyzeDigits('1000e0');
assert.equal(wholeNumberWithExponent.significantCount, 4);
const trailingCoefficientZeroes = engine.analyzeDigits('1.20e3');
assert.equal(trailingCoefficientZeroes.significantCount, 3);

/* Rounding explanations must describe the actual target digit, including scientific notation and carry. */
const carryExplanation = engine.calculate('round', { number: '9.996', target: '3' });
assert.equal(carryExplanation.value, '1.00e+1');
assert.match(carryExplanation.explanation.steps.join(' '), /last kept digit is 9/i);
const scientificRoundingExplanation = engine.calculate('round', { number: '1.200e3', target: '3' });
assert.equal(scientificRoundingExplanation.value, '1.20e+3');
assert.match(scientificRoundingExplanation.explanation.steps.join(' '), /last kept digit is 0/i);


/* Rounding boundaries and notation checks remain additive to the existing public contract. */
assert.equal(engine.calculate('round', { number: '-1.25', target: '2' }).value, '-1.3');
assert.match(engine.calculate('round', { number: '-1.25', target: '2' }).explanation.steps.join(' '), /HALF_UP/);
assert.equal(engine.analyzeDigits('1,234.50').tokens.filter(token => token.kind === 'significant').length, 6);
assert.equal(engine.calculate('count', { number: '1200.' }).value, '4');
assert.equal(engine.calculate('count', { number: '1.200e3' }).value, '4');


/* Scientific-notation division must retain signed powers of ten. */
const scientificDivisionCases = [
  // Exponent digits set scale; significant-figure count comes from the coefficient.
  { expression: '1e3 ÷ 2.0', raw: '500', answer: '5e+2', count: '1' },
  { expression: '1.0 ÷ 2e3', raw: '0.0005', answer: '5e-4', count: '1' },
  { expression: '1e-3 ÷ 2.0', raw: '0.0005', answer: '5e-4', count: '1' },
  { expression: '1.0e3 ÷ 2e-2', raw: '50000', answer: '5e+4', count: '1' }
];
for (const testCase of scientificDivisionCases) {
  const result = engine.calculate('multiply', { expression: testCase.expression });
  assert.equal(result.ok, true, testCase.expression + ': ' + (result.error || 'unexpected failure'));
  assert.equal(result.fullPrecision, testCase.raw, testCase.expression + ' raw decimal result');
  assert.equal(result.value, testCase.answer, testCase.expression + ' reported result');
  assert.equal(result.count, testCase.count, testCase.expression + ' significant-figure count');
}




/* Independent batch analysis: preserve rows and never perform arithmetic across lines. */
const batch = engine.analyzeBatch(['0.004560','1200','1.200e3','','not-a-number','12.30'].join(String.fromCharCode(10)), '');
assert.deepEqual(batch.rows.map(row => [row.lineNumber, row.status, row.count]), [
  [1, 'valid', 4], [2, 'invalid', null], [3, 'valid', 4],
  [4, 'blank', null], [5, 'invalid', null], [6, 'valid', 4]
]);
assert.equal(batch.summary.totalLines, 6);
assert.equal(batch.summary.validCount, 3);
assert.equal(batch.summary.invalidCount, 2);
assert.equal(batch.summary.blankCount, 1);
assert.equal(batch.summary.leastPrecisionCount, 4);
assert.deepEqual(batch.summary.leastPreciseLineNumbers, [1, 3, 6]);
assert.match(batch.rows[1].error, /ambiguous/i);
assert.match(batch.rows[4].error, /valid number/i);
const roundedBatch = engine.analyzeBatch(['1.25','-1.25','9.996','1,234.50'].join(String.fromCharCode(10)), '2');
assert.deepEqual(roundedBatch.rows.map(row => row.rounded), ['1.3', '-1.3', '1.0e+1', '1.2e+3']);
assert.equal(roundedBatch.rounding.mode, 'HALF_UP');
assert.equal(roundedBatch.summary.validCount, 4);
assert.throws(() => engine.analyzeBatch('1.2', '0'), /1 to 100/i);
assert.throws(() => engine.analyzeBatch('1.2', '101'), /1 to 100/i);
assert.equal(engine.analyzeBatch('', '').summary.totalLines, 1);
assert.equal(engine.analyzeBatch(String.fromCharCode(10), '').summary.blankCount, 2);

console.log('Significant-figures engine unit checks: passed.');

/* Repeating-versus-terminating division is determined from the exact input fractions, not the rounded Decimal quotient. */
assert.equal(engine.calculate('multiply', { expression: '1 ÷ 7' }).fullPrecisionLabel, 'Calculator precision (40 significant digits)');
assert.equal(engine.calculate('multiply', { expression: '2 ÷ 14' }).fullPrecisionLabel, 'Calculator precision (40 significant digits)');
assert.equal(engine.calculate('multiply', { expression: '1 ÷ 6' }).fullPrecisionLabel, 'Calculator precision (40 significant digits)');
assert.equal(engine.calculate('multiply', { expression: '1 ÷ 8' }).fullPrecisionLabel, 'Exact decimal result');
assert.equal(engine.calculate('multiply', { expression: '1.5 ÷ 0.25' }).fullPrecisionLabel, 'Exact decimal result');
assert.equal(engine.calculate('multiply', { expression: '1e-3 ÷ 2.0' }).fullPrecisionLabel, 'Exact decimal result');

assert.equal(engine.calculate('multiply', { expression: '1e-3 ÷ 2.0' }).fullPrecisionLabel, 'Exact decimal result');
assert.equal(engine.calculate('multiply', { expression: '1 ÷ 7' }).fullPrecisionLabel, 'Calculator precision (40 significant digits)');
assert.equal(engine.calculate('multiply', { expression: '1e10001 ÷ 2' }).ok, false);

/* Exact-input cross-competitor fixtures: retain raw calculation and classroom-reported precision. */
const exactCountFixture = engine.calculate('count', { number: '0.004500' });
assert.equal(exactCountFixture.ok, true);
assert.equal(exactCountFixture.fullPrecision, '0.004500');
assert.equal(exactCountFixture.value, '4');
assert.equal(exactCountFixture.count, '4');

const exactScientificProductFixture = engine.calculate('multiply', { expression: '1.200e3 × 2.0' });
assert.equal(exactScientificProductFixture.ok, true);
assert.equal(exactScientificProductFixture.fullPrecision, '2400');
assert.equal(exactScientificProductFixture.explanation.rawResult, '2400');
assert.equal(exactScientificProductFixture.value, '2.4e+3');
assert.equal(exactScientificProductFixture.count, '2');

const exactHalfUpAdditionFixture = engine.calculate('add', { expression: '1.255 + 1.35' });
assert.equal(exactHalfUpAdditionFixture.ok, true);
assert.equal(exactHalfUpAdditionFixture.fullPrecision, '2.605');
assert.equal(exactHalfUpAdditionFixture.explanation.rawResult, '2.605');
assert.equal(exactHalfUpAdditionFixture.value, '2.61');

