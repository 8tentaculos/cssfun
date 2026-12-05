import{d as e,l as t,o as n,r,t as i,u as a}from"./index-BR978D6D.js";import{t as o}from"./Table-BL50Cf54.js";var{classes:s}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),c=e.create`
            <article class="${({props:e})=>a(s.root,e.className)}"><h1 id="api">API</h1><p><a name="stylesheet" id="stylesheet" class="anchor"></a></p>
<h2 id="stylesheet">StyleSheet</h2>
<p><strong>Kind</strong>: global class<br />
<strong>Properties</strong></p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>classes</td>
<td><code>Object</code></td>
<td>Map of class name selectors to their generated unique class name.</td>
</tr>
<tr>
<td>styles</td>
<td><code>Object</code></td>
<td>The original styles object provided to the instance.</td>
</tr>
<tr>
<td>uid</td>
<td><code>string</code></td>
<td>Unique identifier for the StyleSheet instance, generated using <code>this.generateUid</code>.</td>
</tr>
<tr>
<td>prefix</td>
<td><code>string</code></td>
<td>Prefix for generating unique identifiers and data attributes. Taken from the options, from the subclass, or from the static <code>prefix</code> of the instance's class.</td>
</tr>
<tr>
<td>[attributes]</td>
<td><code>Object</code> | <code>function</code></td>
<td>Optional attributes to be added to the <code>&lt;style&gt;</code> element. May be <code>undefined</code>, an object, or a function returning one, resolved by <code>getDecoratedAttributes</code> every time the attributes are read. Attributes whose value is <code>undefined</code> or <code>null</code> are left out.</td>
</tr>
<tr>
<td>renderers</td>
<td><code>Array</code> | <code>function</code></td>
<td>Renderer functions or method names used to process the styles object, or a function returning them. Resolved by <code>render</code> on every call.</td>
</tr>
<tr>
<td>el</td>
<td><code>HTMLElement</code></td>
<td>Reference to the <code>&lt;style&gt;</code> element in the DOM. Created when the instance is attached to the DOM.</td>
</tr>
</tbody>
</${o}></div>
<ul>
<li><a href="#stylesheet">StyleSheet</a><ul>
<li><a href="#new_stylesheet_new">new StyleSheet(styles, [options])</a></li>
<li><em>instance</em><ul>
<li><a href="#stylesheet__preinitialize">.preinitialize(styles, [options])</a> ⇒ <code>void</code></li>
<li><a href="#stylesheet__generateuid">.generateUid()</a> ⇒ <code>string</code></li>
<li><a href="#stylesheet__generateclassname">.generateClassName(className, index)</a> ⇒ <code>string</code></li>
<li><a href="#stylesheet__render">.render()</a> ⇒ <code>string</code></li>
<li><a href="#stylesheet__tostring">.toString()</a> ⇒ <code>string</code></li>
<li><a href="#stylesheet__shouldattachtodom">.shouldAttachToDOM()</a> ⇒ <code>boolean</code></li>
<li><a href="#stylesheet__attach">.attach()</a> ⇒ <a href="#stylesheet"><code>StyleSheet</code></a></li>
<li><a href="#stylesheet__destroy">.destroy()</a> ⇒ <a href="#stylesheet"><code>StyleSheet</code></a></li></ul></li>
<li><em>static</em><ul>
<li><a href="#stylesheet_prefix">.prefix</a></li>
<li><a href="#stylesheet_indent">.indent</a></li>
<li><a href="#stylesheet_registry">.registry</a></li>
<li><a href="#stylesheet_debug">.debug</a></li>
<li><a href="#stylesheet_tostring">.toString()</a> ⇒ <code>string</code></li>
<li><a href="#stylesheet_tocss">.toCSS()</a> ⇒ <code>string</code></li>
<li><a href="#stylesheet_getlinkattributes">.getLinkAttributes()</a> ⇒ <code>Object</code></li>
<li><a href="#stylesheet_destroy">.destroy()</a></li></ul></li></ul></li>
</ul>
<p><a name="new_stylesheet_new" id="new_stylesheet_new" class="anchor"></a></p>
<h3 id="new-stylesheetstyles-options">new StyleSheet(styles, [options])</h3>
<p>The StyleSheet class is responsible for creating and managing a CSS stylesheet.
It takes a styles object and an optional options object as input, processes the styles, 
and generates a CSS stylesheet that can be attached to the DOM, destroyed, or 
rendered as a string for server-side rendering.</p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>styles</td>
<td><code>Object</code></td>
<td></td>
<td>The styles object. Keys are class names, selectors or at-rules, and values are style objects holding CSS properties and nested rules. An at-rule key may also hold a statement prelude string, rendered as <code>@rule prelude;</code>; an array value emits one statement per element, so a name can repeat (e.g. several <code>@import</code> rules) and properties can carry fallback values. The styles object is processed through the renderers to generate the final CSS string. It is stored in the instance as <code>this.styles</code>.</td>
</tr>
<tr>
<td>[options]</td>
<td><code>Object</code></td>
<td><code>\{\}</code></td>
<td>Configuration options. The following options are assigned to the instance (<code>this</code>): <code>prefix</code>, <code>generateUid</code>, <code>generateClassName</code>, <code>shouldAttachToDOM</code>, <code>attributes</code>, <code>renderers</code>.</td>
</tr>
<tr>
<td>[options.prefix]</td>
<td><code>string</code></td>
<td></td>
<td>Prefix for generating unique identifiers and data attributes. Defaults to the static <code>prefix</code> of the instance's class.</td>
</tr>
<tr>
<td>[options.generateUid]</td>
<td><code>function</code></td>
<td></td>
<td>Custom function to generate the unique identifier.</td>
</tr>
<tr>
<td>[options.generateClassName]</td>
<td><code>function</code></td>
<td></td>
<td>Custom function to generate unique class names.</td>
</tr>
<tr>
<td>[options.attributes]</td>
<td><code>Object</code> | <code>function</code></td>
<td></td>
<td>Attributes to be added to the <code>&lt;style&gt;</code> element. May be a function returning the attributes object, resolved every time the attributes are read: by <code>toString</code> and, in the browser, by <code>attach</code> when it creates the element. Attributes whose value is <code>undefined</code> or <code>null</code> are left out.</td>
</tr>
<tr>
<td>[options.renderers]</td>
<td><code>Array</code> | <code>function</code></td>
<td><code>['parseStyles', 'renderStyles']</code></td>
<td>Array of renderer functions or method names, or a function returning such an array. Resolved by <code>render</code> on every call and applied in order, each renderer receiving the previous one's output. Renderers are called with the instance as <code>this</code>.</td>
</tr>
<tr>
<td>[options.shouldAttachToDOM]</td>
<td><code>function</code></td>
<td></td>
<td>Custom function to determine whether the StyleSheet should be added to the DOM.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Create a new StyleSheet instance with a styles object.</span>
<span class="hljs-keyword">const</span> instance = <span class="hljs-keyword">new</span> <span class="hljs-title class_">StyleSheet</span>(\{
    <span class="hljs-attr">root</span>: \{
        <span class="hljs-attr">color</span>: <span class="hljs-string">&#x27;black&#x27;</span>
    \}
\});

<span class="hljs-comment">// Attach the StyleSheet instance to the DOM.</span>
instance.<span class="hljs-title function_">attach</span>();

<span class="hljs-comment">// Retrieve the generated classes object from the instance.</span>
<span class="hljs-keyword">const</span> \{ classes \} = instance;

<span class="hljs-comment">// Use the generated class name in your component.</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Header</span>(<span class="hljs-params"></span>) \{
    <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">h1</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.root\}</span>&gt;</span>Hello World<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span></span>;
\}</code></pre></${i}>
<p><a name="stylesheet__preinitialize" id="stylesheet__preinitialize" class="anchor"></a></p>
<h3 id="stylesheetpreinitializestyles-options-⇒-c45c">styleSheet.preinitialize(styles, [options]) ⇒ <code>void</code></h3>
<p>Hook run at the very start of the constructor, before <code>styles</code> and <code>options</code> are applied
and before <code>prefix</code>, <code>uid</code> and <code>classes</code> are computed. Does nothing by default. Override it
in a subclass to define instance properties, which is the only place <code>options</code> can be read
before the class names are generated. Values set here are still overridden by the matching
options.</p>
<p><strong>Kind</strong>: instance method of <a href="#stylesheet"><code>StyleSheet</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>styles</td>
<td><code>Object</code></td>
<td>The styles object passed to the constructor.</td>
</tr>
<tr>
<td>[options]</td>
<td><code>Object</code></td>
<td>The options object passed to the constructor (may be <code>undefined</code>).</td>
</tr>
</tbody>
</${o}></div>
<p><a name="stylesheet__generateuid" id="stylesheet__generateuid" class="anchor"></a></p>
<h3 id="stylesheetgenerateuid-⇒-c49c">styleSheet.generateUid() ⇒ <code>string</code></h3>
<p>Generate a stable unique identifier.
May be overridden by <code>options.generateUid</code>.</p>
<p><strong>Kind</strong>: instance method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <code>string</code> - The unique identifier.<br />
<a name="stylesheet__generateclassname" id="stylesheet__generateclassname" class="anchor"></a></p>
<h3 id="stylesheetgenerateclassnameclassname-index-⇒-c52c">styleSheet.generateClassName(className, index) ⇒ <code>string</code></h3>
<p>Generate a unique class name.
Transform local selectors that are classes to unique class names
to be used as class names in the styles object.
May be overridden by <code>options.generateClassName</code> or by extending the class.</p>
<p><strong>Kind</strong>: instance method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <code>string</code> - The unique class name.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>className</td>
<td><code>string</code></td>
<td>The class name.</td>
</tr>
<tr>
<td>index</td>
<td><code>number</code></td>
<td>The index of the class name.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="stylesheet__render" id="stylesheet__render" class="anchor"></a></p>
<h3 id="stylesheetrender-⇒-c57c">styleSheet.render() ⇒ <code>string</code></h3>
<p>Apply the renderers to the styles object.
<code>this.renderers</code> is resolved on every call, so the function form is evaluated and
method-name strings are looked up on the instance at render time. Renderers are applied
in order, starting from <code>this.styles</code>, with each renderer receiving the previous one's
output and called with the instance as <code>this</code>.
It will return a string ready to be added to the style element.</p>
<p><strong>Kind</strong>: instance method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <code>string</code> - The styles object as a string.<br />
<a name="stylesheet__tostring" id="stylesheet__tostring" class="anchor"></a></p>
<h3 id="stylesheettostring-⇒-c60c">styleSheet.toString() ⇒ <code>string</code></h3>
<p>Render the StyleSheet as a style element string.
Used for server-side rendering.
The result is markup, so it is escaped to stay a single well formed <code>&lt;style&gt;</code> element:
attribute values are HTML escaped, attribute names that are not legal are dropped, and
a <code>&lt;/style</code> sequence in the CSS is escaped as <code>\\3c /style</code>. The DOM API used by <code>attach</code>
applies the equivalent rules on its own.</p>
<p><strong>Kind</strong>: instance method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <code>string</code> - The instance as a string.<br />
<a name="stylesheet__shouldattachtodom" id="stylesheet__shouldattachtodom" class="anchor"></a></p>
<h3 id="stylesheetshouldattachtodom-⇒-c63c">styleSheet.shouldAttachToDOM() ⇒ <code>boolean</code></h3>
<p>Check if the StyleSheet should be added to the DOM.
By default, it returns true if running in a browser environment, no style element
with the same <code>data-&lt;prefix&gt;-uid</code> attribute exists in the DOM, and no link element
lists its uid in a <code>data-&lt;prefix&gt;-uids</code> attribute (see <code>StyleSheet.getLinkAttributes</code>).
This prevents duplicate style elements and ensures proper behavior for server-side rendering.
May be overridden by <code>options.shouldAttachToDOM</code>.</p>
<p><strong>Kind</strong>: instance method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <code>boolean</code> - True if the StyleSheet should be added to the DOM, false otherwise.<br />
<a name="stylesheet__attach" id="stylesheet__attach" class="anchor"></a></p>
<h3 id="stylesheetattach-⇒-c66cstylesheet">styleSheet.attach() ⇒ <a href="#stylesheet"><code>StyleSheet</code></a></h3>
<p>Add the instance to the registry of its class and if we are in the browser,
attach it to the DOM.</p>
<p><strong>Kind</strong>: instance method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <a href="#stylesheet"><code>StyleSheet</code></a> - The instance.<br />
<a name="stylesheet__destroy" id="stylesheet__destroy" class="anchor"></a></p>
<h3 id="stylesheetdestroy-⇒-c69cstylesheet">styleSheet.destroy() ⇒ <a href="#stylesheet"><code>StyleSheet</code></a></h3>
<p>Destroy the instance and remove it from the registry of its class and
from the DOM, if it's present.</p>
<p><strong>Kind</strong>: instance method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <a href="#stylesheet"><code>StyleSheet</code></a> - The instance.<br />
<a name="stylesheet_prefix" id="stylesheet_prefix" class="anchor"></a></p>
<h3 id="stylesheetprefix">StyleSheet.prefix</h3>
<p><strong>Kind</strong>: static property of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Default</strong>: <code>fun</code><br />
<strong>Properties</strong></p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>prefix</td>
<td><code>string</code></td>
<td>The class prefix. Used to generate unique class names and data attributes. An instance falls back to the static of its own class, so a subclass may declare its own; <code>options.prefix</code> overrides it per instance.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="stylesheet_indent" id="stylesheet_indent" class="anchor"></a></p>
<h3 id="stylesheetindent">StyleSheet.indent</h3>
<p><strong>Kind</strong>: static property of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Default</strong>: <code>'    '</code><br />
<strong>Properties</strong></p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>indent</td>
<td><code>string</code></td>
<td>The indent string. Used to format text when debug is enabled.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="stylesheet_registry" id="stylesheet_registry" class="anchor"></a></p>
<h3 id="stylesheetregistry">StyleSheet.registry</h3>
<p><strong>Kind</strong>: static property of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Properties</strong></p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>registry</td>
<td><code>Array</code></td>
<td>The registry array. <code>attach</code> adds an instance to the registry of its own class, and the static <code>toString</code>, <code>toCSS</code>, <code>getLinkAttributes</code> and <code>destroy</code> read the registry of the class they are called on. A subclass shares this array unless it declares its own.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="stylesheet_debug" id="stylesheet_debug" class="anchor"></a></p>
<h3 id="stylesheetdebug">StyleSheet.debug</h3>
<p><strong>Kind</strong>: static property of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Default</strong>: <code>__DEV__</code><br />
<strong>Properties</strong></p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>debug</td>
<td><code>boolean</code></td>
<td>The debug flag. If true, the styles will be formatted with indentation and new lines.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="stylesheet_tostring" id="stylesheet_tostring" class="anchor"></a></p>
<h3 id="stylesheettostring-⇒-c83c">StyleSheet.toString() ⇒ <code>string</code></h3>
<p>Render all instances in the registry as a string, including the style tags.
Reads the registry of the class it is called on, so it must not be detached from it.
The registry keeps every instance attached so far, so on a server it also holds the instances of
modules that earlier requests imported.
Can be used to insert style tags in an HTML template for server-side rendering.</p>
<p><strong>Kind</strong>: static method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <code>string</code> - All instances in the registry as a string.<br />
<a name="stylesheet_tocss" id="stylesheet_tocss" class="anchor"></a></p>
<h3 id="stylesheettocss-⇒-c86c">StyleSheet.toCSS() ⇒ <code>string</code></h3>
<p>Render all instances in the registry as CSS string.
Reads the registry of the class it is called on, so it must not be detached from it.
Can be used to generate an external CSS file.</p>
<p><strong>Kind</strong>: static method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <code>string</code> - All instances in the registry rendered as CSS string.<br />
<a name="stylesheet_getlinkattributes" id="stylesheet_getlinkattributes" class="anchor"></a></p>
<h3 id="stylesheetgetlinkattributes-⇒-c89c">StyleSheet.getLinkAttributes() ⇒ <code>Object</code></h3>
<p>Get the attributes that declare the instances in the registry as part of a linked stylesheet.
Set them on the <code>&lt;link&gt;</code> of a stylesheet holding the output of <code>toCSS</code>, and <code>shouldAttachToDOM</code>
doesn't attach those instances in the browser.
Each instance is listed by its uid in the <code>data-&lt;prefix&gt;-uids</code> attribute of its own prefix, the
one its check looks for, so there is one attribute per prefix, holding uids separated by spaces.
Attribute names that are not legal are dropped, as by <code>toString</code>. Values are not escaped.
Reads the registry of the class it is called on, so it must not be detached from it. Call it
together with <code>toCSS</code>, with no <code>await</code> in between, so both cover the same instances.</p>
<p><strong>Kind</strong>: static method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<strong>Returns</strong>: <code>Object</code> - The attributes object.<br />
<a name="stylesheet_destroy" id="stylesheet_destroy" class="anchor"></a></p>
<h3 id="stylesheetdestroy">StyleSheet.destroy()</h3>
<p>Destroy all instances in the registry and remove them from
it and from the DOM.
Reads the registry of the class it is called on, so it must not be detached from it.</p>
<p><strong>Kind</strong>: static method of <a href="#stylesheet"><code>StyleSheet</code></a><br />
<a name="createtheme" id="createtheme" class="anchor"></a></p>
<h2 id="createthemethemes-options-⇒-c93cstylesheet">createTheme(themes, [options]) ⇒ <a href="#stylesheet"><code>StyleSheet</code></a></h2>
<p>The <code>createTheme</code> function generates a theme StyleSheet instance with CSS variables 
based on the provided themes and options. It supports multiple color schemes, 
including <code>light</code>, <code>dark</code>, <code>light dark</code>, and <code>normal</code>. </p>
<p>The <code>themes</code> object defines the styles for these color schemes. Each key in the object 
corresponds to a color scheme (<code>light</code>, <code>dark</code>, <code>normal</code>), and its value is an object 
containing key-value pairs that will be converted into CSS variables. Nested keys are 
concatenated with <code>-</code> to form the variable name. For example, <code>\{ light : \{ colors : \{ primary : 'blue' \} \} \}</code> 
generates <code>--fun-colors-primary : blue</code>.</p>
<p><strong>Kind</strong>: global function<br />
<strong>Returns</strong>: <a href="#stylesheet"><code>StyleSheet</code></a> - The theme StyleSheet instance. Use <code>classes.root</code> to get the theme class name. 
Apply this class to the element you want to theme. The CSS variables will be available for all 
its descendants.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>themes</td>
<td><code>Object</code></td>
<td>An object defining styles for color schemes (<code>light</code>, <code>dark</code>, <code>normal</code>).  Each key corresponds to a color scheme, and its value is an object of key-value pairs converted  to CSS variables. Nested keys are concatenated with <code>-</code> to form variable names.</td>
</tr>
<tr>
<td>[options]</td>
<td><code>Object</code></td>
<td>An optional object to customize the theme generation. It includes options  for selecting color schemes, customizing CSS variable prefixes, and controlling StyleSheet creation.</td>
</tr>
<tr>
<td>[options.colorScheme]</td>
<td><code>String</code></td>
<td>Specifies the color scheme(s) to use. Possible values are:  <code>light</code> (uses the <code>light</code> theme only), <code>dark</code> (uses the <code>dark</code> theme only), <code>light dark</code> (default,  supports both <code>light</code> and <code>dark</code> themes, adapting to system preferences; can override system  preference with <code>data-color-scheme</code> set to <code>light</code> or <code>dark</code>), and <code>normal</code> (uses the <code>normal</code> theme only).</td>
</tr>
<tr>
<td>[options.cssVarsPrefix]</td>
<td><code>String</code> | <code>null</code></td>
<td>Prefix for the generated CSS variables. Defaults to <code>StyleSheet.prefix</code>. Pass <code>null</code> or <code>''</code> to generate variables without a prefix (e.g. <code>--color</code> instead of <code>--fun-color</code>).</td>
</tr>
<tr>
<td>[options.createStyleSheet]</td>
<td><code>function</code></td>
<td>A function used to create a new StyleSheet instance.  By default, it uses the <code>css</code> function.</td>
</tr>
<tr>
<td>[options.styleSheetOptions]</td>
<td><code>Object</code></td>
<td>Options to pass when creating the StyleSheet instance.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Create a theme with light and dark color schemes and apply it to the entire page.</span>
<span class="hljs-keyword">const</span> theme = <span class="hljs-title function_">createTheme</span>(\{
    light : \{
        colorPrimary : <span class="hljs-string">&#x27;black&#x27;</span>,
        backgroundLevel1 : <span class="hljs-string">&#x27;white&#x27;</span>
    \},
    dark : \{
        colorPrimary : <span class="hljs-string">&#x27;white&#x27;</span>,
        backgroundLevel1 : <span class="hljs-string">&#x27;black&#x27;</span>
    \}
\});

<span class="hljs-comment">// Add the \`root\` class (the theme class) to the body element.</span>
<span class="hljs-comment">// This will apply the theme to the entire page.</span>
<span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>.<span class="hljs-property">classList</span>.<span class="hljs-title function_">add</span>(theme.<span class="hljs-property">classes</span>.<span class="hljs-property">root</span>);

<span class="hljs-comment">// Add some styles using the theme CSS variables.</span>
<span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    button : \{
        color : <span class="hljs-string">&#x27;var(--fun-colorPrimary)&#x27;</span>, <span class="hljs-comment">// Use the CSS variable generated from the theme.</span>
        backgroundColor : <span class="hljs-string">&#x27;var(--fun-backgroundLevel1)&#x27;</span>
    \}
\});

<span class="hljs-comment">// Add the \`button\` class to a button component.</span>
<span class="hljs-comment">// The button will use the CSS variables defined in the theme for its styles.</span>
<span class="hljs-comment">// Once the theme is applied, the button will automatically update its styles.</span>
<span class="hljs-comment">// If the system color scheme changes (e.g., from light to dark), the button will </span>
<span class="hljs-comment">// dynamically update to reflect the new theme without requiring additional code.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params">\{ label \}</span>) =&gt; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.button\}</span>&gt;</span>\{label\}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>;</code></pre></${i}>
<p><a name="css" id="css" class="anchor"></a></p>
<h2 id="cssstyles-options-⇒-c102cstylesheet">css(styles, [options]) ⇒ <a href="#stylesheet"><code>StyleSheet</code></a></h2>
<p>Creates and attaches a new StyleSheet instance to the DOM.</p>
<p><strong>Kind</strong>: global function<br />
<strong>Returns</strong>: <a href="#stylesheet"><code>StyleSheet</code></a> - The created and attached StyleSheet instance. Its <code>classes</code> property maps
class name selectors to their generated unique class name.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>styles</td>
<td><code>Object</code></td>
<td>An object containing CSS rules. Keys are class names, selectors or at-rules, and values are style objects holding CSS properties and nested rules. An at-rule key may also hold a statement prelude string, rendered as <code>@rule prelude;</code>; an array value emits one statement per element, so a name can repeat (e.g. several <code>@import</code> rules) and properties can carry fallback values.</td>
</tr>
<tr>
<td>[options]</td>
<td><code>Object</code></td>
<td>Optional configuration for the StyleSheet instance. Includes options like <code>prefix</code>, <code>renderers</code>, and more.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Create styles for a link component.</span>
<span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    link : \{
        color : <span class="hljs-string">&#x27;blue&#x27;</span>,
        <span class="hljs-string">&#x27;&amp;:hover&#x27;</span> : \{
            textDecoration : <span class="hljs-string">&#x27;underline&#x27;</span>
        \}
    \}
\});

<span class="hljs-comment">// Use the generated \`link\` class in a component.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Link</span> = (<span class="hljs-params">\{ label, href \}</span>) =&gt; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.link\}</span> <span class="hljs-attr">href</span>=<span class="hljs-string">\{href\}</span>&gt;</span>\{label\}<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span></span>;</code></pre></${i}>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Declare the layer order and define the classes inside layer blocks.</span>
<span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@layer&#x27;</span> : <span class="hljs-string">&#x27;base, theme&#x27;</span>,
    <span class="hljs-string">&#x27;@layer base&#x27;</span> : \{
        button : \{
            color : <span class="hljs-string">&#x27;black&#x27;</span>
        \}
    \},
    <span class="hljs-string">&#x27;@layer theme&#x27;</span> : \{
        button : \{
            color : <span class="hljs-string">&#x27;blue&#x27;</span>
        \}
    \}
\});

<span class="hljs-comment">// Both blocks share the same generated \`button\` class.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params">\{ label \}</span>) =&gt; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.button\}</span>&gt;</span>\{label\}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>;</code></pre></${i}></article>
        `;export{c as default};