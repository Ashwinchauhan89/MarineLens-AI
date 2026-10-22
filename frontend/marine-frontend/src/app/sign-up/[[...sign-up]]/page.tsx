import { SignUp } from '@clerk/nextjs';
import Link from 'next/link';
import { Compass, Waves, ArrowLeft } from 'lucide-react';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#020d17] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden selection:bg-[#00C2D1] selection:text-[#071521]">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Return to home link */}
      <div className="mb-6 z-10 w-full max-w-md flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
        <span className="text-[11px] text-slate-400 font-mono">Scientific Access</span>
      </div>

      {/* MarineLens Brand Banner */}
      <div className="mb-8 flex flex-col items-center text-center z-10">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00C2D1] via-[#0EA5E9] to-[#123B56] flex items-center justify-center shadow-lg shadow-cyan-950/50 mb-3">
          <Compass className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          MarineLens <span className="text-[#00C2D1]">AI</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xs">
          Create an account to investigate ocean heatwaves, access NOAA satellite feeds, and run ML forecast models.
        </p>
      </div>

      {/* Clerk SignUp Component */}
      <div className="z-10 w-full max-w-md flex justify-center">
        <SignUp
          appearance={{
            elements: {
              rootBox: 'w-full shadow-2xl',
              card: 'bg-[#071b2d] border border-cyan-500/20 text-slate-100 shadow-xl rounded-2xl backdrop-blur-md',
              headerTitle: 'text-white font-bold',
              headerSubtitle: 'text-slate-400 text-xs',
              socialButtonsBlockButton: 'bg-[#0B2239] border border-white/10 hover:bg-[#123B56] text-white transition-all',
              socialButtonsBlockButtonText: 'text-white font-medium text-xs',
              dividerRow: 'border-white/10',
              dividerText: 'text-slate-400 text-xs',
              formFieldLabel: 'text-slate-300 text-xs font-medium',
              formFieldInput: 'bg-[#0B2239] border-white/10 text-white rounded-xl focus:border-cyan-400 focus:ring-cyan-400 text-xs',
              formButtonPrimary: 'bg-gradient-to-r from-[#00C2D1] to-[#0284c7] hover:from-[#39d5c8] hover:to-[#0284c7] text-[#071521] font-bold text-xs uppercase tracking-wider rounded-xl py-2.5 transition-all shadow-lg shadow-cyan-500/20',
              footerActionLink: 'text-[#00C2D1] hover:text-[#39d5c8] text-xs font-semibold',
              footerActionText: 'text-slate-400 text-xs',
              identityPreviewText: 'text-slate-200 text-xs',
              identityPreviewEditButton: 'text-cyan-400 hover:text-cyan-300',
              formFieldSuccessText: 'text-emerald-400 text-xs',
              formFieldErrorText: 'text-rose-400 text-xs',
              alertText: 'text-rose-300 text-xs',
            },
          }}
        />
      </div>

      {/* Footer reassurance */}
      <div className="mt-8 text-center text-[11px] text-slate-500 z-10 flex items-center gap-1.5">
        <Waves className="w-3.5 h-3.5 text-cyan-400/60" />
        <span>Indian Ocean, Arabian Sea, & Bay of Bengal Research Platform</span>
      </div>
    </div>
  );
}
