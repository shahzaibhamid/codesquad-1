import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-background overflow-x-hidden">
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="mb-10 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Refund Policy
            </h1>
            <p className="text-sm text-muted-foreground mb-1">
              Effective Date: March 2, 2026
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Last Updated: March 2, 2026
            </p>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              This Refund Policy explains when CodeSquad offers refunds for purchases made through
              codesquad.ai or via an order form or invoice.
            </p>
          </section>

          <section className="bg-white/80 backdrop-blur-sm rounded-2xl border border-border/40 shadow-sm px-6 sm:px-8 py-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
            <p>
              This Refund Policy explains when CodeSquad Inc. (&quot;CodeSquad,&quot; &quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;) offers refunds for purchases made through
              codesquad.ai or via an order form or invoice (collectively, the &quot;Services&quot;).
              By purchasing our Services, you agree to this Refund Policy.
            </p>
            <p>
              If you have questions, contact us at{" "}
              <a href="mailto:shahzaib@codesquad.ai" className="text-primary hover:underline">
                shahzaib@codesquad.ai
              </a>
              .
            </p>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">1. General Policy</h2>
              <p>
                Unless otherwise required by applicable law or explicitly stated in a written
                agreement signed by CodeSquad, all fees are non-refundable. This is because our
                Services often include immediate access to software, templates, and/or time-based
                professional work and configuration.
              </p>
              <p className="mt-2">
                We may, at our sole discretion, offer a partial refund or credit in exceptional
                circumstances (for example, duplicate charges).
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">2. Subscription Plans (SaaS)</h2>
              <h3 className="text-base font-semibold text-foreground mb-2">A) Cancellation</h3>
              <p>
                You may cancel your subscription at any time. Your subscription will remain active
                until the end of your current billing period, and you will not be charged for the
                next period after cancellation.
              </p>

              <h3 className="text-base font-semibold text-foreground mt-4 mb-2">B) Refunds for Subscription Charges</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Monthly plans: We do not provide refunds for partial months or unused time.</li>
                <li>
                  Annual plans: We do not provide prorated refunds for unused months unless required
                  by law or explicitly stated in your order form.
                </li>
              </ul>

              <h3 className="text-base font-semibold text-foreground mt-4 mb-2">C) Plan Changes</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Upgrades may take effect immediately and may be charged immediately or prorated
                  depending on your plan settings.
                </li>
                <li>Downgrades typically take effect at the start of the next billing cycle.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">
                3. Professional Services (Done-for-You Implementation)
              </h2>
              <p className="mb-2">
                If you purchase professional services (for example agent setup, workflow builds,
                custom integrations, consulting, implementation), the following applies unless your
                order form states otherwise:
              </p>

              <h3 className="text-base font-semibold text-foreground mb-2">A) Deposits and Upfront Payments</h3>
              <p>
                Deposits and upfront payments are non-refundable once work begins or resources have
                been allocated to your project.
              </p>

              <h3 className="text-base font-semibold text-foreground mt-4 mb-2">B) Milestones</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Payments for completed milestones are non-refundable.</li>
                <li>
                  If you cancel before a milestone begins, we may refund the unused portion for that
                  milestone only if no work has started, at our discretion.
                </li>
              </ul>

              <h3 className="text-base font-semibold text-foreground mt-4 mb-2">C) Client Delays / Inactivity</h3>
              <p className="mb-2">
                If a project is paused due to missing access, delayed inputs, or lack of response
                from the client for 30 days or more, we may:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Close the project, and/or</li>
                <li>Charge for work completed to date.</li>
              </ul>
              <p className="mt-2">Refunds will not be provided for delays outside our control.</p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">4. Templates, Digital Products, and Downloads</h2>
              <p>
                If you purchase templates, downloadable assets, or other digital products, all sales
                are final once access is granted or a file is delivered, except where required by
                law.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">5. Non-Refundable Items</h2>
              <p className="mb-2">Refunds are not provided for:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Partially used subscription periods.</li>
                <li>Service time already delivered.</li>
                <li>Custom development or customization work after it has started.</li>
                <li>Third-party fees (for example Stripe, QuickBooks, cloud providers, API usage, platform subscriptions).</li>
                <li>Issues caused by Third-Party Services (outages, API changes, account restrictions).</li>
                <li>Outcomes dependent on client inputs, approvals, or compliance requirements.</li>
                <li>Performance expectations not explicitly guaranteed in a signed written agreement.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">6. Service Credits (If Offered)</h2>
              <p className="mb-2">In some cases, we may offer service credits instead of a cash refund. Credits:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Have no cash value.</li>
                <li>Are non-transferable.</li>
                <li>May expire after 12 months unless otherwise stated.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">7. Chargebacks and Payment Disputes</h2>
              <p className="mb-2">
                If you believe a charge is incorrect, please contact us before initiating a
                chargeback. Unauthorized chargebacks may result in:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Suspension or termination of your Account.</li>
                <li>Loss of access to Services.</li>
                <li>Collection efforts for unpaid balances.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">8. How to Request a Refund</h2>
              <p className="mb-2">
                To request review of a refund, email{" "}
                <a href="mailto:shahzaib@codesquad.ai" className="text-primary hover:underline">
                  shahzaib@codesquad.ai
                </a>{" "}
                with:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>The name on the account.</li>
                <li>The invoice or receipt number.</li>
                <li>The amount and date charged.</li>
                <li>The reason for the request.</li>
              </ul>
              <p className="mt-2">
                If a refund is approved, it will be issued to the original payment method where
                possible. Processing times vary by payment provider and bank.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">9. Policy Changes</h2>
              <p>
                We may update this Refund Policy from time to time. The latest version will be
                posted on our Site, and the &quot;Last Updated&quot; date will reflect changes.
                Continued use of the Services after an update constitutes acceptance of the revised
                policy.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">10. Contact</h2>
              <p className="font-medium text-foreground">CodeSquad Inc.</p>
              <p>
                Billing Email:{" "}
                <a href="mailto:shahzaib@codesquad.ai" className="text-primary hover:underline">
                  shahzaib@codesquad.ai
                </a>
              </p>
              <p>Address: Johar Town, Lahore, Pakistan</p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
