'use strict';
const PetArt = (() => {
  const markings = ['Classic', 'Dappled', 'Dark stripes', 'Pale chest', 'Light feet', 'Dark bib'];
  function paletteNames(kind) {
    if (kind === 'parrot') return ['Scarlet', 'Violet', 'Ocean blue', 'Emerald', 'Sunshine', 'Peach'];
    return wildCoats[kind].paletteNames;
  }
  function markingNames() { return markings; }
  function name(kind, index) {
    const color = paletteNames(kind)[index % 6];
    return index < 6 ? color : color + ' · ' + markings[Math.floor(index / 6)];
  }
  function image(kind, index = 0) {
    if (!Object.hasOwn(wildCoats, kind)) return '';
    if (!Number.isInteger(index) || index < 0 || index >= 36) index = 0;
    const src = index ? 'assets/looks/' + kind + '-' + index : 'assets/pet-' + kind;
    return '<img class="pet-img" draggable="false" alt="" src="' + src + '.webp">';
  }
  return {image, name, paletteNames, markingNames};
})();
