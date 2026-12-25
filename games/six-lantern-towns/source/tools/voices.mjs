import {LINES} from '../web/data/story.js'; import fs from 'fs'; fs.writeFileSync('/tmp/lines.json',JSON.stringify(LINES));
