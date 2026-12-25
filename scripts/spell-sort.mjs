/**
 * Grouped compendium browser results:
 *  - Sort Spells by Level: when the browser lists only spells, results are ordered by level
 *    (cantrips first) and then by name, with a header above each level.
 *  - Sort Monsters by CR: when the browser lists only NPCs, results are ordered by Challenge
 *    Rating (lowest first, no CR last) and then by name, with a header above each CR.
 */

import { CSS } from "./constants.mjs";
import { isOn } from "./settings.mjs";

/**
 * @typedef {object} GroupMode
 * @property {string} setting       Setting key that switches this grouping on.
 * @property {string} documentName  Document class the browser must be listing.
 * @property {string} type          The single type the browser must be filtered to.
 * @property {string} field         Key path of the value results are grouped by.
 * @property {function(*): number} value   Read a sortable number from the raw field value.
 * @property {function(number): string} label  Header text for a group.
 */

/** @type {GroupMode[]} */
const MODES = [
  {
    setting: "spellLevelSort",
    documentName: "Item",
    type: "spell",
    field: "system.level",
    value: v => Number(v ?? 0),
    label: level => game.i18n.localize(CONFIG.DND5E.spellLevels?.[level] ?? `Level ${level}`)
  },
  {
    setting: "monsterCrSort",
    documentName: "Actor",
    type: "npc",
    field: "system.details.cr",
    // No CR sorts after every real CR.
    value: v => ((v === null) || (v === undefined) || (v === "") || isNaN(Number(v))) ? Infinity : Number(v),
    label: cr => {
      if ( cr === Infinity ) return `${game.i18n.localize("DND5E.AbbreviationCR")} —`;
      return `${game.i18n.localize("DND5E.AbbreviationCR")} ${dnd5e.utils.formatCR(cr)}`;
    }
  }
];

/**
 * The grouping that applies to a browser filtered to these types, if any.
 * @param {string} documentName
 * @param {Set<string>} types
 * @returns {GroupMode|undefined}
 */
function modeFor(documentName, types) {
  if ( types?.size !== 1 ) return;
  return MODES.find(m => (m.documentName === documentName) && types.has(m.type) && isOn(m.setting));
}

/** Group value of each result the browser has fetched, by UUID. */
const groups = new Map();

/** Wrap the browser's fetch and watch its results list. Called during init. */
export function registerSpellSort() {
  const Browser = dnd5e.applications.CompendiumBrowser;
  const original = Browser.fetch;

  Browser.fetch = async function(documentClass, options={}) {
    const mode = modeFor(documentClass?.metadata?.name, options.types);
    if ( !mode ) return original.call(this, documentClass, options);

    const indexFields = new Set(options.indexFields ?? []);
    indexFields.add(mode.field);
    const results = await original.call(this, documentClass, { ...options, indexFields, sort: false });

    // Read each result's group once, rather than in every comparison.
    const rows = results.map(result => {
      const group = mode.value(foundry.utils.getProperty(result, mode.field));
      groups.set(result.uuid, group);
      return { result, group, name: String(result.name) };
    });
    const { compare } = new Intl.Collator(game.i18n.lang);
    // Infinity - Infinity is NaN, which is falsy, so two no-CR results fall through to name.
    rows.sort((a, b) => (a.group - b.group) || compare(a.name, b.name));
    return rows.map(row => row.result);
  };

  Hooks.on("renderCompendiumBrowser", app => watchResults(app));
}

/**
 * The results list being watched in each browser.
 * @type {WeakMap<CompendiumBrowser, { list: HTMLElement, observer: MutationObserver }>}
 */
const watched = new WeakMap();

/**
 * Keep group headers in the results list as batches of results load in. Redrawing the results swaps in
 * a new list, so this runs after every render and moves to the new list when there is one.
 * @param {CompendiumBrowser} app
 */
function watchResults(app) {
  const list = app.element?.querySelector('[data-application-part="results"] .item-list');
  const current = watched.get(app);
  if ( current?.list === list ) return;
  current?.observer.disconnect();
  watched.delete(app);
  if ( !list ) return;

  /** The last result given a header check, and the group it was in. */
  let last = null;
  let group = null;

  const update = () => {
    // The list was refilled, rather than added to: start again from the top.
    if ( last?.parentElement !== list ) {
      list.querySelectorAll(`:scope > .${CSS}-level-header`).forEach(h => h.remove());
      last = group = null;
    }
    const filters = app.currentFilters;
    const mode = modeFor(filters?.documentClass, filters?.types);
    if ( mode ) {
      let row = last ? last.nextElementSibling : list.firstElementChild;
      for ( ; row; row = row.nextElementSibling ) {
        if ( !row.dataset.uuid ) continue;
        last = row;
        const value = groups.get(row.dataset.uuid);
        if ( (value === undefined) || (value === group) ) continue;
        group = value;
        row.before(header(mode.label(value)));
      }
    }
    // Forget the changes just made here, so they don't set this off again.
    observer.takeRecords();
  };

  const observer = new MutationObserver(update);
  observer.observe(list, { childList: true });
  watched.set(app, { list, observer });
  update();
}

/**
 * A group header row.
 * @param {string} label
 * @returns {HTMLLIElement}
 */
function header(label) {
  const li = document.createElement("li");
  li.className = `${CSS}-level-header`;
  const h4 = document.createElement("h4");
  h4.textContent = label;
  li.append(h4);
  return li;
}
