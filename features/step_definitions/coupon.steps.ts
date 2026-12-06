import assert from 'node:assert/strict';
import { Given, Then, When } from '@cucumber/cucumber';
import { Cart } from '../../src/domain/model/cart';
import { Coupon } from '../../src/domain/model/coupon';
import { CouponCode } from '../../src/domain/model/coupon-code';
import { ExpirationDate } from '../../src/domain/model/expiration-date';
import { MembershipRank } from '../../src/domain/model/membership-rank';
import { Money } from '../../src/domain/model/money';
import { CouponWorld } from '../support/world';

Given('クーポン {string} が存在する', function couponExists(this: CouponWorld, couponCode: string) {
  this.couponCode = new CouponCode(couponCode);
});

Given('クーポン {string} の最低購入金額は {int} 円である', function couponHasMinimumPurchaseAmount(
  this: CouponWorld,
  couponCode: string,
  minimumPurchaseAmount: number,
) {
  this.minimumPurchaseAmount = new Money(minimumPurchaseAmount);
});

Given('クーポン {string} の割引上限額は {int} 円である', function couponHasMaximumDiscountAmount(
  this: CouponWorld,
  couponCode: string,
  maximumDiscountAmount: number,
) {
  this.maximumDiscountAmount = new Money(maximumDiscountAmount);
});

Given('クーポン {string} の有効期限は {string} である', function couponExpiresOn(
  this: CouponWorld,
  couponCode: string,
  expirationDate: string,
) {
  this.expirationDate = new ExpirationDate(expirationDate);
});

Given('割引額の端数は切り捨てる', function discountFractionIsTruncated(this: CouponWorld) {
  // 今回の判定に関わらず、保持する値も無いため何もしない。
});

Given('ポイントは {int} ポイントを {int} 円として計算する', function pointRateIs(
  this: CouponWorld,
  points: number,
  yen: number,
) {
  this.pointRatePoints = points;
  this.pointRateYen = yen;
});

Given('現在日時は {string} である', function currentDateTimeIs(this: CouponWorld, now: string) {
  // 空白を T に置き換えると、new Date はローカル時刻として解釈する。
  this.now = new Date(now.replace(' ', 'T'));
});

Given('ポイントを利用しない', function pointsAreNotUsed(this: CouponWorld) {
  // 今回の判定に関わらず、保持する値も無いため何もしない。
});

Given('会員ランクは {string} である', function membershipRankIs(this: CouponWorld, membershipRank: string) {
  this.membershipRank = MembershipRank.of(membershipRank);
});

Given('カートの購入金額は {int} 円である', function cartTotalAmountIs(this: CouponWorld, totalAmount: number) {
  this.totalAmount = new Money(totalAmount);
});

When('クーポン {string} を適用する', function applyCoupon(this: CouponWorld, couponCode: string) {
  assert.ok(this.couponCode, '券種コードが設定されていません');
  assert.ok(this.minimumPurchaseAmount, '最低購入金額が設定されていません');
  assert.ok(this.maximumDiscountAmount, '割引上限額が設定されていません');
  assert.ok(this.expirationDate, '有効期限が設定されていません');
  assert.ok(this.now, '現在日時が設定されていません');
  assert.ok(this.membershipRank, '会員ランクが設定されていません');
  assert.ok(this.totalAmount, '購入金額が設定されていません');
  const coupon = new Coupon(
    this.couponCode,
    this.minimumPurchaseAmount,
    this.maximumDiscountAmount,
    this.expirationDate,
  );
  const cart = new Cart(this.totalAmount, this.membershipRank);
  this.result = this.discountCalculationService.apply(coupon, cart, this.now);
});

Then('クーポンの適用は失敗する', function couponApplicationFails(this: CouponWorld) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.successful, false);
});

Then('エラーメッセージ {string} が表示される', function errorMessageIsShown(this: CouponWorld, errorMessage: string) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.errorMessage, errorMessage);
});

Then('割引額は {int} 円である', function discountAmountIs(this: CouponWorld, discountAmount: number) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.discountAmount.amount, discountAmount);
});

Then('支払金額は {int} 円である', function paymentAmountIs(this: CouponWorld, paymentAmount: number) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.paymentAmount.amount, paymentAmount);
});
