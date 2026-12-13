
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Mountain,
  Heart,
  Globe2,
  Mail,
  Send,
  CalendarDays,
  Wallet,
  CreditCard,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface HeroSlide {
  image: string;
  location: string;
  title: string;
  description: string;
}

interface Feature {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  linkText: string;
}

const heroSlides: HeroSlide[] = [
  {
    image:
      "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=1800",
    location: "Kigali, Rwanda",
    title: "Discover the beauty of Rwanda.",
    description:
      "From vibrant city life to breathtaking landscapes, discover a destination that stays with you.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1800",
    location: "Rwanda's wilderness",
    title: "Find your next adventure.",
    description:
      "Explore remarkable landscapes, encounter wildlife, and experience the extraordinary.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1800",
    location: "Nyungwe Forest",
    title: "Reconnect with nature.",
    description:
      "Slow down, explore the forests, and experience Rwanda from a different perspective.",
  },
];

const features: Feature[] = [
  {
    number: "01",
    icon: Compass,
    title: "Discover destinations",
    description:
      "Explore places across Rwanda, discover their highlights, and find experiences that match your interests.",
    link: "/destinations",
    linkText: "Explore destinations",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Build your itinerary",
    description:
      "Organise your activities into travel days, add notes, and shape a journey that works for you.",
    link: "/itinerary",
    linkText: "Plan your journey",
  },
  {
    number: "03",
    icon: Wallet,
    title: "Manage your budget",
    description:
      "Estimate activity costs, track your spending, and keep your travel plans within budget.",
    link: "/budget",
    linkText: "Plan your budget",
  },
  {
    number: "04",
    icon: CreditCard,
    title: "Complete your booking",
    description:
      "Review your trip details, provide traveller information, and confirm your booking.",
    link: "/checkout",
    linkText: "Continue to booking",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[activeSlide];

  function handleContactSubmit(
    event: FormEvent<HTMLFormElement>
  ): void {
    event.preventDefault();
    setMessageSent(true);
    event.currentTarget.reset();
  }

  return (
    <main className="app-page">
      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#302B31]"
      >
        {heroSlides.map((item, index) => (
          <div
            key={item.location}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              activeSlide === index ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-hidden="true"
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-12">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3 text-sm font-medium tracking-[0.2em] text-white/80">
              <span className="h-px w-10 bg-[#E4A88D]" />
              RWANDA EXPLORER TRIPS
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-tight text-white md:text-7xl">
              {slide?.title}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
              {slide?.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/destinations"
                className="inline-flex items-center gap-3 bg-[#B85C46] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#984833]"
              >
                Start exploring
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <a
                href="#about"
                className="inline-flex items-center gap-3 border border-white/60 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#302B31]"
              >
                Our story
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-20 flex items-center justify-between border-t border-white/30 pt-6">
            <div className="flex items-center gap-3 text-sm text-white/80">
              <MapPin size={17} className="text-[#E4A88D]" />
              {slide?.location}
            </div>

            <div className="flex items-center gap-3">
              {heroSlides.map((item, index) => (
                <button
                  key={item.location}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-pressed={activeSlide === index}
                  className={`h-1.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    activeSlide === index
                      ? "w-10 bg-[#E4A88D]"
                      : "w-5 bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="app-page mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:px-12 md:py-32">
        <div>
          <p className="mb-5 text-xs font-bold tracking-[0.22em] text-[#B85C46]">
            YOUR RWANDA JOURNEY
          </p>

          <h2 className="app-text max-w-xl text-4xl font-semibold leading-tight md:text-5xl">
            More than a destination. A journey worth planning.
          </h2>
        </div>

        <div className="flex flex-col justify-end">
          <p className="app-muted text-base leading-8">
            Rwanda Explorer Trips helps you turn travel inspiration into a
            well-organised journey. Discover places, organise activities,
            manage your spending, and prepare your booking in one place.
          </p>

          <Link
            to="/destinations"
            className="mt-7 inline-flex w-fit items-center gap-3 border-b border-[#B85C46] pb-2 text-sm font-semibold text-[#B85C46] transition hover:gap-5"
          >
            Discover Rwanda
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="destinations"
        className="app-surface px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold tracking-[0.22em] text-[#B85C46]">
                PLAN WITH PURPOSE
              </p>

              <h2 className="app-text max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">
                Everything you need for your next adventure.
              </h2>
            </div>

            <p className="app-muted max-w-sm text-sm leading-7">
              From the first destination you discover to the final booking,
              plan your journey step by step.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden border border-[var(--border-color)] bg-[var(--border-color)] md:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.number}
                  className="app-card group border-0 p-8 transition hover:bg-[var(--surface-secondary)] md:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#B85C46]">
                      {feature.number}
                    </span>

                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-[#B85C46]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="app-text mt-12 text-2xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="app-muted mt-4 max-w-md text-sm leading-7">
                    {feature.description}
                  </p>

                  <Link
                    to={feature.link}
                    className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#B85C46] transition group-hover:gap-5"
                  >
                    {feature.linkText}
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="app-page mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 md:px-12 md:py-32"
      >
        <div className="relative min-h-[380px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200"
            alt="Beautiful natural landscape"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-5 text-xs font-bold tracking-[0.22em] text-[#B85C46]">
            ABOUT THE EXPERIENCE
          </p>

          <h2 className="app-text text-4xl font-semibold leading-tight md:text-5xl">
            Travel planning made more personal.
          </h2>

          <p className="app-muted mt-7 text-base leading-8">
            Every traveller has a different idea of a perfect journey. Rwanda
            Explorer Trips brings the essential planning tools together so
            you can make decisions at your own pace and build a trip that
            reflects your interests.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-6">
            <div>
              <Mountain
                className="text-[#B85C46]"
                size={25}
                aria-hidden="true"
              />
              <h3 className="app-text mt-4 font-semibold">Discover</h3>
              <p className="app-muted mt-2 text-sm leading-6">
                Find remarkable places and experiences.
              </p>
            </div>

            <div>
              <Heart
                className="text-[#B85C46]"
                size={25}
                aria-hidden="true"
              />
              <h3 className="app-text mt-4 font-semibold">Personalise</h3>
              <p className="app-muted mt-2 text-sm leading-6">
                Organise a journey that feels like yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section
        id="vision"
        className="bg-[#302B31] px-6 py-24 text-white md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-5xl text-center">
          <Globe2
            size={34}
            className="mx-auto text-[#E4A88D]"
            aria-hidden="true"
          />

          <p className="mt-7 text-xs font-bold tracking-[0.22em] text-[#E4A88D]">
            OUR VISION
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">
            Making it easier to experience the heart of Rwanda.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/65">
            We envision a simpler way to explore Rwanda: one where discovering
            destinations, planning activities, and managing travel decisions
            feels connected, accessible, and enjoyable.
          </p>

          <Link
            to="/destinations"
            className="mt-10 inline-flex items-center gap-3 bg-[#B85C46] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#984833]"
          >
            Begin your journey
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="app-page px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.22em] text-[#B85C46]">
              GET IN TOUCH
            </p>

            <h2 className="app-text max-w-lg text-4xl font-semibold leading-tight md:text-5xl">
              Have a question about your journey?
            </h2>

            <p className="app-muted mt-6 max-w-md text-sm leading-7">
              Send us a message. We&apos;d love to hear about your travel plans
              and help you get started.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-[var(--accent-soft)] text-[#B85C46]">
                <Mail size={21} aria-hidden="true" />
              </div>

              <div>
                <p className="app-muted text-xs">Our platform</p>
                <p className="app-text mt-1 text-sm font-semibold">
                  Rwanda Explorer Trips
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="app-card p-7 md:p-10"
          >
            <label
              className="app-text mb-2 block text-sm font-semibold"
              htmlFor="name"
            >
              Your name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="app-input mb-6 w-full px-4 py-3 outline-none focus:border-[#B85C46]"
              placeholder="Enter your name"
            />

            <label
              className="app-text mb-2 block text-sm font-semibold"
              htmlFor="email"
            >
              Email address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="app-input mb-6 w-full px-4 py-3 outline-none focus:border-[#B85C46]"
              placeholder="Enter your email"
            />

            <label
              className="app-text mb-2 block text-sm font-semibold"
              htmlFor="message"
            >
              Your message
            </label>

            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="app-input mb-6 w-full resize-none px-4 py-3 outline-none focus:border-[#B85C46]"
              placeholder="How can we help?"
            />

            <button
              type="submit"
              className="inline-flex items-center gap-3 bg-[#B85C46] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#984833] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C46]"
            >
              Send message
              <Send size={17} aria-hidden="true" />
            </button>

            {messageSent && (
              <p
                className="app-muted mt-4 text-sm"
                role="status"
                aria-live="polite"
              >
                Thank you! Your message has been received in this demo.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#252126] px-6 py-12 text-white md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <Compass
                size={25}
                className="text-[#E4A88D]"
                aria-hidden="true"
              />
              <span className="text-lg font-semibold">
                Rwanda Explorer Trips
              </span>
            </div>

            <p className="mt-3 text-sm text-white/50">
              Discover. Plan. Experience Rwanda.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/65"
          >
            <Link to="/destinations" className="hover:text-white">
              Destinations
            </Link>
            <Link to="/itinerary" className="hover:text-white">
              Itinerary
            </Link>
            <Link to="/budget" className="hover:text-white">
              Budget
            </Link>
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} Rwanda Explorer Trips. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
