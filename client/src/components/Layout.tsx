import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";
import { usePlayer } from "../App";
import { FaMusic, FaStore, FaHome, FaInfoCircle } from "react-icons/fa";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const { currentTrack, setIsPlaying } = usePlayer();

  const navItems = [
    { path: "/", label: "Home", icon: FaHome },
    { path: "/music", label: "Music", icon: FaMusic },
    { path: "/store", label: "Store", icon: FaStore },
    { path: "/about", label: "About", icon: FaInfoCircle },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-primary">HAWK EYE</span>
              <span className="text-sm text-muted-foreground hidden sm:inline">THE RAPPER</span>
            </Link>

            <ul className="flex items-center gap-1 sm:gap-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.path;
                return (
                  <li key={item.path}>
                    <Link 
                      href={item.path}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-secondary"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {currentTrack && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 py-2">
              {currentTrack.imageUrl && (
                <img
                  src={currentTrack.imageUrl}
                  alt={currentTrack.title}
                  className="w-12 h-12 object-cover rounded"
                />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{currentTrack.title}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {currentTrack.albumTitle || "Hawk Eye The Rapper"}
                </p>
              </div>
            </div>
            <AudioPlayer
              src={currentTrack.audioUrl || ""}
              autoPlay
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              showJumpControls={false}
              layout="horizontal"
              customAdditionalControls={[]}
            />
          </div>
        </div>
      )}

      <footer className={`bg-card border-t border-border ${currentTrack ? "pb-32" : ""}`}>
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">Hawk Eye The Rapper</h3>
              <p className="text-muted-foreground text-sm">
                Conscious hip-hop artist delivering truth through lyrical precision.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/music" className="hover:text-primary">Music</Link></li>
                <li><Link href="/store" className="hover:text-primary">Store</Link></li>
                <li><Link href="/about" className="hover:text-primary">About</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <p className="text-sm text-muted-foreground">
                Follow @HawkEyeTheRapper on all platforms
              </p>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Hawk Eye The Rapper. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
