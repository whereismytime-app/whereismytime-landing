export default function FeaturesSection() {
  const features = [
    {
      icon: 'shield',
      title: 'Privacy-First & Open Source',
      description: 'Your calendar data never leaves your device or Google account. Plus, our code is fully open source on GitHub - complete transparency, zero hidden practices.'
    },
    {
      icon: 'auto_timer',
      title: 'Automatic Logging',
      description: 'No more manual timers. Where is My Time automatically logs your time based on the events scheduled in your Google Calendar.'
    },
    {
      icon: 'sell',
      title: 'Category Mapping',
      description: 'Assign projects, clients, or tasks to your calendar events. Get a clear, categorized overview of where your time goes.'
    },
    {
      icon: 'bar_chart',
      title: 'Insightful Reporting',
      description: 'Visualize your time with detailed reports. Understand your productivity, bill clients accurately, and optimize your schedule.'
    }
  ];

  return (
    <section className="py-20 md:py-32" id="features">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent font-semibold tracking-wider">FEATURES</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">
            Everything You Need to <span className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent">Boost Productivity</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] mt-4">
            Our features are designed to make time tracking seamless and insightful, integrating perfectly with your existing workflow.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`bg-[var(--card-bg-color)] p-8 rounded-2xl border text-center flex flex-col items-center card-hover ${
                index === 0 ? 'border-green-500/30 bg-green-500/5' : 'border-[var(--border-color)]'
              }`}
            >
              <div className={`p-4 rounded-full mb-6 border ${
                index === 0 
                  ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30' 
                  : 'bg-gradient-to-br from-[var(--primary-color)]/20 to-[var(--warm-orange)]/20 border-[var(--primary-color)]/30'
              }`}>
                <span className={`material-symbols-outlined text-4xl ${
                  index === 0 
                    ? 'text-green-400' 
                    : 'bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent'
                }`}>
                  {feature.icon}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-[var(--text-secondary)]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
