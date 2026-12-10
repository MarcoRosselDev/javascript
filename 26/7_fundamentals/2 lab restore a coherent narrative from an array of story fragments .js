"use strict"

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
    let length = arr.length
    // console.log(length);
    if (arr.length === newArray.length) {
        return '[COMPACTED] no elements missed'
    }
    for (let i = 0; i < length; i++) {
        if (arr[i] == null) {
            console.log(`[COMPACTED] the id ${i} is undefined`);
            continue
        }
        newArray.push(arr[i])
    }
    
    return newArray
}

// console.log(compactFragments([{ id: 1, text: "Hello" }, { id: 2, text: "World" }]));

const compactedShuffledFragments  = compactFragments(shuffledFragments)
// console.log(compactedShuffledFragments);
// console.log(compactedShuffledFragments.length);


// console.log(compactedShuffledFragments);
// console.log(compactedShuffledFragments.length);

// we can not use the method sort
/* function sortFragments(arr) {
    
    let sortedArray = []
    for (let i = 0; i < arr.length; i++) {
        if (i===0) {
            sortedArray.push(arr[i])
        }
        let ckeck = arr[i] > arr[i - 1]
        if (ckeck) {
            sortedArray.push(arr[i])
        }
        // let findIndex = arr.findIndex(item => item.id == i)
        // if (findIndex == -1) continue
        // sortedArray.push(arr[findIndex])
    }
    return sortedArray
    // return arr.sort((a, b) => a.id - b.id)
} */

function sortFragments(arr) {
    const result = arr.slice();

    for (let i = 0; i < result.length - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < result.length; j++) {
            if (result[j].id < result[minIdx].id) minIdx = j;
        }
        if (minIdx !== i) {
            [result[i], result[minIdx]] = [result[minIdx], result[i]];
        }
    }

    return result;
}
// console.log(sortFragments([{ id: 30, text: "c" }, { id: 10, text: "a" }, { id: 10, text: "dup" }, { id: 20, text: "b" }]));
/* 
should return [{ id: 10, text: "a" }, { id: 10, text: "dup" }, { id: 20, text: "b" }, { id: 30, text: "c" }]
*/
const sortedFragments = sortFragments(compactedShuffledFragments)
// console.log(sortedFragments);


function dedupeFragments(arr) {
    // console.log(arr.length); // este log daba error por el test que valida el codigo
    let cleaned_array = []
    
    for (let i = 0; i < arr.length; i++) {
        let include = cleaned_array.some(user => user.id === arr[i].id)
        // let id = cleaned_array
        // console.log(include);

        // let include = true
        // let include = cleaned_array.filter(user => user.id == arr[i].id)
        // console.log(include);
        if (include) {
            console.log(`[DEDUPED] the item with the id ${i} is duplicated`);
            continue
        }
        cleaned_array.push(arr[i])
    }
    return cleaned_array
}

const dedupedFragments = dedupeFragments(sortedFragments)
// console.log(dedupedFragments);
console.log(dedupeFragments([{ id: 1, text: "a" }, { id: 1, text: "dup" }, { id: 2, text: "b" }, { id: 2, text: "dup" }, { id: 3, text: "c" }]));


function fillMissingFragments(sortedArray) {
    const lastIndex = sortedArray[sortedArray.length - 1].id
    let arrayFilled = []
    // console.log(sortedArray);
    
    for (let i = 1; i <= lastIndex; i++) {
        let hasIndex = sortedArray.some(user => user.id == i)
        
        if (hasIndex) {
            let findIndex = sortedArray.findIndex(item => item.id === i)
            arrayFilled.push(sortedArray[findIndex])
        } else {
            console.log(`[FILLED] the id ${i} is filled successfully`);
            
            arrayFilled.push({
                id: i,
                text: "[...]"
            })
        }
    }
    return arrayFilled
}
// fillMissingFragments(dedupedFragments)

const filledFragments = fillMissingFragments(dedupedFragments)

function assembleStory(sortedArray) {
    let str = ''
    for (let i = 0; i < sortedArray.length; i++) {
        if (i == sortedArray.length - 1) {
            // console.log('this is the last one', i);
            
            str+= sortedArray[i].text
            continue
        }
        str+= sortedArray[i].text + '\n'
    }
    return str
}

console.log(assembleStory(filledFragments));
// console.log(assembleStory([{ id: 1, text: "Hello" }, { id: 2, text: "World" }]));
