/**
 * 🧾 GST Calculator - Tax Lagao Bhai!
 *
 * Bunty apni dukaan ke liye GST calculator bana raha hai. Customer ko bill
 * dena hai jisme base price, GST amount, aur total clearly dikhna chahiye.
 * GST rate category ke hisaab se change hota hai.
 *
 * GST Rates (by category string, case-insensitive):
 *   - "essential"   => 0% GST  (dal, chawal, atta, etc.)
 *   - "food"        => 5% GST  (packaged food, restaurant below Rs 7500)
 *   - "standard"    => 12% GST (processed food, business class tickets)
 *   - "electronics" => 18% GST (phones, laptops, etc.)
 *   - "luxury"      => 28% GST (cars, aerated drinks, tobacco)
 *   - Any other category => return null
 *
 * Rules:
 *   - Calculate: gstAmount = amount * rate / 100
 *   - Calculate: totalAmount = amount + gstAmount
 *   - Round gstAmount aur totalAmount to 2 decimal places using
 *     parseFloat(value.toFixed(2))
 *   - Return object: { baseAmount, gstRate, gstAmount, totalAmount }
 *   - category ko lowercase mein compare karo (case-insensitive)
 *   - Hint: Use toFixed(), parseFloat(), Number.isFinite(), toLowerCase()
 *
 * Validation:
 *   - Agar amount positive finite number nahi hai, return null
 *   - Agar category string nahi hai, return null
 *   - Agar category unknown hai, return null
 *
 * @param {number} amount - Base amount before tax
 * @param {string} category - Product category
 * @returns {{ baseAmount: number, gstRate: number, gstAmount: number, totalAmount: number } | null}
 *
 * @example
 *   calculateGST(1000, "electronics")
 *   // => { baseAmount: 1000, gstRate: 18, gstAmount: 180, totalAmount: 1180 }
 *
 *   calculateGST(500, "essential")
 *   // => { baseAmount: 500, gstRate: 0, gstAmount: 0, totalAmount: 500 }
 */
export function calculateGST(amount, category) {
  // Your code here
  if(typeof amount !== 'number' || typeof category !== 'string' || amount <= 0){
    return null;
  }
  if(typeof category !== 'string' || Number.isNaN(amount) || !Number.isFinite(amount)) return null;
  const category1 = category.toLowerCase();

  let baseAmount = 0;
  let gstRate = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  

  const categories = [{essential:0},{food:5},{standard:12},{electronics:18},{luxury:28}];

  const allKeys = categories.flatMap(Object.keys);
  console.log(allKeys);

  if (!allKeys.includes(category1)) return null;
   if (category === "essential") {
     console.log(amount);
     baseAmount = amount;
     console.log((gstRate = categories[0].essential));
     gstAmount = (amount * gstRate) / 100;
     totalAmount = amount + gstAmount;
   } else if (category1 === "food") {
     baseAmount = amount;
     gstRate = categories[1].food;
     gstAmount = (amount * gstRate) / 100;
     totalAmount = amount + gstAmount;
   } else if (category1 === "standard") {
     baseAmount = amount;
     gstRate = categories[2].standard;
     gstAmount = (amount * gstRate) / 100;
     totalAmount = amount + gstAmount;
   } else if (category1 === "electronics") {
     baseAmount = amount;
     gstRate = categories[3].electronics;
     gstAmount = (amount * gstRate) / 100;
     totalAmount = amount + gstAmount;
   } else if (category1 === "luxury") {
     baseAmount = amount;
     gstRate = categories[4].luxury;
     gstAmount = (amount * gstRate) / 100;
     totalAmount = amount + gstAmount;
   }
  // console.log(gstAmount);
  return {
    baseAmount: baseAmount,
    gstRate: gstRate,
    gstAmount: parseFloat(gstAmount.toFixed(2)),
    totalAmount: parseFloat(totalAmount.toFixed(2)),
  };
}

const result = calculateGST(1000, "essential");
console.log(result);