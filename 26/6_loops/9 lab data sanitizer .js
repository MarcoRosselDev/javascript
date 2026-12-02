"use strict";

let logs_1 = [
    "INFO: Server started on port 3000",
    "DEBUG: user=admin token=abc123 connected",
    "WARN: High memory usage detected at 87%"
];

let logs_2 = [
    "FATAL: System overload detected, shutting down",
    "DEBUG: token=def456$ refreshed for session",
    "ERROR: Null pointer exception in module auth"
];

let logs_3 = [
    "ERROR: Failed to connect to db, retry=3",
    "DEBUG: api_key=XYZ789 used in request",
    "/INFO: Cache cleared successfully",
    "WARN: Disk usage at 92%, threshold=90%",
    "/INFO: Disk usage stabilized"
];

function sanitizeLog(entry, disallowedCharacters) {
    let final_str = ""
    for (letter of entry) {    
        final_str += disallowedCharacters.includes(letter) ? "#" : letter 
    }
    return final_str
}

function cleanLogs(logs, disallowedCharacters) {
    let informational_entry = 0
    let sanitized_count = 0
    for (let entry of logs) {
        const desplegated = entry.split("")
        
        if (desplegated.includes("$")) {
            return "Sanitizing stopped. Failure Reason: Fatal character occurred."
        } else if (desplegated[0] === "/") {
            informational_entry++
            continue
        } else {
            sanitized_count++
            sanitizeLog(entry, disallowedCharacters)
        }
    }
    return `Total Entry Count: ${logs.length}. Sanitized Entry Count: ${sanitized_count}. Informational Entry Count: ${informational_entry}. Finished sanitizing logs.`
}

console.log(sanitizeLog("DEBUG: Server started on port 3000",["a", "S", "r", "t"])) //should return the string DEBUG: #e#ve# s####ed on po## 3000);

// let answer = sanitizeLog("DEBUG: Server started on port 3000",["a", "S", "r", "t"])
// DEBUG: #e#ve# s####ed on po## 3000
//console.log(answer);


//console.log(cleanLogs(logs_2, ["a", "A", "c", "T"]));
/* 
Total Entry Count: 3. Sanitized Entry Count: 3. Informational Entry Count: 0. Finished sanitizing logs.
*/
