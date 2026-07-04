"use client";

const faqs = [
  {
    question: "Do you customise pearl jewellery?",
    answer:
      "Yes. We can customise jewellery using the pearl type, design and style preferred by the customer.",
  },
  {
    question: "Where can I see your collections?",
    answer:
      "We regularly participate in exhibitions across India and internationally, where customers can explore our latest collections.",
  },
  {
    question: "What types of pearls do you offer?",
    answer:
      "We offer a wide variety of pearl jewellery and can create custom designs using the customer's preferred pearl type.",
  },
  {
    question: "Do you participate in international exhibitions?",
    answer:
      "Yes. Pearlsters has participated in exhibitions in Malaysia and Singapore.",
  },
];

export default function FAQ() {
  return (
    <section className="py-28 bg-white">

      <div className="mx-auto max-w-5xl px-6">

        <h2 className="text-center text-5xl">
          Frequently Asked Questions
        </h2>

        <div className="mt-16 space-y-8">

          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-3xl border p-8"
            >
              <h3 className="text-2xl font-semibold">
                {faq.question}
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                {faq.answer}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}