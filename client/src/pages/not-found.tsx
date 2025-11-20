import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground p-4">
      <div className="text-center space-y-6">
        <div className="flex justify-center mb-4">
          <AlertTriangle className="h-24 w-24 text-primary animate-pulse" />
        </div>
        <h1 className="text-8xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          404
        </h1>
        <p className="text-xl text-muted-foreground font-light">
          You've wandered too far off the grid. This page doesn't exist in the Den.
        </p>
        
        <Link href="/">
          <Button size="lg" className="mt-8 rounded-full bg-white text-black hover:bg-primary hover:text-black">
            Return to Base
          </Button>
        </Link>
      </div>
    </div>
  );
}
