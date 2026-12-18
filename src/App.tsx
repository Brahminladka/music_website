import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { MiniPlayerBar } from './components/MiniPlayerBar';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { StudioContentProvider, useStudioContent } from './context/StudioContentContext';
import type { StudioRoom } from './data/studioData';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { usePolarity } from './hooks/usePolarity';
import { AcademyPage } from './pages/AcademyPage';
import { AdminPage } from './pages/AdminPage';
import { BookPage } from './pages/BookPage';
import { HomePage } from './pages/HomePage';
import { ProductionPage } from './pages/ProductionPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { StudiosPage } from './pages/StudiosPage';
import { VideosPage } from './pages/VideosPage';

function AppShell() {
  const { polarity, togglePolarity } = usePolarity();
  const { content } = useStudioContent();
  const [selectedRoomId, setSelectedRoomId] = useState<StudioRoom['id']>('Studio A');
  const {
    activeTrackId,
    isPlaying,
    volume,
    progressRatio,
    durations,
    spectrum,
    setVolume,
    toggleTrack,
    seekTrack,
    stopCompletely,
  } = useAudioPlayer();

  const activeTrack = content.releases.find((t) => t.id === activeTrackId);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <div className="min-h-screen w-full min-w-0 overflow-x-clip flex flex-col bg-[var(--wf-bg)] text-[var(--wf-ink)]">
        <Navbar polarity={polarity} onTogglePolarity={togglePolarity} />
        <main className="flex-1 w-full min-w-0 overflow-x-clip">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  activeTrackId={activeTrackId}
                  isPlaying={isPlaying}
                  progressRatio={progressRatio}
                  durations={durations}
                  spectrum={spectrum}
                  onToggleTrack={toggleTrack}
                  onStopPlayback={stopCompletely}
                />
              }
            />
            <Route path="/production" element={<ProductionPage />} />
            <Route
              path="/releases"
              element={
                <ReleasesPage
                  activeTrackId={activeTrackId}
                  isPlaying={isPlaying}
                  progressRatio={progressRatio}
                  durations={durations}
                  spectrum={spectrum}
                  onToggleTrack={toggleTrack}
                  onSeekTrack={seekTrack}
                />
              }
            />
            <Route path="/videos" element={<VideosPage />} />
            <Route
              path="/studios"
              element={
                <StudiosPage
                  selectedRoomId={selectedRoomId}
                  onSelectRoom={setSelectedRoomId}
                />
              }
            />
            <Route
              path="/book"
              element={
                <BookPage
                  selectedRoomId={selectedRoomId}
                  onSelectRoom={setSelectedRoomId}
                />
              }
            />
            <Route path="/academy" element={<AcademyPage />} />
            <Route path="/critterpurush" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer polarity={polarity} />

        <MiniPlayerBar
          track={activeTrack}
          isPlaying={isPlaying}
          volume={volume}
          progressRatio={activeTrack ? (progressRatio[activeTrack.id] ?? 0) : 0}
          durationSec={activeTrack ? (durations[activeTrack.id] ?? activeTrack.durationSec) : 0}
          spectrum={spectrum}
          onToggle={() => {
            if (activeTrack) toggleTrack(activeTrack);
          }}
          onVolumeChange={setVolume}
          onSeek={(ratio) => {
            if (activeTrack) seekTrack(activeTrack, ratio);
          }}
          onClose={stopCompletely}
        />
      </div>
    </BrowserRouter>
  );
}

export function App() {
  return (
    <StudioContentProvider>
      <AppShell />
    </StudioContentProvider>
  );
}

export default App;
