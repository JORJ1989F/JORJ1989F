// Copies the finished art and sound next to the source, so it can be built. Produced by Jack Orville Rose Jr.
import fs from 'fs'; fs.cpSync('../assets', 'public/assets', { recursive: true }); fs.copyFileSync('../icon.png', 'public/icon.png');
