import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  UserRound,
} from "lucide-react";
import httpLayer from "../../services/httpClient";
import { REGISTER, TOKEN_API } from "../../config/appConfig.js";
import Notification from "../../components/notification/Notification";
import CryptoJS from "crypto-js";
import AuthShell from "../../components/auth/AuthShell";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

const SignUp = () => {
  const isLoading = useSelector((state) => state.services.loader);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    getValues,
  } = useForm();
  const [loading, setLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);
  const navigate = useNavigate();
  const { openNotification, contextHolder } = Notification();
  const isBusy = loading || isLoading;

  useEffect(() => {
    const fetchToken = async () => {
      try {
        await httpLayer.getRequest(TOKEN_API);
      } catch (error) {
        console.error("Error fetching token:", error);
      }
    };

    void fetchToken();
  }, []);

  const onSignUpSubmit = async (data) => {
    setLoading(true);
    const secretKey = Cookies.get("unique_key");
    let usernamePrefix = data.username.substring(0, 3);
    let encryptionKey = usernamePrefix + secretKey;
    const encryptedPassword = CryptoJS.AES.encrypt(
      data.password,
      encryptionKey
    ).toString();
    const encryptedData = {
      username: data.username,
      password: encryptedPassword,
    };
    try {
      const response = await httpLayer.postRequest(REGISTER, encryptedData);
      if (response.status === "success") {
        openNotification(
          response.status,
          response.message,
          "Registration successful!"
        );
        navigate("/personal-portfolio/login");
      } else {
        openNotification(
          response.status,
          response.message,
          "Registration failed. Please try again."
        );
      }
    } catch (error) {
      console.error("Signup request failed:", error);
      openNotification(
        "Signup Failed!",
        "An error occurred during signup. Please try again."
      );
    } finally {
      setLoading(false);
      reset();
    }
  };

  return (
    <>
      {contextHolder}
      <AuthShell
        eyebrow="A few details to get started"
        title="Create your account."
        description="Set up your space and keep your portfolio moving forward."
        footer={
          <>
            Already have an account?{" "}
            <Link
              className="font-semibold text-violet-300 transition-colors hover:text-violet-200"
              to="/personal-portfolio/login"
            >
              Sign in
            </Link>
          </>
        }
      >
        <Card className="rounded-3xl border-white/10 bg-[#121827] py-0 text-slate-100 shadow-[0_24px_70px_-38px_rgba(0,0,0,0.7)]">
          <CardContent className="px-6 py-6 sm:px-8 sm:py-7">
            <form className="space-y-4" onSubmit={handleSubmit(onSignUpSubmit)}>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-200" htmlFor="signup-username">
                  Username
                </Label>
                <div className="relative">
                  <UserRound
                    aria-hidden="true"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-300"
                    size={18}
                  />
                  <Input
                    autoComplete="username"
                    aria-describedby={errors.username ? "signup-username-error" : undefined}
                    aria-invalid={Boolean(errors.username)}
                    className="h-12 rounded-xl border-slate-700 bg-[#0c1220] pl-11 text-sm text-slate-100 shadow-none placeholder:text-slate-400 focus-visible:border-violet-400 focus-visible:ring-violet-400/20 dark:bg-[#0c1220]"
                    id="signup-username"
                    placeholder="Choose a username"
                    {...register("username", {
                      required: "Username is required",
                    })}
                  />
                </div>
                {errors.username && (
                  <p className="text-xs font-medium text-rose-400" id="signup-username-error">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-200" htmlFor="signup-password">
                  Password
                </Label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-300"
                    size={18}
                  />
                  <Input
                    autoComplete="new-password"
                    aria-describedby={errors.password ? "signup-password-error" : undefined}
                    aria-invalid={Boolean(errors.password)}
                    className="h-12 rounded-xl border-slate-700 bg-[#0c1220] pl-11 pr-12 text-sm text-slate-100 shadow-none placeholder:text-slate-400 focus-visible:border-violet-400 focus-visible:ring-violet-400/20 dark:bg-[#0c1220]"
                    id="signup-password"
                    placeholder="Create a password"
                    type={showPasswords ? "text" : "password"}
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />
                  <button
                    aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                    aria-pressed={showPasswords}
                    className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-violet-300 transition-colors hover:bg-white/10 hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    onClick={() => setShowPasswords((visible) => !visible)}
                    type="button"
                  >
                    {showPasswords ? (
                      <EyeOff aria-hidden="true" size={17} />
                    ) : (
                      <Eye aria-hidden="true" size={17} />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs font-medium text-rose-400" id="signup-password-error">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-200" htmlFor="confirm-password">
                  Confirm password
                </Label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-300"
                    size={18}
                  />
                  <Input
                    autoComplete="new-password"
                    aria-describedby={
                      errors.confirmpassword
                        ? "confirm-password-error"
                        : undefined
                    }
                    aria-invalid={Boolean(errors.confirmpassword)}
                    className="h-12 rounded-xl border-slate-700 bg-[#0c1220] pl-11 pr-12 text-sm text-slate-100 shadow-none placeholder:text-slate-400 focus-visible:border-violet-400 focus-visible:ring-violet-400/20 dark:bg-[#0c1220]"
                    id="confirm-password"
                    placeholder="Enter your password again"
                    type={showPasswords ? "text" : "password"}
                    {...register("confirmpassword", {
                      required: "Confirm password is required",
                      validate: (value) => {
                        const { password } = getValues();
                        return value === password || "Passwords do not match";
                      },
                    })}
                  />
                  <button
                    aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                    aria-pressed={showPasswords}
                    className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-violet-300 transition-colors hover:bg-white/10 hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    onClick={() => setShowPasswords((visible) => !visible)}
                    type="button"
                  >
                    {showPasswords ? (
                      <EyeOff aria-hidden="true" size={17} />
                    ) : (
                      <Eye aria-hidden="true" size={17} />
                    )}
                  </button>
                </div>
                {errors.confirmpassword && (
                  <p className="text-xs font-medium text-rose-400" id="confirm-password-error">
                    {errors.confirmpassword.message}
                  </p>
                )}
              </div>

              <Button
                className="group mt-2 h-12 w-full rounded-xl bg-violet-300 text-sm font-semibold text-[#17122c] transition-colors hover:bg-violet-200 focus-visible:ring-violet-300/50"
                disabled={isBusy}
                type="submit"
              >
                {loading ? (
                  <>
                    <LoaderCircle aria-hidden="true" className="animate-spin" />
                    Creating your account
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </AuthShell>
    </>
  );
};

export default SignUp;
