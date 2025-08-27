import Link from 'next/link';

export default function FAQPage() {
  const faqs = [
    {
      question: 'How does Where is My Time integrate with Google Calendar?',
      answer: 'Where is My Time seamlessly connects to your Google Calendar. Once authorized, it automatically syncs your events, allowing you to track time against them directly within our app without any manual entry.'
    },
    {
      question: 'Can I track time for specific events in my calendar?',
      answer: 'Yes, absolutely! Where is My Time allows you to start and stop timers for any event in your Google Calendar. You can also manually add time entries and associate them with specific calendar events for accurate tracking.'
    },
    {
      question: 'Is my calendar data secure?',
      answer: 'Your privacy and data security are our top priorities. We use industry-standard encryption protocols to protect your data. We only request read-only access to your calendar events and never store sensitive information.'
    },
    {
      question: 'What happens if I disconnect my calendar?',
      answer: 'If you disconnect your Google Calendar, Where is My Time will no longer be able to sync new events. However, all your previously tracked time data will remain safe in your Where is My Time account. You can reconnect your calendar at any time to resume syncing.'
    },
    {
      question: 'How do I get started with Where is My Time?',
      answer: 'Getting started is easy! Simply sign up for a free account, connect your Google Calendar, and you can begin tracking your time immediately. No credit card required to start.'
    }
  ];

  return (
    <div className="flex flex-1 justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-[var(--text-secondary)]">
            Find answers to common questions about Where is My Time.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details 
              key={index}
              className="group rounded-xl border border-transparent bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-[var(--primary-color)]/50"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 list-none">
                <h3 className="text-lg font-medium text-white">{faq.question}</h3>
                <span className="material-symbols-outlined transition-transform duration-300 ease-in-out group-open:rotate-180 bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent">
                  expand_more
                </span>
              </summary>
              <p className="mt-4 text-base text-[var(--text-secondary)]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-[var(--text-secondary)]">Still have questions?</p>
          <Link 
            href="mailto:support@whereismytime.com" 
            className="mt-2 inline-block text-lg font-medium bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent hover:underline"
          >
            Contact our support team
          </Link>
        </div>
      </div>
    </div>
  );
}
