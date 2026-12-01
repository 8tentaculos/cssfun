import isObject from './utils/isObject.js';
import __DEV__ from './utils/dev.js';

/**
 * Convert a camelized string to a dashed string.
 * @param {string} str String to be converted.
 * @return {string} The converted string.
 * @private
 */
const camelizedToDashed = str => str.replace(/([A-Z])/g, (g) => `-${g[0].toLowerCase()}`);

/**
 * Resolve a value that may be provided directly or as a function.
 * If it's a function, call it with the provided context and return the result.
 * Otherwise, return the value as is.
 * @param {*} expression Value or function to be resolved.
 * @param {*} context Context (`this`) to call the function with.
 * @return {*} The resolved value.
 * @private
 */
const getResult = (expression, context) =>
    typeof expression !== 'function' ? expression :
        expression.call(context);

/**
 * Define `key` on `target` as an own data property. Unlike an assignment, it does not go
 * through an accessor declared on the prototype, so it shadows a getter with no setter
 * instead of throwing.
 * @param {Object} target Object to define the property on.
 * @param {string} key Property name.
 * @param {*} value Property value.
 * @private
 */
const defineOwn = (target, key, value) => Object.defineProperty(target, key, {
    value, writable : true, enumerable : true, configurable : true
});

/**
 * Match a name that is legal for an HTML attribute. Whitespace, quotes, `>`, `/` and `=`
 * end the name and start another attribute when it is interpolated into markup. Control
 * characters are excluded to match `setAttribute`, which rejects them.
 * @private
 */
// eslint-disable-next-line no-control-regex
const validAttributeNameRegex = /^[^\s"'>/=\u0000-\u001F\u007F-\u009F]+$/;

/**
 * Escape a value so it can be interpolated inside a double quoted HTML attribute.
 * Escapes what the HTML serializer escapes in an attribute value, so the result matches
 * what the DOM produces for the same value: the quote, which would end the value, `&`, so
 * the original text survives parsing, and `<` and `>`, so markup re-parsed in another
 * context can't read the value as a tag.
 * @param {*} value Value to be escaped.
 * @return {string} The escaped value.
 * @private
 */
const escapeAttributeValue = value => String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\u00A0/g, '&nbsp;');

/**
 * Escape the `<` of any `</style` sequence as the CSS escape `\3c `, so CSS text cannot
 * close the `<style>` element it is serialized into. A `<style>` element holds raw text,
 * which only that sequence terminates, so every other `<` is left as it is.
 * @param {*} css CSS text to be escaped.
 * @return {string} The escaped CSS text.
 * @private
 */
const escapeStyleText = css => String(css).replace(/<(?=\/style([\s/>]|$))/gi, '\\3c ');

const styleSheetOptions = ['prefix', 'generateUid', 'generateClassName', 'shouldAttachToDOM', 'attributes', 'renderers'];

/**
 * The StyleSheet class is responsible for creating and managing a CSS stylesheet.
 * It takes a styles object and an optional options object as input, processes the styles, 
 * and generates a CSS stylesheet that can be attached to the DOM, destroyed, or 
 * rendered as a string for server-side rendering.
 * 
 * @module
 * @class
 * @param {Object} styles - The styles object. Keys are class names, selectors or at-rules,
 * and values are style objects holding CSS properties and nested rules. An at-rule key may also hold a statement
 * prelude string, rendered as `@rule prelude;`; an array value emits one statement per
 * element, so a name can repeat (e.g. several `@import` rules) and properties can carry
 * fallback values. The styles object is processed through
 * the renderers to generate the final CSS string. It is stored in the instance as `this.styles`.
 * @param {Object} [options={}] - Configuration options. The following options are assigned to the instance (`this`):
 * `prefix`, `generateUid`, `generateClassName`, `shouldAttachToDOM`, `attributes`, `renderers`.
 * @param {string} [options.prefix] - Prefix for generating unique identifiers and data attributes.
 * Defaults to the static `prefix` of the instance's class.
 * @param {Function} [options.generateUid] - Custom function to generate the unique identifier.
 * @param {Function} [options.generateClassName] - Custom function to generate unique class names.
 * @param {Object|Function} [options.attributes] - Attributes to be added to the `<style>` element.
 * May be a function returning the attributes object, resolved every time the attributes are read: by `toString`
 * and, in the browser, by `attach` when it creates the element. Attributes whose value is `undefined` or `null`
 * are left out.
 * @param {Array|Function} [options.renderers=['parseStyles', 'renderStyles']] - Array of renderer functions or
 * method names, or a function returning such an array. Resolved by `render` on every call and applied in order,
 * each renderer receiving the previous one's output. Renderers are called with the instance as `this`.
 * @param {Function} [options.shouldAttachToDOM] - Custom function to determine whether the StyleSheet should be added to the DOM.
 * 
 * @example
 * // Create a new StyleSheet instance with a styles object.
 * const instance = new StyleSheet({
 *     root: {
 *         color: 'black'
 *     }
 * });
 * 
 * // Attach the StyleSheet instance to the DOM.
 * instance.attach();
 * 
 * // Retrieve the generated classes object from the instance.
 * const { classes } = instance;
 * 
 * // Use the generated class name in your component.
 * function Header() {
 *     return <h1 className={classes.root}>Hello World</h1>;
 * }
 * 
 * @property {Object} classes - Map of class name selectors to their generated unique class name.
 * @property {Object} styles - The original styles object provided to the instance.
 * @property {string} uid - Unique identifier for the StyleSheet instance, generated using `this.generateUid`.
 * @property {string} prefix - Prefix for generating unique identifiers and data attributes. Taken from the
 * options, from the subclass, or from the static `prefix` of the instance's class.
 * @property {Object|Function} [attributes] - Optional attributes to be added to the `<style>` element. May be
 * `undefined`, an object, or a function returning one, resolved by `getDecoratedAttributes` every time the
 * attributes are read. Attributes whose value is `undefined` or `null` are left out.
 * @property {Array|Function} renderers - Renderer functions or method names used to process the styles object,
 * or a function returning them. Resolved by `render` on every call.
 * @property {HTMLElement} el - Reference to the `<style>` element in the DOM. Created when the instance is attached to the DOM.
 */
