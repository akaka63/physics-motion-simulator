import React from 'react';

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function Field({ label, children }) {
  return <label className="field">{label}{children}</label>;
}

export function Metric({ label, children }) {
  return <div className="metric"><span>{label}</span><strong>{children}</strong></div>;
}
