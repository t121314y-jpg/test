import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PRODUCTS } from '../data/defaultProducts';
import {
  ADMIN_EMAIL,
  applyOrderStockDeduction,
  authenticateMember,
  calculateCartTotals,
  createOrderRecord,
  filterProducts,
  getUniqueCategories,
  isAuthorizedAdminEmail,
  registerMemberAccount,
  updateMemberProfileRecord,
  validateAdminPin,
  validateCheckoutForm,
  verifyAdminAccess,
} from './shopLogic';

test('calculateCartTotals applies 40 THB shipping under 5 bars and free shipping at 5+ bars', () => {
  const empty = calculateCartTotals([], DEFAULT_PRODUCTS);
  assert.equal(empty.totalBars, 0);
  assert.equal(empty.subtotal, 0);
  assert.equal(empty.shippingFee, 0);
  assert.equal(empty.grandTotal, 0);

  const fourBars = calculateCartTotals(
    [
      { productId: 'araya-tomato', quantity: 2 },
      { productId: 'araya-coffee', quantity: 2 },
    ],
    DEFAULT_PRODUCTS
  );
  assert.equal(fourBars.totalBars, 4);
  assert.equal(fourBars.subtotal, 196);
  assert.equal(fourBars.shippingFee, 40);
  assert.equal(fourBars.grandTotal, 236);
  assert.equal(fourBars.barsNeededForFreeShipping, 1);
  assert.equal(fourBars.qualifiesForFreeShipping, false);

  const fiveBars = calculateCartTotals(
    [
      { productId: 'araya-tomato', quantity: 3 },
      { productId: 'araya-tamarind', quantity: 2 },
    ],
    DEFAULT_PRODUCTS
  );
  assert.equal(fiveBars.totalBars, 5);
  assert.equal(fiveBars.subtotal, 245);
  assert.equal(fiveBars.shippingFee, 0);
  assert.equal(fiveBars.grandTotal, 245);
  assert.equal(fiveBars.barsNeededForFreeShipping, 0);
  assert.equal(fiveBars.qualifiesForFreeShipping, true);
});

test('filterProducts filters by category and Thai/English search query', () => {
  const categories = getUniqueCategories(DEFAULT_PRODUCTS);
  assert.equal(categories[0], 'ทั้งหมด');
  assert.equal(categories.length, 5);

  const coffeeOnly = filterProducts(DEFAULT_PRODUCTS, 'ผลัดเซลล์ผิวและสครับ', '');
  assert.equal(coffeeOnly.length, 1);
  assert.equal(coffeeOnly[0].id, 'araya-coffee');

  const searchTomato = filterProducts(DEFAULT_PRODUCTS, 'ทั้งหมด', 'tomato');
  assert.equal(searchTomato.length, 1);
  assert.equal(searchTomato[0].id, 'araya-tomato');

  const searchThaiRice = filterProducts(DEFAULT_PRODUCTS, 'ทั้งหมด', 'น้ำนมข้าว');
  assert.equal(searchThaiRice.length, 1);
  assert.equal(searchThaiRice[0].id, 'araya-rice-milk');
});

test('validateAdminPin strictly accepts only 110353', () => {
  assert.equal(validateAdminPin('110353'), true);
  assert.equal(validateAdminPin(' 110353 '), true);
  assert.equal(validateAdminPin('000000'), false);
  assert.equal(validateAdminPin(''), false);
});

test('isAuthorizedAdminEmail & verifyAdminAccess allow ONLY araya42553@gmail.com and tassanaitongyong99@gmail.com', () => {
  assert.equal(isAuthorizedAdminEmail('araya42553@gmail.com'), true);
  assert.equal(isAuthorizedAdminEmail('  ARAYA42553@GMAIL.COM '), true);
  assert.equal(isAuthorizedAdminEmail('tassanaitongyong99@gmail.com'), true);
  assert.equal(isAuthorizedAdminEmail('  TassanaiTongYong99@Gmail.com '), true);
  assert.equal(isAuthorizedAdminEmail('customer@gmail.com'), false);
  assert.equal(isAuthorizedAdminEmail('hg94krightnow@gmail.com'), false);
  assert.equal(isAuthorizedAdminEmail(''), false);

  // Even with valid PIN 110353, any non-admin email MUST be denied
  const nonAdminAttempt = verifyAdminAccess('customer@gmail.com', '110353', []);
  assert.equal(nonAdminAttempt.ok, false);
  if (!nonAdminAttempt.ok) {
    assert.equal(nonAdminAttempt.reason, 'unauthorized_email');
  }

  // Authorized email with wrong secret is denied
  const badPinAttempt = verifyAdminAccess(ADMIN_EMAIL, '999999', []);
  assert.equal(badPinAttempt.ok, false);
  if (!badPinAttempt.ok) {
    assert.equal(badPinAttempt.reason, 'invalid_secret');
  }

  // Authorized emails with demo PIN succeed
  const pinSuccess1 = verifyAdminAccess('ARAYA42553@gmail.com', '110353', []);
  assert.equal(pinSuccess1.ok, true);

  const pinSuccess2 = verifyAdminAccess('tassanaitongyong99@gmail.com', '110353', []);
  assert.equal(pinSuccess2.ok, true);
  if (pinSuccess2.ok) {
    assert.equal(pinSuccess2.adminEmail, 'tassanaitongyong99@gmail.com');
  }

  // Authorized email registered with custom password can authenticate with either PIN or password
  const regAdmin = registerMemberAccount(
    {
      fullName: 'ทัศนัย ผู้ดูแลระบบ',
      email: 'tassanaitongyong99@gmail.com',
      phone: '0819994949',
      address: '99 หมู่ 1 เชียงใหม่ 50200',
      password: 'adminSecret88',
      confirmPassword: 'adminSecret88',
    },
    []
  );
  assert.equal(regAdmin.ok, true);
  if (regAdmin.ok) {
    assert.equal(regAdmin.session.role, 'admin');
    const passSuccess = verifyAdminAccess(
      'tassanaitongyong99@gmail.com',
      'adminSecret88',
      regAdmin.members
    );
    assert.equal(passSuccess.ok, true);
  }
});

