import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Link } from "wouter";
import logo from "@assets/generated_images/dripden_app_logo_icon.png";

export default function Auth() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 mx-auto rounded-xl overflow-hidden mb-4">
              <img src={logo} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-3xl font-display font-bold">
              {mode === "login" ? "Welcome Back" : "Join the Den"}
            </h1>
            <p className="text-muted-foreground">
              {mode === "login" ? "Enter your credentials to access your account." : "Create an account to start discovering local heat."}
            </p>
          </div>

          <div className="bg-card border border-white/10 p-6 rounded-2xl space-y-6 backdrop-blur-sm">
            <div className="space-y-4">
              {mode === "signup" && (
                <div className="space-y-2">
                  <Label>Username</Label>
                  <Input type="text" placeholder="drip_god" className="bg-white/5 border-white/10" />
                </div>
              )}
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" placeholder="drip@example.com" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Password</Label>
                <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10" />
              </div>
            </div>

            <Button className="w-full bg-primary text-black hover:bg-primary/90 font-bold h-11">
              {mode === "login" ? "Sign In" : "Create Account"}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <Button variant="outline" className="w-full border-white/10 hover:bg-white/5">
              Google
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              className="text-primary hover:underline font-medium"
            >
              {mode === "login" ? "Sign up" : "Log in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