class StyleSheet {
    constructor(styles, options = {}) {
        this.preinitialize.apply(this, arguments);
        // Styles object.
        this.styles = styles;
        // Original class names object.
        this.classes = {};
        // Set options on the instance as own properties, so an option overrides a getter
        // declared by a subclass instead of being assigned through it.
        styleSheetOptions.forEach(key => {
            if (key in options) defineOwn(this, key, options[key]);
        });
        // Default the members the options and the subclass left out. Only defined when
        // missing, so a getter declared by a subclass is read rather than shadowed.
        if (!this.prefix) defineOwn(this, 'prefix', this.constructor.prefix);
        if (!this.renderers) defineOwn(this, 'renderers', [this.parseStyles, this.renderStyles]);
        // Generate the `StyleSheet` unique identifier.
        this.uid = this.generateUid();
        // Generate class names, descending into at-rule blocks that nest style rules.
        let counter = 0;
        const generateClasses = styles => {
            Object.keys(styles).forEach(selector => {
                if (selector in this.classes || !isObject(styles[selector])) return;
                if (selector.match(StyleSheet.classRegex)) {
                    // Generate a class name for the selector.
                    this.classes[selector] = this.generateClassName(selector, ++counter);
                } else if (selector.match(StyleSheet.atBlockRegex)) {
                    // Descend into at-rule blocks that nest style rules.
                    generateClasses(styles[selector]);
                }
            });
        };
        generateClasses(styles);
    }

    /**
     * Hook run at the very start of the constructor, before `styles` and `options` are applied
     * and before `prefix`, `uid` and `classes` are computed. Does nothing by default. Override it
     * in a subclass to define instance properties, which is the only place `options` can be read
     * before the class names are generated. Values set here are still overridden by the matching
     * options.
     * @param {Object} styles - The styles object passed to the constructor.
     * @param {Object} [options] - The options object passed to the constructor (may be `undefined`).
     * @returns {void}
     */
    preinitialize() {}

    /**
     * Generate a stable unique identifier.
     * May be overridden by `options.generateUid`.
     * @returns {string} The unique identifier.
     */
    generateUid() {
        const styles = JSON.stringify(this.styles);
        // FNV-1a 32-bit offset basis.
        let hash = 2166136261;
        for (let i = 0; i < styles.length; i++) {
            // XOR with the byte value.
            hash ^= styles.charCodeAt(i);
            // Multiply by FNV prime and ensure 32-bit unsigned integer.
            hash = (hash * 16777619) >>> 0;
        }
        // Convert the hash to a shorter base-36 string.
        return hash.toString(36);
    }

    /**
     * Generate a unique class name.
     * Transform local selectors that are classes to unique class names
     * to be used as class names in the styles object.
     * May be overridden by `options.generateClassName` or by extending the class.
     * @param {string} className - The class name.
     * @param {number} index - The index of the class name.
     * @returns {string} The unique class name.
     */
    generateClassName(className, index) {
        return __DEV__ && StyleSheet.debug ?
            `${this.prefix}-${this.uid}-${className}` :
            `${this.prefix[0]}-${this.uid}-${index}`;
    }

