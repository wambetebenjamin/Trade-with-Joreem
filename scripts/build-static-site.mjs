import {cp, mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';

const root=process.cwd();
const dist=path.join(root,'dist');
const publicRoot=path.join(root,'public');
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
const homepage=await readFile(path.join(root,'index.html'),'utf8');
await writeFile(path.join(dist,'index.html'),homepage);

// The root HTML is the retained Monoline-template homepage. Stage only its
// required Monoline assets and the specifically credited Pexels photography.
for(const name of ['assets','css','img','js','lib','presentations','legacy-site']){
  await rm(path.join(publicRoot,name),{recursive:true,force:true});
}
await mkdir(publicRoot,{recursive:true});
await mkdir(path.join(publicRoot,'assets/fonts'),{recursive:true});
await mkdir(path.join(publicRoot,'assets/vendor'),{recursive:true});
await mkdir(path.join(publicRoot,'lib/bootstrap'),{recursive:true});
await mkdir(path.join(publicRoot,'js'),{recursive:true});
await mkdir(path.join(publicRoot,'css'),{recursive:true});
await mkdir(path.join(publicRoot,'images'),{recursive:true});
await cp(path.join(root,'assets/fonts'),path.join(publicRoot,'assets/fonts'),{recursive:true});
for(const image of ['pexels-laptop-trading-chart.jpg','pexels-trading-chart-calculator.jpg','pexels-trading-workspace.jpg']){
  await cp(path.join(root,'assets/stock',image),path.join(publicRoot,'images',image));
}
for(const vendor of ['bootstrap-icons','fontawesome']){
  await cp(path.join(root,'assets/vendor',vendor),path.join(publicRoot,'assets/vendor',vendor),{recursive:true});
}
for(const stylesheet of ['site.01b921b36a10.min.css','elearn-theme.css','site-tools.css','site-richness.css']){
  await cp(path.join(root,'css',stylesheet),path.join(publicRoot,'css',stylesheet));
}
await cp(path.join(root,'lib/bootstrap/bootstrap.bundle.min.js'),path.join(publicRoot,'lib/bootstrap/bootstrap.bundle.min.js'));
await cp(path.join(root,'node_modules/lenis/dist/lenis.min.js'),path.join(publicRoot,'js/lenis.min.js'));
await cp(path.join(root,'js/site-tools.js'),path.join(publicRoot,'js/site-tools.js'));
await cp(path.join(root,'js/hero-visuals.js'),path.join(publicRoot,'js/hero-visuals.js'));
console.log('Prepared the simplified Monoline homepage and its required local template assets.');
