import assert from 'node:assert/strict';
import { Given, Then, When } from '@cucumber/cucumber';
import { CouponCode } from '../../src/domain/model/coupon-code';
import { ExpirationDate } from '../../src/domain/model/expiration-date';
import { MembershipRank } from '../../src/domain/model/membership-rank';
import { Money } from '../../src/domain/model/money';
import { PointRate } from '../../src/domain/model/point-rate';
import { Points } from '../../src/domain/model/points';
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
  // 切り捨ては DiscountRate.applyTo に固定しているため、何もしない（判断 6）。
});

Given('ポイントは {int} ポイントを {int} 円として計算する', function pointRateIs(
  this: CouponWorld,
  points: number,
  yen: number,
) {
  this.pointRate = new PointRate(points, yen);
});

Given('現在日時は {string} である', function currentDateTimeIs(this: CouponWorld, now: string) {
  // 空白を T に置き換えると、new Date はローカル時刻として解釈する。
  this.now = new Date(now.replace(' ', 'T'));
});

Given('ポイントを利用しない', function pointsAreNotUsed(this: CouponWorld) {
  // ポイントを利用していない状態は買い物かごの初期状態であるため、何もしない（判断 6）。
});

Given('会員ランクは {string} である', function membershipRankIs(this: CouponWorld, membershipRank: string) {
  this.membershipRank = MembershipRank.of(membershipRank);
});

Given('カートの購入金額は {int} 円である', function cartTotalAmountIs(this: CouponWorld, totalAmount: number) {
  this.totalAmount = new Money(totalAmount);
});

Given('クーポン {string} を適用済みである', function couponIsApplied(this: CouponWorld, couponCode: string) {
  assert.ok(this.now, '現在日時が設定されていません');
  this.result = this.discountCalculationService.apply(this.createCoupon(), this.prepareCart(), this.now);
  this.lastErrorMessage = this.result.errorMessage;
  // 適用が失敗するとシナリオの前提が成り立たないため、ここで確かめる。
  assert.equal(this.result.successful, true, `前提のクーポンの適用に失敗しました: ${this.result.errorMessage}`);
});

When('ポイントを {int} ポイント利用する', function usePoints(this: CouponWorld, points: number) {
  assert.ok(this.pointRate, 'ポイントの換算率が設定されていません');
  this.pointUsageResult = this.discountCalculationService.usePoints(
    this.prepareCart(),
    new Points(points),
    this.pointRate,
  );
  this.lastErrorMessage = this.pointUsageResult.errorMessage;
});

When('クーポン {string} を適用する', function applyCoupon(this: CouponWorld, couponCode: string) {
  assert.ok(this.now, '現在日時が設定されていません');
  this.result = this.discountCalculationService.apply(this.createCoupon(), this.prepareCart(), this.now);
  this.lastErrorMessage = this.result.errorMessage;
});

When('クーポン {string} を解除する', function cancelCoupon(this: CouponWorld, couponCode: string) {
  this.discountCalculationService.cancel(this.prepareCart());
});

Then('クーポンの適用は成功する', function couponApplicationSucceeds(this: CouponWorld) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.successful, true);
});

Then('クーポンの適用は失敗する', function couponApplicationFails(this: CouponWorld) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.successful, false);
});

Then('エラーメッセージ {string} が表示される', function errorMessageIsShown(this: CouponWorld, errorMessage: string) {
  assert.ok(this.lastErrorMessage !== undefined, '操作が行われていません');
  assert.equal(this.lastErrorMessage, errorMessage);
});

Then('適用された割引率は {int} パーセントである', function appliedDiscountRateIs(
  this: CouponWorld,
  appliedDiscountRate: number,
) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.appliedDiscountRate.percent, appliedDiscountRate);
});

Then('割引上限が適用される', function maximumDiscountIsApplied(this: CouponWorld) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.maximumDiscountApplied, true);
});

Then('割引額は {int} 円である', function discountAmountIs(this: CouponWorld, discountAmount: number) {
  assert.ok(this.cart, '買い物かごがありません');
  assert.equal(this.cart.discountAmount.amount, discountAmount);
});

Then('支払金額は {int} 円である', function paymentAmountIs(this: CouponWorld, paymentAmount: number) {
  assert.ok(this.cart, '買い物かごがありません');
  assert.equal(this.cart.paymentAmount.amount, paymentAmount);
});

Then('ポイントによる値引き額は {int} 円である', function pointDiscountAmountIs(
  this: CouponWorld,
  pointDiscountAmount: number,
) {
  assert.ok(this.cart, '買い物かごがありません');
  assert.equal(this.cart.pointDiscountAmount.amount, pointDiscountAmount);
});

Then('ポイントの利用は解除される', function pointUsageIsCancelled(this: CouponWorld) {
  assert.ok(this.result, '適用結果がありません');
  assert.equal(this.result.pointUsageCancelled, true);
});

Then('利用ポイントは {int} ポイントである', function usedPointsIs(this: CouponWorld, usedPoints: number) {
  assert.ok(this.cart, '買い物かごがありません');
  assert.equal(this.cart.usedPoints.value, usedPoints);
});

Then('ポイントの利用は成功する', function pointUsageSucceeds(this: CouponWorld) {
  assert.ok(this.pointUsageResult, 'ポイントの利用結果がありません');
  assert.equal(this.pointUsageResult.successful, true);
});

Then('ポイントの利用は失敗する', function pointUsageFails(this: CouponWorld) {
  assert.ok(this.pointUsageResult, 'ポイントの利用結果がありません');
  assert.equal(this.pointUsageResult.successful, false);
});