    /**
     * Apply the renderers to the styles object.
     * `this.renderers` is resolved on every call, so the function form is evaluated and
     * method-name strings are looked up on the instance at render time. Renderers are applied
     * in order, starting from `this.styles`, with each renderer receiving the previous one's
     * output and called with the instance as `this`.
     * It will return a string ready to be added to the style element.
     * @returns {string} The styles object as a string.
     */
    render() {
        return getResult(this.renderers, this).reduce(
            (acc, renderer) => (
                typeof renderer === 'string' ? this[renderer] : renderer
            ).call(this, acc),
            this.styles
        );
    }

    /**
     * Render the styles object as a string.
     * Its one of the default renderers.
     * It will return a string ready to be added to the `style` element.
     * @param {Object} styles - The styles object.
     * @param {number} level - The level of indentation. Used for debugging.
     * @returns {string} The styles object as a string.
     * @private
     */
    renderStyles(styles, level = 1) {
        return Object.keys(styles).reduce((acc, key) => {
            const value = styles[key];
            let indent = '', nl = '', whitespace = '';
            // Format the CSS string.
            if (__DEV__ && StyleSheet.debug) {
                indent = StyleSheet.indent.repeat(level);
                nl = '\n';
                whitespace = ' ';
            }
            // Add the styles to the accumulator recursively.
            if (isObject(value)) {
                if (Object.keys(value).length > 0) {
                    const renderedStyles = this.renderStyles(value, level + 1);
                    // Add rules to the accumulator.
                    acc.push(`${indent}${key}${whitespace}{${nl}${renderedStyles}${indent}}${nl}`);
                }
            } else if (typeof value !== 'undefined' && value !== null) {
                // At-rule keys are separated by a space, other keys are separated by a colon.
                const separator = key.match(StyleSheet.atRuleRegex) ? ' ' : `:${whitespace}`;
                // An array value emits one statement/declaration per element, allowing
                // repeated keys such as multiple `@import` rules or CSS fallback values.
                (Array.isArray(value) ? value : [value]).forEach(v => {
                    if (typeof v !== 'undefined' && v !== null) {
                        acc.push(`${indent}${key}${separator}${v};${nl}`);
                    }
                });
            }

            return acc;
        }, []).join('');
    }

    /**
     * Parse the styles object and transform it.  
     * Expand nested styles, parse global styles, generate selectors, replace selector references 
     * and convert camelized keys to dashed-case.
     * Its one of the default renderers.
     * It will return an object ready to be rendered as string by `renderStyles`.
     * @param {Object} styles - The styles object.
     * @param {Object} parent - The parent object. Used for nested styles.
     * @param {string} parentSelector - The parent selector. Used for nested styles.
     * @param {boolean} isGlobal - If true, the styles are global styles.
     * @returns {Object} The styles object.
     * @private
     */
    parseStyles(styles, parent, parentSelector, isGlobal) {
        const fromClasses = selector => selector in this.classes ? `.${this.classes[selector]}` : selector;
        // Parse the key and generate a selector.
        const generateKey = key => {
            if (isGlobal && parentSelector) {
                // Nested global selectors.
                return `${parentSelector} ${key}`;
            }
            if (key.match(StyleSheet.globalPrefixRegex)) {
                // Global prefix and nested global prefix.
                return `${parentSelector ? `${parentSelector} ` : ''}${key.replace(StyleSheet.globalPrefixRegex, '')}`;
            }
            // Nested, references and replace class names with created ones.
            // Missing parent becomes '' so `&:hover` renders as `:hover`, not `undefined:hover`.
            return fromClasses(key)
                .replace(StyleSheet.referenceRegex, (_match, ref) => fromClasses(ref))
                .replace(StyleSheet.nestedRegex, parentSelector || '');
        };

        const result = Object.keys(styles).reduce((acc, key) => {
            const value = styles[key];
            // Parse styles recursively.
            if (isObject(value)) {
                if (key.match(StyleSheet.globalRegex)) {
                    // Global and nested global styles.
                    Object.assign(parent || acc, this.parseStyles(value, acc, parentSelector, true));
                } else if ((key.match(StyleSheet.nestedRegex) || key.match(StyleSheet.globalPrefixRegex)) && parent) {
                    const selector = generateKey(key);
                    parent[selector] = {};
                    // Nested global prefix and nested styles with reference.
                    Object.assign(parent[selector], this.parseStyles(value, parent, selector));
                } else {
                    const selector = generateKey(key);
                    acc[selector] = {};
                    // Don't expand at-rules.
                    const args = selector.match(/@/) ? [] : [acc, selector];
                    // Regular styles.
                    Object.assign(acc[selector], this.parseStyles(value, ...args));
                }
            } else if (typeof value !== 'undefined' && value !== null) {
                // Add style rules.
                // Convert camelCase to dashed-case.
                // Only convert if the key doesn't already contain a dash.
                // Allows css vars to contain camelCase parts between dashes.
                acc[key.match(/-/) ? key : camelizedToDashed(key)] = value;
            }

            return acc;
        }, {});

        return result;
    }

