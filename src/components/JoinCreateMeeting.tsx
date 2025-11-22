import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { ArrowLeft, HandMetal, Video, Radio } from 'lucide-react';

type Page = 'landing' | 'join' | 'meeting' | 'avatar' | 'demo' | 'settings';

interface JoinCreateMeetingProps {
  onNavigate: (page: Page) => void;
}

export function JoinCreateMeeting({ onNavigate }: JoinCreateMeetingProps) {
  const [meetingCode, setMeetingCode] = useState('');
  const [speechToSign, setSpeechToSign] = useState(true);
  const [signToText, setSignToText] = useState(true);

  const handleCreateMeeting = () => {
    onNavigate('meeting');
  };

  const handleJoinMeeting = () => {
    if (meetingCode.trim()) {
      onNavigate('meeting');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 text-blue-900 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-blue-100">
          <Radio className="w-4 h-4 text-blue-600 animate-pulse" />
          <span className="text-sm text-blue-900">5G Connected</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-8 py-16 max-w-2xl">
        <div className="text-center mb-12 space-y-4">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-lg">
              <Video className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-blue-900">Join or Create Meeting</h1>
          <p className="text-blue-700">
            Start an accessible meeting with real-time sign language translation
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-blue-100 p-10 space-y-8">
          {/* Create Meeting Section */}
          <div className="space-y-4">
            <h2 className="text-blue-900">Start a New Meeting</h2>
            <Button
              size="lg"
              className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white py-6"
              onClick={handleCreateMeeting}
            >
              <Video className="w-5 h-5 mr-2" />
              Create Meeting
            </Button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-blue-100" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-blue-600">or</span>
            </div>
          </div>

          {/* Join Meeting Section */}
          <div className="space-y-4">
            <h2 className="text-blue-900">Join Existing Meeting</h2>
            <div className="space-y-3">
              <Label htmlFor="meeting-code" className="text-blue-900">
                Meeting Code
              </Label>
              <Input
                id="meeting-code"
                placeholder="Enter 9-digit meeting code"
                value={meetingCode}
                onChange={(e) => setMeetingCode(e.target.value)}
                className="rounded-xl border-blue-200 py-6 text-blue-900 placeholder:text-blue-400"
                maxLength={9}
              />
            </div>
            <Button
              size="lg"
              variant="outline"
              className="w-full rounded-2xl border-blue-200 text-blue-900 hover:bg-blue-50 py-6"
              onClick={handleJoinMeeting}
              disabled={!meetingCode.trim()}
            >
              Join Meeting
            </Button>
          </div>

          {/* Accessibility Settings */}
          <div className="space-y-6 pt-6 border-t border-blue-100">
            <h3 className="text-blue-900">Accessibility Features</h3>
            
            <div className="flex items-center justify-between bg-blue-50 rounded-2xl p-5 border border-blue-100">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-blue-200">
                  <HandMetal className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 space-y-1">
                  <Label htmlFor="speech-to-sign" className="text-blue-900">
                    Enable Speech-to-Sign Avatar
                  </Label>
                  <p className="text-sm text-blue-600">
                    Translate spoken words into sign language gestures
                  </p>
                </div>
              </div>
              <Switch
                id="speech-to-sign"
                checked={speechToSign}
                onCheckedChange={setSpeechToSign}
                className="data-[state=checked]:bg-blue-600"
              />
            </div>

            <div className="flex items-center justify-between bg-blue-50 rounded-2xl p-5 border border-blue-100">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-blue-200">
                  <HandMetal className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 space-y-1">
                  <Label htmlFor="sign-to-text" className="text-blue-900">
                    Enable Sign-to-Text
                  </Label>
                  <p className="text-sm text-blue-600">
                    Convert sign language to text captions
                  </p>
                </div>
              </div>
              <Switch
                id="sign-to-text"
                checked={signToText}
                onCheckedChange={setSignToText}
                className="data-[state=checked]:bg-blue-600"
              />
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-blue-600 text-white rounded-2xl p-6 flex items-center gap-4">
          <Radio className="w-6 h-6 animate-pulse flex-shrink-0" />
          <div>
            <p className="text-sm opacity-90 mb-1">5G Ultra-Low Latency Mode Active</p>
            <p className="text-xs opacity-75">
              Experience real-time translation with minimal delay (~10ms latency)
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
