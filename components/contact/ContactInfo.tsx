"use client";

import { Mail, MapPin, Phone, Clock } from "lucide-react";

export default function ContactInfo() {
  return (
    <section className="bg-[#faf9f6] py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-3xl bg-white p-8 shadow">
          <Phone className="text-[#B68D40]" size={34} />
          <h3 className="mt-5 text-2xl">Phone</h3>
          <p className="mt-3 text-gray-600">
            +91 9989908123
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow">
          <Mail className="text-[#B68D40]" size={34} />
          <h3 className="mt-5 text-2xl">Email</h3>
          <p className="mt-3 text-gray-600">
            a.ekansh@yahoo.com
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow">
          <MapPin className="text-[#B68D40]" size={34} />
          <h3 className="mt-5 text-2xl">Location</h3>
          <p className="mt-3 text-gray-600">
            Hyderabad, Telangana
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow">
          <Clock className="text-[#B68D40]" size={34} />
          <h3 className="mt-5 text-2xl">Business Hours</h3>
          <p className="mt-3 text-gray-600">
            Mon – Sun
            <br />
            8:00 AM – 8:00 PM
          </p>
        </div>

      </div>
    </section>
  );
}