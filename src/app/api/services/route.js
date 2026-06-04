import { NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function GET() {
  try {
    const response = await fetch(`${BACKEND_URL}/api/services`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000) // 5s timeout
    });

    if (!response.ok) {
      console.error(`Backend returned ${response.status}: ${response.statusText}`);
      return NextResponse.json([]);
    }

    const data = await response.json();
    
    // Ensure we always return an array
    if (!Array.isArray(data)) {
      console.error('Backend returned non-array:', data);
      return NextResponse.json([]);
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Failed to fetch from backend:', error.message);
    return NextResponse.json([]);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const response = await fetch(`${BACKEND_URL}/api/services`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000)
    });
    
    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('POST to backend failed:', error.message);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
