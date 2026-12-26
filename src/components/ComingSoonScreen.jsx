import { motion } from "framer-motion";
import Head from "next/head";
import { BrandLogo } from "@/components/BrandLogo";
import { easeOut } from "@/lib/motion";

export function ComingSoonScreen() {
  return (
    <>
      <Head>
        <title>Noska Street | Coming Soon — See you in 2027</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#231f20] px-6 text-[#fbfaf8] select-none">
        {/* Subtle center-only warm editorial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[115px] sm:h-[480px] sm:w-[660px]"
          style={{
            background:
              "radial-gradient(circle, rgba(230, 184, 79, 0.22) 0%, rgba(143, 38, 55, 0.12) 48%, rgba(35, 31, 32, 0) 75%)",
          }}
        />

        {/* Top-Middle Noska Street Brand Logo */}
        <motion.header
          className="relative z-10 flex w-full items-center justify-center pt-7 sm:pt-10"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <BrandLogo priority size="hero" variant="light" />
        </motion.header>

        {/* Center Message */}
        <section className="relative z-10 flex flex-1 flex-col items-center justify-center py-12 text-center">
          <motion.div
            className="flex flex-col items-center gap-5 sm:gap-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: easeOut }}
          >
            <span
              aria-hidden="true"
              className="h-px w-16 bg-gradient-to-r from-transparent via-[#e6b84f]/75 to-transparent sm:w-24"
            />

            <h1
              className="text-4xl font-normal tracking-[0.08em] text-[#fbfaf8] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
              style={{
                fontFamily: 'Georgia, "Times New Roman", Times, serif',
              }}
            >
              Coming Soon.....
            </h1>

            <p
              className="text-xl font-normal tracking-[0.16em] text-[#e6dfd5] sm:text-3xl md:text-4xl"
              style={{
                fontFamily: 'Georgia, "Times New Roman", Times, serif',
              }}
            >
              See you in 2027
            </p>

            <span
              aria-hidden="true"
              className="h-px w-16 bg-gradient-to-r from-transparent via-[#e6b84f]/75 to-transparent sm:w-24"
            />
          </motion.div>
        </section>

        {/* Symmetric bottom spacer so the center text sits at true optical center */}
        <div
          aria-hidden="true"
          className="h-16 pb-7 sm:h-24 sm:pb-10"
        />
      </main>
    </>
  );
}
