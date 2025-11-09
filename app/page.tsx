"use client"

import { useEffect, useState } from "react"
import { Subscription } from "@/types/subscription"
import { getSubscriptions, saveSubscriptions } from "@/lib/subscription-storage"
import { calculateMetrics, shouldNotifyRenewal } from "@/lib/subscription-calculations"
import { Dashboard } from "@/components/dashboard"
import { useToast } from "@/hooks/use-toast"

export default function Home() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [selectedCurrency, setSelectedCurrency] = useState("USD")
  const { toast } = useToast()

  useEffect(() => {
    const loaded = getSubscriptions()
    setSubscriptions(loaded)
  }, [])

  useEffect(() => {
    // Check for renewals 1 day before
    const checkRenewals = () => {
      subscriptions.forEach((subscription) => {
        if (shouldNotifyRenewal(subscription)) {
          toast({
            title: "Subscription Renewal Reminder",
            description: `${subscription.title} will renew tomorrow!`,
          })
        }
      })
    }

    checkRenewals()
    const interval = setInterval(checkRenewals, 60000) // Check every minute
    return () => clearInterval(interval)
  }, [subscriptions, toast])

  const handleSubscriptionsChange = (newSubscriptions: Subscription[]) => {
    setSubscriptions(newSubscriptions)
    saveSubscriptions(newSubscriptions)
  }

  const metrics = calculateMetrics(subscriptions)

  return (
    <Dashboard
      subscriptions={subscriptions}
      onSubscriptionsChange={handleSubscriptionsChange}
      metrics={metrics}
      selectedCurrency={selectedCurrency}
      onCurrencyChange={setSelectedCurrency}
    />
  )
}

