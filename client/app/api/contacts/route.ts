import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function GET(request: NextRequest) {
    try {
        const token = request.headers.get("authorization");
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const searchParams = request.nextUrl.searchParams;

        const response = await axios.get(`${process.env.BACKEND_URL}/contacts?${searchParams.toString()}`, {
            headers: {
                Authorization: token,
            },
        });
        return NextResponse.json(response.data);

    } catch (error: any) {
        console.error("Proxy GET Error:", error.message);

        if (axios.isAxiosError(error) && error.response) {
            return NextResponse.json(
                error.response.data,
                { status: error.response.status }
            );
        }

        return NextResponse.json(
            { message: "Failed to fetch contacts" },
            { status: 500 }
        );
    }
}

// 2. POST: Create a new contact
export async function POST(request: NextRequest) {
    try {
        const token = request.headers.get("authorization");
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();

        const response = await axios.post("http://localhost:4000/api/contacts", body, {
            headers: {
                Authorization: token,
            },
        });

        return NextResponse.json(response.data, { status: 201 });

    } catch (error: any) {
        console.error("Proxy POST Error:", error.message);

        if (axios.isAxiosError(error) && error.response) {
            // This ensures your frontend gets specific validation errors (e.g. "Email invalid")
            return NextResponse.json(
                error.response.data,
                { status: error.response.status }
            );
        }

        return NextResponse.json(
            { message: "Failed to create contact" },
            { status: 500 }
        );
    }
}