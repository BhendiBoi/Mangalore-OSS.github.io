// How each surface of the kit looks: [macro, streak, roughness, metalness],
// the same numbers as the list M in src/main.js. The bake writes them beside
// every draw, so the phone's one program can light a surface as three.js does.
export const LOOKS={
  laterite:[.85,.42,1,0],rubble:[.7,0,1,0],coursed:[.6,.2,1,0],algae:[.6,.35,1,0],
  plaster:[.34,.07,1,0],conc:[.8,0,1,0],paver:[.6,0,1,0],chequer:[.55,0,1,0],
  flag:[.55,0,1,0],cobble:[.5,0,1,0],tile:[.7,0,1,0],sheet:[.7,.12,1,0],
  bark:[.5,0,1,0],wood:[.4,0,1,0],clad:[.35,0,.55,.35],paint:[.3,0,.62,0],
  metal:[.5,0,.55,.45],dark:[0,0,.85,0],acp:[.16,0,.46,.12],panel:[.22,0,.14,.08],
  glass:[0,0,.07,.25],lit:[0,0,.6,0],
};
export const look=m=>[m.userData.macro||0,m.userData.streak||0,m.roughness??1,m.metalness??0]
  .map(x=>Math.round(x*100)/100);
