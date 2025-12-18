import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // 1. Forward login request to Express Backend
        const response = await axios.post(`${process.env.BACKEND_URL}/auth/login`, body);

        // 2. Return the backend's response (which includes the JWT token)
        return NextResponse.json(response.data, { status: 200 });

    } catch (error: any) {
        // Error Handling Logic
        if (axios.isAxiosError(error) && error.response) {
            const backendMessage = error.response.data.message || error.response.data.error || "Login failed";
            return NextResponse.json(
                { message: backendMessage },
                { status: error.response.status }
            );
        }

        return NextResponse.json(
            { message: "Internal Server Error" },
            { status: 500 }
        );
    }
}