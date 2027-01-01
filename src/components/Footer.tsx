import BBBSeal from "@/components/BBBSeal";
import { PHONE, PHONE_HREF } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-8 px-4 sm:px-6 bg-lbl-ink text-white">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center">
        <div className="mb-4 text-center">
          <p className="text-xl font-bold">Launch by Lunch</p>
          <p className="text-sm text-white/70">Empowering Main Street America with AI.</p>
        </div>
        
        <div className="mb-4 text-sm text-center">
          <div className="mb-2">24 School Street, Boston, MA 02108</div>
          Reach out at <a href="mailto:welcome@launchbylunch.co" className="underline hover:text-lbl-orange transition-colors">welcome@launchbylunch.co</a>
          <div className="mt-2">Or call <a href={PHONE_HREF} className="underline hover:text-lbl-orange transition-colors whitespace-nowrap">{PHONE}</a></div>
          <div className="mt-4">
            <a href="https://newsletter.launchbylunch.co" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-11 px-6 py-2 rounded-full border border-white text-white font-medium hover:bg-white hover:text-lbl-ink transition-colors"
              onClick={() => trackEvent('newsletter_signup_click', { location: 'footer' })}>
              Get Our Newsletter
            </a>
          </div>
        </div>
        
        <div className="mb-4 flex flex-wrap justify-center gap-4 text-sm">
          <a href="https://cdn.launchbylunch.co/pages/privacy_policy" className="underline hover:text-lbl-orange transition-colors" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          <a href="https://cdn.launchbylunch.co/pages/terms_of_service" className="underline hover:text-lbl-orange transition-colors" target="_blank" rel="noopener noreferrer">
            Terms of Service
          </a>
          <a href="https://cdn.launchbylunch.co/pages/customer_service" className="underline hover:text-lbl-orange transition-colors" target="_blank" rel="noopener noreferrer">
            Customer Service
          </a>
          <a href="https://status.launchbylunch.co/" className="underline hover:text-lbl-orange transition-colors" target="_blank" rel="noopener noreferrer">
            Status
          </a>
        </div>
        
        <BBBSeal className="mb-4" height={44} />

        <div className="text-sm text-white/70">
          &copy; {currentYear} Launch by Lunch. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
