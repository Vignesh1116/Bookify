'use client';

import { PricingTable } from "@clerk/nextjs";
import { Check, ExternalLink } from "lucide-react";
import { PLAN_LIMITS, PLANS } from "@/lib/subscription-constants";

export default function SubscriptionsPage() {
  const isBillingEnabled = process.env.NEXT_PUBLIC_CLERK_BILLING_ENABLED === "true";

  return (
    <div className="container wrapper py-10">
      <div className="flex flex-col items-center text-center mb-10">
        <h1 className="text-4xl font-bold font-serif mb-4">Choose Your Plan</h1>
        <p className="text-muted-foreground max-w-2xl">
          Upgrade to unlock more books, longer sessions, and advanced features.
        </p>
      </div>

      <div className="clerk-pricing-container">
        {isBillingEnabled ? (
          <PricingTable />
        ) : (
          <div className="flex flex-col items-center w-full">
            {/* Notice Banner */}
            <div className="w-full max-w-3xl bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-amber-800 text-sm flex flex-col sm:flex-row items-center justify-between gap-3">
              <p>
                <strong>Clerk Billing is not enabled yet.</strong> To connect Stripe and use Clerk&apos;s automated checkout, enable billing in your Clerk dashboard.
              </p>
              <a
                href="https://dashboard.clerk.com/~/billing/settings"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 text-white rounded-md text-xs font-semibold whitespace-nowrap hover:bg-amber-700 transition"
              >
                Enable in Clerk <ExternalLink className="size-3.5" />
              </a>
            </div>

            {/* Plan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
              {/* Free Plan */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <h3 className="text-xl font-bold font-serif mb-1">Free</h3>
                  <p className="text-xs text-gray-500 mb-4">Get started exploring your books</p>
                  <div className="text-3xl font-bold mb-6">
                    $0 <span className="text-sm font-normal text-gray-500">/month</span>
                  </div>
                  <ul className="space-y-3 text-sm text-gray-600 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> Up to {PLAN_LIMITS[PLANS.FREE].maxBooks} Book
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> {PLAN_LIMITS[PLANS.FREE].maxSessionsPerMonth} Sessions / month
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> {PLAN_LIMITS[PLANS.FREE].maxDurationPerSession} min per session
                    </li>
                  </ul>
                </div>
                <button
                  disabled
                  className="w-full py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 text-sm font-medium cursor-not-allowed"
                >
                  Current Plan
                </button>
              </div>

              {/* Standard Plan */}
              <div className="bg-white rounded-2xl border-2 border-black p-6 flex flex-col justify-between shadow-md relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-0.5 rounded-full text-xs font-semibold tracking-wide">
                  POPULAR
                </div>
                <div>
                  <h3 className="text-xl font-bold font-serif mb-1">Standard</h3>
                  <p className="text-xs text-gray-500 mb-4">For active readers and students</p>
                  <div className="text-3xl font-bold mb-6">
                    $9 <span className="text-sm font-normal text-gray-500">/month</span>
                  </div>
                  <ul className="space-y-3 text-sm text-gray-600 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> Up to {PLAN_LIMITS[PLANS.STANDARD].maxBooks} Books
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> {PLAN_LIMITS[PLANS.STANDARD].maxSessionsPerMonth} Sessions / month
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> {PLAN_LIMITS[PLANS.STANDARD].maxDurationPerSession} min per session
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> Full session history
                    </li>
                  </ul>
                </div>
                <a
                  href="https://dashboard.clerk.com/~/billing/settings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-lg bg-black text-white text-sm font-medium text-center hover:bg-black/85 transition"
                >
                  Upgrade to Standard
                </a>
              </div>

              {/* Pro Plan */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <h3 className="text-xl font-bold font-serif mb-1">Pro</h3>
                  <p className="text-xs text-gray-500 mb-4">Unlimited power for researchers</p>
                  <div className="text-3xl font-bold mb-6">
                    $19 <span className="text-sm font-normal text-gray-500">/month</span>
                  </div>
                  <ul className="space-y-3 text-sm text-gray-600 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> Up to {PLAN_LIMITS[PLANS.PRO].maxBooks} Books
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> Unlimited Voice Sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> {PLAN_LIMITS[PLANS.PRO].maxDurationPerSession} min per session
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="size-4 text-emerald-600 shrink-0" /> Full session history
                    </li>
                  </ul>
                </div>
                <a
                  href="https://dashboard.clerk.com/~/billing/settings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-lg border border-black bg-white text-black text-sm font-medium text-center hover:bg-gray-50 transition"
                >
                  Upgrade to Pro
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
