import limit from './limit.js';

export default (rgb) => {
    rgb._clipped = false;
    rgb._unclipped = rgb.slice(0);
    for (let i = 0; i <= 3; i++) {
        if (i < 3) {
            if (rgb[i] < 0 || rgb[i] > 255) rgb._clipped = true;
            rgb[i] = limit(rgb[i], 0, 255);
        } else if (i === 3 && rgb.length > 3) {
            rgb[i] = limit(rgb[i], 0, 1);
        }
    }
    return rgb;
};

// An opacity change keeps the original RGB clipping information. Copy
// only the RGB channels so the new snapshot retains its own alpha.
export function copyClipping(source, target) {
    if (!source._clipped) return;
    target._clipped = true;
    for (let i = 0; i < 3; i++) {
        target._unclipped[i] = source._unclipped[i];
    }
}
