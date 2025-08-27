import Link from 'next/link';

export default function PlansPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for individuals getting started',
      buttonText: 'Get Started',
      buttonStyle: 'bg-[var(--border-color)] text-white hover:bg-[var(--text-secondary)]',
      features: [
        'Basic time tracking',
        'Google Calendar integration',
        'Limited reports'
      ],
      popular: false
    },
    {
      name: 'Pro',
      price: '$9',
      period: '/month',
      description: 'Best for professionals and small teams',
      buttonText: 'Upgrade',
      buttonStyle: 'btn-primary',
      features: [
        'Advanced time tracking',
        'Google Calendar integration',
        'Detailed reports',
        'Team collaboration'
      ],
      popular: true
    },
    {
      name: 'Business',
      price: '$19',
      period: '/month',
      description: 'For larger teams and organizations',
      buttonText: 'Contact Us',
      buttonStyle: 'bg-[var(--border-color)] text-white hover:bg-[var(--text-secondary)]',
      features: [
        'All Pro features',
        'Priority support',
        'Custom branding',
        'Dedicated account manager'
      ],
      popular: false
    }
  ];

  const faqs = [
    {
      question: 'What is Where is My Time?',
      answer: 'Where is My Time is a time-tracking application that seamlessly integrates with Google Calendar, allowing you to track your time directly from your calendar events. It provides detailed reports and insights to help you manage your time effectively.'
    },
    {
      question: 'How does the Google Calendar integration work?',
      answer: 'Where is My Time connects to your Google Calendar and automatically tracks time based on your scheduled events. You can categorize events and generate reports to see how your time is allocated throughout the day.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards including Visa, MasterCard, American Express, and Discover. We also support PayPal for convenient and secure payments.'
    }
  ];

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-black text-white sm:text-5xl lg:text-6xl">
          Choose the plan that&apos;s right for you
        </h1>
        <p className="mt-4 text-lg text-[var(--text-secondary)]">
          Simple, transparent pricing for all your time tracking needs.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-4">
        {plans.map((plan, index) => (
          <div 
            key={index}
            className={`flex flex-col gap-6 rounded-2xl p-8 ${
              plan.popular 
                ? 'relative border-2 border-[var(--primary-color)] bg-[var(--card-bg-color)] shadow-2xl shadow-[var(--primary-color)]/20' 
                : 'border border-[var(--border-color)] bg-[var(--card-bg-color)]'
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 -translate-y-1/2 rounded-full bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
                Most Popular
              </div>
            )}
            
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-white">{plan.name}</h2>
              <p className="flex items-baseline gap-1 text-white">
                <span className="text-5xl font-black tracking-tighter">{plan.price}</span>
                <span className="text-lg font-bold">{plan.period}</span>
              </p>
            </div>
            
            <Link 
              href="#" 
              className={`flex w-full cursor-pointer items-center justify-center rounded-full h-12 px-6 text-base font-bold leading-normal tracking-wide transition-all ${plan.buttonStyle}`}
            >
              {plan.buttonText}
            </Link>
            
            <ul className="space-y-4 text-white">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center gap-3">
                  <svg 
                    className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent flex-shrink-0" 
                    fill="none" 
                    height="24" 
                    stroke="currentColor" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24" 
                    width="24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>
        
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <details 
              key={index}
              className="group rounded-xl border border-[var(--border-color)] bg-[var(--card-bg-color)] p-6"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-white list-none">
                <h3 className="text-lg font-medium">{faq.question}</h3>
                <span className="relative size-5">
                  <svg 
                    className="absolute inset-0 size-5 opacity-100 group-open:opacity-0 transition-opacity" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg 
                    className="absolute inset-0 size-5 opacity-0 group-open:opacity-100 transition-opacity" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
