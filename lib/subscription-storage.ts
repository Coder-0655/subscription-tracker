"use client"

import { Subscription } from "@/types/subscription"

const STORAGE_KEY = "subscriptions"

export function getSubscriptions(): Subscription[] {
  if (typeof window === "undefined") return []
  
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []
  
  try {
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function saveSubscriptions(subscriptions: Subscription[]): void {
  if (typeof window === "undefined") return
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions))
}

export function addSubscription(subscription: Subscription): void {
  const subscriptions = getSubscriptions()
  subscriptions.push(subscription)
  saveSubscriptions(subscriptions)
}

export function updateSubscription(id: string, updates: Partial<Subscription>): void {
  const subscriptions = getSubscriptions()
  const index = subscriptions.findIndex((s) => s.id === id)
  if (index !== -1) {
    subscriptions[index] = { ...subscriptions[index], ...updates }
    saveSubscriptions(subscriptions)
  }
}

export function deleteSubscription(id: string): void {
  const subscriptions = getSubscriptions()
  const filtered = subscriptions.filter((s) => s.id !== id)
  saveSubscriptions(filtered)
}

export function exportSubscriptions(): string {
  return JSON.stringify(getSubscriptions(), null, 2)
}

export function importSubscriptions(json: string): Subscription[] {
  try {
    const subscriptions = JSON.parse(json)
    if (Array.isArray(subscriptions)) {
      saveSubscriptions(subscriptions)
      return subscriptions
    }
    throw new Error("Invalid format")
  } catch (error) {
    throw new Error("Failed to import subscriptions")
  }
}

