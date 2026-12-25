// Workbench War. Produced by Jack Orville Rose Jr. Links the game's art and sound (one folder up) into public/ for a rebuild.
import fs from 'fs'; for (const d of ['audio', 'basis', 'fonts', 'models', 'port', 'props', 'sky', 'tex', 'thumb', 'icon.png', 'LICENSES.txt']) fs.cpSync('../' + d, 'public/' + d, { recursive: true });
