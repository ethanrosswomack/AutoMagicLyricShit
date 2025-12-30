import { Switch, Route } from "wouter";
import { useState, createContext, useContext } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Music from "./pages/Music";
import Store from "./pages/Store";
import About from "./pages/About";

interface Track {
  id: number;
  title: string;
  audioUrl?: string;
  imageUrl?: string;
  lyrics?: string;
  albumTitle?: string;
}

interface PlayerContextType {
  currentTrack: Track | null;
  setCurrentTrack: (track: Track | null) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export const PlayerContext = createContext<PlayerContextType>({
  currentTrack: null,
  setCurrentTrack: () => {},
  isPlaying: false,
  setIsPlaying: () => {},
});

export const usePlayer = () => useContext(PlayerContext);

function App() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <PlayerContext.Provider value={{ currentTrack, setCurrentTrack, isPlaying, setIsPlaying }}>
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/music" component={Music} />
          <Route path="/store" component={Store} />
          <Route path="/about" component={About} />
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <h1 className="text-2xl">404 - Page Not Found</h1>
            </div>
          </Route>
        </Switch>
      </Layout>
    </PlayerContext.Provider>
  );
}

export default App;
