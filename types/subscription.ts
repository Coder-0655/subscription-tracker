export type RecurringDuration = "Monthly" | "Yearly" | "Weekly" | "Daily"

export interface Subscription {
  id: string
  title: string
  description?: string
  url?: string
  price: number
  currency: string
  recurringDuration: RecurringDuration
  startDate: string // ISO date string
  multipleCharges: boolean
}

export interface SubscriptionMetrics {
  totalSubscriptions: number
  totalMonthlyCost: number
  totalSpent: number
  averageMonthly: number
  yearlyProjection: number
  renewalsThisMonth: number
  nextRenewal?: {
    subscription: Subscription
    date: Date
  }
  breakdownByDuration: Record<RecurringDuration, { count: number; total: number }>
  mostCostlySubscription?: Subscription
}

