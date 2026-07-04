import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/contact/Hero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import WhatsAppCTA from "@/components/contact/WhatsAppCTA";
import FAQ from "@/components/contact/FAQ";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <ContactInfo />
        <ContactForm />
        <WhatsAppCTA />
        <FAQ />
      </main>
    </>
  );
}