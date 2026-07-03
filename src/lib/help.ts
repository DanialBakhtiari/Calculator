import { writable } from 'svelte/store';

/** Controls the "How to use" dialog, shared between the header button and the
 *  first-visit auto-open in the layout. */
export const helpOpen = writable(false);
