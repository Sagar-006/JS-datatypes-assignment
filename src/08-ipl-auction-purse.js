/**
 * 🏏 IPL Auction Purse Manager
 *
 * IPL mega auction chal rahi hai! Team ka total purse (budget) diya hai
 * aur players ki list di hai jinhe khareedna hai. Tujhe calculate karna
 * hai ki team ne kitna spend kiya, kitna bacha, aur kuch stats banana hai.
 *
 * Rules:
 *   - team object: { name: "CSK", purse: 9000 } (purse in lakhs)
 *   - players array: [{ name: "Dhoni", role: "wk", price: 1200 }, ...]
 *   - role can be: "bat", "bowl", "ar" (all-rounder), "wk" (wicketkeeper)
 *   - Calculate:
 *     - totalSpent: sum of all player prices (use reduce)
 *     - remaining: purse - totalSpent
 *     - playerCount: total players bought
 *     - costliestPlayer: player object with highest price
 *     - cheapestPlayer: player object with lowest price
 *     - averagePrice: Math.round(totalSpent / playerCount)
 *     - byRole: object counting players per role using reduce
 *       e.g., { bat: 3, bowl: 4, ar: 2, wk: 1 }
 *     - isOverBudget: boolean, true agar totalSpent > purse
 *   - Hint: Use reduce(), filter(), sort(), find(), every(), some(),
 *     Array.isArray(), Math.round(), spread operator
 *
 * Validation:
 *   - Agar team object nahi hai ya team.purse positive number nahi hai, return null
 *   - Agar players array nahi hai ya empty hai, return null
 *
 * @param {{ name: string, purse: number }} team - Team info with budget
 * @param {Array<{ name: string, role: string, price: number }>} players
 * @returns {{ teamName: string, totalSpent: number, remaining: number, playerCount: number, costliestPlayer: object, cheapestPlayer: object, averagePrice: number, byRole: object, isOverBudget: boolean } | null}
 *
 * @example
 *   iplAuctionSummary(
 *     { name: "CSK", purse: 9000 },
 *     [{ name: "Dhoni", role: "wk", price: 1200 }, { name: "Jadeja", role: "ar", price: 1600 }]
 *   )
 *   // => { teamName: "CSK", totalSpent: 2800, remaining: 6200, playerCount: 2,
 *   //      costliestPlayer: { name: "Jadeja", role: "ar", price: 1600 },
 *   //      cheapestPlayer: { name: "Dhoni", role: "wk", price: 1200 },
 *   //      averagePrice: 1400, byRole: { wk: 1, ar: 1 }, isOverBudget: false }
 *
 *   iplAuctionSummary({ name: "RCB", purse: 500 }, [{ name: "Kohli", role: "bat", price: 1700 }])
 *   // => { ..., remaining: -1200, isOverBudget: true }
 */
export function iplAuctionSummary(team,players) {
  // Your code here
  let totalSpent,
    remaining,
    playerCount,
    costliestPlayer,
    cheapestPlayer,
    averagePrice,
    isOverBudget,
    byRole;

    // let byRole = {};

  if ( typeof team !== "object" || team === null || !Number.isInteger(team.purse) || !Array.isArray(players) || players.length <=0 || team.purse < 0 ) return null;

    totalSpent = players.reduce((acc,player) => {
     acc.totalSpent += player.price ;
     acc.playerCount = acc.playerCount + 1;
     return acc;
  },{totalSpent:0,playerCount:0}) 
  // console.log(totalSpent);

  remaining = team.purse - totalSpent.totalSpent;

  costliestPlayer = players.map((p)=> p.price);
  // console.log(Math.max(...costliestPlayer));
  averagePrice = Math.round(totalSpent.totalSpent / totalSpent.playerCount);
  // console.log(typeof avg);

  byRole = players.reduce((byRole,player) => {
    if (player.role === "wk") {
      byRole.wk++;
    } else if (player.role === "ar") {
      byRole.ar++;
    } else if (player.role === "bat") {
      byRole.bat++;
    } else if (player.role === "bowl") {
      byRole.bowl++;
    }
    return byRole;
  },{bat:0,bowl:0,ar:0,wk:0});
  console.log( byRole);

  const newByRole =Object.entries(byRole).filter(([key,value]) => value > 0);
  const finalByRole = Object.fromEntries(newByRole);

  isOverBudget = totalSpent.totalSpent > team.purse ? true : false ; 

  costliestPlayer = Object.values(players).sort((a, b) => b.price - a.price);
  console.log(costliestPlayer[0]); 
  cheapestPlayer = Object.values(players).sort((a,b) => a.price - b.price);
  console.log(cheapestPlayer[0]);

  return {
    teamName: team.name,
    totalSpent: totalSpent.totalSpent,
    remaining: remaining,
    playerCount: totalSpent.playerCount,
    costliestPlayer: costliestPlayer[0],
    cheapestPlayer: cheapestPlayer[0],
    averagePrice: averagePrice,
    byRole: finalByRole,
    isOverBudget: isOverBudget,
  };

}

const res = iplAuctionSummary({ name: "CSK", purse: 9000 }, [
  { name: "Dhoni", role: "wk", price: 1200 },
  { name: "Jadeja", role: "ar", price: 1600 },
  { name: "samson", role: "wk", price: 1500 },
]);
console.log(res);
