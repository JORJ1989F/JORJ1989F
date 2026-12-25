// Picture quality settings. Produced by Jack Orville Rose Jr
export const QUALITY = {
  '4k':     { label: '4K',     maxH: 2160, shadow: 4096, tex: 2048, props: 1.0, msaa: 4, bloom: 1 },
  '1440p':  { label: '1440p',  maxH: 1440, shadow: 4096, tex: 1024, props: 1.0, msaa: 4, bloom: 1 },
  '1080p':  { label: '1080p',  maxH: 1080, shadow: 2048, tex: 1024, props: 0.85, msaa: 4, bloom: 1 },
  'laptop': { label: 'Laptop', maxH: 720,  shadow: 1024, tex: 512,  props: 0.5, msaa: 0, bloom: 1 },
};
export const QUALITY_ORDER = ['4k', '1440p', '1080p', 'laptop'];
export const DYN = { target: 16.7, down: 18, up: 17, calmFrames: 600, step: 0.05, min: 0.6, dropAfter: 600 };
export const CAM = { dist: 48.5, eyeY: 7, bottom: -0.5 };
