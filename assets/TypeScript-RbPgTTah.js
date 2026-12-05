import{d as e,l as t,o as n,r,t as i,u as a}from"./index-BR978D6D.js";var{classes:o}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),s=e.create`
            <article class="${({props:e})=>a(o.root,e.className)}"><h1 id="typescript">TypeScript</h1>
<p><strong>CSSFUN</strong> ships with TypeScript declarations out of the box. The types are bundled in the package and resolved automatically.</p>
<blockquote>
  <p>Requires <strong>TypeScript 4.1+</strong> (the <code>classes</code> inference relies on key remapping and template literal types).</p>
</blockquote>
<h2 id="class-name-inference">Class name inference</h2>
<p>The <code>css()</code> function and <code>StyleSheet</code> constructor are generic over the styles object. The generated <code>classes</code> map is inferred from the keys you pass in, so typos and missing keys are caught at compile time:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">import</span> \{ css \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;

<span class="hljs-keyword">const</span> sheet = <span class="hljs-title function_">css</span>(\{
    link : \{ color : <span class="hljs-string">&#x27;blue&#x27;</span> \},
    button : \{ padding : <span class="hljs-number">10</span> \}
\});

sheet.<span class="hljs-property">classes</span>.<span class="hljs-property">link</span>;   <span class="hljs-comment">// string</span>
sheet.<span class="hljs-property">classes</span>.<span class="hljs-property">button</span>; <span class="hljs-comment">// string</span>
sheet.<span class="hljs-property">classes</span>.<span class="hljs-property">typo</span>;   <span class="hljs-comment">// ❌ Property &#x27;typo&#x27; does not exist</span></code></pre></${i}>
<p>The type mirrors the runtime: keys matching <code>/^\\w+\$/</code> at the top level and inside <a data-router href="/docs/styles/#at-rules">at-rule blocks</a>.</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">const</span> sheet = <span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@layer base&#x27;</span> : \{ button : \{ color : <span class="hljs-string">&#x27;red&#x27;</span> \} \},
    <span class="hljs-string">&#x27;@layer theme&#x27;</span> : \{ button : \{ color : <span class="hljs-string">&#x27;blue&#x27;</span> \} \},
    <span class="hljs-string">&#x27;@layer&#x27;</span> : <span class="hljs-string">&#x27;base, theme&#x27;</span>
\});

sheet.<span class="hljs-property">classes</span>.<span class="hljs-property">button</span>; <span class="hljs-comment">// string — one class shared by both layers</span></code></pre></${i}>
<blockquote>
  <p><strong>Note</strong>: inside a block, a class named after a CSS property (<code>content</code>, <code>page</code>, <code>grid</code>, <code>flex</code>, …) doesn't type-check,
  since the block's value type declares those keys as CSS properties. Declare that class at the top level and reference
  it from the block with <code>\$name</code>.</p>
</blockquote>
<h2 id="css-property-autocomplete">CSS property autocomplete</h2>
<p>Style rules use <a target="_blank" href="https://github.com/frenic/csstype"><code>csstype</code></a> under the hood, so you get autocomplete on standard CSS properties, with <code>null</code>/<code>undefined</code> accepted (and filtered at runtime). Note that values are intentionally permissive (any <code>string</code> is accepted) so that <code>var(...)</code>, custom values and arbitrary nested selectors keep working — so this is autocomplete, not strict validation:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-title function_">css</span>(\{
    card : \{
        color : <span class="hljs-string">&#x27;red&#x27;</span>,
        backgroundColor : <span class="hljs-literal">null</span>, <span class="hljs-comment">// ok — filtered at runtime</span>
        margin : <span class="hljs-literal">undefined</span>,     <span class="hljs-comment">// ok</span>
        padding : <span class="hljs-number">10</span>,           <span class="hljs-comment">// numbers accepted for length props</span>
    \},
    root : \{
        color : <span class="hljs-string">&#x27;black&#x27;</span>,
        <span class="hljs-string">&#x27;&amp;:hover&#x27;</span> : \{ color : <span class="hljs-string">&#x27;blue&#x27;</span> \},
        <span class="hljs-string">&#x27;&amp; span&#x27;</span> : \{ fontSize : <span class="hljs-number">14</span> \},
    \},
    <span class="hljs-string">&#x27;@global&#x27;</span> : \{ body : \{ margin : <span class="hljs-number">0</span> \} \},
    <span class="hljs-string">&#x27;@keyframes wave&#x27;</span> : \{
        <span class="hljs-string">&#x27;0%, 100%&#x27;</span> : \{ transform : <span class="hljs-string">&#x27;rotate(10deg)&#x27;</span> \},
        <span class="hljs-string">&#x27;50%&#x27;</span>      : \{ transform : <span class="hljs-string">&#x27;rotate(-10deg)&#x27;</span> \},
    \},
\});</code></pre></${i}>
<h2 id="exported-types">Exported types</h2>
<p>The following types are exported from the package root for use in your own code:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">import</span> <span class="hljs-keyword">type</span> \{
    <span class="hljs-title class_">CSSValue</span>,
    <span class="hljs-title class_">CSSProperties</span>,
    <span class="hljs-title class_">StyleRule</span>,
    <span class="hljs-title class_">Styles</span>,
    <span class="hljs-title class_">StyleSheetOptions</span>,
    <span class="hljs-title class_">RendererFn</span>,
    <span class="hljs-title class_">Resolvable</span>,
    <span class="hljs-title class_">ResolvableOption</span>,
    <span class="hljs-title class_">ThemeDefinition</span>,
    <span class="hljs-title class_">ThemeVars</span>,
    <span class="hljs-title class_">CreateThemeOptions</span>
\} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;</code></pre></${i}></article>
        `;export{s as default};