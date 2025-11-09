import { Subscription, SubscriptionMetrics, RecurringDuration } from "@/types/subscription"
import { addMonths, addYears, addWeeks, addDays, differenceInDays, startOfMonth, endOfMonth } from "date-fns"

export function calculateNextRenewalDate(
  startDate: Date,
  duration: RecurringDuration
): Date {
  const now = new Date()
  let nextDate = new Date(startDate)

  while (nextDate <= now) {
    switch (duration) {
      case "Monthly":
        nextDate = addMonths(nextDate, 1)
        break
      case "Yearly":
        nextDate = addYears(nextDate, 1)
        break
      case "Weekly":
        nextDate = addWeeks(nextDate, 1)
        break
      case "Daily":
        nextDate = addDays(nextDate, 1)
        break
    }
  }

  return nextDate
}

export function calculateMonthlyCost(subscription: Subscription): number {
  switch (subscription.recurringDuration) {
    case "Monthly":
      return subscription.price
    case "Yearly":
      return subscription.price / 12
    case "Weekly":
      return subscription.price * 4.33 // Average weeks per month
    case "Daily":
      return subscription.price * 30 // Average days per month
    default:
      return 0
  }
}

export function calculateTotalSpent(subscription: Subscription): number {
  const startDate = new Date(subscription.startDate)
  const now = new Date()
  
  // If subscription hasn't started yet, return 0
  if (startDate > now) {
    return 0
  }

  let billingCycles = 0
  let currentDate = new Date(startDate)

  // Count how many billing cycles have completed
  while (currentDate <= now) {
    billingCycles++
    switch (subscription.recurringDuration) {
      case "Monthly":
        currentDate = addMonths(currentDate, 1)
        break
      case "Yearly":
        currentDate = addYears(currentDate, 1)
        break
      case "Weekly":
        currentDate = addWeeks(currentDate, 1)
        break
      case "Daily":
        currentDate = addDays(currentDate, 1)
        break
    }
  }

  // Subtract 1 because the last cycle hasn't completed yet (or is just starting)
  // The first payment is at startDate, so we count completed cycles
  return subscription.price * Math.max(0, billingCycles - 1)
}

export function calculateMetrics(subscriptions: Subscription[]): SubscriptionMetrics {
  if (subscriptions.length === 0) {
    return {
      totalSubscriptions: 0,
      totalMonthlyCost: 0,
      totalSpent: 0,
      averageMonthly: 0,
      yearlyProjection: 0,
      renewalsThisMonth: 0,
      breakdownByDuration: {
        Monthly: { count: 0, total: 0 },
        Yearly: { count: 0, total: 0 },
        Weekly: { count: 0, total: 0 },
        Daily: { count: 0, total: 0 },
      },
    }
  }

  const now = new Date()
  const currentMonthStart = startOfMonth(now)
  const currentMonthEnd = endOfMonth(now)

  let totalMonthlyCost = 0
  let totalSpent = 0
  let renewalsThisMonth = 0
  let nextRenewal: { subscription: Subscription; date: Date } | undefined
  const breakdownByDuration: Record<RecurringDuration, { count: number; total: number }> = {
    Monthly: { count: 0, total: 0 },
    Yearly: { count: 0, total: 0 },
    Weekly: { count: 0, total: 0 },
    Daily: { count: 0, total: 0 },
  }

  let mostCostly: Subscription | undefined
  let maxMonthlyCost = 0

  for (const subscription of subscriptions) {
    const monthlyCost = calculateMonthlyCost(subscription)
    totalMonthlyCost += monthlyCost
    totalSpent += calculateTotalSpent(subscription)

    breakdownByDuration[subscription.recurringDuration].count++
    breakdownByDuration[subscription.recurringDuration].total += monthlyCost

    if (monthlyCost > maxMonthlyCost) {
      maxMonthlyCost = monthlyCost
      mostCostly = subscription
    }

    const renewalDate = calculateNextRenewalDate(
      new Date(subscription.startDate),
      subscription.recurringDuration
    )

    if (renewalDate >= currentMonthStart && renewalDate <= currentMonthEnd) {
      renewalsThisMonth++
    }

    if (!nextRenewal || renewalDate < nextRenewal.date) {
      nextRenewal = { subscription, date: renewalDate }
    }
  }

  const averageMonthly = totalMonthlyCost / subscriptions.length
  const yearlyProjection = totalMonthlyCost * 12

  return {
    totalSubscriptions: subscriptions.length,
    totalMonthlyCost,
    totalSpent,
    averageMonthly,
    yearlyProjection,
    renewalsThisMonth,
    nextRenewal,
    breakdownByDuration,
    mostCostlySubscription: mostCostly,
  }
}

export function shouldNotifyRenewal(subscription: Subscription): boolean {
  const renewalDate = calculateNextRenewalDate(
    new Date(subscription.startDate),
    subscription.recurringDuration
  )
  const now = new Date()
  const daysUntilRenewal = differenceInDays(renewalDate, now)
  
  return daysUntilRenewal === 1
}

