
import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import {
  Wallet,
  TrendingUp,
  PiggyBank,
  AlertTriangle,
  Receipt,
  ArrowRight,
  MapPin,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import {
  budgetLimitUpdated,
  selectTotalBudget,
  selectTotalSpent,
  selectRemainingBudget,
  selectBudgetProgress,
  selectIsOverBudget,
  selectActivityCosts,
} from "../features/budget/budgetSlice";

import {
  selectCurrency,
  type Currency,
} from "../features/preferences/preferencesSlice";

const USD_TO_RWF = 1400;

interface SummaryCard {
  label: string;
  amount: string;
  description: string;
  icon: LucideIcon;
}

function formatMoney(amount: number, currency: Currency): string {
  const numericAmount = Number(amount) || 0;

  if (currency === "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(numericAmount / USD_TO_RWF);
  }

  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(numericAmount);
}

export default function BudgetPage() {
  const dispatch = useAppDispatch();

  // Read budget data through typed Redux selectors.
  const totalBudget = useAppSelector(selectTotalBudget);
  const totalSpent = useAppSelector(selectTotalSpent);
  const remainingBudget = useAppSelector(selectRemainingBudget);
  const progress = useAppSelector(selectBudgetProgress);
  const isOverBudget = useAppSelector(selectIsOverBudget);
  const activityCosts = useAppSelector(selectActivityCosts);

  // Read the shared currency preference.
  const currency = useAppSelector(selectCurrency);

  // Form state stays local to this page.
  const [budgetInput, setBudgetInput] = useState(String(totalBudget));
  const [error, setError] = useState("");

  const handleBudgetUpdate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const amount = Number(budgetInput);

    if (
      budgetInput.trim() === "" ||
      !Number.isFinite(amount) ||
      amount < 0
    ) {
      setError("Please enter a valid budget amount.");
      return;
    }

    // The budget is stored in RWF regardless of display preference.
    dispatch(budgetLimitUpdated(amount));
    setError("");
  };

  // Keep the progress bar within its accessible 0–100 range.
  const safeProgress = Number.isFinite(progress)
    ? Math.max(0, progress)
    : 0;

  const progressWidth = Math.min(safeProgress, 100);

  const summaryCards: SummaryCard[] = [
    {
      label: "Total budget",
      amount: formatMoney(totalBudget, currency),
      description: "Your planned travel budget",
      icon: Wallet,
    },
    {
      label: "Total spent",
      amount: formatMoney(totalSpent, currency),
      description: "Costs of planned activities",
      icon: TrendingUp,
    },
    {
      label: "Remaining balance",
      amount: formatMoney(remainingBudget, currency),
      description: "Your available balance",
      icon: PiggyBank,
    },
  ];

  return (
    <main className="app-page min-h-screen px-4 pb-16 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* PAGE HEADING */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#B85C46]">
            Trip finances
          </p>

          <h1 className="app-text text-3xl font-bold tracking-tight sm:text-4xl">
            Your travel budget
          </h1>

          <p className="app-muted mt-3 max-w-2xl text-sm leading-6 sm:text-base">
            Estimate your travel costs and keep track of your spending
            as you plan your Rwanda adventure.
          </p>
        </div>

        {/* BUDGET SUMMARY */}
        <section
          aria-label="Budget summary"
          className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.label}
                className="app-card rounded-2xl p-5 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="app-muted text-sm font-medium">
                    {card.label}
                  </span>

                  <div className="rounded-xl bg-[var(--accent-soft)] p-3 text-[#B85C46]">
                    <Icon size={21} aria-hidden="true" />
                  </div>
                </div>

                <p className="app-text break-words text-2xl font-bold">
                  {card.amount}
                </p>

                <p className="app-muted mt-2 text-xs">
                  {card.description}
                </p>
              </article>
            );
          })}
        </section>

        {/* BUDGET SETTINGS AND PROGRESS */}
        <section className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* SET BUDGET */}
          <div className="app-card rounded-2xl p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[var(--accent-soft)] p-3 text-[#B85C46]">
                <Wallet size={22} aria-hidden="true" />
              </div>

              <div>
                <h2 className="app-text font-bold">
                  Set your budget
                </h2>

                <p className="app-muted text-sm">
                  Define how much you want to spend
                </p>
              </div>
            </div>

            <form onSubmit={handleBudgetUpdate}>
              <label
                htmlFor="budgetAmount"
                className="app-text mb-2 block text-sm font-semibold"
              >
                Total budget (RWF)
              </label>

              <input
                id="budgetAmount"
                name="budgetAmount"
                type="number"
                min="0"
                step="1000"
                value={budgetInput}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setBudgetInput(event.target.value);
                  setError("");
                }}
                placeholder="Enter your budget in RWF"
                aria-invalid={Boolean(error)}
                aria-describedby="budgetHelp budgetError"
                className="app-input w-full rounded-xl px-4 py-3 outline-none transition focus:border-[#B85C46] focus:ring-2 focus:ring-[#B85C46]/20"
              />

              <p
                id="budgetHelp"
                className="app-muted mt-2 text-xs leading-5"
              >
                Your budget is stored in RWF. Displayed amounts follow
                your currency preference. The demo conversion rate is
                1 USD = 1,400 RWF.
              </p>

              {error && (
                <p
                  id="budgetError"
                  role="alert"
                  className="mt-2 text-sm text-red-600 dark:text-red-400"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-4 w-full rounded-xl bg-[#B85C46] px-5 py-3 font-semibold text-white transition hover:bg-[#984936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C46]"
              >
                Update budget
              </button>
            </form>
          </div>

          {/* BUDGET PROGRESS */}
          <div className="app-card rounded-2xl p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="app-text font-bold">
                  Budget overview
                </h2>

                <p className="app-muted mt-1 text-sm">
                  Monitor your travel expenses
                </p>
              </div>

              <div className="rounded-xl bg-[var(--accent-soft)] p-3 text-[#B85C46]">
                <Receipt size={22} aria-hidden="true" />
              </div>
            </div>

            <div className="mb-3 flex items-center justify-between">
              <span className="app-text text-3xl font-bold">
                {safeProgress.toFixed(1)}%
              </span>

              <span className="app-muted text-sm">
                Budget used
              </span>
            </div>

            <div
              className="app-surface-secondary h-3 overflow-hidden rounded-full"
              role="progressbar"
              aria-label="Budget used"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progressWidth)}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isOverBudget ? "bg-red-500" : "bg-[#B85C46]"
                }`}
                style={{ width: `${progressWidth}%` }}
              />
            </div>

            <div className="mt-5 flex flex-wrap justify-between gap-2 text-sm">
              <span className="app-muted">
                Spent: {formatMoney(totalSpent, currency)}
              </span>

              <span className="app-text font-semibold">
                Budget: {formatMoney(totalBudget, currency)}
              </span>
            </div>

            {isOverBudget ? (
              <div
                role="alert"
                className="mt-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
              >
                <AlertTriangle
                  size={21}
                  className="shrink-0"
                  aria-hidden="true"
                />

                <div>
                  <p className="font-semibold">
                    Budget exceeded!
                  </p>

                  <p className="mt-1 text-sm">
                    You have exceeded your budget by{" "}
                    {formatMoney(Math.abs(remainingBudget), currency)}.
                    Consider adjusting your itinerary.
                  </p>
                </div>
              </div>
            ) : (
              <div className="app-surface-secondary app-muted mt-5 rounded-xl p-4 text-sm">
                You are currently within your planned budget.
              </div>
            )}
          </div>
        </section>

        {/* ACTIVITY EXPENSES */}
        <section className="app-card overflow-hidden rounded-2xl">
          <div className="app-border border-b px-6 py-5">
            <h2 className="app-text font-bold">
              Activity expenses
            </h2>

            <p className="app-muted mt-1 text-sm">
              Costs of destinations and activities in your itinerary
            </p>
          </div>

          {activityCosts.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[#B85C46]">
                <Receipt size={25} aria-hidden="true" />
              </div>

              <h3 className="app-text font-semibold">
                No expenses yet
              </h3>

              <p className="app-muted mt-2 text-sm">
                Add destinations and activities to your itinerary
                to see their costs here.
              </p>

              <Link
                to="/destinations"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#B85C46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#984936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C46]"
              >
                Explore destinations
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-color)]">
              {activityCosts.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between gap-4 px-6 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-lg bg-[var(--accent-soft)] p-2 text-[#B85C46]">
                      <MapPin size={18} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <p className="app-text truncate font-medium">
                        {activity.name}
                      </p>

                      <p className="app-muted mt-1 text-xs">
                        Planned activity
                      </p>
                    </div>
                  </div>

                  <p className="app-text shrink-0 font-semibold">
                    {formatMoney(activity.cost, currency)}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="app-surface-secondary app-border flex items-center justify-between gap-4 border-t px-6 py-5">
            <span className="app-text font-semibold">
              Total expenses
            </span>

            <span className="text-lg font-bold text-[#B85C46]">
              {formatMoney(totalSpent, currency)}
            </span>
          </div>
        </section>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="text-sm font-medium text-[#B85C46] hover:underline"
          >
            Back to homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
