'use client';

import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { AirQualityCard } from './components/AirQualityCard';

export default function Home() {
  const [weatherData, setWeatherData] = useState<any>(null);
  const [airQualityData, setAirQualityData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLocationSelect = async (lat: number, lon: number, name: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
      if (!response.ok) throw new Error('Failed to fetch data');
      
      const data = await response.json();
      setWeatherData(data.weather);
      setAirQualityData(data.airQuality);
    } catch (err) {
      setError('Failed to load weather data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Weather Dashboard
        </h1>

        <SearchBar onLocationSelect={handleLocationSelect} />

        {loading && (
          <div className="text-center mt-8">
            <p className="text-lg text-gray-600">Loading...</p>
          </div>
        )}

        {error && (
          <div className="mt-8 p-4 bg-red-100 border border-red-400 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {weatherData && airQualityData && !loading && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <WeatherCard data={weatherData} />
            <AirQualityCard data={airQualityData} />
          </div>
        )}
      </div>
    </main>
  );
}
