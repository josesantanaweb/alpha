"use client";

import { useCallback, type ReactElement } from "react";

interface SliderProps {
  min: number;
  max: number;
  minValue: number;
  maxValue: number;
  onMinChange: (v: number) => void;
  onMaxChange: (v: number) => void;
  minLabel?: string;
  maxLabel?: string;
}

export const Slider = ({
  min,
  max,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
  minLabel = "Valor mínimo",
  maxLabel = "Valor máximo",
}: SliderProps): ReactElement => {
  const handleMinSlider = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onMinChange(Math.min(Number(e.target.value), maxValue - 1));
    },
    [maxValue, onMinChange]
  );

  const handleMaxSlider = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onMaxChange(Math.max(Number(e.target.value), minValue + 1));
    },
    [minValue, onMaxChange]
  );

  const range = max - min;
  const rangePercent = range > 0 ? ((maxValue - minValue) / range) * 100 : 0;
  const leftPercent = range > 0 ? ((minValue - min) / range) * 100 : 0;

  return (
    <div className="relative h-6">
      <div
        aria-hidden="true"
        className="bg-stroke absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-white"
        style={{ left: `${leftPercent}%`, width: `${rangePercent}%` }}
      />
      <input
        type="range"
        min={min}
        max={max}
        value={minValue}
        onChange={handleMinSlider}
        aria-label={minLabel}
        className="pointer-events-none absolute top-0 left-0 z-10 h-full w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-md [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md"
      />
      <input
        type="range"
        min={min}
        max={max}
        value={maxValue}
        onChange={handleMaxSlider}
        aria-label={maxLabel}
        className="pointer-events-none absolute top-0 left-0 h-full w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-md [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md"
      />
    </div>
  );
};
