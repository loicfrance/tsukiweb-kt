/**
 * Make changes to the raw fullscript, before the conversion.
 * @param {string} text complete script text
 * @param helpers `replaceOnce(text, search, replacement)`: same as
 * `text.replace`, but throws when the searched text is missing
 * @returns {string|null} the changed script, or null if no change was made
 */
export function fullscript_fixes(text, helpers) {
    // These unfinished sentences pause before the next line or sprite change.
    // An em dash alone does not trigger clickstr.
    return text.replace(/(?:慢悠悠地|更何況|慢慢地|說到底|再清楚不過|我忽然覺得|而祭典一結束)———$/gm, "$&@");
}

// The converter inserts @ immediately after clickstr characters. Finish the
// quotation before waiting, keeping the number of waits on each line intact.
function closeBeforeClick(block) {
    for (const [token, index] of block) {
        if (typeof token.text !== "string") continue
        const atPage = block.at(index + 1)?.cmd === "\\"
        // In s532 the entire parenthetical question is a separate beat.
        token.text = token.text
            .replace(/（？@）。@$/, "@（？）。@")
            .replace(/@([”’』》]，?|，)/g, (match, close, at, line) => {
                // A trailing @ before a page break is removed by the converter.
                if (atPage && at + match.length === line.length) return match
                return close + "@"
            })
    }
}

/** @type {Record<string, (block: Block)=>void>} */
export const block_fixes = Object.fromEntries([
    "s24", "s25", "s26", "s55", "s56", "s84", "s88", "s130", "s135", "s199", "s225",
    "s227", "s236", "s501", "s519", "s524", "s528", "s529",
    "s532", "s533", "s535", "s536", "s537", "s539", "s542", "s543",
].map(scene => [scene, closeBeforeClick]))

/**
 * List the start and end pages at which eroskips must be placed in each scenes.
 * `eroskip {end-start}` is inserted right after the {start}th page break.
 * If the end page is omitted (only allowed for the last entry of the scene),
 * the end will be placed after the last page at the end of the scene.
 * @type {Record<string,
 *  [number] | [number, number] | [...[number, number][], [number]|[number, number]]>
 * }
 */
export const eroskip_pages = {
    s256: [[10, 43]],
    s511: [[7, 76]],
    s544: [[1, 31]],
    s545: [[12, 39]],
    s546: [[5, 69]],
}

/**
 * Make changes to a line of a daily message.
 * @param {string} line text line of a daily message
 * @returns {string} the changed line
 */
export function daily_message_fixes(line) {
    return line
}
