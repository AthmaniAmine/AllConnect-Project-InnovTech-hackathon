import { useState } from 'react';
import { Button } from './ui/button';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Phone, 
  Subtitles, 
  HandMetal,
  Radio,
  Settings,
  Volume2,
  Users
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type Page = 'landing' | 'join' | 'meeting' | 'avatar' | 'demo' | 'settings';

interface MeetingInterfaceProps {
  onNavigate: (page: Page) => void;
}

export function MeetingInterface({ onNavigate }: MeetingInterfaceProps) {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [signTranslationOn, setSignTranslationOn] = useState(true);
  const [activeSpeaker, setActiveSpeaker] = useState<number | null>(1);

  const participants = [
    { id: 1, name: 'Sarah Chen', type: 'participant' },
    { id: 2, name: 'Signing Avatar', type: 'avatar' },
    { id: 3, name: 'Your Camera', type: 'camera' },
    { id: 4, name: 'Michael Brown', type: 'participant' }
  ];

  const captions = [
    { id: 1, speaker: 'Sarah Chen', text: 'Welcome everyone to today\'s meeting. Let\'s get started with the agenda.', time: '10:32:15', isSpeaking: true },
    { id: 2, speaker: 'You (Sign)', text: 'Thank you for the introduction. I have prepared my presentation.', time: '10:32:08', isSpeaking: false },
    { id: 3, speaker: 'Michael Brown', text: 'Looking forward to hearing your ideas.', time: '10:31:55', isSpeaking: false }
  ];

  return (
    <div className="h-screen bg-blue-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-blue-950/50 border-b border-blue-800">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-300" />
            <span className="text-white">4 Participants</span>
          </div>
          <div className="h-4 w-px bg-blue-700" />
          <div className="flex items-center gap-2 bg-blue-800 px-3 py-1.5 rounded-full">
            <Radio className="w-4 h-4 text-blue-300 animate-pulse" />
            <span className="text-sm text-blue-100">5G • 10ms</span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-300 hover:text-white hover:bg-blue-800 rounded-xl"
          onClick={() => onNavigate('settings')}
        >
          <Settings className="w-5 h-5" />
        </Button>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Grid */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4 max-w-6xl mx-auto">
            {participants.map((participant, idx) => (
              <div
                key={participant.id}
                className={`relative bg-blue-950 rounded-2xl overflow-hidden border-2 transition-all ${
                  activeSpeaker === participant.id
                    ? 'border-blue-400 shadow-xl shadow-blue-500/50'
                    : 'border-blue-800'
                }`}
              >
                <div className="aspect-video relative">
                  {participant.type === 'avatar' ? (
                    <div className="w-full h-full bg-gradient-to-br from-blue-800 to-blue-900 flex items-center justify-center relative">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1653590590390-771cf729ec44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGF2YXRhciUyMGhvbG9ncmFtfGVufDF8fHx8MTc2MzcwNDU2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt="Signing Avatar"
                        className="w-full h-full object-cover opacity-90"
                      />
                      <div className="absolute top-3 right-3 bg-blue-600 px-2 py-1 rounded-lg text-xs text-white">
                        AI Avatar
                      </div>
                    </div>
                  ) : participant.type === 'camera' ? (
                    <div className="w-full h-full bg-gradient-to-br from-blue-800 to-blue-900 flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <HandMetal className="w-16 h-16 text-blue-400 mx-auto" />
                        <p className="text-sm text-blue-300">Sign Recognition Active</p>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1560264401-b76ed96f3134?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGNvbmZlcmVuY2UlMjBtZWV0aW5nfGVufDF8fHx8MTc2MzY4NTA5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt={participant.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Visual Speaking Indicator */}
                  {activeSpeaker === participant.id && (
                    <div className="absolute inset-0 border-4 border-blue-400 rounded-2xl pointer-events-none animate-pulse" />
                  )}
                </div>

                {/* Participant Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-950 to-transparent p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {activeSpeaker === participant.id && (
                        <Volume2 className="w-4 h-4 text-blue-400 animate-pulse" />
                      )}
                      <span className="text-white">{participant.name}</span>
                    </div>
                    {participant.type === 'avatar' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-blue-300 hover:text-white hover:bg-blue-800/50 rounded-lg text-xs"
                        onClick={() => onNavigate('avatar')}
                      >
                        Expand
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Captions & Feed */}
        <div className="w-96 bg-blue-950 border-l border-blue-800 flex flex-col">
          <div className="p-4 border-b border-blue-800">
            <h3 className="text-white flex items-center gap-2">
              <Subtitles className="w-5 h-5" />
              Real-Time Captions
            </h3>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {captions.map((caption) => (
              <div
                key={caption.id}
                className={`rounded-xl p-4 border transition-all ${
                  caption.isSpeaking
                    ? 'bg-blue-800 border-blue-600'
                    : 'bg-blue-900/50 border-blue-800'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {caption.isSpeaking && (
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                    )}
                    <span className="text-blue-300">{caption.speaker}</span>
                  </div>
                  <span className="text-xs text-blue-400">{caption.time}</span>
                </div>
                <p className="text-white text-sm leading-relaxed">{caption.text}</p>
              </div>
            ))}
          </div>

          {/* Sign Translation Status */}
          <div className="p-4 border-t border-blue-800 space-y-2">
            <div className="flex items-center gap-2 text-sm text-blue-300">
              <HandMetal className="w-4 h-4" />
              <span>Sign Recognition: Active</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-blue-300">
              <Radio className="w-4 h-4 animate-pulse" />
              <span>Latency: 12ms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="bg-blue-950/80 backdrop-blur-sm border-t border-blue-800 px-6 py-4">
        <div className="flex items-center justify-center gap-4">
          <Button
            variant={micOn ? 'default' : 'destructive'}
            size="lg"
            className={`rounded-2xl ${
              micOn
                ? 'bg-blue-800 hover:bg-blue-700 text-white'
                : 'bg-red-600 hover:bg-red-700'
            }`}
            onClick={() => setMicOn(!micOn)}
          >
            {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </Button>

          <Button
            variant={cameraOn ? 'default' : 'destructive'}
            size="lg"
            className={`rounded-2xl ${
              cameraOn
                ? 'bg-blue-800 hover:bg-blue-700 text-white'
                : 'bg-red-600 hover:bg-red-700'
            }`}
            onClick={() => setCameraOn(!cameraOn)}
          >
            {cameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </Button>

          <Button
            variant={captionsOn ? 'default' : 'outline'}
            size="lg"
            className={`rounded-2xl ${
              captionsOn
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'border-blue-700 text-blue-300 hover:bg-blue-800'
            }`}
            onClick={() => setCaptionsOn(!captionsOn)}
          >
            <Subtitles className="w-5 h-5" />
          </Button>

          <Button
            variant={signTranslationOn ? 'default' : 'outline'}
            size="lg"
            className={`rounded-2xl ${
              signTranslationOn
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'border-blue-700 text-blue-300 hover:bg-blue-800'
            }`}
            onClick={() => setSignTranslationOn(!signTranslationOn)}
          >
            <HandMetal className="w-5 h-5" />
          </Button>

          <div className="h-8 w-px bg-blue-800 mx-2" />

          <Button
            variant="destructive"
            size="lg"
            className="rounded-2xl bg-red-600 hover:bg-red-700"
            onClick={() => onNavigate('landing')}
          >
            <Phone className="w-5 h-5 rotate-135" />
            <span className="ml-2">Leave</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
