"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Gem,
  Sparkles,
  ShieldCheck,
  Award,
  User,
} from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Exhibition Experience",
    description:
      "Unlike conventional jewellery stores, we showcase our collections at carefully selected exhibitions, allowing customers to explore hundreds of handcrafted designs in person.",
  },
  {
    icon: Globe,
    title: "International Presence",
    description:
      "We regularly participate in exhibitions in Malaysia and Singapore, bringing our handcrafted pearl collections to an international audience.",
  },
  {
    icon: Sparkles,
    title: "Personalised Jewellery",
    description:
      "From pearl type to final design, we customise jewellery according to each customer's individual preferences.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Craftsmanship",
    description:
      "Our family combines decades of experience with recognised artisan credentials, giving customers confidence in every piece they purchase.",
  },
];

export default function WhyPearlsters() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="uppercase tracking-[0.4em] text-[#B68D40]">
            Why Pearlsters
          </p>

          <h2 className="mt-5 text-5xl leading-tight">
            What Makes
            <br />
            Pearlsters Different
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            Since 2002, Pearlsters has been dedicated to delivering elegant
            pearl jewellery through exhibitions, personalised service and
            handcrafted collections that celebrate timeless beauty.
          </p>
        </motion.div>

        {/* Feature Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                }}
                className="rounded-[32px] border border-gray-200 bg-[#faf9f6] p-10 shadow-sm transition-all hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B68D40]/10">
                  <Icon className="text-[#B68D40]" size={32} />
                </div>

                <h3 className="mt-8 text-3xl">
                  {feature.title}
                </h3>

                <p className="mt-6 leading-8 text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}

        </div>

        {/* Founders */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-32 rounded-[40px] bg-[#111827] p-16 text-white"
        >
          <div className="text-center">

            <p className="uppercase tracking-[0.4em] text-[#D8BF7A]">
              Meet The Founders
            </p>

            <h2 className="mt-6 text-5xl">
              A Legacy Built
              <br />
              By Family
            </h2>

          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-2">

            {/* Founder */}

            <div className="rounded-3xl bg-white/5 p-10 backdrop-blur">

              <User
                className="text-[#D8BF7A]"
                size={42}
              />

              <h3 className="mt-8 text-3xl">
                A. R. Srinivasan
              </h3>

              <p className="mt-2 text-[#D8BF7A]">
                Founder
              </p>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3">
                  <Award
                    size={20}
                    className="text-[#D8BF7A]"
                  />
                  <span>
                    Government Registered Artisan
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Gem
                    size={20}
                    className="text-[#D8BF7A]"
                  />
                  <span>
                    Pearl Jewellery Specialist
                  </span>
                </div>

              </div>

            </div>

            {/* Co-Founder */}

            <div className="rounded-3xl bg-white/5 p-10 backdrop-blur">

              <User
                className="text-[#D8BF7A]"
                size={42}
              />

              <h3 className="mt-8 text-3xl">
                A. S. Kalpana
              </h3>

              <p className="mt-2 text-[#D8BF7A]">
                Co-Founder
              </p>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3">
                  <Award
                    size={20}
                    className="text-[#D8BF7A]"
                  />
                  <span>
                    Government Registered Artisan
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Sparkles
                    size={20}
                    className="text-[#D8BF7A]"
                  />
                  <span>
                    Jewellery Craft Specialist
                  </span>
                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}