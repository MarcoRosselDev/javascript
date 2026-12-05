function isPalindrome(word) {
    let lower = word.toLowerCase()
    let reverce = lower.split('').reverse().join('')
    return lower === reverce ? true : false
}

function findPalindromeBreaks(words) {
    const ln = words.length
    let check = []
    if (ln===0) {
        return []
    }
    for (let i = 0; i < ln; i++) {
        let check_palindrome = isPalindrome(words[i])
        if (!check_palindrome) {
            check.push(i)
        }
    }
    return check
}

// console.log(findPalindromeBreaks(['asdf','lol', 'aksdñfla', 'calac']));

/* function findRepeatedPhrases(words, phraseLength) {
    let arr = []

    if (words.length <= phraseLength) {
        return []
    }
    for (let i = 0; i < words.length; i++) {
        console.log(words[i]);
    }
    return arr
} */

function findRepeatedPhrases(words, phraseLength) {
    if (phraseLength >= words.length) return [];
    
    const map = new Map();
    for (let i = 0; i <= words.length - phraseLength; i++) {
        const phrase = words.slice(i, i + phraseLength).join('\u0000');
        if (!map.has(phrase)) map.set(phrase, []);
        map.get(phrase).push(i);
    }
    
    const result = [];
    for (const indices of map.values()) {
        if (indices.length > 1) result.push(...indices);
    }
    return result.sort((a, b) => a - b);
}

function analyzeTexts(texts, phraseLength) {
    if (texts.length === 0) return [];
    return texts.map(words => ({
      repeatedPhrases: findRepeatedPhrases(words, phraseLength),
      palindromeBreaks: findPalindromeBreaks(words)
    }));
}