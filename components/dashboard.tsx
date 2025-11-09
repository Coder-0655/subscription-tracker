"use client"

import { useState } from "react"
import { Subscription, SubscriptionMetrics } from "@/types/subscription"
import { Header } from "./header"
import { SummaryCards } from "./summary-cards"
import { SubscriptionList } from "./subscription-list"
import { AddSubscriptionDialog } from "./add-subscription-dialog"
import { BreakdownSection } from "./breakdown-section"
import { MostCostlySection } from "./most-costly-section"
import { Download, Upload } from "lucide-react"
import { Button } from "./ui/button"
import { exportSubscriptions, importSubscriptions } from "@/lib/subscription-storage"
import { useToast } from "@/hooks/use-toast"

interface DashboardProps {
  subscriptions: Subscription[]
  onSubscriptionsChange: (subscriptions: Subscription[]) => void
  metrics: SubscriptionMetrics
  selectedCurrency: string
  onCurrencyChange: (currency: string) => void
}

export function Dashboard({
  subscriptions,
  onSubscriptionsChange,
  metrics,
  selectedCurrency,
  onCurrencyChange,
}: DashboardProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const { toast } = useToast()

  const handleExport = () => {
    const data = exportSubscriptions()
    const blob = new Blob([data], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "subscriptions.json"
    a.click()
    URL.revokeObjectURL(url)
    toast({
      title: "Exported",
      description: "Subscriptions exported successfully",
    })
  }

  const handleImport = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "application/json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (event) => {
          try {
            const data = event.target?.result as string
            const imported = importSubscriptions(data)
            onSubscriptionsChange(imported)
            toast({
              title: "Imported",
              description: "Subscriptions imported successfully",
            })
          } catch (error) {
            toast({
              title: "Import Failed",
              description: "Failed to import subscriptions. Please check the file format.",
              variant: "destructive",
            })
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        selectedCurrency={selectedCurrency}
        onCurrencyChange={onCurrencyChange}
      />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">SubSnap</h1>
          <p className="text-muted-foreground">
            Track and manage your recurring subscriptions.
          </p>
        </div>

        <div className="flex justify-end gap-2 mb-6">
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" onClick={handleImport}>
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            + Add Subscription
          </Button>
        </div>

        <SummaryCards metrics={metrics} selectedCurrency={selectedCurrency} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <BreakdownSection metrics={metrics} selectedCurrency={selectedCurrency} />
          <MostCostlySection metrics={metrics} selectedCurrency={selectedCurrency} />
        </div>

        <SubscriptionList
          subscriptions={subscriptions}
          onSubscriptionsChange={onSubscriptionsChange}
          selectedCurrency={selectedCurrency}
        />
      </main>

      <AddSubscriptionDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAdd={(subscription) => {
          onSubscriptionsChange([...subscriptions, subscription])
          setIsAddDialogOpen(false)
        }}
        selectedCurrency={selectedCurrency}
      />
    </div>
  )
}

