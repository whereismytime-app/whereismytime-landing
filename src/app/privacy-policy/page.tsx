export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-1 justify-center py-16 lg:py-24">
      <div className="w-full max-w-4xl px-6 md:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent">
            Last updated: October 26, 2024
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-secondary)]">
            Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
          </p>
        </div>

        <div className="space-y-10 text-lg leading-relaxed text-[var(--text-secondary)]">
          <div className="space-y-8">
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Information We Collect
              </h2>
              <p className="mb-4">
                We collect information that you provide directly to us when you use our services. This includes your name, email address, and any other information you choose to provide. We also collect information automatically when you use our services, such as your IP address, device information, and usage data. Specifically, to integrate with Google Calendar, we require access to your calendar data, which is handled securely and used solely for the purpose of time tracking.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                How We Use Your Information
              </h2>
              <p className="mb-4">
                We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to personalize your experience. Your Google Calendar data is used to display your events within Where is My Time and to create time entries based on those events. We may also use anonymized and aggregated information for research and development purposes to enhance our app&apos;s functionality.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Information Sharing and Disclosure
              </h2>
              <p className="mb-4">
                We do not sell your personal data. We may share your information with third-party service providers who assist us in providing our services, such as cloud hosting. We may also disclose your information if required by law or if we believe it is necessary to protect our rights or the rights of others.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Data Security
              </h2>
              <p className="mb-4">
                We take reasonable measures to protect your information from unauthorized access, use, or disclosure. We use industry-standard encryption for data in transit and at rest. However, no method of transmission over the internet or electronic storage is completely secure, so we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Your Choices
              </h2>
              <p className="mb-4">
                You have control over your data. You may access, update, or delete your information through your account settings. You can also revoke our access to your Google Calendar at any time through your Google account settings. You may also opt-out of receiving promotional communications from us by following the instructions in those communications.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Changes to This Privacy Policy
              </h2>
              <p className="mb-4">
                We may update this privacy policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the new privacy policy on our website and updating the &quot;Last updated&quot; date.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Contact Us
              </h2>
              <p className="mb-4">
                If you have any questions about this privacy policy or our data practices, please contact us at{' '}
                <a 
                  className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline" 
                  href="mailto:support@whereismytime.com"
                >
                  support@whereismytime.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
