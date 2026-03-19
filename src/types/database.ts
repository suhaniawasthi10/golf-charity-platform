/**
 * DATABASE TYPES
 *
 * In MERN, you defined Mongoose schemas like:
 *   const userSchema = new Schema({ name: String, email: String })
 *
 * In TypeScript, we define "types" instead. They don't create database tables —
 * they just tell TypeScript what shape our data has, so it can catch errors.
 *
 * The actual tables will be created in Supabase's dashboard (or via SQL).
 */

// User profile — extends the built-in Supabase auth user
export type UserProfile = {
  id: string                    // matches Supabase auth user ID
  email: string
  full_name: string
  handicap?: number
  selected_charity_id?: string
  charity_contribution_percent: number  // minimum 10%
  role: 'subscriber' | 'admin'
  created_at: string
  updated_at: string
}

// Subscription info
export type Subscription = {
  id: string
  user_id: string
  stripe_customer_id: string
  stripe_subscription_id: string
  plan_type: 'monthly' | 'yearly'
  status: 'active' | 'cancelled' | 'lapsed' | 'past_due'
  current_period_start: string
  current_period_end: string
  created_at: string
  updated_at: string
}

// Golf score (Stableford format, 1-45)
export type Score = {
  id: string
  user_id: string
  score: number                 // 1 to 45
  played_date: string           // when the round was played
  created_at: string
}

// Charity
export type Charity = {
  id: string
  name: string
  description: string
  image_url?: string
  website_url?: string
  is_featured: boolean
  events?: CharityEvent[]
  created_at: string
  updated_at: string
}

export type CharityEvent = {
  id: string
  charity_id: string
  title: string
  description: string
  event_date: string
  created_at: string
}

// Monthly draw
export type Draw = {
  id: string
  month: string                 // e.g. "2026-03"
  draw_type: 'random' | 'algorithmic'
  drawn_numbers: number[]       // the 5 winning numbers
  status: 'draft' | 'simulated' | 'published'
  total_prize_pool: number
  jackpot_rollover: number      // carried from previous month
  created_at: string
  published_at?: string
}

// Draw result / winner entry
export type Winner = {
  id: string
  draw_id: string
  user_id: string
  match_type: 3 | 4 | 5        // how many numbers matched
  matched_numbers: number[]
  prize_amount: number
  proof_url?: string            // screenshot upload
  verification_status: 'pending' | 'approved' | 'rejected'
  payment_status: 'pending' | 'paid'
  created_at: string
  updated_at: string
}

// Standalone donation (not tied to subscription)
export type Donation = {
  id: string
  user_id: string
  charity_id: string
  amount: number
  stripe_payment_id: string
  created_at: string
}
