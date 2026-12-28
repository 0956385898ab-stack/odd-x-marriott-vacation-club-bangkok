// Coordinates are in floor units. Shared routes are rebuilt from solid furniture.
const areas=[
 ['Reception',0,17],['Member Services',-14,0],['Coffee corner',-22,-16],
 ['Meeting room',21,-15],['Lounge',-20,14],['Garden',21,14],
 ['Event space',12,1],['Games',-3,-15],['Studio',24,0]
];
const furnishings=[
 ['bar',-23,-18],['table',-23,-11],['table',21,-14],['table',24,0],
 ['sofa',-21,11],['sofa',-21,17],['low',-21,14],['bar',0,17],
 ['sofa',21,13],['game',-4,-15],['low',11,2],
 ...[-17,-10,-3].flatMap(x=>[-4,4].map(z=>['desk',x,z])),
 ...[[-27,-18],[-17,-18],[5,-18],[14,-18],[27,-18],[-27,4],[-26,11],[-16,17],[16,16],[26,17],[25,10],[18,11],[27,-5],[8,18],[-7,18]].map(([x,z])=>['plant',x,z])
];
