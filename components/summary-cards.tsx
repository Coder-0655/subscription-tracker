"use client"

import { Card, CardContent } from "./ui/card"
import { SubscriptionMetrics } from "@/types/subscription"
import { formatCurrency } from "@/lib/format-currency"

interface SummaryCardsProps {
  metrics: SubscriptionMetrics
  selectedCurrency: string
}

export function SummaryCards({ metrics, selectedCurrency }: SummaryCardsProps) {
  const monthlyTotal = formatCurrency(metrics.totalMonthlyCost, selectedCurrency)
  const yearlyTotal = formatCurrency(metrics.yearlyProjection, selectedCurrency)
  const totalSpent = formatCurrency(metrics.totalSpent, selectedCurrency)
  const averageMonthly = formatCurrency(metrics.averageMonthly, selectedCurrency)
  const yearlyProjection = formatCurrency(metrics.yearlyProjection, selectedCurrency)
  
  const nextRenewalText = metrics.nextRenewal
    ? metrics.nextRenewal.subscription.title
    : "None"
  const nextRenewalDate = metrics.nextRenewal
    ? new Date(metrics.nextRenewal.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No renewals"

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Subscriptions</p>
            <p className="text-3xl font-bold text-primary">{metrics.totalSubscriptions}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Monthly Cost</p>
            <p className="text-3xl font-bold text-primary">{monthlyTotal}</p>
            <p className="text-xs text-muted-foreground mt-1">{yearlyTotal}/year</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
            <p className="text-3xl font-bold text-primary">{totalSpent}</p>
            <p className="text-xs text-muted-foreground mt-1">Since subscriptions started</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Average Monthly</p>
            <p className="text-3xl font-bold text-primary">{averageMonthly}</p>
            <p className="text-xs text-muted-foreground mt-1">Per subscription</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Yearly Projection</p>
            <p className="text-3xl font-bold text-primary">{yearlyProjection}</p>
            <p className="text-xs text-muted-foreground mt-1">Estimated annual spending</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Renewals This Month</p>
            <p className="text-3xl font-bold text-primary">{metrics.renewalsThisMonth}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {metrics.renewalsThisMonth === 0 ? "No renewals" : `${metrics.renewalsThisMonth} renewal${metrics.renewalsThisMonth !== 1 ? "s" : ""}`}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Next Renewal</p>
            <p className="text-3xl font-bold text-primary">{nextRenewalText}</p>
            <p className="text-xs text-muted-foreground mt-1">{nextRenewalDate}</p>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

function getCurrencySymbol(currency: string): string {
  const symbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    CAD: "C$",
  }
  return symbols[currency] || "$"
}

