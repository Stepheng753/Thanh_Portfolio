import React, { useState } from 'react';
import { Mail, ExternalLink, Copy, Check } from 'lucide-react';

export interface ContactProps {
  emailAddress?: string;
}

export const Contact: React.FC<ContactProps> = ({
  emailAddress = 'thanhvg24@gmail.com',
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative scroll-mt-20 bg-[#fdfaf8] py-20 lg:py-28 border-t border-[#111111]/10">
      <div className="mx-auto max-w-5xl px-6">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-sm font-bold tracking-normal text-[#ef6f8e]">Stay in Touch</span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-5xl md:text-6xl text-[#111111] mt-2">
            Let's Stay Connected
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#111111]/70 font-medium leading-relaxed">
            Whether you want to discuss English teaching, ask about moving overseas, or just say hi — I’d love to hear from you!
          </p>
        </div>

        {/* Channels Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Email Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-6 shadow-xs transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#ef6f8e]/50 hover:shadow-xl">
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-[#ef6f8e]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black tracking-tight text-[#111111]">Direct Email</h3>
                    <p className="text-xs sm:text-sm font-medium tracking-normal text-[#111111]/60 mt-0.5">Send me a note directly</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/10 bg-[#fdfaf8] px-3 py-1 text-xs font-bold tracking-normal text-[#111111] transition-all hover:border-[#ef6f8e] hover:text-[#ef6f8e] cursor-pointer shadow-xs"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#ef6f8e]" />
                      <span className="text-[#ef6f8e]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-[#111111]/50" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 rounded-xl bg-[#fdfaf8] p-3.5 border border-[#111111]/10">
                <a
                  href={`mailto:${emailAddress}`}
                  className="block text-sm font-bold text-[#111111] hover:text-[#ef6f8e] transition-colors break-all"
                >
                  {emailAddress}
                </a>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#111111]/10 text-xs sm:text-sm font-bold text-[#ef6f8e]">
              Open Mail Client &rarr;
            </div>
          </div>

          {/* YouTube Card */}
          <a
            href="https://www.youtube.com/@thennnn6352"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-6 shadow-xs transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#ef6f8e]/50 hover:shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-[#ef6f8e] transition-colors group-hover:bg-[#ef6f8e] group-hover:text-[#111111]">
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-black tracking-tight text-[#111111]">YouTube</h3>
                      <span className="rounded-full bg-[#fdfaf8] px-2.5 py-0.5 text-xs font-bold tracking-normal text-[#ef6f8e] border border-[#111111]/10">
                        @thennnn6352
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium tracking-normal text-[#111111]/60 mt-0.5">Vlogs, daily life &amp; tips</p>
                  </div>
                </div>

                <ExternalLink className="h-4 w-4 text-[#111111]/50 transition-colors group-hover:text-[#ef6f8e]" />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#111111]/10 flex items-center justify-between text-xs sm:text-sm font-bold tracking-normal text-[#111111]/60">
              <span className="truncate">youtube.com</span>
              <span className="text-[#ef6f8e] group-hover:underline">Visit Channel &rarr;</span>
            </div>
          </a>

          {/* TikTok Card */}
          <a
            href="https://www.tiktok.com/@thenthen248"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-6 shadow-xs transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#ef6f8e]/50 hover:shadow-xl sm:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-[#ef6f8e] transition-colors group-hover:bg-[#ef6f8e] group-hover:text-[#111111]">
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-black tracking-tight text-[#111111]">TikTok</h3>
                      <span className="rounded-full bg-[#fdfaf8] px-2.5 py-0.5 text-xs font-bold tracking-normal text-[#ef6f8e] border border-[#111111]/10">
                        @thenthen248
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium tracking-normal text-[#111111]/60 mt-0.5">Short clips, daily lifestyle</p>
                  </div>
                </div>

                <ExternalLink className="h-4 w-4 text-[#111111]/50 transition-colors group-hover:text-[#ef6f8e]" />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#111111]/10 flex items-center justify-between text-xs sm:text-sm font-bold tracking-normal text-[#111111]/60">
              <span className="truncate">tiktok.com</span>
              <span className="text-[#ef6f8e] group-hover:underline">Follow on TikTok &rarr;</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
