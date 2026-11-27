/**
 * ZemTools Text Processing Engine
 * Phase 1: deterministic, dependency-free browser text transformations.
 *
 * This module deliberately does not read from or write to storage, network,
 * analytics, cookies, or the DOM. Callers own state/history and UI.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.ZemToolsTextEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DEFAULT_LIMITS = Object.freeze({
    maxInputChars: 5_000_000,
    maxOperations: 20
  });

  function assertText(value, name = "text") {
    if (typeof value !== "string") {
      throw new TypeError(name + " must be a string");
    }
    if (value.length > DEFAULT_LIMITS.maxInputChars) {
      throw new RangeError(name + " exceeds the 5,000,000 character safety limit");
    }
    return value;
  }

  function normalizeNewlines(text) {
    return assertText(text).replace(/\r\n?/g, "\n");
  }

  function toWords(text) {
    return normalizeNewlines(text)
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
      .split(/[^\p{L}\p{N}]+/u)
      .filter(Boolean);
  }

  function caseConvert(text, mode) {
    assertText(text);
    const normalized = normalizeNewlines(text);
    const lower = value => value.toLocaleLowerCase();
    const cap = value => value.length
      ? value.charAt(0).toLocaleUpperCase() + value.slice(1).toLocaleLowerCase()
      : value;
    const wordsInLine = line => line.split(/\s+/)
      .filter(Boolean)
      .map(value => value.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""))
      .filter(Boolean);

    // Match the existing Case Converter's per-line transformations.
    return normalized.split("\n").map(line => {
      switch (mode) {
        case "upper": return line.toLocaleUpperCase();
        case "lower": return line.toLocaleLowerCase();
        case "title":
          return line.toLocaleLowerCase().replace(/\b(\p{L})([\p{L}\p{N}]*)/gu,
            (match, first, rest) => first.toLocaleUpperCase() + rest);
        case "sentence":
          return lower(line).replace(/(^|[.!?]\s+)(\p{L})/gu,
            (match, prefix, first) => prefix + first.toLocaleUpperCase());
        case "camel": {
          const words = wordsInLine(line).map(lower);
          return words.length ? words[0] + words.slice(1).map(cap).join("") : "";
        }
        case "pascal": return wordsInLine(line).map(value => cap(lower(value))).join("");
        case "snake": return wordsInLine(line).map(lower).join("_");
        case "kebab": return wordsInLine(line).map(lower).join("-");
        case "constant": return wordsInLine(line).map(value => value.toLocaleUpperCase()).join("_");
        default: throw new RangeError("Unsupported case conversion mode: " + mode);
      }
    }).join("\n");
  }

  function cleanText(text, options = {}) {
    const source = normalizeNewlines(text);
    const opts = {
      trimLines: options.trimLines !== false,
      collapseSpaces: options.collapseSpaces !== false,
      removeBlankLines: options.removeBlankLines === true,
      maxConsecutiveBlankLines: Number.isInteger(options.maxConsecutiveBlankLines)
        ? Math.max(0, Math.min(10, options.maxConsecutiveBlankLines))
        : null,
      removeDuplicateLines: options.removeDuplicateLines === true,
      duplicateIgnoreCase: options.duplicateIgnoreCase === true,
      duplicateTrim: options.duplicateTrim === true
    };

    let lines = source.split("\n");
    if (opts.trimLines) lines = lines.map(line => line.trim());
    if (opts.collapseSpaces) lines = lines.map(line => line.replace(/[\t ]{2,}/g, " "));
    if (opts.removeBlankLines) lines = lines.filter(line => line.trim() !== "");

    if (opts.maxConsecutiveBlankLines !== null) {
      const output = [];
      let blankRun = 0;
      for (const line of lines) {
        if (line.trim() === "") {
          blankRun += 1;
          if (blankRun <= opts.maxConsecutiveBlankLines) output.push(line);
        } else {
          blankRun = 0;
          output.push(line);
        }
      }
      lines = output;
    }

    if (opts.removeDuplicateLines) {
      const seen = new Set();
      lines = lines.filter(line => {
        const keyBase = opts.duplicateTrim ? line.trim() : line;
        const key = opts.duplicateIgnoreCase ? keyBase.toLocaleLowerCase() : keyBase;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    return lines.join("\n");
  }

  function removeLineBreaks(text, options = {}) {
    const source = normalizeNewlines(text);
    const replacement = options.replacement ?? " ";
    if (typeof replacement !== "string") throw new TypeError("replacement must be a string");
    if (options.mode === "all") return source.replace(/\n/g, replacement);
    if (options.mode === "paragraphs") {
      return source
        .split(/\n\s*\n+/)
        .map(paragraph => paragraph.replace(/\n/g, replacement).replace(/[\t ]+/g, " ").trim())
        .join("\n\n");
    }
    if (options.mode === "single") return source.replace(/\n/g, replacement);
    throw new RangeError("Unsupported line-break mode");
  }

  function removeDuplicateLines(text, options = {}) {
    const source = normalizeNewlines(text);
    const lines = source.split("\n");
    const ignoreCase = options.ignoreCase === true;
    const trim = options.trim === true;
    const ignoreBlank = options.ignoreBlank === true;
    const keep = options.keep === "last" ? "last" : "first";
    const resultMode = options.resultMode || "remove";

    const eligible = line => !(ignoreBlank && line.trim() === "");
    const keyFor = line => {
      let key = trim ? line.trim() : line;
      if (ignoreCase) key = key.toLocaleLowerCase();
      return key;
    };

    const counts = new Map();
    for (const line of lines) {
      if (!eligible(line)) continue;
      const key = keyFor(line);
      counts.set(key, (counts.get(key) || 0) + 1);
    }

    const seen = new Set();
    const output = [];
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (!eligible(line)) {
        if (resultMode === "unique" || resultMode === "remove") output.push(line);
        continue;
      }
      const key = keyFor(line);
      const count = counts.get(key) || 0;
      if (resultMode === "duplicates") {
        if (count > 1) output.push(line);
        continue;
      }
      if (resultMode === "unique") {
        if (count === 1) output.push(line);
        continue;
      }
      if (resultMode !== "remove") throw new RangeError("Unsupported duplicate result mode");

      if (keep === "first") {
        if (!seen.has(key)) output.push(line);
      } else {
        const next = lines.slice(i + 1).some(candidate => eligible(candidate) && keyFor(candidate) === key);
        if (!next) output.push(line);
      }
      seen.add(key);
    }

    const duplicateGroups = [...counts.values()].filter(count => count > 1).length;
    const duplicateLines = [...counts.values()].reduce((sum, count) => sum + Math.max(0, count - 1), 0);
    return {
      text: output.join("\n"),
      stats: {
        inputLines: lines.length,
        outputLines: output.length,
        duplicateGroups,
        duplicateLines,
        changedLines: lines.length - output.length
      }
    };
  }

  function findReplace(text, find, replacement, options = {}) {
    assertText(text);
    assertText(find, "find");
    assertText(replacement, "replacement");
    if (!find) throw new RangeError("Find text cannot be empty");

    const caseSensitive = options.caseSensitive === true;
    const wholeWord = options.wholeWord === true;
    const replaceFirst = options.replaceFirst === true;
    const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let source = escapeRegExp(find);
    if (wholeWord) source = "(?<![\\p{L}\\p{N}_])(?:" + source + ")(?![\\p{L}\\p{N}_])";
    const flags = caseSensitive ? "gu" : "giu";
    const regex = new RegExp(source, flags);
    const matches = text.match(regex) || [];
    let replacements = 0;
    const output = text.replace(regex, match => {
      replacements += 1;
      return replacement;
    });
    return {
      text: replaceFirst ? text.replace(new RegExp(source, caseSensitive ? "u" : "iu"), replacement) : output,
      stats: { matches: matches.length, replacements: replaceFirst ? Math.min(1, matches.length) : replacements }
    };
  }

  function applyPipeline(input, operations, limits = {}) {
    assertText(input, "input");
    if (!Array.isArray(operations)) throw new TypeError("operations must be an array");
    const maxOperations = limits.maxOperations ?? DEFAULT_LIMITS.maxOperations;
    if (operations.length > maxOperations) throw new RangeError("Too many operations");
    let current = input;
    const steps = [];

    for (const operation of operations) {
      if (!operation || typeof operation !== "object") throw new TypeError("Each operation must be an object");
      const before = current;
      let stats = {};
      switch (operation.type) {
        case "clean":
          current = cleanText(current, operation.options);
          break;
        case "case":
          current = caseConvert(current, operation.mode);
          break;
        case "line-breaks":
          current = removeLineBreaks(current, operation.options);
          break;
        case "duplicates": {
          const result = removeDuplicateLines(current, operation.options);
          current = result.text;
          stats = result.stats;
          break;
        }
        case "replace": {
          const result = findReplace(current, operation.find, operation.replacement, operation.options);
          current = result.text;
          stats = result.stats;
          break;
        }
        default:
          throw new RangeError("Unsupported operation type: " + operation.type);
      }
      steps.push({
        type: operation.type,
        changed: before !== current,
        beforeLength: before.length,
        afterLength: current.length,
        stats
      });
    }

    return {
      input,
      output: current,
      changed: input !== current,
      steps,
      stats: {
        inputCharacters: input.length,
        outputCharacters: current.length,
        inputLines: normalizeNewlines(input).split("\n").length,
        outputLines: normalizeNewlines(current).split("\n").length,
        operationsApplied: steps.length,
        operationsChangedText: steps.filter(step => step.changed).length
      }
    };
  }

  function createHistory(initialText, maxEntries = 50) {
    assertText(initialText, "initialText");
    if (!Number.isInteger(maxEntries) || maxEntries < 2 || maxEntries > 500) {
      throw new RangeError("maxEntries must be an integer from 2 to 500");
    }
    const states = [initialText];
    let index = 0;
    return Object.freeze({
      get current() { return states[index]; },
      get canUndo() { return index > 0; },
      get canRedo() { return index < states.length - 1; },
      get size() { return states.length; },
      commit(nextText) {
        assertText(nextText, "nextText");
        if (nextText === states[index]) return states[index];
        states.splice(index + 1);
        states.push(nextText);
        if (states.length > maxEntries) states.shift();
        index = states.length - 1;
        return states[index];
      },
      undo() {
        if (index > 0) index -= 1;
        return states[index];
      },
      redo() {
        if (index < states.length - 1) index += 1;
        return states[index];
      },
      reset(nextText = initialText) {
        assertText(nextText, "nextText");
        states.splice(0, states.length, nextText);
        index = 0;
        return states[0];
      }
    });
  }

  function diffLines(before, after) {
    const a = normalizeNewlines(before).split("\n");
    const b = normalizeNewlines(after).split("\n");
    const maxCells = 250_000;
    if ((a.length + 1) * (b.length + 1) > maxCells) {
      return { supported: false, reason: "too-large", rows: [] };
    }

    const dp = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
    for (let i = a.length - 1; i >= 0; i -= 1) {
      for (let j = b.length - 1; j >= 0; j -= 1) {
        dp[i][j] = a[i] === b[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const rows = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && a[i] === b[j]) {
        rows.push({ type: "equal", beforeLine: i + 1, afterLine: j + 1, text: a[i] });
        i += 1; j += 1;
      } else if (j < b.length && (i === a.length || dp[i][j + 1] > dp[i + 1][j])) {
        rows.push({ type: "added", beforeLine: null, afterLine: j + 1, text: b[j] });
        j += 1;
      } else {
        rows.push({ type: "removed", beforeLine: i + 1, afterLine: null, text: a[i] });
        i += 1;
      }
    }
    return { supported: true, rows };
  }

  return Object.freeze({
    version: "1.0.0",
    limits: DEFAULT_LIMITS,
    normalizeNewlines,
    caseConvert,
    cleanText,
    removeLineBreaks,
    removeDuplicateLines,
    findReplace,
    applyPipeline,
    createHistory,
    diffLines
  });
});
