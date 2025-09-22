import { useEffect, useState, useCallback } from "react";

//Alert
import toast from "react-hot-toast";

//Icons
import { Eye, EyeOff, RefreshCw } from "lucide-react";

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
import {
  LoadCanvasTemplateNoReload,
  loadCaptchaEnginge,
  validateCaptcha,
} from "react-simple-captcha";
import { z } from "zod";

//Redux
import { useLoginMutation } from "@/redux/slice/api/auth/authApi";
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import { setDiagnosticReset } from "@/redux/slice/state/diagnostic/diagnosticSlice";
import { setPartsReset } from "@/redux/slice/state/parts/partsSlice";
import { useDispatch } from "react-redux";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false); // Toggle password visibility
  const [captchaError, setCaptchaError] = useState(""); // Captcha error message
  const [captchaKey, setCaptchaKey] = useState(0); // Key to force CAPTCHA re-render

  const dispatch = useDispatch();

  const [login, { isLoading }] = useLoginMutation(); // Login API hook

  // Initialize captcha
  const initializeCaptcha = useCallback(() => {
    loadCaptchaEnginge(6);
  }, []);

  useEffect(() => {
    initializeCaptcha();
    localStorage.clear();
    dispatch(setPartsReset());
    dispatch(setDiagnosticReset());
  }, [initializeCaptcha, dispatch]);

  const loginSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
    rememberMe: z.boolean().default(false),
    captcha: z.string().min(1, "Captcha is required"),
  });

  type LoginFormValues = z.infer<typeof loginSchema>;

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
      rememberMe: false,
      captcha: "",
    },
  });

  // Function to refresh CAPTCHA
  const refreshCaptcha = useCallback(() => {
    form.setValue("captcha", "");
    setCaptchaError("");
    setCaptchaKey((prev) => prev + 1);

    // Reinitialize after state update with a small delay
    setTimeout(() => {
      loadCaptchaEnginge(6);
    }, 50);
  }, [form]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      if (!validateCaptcha(data.captcha)) {
        setCaptchaError("Captcha is Invalid"); // Invalid captcha
        form.setValue("captcha", "");
        refreshCaptcha(); // Auto-refresh captcha on invalid attempt
        return;
      }
      setCaptchaError("");
      const response = await login({
        username: data.username,
        password: data.password,
      }).unwrap();

      if (response.role === "Admin") {
        localStorage.setItem("role", response.role); // Store role
        localStorage.setItem("access_token", response.access_token); // Store token
        dispatch(setIsAuthenticated(true)); // Update auth state
        toast.success(response.message); // Success message
      } else {
        toast.error("Invalid User!"); // Invalid role
        dispatch(setIsAuthenticated(false));
      }
    } catch (error: any) {
      toast.error(error.data.detail); // API error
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

            {/* Password Field with toggle */}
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

              {/* Remember Me checkbox and Forgot Password link */}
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

                {/* <a
                  href="/forgot-password"
                  className="text-sm font-bold text-[#001868] hover:underline sm:text-xs"
                >
                  Forgot Password?
                </a> */}
              </div>
            </div>

            {/* Captcha input with error and refresh button */}
            <FormField
              control={form.control}
              name="captcha"
              render={({ field, fieldState }) => (
                <FormItem>
                  {captchaError ? (
                    <p className="text-sm font-medium text-destructive">
                      {captchaError}
                    </p>
                  ) : (
                    <FormLabel className="text-sm font-light text-gray-700">
                      {fieldState.error ? (
                        <FormMessage className="font-medium" />
                      ) : (
                        "Captcha"
                      )}
                    </FormLabel>
                  )}

                  <div className="relative">
                    <Input
                      className="w-[400px] h-[48px] border border-[#D4D0D0] text-[16px] font-light shadow-xs sm:w-full sm:placeholder:opacity-0"
                      placeholder="Type the code you see"
                      {...field}
                    />
                    {/* Captcha canvas with wrapper div for proper re-rendering */}
                    <div className="w-26 h-9 absolute top-[50%] translate-y-[-45%] right-18 md:w-24 md:h-8 sm:w-23 sm:h-7 md:right-15">
                      <div key={captchaKey}>
                        <LoadCanvasTemplateNoReload />
                      </div>
                    </div>
                    {/* Refresh button */}
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-gray-100"
                      onClick={refreshCaptcha}
                      title="Refresh CAPTCHA"
                    >
                      <RefreshCw className="h-4 w-4 text-gray-600" />
                      <span className="sr-only">Refresh CAPTCHA</span>
                    </Button>
                  </div>
                </FormItem>
              )}
            />
          </div>

          {/* Submit button */}
          <Button className="w-full py-6" type="submit" disabled={isLoading}>
            {isLoading ? <ButtonLoader /> : "Login"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default Login;
