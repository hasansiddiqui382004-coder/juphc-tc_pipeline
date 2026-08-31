function calculateTax(amount, taxRate) {
  if (amount < 0 || taxRate < 0) {
    throw new Error("Values cannot be negative");
  }
  return Number((amount * (taxRate / 100)).toFixed(2));
}

module.exports = { calculateTax };