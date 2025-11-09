"use client"

import { useState, useEffect } from "react"
import { Subscription, RecurringDuration } from "@/types/subscription"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { Checkbox } from "./ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import { format } from "date-fns"

interface AddSubscriptionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (subscription: Subscription) => void
  editingSubscription?: Subscription | null
  selectedCurrency: string
}

export function AddSubscriptionDialog({
  open,
  onOpenChange,
  onAdd,
  editingSubscription,
  selectedCurrency,
}: AddSubscriptionDialogProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [url, setUrl] = useState("")
  const [price, setPrice] = useState("")
  const [currency, setCurrency] = useState(selectedCurrency)
  const [recurringDuration, setRecurringDuration] = useState<RecurringDuration>("Monthly")
  const [startDate, setStartDate] = useState(format(new Date(), "yyyy-MM-dd"))
  const [multipleCharges, setMultipleCharges] = useState(false)

  useEffect(() => {
    if (editingSubscription) {
      setTitle(editingSubscription.title)
      setDescription(editingSubscription.description || "")
      setUrl(editingSubscription.url || "")
      setPrice(editingSubscription.price.toString())
      setCurrency(editingSubscription.currency)
      setRecurringDuration(editingSubscription.recurringDuration)
      setStartDate(editingSubscription.startDate.split("T")[0])
      setMultipleCharges(editingSubscription.multipleCharges)
    } else {
      setTitle("")
      setDescription("")
      setUrl("")
      setPrice("")
      setCurrency(selectedCurrency)
      setRecurringDuration("Monthly")
      setStartDate(format(new Date(), "yyyy-MM-dd"))
      setMultipleCharges(false)
    }
  }, [editingSubscription, open, selectedCurrency])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title || !price || !recurringDuration || !startDate) {
      return
    }

    const subscription: Subscription = {
      id: editingSubscription?.id || crypto.randomUUID(),
      title,
      description: description || undefined,
      url: url || undefined,
      price: parseFloat(price),
      currency,
      recurringDuration,
      startDate: new Date(startDate).toISOString(),
      multipleCharges,
    }

    onAdd(subscription)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Subscription</DialogTitle>
          <DialogDescription>
            Track your subscriptions and manage your recurring expenses.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              placeholder="Netflix, Spotify, etc."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Optional description or notes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">URL</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="multipleCharges"
              checked={multipleCharges}
              onCheckedChange={(checked) => setMultipleCharges(checked === true)}
            />
            <Label
              htmlFor="multipleCharges"
              className="font-normal cursor-pointer"
            >
              Multiple charges per billing cycle (e.g., SIP)
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">
              Price <span className="text-destructive">*</span>
            </Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="9.99"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Select value={currency} onValueChange={setCurrency}>
              <SelectTrigger id="currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD ($)</SelectItem>
                <SelectItem value="EUR">EUR (€)</SelectItem>
                <SelectItem value="GBP">GBP (£)</SelectItem>
                <SelectItem value="JPY">JPY (¥)</SelectItem>
                <SelectItem value="CAD">CAD (C$)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="recurringDuration">
              Recurring Duration <span className="text-destructive">*</span>
            </Label>
            <Select
              value={recurringDuration}
              onValueChange={(value) => setRecurringDuration(value as RecurringDuration)}
            >
              <SelectTrigger id="recurringDuration">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Monthly">Monthly</SelectItem>
                <SelectItem value="Yearly">Yearly</SelectItem>
                <SelectItem value="Weekly">Weekly</SelectItem>
                <SelectItem value="Daily">Daily</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="startDate">
              Start Date <span className="text-destructive">*</span>
            </Label>
            <Input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingSubscription ? "Update Subscription" : "Add Subscription"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

