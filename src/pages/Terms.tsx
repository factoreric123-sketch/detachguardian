import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";

const Terms = () => {
  useEffect(() => {
    setCanonical("/terms");
    setSocialMeta({
      title: "Terms & Conditions | Detach Guardian",
      description:
        "The terms that apply when you use the Detach Guardian app or buy a Detach card.",
      path: "/terms",
      type: "website",
    });
    return () => {
      resetCanonical();
      resetSocialMeta();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <h1 className="text-4xl font-bold mb-8 text-center">Terms & Conditions</h1>
        <p className="text-muted-foreground mb-6">Last updated: February 16, 2026</p>

        <div className="space-y-8 text-secondary-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-bold mb-3 text-center">Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By downloading and using Detach Guardian, you agree to be bound by these Terms and Conditions.
              If you do not agree to these terms, please do not use the app.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3 text-center">Use of the App</h2>
            <p className="text-muted-foreground">
              Detach Guardian lets parents, guardians and schools set screen-time rules on a child's or student's iPhone.
              Screen Time permission and iOS 17 or later are required. Adults are responsible for setting the rules and keeping the admin code and Detach card private.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3 text-center">Strict Mode</h2>
            <p className="text-muted-foreground">
              Strict mode is always on. The app can't be deleted while a block is running.
              Rules, schedules and modes are protected by a six-digit admin code.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3 text-center">Ending a Block</h2>
            <p className="text-muted-foreground">
              A block ends when its schedule ends, when an adult ends it from Admin, or early with the Detach card or the Detach Guardian QR code. There are no emergency unlocks.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3 text-center">Disclaimer</h2>
            <p className="text-muted-foreground">
              Detach Guardian is provided "as is" without warranty of any kind. We do not guarantee that the app will
              be error-free or uninterrupted. We are not responsible for any damages arising from the use of
              the app, including but not limited to missed communications during focus sessions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3 text-center">Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these terms at any time. Changes will be reflected in the app
              and on our website. Continued use of the app after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3 text-center">Contact</h2>
            <p className="text-muted-foreground">
              For questions about these Terms & Conditions,{" "}
              <Link to="/contact" className="text-foreground hover:underline">contact us</Link>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
