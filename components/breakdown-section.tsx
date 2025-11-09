"use client"

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { SubscriptionMetrics } from "@/types/subscription"
import { formatCurrency } from "@/lib/format-currency"

interface BreakdownSectionProps {
  metrics: SubscriptionMetrics
  selectedCurrency: string
}

export function BreakdownSection({ metrics, selectedCurrency }: BreakdownSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Breakdown by Duration</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {Object.entries(metrics.breakdownByDuration).map(([duration, data]) => {
          if (data.count === 0) return null
          return (
            <div key={duration} className="flex justify-between items-center">
              <div>
                <p className="font-medium">{duration}</p>
                <p className="text-sm text-muted-foreground">
                  {data.count} subscription{data.count !== 1 ? "s" : ""}
                </p>
              </div>
              <p className="font-semibold text-primary">
                {formatCurrency(data.total, selectedCurrency)}
              </p>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

