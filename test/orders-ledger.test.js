const test = require('node:test');
const assert = require('node:assert/strict');
const dates = require('../lib/dates');
const ledger = require('../lib/ledger');
const orders = require('../lib/orders');

const orderDb = {
  orders: [
    { id: 1001, date: '28/12/2021' },
    { id: 1004, date: '30/01/2022' },
    { id: 1008, date: '15/03/2022' }
  ]
};

function orderIds(filters) {
  return orders.list(orderDb, filters).map(order => order.id);
}

function makeLedger(totalSettled = 1200) {
  return {
    customers: [{ id: 1, name: 'Meera Joshi', openingBalance: 0,
      totalBilled: 2432.01, totalSettled, balance: 1232.01 }],
    settlements: [],
    nextSettlementId: 501
  };
}

test('CURRENT BEHAVIOUR: order history sorts mixed dates newest first', () => {
  assert.deepEqual(orderIds(), [1008, 1004, 1001]);
});

test('CURRENT BEHAVIOUR: ISO date filters include both endpoints', () => {
  assert.deepEqual(orderIds({ from: '2021-12-28', to: '2022-01-30' }), [1004, 1001]);
});

test('CURRENT BEHAVIOUR: date normalization returns a sortable ISO key', () => {
  assert.equal(dates.normalizeDateKey(' 15/03/2022 '), '2022-03-15');
  assert.equal(dates.normalizeDateKey('2022-03-15'), '2022-03-15');
  assert.equal(dates.normalizeDateKey('29/02/2023'), '');
  assert.equal(dates.normalizeDateKey(''), '');
});

for (const amount of [500, '500']) {
  test('CURRENT BEHAVIOUR: a ₹500 ' + typeof amount + ' settlement updates Meera’s balance', () => {
    const db = makeLedger();
    const result = ledger.recordSettlement(db, 1, amount);
    assert.equal(result.ok, true);
    assert.equal(result.customer.totalSettled, 1700);
    assert.equal(result.customer.balance, 732.01);
    assert.equal(result.settlement.amount, 500);
    assert.deepEqual(db.settlements, [result.settlement]);
    assert.equal(db.nextSettlementId, 502);
  });
}

for (const amount of [0, -500, 'invalid']) {
  test('CURRENT BEHAVIOUR: settlement rejects ' + JSON.stringify(amount) + ' without changing the ledger', () => {
    const db = makeLedger();
    assert.equal(ledger.recordSettlement(db, 1, amount).ok, false);
    assert.deepEqual(db, makeLedger());
  });
}

test('REGRESSION: order history sorts by date across months and years', () => {
  assert.deepEqual(orderIds(), [1008, 1004, 1001]);
});

test('REGRESSION: a March date range excludes January and December orders', () => {
  assert.deepEqual(orderIds({ from: '2022-03-15', to: '2022-03-31' }), [1008]);
});

test('REGRESSION: a numeric string settlement updates a legacy numeric string total', () => {
  const db = makeLedger('1200');
  const result = ledger.recordSettlement(db, 1, '500');
  assert.equal(result.ok, true);
  assert.equal(result.customer.totalSettled, 1700);
  assert.equal(result.customer.balance, 732.01);
});
