(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ZemToolsSourdoughEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const UNIT_TO_G = Object.freeze({
    g: 1,
    kg: 1000,
    oz: 28.349523125,
    lb: 453.59237
  });
  const MAX_MASS_G = 1e10;
  const EPSILON = 1e-8;

  function failure(code, message) {
    return { ok: false, error: { code, message } };
  }

  function isSupportedUnit(unit) {
    return Object.prototype.hasOwnProperty.call(UNIT_TO_G, unit);
  }

  function toGrams(value, unit) {
    return value * UNIT_TO_G[unit];
  }

  function fromGrams(value, unit) {
    return value / UNIT_TO_G[unit];
  }

  function readNumber(value, label, options) {
    const opts = options || {};
    const raw = value === null || value === undefined ? '' : String(value).trim();
    if (opts.optional && raw === '') return { ok: true, value: opts.defaultValue ?? 0 };
    if (raw === '') return failure('MISSING_VALUE', label + ' is required.');
    const number = Number(raw);
    if (!Number.isFinite(number)) return failure('INVALID_NUMBER', label + ' must be a valid number.');
    if (opts.min !== undefined && number < opts.min) {
      return failure('BELOW_MINIMUM', label + ' must be at least ' + opts.min + '.');
    }
    if (opts.max !== undefined && number > opts.max) {
      return failure('ABOVE_MAXIMUM', label + ' must be no more than ' + opts.max + '.');
    }
    return { ok: true, value: number };
  }

  function readMass(value, unit, label, options) {
    if (!isSupportedUnit(unit)) return failure('INVALID_UNIT', 'Choose grams, kilograms, ounces or pounds.');
    const opts = options || {};
    const parsed = readNumber(value, label, {
      optional: opts.optional,
      defaultValue: 0,
      min: opts.min === undefined ? 0 : opts.min,
      max: opts.max === undefined ? MAX_MASS_G / UNIT_TO_G[unit] : opts.max
    });
    if (!parsed.ok) return parsed;
    const grams = toGrams(parsed.value, unit);
    if (!Number.isFinite(grams) || grams < 0 || grams > MAX_MASS_G) {
      return failure('INVALID_MASS', label + ' is outside the supported calculation range.');
    }
    if (!opts.allowZero && grams <= 0) {
      return failure('ZERO_MASS', label + ' must be greater than zero.');
    }
    return { ok: true, grams };
  }

  function normalizeFlourRows(rows, unit, mode) {
    if (!Array.isArray(rows) || rows.length < 1 || rows.length > 8) {
      return failure('INVALID_FLOUR_ROWS', 'Add between 1 and 8 flour types.');
    }
    const output = [];
    for (let index = 0; index < rows.length; index += 1) {
      const row = rows[index] || {};
      const name = String(row.name || '').trim().slice(0, 50);
      if (!name) return failure('INVALID_FLOUR_NAME', 'Give every flour type a name.');
      if (mode === 'share') {
        const share = readNumber(row.share, name + ' flour share', { min: 0, max: 100 });
        if (!share.ok) return share;
        if (share.value > 0) output.push({ name, share: share.value });
      } else {
        const amount = readMass(row.amount, unit, name + ' flour', { optional: true, allowZero: true });
        if (!amount.ok) return amount;
        if (amount.grams > 0) output.push({ name, grams: amount.grams });
      }
    }
    if (!output.length) return failure('NO_FLOUR', 'Enter at least one flour type with a positive amount or share.');
    if (mode === 'share') {
      const total = output.reduce((sum, item) => sum + item.share, 0);
      if (Math.abs(total - 100) > 0.05) {
        return failure('FLOUR_SHARE_TOTAL', 'Flour shares must add up to 100%. Current total: ' + total.toFixed(2) + '%.');
      }
    }
    return { ok: true, rows: output };
  }

  function normalizeExtras(rows, unit) {
    if (!Array.isArray(rows)) return failure('INVALID_EXTRAS', 'Ingredient additions must be a list.');
    if (rows.length > 8) return failure('TOO_MANY_EXTRAS', 'Use no more than 8 optional ingredient additions.');
    const output = [];
    for (const row of rows) {
      const item = row || {};
      const name = String(item.name || '').trim().slice(0, 50);
      const amount = readMass(item.amount, unit, (name || 'Optional ingredient') + ' amount', { optional: true, allowZero: true });
      if (!amount.ok) return amount;
      if (amount.grams <= 0) continue;
      if (!name) return failure('INVALID_EXTRA_NAME', 'Give each optional ingredient a name.');
      const fraction = readNumber(item.waterPercent, name + ' water content', { optional: true, defaultValue: 0, min: 0, max: 100 });
      if (!fraction.ok) return fraction;
      output.push({
        name,
        grams: amount.grams,
        waterPercent: fraction.value,
        waterGrams: amount.grams * fraction.value / 100
      });
    }
    return { ok: true, rows: output };
  }

  function roundSafe(value) {
    return Math.abs(value) < EPSILON ? 0 : value;
  }

  function calculateBuild(input) {
    const values = input || {};
    const unit = values.unit || 'g';
    if (!isSupportedUnit(unit)) return failure('INVALID_UNIT', 'Choose grams, kilograms, ounces or pounds.');

    const basis = values.basis || 'flour';
    if (basis !== 'flour' && basis !== 'dough') {
      return failure('INVALID_BASIS', 'Choose total flour or target dough weight as the recipe basis.');
    }
    const target = readMass(values.targetAmount, unit, basis === 'flour' ? 'Total flour target' : 'Target dough weight', { allowZero: false });
    if (!target.ok) return target;

    const hydration = readNumber(values.hydrationPercent, 'Target true hydration', { min: 0, max: 250 });
    if (!hydration.ok) return hydration;
    const starterPercent = readNumber(values.starterPercent, 'Starter percentage', { min: 0, max: 200 });
    if (!starterPercent.ok) return starterPercent;
    const starterHydration = readNumber(values.starterHydrationPercent, 'Starter hydration', { min: 1, max: 1000 });
    if (!starterHydration.ok) return starterHydration;
    const saltPercent = readNumber(values.saltPercent, 'Salt percentage', { min: 0, max: 20 });
    if (!saltPercent.ok) return saltPercent;
    const loafCount = readNumber(values.loafCount, 'Loaf count', { optional: true, defaultValue: 1, min: 1, max: 100 });
    if (!loafCount.ok) return loafCount;
    if (!Number.isInteger(loafCount.value)) return failure('INVALID_LOAF_COUNT', 'Loaf count must be a whole number from 1 to 100.');

    const flours = normalizeFlourRows(values.flours || [{ name: 'Bread flour', share: 100 }], unit, 'share');
    if (!flours.ok) return flours;
    const extras = normalizeExtras(values.extras || [], unit);
    if (!extras.ok) return extras;

    const extraMass = extras.rows.reduce((sum, item) => sum + item.grams, 0);
    const extraWater = extras.rows.reduce((sum, item) => sum + item.waterGrams, 0);
    const extraDryMass = extraMass - extraWater;
    const h = hydration.value / 100;
    const saltRatio = saltPercent.value / 100;
    const totalFlour = basis === 'flour'
      ? target.grams
      : (target.grams - extraDryMass) / (1 + h + saltRatio);

    if (!Number.isFinite(totalFlour) || totalFlour <= 0) {
      return failure('TARGET_TOO_SMALL', 'Target dough weight must be greater than the optional ingredients you added.');
    }

    const starterMass = totalFlour * starterPercent.value / 100;
    const starterFlour = starterMass / (1 + starterHydration.value / 100);
    const starterWater = starterMass - starterFlour;
    const totalWater = totalFlour * h;
    const saltMass = totalFlour * saltRatio;
    const waterToAdd = totalWater - starterWater - extraWater;

    const starterFlourIndex = Number.isInteger(Number(values.starterFlourIndex)) ? Number(values.starterFlourIndex) : 0;
    if (starterFlourIndex < 0 || starterFlourIndex >= flours.rows.length) {
      return failure('INVALID_STARTER_FLOUR', 'Choose which flour type supplies the flour in your starter.');
    }

    const flourOutputs = flours.rows.map((row, index) => {
      const totalGrams = totalFlour * row.share / 100;
      const starterContribution = index === starterFlourIndex ? starterFlour : 0;
      return {
        name: row.name,
        share: row.share,
        totalGrams,
        addGrams: totalGrams - starterContribution,
        starterContributionGrams: starterContribution
      };
    });

    if (flourOutputs.some(row => row.addGrams < -EPSILON)) {
      return failure('STARTER_FLOUR_EXCEEDS_SHARE', 'The starter contributes more flour than the selected flour share. Increase that flour share or choose another flour type for the starter.');
    }
    if (waterToAdd < -EPSILON) {
      return failure('EXTRA_WATER_EXCEEDS_TARGET', 'The optional ingredients already contribute more water than the target hydration allows. Increase target hydration or reduce their amounts/water content.');
    }

    const doughMass = totalFlour + totalWater + saltMass + extraDryMass;
    const perLoafFactor = 1 / loafCount.value;
    const scaleOutput = value => roundSafe(value * perLoafFactor);
    const flourRows = flourOutputs.map(row => ({
      name: row.name,
      share: row.share,
      totalGrams: row.totalGrams,
      addGrams: roundSafe(row.addGrams),
      perLoafGrams: scaleOutput(row.addGrams)
    }));
    const extraRows = extras.rows.map(row => ({
      name: row.name,
      grams: row.grams,
      perLoafGrams: scaleOutput(row.grams),
      waterGrams: row.waterGrams,
      waterPercent: row.waterPercent
    }));

    return {
      ok: true,
      data: {
        operation: 'build',
        unit,
        basis,
        totalFlourGrams: totalFlour,
        totalWaterGrams: totalWater,
        starterMassGrams: starterMass,
        starterFlourGrams: starterFlour,
        starterWaterGrams: starterWater,
        flourToAddGrams: totalFlour - starterFlour,
        waterToAddGrams: roundSafe(waterToAdd),
        saltGrams: saltMass,
        extrasGrams: extraMass,
        extrasWaterGrams: extraWater,
        extrasDryMassGrams: extraDryMass,
        doughMassGrams: doughMass,
        hydrationPercent: hydration.value,
        starterPercent: starterPercent.value,
        starterHydrationPercent: starterHydration.value,
        saltPercent: saltPercent.value,
        loafCount: loafCount.value,
        perLoafDoughGrams: doughMass / loafCount.value,
        flourRows,
        extraRows,
        starterFlourSource: flours.rows[starterFlourIndex].name
      }
    };
  }

  function calculateCheck(input) {
    const values = input || {};
    const unit = values.unit || 'g';
    if (!isSupportedUnit(unit)) return failure('INVALID_UNIT', 'Choose grams, kilograms, ounces or pounds.');

    const flours = normalizeFlourRows(values.flours || [], unit, 'amount');
    if (!flours.ok) return flours;
    const water = readMass(values.waterAdded, unit, 'Water added', { optional: true, allowZero: true });
    if (!water.ok) return water;
    const starter = readMass(values.starterMass, unit, 'Starter or levain', { optional: true, allowZero: true });
    if (!starter.ok) return starter;
    const salt = readMass(values.saltMass, unit, 'Salt', { optional: true, allowZero: true });
    if (!salt.ok) return salt;
    const starterHydration = readNumber(values.starterHydrationPercent, 'Starter hydration', {
      optional: true, defaultValue: 100, min: 1, max: 1000
    });
    if (!starterHydration.ok) return starterHydration;
    const extras = normalizeExtras(values.extras || [], unit);
    if (!extras.ok) return extras;

    const flourAdded = flours.rows.reduce((sum, row) => sum + row.grams, 0);
    const starterFlour = starter.grams / (1 + starterHydration.value / 100);
    const starterWater = starter.grams - starterFlour;
    const extrasMass = extras.rows.reduce((sum, row) => sum + row.grams, 0);
    const extrasWater = extras.rows.reduce((sum, row) => sum + row.waterGrams, 0);
    const totalFlour = flourAdded + starterFlour;
    if (totalFlour <= 0) return failure('NO_TOTAL_FLOUR', 'The recipe must contain flour, including flour inside the starter.');
    const totalWater = water.grams + starterWater + extrasWater;
    const hydrationPercent = totalWater / totalFlour * 100;
    const starterPercent = starter.grams / totalFlour * 100;
    const saltPercent = salt.grams / totalFlour * 100;
    const doughMass = flourAdded + water.grams + starter.grams + salt.grams + extrasMass;

    let scale = null;
    const rawScale = values.targetDoughWeight;
    if (rawScale !== null && rawScale !== undefined && String(rawScale).trim() !== '') {
      const target = readMass(rawScale, unit, 'Target scaled dough weight', { allowZero: false });
      if (!target.ok) return target;
      const factor = target.grams / doughMass;
      if (!Number.isFinite(factor) || factor <= 0 || factor > 10000) {
        return failure('INVALID_SCALE_FACTOR', 'The requested scale is outside the supported range.');
      }
      scale = {
        factor,
        targetDoughGrams: target.grams,
        flourRows: flours.rows.map(row => ({ name: row.name, grams: row.grams * factor })),
        waterAddedGrams: water.grams * factor,
        starterMassGrams: starter.grams * factor,
        saltGrams: salt.grams * factor,
        extras: extras.rows.map(row => ({ name: row.name, grams: row.grams * factor, waterPercent: row.waterPercent })),
        totalFlourGrams: totalFlour * factor,
        totalWaterGrams: totalWater * factor,
        doughMassGrams: doughMass * factor
      };
    }

    return {
      ok: true,
      data: {
        operation: 'check',
        unit,
        flourAddedGrams: flourAdded,
        totalFlourGrams: totalFlour,
        waterAddedGrams: water.grams,
        totalWaterGrams: totalWater,
        starterMassGrams: starter.grams,
        starterFlourGrams: starterFlour,
        starterWaterGrams: starterWater,
        saltGrams: salt.grams,
        extrasGrams: extrasMass,
        extrasWaterGrams: extrasWater,
        doughMassGrams: doughMass,
        hydrationPercent,
        starterPercent,
        saltPercent,
        flourRows: flours.rows,
        extraRows: extras.rows,
        scale
      }
    };
  }

  function calculateFeeding(input) {
    const values = input || {};
    const unit = values.unit || 'g';
    if (!isSupportedUnit(unit)) return failure('INVALID_UNIT', 'Choose grams, kilograms, ounces or pounds.');
    const target = readMass(values.targetStarter, unit, 'Target starter amount', { allowZero: false });
    if (!target.ok) return target;
    const seed = readNumber(values.seedRatio, 'Seed ratio', { min: Number.EPSILON, max: 10000 });
    if (!seed.ok) return seed;
    const flour = readNumber(values.flourRatio, 'Flour ratio', { min: Number.EPSILON, max: 10000 });
    if (!flour.ok) return flour;
    const water = readNumber(values.waterRatio, 'Water ratio', { min: Number.EPSILON, max: 10000 });
    if (!water.ok) return water;
    const totalParts = seed.value + flour.value + water.value;
    const data = {
      operation: 'feeding',
      unit,
      targetStarterGrams: target.grams,
      seedRatio: seed.value,
      flourRatio: flour.value,
      waterRatio: water.value,
      seedGrams: target.grams * seed.value / totalParts,
      flourGrams: target.grams * flour.value / totalParts,
      waterGrams: target.grams * water.value / totalParts,
      totalParts
    };
    return { ok: true, data };
  }

  function execute(request) {
    const input = request || {};
    if (input.operation === 'build') return calculateBuild(input);
    if (input.operation === 'check') return calculateCheck(input);
    if (input.operation === 'feeding') return calculateFeeding(input);
    return failure('INVALID_OPERATION', 'Choose recipe building, recipe checking or starter feeding.');
  }

  return Object.freeze({
    contractVersion: 1,
    execute,
    calculateBuild,
    calculateCheck,
    calculateFeeding,
    isSupportedUnit,
    toGrams,
    fromGrams
  });
});
