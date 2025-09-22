// import { useState } from "react";

// // Assets
// import img1 from "@/assets/images/how_img_1.png";
// import img2 from "@/assets/images/how_img_2.png";
// import img3 from "@/assets/images/how_img_3.png";
// import chevronIconRight from "@/assets/icons/chevron_icon_right.svg";
// import chevronIconDown from "@/assets/icons/chevron_icon_down.svg";

// // UI Components
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";

// // Types
// import { HowData } from "../../types";

// const How = () => {
//   const howData: HowData[] = [
//     {
//       item: 1,
//       title: "Ease of Access",
//       desc: "The EOS can be simply availed by dialling the toll free number 1800 102 3531. Considering the regional diversity, call centre operates in 14 different languages. ",
//     },
//     {
//       item: 2,
//       title: "Quick Service",
//       desc: "The EOS can be simply availed by dialling the toll free number 1800 102 3531. Considering the regional diversity, call centre operates in 14 different languages. ",
//     },
//     {
//       item: 3,
//       title: "Precision & Quality",
//       desc: "The EOS can be simply availed by dialling the toll free number 1800 102 3531. Considering the regional diversity, call centre operates in 14 different languages. ",
//     },
//     {
//       item: 4,
//       title: "Customer Benefit",
//       desc: "The EOS can be simply availed by dialling the toll free number 1800 102 3531. Considering the regional diversity, call centre operates in 14 different languages. ",
//     },
//   ];

//   const [open, setOpen] = useState<string>(`item-${howData[0].item}`);

//   return (
//     <main className="bg-[#F9F5F1] py-10 pb-15 px-18 flex flex-col gap-10 justify-between items-center">
//       {/* Header */}
//       <div className="flex flex-col gap-5 items-center text-center">
//         <h2 className="text-[48px] font-bold">
//           How <span className="text-primary">Eicher</span> Works?
//         </h2>
//         <p className="text-[20px] font-light">
//           SPINE is designed to provide a hassle-free experience with seamless
//           access, quick <span className="block" /> service, and precision in
//           every aspect.
//         </p>
//       </div>

//       {/* Content with Accordion and images */}
//       <div className="flex gap-20 justify-center items-center w-full">
//         {/* Accordion */}
//         <div className="basis-[45%]">
//           <Accordion
//             type="single"
//             collapsible
//             className="w-full"
//             value={open}
//             onValueChange={setOpen}
//           >
//             {howData.map((item) => {
//               const itemValue = `item-${item.item}`;
//               const isOpen = open === itemValue;

//               return (
//                 <AccordionItem
//                   key={item.item}
//                   value={itemValue}
//                   className="relative border-b border-gray-300 last:border-b border-solid"
//                 >
//                   <AccordionTrigger className=" justify-start items-center gap-3 text-lg py-5 no-underline hover:no-underline cursor-pointer [&>svg]:hidden">
//                     <img
//                       src={isOpen ? chevronIconRight : chevronIconDown}
//                       alt="arrow"
//                       className="w-7 h-7 transition-transform duration-200"
//                     />
//                     {item.title}
//                   </AccordionTrigger>

//                   <AccordionContent className="text-sm/6 ml-11 -mt-1 text-gray-700">
//                     {item.desc}
//                   </AccordionContent>

//                   {isOpen && (
//                     <div className="absolute bottom-0 left-0 w-[30%] h-[2px] bg-primary" />
//                   )}
//                 </AccordionItem>
//               );
//             })}
//           </Accordion>
//         </div>

//         {/* Images */}
//         <div className="flex gap-4 justify-center items-center basis-[45%]">
//           <div className="basis-[50%]">
//             <img src={img1} alt="" className="w-full" />
//           </div>
//           <div className="flex flex-col gap-4 justify-center items-center basis-[50%]">
//             <img src={img2} alt="" className="w-full" />
//             <img src={img3} alt="" className="w-full" />
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default How;

import { useState } from "react";

