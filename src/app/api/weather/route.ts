// src/app/api/weather/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { fetchWeather } from '@/lib/weather';
import { fetchAirQuality } from '@/lib/airQuality';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const lat = searchParams.get('lat');
  const lon = searchParams.get('lon');

  if (!lat || !lon) {
    return NextResponse.json({ error: 'Missing coordinates' }, { status: 400 });
  }

  try {
    const [weather, airQuality] = await Promise.all([
      fetchWeather(Number(lat), Number(lon)),
      fetchAirQuality(Number(lat), Number(lon))
    ]);
    
    return NextResponse.json({ weather, airQuality });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}