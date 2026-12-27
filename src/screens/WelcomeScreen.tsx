import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FileText,
  Lock,
  ShieldCheck,
} from 'lucide-react';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="welcome-screen" role="region" aria-label="Welcome to Transcheck">
      {/* Clean Blue Hero Section */}
      <div className="welcome-hero">
        <div className="welcome-orb welcome-orb-1" aria-hidden="true" />
        <div className="welcome-orb welcome-orb-2" aria-hidden="true" />

        <div className="welcome-badge">
          <CheckCircle2 size={14} strokeWidth={2.4} />
          <span>Public Document Checklists</span>
        </div>

        <div className="welcome-logo-wrap" aria-hidden="true">
          <div className="welcome-logo-ring">
            <div className="welcome-logo">
              <FileCheck2 size={42} strokeWidth={2.1} />
            </div>
          </div>
          <span className="welcome-mini-chip welcome-mini-chip-left">
            <CheckCircle2 size={13} /> Certified
          </span>
          <span className="welcome-mini-chip welcome-mini-chip-right">
            <ShieldCheck size={13} /> Verified
          </span>
        </div>

        <h1 className="welcome-title">Transcheck</h1>
        <p className="welcome-intro">
          Prepare public document translations with clarity and confidence. Follow
          simple, step-by-step checklists before you submit.
        </p>
      </div>

      {/* Crisp White Bottom Panel */}
      <div className="welcome-body">
        <div className="welcome-features">
          <div className="welcome-feature">
            <span className="welcome-feature-icon" aria-hidden="true">
              <FileText size={19} strokeWidth={2.1} />
            </span>
            <div>
              <div className="welcome-feature-title">Ready-made templates</div>
              <div className="welcome-feature-sub">
                Birth, marriage, visa, school &amp; legal documents
              </div>
            </div>
          </div>

          <div className="welcome-feature">
            <span className="welcome-feature-icon" aria-hidden="true">
              <ShieldCheck size={19} strokeWidth={2.1} />
            </span>
            <div>
              <div className="welcome-feature-title">Plain-language guidance</div>
              <div className="welcome-feature-sub">
                Clear tips on stamps, dates, and certificates
              </div>
            </div>
          </div>

          <div className="welcome-feature">
            <span className="welcome-feature-icon" aria-hidden="true">
              <Lock size={19} strokeWidth={2.1} />
            </span>
            <div>
              <div className="welcome-feature-title">Private &amp; easy to use</div>
              <div className="welcome-feature-sub">
                Saved directly on your device with offline support
              </div>
            </div>
          </div>
        </div>

        <div className="welcome-footer">
          <button
            type="button"
            className="welcome-cta"
            onClick={onGetStarted}
          >
            <span>Get Started</span>
            <ArrowRight size={20} strokeWidth={2.4} />
          </button>
          <p className="welcome-note">Free to use · No account required</p>
        </div>
      </div>
    </div>
  );
}
