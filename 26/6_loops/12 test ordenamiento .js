const equipmentLedger = {
    "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
    "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
    "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
    "5": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "9/31/2025" },
    "6": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "8/31/2025" },
    "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
};

function normalizadorDeNumeros(fecha) {
    let splitDate = fecha.split("/")
    let arr = []
    for (let i = 0; i < splitDate.length; i++) {
        arr.push(Number(splitDate[i]))
    }
    let year = arr[2]
    let month = arr[0]
    let day = arr[1]
    return [year, month, day]
}

function if_a_less_b(a, b) { // si el siguiente es menor return false 
    let b_date = normalizadorDeNumeros(b)
    let a_date = normalizadorDeNumeros(a)
    //console.log(a_date, b_date);
    

    if (a_date[0] === b_date[0]) {
        if (a_date[1] === b_date[1]) {
            if (a_date[2] === b_date[2]) {
                return false
            } else if (a_date[2] < b_date[2]) {
                return true
            }
        } else if (a_date[1] < b_date[1]) {
            return true
        }
        
    } else if (a_date[0] < b_date[0]){
        return true
    } else {
        return true
    }
}

function listOverdueDevices(ledger, today) {
    let clone = loadLedger(serializeLedger(ledger))

    let main = []
    for (const item in clone) {
        if (!Object.hasOwn(clone, item)) continue;
        
        const {status} = clone[item];
        
        if (status === 'CheckedIn' || !status) {
            continue
        }
        main.push(clone[item])
    }
    main.sort((a, b ) =>{
        // console.log(a,b, "we are in the loop");
        let x =normalizadorDeNumeros(a.dueDate)
        let y =normalizadorDeNumeros(b.dueDate)
        
        // console.log(x, y);
        console.log(if_a_less_b(x, y));
        

        return if_a_less_b(x, y)
    })
    // console.log(main);
    
    return main
}
