import { useEffect, useState, useCallback } from "react";

//Alert
import toast from "react-hot-toast";

//Icons
import { Eye, EyeOff } from "lucide-react"; // Removed RefreshCw for now

//Global Components
import ButtonLoader from "@/components/core/loader/buttonLoader";

//UI Components
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

//Validation
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

//Redux
import { useLoginMutation } from "@/redux/slice/api/auth/authApiSlice";
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import { setPartsReset } from "@/redux/slice/state/parts/partsSlice";
import { useDispatch } from "react-redux";
import { setDiagnosticReset } from "@/redux/slice/state/diagnostic/diagnosticSlice";
import { setNavigationReset } from "@/redux/slice/state/parts/navigationSlice";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();

  const [login, { isLoading }] = useLoginMutation();

  // Disable captcha setup for now
  /*
  const [captchaKey, setCaptchaKey] = useState(0);
  const [captchaError, setCaptchaError] = useState("");

  const initializeCaptcha = useCallback(() => {
    loadCaptchaEnginge(6);
  }, []);
  */

  useEffect(() => {
    //initializeCaptcha();
    localStorage.clear();
    dispatch(setPartsReset());
    dispatch(setDiagnosticReset());
    dispatch(setNavigationReset());
  }, [dispatch]);

  // Validation schema (captcha removed for now)
  const loginSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
    rememberMe: z.boolean().default(false),
    //captcha: z.string().min(1, "Captcha is required"),
  });

  type LoginFormValues = z.infer<typeof loginSchema>;

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
      rememberMe: false,
      //captcha: "",
    },
  });

  //const refreshCaptcha = useCallback(() => { ... }, [form]);

  const onSubmit = async (data: LoginFormValues) => {
    // Skip captcha validation
    /*
    if (!validateCaptcha(data.captcha)) {
      setCaptchaError("Captcha is Invalid");
      form.setValue("captcha", "");
      refreshCaptcha();
      return;
    }
    setCaptchaError("");
    */

    try {
      const response = await login({
        username: data.username,
        password: data.password,
      }).unwrap();

      if (response.role === "Dealer") {
        localStorage.setItem("role", response.role);
        localStorage.setItem("access_token", response.access_token);
        dispatch(setIsAuthenticated(true));
        toast.success(response.message);
      } else {
        toast.error("Invalid User!");
        dispatch(setIsAuthenticated(false));
      }
    } catch (error: any) {
      toast.error(error.data.detail);
    }
  };

  return (
    <div className="flex flex-col items-center sm:w-full">
      <Form {...form}>
        <form
          className="w-full flex flex-col gap-5 md:gap-4"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-3 sm:gap-2">
            {/* Username Field */}
            <FormField
              control={form.control}
              name="username"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel className="text-sm font-light text-gray-700">
                    {fieldState.error ? (
                      <FormMessage className="font-medium" />
                    ) : (
                      "Username"
                    )}
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="w-[400px] h-[48px] border border-[#D4D0D0] text-[16px] font-light shadow-xs sm:w-full"
                      placeholder="Enter your username"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {/* Password Field */}
            <div className="flex flex-col gap-3">
              <FormField
                control={form.control}
                name="password"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-light text-gray-700">
                      {fieldState.error ? (
                        <FormMessage className="font-medium" />
                      ) : (
                        "Password"
                      )}
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          className="w-[400px] h-[48px] border border-[#D4D0D0] text-[16px] font-light shadow-xs sm:w-full"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          {...field}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4" />
                          )}
                          <span className="sr-only">
                            {showPassword ? "Hide password" : "Show password"}
                          </span>
                        </Button>
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <FormField
                  control={form.control}
                  name="rememberMe"
                  render={({ field }) => (
                    <div className="flex items-center space-x-2 sm:space-x-1">
                      <Checkbox
                        className="size-4 shadow-xs border-[#D4D0D0] border rounded-none data-[state=checked]:border-[#001868] data-[state=checked]:bg-white data-[state=checked]:text-[#001868] data-[state=checked]:border-2 data-[state=checked]:font-bold"
                        id="rememberMe"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                      <label
                        htmlFor="rememberMe"
                        className="text-sm font-light text-gray-700 sm:text-xs"
                      >
                        Remember me
                      </label>
                    </div>
                  )}
                />
              </div>
            </div>

            {/* Captcha removed for now */}
            {/*
            <FormField ...> ... </FormField>
            */}
          </div>

          <Button className="w-full py-6" type="submit" disabled={isLoading}>
            {isLoading ? <ButtonLoader /> : "Login"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default Login;
