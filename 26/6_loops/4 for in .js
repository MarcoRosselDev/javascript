const developerObj = {
    firstName: "Jessica",
    isAwesome: true,
    isMusician: true,
    country: "USA",
    password: "secreto123"
};

/* for (const key in developerObj) {
    if (!Object.hasOwn(developerObj, key)) continue;
    
    const element = developerObj[key];
    console.log(key, element);
    
} */

/* this is really sick */

const person = {
    name: 'John',
    age: 30,
    address: {
        street: '123 Main St',
        city: 'Anytown',
        state: 'CA'
    }
};

// in this case we have to iterate throw a
// nested object then I could do something like this

for (const key in person) {
    if (!Object.hasOwn(person, key)) continue;
    if (key === "address") {
        let address = person["address"]
        for (const key_address in address) {
            if (!Object.hasOwn(address, key_address)) continue;
            const sub_element = address[key_address];
            console.log(sub_element);
        }
    } else {
        const element = person[key];
        console.log(element);
    }
}

// this is the fcc code, and this is really suit
function isObject(obj) {
    return typeof obj === 'object' && !Array.isArray(obj) && obj !== null;
}

for (const prop in person) {
    if (isObject(person[prop])) {
        for (const nestedProp in person[prop]) {
        console.log(person[prop][nestedProp]);
        }
    } else {
        console.log(person[prop]);
    }
}