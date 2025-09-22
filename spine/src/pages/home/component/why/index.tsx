// //Assets
// import truckImg from "@/assets/images/home_why.png";

// //Icons
// import { ClipboardList } from "lucide-react";

// //Types
// import { WhyDataset } from "../../types";

// const Why = () => {
//   const dataSet1: WhyDataset[] = [
//     {
//       icon: <ClipboardList />,
//       title: "Vast Network",
//       desc: "Access 800+ touch points nationwide. Speedy service, parts, & expertise boost dealer efficiency & customer satisfaction.",
//     },
//     {
//       icon: <ClipboardList />,
//       title: "AI Powered",
//       desc: "AI-driven diagnostics & maintenance predict issues, reduce delays, & optimize performance.",
//     },
//     {
//       icon: <ClipboardList />,
//       title: "Happy Customers",
//       desc: '"Eicher Promise" means vehicle return within 48 hours, reducing downtime & boosting operator profits."',
//     },
//   ];
//   const dataSet2: WhyDataset[] = [
//     {
//       icon: <ClipboardList />,
//       title: "Flexibility Rules",
//       desc: "Leverage cutting-edge AI technology for enhanced diagnostics, predictive maintenance, and real-time support.",
//     },
//     {
//       icon: <ClipboardList />,
//       title: "Parts Secured",
//       desc: "Leverage cutting-edge AI technology for enhanced diagnostics, predictive maintenance, and real-time support.",
//     },
//     {
//       icon: <ClipboardList />,
//       title: "Training Strong",
//       desc: "Leverage cutting-edge AI technology for enhanced diagnostics, predictive maintenance, and real-time support.",
//     },
//   ];
//   return (
//     <main className="flex flex-col items-center justify-center gap-15 p-20 px-18 mt-[-80px]">
//       {/* Header */}
//       <div className="flex flex-col items-center justify-center gap-5 text-center">
//         <h2 className="text-[48px] font-bold tracking-wide ">
//           Why Choose <span className="text-primary">Eicher</span>?
//         </h2>
//         <p className="text-md font-light">
//           Our after-sales support system is meticulously designed to empower
//           dealers like <span className="block" /> you with the tools and
//           resources needed to thrive in a competitive landscape.
//         </p>
//       </div>

//       {/* Content with two data sets and central image */}
//       <div className="flex items-center justify-between w-full relative">
//         {/* Left Cards */}
//         <div className="flex flex-col gap-5">
//           {dataSet1.map((data, index) => (
//             <div
//               key={index}
//               className="w-[380px] h-[150px] shadow-md p-8 rounded-xl flex gap-4 items-start bg-white"
//             >
//               <div className="text-primary text-3xl pt-1.5">{data.icon}</div>
//               <div className="flex flex-col gap-1.5">
//                 <h3 className="text-xl font-bold">{data.title}</h3>
//                 <p className="text-sm font-normal text-gray-500">{data.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Center Image */}
//         <div className="w-[700px] absolute z-[-10] left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%]">
//           <img src={truckImg} alt="" className="w-full object-fit" />
//         </div>

//         {/* Right Cards */}
//         <div className="flex flex-col gap-5">
//           {dataSet2.map((data, index) => (
//             <div
//               key={index}
//               className="w-[380px] h-[150px] shadow-md p-8 rounded-xl flex gap-4 items-start bg-white"
//             >
//               <div className="text-primary text-3xl pt-1.5">{data.icon}</div>
//               <div className="flex flex-col gap-1.5">
//                 <h3 className="text-xl font-bold">{data.title}</h3>
//                 <p className="text-sm font-normal text-gray-500">{data.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// };

// export default Why;

//Assets
import truckImg from "@/assets/images/home_why.png";

//Icons
import { ClipboardList } from "lucide-react";

//Types
import { WhyDataset } from "../../types";

const Why = () => {
  const dataSet1: WhyDataset[] = [
    {
      icon: <ClipboardList />,
      title: "Vast Network",
      desc: "Access 800+ touch points nationwide. Speedy service, parts, & expertise boost dealer efficiency & customer satisfaction.",
    },
    {
      icon: <ClipboardList />,
      title: "AI Powered",
      desc: "AI-driven diagnostics & maintenance predict issues, reduce delays, & optimize performance.",
    },
    {
      icon: <ClipboardList />,
      title: "Happy Customers",
      desc: '"Eicher Promise" means vehicle return within 48 hours, reducing downtime & boosting operator profits."',
    },
  ];
  const dataSet2: WhyDataset[] = [
    {
      icon: <ClipboardList />,
      title: "Flexibility Rules",
      desc: "Leverage cutting-edge AI technology for enhanced diagnostics, predictive maintenance, and real-time support.",
    },
    {
      icon: <ClipboardList />,
      title: "Parts Secured",
      desc: "Leverage cutting-edge AI technology for enhanced diagnostics, predictive maintenance, and real-time support.",
    },
    {
      icon: <ClipboardList />,
      title: "Training Strong",
      desc: "Leverage cutting-edge AI technology for enhanced diagnostics, predictive maintenance, and real-time support.",
    },
  ];
  return (
    <main className="flex flex-col items-center justify-center gap-15 p-20 px-18 mt-[-80px] md:gap-14 sm:gap-10 md:px-16 sm:px-2 md:mt-[-85px] sm:mt-[-90px]    ">
      {/* Header */}
      <div className="flex flex-col items-center justify-center gap-5 text-center md:gap-4 sm:gap-3">
        <h2 className="text-[48px] font-bold tracking-wide md:text-[45px] sm:text-[42px] sm:leading-[1.1]">
          Why Choose <span className="text-primary">Eicher</span>?
        </h2>
        <p className="text-sm font-light">
          Our after-sales support system is meticulously designed to empower
          dealers like <span className="block" /> you with the tools and
          resources needed to thrive in a competitive landscape.
        </p>
      </div>

      {/* Content with two data sets and central image */}
      <div className="flex items-center justify-between w-full relative  md:flex-col md:gap-10 sm:gap-5">
        {/* Left Cards */}
        <div className="flex flex-col gap-5 md:items-center md:gap-4 sm:gap-3">
          {dataSet1.map((data, index) => (
            <div
              key={index}
              className="w-[380px] h-[150px] shadow-md p-8 rounded-xl flex gap-4 items-start bg-white lg:w-[320px] lg:p-4   md:w-[90vw] md:max-w-[380px] md:h-auto md:p-6"
            >
              <div className="text-primary text-3xl pt-1.5 md:text-2xl sm:text-xl">
                {data.icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl font-bold sm:text-sm">{data.title}</h3>
                <p className="text-sm font-normal text-gray-500 sm:text-xs">
                  {data.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* Center Image */}
        <div className="w-full">
          <img src={truckImg} alt="Truck" className="w-full object-contain" />
        </div>

        {/* Right Cards */}
        <div className="flex flex-col gap-5 md:items-center md:gap-4 sm:gap-3">
          {dataSet2.map((data, index) => (
            <div
              key={index}
              className="w-[380px] h-[150px] shadow-md p-8 rounded-xl flex gap-4 items-start bg-white lg:w-[320px] lg:p-4  md:w-[90vw] md:max-w-[380px] md:h-auto md:p-6"
            >
              <div className="text-primary text-3xl pt-1.5 md:text-2xl sm:text-xl">
                {data.icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl font-bold sm:text-sm">{data.title}</h3>
                <p className="text-sm font-normal text-gray-500 sm:text-xs">
                  {data.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>

    // check
  );
};

export default Why;
