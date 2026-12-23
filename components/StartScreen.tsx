'use client';

import { useEffect, useRef, useState } from 'react';
import { TransferArt } from './TransferArt';
import { SendIcon, LinkIcon, LockIcon } from './Icons';
import { CONNECT_ACTION, START_ACTION, ONE_SHOT_LABEL, ONE_SHOT_HINT, SEND_HEADING, SEND_BODY, RECEIVE_HEADING, RECEIVE_BODY } from '@/lib/copy';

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
  onCreate: (oneShot: boolean) => void;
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
    <>
      <div className="hero">
        <div>
          <h1>Share files across<br /><span>your devices.</span></h1>
          <p>Send files and text with a QR scan or a six-digit code. No account or app needed.</p>
        </div>
        <TransferArt />
      </div>
      <div className="transfer-grid">
        <section className="transfer-pane">
          <div className="action-label">
            <span className="action-glyph"><SendIcon width={25} height={25} /></span>
            <h2>{SEND_HEADING}</h2>
          </div>
          <p>{SEND_BODY}</p>
          <label className="once-option">
            <span>{ONE_SHOT_LABEL}<small>{ONE_SHOT_HINT}</small></span>
            <input type="checkbox" checked={oneShot} onChange={(event) => setOneShot(event.target.checked)} />
          </label>
          <button type="button" className="action-button start" onClick={() => onCreate(oneShot)} disabled={blocked}>
            {pending === 'create' ? 'Starting…' : START_ACTION}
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
          {joinError && (
            <div id="join-error" role="alert" ref={alert} className="join-error">
              <span>{joinError}</span>
              <button type="button" onClick={onDismiss}>Dismiss</button>
            </div>
          )}
          <button type="submit" className="action-button connect" disabled={blocked || code.length !== CODE_LENGTH}>
            <LinkIcon />{pending === 'join' ? 'Connecting…' : CONNECT_ACTION}
          </button>
        </form>
      </div>
      <p className="expiry"><LockIcon width={17} height={17} />Files are deleted when the session ends.</p>
    </>
  );
}
