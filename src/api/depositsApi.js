const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const DEPOSITS_API = `${BASE_URL}/deposits`;

export async function fetchDeposits(){
    const token = sessionStorage.getItem("accessToken");

    if (!token){
        throw new Error("No access token found. Please log in.");
    }

    const response = await fetch(DEPOSITS_API, {
        method: "GET",
        headers:{
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        }
    });
    
    const result = await response.json().catch(() => ({}));

    if (!response.ok){
        throw new Error(result.message || "Failed to fetch deposits.");
    }
    return result;
}
