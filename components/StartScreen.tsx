'use client';

import { useEffect, useRef, useState } from 'react';
import { MAX_FILE_BYTES, MAX_SESSION_BYTES, formatLimit } from '@/shared/limits';
import { formatBytes } from '@/lib/format';
import { TransferArt } from './TransferArt';
import { SendIcon, LinkIcon, LockIcon } from './Icons';
import { CONNECT_ACTION, START_ACTION, ONE_SHOT_LABEL, ONE_SHOT_HINT, SEND_HEADING, RECEIVE_HEADING, RECEIVE_BODY } from '@/lib/copy';

const CODE_LENGTH = 6;

interface StartScreenProps {
  busy: boolean;
  pending?: 'create' | 'join';
  joinError: string | null;
  onDismiss: () => void;
  /** No connection: both actions would hang, so neither is offered. */
  offline?: boolean;
  /** Prefilled from a scanned QR link (?code=123456). */
  initialCode?: string;
  onCreate: (oneShot: boolean, files: File[], note: string) => void;
  onJoin: (code: string) => void;
}

export function StartScreen({
  busy, offline = false, initialCode, pending, joinError, onDismiss, onCreate, onJoin,
}: StartScreenProps) {
  // Everything that would reach the network is gated on this, including the
  // auto-join below — a scanned QR must not fire a doomed request either.
  const blocked = busy || offline;
  const [code, setCode] = useState(initialCode ?? '');
  const [oneShot, setOneShot] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [writing, setWriting] = useState(false);
  const [note, setNote] = useState('');
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const hasText = Boolean(note.trim());
  const limitError = files.length + Number(hasText) > 50 ? 'Choose up to 50 items per session.' : '';
  const add = (incoming: FileList | null) => {
    if (busy || !incoming?.length) return;
    const next = [...files, ...Array.from(incoming)];
    const error = next.some(file => file.size > MAX_FILE_BYTES)
      ? 'Choose files up to ' + formatLimit(MAX_FILE_BYTES) + ' each.'
      : next.reduce((size, file) => size + file.size, 0) > MAX_SESSION_BYTES
        ? 'Choose up to ' + formatLimit(MAX_SESSION_BYTES) + ' per session.'
        : next.length > 50 ? 'Choose up to 50 files per session.' : '';
    setFileError(error);
    if (!error) setFiles(next);
  };
  const attemptedRef = useRef<string | null>(null);

  const alert = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (joinError) alert.current?.scrollIntoView({ block: 'nearest' });
  }, [joinError]);

  // Joining as soon as the sixth digit lands removes a tap on mobile, but only
  // once per code so a rejected join doesn't retry in a loop.
  useEffect(() => {
    if (code.length === CODE_LENGTH && attemptedRef.current !== code && !blocked) {
      attemptedRef.current = code;
      onJoin(code);
    }
  }, [code, blocked, onJoin]);

  return (
    <div className="launch">
      <div className="hero">
        <div className="pitch">
          <h1>One code.<br /><span>Two devices.</span></h1>
          <p>Share files and text between your phone and computer. No app or account needed.</p>
        </div>
        <TransferArt />
      </div>
      <div className="transfer-grid">
        <section className="transfer-pane">
          <div className="action-label">
            <span className="action-glyph"><SendIcon width={25} height={25} /></span>
            <h2>{SEND_HEADING}</h2>
            <button type="button" className="write-toggle" disabled={busy} aria-expanded={writing}
              onClick={() => setWriting(!writing)}>
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M3 6V4h14v2m-7-2v12m-3 0h6"/></svg>
              {writing ? 'Done' : hasText ? 'Edit text' : 'Add text'}
            </button>
          </div>
          <input type="file" multiple hidden ref={input} onChange={event => {
            add(event.currentTarget.files);
            event.currentTarget.value = '';
          }} />
          {writing && <textarea autoFocus className="draft-text" disabled={busy} aria-label="Text to share" rows={3}
            maxLength={100000} value={note} placeholder="Type or paste text to share…"
            onChange={event => setNote(event.target.value)} />}
          {!writing && hasText && <button className="draft-preview" type="button" onClick={() => setWriting(true)}>{note}</button>}
          <button type="button" className={dragging ? 'picker drag' : 'picker'} disabled={busy}
            onClick={() => input.current?.click()}
            onDragOver={event => { event.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={event => { event.preventDefault(); setDragging(false); add(event.dataTransfer.files); }}>
            <svg aria-hidden="true" width="56" height="50" viewBox="0 0 60 52" fill="none">
              <defs>
                <linearGradient id="pocket" x2=".22" y2="1"><stop stopColor="#a2caff"/><stop offset="1" stopColor="#5764fa"/></linearGradient>
              </defs>
              <path d="M5 14Q5 7 11 7h11l6 5h20q6 0 6 6v22H5Z" fill="#5c56de"/>
              <rect x="10" y="16" width="40" height="23" rx="3" fill="#fff" transform="rotate(-7 30 30)"/>
              <path d="M4 26q-1-5 5-5h42q6 0 5 5l-3 15q-1 5-6 5H13q-5 0-6-5Z" fill="url(#pocket)" stroke="#d0e2ff"/>
              <path d="M30 28v11m-5.5-5.5h11" stroke="white" strokeWidth="2.8" strokeLinecap="round"/>
            </svg>
            <span><strong>{files.length ? 'Add more files' : 'Choose files'}</strong><span className="drop-hint"> or drop them here</span>
              <small>Up to {formatLimit(MAX_FILE_BYTES)} per file</small>
            </span>
          </button>
          {files.length > 0 && <ul className="draft-files">{files.map((file, index) =>
            <li key={index}><span>{file.name}</span><small>{formatBytes(file.size)}</small>
              <button type="button" disabled={busy} aria-label={'Remove ' + file.name}
                onClick={() => { setFiles(files.filter((_, i) => i !== index)); setFileError(''); }}>×</button>
            </li>)}</ul>}
          {(fileError || limitError) && <p role="alert" className="draft-error">{fileError || limitError}</p>}
          <label className="once-option">
            <span>{ONE_SHOT_LABEL}<small>{ONE_SHOT_HINT}</small></span>
            <input type="checkbox" disabled={busy} checked={oneShot} onChange={(event) => setOneShot(event.target.checked)} />
          </label>
          <button type="button" className="action-button start" onClick={() => onCreate(oneShot, files, hasText ? note : '')} disabled={blocked || !!limitError}>
            {pending === 'create' ? 'Starting…' : files.length || hasText ? 'Start session and send' : START_ACTION}
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>
          </button>
        </section>
        <form className="transfer-pane receive" onSubmit={(event) => {
          event.preventDefault();
          if (!blocked && code.length === CODE_LENGTH) {
            attemptedRef.current = code;
            onJoin(code);
          }
        }}>
          <div className="action-label">
            <span className="action-glyph">
              <svg width="25" height="25" viewBox="0 0 24 24" strokeWidth="1.8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v11m-4-4 4 4 4-4M5 9l-2.5 6v4a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-4L19 9M3 15h5l1.5 2h5l1.5-2h5" />
              </svg>
            </span>
            <h2>{RECEIVE_HEADING}</h2>
          </div>
          <p>{RECEIVE_BODY}</p>
          <div className="join-row">
            <div className="pin">
              <input aria-label="Session code" type="text" inputMode="numeric" autoComplete="one-time-code"
                value={code} disabled={offline} readOnly={busy}
                aria-describedby={joinError ? 'join-error' : undefined}
                aria-invalid={Boolean(joinError)}
                onClick={(event) => { if (code.length === CODE_LENGTH) event.currentTarget.select(); }}
                onChange={(event) => {
                  if (joinError) onDismiss();
                  const digits = event.target.value.replace(/\D/g, '').slice(0, CODE_LENGTH);
                  if (digits.length < CODE_LENGTH) attemptedRef.current = null;
                  setCode(digits);
                }}
              />
              <span className="digits" aria-hidden="true">
                {Array.from({length: CODE_LENGTH}, (_, i) => (
                  <span key={i} className={code[i] ? 'filled' : i === code.length ? 'next' : ''}>{code[i] || '0'}</span>
                ))}
              </span>
            </div>
            <button type="submit" className="action-button connect" disabled={blocked || code.length !== CODE_LENGTH}>
              <LinkIcon />{pending === 'join' ? 'Connecting…' : CONNECT_ACTION}
            </button>
          </div>
          {joinError && (
            <div id="join-error" role="alert" ref={alert} className="join-error">
              <span>{joinError}</span>
              <button type="button" onClick={onDismiss}>Dismiss</button>
            </div>
          )}
        </form>
      </div>
      <p className="expiry"><LockIcon width={17} height={17} />Files expire with your session.</p>
    </div>
  );
}
