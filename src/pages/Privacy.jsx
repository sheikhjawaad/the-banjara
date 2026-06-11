export default function Privacy() {
  return (
    <main className="min-h-screen bg-black text-white px-4 pt-24 pb-24">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-semibold mb-8">
          Privacy Policy
        </h1>

        <p className="text-gray-400 mb-8 text-sm">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section className="space-y-6 text-gray-300 text-sm leading-relaxed">

          <p>
            At <span className="text-white font-medium">The Banjara</span>, we
            respect your privacy and are committed to protecting your personal
            information. This Privacy Policy explains how we collect, use, and
            safeguard your data when you use our website.
          </p>

          <h2 className="text-white text-lg font-semibold">
            1. Information We Collect
          </h2>
          <p>
            We may collect personal information such as your name, email
            address, phone number, and delivery address when you place an order,
            create an account, or sign up for New State Alerts.
          </p>

          <h2 className="text-white text-lg font-semibold">
            2. How We Use Your Information
          </h2>
          <p>
            Your information is used to:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Process and fulfill orders</li>
            <li>Provide order updates and customer support</li>
            <li>Notify you when new state collections go live</li>
            <li>Improve our products and services</li>
          </ul>

          <h2 className="text-white text-lg font-semibold">
            3. Data Protection
          </h2>
          <p>
            We implement appropriate security measures to protect your personal
            data. Your information is stored securely and accessed only when
            necessary for business operations.
          </p>

          <h2 className="text-white text-lg font-semibold">
            4. Sharing of Information
          </h2>
          <p>
            We do not sell, rent, or trade your personal information. Your data
            may be shared only with trusted service providers for payment
            processing, delivery, and essential website functionality.
          </p>

          <h2 className="text-white text-lg font-semibold">
            5. Cookies
          </h2>
          <p>
            We use cookies and similar technologies to enhance your browsing
            experience and analyze website traffic. You can choose to disable
            cookies through your browser settings.
          </p>

          <h2 className="text-white text-lg font-semibold">
            6. Your Rights
          </h2>
          <p>
            You have the right to request access, correction, or deletion of
            your personal data. You may also unsubscribe from communications at
            any time.
          </p>

          <h2 className="text-white text-lg font-semibold">
            7. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page.
          </p>

          <h2 className="text-white text-lg font-semibold">
            8. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at <span className="text-white">banjarae.in@gmail.com</span>.
          </p>

        </section>
      </div>
    </main>
  );
}
