"use client"

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { SubscriptionMetrics } from "@/types/subscription"
import { formatCurrency } from "@/lib/format-currency"
import { calculateMonthlyCost } from "@/lib/subscription-calculations"

interface MostCostlySectionProps {
  metrics: SubscriptionMetrics
  selectedCurrency: string
}

export function MostCostlySection({ metrics, selectedCurrency }: MostCostlySectionProps) {
  if (!metrics.mostCostlySubscription) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Most Costly Subscription</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No subscriptions yet</p>
        </CardContent>
      </Card>
    )
  }

  const subscription = metrics.mostCostlySubscription
  const monthlyCost = calculateMonthlyCost(subscription)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Most Costly Subscription</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xl font-bold text-primary">{subscription.title}</p>
            <p className="text-sm text-muted-foreground">
              {formatCurrency(subscription.price, subscription.currency)} per {subscription.recurringDuration.toLowerCase()}
            </p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-primary">
              {formatCurrency(monthlyCost, selectedCurrency)}
            </p>
            <p className="text-xs text-muted-foreground">{subscription.recurringDuration}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

