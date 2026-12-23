/**
 * Copy that appears in more than one place.
 *
 * The animated demo on the landing page reproduces the start screen in
 * miniature. Two copies of the same sentence drift apart the first time one is
 * reworded, and the drift is invisible — the demo would simply advertise a UI
 * we no longer ship. Both render from here instead.
 *
 * Only add a string here once a second caller exists. Copy used in one place
 * belongs next to the markup that shows it.
 */

export const SEND_HEADING = 'Send';
export const SEND_BODY =
  'Get a code to pair your other device.';

export const RECEIVE_HEADING = 'Receive';
export const RECEIVE_BODY = 'Enter the code from the sending device.';

export const ONE_SHOT_LABEL = 'One-time download';
export const ONE_SHOT_HINT = 'Each file can be downloaded once.';

export const START_ACTION = 'Start a session';
export const CONNECT_ACTION = 'Connect';