// Assets
import img1 from "@/assets/images/how_img_1.png";
import img2 from "@/assets/images/how_img_2.png";
import img3 from "@/assets/images/how_img_3.png";
import chevronIconRight from "@/assets/icons/chevron_icon_right.svg";
import chevronIconDown from "@/assets/icons/chevron_icon_down.svg";

// UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Types
import { HowData } from "../../types";

const How = () => {
  const howData: HowData[] = [
    {
      item: 1,
      title: "Ease of Access",
      desc: "The EOS can be simply availed by dialling the toll free number 1800 102 3531. Considering the regional diversity, call centre operates in 14 different languages.",
    },
    {
      item: 2,
      title: "Quick Service",
      desc: "The EOS can be simply availed by dialling the toll free number 1800 102 3531. Considering the regional diversity, call centre operates in 14 different languages.",
    },
    {
      item: 3,
      title: "Precision & Quality",
      desc: "The EOS can be simply availed by dialling the toll free number 1800 102 3531. Considering the regional diversity, call centre operates in 14 different languages.",
    },
    {
      item: 4,
      title: "Customer Benefit",
      desc: "The EOS can be simply availed by dialling the toll free number 1800 102 3531. Considering the regional diversity, call centre operates in 14 different languages.",
    },
  ];

  const [open, setOpen] = useState<string>();

  return (
    <main className="w-full bg-[#F9F5F1] py-10 px-18 flex flex-col gap-10 items-center sm:px-2">
      {/* Header */}
      <div className="flex flex-col gap-5 items-center text-center px-4 sm:px-6 md:gap-4 sm:gap-3">
        <h2 className="text-[48px] font-bold text-center text-balance leading-tight md:text-[45px] sm:text-[42px] sm:leading-[1.1]">
          How <span className="text-primary">Eicher</span> Works?
        </h2>
        <p className="text-sm font-light text-center">
          SPINE is designed to provide a hassle-free experience with seamless
          access, quick <span className="block" /> service, and precision in
          every aspect.
        </p>
      </div>

      {/* Content with Accordion and Images */}
      <div className="flex w-full gap-20 justify-center items-center px-4 md:gap-15 sm:gap-10 sm:flex-col">
        {/* Accordion */}
        <div className="basis-[45%]  sm:w-full">
          <Accordion
            type="single"
            collapsible
            className="w-full"
            value={open}
            onValueChange={setOpen}
          >
            {howData.map((item) => {
              const itemValue = `item-${item.item}`;
              const isOpen = open === itemValue;

              return (
                <AccordionItem
                  key={item.item}
                  value={itemValue}
                  className="relative border-b border-gray-300 last:border-b border-solid"
                >
                  <AccordionTrigger className="justify-start items-center gap-3 text-lg py-5 no-underline hover:no-underline cursor-pointer [&>svg]:hidden md:text-sm md:py-4 md:gap-2">
                    <img
                      src={isOpen ? chevronIconRight : chevronIconDown}
                      alt="arrow"
                      className="w-7 h-7 transition-transform duration-200"
                    />
                    {item.title}
                  </AccordionTrigger>

                  <AccordionContent className="text-sm ml-11 -mt-1 text-gray-700">
                    {item.desc}
                  </AccordionContent>

                  {isOpen && (
                    <div className="absolute bottom-0 left-0 w-[30%] h-[2px] bg-primary" />
                  )}
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>

        {/* Images */}
        <div className="flex gap-4 justify-center items-center basis-[45%] sm:flex-col sm:w-full">
          <div className="basis-[50%] w-full sm:w-full">
            <img src={img1} alt="illustration-1" className="w-full" />
          </div>
          <div className="flex flex-col gap-4 justify-center items-center basis-[50%] w-full sm:w-full">
            <img src={img2} alt="illustration-2" className="w-full" />
            <img src={img3} alt="illustration-3" className="w-full" />
          </div>
        </div>
      </div>
    </main>
  );
};

export default How;
