'use client';

import { AirQualityData } from '@/types/airquality';

interface AirQualityCardProps {
  data: AirQualityData;
}

export function AirQualityCard({ data }: AirQualityCardProps) {
  const { current } = data;

  const getAQILevel = (aqi: number) => {
    if (aqi <= 20) return { label: 'Good', color: 'text-green-600' };
    if (aqi <= 40) return { label: 'Fair', color: 'text-yellow-600' };
    if (aqi <= 60) return { label: 'Moderate', color: 'text-orange-600' };
    if (aqi <= 80) return { label: 'Poor', color: 'text-red-600' };
    return { label: 'Very Poor', color: 'text-purple-600' };
  };

  const aqiLevel = getAQILevel(current.european_aqi);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Air Quality</h2>
      
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-500">European AQI</p>
          <p className={`text-5xl font-bold ${aqiLevel.color}`}>
            {current.european_aqi}
          </p>
          <p className={`text-lg font-semibold ${aqiLevel.color} mt-2`}>
            {aqiLevel.label}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <p className="text-sm text-gray-500">PM2.5</p>
            <p className="text-lg font-semibold">{current.pm2_5.toFixed(1)} µg/m³</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">PM10</p>
            <p className="text-lg font-semibold">{current.pm10.toFixed(1)} µg/m³</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Ozone (O₃)</p>
            <p className="text-lg font-semibold">{current.ozone.toFixed(1)} µg/m³</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">NO₂</p>
            <p className="text-lg font-semibold">{current.nitrogen_dioxide.toFixed(1)} µg/m³</p>
          </div>
        </div>
      </div>
    </div>
  );
}