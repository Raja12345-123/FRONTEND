import { useState } from "react";

//UI Components
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const Settings = () => {
  const [notifications, setNotifications] = useState(false);

  return (
    <div className="mt-6 md:mt-4 w-full">
      {/* Page title */}
      <h1 className="text-2xl font-semibold mb-4 md:mb-3">Settings</h1>

      {/* Main container */}
      <div className="bg-white dark:bg-muted rounded-xl shadow-sm border p-6 max-w-3xl space-y-8 md:space-y-6">
        {/* Profile section */}
        <section>
          <h2 className="text-xl font-medium mb-4">Profile</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-3">
              {/* Name input */}
              <div>
                <Input id="name" placeholder="Name" />
              </div>
              {/* Email input */}
              <div>
                <Input id="email" type="email" placeholder="Email" />
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* Preferences section */}
        <section>
          <h2 className="text-xl font-medium mb-4 md:mb-3">Preferences</h2>
          {/* Notifications toggle */}
          <div className="flex items-center justify-between">
            <Label>Enable Notifications</Label>
            <Switch
              className="data-[state=unchecked]:bg-[#cbcbcb]"
              checked={notifications}
              onCheckedChange={() => setNotifications(!notifications)}
            />
          </div>
        </section>

        <Separator />

        {/* Appearance section */}
        <section>
          <h2 className="text-xl font-medium mb-4 md:mb-3">Appearance</h2>
          {/* Theme toggle (uses same state as notifications - likely placeholder) */}
          <div className="flex items-center justify-between">
            <Label>Theme</Label>
            <Switch
              className="data-[state=unchecked]:bg-[#cbcbcb]"
              checked={notifications}
              onCheckedChange={() => setNotifications(!notifications)}
            />
          </div>
        </section>

        <Separator />

        {/* Danger zone section */}
        <section>
          <h2 className="text-xl font-medium mb-4 md:mb-3 text-primary">
            Danger Zone
          </h2>
          {/* Delete account button */}
          <Button variant="destructive" className="md:w-full">
            Delete Account
          </Button>
        </section>
      </div>
    </div>
  );
};

export default Settings;
