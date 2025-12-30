import { 
  albums, type Album, type InsertAlbum,
  tracks, type Track, type InsertTrack,
  blogPosts, type BlogPost, type InsertBlogPost,
  merchItems, type MerchItem, type InsertMerchItem,
  subscribers, type Subscriber, type InsertSubscriber,
} from "@shared/schema";
import fs from 'fs';
import path from 'path';

const ASSETS_BASE = "https://assets.omniversalmedia.vip/_imports";
const AUDIO_BASE = `${ASSETS_BASE}/ACTUAL_MUSIC/audio`;
const IMAGES_BASE = `${ASSETS_BASE}/ACTUAL_IMAGES/images`;
const R2_BASE = "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src";
const LYRICS_BASE = 'attached_assets/exported_content/Private & Shared/Hawk Eye\'s Lyrics';

function loadLyricsFromFile(albumFolder: string, trackTitle: string): string | null {
  try {
    const folderPath = path.join(LYRICS_BASE, albumFolder);
    if (!fs.existsSync(folderPath)) return null;
    
    const files = fs.readdirSync(folderPath);
    const normalizedTitle = trackTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    for (const file of files) {
      if (!file.endsWith('.md')) continue;
      const fileTitle = file.replace(/\s+[a-f0-9]{32}\.md$/, '').replace(/^\(\d+\)\s*/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
      
      if (fileTitle === normalizedTitle || fileTitle.includes(normalizedTitle) || normalizedTitle.includes(fileTitle)) {
        const content = fs.readFileSync(path.join(folderPath, file), 'utf-8');
        const lines = content.split('\n');
        const lyricsLines: string[] = [];
        let started = false;
        
        for (const line of lines) {
          if (line.startsWith('# ') && !started) continue;
          if (line.startsWith('Tags:') || line.startsWith('Created:') || line.startsWith('Updated:')) continue;
          if (line.trim() === '' && !started) continue;
          started = true;
          lyricsLines.push(line);
        }
        return lyricsLines.join('\n').trim();
      }
    }
  } catch (error) {
    console.error(`Error loading lyrics for ${trackTitle}:`, error);
  }
  return null;
}

export interface IStorage {
  getAlbums(): Promise<Album[]>;
  getAlbumById(id: number): Promise<Album | undefined>;
  createAlbum(album: InsertAlbum): Promise<Album>;
  getTracksByAlbumId(albumId: number): Promise<Track[]>;
  getTrackById(id: number): Promise<Track | undefined>;
  createTrack(track: InsertTrack): Promise<Track>;
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPostById(id: number): Promise<BlogPost | undefined>;
  createBlogPost(blogPost: InsertBlogPost): Promise<BlogPost>;
  getMerchItems(): Promise<MerchItem[]>;
  getMerchItemById(id: number): Promise<MerchItem | undefined>;
  createMerchItem(merchItem: InsertMerchItem): Promise<MerchItem>;
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
}

export class MemStorage implements IStorage {
  private albums: Map<number, Album>;
  private tracks: Map<number, Track>;
  private blogPosts: Map<number, BlogPost>;
  private merchItems: Map<number, MerchItem>;
  private subscribers: Map<number, Subscriber>;
  
  private albumId: number;
  private trackId: number;
  private blogPostId: number;
  private merchItemId: number;
  private subscriberId: number;

  constructor() {
    this.albums = new Map();
    this.tracks = new Map();
    this.blogPosts = new Map();
    this.merchItems = new Map();
    this.subscribers = new Map();
    
    this.albumId = 1;
    this.trackId = 1;
    this.blogPostId = 1;
    this.merchItemId = 1;
    this.subscriberId = 1;
    
    this.initializeData();
  }

  async getAlbums(): Promise<Album[]> {
    return Array.from(this.albums.values());
  }

  async getAlbumById(id: number): Promise<Album | undefined> {
    return this.albums.get(id);
  }

  async createAlbum(insertAlbum: InsertAlbum): Promise<Album> {
    const id = this.albumId++;
    const album = { ...insertAlbum, id };
    this.albums.set(id, album);
    return album;
  }

  async getTracksByAlbumId(albumId: number): Promise<Track[]> {
    return Array.from(this.tracks.values()).filter(
      (track) => track.albumId === albumId
    );
  }

  async getTrackById(id: number): Promise<Track | undefined> {
    return this.tracks.get(id);
  }

  async createTrack(insertTrack: InsertTrack): Promise<Track> {
    const id = this.trackId++;
    const track = { ...insertTrack, id };
    this.tracks.set(id, track);
    return track;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values());
  }

  async getBlogPostById(id: number): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const id = this.blogPostId++;
    const blogPost = { ...insertBlogPost, id };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }

  async getMerchItems(): Promise<MerchItem[]> {
    return Array.from(this.merchItems.values());
  }

  async getMerchItemById(id: number): Promise<MerchItem | undefined> {
    return this.merchItems.get(id);
  }

  async createMerchItem(insertMerchItem: InsertMerchItem): Promise<MerchItem> {
    const id = this.merchItemId++;
    const merchItem = { ...insertMerchItem, id };
    this.merchItems.set(id, merchItem);
    return merchItem;
  }

  async createSubscriber(insertSubscriber: InsertSubscriber): Promise<Subscriber> {
    const id = this.subscriberId++;
    const subscriber = { ...insertSubscriber, id };
    this.subscribers.set(id, subscriber);
    return subscriber;
  }

  private initializeData() {
    this.createAlbum({
      title: "Full Disclosure",
      dedicatedTo: "Max Spiers",
      description: "A 15-track journey exploring the power of revealing hidden truths and the cost of standing for justice. Dedicated to the late Max Spiers.",
      coverImage: `${IMAGES_BASE}/covers/HAWK-FD-01/album_art.png`,
      releaseYear: "2020",
      trackCount: 15
    });

    this.createAlbum({
      title: "Behold A Pale Horse",
      dedicatedTo: "William Cooper",
      description: "Inspired by Cooper's relentless drive to expose hidden truths, this album examines the courage required to question everything. Dedicated to the late William Cooper.",
      coverImage: `${IMAGES_BASE}/covers/HAWK-BAP-01/album_art.png`,
      releaseYear: "2020",
      trackCount: 11
    });

    this.createAlbum({
      title: "MILABs",
      dedicatedTo: "Dr. Karla Turner",
      description: "The concluding chapter of the Mixtape Sessions trilogy. This 13-track album explores hidden realities, trauma, and the brave search for truth. Dedicated to the late Dr. Karla Turner.",
      coverImage: `${IMAGES_BASE}/covers/HAWK-M-01/album_art.png`,
      releaseYear: "2022",
      trackCount: 13
    });

    this.createAlbum({
      title: "Shadow Banned",
      dedicatedTo: "The Silenced",
      description: "Commentary on censorship and digital control in the modern age. A 13-track exploration of truth in the age of algorithmic suppression.",
      coverImage: `${IMAGES_BASE}/covers/HAWK-SB-01/album_art.png`,
      releaseYear: "2024",
      trackCount: 13
    });

    const fullDisclosureTracks = [
      { num: 1, title: "Swordfish", sku: "HAWK-FD-01", file: "swordfish", duration: "3:45" },
      { num: 2, title: "Mic Check", sku: "HAWK-FD-02", file: "mic_check", duration: "3:22" },
      { num: 3, title: "Shakur", sku: "HAWK-FD-03", file: "shakur", duration: "4:01" },
      { num: 4, title: "Last One Left", sku: "HAWK-FD-04", file: "last_one_left", duration: "3:38" },
      { num: 5, title: "Full Disclosure", sku: "HAWK-FD-05", file: "full_disclosure", duration: "4:15" },
      { num: 6, title: "Lifted", sku: "HAWK-FD-06", file: "lifted", duration: "3:55" },
      { num: 7, title: "Fuck Society", sku: "HAWK-FD-07", file: "fuck_society", duration: "3:28" },
      { num: 8, title: "Ashes", sku: "HAWK-FD-08", file: "ashes", duration: "4:12" },
      { num: 9, title: "Haunted", sku: "HAWK-FD-09", file: "haunted", duration: "3:42" },
      { num: 10, title: "Monumental", sku: "HAWK-FD-10", file: "monumental", duration: "4:05" },
      { num: 11, title: "Trafficked", sku: "HAWK-FD-11", file: "trafficked", duration: "4:33" },
      { num: 12, title: "Hocus Pocus", sku: "HAWK-FD-12", file: "hocus_pocus", duration: "3:18" },
      { num: 13, title: "Syntax", sku: "HAWK-FD-13", file: "syntax", duration: "3:52" },
      { num: 14, title: "Stay Real", sku: "HAWK-FD-14", file: "stay_real", duration: "3:35" },
      { num: 15, title: "The Story Of Our Former Glory", sku: "HAWK-FD-15", file: "the_story_of_our_former_glory", duration: "5:37" },
    ];

    fullDisclosureTracks.forEach(t => {
      const lyrics = loadLyricsFromFile('Full Disclosure', t.title);
      this.createTrack({
        albumId: 1,
        title: t.title,
        duration: t.duration,
        trackNumber: t.num,
        audioUrl: `${AUDIO_BASE}/${t.sku}/${t.file}.mp3`,
        imageUrl: `${IMAGES_BASE}/covers/${t.sku}/album_art.png`,
        description: `Track ${t.num} from Full Disclosure (2020)`,
        lyrics: lyrics
      });
    });

    const baphTracks = [
      { num: 1, title: "Warning Shots", sku: "HAWK-BAP-01", file: "warning_shots", duration: "4:21" },
      { num: 2, title: "Behold A Pale Horse", sku: "HAWK-BAP-02", file: "behold_a_pale_horse", duration: "4:45" },
      { num: 3, title: "Kamikaze", sku: "HAWK-BAP-03", file: "kamikaze", duration: "3:58" },
      { num: 4, title: "Whistle Blower", sku: "HAWK-BAP-04", file: "whistle_blower", duration: "4:12" },
      { num: 5, title: "Scripture", sku: "HAWK-BAP-05", file: "scripture", duration: "3:42" },
      { num: 6, title: "Superstitions", sku: "HAWK-BAP-06", file: "superstitious", duration: "3:55" },
      { num: 7, title: "Menace To Society", sku: "HAWK-BAP-07", file: "menace_to_society", duration: "4:08" },
      { num: 8, title: "Semi Automatic", sku: "HAWK-BAP-08", file: "semi-automatic", duration: "3:35" },
      { num: 9, title: "Reverse This Curse", sku: "HAWK-BAP-09", file: "reverse_this_curse", duration: "4:22" },
      { num: 10, title: "KT", sku: "HAWK-BAP-10", file: "kt", duration: "3:48" },
      { num: 11, title: "The Story Celebrated Throughout Time", sku: "HAWK-BAP-11", file: "the_story_celebrated_throughout_time", duration: "5:15" },
    ];

    baphTracks.forEach(t => {
      const lyrics = loadLyricsFromFile('Behold A Pale Horse', t.title);
      this.createTrack({
        albumId: 2,
        title: t.title,
        duration: t.duration,
        trackNumber: t.num,
        audioUrl: `${AUDIO_BASE}/${t.sku}/${t.file}.mp3`,
        imageUrl: `${IMAGES_BASE}/covers/${t.sku}/album_art.png`,
        description: `Track ${t.num} from Behold A Pale Horse (2020) - Dedicated to William Cooper`,
        lyrics: lyrics
      });
    });

    const milabsTracks = [
      { num: 1, title: "Soft Disclosure", sku: "HAWK-M-01", file: "soft_disclosure", duration: "4:32" },
      { num: 2, title: "Abreactions", sku: "HAWK-M-02", file: "abreactions", duration: "3:45" },
      { num: 3, title: "Eyes Wide Open", sku: "HAWK-M-03", file: "eyes_wide_open", duration: "4:18" },
      { num: 4, title: "Delta Squad", sku: "HAWK-M-04", file: "delta_squad", duration: "3:55" },
      { num: 5, title: "Implants", sku: "HAWK-M-05", file: "implants", duration: "4:08" },
      { num: 6, title: "Illuminati", sku: "HAWK-M-06", file: "illuminati", duration: "4:25" },
      { num: 7, title: "FEMA", sku: "HAWK-M-07", file: "fema", duration: "3:42" },
      { num: 8, title: "The Antidote", sku: "HAWK-M-08", file: "the_antidote", duration: "4:15" },
      { num: 9, title: "Avalanche", sku: "HAWK-M-09", file: "avalanche", duration: "3:58" },
      { num: 10, title: "Artificial Intelligence", sku: "HAWK-M-10", file: "artificial_intelligence", duration: "4:35" },
      { num: 11, title: "Legion", sku: "HAWK-M-11", file: "legion", duration: "4:02" },
      { num: 12, title: "When My Elites Surround", sku: "HAWK-M-12", file: "when_my_elites_surround", duration: "3:48" },
      { num: 13, title: "#Reincarnated2Resist", sku: "HAWK-M-13", file: "reincarnated_2_resist", duration: "5:22" },
    ];

    milabsTracks.forEach(t => {
      const lyrics = loadLyricsFromFile('Milabs', t.title);
      this.createTrack({
        albumId: 3,
        title: t.title,
        duration: t.duration,
        trackNumber: t.num,
        audioUrl: `${AUDIO_BASE}/${t.sku}/${t.file}.mp3`,
        imageUrl: `${IMAGES_BASE}/covers/${t.sku}/album_art.png`,
        description: `Track ${t.num} from MILABs (2022) - Dedicated to Dr. Karla Turner`,
        lyrics: lyrics
      });
    });

    const shadowBannedTracks = [
      { num: 1, title: "Psychological Warfare", sku: "HAWK-SB-01", file: "psychological_warfare", duration: "4:15" },
      { num: 2, title: "Down The Rabbit Hole", sku: "HAWK-SB-02", file: "down_the_rabbit_hole", duration: "3:58" },
      { num: 3, title: "Domestic Terrorist", sku: "HAWK-SB-03", file: "domestic_terrorist", duration: "4:22" },
      { num: 4, title: "Relentless", sku: "HAWK-SB-04", file: "relentless", duration: "3:45" },
      { num: 5, title: "Never Heard Of Me", sku: "HAWK-SB-05", file: "never_heard_of_me", duration: "4:08" },
      { num: 6, title: "Spiteful Poetry", sku: "HAWK-SB-06", file: "spiteful_poetry", duration: "3:52" },
      { num: 7, title: "The Devil's In The Details", sku: "HAWK-SB-07", file: "the_devils_in_the_details", duration: "4:18" },
      { num: 8, title: "The Game", sku: "HAWK-SB-08", file: "the_game", duration: "3:35" },
      { num: 9, title: "The Shadow Is Rising", sku: "HAWK-SB-09", file: "the_shadow_is_rising", duration: "4:42" },
      { num: 10, title: "When Shit Gets Real", sku: "HAWK-SB-10", file: "when_shit_gets_real", duration: "4:05" },
      { num: 11, title: "Synthesis", sku: "HAWK-SB-11", file: "synthesis", duration: "3:48" },
      { num: 12, title: "Invokation", sku: "HAWK-SB-12", file: "invokation", duration: "4:25" },
      { num: 13, title: "Krystal Klear", sku: "HAWK-SB-13", file: "krystal_klear", duration: "5:15" },
    ];

    shadowBannedTracks.forEach(t => {
      const lyrics = loadLyricsFromFile('Shadow Banned', t.title);
      this.createTrack({
        albumId: 4,
        title: t.title,
        duration: t.duration,
        trackNumber: t.num,
        audioUrl: `${AUDIO_BASE}/${t.sku}/${t.file}.mp3`,
        imageUrl: `${IMAGES_BASE}/covers/${t.sku}/album_art.png`,
        description: `Track ${t.num} from Shadow Banned (2024)`,
        lyrics: lyrics
      });
    });

    this.createMerchItem({
      name: "Hawk Vision T-Shirt",
      description: "T-shirt featuring a hawk's eye with musical notes in graffiti style. Color scheme: Black and Neon Green.",
      price: 25.00,
      sku: "HE-001",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Apparel",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-001/Hawk_Vision_T-Shirt_front.png`,
    });

    this.createMerchItem({
      name: "Graffiti Eye Long Sleeve",
      description: "Long sleeve shirt with Hawk Eye in bold graffiti across the chest. Color scheme: Gray and Red.",
      price: 30.00,
      sku: "HE-002",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Apparel",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-002/Graffiti_Eye_Long_Sleeve_front.png`,
    });

    this.createMerchItem({
      name: "Visionary Lyrics Hoodie",
      description: "Hoodie displaying stylized lyrics forming a hawk silhouette. Color scheme: Black and Gold.",
      price: 50.00,
      sku: "HE-003",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Apparel",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-003/Visionary_Lyrics_Hoodie_front.png`,
    });

    this.createMerchItem({
      name: "Winged Mic Bomber Jacket",
      description: "Bomber jacket with a winged microphone graphic on the back. Color scheme: Army Green and White.",
      price: 60.00,
      sku: "HE-004",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Apparel",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-004/Winged_Mic_Bomber_Jacket_front.png`,
    });

    this.createMerchItem({
      name: "Urban Camo Snapback Cap",
      description: "Camouflage-pattern snapback cap with hawk logo embroidery. Color scheme: Green Camo and Black.",
      price: 30.00,
      sku: "HE-006",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Accessories",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-006/Urban_Camo_Snapback_Cap_front.png`,
    });

    this.createMerchItem({
      name: "Graffiti Tag Poster",
      description: "Poster with Hawk Eye's name in vibrant graffiti lettering. Color scheme: Multicolor on Black.",
      price: 15.00,
      sku: "HE-011",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Posters",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-011/Graffiti_Tag_Poster_front.png`,
    });
  }
}

export const storage = new MemStorage();
