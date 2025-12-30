import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { FaPlay, FaMusic, FaStore } from "react-icons/fa";
import { usePlayer } from "../App";

export default function Home() {
  const { setCurrentTrack } = usePlayer();

  const { data: albums } = useQuery({
    queryKey: ["/api/albums"],
    queryFn: async () => {
      const res = await fetch("/api/albums");
      return res.json();
    },
  });

  const { data: tracks } = useQuery({
    queryKey: ["/api/featured-tracks"],
    queryFn: async () => {
      const res = await fetch("/api/albums/1/tracks");
      if (!res.ok) return [];
      return res.json();
    },
  });

  const featuredAlbum = albums?.[0];
  const featuredTracks = tracks?.slice(0, 5) || [];

  return (
    <div>
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: featuredAlbum?.coverImage 
              ? `url(${featuredAlbum.coverImage})`
              : 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="text-primary">HAWK EYE</span>
            <br />
            <span className="text-white">THE RAPPER</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Conscious Hip-Hop. Truth in Every Bar. 
            Voice of a Generation Seeking Transformation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/music" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              <FaMusic /> Listen Now
            </Link>
            <Link href="/store" className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-secondary/80 transition-colors">
              <FaStore /> Shop Merch
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Tracks</h2>
          
          {featuredTracks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTracks.map((track: any) => (
                <div
                  key={track.id}
                  className="bg-secondary/50 rounded-lg p-4 hover:bg-secondary transition-colors cursor-pointer group"
                  onClick={() => setCurrentTrack({
                    id: track.id,
                    title: track.title,
                    audioUrl: track.audioUrl,
                    imageUrl: track.imageUrl || featuredAlbum?.coverImage,
                    lyrics: track.lyrics,
                    albumTitle: featuredAlbum?.title,
                  })}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 bg-muted rounded flex items-center justify-center overflow-hidden">
                      {track.imageUrl || featuredAlbum?.coverImage ? (
                        <img 
                          src={track.imageUrl || featuredAlbum?.coverImage} 
                          alt={track.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FaMusic className="text-2xl text-muted-foreground" />
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <FaPlay className="text-white text-xl" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{track.title}</h3>
                      <p className="text-sm text-muted-foreground">Track {track.trackNumber}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FaMusic className="text-6xl text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Music coming soon...</p>
              <Link href="/music" className="text-primary hover:underline mt-2 inline-block">
                View Full Discography
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">The Discography</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Full Disclosure", year: "2020", tracks: 15 },
              { title: "Behold A Pale Horse", year: "2021", tracks: 11 },
              { title: "MILABs", year: "2022", tracks: 13 },
              { title: "Shadow Banned", year: "2024", tracks: 13 },
            ].map((album, idx) => (
              <Link key={idx} href="/music" className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors block">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg mb-4 flex items-center justify-center">
                  <FaMusic className="text-4xl text-primary" />
                </div>
                <h3 className="font-bold text-lg">{album.title}</h3>
                <p className="text-sm text-muted-foreground">{album.year} • {album.tracks} Tracks</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">#Reincarnated2Resist</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join the movement. Subscribe for exclusive content, new releases, and updates from Hawk Eye.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 placeholder:text-white/60 focus:outline-none focus:border-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-background text-foreground rounded-lg font-semibold hover:bg-background/90 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
