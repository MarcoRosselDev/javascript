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
    let year = arr[2] * 10000
    let month = arr[0] * 100
    let day = arr[1]
    return year + month + day

}
// function if_a_less_b(a, b) { // si el siguiente es menor return false 
//     let b_date = normalizadorDeNumeros(b)
//     let a_date = normalizadorDeNumeros(a)
//     // console.log(a, b);
    

//     if (a_date[0] === b_date[0]) {
//         if (a_date[1] === b_date[1]) {
//             if (a_date[2] === b_date[2]) {
//                 return false
//             } else if (a_date[2] < b_date[2]) {
//                 return true
//             }
//         } else if (a_date[1] < b_date[1]) {
//             return true
//         }
        
//     } else if (a_date[0] < b_date[0]){
//         return true
//     } else {
//         return true
//     }
// }

/* console.log(
    if_a_less_b("10/31/2026", '12/04/2026')
) */
// si a es menor entonces va abajo
// si es mayor se vuelve a comparar a no ser de que sea el primero del array principal

function listOverdueDevices(ledger, today) {
    const todayNum = normalizadorDeNumeros(today);
    let clone = loadLedger(serializeLedger(ledger))

    let main = []
    for (const item in clone) {
        if (!Object.hasOwn(clone, item)) continue;
        
        const {status, dueDate} = clone[item];
        
        if (status === 'CheckedIn') continue

        // 2) Solo si dueDate es ESTRICTAMENTE anterior a today  ← lo que faltaba
        if (normalizadorDeNumeros(dueDate) >= todayNum) continue;
        main.push(clone[item])
    }
    main.sort((a, b ) => normalizadorDeNumeros(a.dueDate) - normalizadorDeNumeros(b.dueDate))
    console.log(main);
    
    return main
}

listOverdueDevices(equipmentLedger, '3/12/26')

function checkinDevice(ledger, assetTag) {
    let clone = loadLedger(serializeLedger(ledger))
    let item = clone[assetTag]

    if (!item) {
        return {  
            ledger,
            message: `tag ${assetTag} was not founded`
        }
    }
    
    // console.log(clone[assetTag].borrower.name = '');
    
    item.borrower.name = ''
    item.borrower.email = ''
    item.dueDate = ''
    item.status = 'CheckedIn'

    return {
        ledger: clone,
        message: `the tag ${assetTag} was updated`
    }
}
function checkoutDevice(ledger, assetTag, borrower) {
    let clone = loadLedger(serializeLedger(ledger))
    let item = clone[assetTag]

    if (!item) {
        return {  
            ledger,
            message: `tag ${assetTag} was not founded`
        }
    }
    if (item.status === 'CheckedOut') {
        return {
            ledger,
            message: `tag ${assetTag} is already checked out`
        }
    }
    item.borrower.name = borrower.name
    item.borrower.email = borrower.email

    item.status = 'CheckedOut'
    return {
        ledger: clone,
        message: `the tag ${assetTag} was updated withe the borrower name : ${borrower.name}`
    }

}
function serializeLedger(ledger) {
    // convertir ledger object en JSON string
    return JSON.stringify({...ledger})
}

function loadLedger(json) {
    // convertir JSON string a objeto javascript
    return JSON.parse(json)
}