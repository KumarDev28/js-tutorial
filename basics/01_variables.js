const accountId = 144443
let accountEmail = "hites@google.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

//accountId = 2 // not allowed

accountEmail = "hc@hc.com"
accountPassword = "12247828347"
accountCity = "Bengalure"


/*
prefer not to use var
because of issue in block scope and functional scope
*/

console.log(accountId);
console.table([accountEmail, accountPassword, accountCity, accountState]);