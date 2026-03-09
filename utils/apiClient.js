export async function fetchTransactions(wallet){

let url =
"https://api.etherscan.io/api?module=account&action=txlist&address="+wallet;

let res = await fetch(url);

let data = await res.json();

return data.result;

}
