function reverseNumber(num) {
  const sign = num < 0 ? -1 : 1;
  const reversed = String(Math.abs(num)).split("").reverse().join("");
  return sign * Number(reversed);
}

function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}

function stringCombinations(str) {
  const result = [];
  for (let i = 0; i < str.length; i += 1) {
    for (let j = i + 1; j <= str.length; j += 1) {
      result.push(str.slice(i, j));
    }
  }
  return result;
}

function alphabetOrder(str) {
  return str.split("").sort().join("");
}

function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word))
    .join(" ");
}

function longestWord(str) {
  const words = str.match(/[a-zA-Z0-9]+/g) || [];
  return words.reduce((longest, word) => (word.length > longest.length ? word : longest), "");
}

function countVowels(str) {
  const match = str.match(/[aeiou]/gi);
  return match ? match.length : 0;
}

function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function getType(value) {
  if (Array.isArray(value)) return "array";
  if (value === null) return "null";
  return typeof value;
}

function identityMatrix(n) {
  const matrix = [];
  for (let i = 0; i < n; i += 1) {
    const row = [];
    for (let j = 0; j < n; j += 1) {
      row.push(i === j ? 1 : 0);
    }
    matrix.push(row);
  }
  return matrix;
}

function secondLowAndGreatest(arr) {
  const sorted = [...new Set(arr)].sort((a, b) => a - b);
  if (sorted.length < 2) return [];
  return [sorted[1], sorted[sorted.length - 2]];
}

function isPerfectNumber(num) {
  if (num <= 1) return false;
  let sum = 1;
  for (let i = 2; i <= Math.sqrt(num); i += 1) {
    if (num % i === 0) {
      sum += i;
      if (i !== num / i) {
        sum += num / i;
      }
    }
  }
  return sum === num;
}

function factors(num) {
  const result = [];
  for (let i = 1; i <= Math.sqrt(num); i += 1) {
    if (num % i === 0) {
      result.push(i);
      if (i !== num / i) {
        result.push(num / i);
      }
    }
  }
  return result.sort((a, b) => a - b);
}

function amountToCoins(amount, coins) {
  const result = [];
  let remaining = amount;
  for (const coin of coins) {
    while (remaining >= coin) {
      result.push(coin);
      remaining -= coin;
    }
  }
  return result;
}

function power(base, exponent) {
  return base ** exponent;
}

function uniqueChars(str) {
  return [...new Set(str.split(""))].join("");
}

function charOccurrences(str) {
  const counts = {};
  for (const ch of str.toLowerCase()) {
    if (/[a-z]/.test(ch)) {
      counts[ch] = (counts[ch] || 0) + 1;
    }
  }
  return counts;
}

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}

function largerThan(arr, num) {
  return arr.filter((value) => value > num);
}

function randomStringId(length) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i += 1) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

function fixedLengthSubsets(arr, k) {
  const result = [];

  function backtrack(start, combo) {
    if (combo.length === k) {
      result.push([...combo]);
      return;
    }

    for (let i = start; i < arr.length; i += 1) {
      combo.push(arr[i]);
      backtrack(i + 1, combo);
      combo.pop();
    }
  }

  backtrack(0, []);
  return result;
}

function countLetter(str, letter) {
  return str.split("").filter((ch) => ch === letter).length;
}

function firstNonRepeatedChar(str) {
  for (const ch of str) {
    if (str.indexOf(ch) === str.lastIndexOf(ch)) {
      return ch;
    }
  }
  return null;
}

function bubbleSortDescending(arr) {
  const result = [...arr];
  for (let i = 0; i < result.length - 1; i += 1) {
    for (let j = 0; j < result.length - 1 - i; j += 1) {
      if (result[j] < result[j + 1]) {
        const temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }
  return result;
}

function longestCountryName(countries) {
  return countries.reduce((longest, country) => (country.length > longest.length ? country : longest), "");
}

function longestUniqueSubstring(str) {
  let start = 0;
  let bestStart = 0;
  let bestLen = 0;
  const map = new Map();

  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (map.has(ch) && map.get(ch) >= start) {
      start = map.get(ch) + 1;
    }
    map.set(ch, i);

    const len = i - start + 1;
    if (len > bestLen) {
      bestLen = len;
      bestStart = start;
    }
  }

  return str.slice(bestStart, bestStart + bestLen);
}

function longestPalindrome(str) {
  if (!str) return "";

  let start = 0;
  let end = 0;

  function expand(left, right) {
    while (left >= 0 && right < str.length && str[left] === str[right]) {
      left -= 1;
      right += 1;
    }
    return [left + 1, right - 1];
  }

  for (let i = 0; i < str.length; i += 1) {
    const [l1, r1] = expand(i, i);
    const [l2, r2] = expand(i, i + 1);

    if (r1 - l1 > end - start) {
      start = l1;
      end = r1;
    }
    if (r2 - l2 > end - start) {
      start = l2;
      end = r2;
    }
  }

  return str.slice(start, end + 1);
}

function applyFunction(value, fn) {
  return fn(value);
}

function getFunctionName(fn) {
  return fn.name || "anonymous";
}

const outputLines = [];

function logResult(title, value) {
  const text = typeof value === "string" ? value : JSON.stringify(value);
  outputLines.push(`${title}: ${text}`);
  console.log(`${title}:`, value);
}

logResult("1", reverseNumber(32243));
logResult("2", isPalindrome("nurses run"));
logResult("3", stringCombinations("dog"));
logResult("4", alphabetOrder("webmaster"));
logResult("5", capitalizeWords("the quick brown fox"));
logResult("6", longestWord("Web Development Tutorial"));
logResult("7", countVowels("The quick brown fox"));
logResult("8", isPrime(37));
logResult("9", getType([1, 2, 3]));
logResult("10", identityMatrix(3));
logResult("11", secondLowAndGreatest([1, 2, 3, 4, 5]));
logResult("12", isPerfectNumber(28));
logResult("13", factors(12));
logResult("14", amountToCoins(46, [25, 10, 5, 2, 1]));
logResult("15", power(2, 3));
logResult("16", uniqueChars("thequickbrownfoxjumpsoverthelazydog"));
logResult("17", charOccurrences("The quick brown fox"));
logResult("18", binarySearch([1, 2, 3, 4, 5, 6], 5));
logResult("19", largerThan([10, 20, 30, 40], 20));
logResult("20", randomStringId(8));
logResult("21", fixedLengthSubsets([1, 2, 3, 4], 2));
logResult("22", countLetter("microsoft.com", "o"));
logResult("23", firstNonRepeatedChar("abacddbec"));
logResult("24", bubbleSortDescending([12, 345, 4, 546, 122, 84, 98, 64, 9, 1, 3223, 455, 23, 234, 213]));
logResult("25", longestCountryName(["Australia", "Germany", "United States of America"]));
logResult("26", longestUniqueSubstring("google.com"));
logResult("27", longestPalindrome("bananas"));
logResult("28", applyFunction(5, function square(n) { return n * n; }));
logResult("29", getFunctionName(function myFunction() {}));

document.getElementById("output").textContent = outputLines.join("\n");
