import Link from 'next/link';
import AppStoreButtons from '@/components/ui/AppStoreButtons';

export default function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 text-center text-white overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: `linear-gradient(to top, rgba(17, 23, 20, 1) 0%, rgba(17, 23, 20, 0.7) 50%, rgba(17, 23, 20, 0) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA3-IKX4ELwS6hUpok-M-GlttyuECuZjG5uRdcOUI9RRD9QvzS9_SNA21MQNWn8d9jVQQr20ioefvcdmJE6yvk3wtJXsCTZFijxEtyGEF_usbhFiI0JnOxhv72m3_efF_xKqWxgc95JajWNvxoivS4TF04Mwkml1Tpydkmx0PmpIQ_d8A-dvigpK_MGUHwFg8n6u2hMaFqRaQMzp1QvxQ7qtNXfWUztPYvDANrUSGBGpWszD7oOpC5A46YbIx_Lj2Xv08vniUf9aO6D")`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--background-color)] to-transparent" />
      
      <div className="container mx-auto px-6 relative">
        <h1 className="text-4xl md:text-6xl font-bold !leading-tight mb-4">
          Effortless <span className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--warm-orange)] bg-clip-text text-transparent">Time Tracking</span>, <br /> Straight from Your Calendar
        </h1>
        
        <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-8">
          Where is My Time automatically logs time from your Google Calendar events. Stop switching between apps and focus on what truly matters.
        </p>
        
        <div className="max-w-2xl mx-auto mb-8">
          <div className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl p-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400/20 to-green-600/20 border border-green-400/30 flex items-center justify-center">
                  <span className="text-green-400 text-xl">🔒</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-green-400">Privacy-First</p>
                  <p className="text-xs text-gray-300">Data stays on your device</p>
                </div>
              </div>
              
              <div className="hidden sm:block w-px h-12 bg-white/20"></div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400/20 to-blue-600/20 border border-blue-400/30 flex items-center justify-center">
                  <span className="text-blue-400 text-xl">🌟</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-blue-400">Open Source</p>
                  <p className="text-xs text-gray-300">
                    <a 
                      href="https://github.com/whereismytime-app" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Verify on GitHub
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link href="#" className="btn-primary text-lg">
              Start Tracking for Free
            </Link>
            
            <a 
              href="https://github.com/whereismytime-app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-800/50 hover:bg-gray-700/50 text-white px-4 py-2 rounded-lg font-semibold transition-colors border border-gray-600"
            >
              <span className="material-symbols-outlined text-sm">star</span>
              Star on GitHub
            </a>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-[var(--text-secondary)] mb-4">
              Or download our mobile app:
            </p>
            <AppStoreButtons 
              googlePlayUrl="https://play.google.com/store/apps/details?id=com.whereismytime.app"
              appStoreUrl="https://apps.apple.com/app/whereismytime/id123456789"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
