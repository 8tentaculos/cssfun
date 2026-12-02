import { expectType, expectError, expectAssignable } from 'tsd';
import { css, StyleSheet, createTheme } from '../types/index.js';
import type { CSSValue, CSSProperties, StyleRule, Styles, StyleSheetOptions, RendererFn, Resolvable, ThemeVars, ThemeDefinition, CreateThemeOptions } from '../types/index.js';

/*
 * css(): generic classes inference
 */
const sheet = css({
    link : { color : 'blue' },
    button : { padding : '10px' }
});

expectType<string>(sheet.classes.link);
expectType<string>(sheet.classes.button);
// typo on a key that doesn't exist should error
expectError(sheet.classes.typo);

/*
 * css(): at-rule and $ref keys are excluded from `classes`
 */
const mixed = css({
    root : { color : 'red' },
    button : { padding : 10 },
    '@global' : { body : { margin : 0 } },
    '@keyframes wave' : { '0%, 100%' : { transform : 'rotate(10deg)' } },
    '@media (min-width: 768px)' : { '$root' : { color : 'black' } },
    '$root' : { padding : 10 },
});
// only plain class-name keys are exposed; at-rules and $refs are filtered out
expectType<{ readonly root: string; readonly button: string }>(mixed.classes);

/*
 * css(): classes declared inside at-rule blocks are included, and the same
 * name used in several blocks shares one class
 */
const layered = css({
    '@layer base' : { button : { color : 'red' }, card : {} },
    '@layer theme' : { button : { color : 'blue' } },
    '@media (min-width: 768px)' : { panel : {} },
    '@supports (color: red)' : { '@container (min-width: 400px)' : { nested : {} } },
    '@keyframes wave' : { from : { opacity : 0 } },
    '@global' : { body : { margin : 0 } },
    '@layer' : 'base, theme',
    root : {},
});
expectType<{
    readonly button: string;
    readonly card: string;
    readonly panel: string;
    readonly nested: string;
    readonly root: string;
}>(layered.classes);

/*
 * css(): classes are gathered through four levels of nested at-rule blocks,
 * which covers `@layer > @media > @supports > @container`
 */
const deep = css({
    '@layer components' : {
        '@media (min-width: 768px)' : {
            '@supports (color: red)' : {
                '@container (min-width: 400px)' : { deepest : { color : 'red' } },
                third : {},
            },
            second : {},
        },
        first : {},
    },
});
expectType<{
    readonly deepest: string;
    readonly third: string;
    readonly second: string;
    readonly first: string;
}>(deep.classes);

/*
 * css(): keys holding a plain value never produce a class, at any level
 */
const plainValues = css({
    '@media (min-width: 768px)' : { color : 'red' },
    '@layer' : 'base',
    root : { color : 'blue' },
});
expectType<{ readonly root: string }>(plainValues.classes);

/*
 * css(): array values never declare a class, at any level. An array holds
 * repeated statements or fallback declarations, never nested rules.
 */
const arrays = css({
    '@layer' : ['base', 'utilities'],
    '@import' : ['url("a.css")', 'url("b.css")'],
    '@media (min-width: 768px)' : ['unused'],
    statement : ['a', 'b'],
    root : { color : ['#eee', 'var(--bg)'] },
});
expectType<{ readonly root: string }>(arrays.classes);

/*
 * css(): keys that don't match /^\w+$/ are excluded from `classes`,
 * matching the runtime (no class name is generated for them)
 */
const special = css({
    root : { color : 'red' },
    my_class2 : { color : 'blue' },
    'my-card' : { color : 'green' },
    '& span' : { fontSize : 14 },
    '.foo' : { color : 'black' },
    '$root:hover' : { color : 'white' },
    'a b' : { margin : 0 },
});
expectType<{ readonly root: string; readonly my_class2: string }>(special.classes);

/*
 * css(): real-world style patterns
 */
css({
    // nested selectors
    root : {
        color : 'black',
        '&:hover' : { color : 'blue' },
        '&:active' : { backgroundColor : 'red' },
        '& span' : { fontSize : 14 },
    },
    // null values are valid (filtered at runtime)
    card : {
        color : 'red',
        backgroundColor : null,
        margin : undefined,
    },
    // CSS variables as values
    button : {
        color : 'var(--fun-colorPrimary)',
        backgroundColor : 'var(--fun-bg1)',
    },
    // at-rules at top level
    '@global' : { body : { margin : 0 } },
    '@keyframes wave' : {
        '0%, 100%' : { transform : 'rotate(10deg)' },
        '50%'      : { transform : 'rotate(-10deg)' },
    },
    '@media (min-width: 768px)' : {
        '$root' : { color : 'black' },
    },
});

/*
 * css(): options
 */
css({ root : { color : 'red' } }, {
    prefix : 'app',
    attributes : { id : 'my-styles' },
    generateUid() { return this.prefix + '-uid'; },
    generateClassName(className, index) { return `${this.uid}-${className}-${index}`; },
    shouldAttachToDOM() { return !this.uid.startsWith('test'); },
});

