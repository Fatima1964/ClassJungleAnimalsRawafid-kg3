'use strict';
const PetArt = (() => {
  const details = {
    lion: ['mane', 'paws', 'crown'], giraffe: ['spots', 'hooves', 'crown'],
    elephant: ['ear', 'feet', 'ear tip'], leopard: ['spots', 'paws', 'crown'],
    tiger: ['stripes', 'paws', 'crown'], monkey: ['fur', 'feet', 'crown'],
    turtle: ['shell', 'feet', 'shell edge'], parrot: ['wing', 'wingtips', 'crest']
  };
  function paletteNames(kind) {
    if (kind === 'parrot') return ['Scarlet', 'Violet', 'Ocean blue', 'Emerald', 'Sunshine', 'Peach'];
    return wildCoats[kind].paletteNames;
  }
  function markingNames(kind) {
    const [feature, feet, tip] = details[kind];
    return ['Classic', 'Dark ' + feature, 'Light ' + feature, 'Light chest', 'Dark ' + feet, 'Light ' + tip];
  }
  function name(kind, index) {
    const color = paletteNames(kind)[index % 6];
    return index < 6 ? color : color + ' · ' + markingNames(kind)[Math.floor(index / 6)];
  }
  function image(kind, index = 0) {
    if (!Object.hasOwn(wildCoats, kind)) return '';
    if (!Number.isInteger(index) || index < 0 || index >= 36) index = 0;
    const src = index ? 'assets/looks/' + kind + '-' + index : 'assets/pet-' + kind;
    return '<img class="pet-img" draggable="false" alt="" src="' + src + '.webp">';
  }
  return {image, name, paletteNames, markingNames};
})();
