
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  MapPin,
  ShieldCheck,
  UserRound,
  AlertCircle,
  Compass,
} from "lucide-react";

import { useAuth } from "../context/useAuth";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import {
  selectAllActivities,
  selectAllDays,
} from "../features/itinerary/itinerarySlice";

import { selectTotalSpent } from "../features/budget/budgetSlice";
import {
  selectCurrency,
  type Currency,
} from "../features/preferences/preferencesSlice";

import {
  createBooking,
  selectBooking,
  selectBookingError,
  selectBookingStatus,
} from "../features/booking/bookingSlice";

import type { Traveller } from "../types/domain";

const USD_TO_RWF = 1400;

const formatCurrency = (
  amount: number,
  currency: Currency
): string => {
  const value =
    currency === "USD"
      ? (Number(amount) || 0) / USD_TO_RWF
      : Number(amount) || 0;

  return new Intl.NumberFormat(
    currency === "USD" ? "en-US" : "en-RW",
    {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "USD" ? 2 : 0,
    }
  ).format(value);
};

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const { user } = useAuth();

  const activities = useAppSelector(selectAllActivities);
  const days = useAppSelector(selectAllDays);
  const totalSpent = useAppSelector(selectTotalSpent);
  const currency = useAppSelector(selectCurrency);

  const bookingStatus = useAppSelector(selectBookingStatus);
  const booking = useAppSelector(selectBooking);
  const bookingError = useAppSelector(selectBookingError);

  const [step, setStep] = useState<1 | 2>(1);
  const [formError, setFormError] = useState("");

  const [traveller, setTraveller] = useState<Traveller>({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
  });

  const isSubmitting = bookingStatus === "submitting";
  const isEmpty = activities.length === 0;

  const handleChange = (
    field: keyof Traveller,
    value: string
  ): void => {
    setTraveller((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleContinue = (
    event: FormEvent<HTMLFormElement>
  ): void => {
    event.preventDefault();

    if (
      !traveller.name.trim() ||
      !traveller.email.trim() ||
      !traveller.phone.trim()
    ) {
      setFormError("Please complete all traveller details.");
      return;
    }

    setFormError("");
    setStep(2);
  };

  const handleConfirmBooking = (): void => {
    if (isSubmitting || isEmpty) return;

    dispatch(
      createBooking({
        traveller: {
          name: traveller.name.trim(),
          email: traveller.email.trim(),
          phone: traveller.phone.trim(),
        },
        activities,
        days,
        totalCost: totalSpent,
        currency: "RWF",
        createdAt: new Date().toISOString(),
      })
    );
  };

  // Successful booking
  if (bookingStatus === "succeeded" && booking) {
    return (
      <main className="app-page relative ml-0 box-border min-h-screen w-full min-w-0 overflow-x-hidden px-4 pb-12 pt-36 sm:px-8 sm:pt-40 lg:px-12 xl:px-16">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-center py-8">
          <section className="app-card w-full rounded-3xl px-6 py-12 text-center shadow-sm sm:px-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EEF4EA] dark:bg-[#263526]">
              <CheckCircle2 size={42} className="text-[#54804E] dark:text-[#91C58A]" />
            </div>

            <p className="mt-7 text-xs font-bold tracking-[0.2em] text-[var(--accent)]">
              BOOKING CONFIRMED
            </p>

            <h1 className="app-text mt-4 text-3xl font-bold sm:text-4xl">
              Your Rwanda adventure awaits!
            </h1>

            <p className="app-muted mx-auto mt-4 max-w-xl leading-7">
              Thank you for choosing Rwanda Explorer Trips.
              Your booking has been submitted successfully.
            </p>

            <div className="app-surface-secondary mx-auto mt-9 max-w-lg rounded-2xl p-6 text-left">
              <p className="app-muted text-sm">
                Booking reference
              </p>

              <p className="mt-2 break-all text-2xl font-bold text-[var(--accent)]">
                {booking.bookingReference}
              </p>

              <div className="app-border mt-6 grid gap-5 border-t pt-5 sm:grid-cols-2">
                <div>
                  <p className="app-muted text-xs">
                    Traveller
                  </p>
                  <p className="app-text mt-1 font-semibold">
                    {booking.booking?.traveller?.name || traveller.name}
                  </p>
                </div>

                <div>
                  <p className="app-muted text-xs">
                    Total trip cost
                  </p>
                  <p className="app-text mt-1 font-bold">
                    {formatCurrency(
                      booking.booking?.totalCost ?? totalSpent,
                      currency
                    )}
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-7 py-3.5 font-semibold text-white transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
            >
              Back to homepage
              <ArrowRight size={18} />
            </Link>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="app-page relative ml-0 box-border min-h-screen w-full min-w-0 max-w-none overflow-x-hidden px-4 pb-12 pt-36 sm:px-8 sm:pt-40 lg:px-12 xl:px-16">
      <div className="mx-auto w-full max-w-[1440px]">

        {/* Page heading */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[var(--accent)]">
              <Compass size={16} />
              RWANDA EXPLORER TRIPS
            </div>

            <h1 className="app-text mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Complete your booking
            </h1>

            <p className="app-muted mt-3 text-sm leading-6 sm:text-base">
              One more step before your Rwanda adventure begins.
            </p>
          </div>

          <Link
            to="/itinerary"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <ArrowLeft size={17} />
            Back to itinerary
          </Link>
        </div>

        {/* Empty itinerary */}
        {isEmpty ? (
          <section className="app-card flex min-h-[340px] flex-col items-center justify-center rounded-3xl px-6 py-12 text-center shadow-sm sm:min-h-[400px]">
            <div className="app-surface-secondary flex h-16 w-16 items-center justify-center rounded-full">
              <MapPin size={32} className="text-[var(--accent)]" />
            </div>

            <h2 className="app-text mt-6 text-2xl font-bold">
              Your itinerary is empty
            </h2>

            <p className="app-muted mt-3 max-w-md text-sm leading-6">
              You haven't added any destinations yet.
              Explore Rwanda and add places to your itinerary before booking.
            </p>

            <Link
              to="/destinations"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-7 py-3.5 font-semibold text-white transition hover:bg-[var(--accent-hover)]"
            >
              Explore destinations
              <ArrowRight size={18} />
            </Link>
          </section>
        ) : (
          <>
            {/* Progress steps */}
            <div className="mb-8 grid grid-cols-2 gap-3 sm:gap-5">
              {[1, 2].map((number) => (
                <div
                  key={number}
                  className={`rounded-2xl border p-4 sm:p-5 ${
                    step === number
                      ? "border-[var(--accent)] app-card shadow-sm"
                      : "app-border app-surface-secondary"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                        step === number
                          ? "bg-[var(--accent)] text-white"
                          : "app-surface-secondary app-muted"
                      }`}
                    >
                      0{number}
                    </div>

                    <div>
                      <p className="app-muted text-xs">
                        STEP {number === 1 ? "ONE" : "TWO"}
                      </p>
                      <p className="app-text mt-1 text-sm font-bold">
                        {number === 1
                          ? "Traveller details"
                          : "Review and confirm"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkout content */}
            <div className="grid w-full min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.85fr)]">

              {/* Traveller details and review */}
              <section className="app-card min-w-0 rounded-3xl p-5 shadow-sm sm:p-8">
                {step === 1 ? (
                  <form onSubmit={handleContinue}>
                    <div className="mb-8 flex items-center gap-4">
                      <div className="app-surface-secondary flex h-12 w-12 items-center justify-center rounded-2xl">
                        <UserRound size={23} className="text-[var(--accent)]" />
                      </div>

                      <div>
                        <h2 className="app-text text-xl font-bold">
                          Traveller information
                        </h2>
                        <p className="app-muted mt-1 text-sm">
                          Enter the details of the main traveller.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="name"
                          className="app-text mb-2 block text-sm font-semibold"
                        >
                          Full name
                        </label>

                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={traveller.name}
                          onChange={(event: ChangeEvent<HTMLInputElement>) =>
                            handleChange("name", event.currentTarget.value)
                          }
                          placeholder="Enter your full name"
                          autoComplete="name"
                          required
                          className="app-input w-full rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="app-text mb-2 block text-sm font-semibold"
                        >
                          Email address
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={traveller.email}
                          onChange={(event: ChangeEvent<HTMLInputElement>) =>
                            handleChange("email", event.currentTarget.value)
                          }
                          placeholder="example@email.com"
                          autoComplete="email"
                          required
                          className="app-input w-full rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="app-text mb-2 block text-sm font-semibold"
                        >
                          Phone number
                        </label>

                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={traveller.phone}
                          onChange={(event: ChangeEvent<HTMLInputElement>) =>
                            handleChange("phone", event.currentTarget.value)
                          }
                          placeholder="+250 7XX XXX XXX"
                          autoComplete="tel"
                          required
                          className="app-input w-full rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10"
                        />
                      </div>
                    </div>

                    {formError && (
                      <p className="mt-4 text-sm text-red-600 dark:text-red-400" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="app-border mt-9 flex justify-end border-t pt-6">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-7 py-3.5 font-semibold text-white transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 sm:w-auto"
                      >
                        Continue to review
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </form>
                ) : (
                  <div>
                    <div className="mb-7 flex items-center gap-4">
                      <div className="app-surface-secondary flex h-12 w-12 items-center justify-center rounded-2xl">
                        <ShieldCheck size={23} className="text-[var(--accent)]" />
                      </div>

                      <div>
                        <h2 className="app-text text-xl font-bold">
                          Review your booking
                        </h2>
                        <p className="app-muted mt-1 text-sm">
                          Make sure your information is correct.
                        </p>
                      </div>
                    </div>

                    <div className="app-surface-secondary rounded-2xl p-5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="app-text font-bold">
                          Traveller details
                        </h3>

                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-sm font-semibold text-[var(--accent)] hover:underline"
                        >
                          Edit
                        </button>
                      </div>

                      <p className="app-text mt-4 text-sm font-semibold">
                        {traveller.name}
                      </p>
                      <p className="app-muted mt-1 text-sm">
                        {traveller.email}
                      </p>
                      <p className="app-muted mt-1 text-sm">
                        {traveller.phone}
                      </p>
                    </div>

                    <div className="mt-7">
                      <h3 className="app-text font-bold">
                        Selected activities
                      </h3>

                      <div className="mt-4 space-y-3">
                        {activities.map((activity) => (
                          <div
                            key={activity.id}
                            className="app-border flex items-center justify-between gap-4 border-b pb-3"
                          >
                            <p className="app-text min-w-0 text-sm font-medium">
                              {activity.name}
                            </p>

                            <p className="app-text shrink-0 text-sm font-semibold">
                              {formatCurrency(activity.cost, currency)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {bookingStatus === "failed" && (
                      <div
                        className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
                        role="alert"
                        aria-live="polite"
                      >
                        <AlertCircle size={20} className="shrink-0" />
                        <p>
                          {bookingError || "Booking failed. Please try again."}
                        </p>
                      </div>
                    )}

                    <div className="app-border mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row">
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => setStep(1)}
                        className="app-border app-text inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-5 py-3.5 font-semibold transition hover:bg-[var(--surface-secondary)] disabled:opacity-50"
                      >
                        <ArrowLeft size={18} />
                        Back
                      </button>

                      <button
                        type="button"
                        onClick={handleConfirmBooking}
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3.5 font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <>
                            <LoaderCircle size={18} className="animate-spin" />
                            Confirming...
                          </>
                        ) : (
                          <>
                            Confirm booking
                            <CheckCircle2 size={18} />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div className="app-border app-muted mt-7 flex items-center gap-2 border-t pt-5 text-xs">
                  <ShieldCheck size={16} className="text-[var(--accent)]" />
                  Your booking is processed securely in demo mode.
                </div>
              </section>

              {/* Trip summary */}
              <aside className="app-card min-w-0 rounded-3xl p-5 shadow-sm sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="app-text text-lg font-bold">
                    Your trip summary
                  </h2>

                  <span className="app-surface-secondary rounded-full px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    {activities.length} activities
                  </span>
                </div>

                <div className="mt-7 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="app-surface-secondary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <MapPin size={21} className="text-[var(--accent)]" />
                    </div>

                    <div>
                      <p className="app-text text-sm font-semibold">
                        Selected destinations
                      </p>
                      <p className="app-muted mt-1 text-xs">
                        Places in your itinerary
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="app-surface-secondary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <CalendarDays size={21} className="text-[var(--accent)]" />
                    </div>

                    <div>
                      <p className="app-text text-sm font-semibold">
                        Planned itinerary
                      </p>
                      <p className="app-muted mt-1 text-xs">
                        {days.length} itinerary days
                      </p>
                    </div>
                  </div>
                </div>

                <div className="app-border my-7 border-t" />

                <div className="space-y-3">
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="app-muted">Activities</span>
                    <span className="app-text font-semibold">
                      {activities.length}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="app-muted">Estimated cost</span>
                    <span className="app-text font-semibold">
                      {formatCurrency(totalSpent, currency)}
                    </span>
                  </div>
                </div>

                <div className="app-surface-secondary mt-6 rounded-2xl p-5">
                  <p className="app-muted text-sm">
                    Total estimated trip cost
                  </p>

                  <p className="mt-2 break-words text-2xl font-bold text-[var(--accent)] sm:text-3xl">
                    {formatCurrency(totalSpent, currency)}
                  </p>
                </div>

                <Link
                  to="/itinerary"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  Review my itinerary
                  <ArrowRight size={16} />
                </Link>
              </aside>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
