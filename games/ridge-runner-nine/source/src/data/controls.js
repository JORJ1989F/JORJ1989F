// Default controls for every device. Produced by Jack Orville Rose Jr
export const ACTIONS = ['up', 'down', 'left', 'right', 'fire', 'reverse', 'burst', 'pause'];
export const ACTION_NAMES = { up: 'Fly up', down: 'Fly down', left: 'Fly left', right: 'Fly right', fire: 'Fire', reverse: 'Reverse direction', burst: 'Storm burst', pause: 'Pause' };
export const DEFAULT_KEYS = { up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], fire: ['Space'], reverse: ['KeyK'], burst: ['KeyL'], pause: ['Escape'] };
export const P2_KEYS = { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], fire: ['Numpad0', 'Slash'], reverse: ['Numpad1', 'Comma'], burst: ['Numpad2', 'Period'], pause: [] };
export const P2_JOIN = ['NumpadEnter', 'Enter'];
export const DEFAULT_PAD = { fire: 0, reverse: 2, burst: 1, pause: 9 };
export const PAD_NAMES = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'LS', 'RS', 'Up', 'Down', 'Left', 'Right'];
export const PAD = { deadzone: 0.22, menuRepeat: 0.19, menuFirst: 0.34, join: 9, handOver: 8 };
export const TOUCH = { stickRadius: 0.11 };
export const KEY_LABEL = c => c.replace(/^Key/, '').replace(/^Digit/, '').replace('Arrow', '').replace('Space', 'Space').replace('Escape', 'Esc').replace('Numpad', 'Num ');