// custom option keys allowed (index signature)
css({ root : {} }, { prefix : 'app', myCustomOption : 'value' });

// attributes/renderers may be functions, evaluated with the instance as `this`
css({ root : {} }, {
    attributes : () => ({ id : 'my-styles' }),
    renderers : () => ['parseStyles', (styles : any) => String(styles)],
});
// `prefix` is a plain string: it is read while the instance is created, so the function
// form would buy no laziness
expectError(css({ root : {} }, { prefix : () => 'app' }));
// renderers may also be a plain array of functions and method-name strings
css({ root : {} }, { renderers : ['parseStyles', (styles : any) => String(styles)] });

/*
 * StyleSheet instance
 */
const instance = new StyleSheet({ root : { color : 'black' } });

expectType<string>(instance.uid);
expectType<string>(instance.prefix);
expectType<string>(instance.render());
expectType<string>(instance.toString());
expectType<boolean>(instance.shouldAttachToDOM());
expectAssignable<HTMLStyleElement | null | undefined>(instance.el);

// attach/destroy return this (chainable)
expectType<typeof instance>(instance.attach());
expectType<typeof instance>(instance.destroy());

// the default renderers are reachable, so a custom renderer can delegate to them
expectType<string>(instance.renderStyles({ color : 'red' }));
instance.parseStyles({ root : { color : 'red' } });
expectAssignable<string>(instance.classes.root);

/*
 * StyleSheet static members
 */
expectType<string>(StyleSheet.prefix);
expectType<string>(StyleSheet.indent);
expectType<boolean>(StyleSheet.debug);
expectType<StyleSheet<any>[]>(StyleSheet.registry);
expectType<string>(StyleSheet.toCSS());
expectType<string>(StyleSheet.toString());
expectType<Record<string, string>>(StyleSheet.getLinkAttributes());

// a subclass may declare its own registry; the static methods read it through `this`
class RegistryStyleSheet extends StyleSheet {
    static registry: StyleSheet<any>[] = [];
}
expectType<string>(RegistryStyleSheet.toCSS());
expectType<Record<string, string>>(RegistryStyleSheet.getLinkAttributes());
RegistryStyleSheet.destroy();
const { toCSS : detachedToCSS } = StyleSheet;
expectError(detachedToCSS());
const { getLinkAttributes : detachedGetLinkAttributes } = StyleSheet;
expectError(detachedGetLinkAttributes());

// static setters
StyleSheet.prefix = 'myapp';
StyleSheet.debug = false;

/*
 * createTheme()
 */
const theme = createTheme({
    light : {
        colorPrimary : 'black',
        backgroundLevel1 : 'white',
        // nested keys become --fun-palette-common-black
        palette : { common : { black : '#000' } },
    },
    dark : {
        colorPrimary : 'white',
        backgroundLevel1 : 'black',
        palette : { common : { black : '#fff' } },
    },
});

// createTheme returns a StyleSheet whose `classes` exposes `root`
expectType<StyleSheet<{ root: StyleRule }>>(theme);
expectType<{ readonly root: string }>(theme.classes);
// classes.root is always available from createTheme
expectType<string>(theme.classes.root);

// createTheme works with no arguments
expectType<StyleSheet<{ root: StyleRule }>>(createTheme());

// single color scheme
createTheme({ normal : { color : 'red' } }, { colorScheme : 'normal' });
createTheme({ light : { color : 'black' } }, { colorScheme : 'light' });
createTheme({ dark : { color : 'white' } }, { colorScheme : 'dark' });

// empty string or null prefix (no CSS var prefix)
createTheme({ light : { color : 'black' } }, { cssVarsPrefix : null });
createTheme({ light : { color : 'black' } }, { cssVarsPrefix : '' });

// invalid colorScheme should error
expectError(createTheme({}, { colorScheme : 'invalid' }));

/*
 * type exports are usable
 */
const styles : Styles = { root : { color : 'red' } };
// at-rule statements are valid top-level entries
const stylesWithStatements : Styles = { '@layer' : 'base, utilities', root : { color : 'red' } };
// an array value repeats a statement (multiple `@import` rules) or declaration (fallback values)
const stylesWithArrays : Styles = { '@import' : ['url("a.css")', 'url("b.css")'], root : { color : ['#eee', 'var(--bg)'] } };
const rule : StyleRule = { color : 'blue', '&:hover' : { color : 'red' } };
const value : CSSValue = 'blue';
const props : CSSProperties = { color : 'blue', backgroundColor : null, padding : 10 };
const opts : StyleSheetOptions = { prefix : 'test' };
const themeVars : ThemeVars = { colorPrimary : 'black', palette : { common : { black : '#000' } } };
// null/undefined theme values are valid (filtered at runtime)
const themeVarsNullable : ThemeVars = { colorPrimary : null, colorSecondary : undefined };
const renderer : RendererFn = function(styles) { return this.renderStyles(styles); };
const resolvablePrefix : Resolvable<string> = () => 'app';
const themeDef : ThemeDefinition = { light : { color : 'white' }, dark : { color : 'black' } };
const themeOpts : CreateThemeOptions = { colorScheme : 'dark' };

