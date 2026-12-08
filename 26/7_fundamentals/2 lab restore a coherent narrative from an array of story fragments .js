const shuffledFragments = [
    { id: 15, text: "and, after a time, passed the place where the Hare was sleeping." },
    { id: 12, text: "he lay down beside the course to take a nap" },
    
    ,
    { id: 11, text: "and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare," },
    { id: 7, text: "but for the fun of the thing he agreed." },
    { id: 19, text: "The Hare now ran his swiftest," },
    
    ,
    { id: 1, text: "A Hare was making fun of the Tortoise one day for being so slow." },
    { id: 14, text: "The Tortoise meanwhile kept going slowly but steadily," },
    { id: 9, text: "marked the distance and started the runners off." },
    
    ,
    { id: 5, text: "I'll run you a race and prove it.\"" },
    { id: 17, text: "and when at last he did wake up," },
    { id: 2, text: '"Do you ever get anywhere?" he asked with a mocking laugh.' },
    { id: 12, text: "he lay down beside the course to take a nap" },
    
    ,
    { id: 8, text: "So the Fox, who had consented to act as judge," },
    { id: 20, text: "but he could not overtake the Tortoise in time." },
    { id: 5, text: "I'll run you a race and prove it.\"" },
    { id: 6, text: "The Hare was much amused at the idea of running a race with the Tortoise," },
    
    ,
    { id: 13, text: "until the Tortoise should catch up." },
    { id: 10, text: "The Hare was soon far out of sight," },
    { id: 12, text: "he lay down beside the course to take a nap" },
    { id: 18, text: "the Tortoise was near the goal." },
];

function compactFragments(arr) {
    let newArray = []
    for (let i = 0; i < arr.length; i++) {
        if (!arr[i]) continue
        newArray.push(arr[i])
    }
    if (arr.length === newArray.length) {
        return '[COMPACTED] any '
    }
    return newArray
}

const compactedShuffledFragments  = compactFragments(shuffledFragments)
// console.log(compactedShuffledFragments.length);

function sortFragments(arr) {
    return arr.sort((a, b) => a.id - b.id)
}

const sortedFragments = sortFragments(compactedShuffledFragments)
// console.log(sortedFragments);


function dedupeFragments(arr) {
    let cleaned_array = []
    
    for (let i = 0; i < arr.length; i++) {
        let include = cleaned_array.some(user => user.id === arr[i].id)
        // let id = cleaned_array
        // console.log(include);

        // let include = true
        // let include = cleaned_array.filter(user => user.id == arr[i].id)
        // console.log(include);
        if (include) continue
        
        cleaned_array.push(arr[i])
    }
    return cleaned_array
}

const dedupedFragments = dedupeFragments(sortedFragments)
// console.log(dedupedFragments);

function fillMissingFragments(sortedArray) {
    const lastIndex = sortedArray[sortedArray.length - 1].id
    let arrayFilled = []
    // console.log(sortedArray);
    
    for (let i = 0; i <= lastIndex; i++) {
        let hasIndex = sortedArray.some(user => user.id == i)
        if (hasIndex) {
            arrayFilled.push(sortedArray[i])
        } else {
            arrayFilled.push({
                id: i,
                text: "[...]"
            })
        }
    }
    /* let count = 1
    while (count <= lastIndex) {
        let checkIndex = sortedArray.some(user => user.id === count)
        console.log(checkIndex, count);
        
        if (!checkIndex) {
            arrayFilled.push({
                id: count,
                text: "[...]"
            })
        } else {
            arrayFilled.push(sortedArray[count])
        }
        count++
    } */
    // console.log(lastIndex);
    return arrayFilled
}
// fillMissingFragments(dedupedFragments)
console.log(fillMissingFragments(dedupedFragments));