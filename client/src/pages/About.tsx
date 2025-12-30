import { FaMusic, FaMicrophone, FaFire, FaEye } from "react-icons/fa";

export default function About() {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <section className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            <span className="text-primary">HAWK EYE</span> THE RAPPER
          </h1>
          <p className="text-xl text-muted-foreground text-center mb-12">
            Voice of a Generation Seeking Truth and Transformation
          </p>

          <div className="prose prose-invert prose-lg max-w-none">
            <div className="bg-card border border-border rounded-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <FaEye className="text-3xl text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold m-0">The Origin Story</h2>
                  <p className="text-muted-foreground m-0">From Silence to Voice</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                Hawk Eye The Rapper emerged from the shadows of a world that tried to silence him. 
                Born from resilience and forged through adversity, his journey into conscious hip-hop 
                began as a personal exodus from the constraints of conformity and censorship.
              </p>
              <p className="text-muted-foreground">
                With each bar, Hawk Eye dismantles the narratives that society feeds us, 
                replacing them with uncomfortable truths wrapped in lyrical precision. 
                His pen is his weapon, his voice is his shield, and his mission is awakening.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <FaMicrophone className="text-3xl text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Lyrical Precision</h3>
                <p className="text-muted-foreground text-sm">
                  With 26% more unique words and 20% denser lines than industry standards, 
                  Hawk Eye's technical prowess sets him apart. Each verse is crafted with 
                  intention, every rhyme scheme carries meaning.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <FaFire className="text-3xl text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Conscious Content</h3>
                <p className="text-muted-foreground text-sm">
                  From exposing hidden agendas to exploring spiritual warfare, 
                  Hawk Eye's content challenges listeners to question everything 
                  they've been taught and seek their own truth.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">The Discography Journey</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-2 bg-primary rounded-full"></div>
                  <div>
                    <h4 className="font-bold text-lg">Full Disclosure (2020)</h4>
                    <p className="text-muted-foreground text-sm">
                      15 tracks of raw, unfiltered truth. The debut project that announced 
                      Hawk Eye's arrival to the conscious hip-hop scene with tracks like 
                      "Swordfish," "Mic Check," and the powerful "Trafficked."
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-2 bg-primary rounded-full"></div>
                  <div>
                    <h4 className="font-bold text-lg">Behold A Pale Horse (2021)</h4>
                    <p className="text-muted-foreground text-sm">
                      Dedicated to William Cooper, this 11-track project dives deep into 
                      prophecy and revelation. Featuring "Warning Shots," "Kamikaze," 
                      and the title track that pays homage to Cooper's legendary work.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-2 bg-primary rounded-full"></div>
                  <div>
                    <h4 className="font-bold text-lg">MILABs (2022)</h4>
                    <p className="text-muted-foreground text-sm">
                      Honoring Dr. Karla Turner, this 13-track album explores military 
                      abductions and mind control. Tracks like "Soft Disclosure," 
                      "Delta Squad," and "#Reincarnated2Resist" showcase Hawk Eye at his peak.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-2 bg-primary rounded-full"></div>
                  <div>
                    <h4 className="font-bold text-lg">Shadow Banned (2024)</h4>
                    <p className="text-muted-foreground text-sm">
                      The latest 13-track project addressing censorship and digital control. 
                      "Psychological Warfare," "Down The Rabbit Hole," and "Krystal Klear" 
                      continue the tradition of truth-telling through hip-hop.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary text-primary-foreground rounded-lg p-8 text-center">
              <FaMusic className="text-4xl mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">#Reincarnated2Resist</h2>
              <p className="mb-0 opacity-90">
                More than a hashtag. More than a song. It's a movement. 
                The seed has cracked. The resistance is now a living organism.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
