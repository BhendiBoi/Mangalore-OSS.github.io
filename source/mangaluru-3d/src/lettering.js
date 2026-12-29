/** Signs are painted once, so their letters must be there before the city is built. After four seconds it goes on with what the computer has. */
export const lettering = () => {
  const ask = [400, 500, 600, 700, 800, 900].map((w) => [`${w} 40px Poppins`, 'A']).concat([400, 700].map((w) => [`${w} 40px "Noto Sans Kannada"`, 'ಮಂಗಳೂರು']), [['700 40px "Noto Sans Malayalam"', 'മ'], ['700 40px "Dancing Script"', 'A']]);
  return Promise.race([Promise.allSettled(ask.map(([f, t]) => document.fonts.load(f, t))), new Promise((r) => setTimeout(r, 4000))]);
};
