import React, { useState, useEffect, useCallback } from 'react';
import {
  MapPin,
  Wind,
  Droplets,
  Thermometer,
  AlertTriangle,
  CheckCircle2,
  Sun,
  RefreshCw,
  Navigation,
  Info,
} from 'lucide-react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
  MapCameraChangedEvent,
  MapCameraProps,
} from '@vis.gl/react-google-maps';
import { SouthAfricanProvince, WeatherReport, AppLanguage } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface WeatherLocationMapProps {
  currentProvince: SouthAfricanProvince;
  language: AppLanguage;
  onProvinceSelect?: (prov: SouthAfricanProvince) => void;
}

const SA_FARM_HUBS = [
  { name: 'Mbombela / Nelspruit (Citrus & Macadamia)', province: 'Mpumalanga', lat: -25.4753, lng: 30.9694 },
  { name: 'Polokwane / Springbok Flats (Maize & Citrus)', province: 'Limpopo', lat: -23.9045, lng: 29.4688 },
  { name: 'Bethlehem / Eastern Free State (Wheat & Maize)', province: 'Free State', lat: -28.2312, lng: 28.3075 },
  { name: 'Stellenbosch / Paarl (Winelands & Stone Fruit)', province: 'Western Cape', lat: -33.9321, lng: 18.8602 },
  { name: 'Pietermaritzburg / Greytown (Sugarcane & Cattle)', province: 'KwaZulu-Natal', lat: -29.6006, lng: 30.3794 },
  { name: 'Mahikeng / Brits (Vegetables & Sunflower)', province: 'North West', lat: -25.8560, lng: 25.6403 },
  { name: 'Kirkwood / Sundays River (Citrus & Dairy)', province: 'Eastern Cape', lat: -33.4000, lng: 25.4333 },
  { name: 'Upington / Orange River (Table Grapes & Pecan)', province: 'Northern Cape', lat: -28.4478, lng: 21.2561 },
  { name: 'Pretoria / Tembisa Peri-Urban (Horticulture)', province: 'Gauteng', lat: -25.7479, lng: 28.2293 },
];

interface FarmMapContentProps {
  currentCoords: { lat: number; lng: number };
  cameraProps: MapCameraProps;
  onCameraChange: (ev: MapCameraChangedEvent) => void;
  locationName: string;
  weatherData: WeatherReport | null;
  onSelectHub: (lat: number, lng: number, province: string) => void;
}

