function fearNotLetter(str) {
  // Loop through the string (mag-ikot sa tanang letters)
  // Stop at second-to-last character
  // kay mag-compare man ta sa current ug next letter (i ug i + 1)
  for (let i = 0; i < str.length - 1; i++) {
    // Get the character code of the current letter
    // i-convert ang letter into number
    // Example: 'a' -> 97, 'b' -> 98
    let currentCode = str.charCodeAt(i)

    // Get the character code of the next letter
    // kuhaon ang number sa sunod nga letter
    let nextCode = str.charCodeAt(i + 1)

    // Check if the letters are NOT consecutive
    // kung dili sila sunod-sunod sa alphabet,
    // pasabot naay missing letter
    if (nextCode !== currentCode + 1) {
      // Return the missing letter
      // currentCode + 1 = number sa kulang nga letter
      // convert balik into letter
      return String.fromCharCode(currentCode + 1)
    }
  }

  // If loop finishes and no missing letter is found,
  // pasabot complete ang range
  return undefined
}

// Test cases
console.log(fearNotLetter('abce')) // d
console.log(fearNotLetter('abcdefghjklmno')) // i
console.log(fearNotLetter('stvwx')) // u
console.log(fearNotLetter('bcdf')) // e
console.log(fearNotLetter('abcdefghijklmnopqrstuvwxyz')) // undefined
