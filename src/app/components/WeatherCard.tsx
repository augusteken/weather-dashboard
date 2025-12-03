'use client';

import { WeatherData } from '@/types/weather';

interface WeatherCardProps {
  data: WeatherData;
}

export function WeatherCard({ data }: WeatherCardProps) {
  const { current_weather, hourly } = data;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Current Weather</h2>
      
      <div className="space-y-4">
        <div>
          <p className="text-5xl font-bold text-blue-600">
            {current_weather.temperature}°C
          </p>
          <p className="text-gray-600 mt-2">
            Weather code: {current_weather.weathercode}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <p className="text-sm text-gray-500">Wind Speed</p>
            <p className="text-lg font-semibold">{current_weather.windspeed} km/h</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Wind Direction</p>
            <p className="text-lg font-semibold">{current_weather.winddirection}°</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Time</p>
            <p className="text-lg font-semibold">
              {new Date(current_weather.time).toLocaleTimeString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Day/Night</p>
            <p className="text-lg font-semibold">
              {current_weather.is_day ? '☀️ Day' : '🌙 Night'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}