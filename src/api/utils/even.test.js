const { isEven } = require('./even');

describe('isEven', () => {
  test('returns true for even numbers', () => {
    expect(isEven(0)).toBe(true);
    expect(isEven(2)).toBe(true);
    expect(isEven(4)).toBe(true);
    expect(isEven(-2)).toBe(true);
    expect(isEven(100)).toBe(true);
  });

  test('returns false for odd numbers', () => {
    expect(isEven(1)).toBe(false);
    expect(isEven(3)).toBe(false);
    expect(isEven(-1)).toBe(false);
    expect(isEven(99)).toBe(false);
  });
});
