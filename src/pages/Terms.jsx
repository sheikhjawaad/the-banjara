export default function Terms() {
  return (
    <main className="min-h-screen bg-black text-white px-4 pt-24 pb-24">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-semibold mb-8">
          Terms & Conditions
        </h1>

        <p className="text-gray-400 mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        {/* SECTION */}
        <section className="space-y-6 text-gray-300 text-sm leading-relaxed">

          <p>
            Welcome to <span className="text-white font-medium">Banjara</span>.
            By accessing or using our website, you agree to be bound by the
            following Terms and Conditions. Please read them carefully before
            using our services.
          </p>

          <h2 className="text-white text-lg font-semibold">
            1. Use of Website
          </h2>
          <p>
            You agree to use this website only for lawful purposes and in a way
            that does not infringe the rights of others or restrict their use of
            the site.
          </p>

          <h2 className="text-white text-lg font-semibold">
            2. Products & Availability
          </h2>
          <p>
            All products listed on Banjara are handcrafted and subject to
            availability. Product images are for representation purposes only.
            Slight variations may occur due to the handmade nature of the
            products.
          </p>

          <h2 className="text-white text-lg font-semibold">
            3. Pricing & Payments
          </h2>
          <p>
            Prices are listed in INR and are inclusive of applicable taxes
            unless stated otherwise. We reserve the right to change prices at
            any time without prior notice.
          </p>

          <h2 className="text-white text-lg font-semibold">
            4. Orders & Cancellations
          </h2>
          <p>
            Once an order is placed, it cannot be cancelled after processing.
            We reserve the right to refuse or cancel any order at our discretion.
          </p>

          <h2 className="text-white text-lg font-semibold">
            5. Shipping & Delivery
          </h2>
          <p>
            Delivery timelines may vary depending on location and product
            availability. Delays caused by logistics partners or unforeseen
            circumstances are beyond our control.
          </p>

          <h2 className="text-white text-lg font-semibold">
            6. Returns & Refunds
          </h2>
          <p>
            Due to the handcrafted nature of our products, returns are accepted
            only for damaged or defective items, subject to verification.
          </p>

          <h2 className="text-white text-lg font-semibold">
            7. User Accounts
          </h2>
          <p>
            You are responsible for maintaining the confidentiality of your
            account credentials and all activities under your account.
          </p>

          <h2 className="text-white text-lg font-semibold">
            8. Intellectual Property
          </h2>
          <p>
            All content on this website, including text, images, logos, and
            designs, is the property of Banjara and may not be used without
            written permission.
          </p>

          <h2 className="text-white text-lg font-semibold">
            9. Limitation of Liability
          </h2>
          <p>
            Banjara shall not be liable for any indirect, incidental, or
            consequential damages arising from the use of our website or
            products.
          </p>

          <h2 className="text-white text-lg font-semibold">
            10. Changes to Terms
          </h2>
          <p>
            We reserve the right to update these Terms & Conditions at any time.
            Continued use of the website constitutes acceptance of the updated
            terms.
          </p>

          <h2 className="text-white text-lg font-semibold">
            11. Contact Information
          </h2>
          <p>
            For any questions regarding these Terms & Conditions, please contact
            us through the Contact page.
          </p>

        </section>

      </div>
    </main>
  );
}
