const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const WITHDRAWALS_API = `${BASE_URL}/withdrawals`;

export async function fetchWithdrawals(){
    const token = sessionStorage.getItem("accessToken");

    if(!token){
        throw new Error("No access token found. Please log in first.");
    }

    const response = await fetch(WITHDRAWALS_API,{
        method: "GET",
        headers:{
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        } 
    });

    const result = await response.json();

    if(!response.ok){
        throw new Error(result.message|| "Failed to fetch withdrawals.");
    }
    return result;
}