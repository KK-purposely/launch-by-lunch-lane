import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { trackEvent } from "@/lib/analytics";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="shrink-0" onClick={handleLogoClick}>
              <img
                src="/lovable-uploads/9e01cb2b-d7f4-4b83-adb5-706805de7735.png"
                alt="Launch by Lunch Logo"
                className="h-12 w-auto"
              />
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block ml-4 lg:ml-6 xl:ml-10">
              <div className="flex items-baseline space-x-3 xl:space-x-8">
                <Link to="/about" className="px-0 lg:px-3 py-2 rounded-md text-[13px] lg:text-sm font-medium text-gray-700 hover:text-lbl-orange whitespace-nowrap">
                  About
                </Link>

                <Link to="/services" className="px-0 lg:px-3 py-2 rounded-md text-[13px] lg:text-sm font-medium text-gray-700 hover:text-lbl-orange whitespace-nowrap">
                  Services
                </Link>

                <Link to="/ai-consultant-small-business-boston" className="px-0 lg:px-3 py-2 rounded-md text-[13px] lg:text-sm font-medium text-gray-700 hover:text-lbl-orange whitespace-nowrap">
                  Consulting
                </Link>

                <Link to="/claude-code-ai-training" className="px-0 lg:px-3 py-2 rounded-md text-[13px] lg:text-sm font-medium text-gray-700 hover:text-lbl-orange whitespace-nowrap">
                  Training
                </Link>

                <Link to="/industries" className="px-0 lg:px-3 py-2 rounded-md text-[13px] lg:text-sm font-medium text-gray-700 hover:text-lbl-orange whitespace-nowrap">
                  Industries
                </Link>

                <a href="https://luma.com/launchbylunch" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('event_registration_click', { location: 'navigation' })} className="px-0 lg:px-3 py-2 rounded-md text-[13px] lg:text-sm font-medium text-gray-700 hover:text-lbl-orange whitespace-nowrap">
                  Public Events
                </a>

                <Link to="/contact" className="px-0 lg:px-3 py-2 rounded-md text-[13px] lg:text-sm font-medium text-gray-700 hover:text-lbl-orange whitespace-nowrap">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <Button
              size="sm"
              className="bg-lbl-orange hover:bg-lbl-orange/90 text-white rounded-full font-medium transition-all duration-300 px-3 text-xs md:px-3 lg:text-sm whitespace-nowrap"
              onClick={() => { trackEvent('book_consultation', { location: 'navigation' }); window.open("https://calendly.com/karen-launchbylunch/30min", "_blank"); }}
            >
              Book a Consultation
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <DropdownMenuTrigger asChild>
                <button className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-lbl-ink hover:bg-gray-100 focus:outline-hidden">
                  <span className="sr-only">Open main menu</span>
                  <Menu className="block h-6 w-6" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white">
                <DropdownMenuItem asChild>
                  <Link to="/about" className="w-full" onClick={() => setIsMenuOpen(false)}>
                    About
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link to="/services" className="w-full" onClick={() => setIsMenuOpen(false)}>
                    Services
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link to="/ai-consultant-small-business-boston" className="w-full" onClick={() => setIsMenuOpen(false)}>
                    Consulting
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link to="/claude-code-ai-training" className="w-full" onClick={() => setIsMenuOpen(false)}>
                    Training
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link to="/industries" className="w-full" onClick={() => setIsMenuOpen(false)}>
                    Industries
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <a href="https://luma.com/launchbylunch" target="_blank" rel="noopener noreferrer" className="w-full" onClick={() => { trackEvent('event_registration_click', { location: 'navigation_mobile' }); setIsMenuOpen(false); }}>
                    Public Events
                  </a>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link to="/contact" className="w-full" onClick={() => setIsMenuOpen(false)}>
                    Contact Us
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
