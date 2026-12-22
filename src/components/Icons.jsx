// Filled icons below (MoreIcon, SendIcon) come from Material Icons (Apache 2.0).
const Svg = ({ children, className, ...rest }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
);

// Stroke icons drawn to match the WhatsApp Android dark header/composer
// reference: rounded caps and joins, ~2px stroke on a 24px grid.
const Line = ({ children, className, width = 2, ...rest }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
);

export const BackIcon = (p) => (
  <Line {...p}>
    <path d="M20 12H4.6M10.6 5.4 4 12l6.6 6.6" />
  </Line>
);

// Header icons redrawn from the current WhatsApp Android header (2026 refs):
// a rounded-square camera body with a solid lens wedge, and an outlined handset.
export const VideoIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <rect
      x="2.2"
      y="5.4"
      width="14.6"
      height="13.2"
      rx="1.8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    />
    <path
      d="M16.9 10.6 22.3 7.4v9.2l-5.4-3.2Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinejoin="round"
    />
  </svg>
);

// Outlined handset (Material Symbols "call", Apache 2.0), the shape WhatsApp uses.
export const CallIcon = (p) => (
  <svg viewBox="0 -960 960 960" aria-hidden="true" focusable="false" {...p}>
    <path
      fill="currentColor"
      d="M798-120q-125 0-247-54.5T329-329Q229-429 174.5-551T120-798q0-18 12-30t30-12h162q14 0 25 9.5t13 22.5l26 140q2 16-1 27t-11 19l-97 98q20 37 47.5 71.5T387-386q31 31 65 57.5t72 48.5l94-94q9-9 23.5-13.5T670-390l138 28q14 4 23 14.5t9 23.5v162q0 18-12 30t-30 12ZM241-600l66-66-17-94h-89q5 41 14 81t26 79Zm358 358q39 17 79.5 27t81.5 13v-88l-94-19-67 67Z"
    />
  </svg>
);

/** Small filled ▾ next to the handset in "phone only" headers. */
export const DropdownIcon = (p) => (
  <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false" {...p}>
    <path d="M1.6 3.6h8.8a.6.6 0 0 1 .45 1L6.45 9.2a.6.6 0 0 1-.9 0L1.15 4.6a.6.6 0 0 1 .45-1Z" fill="currentColor" />
  </svg>
);

/**
 * WhatsApp forward arrow: a bent shaft with a double chevron head. Used for
 * the "Diteruskan" label and the round quick-forward button beside photos.
 */
export const ForwardIcon = ({ width = 2.2, ...p }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...p}
  >
    <path d="M3.4 18.2v-3.4a4 4 0 0 1 4-4h8.4" />
    <path d="M12.4 6.6 16.6 10.8 12.4 15" />
    <path d="M17.2 6.6 21.4 10.8 17.2 15" />
  </svg>
);

export const MoreIcon = (p) => (
  <Svg {...p}>
    <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
  </Svg>
);

// WhatsApp's composer "sticker" face: rounded square with a peeled corner.
export const EmojiIcon = (p) => (
  <Line {...p} width={2.2}>
    <path d="M20.6 12.6V7.4a4 4 0 0 0-4-4H7.4a4 4 0 0 0-4 4v9.2a4 4 0 0 0 4 4h5.2l8-8Z" />
    <path d="M12.6 20.6v-3.9a4.1 4.1 0 0 1 4.1-4.1h3.9" />
    <path d="M7.6 13.6a4.6 4.6 0 0 0 3.6 2.4" />
    <circle cx="9" cy="9.6" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="15" cy="9.6" r="1.15" fill="currentColor" stroke="none" />
  </Line>
);

export const AttachIcon = (p) => (
  <Line {...p} width={2.2}>
    <path d="M16.8 7.2v9a4.8 4.8 0 0 1-9.6 0V6.4a3.3 3.3 0 0 1 6.6 0v9.4a1.8 1.8 0 0 1-3.6 0V7.6" />
  </Line>
);