    /**
     * Get the attributes object used to set the attributes on the style element.
     * Starts from `this.attributes`, which is optional and may be `undefined`, an object, or a
     * function returning one, resolved on every call so per-request values such as a CSP nonce
     * are read fresh.
     * Attributes whose value is `undefined` or `null` are left out, so a value that may be missing,
     * such as a nonce outside a request, needs no check.
     * The `data-<prefix>-uid` attribute is always added.
     * @returns {Object} The attributes object.
     * @private
     */
    getDecoratedAttributes() {
        const resolved = getResult(this.attributes, this) || {};
        const attributes = Object.keys(resolved).reduce((acc, key) => {
            if (typeof resolved[key] !== 'undefined' && resolved[key] !== null) {
                acc[key] = resolved[key];
            }
            return acc;
        }, {});
        attributes[`data-${this.prefix}-uid`] = this.uid;
        return attributes;
    }

    /**
     * Render the StyleSheet as a style element string.
     * Used for server-side rendering.
     * The result is markup, so it is escaped to stay a single well formed `<style>` element:
     * attribute values are HTML escaped, attribute names that are not legal are dropped, and
     * a `</style` sequence in the CSS is escaped as `\3c /style`. The DOM API used by `attach`
     * applies the equivalent rules on its own.
     * @returns {string} The instance as a string.
     */
    toString() {
        const attributes = this.getDecoratedAttributes();
        const attributesHtml = Object.keys(attributes)
            .filter(key => validAttributeNameRegex.test(key))
            .map(key => ` ${key}="${escapeAttributeValue(attributes[key])}"`).join('');
        const nl = (__DEV__ && StyleSheet.debug) ? '\n' : '';
        return `<style${attributesHtml}>${nl}${escapeStyleText(this.render())}</style>${nl}`;
    }

    /**
     * Check if the StyleSheet should be added to the DOM.
     * By default, it returns true if running in a browser environment, no style element
     * with the same `data-<prefix>-uid` attribute exists in the DOM, and no link element
     * lists its uid in a `data-<prefix>-uids` attribute (see `StyleSheet.getLinkAttributes`).
     * This prevents duplicate style elements and ensures proper behavior for server-side rendering.
     * May be overridden by `options.shouldAttachToDOM`.
     * @returns {boolean} True if the StyleSheet should be added to the DOM, false otherwise.
     */
    shouldAttachToDOM() {
        if (typeof document === 'undefined') return false;
        const { prefix, uid } = this;
        return !document.querySelector(`style[data-${prefix}-uid="${uid}"], link[data-${prefix}-uids~="${uid}"]`);
    }

    /**
     * Add the instance to the registry of its class and if we are in the browser,
     * attach it to the DOM.
     * @returns {StyleSheet} The instance.
     */
    attach() {
        const { registry } = this.constructor;
        // Add the instance to the registry if it's not already there.
        if (!registry.some(({ uid }) => uid === this.uid)) {
            registry.push(this);
        }
        // If we're in the browser and the style element doesn't exist, create it.
        if (this.shouldAttachToDOM()) {
            // Create the style element.
            this.el = document.createElement('style');

            const attributes = this.getDecoratedAttributes();
            // Set the attributes on the style element.
            Object.keys(attributes).forEach(key => {
                this.el.setAttribute(key, attributes[key]);
            });
            // Render the styles and set the text content of the style element.
            this.el.textContent = this.render();
            // Append the style element to the head.
            document.head.appendChild(this.el);
        }

        return this;
    }

