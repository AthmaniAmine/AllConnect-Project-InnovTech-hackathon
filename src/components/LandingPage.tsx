import { Button } from "./ui/button";
import {
  Accessibility,
  Wifi,
  Ear,
  HandMetal,
  Radio,
  Captions,
  Video,
} from "lucide-react";
import conv from "./figma/conv.jpg";
import Footer from "./Footer";

type Page = "landing" | "join" | "meeting" | "avatar" | "demo" | "settings";

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 bg-white">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-2xl">
            <HandMetal className="w-6 h-6 text-white" />
          </div>
          <span className="text-blue-900">AllConnect</span>
        </div>
        <nav className="flex items-center gap-6">
          <button
            onClick={() => onNavigate("settings")}
            className="text-blue-900 hover:text-blue-600 transition-colors"
          >
            Settings
          </button>
          <Button
            variant="outline"
            className="rounded-full border-blue-200 text-blue-900 hover:bg-blue-50"
          >
            Sign In
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/*<div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full w-fit shadow-sm border border-blue-100">
              <Radio className="w-4 h-4 text-blue-600 animate-pulse" />
              <span className="text-sm text-blue-900">
                Powered by 5G Ultra-Low Latency
              </span>
            </div>*/}

            <div className="space-y-4">
              <h1 className="text-blue-900">Real-time communication</h1>
              <p className="text-blue-700 max-w-lg">
                Breaking communication barriers with AI-powered sign language
                translation, real-time captions, and 3D signing avatars.
                Experience seamless, accessible meetings with ultra-low latency
                5G connectivity.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 shadow-lg"
                onClick={() => onNavigate("join")}
              >
                Join Meeting
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-blue-200 text-blue-900 hover:bg-blue-50 px-8"
                onClick={() => onNavigate("demo")}
              >
                Try Demo
              </Button>
            </div>

            {/* Accessibility Icons */}
            <div className="flex gap-8 pt-8">
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <HandMetal className="w-7 h-7 text-blue-600" />
                </div>
                <span className="text-sm text-blue-700">Sign-to-Text</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Ear className="w-7 h-7 text-blue-600" />
                </div>
                <span className="text-sm text-blue-700">Speech-to-Sign</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Wifi className="w-7 h-7 text-blue-600" />
                </div>
                <span className="text-sm text-blue-700">5G Ready</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Captions className="w-7 h-7 text-blue-600" />
                </div>
                <span className="text-sm text-blue-700">Live Captions</span>
              </div>
            </div>
          </div>

          {/* Right Content - Avatar Preview */}
          <div className="relative">
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-blue-100">
              {/* Avatar Display */}
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl overflow-hidden mb-6 relative">
                <img
                  src={conv}
                  alt="3D Signing Avatar"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-blue-100">
                    <p className="text-sm text-blue-900">
                      "Hello, welcome to the meeting. How can I help you today?"
                    </p>
                  </div>
                </div>
              </div>

              {/* Live Subtitle Display */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 animate-pulse" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm text-blue-600">Live Captions</p>
                    <p className="text-blue-900">
                      Real-time translation with zero latency delay
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating 5G Badge */}
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <div className="bg-white p-8 rounded-3xl border border-blue-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
              <HandMetal className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-blue-900 mb-2">AI Sign Recognition</h3>
            <p className="text-blue-700">
              Advanced AI instantly recognizes and translates sign language
              gestures in real-time
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-blue-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
              <Wifi className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-blue-900 mb-2">5G Ultra-Low Latency</h3>
            <p className="text-blue-700">
              Experience seamless communication with minimal delay, powered by
              5G technology
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-blue-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
              <Video className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-blue-900 mb-2">Accessible Live Streaming</h3>
            <p className="text-blue-700">
              Integrate real-time sign language interpretation into any virtual
              classroom or educational video stream.
            </p>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-blue-900 mb-3">Simple, Accessible Pricing</h2>
            <p className="text-blue-700 max-w-2xl mx-auto">
              Choose the plan that works best for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white rounded-3xl border border-blue-100 p-8 shadow-sm hover:shadow-xl transition-shadow">
              <div className="mb-6">
                <h3 className="text-blue-900 mb-2">Free</h3>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-blue-900">0DZD</span>
                  <span className="text-blue-600">/month</span>
                </div>
                <p className="text-blue-700 text-sm">
                  Perfect for individuals getting started
                </p>
              </div>

              <Button
                variant="outline"
                className="w-full rounded-full border-blue-200 text-blue-900 hover:bg-blue-50 mb-6"
                onClick={() => onNavigate("join")}
              >
                Get Started
              </Button>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Up to 5 meetings per month
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    40 minutes per meeting
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Real-time captions
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Basic signing avatar (ASL)
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Standard latency (~50ms)
                  </span>
                </div>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-xs text-white">Most Popular</span>
              </div>

              <div className="mb-6">
                <h3 className="text-white mb-2">Pro</h3>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-white">4000DZD</span>
                  <span className="text-blue-100"> /month</span>
                </div>
                <p className="text-blue-100 text-sm">
                  For professionals and small teams
                </p>
              </div>

              <Button
                className="w-full rounded-full bg-white text-blue-600 hover:bg-blue-50 mb-6"
                onClick={() => onNavigate("join")}
              >
                Start Free Trial
              </Button>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-white text-sm">Unlimited meetings</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-white text-sm">Unlimited duration</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-white text-sm">
                    Advanced captions & translation
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-white text-sm">
                    Advanced signing avatars
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-white text-sm">
                    5G ultra-low latency (~10ms)
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-white text-sm">Priority support</span>
                </div>
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-3xl border border-blue-100 p-8 shadow-sm hover:shadow-xl transition-shadow">
              <div className="mb-6">
                <h3 className="text-blue-900 mb-2">Enterprise</h3>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-blue-900">Custom</span>
                </div>
                <p className="text-blue-700 text-sm">
                  For organizations and institutions
                </p>
              </div>

              <Button
                variant="outline"
                className="w-full rounded-full border-blue-200 text-blue-900 hover:bg-blue-50 mb-6"
              >
                Contact Us
              </Button>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Everything in Pro
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Unlimited team members
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Custom sign language training
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Dedicated 5G infrastructure
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    API access & integrations
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    Compliance & security (HIPAA, SOC 2)
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-blue-800 text-sm">
                    24/7 dedicated support
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Note */}
          <div className="mt-12 text-center">
            <p className="text-blue-600 text-sm">
              All plans include a 14-day free trial. No credit card required.
              Cancel anytime.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
