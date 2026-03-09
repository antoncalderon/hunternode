import { fetchTransactions } from "../utils/apiClient.js";

export async function scanWallet(wallet){

let tx = await fetchTransactions(wallet);

return tx;

}
