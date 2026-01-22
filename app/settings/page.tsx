"use client";

import { useState } from "react";

export default function Settings() {
  const [doneness, setDoneness] = useState("medium-rare");
  const [stoveType, setStoveType] = useState("gas");
  const [notifications, setNotifications] = useState({
    voice: true,
    push: true,
    timer: true,
    tips: false,
  });

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted">Customize your Gambit experience</p>
        </div>

        <div className="space-y-6">
          {/* Doneness Preferences */}
          <div className="rounded-2xl border border-surface-light bg-surface p-6">
            <h2 className="mb-1 font-semibold">Default Doneness</h2>
            <p className="mb-4 text-sm text-muted">
              Your preferred doneness for steaks and other meats
            </p>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[
                { value: "rare", label: "Rare", temp: "120°F" },
                { value: "medium-rare", label: "Med-Rare", temp: "130°F" },
                { value: "medium", label: "Medium", temp: "140°F" },
                { value: "medium-well", label: "Med-Well", temp: "150°F" },
                { value: "well-done", label: "Well", temp: "160°F" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setDoneness(option.value)}
                  className={`rounded-xl p-3 text-center transition-colors ${
                    doneness === option.value
                      ? "bg-accent text-background"
                      : "bg-surface-light hover:bg-muted/20"
                  }`}
                >
                  <div className="text-sm font-medium">{option.label}</div>
                  <div
                    className={`text-xs ${doneness === option.value ? "text-background/70" : "text-muted"}`}
                  >
                    {option.temp}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Equipment Profile */}
          <div className="rounded-2xl border border-surface-light bg-surface p-6">
            <h2 className="mb-1 font-semibold">Equipment Profile</h2>
            <p className="mb-4 text-sm text-muted">
              Help Gambit adjust for your stove type
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  value: "gas",
                  label: "Gas Stove",
                  icon: (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
                      />
                    </svg>
                  ),
                  description: "Faster heat response",
                },
                {
                  value: "electric",
                  label: "Electric Stove",
                  icon: (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                      />
                    </svg>
                  ),
                  description: "Slower heat response",
                },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setStoveType(option.value)}
                  className={`flex flex-col items-center rounded-xl p-6 transition-colors ${
                    stoveType === option.value
                      ? "border-2 border-accent bg-accent/5"
                      : "border border-surface-light bg-surface-light hover:border-accent/30"
                  }`}
                >
                  <div
                    className={`mb-2 ${stoveType === option.value ? "text-accent" : "text-muted"}`}
                  >
                    {option.icon}
                  </div>
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs text-muted">{option.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-2xl border border-surface-light bg-surface p-6">
            <h2 className="mb-1 font-semibold">Notifications</h2>
            <p className="mb-4 text-sm text-muted">
              Choose how Gambit communicates with you
            </p>

            <div className="space-y-4">
              {[
                {
                  key: "voice",
                  label: "Voice Alerts",
                  description: "Spoken notifications from Gambit",
                },
                {
                  key: "push",
                  label: "Push Notifications",
                  description: "Alerts sent to your device",
                },
                {
                  key: "timer",
                  label: "Timer Alerts",
                  description: "Sound when timers complete",
                },
                {
                  key: "tips",
                  label: "Cooking Tips",
                  description: "Helpful suggestions while cooking",
                },
              ].map((option) => (
                <div
                  key={option.key}
                  className="flex items-center justify-between"
                >
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-muted">
                      {option.description}
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setNotifications((prev) => ({
                        ...prev,
                        [option.key]:
                          !prev[option.key as keyof typeof notifications],
                      }))
                    }
                    className={`relative h-7 w-12 rounded-full transition-colors ${
                      notifications[option.key as keyof typeof notifications]
                        ? "bg-accent"
                        : "bg-surface-light"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${
                        notifications[option.key as keyof typeof notifications]
                          ? "left-6"
                          : "left-1"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Device Info */}
          <div className="rounded-2xl border border-surface-light bg-surface p-6">
            <h2 className="mb-1 font-semibold">Gambit Device</h2>
            <p className="mb-4 text-sm text-muted">Connected device information</p>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Status</span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-sm font-medium text-green-500">
                    Connected
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Device ID</span>
                <span className="font-mono text-sm">GMBT-2024-001</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Firmware</span>
                <span className="text-sm">v2.1.4</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Last Sync</span>
                <span className="text-sm">Just now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
