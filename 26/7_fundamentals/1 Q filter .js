const people = [
    { name: 'Walter', age: 50},
    { name: 'Jenny', age: 40},
    { name: 'Edd', age: 30},
    { name: 'Jesse', age: 20},
    { name: 'Marco', age: 55},
    { name: 'Mike', age: 34},
    { name: 'Ana', age: 22},
]

// we need to filter by age > 40
// y solo retornar los nombres
const restult = people.filter(({age}) => age >= 40).map(({name}) => name)


console.log(restult);
