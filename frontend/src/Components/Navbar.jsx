import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Link2Icon, LogOut, UserRound } from "lucide-react";

import { Button } from "./ui/button";
import {
  Avatar,
  AvatarFallback,
} from "./ui/avatar";

function Navbar() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    //const token = localStorage.getItem("token");
    //setIsSignedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsSignedIn(false);
    navigate("/auth");
  };

  return (
    <nav className="w-full border-b bg-background">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Link2Icon className="size-6" />
          <span className="text-lg font-bold font-mono uppercase tracking-wider">
            LinkForge
          </span>
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <>
              <Button variant="outline" asChild>
                <Link to="/my-urls">View All URLs</Link>
              </Button>

              <Avatar>
                <AvatarFallback>
                  <UserRound className="size-5" />
                </AvatarFallback>
              </Avatar>

              <Button
                variant="destructive"
                size="sm"
                onClick={handleLogout}
              >
                <LogOut className="mr-2 size-4" />
                Logout
              </Button>
            </>
          ) : (
            <Button asChild>
              <Link to="/auth">Login</Link>
            </Button>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;