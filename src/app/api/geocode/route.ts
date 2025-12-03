// src/app/api/geocode/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { searchLocation } from '@/lib/geocode';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Missing query' }, { status: 400 });
  }

  try {
    const results = await searchLocation(query);
    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to search' }, { status: 500 });
  }
}