import  { useState, useEffect } from "react";
import Card from "../component/Card";

type Item = {
  imageSrc: string;
  altText: string;
  spanishName: string;
  nahautlName: string;
  audioSrc: string;
};

type Category = {
  id: string;
  nameSpanish: string;
  nameNahautl: string;
  items: Item[];
};

export default function Words() {
  const [categoriesData, setCategoriesData] = useState<Category[]>([]);
  //const [currentPlayingAudioId, setCurrentPlayingAudioId] = useState(null);
  //const audioRef = useRef(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setCategoriesData(data.categories))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="relative isolate px-6 lg:px-8 min-h-screen bg-gradient-to-b from-cyan-50 via-white to-gray-100 bg-fixed">
        <div className="mx-auto max-w-6xl py-16 sm:py-24 lg:py-28">

            <div className="text-center mb-6">
                <h1 className="text-3xl sm:text-5xl font-bold text-amber-300">
                Palabras en Náhuatl
                </h1>
                <p className="text-gray-500 mt-2">Elige la categoría</p>
            </div>

            {/* NAV CATEGORÍAS */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
                {categoriesData.map((category) => (
                <a
                    key={category.id}
                    href={`#${category.id}`}
                    className="px-4 py-2 rounded-full bg-amber-100/50 text-black text-sm font-semibold shadow hover:bg-amber-100 transition"
                >
                    {category.nameSpanish}
                </a>
                ))}
            </div>

            {/* CATEGORÍAS */}
            {categoriesData.map((category) => (
                <div
                id={category.id}
                key={category.id}
                className="bg-white rounded-2xl shadow-lg p-4 border border-gray-200 w-full max-w-6xl mb-6"
                >
                <h2 className="text-xl font-bold text-center sm:text-left mb-4 text-gray-700">
                    {category.nameSpanish} / {category.nameNahautl}
                </h2>

                {/* GRID */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {category.items.map((item) => (
                    <Card
                        key={item.nahautlName}
                        {...item}
                        //isPlaying={currentPlayingAudioId === item.nahautlName}
                    />
                    ))}
                </div>
                </div>
            ))}
        </div>
    </div>
  );
}