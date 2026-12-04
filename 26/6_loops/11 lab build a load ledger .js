const equipmentLedger = {
    "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
    "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
    "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
    "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
  };
function listOverdueDevices(ledger, today) {
    let clon = loadLedger(serializeLedger(ledger))

    let checked_out = []
    let position = 0
    //console.log(today, ledger);
    for (const item in clon) {
        if (!Object.hasOwn(clon, item)) continue;
        
        const {dueDate, status} = clon[item];

        if (status === 'CheckedIn') {
            continue
        }
        let times = dueDate.split("/")
        let today_arr = today.split("/")
        for (let j = 0; j < times.length; j++) {
            let comparation = 0
            if (times[j]*1 ) {
                
            }
        }
        console.log(times);
        
        console.log(dueDate, status, today);

    }

    return []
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