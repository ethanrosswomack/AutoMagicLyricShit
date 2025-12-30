import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaShoppingCart, FaFilter, FaTshirt, FaImage, FaTag } from "react-icons/fa";

interface MerchItem {
  id: number;
  name: string;
  description: string;
  price: number;
  sku: string;
  type: string;
  category: string;
  inStock: number;
  imageAlt?: string;
  imageBack?: string;
  imageFront?: string;
  imageSide?: string;
  kunakiUrl?: string;
}

const SAMPLE_MERCH: MerchItem[] = [
  {
    id: 1,
    name: "Hawk Vision T-Shirt",
    description: "T-shirt featuring a hawk's eye with musical notes in graffiti style. Color scheme: Black and Neon Green.",
    price: 25.0,
    sku: "HE-001",
    type: "Apparel",
    category: "Hawk Eye The Rapper > Apparel",
    inStock: 1,
    imageFront: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/HE-001/Hawk_Vision_T-Shirt_front.png",
  },
  {
    id: 2,
    name: "Graffiti Eye Long Sleeve",
    description: "Long sleeve shirt with Hawk Eye in bold graffiti across the chest. Color scheme: Gray and Red.",
    price: 30.0,
    sku: "HE-002",
    type: "Apparel",
    category: "Hawk Eye The Rapper > Apparel",
    inStock: 1,
    imageFront: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/HE-002/Graffiti_Eye_Long_Sleeve_front.png",
  },
  {
    id: 3,
    name: "Visionary Lyrics Hoodie",
    description: "Hoodie displaying stylized lyrics forming a hawk silhouette. Color scheme: Black and Gold.",
    price: 50.0,
    sku: "HE-003",
    type: "Apparel",
    category: "Hawk Eye The Rapper > Apparel",
    inStock: 1,
    imageFront: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/HE-003/Visionary_Lyrics_Hoodie_front.png",
  },
  {
    id: 4,
    name: "Winged Mic Bomber Jacket",
    description: "Bomber jacket with a winged microphone graphic on the back. Color scheme: Army Green and White.",
    price: 60.0,
    sku: "HE-004",
    type: "Apparel",
    category: "Hawk Eye The Rapper > Apparel",
    inStock: 1,
    imageFront: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/HE-004/Winged_Mic_Bomber_Jacket_front.png",
  },
  {
    id: 5,
    name: "Urban Camo Snapback Cap",
    description: "Camouflage-pattern snapback cap with hawk logo embroidery. Color scheme: Green Camo and Black.",
    price: 30.0,
    sku: "HE-006",
    type: "Apparel",
    category: "Hawk Eye The Rapper > Accessories",
    inStock: 1,
    imageFront: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/HE-006/Urban_Camo_Snapback_Cap_front.png",
  },
  {
    id: 6,
    name: "Graffiti Tag Poster",
    description: "Poster with Hawk Eye's name in vibrant graffiti lettering. Color scheme: Multicolor on Black.",
    price: 15.0,
    sku: "HE-011",
    type: "Apparel",
    category: "Hawk Eye The Rapper > Posters",
    inStock: 1,
    imageFront: "https://pub-a56823b59c6247ebba0bb168d783ba17.r2.dev/src/images/HE-011/Graffiti_Tag_Poster_front.png",
  },
];

const CATEGORIES = [
  "All",
  "Apparel",
  "Accessories",
  "Posters",
  "Stickers",
];

export default function Store() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const { data: apiMerch } = useQuery({
    queryKey: ["/api/merch"],
    queryFn: async () => {
      const res = await fetch("/api/merch");
      if (!res.ok) return [];
      return res.json();
    },
  });

  const merchItems = apiMerch?.length > 0 ? apiMerch : SAMPLE_MERCH;

  const filteredItems = selectedCategory === "All"
    ? merchItems
    : merchItems.filter((item: MerchItem) => 
        item.category.toLowerCase().includes(selectedCategory.toLowerCase())
      );

  const getCategoryIcon = (category: string) => {
    if (category.includes("Apparel")) return FaTshirt;
    if (category.includes("Poster")) return FaImage;
    return FaTag;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Merch Store</h1>
            <p className="text-muted-foreground">
              Official Hawk Eye The Rapper merchandise
            </p>
          </div>
          <button
            className="sm:hidden flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter /> Filters
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className={`md:w-64 flex-shrink-0 ${showFilters ? "block" : "hidden md:block"}`}>
            <div className="bg-card border border-border rounded-lg p-4 sticky top-20">
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                {CATEGORIES.map((category) => (
                  <li key={category}>
                    <button
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-secondary"
                      }`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                {filteredItems.length} products
              </p>
            </div>

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item: MerchItem) => {
                  const CategoryIcon = getCategoryIcon(item.category);
                  return (
                    <div
                      key={item.id}
                      className="bg-card border border-border rounded-lg overflow-hidden group hover:border-primary transition-colors"
                    >
                      <div className="aspect-square bg-secondary/30 relative overflow-hidden">
                        {item.imageFront ? (
                          <img
                            src={item.imageFront}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <CategoryIcon className="text-6xl text-muted-foreground" />
                          </div>
                        )}
                        {item.inStock === 0 && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <span className="text-white font-semibold">Out of Stock</span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          {item.sku}
                        </p>
                        <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {item.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-bold text-primary">
                            ${item.price.toFixed(2)}
                          </span>
                          <button
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
                            disabled={item.inStock === 0}
                          >
                            <FaShoppingCart className="w-4 h-4" />
                            <span className="hidden sm:inline">Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 bg-card border border-border rounded-lg">
                <FaTshirt className="text-6xl text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No products found in this category</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
