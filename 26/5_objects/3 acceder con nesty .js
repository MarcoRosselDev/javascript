/* const user = {
    name: "John",
    profile: {
      email: "john@example.com",
      "home address": {
        street: "123 Main St",
        city: "Somewhere"
      }
    }
}; */
const user_2 = {
    name: "John",
    profile: {
      email: "john@example.com",
    //   "home address": {
    //     street: "123 Main St",
    //     city: "Somewhere"
    //   }
    }
};
  
// console.log(user?.profile?.address?.street);

// console.log(user?.profile?.["home address"]?.street);


const {
    name: nombre = "Marco",
    profile: perfil = null 
} = user_2

const {
    email: gmail = "email@example.com",
    "home address" : user_addres = {
        street: calle = "nueva los copihues",
        city: ciudad ="san pedro de la paz",
    }
} = perfil

console.log(user_addres);
