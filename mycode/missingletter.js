function fearNotLetter(str) {
  let initial = str[0];
  
  for (let i = 1; i < str.length; i++) {
    let difference = str[i].charCodeAt(0) - initial.charCodeAt(0);
    
    if (difference === 1) {
      initial = str[i];
    } else {
      return String.fromCharCode(initial.charCodeAt(0) + 1);
    }
  }
  
  return undefined;
}

// Test the function
console.log(fearNotLetter("abce")); // Should output "d"