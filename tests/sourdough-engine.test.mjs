import assert from 'node:assert/strict';
import engine from '../sourdough-engine.js';

function close(actual, expected, message) {
  assert.ok(Math.abs(actual - expected) < 1e-8, (message || 'Values differ') + ': expected ' + expected + ', got ' + actual);
}

const baseBuild = {
  operation: 'build',
  unit: 'g',
  basis: 'flour',
  targetAmount: 500,
  hydrationPercent: 75,
  starterPercent: 20,
  starterHydrationPercent: 100,
  saltPercent: 2,
  loafCount: 1,
  flours: [{ name: 'Bread flour', share: 100 }],
  extras: []
};

{
  const result = engine.execute(baseBuild);
  assert.equal(result.ok, true);
  const data = result.data;
  close(data.starterMassGrams, 100, 'starter mass');
  close(data.starterFlourGrams, 50, 'starter flour');
  close(data.starterWaterGrams, 50, 'starter water');
  close(data.flourToAddGrams, 450, 'flour to add');
  close(data.waterToAddGrams, 325, 'water to add');
  close(data.saltGrams, 10, 'salt');
  close(data.doughMassGrams, 885, 'total dough');
  close(data.hydrationPercent, 75, 'true hydration');
}

{
  const result = engine.execute({ ...baseBuild, hydrationPercent: 70 });
  assert.equal(result.ok, true);
  close(result.data.waterToAddGrams, 300, '70% water to add');
  close(result.data.doughMassGrams, 860, '70% total dough');
}

{
  const result = engine.execute({ ...baseBuild, starterHydrationPercent: 60 });
  assert.equal(result.ok, true);
  close(result.data.starterFlourGrams, 62.5, 'stiff starter flour');
  close(result.data.starterWaterGrams, 37.5, 'stiff starter water');
  close(result.data.waterToAddGrams, 337.5, 'stiff starter added water');
  close(result.data.doughMassGrams, 885, 'stiff starter dough mass');
}

{
  const result = engine.execute({
    ...baseBuild,
    basis: 'dough',
    targetAmount: 885
  });
  assert.equal(result.ok, true);
  close(result.data.totalFlourGrams, 500, 'target dough basis total flour');
  close(result.data.waterToAddGrams, 325, 'target dough basis water');
}

{
  const result = engine.execute({
    ...baseBuild,
    flours: [
      { name: 'Bread flour', share: 70 },
      { name: 'Whole wheat', share: 30 }
    ]
  });
  assert.equal(result.ok, true);
  assert.equal(result.data.flourRows.length, 2);
  close(result.data.flourRows[0].addGrams, 300, 'bread flour after starter contribution');
  close(result.data.flourRows[1].addGrams, 150, 'whole wheat flour');
}

{
  const result = engine.execute({
    ...baseBuild,
    flours: [
      { name: 'Bread flour', share: 70 },
      { name: 'Rye', share: 0 },
      { name: 'Whole wheat', share: 30 }
    ],
    starterFlourIndex: 2
  });
  assert.equal(result.ok, true);
  assert.equal(result.data.flourRows.length, 3);
  close(result.data.flourRows[0].addGrams, 350, 'bread flour with zero-share row before starter flour');
  close(result.data.flourRows[1].addGrams, 0, 'zero-share rye row is preserved');
  close(result.data.flourRows[2].addGrams, 100, 'starter flour is deducted from selected whole wheat row');
  assert.equal(result.data.starterFlourSource, 'Whole wheat');
}

{
  const result = engine.execute({
    ...baseBuild,
    extras: [{ name: 'Milk', amount: 100, waterPercent: 87 }]
  });
  assert.equal(result.ok, true);
  close(result.data.extrasWaterGrams, 87, 'milk water contribution');
  close(result.data.waterToAddGrams, 238, 'water reduced by starter and milk moisture');
  close(result.data.extrasDryMassGrams, 13, 'milk dry matter');
  close(result.data.doughMassGrams, 898, 'dough mass with milk moisture counted once');
}

