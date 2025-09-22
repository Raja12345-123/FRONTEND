//Icons
import {
  Clock,
  Calendar,
  Twitter,
  Facebook,
  Linkedin,
  Link,
} from "lucide-react";

//Assets
import PartImage1 from "@/assets/images/parts_bulletins_1.png";
// import PartImage2 from "@/assets/images/parts_bulletins_2.png";
// import PartImage3 from "@/assets/images/parts_bulletins_3.png";
import PartImage4 from "@/assets/images/parts_bulletins_4.png";
import PartImage5 from "@/assets/images/parts_bulletins_5.png";
// import PartImage6 from "@/assets/images/ai_2.png";

//UI COmponents
import { Card, CardContent } from "@/components/ui/card";
// import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const SinglePartBulletin = () => {
  return (
    <div className="flex lg:flex-col gap-8 mt-4">
      <div className="w-[66%]  lg:w-full space-y-5">
        <h3 className="text-3xl text-gray-700 font-bold">
          Current Truck Engine Updates
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          This Electric Truck offers an impressive 162 miles of claimed range on
          a single charge, designed for efficient, eco-friendly transportation.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat quo
          unde tempora voluptatibus eaque fugiat odio sed fugit ab eum numquam,
          magni nam cumque possimus ullam deserunt ipsa debitis distinctio
          inventore rem dolor excepturi. Nemo nihil voluptate mollitia voluptas
          quibusdam ullam! Incidunt facere, explicabo neque vel iste, architecto
          amet, esse sapiente sit iusto asperiores earum aperiam voluptatibus
          iure laudantium doloribus modi ea magni beatae corporis. Ratione eos
          adipisci voluptatum reprehenderit error optio aperiam debitis enim
          eius? Fugit tempora distinctio cum eum illum pariatur similique
          repudiandae neque, maiores sequi eligendi quisquam ea laboriosam
          repellendus excepturi consectetur ipsum mollitia dolorum nisi modi?
        </p>
        <p className="text-muted-foreground leading-relaxed">
          This Electric Truck offers an impressive 162 miles of claimed range on
          a single charge, designed for efficient, eco-friendly transportation.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat quo
          unde tempora voluptatibus eaque fugiat odio sed fugit ab eum numquam,
          magni nam cumque possimus ullam deserunt ipsa debitis distinctio
          inventore rem dolor excepturi. Nemo nihil voluptate mollitia voluptas
          quibusdam ullam! Incidunt facere, explicabo neque vel iste, architecto
          amet, esse sapiente sit iusto asperiores earum aperiam voluptatibus
          iure laudantium doloribus modi ea magni beatae corporis. Ratione eos
          adipisci voluptatum reprehenderit error optio aperiam debitis enim
          eius? Fugit tempora distinctio cum eum illum pariatur similique
          repudiandae neque, maiores sequi eligendi quisquam ea laboriosam
          repellendus excepturi consectetur ipsum mollitia dolorum nisi modi?
        </p>
        <p className="text-muted-foreground leading-relaxed">
          This Electric Truck offers an impressive 162 miles of claimed range on
          a single charge, designed for efficient, eco-friendly transportation.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat quo
          unde tempora voluptatibus eaque fugiat odio sed fugit ab eum numquam,
          magni nam cumque possimus ullam deserunt ipsa debitis distinctio
          inventore rem dolor excepturi. Nemo nihil voluptate mollitia voluptas
          quibusdam ullam! Incidunt facere, explicabo neque vel iste, architecto
          amet, esse sapiente sit iusto asperiores earum aperiam voluptatibus
          iure laudantium doloribus modi ea magni beatae corporis. Ratione eos
          adipisci voluptatum reprehenderit error optio aperiam debitis enim
          eius? Fugit tempora distinctio cum eum illum pariatur similique
          repudiandae neque, maiores sequi eligendi quisquam ea laboriosam
          repellendus excepturi consectetur ipsum mollitia dolorum nisi modi?
        </p>
      </div>

      <div className="w-[34%] lg:w-full flex flex-col gap-5">
        <div>
          <h2 className="font-semibold text-lg mb-2">Share this Blog</h2>
          <div className="flex gap-4">
            <Button variant="outline" size="icon">
              <Twitter className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Facebook className="w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Linkedin className="w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Link className="w-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-semibold text-lg ">Similar Topics</h2>
          <div className="grid grid-col-1 lg:grid-cols-2 md:grid-cols-1 gap-5">
            <Card className="p-0 gap-0">
              <img
                src={PartImage5}
                alt="Truck"
                className="h-40 w-full object-cover rounded-t-lg"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-1">
                  Thunder Ridge XR 750 launches Non-Stop Series of Heavy-Duty
                  Trucks
                </h3>
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  06 Aug 2024, 05:00 PM
                  <Clock className="w-3 h-3 ml-2" />5 Min Read
                </div>
              </CardContent>
            </Card>
            <Card className="p-0 gap-0">
              <img
                src={PartImage4}
                className="h-40 w-full object-cover rounded-t-lg"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-1">
                  Thunder Ridge XR 750 launches Non-Stop Series of Heavy-Duty
                  Trucks
                </h3>
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  06 Aug 2024, 05:00 PM
                  <Clock className="w-3 h-3 ml-2" />5 Min Read
                </div>
              </CardContent>
            </Card>
            <Card className="p-0 gap-0">
              <img
                src={PartImage1}
                alt="Truck"
                className="h-40 w-full object-cover rounded-t-lg"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-1">
                  Thunder Ridge XR 750 launches Non-Stop Series of Heavy-Duty
                  Trucks
                </h3>
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  06 Aug 2024, 05:00 PM
                  <Clock className="w-3 h-3 ml-2" />5 Min Read
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePartBulletin;
