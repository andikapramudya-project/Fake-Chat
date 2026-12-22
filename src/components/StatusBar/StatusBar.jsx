import React from "react";
import { NETWORKS, batteryFill, batteryLook, displayTime, formatClock, isIos, signalBars } from "../../model";
import "./index.css";

/*
 * Phone status bar, drawn with local SVG/CSS so it stays sharp in exports.
 *
 * pixel8pro: matches the attached reference screenshots (1008×2244, the
 *   Pixel 8 Pro FHD+ resolution): rounded signal pills, thick Wi-Fi arcs and a
 *   filled battery pill with the percentage inside it.
 * pocox7: HyperOS-style (assumed, no reference screenshot): bold clock, thin
 *   square signal bars, light Wi-Fi arcs and an outlined battery with the
 *   percentage beside it.
 * iphone: matches the attached iPhone screenshots: semibold clock with a dot,
 *   four rounded bars, solid Wi-Fi fan and a pill battery with the number
 *   inside. "LTE" / "5G" replaces the Wi-Fi fan, right of the bars.
 *
 * The clock and battery are buttons for editing, styled to look like plain
 * status bar text (no border, caret or focus ring in exports).
 */

// Unlit bars stay visible but dimmed, like Android (reference: 3 of 4 bars).
// Reference: four fully rounded bars, as tall as the "LTE" letters.
const PixelSignal = ({ bars = 4 }) => (
  <svg className="sbSignal" viewBox="0 0 20 15" aria-hidden="true" data-bars={bars}>
    {[
      [0, 8.4],
      [5.7, 5.6],
      [11.4, 2.8],
      [17.1, 0],
    ].map(([x, y], i) => (
      <rect
        key={x}
        x={x}
        y={y}
        width="2.9"
        height={15 - y}
        rx="1.45"
        fill="currentColor"
        className={i < bars ? "lit" : "unlit"}
      />
    ))}
  </svg>
);

const PixelWifi = () => (
  <svg className="sbWifi" viewBox="0 0 20 16" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="M2 5.6a11.6 11.6 0 0 1 16 0" />
      <path d="M5.3 9a7 7 0 0 1 9.4 0" />
    </g>
    <circle cx="10" cy="13.3" r="1.9" fill="currentColor" />
  </svg>
);

const PocoSignal = ({ bars = 4 }) => (
  <svg className="sbSignal" viewBox="0 0 17 14" aria-hidden="true" data-bars={bars}>
    {[
      [0.5, 9.5],
      [4.7, 6.5],
      [8.9, 3.5],
      [13.1, 0.5],
    ].map(([x, y], i) => (
      <rect
        key={x}
        x={x}
        y={y}
        width="2.6"
        height={13.5 - y}
        rx="0.5"
        fill="currentColor"
        className={i < bars ? "lit" : "unlit"}
      />
    ))}
  </svg>
);

/*
 * Pixel "LTE" / "5G" label drawn as rounded strokes (Google Sans-like bold
 * letters in the reference), so it looks the same on every computer.
 */
