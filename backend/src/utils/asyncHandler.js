const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;
// throwing an error anywhere in a controller
throw new AppError(404, 'NOT_FOUND', 'Customer not found');

// wrapping a route handler, so no try/catch is needed
router.get('/:id', auth, asyncHandler(async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) throw new AppError(404, 'NOT_FOUND', 'Customer not found');
  res.json(customer);
}));