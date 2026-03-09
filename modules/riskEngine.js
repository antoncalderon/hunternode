export function calculateRisk(txData){

let risk = 0;

if(txData.length < 5){
risk += 30;
}

if(txData.length > 200){
risk += 40;
}

return risk;

}
