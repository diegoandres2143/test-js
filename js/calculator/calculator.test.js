const calculator = require('./calculator');

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});

// pruebas division 
test('divide 10 / 2 to equal 5', () => {
  expect(calculator.divide(10, 2)).toBe(5.0);
});
test('divide -12 / -3 to equal -4', () => {
  expect(calculator.divide(-12, 3)).toBe(-4.0);
});
// pruebas multiplicar 
test('multiply 40 * 40 to equal 1600', () => {
  expect(calculator.multiply(40, 40)).toBe(1600);
});
test('multiply 87.30 * 5.60 to equal 1600', () => {
  expect(calculator.multiply(87.30, 5.60)).toBeCloseTo(488.88);
});

//división entre 0

test('divide by zero throws error', () => {
  expect(() => calculator.divide(10, 0)).toThrow('Cannot divide by zero');
});