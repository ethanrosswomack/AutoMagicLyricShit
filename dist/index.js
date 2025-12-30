// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";
import { WebSocketServer } from "ws";

// server/storage.ts
import fs from "fs";
import path from "path";
var ASSETS_BASE = "https://assets.omniversalmedia.vip/_imports";
var AUDIO_BASE = `${ASSETS_BASE}/ACTUAL_MUSIC/audio`;
var IMAGES_BASE = `${ASSETS_BASE}/ACTUAL_IMAGES/images`;
var R2_BASE = "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src";
var LYRICS_BASE = "attached_assets/exported_content/Private & Shared/Hawk Eye's Lyrics";
function loadLyricsFromFile(albumFolder, trackTitle) {
  try {
    const folderPath = path.join(LYRICS_BASE, albumFolder);
    if (!fs.existsSync(folderPath)) return null;
    const files = fs.readdirSync(folderPath);
    const normalizedTitle = trackTitle.toLowerCase().replace(/[^a-z0-9]/g, "");
    for (const file of files) {
      if (!file.endsWith(".md")) continue;
      const fileTitle = file.replace(/\s+[a-f0-9]{32}\.md$/, "").replace(/^\(\d+\)\s*/, "").toLowerCase().replace(/[^a-z0-9]/g, "");
      if (fileTitle === normalizedTitle || fileTitle.includes(normalizedTitle) || normalizedTitle.includes(fileTitle)) {
        const content = fs.readFileSync(path.join(folderPath, file), "utf-8");
        const lines = content.split("\n");
        const lyricsLines = [];
        let started = false;
        for (const line of lines) {
          if (line.startsWith("# ") && !started) continue;
          if (line.startsWith("Tags:") || line.startsWith("Created:") || line.startsWith("Updated:")) continue;
          if (line.trim() === "" && !started) continue;
          started = true;
          lyricsLines.push(line);
        }
        return lyricsLines.join("\n").trim();
      }
    }
  } catch (error) {
    console.error(`Error loading lyrics for ${trackTitle}:`, error);
  }
  return null;
}
var MemStorage = class {
  albums;
  tracks;
  blogPosts;
  merchItems;
  subscribers;
  albumId;
  trackId;
  blogPostId;
  merchItemId;
  subscriberId;
  constructor() {
    this.albums = /* @__PURE__ */ new Map();
    this.tracks = /* @__PURE__ */ new Map();
    this.blogPosts = /* @__PURE__ */ new Map();
    this.merchItems = /* @__PURE__ */ new Map();
    this.subscribers = /* @__PURE__ */ new Map();
    this.albumId = 1;
    this.trackId = 1;
    this.blogPostId = 1;
    this.merchItemId = 1;
    this.subscriberId = 1;
    this.initializeData();
  }
  async getAlbums() {
    return Array.from(this.albums.values());
  }
  async getAlbumById(id) {
    return this.albums.get(id);
  }
  async createAlbum(insertAlbum) {
    const id = this.albumId++;
    const album = { ...insertAlbum, id };
    this.albums.set(id, album);
    return album;
  }
  async getTracksByAlbumId(albumId) {
    return Array.from(this.tracks.values()).filter(
      (track) => track.albumId === albumId
    );
  }
  async getTrackById(id) {
    return this.tracks.get(id);
  }
  async createTrack(insertTrack) {
    const id = this.trackId++;
    const track = { ...insertTrack, id };
    this.tracks.set(id, track);
    return track;
  }
  async getBlogPosts() {
    return Array.from(this.blogPosts.values());
  }
  async getBlogPostById(id) {
    return this.blogPosts.get(id);
  }
  async createBlogPost(insertBlogPost) {
    const id = this.blogPostId++;
    const blogPost = { ...insertBlogPost, id };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }
  async getMerchItems() {
    return Array.from(this.merchItems.values());
  }
  async getMerchItemById(id) {
    return this.merchItems.get(id);
  }
  async createMerchItem(insertMerchItem) {
    const id = this.merchItemId++;
    const merchItem = { ...insertMerchItem, id };
    this.merchItems.set(id, merchItem);
    return merchItem;
  }
  async createSubscriber(insertSubscriber) {
    const id = this.subscriberId++;
    const subscriber = { ...insertSubscriber, id };
    this.subscribers.set(id, subscriber);
    return subscriber;
  }
  initializeData() {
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
      { num: 15, title: "The Story Of Our Former Glory", sku: "HAWK-FD-15", file: "the_story_of_our_former_glory", duration: "5:37" }
    ];
    fullDisclosureTracks.forEach((t) => {
      const lyrics = loadLyricsFromFile("Full Disclosure", t.title);
      this.createTrack({
        albumId: 1,
        title: t.title,
        duration: t.duration,
        trackNumber: t.num,
        audioUrl: `${AUDIO_BASE}/${t.sku}/${t.file}.mp3`,
        imageUrl: `${IMAGES_BASE}/covers/${t.sku}/album_art.png`,
        description: `Track ${t.num} from Full Disclosure (2020)`,
        lyrics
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
      { num: 11, title: "The Story Celebrated Throughout Time", sku: "HAWK-BAP-11", file: "the_story_celebrated_throughout_time", duration: "5:15" }
    ];
    baphTracks.forEach((t) => {
      const lyrics = loadLyricsFromFile("Behold A Pale Horse", t.title);
      this.createTrack({
        albumId: 2,
        title: t.title,
        duration: t.duration,
        trackNumber: t.num,
        audioUrl: `${AUDIO_BASE}/${t.sku}/${t.file}.mp3`,
        imageUrl: `${IMAGES_BASE}/covers/${t.sku}/album_art.png`,
        description: `Track ${t.num} from Behold A Pale Horse (2020) - Dedicated to William Cooper`,
        lyrics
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
      { num: 13, title: "#Reincarnated2Resist", sku: "HAWK-M-13", file: "reincarnated_2_resist", duration: "5:22" }
    ];
    milabsTracks.forEach((t) => {
      const lyrics = loadLyricsFromFile("Milabs", t.title);
      this.createTrack({
        albumId: 3,
        title: t.title,
        duration: t.duration,
        trackNumber: t.num,
        audioUrl: `${AUDIO_BASE}/${t.sku}/${t.file}.mp3`,
        imageUrl: `${IMAGES_BASE}/covers/${t.sku}/album_art.png`,
        description: `Track ${t.num} from MILABs (2022) - Dedicated to Dr. Karla Turner`,
        lyrics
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
      { num: 13, title: "Krystal Klear", sku: "HAWK-SB-13", file: "krystal_klear", duration: "5:15" }
    ];
    shadowBannedTracks.forEach((t) => {
      const lyrics = loadLyricsFromFile("Shadow Banned", t.title);
      this.createTrack({
        albumId: 4,
        title: t.title,
        duration: t.duration,
        trackNumber: t.num,
        audioUrl: `${AUDIO_BASE}/${t.sku}/${t.file}.mp3`,
        imageUrl: `${IMAGES_BASE}/covers/${t.sku}/album_art.png`,
        description: `Track ${t.num} from Shadow Banned (2024)`,
        lyrics
      });
    });
    this.createMerchItem({
      name: "Hawk Vision T-Shirt",
      description: "T-shirt featuring a hawk's eye with musical notes in graffiti style. Color scheme: Black and Neon Green.",
      price: 25,
      sku: "HE-001",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Apparel",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-001/Hawk_Vision_T-Shirt_front.png`
    });
    this.createMerchItem({
      name: "Graffiti Eye Long Sleeve",
      description: "Long sleeve shirt with Hawk Eye in bold graffiti across the chest. Color scheme: Gray and Red.",
      price: 30,
      sku: "HE-002",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Apparel",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-002/Graffiti_Eye_Long_Sleeve_front.png`
    });
    this.createMerchItem({
      name: "Visionary Lyrics Hoodie",
      description: "Hoodie displaying stylized lyrics forming a hawk silhouette. Color scheme: Black and Gold.",
      price: 50,
      sku: "HE-003",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Apparel",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-003/Visionary_Lyrics_Hoodie_front.png`
    });
    this.createMerchItem({
      name: "Winged Mic Bomber Jacket",
      description: "Bomber jacket with a winged microphone graphic on the back. Color scheme: Army Green and White.",
      price: 60,
      sku: "HE-004",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Apparel",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-004/Winged_Mic_Bomber_Jacket_front.png`
    });
    this.createMerchItem({
      name: "Urban Camo Snapback Cap",
      description: "Camouflage-pattern snapback cap with hawk logo embroidery. Color scheme: Green Camo and Black.",
      price: 30,
      sku: "HE-006",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Accessories",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-006/Urban_Camo_Snapback_Cap_front.png`
    });
    this.createMerchItem({
      name: "Graffiti Tag Poster",
      description: "Poster with Hawk Eye's name in vibrant graffiti lettering. Color scheme: Multicolor on Black.",
      price: 15,
      sku: "HE-011",
      type: "Apparel",
      category: "Hawk Eye The Rapper > Posters",
      inStock: 1,
      imageFront: `${R2_BASE}/images/HE-011/Graffiti_Tag_Poster_front.png`
    });
  }
};
var storage = new MemStorage();

// server/routes.ts
import { z } from "zod";

// shared/schema.ts
import { pgTable, text, serial, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var albums = pgTable("albums", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  dedicatedTo: text("dedicated_to").notNull(),
  description: text("description").notNull(),
  coverImage: text("cover_image"),
  backImage: text("back_image"),
  sideImage: text("side_image"),
  discImage: text("disc_image"),
  releaseYear: text("release_year").notNull(),
  trackCount: integer("track_count").notNull()
});
var tracks = pgTable("tracks", {
  id: serial("id").primaryKey(),
  albumId: integer("album_id").notNull(),
  title: text("title").notNull(),
  duration: text("duration").notNull(),
  trackNumber: integer("track_number").notNull(),
  lyrics: text("lyrics"),
  description: text("description"),
  audioUrl: text("audio_url"),
  // URL to the audio file
  videoUrl: text("video_url"),
  // URL to the video if available
  imageUrl: text("image_url"),
  // URL to track-specific image
  sku: text("sku")
  // SKU for the track
});
var blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  excerpt: text("excerpt").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  publishDate: text("publish_date").notNull()
});
var merchItems = pgTable("merch_items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: real("price").notNull(),
  sku: text("sku").notNull(),
  type: text("type").notNull(),
  category: text("category").notNull(),
  inStock: integer("in_stock").notNull().default(0),
  imageAlt: text("image_alt"),
  // Alternative view image
  imageBack: text("image_back"),
  // Back view image
  imageFront: text("image_front"),
  // Front view image
  imageSide: text("image_side"),
  // Side view image
  kunakiUrl: text("kunaki_url")
  // Kunaki store URL
});
var subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  subscribedAt: text("subscribed_at").notNull()
});
var insertAlbumSchema = createInsertSchema(albums).omit({ id: true });
var insertTrackSchema = createInsertSchema(tracks).omit({ id: true });
var insertBlogPostSchema = createInsertSchema(blogPosts).omit({ id: true });
var insertMerchItemSchema = createInsertSchema(merchItems).omit({ id: true });
var insertSubscriberSchema = createInsertSchema(subscribers).omit({ id: true });

// server/csvParser.ts
import { parse } from "csv-parse/sync";
import axios from "axios";
async function fetchCSVData(url) {
  try {
    const response = await axios.get(url);
    const csvData = response.data;
    const records = parse(csvData, {
      columns: (header) => header.map((column) => column.replace(/\./g, "_")),
      skip_empty_lines: true
    });
    return records;
  } catch (error) {
    console.error("Error fetching or parsing CSV:", error);
    throw error;
  }
}
async function processMerchItems(csvItems) {
  const apparelItems = csvItems.filter(
    (item) => item.Type === "simple" && (item.Categories.includes("Apparel") || item.Categories.includes("Posters") || item.Categories.includes("Stickers") || item.Categories.includes("Accessories"))
  );
  for (const item of apparelItems) {
    const merchItem = {
      name: item.Name,
      description: item.Description || `Hawk Eye ${item.Name}`,
      price: parseFloat(item["Regular price"]) || 0,
      sku: item.SKU,
      type: item.Categories.split(">")[1]?.trim() || "Merchandise",
      category: item.Categories.split(">")[0]?.trim() || "Hawk Eye The Rapper",
      inStock: item["In stock?"] === "1" ? 1 : 0,
      imageAlt: `${item.Name} image`,
      imageBack: "",
      imageFront: item.Images || "",
      imageSide: "",
      kunakiUrl: ""
    };
    try {
      await storage.createMerchItem(merchItem);
      console.log(`Added merch item: ${item.Name}`);
    } catch (error) {
      console.error(`Error adding merch item ${item.Name}:`, error);
    }
  }
}
async function processAlbumAndTracks(csvItems) {
  const trilogyAlbums = [
    {
      title: "Full Disclosure",
      dedicatedTo: "Max Spiers",
      description: "First album in the Mixtape Sessions trilogy, exploring themes of truth and hidden knowledge.",
      coverImage: "https://via.placeholder.com/600x600.png?text=Full+Disclosure",
      releaseYear: "2023",
      tracks: [
        { title: "Truth Seekers", duration: "3:42", description: "Opening track about the search for knowledge" },
        { title: "Shadow Government", duration: "4:15", description: "Exposing hidden power structures" },
        { title: "Whistleblowers", duration: "3:37", description: "Tribute to those who speak out" },
        { title: "Project Looking Glass", duration: "4:28", description: "Referencing temporal viewing technology" },
        { title: "Breakaway Civilization", duration: "3:58", description: "On hidden advanced societies" }
      ]
    },
    {
      title: "Behold A Pale Horse",
      dedicatedTo: "Milton William Cooper",
      description: "Second album in the trilogy, named after Cooper's famous book, examining conspiracy and courage.",
      coverImage: "https://via.placeholder.com/600x600.png?text=Behold+A+Pale+Horse",
      releaseYear: "2024",
      tracks: [
        { title: "Hour of the Time", duration: "3:51", description: "Named after Cooper's radio show" },
        { title: "Mystery Babylon", duration: "4:07", description: "Ancient secret societies" },
        { title: "The Cooper Files", duration: "4:22", description: "Legacy of William Cooper" },
        { title: "Majestic Twelve", duration: "3:45", description: "On alleged secret committee" },
        { title: "Silent Weapons", duration: "4:11", description: "Information warfare in modern times" }
      ]
    },
    {
      title: "MILABS",
      dedicatedTo: "Dr. Karla Turner",
      description: "Final album in the trilogy exploring Military Abductions and alien contact phenomena.",
      coverImage: "https://via.placeholder.com/600x600.png?text=MILABS",
      releaseYear: "2025",
      tracks: [
        { title: "Screen Memory", duration: "3:48", description: "Implanted false memories" },
        { title: "Missing Time", duration: "4:03", description: "Unexplained time lapses" },
        { title: "Into The Light", duration: "3:36", description: "Transcending abduction experiences" },
        { title: "Taken", duration: "4:17", description: "Personal accounts of abduction survivors" },
        { title: "Secret Bases", duration: "3:59", description: "Underground facilities and experiments" }
      ]
    }
  ];
  for (const albumData of trilogyAlbums) {
    try {
      const albumInsert = {
        title: albumData.title,
        dedicatedTo: albumData.dedicatedTo,
        description: albumData.description,
        coverImage: albumData.coverImage,
        backImage: "",
        sideImage: "",
        discImage: "",
        releaseYear: albumData.releaseYear,
        trackCount: albumData.tracks.length
      };
      const album = await storage.createAlbum(albumInsert);
      console.log(`Added album: ${albumData.title}`);
      for (let i = 0; i < albumData.tracks.length; i++) {
        const track = albumData.tracks[i];
        const trackInsert = {
          albumId: album.id,
          title: track.title,
          duration: track.duration,
          trackNumber: i + 1,
          description: track.description,
          audioUrl: `https://audio.hawkeyerapper.com/${albumData.title.toLowerCase().replace(/ /g, "_")}/${track.title.toLowerCase().replace(/ /g, "_")}.mp3`,
          videoUrl: "",
          imageUrl: albumData.coverImage,
          sku: `HE-${albumData.title.substring(0, 2).toUpperCase()}-${i + 1}`
        };
        await storage.createTrack(trackInsert);
        console.log(`Added track: ${track.title} to ${albumData.title}`);
      }
    } catch (error) {
      console.error(`Error adding album ${albumData.title}:`, error);
    }
  }
}
async function processSingles(csvItems) {
  const singles = [
    { title: "Hawk's Nest Anthem", duration: "3:33", description: "The official anthem of the Hawk's Nest online community" },
    { title: "Shadow Banned", duration: "3:18", description: "Commentary on digital censorship and suppression" },
    { title: "Digital Warrior", duration: "4:02", description: "Dedication to online truth seekers and researchers" }
  ];
  try {
    const singlesAlbum = {
      title: "Singles Collection",
      dedicatedTo: "The Fans",
      description: "Collection of Hawk Eye's standalone singles.",
      coverImage: "https://via.placeholder.com/600x600.png?text=Singles+Collection",
      backImage: "",
      sideImage: "",
      discImage: "",
      releaseYear: "2023-2025",
      trackCount: singles.length
    };
    const album = await storage.createAlbum(singlesAlbum);
    console.log(`Added album: Singles Collection`);
    for (let i = 0; i < singles.length; i++) {
      const single = singles[i];
      const trackInsert = {
        albumId: album.id,
        title: single.title,
        duration: single.duration,
        trackNumber: i + 1,
        description: single.description,
        audioUrl: `https://audio.hawkeyerapper.com/singles/${single.title.toLowerCase().replace(/ /g, "_")}.mp3`,
        videoUrl: "",
        imageUrl: "https://via.placeholder.com/600x600.png?text=Hawk+Eye+Single",
        sku: `HE-SG-${i + 1}`
      };
      await storage.createTrack(trackInsert);
      console.log(`Added single: ${single.title}`);
    }
  } catch (error) {
    console.error("Error adding singles collection:", error);
  }
}
async function importCSVData(csvUrl) {
  try {
    const csvData = await fetchCSVData(csvUrl);
    await processMerchItems(csvData);
    await processAlbumAndTracks(csvData);
    await processSingles(csvData);
    console.log("CSV data imported successfully");
  } catch (error) {
    console.error("Error importing CSV data:", error);
    throw error;
  }
}

// server/routes.ts
async function registerRoutes(app2) {
  const httpServer = createServer(app2);
  const wss = new WebSocketServer({
    server: httpServer,
    path: "/ws"
  });
  let connectedClients = /* @__PURE__ */ new Set();
  wss.on("connection", (ws) => {
    console.log("Client connected to WebSocket");
    connectedClients.add(ws);
    const viewerCount = connectedClients.size;
    broadcastViewerCount(wss, viewerCount);
    ws.send(JSON.stringify({
      type: "info",
      message: "Welcome to Hawk Eye Live Stream",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }));
    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message.toString());
        console.log("Received:", data);
        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({
              type: data.type || "message",
              sender: data.sender || "Anonymous",
              content: data.content,
              timestamp: (/* @__PURE__ */ new Date()).toISOString()
            }));
          }
        });
      } catch (error) {
        console.error("Error processing WebSocket message:", error);
      }
    });
    ws.on("close", () => {
      console.log("Client disconnected from WebSocket");
      connectedClients.delete(ws);
      const viewerCount2 = connectedClients.size;
      broadcastViewerCount(wss, viewerCount2);
    });
  });
  function broadcastViewerCount(wss2, count) {
    wss2.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: "viewers",
          count,
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        }));
      }
    });
  }
  app2.post("/api/import-csv", async (req, res) => {
    try {
      const { csvUrl } = req.body;
      if (!csvUrl) {
        return res.status(400).json({ message: "CSV URL is required" });
      }
      importCSVData(csvUrl).then(() => {
        console.log("CSV import completed successfully");
      }).catch((error) => {
        console.error("CSV import failed:", error);
      });
      res.status(202).json({
        message: "CSV import started",
        status: "processing"
      });
    } catch (error) {
      console.error("Error starting CSV import:", error);
      res.status(500).json({ message: "Failed to start CSV import" });
    }
  });
  app2.post("/api/import-sample-data", async (req, res) => {
    try {
      await processAlbumAndTracks([]);
      await processSingles([]);
      res.status(200).json({
        message: "Sample data imported successfully",
        status: "completed"
      });
    } catch (error) {
      console.error("Error importing sample data:", error);
      res.status(500).json({ message: "Failed to import sample data" });
    }
  });
  app2.get("/api/albums", async (req, res) => {
    const albums2 = await storage.getAlbums();
    res.json(albums2);
  });
  app2.get("/api/albums/:id", async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid album ID" });
    }
    const album = await storage.getAlbumById(id);
    if (!album) {
      return res.status(404).json({ message: "Album not found" });
    }
    res.json(album);
  });
  app2.get("/api/albums/:albumId/tracks", async (req, res) => {
    const albumId = parseInt(req.params.albumId, 10);
    if (isNaN(albumId)) {
      return res.status(400).json({ message: "Invalid album ID" });
    }
    const album = await storage.getAlbumById(albumId);
    if (!album) {
      return res.status(404).json({ message: "Album not found" });
    }
    const tracks2 = await storage.getTracksByAlbumId(albumId);
    res.json(tracks2);
  });
  app2.get("/api/tracks/:id", async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid track ID" });
    }
    const track = await storage.getTrackById(id);
    if (!track) {
      return res.status(404).json({ message: "Track not found" });
    }
    res.json(track);
  });
  app2.get("/api/blog", async (req, res) => {
    const blogPosts2 = await storage.getBlogPosts();
    res.json(blogPosts2);
  });
  app2.get("/api/blog/:id", async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid blog post ID" });
    }
    const blogPost = await storage.getBlogPostById(id);
    if (!blogPost) {
      return res.status(404).json({ message: "Blog post not found" });
    }
    res.json(blogPost);
  });
  app2.get("/api/merch", async (req, res) => {
    const merchItems2 = await storage.getMerchItems();
    res.json(merchItems2);
  });
  app2.get("/api/merch/:id", async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid merchandise ID" });
    }
    const merchItem = await storage.getMerchItemById(id);
    if (!merchItem) {
      return res.status(404).json({ message: "Merchandise item not found" });
    }
    res.json(merchItem);
  });
  app2.post("/api/subscribe", async (req, res) => {
    try {
      const subscriberData = insertSubscriberSchema.parse({
        email: req.body.email,
        subscribedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      const subscriber = await storage.createSubscriber(subscriberData);
      res.status(201).json({ message: "Successfully subscribed", subscriber });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid email address" });
      }
      res.status(500).json({ message: "Failed to subscribe" });
    }
  });
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs2 from "fs";
import path3 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path2 from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path2.resolve(import.meta.dirname, "client", "src"),
      "@shared": path2.resolve(import.meta.dirname, "shared"),
      "@assets": path2.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path2.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path2.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    host: "0.0.0.0",
    port: 5e3,
    allowedHosts: true,
    hmr: {
      clientPort: 443
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path3.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs2.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path3.resolve(import.meta.dirname, "public");
  if (!fs2.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path3.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path4 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path4.startsWith("/api")) {
      let logLine = `${req.method} ${path4} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = 5e3;
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
