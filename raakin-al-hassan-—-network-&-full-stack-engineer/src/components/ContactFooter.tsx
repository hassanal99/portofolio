import {useEffect, useState} from 'react';
import {BookOpen, Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, Youtube} from 'lucide-react';
import {portfolioData} from '../data/portfolio';
import {resolvePublicAssetUrl} from '../utils/portfolioFilters';

export function ContactFooter() {
  const {identity, navigation} = portfolioData;
  const [copied, setCopied] = useState(false);
  const cvHref = resolvePublicAssetUrl(import.meta.env.BASE_URL, identity.cvAssetPath);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(identity.email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = identity.email;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  return (
    <footer id="contact" className="bg-white pt-16 pb-10 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-black/[0.08] bg-[#FAFAFB] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium text-[#5F646D]">
                06. Direct Contact
              </p>
              <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-[#131517] sm:text-3xl">
                Let’s architect reliable networks and resilient campus systems.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5F646D] sm:text-base">
                Available for network infrastructure consulting, systems engineering
                collaborations, and technical mentorship inquiries.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:justify-end">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#131517] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors duration-150 hover:bg-[#2A2D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${identity.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-[#131517] transition-colors hover:bg-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131517]"
                >
                  <Mail className="h-4 w-4 text-fuchsia-700" aria-hidden="true" />
                  <span>{identity.email}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-[#5F646D]">
                <a
                  href={identity.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#131517]"
                >
                  <Linkedin className="h-4 w-4 text-fuchsia-700" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 text-[#7A808A]" aria-hidden="true" />
                </a>

                <a
                  href={identity.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#131517]"
                >
                  <Github className="h-4 w-4 text-[#131517]" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 text-[#7A808A]" aria-hidden="true" />
                </a>

                <a
                  href={identity.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#131517]"
                >
                  <Youtube className="h-4 w-4 text-rose-600" aria-hidden="true" />
                  <span>YouTube</span>
                  <ExternalLink className="h-3 w-3 text-[#7A808A]" aria-hidden="true" />
                </a>

                <a
                  href={identity.mediumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#131517]"
                >
                  <BookOpen className="h-4 w-4 text-amber-700" aria-hidden="true" />
                  <span>Medium</span>
                  <ExternalLink className="h-3 w-3 text-[#7A808A]" aria-hidden="true" />
                </a>

                <a
                  href={cvHref}
                  download={identity.cvFilename}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#131517]"
                >
                  <Download className="h-4 w-4 text-[#131517]" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-black/[0.06] pt-6 text-xs text-[#5F646D] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {identity.name}. All rights reserved.
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#131517]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-5 left-4 right-4 z-50 sm:left-auto sm:right-5"
      >
        {copied && (
          <div className="flex items-center gap-2 rounded-full border border-black/10 bg-[#131517] px-4 py-2.5 text-xs font-medium text-white shadow-lg">
            <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>Email copied to clipboard ({identity.email})</span>
          </div>
        )}
      </div>
    </footer>
  );
}