export const CameraIcon = (p) => (
  <Line {...p} width={2.2}>
    <path d="M4.8 6.8h2.7l1.6-2.2h5.8l1.6 2.2h2.7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" />
    <circle cx="12" cy="13" r="3.6" />
  </Line>
);

export const MicIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <rect x="8.6" y="2.6" width="6.8" height="12.2" rx="3.4" fill="currentColor" />
    <path
      d="M5.6 11.2a6.4 6.4 0 0 0 12.8 0M12 17.8v3.4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const TrashIcon = (p) => (
  <Line {...p} width={1.9}>
    <path d="M4.5 6.6h15M9.4 6.6V4.4h5.2v2.2M6.4 6.6l.9 12.6a1.6 1.6 0 0 0 1.6 1.4h6.2a1.6 1.6 0 0 0 1.6-1.4l.9-12.6" />
  </Line>
);

export const PlayIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <path d="M7 4.2v15.6a.8.8 0 0 0 1.2.7l12.3-7.8a.8.8 0 0 0 0-1.4L8.2 3.5a.8.8 0 0 0-1.2.7Z" fill="currentColor" />
  </svg>
);

export const PauseIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" />
    <rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" />
  </svg>
);

export const PersonIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <circle cx="12" cy="8.2" r="4" fill="currentColor" />
    <path d="M4.4 19.4c0-3.3 3.4-5.6 7.6-5.6s7.6 2.3 7.6 5.6v.6H4.4Z" fill="currentColor" />
  </svg>
);

export const SendIcon = (p) => (
  <Svg {...p}>
    <path d="M3.4 20.4l17.45-7.48c.81-.35.81-1.49 0-1.84L3.4 3.6c-.66-.29-1.39.2-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z" />
  </Svg>
);

// Your own "no photo" avatar on voice notes (violet, like WhatsApp dark theme).
// The contact avatar comes from model.js (gray by default, or a chosen color/photo).
const avatarSvg = (bg, fg) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 212 212"><rect width="212" height="212" fill="${bg}"/><circle cx="106" cy="88" r="21" fill="${fg}"/><path d="M66 140c0-17 18-27 40-27s40 10 40 27v6H66z" fill="${fg}"/></svg>`
  );
export const SELF_AVATAR = avatarSvg("#242446", "#a690fd");

const HANDSET =
  "M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z";

/**
 * Call-card glyph like WhatsApp (2026 Android reference).
 * Voice: a filled handset with the direction arrow in its top-right corner.
 * Video: a filled camera whose arrow is cut out of the body (drawn in the
 * badge color via --call-cut), with the lens wedge on the right.
 * Incoming points in (↙), outgoing points out (↗).
 */