/*
 * real-world: combining multiple classes
 */
const multi = css({ a : {}, b : {} });
const combined : string = [multi.classes.a, multi.classes.b].join(' ');

/*
 * real-world: SSR pattern
 */
const allStyles : string = StyleSheet.toString();
const allCss : string = StyleSheet.toCSS();

/*
 * subclassing: extend StyleSheet to customize behavior (e.g. generateClassName)
 */
class CustomStyleSheet extends StyleSheet {
    generateClassName(className : string, index : number) : string {
        return `custom-${className}-${index}`;
    }
}

const custom = new CustomStyleSheet({ root : { color : 'red' } });
expectType<string>(custom.classes.root);
// attach()/destroy() return the subclass type (chainable)
expectType<CustomStyleSheet>(custom.attach());
expectType<CustomStyleSheet>(custom.destroy());

/*
 * subclassing: override preinitialize to define instance defaults
 */
class PreinitStyleSheet extends StyleSheet {
    preinitialize(styles : Styles, options? : StyleSheetOptions) : void {
        this.prefix = 'scoped';
        this.attributes = () => ({ 'data-scope' : 'app' });
    }
}
new PreinitStyleSheet({ root : {} });

// `prefix` reads as a string; `renderers` keeps the form it was given, since `render`
// resolves it on every call
expectType<string>(new PreinitStyleSheet({ root : {} }).prefix);
expectType<Resolvable<Array<string | RendererFn>>>(new PreinitStyleSheet({ root : {} }).renderers);
css({ root : {} }, { prefix : 'app', renderers : ['parseStyles', 'renderStyles'] });
css({ root : {} }, { renderers : () => ['parseStyles', (styles : any) => String(styles)] });

// On the instance the alias carries no `this`, so TypeScript infers it from the assignment
// target: a `function` assigned in a subclass sees the subclass
class ScopedFromSubclass extends StyleSheet {
    appNonce = 'abc';
    preinitialize() : void {
        this.attributes = function() { return { nonce : this.appNonce }; };
    }
}
ScopedFromSubclass.prototype.attributes = function() { return { 'data-uid' : this.uid }; };

// On the options side the alias carries `this` explicitly, since there is nothing to infer
// it from — the function form sees the StyleSheet
css({ root : {} }, { attributes : function() { return { 'data-uid' : this.uid }; } });

/*
 * subclassing: `prefix` is read while the instance is created, so it is provided as a static
 * on the subclass, as a getter, or through `preinitialize` — never as a class field
 */
class StaticPrefixStyleSheet extends StyleSheet {
    static prefix = 'app';
}
expectType<string>(new StaticPrefixStyleSheet({ root : {} }).prefix);

declare const resolveTenant : () => string;
class DynamicPrefixStyleSheet extends StyleSheet {
    get prefix() { return resolveTenant(); }
}
expectType<string>(new DynamicPrefixStyleSheet({ root : {} }).prefix);

/*
 * subclassing: the TypeScript form is a getter. The merged interface allows it; a method
 * overriding a declared property is a type error (that form works in plain JavaScript)
 */
declare const getRequestNonce : () => string;
class GetterStyleSheet extends StyleSheet {
    get prefix() { return resolveTenant(); }
    get attributes() { return { nonce : getRequestNonce() }; }
    get renderers() { return ['parseStyles', 'renderStyles']; }
}
new GetterStyleSheet({ root : {} });

/*
 * subclassing: the scoped form of the CSP recipe — `attributes` is a getter, so the nonce
 * is read on every render
 */
class CSPStyleSheet extends StyleSheet {
    get attributes() { return { nonce : getRequestNonce() }; }
}
new CSPStyleSheet({ root : {} });

// either form on the prototype of a subclass that doesn't narrow the member
CustomStyleSheet.prototype.attributes = () => ({ nonce : getRequestNonce() });
CustomStyleSheet.prototype.attributes = { nonce : 'abc' };

// as in the options
css({ root : {} }, { attributes : { nonce : 'abc' }, prefix : 'app' });
css({ root : {} }, { attributes : () => ({ nonce : getRequestNonce() }), prefix : 'app' });

// a value that may be missing: undefined and null attributes are left out at runtime
declare const findNonce : () => string | undefined;
StyleSheet.prototype.attributes = () => ({ nonce : findNonce() });
StyleSheet.prototype.attributes = { nonce : findNonce(), id : null };
css({ root : {} }, { attributes : () => ({ nonce : findNonce() }) });
class OptionalNonceStyleSheet extends StyleSheet {
    get attributes() { return { nonce : findNonce() }; }
}
new OptionalNonceStyleSheet({ root : {} });
expectError(css({ root : {} }, { attributes : { nonce : 1 } }));

/*
 * createTheme: custom createStyleSheet may return a StyleSheet subclass
 */
createTheme({ light : { c : 'black' } }, {
    createStyleSheet : (styles, options) => new CustomStyleSheet(styles, options),
});
