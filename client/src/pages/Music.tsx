import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaPlay, FaMusic, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { usePlayer } from "../App";

interface Track {
  id: number;
  title: string;
  trackNumber: number;
  duration: string;
  lyrics?: string;
  audioUrl?: string;
  imageUrl?: string;
}

interface Album {
  id: number;
  title: string;
  dedicatedTo: string;
  description: string;
  coverImage?: string;
  releaseYear: string;
  trackCount: number;
}

const ALBUMS_DATA: Album[] = [
  {
    id: 1,
    title: "Full Disclosure",
    dedicatedTo: "Truth Seekers",
    description: "The debut project that started it all. Raw, unfiltered truth.",
    releaseYear: "2020",
    trackCount: 15,
    coverImage: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/albums/full-disclosure.jpg"
  },
  {
    id: 2,
    title: "Behold A Pale Horse",
    dedicatedTo: "William Cooper",
    description: "Inspired by the legendary work of William Cooper. Prophecy in lyrical form.",
    releaseYear: "2021",
    trackCount: 11,
    coverImage: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/albums/behold-a-pale-horse.jpg"
  },
  {
    id: 3,
    title: "MILABs",
    dedicatedTo: "Dr. Karla Turner",
    description: "Exploring the depths of military abductions and mind control narratives.",
    releaseYear: "2022",
    trackCount: 13,
    coverImage: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/albums/milabs.jpg"
  },
  {
    id: 4,
    title: "Shadow Banned",
    dedicatedTo: "The Silenced",
    description: "Commentary on censorship and digital control in the modern age.",
    releaseYear: "2024",
    trackCount: 13,
    coverImage: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/albums/shadow-banned.jpg"
  },
];

export default function Music() {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [expandedTrack, setExpandedTrack] = useState<number | null>(null);
  const { setCurrentTrack, currentTrack } = usePlayer();

  const { data: apiAlbums } = useQuery({
    queryKey: ["/api/albums"],
    queryFn: async () => {
      const res = await fetch("/api/albums");
      if (!res.ok) return [];
      return res.json();
    },
  });

  const albums = apiAlbums?.length > 0 ? apiAlbums : ALBUMS_DATA;

  const { data: tracks } = useQuery({
    queryKey: ["/api/tracks", selectedAlbum?.id],
    queryFn: async () => {
      if (!selectedAlbum) return [];
      const res = await fetch(`/api/albums/${selectedAlbum.id}/tracks`);
      if (!res.ok) return [];
      return res.json();
    },
    enabled: !!selectedAlbum,
  });

  const playTrack = (track: Track) => {
    setCurrentTrack({
      id: track.id,
      title: track.title,
      audioUrl: track.audioUrl,
      imageUrl: track.imageUrl || selectedAlbum?.coverImage,
      lyrics: track.lyrics,
      albumTitle: selectedAlbum?.title,
    });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2">Discography</h1>
        <p className="text-muted-foreground mb-8">
          Explore the complete catalog of Hawk Eye The Rapper
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold mb-4">Albums</h2>
            <div className="space-y-4">
              {albums.map((album: Album) => (
                <div
                  key={album.id}
                  className={`bg-card border rounded-lg p-4 cursor-pointer transition-all ${
                    selectedAlbum?.id === album.id
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedAlbum(album)}
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                      {album.coverImage ? (
                        <img
                          src={album.coverImage}
                          alt={album.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <FaMusic className="text-2xl text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold truncate">{album.title}</h3>
                      <p className="text-sm text-muted-foreground">{album.releaseYear}</p>
                      <p className="text-sm text-muted-foreground">{album.trackCount} tracks</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedAlbum ? (
              <div>
                <div className="bg-card border border-border rounded-lg p-6 mb-6">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="w-full sm:w-48 h-48 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center overflow-hidden">
                      {selectedAlbum.coverImage ? (
                        <img
                          src={selectedAlbum.coverImage}
                          alt={selectedAlbum.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <FaMusic className="text-6xl text-primary" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold mb-2">{selectedAlbum.title}</h2>
                      <p className="text-muted-foreground mb-2">
                        Dedicated to: {selectedAlbum.dedicatedTo}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        {selectedAlbum.description}
                      </p>
                      <div className="flex gap-2 text-sm">
                        <span className="bg-secondary px-3 py-1 rounded-full">
                          {selectedAlbum.releaseYear}
                        </span>
                        <span className="bg-secondary px-3 py-1 rounded-full">
                          {selectedAlbum.trackCount} Tracks
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-4">Track List</h3>
                
                {tracks && tracks.length > 0 ? (
                  <div className="space-y-2">
                    {tracks.map((track: Track) => (
                      <div
                        key={track.id}
                        className={`bg-card border border-border rounded-lg overflow-hidden ${
                          currentTrack?.id === track.id ? "border-primary" : ""
                        }`}
                      >
                        <div
                          className="p-4 flex items-center gap-4 cursor-pointer hover:bg-secondary/50 transition-colors"
                          onClick={() => playTrack(track)}
                        >
                          <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                            <span className="text-sm font-semibold">{track.trackNumber}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold truncate">{track.title}</h4>
                            <p className="text-sm text-muted-foreground">{track.duration}</p>
                          </div>
                          <button
                            className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/80 transition-colors"
                            onClick={(e) => {
                              e.stopPropagation();
                              playTrack(track);
                            }}
                          >
                            <FaPlay className="w-3 h-3" />
                          </button>
                          {track.lyrics && (
                            <button
                              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedTrack(expandedTrack === track.id ? null : track.id);
                              }}
                            >
                              {expandedTrack === track.id ? <FaChevronUp /> : <FaChevronDown />}
                            </button>
                          )}
                        </div>
                        
                        {expandedTrack === track.id && track.lyrics && (
                          <div className="px-4 pb-4 border-t border-border mt-2 pt-4">
                            <h5 className="font-semibold mb-2 text-primary">Lyrics</h5>
                            <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-muted-foreground">
                              {track.lyrics}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-card border border-border rounded-lg">
                    <FaMusic className="text-4xl text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Tracks coming soon...</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-96 bg-card border border-border rounded-lg">
                <div className="text-center">
                  <FaMusic className="text-6xl text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select an album to view tracks</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
