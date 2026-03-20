type PhraseCardProps = {
  spanishPhrase: string;
  nahuatlPhrase: string;
  audioSrc: string;
  isPlaying?: boolean;
  onPlayRequest?: (audioSrc: string, phrase: string) => void;
};

export default function PhraseCard({
    spanishPhrase,
    nahuatlPhrase,
    audioSrc,
    isPlaying,
    onPlayRequest,
  }: PhraseCardProps) {
    const handlePlayAudio = () => {
      onPlayRequest?.(audioSrc, nahuatlPhrase);
    };
  
    return (
      <div
        className={`flex flex-col items-center justify-between p-4 bg-white rounded-2xl shadow-md border border-gray-200 min-h-[180px] transition ${
          isPlaying
            ? "ring-2 ring-cyan-500 scale-105"
            : "hover:shadow-lg"
        }`}
      >
        {/* Náhuatl */}
        <p className="text-base font-semibold text-gray-800 text-center">
          {nahuatlPhrase}
        </p>
  
        {/* Español */}
        <p className="text-sm text-gray-500 text-center mb-3">
          {spanishPhrase}
        </p>
  
        {/* Botón */}
        <button
          onClick={handlePlayAudio}
          disabled={isPlaying}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition ${
            isPlaying
              ? "bg-gray-300 text-white cursor-not-allowed"
              : "border border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white"
          }`}
        >
          {/* Icono */}
          <svg
            className={`w-4 h-4 ${isPlaying ? "animate-pulse" : ""}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
              clipRule="evenodd"
            />
          </svg>
  
          Náhuatl
        </button>
      </div>
    );
  }