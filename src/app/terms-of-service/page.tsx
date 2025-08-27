export default function TermsOfServicePage() {
  return (
    <div className="flex flex-1 justify-center py-16 lg:py-24">
      <div className="w-full max-w-4xl px-6 md:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent">
            Last updated: August 27, 2025
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-secondary)]">
            Please read these terms carefully before using Where is My Time services.
          </p>
        </div>

        <div className="space-y-10 text-lg leading-relaxed text-[var(--text-secondary)]">
          <div className="space-y-8">
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                1. Acceptance of Terms
              </h2>
              <p className="mb-4">
                By downloading, installing, or using the Where is My Time mobile application (&quot;App&quot;) or accessing our website, you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, do not use our services.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                2. Description of Service
              </h2>
              <p className="mb-4">
                Where is My Time is a time tracking application that integrates with Google Calendar to help users monitor and analyze how they spend their time. The App provides features including calendar integration, time tracking, analytics, and reporting.
              </p>
              <p className="mb-4">
                <strong className="text-[var(--text-primary)]">Open Source Transparency:</strong> Where is My Time is fully open source software. Our complete source code is publicly available on{' '}
                <a 
                  href="https://github.com/whereismytime-app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline"
                >
                  GitHub
                </a>
                , ensuring complete transparency in how we handle your data and operate our services.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                3. User Accounts and Registration
              </h2>
              <p className="mb-4">
                To use our services, you may be required to create an account. You are responsible for:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Providing accurate and complete information during registration</li>
                <li>Maintaining the security of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use of your account</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                4. Google Calendar Integration
              </h2>
              <p className="mb-4">
                Our App integrates with Google Calendar to provide time tracking functionality. <strong className="text-[var(--text-primary)]">Your calendar data remains private and secure - it stays on your device and in your Google Calendar account. We never store your calendar information on our servers.</strong> By using this feature, you grant us permission to:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Read your Google Calendar events</li>
                <li>Access calendar metadata necessary for time tracking</li>
                <li>Display your calendar information within the App</li>
              </ul>
              <p className="mb-4">
                You can revoke this access at any time through your Google account settings. <strong>We do not modify, delete, store, or share your Google Calendar data with anyone - it remains entirely under your control in your Google account.</strong>
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                5. Acceptable Use
              </h2>
              <p className="mb-4">
                You agree not to use our services to:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on the rights of others</li>
                <li>Upload malicious code or attempt to harm our systems</li>
                <li>Reverse engineer, decompile, or attempt to derive the source code</li>
                <li>Use the service for any commercial purpose without our written consent</li>
                <li>Share your account credentials with others</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                6. Subscription and Payment Terms
              </h2>
              <p className="mb-4">
                Some features of our App may require a paid subscription. By purchasing a subscription, you agree to:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Pay all applicable fees as described in the App</li>
                <li>Automatic renewal unless cancelled before the renewal date</li>
                <li>Our refund policy as outlined in the respective app stores</li>
              </ul>
              <p className="mb-4">
                Subscription management and cancellations are handled through the respective app store (Google Play Store or Apple App Store) according to their terms and policies.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                7. Intellectual Property Rights
              </h2>
              <p className="mb-4">
                The App and all its content, features, and functionality are owned by Where is My Time and are protected by copyright, trademark, and other intellectual property laws. You are granted a limited, non-exclusive, non-transferable license to use the App for personal, non-commercial purposes.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                8. Data and Privacy
              </h2>
              <p className="mb-4">
                Your privacy is important to us. Our collection, use, and protection of your personal information is governed by our{' '}
                <a 
                  className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline"
                  href="/privacy-policy"
                >
                  Privacy Policy
                </a>
                , which is incorporated into these Terms by reference.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                9. Service Availability and Modifications
              </h2>
              <p className="mb-4">
                We strive to provide reliable service but cannot guarantee that the App will be available at all times or free from interruptions. We reserve the right to:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Modify, suspend, or discontinue any part of the service</li>
                <li>Update these Terms with notice to users</li>
                <li>Perform maintenance and updates as needed</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                10. Termination
              </h2>
              <p className="mb-4">
                Either party may terminate this agreement at any time. We may terminate or suspend your access immediately if you violate these Terms. Upon termination:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Your right to use the App ceases immediately</li>
                <li>We may delete your account and data according to our data retention policy</li>
                <li>Provisions regarding liability, indemnification, and governing law survive termination</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                11. Disclaimers and Limitation of Liability
              </h2>
              <p className="mb-4">
                THE APP IS PROVIDED &quot;AS IS&quot; WITHOUT WARRANTIES OF ANY KIND. WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
              <p className="mb-4">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING FROM YOUR USE OF THE APP.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                12. Indemnification
              </h2>
              <p className="mb-4">
                You agree to indemnify and hold harmless Where is My Time from any claims, damages, or expenses arising from your use of the App or violation of these Terms.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                13. Governing Law and Dispute Resolution
              </h2>
              <p className="mb-4">
                These Terms are governed by the laws of [Your Jurisdiction]. Any disputes will be resolved through binding arbitration in accordance with the rules of [Arbitration Organization], except that either party may seek injunctive relief in court.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                14. Changes to Terms
              </h2>
              <p className="mb-4">
                We may update these Terms from time to time. We will notify users of material changes by posting the updated Terms in the App and on our website with a new &quot;Last updated&quot; date. Your continued use of the App after changes become effective constitutes acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                15. Contact Information
              </h2>
              <p className="mb-4">
                If you have any questions about these Terms, please contact us at{' '}
                <a 
                  className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline" 
                  href="mailto:support@whereismytime.com"
                >
                  support@whereismytime.com
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                16. Severability
              </h2>
              <p className="mb-4">
                If any provision of these Terms is found to be unenforceable, the remaining provisions will continue in full force and effect.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
