import { scanWallet } from "./modules/walletScanner.js";
import { calculateRisk } from "./modules/riskEngine.js";

async function runHunterNode(){

let wallet = document.getElementById("wallet").value;

let txData = await scanWallet(wallet);

let risk = calculateRisk(txData);

document.getElementById("report").innerHTML =
`
Transactions: ${txData.length}<br>
Risk Score: ${risk}%
`;

}
