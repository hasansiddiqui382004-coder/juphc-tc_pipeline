const { calculateTax } = require('../calculator');

describe("Tax Calculator Unit Tests", function() {
  it("should calculate correct tax amount", function() {
    const result = calculateTax(100, 15);
    expect(result).toBe(15);
  });

  it("should handle decimal tax calculations accurately", function() {
    const result = calculateTax(125.50, 8.5);
    expect(result).toBe(10.67);
  });
});