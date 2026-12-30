import Color from '../Color.js';
import { type } from '../utils/index.js';
import { copyClipping } from '../utils/clip_rgb.js';

Color.prototype.alpha = function (a, mutate = false) {
    if (a !== undefined && type(a) === 'number') {
        if (mutate) {
            this._rgb[3] = a;
            return this;
        }
        const rgb = this._rgb;
        const out = new Color([rgb[0], rgb[1], rgb[2], a], 'rgb');
        copyClipping(rgb, out._rgb);
        return out;
    }
    return this._rgb[3];
};
