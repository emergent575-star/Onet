/* oNet — a social network, powered by Supabase. */
(() => {
'use strict';

/* ---------- Icons ---------- */
const P = {
  home:'M21.59 7.85L12.5 1.3c-.3-.22-.7-.22-1 0L2.41 7.85c-.26.19-.41.49-.41.81V21c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-6h4v6c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V8.66c0-.32-.15-.62-.41-.81zM20 20h-4v-6c0-.55-.45-1-1-1H9c-.55 0-1 .45-1 1v6H4V9.17l8-5.77 8 5.77V20z',
  homeF:'M21.59 7.85L12.5 1.3c-.3-.22-.7-.22-1 0L2.41 7.85c-.26.19-.41.49-.41.81V21c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-6h4v6c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V8.66c0-.32-.15-.62-.41-.81z',
  search:'M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.79 0 3.42-.73 4.6-1.9 1.17-1.18 1.9-2.81 1.9-4.6 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.69 3.81-8.5 8.5-8.5s8.5 3.81 8.5 8.5c0 1.99-.69 3.82-1.83 5.27l4.79 4.79-1.42 1.42-4.79-4.8c-1.44 1.15-3.27 1.83-5.25 1.83-4.69 0-8.5-3.81-8.5-8.5z',
  bell:'M19.99 19H4l1.47-2.71c.29-.55.53-1.13.53-1.76V9.86c0-3.44 2.69-6.36 6.12-6.36s6.13 2.92 6.13 6.36v4.67c0 .63.24 1.21.53 1.76L19.99 19zM12 22c-1.33 0-2.45-.86-2.86-2h5.72c-.41 1.14-1.53 2-2.86 2zm7.79-6.66c-.17-.31-.29-.6-.29-.81V9.86C19.5 5.38 16.04 1.5 12.12 1.5S4.5 5.38 4.5 9.86v4.67c0 .21-.12.5-.29.81L2 19.44V21h20v-1.56l-2.21-4.1z',
  bellF:'M11.996 2c-4.062 0-7.49 3.021-7.999 7.051L2.866 18H7.1c.463 2.282 2.481 4 4.9 4s4.437-1.718 4.9-4h4.236l-1.143-8.958C19.48 5.017 16.054 2 11.996 2zM9.171 18h5.658c-.412 1.165-1.523 2-2.829 2s-2.417-.835-2.829-2z',
  mail:'M1.998 5.5c0-1.38 1.119-2.5 2.5-2.5h15c1.381 0 2.5 1.12 2.5 2.5v13c0 1.38-1.119 2.5-2.5 2.5h-15c-1.381 0-2.5-1.12-2.5-2.5v-13zm2.5-.5c-.276 0-.5.22-.5.5v.58l8.001 5.33 7.999-5.33V5.5c0-.28-.224-.5-.5-.5h-15zm15.5 3.48l-7.999 5.33-8.001-5.33V18.5c0 .28.224.5.5.5h15c.276 0 .5-.22.5-.5V8.48z',
  mailF:'M1.998 4.499c0-.828.671-1.499 1.5-1.499h17c.828 0 1.5.671 1.5 1.499v2.858l-10 4.545-10-4.547V4.499zm0 5.053V19.5c0 .828.671 1.5 1.5 1.5h17c.828 0 1.5-.672 1.5-1.5V9.554l-10 4.545-10-4.547z',
  user:'M5.651 19h12.698c-.337-1.8-1.023-3.21-1.945-4.19C15.318 13.65 13.838 13 12 13s-3.317.65-4.404 1.81c-.922.98-1.608 2.39-1.945 4.19zm.486-5.56C7.627 11.85 9.648 11 12 11s4.373.85 5.863 2.44c1.477 1.58 2.366 3.8 2.632 6.46l.11 1.1H3.395l.11-1.1c.266-2.66 1.155-4.88 2.632-6.46zM12 4c-1.105 0-2 .9-2 2s.895 2 2 2 2-.9 2-2-.895-2-2-2zM8 6c0-2.21 1.791-4 4-4s4 1.79 4 4-1.791 4-4 4-4-1.79-4-4z',
  userF:'M17.863 13.44c1.477 1.58 2.366 3.8 2.632 6.46l.11 1.1H3.395l.11-1.1c.266-2.66 1.155-4.88 2.632-6.46C7.627 11.85 9.648 11 12 11s4.373.85 5.863 2.44zM12 2C9.791 2 8 3.79 8 6s1.791 4 4 4 4-1.79 4-4-1.791-4-4-4z',
  bookmark:'M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5zM6.5 4c-.276 0-.5.22-.5.5v14.56l6-4.29 6 4.29V4.5c0-.28-.224-.5-.5-.5h-11z',
  bookmarkF:'M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5z',
  reply:'M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z',
  rt:'M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z',
  heart:'M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z',
  heartF:'M20.884 13.19c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z',
  views:'M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z',
  share:'M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z',
  image:'M3 5.5C3 4.119 4.119 3 5.5 3h13C19.881 3 21 4.119 21 5.5v13c0 1.381-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.881 3 18.5v-13zM5.5 5c-.276 0-.5.224-.5.5v9.086l3-3 3 3 5-5 3 3V5.5c0-.276-.224-.5-.5-.5h-13zM19 15.414l-3-3-5 5-3-3-3 3V18.5c0 .276.224.5.5.5h13c.276 0 .5-.224.5-.5v-3.086zM9.75 7C8.784 7 8 7.784 8 8.75s.784 1.75 1.75 1.75 1.75-.784 1.75-1.75S10.716 7 9.75 7z',
  smile:'M8 9.5C8 8.119 8.672 7 9.5 7S11 8.119 11 9.5 10.328 12 9.5 12 8 10.881 8 9.5zm6.5 2.5c.828 0 1.5-1.119 1.5-2.5S15.328 7 14.5 7 13 8.119 13 9.5s.672 2.5 1.5 2.5zM12 16c-2.224 0-3.021-2.227-3.051-2.316l-1.897.633c.05.15 1.271 3.684 4.949 3.684s4.898-3.533 4.949-3.684l-1.896-.638c-.033.095-.83 2.322-3.053 2.322zm10.25-4.001c0 5.652-4.598 10.25-10.25 10.25S1.75 17.652 1.75 12 6.348 1.75 12 1.75 22.25 6.348 22.25 12zm-2 0c0-4.549-3.701-8.25-8.25-8.25S3.75 7.451 3.75 12s3.701 8.25 8.25 8.25 8.25-3.701 8.25-8.25z',
  back:'M7.414 13l5.043 5.04-1.414 1.42L3.586 12l7.457-7.46 1.414 1.42L7.414 11H21v2H7.414z',
  more:'M3 12c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm9 2c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm7 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z',
  close:'M10.59 12L4.54 5.96l1.42-1.42L12 10.59l6.04-6.05 1.42 1.42L13.41 12l6.05 6.04-1.42 1.42L12 13.41l-6.04 6.05-1.42-1.42L10.59 12z',
  feather:'M23 3c-6.62-.1-10.38 2.42-13.97 6.33-3.38 3.66-5.75 8.67-6.03 11.67h2c.27-1.77 1.33-4.06 2.89-6.12 1.33 1.33 2.87 1.95 4.61 1.95 4.13 0 6.37-3.39 7.17-7.6l.18-.96-.97.14c-.59.09-1.68.24-2.67.22.94-.81 2.27-1.97 3.48-3.4L23 3z',
  verified:'M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z',
  cal:'M7 4V3h2v1h6V3h2v1h1.5C19.89 4 21 5.12 21 6.5v12c0 1.38-1.11 2.5-2.5 2.5h-13C4.12 21 3 19.88 3 18.5v-12C3 5.12 4.12 4 5.5 4H7zm0 2H5.5c-.27 0-.5.22-.5.5v12c0 .28.23.5.5.5h13c.28 0 .5-.22.5-.5v-12c0-.28-.22-.5-.5-.5H17v1h-2V6H9v1H7V6zm0 6h2v-2H7v2zm0 4h2v-2H7v2zm4-4h2v-2h-2v2zm0 4h2v-2h-2v2zm4-4h2v-2h-2v2z',
  pin:'M12 7c-1.93 0-3.5 1.57-3.5 3.5S10.07 14 12 14s3.5-1.57 3.5-3.5S13.93 7 12 7zm0 5c-.827 0-1.5-.673-1.5-1.5S11.173 9 12 9s1.5.673 1.5 1.5S12.827 12 12 12zm0-10c-4.687 0-8.5 3.813-8.5 8.5 0 5.967 7.621 11.116 7.945 11.332l.555.37.555-.37c.324-.216 7.945-5.365 7.945-11.332C20.5 5.813 16.687 2 12 2zm0 17.77c-1.665-1.241-6.5-5.196-6.5-9.27C5.5 6.916 8.416 4 12 4s6.5 2.916 6.5 6.5c0 4.073-4.835 8.028-6.5 9.27z',
  link:'M18.36 5.64c-1.95-1.96-5.11-1.96-7.07 0L9.88 7.05 8.46 5.64l1.42-1.42c2.73-2.73 7.16-2.73 9.9 0 2.73 2.74 2.73 7.17 0 9.9l-1.42 1.42-1.41-1.42 1.41-1.41c1.96-1.96 1.96-5.12 0-7.07zm-2.12 3.53l-7.07 7.07-1.41-1.41 7.07-7.07 1.41 1.41zm-12.02.71l1.42-1.42 1.41 1.42-1.41 1.41c-1.96 1.96-1.96 5.12 0 7.07 1.95 1.96 5.11 1.96 7.07 0l1.41-1.41 1.42 1.41-1.42 1.42c-2.73 2.73-7.16 2.73-9.9 0-2.73-2.74-2.73-7.17 0-9.9z',
  gear:'M10.54 1.75h2.92l1.57 2.36c.11.17.32.25.53.21l2.53-.59 2.17 2.17-.58 2.54c-.05.2.04.41.21.53l2.36 1.57v2.92l-2.36 1.57c-.17.12-.26.33-.21.53l.58 2.54-2.17 2.17-2.53-.59c-.21-.04-.42.04-.53.21l-1.57 2.36h-2.92l-1.58-2.36c-.11-.17-.32-.25-.52-.21l-2.54.59-2.17-2.17.58-2.54c.05-.2-.03-.41-.21-.53l-2.35-1.57v-2.92L4.1 8.97c.18-.12.26-.33.21-.53L3.73 5.9 5.9 3.73l2.54.59c.2.04.41-.04.52-.21l1.58-2.36zm1.07 2l-.98 1.47C10.05 6.08 9 6.5 7.99 6.27l-1.46-.34-.6.6.33 1.46c.24 1.01-.18 2.07-1.05 2.64l-1.46.98v.78l1.46.98c.87.57 1.29 1.63 1.05 2.64l-.33 1.46.6.6 1.46-.34c1.01-.23 2.06.19 2.64 1.05l.98 1.47h.78l.97-1.47c.58-.86 1.63-1.28 2.65-1.05l1.45.34.61-.6-.34-1.46c-.23-1.01.18-2.07 1.05-2.64l1.47-.98v-.78l-1.47-.98c-.87-.57-1.28-1.63-1.05-2.64l.34-1.46-.61-.6-1.45.34c-1.02.23-2.07-.19-2.65-1.05l-.97-1.47h-.78zM12 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5c.82 0 1.5-.67 1.5-1.5s-.68-1.5-1.5-1.5zM8.5 12c0-1.93 1.56-3.5 3.5-3.5 1.93 0 3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5c-1.94 0-3.5-1.57-3.5-3.5z',
  trash:'M16 6V4.5C16 3.12 14.88 2 13.5 2h-3C9.11 2 8 3.12 8 4.5V6H3v2h1.06l.81 11.21C4.98 20.78 6.28 22 7.86 22h8.27c1.58 0 2.88-1.22 3-2.79L19.93 8H21V6h-5zm-6-1.5c0-.28.22-.5.5-.5h3c.27 0 .5.22.5.5V6h-4V4.5zm7.13 14.57c-.04.52-.47.93-1 .93H7.86c-.53 0-.96-.41-1-.93L6.07 8h11.85l-.79 11.07zM9 17v-6h2v6H9zm4 0v-6h2v6h-2z',
  moon:'M20.742 13.045a8.088 8.088 0 0 1-2.077.271c-2.135 0-4.14-.83-5.646-2.336a8.025 8.025 0 0 1-2.064-7.723A1 1 0 0 0 9.73 2.034a10.014 10.014 0 0 0-4.489 2.582c-3.898 3.898-3.898 10.243 0 14.143a9.937 9.937 0 0 0 7.072 2.93 9.93 9.93 0 0 0 7.07-2.929 10.007 10.007 0 0 0 2.583-4.491 1.001 1.001 0 0 0-1.224-1.224z',
  send:'M2.504 21.866l.526-2.108C3.04 19.719 4 15.823 4 12s-.96-7.719-.97-7.757l-.527-2.109L22.236 12 2.504 21.866zM5.981 13c-.072 1.962-.34 3.833-.583 5.183L17.764 12 5.398 5.818c.242 1.349.51 3.221.583 5.183H10v2H5.981z',
  logout:'M5 4.5C5 3.12 6.12 2 7.5 2h7v2h-7c-.28 0-.5.22-.5.5v15c0 .28.22.5.5.5h7v2h-7C6.12 22 5 20.88 5 19.5v-15zM17.84 7.24l4.36 4.04c.42.39.42 1.05 0 1.44l-4.36 4.04-1.36-1.46L19.04 13H11v-2h8.04l-2.56-2.38 1.36-1.46z',
  newmsg:'M1.998 5.5c0-1.381 1.119-2.5 2.5-2.5h15c1.381 0 2.5 1.119 2.5 2.5V12h-2v-1.537l-8 3.635-8-3.635V18.5c0 .276.224.5.5.5H13v2H4.498c-1.381 0-2.5-1.119-2.5-2.5v-13zm2 2.766l8 3.635 8-3.635V5.5c0-.276-.224-.5-.5-.5h-15c-.276 0-.5.224-.5.5v2.766zM19 18v-3h2v3h3v2h-3v3h-2v-3h-3v-2h3z',
  person:'M10 4c-1.105 0-2 .9-2 2s.895 2 2 2 2-.9 2-2-.895-2-2-2zM6 6c0-2.21 1.791-4 4-4s4 1.79 4 4-1.791 4-4 4-4-1.79-4-4zm13 4v3h2v-3h3V8h-3V5h-2v3h-3v2h3zM3.651 19h12.698c-.337-1.8-1.023-3.21-1.945-4.19C13.318 13.65 11.838 13 10 13s-3.317.65-4.404 1.81c-.922.98-1.608 2.39-1.945 4.19zm.486-5.56C5.627 11.85 7.648 11 10 11s4.373.85 5.863 2.44c1.477 1.58 2.366 3.8 2.632 6.46l.11 1.1H1.395l.11-1.1c.266-2.66 1.155-4.88 2.632-6.46z',
};
const ic = (n, cls='ic') => `<svg viewBox="0 0 24 24" class="${cls}"><path d="${P[n]}"/></svg>`;
const MARK_D = "M100 132 C150 95 290 92 366 48 C341 105 324 160 329 214 A140 140 0 1 1 100 132 Z M264 235 A72 72 0 1 0 120 235 A72 72 0 1 0 264 235 Z";
const MARK = `<svg class="mark" viewBox="40 40 340 340"><path fill-rule="evenodd" d="${MARK_D}"/></svg>`;
const WORDMARK = `<span class="wordmark"><svg class="wm-o" viewBox="52 46 318 332"><path fill-rule="evenodd" d="${MARK_D}"/></svg><span>net</span></span>`;

/* ---------- Helpers ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MIN = 60e3, HR = 60*MIN, DAY = 24*HR;
const fmtN = n => (n = n || 0) < 1000 ? String(n) : n < 1e4 ? (n/1e3).toFixed(1).replace(/\.0$/,'')+'K' : n < 1e6 ? Math.floor(n/1e3)+'K' : (n/1e6).toFixed(1).replace(/\.0$/,'')+'M';
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const SPIN = '<div class="spin"><i></i></div>';
function ago(ts){
  const d = Date.now() - ts;
  if (d < MIN) return Math.max(1, Math.floor(d/1e3)) + 's';
  if (d < HR) return Math.floor(d/MIN) + 'm';
  if (d < DAY) return Math.floor(d/HR) + 'h';
  const t = new Date(ts), now = new Date();
  return MON[t.getMonth()] + ' ' + t.getDate() + (t.getFullYear() !== now.getFullYear() ? ', ' + t.getFullYear() : '');
}
function fullTime(ts){
  const t = new Date(ts); let h = t.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return `${h}:${String(t.getMinutes()).padStart(2,'0')} ${ap} · ${MON[t.getMonth()]} ${t.getDate()}, ${t.getFullYear()}`;
}
function rich(text){
  return esc(text)
    .replace(/(https?:\/\/[^\s<]+)/g, u => `<a href="${u}" target="_blank" rel="noopener" data-stop>${u.replace(/^https?:\/\//,'').slice(0,30)}${u.length>38?'…':''}</a>`)
    .replace(/(^|[^\w&])#(\w{1,50})/g, (m, pre, tag) => `${pre}<a href="#/search/${encodeURIComponent('#'+tag)}" data-stop>#${tag}</a>`)
    .replace(/(^|[^\w])@(\w{3,15})/g, (m, pre, h) => `${pre}<a href="#/u/${h}" data-stop>@${h}</a>`);
}
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400); }
function haptic(){ try { window.Capacitor?.Plugins?.Haptics?.impact({style:'LIGHT'}); } catch(e){} }
const errMsg = e => (e && (e.message || e.error_description)) || 'Something went wrong. Try again.';
async function q(promise){ const {data, error} = await promise; if (error) throw error; return data; }

/* ---------- Supabase ---------- */
const CFG = window.ONET_CONFIG;
const sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession:true, autoRefreshToken:true, detectSessionInUrl:false } });
const POST_SEL = '*, author:profiles!posts_author_id_fkey(*)';

