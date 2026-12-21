import { useEffect, useState } from 'react'
import { Check, Copy, Download, Mail, MapPin } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { SocialLinks } from '@/components/SocialLinks'
import { profile } from '@/data/profile'
import { buttonStyles } from '@/lib/ui'

async function copyToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to the legacy path when the Clipboard API is blocked.
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    const succeeded = document.execCommand('copy')
    document.body.removeChild(textarea)
    return succeeded
  } catch {
    return false
  }
}

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  useEffect(() => {
    if (!copied && !copyFailed) return
    const timer = window.setTimeout(() => {
      setCopied(false)
      setCopyFailed(false)
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [copied, copyFailed])

  async function handleCopy() {
    const succeeded = await copyToClipboard(profile.email)
    setCopied(succeeded)
    setCopyFailed(!succeeded)
  }

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-panel px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
            <div
              className="bg-blueprint mask-fade-b pointer-events-none absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative">
              <SectionHeading
                eyebrow="05 — Contact"
                title="Let's build something reliable."
                description="I'm open to senior full stack roles across the EU — remote or onsite. Tell me what you're building and I'll get back to you quickly."
              />

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className={buttonStyles({ variant: 'primary', size: 'lg' })}
                >
                  <Mail size={17} aria-hidden="true" />
                  Email me
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={buttonStyles({ variant: 'secondary', size: 'lg' })}
                >
                  {copied ? (
                    <Check size={17} aria-hidden="true" />
                  ) : (
                    <Copy size={17} aria-hidden="true" />
                  )}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
                <a
                  href={profile.cvPath}
                  download={profile.cvFilename}
                  className={buttonStyles({ variant: 'ghost', size: 'lg' })}
                >
                  <Download size={17} aria-hidden="true" />
                  Download CV
                </a>
              </div>
              <span role="status" aria-live="polite" className="sr-only">
                {copied
                  ? 'Email address copied to clipboard'
                  : copyFailed
                    ? 'Could not copy the email address'
                    : ''}
              </span>

              <dl className="mt-10 grid gap-5 border-t border-line pt-8 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                    Email
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    <a
                      href={`mailto:${profile.email}`}
                      className="break-all underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                    Phone
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    <a
                      href={profile.phoneHref}
                      className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
                    >
                      {profile.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                    Based in
                  </dt>
                  <dd className="mt-1.5 flex items-start gap-1.5 text-sm text-paper">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      {profile.location}
                      <span className="block text-mist">{profile.workAuth} · Remote or onsite across the EU</span>
                    </span>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                  Elsewhere
                </span>
                <SocialLinks />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
