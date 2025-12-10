"use client";

import GuideCard from "./components/GuideCard";

import { useState, useEffect } from "react";

type Guide = {
  id: string;
  name: string;
  description: string;
  image: string | null;
  type: string[];
  link: string | null;
};

export default function Page() {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/guides")
      .then((res) => res.json())
      .then(setGuides);
  }, []);

  const allTypes = [...new Set(guides.flatMap((g) => g.type))];

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const filteredGuides = guides.filter((guide) => {
    const matchesSearch = (guide.name || "").toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedTypes.length === 0 || (guide.type || []).some((t: string) => selectedTypes.includes(t));
    return matchesSearch && matchesType;
  });

  return (
    <main className="bg-[linear-gradient(90deg,_#ec3750_0%,_#c42a42_50%,_#8a1e2e_100%)] min-h-screen">
      
      <a href="https://hackclub.com">
        <img 
          src="https://assets.hackclub.com/flag-orpheus-top.svg"
          height={158}
          width={250}
          alt=""
          className="h-[10vh] lg:h-[15vh] -translate-y-3 w-auto hover:rotate-[5deg] transition"
        />
      </a>

      <div className="flex flex-col items-center mt-40 text-center">
        <h1 className="text-8xl font-bold">Hack Club Guides</h1>
        <p className="text-lg text-zinc-300 font-xl pt-8 mb-30">
          a centralized archive of all hack club guides to get you learning how to code!
        </p>
      </div>

      <div className="bg-white text-[#ec3750]">
        <h1 className="flex pl-12 font-bold text-5xl pt-10">Guides</h1>

        <div className="px-12 mt-6">
          <input
            type="text"
            placeholder="Search guides..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-[#ec3750]"
          />
        </div>

        <div className="px-12 mt-4 flex flex-wrap gap-2">
          {allTypes.map((type) => (
            <button
              key={type}
              onClick={() => toggleType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                selectedTypes.includes(type)
                  ? "bg-[#ec3750] text-white font-bold"
                  : "bg-gray-200 text-[#ec3750] hover:bg-gray-300"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-12 p-8 pb-16">
          {filteredGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              name={guide.name}
              description={guide.description}
              image={guide.image}
              link={guide.link}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
