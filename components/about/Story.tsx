"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Gem, Sparkles, ShieldCheck } from "lucide-react";

export default function Story() {
  return (
    <section className="bg-[#faf9f6] py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <Image
            src="/images/story.jpg"
            alt="Pearlsters Heritage"
            width={700}
            height={900}
            className="rounded-[32px] shadow-2xl"
          />

          <div className="absolute -bottom-8 -right-8 rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="text-5xl font-light text-[#B68D40]">
              20+
            </h2>

            <p className="mt-2 text-gray-600">
              Years of Excellence
            </p>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[0.35em] text-[#B68D40]">
            Our Heritage
          </p>

          <h2 className="mt-6 text-5xl leading-tight">
            A Legacy of
            <br />
            Timeless Elegance
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-600">
  Since 2002, Pearlsters has been bringing timeless pearl jewellery
  directly to customers through exhibitions and curated showcases across
  India. As a family-owned business, we believe luxury should be
  personal, approachable, and crafted with care.

  Rather than following a traditional retail model, we meet our
  customers face-to-face at exhibitions, allowing them to experience our
  collections firsthand and receive expert guidance while choosing the
  perfect jewellery.
</p>

<p className="mt-6 text-lg leading-9 text-gray-600">
  Every collection reflects our passion for craftsmanship. From classic
  pearl necklaces to custom-designed jewellery, we carefully create
  pieces that celebrate elegance while remaining true to each customer's
  individual style.
</p>

          <div className="mt-12 space-y-8">

            <div className="flex items-center gap-5">
              <Gem className="text-[#B68D40]" size={28}/>
              <div>
                <h3 className="font-semibold text-xl">
  Since 2002
</h3>

<p className="text-gray-600">
  More than two decades of experience presenting premium pearl jewellery
  through exhibitions and curated collections.
</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <Sparkles className="text-[#B68D40]" size={28}/>
              <div>
               <h3 className="font-semibold text-xl">
  Custom Designed Jewellery
</h3>

<p className="text-gray-600">
  Every design can be customised using the customer's preferred pearl
  type, style, and jewellery design.
</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <ShieldCheck className="text-[#B68D40]" size={28}/>
              <div>
                <h3 className="font-semibold text-xl">
  Government Registered Artisans
</h3>

<p className="text-gray-600">
  Our founders are registered artisans under the Ministry of Textiles,
  Government of India, reflecting our dedication to traditional
  craftsmanship and quality.
</p>
              </div>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}