export const CallCardIcon = ({ media, direction, ...p }) => {
  const incoming = direction === "incoming";
  if (media === "video") {
    const arrow = incoming
      ? "M11.6 9.3 7.3 13.6M7.3 10.4v3.2h3.2"
      : "M7.3 13.6 11.6 9.3M8.4 9.3h3.2v3.2";
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-glyph="video" {...p}>
        <rect x="1.6" y="5.2" width="16.2" height="13.6" rx="2.2" fill="currentColor" />
        <path d="M17 10.3 22.4 6.9v10.2L17 13.7Z" fill="currentColor" strokeLinejoin="round" />
        <path
          d={arrow}
          fill="none"
          stroke="var(--call-cut, #343a3f)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  const arrow = incoming ? "M20.6 3.4 14.6 9.4M14.6 5v4.4H19" : "M14.6 9.4 20.6 3.4M16.2 3.4h4.4v4.4";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-glyph="voice" {...p}>
      <path d={HANDSET} fill="currentColor" />
      <path
        d={arrow}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** "No entry" circle used by deleted messages (Pesan ini dihapus). */
export const DeletedIcon = (p) => (
  <Line {...p} width={1.9}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M5.9 5.9 18.1 18.1" />
  </Line>
);

/** Download arrow into a tray (voice notes / photos not downloaded yet). */
export const DownloadIcon = (p) => (
  <Line {...p} width={2.2}>
    <path d="M12 3.6v11M7.4 10.2 12 14.8l4.6-4.6M4.2 15.4v3.2a1.6 1.6 0 0 0 1.6 1.6h12.4a1.6 1.6 0 0 0 1.6-1.6v-3.2" />
  </Line>
);

/* ---------- iPhone ---------- */

// Thin outline icons of WhatsApp for iPhone, drawn from the iPhone screenshots.
export const IosBackIcon = (p) => (
  <svg viewBox="0 0 12 20" aria-hidden="true" focusable="false" {...p}>
    <path
      d="M10.2 1.8 2 10l8.2 8.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IosVideoIcon = (p) => (
  <svg viewBox="0 0 46 31" aria-hidden="true" focusable="false" {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
      <rect x="1.4" y="1.4" width="31" height="28.2" rx="6.4" />
      <path d="M32.6 12.4 43 4.6c.8-.6 1.6-.2 1.6.7v20.4c0 .9-.8 1.3-1.6.7l-10.4-7.8" />
    </g>
  </svg>
);

export const IosCallIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <path
      d="M7.9 2.6 9.8 6.7c.4.8.2 1.6-.4 2.2L8.1 10.2c-.4.4-.5.9-.2 1.4 1 1.9 2.6 3.5 4.5 4.5.5.3 1 .2 1.4-.2l1.3-1.3c.6-.6 1.4-.8 2.2-.4l4.1 1.9c.8.4 1.1 1.2.8 2-.7 2.200-2.500 3.700-4.700 3.700C10.100 21.800 2.200 13.900 2.200 6.500c0-2.200 1.500-4 3.700-4.700.8-.3 1.600 0 2 .8Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
  </svg>
);

export const IosPlusIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <path d="M12 1.2v21.6M1.2 12h21.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** Sticker button inside the text field: a rounded square with a peeled corner. */
export const IosStickerIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round">
      <path d="M22.800 12.800V8.600a7.400 7.400 0 0 0-7.400-7.400H8.600a7.400 7.400 0 0 0-7.400 7.400v6.800a7.400 7.400 0 0 0 7.400 7.400h4.200c5.600-1 9-4.400 10-10Z" />
      <path d="M12.900 22.600v-3.200a6.500 6.500 0 0 1 6.500-6.500h3.200" />
    </g>
  </svg>
);

export const IosCameraIcon = (p) => (
  <svg viewBox="0 0 40 32" aria-hidden="true" focusable="false" {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinejoin="round">
      <path d="M5.500 6h5.200c.900 0 1.500-.300 2-1l1.700-2.500c.500-.800 1.200-1.200 2.100-1.200h7c.900 0 1.600.400 2.100 1.200L27.300 5c.500.700 1.100 1 2 1h5.200a4.200 4.200 0 0 1 4.200 4.200v16.300a4.200 4.200 0 0 1-4.200 4.200h-29a4.200 4.200 0 0 1-4.200-4.200V10.200A4.200 4.200 0 0 1 5.500 6Z" />
      <circle cx="20" cy="17.600" r="7.600" />
    </g>
    <circle cx="32" cy="11.600" r="1.900" fill="currentColor" />
  </svg>
);

/** Solid curved arrow of the iPhone forward button and "Diteruskan" label. */
export const IosForwardIcon = ({ width, ...p }) => (
  <svg viewBox="0 0 24 20" aria-hidden="true" focusable="false" {...p}>
    <path
      d="M13.600 1.300v4.300C6 6 1.700 10.400 1.200 18.200c0 .700.800 1 1.300.400 2.700-3.300 6-4.900 11.100-4.900v4.500c0 .900 1 1.300 1.700.700l7.500-8.200c.400-.500.400-1.100 0-1.600L15.300.600c-.700-.600-1.700-.200-1.700.7Z"
      fill="currentColor"
    />
  </svg>
);

/** Bubble tail at the bottom corner (points right; mirrored for received). */
export const IosTail = () => (
  <svg className="iosTail" viewBox="0 0 22 28" aria-hidden="true" focusable="false">
    <path d="M0 0h12C12 12 15 22.500 22 28 14 28.300 7 25.500 2 21Z" fill="currentColor" />
  </svg>
);
