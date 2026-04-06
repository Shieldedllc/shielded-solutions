import { Award, Clock, ShieldCheck, Handshake } from "lucide-react";

export function TrustBar() {
  return (
    <div className="bg-surface py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 text-sm text-gray-600 sm:gap-10">
        <span className="font-semibold text-charcoal">Trusted Partners:</span>

        <span className="flex items-center gap-1.5">
          <Handshake className="h-4 w-4 text-brand-500" />
          Honeywell
        </span>

        <span className="flex items-center gap-1.5">
          <Handshake className="h-4 w-4 text-brand-500" />
          Alarm.com
        </span>

        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-brand-500" />
          13+ Years Experience
        </span>

        <span className="flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-brand-500" />
          Licensed &amp; Insured
        </span>

        <span className="flex items-center gap-1.5">
          <Award className="h-4 w-4 text-brand-500" />
          Free Assessments
        </span>
      </div>
    </div>
  );
}
