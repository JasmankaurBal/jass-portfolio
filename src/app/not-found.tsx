import Link from "next/link";
import { BookOpen, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090a0f] px-6 text-[#f3e9d5]">
      <section className="w-full max-w-xl text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-[#d8b36a]/25 bg-[#d8b36a]/10 text-[#d8b36a]">
          <BookOpen size={36} strokeWidth={1.5} />
        </div>

        <p className="mt-8 text-sm uppercase tracking-[0.35em] text-[#d8b36a]">
          Error 404
        </p>

        <h1 className="mt-4 font-serif text-4xl md:text-6xl">
          This chapter is missing
        </h1>

        <p className="mx-auto mt-5 max-w-md leading-7 text-[#9d968b]">
          The page you are looking for may have been moved, renamed, or was
          never written into this library.
        </p>

        <Link
          href="/"
          className="mx-auto mt-8 inline-flex items-center gap-2 rounded-xl border border-[#d8b36a]/25 bg-[#d8b36a]/10 px-5 py-3 text-sm text-[#d8b36a] transition hover:border-[#d8b36a]/50 hover:bg-[#d8b36a]/15"
        >
          <Home size={17} />
          Return to library
        </Link>
      </section>
    </main>
  );
}