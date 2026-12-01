// ejemplo de un break
// se usa para detener un loop antes de tiempo
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break;
    }
    console.log(i);
}

// ejemplo de un continue
// se usa para omitir alguna iteracion

for (let i = 0; i < 10; i++) {
    if (i === 5 || i == 3) { // si i es 3 o 5 se los saltara
       continue;
    }
    console.log(i);
}