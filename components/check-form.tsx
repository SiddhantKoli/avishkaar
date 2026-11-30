'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, FileImage, FileText, Link2, LockKeyhole, UploadCloud, X } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type Mode = 'image' | 'text' | 'url';
const stages = ['Reading content', 'Extracting claims', 'Checking registries', 'Building report'];

export function CheckForm() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<Mode>('image');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  useEffect(() => {
    if (!loading) return;
    const id = window.setInterval(() => setStage((value) => Math.min(value + 1, 3)), 1200);
    return () => window.clearInterval(id);
  }, [loading]);

  function chooseFile(candidate?: File) {
    if (!candidate) return;
    if (!['image/png', 'image/jpeg'].includes(candidate.type)) { setError('Choose a PNG or JPG image.'); return; }
    if (candidate.size > 5 * 1024 * 1024) { setError('The image is over 5 MB. Choose a smaller screenshot.'); return; }
    setError(''); setFile(candidate); setPreview(URL.createObjectURL(candidate));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('');
    if (mode === 'image' && !file) { setError('Choose a screenshot first.'); return; }
    if (mode === 'text' && text.trim().length < 15) { setError('Paste at least 15 characters so there is something to check.'); return; }
    if (mode === 'url' && !/^https?:\/\//i.test(url.trim())) { setError('Enter a full public URL starting with https://.'); return; }

    const form = new FormData(); form.set('mode', mode);
    if (mode === 'image' && file) form.set('image', file);
    if (mode === 'text') form.set('text', text);
    if (mode === 'url') form.set('url', url);

    setLoading(true); setStage(0);
    try {
      const response = await fetch('/api/analyze', { method: 'POST', body: form });
      const data: { id?: string; error?: string; report?: unknown } = await response.json();
      if (!response.ok || !data.id) throw new Error(data.error || 'The report could not be built. Try again.');

      // Cache report in browser session/local storage for seamless Vercel serverless persistence
      if (data.report) {
        try {
          sessionStorage.setItem(`finsight_report_${data.id}`, JSON.stringify(data.report));
          localStorage.setItem(`finsight_report_${data.id}`, JSON.stringify(data.report));
        } catch {}
      }

      router.push(`/results/${encodeURIComponent(data.id)}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The report could not be built. Try again.');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="surface check-card overflow-hidden">
      <Tabs
        value={mode}
        onValueChange={(value) => {
          setMode(value as Mode);
          setError('');
        }}
      >
        <TabsList aria-label="Content input type">
          <TabsTrigger value="image" className="flex items-center justify-center gap-2">
            <FileImage size={17} className="hidden sm:block" />
            <span>Screenshot</span>
          </TabsTrigger>
          <TabsTrigger value="text" className="flex items-center justify-center gap-2">
            <FileText size={17} className="hidden sm:block" />
            <span>Paste text</span>
          </TabsTrigger>
          <TabsTrigger value="url" className="flex items-center justify-center gap-2">
            <Link2 size={17} className="hidden sm:block" />
            <span>Paste URL</span>
          </TabsTrigger>
        </TabsList>

        <div className="check-body">
          <TabsContent value="image">
            <label className="block font-semibold text-sm mb-3" htmlFor="screenshot">
              Upload a screenshot
            </label>
            <div
              onDragEnter={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragOver={(event) => event.preventDefault()}
              onDragLeave={(event) => {
                event.preventDefault();
                setDragging(false);
              }}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                chooseFile(event.dataTransfer.files[0]);
              }}
              className={`border-2 border-dashed rounded-xl check-drop text-center ${
                dragging ? 'upload-zone-active' : 'upload-zone'
              }`}
            >
              <UploadCloud size={28} className="mx-auto text-navy" />
              <p className="mt-2 font-semibold text-sm">Drag a screenshot here</p>
              <p className="mt-1 text-sm text-muted">PNG or JPG, up to 5 MB</p>
              <input
                id="screenshot"
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
                onChange={(event) => chooseFile(event.target.files?.[0])}
              />
              <button
                type="button"
                className="btn btn-secondary mt-3"
                onClick={() => fileRef.current?.click()}
              >
                Choose file
              </button>
            </div>
            {file && preview && (
              <div className="mt-4 flex items-center gap-4 rounded-lg border border-line p-3">
                <Image
                  src={preview}
                  alt="Selected screenshot preview"
                  width={84}
                  height={84}
                  unoptimized
                  className="h-20 w-20 object-cover rounded"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{file.name}</p>
                  <p className="text-xs text-muted mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button
                  type="button"
                  aria-label="Remove screenshot"
                  onClick={() => {
                    setFile(null);
                    setPreview(null);
                    if (fileRef.current) fileRef.current.value = '';
                  }}
                  className="p-2 rounded hover:bg-paper"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="text">
            <label className="block font-semibold text-sm mb-3" htmlFor="post-text">
              Post or message text
            </label>
            <textarea
              id="post-text"
              className="field min-h-56 resize-y text-sm leading-6"
              maxLength={20000}
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Paste the exact words from the post, including any return claim or registration number."
            />
            <p className="mt-2 text-xs text-muted">{text.length.toLocaleString()} / 20,000 characters</p>
          </TabsContent>

          <TabsContent value="url">
            <label className="block font-semibold text-sm mb-3" htmlFor="post-url">
              Public post or page URL
            </label>
            <input
              id="post-url"
              type="url"
              className="field"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://example.com/post"
            />
            <p className="mt-3 text-sm leading-6 text-muted">
              Some platforms block automated reading. If this URL cannot be read, upload a screenshot or paste the text.
            </p>
          </TabsContent>

          {error && (
            <div role="alert" className="mt-5 flex gap-2 rounded-lg border error-panel p-3 text-sm text-red">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
              aria-live="polite"
              aria-busy="true"
            >
              <p className="font-semibold text-sm">{stages[stage]}…</p>
              <div className="mt-2 h-1.5 rounded-full progress-track overflow-hidden">
                <motion.div
                  className="h-full bg-teal"
                  animate={{ width: `${(stage + 1) * 25}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <p className="mt-2 text-xs text-muted">Registry records are not verified automatically.</p>
            </motion.div>
          )}

          <div className="check-actions">
            <div className="check-notice">
              <LockKeyhole size={18} className="shrink-0 mt-0.5 text-navy" />
              <p>
                <strong>Keep private details out.</strong> Do not include bank details, passwords, card numbers, OTPs, or UPI PINs. Obvious patterns are redacted before AI analysis.
              </p>
            </div>
            <button className="btn btn-primary check-submit" disabled={loading} type="submit">
              {loading ? 'Preparing report' : 'Build report'} {!loading && <ArrowRight size={18} />}
            </button>
          </div>
        </div>
      </Tabs>
    </form>
  );
}