/* ---------- State ---------- */
let S;
function freshState(){
  return { me:null, users:{}, posts:{}, liked:new Set(), reposted:new Set(), bookmarks:new Set(), following:new Set(), blocked:new Set(),
    unreadNotes:0, unreadDMs:{}, theme: localStorage.getItem('onet:theme') || 'system' };
}
S = freshState();
let L = {};               // list caches: key -> {data, loading, err, at}
let usedKeys = new Set(); // keys the current screen depends on
let pending = [];         // new posts waiting behind the "Show posts" pill
const GUEST = { id:'guest', handle:'guest', name:'Guest', color:'#536471', bio:'', followers_count:0, following_count:0, posts_count:0, created_at:new Date().toISOString() };
const me = () => S.users[S.me] || (S.guest ? GUEST : undefined);
const GUEST_KEY = 'onet:guest';
const isFollowing = id => S.following.has(id);
const hidden = id => S.blocked.has(id);

function addUser(u){ if (u && u.id) S.users[u.id] = Object.assign(S.users[u.id] || {}, u); return u; }
function addPost(r){
  if (!r || !r.id) return null;
  if (r.author) addUser(r.author);
  const p = Object.assign(S.posts[r.id] || {}, r, { ts: Date.parse(r.created_at) });
  delete p.author;
  return S.posts[r.id] = p;
}
const userByHandle = h => Object.values(S.users).find(u => u.handle.toLowerCase() === String(h).toLowerCase());

/* Cache helper: returns {data, loading, err}; loads in the background and re-renders when done. */
function need(key, fn, maxAge = 30e3){
  usedKeys.add(key);
  let e = L[key];
  if (!e || (!e.loading && Date.now() - e.at > maxAge)) {
    e = L[key] = e || { data:null };
    e.loading = true;
    fn().then(d => { e.data = d; e.err = null; })
      .catch(err => { e.err = err; console.error(key, err); })
      .finally(() => { e.loading = false; e.at = Date.now(); if (usedKeys.has(key)) refresh(); });
  }
  return e;
}
const invalidate = (...prefixes) => { for (const k of Object.keys(L)) if (prefixes.some(p => k.startsWith(p))) L[k].at = 0; };

/* Fill liked/reposted state for posts we just loaded */
async function syncMine(ids){
  ids = [...new Set(ids)].filter(Boolean); if (!ids.length || !S.me) return;
  const [lk, rp] = await Promise.all([
    q(sb.from('likes').select('post_id').eq('user_id', S.me).in('post_id', ids)),
    q(sb.from('reposts').select('post_id').eq('user_id', S.me).in('post_id', ids)),
  ]);
  ids.forEach(id => { S.liked.delete(id); S.reposted.delete(id); });
  lk.forEach(r => S.liked.add(r.post_id)); rp.forEach(r => S.reposted.add(r.post_id));
}
/* Make sure parent posts are cached so "Replying to @x" can show */
async function ensureParents(rows){
  const miss = [...new Set(rows.map(r => r.reply_to).filter(id => id && !S.posts[id]))];
  if (miss.length) (await q(sb.from('posts').select(POST_SEL).in('id', miss))).forEach(addPost);
}
async function ingest(rows){ rows.forEach(addPost); await Promise.all([syncMine(rows.map(r => r.id)), ensureParents(rows)]); return rows; }

/* ---------- Loaders ---------- */
async function loadFeed(tab, before){
  let pq = sb.from('posts').select(POST_SEL).is('reply_to', null).order('created_at', {ascending:false}).limit(40);
  if (before) pq = pq.lt('created_at', new Date(before).toISOString());
  const ids = [...S.following, S.me];
  if (S.guest) return (await ingest(await q(pq))).map(p => ({id:p.id, ts:Date.parse(p.created_at)}));
  if (tab === 'following') pq = pq.in('author_id', ids);
  let rq = sb.from('reposts').select('user_id, created_at, post:posts(' + POST_SEL + ')').order('created_at', {ascending:false}).limit(30).in('user_id', ids);
  if (before) rq = rq.lt('created_at', new Date(before).toISOString());
  const [posts, rts] = await Promise.all([q(pq), q(rq)]);
  await ingest([...posts, ...rts.map(r => r.post).filter(Boolean)]);
  const items = posts.map(p => ({id:p.id, ts:Date.parse(p.created_at)}))
    .concat(rts.filter(r => r.post).map(r => ({id:r.post.id, ts:Date.parse(r.created_at), rtBy:r.user_id})));
  return items;
}
function feedView(items, tab){
  const seen = new Set();
  let list = items.filter(it => S.posts[it.id] && !hidden(S.posts[it.id].author_id) && !(it.rtBy && hidden(it.rtBy)));
  list.sort((a,b) => b.ts - a.ts);
  if (tab === 'foryou') {
    const score = it => { const p = S.posts[it.id]; return it.ts + Math.log10(1 + p.like_count + 2*p.repost_count + p.reply_count) * 30*MIN; };
    list.sort((a,b) => score(b) - score(a));
  }
  return list.filter(it => { if (seen.has(it.id)) return false; seen.add(it.id); return true; });
}
async function loadThread(id){
  const p = await q(sb.from('posts').select(POST_SEL).eq('id', id).maybeSingle());
  if (!p) return null;
  const chain = []; let cur = p;
  while (cur.reply_to && chain.length < 15) {
    const par = S.posts[cur.reply_to] && S.users[S.posts[cur.reply_to].author_id] ? S.posts[cur.reply_to]
      : await q(sb.from('posts').select(POST_SEL).eq('id', cur.reply_to).maybeSingle());
    if (!par) break; addPost(par); chain.unshift(par.id); cur = par;
  }
  const reps = await q(sb.from('posts').select(POST_SEL).eq('reply_to', id).order('created_at').limit(200));
  await ingest([p, ...reps, ...chain.map(c => S.posts[c])]);
  return { chain, replies: reps.map(r => r.id) };
}
async function loadProfile(h){
  const u = await q(sb.from('profiles').select('*').eq('handle', h).maybeSingle());
  return u ? addUser(u).id : null;
}
async function loadUserTab(uid, tab){
  if (tab === 'likes') {
    const rows = await q(sb.from('likes').select('created_at, post:posts(' + POST_SEL + ')').eq('user_id', uid).order('created_at', {ascending:false}).limit(60));
    const posts = rows.map(r => r.post).filter(Boolean); await ingest(posts); return posts.map(p => ({id:p.id}));
  }
  let pq = sb.from('posts').select(POST_SEL).eq('author_id', uid).order('created_at', {ascending:false}).limit(60);
  if (tab === 'posts') pq = pq.is('reply_to', null);
  if (tab === 'replies') pq = pq.not('reply_to', 'is', null);
  if (tab === 'media') pq = pq.not('image_url', 'is', null);
  const posts = await q(pq);
  let items = posts.map(p => ({id:p.id, ts:Date.parse(p.created_at)}));
  let extra = [];
  if (tab === 'posts' && !S.guest) {
    const rts = await q(sb.from('reposts').select('created_at, post:posts(' + POST_SEL + ')').eq('user_id', uid).order('created_at', {ascending:false}).limit(30));
    extra = rts.map(r => r.post).filter(Boolean);
    items = items.concat(rts.filter(r => r.post).map(r => ({id:r.post.id, ts:Date.parse(r.created_at), rtBy:uid}))).sort((a,b) => b.ts - a.ts);
  }
  await ingest([...posts, ...extra]);
  return items;
}
const cleanQ = s => s.replace(/[,()%*\\]/g, ' ').trim();
async function loadSearch(raw){
  const s = cleanQ(raw); if (!s) return {people:[], posts:[]};
  const isTag = s.startsWith('#');
  const [people, posts] = await Promise.all([
    isTag ? [] : q(sb.from('profiles').select('*').or(`handle.ilike.%${s.replace(/^@/,'')}%,name.ilike.%${s}%`).order('followers_count', {ascending:false}).limit(10)),
    q(sb.from('posts').select(POST_SEL).ilike('text', `%${s}%`).order('created_at', {ascending:false}).limit(60)),
  ]);
  people.forEach(addUser); await ingest(posts);
  return { people: people.map(u => u.id), posts: posts.map(p => p.id) };
}
async function loadTrends(){ return await q(sb.rpc('trending_hashtags', {lim:10})); }
async function loadWho(){
  let pq = sb.from('profiles').select('*').order('followers_count', {ascending:false}).limit(40);
  if (S.me) pq = pq.neq('id', S.me);
  const rows = await q(pq);
  rows.forEach(addUser); return rows.map(u => u.id);
}
async function loadNotes(){
  const rows = await q(sb.from('notifications').select('*, actor:profiles!notifications_actor_id_fkey(*), post:posts(' + POST_SEL + ')').eq('user_id', S.me).order('created_at', {ascending:false}).limit(100));
  rows.forEach(n => { addUser(n.actor); if (n.post) addPost(n.post); });
  await ingest(rows.map(n => n.post).filter(Boolean));
  return rows.map(n => ({ id:n.id, type:n.type, from:n.actor_id, post:n.post_id, ts:Date.parse(n.created_at), read:n.read }));
}
async function loadConvs(){
  const rows = await q(sb.from('messages').select('*').or(`sender_id.eq.${S.me},recipient_id.eq.${S.me}`).order('created_at', {ascending:false}).limit(500));
  const convs = {};
  for (const m of rows) { const o = m.sender_id === S.me ? m.recipient_id : m.sender_id; (convs[o] = convs[o] || {last:m, unread:0}); if (!m.read && m.recipient_id === S.me) convs[o].unread++; }
  const miss = Object.keys(convs).filter(id => !S.users[id]);
  if (miss.length) (await q(sb.from('profiles').select('*').in('id', miss))).forEach(addUser);
  S.unreadDMs = Object.fromEntries(Object.entries(convs).map(([k,v]) => [k, v.unread]));
  return Object.entries(convs).map(([id, c]) => ({id, last:c.last})).sort((a,b) => Date.parse(b.last.created_at) - Date.parse(a.last.created_at));
}
async function loadChat(uid){
  const rows = await q(sb.from('messages').select('*')
    .or(`and(sender_id.eq.${S.me},recipient_id.eq.${uid}),and(sender_id.eq.${uid},recipient_id.eq.${S.me})`)
    .order('created_at', {ascending:false}).limit(300));
  markChatRead(uid);
  return rows.reverse();
}
function markChatRead(uid){
  if (!S.unreadDMs[uid]) return;
  S.unreadDMs[uid] = 0; updateBadges();
  sb.from('messages').update({read:true}).eq('recipient_id', S.me).eq('sender_id', uid).eq('read', false).then(() => {});
}
async function loadBookmarks(){
  const rows = await q(sb.from('bookmarks').select('created_at, post:posts(' + POST_SEL + ')').eq('user_id', S.me).order('created_at', {ascending:false}).limit(200));
  const posts = rows.map(r => r.post).filter(Boolean); await ingest(posts); return posts.map(p => p.id);
}
async function loadBlocked(){
  const rows = await q(sb.from('blocks').select('blocked_id, user:profiles!blocks_blocked_id_fkey(*)').eq('blocker_id', S.me));
  rows.forEach(r => addUser(r.user)); return rows.map(r => r.blocked_id);
}

