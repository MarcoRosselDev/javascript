// el objeto puede ser cualquier iterable
let object = [1,2,3,4]
// let object = "marco rossel"

// un objeto no se puede iterar?
let object__ = {
    a:1,
    b:2
}

for (const element of object) {
    console.log(element);
}

for (const {a} of object__) {
    console.log(a);
}

// conclusion:
// no se puede aplicar el for of en objetos o jsons
// al parecer