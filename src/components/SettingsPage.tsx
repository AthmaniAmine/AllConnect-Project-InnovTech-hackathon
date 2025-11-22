import { useState } from 'react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { ArrowLeft, Languages, Contrast, Type, Radio, Save } from 'lucide-react';

type Page = 'landing' | 'join' | 'meeting' | 'avatar' | 'demo' | 'settings';

interface SettingsPageProps {
  onNavigate: (page: Page) => void;
}

export function SettingsPage({ onNavigate }: SettingsPageProps) {
  const [signLanguage, setSignLanguage] = useState('ASL');
  const [highContrast, setHighContrast] = useState(false);
  const [captionSize, setCaptionSize] = useState([16]);
  const [fiveGMode, setFiveGMode] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 bg-white/50 backdrop-blur-sm border-b border-blue-100">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 text-blue-900 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <div className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-full">
          <Radio className="w-4 h-4 text-white animate-pulse" />
          <span className="text-sm text-white">5G Connected</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-8 py-12 max-w-4xl">
        <div className="mb-12">
          <h1 className="text-blue-900 mb-2">Settings</h1>
          <p className="text-blue-700">
            Customize your accessibility and communication preferences
          </p>
        </div>

        <div className="space-y-6">
          {/* Language Settings Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Languages className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-blue-900">Language Preferences</h2>
                <p className="text-sm text-blue-600">Choose your sign language variant</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="sign-language" className="text-blue-900">
                  Sign Language
                </Label>
                <Select value={signLanguage} onValueChange={setSignLanguage}>
                  <SelectTrigger 
                    id="sign-language"
                    className="rounded-xl border-blue-200 text-blue-900 h-12"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ASL">American Sign Language (ASL)</SelectItem>
                    <SelectItem value="BSL">British Sign Language (BSL)</SelectItem>
                    <SelectItem value="LSF">French Sign Language (LSF)</SelectItem>
                    <SelectItem value="DGS">German Sign Language (DGS)</SelectItem>
                    <SelectItem value="JSL">Japanese Sign Language (JSL)</SelectItem>
                    <SelectItem value="Auslan">Australian Sign Language (Auslan)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-blue-600">
                  Selected: {signLanguage === 'ASL' && 'American Sign Language'}
                  {signLanguage === 'BSL' && 'British Sign Language'}
                  {signLanguage === 'LSF' && 'French Sign Language'}
                  {signLanguage === 'DGS' && 'German Sign Language'}
                  {signLanguage === 'JSL' && 'Japanese Sign Language'}
                  {signLanguage === 'Auslan' && 'Australian Sign Language'}
                </p>
              </div>
            </div>
          </div>

          {/* Display Settings Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Contrast className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-blue-900">Display Settings</h2>
                <p className="text-sm text-blue-600">Adjust visual accessibility options</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* High Contrast Toggle */}
              <div className="flex items-center justify-between bg-blue-50 rounded-2xl p-5 border border-blue-100">
                <div className="flex-1 space-y-1">
                  <Label htmlFor="high-contrast" className="text-blue-900">
                    High Contrast Mode
                  </Label>
                  <p className="text-sm text-blue-600">
                    Enhance visibility with increased contrast
                  </p>
                </div>
                <Switch
                  id="high-contrast"
                  checked={highContrast}
                  onCheckedChange={setHighContrast}
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>

              {/* Caption Size Slider */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Type className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-blue-900">Caption Text Size</Label>
                    <p className="text-sm text-blue-600">Current: {captionSize[0]}px</p>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
                  <div className="space-y-4">
                    <Slider
                      value={captionSize}
                      onValueChange={setCaptionSize}
                      min={12}
                      max={32}
                      step={2}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-blue-500">
                      <span>Small (12px)</span>
                      <span>Medium (20px)</span>
                      <span>Large (32px)</span>
                    </div>
                  </div>

                  {/* Preview */}
                  <div className="mt-6 bg-white rounded-xl p-4 border border-blue-200">
                    <p className="text-blue-600 text-xs mb-2">Preview:</p>
                    <p 
                      className="text-blue-900"
                      style={{ fontSize: `${captionSize[0]}px` }}
                    >
                      This is how your captions will appear
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Network Settings Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Radio className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-blue-900">Network Settings</h2>
                <p className="text-sm text-blue-600">Optimize for 5G connectivity</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-2xl p-5 border border-blue-200">
                <div className="flex-1 space-y-1">
                  <Label htmlFor="5g-mode" className="text-blue-900">
                    5G / Edge Mode
                  </Label>
                  <p className="text-sm text-blue-600">
                    Enable ultra-low latency for real-time translation
                  </p>
                </div>
                <Switch
                  id="5g-mode"
                  checked={fiveGMode}
                  onCheckedChange={setFiveGMode}
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>

              {fiveGMode && (
                <div className="bg-blue-600 text-white rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <Radio className="w-5 h-5 mt-0.5 animate-pulse flex-shrink-0" />
                    <div>
                      <p className="mb-1">5G Mode Active</p>
                      <p className="text-sm text-blue-100">
                        Latency: ~10-15ms • Edge computing enabled • Optimal translation speed
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Advanced Settings Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8">
            <div className="mb-6">
              <h2 className="text-blue-900 mb-1">Advanced Settings</h2>
              <p className="text-sm text-blue-600">Additional customization options</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between bg-blue-50 rounded-2xl p-5 border border-blue-100">
                <div className="flex-1 space-y-1">
                  <Label className="text-blue-900">
                    Auto-enable captions
                  </Label>
                  <p className="text-sm text-blue-600">
                    Automatically start captions when joining meetings
                  </p>
                </div>
                <Switch
                  defaultChecked={true}
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>

              <div className="flex items-center justify-between bg-blue-50 rounded-2xl p-5 border border-blue-100">
                <div className="flex-1 space-y-1">
                  <Label className="text-blue-900">
                    Show avatar by default
                  </Label>
                  <p className="text-sm text-blue-600">
                    Display signing avatar automatically in meetings
                  </p>
                </div>
                <Switch
                  defaultChecked={true}
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>

              <div className="flex items-center justify-between bg-blue-50 rounded-2xl p-5 border border-blue-100">
                <div className="flex-1 space-y-1">
                  <Label className="text-blue-900">
                    Save caption history
                  </Label>
                  <p className="text-sm text-blue-600">
                    Keep a log of all captions and translations
                  </p>
                </div>
                <Switch
                  defaultChecked={false}
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-4">
            <Button
              variant="outline"
              size="lg"
              className="rounded-2xl border-blue-200 text-blue-900 hover:bg-blue-50 px-8"
              onClick={() => onNavigate('landing')}
            >
              Cancel
            </Button>
            <Button
              size="lg"
              className="rounded-2xl bg-blue-600 hover:bg-blue-700 text-white px-8"
              onClick={() => onNavigate('landing')}
            >
              <Save className="w-5 h-5 mr-2" />
              Save Settings
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
