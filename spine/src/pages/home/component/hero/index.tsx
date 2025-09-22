//Assets
import bgImg from "@/assets/images/home_hero.png";

const Hero = () => {
  return (
    <main
      style={{ backgroundImage: `url(${bgImg})` }}
      className="h-[85dvh] w-full bg-cover bg-center sm:object-contain md:bg-right"
    >
      <div className="flex flex-col items-start justify-center gap-5 h-full text-white w-[70%] lg:w-[90%] px-[72px] lg:px-10 md:px-7  md:gap-4 sm:gap-3">
        <h1 className="text-[48px] leading-[60px] font-bold tracking-wide md:text-[40px] md:leading-[50px] sm:text-[32px] sm:leading-[40px]">
          Empowering Dealers for Success
        </h1>
        <p className="text-[18px] leading-[28px] font-thin md:text-[16px] md:leading-[26px] sm:text-[15px] sm:leading-[24px]">
          Unlock unparalleled resources, including AI-driven tools, parts
          catalogues, service manuals, and training programs designed to elevate
          your dealership and enhance customer satisfaction.
        </p>
      </div>
    </main>
  );
};

export default Hero;
