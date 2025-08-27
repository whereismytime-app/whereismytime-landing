export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-1 justify-center py-16 lg:py-24">
      <div className="w-full max-w-4xl px-6 md:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent">
            Last updated: August 27, 2025
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-secondary)]">
            Your privacy is our priority. <strong className="text-[var(--text-primary)]">Your data stays on your device and in your Google Calendar</strong> - we don&apos;t store your personal calendar information on our servers.
          </p>
        </div>

        <div className="space-y-10 text-lg leading-relaxed text-[var(--text-secondary)]">
          <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-lg p-6 mb-8">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 flex items-center">
              🔒 Privacy-First & Open Source
            </h3>
            <p className="text-[var(--text-primary)] font-semibold mb-2">
              Your calendar data stays exactly where it belongs - on your device and in your Google Calendar.
            </p>
            <p className="mb-3">
              Unlike other time tracking apps, Where is My Time operates with a privacy-first approach. We only read your calendar events temporarily to display them in the app and create time entries. <strong>We do not store, backup, or transfer your calendar data to our servers.</strong> This means zero risk to your privacy and complete control over your personal information.
            </p>
            <p className="text-[var(--text-primary)] font-semibold">
              🌟 <strong>Fully Open Source:</strong> Our code is publicly available on{' '}
              <a 
                href="https://github.com/whereismytime-app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline"
              >
                GitHub
              </a>
              , so you can verify our privacy practices yourself. Complete transparency, zero hidden code.
            </p>
          </div>
          <div className="space-y-8">
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Information We Collect
              </h2>
              <p className="mb-4">
                We collect information that you provide directly to us when you use our services. This includes your name, email address, and any other information you choose to provide. We also collect information automatically when you use our services, such as your IP address, device information, and usage data. 
              </p>
              <p className="mb-4">
                <strong className="text-[var(--text-primary)]">Important: Your Google Calendar Data</strong> - To integrate with Google Calendar, we require read-access to your calendar data. However, <strong>this data is only accessed temporarily and is never stored on our servers.</strong> Your calendar information remains solely on your device and in your Google Calendar account. We only read calendar events to display them within the app interface for time tracking purposes.
              </p>
              <p className="mb-4">
                <strong>Device Information:</strong> We may collect information about your mobile device, including device model, operating system version, unique device identifiers, and mobile network information.
              </p>
              <p className="mb-4">
                <strong>Usage Information:</strong> We collect information about how you use our app, including features used, time spent in the app, and interaction patterns to improve our services.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Third-Party Services and Analytics
              </h2>
              <p className="mb-4">
                Our app may use third-party services for analytics, crash reporting, and performance monitoring. These services may collect information about your device and app usage:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li><strong>Google Analytics:</strong> For app usage analytics and user behavior insights</li>
                <li><strong>Firebase:</strong> For authentication, database services, and crash reporting</li>
                <li><strong>Google Play Services:</strong> For Google Calendar integration and authentication</li>
              </ul>
              <p className="mb-4">
                These third-party services have their own privacy policies governing their use of information.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                How We Use Your Information
              </h2>
              <p className="mb-4">
                We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to personalize your experience. <strong>Your Google Calendar data is accessed only for display purposes within Where is My Time and to create time entries based on those events - it is never stored on our servers.</strong> We may use anonymized and aggregated app usage information (not calendar data) for research and development purposes to enhance our app&apos;s functionality.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Information Sharing and Disclosure
              </h2>
              <p className="mb-4">
                We do not sell your personal data. <strong>Most importantly, we do not store or share your Google Calendar data at all - it stays on your device and in your Google account.</strong> We may share limited account information with third-party service providers who assist us in providing our services, such as cloud hosting for app functionality (not calendar data storage). We may also disclose your information if required by law or if we believe it is necessary to protect our rights or the rights of others.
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
                Data Retention
              </h2>
              <p className="mb-4">
                We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this privacy policy. Specifically:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li><strong>Account Information:</strong> Retained until you delete your account</li>
                <li><strong>Google Calendar Data:</strong> <span className="text-[var(--text-primary)] font-semibold">Never stored on our servers - remains only on your device and Google account</span></li>
                <li><strong>Usage Analytics:</strong> Anonymized app usage data (not calendar content) may be retained for up to 2 years for service improvement</li>
                <li><strong>Support Communications:</strong> Retained for 3 years to provide ongoing support</li>
              </ul>
              <p className="mb-4">
                When you delete your account, we will delete your personal information within 30 days, except where we are required to retain it for legal or regulatory purposes.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                International Data Transfers
              </h2>
              <p className="mb-4">
                Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards, including standard contractual clauses approved by relevant authorities.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Children&apos;s Privacy (COPPA Compliance)
              </h2>
              <p className="mb-4">
                Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information promptly.
              </p>
              <p className="mb-4">
                If you are a parent or guardian and believe your child has provided us with personal information, please contact us at{' '}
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
                Your Choices and Controls
              </h2>
              <p className="mb-4">
                You have control over your data. You may access, update, or delete your information through your account settings. You can also revoke our access to your Google Calendar at any time through your Google account settings. You may also opt-out of receiving promotional communications from us by following the instructions in those communications.
              </p>
              <p className="mb-4">
                <strong>Account Deletion:</strong> You can delete your account at any time through the app settings. This will remove all your personal data from our systems within 30 days.
              </p>
              <p className="mb-4">
                <strong>Data Export:</strong> You can request a copy of your data by contacting us. We will provide your information in a commonly used, machine-readable format.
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
