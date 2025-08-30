import { Button } from "./ui/button";
import { Download, Calendar } from "lucide-react";

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold">P</span>
          </div>
          <span className="text-lg font-medium">Portfolio</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Resume</span>
          </Button>
          <Button size="sm" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Book a Call</span>
          </Button>
        </div>
      </div>
    </nav>
  );
}