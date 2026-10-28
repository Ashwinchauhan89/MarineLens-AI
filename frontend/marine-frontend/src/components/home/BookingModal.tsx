'use client';

import { useRef, useState, type FormEvent } from 'react';
import { X, CheckCircle2, FileDown, CalendarDays } from 'lucide-react';
import { toast } from 'sonner';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultAnalysis?: string;
}

const ANALYSIS_OPTIONS = [
  'Ocean Monitoring',
  'Marine Heatwave Detection',
  'SST Anomaly Analysis',
  'Historical Ocean Trends',
  'Experimental Heatwave Forecasts',
] as const;

function getInitialAnalysis(value?: string): string {
  return ANALYSIS_OPTIONS.find((option) => option === value)
    ?? 'Ocean Monitoring';
}

export function BookingModal({
  isOpen,
  onClose,
  defaultAnalysis,
}: BookingModalProps) {
  const [analysisType, setAnalysisType] = useState(() =>
    getInitialAnalysis(defaultAnalysis)
  );
  const [region, setRegion] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const startDateInputRef = useRef<HTMLInputElement>(null);
  const endDateInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [requestPrepared, setRequestPrepared] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (endDate < startDate) {
      toast.error('End date must be on or after the start date.');
      return;
    }

    const request = {
      schemaVersion: 1,
      requestType: 'MarineLens AI Ocean Analysis Request',
      requestedAt: new Date().toISOString(),
      region: region.trim(),
      analysisType,
      dateRange: {
        start: startDate,
        end: endDate,
      },
      contact: {
        name: name.trim(),
        email: email.trim(),
      },
      researchNotes: notes.trim(),
      submissionStatus: 'local-export-only',
    };

    try {
      const blob = new Blob(
        [JSON.stringify(request, null, 2)],
        { type: 'application/json' }
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = `marinelens-analysis-request-${new Date()
        .toISOString()
        .slice(0, 10)}.json`;

      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      setRequestPrepared(true);
      toast.success(
        'Request JSON downloaded. No data was sent to a server.'
      );
    } catch {
      toast.error('Could not generate the request file. Please try again.');
    }
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="analysis-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#071b2d] text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#02121e] via-[#092c48] to-[#041c30] px-6 py-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                MarineLens AI Platform
              </span>
            </div>

            <h2
              id="analysis-modal-title"
              className="mt-1 text-xl font-bold text-white"
            >
              Request Ocean Analysis
            </h2>

            <p className="mt-1 text-xs text-slate-300">
              Define the region, time period and analysis you need.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg bg-white/5 p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close analysis request"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {requestPrepared ? (
            <div className="space-y-4 py-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <h3 className="text-xl font-bold text-white">
                Request File Prepared
              </h3>

              <p className="mx-auto max-w-md text-sm leading-6 text-slate-300">
                Your analysis request JSON file has been downloaded to your
                device. It has <strong>not</strong> been sent to or stored on
                a MarineLens AI server.
              </p>

              <p className="text-xs text-slate-400">
                Server submission will require a configured backend or API.
              </p>

              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="analysis-type"
                  className="mb-1 block text-xs font-medium text-cyan-300"
                >
                  Analysis Type
                </label>

                <select
                  id="analysis-type"
                  value={analysisType}
                  onChange={(event) => setAnalysisType(event.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-white/10 bg-[#03111d] px-3 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
                >
                  {ANALYSIS_OPTIONS.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-[#071b2d]"
                    >
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="ocean-region"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Ocean Region or Study Area *
                </label>

                <input
                  id="ocean-region"
                  type="text"
                  required
                  maxLength={150}
                  placeholder="e.g. Bay of Bengal, Arabian Sea, North Pacific"
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#03111d] px-3 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="start-date"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Start Date *
                  </label>

                  <div className="relative">
                    <input
                      ref={startDateInputRef}
                      id="start-date"
                      type="date"
                      required
                      max={endDate || undefined}
                      value={startDate}
                      onChange={(event) => setStartDate(event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#03111d] px-3 py-3 pr-12 text-sm text-white focus:border-cyan-400 focus:outline-none"
                    />

                    <button
                      type="button"
                      aria-label="Choose start date from calendar"
                      onClick={() => startDateInputRef.current?.showPicker()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-cyan-300 transition-colors hover:bg-white/10"
                    >
                      <CalendarDays className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="end-date"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    End Date *
                  </label>

                  <div className="relative">
                    <input
                      ref={endDateInputRef}
                      id="end-date"
                      type="date"
                      required
                      min={startDate || undefined}
                      value={endDate}
                      onChange={(event) => setEndDate(event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#03111d] px-3 py-3 pr-12 text-sm text-white focus:border-cyan-400 focus:outline-none"
                    />

                    <button
                      type="button"
                      aria-label="Choose end date from calendar"
                      onClick={() => endDateInputRef.current?.showPicker()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-cyan-300 transition-colors hover:bg-white/10"
                    >
                      <CalendarDays className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="request-name"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Your Name *
                  </label>

                  <input
                    id="request-name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your full name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#03111d] px-3 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="request-email"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Email Address *
                  </label>

                  <input
                    id="request-email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#03111d] px-3 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="research-notes"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Research Notes or Requirements
                </label>

                <textarea
                  id="research-notes"
                  rows={3}
                  maxLength={2000}
                  placeholder="Describe the region, research question or expected output."
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#03111d] px-3 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-600 px-4 py-3 text-sm font-bold text-[#071521] transition-colors hover:from-cyan-300 hover:to-sky-500"
              >
                <FileDown className="h-4 w-4" />
                Download Request as JSON
              </button>

              <p className="text-center text-[11px] leading-5 text-slate-400">
                This creates a local request file only. No email will be sent,
                and no server submission occurs.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
