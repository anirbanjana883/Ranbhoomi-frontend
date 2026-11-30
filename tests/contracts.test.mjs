import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildProblemParams, unwrapList } from '../src/features/problems/services/problemContracts.js';
import { validateCheckoutOrder } from '../src/features/premium/services/checkoutContract.js';

test('problem requests preserve all filters and page while trimming search', () => {
  assert.deepEqual(buildProblemParams({ page: 3, search: '  two sum  ', difficulty: 'Easy', tag: 'array,hash-table', company: 'google' }),
    { page: 3, limit: 20, search: 'two sum', difficulty: 'Easy', tags: 'array,hash-table', company: 'google' });
});
test('blank filters are omitted and malformed pages use page one', () => {
  for (const page of [undefined, 'bad', -3, 0]) assert.deepEqual(buildProblemParams({ page, search: ' ' }), { page: 1, limit: 20 });
});
test('list contracts accept wrapped and legacy responses, including empty lists', () => {
  const problems = [{ slug: 'two-sum' }];
  assert.equal(unwrapList({ data: { data: problems } }), problems);
  assert.equal(unwrapList({ data: problems }), problems);
  assert.deepEqual(unwrapList({ data: { data: [] } }), []);
});
test('malformed list responses fail instead of rendering an invalid table', () => {
  for (const data of [{ data: {} }, null, 'unexpected']) assert.throws(() => unwrapList({ data }), /unexpected list response/);
});
test('checkout accepts the server envelope and requires the exact advertised INR amount', () => {
  for (const price of [499, 999]) {
    const order = { orderId: 'order_test', keyId: 'test_key', amount: price * 100, currency: 'INR' };
    assert.equal(validateCheckoutOrder({ data: order }, price), order);
    assert.equal(validateCheckoutOrder(order, price), order);
  }
});
test('checkout blocks duplicate currency conversion, missing credentials and foreign currency', () => {
  const order = { orderId: 'order_test', keyId: 'test_key', amount: 49900, currency: 'INR' };
  for (const change of [{ amount: 4990000 }, { amount: 499 }, { amount: 49900.5 }, { keyId: '' }, { orderId: '' }, { currency: 'USD' }]) {
    assert.throws(() => validateCheckoutOrder({ ...order, ...change }, 499), /checkout price/);
  }
});