test('member registration, duplicate rejection, authentication, and profile update work cleanly', () => {
  const regResult = registerMemberAccount(
    {
      fullName: 'กานดา รักสมุนไพร',
      email: 'Kanda@Example.com',
      phone: '0812345678',
      address: '88/9 ถนนนิมมาน เชียงใหม่ 50200',
      password: 'password123',
      confirmPassword: 'password123',
    },
    []
  );

  assert.equal(regResult.ok, true);
  if (!regResult.ok) return;

  assert.equal(regResult.session.email, 'kanda@example.com');
  assert.equal(regResult.session.role, 'member');

  // Duplicate email is blocked
  const dupResult = registerMemberAccount(
    {
      fullName: 'กานดา ซ้ำ',
      email: 'kanda@example.com',
      phone: '0812345678',
      address: '',
      password: 'password123',
      confirmPassword: 'password123',
    },
    regResult.members
  );
  assert.equal(dupResult.ok, false);
  if (!dupResult.ok) {
    assert.ok(dupResult.errors.email);
  }

  // Sign in succeeds with correct password and fails with wrong password
  const goodLogin = authenticateMember('KANDA@example.com', 'password123', regResult.members);
  assert.equal(goodLogin.ok, true);

  const badLogin = authenticateMember('kanda@example.com', 'wrongpass', regResult.members);
  assert.equal(badLogin.ok, false);

  // Profile update preserves member role
  const updated = updateMemberProfileRecord(
    regResult.session,
    {
      fullName: 'กานดา ใจดีมาก',
      phone: '0898765432',
      address: '111 กรุงเทพฯ 10110',
    },
    regResult.members
  );
  assert.equal(updated.ok, true);
  if (updated.ok) {
    assert.equal(updated.session.fullName, 'กานดา ใจดีมาก');
    assert.equal(updated.members[0].phone, '0898765432');
  }
});

test('validateCheckoutForm enforces required customer fields and payment-specific rules', () => {
  const validCustomer = {
    fullName: 'อารยา ใจดี',
    phone: '0812345678',
    address: '99/12 หมู่ 4 ตำบลสุเทพ อำเภอเมือง เชียงใหม่ 50200',
  };

  // Bank transfer requires slip
  const missingSlip = validateCheckoutForm(validCustomer, 'bank_transfer', undefined, {
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  assert.equal(missingSlip.valid, false);
  assert.ok(missingSlip.errors.slip);

  const withSlip = validateCheckoutForm(validCustomer, 'bank_transfer', 'data:image/png;base64,abc', {
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  assert.equal(withSlip.valid, true);

  // COD passes without slip or card
  const codValid = validateCheckoutForm(validCustomer, 'cod', undefined, {
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  assert.equal(codValid.valid, true);

  // Credit card requires valid card number, expiry, CVV
  const invalidCard = validateCheckoutForm(validCustomer, 'credit_card', undefined, {
    cardNumber: '4242',
    expiry: '13/28',
    cvv: '12',
  });
  assert.equal(invalidCard.valid, false);
  assert.ok(invalidCard.errors.cardNumber);
  assert.ok(invalidCard.errors.expiry);
  assert.ok(invalidCard.errors.cvv);
});

test('createOrderRecord and applyOrderStockDeduction create receipt, attach member, and reduce stock cleanly', () => {
  const fixedDate = new Date('2026-12-09T10:00:00.000Z');
  const order = createOrderRecord({
    cart: [{ productId: 'araya-tamarind', quantity: 5 }],
    products: DEFAULT_PRODUCTS,
    customer: {
      fullName: 'กานดา รักผิว',
      phone: '0891112222',
      address: '123 ถนนสุขุมวิท กรุงเทพฯ 10110',
    },
    member: {
      id: 'MEM-TEST-1',
      email: 'kanda@example.com',
    },
    paymentMethod: 'cod',
    now: fixedDate,
    randomSuffix: 4242,
  });

  assert.equal(order.id, 'ARY-20261209-4242');
  assert.equal(order.memberId, 'MEM-TEST-1');
  assert.equal(order.memberEmail, 'kanda@example.com');
  assert.equal(order.totalBars, 5);
  assert.equal(order.subtotal, 245);
  assert.equal(order.shippingFee, 0);
  assert.equal(order.grandTotal, 245);
  assert.equal(order.status, 'รอตรวจสอบ');

  const updatedProducts = applyOrderStockDeduction(DEFAULT_PRODUCTS, order.items);
  const tamarindAfter = updatedProducts.find((p) => p.id === 'araya-tamarind');
  assert.equal(tamarindAfter?.stock, 37);
});
