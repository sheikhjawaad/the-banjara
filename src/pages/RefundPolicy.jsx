export default function RefundPolicy() {
  return (
    <main className="min-h-screen bg-black text-white px-4 pt-24 pb-24">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-semibold mb-8">
          Refund & Return Policy
        </h1>

        <p className="text-gray-400 mb-8 text-sm">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section className="space-y-6 text-gray-300 text-sm leading-relaxed">

          <p>
            At <span className="text-white font-medium">The Banjara</span>, each
            product is carefully handcrafted by artisans across India. Due to
            the nature of handmade goods, our refund and return policy is
            designed to be fair, transparent, and respectful to both customers
            and artisans.
          </p>

          <h2 className="text-white text-lg font-semibold">
            1. Returns
          </h2>
          <p>
            Returns are accepted only in cases where the product is damaged,
            defective, or incorrect at the time of delivery. Requests must be
            raised within <span className="text-white">48 hours</span> of
            receiving the order.
          </p>

          <h2 className="text-white text-lg font-semibold">
            2. Non-Returnable Items
          </h2>
          <p>
            Due to hygiene and craftsmanship reasons, certain items may not be
            eligible for return, including customized products, jewelry, and
            items explicitly marked as non-returnable on the product page.
          </p>

          <h2 className="text-white text-lg font-semibold">
            3. Refunds
          </h2>
          <p>
            Once your return request is approved and the product is verified,
            refunds will be processed to the original payment method within
            <span className="text-white"> 7–10 business days</span>.
          </p>

          <h2 className="text-white text-lg font-semibold">
            4. Shipping Charges
          </h2>
          <p>
            Shipping charges are non-refundable unless the return is due to a
            damaged or incorrect product delivered by us.
          </p>

          <h2 className="text-white text-lg font-semibold">
            5. Cancellation Policy
          </h2>
          <p>
            Orders can only be cancelled before they are processed or shipped.
            Once an order has been dispatched, cancellation requests will not
            be accepted.
          </p>

<h2 className="text-white text-lg font-semibold">
  6. How to Request a Refund
</h2>

<p>
  To request a refund or return, please follow the steps below:
</p>

<ul className="list-disc pl-5 space-y-2">
  <li>
    Email us at <span className="text-white">banjarae.in@gmail.com</span> within
    48 hours of receiving your order.
  </li>
  <li>
    Mention your <span className="text-white">Order ID</span> in the subject
    line.
  </li>
  <li>
    Attach clear images of the product showing the issue.
  </li>
  <li>
    Briefly describe the problem in the email body.
  </li>
</ul>

<p className="mt-4">
  Our team will review your request and respond within
  <span className="text-white"> 2 business days</span>.
</p>


          <h2 className="text-white text-lg font-semibold">
            7. Policy Updates
          </h2>
          <p>
            We reserve the right to modify this policy at any time. Any changes
            will be updated on this page.
          </p>

        </section>
      </div>
    </main>
  );
}
