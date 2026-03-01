import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-background overflow-x-hidden">
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="mb-10 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Terms and Conditions
            </h1>
            <p className="text-sm text-muted-foreground mb-1">
              Effective Date: March 2, 2026
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Last Updated: March 2, 2026
            </p>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              These Terms and Conditions govern your use of CodeSquad&apos;s website, platform, products,
              and services.
            </p>
          </section>

          <section className="bg-white/80 backdrop-blur-sm rounded-2xl border border-border/40 shadow-sm px-6 sm:px-8 py-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
            <p>
              These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the
              codesquad.ai website, platform, products, and services (collectively, the
              &quot;Services&quot;) provided by CodeSquad Inc. (&quot;CodeSquad,&quot; &quot;we,&quot; &quot;us,&quot;
              or &quot;our&quot;). By accessing or using the Services, you agree to be bound by these
              Terms.
            </p>
            <p>
              If you are using the Services on behalf of an organization, you represent that you have
              authority to bind that organization, and &quot;you&quot; refers to that organization.
            </p>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">1. Definitions</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="font-medium text-foreground">Account</span> means the user account
                  created to access the Services.
                </li>
                <li>
                  <span className="font-medium text-foreground">Agent(s)</span> means automated
                  workflows and/or AI-enabled systems configured to perform tasks across connected
                  applications.
                </li>
                <li>
                  <span className="font-medium text-foreground">Customer Data</span> means data,
                  content, files, messages, prompts, and other information submitted to or processed
                  through the Services by or on behalf of you.
                </li>
                <li>
                  <span className="font-medium text-foreground">Third-Party Services</span> means
                  services, software, and integrations not owned or controlled by CodeSquad (for
                  example Google, Slack, HubSpot, Stripe, OpenAI).
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">2. Eligibility</h2>
              <p>
                You must be at least 18 years old (or the age of majority in your jurisdiction) to
                use the Services. By using the Services, you represent that you meet these
                requirements.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">3. Account Registration and Security</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Provide accurate and complete information.</li>
                <li>Keep your login credentials confidential.</li>
                <li>Promptly notify us of any unauthorized access or security breach.</li>
              </ul>
              <p className="mt-2">
                You are responsible for all activities that occur under your Account.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">4. Services Overview</h2>
              <p className="mb-2">
                CodeSquad provides tools and services for building, deploying, and managing
                automation workflows and AI agents, including integrations with Third-Party
                Services. The Services may include:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Workflow configuration.</li>
                <li>AI-generated content and recommendations.</li>
                <li>System monitoring and logs.</li>
                <li>Templates and pre-built automations.</li>
                <li>Professional services (if applicable).</li>
              </ul>
              <p className="mt-2">
                We may modify, update, or discontinue features of the Services at any time, subject
                to applicable law and any written agreement you have with us.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">5. Subscriptions, Fees, and Payment</h2>
              <p className="mb-2">If you purchase a subscription or paid Services:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>You agree to pay all fees described at checkout or in an order form.</li>
                <li>
                  Fees are charged in USD and are non-refundable except where required by law or
                  expressly stated by us in writing.
                </li>
                <li>
                  You authorize us (and our payment processor) to charge your payment method on a
                  recurring basis for subscription plans.
                </li>
              </ul>
              <p className="mt-2">
                <span className="font-medium text-foreground">Taxes:</span> Fees do not include taxes
                unless stated otherwise. You are responsible for any applicable taxes.
              </p>
              <p>
                <span className="font-medium text-foreground">Late Payments:</span> We may suspend or
                limit access to the Services for overdue amounts.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">6. Trials, Beta Features, and Promotional Offers</h2>
              <p>
                We may offer free trials, beta features, or promotional offers. Unless otherwise
                stated:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Trials may convert to paid plans automatically at the end of the trial period.</li>
                <li>
                  Beta features are provided &quot;as is,&quot; may change at any time, and may be
                  discontinued without notice.
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">7. Acceptable Use</h2>
              <p className="mb-2">You agree not to misuse the Services. You will not:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Break the law or violate third-party rights.</li>
                <li>Attempt to access systems or data you do not have permission to access.</li>
                <li>Interfere with or disrupt the Services.</li>
                <li>Upload malware or harmful code.</li>
                <li>Use the Services to generate or distribute spam, deceptive content, or fraudulent messages.</li>
                <li>
                  Use the Services for high-risk activities where errors could lead to serious harm
                  (for example medical diagnosis, emergency response, critical infrastructure
                  control) unless explicitly agreed in writing.
                </li>
              </ul>
              <p className="mt-2">
                We may suspend or terminate your access if we reasonably believe you are violating
                these Terms.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">8. AI Outputs and Customer Responsibilities</h2>
              <p className="mb-2">
                The Services may generate outputs (for example emails, messages, summaries,
                classifications, recommendations) using AI (&quot;AI Outputs&quot;).
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>AI Outputs may be inaccurate, incomplete, or inappropriate and may not reflect current or correct information.</li>
                <li>
                  You are responsible for reviewing, validating, and approving AI Outputs before
                  using or relying on them, especially for legal, financial, or business-critical
                  decisions.
                </li>
                <li>
                  CodeSquad does not provide legal, tax, financial, or other professional advice
                  unless explicitly stated in writing.
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">9. Third-Party Services and Integrations</h2>
              <p className="mb-2">
                The Services may connect with Third-Party Services. By enabling integrations, you
                authorize us to access and process Customer Data as necessary to provide the
                integration.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Third-Party Services are governed by their own terms and privacy policies.</li>
                <li>
                  CodeSquad is not responsible for Third-Party Services&apos; availability, security,
                  functionality, or acts or omissions.
                </li>
                <li>
                  Integration performance may be affected by API limits, outages, or changes made by
                  the third party.
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">10. Customer Data and Privacy</h2>
              <p className="mb-2">
                You retain ownership of your Customer Data. You grant CodeSquad a limited license to
                host, store, process, transmit, and display Customer Data solely to provide and
                improve the Services, comply with law, and enforce these Terms.
              </p>
              <p>
                Our handling of personal data is described in our Privacy Policy:{" "}
                <a href="/privacy" className="text-primary hover:underline">
                  codesquad.ai/privacy
                </a>
                .
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">11. Intellectual Property</h2>
              <p className="mb-2">
                <span className="font-medium text-foreground">Our IP:</span> The Services, including
                software, templates, designs, and all related intellectual property, are owned by
                CodeSquad and its licensors. Except as expressly allowed, you may not copy, modify,
                distribute, sell, or lease any part of the Services.
              </p>
              <p>
                <span className="font-medium text-foreground">Your IP:</span> You own your Customer
                Data. If you provide feedback or suggestions, you grant us permission to use them
                without restriction or compensation.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">12. Confidentiality (If Applicable)</h2>
              <p>
                If you receive non-public information from us (or we receive non-public information
                from you) that is marked or reasonably understood as confidential, both parties
                agree to protect it and use it only for purposes related to the Services, except
                where disclosure is required by law.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">13. Security</h2>
              <p>
                We use reasonable administrative, technical, and organizational measures designed to
                protect Customer Data. However, no system is 100% secure, and we do not guarantee
                absolute security.
              </p>
              <p className="mt-2">
                You are responsible for configuring your integrations, permissions, approval steps,
                and access controls appropriately.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">14. Support and Service Levels</h2>
              <p>
                Support scope, response times, and any service-level commitments (if any) will be
                described on our website or in a separate written agreement or order form. We may
                change support policies from time to time.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">15. Suspension and Termination</h2>
              <p className="mb-2">You may stop using the Services at any time. We may suspend or terminate your access if:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>You violate these Terms.</li>
                <li>Your use poses a security risk.</li>
                <li>We are required to do so by law.</li>
              </ul>
              <p className="mt-2">
                Upon termination, your right to use the Services stops immediately. Where applicable,
                you may request export of your Customer Data within 14 days before deletion, subject
                to technical limits and legal requirements.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">16. Disclaimers</h2>
              <p className="uppercase text-foreground font-semibold">
                The Services are provided &quot;as is&quot; and &quot;as available.&quot; To the maximum
                extent permitted by law, CodeSquad disclaims all warranties, express or implied,
                including implied warranties of merchantability, fitness for a particular purpose,
                and non-infringement.
              </p>
              <p className="mt-2">We do not warrant that:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>The Services will be uninterrupted, error-free, or secure.</li>
                <li>AI Outputs will be accurate or suitable for your use case.</li>
                <li>Integrations will always work as expected.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">17. Limitation of Liability</h2>
              <p className="uppercase text-foreground font-semibold">
                To the maximum extent permitted by law, CodeSquad will not be liable for any
                indirect, incidental, special, consequential, or punitive damages, or any loss of
                profits, revenue, data, or goodwill, arising out of or related to your use of the
                Services.
              </p>
              <p className="mt-2">
                To the maximum extent permitted by law, CodeSquad&apos;s total liability for any claim
                arising out of or related to these Terms or the Services will not exceed the amount
                you paid to CodeSquad for the Services in the past 3 months preceding the event
                giving rise to the claim.
              </p>
              <p className="mt-2">
                Some jurisdictions do not allow certain limitations, so some of the above may not
                apply to you.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">18. Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless CodeSquad and its officers, directors,
                employees, and agents from any claims, liabilities, damages, losses, and expenses
                (including reasonable legal fees) arising from:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Your use of the Services.</li>
                <li>Your Customer Data.</li>
                <li>Your violation of these Terms.</li>
                <li>Your violation of third-party rights or applicable law.</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">19. Changes to These Terms</h2>
              <p>
                We may update these Terms from time to time. If we make material changes, we will
                provide notice (for example by posting on the website, in-app notice, or email). Your
                continued use of the Services after changes become effective means you accept the
                updated Terms.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">20. Governing Law and Dispute Resolution</h2>
              <p>
                These Terms are governed by the laws of Pakistan, without regard to conflict-of-law
                principles. Any disputes arising under these Terms will be resolved in the courts
                located in Lahore, Pakistan, unless a different dispute resolution method is
                specified in a separate written agreement.
              </p>
            </div>

            <div className="pt-4 border-t border-border/40">
              <h2 className="text-lg font-semibold text-foreground mb-2">21. Contact</h2>
              <p className="mb-2">If you have questions about these Terms, contact us:</p>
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
