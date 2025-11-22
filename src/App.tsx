import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { JoinCreateMeeting } from './components/JoinCreateMeeting';
import { MeetingInterface } from './components/MeetingInterface';
import { AvatarPanel } from './components/AvatarPanel';
import { DemoSimulation } from './components/DemoSimulation';
import { SettingsPage } from './components/SettingsPage';

type Page = 'landing' | 'join' | 'meeting' | 'avatar' | 'demo' | 'settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'join':
        return <JoinCreateMeeting onNavigate={setCurrentPage} />;
      case 'meeting':
        return <MeetingInterface onNavigate={setCurrentPage} />;
      case 'avatar':
        return <AvatarPanel onNavigate={setCurrentPage} />;
      case 'demo':
        return <DemoSimulation onNavigate={setCurrentPage} />;
      case 'settings':
        return <SettingsPage onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {renderPage()}
    </div>
  );
}
