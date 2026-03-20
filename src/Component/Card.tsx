type CardProps = {
  imageSrc: string;
  altText: string;
  spanishName: string;
  nahautlName: string;
  buttonColorClass?: string;
  audioSrc: string;
  isPlaying?: boolean;
  onPlayRequest?: (audioSrc: string, phrase: string) => void;
};

export default function Card({
    imageSrc,
    altText,
    spanishName,
    nahautlName,
    audioSrc,
    isPlaying,
    onPlayRequest,
  }: CardProps) {
    const handlePlayAudio = () => {
      onPlayRequest?.(audioSrc, nahautlName);
    };
  
    return (
      <div
        className={`flex flex-col items-center p-4 bg-white rounded-2xl shadow-md border border-gray-200 transition ${
          isPlaying ? "ring-2 ring-violet-500 scale-105" : "hover:shadow-lg"
        }`}
      >
        {/* Imagen */}
        <img
          src={imageSrc}
          alt={altText}
          className={`mb-3 w-[120px] h-[120px] rounded-full object-cover border-4 ${
            isPlaying ? "border-violet-500 animate-pulse" : "border-gray-200"
          }`}
          onError={(e) => {
            const img = e.currentTarget;
            img.onerror = null;
            img.src = "https://placehold.co/120x120/cccccc/000000?text=Error";
          }}
        />
  
        {/* Nombre Náhuatl */}
        <p className="text-lg font-semibold text-gray-800">
          {nahautlName}
        </p>
  
        {/* Español */}
        <p className="text-sm text-gray-500 mb-2">
          {spanishName}
        </p>
  
        {/* Botón */}
        <button
          onClick={handlePlayAudio}
          disabled={isPlaying}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-black transition ${
            isPlaying
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-violet-200/50 hover:bg-violet-300"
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