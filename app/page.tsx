"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
{/* Hero */}
<section className="bg-blue-100 py-20 px-6">
<div className="flex justify-center mb-8">
<img
src="/bonventure-management-logo.png.png"
alt="Bonaventure Management logo"
className="h-40 sm:h-40 md:h-48 w-auto"
/>
</div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Bonaventure Management
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Reliable and flexible property management support that allows owners
            to remain hands-on while reducing their workload — you stay in
            control, we handle the details
          </p>
          
        </motion.div>
      </section>

      {/* Services */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Turnover Services",
                items: [
                  "Scheduling and monitoring cleaning services",
                  "Linen & towel reset",
                  "Restocking essentials",
                  "Detailed inspection",
                ],
              },
              {
                title: "Guest Management",
                items: [
                  "In-person guest welcome",
                  "Key exchange or smart lock support",
                  "Walkthrough & house rules overview",
                  "After-hours availability",
                  "24/7 guest communication & support",
                ],
              },
              {
                title: "Logistics & Calendar Management",
                items: [
                  "Managing availability & booking calendars",
                  "Seasonal rate updates",
                  "Minor listing updates",
                  "Vendor coordination for minor repairs",
                  "Owner updates & status reporting",
                ],
              },
            ].map((service) => (
              <Card key={service.title} className="rounded-2xl shadow-sm">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-medium mb-4">
                    {service.title}
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
{/* Pricing */}
<section className="py-16 px-6">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-3xl font-semibold mb-6">Pricing</h2>
    <p className="text-gray-600 text-lg mb-6">
      Bonaventure Management operates on a simple, performance-aligned commission structure.
    </p>

    <div className="bg-white rounded-2xl shadow-sm p-8 max-w-3xl mx-auto">
      <p className="text-2xl font-semibold mb-4">10% – 15% Commission</p>
      <p className="text-gray-700 mb-3">
        Calculated on <strong>gross booking revenue</strong>, after cleaning and platform processing fees.
      </p>
      <p className="text-gray-600">
        Commission varies based on property size, location, turnover frequency, and service complexity.
      </p>
    </div>

    <p className="text-gray-500 text-sm mt-6">
      No long-term contracts. Transparent pricing. Scalable support as your bookings grow.
    </p>
  </div>
</section>
{/* Service Area */}
<section className="bg-white py-16 px-6">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-3xl font-semibold mb-8">Service Area</h2>
    <p className="text-gray-600 text-lg mb-8">
      Proudly serving Denver and surrounding metro areas, as well as Colorado mountain towns.
    </p>
    <div className="grid md:grid-cols-2 gap-8 text-left">
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-medium mb-3">Denver Metro</h3>
          <p className="text-gray-600">
            Denver, Arvada, Westminster, Thornton, Golden, Littleton, Lakewood, Castle Rock, Colorado Springs
          </p>
        </CardContent>
      </Card>
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-medium mb-3">Mountain Towns</h3>
          <p className="text-gray-600">
            Genesee, Evergreen, Idaho Springs, Central City, Georgetown, Conifer, Cascade, Cripple Creek
          </p>
        </CardContent>
      </Card>
    </div>
  </div>
</section>
{/* Why Choose Us */}
<section className="bg-white py-16 px-6">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-3xl font-semibold mb-8">Why Bonaventure Management</h2>
    <p className="text-gray-600 text-lg mb-6">
      We provide reliable, flexible property management support that reduces day-to-day workload while allowing owners to stay hands-on and in control.
    </p>
    <div className="grid md:grid-cols-3 gap-6">
      {["Detail-oriented service", "Reliable & on-time", "Owner peace of mind"].map((reason) => (
        <Card key={reason} className="rounded-2xl shadow-sm">
          <CardContent className="p-6 font-medium">{reason}</CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>
{/* Contact */}
<section className="py-20 px-6">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl font-semibold mb-6">Let’s Work Together</h2>
    <p className="text-gray-600 text-lg mb-4">
      Looking for a dependable partner to keep your Airbnb guest-ready? Reach out at:
    </p>
    <p className="text-blue-600 text-lg font-medium">
      <a href="mailto:vanessa.bonaventura@yahoo.com">vanessa.bonaventura@yahoo.com</a>
    </p>
  </div>
</section>
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center text-sm">
        © {new Date().getFullYear()} Bonaventure Management. All rights reserved.
      </footer>
    </div>
  );
}