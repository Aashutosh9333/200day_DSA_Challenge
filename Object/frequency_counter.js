function countCharFrequency(str) {
  const freq = {};

  for (const char of str.toLowerCase()) {
    if (char === " ") continue;
    freq[char] = (freq[char] || 0) + 1;
  }

  return freq;
}

console.log(countCharFrequency("Hello World"));