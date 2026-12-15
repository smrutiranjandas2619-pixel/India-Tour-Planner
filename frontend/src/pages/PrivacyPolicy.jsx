import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-6 animate-fade-in">
      <div className="glass-panel p-6 sm:p-8 flex flex-col gap-6">
        <header className="flex flex-col gap-2 border-b border-[rgba(255,255,255,0.08)] pb-5">
          <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-royalIndigo/15 border border-royalIndigo/25 text-royalIndigo text-[11px] font-extrabold uppercase tracking-wider">
            <i className="fa-solid fa-shield-halved"></i>
            Privacy Policy
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Privacy Policy — India Tour Planner</h1>
          <p className="text-xs text-slate-400">Last Updated: December 15, 2026</p>
        </header>

        <div className="flex flex-col gap-5 text-sm text-slate-300 leading-relaxed">
          <section className="flex flex-col gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">1. Overview</h2>
            <p>
              India Tour Planner (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy and is
              committed to protecting the personal information you share while using our website at{' '}
              <span className="text-white font-medium">india-tour-planner-1.onrender.com</span> and related mobile
              experiences. This policy explains what information we collect, how we use it, and the choices you have.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">2. Information We Collect</h2>
            <ul className="list-disc pl-5 flex flex-col gap-1.5">
              <li>
                <strong className="text-white">Account Information:</strong> When you register or sign in (via email,
                phone verification, or Google Sign-In), we collect basic profile details such as your name, email
                address, phone number (if used), and profile image URL to authenticate your session and store your saved
                trips.
              </li>
              <li>
                <strong className="text-white">Trip Planning Data:</strong> Destinations, trip dates, budget tiers,
                travel preferences, and saved itineraries that you choose to create or bookmark in your account.
              </li>
              <li>
                <strong className="text-white">Browser Storage &amp; Preferences:</strong> Theme mode (dark or normal),
                wishlist items, favorites, and optional user-entered AI keys are stored locally in your browser&apos;s{' '}
                <code className="text-xs px-1.5 py-0.5 rounded bg-slate-950/60 text-slate-200">localStorage</code>.
              </li>
              <li>
                <strong className="text-white">Technical Logs:</strong> Standard server request metadata (such as
                timestamps, requested paths, and error diagnostics) used to keep the service reliable and secure.
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">3. How We Use Information</h2>
            <p>We use collected information solely to:</p>
            <ul className="list-disc pl-5 flex flex-col gap-1.5">
              <li>Authenticate user accounts and maintain secure sessions.</li>
              <li>Generate, save, display, and delete your travel itineraries and budget estimates.</li>
              <li>Remember your interface preferences such as dark/light theme and travel interests.</li>
              <li>Improve destination content, troubleshoot technical issues, and respond to support requests.</li>
            </ul>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">4. Cookies, Google AdSense &amp; Third-Party Services</h2>
            <p>
              We use session cookies strictly necessary for authentication and state management. Additionally, we use or
              may use third-party services including:
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-1.5">
              <li>
                <strong className="text-white">Google AdSense:</strong> Third-party vendors, including Google, may use
                cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s
                use of advertising cookies enables it and its partners to serve relevant ads. Users may opt out of
                personalized advertising by visiting{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-oceanTeal underline hover:text-white"
                >
                  Google Ads Settings
                </a>{' '}
                or reviewing{' '}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-oceanTeal underline hover:text-white"
                >
                  Google&apos;s Advertising &amp; Privacy Policies
                </a>
                .
              </li>
              <li>
                <strong className="text-white">Authentication &amp; Maps:</strong> Firebase Authentication for Google
                or Phone OTP sign-in, and OpenStreetMap / Nominatim / Leaflet for map tiles and geocoding.
              </li>
              <li>
                <strong className="text-white">AI Travel Assistance:</strong> Trip queries submitted to the itinerary
                generator or travel consultant may be processed through configured LLM providers (such as Gemini or Groq)
                to synthesize travel responses. Avoid entering sensitive personal or financial information in chat
                prompts.
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">5. Data Retention &amp; Your Choices</h2>
            <p>
              You can view or delete your saved itineraries from the <strong className="text-white">My Itineraries</strong>{' '}
              page at any time, clear browser preferences via your browser settings, or contact us to request account
              data removal.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">6. Children&apos;s Privacy</h2>
            <p>
              India Tour Planner is intended for general travel planning audiences and does not knowingly collect
              personal data from children under 13 years of age.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base sm:text-lg font-bold text-white">7. Updates &amp; Contact</h2>
            <p>
              We may update this Privacy Policy periodically as platform features evolve. If you have questions or
              requests regarding this policy, please reach out via our{' '}
              <Link to="/contact" className="text-sunsetCoral underline hover:text-white">
                Contact Us page
              </Link>{' '}
              or email{' '}
              <a href="mailto:smrutiranjandas2619@gmail.com" className="text-oceanTeal underline hover:text-white">
                smrutiranjandas2619@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
