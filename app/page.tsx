import { CollageCanvas } from "@/components/CollageCanvas";

const stickers = [
  // Row 1: Title area — hero stickers flanking the title
  {
    src: "/stickers/bear/sticker_03.webp",
    alt: "Bear with confetti",
    size: "lg" as const,
    idle: "animate-bounce-gentle" as const,
    delay: 100,
    className: "col-start-1 col-span-2 row-start-1 justify-self-center self-end",
    rotation: "rotate-[-6deg]",
  },
  {
    src: "/stickers/ff/sticker_01.webp",
    alt: "Vanille - Here we go!",
    size: "md" as const,
    idle: "animate-float" as const,
    delay: 300,
    className: "col-start-3 col-span-2 row-start-1 justify-self-center self-end md:col-start-5 md:col-span-2",
    rotation: "rotate-[4deg]",
  },
  {
    src: "/stickers/travel/sticker_05.webp",
    alt: "Rabbit with globe and suitcase",
    size: "md" as const,
    idle: "animate-float-reverse" as const,
    delay: 500,
    className: "col-start-1 col-span-2 row-start-2 justify-self-end self-start md:col-start-6 md:col-span-2 md:row-start-1",
    rotation: "rotate-[3deg]",
  },

  // Row 2-3: Food cluster
  {
    src: "/stickers/travel/sticker_13.webp",
    alt: "Rabbit and bird eating",
    size: "lg" as const,
    idle: "animate-float" as const,
    delay: 200,
    className: "col-start-1 col-span-2 row-start-3 justify-self-center md:col-start-1 md:col-span-2 md:row-start-3",
    rotation: "rotate-[-3deg]",
  },
  {
    src: "/stickers/travel/sticker_07.webp",
    alt: "Rabbit relaxing in hot spring",
    size: "md" as const,
    idle: "animate-bounce-gentle" as const,
    delay: 400,
    className: "col-start-3 col-span-2 row-start-3 justify-self-start self-center md:col-start-3 md:col-span-2",
    rotation: "rotate-[5deg]",
  },

  // Row 3-4: Fantasy & rom-com cluster
  {
    src: "/stickers/ff/sticker_04.webp",
    alt: "Locke - Treasure hunter",
    size: "md" as const,
    idle: "animate-float-reverse" as const,
    delay: 100,
    className: "col-start-3 col-span-2 row-start-4 justify-self-center md:col-start-5 md:col-span-2 md:row-start-3",
    rotation: "rotate-[-4deg]",
  },
  {
    src: "/stickers/ff/sticker_14.webp",
    alt: "Rinoa waving Hey",
    size: "md" as const,
    idle: "animate-wiggle" as const,
    delay: 300,
    className: "col-start-1 col-span-2 row-start-4 justify-self-center md:col-start-4 md:col-span-2 md:row-start-4",
    rotation: "rotate-[3deg]",
  },
  {
    src: "/stickers/ff/sticker_16.webp",
    alt: "Rinoa happy Whee",
    size: "sm" as const,
    idle: "animate-float" as const,
    delay: 500,
    className: "col-start-3 col-span-1 row-start-5 justify-self-end self-start md:col-start-6 md:col-span-1 md:row-start-4",
    rotation: "rotate-[6deg]",
  },
  {
    src: "/stickers/bear/sticker_06.webp",
    alt: "Rabbit holding candle",
    size: "md" as const,
    idle: "animate-float-reverse" as const,
    delay: 200,
    className: "col-start-1 col-span-2 row-start-5 justify-self-center md:col-start-7 md:col-span-2 md:row-start-3",
    rotation: "rotate-[-2deg]",
  },

  // Row 5-6: Travel cluster
  {
    src: "/stickers/travel/sticker_02.webp",
    alt: "Rabbit riding airplane",
    size: "lg" as const,
    idle: "animate-float" as const,
    delay: 100,
    className: "col-start-2 col-span-2 row-start-6 justify-self-center md:col-start-2 md:col-span-2 md:row-start-5",
    rotation: "rotate-[4deg]",
  },
  {
    src: "/stickers/travel/sticker_15.webp",
    alt: "Rabbit with rolling suitcase",
    size: "md" as const,
    idle: "animate-bounce-gentle" as const,
    delay: 300,
    className: "col-start-1 col-span-2 row-start-7 justify-self-end md:col-start-4 md:col-span-2 md:row-start-5",
    rotation: "rotate-[-5deg]",
  },
  {
    src: "/stickers/travel/sticker_08.webp",
    alt: "Rabbit peeking from suitcase",
    size: "sm" as const,
    idle: "animate-wiggle" as const,
    delay: 500,
    className: "col-start-3 col-span-2 row-start-7 justify-self-start md:col-start-6 md:col-span-2 md:row-start-5",
    rotation: "rotate-[3deg]",
  },
  {
    src: "/stickers/travel/sticker_09.webp",
    alt: "Golden rabbit on globe",
    size: "md" as const,
    idle: "animate-float-reverse" as const,
    delay: 200,
    className: "col-start-2 col-span-2 row-start-8 justify-self-center md:col-start-1 md:col-span-2 md:row-start-6",
    rotation: "rotate-[-3deg]",
  },

  // Row 7-8: Grooming cluster
  {
    src: "/stickers/bear/sticker_15.webp",
    alt: "Bear in puffy orange coat",
    size: "lg" as const,
    idle: "animate-float" as const,
    delay: 100,
    className: "col-start-1 col-span-2 row-start-9 justify-self-center md:col-start-5 md:col-span-2 md:row-start-6",
    rotation: "rotate-[2deg]",
  },
  {
    src: "/stickers/ff/sticker_09.webp",
    alt: "Beatrix - You look Splendid",
    size: "md" as const,
    idle: "animate-wiggle" as const,
    delay: 300,
    className: "col-start-3 col-span-2 row-start-9 justify-self-start md:col-start-3 md:col-span-2 md:row-start-7",
    rotation: "rotate-[-4deg]",
  },
  {
    src: "/stickers/travel/sticker_06.webp",
    alt: "Rabbit and bird with sunglasses",
    size: "sm" as const,
    idle: "animate-bounce-gentle" as const,
    delay: 500,
    className: "col-start-2 col-span-2 row-start-10 justify-self-center md:col-start-5 md:col-span-2 md:row-start-7",
    rotation: "rotate-[5deg]",
  },

  // Row 9-10: Rest cluster
  {
    src: "/stickers/bear/sticker_05.webp",
    alt: "Bear sleeping Zzz",
    size: "lg" as const,
    idle: "animate-float-reverse" as const,
    delay: 100,
    className: "col-start-1 col-span-2 row-start-11 justify-self-center md:col-start-1 md:col-span-2 md:row-start-8",
    rotation: "rotate-[-2deg]",
  },
  {
    src: "/stickers/travel/sticker_14.webp",
    alt: "Rabbit and bird sleeping with eye masks",
    size: "md" as const,
    idle: "animate-float" as const,
    delay: 300,
    className: "col-start-3 col-span-2 row-start-11 justify-self-start md:col-start-3 md:col-span-2 md:row-start-8",
    rotation: "rotate-[3deg]",
  },
  {
    src: "/stickers/bear/sticker_11.webp",
    alt: "Bear in pink blanket",
    size: "md" as const,
    idle: "animate-bounce-gentle" as const,
    delay: 500,
    className: "col-start-2 col-span-2 row-start-12 justify-self-center md:col-start-5 md:col-span-2 md:row-start-8",
    rotation: "rotate-[-5deg]",
  },

  // Row 11-12: Good people cluster
  {
    src: "/stickers/bear/sticker_08.webp",
    alt: "Two bears hugging with hearts",
    size: "lg" as const,
    idle: "animate-float" as const,
    delay: 100,
    className: "col-start-1 col-span-2 row-start-13 justify-self-center md:col-start-2 md:col-span-2 md:row-start-9",
    rotation: "rotate-[3deg]",
  },
  {
    src: "/stickers/bear/sticker_14.webp",
    alt: "Two bears sharing scarf with hearts",
    size: "md" as const,
    idle: "animate-float-reverse" as const,
    delay: 300,
    className: "col-start-3 col-span-2 row-start-13 justify-self-start md:col-start-4 md:col-span-2 md:row-start-9",
    rotation: "rotate-[-4deg]",
  },

  // Footer sticker
  {
    src: "/stickers/ff/sticker_20.webp",
    alt: "See ya around!",
    size: "md" as const,
    idle: "animate-wiggle" as const,
    delay: 200,
    className: "col-start-2 col-span-2 row-start-14 justify-self-center md:col-start-4 md:col-span-2 md:row-start-10",
    rotation: "rotate-[2deg]",
  },
];

