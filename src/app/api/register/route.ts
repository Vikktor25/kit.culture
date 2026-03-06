import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

        if (!SCRIPT_URL) {
            console.error("Missing GOOGLE_SCRIPT_URL environment variable.");
            return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
        }

        const response = await fetch(SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            throw new Error(`Google Script returned status: ${response.status}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Registration API error:", error);
        return NextResponse.json({ error: "Failed to submit registration" }, { status: 500 });
    }
}
