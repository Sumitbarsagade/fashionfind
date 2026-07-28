"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const FIELDS = [
  { key: "heightCm", label: "Height (cm)" },
  { key: "weightKg", label: "Weight (kg)" },
  { key: "chestCm", label: "Chest (cm)" },
  { key: "waistCm", label: "Waist (cm)" },
  { key: "hipCm", label: "Hip (cm)" },
  { key: "shoulderCm", label: "Shoulder width (cm)" },
] as const;

const FITS = ["SLIM", "REGULAR", "LOOSE", "OVERSIZED"] as const;

export default function MeasurementsPage() {
  const [fit, setFit] = useState<(typeof FITS)[number]>("REGULAR");

  return (
    <DashboardShell active="/dashboard/measurements">
      <h1 className="text-2xl font-semibold tracking-tight">My measurements</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Used by the AI size engine to recommend the right size per brand — each brand fits a little differently.
      </p>

      <Card className="mt-6 max-w-xl space-y-5 p-6">
        <div className="grid grid-cols-2 gap-4">
          {FIELDS.map((f) => (
            <label key={f.key} className="block text-sm">
              {f.label}
              <input type="number" className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
            </label>
          ))}
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Preferred fit</p>
          <div className="flex flex-wrap gap-2">
            {FITS.map((f) => (
              <button
                key={f}
                onClick={() => setFit(f)}
                className={`rounded-full border px-3 py-1.5 text-xs capitalize transition-colors ${fit === f ? "border-primary bg-primary text-primary-foreground dark:bg-secondary dark:text-secondary-foreground" : "border-border text-muted-foreground hover:bg-surface-hover"}`}
              >
                {f.toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        <Button>Save measurements</Button>
      </Card>
    </DashboardShell>
  );
}
