export default function DataDeletionPage() {
  return (
    <div className="flex flex-1 justify-center py-16 lg:py-24">
      <div className="w-full max-w-4xl px-6 md:px-8">
        <div className="mb-12 text-center">
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Data Deletion Instructions
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-secondary)]">
            Learn how to delete your account and personal data from Where is My Time. As an open source application, our data handling practices are fully transparent and verifiable on{' '}
            <a 
              href="https://github.com/whereismytime-app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline"
            >
              GitHub
            </a>
            .
          </p>
        </div>

        <div className="space-y-10 text-lg leading-relaxed text-[var(--text-secondary)]">
          <div className="space-y-8">
            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                How to Delete Your Account
              </h2>
              <p className="mb-4">
                You can delete your Where is My Time account and all associated data through the following methods:
              </p>
              <div className="bg-black/10 rounded-lg p-6 mb-6">
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Method 1: In-App Deletion</h3>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Open the Where is My Time app</li>
                  <li>Go to Settings or Account Settings</li>
                  <li>Select &quot;Delete Account&quot;</li>
                  <li>Confirm your decision</li>
                  <li>Your account and data will be permanently deleted within 30 days</li>
                </ol>
              </div>
              <div className="bg-black/10 rounded-lg p-6 mb-6">
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">Method 2: Email Request</h3>
                <p className="mb-4">
                  Send an email to{' '}
                  <a 
                    className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline" 
                    href="mailto:support@whereismytime.com"
                  >
                    support@whereismytime.com
                  </a>
                  {' '}with the subject line &quot;Account Deletion Request&quot; and include:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Your registered email address</li>
                  <li>Your account username (if applicable)</li>
                  <li>Confirmation that you want to permanently delete your account</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                What Data Will Be Deleted
              </h2>
              <p className="mb-4">
                When you delete your account, the following information will be permanently removed:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Your account information (name, email, profile details)</li>
                <li>All time tracking data and analytics</li>
                <li>App preferences and settings</li>
                <li>Cached Google Calendar data</li>
                <li>Any support conversation history</li>
                <li>All personal data associated with your account</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Google Calendar Access Revocation
              </h2>
              <p className="mb-4">
                To revoke our access to your Google Calendar independently:
              </p>
              <ol className="list-decimal list-inside mb-4 space-y-2">
                <li>Go to your Google Account settings</li>
                <li>Navigate to &quot;Security&quot; section</li>
                <li>Find &quot;Third-party apps with account access&quot;</li>
                <li>Locate &quot;Where is My Time&quot; and click &quot;Remove Access&quot;</li>
              </ol>
              <p className="mb-4">
                Note: This will stop our app from accessing your calendar but will not delete your Where is My Time account.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Timeline and Process
              </h2>
              <div className="bg-black/10 rounded-lg p-6">
                <ul className="space-y-3">
                  <li><strong>Immediate:</strong> Your account will be deactivated and you will lose access to the app</li>
                  <li><strong>Within 7 days:</strong> Your data will be removed from active systems</li>
                  <li><strong>Within 30 days:</strong> All data will be permanently deleted from backups and archives</li>
                  <li><strong>Confirmation:</strong> You will receive an email confirmation once deletion is complete</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Important Notes
              </h2>
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-6">
                <ul className="space-y-2">
                  <li>⚠️ <strong>Account deletion is permanent and cannot be undone</strong></li>
                  <li>⚠️ Make sure to export any data you want to keep before deletion</li>
                  <li>⚠️ Active subscriptions should be cancelled through the app store</li>
                  <li>⚠️ Some anonymized analytics data may be retained for service improvement</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Data Export Before Deletion
              </h2>
              <p className="mb-4">
                If you want to keep a copy of your data before deletion, please contact us at{' '}
                <a 
                  className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline" 
                  href="mailto:support@whereismytime.com"
                >
                  support@whereismytime.com
                </a>
                {' '}with a data export request. We will provide your information in a commonly used format within 7 days.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                Need Help?
              </h2>
              <p className="mb-4">
                If you have any questions about the data deletion process or need assistance, please contact our support team at{' '}
                <a 
                  className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline" 
                  href="mailto:support@whereismytime.com"
                >
                  support@whereismytime.com
                </a>
                . We&apos;re here to help ensure your privacy rights are respected.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
