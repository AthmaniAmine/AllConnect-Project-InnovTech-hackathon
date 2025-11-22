import { useState } from 'react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { ArrowLeft, Radio, PlayCircle, PauseCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type Page = 'landing' | 'join' | 'meeting' | 'avatar' | 'demo' | 'settings';

interface AvatarPanelProps {
  onNavigate: (page: Page) => void;
}

export function AvatarPanel({ onNavigate }: AvatarPanelProps) {
  const [avatarSpeed, setAvatarSpeed] = useState([1.0]);
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-blue-100 bg-white/50 backdrop-blur-sm">
        <button
          onClick={() => onNavigate('meeting')}
          className="flex items-center gap-2 text-blue-900 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Meeting</span>
        </button>
        <div className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-full">
          <Radio className="w-4 h-4 text-white animate-pulse" />
          <span className="text-sm text-white">5G • Active</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-8 py-12 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-blue-900 mb-2">Signing Avatar</h1>
          <p className="text-blue-700">Real-time speech-to-sign translation</p>
        </div>

        {/* Avatar Display */}
        <div className="bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden mb-8">
          <div className="aspect-[4/3] bg-gradient-to-br from-blue-900 to-blue-800 relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1653590590390-771cf729ec44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGF2YXRhciUyMGhvbG9ncmFtfGVufDF8fHx8MTc2MzcwNDU2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="3D Signing Avatar"
              className="w-full h-full object-cover opacity-90"
            />
            
            {/* Status Overlay */}
            <div className="absolute top-6 right-6 flex gap-3">
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                  <span className="text-sm text-blue-900">{isPlaying ? 'Active' : 'Paused'}</span>
                </div>
              </div>
              <div className="bg-blue-600 px-4 py-2 rounded-xl">
                <span className="text-sm text-white">ASL</span>
              </div>
            </div>

            {/* Visual Indicator */}
            {isPlaying && (
              <div className="absolute inset-0 border-4 border-blue-400/30 rounded-3xl pointer-events-none" />
            )}
          </div>

          {/* Playback Control */}
          <div className="p-6 border-b border-blue-100 bg-blue-50/50">
            <Button
              size="lg"
              variant={isPlaying ? 'outline' : 'default'}
              className={`w-full rounded-2xl ${
                isPlaying
                  ? 'border-blue-200 text-blue-900 hover:bg-blue-100'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? (
                <>
                  <PauseCircle className="w-5 h-5 mr-2" />
                  Pause Translation
                </>
              ) : (
                <>
                  <PlayCircle className="w-5 h-5 mr-2" />
                  Resume Translation
                </>
              )}
            </Button>
          </div>

          {/* Signed Output Display */}
          <div className="p-8 space-y-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-blue-900">Signed Output</h3>
              <span className="text-sm text-blue-600">Live Translation</span>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl p-6 border border-blue-200 min-h-32">
              <div className="space-y-3">
                <p className="text-blue-900 leading-relaxed">
                  "Welcome everyone to today's meeting. Let's get started with the agenda and discuss our progress."
                </p>
                <div className="flex items-center gap-2 text-sm text-blue-600">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse" />
                  <span>Translating in real-time...</span>
                </div>
              </div>
            </div>

            {/* Previous Translations */}
            <div className="space-y-2 pt-4 border-t border-blue-100">
              <p className="text-sm text-blue-600 mb-3">Recent Translations</p>
              <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100">
                <p className="text-sm text-blue-800">
                  "Thank you all for joining. I appreciate your time."
                </p>
              </div>
              <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100">
                <p className="text-sm text-blue-800">
                  "Please feel free to ask questions at any time."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Avatar Speed Control */}
        <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-blue-900 mb-2">Avatar Speed</h3>
              <p className="text-sm text-blue-600">
                Adjust signing speed for better comprehension
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-blue-600">Slower</span>
                <span className="text-blue-900">Speed: {avatarSpeed[0].toFixed(1)}x</span>
                <span className="text-blue-600">Faster</span>
              </div>
              
              <Slider
                value={avatarSpeed}
                onValueChange={setAvatarSpeed}
                min={0.5}
                max={2.0}
                step={0.1}
                className="w-full"
              />

              <div className="flex justify-between text-xs text-blue-500">
                <span>0.5x</span>
                <span>1.0x</span>
                <span>1.5x</span>
                <span>2.0x</span>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex gap-2 pt-4">
              <Button
                size="sm"
                variant={avatarSpeed[0] === 0.75 ? 'default' : 'outline'}
                className={`flex-1 rounded-xl ${
                  avatarSpeed[0] === 0.75
                    ? 'bg-blue-600 text-white'
                    : 'border-blue-200 text-blue-900 hover:bg-blue-50'
                }`}
                onClick={() => setAvatarSpeed([0.75])}
              >
                Slow
              </Button>
              <Button
                size="sm"
                variant={avatarSpeed[0] === 1.0 ? 'default' : 'outline'}
                className={`flex-1 rounded-xl ${
                  avatarSpeed[0] === 1.0
                    ? 'bg-blue-600 text-white'
                    : 'border-blue-200 text-blue-900 hover:bg-blue-50'
                }`}
                onClick={() => setAvatarSpeed([1.0])}
              >
                Normal
              </Button>
              <Button
                size="sm"
                variant={avatarSpeed[0] === 1.5 ? 'default' : 'outline'}
                className={`flex-1 rounded-xl ${
                  avatarSpeed[0] === 1.5
                    ? 'bg-blue-600 text-white'
                    : 'border-blue-200 text-blue-900 hover:bg-blue-50'
                }`}
                onClick={() => setAvatarSpeed([1.5])}
              >
                Fast
              </Button>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-blue-600 text-white rounded-2xl p-6 flex items-start gap-4">
          <Radio className="w-6 h-6 animate-pulse flex-shrink-0 mt-1" />
          <div>
            <p className="mb-2">5G Ultra-Low Latency Translation</p>
            <p className="text-sm text-blue-100">
              The signing avatar responds with minimal delay (~10-15ms) thanks to 5G edge computing. 
              Adjusting speed does not affect translation accuracy.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
