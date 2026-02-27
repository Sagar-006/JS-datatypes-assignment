/**
 * 🎬 Bollywood Movie Title Fixer
 *
 * Pappu ne ek movie database banaya hai lekin usne saare titles galat type
 * kar diye - kuch ALL CAPS mein, kuch all lowercase mein, kuch mein extra
 * spaces hain. Tu fix kar de titles ko proper Title Case mein!
 *
 * Rules:
 *   - Extra spaces hatao: leading, trailing, aur beech ke multiple spaces ko
 *     single space banao
 *   - Har word ka pehla letter uppercase, baaki lowercase (Title Case)
 *   - EXCEPTION: Chhote words jo Title Case mein lowercase rehte hain:
 *     "ka", "ki", "ke", "se", "aur", "ya", "the", "of", "in", "a", "an"
 *     LEKIN agar word title ka PEHLA word hai toh capitalize karo
 *   - Hint: Use trim(), split(), map(), join(), charAt(), toUpperCase(),
 *     toLowerCase(), slice()
 *
 * Validation:
 *   - Agar input string nahi hai, return ""
 *   - Agar string trim karne ke baad empty hai, return ""
 *
 * @param {string} title - Messy Bollywood movie title
 * @returns {string} Cleaned up Title Case title
 *
 * @example
 *   fixBollywoodTitle("  DILWALE   DULHANIA   LE   JAYENGE  ")
 *   // => "Dilwale Dulhania Le Jayenge"
 *
 *   fixBollywoodTitle("dil ka kya kare")
 *   // => "Dil ka Kya Kare"
 */
export function fixBollywoodTitle(title) {
  // Your code here
  const exception =["ka","ki","ke","se","aur","ya","the","of","in","a","an"]
  if(typeof title !== "string") return "";

  const trimming = title.trim();
  console.log("trims the extra spaces title",trimming);
  
  if(trimming.length < 0) return "";
  
  const splitting = trimming.split(/[ ,]+/); //splits the str on the bases on space or comma.
  console.log("makes the array of all words and spilts it on bases space or comma",splitting);

  const mapping = splitting.map((word) => {
    const result = word.toLowerCase();
    return result; 
  }) 
  console.log("Making every word from array lowercase",mapping);
  
  const makingCharUppercase = mapping.map((str) => {
    const result = str.charAt(0).toUpperCase();
    return result;
  });
  console.log("making every word first char Uppercase",makingCharUppercase);

const afterFirstLetter = mapping.map((word) => {
  const result = word.slice(1);
  return result
})
console.log("collecting the alphabets after 1 charecter",afterFirstLetter);

const concatUppercaseAndLowercase = makingCharUppercase.map((e,index) => {
  return e + afterFirstLetter[index];
})
console.log(
  "concat the Uppercase first char and Lowercase charecters ",
  concatUppercaseAndLowercase,
);

for(let i = 0;i<exception.length;i++){
  for(let j = 0; j<concatUppercaseAndLowercase.length;j++){
    if(exception[i] === concatUppercaseAndLowercase[j].toLowerCase()){
      if(j>0 ){
      concatUppercaseAndLowercase[j] = exception[i];
      }
    }
  }
}
console.log(concatUppercaseAndLowercase);
const result = concatUppercaseAndLowercase.join(" ");
return result;
}

const result =  fixBollywoodTitle("   main HOON na ");
console.log(result);
