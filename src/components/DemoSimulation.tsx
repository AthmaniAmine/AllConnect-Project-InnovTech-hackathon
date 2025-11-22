import { useState } from 'react';
import { Button } from './ui/button';
import { ArrowLeft, PlayCircle, PauseCircle, Radio, Volume2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type Page = 'landing' | 'join' | 'meeting' | 'avatar' | 'demo' | 'settings';

interface DemoSimulationProps {
  onNavigate: (page: Page) => void;
}

export function DemoSimulation({ onNavigate }: DemoSimulationProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentCaption, setCurrentCaption] = useState(0);

  const demoScript = [
    "Hello and welcome to SignConnect 5G.",
    "This platform enables real-time communication for everyone.",
    "Watch as my speech is instantly translated to sign language.",
    "The system works with ultra-low latency thanks to 5G technology."
  ];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      // Simulate caption progression
      const interval = setInterval(() => {
        setCurrentCaption((prev) => {
          if (prev >= demoScript.length - 1) {
            clearInterval(interval);
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 4000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 bg-blue-950/50 backdrop-blur-sm border-b border-blue-700">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 text-blue-100 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>
        <div className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-full">
          <Radio className="w-4 h-4 text-white animate-pulse" />
          <span className="text-sm text-white">Demo Mode</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-white mb-3">Interactive Demo</h1>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Experience how SignConnect 5G translates speech into sign language in real-time 
            with minimal latency
          </p>
        </div>

        {/* Split Layout */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Left: Speaker/Video */}
            <div className="space-y-4">
              <div className="bg-blue-800/50 backdrop-blur-sm rounded-2xl p-4 border border-blue-700">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white">Speaker</h3>
                  {isPlaying && (
                    <div className="flex items-center gap-2 bg-blue-600 px-3 py-1 rounded-full">
                      <Volume2 className="w-3 h-3 text-white animate-pulse" />
                      <span className="text-xs text-white">Speaking</span>
                    </div>
                  )}
                </div>
                
                <div className="aspect-video bg-blue-950 rounded-xl overflow-hidden relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1560264401-b76ed96f3134?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGNvbmZlcmVuY2UlMjBtZWV0aW5nfGVufDF8fHx8MTc2MzY4NTA5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Speaker"
                    className="w-full h-full object-cover"
                  />
                  {isPlaying && (
                    <div className="absolute inset-0 border-4 border-blue-400 rounded-xl animate-pulse" />
                  )}
                </div>

                {/* Speaker Info */}
                <div className="mt-4 bg-blue-900/50 rounded-xl p-4 border border-blue-700">
                  <p className="text-sm text-blue-200 mb-1">Audio Input</p>
                  <p className="text-white">English • Clear Speech Mode</p>
                </div>
              </div>
            </div>

            {/* Right: Signing Avatar */}
            <div className="space-y-4">
              <div className="bg-blue-800/50 backdrop-blur-sm rounded-2xl p-4 border border-blue-700">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white">Signing Avatar</h3>
                  <div className="bg-blue-600 px-3 py-1 rounded-full">
                    <span className="text-xs text-white">ASL</span>
                  </div>
                </div>
                
                <div className="aspect-video bg-gradient-to-br from-blue-950 to-blue-900 rounded-xl overflow-hidden relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1653590590390-771cf729ec44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGF2YXRhciUyMGhvbG9ncmFtfGVufDF8fHx8MTc2MzcwNDU2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="3D Signing Avatar"
                    className="w-full h-full object-cover opacity-90"
                  />
                  {isPlaying && (
                    <>
                      <div className="absolute inset-0 bg-blue-400/10" />
                      <div className="absolute top-4 right-4 bg-green-500 px-3 py-1.5 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                          <span className="text-xs text-white">Translating</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Avatar Info */}
                <div className="mt-4 bg-blue-900/50 rounded-xl p-4 border border-blue-700">
                  <p className="text-sm text-blue-200 mb-1">Translation Output</p>
                  <p className="text-white">American Sign Language (ASL)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Captions Display */}
          <div className="bg-white rounded-3xl shadow-2xl border border-blue-200 p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-blue-900">Live Captions</h3>
              {isPlaying && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                  <span className="text-sm text-blue-600">Live</span>
                </div>
              )}
            </div>
            
            <div className="min-h-32 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl p-6 border border-blue-200">
              {isPlaying ? (
                <p className="text-blue-900 text-center">
                  {demoScript[currentCaption]}
                </p>
              ) : (
                <p className="text-blue-500 text-center">
                  Click "Play Demo" to start the demonstration
                </p>
              )}
            </div>

            {/* Caption History */}
            {isPlaying && currentCaption > 0 && (
              <div className="mt-6 space-y-2">
                <p className="text-sm text-blue-600">Previous Captions</p>
                {demoScript.slice(0, currentCaption).reverse().map((caption, idx) => (
                  <div key={idx} className="bg-blue-50/50 rounded-xl p-3 border border-blue-100">
                    <p className="text-sm text-blue-700">{caption}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Play Demo Button */}
          <div className="text-center">
            <Button
              size="lg"
              className={`rounded-2xl px-12 py-6 text-lg ${
                isPlaying
                  ? 'bg-blue-700 hover:bg-blue-800'
                  : 'bg-blue-600 hover:bg-blue-700'
              } text-white shadow-xl`}
              onClick={handlePlayPause}
            >
              {isPlaying ? (
                <>
                  <PauseCircle className="w-6 h-6 mr-3" />
                  Pause Demo
                </>
              ) : (
                <>
                  <PlayCircle className="w-6 h-6 mr-3" />
                  Play Demo
                </>
              )}
            </Button>
          </div>

          {/* Educational Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-blue-800/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-700">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Radio className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white mb-2">5G Technology</h4>
              <p className="text-sm text-blue-200">
                Ultra-low latency network ensures real-time translation with minimal delay
              </p>
            </div>

            <div className="bg-blue-800/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-700">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white mb-2">AI Translation</h4>
              <p className="text-sm text-blue-200">
                Advanced AI processes speech and generates accurate sign language gestures
              </p>
            </div>

            <div className="bg-blue-800/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-700">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <PlayCircle className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white mb-2">Real-Time Processing</h4>
              <p className="text-sm text-blue-200">
                Experience seamless communication with synchronized captions and avatar movements
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
