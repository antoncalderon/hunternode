async function runHunterNode(){

let wallet = document.getElementById("wallet").value;

let url =
"https://api.etherscan.io/api?module=account&action=txlist&address="+wallet+
"&startblock=0&endblock=99999999&sort=desc&apikey=YOURAPIKEY";

let res = await fetch(url);

let data = await res.json();

let txCount = data.result.length;

let risk = 0;

if(txCount < 5){
risk += 30;
}

if(txCount > 200){
risk += 40;
}

document.getElementById("report").innerHTML =
"Transactions: "+txCount+"<br>Risk Score: "+risk+"%";

}
