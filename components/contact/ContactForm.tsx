"use client";

export default function ContactForm() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-3xl px-6">

        <h2 className="text-center text-5xl">
          Send an Inquiry
        </h2>

        <p className="mt-5 text-center text-gray-600">
          Tell us about the jewellery you're looking for or request a
          custom pearl design.
        </p>

        <form className="mt-12 space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-2xl border p-4"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-2xl border p-4"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full rounded-2xl border p-4"
          />

          <textarea
            rows={6}
            placeholder="Tell us about your requirement..."
            className="w-full rounded-2xl border p-4"
          />

          <button
            className="rounded-full bg-[#B68D40] px-8 py-4 text-white transition hover:bg-[#9b7737]"
          >
            Send Inquiry
          </button>

        </form>

      </div>
    </section>
  );
}