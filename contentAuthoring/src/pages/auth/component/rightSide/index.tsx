//UI Components
import { Typography } from "@/components/ui/typography";

//Assets
import truck_image_auth from "@/assets/images/truck_image_auth.png";

const RightSide = () => {
  return (
    <div className="w-[30%] h-[85dvh] md:hidden">
      {/* Container with rounded bg */}
      <div className="h-full flex flex-col rounded-[20px] bg-[#FFF1F1]">
        {/* Text content */}
        <div className="p-12 pr-20 mb-auto md:10 md:pr-18 lg:p-9  ">
          <Typography
            className="mb-2 text-3xl md:text-2xl sm:text-xl"
            weight={"bold"}
          >
            Keeping your fleet on <br /> the move
          </Typography>
          {/* <Typography className="text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod
          </Typography> */}
        </div>
        {/* Truck image */}
        <div>
          <img
            src={truck_image_auth}
            alt="Eicher Trucks"
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
    </div>
  );
};

export default RightSide;
