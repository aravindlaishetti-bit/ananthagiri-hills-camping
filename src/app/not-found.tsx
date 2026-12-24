import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Ananthagirihills Amazing Camping",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center bg-paper pt-28">
      <div className="container-page text-center">
        <span className="eyebrow justify-center">404</span>
        <h1 className="display-title mt-5">This trail doesn&apos;t exist.</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-ink/65">
          The page you were looking for may have moved. Head back to the campsite homepage and continue exploring.
        </p>
        <Link href="/" className="btn mt-8">
          Return home
        </Link>
      </div>
    </section>
  );
}



