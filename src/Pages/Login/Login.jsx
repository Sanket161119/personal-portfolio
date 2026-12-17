import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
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
import CryptoJS from "crypto-js";
import AuthShell from "../../components/auth/AuthShell";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import Notification from "../../components/notification/Notification";
import httpLayer from "../../services/httpClient";
import { TOKEN_API, USER_CRED } from "../../config/appConfig.js";

const Login = () => {
  const isLoading = useSelector((state) => state.services.loader);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [token, setToken] = useState("");
  const navigate = useNavigate();
  const { openNotification, contextHolder } = Notification();
  const isBusy = loading || isLoading;

  useEffect(() => {
    let active = true;

    const fetchToken = async () => {
      try {
        const apiToken = await httpLayer.getRequest(TOKEN_API, {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        });
        if (active) setToken(apiToken);
      } catch (error) {
        console.error("Error fetching token:", error);
      }
    };

    void fetchToken();
    return () => {
      active = false;
    };
  }, []);

  const onSubmit = async ({ username, password }) => {
    if (!token) {
      openNotification(
        "error",
        "Sign-in unavailable",
        "Secure sign-in is still initializing. Please try again."
      );
      return;
    }

    setLoading(true);
    try {
      const usernamePrefix = username.substring(0, 3);
      const encryptionKey = usernamePrefix + token;
      const iv = CryptoJS.lib.WordArray.random(16);
      const encryptedPassword = CryptoJS.AES.encrypt(password, encryptionKey, {
        iv,
      });
      const encryptedData = iv
        .concat(encryptedPassword.ciphertext)
        .toString(CryptoJS.enc.Base64);

      const response = await httpLayer.postRequest(
        USER_CRED,
        { username, password: encryptedData },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.status === "success") {
        openNotification(
          response.status,
          response.message,
          "Welcome to home page"
        );
        setTimeout(() => navigate("/personal-portfolio/home"), 500);
      } else {
        openNotification(
          response.status,
          response.message,
          "Invalid credentials. Please try again."
        );
      }
    } catch (error) {
      console.error("Login request failed:", error);
      openNotification(
        "Login Failed!",
        "An error occurred during login. Please try again."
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
        eyebrow="Your creative workspace"
        title="Welcome back."
        description="Sign in to pick up where you left off."
        footer={
          <>
            New to your workspace?{" "}
            <Link
              className="font-semibold text-violet-300 transition-colors hover:text-violet-200"
              to="/personal-portfolio/signup"
            >
              Create an account
            </Link>
          </>
        }
      >
        <Card className="rounded-3xl border-white/10 bg-[#121827] py-0 text-slate-100 shadow-[0_24px_70px_-38px_rgba(0,0,0,0.7)]">
          <CardContent className="px-6 py-7 sm:px-8 sm:py-8">
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-200" htmlFor="username">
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
                    aria-describedby={errors.username ? "username-error" : undefined}
                    aria-invalid={Boolean(errors.username)}
                    className="h-12 rounded-xl border-slate-700 bg-[#0c1220] pl-11 text-sm text-slate-100 shadow-none placeholder:text-slate-400 focus-visible:border-violet-400 focus-visible:ring-violet-400/20 dark:bg-[#0c1220]"
                    id="username"
                    placeholder="Enter your username"
                    {...register("username", {
                      required: "Username is required",
                    })}
                  />
                </div>
                {errors.username && (
                  <p className="text-xs font-medium text-rose-400" id="username-error">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-200" htmlFor="password">
                  Password
                </Label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-300"
                    size={18}
                  />
                  <Input
                    autoComplete="current-password"
                    aria-describedby={errors.password ? "password-error" : undefined}
                    aria-invalid={Boolean(errors.password)}
                    className="h-12 rounded-xl border-slate-700 bg-[#0c1220] pl-11 pr-12 text-sm text-slate-100 shadow-none placeholder:text-slate-400 focus-visible:border-violet-400 focus-visible:ring-violet-400/20 dark:bg-[#0c1220]"
                    id="password"
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-violet-300 transition-colors hover:bg-white/10 hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" size={17} />
                    ) : (
                      <Eye aria-hidden="true" size={17} />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs font-medium text-rose-400" id="password-error">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <Button
                className="group h-12 w-full rounded-xl bg-violet-300 text-sm font-semibold text-[#17122c] transition-colors hover:bg-violet-200 focus-visible:ring-violet-300/50"
                disabled={isBusy}
                type="submit"
              >
                {loading ? (
                  <>
                    <LoaderCircle aria-hidden="true" className="animate-spin" />
                    Signing in
                  </>
                ) : (
                  <>
                    Sign in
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

export default Login;
