/**
 * 💸 UPI Transaction Log Analyzer
 *
 * Aaj kal sab UPI pe chalta hai! Tujhe ek month ke transactions ka log
 * milega, aur tujhe pura analysis karna hai - kitna aaya, kitna gaya,
 * kiski saath zyada transactions hue, etc.
 *
 * Rules:
 *   - transactions is array of objects:
 *     [{ id: "TXN001", type: "credit"/"debit", amount: 500,
 *        to: "Rahul", category: "food", date: "2025-01-15" }, ...]
 *   - Skip transactions where amount is not a positive number
 *   - Skip transactions where type is not "credit" or "debit"
 *   - Calculate (on valid transactions only):
 *     - totalCredit: sum of all "credit" type amounts
 *     - totalDebit: sum of all "debit" type amounts
 *     - netBalance: totalCredit - totalDebit
 *     - transactionCount: total number of valid transactions
 *     - avgTransaction: Math.round(sum of all valid amounts / transactionCount)
 *     - highestTransaction: the full transaction object with highest amount
 *     - categoryBreakdown: object with category as key and total amount as value
 *       e.g., { food: 1500, travel: 800 } (include both credit and debit)
 *     - frequentContact: the "to" field value that appears most often
 *       (if tie, return whichever appears first)
 *     - allAbove100: boolean, true if every valid transaction amount > 100 (use every)
 *     - hasLargeTransaction: boolean, true if some valid amount >= 5000 (use some)
 *   - Hint: Use filter(), reduce(), sort(), find(), every(), some(),
 *     Object.entries(), Math.round(), typeof
 *
 * Validation:
 *   - Agar transactions array nahi hai ya empty hai, return null
 *   - Agar after filtering invalid transactions, koi valid nahi bacha, return null
 *
 * @param {Array<{ id: string, type: string, amount: number, to: string, category: string, date: string }>} transactions
 * @returns {{ totalCredit: number, totalDebit: number, netBalance: number, transactionCount: number, avgTransaction: number, highestTransaction: object, categoryBreakdown: object, frequentContact: string, allAbove100: boolean, hasLargeTransaction: boolean } | null}
 *
 * @example
 *   analyzeUPITransactions([
 *     { id: "T1", type: "credit", amount: 5000, to: "Salary", category: "income", date: "2025-01-01" },
 *     { id: "T2", type: "debit", amount: 200, to: "Swiggy", category: "food", date: "2025-01-02" },
 *     { id: "T3", type: "debit", amount: 100, to: "Swiggy", category: "food", date: "2025-01-03" }
 *   ])
 *   // => { totalCredit: 5000, totalDebit: 300, netBalance: 4700,
 *   //      transactionCount: 3, avgTransaction: 1767,
 *   //      highestTransaction: { id: "T1", ... },
 *   //      categoryBreakdown: { income: 5000, food: 300 },
 *   //      frequentContact: "Swiggy", allAbove100: false, hasLargeTransaction: true }
 */
export function analyzeUPITransactions(transactions) {
  // Your code here
  let allCounts,
    netBalance,
    avgTransaction,
    highestTransaction,
    categoryBreakdown,
    frequentContact,
    allAbove100,
    hasLargeTransaction;

    if (
      !Array.isArray(transactions) ||
      transactions.length === 0 ||
      transactions === null 
    )
      return null;

  const filterTransactions = transactions.filter((current,index) => {
    return (
      current.amount > 0 &&
      typeof current.id === "string" &&
      (current.type === "credit" || current.type === "debit") //This is Important.
    );
  });
  // console.log(filterTransactions);
  
  if (filterTransactions.length === 0) return null;

    allCounts = filterTransactions.reduce(
      (acc, current) => {
        if (current.type === "credit") {
          acc.totalCredit += current.amount;
        } else if (current.type === "debit") {
          acc.totalDebit += current.amount;
        }
        acc.transactionCount++;
        return acc;
      },
      {
        totalCredit: 0,
        totalDebit: 0,
        transactionCount: 0,
      },
    );
  // console.log(allCounts);

  netBalance = allCounts.totalCredit - allCounts.totalDebit;
  // console.log(netBalance);

  avgTransaction = Math.round(
    (allCounts.totalCredit + allCounts.totalDebit) / allCounts.transactionCount,
  );
  // console.log(avgTransaction);

  highestTransaction = [...filterTransactions].sort(
    (a, b) => b.amount - a.amount,
  );
  console.log("this is high", highestTransaction[0]);

  categoryBreakdown = filterTransactions.reduce((acc, current) => {
    if (!Object.hasOwn(acc, `${current.category}`)) {
      acc[current.category] = 0;
    }
    const cat = current.category;
    // console.log(typeof cat)
    acc[cat] += current.amount;

    return acc;
  }, {});

  // console.log(categoryBreakdown);

  allAbove100 = filterTransactions.every((elem) => elem.amount > 100);
  // console.log(allAbove100);

  frequentContact = filterTransactions.reduce((acc, current) => {
    if (!Object.hasOwn(acc, `${current.to}`)) {
      acc[current.to] = 0;
    }
    acc[current.to] += 1;
    return acc;
  }, {});
  // console.log(frequentContact);

  let maxValue = 0;
  let maxKey = null;
  Object.entries(frequentContact).forEach(([key, value]) => {
    if (value > maxValue) {
      maxValue = value;
      maxKey = key;
    }
  });

  frequentContact = maxKey;

  hasLargeTransaction = filterTransactions.some((e) => e.amount >= 5000);
  // console.log("large transaction",hasLargeTransaction);
  return {
    totalCredit: allCounts.totalCredit,
    totalDebit: allCounts.totalDebit,
    netBalance: netBalance,
    transactionCount: allCounts.transactionCount,
    avgTransaction: avgTransaction,
    highestTransaction: highestTransaction[0],
    categoryBreakdown: categoryBreakdown,
    frequentContact: frequentContact,
    allAbove100: allAbove100,
    hasLargeTransaction: hasLargeTransaction,
  };
}

const res = analyzeUPITransactions([
  {
    id: "T1",
    type: "credit",
    amount: 5000,
    to: "Salary",
    category: "income",
    date: "2025-01-01",
  },
  {
    id: "T2",
    type: "debit",
    amount: 200,
    to: "Swiggy",
    category: "food",
    date: "2025-01-02",
  },
  {
    id: "T3",
    type: "debit",
    amount: -101,
    to: "Swiggy",
    category: "food",
    date: "2025-01-03",
  },
  {
    id: "T4",
    type: "debit",
    amount: 5000,
    to: "Swiggy",
    category: "travels",
    date: "2025-01-01",
  },
]);

console.log(res)