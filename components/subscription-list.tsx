"use client"

import { useState } from "react"
import { Subscription } from "@/types/subscription"
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import { MoreVertical, ExternalLink } from "lucide-react"
import { formatCurrency } from "@/lib/format-currency"
import { calculateNextRenewalDate } from "@/lib/subscription-calculations"
import { deleteSubscription } from "@/lib/subscription-storage"
import { AddSubscriptionDialog } from "./add-subscription-dialog"

interface SubscriptionListProps {
  subscriptions: Subscription[]
  onSubscriptionsChange: (subscriptions: Subscription[]) => void
  selectedCurrency: string
}

export function SubscriptionList({
  subscriptions,
  onSubscriptionsChange,
  selectedCurrency,
}: SubscriptionListProps) {
  const [editingSubscription, setEditingSubscription] = useState<Subscription | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const handleDelete = (id: string) => {
    deleteSubscription(id)
    onSubscriptionsChange(subscriptions.filter((s) => s.id !== id))
  }

  const handleEdit = (subscription: Subscription) => {
    setEditingSubscription(subscription)
    setIsEditDialogOpen(true)
  }

  const handleUpdate = (updated: Subscription) => {
    const newSubscriptions = subscriptions.map((s) =>
      s.id === updated.id ? updated : s
    )
    onSubscriptionsChange(newSubscriptions)
    setIsEditDialogOpen(false)
    setEditingSubscription(null)
  }

  if (subscriptions.length === 0) {
    return (
      <Card className="mt-6">
        <CardContent className="pt-6 text-center text-muted-foreground">
          No subscriptions yet. Add your first subscription to get started!
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="mt-6 space-y-4">
      {subscriptions.map((subscription) => {
        const renewalDate = calculateNextRenewalDate(
          new Date(subscription.startDate),
          subscription.recurringDuration
        )

        return (
          <Card key={subscription.id}>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-primary">
                      {subscription.title}
                    </h3>
                    <span className="text-muted-foreground">
                      {formatCurrency(subscription.price, subscription.currency)}/{subscription.recurringDuration.toLowerCase()}
                    </span>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEdit(subscription)}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDelete(subscription.id)}
                      className="text-destructive"
                    >
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Started:</span>
                  <span>
                    {new Date(subscription.startDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Next renewal:</span>
                  <span>
                    {renewalDate.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recurring:</span>
                  <span>{subscription.recurringDuration}</span>
                </div>
                {subscription.url && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Website:</span>
                    <a
                      href={subscription.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center gap-1"
                    >
                      Visit
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}

      {editingSubscription && (
        <AddSubscriptionDialog
          open={isEditDialogOpen}
          onOpenChange={(open) => {
            setIsEditDialogOpen(open)
            if (!open) setEditingSubscription(null)
          }}
          onAdd={handleUpdate}
          editingSubscription={editingSubscription}
          selectedCurrency={selectedCurrency}
        />
      )}
    </div>
  )
}

