import { useSyncExternalStore } from 'react'
import { api } from './api'

// Tiny shared store for the signed-in customer: undefined = still checking, null = not signed in.
let state = { user: undefined }
const subs = new Set()
const set = (user) => { state = { user }; subs.forEach((f) => f()) }
let started = false
const start = () => { if (!started) { started = true; api('/api/customer/me').then(set).catch(() => set(null)) } }

export function useCustomer() {
  start()
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => state).user
}
export const customerContinue = async (phone) => { const u = await api('/api/customer/continue', { method: 'POST', body: { phone } }); set(u); return u }
export const customerLogout = async () => { await api('/api/customer/logout', { method: 'POST' }).catch(() => {}); set(null) }
export const setCustomer = set