const FarmMapContent: React.FC<FarmMapContentProps> = ({
  currentCoords,
  cameraProps,
  onCameraChange,
  locationName,
  weatherData,
  onSelectHub,
}) => {
  const status = useApiLoadingStatus();
  const [activeMarkerRef, activeMarker] = useAdvancedMarkerRef();
  const [infoWindowOpen, setInfoWindowOpen] = useState(false);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-[460px] flex flex-col items-center justify-center p-6 text-center bg-stone-100 text-stone-600 text-xs space-y-2">
        <AlertTriangle className="w-6 h-6 text-amber-600" />
        <p className="font-semibold text-stone-800">Unable to load satellite map view.</p>
        <p className="max-w-xs text-stone-500">
          Please check your network connection or Google Maps API key configuration. Micro-climate telemetry remains available on the left.
        </p>
      </div>
    );
  }

  return (
    <GoogleMap
      {...cameraProps}
      onCameraChanged={onCameraChange}
      mapId="DEMO_MAP_ID"
      mapTypeId="hybrid"
      mapTypeControl={true}
      streetViewControl={false}
      fullscreenControl={true}
      gestureHandling="greedy"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '460px' }}
    >
      {/* Active farm / GPS marker */}
      <AdvancedMarker
        ref={activeMarkerRef}
        position={currentCoords}
        title={locationName}
        onClick={() => setInfoWindowOpen(true)}
      >
        <Pin
          background="#065f46"
          borderColor="#ecfdf5"
          glyphColor="#ffffff"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoWindowOpen && activeMarker && (
        <InfoWindow
          anchor={activeMarker}
          maxWidth={240}
          onCloseClick={() => setInfoWindowOpen(false)}
        >
          <div className="text-xs text-stone-800 space-y-1 p-0.5">
            <div className="font-bold text-stone-900">{locationName}</div>
            <div className="font-mono text-[10px] text-stone-500">
              {currentCoords.lat.toFixed(4)}, {currentCoords.lng.toFixed(4)}
            </div>
            {weatherData && (
              <div className="pt-1 border-t border-stone-200 text-[11px] space-y-0.5">
                <div>
                  Temp: <strong>{weatherData.temperature}°C</strong> · Humidity:{' '}
                  <strong>{weatherData.humidity}%</strong>
                </div>
                <div>
                  Spray Window: <strong>{weatherData.sprayCondition}</strong>
                </div>
              </div>
            )}
          </div>
        </InfoWindow>
      )}

      {/* Regional SA agricultural hubs */}
      {SA_FARM_HUBS.filter(
        (hub) =>
          Math.abs(hub.lat - currentCoords.lat) > 0.01 ||
          Math.abs(hub.lng - currentCoords.lng) > 0.01
      ).map((hub) => (
        <AdvancedMarker
          key={hub.name}
          position={{ lat: hub.lat, lng: hub.lng }}
          title={hub.name}
          onClick={() => {
            onSelectHub(hub.lat, hub.lng, hub.province);
            setInfoWindowOpen(true);
          }}
        >
          <Pin
            background="#d97706"
            borderColor="#fef3c7"
            glyphColor="#ffffff"
            scale={0.85}
          />
        </AdvancedMarker>
      ))}
    </GoogleMap>
  );
};

