const fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const css=read('styles.css');
const engine=read('engine.mjs').replace(/^export\s+/gm,'');
const app=read('main.mjs').replace(/^import[^\n]+\n/,'');
const page=read('index.html').replace('<link rel="stylesheet" href="styles.css">',()=>'<style>'+css+'</style>').replace('<script type="module" src="main.mjs"></script>',()=>'<script type="module">'+engine+'\n'+app+'</script>');
fs.writeFileSync(path.join(__dirname,'Hopeful-Case-File-01.html'),page);
