/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from "next/server";
import axios, { AxiosError } from "axios";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const response = await axios.post(`${process.env.BACKEND_URL}/auth/register`, body);

        return NextResponse.json(response.data, { status: 201 });

    } catch (error: AxiosError | string | unknown) {

        if (axios.isAxiosError(error) && error.response) {

            const backendMessage = error.response.data.message || error.response.data.message || "Something went wrong";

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