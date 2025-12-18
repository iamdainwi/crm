import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(request: NextRequest) {
    const token = request.headers.get("authorization");
    if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    try {
        // Forward Query Params (page, limit)
        const searchParams = request.nextUrl.searchParams;
        const res = await axios.get(`${process.env.BACKEND_URL}/companies?${searchParams.toString()}`, {
            headers: { Authorization: token },
        });
        return NextResponse.json(res.data);
    } catch (error: any) {
        return NextResponse.json({ message: "Error fetching data" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    const token = request.headers.get("authorization");
    if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    try {
        const body = await request.json();
        const res = await axios.post(`${process.env.BACKEND_URL}/companies`, body, {
            headers: { Authorization: token },
        });
        return NextResponse.json(res.data);
    } catch (error: any) {
        return NextResponse.json(error.response?.data || { message: "Error" }, { status: error.response?.status || 500 });
    }
}