/* ---------- Theme ---------- */
function applyTheme(){
  const dark = S.theme === 'dark' || (S.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  $('meta[name=theme-color]').content = dark ? '#000000' : '#ffffff';
  try { const SB = window.Capacitor?.Plugins?.StatusBar; SB?.setStyle({style: dark ? 'DARK' : 'LIGHT'}); SB?.setBackgroundColor?.({color: dark ? '#000000' : '#ffffff'}); } catch(e){}
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ---------- Components ---------- */
function avatar(u, size=40, link=true){
  if (!u) return `<div class="av av${size}" style="background:var(--bg3)"></div>`;
  const st = u.avatar_url ? `background-image:url('${esc(u.avatar_url)}')` : `background:${esc(u.color)}`;
  return `<div class="av av${size}" style="${st}" ${link ? `data-go="#/u/${esc(u.handle)}"` : ''}>${u.avatar_url ? '' : esc((u.name || '?').trim()[0] || '?').toUpperCase()}</div>`;
}
const ROLE_LABEL = { owner:'Owner', staff:'oNet Staff' };
const vbadge = u => !u ? '' : (u.verified ? ic('verified','vf') : '') + (ROLE_LABEL[u.role] ? `<span class="role-pill ${u.role}">${ROLE_LABEL[u.role]}</span>` : '');
const media = p => p.image_url ? `<div class="media"><img src="${esc(p.image_url)}" alt="" loading="lazy"></div>` : '';

function postHTML(p, opt={}){
  const u = S.users[p.author_id]; if (!u) return '';
  const liked = S.liked.has(p.id), rted = S.reposted.has(p.id), bm = S.bookmarks.has(p.id);
  const parent = p.reply_to && S.posts[p.reply_to]; const pu = parent && S.users[parent.author_id];
  const ctx = opt.rtBy ? `<div class="ctx">${ic('rt')}${opt.rtBy === S.me ? 'You' : esc(S.users[opt.rtBy]?.name || 'Someone')} reposted</div>` : '';
  return `<article class="post${opt.parent?' parent':''}${ctx?' hasctx':''}" data-post="${p.id}">${ctx}
    <div class="avcol">${avatar(u)}${opt.parent?'<div class="thread-line"></div>':''}</div>
    <div class="col">
      <div class="meta"><a class="nm" href="#/u/${esc(u.handle)}" data-stop>${esc(u.name)}</a>${vbadge(u)}<span class="hd">@${esc(u.handle)}</span><span class="dt">· ${ago(p.ts)}</span>
        ${opt.noacts ? '' : `<button class="more" data-menu="${p.id}" aria-label="More">${ic('more')}</button>`}</div>
      ${pu && !opt.parent && !opt.inThread ? `<div class="rto">Replying to <a href="#/u/${esc(pu.handle)}" data-stop>@${esc(pu.handle)}</a></div>` : ''}
      <div class="txt">${rich(p.text)}</div>${media(p)}
      ${opt.noacts ? '' : actsHTML(p, liked, rted, bm)}
    </div></article>`;
}
function actsHTML(p, liked, rted, bm, full){
  const n = v => full ? '' : `<span class="n">${v ? fmtN(v) : ''}</span>`;
  return `<div class="acts">
    <button class="act r" data-reply="${p.id}"><span class="bub">${ic('reply')}</span>${n(p.reply_count)}</button>
    <button class="act rt${rted?' on':''}" data-rt="${p.id}"><span class="bub">${ic('rt')}</span>${n(p.repost_count)}</button>
    <button class="act lk${liked?' on':''}" data-like="${p.id}"><span class="bub">${ic(liked?'heartF':'heart')}</span>${n(p.like_count)}</button>
    ${full ? '' : `<button class="act vw" data-stop><span class="bub">${ic('views')}</span>${n(p.views)}</button>`}
    <button class="act bm${bm?' on':''}" data-bm="${p.id}"><span class="bub">${ic(bm?'bookmarkF':'bookmark')}</span></button>
    <button class="act sh" data-share="${p.id}"><span class="bub">${ic('share')}</span></button>
  </div>`;
}
function followBtn(u){
  if (u.id === S.me) return '';
  if (S.guest) return `<button class="btn btn-d" data-needauth>Follow</button>`;
  if (S.blocked.has(u.id)) return `<button class="btn btn-o unf" data-unblock="${u.id}">Blocked</button>`;
  const f = isFollowing(u.id);
  return `<button class="btn ${f?'btn-o unf':'btn-d'}" data-follow="${u.id}">${f?'Following':'Follow'}</button>`;
}
function userCell(u, withBio){
  return `<div class="ucell" data-go="#/u/${esc(u.handle)}">${avatar(u)}<div class="c"><div class="n">${esc(u.name)}${vbadge(u)}</div><div class="h">@${esc(u.handle)}</div>${withBio && u.bio ? `<div class="b">${rich(u.bio)}</div>`:''}</div>${followBtn(u)}</div>`;
}
function ringSVG(len){
  const r = 10, c = 2*Math.PI*r, pct = Math.min(len/280, 1), left = 280 - len;
  const col = left < 0 ? '#f4212e' : left <= 20 ? '#ffad1f' : 'var(--accent)';
  return `<svg class="ring-c" viewBox="0 0 24 24"><circle cx="12" cy="12" r="${r}" fill="none" stroke="var(--border)" stroke-width="2"/>
    <circle cx="12" cy="12" r="${r}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-pct)}" transform="rotate(-90 12 12)" stroke-linecap="round"/>
    ${left <= 20 ? `<text x="12" y="16" font-size="${left<-9?8:10}" text-anchor="middle" fill="${left<0?'#f4212e':'var(--muted)'}">${left}</text>`:''}</svg>`;
}
function composerHTML(id, placeholder, replyTo){
  return `<div class="composer" data-composer="${id}" ${replyTo?`data-replyto="${replyTo}"`:''}>${avatar(me())}<div class="body">
    <textarea placeholder="${placeholder}" rows="1" maxlength="1000"></textarea><div class="att-slot"></div>
    <div class="tools"><div class="l"><label class="tbtn" title="Media">${ic('image')}<input type="file" accept="image/*" hidden data-file></label>
    <button class="tbtn" data-emoji title="Emoji">${ic('smile')}</button></div>
    <div class="r"><span class="ring-slot"></span><button class="btn btn-p" data-submit disabled>${replyTo?'Reply':'Post'}</button></div></div></div></div>`;
}
function headerHTML(title, sub, back=true){
  return `<div class="hdr"><div class="hdr-row">${back?`<button class="back" data-back>${ic('back')}</button>`:''}<div><h1>${title}</h1>${sub?`<div class="sub">${sub}</div>`:''}</div></div></div>`;
}
const emptyHTML = (h, p) => `<div class="empty"><h2>${h}</h2><p>${p}</p></div>`;
const errHTML = e => `<div class="empty"><h2>Couldn't load this</h2><p>${esc(errMsg(e))}</p><button class="btn btn-p" style="margin-top:20px" data-retry>Try again</button></div>`;
function listOr(e, fn){ if (e.data) return fn(e.data); if (e.err) return errHTML(e.err); return SPIN; }

/* ---------- Views ---------- */
const V = {};
let feedTab = 'foryou', profTab = 'posts';
V.home = () => {
  const e = need('feed:' + feedTab, () => loadFeed(feedTab));
  return `<div class="hdr home">
    <div class="mhdr"><span data-drawer>${avatar(me(),32,false)}</span><a href="#/home" data-top class="mhdr-logo">${WORDMARK}</a><span style="width:32px"></span></div>
    <div class="tabs"><button class="${feedTab==='foryou'?'on':''}" data-tab="foryou">For you</button>${S.guest ? '' : `<button class="${feedTab==='following'?'on':''}" data-tab="following">Following</button>`}</div>
  </div>
  ${S.guest ? guestBanner() : ''}
  ${pending.length ? `<div class="newpill"><button data-shownew><span class="avs">${[...new Set(pending.map(id => S.posts[id]?.author_id))].slice(0,3).map(id => avatar(S.users[id],32,false)).join('')}</span>Show ${pending.length} post${pending.length>1?'s':''}</button></div>`:''}
  ${S.guest ? '' : `<div class="dcomp">${composerHTML('home', "What's happening?!")}</div>`}
  <div class="feed">${listOr(e, items => { const list = feedView(items, feedTab);
    return list.map(it => postHTML(S.posts[it.id], {rtBy:it.rtBy})).join('') + (list.length >= 20 ? `<button class="showmore" style="width:100%" data-more>Show more</button>` : '') ||
      (feedTab === 'following' ? emptyHTML('Welcome to your timeline', 'Follow people to see their posts here. Check Explore for people to follow.') : emptyHTML('Be the first to post', 'Nothing here yet — say hello to oNet! 👋')); })}</div>`;
};

const viewed = new Set();
V.post = id => {
  const e = need('post:' + id, () => loadThread(id));
  if (!e.data) return headerHTML('Post') + (e.err ? errHTML(e.err) : e.loading ? SPIN : emptyHTML('This post was deleted', 'Try searching for something else.'));
  const p = S.posts[id];
  if (!p) return headerHTML('Post') + emptyHTML('This post was deleted', 'Try searching for something else.');
  if (!viewed.has(id) && !S.guest) { viewed.add(id); p.views++; sb.rpc('bump_views', {post_ids:[id]}).then(() => {}); }
  const u = S.users[p.author_id]; const liked = S.liked.has(p.id), rted = S.reposted.has(p.id), bm = S.bookmarks.has(p.id);
  const par = p.reply_to && S.posts[p.reply_to]; const pu = par && S.users[par.author_id];
  const st = [p.repost_count && `<span><b>${fmtN(p.repost_count)}</b> Repost${p.repost_count==1?'':'s'}</span>`, p.like_count && `<span><b>${fmtN(p.like_count)}</b> Like${p.like_count==1?'':'s'}</span>`].filter(Boolean).join(' &nbsp; ');
  return headerHTML('Post') +
    e.data.chain.map(x => S.posts[x] && postHTML(S.posts[x], {parent:true})).join('') +
    `<div class="detail" data-post="${p.id}" data-nonav>
      <div class="top">${avatar(u)}<div style="flex:1;min-width:0"><div class="meta"><a class="nm" href="#/u/${esc(u.handle)}">${esc(u.name)}</a>${vbadge(u)}<button class="more" data-menu="${p.id}">${ic('more')}</button></div><div class="meta"><span class="hd">@${esc(u.handle)}</span></div></div></div>
      ${pu ? `<div class="rto" style="margin-top:12px">Replying to <a href="#/u/${esc(pu.handle)}">@${esc(pu.handle)}</a></div>`:''}
      <div class="txt">${rich(p.text)}</div>${media(p)}
      <div class="when">${fullTime(p.ts)} · <b>${fmtN(p.views)}</b> Views</div>
      ${st ? `<div class="when" style="display:flex;gap:4px">${st}</div>`:''}
      ${actsHTML(p, liked, rted, bm, true)}
    </div>
    ${S.guest ? `<div class="reply-bar" data-needauth style="cursor:pointer;color:var(--muted)">${avatar(GUEST,40,false)}Sign in to reply</div>` : composerHTML('reply-'+p.id, 'Post your reply', p.id)}
    ${e.data.replies.map(r => S.posts[r]).filter(r => r && !hidden(r.author_id)).map(r => postHTML(r, {inThread:true})).join('')}`;
};

V.user = h => {
  const pe = need('profile:' + h.toLowerCase(), () => loadProfile(h), 15e3);
  const uid = pe.data || userByHandle(h)?.id;
  const u = uid && S.users[uid];
  if (!u) return headerHTML('Profile') + (pe.err ? errHTML(pe.err) : pe.loading ? SPIN : emptyHTML("This account doesn't exist", 'Try searching for another.'));
  const mine = u.id === S.me, blocked = S.blocked.has(u.id);
  const j = new Date(u.created_at);
  const banner = u.banner_url ? `background-image:url('${esc(u.banner_url)}')` : `background:linear-gradient(135deg,${esc(u.color)},#0e0f12)`;
  const e = blocked ? {data:[]} : need(`user:${u.id}:${profTab}`, () => loadUserTab(u.id, profTab));
  return headerHTML(esc(u.name) + (u.verified ? ' ' + ic('verified','vf').replace('class="vf"','class="vf" style="display:inline;vertical-align:-3px"') : ''), `${fmtN(u.posts_count)} post${u.posts_count == 1 ? '' : 's'}`) +
    `<div class="banner" style="${banner}"></div>
    <div class="pf"><div class="avwrap">${avatar(u,134,false)}
      ${mine ? `<button class="btn btn-o" data-editprofile>Edit profile</button>` : S.guest ? followBtn(u) :
        `<div style="display:flex;gap:8px"><button class="btn btn-o" style="width:36px;padding:0;display:flex;align-items:center;justify-content:center" data-umenu="${u.id}">${ic('more')}</button>${blocked?'':`<button class="btn btn-o" style="width:36px;padding:0;display:flex;align-items:center;justify-content:center" data-dm="${esc(u.handle)}">${ic('mail')}</button>`}${followBtn(u)}</div>`}</div>
      <h2>${esc(u.name)}${vbadge(u)}</h2><div class="hd">@${esc(u.handle)}</div>
      ${u.bio ? `<div class="bio">${rich(u.bio)}</div>` : '<div style="height:12px"></div>'}
      <div class="info">${u.location?`<span>${ic('pin')}${esc(u.location)}</span>`:''}${u.website?`<span>${ic('link')}<a href="https://${esc(u.website.replace(/^https?:\/\//,''))}" target="_blank" rel="noopener">${esc(u.website.replace(/^https?:\/\//,''))}</a></span>`:''}<span>${ic('cal')}Joined ${MON[j.getMonth()]} ${j.getFullYear()}</span></div>
      <div class="cnt"><span><b>${fmtN(u.following_count)}</b> Following</span><span><b>${fmtN(u.followers_count)}</b> Followers</span></div>
    </div>
    ${blocked ? emptyHTML(`@${esc(u.handle)} is blocked`, 'You won\'t see their posts. Tap "Blocked" to unblock.') : `
    <div class="tabs ptabs">${(S.guest ? ['posts','replies','media'] : ['posts','replies','media','likes']).map(t => `<button class="${profTab===t?'on':''}" data-ptab="${t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div>
    ${listOr(e, items => items.filter(it => S.posts[it.id] && !hidden(S.posts[it.id].author_id)).map(it => postHTML(S.posts[it.id], {rtBy:it.rtBy})).join('') ||
      emptyHTML(mine ? (profTab==='likes' ? "You don't have any likes yet" : 'Nothing here yet') : `@${esc(u.handle)} hasn't ${profTab==='likes'?'liked':'posted'} anything yet`, mine ? 'When you do, it will show up here.' : 'When they do, it will show up here.'))}`}`;
};

function trendHTML(t, i){ return `<div class="trend" data-go="#/search/${encodeURIComponent(t.tag)}"><div class="s">${i+1} · Trending</div><div class="t">${esc(t.tag)}</div><div class="s">${fmtN(t.posts)} post${t.posts==1?'':'s'}</div></div>`; }
const trendsBox = n => listOr(need('trends', loadTrends, 120e3), ts => ts.slice(0, n).map(trendHTML).join('') || `<div class="trend"><div class="s">No trends yet. Use a #hashtag in a post to start one.</div></div>`);
const whoBox = (n, bio) => listOr(need('who', loadWho, 120e3), ids => ids.map(id => S.users[id]).filter(u => u && !isFollowing(u.id) && !hidden(u.id) && u.id !== S.me).slice(0, n).map(u => userCell(u, bio)).join('') || `<div class="trend"><div class="s">You're following everyone. Invite friends to oNet!</div></div>`);

V.explore = () => `
  <div class="hdr"><div class="hdr-row" style="gap:12px"><button class="back mob-only" data-drawer style="margin-left:0">${avatar(me(),32,false)}</button>
  <div class="search" style="flex:1;margin:0;position:static;background:none"><label>${ic('search')}<input placeholder="Search oNet" data-searchbox enterkeyhint="search"></label></div></div></div>
  <div class="box" style="border:0;border-radius:0"><h3>Trends for you</h3>${trendsBox(10)}</div>
  <div class="box" style="border:0;border-radius:0;border-top:1px solid var(--border)"><h3>Who to follow</h3>${whoBox(8, true)}</div>`;

V.search = qs => {
  qs = decodeURIComponent(qs || '');
  const e = need('search:' + qs, () => loadSearch(qs));
  return `<div class="hdr"><div class="hdr-row" style="gap:12px"><button class="back" data-back>${ic('back')}</button>
    <div class="search" style="flex:1;margin:0;position:static;background:none"><label>${ic('search')}<input value="${esc(qs)}" data-searchbox enterkeyhint="search"></label></div></div></div>
    ${listOr(e, r => { const people = r.people.map(id => S.users[id]).filter(u => u && !hidden(u.id)); const posts = r.posts.map(id => S.posts[id]).filter(p => p && !hidden(p.author_id));
      return (people.length ? `<div style="border-bottom:1px solid var(--border)"><h3 style="font-size:20px;font-weight:800;margin:0;padding:12px 16px">People</h3>${people.slice(0,3).map(u=>userCell(u,true)).join('')}</div>`:'') +
        (posts.map(p => postHTML(p)).join('') || (people.length ? '' : emptyHTML(`No results for "${esc(qs)}"`, 'Try searching for something else.'))); })}`;
};

let notesMarkT;
V.notifications = () => {
  const e = need('notes', loadNotes, 10e3);
  if (e.data && S.unreadNotes) { clearTimeout(notesMarkT); notesMarkT = setTimeout(markNotesRead, 2500); }
  return headerHTML('Notifications', '', false) + listOr(e, notes => notes.map(n => {
    const u = S.users[n.from]; if (!u || hidden(u.id)) return '';
    const p = n.post && S.posts[n.post];
    if (n.type === 'reply' || n.type === 'mention') return p ? `<div class="${n.read?'':'unread'}">${postHTML(p)}</div>` : '';
    const icn = {like:['heartF','like'], repost:['rt','rt'], follow:['userF','fol']}[n.type];
    const what = {like:'liked your post', repost:'reposted your post', follow:'followed you'}[n.type];
    return `<div class="note${n.read?'':' unread'}" data-go="${p ? '#/post/'+p.id : '#/u/'+esc(u.handle)}"><div class="ni ${icn[1]}">${ic(icn[0])}</div><div style="flex:1;min-width:0">${avatar(u,32)}<div style="margin-top:8px"><b>${esc(u.name)}</b> ${what}</div>${p?`<div class="pv">${esc(p.text.slice(0,140))}</div>`:''}</div></div>`;
  }).join('') || emptyHTML('Nothing to see here — yet', 'From likes to reposts and a whole lot more, this is where all the action happens.'));
};
async function markNotesRead(){
  S.unreadNotes = 0; updateBadges();
  await sb.from('notifications').update({read:true}).eq('user_id', S.me).eq('read', false);
}

V.messages = () => {
  const e = need('convs', loadConvs, 10e3);
  return `<div class="hdr"><div class="hdr-row" style="justify-content:space-between"><h1>Messages</h1><button class="back" data-newdm>${ic('newmsg')}</button></div></div>` +
    listOr(e, convs => convs.filter(c => S.users[c.id] && !hidden(c.id)).map(c => { const u = S.users[c.id]; const last = c.last; const un = S.unreadDMs[c.id];
      return `<div class="conv${un?' unread':''}" data-go="#/dm/${esc(u.handle)}">${avatar(u,48)}<div class="c"><div class="meta"><span class="nm">${esc(u.name)}</span>${vbadge(u)}<span class="hd">@${esc(u.handle)}</span><span class="dt">· ${ago(Date.parse(last.created_at))}</span></div><div class="last">${last.sender_id===S.me?'You: ':''}${esc(last.text)}</div></div></div>`; }).join('') ||
      `<div class="empty"><h2>Welcome to your inbox!</h2><p>Drop a line, share posts and more with private conversations between you and others on oNet.</p><button class="btn btn-p" style="margin-top:28px;height:52px;padding:0 32px;font-size:17px" data-newdm>Write a message</button></div>`);
};

V.dm = h => {
  const pe = need('profile:' + h.toLowerCase(), () => loadProfile(h), 60e3);
  const u = (pe.data && S.users[pe.data]) || userByHandle(h);
  if (!u) return `<div class="chat">${headerHTML('Message')}${pe.loading ? SPIN : emptyHTML("This account doesn't exist", '')}</div>`;
  const e = need('chat:' + u.id, () => loadChat(u.id), 60e3);
  const body = listOr(e, msgs => msgs.map((m, i) => { const mine = m.sender_id === S.me; const nx = msgs[i+1];
    const ts = Date.parse(m.created_at); const showT = !nx || nx.sender_id !== m.sender_id || Date.parse(nx.created_at) - ts > 5*MIN;
    return `<div class="bubble ${mine?'me':'them'}">${esc(m.text)}</div>${showT?`<div class="btime ${mine?'me':''}">${ago(ts)}</div>`:''}`; }).join(''));
  return `<div class="chat">${headerHTML(esc(u.name), '@'+esc(u.handle))}
    <div class="msgs" id="msgs"><div class="chat-head" data-go="#/u/${esc(u.handle)}">${avatar(u,48,false)}<b style="margin-top:6px">${esc(u.name)}</b><span style="color:var(--muted)">@${esc(u.handle)}</span><span style="color:var(--muted);font-size:13px">Joined ${MON[new Date(u.created_at).getMonth()]} ${new Date(u.created_at).getFullYear()} · ${fmtN(u.followers_count)} Followers</span></div>${body}</div>
    ${S.blocked.has(u.id) ? `<div class="inp" style="justify-content:center;color:var(--muted)">You blocked this account.</div>` :
    `<form class="inp" data-dmform="${u.id}"><label><input placeholder="Start a new message" autocomplete="off" enterkeyhint="send" maxlength="2000"></label><button class="tbtn send">${ic('send')}</button></form>`}</div>`;
};

V.bookmarks = () => headerHTML('Bookmarks', '@' + esc(me().handle)) +
  listOr(need('bookmarks', loadBookmarks), ids => ids.filter(id => S.bookmarks.has(id)).map(id => S.posts[id]).filter(p => p && !hidden(p.author_id)).map(p => postHTML(p)).join('') ||
    emptyHTML('Save posts for later', 'Bookmark posts to easily find them again in the future.'));

V.settings = () => headerHTML('Settings') + `
  <div class="box" style="border:0;border-radius:0"><h3>Display</h3>
  ${['system','light','dark'].map(t => `<label class="ucell" style="cursor:pointer"><div class="c"><div class="n">${t==='system'?'Use device setting':t[0].toUpperCase()+t.slice(1)}</div></div><input type="radio" name="th" value="${t}" ${S.theme===t?'checked':''} data-theme style="width:20px;height:20px;accent-color:var(--accent)"></label>`).join('')}
  <h3 style="border-top:1px solid var(--border)">Account</h3>
  <div class="ucell" data-editprofile>${avatar(me(),40,false)}<div class="c"><div class="n">${esc(me().name)}</div><div class="h">@${esc(me().handle)} · Edit profile</div></div></div>
  <div class="ucell" data-logout><div class="c"><div class="n">Log out</div><div class="h">${esc(S.email || '')}</div></div></div>
  <h3 style="border-top:1px solid var(--border)">Blocked accounts</h3>
  ${listOr(need('blocked', loadBlocked, 5e3), ids => ids.map(id => S.users[id]).filter(Boolean).map(u => userCell(u)).join('') || `<div class="trend"><div class="s">You haven't blocked anyone.</div></div>`)}
  <div class="ucell" data-deleteacct style="color:#f4212e;border-top:1px solid var(--border)"><div class="c"><div class="n">Delete your account</div><div class="h">Permanently deletes your profile, posts, likes and messages</div></div></div>
  <div class="foot" style="padding-top:20px">oNet 1.1</div></div>`;

/* ---------- Guest mode ---------- */
function guestBanner(){
  return `<div class="guestbar"><div><b>You're browsing as a guest</b><div class="s">Sign up to post, like, follow and message.</div></div><button class="btn btn-p" data-signup>Sign up</button></div>`;
}
function guestWall(title){
  return headerHTML(title, '', false) + `<div class="empty"><h2>Join oNet to see this</h2><p>Guests can read posts and profiles. Create a free account to post, like, follow and send messages.</p>
    <button class="btn btn-p" style="margin-top:24px;height:44px;padding:0 28px" data-signup>Create account</button>
    <button class="btn btn-o" style="margin:12px 0 0 8px;height:44px;padding:0 28px" data-signin>Sign in</button></div>`;
}
function guestPrompt(){
  openModal(`<div class="mh"><button class="back" data-close>${ic('close')}</button><span></span></div>
    <div class="empty" style="text-align:center;padding-top:8px">${MARK.replace('class="mark"','class="mark" style="width:56px;height:56px;margin:0 auto 20px"')}
    <h2>Join the conversation</h2><p>Guests can only read. Sign up to like, repost, reply, follow and message people on oNet.</p>
    <button class="btn btn-p" style="width:100%;height:48px;margin-top:28px;font-size:16px" data-signup>Create account</button>
    <button class="btn btn-o" style="width:100%;height:48px;margin-top:12px;font-size:16px" data-signin>Sign in</button></div>`);
}
function startGuest(){
  localStorage.setItem(GUEST_KEY, '1');
  if (channel) { sb.removeChannel(channel); channel = null; }
  S = Object.assign(freshState(), { guest:true }); L = {}; pending = []; feedTab = 'foryou'; booting = false;
  if (!location.hash || location.hash === '#') location.hash = '#/home'; else render();
  subscribe();
}
function leaveGuest(mode){
  localStorage.removeItem(GUEST_KEY);
  if (channel) { sb.removeChannel(channel); channel = null; }
  $('#modal')?.remove(); document.body.style.overflow = '';
  S = freshState(); L = {}; authMode = mode; history.replaceState(null, '', location.pathname); render();
}

V.guestSettings = () => headerHTML('Settings') + `
  <div class="box" style="border:0;border-radius:0"><h3>Display</h3>
  ${['system','light','dark'].map(t => `<label class="ucell" style="cursor:pointer"><div class="c"><div class="n">${t==='system'?'Use device setting':t[0].toUpperCase()+t.slice(1)}</div></div><input type="radio" name="th" value="${t}" ${S.theme===t?'checked':''} data-theme style="width:20px;height:20px;accent-color:var(--accent)"></label>`).join('')}
  <h3 style="border-top:1px solid var(--border)">Account</h3>
  <div class="ucell" data-signup><div class="c"><div class="n">Create account</div><div class="h">You're browsing as a guest</div></div></div>
  <div class="ucell" data-signin><div class="c"><div class="n">Sign in</div></div></div>
  <div class="foot" style="padding-top:20px">oNet 1.2</div></div>`;

/* ---------- Banned screen ---------- */
const RULES = {
  abuse:['Abuse and harassment','Do not threaten, target, or repeatedly harass people; hateful conduct aimed at protected groups is also restricted.'],
  violence:['Violence and criminal activity','Content that threatens or glorifies violence, promotes terrorism, or facilitates serious criminal activity may violate the rules.'],
  child_safety:['Child safety','Any sexual exploitation or abuse involving minors is prohibited and may be reported to law enforcement.'],
  private_info:['Private information','Sharing someone’s sensitive personal information without permission, such as a home address, private phone number, or financial details, can violate the rules.'],
  spam:['Platform manipulation and spam','Do not use fake accounts, coordinated engagement, mass-following, repetitive posts, scams, or automation intended to artificially inflate reach.'],
  impersonation:['Impersonation and authenticity','Do not pretend to be another person, organization, or public institution in a deceptive way. Misleading identity or coordinated inauthentic behavior can trigger enforcement.'],
  synthetic_media:['Synthetic or manipulated media','Deceptively edited or AI-generated media may be restricted, especially when it could cause serious harm or mislead people about real events.'],
  copyright:['Copyright and trademarks','Posting material you do not own may lead to takedowns or account penalties, particularly after a valid rights-holder complaint.'],
  sensitive:['Sensitive content','Adult content, graphic violence, and other sensitive material may require labeling or may be restricted in certain locations and contexts.'],
  security:['Platform use and security','Attempts to evade enforcement, compromise accounts, abuse the API, or interfere with oNet’s systems are prohibited.'],
};
const isBanned = u => !!(u && u.banned_at && (!u.banned_until || new Date(u.banned_until) > new Date()));
function bannedScreen(u){
  const fmt = d => new Date(d).toLocaleDateString(undefined, { day:'numeric', month:'long', year:'numeric' });
  const [rt, rd] = RULES[u.ban_reason] || ['Breaking the oNet Rules', 'This account broke one or more of the oNet Rules below.'];
  $('#app').innerHTML = `<div class="onb ban"><div class="ban-in">
    <div class="ban-logo">${WORDMARK}</div>
    <div class="ban-icon"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 0 1 6.32 12.9L7.1 5.68A7.96 7.96 0 0 1 12 4Zm0 16a8 8 0 0 1-6.32-12.9L16.9 18.32A7.96 7.96 0 0 1 12 20Z"/></svg></div>
    <h1>Your account is suspended</h1>
    <p class="ban-lead">After careful review, we determined that <b>@${esc(u.handle)}</b> broke the oNet Rules. ${u.banned_until ? `You can use oNet again on <b>${fmt(u.banned_until)}</b>.` : 'This suspension is permanent.'}</p>
    <div class="ban-card">
      <div class="ban-row"><span>Account</span><b>${esc(u.name)} · @${esc(u.handle)}</b></div>
      <div class="ban-row"><span>Suspended on</span><b>${fmt(u.banned_at)}</b></div>
      <div class="ban-row"><span>Duration</span><b>${u.banned_until ? 'Until ' + fmt(u.banned_until) : 'Permanent'}</b></div>
      <div class="ban-row col"><span>Rule broken</span><b class="ban-rule">${esc(rt)}</b><p>${esc(rd)}</p></div>
    </div>
    <p class="ban-note">While suspended you can't post, reply, like, repost, follow, bookmark or send messages.</p>
    <details class="ban-rules"><summary>The oNet Rules</summary><ul>${Object.entries(RULES).map(([k,[t,d]]) => `<li class="${k===u.ban_reason?'hit':''}"><b>${t}</b> — ${d}</li>`).join('')}</ul></details>
    <button class="btn btn-o" data-banout>Sign out</button>
  </div></div>`;
}

/* ---------- Auth screens ---------- */
let authMode = 'signup';
function authScreen(msg){
  const su = authMode === 'signup';
  $('#app').innerHTML = `<div class="onb"><div class="onb-in"><div class="onb-mark">${WORDMARK}</div><div class="onb-form">
    <h1>Happening now</h1><h2>${su ? 'Join oNet today.' : 'Sign in to oNet'}</h2>
    ${msg ? `<div class="box" style="padding:12px 16px;margin-bottom:12px;border-color:var(--accent);background:var(--accent-soft)">${msg}</div>` : ''}
    <form id="authf">
      ${su ? `<label class="field"><span>Name</span><input name="name" maxlength="50" required autocomplete="name"></label>
      <label class="field"><span>Username</span><input name="handle" maxlength="15" required pattern="[A-Za-z0-9_]{3,15}" autocapitalize="off" autocorrect="off" placeholder="3–15 letters, numbers or _"></label>` : ''}
      <label class="field"><span>Email</span><input name="email" type="email" required autocomplete="email" autocapitalize="off"></label>
      <label class="field"><span>Password</span><input name="password" type="password" required minlength="6" autocomplete="${su?'new-password':'current-password'}"></label>
      <button class="btn btn-p" id="authbtn">${su ? 'Create account' : 'Sign in'}</button></form>
    ${su ? '' : `<button class="btn btn-o" style="margin-top:12px" data-forgot>Forgot password?</button>`}
    <div class="orline"><span>or</span></div>
    <button class="btn btn-o" data-guest>Continue as guest</button>
    <div class="fine" style="margin-top:6px">Look around without an account. Guests can read posts but can't like, post or follow.</div>
    <div class="fine" style="font-size:15px;margin-top:24px">${su ? 'Already have an account?' : "Don't have an account?"} <a href="#" data-authmode>${su ? 'Sign in' : 'Sign up'}</a></div>
    ${su ? '<div class="fine">By signing up, you agree to be excellent to each other. No hate, harassment or spam.</div>' : ''}</div></div></div>`;
  const f = $('#authf');
  if (su) {
    f.name.addEventListener('input', () => { if (!f.handle.dataset.touched) f.handle.value = f.name.value.replace(/[^A-Za-z0-9_]/g,'').slice(0,15).toLowerCase(); });
    f.handle.addEventListener('input', () => f.handle.dataset.touched = 1);
  }
  f.onsubmit = async e => {
    e.preventDefault(); const b = $('#authbtn'); b.disabled = true;
    try {
      const email = f.email.value.trim(), password = f.password.value;
      if (su) {
        const handle = f.handle.value.trim(), name = f.name.value.trim();
        if (!(await q(sb.rpc('handle_available', {h:handle})))) throw new Error(`@${handle} is taken or not allowed. Try another username.`);
        const data = await q(sb.auth.signUp({ email, password, options: { data: { handle, name } } }));
        if (!data.session) { authMode = 'signin'; return authScreen(`Almost done! We sent a confirmation link to <b>${esc(email)}</b>. Open it, then sign in here.`); }
      } else {
        await q(sb.auth.signInWithPassword({ email, password }));
      }
    } catch (err) { toast(errMsg(err)); b.disabled = false; }
  };
}

/* ---------- Shell & router ---------- */
const unreadDMCount = () => Object.values(S.unreadDMs).filter(n => n > 0).length;
function guestShell(route, content){
  const on = h => route === h || (h === 'explore' && route === 'search');
  return `<div class="shell">
    <header class="side"><a class="logo-btn" href="#/home" data-top>${MARK}</a>
      <nav class="nav">${[['home','Home','home','homeF'],['explore','Explore','search','search'],['settings','Settings','gear','gear']].map(([h,l,i,iF]) => `<a href="#/${h}" class="${on(h)?'on':''}"><span class="icw">${ic(on(h)?iF:i)}</span><span>${l}</span></a>`).join('')}</nav>
      <button class="post-btn" data-signup>Sign up</button>
      <div class="me-chip" data-signin>${avatar(GUEST,40,false)}<div class="c" style="flex:1;min-width:0"><div style="font-weight:700">Guest</div><div style="color:var(--muted)">Sign in</div></div></div>
    </header>
    <main class="main" id="main">${content}</main>
    <aside class="aside">${route!=='explore'&&route!=='search'?`<div class="search"><label>${ic('search')}<input placeholder="Search" data-searchbox></label></div>`:'<div></div>'}
      <div class="box" style="padding:16px"><h3 style="padding:0 0 8px">New to oNet?</h3><div style="color:var(--muted);font-size:13px;margin-bottom:16px">Sign up now to join the conversation.</div>
        <button class="btn btn-p" style="width:100%;height:40px" data-signup>Create account</button><button class="btn btn-o" style="width:100%;height:40px;margin-top:10px" data-signin>Sign in</button></div>
      <div class="box"><h3>What's happening</h3>${trendsBox(5)}<a class="showmore" href="#/explore">Show more</a></div>
      <div class="foot">© 2026 oNet</div></aside>
  </div>
  <nav class="tabbar">${[['#/home','home','homeF','home'],['#/explore','search','search','explore'],['#/settings','gear','gear','settings']].map(([h,i,iF,r]) => `<a href="${h}">${ic(on(r)?iF:i)}</a>`).join('')}<a href="#" data-signin>${ic('user')}</a></nav>`;
}
function shell(route, content){
  if (S.guest) return guestShell(route, content);
  const u = me(); const nN = S.unreadNotes, nD = unreadDMCount();
  const nav = [['#/home','Home','home','homeF'],['#/explore','Explore','search','search'],['#/notifications','Notifications','bell','bellF',nN],['#/messages','Messages','mail','mailF',nD],['#/bookmarks','Bookmarks','bookmark','bookmarkF'],['#/u/'+u.handle,'Profile','user','userF'],['#/settings','Settings','gear','gear']];
  const active = h => route === h.slice(2).split('/')[0] || (h==='#/explore' && route==='search');
  const isOn = h => h.startsWith('#/u/') ? decodeURIComponent(location.hash).toLowerCase() === h.toLowerCase() : active(h);
  const badge = b => b ? `<span class="badge-n">${b > 99 ? '99+' : b}</span>` : '';
  const chat = route === 'dm';
  return `<div class="shell">
    <header class="side"><a class="logo-btn" href="#/home" data-top>${MARK}</a>
      <nav class="nav">${nav.map(([h,l,i,iF,b]) => `<a href="${esc(h)}" class="${isOn(h)?'on':''}"><span class="icw">${ic(isOn(h)?iF:i)}${badge(b)}</span><span>${l}</span></a>`).join('')}</nav>
      <button class="post-btn" data-compose>Post</button>
      <div class="me-chip" data-go="#/u/${esc(u.handle)}">${avatar(u,40,false)}<div class="c" style="flex:1;min-width:0"><div style="font-weight:700">${esc(u.name)}</div><div style="color:var(--muted)">@${esc(u.handle)}</div></div><span class="dots">${ic('more')}</span></div>
    </header>
    <main class="main${chat?' nochrome':''}" id="main">${content}</main>
    <aside class="aside">${route!=='explore'&&route!=='search'?`<div class="search"><label>${ic('search')}<input placeholder="Search" data-searchbox></label></div>`:'<div></div>'}
      <div class="box"><h3>What's happening</h3>${trendsBox(5)}<a class="showmore" href="#/explore">Show more</a></div>
      <div class="box"><h3>Who to follow</h3>${whoBox(3)}<a class="showmore" href="#/explore">Show more</a></div>
      <div class="foot">Be kind · Report abuse from any post's ••• menu · © 2026 oNet</div></aside>
  </div>
  ${chat ? '' : `<button class="fab" data-compose aria-label="Post">${ic('feather')}</button>
  <nav class="tabbar">${[['#/home','home','homeF'],['#/explore','search','search'],['#/notifications','bell','bellF',nN],['#/messages','mail','mailF',nD]].map(([h,i,iF,b]) => `<a href="${h}">${ic(active(h)?iF:i)}${badge(b)}</a>`).join('')}</nav>`}`;
}

let lastRoute = '', booting = true;
function render(keepScroll){
  applyTheme();
  if (S.me && isBanned(me())) return bannedScreen(me());
  if (booting) { $('#app').innerHTML = `<div class="onb"><div class="onb-mark">${MARK.replace('class="mark"','class="mark big"')}</div></div>`; return; }
  if (!S.me && !S.guest) return authScreen();
  if (!me()) { $('#app').innerHTML = SPIN; return; }
  const [r, a] = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
  const wall = t => () => guestWall(t);
  const views = S.guest ? {home:V.home, post:()=>V.post(a), u:()=>V.user(decodeURIComponent(a||'')), explore:V.explore, search:()=>V.search(a), settings:V.guestSettings,
      notifications:wall('Notifications'), messages:wall('Messages'), dm:wall('Messages'), bookmarks:wall('Bookmarks')} : {home:V.home, post:()=>V.post(a), u:()=>V.user(decodeURIComponent(a||'')), explore:V.explore, search:()=>V.search(a), notifications:V.notifications, messages:V.messages, dm:()=>V.dm(decodeURIComponent(a||'')), bookmarks:V.bookmarks, settings:V.settings};
  // remember focus so background refreshes don't interrupt typing
  const ae = document.activeElement; let focus = null;
  if (ae && /TEXTAREA|INPUT/.test(ae.tagName)) {
    const host = ae.closest('[data-composer]');
    focus = { sel: host ? `[data-composer="${host.dataset.composer}"] textarea` : ae.matches('[data-dmform] input') ? '[data-dmform] input' : ae.matches('[data-searchbox]') ? '#main [data-searchbox]' : null, s: ae.selectionStart, e: ae.selectionEnd, v: ae.value };
  }
  const prevMsgs = $('#msgs'); const atBottom = prevMsgs && prevMsgs.scrollHeight - prevMsgs.scrollTop - prevMsgs.clientHeight < 80;
  usedKeys = new Set();
  const key = location.hash, y = window.scrollY;
  $('#app').innerHTML = shell(r, (views[r] || V.home)());
  if (keepScroll && key === lastRoute) window.scrollTo(0, y); else if (key !== lastRoute) window.scrollTo(0, 0);
  const firstVisit = key !== lastRoute; lastRoute = key;
  bindComposers();
  if (focus && focus.sel && !$('#modal')) { const el = $(focus.sel); if (el) { if (focus.sel.includes('[data-dmform]') || focus.sel.includes('searchbox')) el.value = focus.v; el.focus(); try { el.setSelectionRange(focus.s, focus.e); } catch(e){} } }
  if (r === 'dm') { const m = $('#msgs'); if (m && (firstVisit || atBottom !== false)) m.scrollTop = m.scrollHeight; }
}
function refresh(){ if ($('#modal') || $('.menu') || $('#drw')) { refresh.later = true; return; } render(true); }
function updateBadges(){
  $$('.nav a, .tabbar a').forEach(a => {
    const h = a.getAttribute('href'); const n = h === '#/notifications' ? S.unreadNotes : h === '#/messages' ? unreadDMCount() : null;
    if (n === null) return; const host = $('.icw', a) || a; let b = $('.badge-n', host);
    if (!n) { b?.remove(); return; } if (!b) { host.insertAdjacentHTML('beforeend', '<span class="badge-n"></span>'); b = $('.badge-n', host); } b.textContent = n > 99 ? '99+' : n;
  });
  try { window.Capacitor?.Plugins?.App && document.title; } catch(e){}
}
window.addEventListener('hashchange', () => {
  const r = location.hash.split('/')[1];
  if (r !== 'u') profTab = 'posts';
  $('.menu')?.remove();
  render();
});

/* ---------- Composer ---------- */
const drafts = {};
function bindComposers(root=document){
  $$('[data-composer]', root).forEach(c => {
    const id = c.dataset.composer, ta = $('textarea', c), btn = $('[data-submit]', c);
    const d = drafts[id] = drafts[id] || {text:'', img:null, busy:false};
    ta.value = d.text;
    const upd = () => {
      d.text = ta.value; ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px';
      const len = [...ta.value].length;
      $('.ring-slot', c).innerHTML = len ? ringSVG(len) : '';
      btn.disabled = d.busy || (!ta.value.trim() && !d.img) || len > 280;
      btn.textContent = d.busy ? 'Posting…' : (c.dataset.replyto ? 'Reply' : 'Post');
      $('.att-slot', c).innerHTML = d.img ? `<div class="att"><img src="${d.img}"><button data-rmimg>${ic('close')}</button></div>` : '';
    };
    ta.addEventListener('input', upd); upd();
    $('[data-file]', c).addEventListener('change', e => { const f = e.target.files[0]; if (f) shrinkImage(f).then(src => { d.img = src; upd(); }); e.target.value = ''; });
    c.addEventListener('click', async e => {
      if (e.target.closest('[data-rmimg]')) { d.img = null; upd(); }
      if (e.target.closest('[data-emoji]')) { const em = ['😂','🔥','✨','🙌','💙','👀','🎉','😎','🤯','🫡'][Math.floor(Math.random()*10)]; ta.setRangeText(em, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus(); upd(); }
      if (e.target.closest('[data-submit]')) {
        if (btn.disabled) return;
        d.busy = true; upd();
        try {
          await createPost(ta.value.trim(), d.img, c.dataset.replyto || null);
          drafts[id] = {text:'', img:null, busy:false};
          if (c.closest('.modal-bg')) closeModal(); else refresh();
        } catch (err) { d.busy = false; upd(); toast(errMsg(err)); }
      }
    });
    if (c.closest('.modal-bg')) setTimeout(() => ta.focus(), 50);
  });
}
function shrinkImage(file, max = 1280){
  return new Promise((res, rej) => { const r = new FileReader(); r.onerror = rej; r.onload = () => { const img = new Image(); img.onerror = () => { toast("That image couldn't be opened"); rej(); }; img.onload = () => {
    const s = Math.min(1, max / Math.max(img.width, img.height)); const cv = document.createElement('canvas');
    cv.width = Math.round(img.width*s); cv.height = Math.round(img.height*s); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); res(cv.toDataURL('image/jpeg', .85)); }; img.src = r.result; }; r.readAsDataURL(file); });
}
async function uploadImage(dataUrl, kind){
  const blob = await (await fetch(dataUrl)).blob();
  const path = `${S.me}/${kind}-${Date.now().toString(36)}${Math.random().toString(36).slice(2,8)}.jpg`;
  await q(sb.storage.from('media').upload(path, blob, { contentType:'image/jpeg', cacheControl:'31536000' }));
  return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
}

/* ---------- Actions ---------- */
async function createPost(text, img, replyTo){
  const image_url = img ? await uploadImage(img, 'post') : null;
  const row = await q(sb.from('posts').insert({ author_id:S.me, text, image_url, reply_to:replyTo }).select(POST_SEL).single());
  addPost(row); haptic();
  me().posts_count++;
  if (replyTo) {
    const par = S.posts[replyTo]; if (par) par.reply_count++;
    const th = L['post:' + replyTo]; if (th && th.data) th.data.replies.push(row.id);
    invalidate('user:' + S.me + ':replies');
  } else {
    for (const t of ['foryou','following']) { const f = L['feed:' + t]; if (f && f.data) f.data.unshift({id:row.id, ts:row.ts || Date.parse(row.created_at)}); }
    invalidate('user:' + S.me); if (/#\w/.test(text)) invalidate('trends');
  }
  toast(replyTo ? 'Your reply was sent' : 'Your post was sent');
}
function setNum(btn, v){ const n = $('.n', btn); if (n) n.textContent = v ? fmtN(v) : ''; }
async function onLike(id, btn){
  const p = S.posts[id]; const on = !S.liked.has(id);
  on ? S.liked.add(id) : S.liked.delete(id); p.like_count += on ? 1 : -1; haptic();
  btn.classList.toggle('on', on); $('.bub', btn).innerHTML = ic(on?'heartF':'heart'); $('.bub', btn).classList.add('pop'); setNum(btn, p.like_count);
  const { error } = on ? await sb.from('likes').insert({user_id:S.me, post_id:id}) : await sb.from('likes').delete().eq('user_id', S.me).eq('post_id', id);
  if (error && error.code !== '23505') { on ? S.liked.delete(id) : S.liked.add(id); p.like_count += on ? -1 : 1; toast(errMsg(error)); refresh(); }
  invalidate('user:' + S.me + ':likes');
}
async function onRepost(id, btn){
  const p = S.posts[id]; const on = !S.reposted.has(id);
  on ? S.reposted.add(id) : S.reposted.delete(id); p.repost_count += on ? 1 : -1; haptic();
  btn.classList.toggle('on', on); $('.bub', btn).classList.add('pop'); setNum(btn, p.repost_count);
  toast(on ? 'Reposted' : 'Repost removed');
  const { error } = on ? await sb.from('reposts').insert({user_id:S.me, post_id:id}) : await sb.from('reposts').delete().eq('user_id', S.me).eq('post_id', id);
  if (error && error.code !== '23505') { on ? S.reposted.delete(id) : S.reposted.add(id); p.repost_count += on ? -1 : 1; toast(errMsg(error)); refresh(); }
  invalidate('feed:', 'user:' + S.me + ':posts');
}
async function onBookmark(id, btn){
  const on = !S.bookmarks.has(id); on ? S.bookmarks.add(id) : S.bookmarks.delete(id); haptic();
  btn.classList.toggle('on', on); $('.bub', btn).innerHTML = ic(on?'bookmarkF':'bookmark');
  toast(on ? 'Added to your Bookmarks' : 'Removed from your Bookmarks');
  const { error } = on ? await sb.from('bookmarks').insert({user_id:S.me, post_id:id}) : await sb.from('bookmarks').delete().eq('user_id', S.me).eq('post_id', id);
  if (error && error.code !== '23505') { on ? S.bookmarks.delete(id) : S.bookmarks.add(id); toast(errMsg(error)); refresh(); }
  invalidate('bookmarks');
}
async function onShare(id){
  const p = S.posts[id]; const u = S.users[p.author_id]; const text = `${u.name} (@${u.handle}) on oNet: "${p.text}"`;
  try { if (window.Capacitor?.Plugins?.Share) { await window.Capacitor.Plugins.Share.share({title:'oNet', text}); return; } } catch(e){ return; }
  if (navigator.share) { try { await navigator.share({title:'oNet', text}); } catch(e){} return; }
  try { await navigator.clipboard.writeText(text); toast('Copied to clipboard'); } catch(e){ toast('Sharing not available'); }
}
async function onFollow(uid){
  const u = S.users[uid]; const on = !isFollowing(uid);
  on ? S.following.add(uid) : S.following.delete(uid); haptic();
  u.followers_count += on ? 1 : -1; me().following_count += on ? 1 : -1;
  toast(on ? `You followed @${u.handle}` : `You unfollowed @${u.handle}`); refresh();
  const { error } = on ? await sb.from('follows').insert({follower_id:S.me, followee_id:uid}) : await sb.from('follows').delete().eq('follower_id', S.me).eq('followee_id', uid);
  if (error && error.code !== '23505') { on ? S.following.delete(uid) : S.following.add(uid); u.followers_count += on ? -1 : 1; me().following_count += on ? -1 : 1; toast(errMsg(error)); refresh(); }
  invalidate('feed:following');
}
async function onBlock(uid, block){
  const u = S.users[uid];
  if (block && !confirm(`Block @${u.handle}? They won't be able to message you, and you won't see their posts.`)) return;
  const { error } = block ? await sb.from('blocks').insert({blocker_id:S.me, blocked_id:uid}) : await sb.from('blocks').delete().eq('blocker_id', S.me).eq('blocked_id', uid);
  if (error && error.code !== '23505') return toast(errMsg(error));
  if (block) { S.blocked.add(uid); if (S.following.delete(uid)) { me().following_count--; u.followers_count--; } } else S.blocked.delete(uid);
  toast(block ? `@${u.handle} has been blocked` : `@${u.handle} has been unblocked`);
  invalidate('feed:', 'blocked'); refresh();
}
async function onReport(postId, uid){
  const reason = prompt('Why are you reporting this? (spam, harassment, hate, violence, other)');
  if (reason === null) return;
  const { error } = await sb.from('reports').insert({ post_id: postId || null, profile_id: uid || null, reason: (reason.trim() || 'unspecified').slice(0, 500) });
  if (error) return toast(errMsg(error));
  toast('Thanks — our team will review this report');
  if (uid && !S.blocked.has(uid) && confirm(`Also block @${S.users[uid]?.handle}?`)) onBlock(uid, true);
}
async function deletePost(id){
  if (!confirm("Delete post? This can't be undone.")) return;
  const p = S.posts[id];
  const { error } = await sb.from('posts').delete().eq('id', id);
  if (error) return toast(errMsg(error));
  delete S.posts[id]; me().posts_count = Math.max(0, me().posts_count - 1);
  if (p?.reply_to && S.posts[p.reply_to]) S.posts[p.reply_to].reply_count--;
  toast('Your post was deleted'); invalidate('');
  if (location.hash === '#/post/' + id) history.back(); else refresh();
}

/* ---------- DMs ---------- */
async function sendDM(to, text){
  const e = L['chat:' + to];
  const tmp = { id:'tmp' + Date.now(), sender_id:S.me, recipient_id:to, text, created_at:new Date().toISOString() };
  if (e && e.data) e.data.push(tmp); refresh(); haptic();
  const { data, error } = await sb.from('messages').insert({ recipient_id:to, text }).select().single();
  if (e && e.data) { const i = e.data.indexOf(tmp); if (i >= 0) { if (error) e.data.splice(i, 1); else if (e.data.some(m => m.id === data.id)) e.data.splice(i, 1); else e.data[i] = data; } }
  if (error) { toast(error.code === '42501' ? "You can't message this account." : errMsg(error)); }
  invalidate('convs'); refresh();
}

/* ---------- Modals & menus ---------- */
function openModal(html){ $('#modal')?.remove(); document.body.insertAdjacentHTML('beforeend', `<div class="modal-bg" id="modal"><div class="modal">${html}</div></div>`); document.body.style.overflow='hidden'; bindComposers($('#modal')); }
function closeModal(){ $('#modal')?.remove(); document.body.style.overflow=''; if (S.me) render(true); }
function composeModal(replyTo){
  const p = replyTo && S.posts[replyTo];
  openModal(`<div class="mh"><button class="back" data-close>${ic('close')}</button><span></span></div>
    ${p ? `<div style="padding:0 16px">${postHTML(p,{parent:true, noacts:true}).replace('data-post=', 'data-x=')}</div><div style="padding:0 16px 0 72px;color:var(--muted)">Replying to <a>@${esc(S.users[p.author_id].handle)}</a></div>` : ''}
    ${composerHTML(p ? 'mreply-'+replyTo : 'modal', p ? 'Post your reply' : "What's happening?!", replyTo)}`);
}
function editProfile(){
  const u = me();
  openModal(`<div class="mh"><div style="display:flex;align-items:center;gap:24px"><button class="back" data-close>${ic('close')}</button><b style="font-size:20px">Edit profile</b></div><button class="btn btn-d" data-saveprofile>Save</button></div>
    <label style="display:block;cursor:pointer"><div class="banner" id="ebanner" style="${u.banner_url?`background-image:url('${esc(u.banner_url)}')`:`background:linear-gradient(135deg,${esc(u.color)},#0e0f12)`}"></div><input type="file" accept="image/*" hidden data-bannerfile></label>
    <div class="pf" style="padding-bottom:0"><label class="avwrap" style="cursor:pointer;display:inline-flex" id="eav">${avatar(u,134,false)}<input type="file" accept="image/*" hidden data-avfile></label></div>
    <div style="padding:0 16px;color:var(--muted);font-size:13px">Tap the banner or photo to change it</div>
    <label class="field"><span>Name</span><input id="e-name" value="${esc(u.name)}" maxlength="50"></label>
    <label class="field"><span>Bio</span><textarea id="e-bio" rows="3" maxlength="160">${esc(u.bio)}</textarea></label>
    <label class="field"><span>Location</span><input id="e-loc" value="${esc(u.location)}" maxlength="30"></label>
    <label class="field"><span>Website</span><input id="e-web" value="${esc(u.website)}" maxlength="100"></label><div style="height:16px"></div>`);
  const tmp = {};
  $('[data-avfile]').onchange = e => e.target.files[0] && shrinkImage(e.target.files[0], 400).then(s => { tmp.avatar = s; const a = $('#eav .av'); a.style.backgroundImage = `url(${s})`; a.textContent = ''; });
  $('[data-bannerfile]').onchange = e => e.target.files[0] && shrinkImage(e.target.files[0], 1500).then(s => { tmp.banner = s; $('#ebanner').style.background = `center/cover url(${s})`; });
  $('[data-saveprofile]').onclick = async ev => {
    const b = ev.currentTarget; b.disabled = true; b.textContent = 'Saving…';
    try {
      const upd = { name: $('#e-name').value.trim() || u.name, bio: $('#e-bio').value.trim(), location: $('#e-loc').value.trim(), website: $('#e-web').value.trim() };
      if (tmp.avatar) upd.avatar_url = await uploadImage(tmp.avatar, 'avatar');
      if (tmp.banner) upd.banner_url = await uploadImage(tmp.banner, 'banner');
      addUser(await q(sb.from('profiles').update(upd).eq('id', S.me).select().single()));
      closeModal(); toast('Profile saved');
    } catch (err) { b.disabled = false; b.textContent = 'Save'; toast(errMsg(err)); }
  };
}
function newDM(){
  openModal(`<div class="mh"><div style="display:flex;align-items:center;gap:24px"><button class="back" data-close>${ic('close')}</button><b style="font-size:20px">New message</b></div></div>
    <div class="search" style="padding:0 16px 8px;position:static"><label>${ic('search')}<input id="dmq" placeholder="Search people"></label></div><div id="dmlist"></div>`);
  let t;
  const draw = async () => {
    const s = cleanQ($('#dmq').value);
    let rows;
    if (s) rows = await q(sb.from('profiles').select('*').or(`handle.ilike.%${s}%,name.ilike.%${s}%`).neq('id', S.me).limit(20)).catch(() => []);
    else rows = Object.values(S.users).filter(u => isFollowing(u.id)).slice(0, 20);
    rows.forEach(addUser);
    if (!$('#dmlist')) return;
    $('#dmlist').innerHTML = rows.filter(u => u.id !== S.me && !hidden(u.id)).map(u => `<div class="ucell" data-dmto="${esc(u.handle)}">${avatar(u,40,false)}<div class="c"><div class="n">${esc(u.name)}${vbadge(u)}</div><div class="h">@${esc(u.handle)}</div></div></div>`).join('') ||
      `<div class="trend"><div class="s">${s ? 'No people found' : 'Search for someone to message'}</div></div>`;
  };
  $('#dmq').oninput = () => { clearTimeout(t); t = setTimeout(draw, 250); }; draw(); setTimeout(() => $('#dmq').focus(), 50);
}
function showMenu(anchor, items, onPick){
  $('.menu')?.remove();
  const r = anchor.getBoundingClientRect();
  document.body.insertAdjacentHTML('beforeend', `<div class="menu" style="top:${Math.min(r.bottom, innerHeight - 60*items.length - 10)}px;right:${Math.max(8, innerWidth - r.right)}px">${items.map(([i,l,a,c]) => `<button data-ma="${a}" class="${c||''}">${ic(i)}${esc(l)}</button>`).join('')}</div>`);
  const m = $('.menu');
  m.onclick = e => { const a = e.target.closest('[data-ma]')?.dataset.ma; closeMenu(); if (a) onPick(a); };
  setTimeout(() => document.addEventListener('click', function h(e){ if (!e.target.closest('.menu')) { closeMenu(); } document.removeEventListener('click', h, true); }, true));
}
function closeMenu(){ $('.menu')?.remove(); if (refresh.later) { refresh.later = false; refresh(); } }
function postMenu(id, anchor){
  const p = S.posts[id]; const u = S.users[p.author_id];
  const items = p.author_id === S.me ? [['trash','Delete','del','danger']] :
    [['person', `${isFollowing(u.id)?'Unfollow':'Follow'} @${u.handle}`, 'fol'], ['mail', `Message @${u.handle}`, 'msg'], ['close', `Block @${u.handle}`, 'block', 'danger'], ['bell', 'Report post', 'report', 'danger']];
  items.push(['link','Copy text','copy']);
  showMenu(anchor, items, a => {
    if (a === 'del') deletePost(id);
    if (a === 'fol') onFollow(u.id);
    if (a === 'msg') location.hash = '#/dm/' + u.handle;
    if (a === 'block') onBlock(u.id, true);
    if (a === 'report') onReport(id, u.id);
    if (a === 'copy') navigator.clipboard?.writeText(p.text).then(() => toast('Copied to clipboard'));
  });
}
function userMenu(uid, anchor){
  const u = S.users[uid]; const b = S.blocked.has(uid);
  showMenu(anchor, [[b ? 'person' : 'close', `${b ? 'Unblock' : 'Block'} @${u.handle}`, 'block', b ? '' : 'danger'], ['bell', `Report @${u.handle}`, 'report', 'danger'], ['link', 'Copy username', 'copy']], a => {
    if (a === 'block') onBlock(uid, !b);
    if (a === 'report') onReport(null, uid);
    if (a === 'copy') navigator.clipboard?.writeText('@' + u.handle).then(() => toast('Copied to clipboard'));
  });
}
function drawer(){
  const u = me();
  if (S.guest) {
    document.body.insertAdjacentHTML('beforeend', `<div class="drawer-bg" id="dbg"></div><div class="drawer" id="drw">${avatar(GUEST,40,false)}<div class="nm">Guest</div><div style="color:var(--muted);margin-bottom:20px">Browsing without an account</div>
      <a href="#" data-signup>${ic('person')}Create account</a><a href="#" data-signin>${ic('user')}Sign in</a><a href="#/settings">${ic('gear')}Settings</a>
      <a href="#" data-darktoggle>${ic('moon')}${document.documentElement.classList.contains('dark')?'Light mode':'Dark mode'}</a></div>`);
    $('#dbg').onclick = () => { $('#dbg')?.remove(); $('#drw')?.remove(); };
    $('#drw').onclick = e => { if (e.target.closest('[data-darktoggle]')) { e.preventDefault(); setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark'); }
      if (e.target.closest('[data-signup],[data-signin]')) return; $('#dbg')?.remove(); $('#drw')?.remove(); };
    return;
  }
  document.body.insertAdjacentHTML('beforeend', `<div class="drawer-bg" id="dbg"></div><div class="drawer" id="drw">${avatar(u,40,false)}<div class="nm">${esc(u.name)}</div><div style="color:var(--muted)">@${esc(u.handle)}</div>
    <div class="cnt"><span><b>${fmtN(u.following_count)}</b> Following</span><span><b>${fmtN(u.followers_count)}</b> Followers</span></div>
    <a href="#/u/${esc(u.handle)}">${ic('user')}Profile</a><a href="#/bookmarks">${ic('bookmark')}Bookmarks</a><a href="#/messages">${ic('mail')}Messages</a><a href="#/settings">${ic('gear')}Settings</a>
    <a href="#" data-darktoggle>${ic('moon')}${document.documentElement.classList.contains('dark')?'Light mode':'Dark mode'}</a></div>`);
  const close = () => { $('#dbg')?.remove(); $('#drw')?.remove(); if (refresh.later) { refresh.later = false; refresh(); } };
  $('#dbg').onclick = close;
  $('#drw').onclick = e => { if (e.target.closest('[data-darktoggle]')) { e.preventDefault(); setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark'); } close(); };
}
function setTheme(t){ S.theme = t; localStorage.setItem('onet:theme', t); applyTheme(); }

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const t = e.target, c = s => t.closest(s);
  let el;
  if (c('[data-close]') || t.id === 'modal') return closeModal();
  if (c('[data-authmode]')) { e.preventDefault(); authMode = authMode === 'signup' ? 'signin' : 'signup'; return authScreen(); }
  if (c('[data-forgot]')) { const em = $('#authf')?.email.value.trim(); if (!em) return toast('Enter your email first');
    sb.auth.resetPasswordForEmail(em).then(({error}) => toast(error ? errMsg(error) : 'Check your email for a reset link')); return; }
  if (c('[data-guest]')) { e.preventDefault(); return startGuest(); }
  if (c('[data-signup]')) { e.preventDefault(); return leaveGuest('signup'); }
  if (c('[data-signin]')) { e.preventDefault(); return leaveGuest('signin'); }
  if (S.guest) {
    if (c('[data-needauth],[data-like],[data-rt],[data-bm],[data-reply],[data-follow],[data-dm],[data-umenu],[data-compose],[data-newdm],[data-editprofile]')) { e.stopPropagation(); return guestPrompt(); }
    if ((el = c('[data-menu]'))) { e.stopPropagation(); const p = S.posts[el.dataset.menu];
      return showMenu(el, [['link','Copy text','copy'], ['person','Sign up to do more','join']], a => { if (a === 'copy') navigator.clipboard?.writeText(p.text).then(() => toast('Copied to clipboard')); else guestPrompt(); }); }
    if (c('[data-drawer]')) return drawer();
  }
  if (!S.me && !S.guest) return;
  if ((el = c('[data-like]'))) { e.stopPropagation(); return onLike(el.dataset.like, el); }
  if ((el = c('[data-rt]'))) { e.stopPropagation(); return onRepost(el.dataset.rt, el); }
  if ((el = c('[data-bm]'))) { e.stopPropagation(); return onBookmark(el.dataset.bm, el); }
  if ((el = c('[data-share]'))) { e.stopPropagation(); return onShare(el.dataset.share); }
  if ((el = c('[data-reply]'))) { e.stopPropagation(); if (location.hash === '#/post/'+el.dataset.reply) return $('[data-composer] textarea')?.focus(); return composeModal(el.dataset.reply); }
  if ((el = c('[data-menu]'))) { e.stopPropagation(); return postMenu(el.dataset.menu, el); }
  if ((el = c('[data-umenu]'))) { e.stopPropagation(); return userMenu(el.dataset.umenu, el); }
  if ((el = c('[data-follow]'))) { e.stopPropagation(); return onFollow(el.dataset.follow); }
  if ((el = c('[data-unblock]'))) { e.stopPropagation(); return onBlock(el.dataset.unblock, false); }
  if ((el = c('[data-dmto]'))) { closeModal(); location.hash = '#/dm/' + el.dataset.dmto; return; }
  if ((el = c('[data-dm]'))) { location.hash = '#/dm/' + el.dataset.dm; return; }
  if (c('[data-newdm]')) return newDM();
  if (c('[data-compose]')) return composeModal();
  if (c('[data-editprofile]')) return editProfile();
  if (c('[data-drawer]')) return drawer();
  if (c('[data-retry]')) { invalidate(''); for (const k of Object.keys(L)) if (L[k].err) delete L[k]; return render(true); }
  if (c('[data-back]')) { if (history.length > 1) history.back(); else location.hash = '#/home'; return; }
  if (c('[data-banout]')) { sb.auth.signOut(); return; }
  if (c('[data-logout]')) { if (confirm('Log out of oNet?')) sb.auth.signOut(); return; }
  if (c('[data-deleteacct]')) {
    if (prompt('This permanently deletes your account, posts and messages. Type DELETE to confirm.') !== 'DELETE') return;
    deleteAccount(); return;
  }
  if ((el = c('[data-tab]'))) { feedTab = el.dataset.tab; return render(); }
  if ((el = c('[data-ptab]'))) { profTab = el.dataset.ptab; return refresh(); }
  if (c('[data-more]')) { loadMore(); return; }
  if (c('[data-shownew]')) { showPending(); return; }
  if ((el = c('[data-top]')) && location.hash.replace(/^#\/?/, '').startsWith('home') || (el && !location.hash)) { e.preventDefault(); if (pending.length) return showPending(); invalidate('feed:'); render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
  if (c('[data-stop]') || c('a') || c('[data-composer]') || c('.modal')) return;
  if ((el = c('[data-go]'))) { e.stopPropagation(); location.hash = el.dataset.go; return; }
  if ((el = c('[data-post]')) && !el.hasAttribute('data-nonav')) { if (getSelection().toString()) return; location.hash = '#/post/' + el.dataset.post; }
});
async function deleteAccount(){
  toast('Deleting your account…');
  try {
    const bucket = sb.storage.from('media');
    for (;;) { // remove the user's photos through the Storage API, 100 at a time
      const files = await q(bucket.list(S.me, { limit:100 }));
      if (!files.length) break;
      await q(bucket.remove(files.map(f => `${S.me}/${f.name}`)));
      if (files.length < 100) break;
    }
    await q(sb.rpc('delete_my_account'));
    toast('Your account was deleted');
    await sb.auth.signOut({ scope:'local' });
  } catch (err) { toast(errMsg(err)); }
}
async function loadMore(){
  const e = L['feed:' + feedTab]; if (!e || !e.data || e.more) return;
  const oldest = Math.min(...e.data.map(i => i.ts)); e.more = true;
  const b = $('[data-more]'); if (b) b.textContent = 'Loading…';
  try { const more = await loadFeed(feedTab, oldest); e.data.push(...more); if (!more.length) toast("You're all caught up"); }
  catch (err) { toast(errMsg(err)); }
  e.more = false; refresh();
}
function showPending(){
  for (const t of ['foryou','following']) { const f = L['feed:' + t]; if (!f || !f.data) continue;
    pending.forEach(id => { const p = S.posts[id]; if (p && (t === 'foryou' || isFollowing(p.author_id))) f.data.unshift({id, ts:p.ts}); }); }
  pending = []; feedTab = feedTab; if (!location.hash.includes('home')) location.hash = '#/home';
  render(true); window.scrollTo({top:0, behavior:'smooth'});
}
document.addEventListener('change', e => { if (e.target.matches('[data-theme]')) setTheme(e.target.value); });
document.addEventListener('keydown', e => {
  if (e.target.matches('[data-searchbox]') && e.key === 'Enter' && e.target.value.trim()) { location.hash = '#/search/' + encodeURIComponent(e.target.value.trim()); e.target.blur(); }
  if (e.key === 'Escape') { if ($('#modal')) closeModal(); closeMenu(); }
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') $('[data-submit]:not(:disabled)', e.target.closest('[data-composer]') || document)?.click();
});
document.addEventListener('submit', e => {
  if (e.target.matches('[data-dmform]')) { e.preventDefault(); const i = $('input', e.target); const v = i.value.trim(); if (!v) return; i.value = ''; sendDM(e.target.dataset.dmform, v); }
});
try { window.Capacitor?.Plugins?.App?.addListener('backButton', () => {
  if ($('#modal')) return closeModal(); if ($('#drw')) return $('#dbg').click(); if ($('.menu')) return closeMenu();
  if (location.hash && !/^#\/?home$/.test(location.hash) && history.length > 1) history.back(); else window.Capacitor.Plugins.App.exitApp(); }); } catch(e){}
try { window.Capacitor?.Plugins?.App?.addListener('appStateChange', s => { if (s.isActive && (S.me || S.guest)) { invalidate(''); if (S.me) refreshCounts(); refresh(); } }); } catch(e){}
setInterval(() => { if ((S.me || S.guest) && !document.hidden) refresh(); }, 60e3); // keep "2m ago" fresh

/* ---------- Session & realtime ---------- */
let channel = null;
async function refreshCounts(){
  const [{count:nn}, msgs] = await Promise.all([
    sb.from('notifications').select('id', {count:'exact', head:true}).eq('user_id', S.me).eq('read', false),
    sb.from('messages').select('sender_id').eq('recipient_id', S.me).eq('read', false).limit(500),
  ]);
  S.unreadNotes = nn || 0;
  S.unreadDMs = {}; (msgs.data || []).forEach(m => S.unreadDMs[m.sender_id] = (S.unreadDMs[m.sender_id] || 0) + 1);
  updateBadges();
}
async function startSession(session){
  const uid = session.user.id;
  localStorage.removeItem(GUEST_KEY); $('#modal')?.remove(); document.body.style.overflow = '';
  S = Object.assign(freshState(), { me:uid, email:session.user.email });
  L = {}; pending = []; feedTab = 'foryou';
  try {
    let prof = null;
    for (let i = 0; i < 5 && !prof; i++) { prof = await q(sb.from('profiles').select('*').eq('id', uid).maybeSingle()); if (!prof) await new Promise(r => setTimeout(r, 600)); }
    if (!prof) throw new Error('Your profile could not be loaded.');
    addUser(prof);
    const [fol, bms, blk] = await Promise.all([
      q(sb.from('follows').select('followee_id').eq('follower_id', uid)),
      q(sb.from('bookmarks').select('post_id').eq('user_id', uid)),
      q(sb.from('blocks').select('blocked_id').eq('blocker_id', uid)),
    ]);
    fol.forEach(r => S.following.add(r.followee_id)); bms.forEach(r => S.bookmarks.add(r.post_id)); blk.forEach(r => S.blocked.add(r.blocked_id));
    await refreshCounts();
  } catch (err) { console.error(err); toast(errMsg(err)); }
  booting = false;
  if (!location.hash || location.hash === '#') location.hash = '#/home'; else render();
  subscribe();
}
function subscribe(){
  if (channel) sb.removeChannel(channel);
  channel = sb.channel('onet-' + (S.me || 'guest-' + Math.random().toString(36).slice(2)))
    .on('postgres_changes', { event:'INSERT', schema:'public', table:'posts' }, async ({ new: r }) => {
      if (r.author_id === S.me || S.posts[r.id] || hidden(r.author_id)) return;
      const full = await q(sb.from('posts').select(POST_SEL).eq('id', r.id).maybeSingle()).catch(() => null); if (!full) return;
      addPost(full); if (/#\w/.test(full.text)) invalidate('trends');
      if (!r.reply_to) { pending.push(r.id); if (/^#?\/?(home)?$/.test(location.hash.replace('#/', '')) || location.hash === '#/home') refresh(); }
      else { const th = L['post:' + r.reply_to]; const par = S.posts[r.reply_to]; if (par) par.reply_count++;
        if (th && th.data && !th.data.replies.includes(r.id)) { th.data.replies.push(r.id); if (location.hash === '#/post/' + r.reply_to) refresh(); } }
    })
  if (S.guest) { channel.subscribe(); return; }
  channel
    .on('postgres_changes', { event:'INSERT', schema:'public', table:'notifications', filter:`user_id=eq.${S.me}` }, async ({ new: n }) => {
      if (hidden(n.actor_id)) return;
      S.unreadNotes++; invalidate('notes');
      if (!S.users[n.actor_id]) { const u = await q(sb.from('profiles').select('*').eq('id', n.actor_id).maybeSingle()).catch(() => null); addUser(u); }
      const who = S.users[n.actor_id]?.name || 'Someone';
      if (n.type === 'follow') { me().followers_count++; }
      toast({like:`${who} liked your post`, repost:`${who} reposted your post`, follow:`${who} followed you`, reply:`${who} replied to you`, mention:`${who} mentioned you`}[n.type]);
      if (location.hash === '#/notifications') refresh(); else updateBadges();
    })
    .on('postgres_changes', { event:'INSERT', schema:'public', table:'messages', filter:`recipient_id=eq.${S.me}` }, async ({ new: m }) => {
      if (hidden(m.sender_id)) return;
      if (!S.users[m.sender_id]) addUser(await q(sb.from('profiles').select('*').eq('id', m.sender_id).maybeSingle()).catch(() => null));
      const e = L['chat:' + m.sender_id]; if (e && e.data && !e.data.some(x => x.id === m.id)) e.data.push(m);
      invalidate('convs');
      const inChat = S.users[m.sender_id] && decodeURIComponent(location.hash).toLowerCase() === ('#/dm/' + S.users[m.sender_id].handle).toLowerCase();
      if (inChat) { S.unreadDMs[m.sender_id] = 1; markChatRead(m.sender_id); }
      else { S.unreadDMs[m.sender_id] = (S.unreadDMs[m.sender_id] || 0) + 1; toast(`New message from ${S.users[m.sender_id]?.name || 'someone'}`); haptic(); }
      if (inChat || location.hash === '#/messages') refresh(); else updateBadges();
    })
    .subscribe();
}
sb.auth.onAuthStateChange((event, session) => {
  if (event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') return;
  setTimeout(() => { // run outside the auth callback (supabase-js recommendation)
    if (session && session.user.id !== S.me) startSession(session);
    else if (!session && event === 'INITIAL_SESSION' && localStorage.getItem(GUEST_KEY)) startGuest();
    else if (!session) { if (channel) { sb.removeChannel(channel); channel = null; } S = freshState(); L = {}; booting = false; if (event === 'SIGNED_OUT') authMode = 'signin'; history.replaceState(null, '', location.pathname); render(); }
  }, 0);
});
render();
try { window.Capacitor?.Plugins?.SplashScreen?.hide(); } catch(e){}
})();
