import { Given, Then, When } from '@cucumber/cucumber';

Given('クーポン {string} が存在する', function couponExists(couponCode: string) {
  return 'pending';
});

Given('クーポン {string} の最低購入金額は {int} 円である', function couponHasMinimumPurchaseAmount(
  couponCode: string,
  minimumPurchaseAmount: number,
) {
  return 'pending';
});

Given('クーポン {string} の割引上限額は {int} 円である', function couponHasMaximumDiscountAmount(
  couponCode: string,
  maximumDiscountAmount: number,
) {
  return 'pending';
});

Given('クーポン {string} の有効期限は {string} である', function couponExpiresOn(
  couponCode: string,
  expirationDate: string,
) {
  return 'pending';
});

Given('割引額の端数は切り捨てる', function discountFractionIsTruncated() {
  return 'pending';
});

Given('ポイントは {int} ポイントを {int} 円として計算する', function pointRateIs(points: number, yen: number) {
  return 'pending';
});

Given('現在日時は {string} である', function currentDateTimeIs(now: string) {
  return 'pending';
});

Given('ポイントを利用しない', function pointsAreNotUsed() {
  return 'pending';
});

Given('会員ランクは {string} である', function membershipRankIs(membershipRank: string) {
  return 'pending';
});

Given('カートの購入金額は {int} 円である', function cartTotalAmountIs(totalAmount: number) {
  return 'pending';
});

When('クーポン {string} を適用する', function applyCoupon(couponCode: string) {
  return 'pending';
});

Then('クーポンの適用は失敗する', function couponApplicationFails() {
  return 'pending';
});

Then('エラーメッセージ {string} が表示される', function errorMessageIsShown(errorMessage: string) {
  return 'pending';
});

Then('割引額は {int} 円である', function discountAmountIs(discountAmount: number) {
  return 'pending';
});

Then('支払金額は {int} 円である', function paymentAmountIs(paymentAmount: number) {
  return 'pending';
});
