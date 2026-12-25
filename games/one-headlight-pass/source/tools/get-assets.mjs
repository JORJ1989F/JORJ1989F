// The finished models, textures, sounds and fonts live beside the game. Bring them in for development.
import fs from 'fs';if(!fs.existsSync('public')){fs.mkdirSync('public');for(const d of['models','tex','tex2k','audio','fonts','face'])if(fs.existsSync('../'+d))fs.cpSync('../'+d,'public/'+d,{recursive:true});if(fs.existsSync('../icon.png'))fs.copyFileSync('../icon.png','public/icon.png')}