    /**
     * Destroy the instance and remove it from the registry of its class and
     * from the DOM, if it's present.
     * @returns {StyleSheet} The instance.
     */
    destroy() {
        const { registry } = this.constructor;
        const index = registry.indexOf(this);
        // Remove the instance from the registry.
        if (index > -1) {
            registry.splice(index, 1);
        }

        if (this.el) {
            // Remove the style element from the DOM.
            if (this.el.parentNode) {
                this.el.parentNode.removeChild(this.el);
            }
            // Remove the reference to the style element.
            this.el = null;
        }

        return this;
    }

    /**
     * Render all instances in the registry as a string, including the style tags.
     * Reads the registry of the class it is called on, so it must not be detached from it.
     * The registry keeps every instance attached so far, so on a server it also holds the instances of
     * modules that earlier requests imported.
     * Can be used to insert style tags in an HTML template for server-side rendering.
     * @returns {string} All instances in the registry as a string.
     * @static
     */
    static toString() {
        return this.registry.join('');
    }

    /**
     * Render all instances in the registry as CSS string.
     * Reads the registry of the class it is called on, so it must not be detached from it.
     * Can be used to generate an external CSS file.
     * @returns {string} All instances in the registry rendered as CSS string.
     * @static
     */
    static toCSS() {
        return this.registry.map(instance => instance.render()).join('');
    }

    /**
     * Get the attributes that declare the instances in the registry as part of a linked stylesheet.
     * Set them on the `<link>` of a stylesheet holding the output of `toCSS`, and `shouldAttachToDOM`
     * doesn't attach those instances in the browser.
     * Each instance is listed by its uid in the `data-<prefix>-uids` attribute of its own prefix, the
     * one its check looks for, so there is one attribute per prefix, holding uids separated by spaces.
     * Attribute names that are not legal are dropped, as by `toString`. Values are not escaped.
     * Reads the registry of the class it is called on, so it must not be detached from it. Call it
     * together with `toCSS`, with no `await` in between, so both cover the same instances.
     * @returns {Object} The attributes object.
     * @static
     */
    static getLinkAttributes() {
        return this.registry.reduce((acc, { prefix, uid }) => {
            const key = `data-${prefix}-uids`;
            if (!validAttributeNameRegex.test(key)) return acc;
            acc[key] = acc[key] ? `${acc[key]} ${uid}` : uid;
            return acc;
        }, {});
    }

    /**
     * Destroy all instances in the registry and remove them from
     * it and from the DOM.
     * Reads the registry of the class it is called on, so it must not be detached from it.
     * @static
     */
    static destroy() {
        this.registry.slice().forEach(instance => instance.destroy());
    }
}

/**
 * Regular expressions to match class names.
 * @static
 * @private
 */
StyleSheet.classRegex = /^\w+$/;

/**
 * Regular expression to match at-rules.
 * @static
 * @private
 */
StyleSheet.atRuleRegex = /^@/;

/**
 * At-rules whose block nests style rules (and may therefore declare classes).
 * Other at-blocks (`@property`, `@page`, `@font-face`, `@keyframes`, …) are skipped
 * so their descriptor keys are not treated as class names.
 * @static
 * @private
 */
StyleSheet.atBlockRegex = /^@(media|supports|layer|container|scope|starting-style)\b/;

/**
 * Regular expression to match global styles.
 * @static
 * @private
 */
StyleSheet.globalRegex = /^@global$/;

/**
 * Regular expression to match global styles with a prefix.
 * @static
 * @private
 */
StyleSheet.globalPrefixRegex = /^@global\s+/;

/**
 * Regular expression to match references to other class names.
 * @static
 * @private
 */
StyleSheet.referenceRegex = /\$(\w+)/g;

/**
 * Regular expression to match nested styles.
 * @static
 * @private
 */
StyleSheet.nestedRegex = /&/g;

/**
 * @static
 * @property {string} prefix - The class prefix. Used to generate unique class names and data
 * attributes. An instance falls back to the static of its own class, so a subclass may declare
 * its own; `options.prefix` overrides it per instance.
 * @default fun
 */
StyleSheet.prefix = 'fun';

/**
 * @static
 * @property {string} indent - The indent string. Used to format text when debug is enabled.
 * @default '    '
 */
StyleSheet.indent = '    ';

/**
 * @static
 * @property {Array} registry - The registry array. `attach` adds an instance to the registry
 * of its own class, and the static `toString`, `toCSS`, `getLinkAttributes` and `destroy` read
 * the registry of the class they are called on. A subclass shares this array unless it declares its own.
 */
StyleSheet.registry = [];

/**
 * @static
 * @property {boolean} debug - The debug flag. If true, the styles will be formatted with
 * indentation and new lines.
 * @default __DEV__
 */
StyleSheet.debug = __DEV__;

export default StyleSheet;
