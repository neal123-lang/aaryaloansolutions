import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, CalendarDays, Clock3 } from "lucide-react";
import { getPublishedPosts } from "@/lib/notion";

export const metadata: Metadata = {
  title: "Financial Guides & Loan Resources",
  description:
    "Explore practical guides on personal loans, home loans, business finance, loan eligibility, documentation and responsible borrowing from Aarya Loans Solution.",
  alternates: {
    canonical: "/resources",
  },
};

export const revalidate = 300;

function formatDate(date: string) {
  if (!date) return "Financial guide";

  const parsed = new Date(`${date.slice(0, 10)}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return "Financial guide";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// export default async function ResourcesPage() {
//   const posts = await getPublishedPosts();
//   const featured = posts[0];
//   const remaining = posts.slice(1);

export default async function ResourcesPage() {
  type Posts = Awaited<ReturnType<typeof getPublishedPosts>>;

  let posts: Posts = [];

  try {
    posts = await getPublishedPosts();
  } catch (error) {
    console.error("Failed to fetch published Notion posts:", error);
  }

  const featured = posts[0];
  const remaining = posts.slice(1);

  return (
    <main className="min-h-screen bg-[#f6f8fc] text-[#10233f]">
      <section className="relative overflow-hidden bg-[#07182d] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(30,100,220,0.30),transparent_34%),radial-gradient(circle_at_10%_100%,rgba(241,89,44,0.13),transparent_28%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:48px_48px]" />

        <div className="relative mx-auto container px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
              <BookOpen size={15} />
              Aarya Loans Knowledge Centre
            </span>

            <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Make informed
              <span className="block text-blue-300">financial decisions.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore straightforward guides to loan options, eligibility,
              documentation and borrowing considerations before taking your next
              financial step.
            </p>

            <div className="mt-9 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/15 px-4 py-2">
                Loan education
              </span>
              <span className="rounded-full border border-white/15 px-4 py-2">
                Eligibility guides
              </span>
              <span className="rounded-full border border-white/15 px-4 py-2">
                Financial planning
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto container px-5 py-14 sm:px-8 sm:py-20">
        {featured ? (
          <>
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                  Start here
                </p>
                <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                  Featured guide
                </h2>
              </div>
              <span className="hidden text-sm text-slate-500 sm:block">
                Latest published article
              </span>
            </div>

            <Link
              href={`${featured.slug}`}
              className="group grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-2"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-[#0b2850] to-[#1460c8]">
                {featured.image ? (
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="absolute inset-0 w-[full] object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0b2850] to-[#1460c8] p-8">
                    <div className="max-w-md text-center text-white">
                      <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
                        Aarya Loans
                      </span>
                      <h3 className="mt-4 text-2xl font-bold leading-tight md:text-3xl">
                        {featured.title}
                      </h3>
                      <p className="mt-3 text-sm text-blue-100">
                        Clear guidance for informed financial decisions.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                  {featured.category}
                </span>

                <h3 className="mt-5 text-2xl font-semibold leading-snug sm:text-3xl">
                  {featured.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {featured.excerpt ||
                    "Explore this guide for useful information to help you understand your financing options."}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} />
                    {formatDate(featured.publishedDate)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={14} />
                    Read at your own pace
                  </span>
                </div>

                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700">
                  Read article
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </>
        ) : (
          <div className="rounded-[28px] border border-slate-200 bg-white px-6 py-16 text-center sm:px-12">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <BookOpen size={25} />
            </div>
            <h2 className="mt-5 text-2xl font-semibold">
              Our financial guides are on their way
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
              We are preparing practical resources to help you understand loan
              options, eligibility and documentation. Please check back soon.
            </p>
          </div>
        )}

        {remaining.length > 0 && (
          <div className="mt-16">
            <div className="mb-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Explore the library
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                More financial insights
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {remaining.map((post) => (
                <Link
                  key={post.id}
                  href={`/${post.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#102c52] to-[#1765c8]">
                    {post.image ? (
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#102c52] to-[#1765c8]">
                        <div className="max-w-xs px-6 text-center text-white">
                          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-200">
                            Aarya Loans
                          </span>
                          <p className="mt-3 text-xl font-bold leading-snug">
                            {post.title}
                          </p>
                        </div>
                      </div>
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-blue-800">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="text-xs text-slate-500">
                      {formatDate(post.publishedDate)}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold leading-snug transition group-hover:text-blue-700">
                      {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                      {post.excerpt ||
                        "Read this guide for useful information about your financing options."}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                      Read guide <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 rounded-[28px] bg-[#0b1f3a] p-7 text-white sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              Need help understanding your options?
            </p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Explore your loan options with Aarya Loans.
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              Our team can help you understand available financing options.
              Final eligibility and terms depend on the relevant lender.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#f1592c] px-6 py-3.5 font-semibold text-white transition hover:bg-[#d94820] lg:mt-0"
          >
            Contact our team <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
