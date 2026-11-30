const developerObj = {
    firstName: "Jessica",
    isAwesome: true,
    isMusician: true,
    country: "USA",
    password: "secreto123"
};

console.log(developerObj);


const json_str = JSON.stringify(
    developerObj, 
    [
    "firstName",
    "isAwesome",
    "isMusician",
    "country", // intencionalmente dejamos fuera password, para no enviarlo
    ], 
    4 // este 4 son los espacios de indentacion, si no lo paso se ve todo plano
)

console.log(json_str);

const retrive_json = JSON.parse(json_str)
console.log(retrive_json);
