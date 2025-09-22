// //Global Components
// import BreadcrumbComponent from "@/components/core/breadcrumb";

// //Types
// interface Props {
//   children: React.ReactNode;
// }

// const ServicePagesLayout = ({ children }: Props) => {
//   return (
//     <div className="px-18 py-7 flex flex-col justify-center gap-7">
//       <BreadcrumbComponent />
//       {/* Render child content */}
//       {children}
//     </div>
//   );
// };

// export default ServicePagesLayout;

//Global Components

import BreadcrumbComponent from "@/components/core/breadcrumb";

//Types
interface Props {
  children: React.ReactNode;
}

const ServicePagesLayout = ({ children }: Props) => {
  return (
    <div className="px-18 xl:px-14 lg:px-10 md:px-7 sm:px-4 py-7 lg:py-6 md:py-5 sm:py-4 flex flex-col gap-7 md:gap-4">
      <BreadcrumbComponent />
      {/* Render child content */}
      {children}
    </div>
  );
};

export default ServicePagesLayout;