const PIXEL_BADGES = {
  LTE: {
    width: 17.8,
    d: "M1 1V9H3.1M6.1 1H10.4M8.25 1V9M16.8 1H13.5V9H16.8M13.5 5H16.3",
  },
  "5G": {
    width: 18,
    d: "M5.9 0.9H2.1L1.7 4.6C2.3 4.2 3 4 3.7 4 5.3 4 6.4 5.1 6.4 6.5 6.4 8 5.2 9.1 3.7 9.1 2.8 9.1 2 8.7 1.2 7.9M16.3 2.2A4 4 0 1 0 17 5.2H14.1",
  },
};
const PixelBadge = ({ badge }) => {
  const shape = PIXEL_BADGES[badge];
  if (!shape) return <span className="sbBadge">{badge}</span>;
  return (
    <svg
      className="sbBadge sbBadgeSvg"
      viewBox={`0 0 ${shape.width} 10`}
      style={{ width: `${(1.3 * shape.width) / 10}vh` }}
      role="img"
      aria-label={badge}
      data-badge={badge}
    >
      <title>{badge}</title>
      <path
        d={shape.d}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Charging bolt drawn where the battery terminal would be. */
const Bolt = ({ className }) => (
  <svg className={className} viewBox="0 0 10 16" aria-hidden="true">
    <path d="M6.4.6 1 9h3.6l-1 6.4L9 7H5.4L6.4.6Z" fill="currentColor" />
  </svg>
);

const PocoWifi = () => (
  <svg className="sbWifi" viewBox="0 0 20 15" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <path d="M1.6 5.1a12.2 12.2 0 0 1 16.8 0" />
      <path d="M4.5 8.1a8 8 0 0 1 11 0" />
      <path d="M7.4 11a3.8 3.8 0 0 1 5.2 0" />
    </g>
    <circle cx="10" cy="13.4" r="1.2" fill="currentColor" />
  </svg>
);

/*
 * Battery looks (see batteryLook in model.js):
 *   normal   white fill (Pixel) / white outline (Poco)
 *   charging green fill, dark number and a bolt instead of the terminal
 *   low      red fill, automatic below 20% or forced
 */
const PixelBattery = ({ level, mode }) => {
  const look = batteryLook(level, mode);
  return (
    <span className={`pxBatteryWrap look-${look}`} data-look={look}>
      <span className="pxBattery" data-digits={String(level).length}>
        {/* The clip keeps the fill inside the rounded body at any level. */}
        <span className="pxBatteryClip">
          <span className="pxBatteryFill" style={{ width: `${batteryFill(level) * 100}%` }} />
        </span>
        <span className="pxBatteryNum">{level}</span>
      </span>
      {look === "charging" && <Bolt className="sbBolt" />}
    </span>
  );
};

const PocoBattery = ({ level, mode }) => {
  const look = batteryLook(level, mode);
  return (
    <span className={`pcBatteryWrap look-${look}`} data-look={look}>
      <span className="pcBatteryNum">{level}%</span>
      <span className="pcBattery">
        <span className="pcBatteryFill" style={{ width: `${batteryFill(level) * 100}%` }} />
      </span>
      {look === "charging" && <Bolt className="sbBolt" />}
    </span>
  );
};

/* ---------- iPhone ---------- */

const IosSignal = ({ bars = 4 }) => (
  <svg className="sbSignal" viewBox="0 0 38 24" aria-hidden="true" data-bars={bars}>
    {[
      [0, 15],
      [10.3, 10.5],
      [20.6, 5.5],
      [30.9, 0],
    ].map(([x, y], i) => (
      <rect
        key={x}
        x={x}
        y={y}
        width="6.6"
        height={24 - y}
        rx="2"
        fill="currentColor"
        className={i < bars ? "lit" : "unlit"}
      />
    ))}
  </svg>
);

const IosWifi = () => (
  <svg className="sbWifi" viewBox="0 0 34 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="4.6">
      <path d="M2 9.4a21.4 21.4 0 0 1 30 0" />
      <path d="M7.7 15.2a13.3 13.3 0 0 1 18.6 0" />
    </g>
    <path d="M17 23.6l-4.7-4.8a6.7 6.7 0 0 1 9.4 0Z" fill="currentColor" />
  </svg>
);

const IosBattery = ({ level, mode }) => {
  const look = batteryLook(level, mode);
  return (
    <span className={`ioBatteryWrap look-${look}`} data-look={look}>
      <span className="ioBattery" data-digits={String(level).length}>
        <span className="ioBatteryClip">
          <span className="ioBatteryFill" style={{ width: `${batteryFill(level) * 100}%` }} />
        </span>
        <span className="ioBatteryNum">{level}</span>
        {look === "charging" && <Bolt className="sbBolt" />}
      </span>
    </span>
  );
};

/** Battery icon that belongs to a preset (also used by the battery dialog). */
export const PresetBattery = ({ preset, ...props }) => {
  if (isIos(preset)) return <IosBattery {...props} />;
  return preset === "pocox7" ? <PocoBattery {...props} /> : <PixelBattery {...props} />;
};

/** CSS class with the sizes of a preset's status bar. */
export const statusBarClass = (preset) =>
  `sb-${isIos(preset) ? "iphone" : preset === "pocox7" ? "pocox7" : "pixel8pro"}`;

const NetworkIcons = ({ preset, badge, bars }) => {
  if (isIos(preset)) {
    return (
      <>
        <IosSignal bars={bars} />
        {badge ? <span className="sbBadge">{badge}</span> : <IosWifi />}
      </>
    );
  }
  if (preset === "pocox7") {
    return (
      <>
        {badge && <span className="sbBadge">{badge}</span>}
        <PocoSignal bars={bars} />
        {!badge && <PocoWifi />}
      </>
    );
  }
  return (
    <>
      {badge && <PixelBadge badge={badge} />}
      <PixelSignal bars={bars} />
      {!badge && <PixelWifi />}
    </>
  );
};

const StatusBar = ({ settings, onClockClick, onBatteryClick, onNetworkClick }) => {
  const { preset, hour, minute, battery, batteryMode } = settings;
  const clock = formatClock(hour, minute);
  // iPhones set to Indonesian write 13.52, not 13:52.
  const time = isIos(preset) ? displayTime(clock) : clock;
  const network = NETWORKS[settings.network] ? settings.network : "wifi";
  const { badge, label } = NETWORKS[network];
  const bars = signalBars(settings.signal);
  const look = batteryLook(battery, batteryMode);
  return (
    <div className={`statusBar ${statusBarClass(preset)}`} data-preset={preset}>
      <button
        type="button"
        className="sbTime"
        onClick={onClockClick}
        aria-label={`Phone clock ${time}. Click to change.`}
        title="Click to change the phone clock"
      >
        {time}
      </button>
      <div className="sbIcons">
        <button
          type="button"
          className="sbNetworkBtn"
          onClick={onNetworkClick}
          data-network={network}
          aria-label={`Network ${label}, signal ${bars} of 4. Click to change.`}
          title="Click to change Wi-Fi / LTE / 5G and signal strength"
        >
          <NetworkIcons preset={preset} badge={badge} bars={bars} />
        </button>
        <button
          type="button"
          className="sbBatteryBtn"
          onClick={onBatteryClick}
          aria-label={`Battery ${battery}%${look === "normal" ? "" : `, ${look}`}. Click to change.`}
          title="Click to change the battery level and charging state"
        >
          <PresetBattery preset={preset} level={battery} mode={batteryMode} />
        </button>
      </div>
    </div>
  );
};

/** Gesture navigation handle at the bottom of the screen. */
export const NavHandle = ({ preset }) => (
  <div className={`navHandle ${statusBarClass(preset).replace("sb-", "nh-")}`} aria-hidden="true">
    <span />
  </div>
);

export default StatusBar;
