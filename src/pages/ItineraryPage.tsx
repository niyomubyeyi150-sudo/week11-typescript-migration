
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Plus,
  MapPin,
  Trash2,
  ArrowUp,
  ArrowDown,
  ClipboardList,
  MoveRight,
  NotebookPen,
  ArrowRight,
} from "lucide-react";

import type { Activity, ItineraryDay } from "../types/domain";
import { useAppDispatch, useAppSelector } from "../app/hooks";

import {
  activityRemoved,
  activityMoved,
  activityReordered,
  activityNotesUpdated,
  dayAdded,
  selectAllDays,
  selectActivitiesForDay,
  selectActivityCount,
} from "../features/itinerary/itinerarySlice";

import {
  selectCurrency,
} from "../features/preferences/preferencesSlice";

import type {
  Currency,
} from "../features/preferences/preferencesSlice";

const USD_TO_RWF = 1400;

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: number;
  suffix: string;
}

interface DayCardProps {
  day: ItineraryDay;
  days: ItineraryDay[];
  currency: Currency;
}

function formatCost(amount: number, currency: Currency): string {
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

export default function ItineraryPage() {
  const dispatch = useAppDispatch();

  const days = useAppSelector(selectAllDays);
  const activityCount = useAppSelector(selectActivityCount);
  const currency = useAppSelector(selectCurrency);

  return (
    <main className="app-page min-h-screen px-4 pb-16 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADING */}
        <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="app-text text-3xl font-bold tracking-tight sm:text-4xl">
              My itinerary
            </h1>

            <p className="app-muted mt-2 max-w-xl text-sm leading-6 sm:text-base">
              Organise your Rwanda adventure, manage your activities,
              and plan each day of your journey.
            </p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(dayAdded())}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#B85C46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#984834] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C46]"
          >
            <Plus size={18} aria-hidden="true" />
            Add another day
          </button>
        </section>

        {/* STATISTICS */}
        <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            icon={<CalendarDays size={22} />}
            label="Trip duration"
            value={days.length}
            suffix="days planned"
          />

          <StatCard
            icon={<ClipboardList size={22} />}
            label="Your activities"
            value={activityCount}
            suffix="places and experiences"
          />
        </section>

        {/* EMPTY ITINERARY */}
        {activityCount === 0 && (
          <section className="app-card mb-8 rounded-2xl p-7 sm:p-10">
            <div className="mx-auto flex max-w-xl flex-col items-center text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[#B85C46]">
                <MapPin size={30} aria-hidden="true" />
              </div>

              <h2 className="app-text text-xl font-bold">
                Your adventure starts here
              </h2>

              <p className="app-muted mt-3 text-sm leading-7">
                You haven&apos;t added any destinations yet. Explore Rwanda&apos;s
                beautiful places and start building your personal itinerary.
              </p>

              <Link
                to="/destinations"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B85C46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#984834]"
              >
                Explore destinations
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}

        {/* ITINERARY HEADING */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#B85C46]">
              Your travel schedule
            </p>

            <h2 className="app-text mt-1 text-2xl font-bold">
              Day-by-day plan
            </h2>
          </div>

          <span className="app-surface-secondary app-muted rounded-full px-4 py-2 text-xs font-semibold">
            {days.length} {days.length === 1 ? "day" : "days"}
          </span>
        </div>

        {/* DAY CARDS */}
        <div className="space-y-5">
          {days.map((day) => (
            <DayCard
              key={day.id}
              day={day}
              days={days}
              currency={currency}
            />
          ))}
        </div>

        {/* BOTTOM ACTION */}
        <div className="app-surface-secondary app-border mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:px-7">
          <div>
            <h3 className="app-text font-bold">
              Want to discover somewhere new?
            </h3>

            <p className="app-muted mt-1 text-sm">
              Find more destinations to add to your journey.
            </p>
          </div>

          <Link
            to="/destinations"
            className="app-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[#B85C46] transition hover:border-[#B85C46]"
          >
            Browse destinations
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
  suffix,
}: StatCardProps) {
  return (
    <div className="app-card flex items-center gap-4 rounded-2xl p-5 sm:p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#B85C46]">
        {icon}
      </div>

      <div>
        <p className="app-muted text-sm">{label}</p>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="app-text text-2xl font-bold">
            {value}
          </span>

          <span className="app-muted text-xs">{suffix}</span>
        </div>
      </div>
    </div>
  );
}

function DayCard({
  day,
  days,
  currency,
}: DayCardProps) {
  const dispatch = useAppDispatch();

  const activities = useAppSelector((state) =>
    selectActivitiesForDay(state, day.id)
  );

  return (
    <section className="app-card overflow-hidden rounded-2xl">

      {/* DAY HEADER */}
      <div className="app-surface-secondary app-border flex items-center justify-between gap-4 border-b px-5 py-5 sm:px-7">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#B85C46]">
            <CalendarDays size={23} aria-hidden="true" />
          </div>

          <div>
            <h3 className="app-text text-lg font-bold">
              {day.title}
            </h3>

            <p className="app-muted mt-1 text-xs">
              {activities.length}{" "}
              {activities.length === 1 ? "activity" : "activities"} planned
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[var(--accent-soft)] px-4 py-2 text-xs font-bold tracking-wide text-[#B85C46]">
          DAY {day.order + 1}
        </span>
      </div>

      {/* DAY BODY */}
      <div className="p-5 sm:p-7">
        {activities.length === 0 ? (
          <div className="app-surface-secondary flex flex-col items-center rounded-xl border border-dashed border-[var(--border-color)] px-5 py-8 text-center">
            <MapPin
              size={25}
              className="mb-3 text-[#B85C46]"
              aria-hidden="true"
            />

            <p className="app-text font-semibold">
              Nothing planned for this day
            </p>

            <p className="app-muted mt-2 text-sm">
              Add a destination to make this day memorable.
            </p>

            <Link
              to="/destinations"
              className="mt-4 text-sm font-semibold text-[#B85C46] hover:underline"
            >
              Explore destinations
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-color)]">
            {activities.map((activity: Activity, index: number) => (
              <div key={activity.id} className="py-5 first:pt-0 last:pb-0">

                {/* ACTIVITY INFORMATION */}
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-sm font-bold text-[#B85C46]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <h4 className="app-text break-words font-semibold">
                        {activity.name}
                      </h4>

                      <p className="mt-1 text-sm font-medium text-[#B85C46]">
                        {formatCost(activity.cost, currency)}
                      </p>
                    </div>
                  </div>

                  {/* ACTIVITY CONTROLS */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Move ${activity.name} up`}
                      title="Move up"
                      disabled={index === 0}
                      onClick={() =>
                        dispatch(
                          activityReordered({
                            activityId: activity.id,
                            direction: "up",
                          })
                        )
                      }
                      className="app-border app-muted rounded-lg border p-2.5 transition hover:bg-[var(--surface-secondary)] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C46]"
                    >
                      <ArrowUp size={16} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      aria-label={`Move ${activity.name} down`}
                      title="Move down"
                      disabled={index === activities.length - 1}
                      onClick={() =>
                        dispatch(
                          activityReordered({
                            activityId: activity.id,
                            direction: "down",
                          })
                        )
                      }
                      className="app-border app-muted rounded-lg border p-2.5 transition hover:bg-[var(--surface-secondary)] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C46]"
                    >
                      <ArrowDown size={16} aria-hidden="true" />
                    </button>

                    <div className="app-border flex items-center gap-2 rounded-lg border px-2">
                      <MoveRight
                        size={15}
                        className="app-muted"
                        aria-hidden="true"
                      />

                      <select
                        aria-label={`Move ${activity.name} to another day`}
                        value={day.id}
                        onChange={(event) =>
                          dispatch(
                            activityMoved({
                              activityId: activity.id,
                              targetDayId: event.target.value,
                            })
                          )
                        }
                        className="app-input max-w-28 border-0 bg-transparent py-2.5 text-xs outline-none focus:ring-0"
                      >
                        {days.map((targetDay) => (
                          <option key={targetDay.id} value={targetDay.id}>
                            {targetDay.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${activity.name}`}
                      title="Remove activity"
                      onClick={() => dispatch(activityRemoved(activity.id))}
                      className="rounded-lg border border-[#F1DAD6] p-2.5 text-[#B85C46] transition hover:bg-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C46]"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* ACTIVITY NOTES */}
                <div className="ml-0 mt-5 sm:ml-[60px]">
                  <label
                    htmlFor={`notes-${activity.id}`}
                    className="app-muted mb-2 flex items-center gap-2 text-xs font-semibold"
                  >
                    <NotebookPen size={14} aria-hidden="true" />
                    Activity notes
                  </label>

                  <textarea
                    id={`notes-${activity.id}`}
                    value={activity.notes || ""}
                    onChange={(event) =>
                      dispatch(
                        activityNotesUpdated({
                          activityId: activity.id,
                          notes: event.target.value,
                        })
                      )
                    }
                    placeholder="Add your reminders or travel details..."
                    rows={2}
                    className="app-input w-full resize-y rounded-xl px-4 py-3 text-sm outline-none placeholder:text-[var(--text-secondary)] focus:border-[#B85C46] focus:ring-1 focus:ring-[#B85C46]"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
