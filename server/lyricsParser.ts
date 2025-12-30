import fs from 'fs';
import path from 'path';

const LYRICS_BASE = 'attached_assets/exported_content/Private & Shared/Hawk Eye\'s Lyrics';

interface ParsedLyrics {
  title: string;
  trackNumber: number;
  lyrics: string;
}

function extractLyrics(content: string): string {
  const lines = content.split('\n');
  const lyricsLines: string[] = [];
  let started = false;
  
  for (const line of lines) {
    if (line.startsWith('# ') && !started) {
      continue;
    }
    if (line.startsWith('Tags:') || line.startsWith('Created:') || line.startsWith('Updated:')) {
      continue;
    }
    if (line.trim() === '') {
      if (started) lyricsLines.push('');
      continue;
    }
    started = true;
    lyricsLines.push(line.trim());
  }
  
  return lyricsLines.join('\n').trim();
}

function parseTrackNumber(filename: string): number {
  const match = filename.match(/^\((\d+)\)/);
  if (match) return parseInt(match[1], 10);
  return 0;
}

function parseTitle(filename: string): string {
  const name = filename.replace(/\s+[a-f0-9]{32}\.md$/, '');
  return name.replace(/^\(\d+\)\s*/, '').trim();
}

export function loadLyricsForAlbum(albumFolder: string): Map<string, string> {
  const lyricsMap = new Map<string, string>();
  const folderPath = path.join(LYRICS_BASE, albumFolder);
  
  try {
    if (!fs.existsSync(folderPath)) {
      return lyricsMap;
    }
    
    const files = fs.readdirSync(folderPath);
    
    for (const file of files) {
      if (!file.endsWith('.md')) continue;
      
      const filePath = path.join(folderPath, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const title = parseTitle(file);
      const lyrics = extractLyrics(content);
      
      if (title && lyrics) {
        lyricsMap.set(title.toLowerCase(), lyrics);
      }
    }
  } catch (error) {
    console.error(`Error loading lyrics for ${albumFolder}:`, error);
  }
  
  return lyricsMap;
}

export function getAllLyrics(): Record<string, Map<string, string>> {
  return {
    'milabs': loadLyricsForAlbum('Milabs'),
    'behold_a_pale_horse': loadLyricsForAlbum('Behold A Pale Horse'),
    'malicious_ep': loadLyricsForAlbum('Malicious EP'),
    'singles': loadLyricsForAlbum('Singles'),
  };
}
