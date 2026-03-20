import  { useState, useEffect, useRef } from "react";
import PhraseCard from "../component/PhraseCard";

type PhraseItem = {
  spanishPhrase: string;
  nahuatlPhrase: string;
  audioSrc: string;
};

type PhraseCategory = {
  id: string;
  nameSpanish: string;
  nameNahautl: string;
  items: PhraseItem[];
};

export default function Phrases() {
  const [phraseCategoriesData, setPhraseCategoriesData] = useState<PhraseCategory[]>([]);
  //const [currentPlayingAudioId, setCurrentPlayingAudioId] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    fetch("/phrasesData.json")
      .then((res) => res.json())
      .then((data) => setPhraseCategoriesData(data.phraseCategories))
      .catch((err) => console.error(err));

    return () => {
      if (audioRef.current) {
        //audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  /*const handlePlayAudioGlobally = (audioSrc, phraseIdentifier) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    if (!audioSrc) {
      setCurrentPlayingAudioId(null);
      return;
    }

    audioRef.current = new Audio(audioSrc);

    audioRef.current.onplay = () => {
      setCurrentPlayingAudioId(phraseIdentifier);
    };

    audioRef.current.onended = () => {
      setCurrentPlayingAudioId(null);
      audioRef.current = null;
    };

    audioRef.current.play().catch(() => {
      setCurrentPlayingAudioId(null);
      audioRef.current = null;
    });
  };*/

  return (
    <div className="relative isolate px-6 lg:px-8 min-h-screen bg-gradient-to-b from-cyan-50 via-white to-gray-100">

        {/* HEADER */}
        <div className="mx-auto max-w-6xl py-16 sm:py-24 text-center">

            <div className="text-center mb-6">
                <h1 className="text-3xl sm:text-5xl font-bold text-violet-500">
                Frases Comunes en Náhuatl
                </h1>
                <p className="text-gray-500 mt-2">Elige la categoría</p>
            </div>
      

      {/* NAV CATEGORÍAS */}
      <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-5xl mx-auto">
        {phraseCategoriesData.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="px-4 py-2 rounded-full border bg-violet-100 text-sm font-semibold text-gray-700 hover:bg-violet-400 hover:text-white transition"
          >
            {category.nameSpanish}
          </a>
        ))}
      </div>

      {/* CATEGORÍAS */}
      <div className="flex flex-col items-center gap-6">
        {phraseCategoriesData.map((category) => (
          <div
            key={category.id}
            id={category.id}
            className="w-full max-w-6xl bg-white rounded-2xl shadow-lg p-5 border border-gray-200"
          >
            <h2 className="text-xl font-bold text-center sm:text-left text-gray-700 mb-4">
              {category.nameSpanish} / {category.nameNahautl}
            </h2>

            {/* GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {category.items.map((item) => (
                <PhraseCard
                  key={item.nahuatlPhrase}
                  {...item}
                  //isPlaying={currentPlayingAudioId === item.nahuatlPhrase}
                  //onPlayRequest={handlePlayAudioGlobally}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}