{
  const result = engine.execute({
    ...baseBuild,
    basis: 'dough',
    targetAmount: 985,
    extras: [{ name: 'Milk', amount: 100, waterPercent: 87 }]
  });
  assert.equal(result.ok, true);
  close(result.data.totalFlourGrams, 972 / 1.77, 'dough basis solves flour after optional ingredient dry mass');
  close(result.data.extrasDryMassGrams, 13, 'dough basis milk dry matter');
  close(result.data.doughMassGrams, 985, 'dough basis preserves exact requested weight');
}

{
  const checked = engine.execute({
    operation: 'check',
    unit: 'g',
    flours: [{ name: 'Bread flour', amount: 450 }],
    waterAdded: 325,
    starterMass: 100,
    starterHydrationPercent: 100,
    saltMass: 10,
    extras: []
  });
  assert.equal(checked.ok, true);
  close(checked.data.totalFlourGrams, 500, 'checked total flour');
  close(checked.data.totalWaterGrams, 375, 'checked total water');
  close(checked.data.hydrationPercent, 75, 'checked true hydration');
  close(checked.data.starterPercent, 20, 'checked starter percentage');
  close(checked.data.saltPercent, 2, 'checked salt percentage');
  close(checked.data.doughMassGrams, 885, 'checked dough mass');
}

{
  const checked = engine.execute({
    operation: 'check',
    unit: 'g',
    flours: [{ name: 'Bread flour', amount: 450 }],
    waterAdded: 325,
    starterMass: 100,
    starterHydrationPercent: 100,
    saltMass: 10,
    extras: [],
    targetDoughWeight: 1770
  });
  assert.equal(checked.ok, true);
  close(checked.data.scale.factor, 2, 'scale factor');
  close(checked.data.scale.flourRows[0].grams, 900, 'scaled flour');
  close(checked.data.scale.waterAddedGrams, 650, 'scaled water');
  close(checked.data.scale.starterMassGrams, 200, 'scaled starter');
  close(checked.data.scale.doughMassGrams, 1770, 'scaled dough');
}

{
  const feeding = engine.execute({
    operation: 'feeding',
    unit: 'g',
    targetStarter: 500,
    seedRatio: 1,
    flourRatio: 2,
    waterRatio: 2
  });
  assert.equal(feeding.ok, true);
  close(feeding.data.seedGrams, 100, 'feeding seed');
  close(feeding.data.flourGrams, 200, 'feeding flour');
  close(feeding.data.waterGrams, 200, 'feeding water');
}

{
  const result = engine.execute({
    operation: 'build', unit: 'oz', basis: 'flour',
    targetAmount: 17.637, hydrationPercent: 75,
    starterPercent: 20, starterHydrationPercent: 100, saltPercent: 2,
    loafCount: 2, flours: [{ name: 'Bread flour', share: 100 }], extras: []
  });
  assert.equal(result.ok, true);
  close(result.data.totalFlourGrams, 500.00053935562505, 'ounce input converts to grams');
  close(result.data.perLoafDoughGrams, result.data.doughMassGrams / 2, 'per loaf yield');
}

for (const input of [
  { ...baseBuild, targetAmount: '' },
  { ...baseBuild, hydrationPercent: -1 },
  { ...baseBuild, hydrationPercent: 251 },
  { ...baseBuild, starterPercent: 201 },
  { ...baseBuild, saltPercent: 21 },
  { ...baseBuild, loafCount: 1.5 },
  { ...baseBuild, unit: 'stone' },
  { ...baseBuild, flours: [{ name: 'Bread flour', share: 70 }, { name: 'Rye', share: 20 }] },
  { ...baseBuild, extras: [{ name: 'Milk', amount: 100, waterPercent: 100 }], hydrationPercent: 10 }
]) {
  assert.equal(engine.execute(input).ok, false);
}

assert.equal(engine.execute({
  operation: 'check', unit: 'g', flours: [{ name: 'Bread flour', amount: 0 }],
  waterAdded: 0, starterMass: 0, saltMass: 0, extras: []
}).ok, false);

assert.equal(engine.execute({
  operation: 'feeding', unit: 'g', targetStarter: 100, seedRatio: 0, flourRatio: 1, waterRatio: 1
}).ok, false);

assert.equal(engine.execute({ operation: 'unknown' }).ok, false);

console.log('Sourdough engine checks passed.');
