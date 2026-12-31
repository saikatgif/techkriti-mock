"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";

interface Workshop {
  id: string;
  title: string;
  category: string;
  date: string;
  fee: number;
  seatsLeft: number;
  description: string;
}

const CATEGORY_STYLES: Record<string, string> = {
  "AI/ML": "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  Robotics: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  Web3: "border-violet-400/30 bg-violet-500/10 text-violet-300",
  Aerospace: "border-sky-400/30 bg-sky-500/10 text-sky-300",
  Cybersecurity: "border-amber-400/30 bg-amber-500/10 text-amber-300",
};

const CATEGORIES = [
  "All",
  "AI/ML",
  "Robotics",
  "Web3",
  "Aerospace",
  "Cybersecurity",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

interface RegistrationFormValues {
  fullName: string;
  email: string;
  rollNumber: string;
  phone: string;
}

type RegistrationFormErrors = Partial<Record<keyof RegistrationFormValues, string>>;

const INITIAL_FORM_VALUES: RegistrationFormValues = {
  fullName: "",
  email: "",
  rollNumber: "",
  phone: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegistrationForm(
  values: RegistrationFormValues,
): RegistrationFormErrors {
  const errors: RegistrationFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.rollNumber.trim()) {
    errors.rollNumber = "Roll number is required.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  }

  return errors;
}

const SKELETON_ITEMS = Array.from({ length: 6 }, (_, index) => index);

function WorkshopCardSkeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col justify-between rounded-2xl border border-white/10 bg-[#0b1020]/60 p-6">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="h-4 w-14 rounded bg-white/10" />
          <div className="h-6 w-20 rounded-full bg-white/10" />
        </div>

        <div className="mt-5 h-6 w-4/5 rounded bg-white/10" />
        <div className="mt-2 h-6 w-3/5 rounded bg-white/10" />

        <div className="mt-4 space-y-2">
          <div className="h-3.5 w-full rounded bg-white/[0.07]" />
          <div className="h-3.5 w-11/12 rounded bg-white/[0.07]" />
          <div className="h-3.5 w-2/3 rounded bg-white/[0.07]" />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
        <div className="space-y-1.5">
          <div className="h-3 w-10 rounded bg-white/[0.07]" />
          <div className="h-4 w-16 rounded bg-white/10" />
        </div>
        <div className="space-y-1.5">
          <div className="h-3 w-8 rounded bg-white/[0.07]" />
          <div className="h-4 w-12 rounded bg-white/10" />
        </div>
        <div className="space-y-1.5">
          <div className="h-3 w-12 rounded bg-white/[0.07]" />
          <div className="h-4 w-14 rounded bg-white/10" />
        </div>
      </div>
    </div>
  );
}

function RegistrationModal({
  workshop,
  onClose,
}: {
  workshop: Workshop;
  onClose: () => void;
}) {
  const [values, setValues] = useState<RegistrationFormValues>(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState<RegistrationFormErrors>({});
  const [submitted, setSubmitted] = useState<RegistrationFormValues | null>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    fullNameInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleFieldChange = (
    field: keyof RegistrationFormValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateRegistrationForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      rollNumber: values.rollNumber.trim(),
      phone: values.phone.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-modal-title"
        className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#0b1020] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
              {submitted ? "REGISTRATION // CONFIRMED" : `REGISTER // ${workshop.id}`}
            </p>
            <h2
              id="registration-modal-title"
              className="mt-2 text-xl font-semibold text-white sm:text-2xl"
            >
              {submitted ? "You're registered!" : workshop.title}
            </h2>
            {!submitted && (
              <p className="mt-1.5 font-mono text-xs text-slate-400">
                {workshop.category} · {workshop.date} · ₹
                {workshop.fee.toLocaleString("en-IN")}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              ×
            </span>
          </button>
        </div>

        {submitted ? (
          <div className="mt-6">
            <div
              role="status"
              className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-100"
            >
              <p className="font-medium text-emerald-300">
                Registration confirmed for {workshop.title}.
              </p>
              <p className="mt-1 text-emerald-100/80">
                A confirmation summary has been recorded for{" "}
                <span className="font-medium text-white">
                  {submitted.fullName}
                </span>{" "}
                ({submitted.email}).
              </p>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 font-mono text-xs sm:grid-cols-2">
              <div>
                <dt className="text-[10px] tracking-wider text-slate-500 uppercase">
                  Roll Number
                </dt>
                <dd className="mt-1 text-slate-200">{submitted.rollNumber}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-wider text-slate-500 uppercase">
                  Phone Number
                </dt>
                <dd className="mt-1 text-slate-200">{submitted.phone}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[10px] tracking-wider text-slate-500 uppercase">
                  Workshop Date
                </dt>
                <dd className="mt-1 text-slate-200">{workshop.date}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-5 py-3 text-sm font-medium text-cyan-100 transition hover:bg-cyan-500/30"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="reg-full-name"
                className="block font-mono text-xs tracking-wider text-slate-300 uppercase"
              >
                Full Name
              </label>
              <input
                ref={fullNameInputRef}
                id="reg-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="e.g. Aarav Sharma"
                value={values.fullName}
                onChange={(event) =>
                  handleFieldChange("fullName", event.target.value)
                }
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "reg-full-name-error" : undefined
                }
                className={`mt-1.5 w-full rounded-xl border bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition ${
                  errors.fullName
                    ? "border-rose-400/60 focus:border-rose-400"
                    : "border-white/15 focus:border-cyan-400/60"
                }`}
              />
              {errors.fullName && (
                <p
                  id="reg-full-name-error"
                  role="alert"
                  className="mt-1 text-xs text-rose-300"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block font-mono text-xs tracking-wider text-slate-300 uppercase"
              >
                IITK/College Email
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="e.g. aarav@iitk.ac.in"
                value={values.email}
                onChange={(event) =>
                  handleFieldChange("email", event.target.value)
                }
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "reg-email-error" : undefined}
                className={`mt-1.5 w-full rounded-xl border bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition ${
                  errors.email
                    ? "border-rose-400/60 focus:border-rose-400"
                    : "border-white/15 focus:border-cyan-400/60"
                }`}
              />
              {errors.email && (
                <p
                  id="reg-email-error"
                  role="alert"
                  className="mt-1 text-xs text-rose-300"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-roll-number"
                  className="block font-mono text-xs tracking-wider text-slate-300 uppercase"
                >
                  Roll Number
                </label>
                <input
                  id="reg-roll-number"
                  name="rollNumber"
                  type="text"
                  placeholder="e.g. 230001"
                  value={values.rollNumber}
                  onChange={(event) =>
                    handleFieldChange("rollNumber", event.target.value)
                  }
                  aria-invalid={Boolean(errors.rollNumber)}
                  aria-describedby={
                    errors.rollNumber ? "reg-roll-number-error" : undefined
                  }
                  className={`mt-1.5 w-full rounded-xl border bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition ${
                    errors.rollNumber
                      ? "border-rose-400/60 focus:border-rose-400"
                      : "border-white/15 focus:border-cyan-400/60"
                  }`}
                />
                {errors.rollNumber && (
                  <p
                    id="reg-roll-number-error"
                    role="alert"
                    className="mt-1 text-xs text-rose-300"
                  >
                    {errors.rollNumber}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-phone"
                  className="block font-mono text-xs tracking-wider text-slate-300 uppercase"
                >
                  Phone Number
                </label>
                <input
                  id="reg-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={values.phone}
                  onChange={(event) =>
                    handleFieldChange("phone", event.target.value)
                  }
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? "reg-phone-error" : undefined
                  }
                  className={`mt-1.5 w-full rounded-xl border bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition ${
                    errors.phone
                      ? "border-rose-400/60 focus:border-rose-400"
                      : "border-white/15 focus:border-cyan-400/60"
                  }`}
                />
                {errors.phone && (
                  <p
                    id="reg-phone-error"
                    role="alert"
                    className="mt-1 text-xs text-rose-300"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-5 py-2.5 text-sm font-medium text-cyan-100 transition hover:bg-cyan-500/30"
              >
                Submit Registration
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function WorkshopsPage() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(
    null,
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadWorkshops() {
      try {
        const response = await fetch("/api/workshops", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load workshops (HTTP ${response.status}).`);
        }

        const data: unknown = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Received an unexpected workshop data format.");
        }

        setWorkshops(data as Workshop[]);
        setError(null);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }

        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while loading workshops. Please try again.";
        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadWorkshops();

    return () => {
      controller.abort();
    };
  }, [reloadCount]);

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
  };

  const filteredWorkshops = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return workshops.filter((workshop) => {
      const matchesCategory =
        selectedCategory === "All" || workshop.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      return (
        workshop.title.toLowerCase().includes(query) ||
        workshop.description.toLowerCase().includes(query) ||
        workshop.category.toLowerCase().includes(query) ||
        workshop.id.toLowerCase().includes(query)
      );
    });
  }, [workshops, searchQuery, selectedCategory]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategory !== "All";

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs tracking-widest text-indigo-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            <span>{"// Workshops_Directory"}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Hands-On Workshops
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Deep-dive technical sessions led by industry engineers and
            researchers across AI/ML, Robotics, Web3, Aerospace, and
            Cybersecurity.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-medium text-slate-100 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 sm:self-auto"
        >
          <span>← Back to Home</span>
        </Link>
      </div>

      {/* Search & Category Filters */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="workshop-search" className="sr-only">
            Search workshops
          </label>
          <input
            id="workshop-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search workshops by title, topic, or ID..."
            className="w-full rounded-xl border border-white/15 bg-[#0b1020]/70 px-4 py-2.5 text-sm text-white placeholder-slate-400 backdrop-blur-md outline-none transition focus:border-cyan-400/60 focus:bg-[#0e152a]/85"
          />
        </div>

        <div
          role="group"
          aria-label="Filter workshops by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition ${
                  isActive
                    ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Bar */}
      <div className="mt-6 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs">
        <span className="text-slate-400">
          {isLoading
            ? "SYNCING // FETCHING_CATALOG"
            : error
              ? "STATUS // CONNECTION_ERROR"
              : hasActiveFilters
                ? `CATALOG_FILTERED // ${filteredWorkshops.length} OF ${workshops.length} WORKSHOPS`
                : `CATALOG_ONLINE // ${workshops.length} WORKSHOPS`}
        </span>
        {!isLoading && !error && (
          <span className="rounded bg-emerald-400/10 px-2 py-0.5 text-[10px] tracking-wider text-emerald-300 uppercase">
            Live
          </span>
        )}
      </div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div
          role="status"
          aria-busy="true"
          aria-label="Loading workshops"
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <span className="sr-only">Loading workshops...</span>
          {SKELETON_ITEMS.map((item) => (
            <WorkshopCardSkeleton key={item} />
          ))}
        </div>
      )}

      {/* Error State */}
      {!isLoading && error && (
        <div
          role="alert"
          className="mt-8 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 backdrop-blur-md sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs tracking-widest text-rose-300 uppercase">
                ERROR // FETCH_FAILED
              </p>
              <h2 className="mt-2 text-xl font-semibold text-white">
                Unable to load workshops
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-rose-100/80">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-rose-400/40 bg-rose-500/20 px-5 py-3 text-sm font-medium text-rose-100 transition hover:bg-rose-500/30"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Empty Filtered State */}
      {!isLoading && !error && filteredWorkshops.length === 0 && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b1020]/70 p-8 text-center backdrop-blur-md">
          <p className="font-mono text-xs tracking-widest text-slate-400 uppercase">
            SEARCH // NO_RESULTS
          </p>
          <h2 className="mt-2 text-lg font-semibold text-white">
            No matching workshops found
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Try adjusting your search query or selecting a different category.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/25"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Workshop Cards */}
      {!isLoading && !error && filteredWorkshops.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorkshops.map((workshop) => {
            const categoryClass =
              CATEGORY_STYLES[workshop.category] ??
              "border-indigo-400/30 bg-indigo-500/10 text-indigo-300";
            const lowSeats = workshop.seatsLeft <= 10;
            const isSoldOut = workshop.seatsLeft === 0;

            return (
              <article
                key={workshop.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0b1020]/70 p-6 backdrop-blur-md transition duration-300 hover:border-cyan-400/35 hover:bg-[#0e152a]/85"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-slate-400">
                      {workshop.id}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide ${categoryClass}`}
                    >
                      {workshop.category}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-cyan-200">
                    {workshop.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {workshop.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <dl className="grid grid-cols-3 gap-3 font-mono">
                    <div>
                      <dt className="text-[10px] tracking-wider text-slate-500 uppercase">
                        Date
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-slate-200">
                        {workshop.date}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[10px] tracking-wider text-slate-500 uppercase">
                        Fee
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-cyan-300">
                        ₹{workshop.fee.toLocaleString("en-IN")}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[10px] tracking-wider text-slate-500 uppercase">
                        Seats Left
                      </dt>
                      <dd
                        className={`mt-1 text-xs font-medium ${
                          isSoldOut
                            ? "text-rose-400"
                            : lowSeats
                              ? "text-amber-300"
                              : "text-emerald-300"
                        }`}
                      >
                        {isSoldOut ? "Sold Out" : `${workshop.seatsLeft} left`}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    disabled={isSoldOut}
                    onClick={() => setSelectedWorkshop(workshop)}
                    className={`mt-5 inline-flex w-full items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                      isSoldOut
                        ? "cursor-not-allowed border-white/10 bg-white/[0.03] text-slate-500"
                        : "cursor-pointer border-cyan-400/35 bg-cyan-500/15 text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-500/25 hover:text-white"
                    }`}
                  >
                    {isSoldOut ? "Sold Out" : "Register"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Registration Modal */}
      {selectedWorkshop && (
        <RegistrationModal
          key={selectedWorkshop.id}
          workshop={selectedWorkshop}
          onClose={() => setSelectedWorkshop(null)}
        />
      )}
    </section>
  );
}