const tags = [
  {
    label: "home cooked food",
    delay: 350,
    idle: "animate-pulse-soft" as const,
    className: "col-start-1 col-span-2 row-start-3 justify-self-end self-start -mt-2 md:col-start-2 md:col-span-2 md:row-start-2 md:self-end",
    rotation: "rotate-[-2deg]",
  },
  {
    label: "fantasy & rom-com",
    delay: 250,
    idle: "animate-wiggle" as const,
    className: "col-start-2 col-span-2 row-start-4 justify-self-center self-start -mt-1 z-10 md:col-start-5 md:col-span-2 md:row-start-2",
    rotation: "rotate-[3deg]",
  },
  {
    label: "travelling",
    delay: 250,
    idle: "animate-pulse-soft" as const,
    className: "col-start-1 col-span-2 row-start-6 justify-self-start self-start md:col-start-3 md:col-span-2 md:row-start-5 md:self-center",
    rotation: "rotate-[-3deg]",
  },
  {
    label: "grooming",
    delay: 250,
    idle: "animate-wiggle" as const,
    className: "col-start-1 col-span-2 row-start-10 justify-self-start self-center md:col-start-7 md:col-span-1 md:row-start-7",
    rotation: "rotate-[2deg]",
  },
  {
    label: "plenty of rest",
    delay: 250,
    idle: "animate-pulse-soft" as const,
    className: "col-start-1 col-span-2 row-start-12 justify-self-start self-start md:col-start-7 md:col-span-2 md:row-start-8",
    rotation: "rotate-[-2deg]",
  },
  {
    label: "good people",
    delay: 250,
    idle: "animate-wiggle" as const,
    className: "col-start-2 col-span-2 row-start-14 justify-self-start self-start md:col-start-6 md:col-span-2 md:row-start-9",
    rotation: "rotate-[3deg]",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-b from-[#fdf6f0] via-[#fef0f5] to-[#f3eeff]">
      {/* Title */}
      <header className="pt-12 pb-4 md:pt-16 md:pb-8 text-center">
        <h1
          className="text-6xl md:text-8xl font-bold tracking-tight"
          style={{
            background: "linear-gradient(135deg, #FF8FAB 0%, #c084fc 50%, #818cf8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "title-float 5s ease-in-out infinite",
          }}
        >
          Daisy
        </h1>
        <p className="mt-2 text-body-text text-sm md:text-base tracking-wide opacity-70">
          things that make me happy
        </p>
      </header>

      {/* Collage Grid */}
      <CollageCanvas stickers={stickers} tags={tags} />
    </div>
  );
}
