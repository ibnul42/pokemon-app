import ChevronPattern from "@/components/ChevronPattern";
import Article from "@/components/home/Article";
import PokemonCards from "@/components/home/PokemonCards";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white font-ubuntu">
      <div className="flex gap-0 w-screen relative h-[520px] md:h-[700px] lg:h-[1000px] overflow-hidden bg-gradient-to-b from-[#FEFABD] to-[#FEFB58]">
        <div
          className="absolute top-0 w-full h-full py-10 md:py-20 z-10"
          style={{ backgroundImage: "url('/assets/Texture.png')" }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-8 md:mb-12">
            <Image
              src="/assets/logo.png"
              alt="Pokemon Logo"
              width={200}
              height={80}
              className="w-40 md:w-60 h-auto"
            />
          </div>
          <PokemonCards />
        </div>
        {/* Left side */}
        <ChevronPattern
          direction="right"
          classes="bg-gradient-to-b from-[#E7E129] to-[#FFF40E] -left-[7%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
        <ChevronPattern
          direction="right"
          classes="bg-gradient-to-b from-[#C2F155] to-[#F9FA21] -left-[14%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
        <ChevronPattern
          direction="right"
          classes="bg-gradient-to-b from-[#86E096] to-[#D9F77D] -left-[21%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
        <ChevronPattern
          direction="right"
          classes="bg-[#A3F1FE] -left-[28%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
        <ChevronPattern
          direction="right"
          classes="bg-[#E0F9FD] -left-[35%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />

        {/* right side */}
        <ChevronPattern
          direction="left"
          classes="bg-[#F8EF13] -right-[7%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
        <ChevronPattern
          direction="left"
          classes="bg-gradient-to-b from-[#EFCF24] to-[#FEF10D] -right-[14%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
        <ChevronPattern
          direction="left"
          classes="bg-gradient-to-b from-[#FD9F47] to-[#FDD61C] -right-[21%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
        <ChevronPattern
          direction="left"
          classes="bg-gradient-to-b from-[#FA9EB8] to-[#FA9EB8] -right-[28%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
        <ChevronPattern
          direction="left"
          classes="bg-[#F2C7FC] -right-[35%] h-full w-[150px] md:w-[400px] lg:w-[700px]"
        />
      </div>
      <Article />
    </div>
  );
}
