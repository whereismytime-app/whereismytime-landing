import Link from 'next/link';
import Image from 'next/image';

export default function FeaturesPage() {
  const features = [
    {
      icon: 'shield',
      title: 'Privacy-First & Open Source',
      description: 'Your calendar data never leaves your device or Google account. Our code is fully open source on GitHub - verify our privacy practices yourself.'
    },
    {
      icon: 'calendar_month',
      title: 'Google Calendar Integration',
      description: 'Sync your Google Calendar events with Where is My Time to automatically track time spent on meetings, tasks, and appointments.'
    },
    {
      icon: 'smart_toy',
      title: 'Automatic Time Tracking',
      description: 'Where is My Time intelligently tracks your activities based on your calendar events, eliminating manual time entry.'
    },
    {
      icon: 'monitoring',
      title: 'Detailed Reports',
      description: 'Generate comprehensive reports to analyze your time allocation, identify trends, and optimize your workflow.'
    }
  ];

  const visualizations = [
    {
      title: 'Calendar View',
      description: 'View your time-tracked activities directly within your Google Calendar, providing a visual representation of your day.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmQhhiv7wHozyNnXYQ64lHSl6xe3UGUl6wIlV-X4P1vtb77HYMiYWL3NFRVzm-tYbodlFgbUKfuTPUR_hM5y1nwRgsyI2mzWMbAsg2sUQyz1Df6dgOnH7Y4e7OOpZgJB-wDBj-rh358ftU9dO5dcQIgeT4Tll8aGmHz8bu_RS6FAj_qwYbq_e9Ns6trwZglEnOFc0Q2yb0ZImS2bgq_KxM9QDSyLlnVXlxCYfykLmskf17Xg2wiw8WRYGV9u_x6pawAa9LS3ETc4cK'
    },
    {
      title: 'Reporting Dashboard',
      description: 'Access a comprehensive dashboard with detailed reports on your time allocation across different activities and projects.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVBfDpf0XXQruGR6F4jQw14VejdNdQTt_N7STdFFv2e_oduBCUEG4yUM5r2ppvBpHRyChPg0hdSaBA7pxFyaX_QiKGVUNL4T34-dIUQBVYiUhWfpcvHH7icqgwLKV0DCbFcOJ1rZDCTuYZ1EnFi-Oj2yny59N_dkhDfqQe_XTxwHTdQlMjPLSG1Us5TWzcqLuiOa-IiNjjvmQBQphn5MFXAymd8Q1c34_0U6ATG1JXfq1UjBHSbqhBP3qvL3ZETvwNAS0IwKAd9Wwz'
    },
    {
      title: 'Activity Categorization',
      description: 'Categorize your activities to gain insights into how your time is distributed, enabling better prioritization.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKvtyFsOiH_TkKWWyo8wdNEOdx51vawxSg2PWgkUNYL1VZQVLp8jAaoRidW6E8dL5d0U4fuTB3CnsYgdzynun5Q6yrwtK7O0sEAy7-x8IlZiTn-pfYBGRxzRH4ZbeDPXsBvlntNSCK3NGoCOIZfkqjNrdGN_CmTxRd9XDi67ZWu9bwsewKc1ZMZ5h7ximyKCejnDlM9-dZ6_1Xj3K6oZ0pRlxlhD4ahY6Kp_p1Y3Xd1ibRp0nwL4gRzht0SeNef3FS5rWdDvs7GxL0'
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section 
        className="relative mb-20 flex min-h-[500px] flex-col items-start justify-end rounded-2xl bg-cover bg-center p-8 text-white shadow-lg"
        style={{
          backgroundImage: `linear-gradient(to top, rgba(17, 23, 20, 0.9) 20%, rgba(17, 23, 20, 0) 70%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAPmkiOv4qWnfK0JK6EZ-5yBSAkbuFlrFY4xvQqTWHHiYK9tIGr_m34_tVorAbQwIP1cqCNsm53AbHbn5Dn-kq6At6LkgdymB33s6AVVa9XcYQOsOrfm5WonimNll1XQ7YlSwBh-1_n1h4zM38Gas0IOvouBi_5HXA4F0BYLIlhNMPXtuJi5JMAUDrClB-yVsj-VjuT2q4QZIUTmfkjE8P2FUshzimmyH-qFKenHdtcn19sxyGp3xjEGvtpxnSSqNBjaqm-E9WxWsAr")`
        }}
      >
        <div className="max-w-3xl">
          <h1 className="text-4xl font-black leading-tight tracking-tighter md:text-5xl lg:text-6xl">
            Seamless <span className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent">Time Tracking</span> with Google Calendar Integration
          </h1>
          <p className="mt-4 text-lg font-normal text-[var(--text-secondary)]">
            Effortlessly track your time directly within your Google Calendar. <strong className="text-green-400">Your data stays private - on your device and in your Google account only.</strong> <strong className="text-blue-400">Fully open source on GitHub for complete transparency.</strong> Visualize your day, categorize activities, and generate insightful reports to optimize your productivity.
          </p>
          <Link href="#" className="btn-primary mt-8 inline-block text-center py-3 px-6">
            Get Started for Free
          </Link>
        </div>
      </section>

      {/* Privacy & Open Source Highlight Section */}
      <section className="mb-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 p-8 text-center">
            <div className="flex justify-center gap-4 mb-4">
              <div className="bg-green-500/20 p-3 rounded-full">
                <span className="material-symbols-outlined text-3xl text-green-400">security</span>
              </div>
              <div className="bg-blue-500/20 p-3 rounded-full">
                <span className="material-symbols-outlined text-3xl text-blue-400">code</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Privacy-First & Open Source Transparency
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-6">
              Unlike other time tracking apps that store your sensitive calendar data on remote servers, Where is My Time operates with a <strong className="text-green-400">privacy-first approach</strong> and <strong className="text-blue-400">complete open source transparency</strong>. Your calendar information never leaves your device or Google account, and you can verify this yourself by reviewing our code.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div className="text-center">
                <h3 className="text-xl font-bold text-green-400 mb-3">🔒 Privacy Protection</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-xl text-green-400 mb-1">smartphone</span>
                    <p className="text-xs text-green-300 font-semibold">Stays on Device</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-xl text-green-400 mb-1">cloud_off</span>
                    <p className="text-xs text-green-300 font-semibold">No Server Storage</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-xl text-green-400 mb-1">lock</span>
                    <p className="text-xs text-green-300 font-semibold">Zero Risk</p>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-blue-400 mb-3">🌟 Open Source</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-xl text-blue-400 mb-1">visibility</span>
                    <p className="text-xs text-blue-300 font-semibold">Transparent Code</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-xl text-blue-400 mb-1">verified</span>
                    <p className="text-xs text-blue-300 font-semibold">Verifiable</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-xl text-blue-400 mb-1">group</span>
                    <p className="text-xs text-blue-300 font-semibold">Community</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="https://github.com/whereismytime-app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <span className="material-symbols-outlined">code</span>
                View Source Code
              </a>
              <div className="flex items-center gap-2">
                <Image 
                  src="https://img.shields.io/github/stars/whereismytime-app?style=social&logo=github" 
                  alt="GitHub Stars" 
                  width={120}
                  height={24}
                  className="h-6"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mb-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Powerful Features, Effortless Control
          </h2>
          <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">
            Where is My Time offers a suite of features designed to streamline your time management and boost your efficiency.
          </p>
        </div>
        
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`flex flex-col gap-4 rounded-xl border p-6 card-hover ${
                index === 0 ? 'border-green-500/30 bg-green-500/5' : 'border-[var(--border-color)] bg-[var(--card-bg-color)]'
              }`}
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg border ${
                index === 0 
                  ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30' 
                  : 'bg-gradient-to-br from-[var(--primary-color)]/20 to-[var(--warm-orange)]/20 border-[var(--primary-color)]/30'
              }`}>
                <span className={`material-symbols-outlined ${
                  index === 0 
                    ? 'text-green-400' 
                    : 'bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent'
                }`}>
                  {feature.icon}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">
                {feature.title}
              </h3>
              <p className="text-base text-[var(--text-secondary)]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Visualization Section */}
      <section className="mb-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Visualize and Analyze Your Time
          </h2>
          <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">
            Gain a clear understanding of how you spend your time with Where is My Time&apos;s intuitive visualization and reporting tools.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">
          {visualizations.map((item, index) => (
            <div key={index} className="group flex flex-col gap-4">
              <div className="w-full transform overflow-hidden rounded-xl shadow-lg transition-transform duration-500 ease-in-out group-hover:scale-105">
                <div 
                  className="aspect-video w-full bg-cover bg-center"
                  style={{ backgroundImage: `url("${item.image}")` }}
                />
              </div>
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="text-base text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-2xl bg-[var(--card-bg-color)] py-16 px-6 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to Take Control of Your Time?
          </h2>
          <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">
            Start your free trial today and experience the power of seamless time tracking with Where is My Time.
          </p>
          <Link href="#" className="btn-primary mt-10 inline-block py-3 px-8">
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
}
