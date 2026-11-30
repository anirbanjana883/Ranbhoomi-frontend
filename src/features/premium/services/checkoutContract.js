export function validateCheckoutOrder(payload, price) {
  const order = payload.data ?? payload;
  if (!order.orderId || !order.keyId || !Number.isSafeInteger(order.amount) || order.amount !== price * 100 || order.currency !== 'INR') {
    throw new Error('The checkout price doesn’t match this plan. Please contact support before paying.');
  }
  return order;
}
