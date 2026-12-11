import{d as e,l as t,o as n,r,t as i,u as a}from"./index-BgSNknHC.js";var{classes:o}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),s=e.create`
            <article class="${({props:e})=>a(o.root,e.className)}"><h1 id="extending">Extending</h1>
<p><code>StyleSheet</code> can be customized through its options, or by subclassing it.</p>
<h2 id="renderers">Renderers</h2>
<p>Renderers are functions that transform style objects into CSS strings. They are applied in sequence, with each renderer receiving the output of the previous one.</p>
<p><strong>CSSFUN</strong> uses two built-in renderers by default:</p>
<ol>
<li><strong><code>parseStyles</code></strong>: Transforms the style object (expands nested selectors, replaces class references, converts camelCase to dashed-case, handles global styles)</li>
<li><strong><code>renderStyles</code></strong>: Converts the processed object into a CSS string</li>
</ol>
<p>The final renderer in the chain outputs the CSS string that gets injected into the DOM.</p>
<p>The transformations <code>parseStyles</code> applies are described in <a data-router href="/docs/styles/#style-syntax">Style syntax</a>.</p>
<p><strong>Example flow:</strong></p>
<${i}><pre><code>Input styles object
    ↓
[parseStyles] → Transforms object (expands nested, replaces references, converts camelCase)
    ↓
[renderStyles] → Converts object to CSS string
    ↓
Output CSS string
</code></pre></${i}>
<h3 id="custom-renderers">Custom renderers</h3>
<p>You can customize the renderers via <a data-router href="/docs/api/#new-stylesheetstyles-options"><code>options.renderers</code></a> (or by setting <code>renderers</code> on a <a data-router href="/docs/api/#stylesheet"><code>StyleSheet</code></a> subclass).</p>
<p>Elements in the <code>renderers</code> array can be either functions or strings that reference methods of the <a data-router href="/docs/api/#stylesheet"><code>StyleSheet</code></a> instance. Method-name strings are looked up on the instance when the styles are rendered. Every renderer is called with the instance as <code>this</code>.</p>
<p>Renderers are applied in array order, each receiving the previous one's output. By default, <a data-router href="/docs/api/#stylesheet"><code>StyleSheet</code></a> instances use <code>[this.parseStyles, this.renderStyles]</code>: <code>parseStyles</code> runs first (transforms the object), then <code>renderStyles</code> (converts it to the CSS string).</p>
<p><code>renderers</code> may also be given as a function that returns the array, resolved by <code>render</code> on every call.</p>
<h2 id="subclassing--dynamic-values">Subclassing &amp; dynamic values</h2>
<p>Declare <code>prefix</code>, <code>attributes</code> and <code>renderers</code> as <strong>getters</strong> on a subclass. A getter lives on the prototype, so it is in place before the constructor runs, and TypeScript accepts it.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">ScopedStyleSheet</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">StyleSheet</span> \{
    <span class="hljs-keyword">static</span> prefix = <span class="hljs-string">&#x27;app&#x27;</span>;

    <span class="hljs-keyword">get</span> <span class="hljs-title function_">attributes</span>() \{
        <span class="hljs-keyword">return</span> \{ <span class="hljs-string">&#x27;data-scope&#x27;</span> : <span class="hljs-string">&#x27;app&#x27;</span> \};
    \}
\}</code></pre></${i}>
<p><code>prefix</code> is a plain string. Its default lives in the static <code>prefix</code> of the class; <code>options.prefix</code> overrides it per instance. For a prefix that depends on runtime state, the getter is read while the instance is created:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">TenantStyleSheet</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">StyleSheet</span> \{
    <span class="hljs-keyword">get</span> <span class="hljs-title function_">prefix</span>() \{
        <span class="hljs-keyword">return</span> <span class="hljs-title function_">resolveTenant</span>();
    \}
\}</code></pre></${i}>
<p><code>attributes</code> and <code>renderers</code> are also accepted as a value or as a <strong>function</strong> returning the value, both as options and as members. Both are resolved every time they are read — <code>attributes</code> on each render, <code>renderers</code> on each <code>render()</code> call.</p>
<p>In plain JavaScript a method is equivalent to the function form — <code>attributes() \{ return \{ … \}; \}</code> — because a function-valued member is called when it is resolved. TypeScript rejects a method that overrides a declared property, so a subclass written in TypeScript uses a getter.</p>
<p>Matching options still take precedence over a getter (or over a value set in <code>preinitialize</code>): they are defined as own properties on the instance, which shadows the accessor.</p>
<p>The constructor reads <code>prefix</code> to generate the <code>uid</code> and the class names, so an instance class field does not work for it — fields are assigned after <code>super()</code> returns. A field on <code>attributes</code> or <code>renderers</code> also replaces a matching option rather than being overridden by it. Use a getter when the option should be able to override.</p>
<p>For subclasses, the <code>preinitialize</code> method runs at the very start of the constructor — before the options are applied and before the class names are generated. It is the only place where <code>options</code> can be read that early, so use it to derive instance properties from custom options.</p>
<p>Instances are added to the <code>registry</code> of their own class, and the static <code>toString</code>, <code>toCSS</code>, <code>getLinkAttributes</code> and <code>destroy</code> read the registry of the class they are called on. A subclass shares <code>StyleSheet.registry</code> by default; declare its own to keep its stylesheets apart, for example to render them separately on the server, or to <a data-router href="/docs/ssr/#linking-a-stylesheet">link</a> one set and render the other inline:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">WidgetStyleSheet</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">StyleSheet</span> \{
    <span class="hljs-keyword">static</span> prefix = <span class="hljs-string">&#x27;widget&#x27;</span>;
    <span class="hljs-keyword">static</span> registry = [];
\}

<span class="hljs-title class_">WidgetStyleSheet</span>.<span class="hljs-title function_">toString</span>(); <span class="hljs-comment">// only the widget stylesheets</span>
<span class="hljs-title class_">StyleSheet</span>.<span class="hljs-title function_">toString</span>();       <span class="hljs-comment">// everything else</span></code></pre></${i}>
<p>See <a data-router href="/docs/ssr/#content-security-policy-csp">Content Security Policy (CSP)</a> for a real-world example.</p></article>
        `;export{s as default};