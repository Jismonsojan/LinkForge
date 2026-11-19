import { useState } from "react";
import { Link2, ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Button } from "../Components/ui/button";
import { Input } from "../Components/ui/input";
import { Label } from "../Components/ui/label";

import loginImage from "../assets/link-forge-login.png";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-white">

      {/* LEFT SECTION */}
      <div className="hidden lg:flex flex-col justify-between bg-black text-white p-12 xl:p-16">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 w-fit">
          <div className="bg-white text-black p-2 rounded-lg">
            <Link2 size={23} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            LinkForge
          </span>
        </Link>

        {/* Illustration */}
        <div className="flex flex-col items-center justify-center flex-1">
          <img
            src={loginImage}
            alt="LinkForge URL management illustration"
            className="w-full max-w-md object-contain"
          />

          <div className="text-center mt-8 max-w-md">
            <h1 className="text-3xl xl:text-4xl font-bold tracking-tight">
              Short links.
              <br />
              Endless possibilities.
            </h1>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Create, manage, and track your links in one place.
              Make every character count with LinkForge.
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-sm text-gray-500">
          © 2026 LinkForge. All rights reserved.
        </p>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center justify-center px-6 py-12 sm:px-12">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <Link to="/" className="flex lg:hidden items-center gap-2 mb-12">
            <div className="bg-black text-white p-2 rounded-lg">
              <Link2 size={22} />
            </div>

            <span className="text-xl font-bold tracking-tight">
              LinkForge
            </span>
          </Link>

          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-black">
              {isLogin ? "Welcome back" : "Create an account"}
            </h2>

            <p className="text-gray-500 mt-2">
              {isLogin
                ? "Enter your details to access your account."
                : "Get started with your free LinkForge account."}
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5">

            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className="h-11"
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                className="h-11"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>

                {isLogin && (
                  <button
                    type="button"
                    className="text-sm text-gray-500 hover:text-black"
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="h-11"
                required
              />
            </div>

            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">
                  Confirm password
                </Label>

                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  className="h-11"
                  required
                />
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-11 bg-black hover:bg-gray-800 text-white"
            >
              {isLogin ? "Sign In" : "Create Account"}
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>

            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-gray-400">
                Or continue with
              </span>
            </div>
          </div>

          {/* Guest Login */}
          <Button
            type="button"
            variant="outline"
            className="w-full h-11"
          >
            Continue as Guest
          </Button>

          {/* Toggle Login / Register */}
          <p className="text-center text-sm text-gray-500 mt-8">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="ml-1 font-semibold text-black hover:underline"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>

          {/* Terms */}
          <p className="text-center text-xs text-gray-400 mt-8">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>

        </div>
      </div>
    </div>
  );
};

export default AuthPage;