export const WeatherLocationMap: React.FC<WeatherLocationMapProps> = ({
  currentProvince,
  language,
  onProvinceSelect,
}) => {
  const t = TRANSLATIONS[language];
  const initialHub =
    SA_FARM_HUBS.find(
      (h) => h.province.toLowerCase() === currentProvince.toLowerCase()
    ) || SA_FARM_HUBS[0];

  const [weatherData, setWeatherData] = useState<WeatherReport | null>(null);
  const [currentCoords, setCurrentCoords] = useState<{ lat: number; lng: number }>({
    lat: initialHub.lat,
    lng: initialHub.lng,
  });
  const [cameraProps, setCameraProps] = useState<MapCameraProps>({
    center: { lat: initialHub.lat, lng: initialHub.lng },
    zoom: 11,
  });
  const [locationName, setLocationName] = useState(initialHub.name);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  // Fetch weather data from our server API
  const fetchWeather = useCallback(async (lat: number, lng: number, prov: string) => {
    try {
      const res = await fetch(
        `/api/weather?lat=${lat}&lng=${lng}&province=${encodeURIComponent(prov)}`
      );
      if (res.ok) {
        const data: WeatherReport = await res.json();
        setWeatherData(data);
        setLocationName(data.locationName);
      }
    } catch (err) {
      console.error('Weather fetch error:', err);
    }
  }, []);

  useEffect(() => {
    fetchWeather(initialHub.lat, initialHub.lng, currentProvince);
  }, []);

  const handleCameraChange = useCallback((ev: MapCameraChangedEvent) => {
    setCameraProps(ev.detail);
  }, []);

  // Update map position when coordinates change
  const updateMapPosition = useCallback(
    (lat: number, lng: number, prov: string) => {
      const nextPos = { lat, lng };
      setCurrentCoords(nextPos);
      setCameraProps({ center: nextPos, zoom: 12 });
      fetchWeather(lat, lng, prov);
    },
    [fetchWeather]
  );

  const handleSelectHub = useCallback(
    (lat: number, lng: number, province: string) => {
      updateMapPosition(lat, lng, province);
      if (onProvinceSelect) {
        onProvinceSelect(province as SouthAfricanProvince);
      }
    },
    [updateMapPosition, onProvinceSelect]
  );

  // Browser Geolocation Request
  const handleRequestLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const { latitude, longitude } = pos.coords;
        updateMapPosition(latitude, longitude, currentProvince);
      },
      (err) => {
        setIsLocating(false);
        setLocationError(
          `Location permission: ${err.message}. Showing South African regional agro-station.`
        );
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Geolocation & Real-Time Weather */}
      <div className="bg-stone-900 text-white p-5 rounded-2xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            {t.weather.bannerTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-2xl leading-relaxed">
            {t.weather.bannerDesc}
          </p>
        </div>

        <button
          type="button"
          onClick={handleRequestLocation}
          disabled={isLocating}
          className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors shadow-xs shrink-0"
        >
          {isLocating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>{t.weather.detecting}</span>
            </>
          ) : (
            <>
              <Navigation className="w-4 h-4" />
              <span>{t.weather.detectLocation}</span>
            </>
          )}
        </button>
      </div>

      {locationError && (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{locationError}</span>
          </div>
          <button
            onClick={() => setLocationError(null)}
            className="text-stone-500 hover:text-stone-800 font-bold ml-2"
          >
            ×
          </button>
        </div>
      )}

      {/* Quick Regional Agricultural Hubs */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-stone-700 uppercase tracking-wide">
            {t.weather.selectHub}
          </span>
          <span className="text-[11px] text-stone-500 font-mono">1-click coordinates</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SA_FARM_HUBS.map((hub) => (
            <button
              key={hub.name}
              type="button"
              onClick={() => handleSelectHub(hub.lat, hub.lng, hub.province)}
              className="px-3 py-1.5 rounded-lg text-xs bg-stone-50 hover:bg-stone-100 border border-stone-200 hover:border-emerald-700 text-stone-700 font-medium transition-colors"
            >
              {hub.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Weather Telemetry + Google Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Weather & Agronomic Directives (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {weatherData ? (
            <>
              {/* Primary Weather Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-stone-200 shadow-xs space-y-1">
                  <div className="flex items-center justify-between text-stone-500 text-xs">
                    <span>{t.weather.airTemp}</span>
                    <Thermometer className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-stone-900">
                    {weatherData.temperature}°C
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono">
                    Feels like {weatherData.feelsLike}°C
                  </span>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-stone-200 shadow-xs space-y-1">
                  <div className="flex items-center justify-between text-stone-500 text-xs">
                    <span>{t.weather.humidity}</span>
                    <Droplets className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-stone-900">
                    {weatherData.humidity}%
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono">
                    Dew Point: {weatherData.dewPoint}°C
                  </span>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-stone-200 shadow-xs space-y-1">
                  <div className="flex items-center justify-between text-stone-500 text-xs">
                    <span>{t.weather.windSpeed}</span>
                    <Wind className="w-4 h-4 text-stone-600" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-stone-900">
                    {weatherData.windSpeedKmH} <span className="text-xs font-normal">km/h</span>
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono">
                    Vector: {weatherData.windDirection}
                  </span>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-stone-200 shadow-xs space-y-1">
                  <div className="flex items-center justify-between text-stone-500 text-xs">
                    <span>{t.weather.evaporation}</span>
                    <Sun className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-stone-900">
                    {weatherData.evapotranspirationMmDay} <span className="text-xs font-normal">mm/d</span>
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono">
                    UV Index: {weatherData.uvIndex}
                  </span>
                </div>
              </div>

              {/* ACTIONABLE AGRONOMIC DIRECTIVES BANNER */}
              <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-4">
                <div className="border-b border-stone-100 pb-2 flex items-center justify-between">
                  <h3 className="font-bold text-stone-900 text-sm uppercase tracking-wide flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                    {t.weather.directivesTitle}
                  </h3>
                  <span className="text-[11px] font-mono text-stone-500">{weatherData.locationName}</span>
                </div>

                {/* 1. Spray Window Feasibility */}
                <div
                  className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                    weatherData.sprayCondition === 'OPTIMAL'
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : weatherData.sprayCondition === 'CAUTION'
                      ? 'bg-amber-50/70 border-amber-300'
                      : 'bg-red-50/70 border-red-300'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1.5">
                      <Wind className="w-4 h-4" />
                      {t.weather.sprayTitle}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                        weatherData.sprayCondition === 'OPTIMAL'
                          ? 'bg-emerald-800 text-white'
                          : weatherData.sprayCondition === 'CAUTION'
                          ? 'bg-amber-700 text-white'
                          : 'bg-red-700 text-white'
                      }`}
                    >
                      {weatherData.sprayCondition}
                    </span>
                  </div>
                  <p className="text-stone-700 leading-relaxed font-medium">
                    {weatherData.sprayAdvice}
                  </p>
                </div>

                {/* 2. Irrigation Scheduling */}
                <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 text-xs space-y-1">
                  <div className="font-bold text-stone-900 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-blue-700" />
                    <span>{t.weather.irrigationTitle}</span>
                  </div>
                  <p className="text-stone-700 leading-relaxed">
                    {weatherData.irrigationAdvice}
                  </p>
                </div>

                {/* 3. Foliar Pathogen Risk */}
                <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 text-xs space-y-1">
                  <div className="font-bold text-stone-900 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    <span>{t.weather.pathogenTitle}</span>
                  </div>
                  <p className="text-stone-700 leading-relaxed">
                    {weatherData.pathogenRiskAdvice}
                  </p>
                </div>
              </div>

              {/* Hourly Agro-Forecast Bar */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2">
                <span className="text-xs font-bold text-stone-700 uppercase tracking-wide block">
                  {t.weather.hourlyTitle}
                </span>
                <div className="grid grid-cols-6 gap-2 text-center text-xs font-mono">
                  {weatherData.hourlyForecast.map((hour) => (
                    <div key={hour.time} className="p-2 bg-stone-50 rounded-lg border border-stone-200">
                      <div className="text-[11px] text-stone-500">{hour.time}</div>
                      <div className="font-bold text-stone-900 my-0.5">{hour.temp}°C</div>
                      <div className="text-[10px] text-stone-500">{hour.windSpeed} km/h</div>
                      <div className="text-[10px] text-blue-600">{hour.rainProb}% rain</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 bg-white rounded-2xl border border-stone-200 text-center text-stone-500 flex flex-col items-center justify-center">
              <RefreshCw className="w-6 h-6 animate-spin text-emerald-800 mb-2" />
              <span>Fetching micro-climate data...</span>
            </div>
          )}
        </div>

        {/* Right: Google Map Container (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs px-1">
              <span className="font-bold text-stone-900 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-800" />
                {t.weather.mapTitle}
              </span>
              <span className="font-mono text-[10px] text-stone-500">
                {currentCoords.lat.toFixed(4)}, {currentCoords.lng.toFixed(4)}
              </span>
            </div>

            <div className="w-full h-[460px] rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
              {mapsApiKey ? (
                <APIProvider
                  apiKey={mapsApiKey}
                  libraries={['marker']}
                  language="en"
                  region="ZA"
                >
                  <FarmMapContent
                    currentCoords={currentCoords}
                    cameraProps={cameraProps}
                    onCameraChange={handleCameraChange}
                    locationName={locationName}
                    weatherData={weatherData}
                    onSelectHub={handleSelectHub}
                  />
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-stone-500 text-xs space-y-2">
                  <MapPin className="w-6 h-6 text-stone-400" />
                  <p className="font-semibold text-stone-700">Google Maps API key not configured.</p>
                  <p className="max-w-xs text-stone-500">
                    Set <code className="font-mono">VITE_GOOGLE_MAPS_API_KEY</code> in your environment to enable satellite terrain mapping.
                  </p>
                </div>
              )}
            </div>

            <div className="text-[11px] text-stone-500 px-1 flex justify-between items-center font-mono">
              <span>Satellite Hybrid Terrain</span>
              <span>Click pins to switch agro-hub</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
