import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { timeline, ui } from '../config/film.config';
import { PhoneUI } from '../components/PhoneUI';
import { ShotOnTimeline } from '../components/Shot';
import { Thread } from '../components/Thread';
import { shotsOfScene } from '../lib/timeline';

/** Fond uni derrière le téléphone, en fondu depuis la scène 3, coupé net à l'arrivée. */
const PhoneBackground: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const { from, to } = timeline.phone;
  const half = Math.ceil(ui.backgroundFadeIn / 2);
  if (frame < from - half || frame >= to) {
    return null;
  }
  const opacity = interpolate(frame, [from - half, from - half + ui.backgroundFadeIn], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ backgroundColor: color, opacity }} />;
};

/**
 * SCÈNE 4 — Le geste. A : l'envoi (téléphone sur fond uni ou vidéo floutée).
 * B : l'arrivée. Aucun texte écran.
 */
export const Scene4Gesture: React.FC = () => (
  <>
    {shotsOfScene('f4')
      .filter((s) => !(ui.background && s.id === 'f4-hands-phone'))
      .map((s) => (
        <ShotOnTimeline key={s.id} shotId={s.id} />
      ))}
    {ui.background ? <PhoneBackground color={ui.background} /> : null}
    <PhoneUI />
    <Thread scene="f4" />
  </>
);
