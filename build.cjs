// Build offline HTML and a self-contained Worker from the same client files.
const fs=require('node:fs'),path=require('node:path'),root=__dirname,get=n=>fs.readFileSync(path.join(root,n),'utf8'),b64=n=>fs.readFileSync(path.join(root,n)).toString('base64');
const dest=process.argv[2]||path.join(root,'build');
fs.mkdirSync(dest,{recursive:true});
const css=get('game.css').replace(/url\(([a-z]+\.ttf)\)/g,(_,n)=>'url(data:font/ttf;base64,'+b64(n)+')');
const html=get('index.html').replace('<link rel="stylesheet" href="giants.css">',()=>'<style>'+get('giants.css')+'</style>').replace('<link rel="stylesheet" href="rewards.css">',()=>'<style>'+get('rewards.css')+'</style>').replace('<link rel="stylesheet" href="interface.css">',()=>'<style>'+get('interface.css')+'</style>').replace('href="icon.svg"',()=> 'href="data:image/svg+xml;base64,'+b64('icon.svg')+'"').replace('<link rel="stylesheet" href="game.css">',()=>'<style>'+css+'</style>').replace(/<script src="([a-z]+\.js)"><\/script>/g,(_,n)=>'<script>'+get(n)+'</script>')+['nunito-license.txt','luckiestguy-license.txt','qr-license.txt'].map(n=>'\n<!-- '+get(n)+' -->').join('');
fs.writeFileSync(path.join(dest,'Gecko-Racing.html'),html);
const entry=get('entry.html').replaceAll('url(bold.ttf)','url(data:font/ttf;base64,'+b64('bold.ttf')+')').replaceAll('url(racing.ttf)','url(data:font/ttf;base64,'+b64('racing.ttf')+')');
const version=require('node:crypto').createHash('sha256').update(html).digest('hex').slice(0,16);
const extras={'/offline.js':['text/javascript',get('offline.js').replace('__VERSION__',version)],'/manifest.webmanifest':['application/manifest+json',get('manifest.webmanifest')]};
for(const n of [192,512])extras['/icon-'+n+'.png']=['image/png',b64('icon-'+n+'.png')];
const htmlScript='const appFiles='+JSON.stringify(extras)+';\nconst captionsVTT='+JSON.stringify(get('captions.vtt'))+',gameHTML='+JSON.stringify(html)+',entryPage='+JSON.stringify(entry)+',iconSVG='+JSON.stringify(get('icon.svg'))+';\n';
fs.writeFileSync(path.join(dest,'worker.mjs'),htmlScript+get('feed.js')+'\n'+get('data-api.mjs')+'\n'+get('room.mjs')+'\n'+get('hourly.mjs')+'\n'+'\n'+get('routes.mjs'));
