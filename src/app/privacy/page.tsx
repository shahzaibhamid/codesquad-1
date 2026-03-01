import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-background overflow-x-hidden">
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="mb-10 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Privacy Policy
            </h1>
            <p className="text-sm text-muted-foreground mb-1">
              Effective Date: March 2, 2026
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Last Updated: March 2, 2026
            </p>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              This Privacy Policy explains how CodeSquad collects, uses, discloses, and protects
              personal information when you visit codesquad.ai or use our Services.
            </p>
          </section>

          <section className="bg-white/80 backdrop-blur-sm rounded-2xl border border-border/40 shadow-sm px-6 sm:px-8 py-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
            <p>
              This Privacy Policy explains how CodeSquad Inc. (&quot;CodeSquad,&quot; &quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;) collects, uses, discloses, and protects personal
              information when you visit{" "}
              <a href="https://codesquad.ai" className="text-primary hover:underline">
                https://codesquad.ai
              </a>{" "}
              (the &quot;Site&quot;) or use our products and services (collectively, the
              &quot;Services&quot;). By using our Services, you agree to the practices described in
              this Privacy Policy.
            </p>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">1. Who We Are</h2>
              <p className="font-medium text-foreground">CodeSquad Inc.</p>
              <p>Address: Johar Town, Lahore, Pakistan</p>
              <p>
                Email:{" "}
                <a href="mailto:shahzaib@codesquad.ai" className="text-primary hover:underline">
                  shahzaib@codesquad.ai
                </a>
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">2. Information We Collect</h2>
              <p className="mb-2">
                We collect information in three main ways: (a) information you provide, (b)
                information collected automatically, and (c) information from third parties (such as
                integrations).
              </p>

              <div className="mt-4">
                <h3 className="text-base font-semibold text-foreground mb-2">A) Information You Provide</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Contact information (name, email, phone, company name, job title).</li>
                  <li>Account information (login credentials, organization settings).</li>
                  <li>
                    Billing information (billing address and payment status; payment card details are
                    typically processed by our payment processor and not stored by us).
                  </li>
                  <li>Support communications (messages, emails, chat transcripts).</li>
                  <li>
                    Content you submit to configure or operate agents and automations (for example
                    prompts, workflow rules, templates).
                  </li>
                </ul>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold text-foreground mb-2">B) Information Collected Automatically</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Device and usage data (IP address, browser type, device identifiers, pages viewed, actions taken, timestamps).</li>
                  <li>Log data (events, errors, performance metrics).</li>
                  <li>Cookies and similar technologies (see Section 8).</li>
                </ul>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold text-foreground mb-2">C) Information From Third Parties (Integrations)</h3>
                <p>
                  If you connect Third-Party Services (for example Google Workspace, Slack, HubSpot,
                  Stripe, QuickBooks, Airtable), we may receive and process information from those
                  services to provide the integration and run your workflows. The types of data
                  depend on what you connect and authorize (for example email metadata, CRM fields,
                  ticket content, invoices, calendar availability). You can typically limit or revoke
                  access via your integration settings at any time.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">3. How We Use Information</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Provide and operate the Services, including building and running automations and agents.</li>
                <li>Authenticate and secure Accounts and prevent fraud or abuse.</li>
                <li>Process payments and manage billing.</li>
                <li>Personalize and improve product performance, reliability, and user experience.</li>
                <li>Provide customer support and respond to requests.</li>
                <li>Send service-related communications (for example updates, security notices, confirmations).</li>
                <li>Comply with legal obligations and enforce our Terms.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">4. AI Features and Content Processing</h2>
              <p className="mb-2">
                Our Services may use artificial intelligence to generate outputs (such as drafts,
                summaries, classifications, routing decisions) based on inputs you provide
                (&quot;Customer Content&quot;).
              </p>
              <p className="mb-2">
                We process Customer Content to deliver AI-enabled features, run workflows, and
                generate outputs. You are responsible for ensuring you have the rights and
                permissions to provide Customer Content to us and to process it through the Services.
              </p>
              <p>
                Important: AI outputs may be inaccurate or incomplete. You should review outputs
                before relying on them for legal, financial, or business-critical decisions.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">5. Legal Bases for Processing (Where Applicable)</h2>
              <p>Depending on your location, we process personal information based on:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Contract (to provide the Services you request).</li>
                <li>Legitimate interests (for example improving and securing the Services).</li>
                <li>Consent (for example marketing communications or certain cookies where required).</li>
                <li>Legal obligations (for example tax, compliance, responding to lawful requests).</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">6. How We Share Information</h2>
              <p className="mb-2">We do not sell your personal information. We may share information in the following cases:</p>
              <h3 className="text-base font-semibold text-foreground mb-2">A) Service Providers</h3>
              <p>
                We use trusted third parties to help operate our business (for example hosting,
                analytics, email delivery, customer support tools, payment processing). They may
                access personal information only as needed to perform services for us and are
                required to protect it.
              </p>
              <h3 className="text-base font-semibold text-foreground mt-4 mb-2">B) Integrations You Enable</h3>
              <p>
                If you connect Third-Party Services, we share and receive data with those providers
                based on your configuration and permissions.
              </p>
              <h3 className="text-base font-semibold text-foreground mt-4 mb-2">C) Legal and Safety Reasons</h3>
              <p>
                We may disclose information if required by law, court order, or governmental request,
                or to protect rights, security, and safety (including investigating fraud or abuse).
              </p>
              <h3 className="text-base font-semibold text-foreground mt-4 mb-2">D) Business Transfers</h3>
              <p>
                If we are involved in a merger, acquisition, financing, reorganization, or sale of
                assets, information may be transferred as part of that transaction.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">7. Data Retention</h2>
              <p>
                We retain personal information only as long as necessary to provide the Services,
                comply with legal obligations, resolve disputes, and enforce agreements. Retention
                periods depend on data type, purpose, and legal requirements. If you close an
                account, we may retain certain records for legitimate business or legal reasons (for
                example billing and compliance).
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">8. Cookies and Tracking Technologies</h2>
              <p className="mb-2">We use cookies and similar technologies for:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Essential functionality (authentication, security).</li>
                <li>Preferences (remembering settings).</li>
                <li>Analytics (understanding usage and improving the Services).</li>
                <li>Marketing (where applicable and permitted).</li>
              </ul>
              <p className="mt-2">
                You can control cookies through your browser settings. Some features may not
                function properly if you disable cookies.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">9. Security</h2>
              <p>
                We implement reasonable administrative, technical, and organizational measures to
                protect personal information. However, no system is completely secure, and we cannot
                guarantee absolute security.
              </p>
              <p className="mt-2">
                You are responsible for safeguarding credentials, configuring permissions, and
                ensuring appropriate access controls in connected services.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">10. Your Privacy Choices and Rights</h2>
              <p className="mb-2">Depending on your location, you may have rights to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Access the personal information we hold about you.</li>
                <li>Correct inaccurate information.</li>
                <li>Request deletion of certain information.</li>
                <li>Object to or restrict certain processing.</li>
                <li>Receive a copy of your information (data portability).</li>
                <li>Withdraw consent (where processing is based on consent).</li>
              </ul>
              <p className="mt-2">
                To request these rights, contact us at{" "}
                <a href="mailto:shahzaib@codesquad.ai" className="text-primary hover:underline">
                  shahzaib@codesquad.ai
                </a>
                . We may need to verify your identity.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">11. Children’s Privacy</h2>
              <p>
                Our Services are not intended for children under 13 (or the minimum age required in
                your jurisdiction). We do not knowingly collect personal information from children.
                If you believe a child has provided personal information, contact us to request
                deletion.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">12. International Data Transfers</h2>
              <p>
                We may process and store information in countries other than where you live. Where
                required, we take steps to ensure appropriate safeguards for cross-border transfers
                (such as contractual protections).
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">13. Third-Party Links</h2>
              <p>
                The Site or Services may include links to third-party websites or services. Their
                privacy practices are governed by their own policies, and we are not responsible for
                them.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">14. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. If we make material changes, we
                will provide notice via the Site, in-app notice, or email. Your continued use after
                an update means you accept the revised policy.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">15. Contact Us</h2>
              <p className="mb-2">If you have questions or requests regarding this Privacy Policy, contact:</p>
              <p className="font-medium text-foreground">CodeSquad Inc.</p>
              <p>
                Email:{" "}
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
