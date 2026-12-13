
import { useAppDispatch, useAppSelector } from "../app/hooks";

import {
  themeChanged,
  currencyChanged,
  selectTheme,
  selectCurrency,
  type Theme,
  type Currency,
} from "../features/preferences/preferencesSlice";

import { Moon, Sun, Check, Palette, Coins } from "lucide-react";

interface CurrencyOption {
  code: Currency;
  name: string;
  symbol: string;
  description: string;
}

const currencies: CurrencyOption[] = [
  {
    code: "RWF",
    name: "Rwandan Franc",
    symbol: "FRw",
    description: "Display amounts in Rwandan Francs",
  },
  {
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    description: "Display amounts in US Dollars",
  },
];

export default function PreferencesPage() {
  const dispatch = useAppDispatch();

  const theme = useAppSelector(selectTheme);
  const currency = useAppSelector(selectCurrency);

  const isDark = theme === "dark";

  const pageStyle =
    theme === "dark"
      ? "bg-[#171717] text-white"
      : "bg-[#F7F5F0] text-[#302B31]";

  const cardStyle =
    theme === "dark"
      ? "border-white/10 bg-[#242424]"
      : "border-[#E9E4DC] bg-white";

  const mutedStyle =
    theme === "dark"
      ? "text-white/60"
      : "text-[#77716D]";

  const handleThemeChange = (newTheme: Theme): void => {
    dispatch(themeChanged(newTheme));
  };

  const handleCurrencyChange = (newCurrency: Currency): void => {
    dispatch(currencyChanged(newCurrency));
  };

  return (
    <main className={`min-h-screen px-4 pb-16 pt-28 sm:px-8 lg:px-12 ${pageStyle}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#B85C46]">
            Personalize your experience
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your preferences
          </h1>

          <p className={`mt-3 max-w-2xl text-sm leading-6 sm:text-base ${mutedStyle}`}>
            Customize how Rwanda Explorer Trips looks and how your
            travel costs are displayed.
          </p>
        </div>

        <section className={`mb-6 rounded-2xl border p-6 shadow-sm ${cardStyle}`}>
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#B85C46]/10 p-3 text-[#B85C46]">
              <Palette size={22} />
            </div>

            <div>
              <h2 className="font-bold">Appearance</h2>
              <p className={`mt-1 text-sm ${mutedStyle}`}>
                Choose your preferred application theme.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleThemeChange("light")}
              aria-pressed={theme === "light"}
              className={`flex items-center justify-between rounded-xl border p-5 text-left transition focus:outline-none focus:ring-2 focus:ring-[#B85C46] ${
                theme === "light"
                  ? "border-[#B85C46] bg-[#B85C46]/5"
                  : isDark
                    ? "border-white/10 hover:border-white/30"
                    : "border-[#E9E4DC] hover:border-[#B85C46]/50"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-[#F7F5F0] p-3 text-[#B85C46]">
                  <Sun size={22} />
                </div>
                <div>
                  <p className="font-semibold">Light mode</p>
                  <p className={`mt-1 text-xs ${mutedStyle}`}>
                    Warm and bright appearance
                  </p>
                </div>
              </div>

              {theme === "light" && (
                <Check className="text-[#B85C46]" size={20} />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleThemeChange("dark")}
              aria-pressed={theme === "dark"}
              className={`flex items-center justify-between rounded-xl border p-5 text-left transition focus:outline-none focus:ring-2 focus:ring-[#B85C46] ${
                theme === "dark"
                  ? "border-[#B85C46] bg-[#B85C46]/10"
                  : isDark
                    ? "border-white/10 hover:border-white/30"
                    : "border-[#E9E4DC] hover:border-[#B85C46]/50"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-[#302B31] p-3 text-white">
                  <Moon size={22} />
                </div>
                <div>
                  <p className="font-semibold">Dark mode</p>
                  <p className={`mt-1 text-xs ${mutedStyle}`}>
                    A darker appearance
                  </p>
                </div>
              </div>

              {theme === "dark" && (
                <Check className="text-[#B85C46]" size={20} />
              )}
            </button>
          </div>
        </section>

        <section className={`rounded-2xl border p-6 shadow-sm ${cardStyle}`}>
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#B85C46]/10 p-3 text-[#B85C46]">
              <Coins size={22} />
            </div>

            <div>
              <h2 className="font-bold">Currency</h2>
              <p className={`mt-1 text-sm ${mutedStyle}`}>
                Choose how your travel budget is displayed.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {currencies.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => handleCurrencyChange(item.code)}
                aria-pressed={currency === item.code}
                className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-[#B85C46] ${
                  currency === item.code
                    ? "border-[#B85C46] bg-[#B85C46]/5"
                    : isDark
                      ? "border-white/10 hover:border-white/30"
                      : "border-[#E9E4DC] hover:border-[#B85C46]/50"
                }`}
              >
                <div>
                  <p className="font-semibold">
                    {item.code} · {item.name}
                  </p>
                  <p className={`mt-1 text-sm ${mutedStyle}`}>
                    {item.description}
                  </p>
                </div>

                {currency === item.code && (
                  <Check className="shrink-0 text-[#B85C46]" size={20} />
                )}
              </button>
            ))}
          </div>

          <p className={`mt-5 text-xs leading-5 ${mutedStyle}`}>
            Demo conversion rate: 1 USD = 1,400 RWF. This fixed rate
            is for demonstration purposes only.
          </p>
        </section>

        <p className={`mt-6 text-center text-xs ${mutedStyle}`}>
          Your selections are currently stored in application state.
          We'll add persistence in the next step.
        </p>
      </div>
    </main>
  );
}
