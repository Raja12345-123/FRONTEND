// //Assets
// import Eicher_Logo from "@/assets/images/Eicher_Logo.png";

// //UI Components
// import { Typography } from "@/components/ui/typography";

// const Header = () => {
//   return (
//     <div className="w-full flex flex-col items-center justify-center gap-5 ">
//       {/* Logo */}
//       <div className="w-35">
//         <img src={Eicher_Logo} className="w-full" />
//       </div>
//       {/* Title and subtitle */}
//       <div className="flex flex-col items-center gap-1">
//         <Typography variant={"h3"} align={"center"} weight={"semibold"}>
//           Welcome to SPINE
//         </Typography>
//         <Typography align={"center"} className="text-gray-600 ">
//           Please login to continue with SPINE
//         </Typography>
//       </div>
//     </div>
//   );
// };

// export default Header;

//Assets
import Eicher_Logo from "@/assets/images/Eicher_Logo.png";

//UI Components
import { Typography } from "@/components/ui/typography";

const Header = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-5 md:gap-4 sm:gap-3 ">
      {/* Logo */}
      <div className="w-35 md:w-32 sm:w-30">
        <img src={Eicher_Logo} className="w-full" />
      </div>
      {/* Title and subtitle */}
      <div className="flex flex-col items-center gap-1">
        <Typography
          align={"center"}
          weight={"semibold"}
          className="text-3xl md:text-2xl sm:text-xl"
        >
          Welcome to SPINE
        </Typography>
        <Typography align={"center"} className="text-gray-600 ">
          Please login to continue with SPINE
        </Typography>
      </div>
    </div>
  );
};

export default Header;
