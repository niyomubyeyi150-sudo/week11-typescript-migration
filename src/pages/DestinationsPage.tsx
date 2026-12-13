
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  useAppDispatch,
  useAppSelector,
} from "../app/hooks";

import type { Currency } from "../features/preferences/preferencesSlice";
import type { Destination } from "../schemas/destinationSchema";

import {
  Search,
  MapPin,
  CalendarDays,
  ArrowRight,
  RefreshCw,
  Compass,
  SlidersHorizontal,
  Check,
  Plus,
  Wallet,
} from "lucide-react";

import { useDestinations } from "../hooks/useDestinations";

import {
  activityAdded,
  selectAllActivities,
} from "../features/itinerary/itinerarySlice";

import {
  selectTheme,
  selectCurrency,
} from "../features/preferences/preferencesSlice";

const USD_TO_RWF = 1400;

// Format destination costs according to the selected currency.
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

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");

  const dispatch = useAppDispatch();

  // Read application preferences and itinerary through typed selectors.
  const activities = useAppSelector(selectAllActivities);
  const theme = useAppSelector(selectTheme);
  const currency = useAppSelector(selectCurrency);

  // Destination data stays in TanStack Query, not Redux.
  const {
    data: destinations = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useDestinations();

  // Filters are stored in the URL.
  const selectedRegion = searchParams.get("region") || "";
  const selectedType = searchParams.get("type") || "";

  // Keep other URL parameters when updating one filter.
  function updateUrlFilter(key: string, value: string): void {
    const updatedParams = new URLSearchParams(searchParams);

    if (value) {
      updatedParams.set(key, value);
    } else {
      updatedParams.delete(key);
    }

    setSearchParams(updatedParams, { replace: true });
  }

  // Search and filter destinations safely.
  const filteredDestinations = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return destinations.filter((destination) => {
      const name = String(destination.name || "");
      const description = String(destination.description || "");

      const matchesSearch =
        name.toLowerCase().includes(normalizedSearch) ||
        description.toLowerCase().includes(normalizedSearch);

      const matchesRegion =
        !selectedRegion || destination.region === selectedRegion;

      const matchesType =
        !selectedType || destination.type === selectedType;

      return matchesSearch && matchesRegion && matchesType;
    });
  }, [destinations, searchTerm, selectedRegion, selectedType]);

  // Build filter options from fetched destination data.
  const regions = useMemo(
    () =>
      [
        ...new Set(
          destinations
            .map((destination) => destination.region)
            .filter(Boolean)
        ),
      ].sort(),
    [destinations]
  );

  const types = useMemo(
    () =>
      [
        ...new Set(
          destinations
            .map((destination) => destination.type)
            .filter(Boolean)
        ),
      ].sort(),
    [destinations]
  );

  // A Set makes checking whether a destination was added efficient.
  const addedDestinationIds = useMemo(
    () =>
      new Set(
        activities.map((activity) => activity.destinationId)
      ),
    [activities]
  );

  // Add a destination to the itinerary.
  function handleAddToItinerary(destination: Destination): void {
    if (
      !destination.id ||
      addedDestinationIds.has(destination.id)
    ) {
      return;
    }

    dispatch(
      activityAdded({
        destinationId: destination.id,
        name: destination.name || "Untitled destination",
        dayId: "day-1",
        cost: Number(destination.estimatedCost) || 0,
      })
    );
  }

  // Clear search and URL filters.
  function resetFilters(): void {
    setSearchTerm("");
    setSearchParams({}, { replace: true });
  }

  return (
    <main
      data-theme={theme}
      className="app-page min-h-screen pb-20 pt-28"
    >
      {/* PAGE INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#B85C46]">
              <Compass size={18} aria-hidden="true" />
              EXPLORE RWANDA
            </div>

            <h1 className="app-text max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
              Find a place that inspires your next journey.
            </h1>

            <p className="app-muted mt-6 max-w-2xl text-sm leading-7 md:text-base">
              Discover Rwanda&apos;s remarkable destinations, from vibrant
              city experiences to peaceful lakes, forests, and wildlife.
              Choose the places you want to experience and add them to
              your itinerary.
            </p>
          </div>

          <div className="border-l-2 border-[#B85C46] pl-5">
            <p className="app-text text-3xl font-semibold">
              {destinations.length.toString().padStart(2, "0")}
            </p>

            <p className="app-muted mt-1 text-xs tracking-wide">
              DESTINATIONS TO EXPLORE
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH AND FILTERS */}
      <section className="mx-auto mt-14 max-w-7xl px-6 md:px-12">
        <div className="app-card p-5 md:p-7">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal
              size={18}
              className="text-[#B85C46]"
              aria-hidden="true"
            />

            <h2 className="app-text text-sm font-semibold">
              Find your destination
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr_auto]">
            {/* SEARCH */}
            <div className="relative">
              <Search
                size={18}
                aria-hidden="true"
                className="app-muted absolute left-4 top-1/2 -translate-y-1/2"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search destinations..."
                aria-label="Search destinations"
                className="app-input w-full py-3.5 pl-11 pr-4 text-sm outline-none focus:border-[#B85C46]"
              />
            </div>

            {/* REGION FILTER */}
            <select
              value={selectedRegion}
              onChange={(event) =>
                updateUrlFilter("region", event.target.value)
              }
              aria-label="Filter destinations by region"
              className="app-input w-full px-4 py-3.5 text-sm outline-none focus:border-[#B85C46]"
            >
              <option value="">All regions</option>

              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>

            {/* EXPERIENCE TYPE FILTER */}
            <select
              value={selectedType}
              onChange={(event) =>
                updateUrlFilter("type", event.target.value)
              }
              aria-label="Filter destinations by experience type"
              className="app-input w-full px-4 py-3.5 text-sm outline-none focus:border-[#B85C46]"
            >
              <option value="">All experiences</option>

              {types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            {/* CLEAR FILTERS */}
            <button
              type="button"
              onClick={resetFilters}
              className="app-border app-muted border px-5 py-3.5 text-sm font-semibold transition hover:border-[#B85C46] hover:text-[#B85C46]"
            >
              Clear filters
            </button>
          </div>

          <div className="app-border mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
            <p
              className="app-muted text-xs"
              aria-live="polite"
              aria-atomic="true"
            >
              Showing{" "}
              <span className="app-text font-semibold">
                {filteredDestinations.length}
              </span>{" "}
              of {destinations.length} destinations
            </p>

            {isFetching && !isLoading && (
              <span className="text-xs text-[#B85C46]" role="status">
                Updating results...
              </span>
            )}
          </div>
        </div>
      </section>

      {/* LOADING STATE */}
      {isLoading && (
        <section
          className="mx-auto mt-10 grid max-w-7xl gap-6 px-6 sm:grid-cols-2 md:px-12 lg:grid-cols-3"
          aria-label="Loading destinations"
          aria-busy="true"
          role="status"
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="app-card animate-pulse overflow-hidden"
            >
              <div className="app-surface-secondary h-56" />

              <div className="space-y-4 p-6">
                <div className="app-surface-secondary h-3 w-1/3" />
                <div className="app-surface-secondary h-6 w-3/4" />
                <div className="app-surface-secondary h-3 w-full" />
                <div className="app-surface-secondary h-3 w-2/3" />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ERROR STATE */}
      {isError && !isLoading && (
        <section className="mx-auto mt-12 max-w-2xl px-6">
          <div className="app-card px-7 py-12 text-center">
            <RefreshCw
              size={30}
              className="mx-auto text-[#B85C46]"
              aria-hidden="true"
            />

            <h2 className="app-text mt-5 text-xl font-semibold">
              We couldn&apos;t load the destinations.
            </h2>

            <p className="app-muted mt-3 text-sm leading-6">
              {error?.message ||
                "Something went wrong. Please try again."}
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="mt-7 inline-flex items-center gap-2 bg-[#B85C46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#984833]"
            >
              <RefreshCw size={16} aria-hidden="true" />
              Try again
            </button>
          </div>
        </section>
      )}

      {/* DESTINATION CARDS */}
      {!isLoading && !isError && (
        <section className="mx-auto mt-10 max-w-7xl px-6 md:px-12">
          {filteredDestinations.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDestinations.map((destination) => {
                const added = addedDestinationIds.has(destination.id);

                return (
                  <article
                    key={destination.id}
                    className="app-card group overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* DESTINATION IMAGE */}
                    <div className="app-surface-secondary relative h-60 overflow-hidden">
                      {destination.image ? (
                        <img
                          src={destination.image}
                          alt={destination.name || "Rwanda destination"}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="app-muted flex h-full items-center justify-center">
                          <Compass size={36} aria-hidden="true" />
                          <span className="sr-only">
                            No destination image available
                          </span>
                        </div>
                      )}

                      <span className="absolute left-4 top-4 bg-[#302B31]/85 px-4 py-2 text-xs font-semibold text-white">
                        {destination.type || "Experience"}
                      </span>

                      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-medium text-white">
                        <MapPin size={15} aria-hidden="true" />
                        {destination.region || "Rwanda"}
                      </div>
                    </div>

                    {/* DESTINATION INFORMATION */}
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="app-text text-xl font-semibold leading-snug">
                          {destination.name || "Untitled destination"}
                        </h2>

                        <ArrowRight
                          size={19}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[#B85C46] transition group-hover:translate-x-1"
                        />
                      </div>

                      <p className="app-muted mt-4 min-h-20 text-sm leading-7">
                        {destination.description ||
                          "Discover this destination in Rwanda."}
                      </p>

                      {/* COST AND BEST TIME */}
                      <div className="app-border mt-6 space-y-4 border-t pt-5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="app-muted flex items-center gap-2 text-xs">
                            <Wallet size={15} aria-hidden="true" />
                            Estimated cost
                          </div>

                          <span className="app-text text-sm font-semibold">
                            {formatCost(
                              destination.estimatedCost,
                              currency
                            )}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <div className="app-muted flex items-center gap-2 text-xs">
                            <CalendarDays
                              size={15}
                              aria-hidden="true"
                            />
                            Best time
                          </div>

                          <span className="app-text text-xs font-medium">
                            {destination.bestTime || "Any time"}
                          </span>
                        </div>
                      </div>

                      {/* ADD TO ITINERARY */}
                      <button
                        type="button"
                        onClick={() => handleAddToItinerary(destination)}
                        disabled={added}
                        aria-label={
                          added
                            ? `${destination.name} has been added to Day 1`
                            : `Add ${destination.name} to your itinerary`
                        }
                        className={`mt-6 flex w-full items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C46] ${
                          added
                            ? "app-surface-secondary app-muted cursor-not-allowed"
                            : "bg-[#B85C46] text-white hover:bg-[#984833]"
                        }`}
                      >
                        {added ? (
                          <>
                            <Check size={17} aria-hidden="true" />
                            Added to Day 1
                          </>
                        ) : (
                          <>
                            <Plus size={17} aria-hidden="true" />
                            Add to itinerary
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* EMPTY SEARCH RESULTS */
            <div className="app-card px-6 py-16 text-center">
              <Search
                size={30}
                className="mx-auto text-[#B85C46]"
                aria-hidden="true"
              />

              <h2 className="app-text mt-5 text-xl font-semibold">
                No destinations found
              </h2>

              <p className="app-muted mt-3 text-sm">
                Try another search or change your filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 text-sm font-semibold text-[#B85C46] hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
