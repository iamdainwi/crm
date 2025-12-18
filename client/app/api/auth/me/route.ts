import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get("authorization");

        if (!authHeader) {
            return NextResponse.json(
                { message: "Unauthorized: No token provided" },
                { status: 401 }
            );
        }

        const response = await axios.get(`${process.env.BACKEND_URL}/auth/me`, {
            headers: {
                Authorization: authHeader,
            },
        });

        return NextResponse.json(response.data, { status: 200 });

    } catch (error: any) {
        if (axios.isAxiosError(error) && error.response) {
            const backendMessage = error.response.data.message || "Failed to fetch profile";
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