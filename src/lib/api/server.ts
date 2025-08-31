import axios from "axios";
import { clientEnv } from "@/lib/env";

export const serverApi = axios.create({
    baseURL: clientEnv.NEXT_PUBLIC_API_URL,
    timeout: 15000, // 15 seconds
});

// You can add response logging, metrics, etc. here if needed.
