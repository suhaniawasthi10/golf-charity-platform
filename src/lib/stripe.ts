/**
 * STRIPE SETUP
 *
 * In MERN, you'd initialize Stripe in your Express server.
 * Same thing here — this creates the Stripe instance for server-side use.
 */

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover',
  typescript: true,
})
