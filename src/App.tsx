import React, { useState } from 'react';
import { 
  Download, 
  Smartphone, 
  ShieldCheck, 
  Bell, 
  Compass, 
  BookOpen, 
  Heart, 
  CheckCircle2, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const videoRef = React.useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-emerald-600 selection:text-white">
      
      {/* Top Bar (Light Theme) */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-slate-200 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          
          {/* Brand Wordmark */}
          <a href="#" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-sm ring-2 ring-emerald-600/20 group-hover:ring-emerald-600 transition-all">
              <img 
                src="/assets/aistudio/ic_launcher_7d5f4ef2.png" 
                alt="Masjid Connect App Icon" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
                Masjid Connect
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-600"></span>
              </span>
              <span className="text-xs text-emerald-700 font-semibold">Official Android App</span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0">Features</a>
            <a href="#video-demo" className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0">Video Preview</a>
            <a href="#download" className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0">Download APK</a>
            <a href="#installation" className="hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0">Installation Guide</a>
          </nav>

          {/* Primary Action */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a 
              href="/app-release.apk" 
              download="MasjidConnect-release.apk"
              className="px-5 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 transform active:scale-95"
            >
              <Download className="w-4 h-4" />
              Download APK
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a 
              href="/app-release.apk" 
              download="MasjidConnect-release.apk"
              className="px-3 py-2 text-xs font-bold text-white bg-emerald-600 rounded-lg flex items-center gap-1.5 shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              APK
            </a>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col space-y-3 text-base font-medium">
              <a 
                href="#features" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-700 hover:text-emerald-700 py-1"
              >
                Features
              </a>
              <a 
                href="#video-demo" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-700 hover:text-emerald-700 py-1"
              >
                Video Preview
              </a>
              <a 
                href="#download" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-700 hover:text-emerald-700 py-1"
              >
                Download APK
              </a>
              <a 
                href="#installation" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-700 hover:text-emerald-700 py-1"
              >
                Installation Guide
              </a>
            </nav>
            <div className="pt-2 flex flex-col gap-3">
              <a 
                href="/app.apk" 
                download="MasjidConnect.apk"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-emerald-600/30"
              >
                <Download className="w-4 h-4" />
                Direct Download APK (v2.4)
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section with Masjid Background Image at Top */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 lg:py-24">
        {/* Background Image with Light Scrim */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/aistudio/masjid-exterior-sky_029b78f3.png" 
            alt="Masjid Exterior" 
            className="w-full h-full object-cover object-center scale-105 transform animate-in fade-in duration-1000"
            referrerPolicy="no-referrer"
          />
          {/* Light Theme Gradients for Crystal Clear Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/70 to-slate-900/50"></div>
          <div className="absolute inset-0 bg-emerald-950/30"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold mb-6 shadow-sm backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Official Android Release • v2.4 Stable Build</span>
          </div>

          {/* App Icon Marquee in Hero */}
          <div className="mb-6 relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-emerald-400 to-amber-400 rounded-3xl blur-lg opacity-50 group-hover:opacity-80 transition duration-500"></div>
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/80 bg-white mx-auto">
              <img 
                src="/assets/aistudio/ic_launcher_7d5f4ef2.png" 
                alt="Masjid Connect App Icon" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 max-w-4xl text-wrap leading-tight drop-shadow-md">
            Stay Connected With Your Masjid Anytime, Anywhere
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-200 mb-10 max-w-2xl text-wrap leading-relaxed drop-shadow">
            Get accurate prayer times, instant Athan notifications, precise Qibla direction, daily Quran verses, and direct announcements from your local community.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a 
              href="/app-release.apk" 
              download="MasjidConnect-release.apk"
              className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-3 text-base group transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
              <span>Download Masjid App (.APK)</span>
            </a>
            <a 
              href="#video-demo" 
              className="w-full sm:w-auto px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/30 backdrop-blur-md transition-all flex items-center justify-center gap-2 text-base"
            >
              <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              <span>Watch Video Tour</span>
            </a>
          </div>

          {/* Trust points */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20 text-slate-200 text-xs sm:text-sm font-medium w-full max-w-3xl">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% Virus-Free & Secure</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Android 6.0+ Compatible</span>
            </div>
            <div className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Lightweight (18.4 MB)</span>
            </div>
          </div>

        </div>
      </section>

      {/* Video Showcase Section (Looping Video) */}
      <section id="video-demo" className="py-20 bg-white border-t border-b border-slate-200 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Interactive Walkthrough</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Experience the App in Action
            </h3>
            <p className="text-slate-600 text-sm sm:text-base">
              Watch how easy it is to check daily prayer timings, listen to Quran recitations, and stay updated with community events.
            </p>
          </div>

          {/* Video Player Container */}
          <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 group">
            
            {/* Video Element with Loop */}
            <div className="relative aspect-video w-full bg-slate-900 flex items-center justify-center">
              <video 
                ref={videoRef}
                autoPlay 
                muted 
                loop 
                playsInline
                className="w-full h-full object-cover"
                poster="/assets/aistudio/masjid-exterior-sky_029b78f3.png"
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-and-mosque-at-sunset-42111-large.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Video Overlay Controls on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-6">
                
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-medium text-white border border-white/10 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    Looping Preview
                  </span>
                  <button 
                    onClick={toggleMute}
                    className="p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/80 transition-all border border-white/10"
                    aria-label="Toggle mute"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex justify-center">
                  <button 
                    onClick={togglePlay}
                    className="p-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl backdrop-blur-md transition-all transform hover:scale-105"
                    aria-label="Play or Pause"
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white" />}
                  </button>
                </div>

                <div className="text-center text-xs text-slate-200 font-medium">
                  Masjid Connect App • Interface Walkthrough & Features
                </div>

              </div>
            </div>

            {/* Video Bar Info */}
            <div className="p-6 sm:p-8 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Ready to install on your phone?</h4>
                  <p className="text-xs text-slate-600">Download the APK file directly to your Android device.</p>
                </div>
              </div>
              <a 
                href="/app-release.apk" 
                download="MasjidConnect-release.apk"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download APK Now
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* Features Grid Section (Light Theme) */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-3">Core Capabilities</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Everything You Need for Your Daily Worship
          </h3>
          <p className="text-slate-600 text-sm sm:text-base">
            Designed with care for the Muslim community to keep you connected with your faith and local mosque activities.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-6">
                <Bell className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Accurate Prayer Times & Athan</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Precise calculation based on your exact GPS location with soothing Athan audio notifications for every prayer.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
              <span>Automatic Timezone Sync</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Qibla Direction Compass</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Smooth, real-time digital compass pointing accurately towards the Holy Kaaba in Makkah from anywhere on Earth.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
              <span>GPS Magnetometer Enabled</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Daily Quran & Audio Recitation</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Read the Holy Quran with translations and listen to world-renowned reciters with offline caching support.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
              <span>Multiple Translations</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 4 (Wide) */}
          <div className="md:col-span-2 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden group hover:border-emerald-600/40 hover:shadow-md transition-all">
            <div className="space-y-3 z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                Mosque Updates
              </div>
              <h4 className="text-2xl font-bold text-slate-900">Direct Masjid Announcements & Event Schedules</h4>
              <p className="text-slate-600 text-sm max-w-xl leading-relaxed">
                Never miss Friday Khutbah timings, Ramadan Iftar schedules, Quran classes, and charity drives organized by your local masjid committee.
              </p>
            </div>
            <a 
              href="/app-release.apk" 
              download="MasjidConnect-release.apk"
              className="z-10 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              Get App to Stay Updated
            </a>
          </div>

          {/* Card 5 */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Sadaqah & Masjid Support</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Contribute easily towards mosque maintenance, utility funds, and community welfare programs directly through the app.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
              <span>Secure Transactions</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-emerald-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <div className="p-10 sm:p-14 rounded-3xl bg-white/10 border border-white/20 shadow-2xl backdrop-blur-md">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl border-2 border-white/40 mb-6 bg-white mx-auto">
              <img 
                src="/assets/aistudio/ic_launcher_7d5f4ef2.png" 
                alt="App Icon" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Download Masjid Connect APK
            </h2>
            
            <p className="text-emerald-100 text-base mb-8 max-w-xl mx-auto">
              Version 2.4 • 18.4 MB • Android 6.0 and above. Direct, fast, and secure download from root directory.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
              <a 
                href="/app-release.apk" 
                download="MasjidConnect-release.apk"
                className="w-full sm:w-auto px-10 py-4 bg-white text-emerald-900 font-bold rounded-2xl shadow-xl hover:bg-emerald-50 transition-all flex items-center justify-center gap-3 text-base"
              >
                <Download className="w-5 h-5" />
                <span>Download app.apk (Direct)</span>
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-xs text-emerald-200">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Verified APK
              </span>
              <span>•</span>
              <span>No Ads</span>
              <span>•</span>
              <span>Free Forever</span>
            </div>

          </div>

        </div>
      </section>

      {/* Installation Guide Section */}
      <section id="installation" className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-3">Simple Steps</h2>
          <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
            How to Install the APK on Your Android Phone
          </h3>
          <p className="text-slate-600 text-sm">
            Installing an APK file takes less than a minute. Follow these simple steps:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center text-lg mb-4 border border-emerald-200">
              1
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Download APK</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              Click the "Download app.apk" button above to save the installation file directly onto your Android smartphone.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center text-lg mb-4 border border-emerald-200">
              2
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Enable Unknown Sources</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              If prompted by your browser or file manager, allow installation from this source in your phone settings.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center text-lg mb-4 border border-emerald-200">
              3
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Install & Open</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              Tap the downloaded file in your notifications or downloads folder, press Install, and enjoy Masjid Connect!
            </p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="mt-auto bg-white border-t border-slate-200 py-12 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-200 shadow-xs">
              <img 
                src="/assets/aistudio/ic_launcher_7d5f4ef2.png" 
                alt="Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-slate-800 font-semibold">Masjid Connect © 2026</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#video-demo" className="hover:text-slate-900 transition-colors">Video Preview</a>
            <a href="#download" className="hover:text-slate-900 transition-colors">Download APK</a>
            <a href="#installation" className="hover:text-slate-900 transition-colors">Guide</a>
          </div>

          <div>
            <span>Official Mobile App for the Muslim Community</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
