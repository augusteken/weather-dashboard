// src/lib/geocode.ts
import { GeocodingResponse } from '@/types/weather';

export async function searchLocation(query: string): Promise<GeocodingResponse> {
  const params = new URLSearchParams({
    name: query,
    count: '10',
    language: 'en',
    format: 'json'
  });
  
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
  if (!response.ok) throw new Error('Failed to search location');
  return response.json();
}