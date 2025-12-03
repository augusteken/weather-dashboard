'use client';

import { useState } from 'react';
import { GeocodingResult } from '@/types/weather';

interface SearchBarProps {
  onLocationSelect: (lat: number, lon: number, name: string) => void;
}

export function SearchBar({ onLocationSelect }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery);
    
    if (searchQuery.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/geocode?q=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (result: GeocodingResult) => {
    onLocationSelect(result.latitude, result.longitude, result.name);
    setQuery(result.name);
    setResults([]);
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search for a city..."
        className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      
      {loading && (
        <p className="absolute right-4 top-4 text-sm text-gray-500">Searching...</p>
      )}

      {results.length > 0 && (
        <ul className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {results.map((result) => (
            <li
              key={result.id}
              onClick={() => handleSelect(result)}
              className="px-4 py-2 hover:bg-blue-50 cursor-pointer border-b last:border-b-0"
            >
              <p className="font-medium">{result.name}</p>
              <p className="text-sm text-gray-600">
                {result.admin1 && `${result.admin1}, `}{result.country}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}