"use client";

import { useState, useEffect } from "react";

export default function Dashboard() {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [temperature, setTemperature] = useState(212);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const tempVariation = setInterval(() => {
      setTemperature((prev) => prev + (Math.random() - 0.5) * 2);
    }, 2000);

    return () => {
      clearInterval(timer);
      clearInterval(tempVariation);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Live Cooking</h1>
            <p className="text-muted">Monitoring your pan in real-time</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-sm font-medium text-green-500">
              AI Active
            </span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Thermal View */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-surface-light bg-surface">
              <div className="border-b border-surface-light p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Thermal View</span>
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    LIVE
                  </span>
                </div>
              </div>
              <div className="aspect-video bg-gradient-to-br from-blue-900 via-purple-800 to-orange-600 p-6">
                <div className="relative h-full w-full">
                  {/* Simulated thermal hotspot */}
                  <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 opacity-80 blur-md" />
                  <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-white via-yellow-200 to-orange-400 opacity-90 blur-sm" />

                  {/* Temperature overlay */}
                  <div className="absolute right-4 top-4 rounded-lg bg-background/80 px-3 py-2 backdrop-blur-sm">
                    <div className="text-2xl font-bold text-accent">
                      {temperature.toFixed(0)}°F
                    </div>
                    <div className="text-xs text-muted">Pan Center</div>
                  </div>

                  {/* AI watching indicator */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-background/80 px-3 py-2 backdrop-blur-sm">
                    <svg
                      className="h-5 w-5 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="text-sm">AI is watching your pan</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Timer */}
            <div className="rounded-2xl border border-surface-light bg-surface p-6">
              <h3 className="mb-4 text-sm font-medium text-muted">
                Cooking Timer
              </h3>
              <div className="text-center">
                <div className="mb-2 text-5xl font-bold tabular-nums">
                  {formatTime(timeLeft)}
                </div>
                <p className="text-sm text-muted">until flip time</p>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setTimeLeft((prev) => prev + 60)}
                  className="flex-1 rounded-lg bg-surface-light py-2 text-sm font-medium transition-colors hover:bg-muted/20"
                >
                  +1 min
                </button>
                <button
                  onClick={() => setTimeLeft(0)}
                  className="flex-1 rounded-lg bg-accent py-2 text-sm font-medium text-background transition-colors hover:bg-accent-light"
                >
                  Done
                </button>
              </div>
            </div>

            {/* Current Status */}
            <div className="rounded-2xl border border-surface-light bg-surface p-6">
              <h3 className="mb-4 text-sm font-medium text-muted">
                Cooking Status
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Dish</span>
                  <span className="font-medium">Ribeye Steak</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Target</span>
                  <span className="font-medium text-accent">Medium-Rare</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Stage</span>
                  <span className="font-medium">Searing Side 1</span>
                </div>
              </div>
            </div>

            {/* Voice Alert Preview */}
            <div className="rounded-2xl border border-accent/30 bg-accent/5 p-6">
              <div className="mb-3 flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
                  />
                </svg>
                <span className="text-sm font-medium">Voice Alert</span>
              </div>
              <p className="text-sm italic text-muted">
                &quot;Five minutes left. Your steak is looking perfect.&quot;
              </p>
            </div>
          </div>
        </div>

        {/* Temperature History */}
        <div className="mt-6 rounded-2xl border border-surface-light bg-surface p-6">
          <h3 className="mb-4 text-sm font-medium text-muted">
            Temperature History
          </h3>
          <div className="flex h-32 items-end gap-1">
            {[...Array(30)].map((_, i) => {
              // Deterministic variation based on index
              const variation = ((i * 7 + 3) % 20);
              const height = 40 + Math.sin(i / 3) * 20 + variation;
              return (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-accent-dark to-accent"
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted">
            <span>5 min ago</span>
            <span>Now</span>
          </div>
        </div>
      </div>
    </div>
  );
}
