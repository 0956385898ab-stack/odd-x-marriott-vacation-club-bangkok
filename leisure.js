const beds=[-25.5,-19.5,-13.5].map(x=>({x,z:24.5,kind:'sleep'}));
B(-19.5,.05,24.5,19,.07,7.7,0x9ba993);
for(const {x,z} of beds){
 B(x,.48,z,3.4,.8,5,0x775340,.16);B(x,.98,z,3.28,.43,4.9,0xfdf1d8,.18);
 B(x,1.15,z-2.4,3.5,1.9,.35,0x6a4939,.1);
 B(x,1.27,z-1.5,2.55,.32,1.05,cream,.15);B(x,1.24,z+.8,3.42,.25,3,0x63867d,.12);
 B(x,1.39,z+1.8,3.43,.09,.25,cream);solid(x,z,3.4,5)
}
B(19,.05,24.5,19,.07,8.4,wine);for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)B(19+i*1.85,.1,22+j*2,1.8,.04,1.95,[0xb47568,0x935760,0xd5a373][(i+j+3)%3]);
for(let x of [11,27]){B(x,1.29,22,1.7,2.48,1.2,ink,.14);solid(x,22,1.7,1.2);for(let y of [.78,1.85]){B(x,y,22.63,1,.9,.14,0xc5a775,.4);B(x,y,22.73,.56,.54,.13,ink,.22)}}
for(let x of [-31,31])for(let z of [-16,-6,6,16,25]){plant(scene,x,z);solid(x,z,1.6,1.5)}
for(let x of [-5,5]){B(x,.56,25,7,1.08,1.85,wood);B(x,1.14,25,7.2,.16,2,cream);solid(x,25,7.2,2)}
const extras=[['Nap room',-19.5,24.5],['Music lounge',19,24.5]];
for(let [name,x,z] of extras)place(add(world,'span',name,'zone'),x,.15,28.2);
areas.push(...extras)
