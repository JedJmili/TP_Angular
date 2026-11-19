export interface TtcResult { unitTtc: number; gross: number; discountRate: number; discount: number; total: number; }
export function calculateTtc(price: number, quantity: number, vat: number): TtcResult {
 const discountRate = quantity > 15 ? .3 : quantity >= 10 ? .2 : 0;
 const unitTtc = price * (1 + vat / 100);
 const gross = unitTtc * quantity;
 const discount = gross * discountRate;
 return {unitTtc,gross,discountRate,discount,total:gross-discount};
}
