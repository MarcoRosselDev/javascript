"use strict"
const pantry = [
    { sku: "A10", name: "Tomatoes", qty: 4, expires: "2027-01-01", zone: "fridge" },
    { sku: "D43", name: "Pineapples", qty: 2, expires: "2020-01-01", zone: "general" }
];

const rawData = [
"A10|Tomatoes|5|2027-01-01",
"B21|Bananas|10|2027-01-01",
"C32|Eggs|3|2027-01-01|fridge",
"C32|Eggs|3|2027-01-01",
"D43|Pineapples|0|2027-01-01",
"E54|Peppers|-1|2027-01-01|fridge"
];


function parseShipment(rawData) {
        let arr = []
        for (let i = 0; i < rawData.length; i++) {

                const raw = rawData[i];
                const split = raw.split("|")
                let [sku, name, qty, expires, zone="general"] = split

                // validar si el sku esta ya exciste en rawData
                let verification = false
                for (let j = 0; j < arr.length; j++) {
                        if (arr[j].sku === sku) {
                                verification = true
                        }      
                }
                if (verification) {
                        //arr.contain()
                        continue
                }
                qty = Number(qty)
                //qty = Object.number()
                arr.push({sku, name, qty, expires, zone})

        }
        return arr
}

function planRestock(pantry, shipment) {
        let shipment_parced = clonePantry(shipment)
        let arr=[]
        let skus = []
        for (const item of pantry) {
                skus.push(item.sku)
        }

        for (let i = 0; i < shipment_parced.length; i++) {
                // console.log(shipment_parced[i]);
                let { sku , qty} = shipment_parced[i]
                if (qty <= 0) {
                        arr.push({
                                type: "discard",
                                item: shipment_parced[i]
                        })
                } else if (skus.includes(sku)){
                        arr.push({
                                type: "restock",
                                item: shipment_parced[i]
                        })
                } else {
                        arr.push({
                                type: "donate",
                                item: shipment_parced[i]
                        })
                }
        }
        return arr
}
function groupByZone(actions){
        let main = {}
        /* for (let i = 0; i < actions.length; i++) {
                let zone = actions[i].item.zone
                // if (!main[actions[i].zone]) {
                if (!zone) {
                        main[actions[i].item.zone] = [actions[i]]
                } else {
                        main[actions[i].zone].push(actions[i])
                }
        } */
        for (let i = 0; i < actions.length; i++) {
                let zone = actions[i].item.zone
                if (!main[zone]) {
                        main[zone] = [actions[i]  ] 
                } else {
                        main[zone].push(actions[i])
                }
        }
        return main
}




function clonePantry(pantry) {
        let str = JSON.stringify(pantry)
        return JSON.parse(str)
}

let shipment = parseShipment(rawData)
let actions = planRestock(pantry, shipment)
console.log(groupByZone(actions));
