const fs=require('fs'),r=f=>fs.readFileSync(f,'utf8'),es=require('esbuild');
let js=['actors','map','interior','decor','leisure','parks','movement','controls','relocate'].map(f=>r(f+'.js').replace('/*CHINATOWN*/',()=>r('chinatown.js')+'\n'+r('crossings.js')).replace('/*RIVER*/',()=>r('river.js')).replace('/*ACTIVITIES*/',()=>r('actions.js'))).join('\n');
let code=es.buildSync({stdin:{contents:js,resolveDir:process.cwd()},nodePaths:[require('path').resolve(require.resolve('three'),'../../..')],bundle:true,minify:true,write:false}).outputFiles[0].text;
fs.writeFileSync('office.bundle.js',code);
if(process.argv[2]){
const path=require('path'),out=path.resolve(process.argv[3]);if(!path.relative(process.cwd(),out).startsWith('..'))throw Error('Choose a private output outside the repository');
let roster=JSON.parse(r(process.argv[2]));
let html=r('index.html').replace('<link rel="stylesheet" href="hub.css">',()=>'<style>'+r('hub.css')+'</style>').replace(/<script src="(.*?)"><\/script>/g,(_,f)=>'<script>'+r(f).replace(/<\/script/gi,'<\\/script')+(f==='data.js'?'hubData.profiles='+JSON.stringify(roster).replaceAll('<','\\u003c')+';':'')+'</script>').replace(/assets\/[\w-]+\.jpg/g,f=>'data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64'));fs.writeFileSync(out,html)}

