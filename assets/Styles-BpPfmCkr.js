import{d as e,l as t,o as n,r,t as i,u as a}from"./index-BgSNknHC.js";import{t as o}from"./Table-CwOkExT_.js";var{classes:s}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),c=e.create`
            <article class="${({props:e})=>a(s.root,e.className)}"><h1 id="writing-styles">Writing styles</h1>
<p>Styles are plain objects. <code>css()</code> turns them into CSS and maps each class name selector to a generated class name.</p>
<h2 id="class-name-generation">Class name generation</h2>
<p><code>css(styles)</code> returns a <a data-router href="/docs/api/#stylesheet"><code>StyleSheet</code></a> instance. Its <code>classes</code> property maps class name selectors to their generated unique class name:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> sheet = <span class="hljs-title function_">css</span>(\{
    button : \{ color : <span class="hljs-string">&#x27;red&#x27;</span> \},
    link : \{ color : <span class="hljs-string">&#x27;blue&#x27;</span> \}
\});

sheet.<span class="hljs-property">classes</span>;        <span class="hljs-comment">// \{ button: &quot;fun-9qkk9s-button&quot;, link: &quot;fun-9qkk9s-link&quot; \}</span>
sheet.<span class="hljs-property">classes</span>.<span class="hljs-property">button</span>; <span class="hljs-comment">// &quot;fun-9qkk9s-button&quot;</span></code></pre></${i}>
<p>Destructure <code>classes</code> to use the generated names as <code>className</code>:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{ button : \{ color : <span class="hljs-string">&#x27;red&#x27;</span> \} \});

<span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params"></span>) =&gt; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.button\}</span>&gt;</span>Click me<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>;</code></pre></${i}>
<p>Generation happens once, when the instance is created — never during rendering — so there is no per-render overhead.</p>
<h3 id="which-selectors-get-a-class">Which selectors get a class</h3>
<p>Keys matching <code>/^\\w+\$/</code> (letters, digits, underscore) at the top level and inside <a href="#at-rules">at-rule blocks</a> get a generated class. The same name used in several places shares a single class.</p>
<h3 id="stable-across-environments">Stable across environments</h3>
<p>Each class name embeds a <code>uid</code> hashed from the styles' content, so identical styles always produce identical class names — across server and client, hot reloads, and repeated calls. This is what makes <a data-router href="/docs/ssr/">SSR hydration</a> seamless.</p>
<h3 id="name-format">Name format</h3>
<p>The format depends on the build:</p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Build</th>
<th>Format</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td>Development</td>
<td><code>\{prefix\}-\{uid\}-\{name\}</code></td>
<td><code>fun-9qkk9s-button</code></td>
</tr>
<tr>
<td>Production</td>
<td><code>\{prefix[0]\}-\{uid\}-\{index\}</code></td>
<td><code>f-9qkk9s-1</code></td>
</tr>
</tbody>
</${o}></div>
<p>In production, the original name is replaced by a 1-based index to keep the output small. The default <code>prefix</code> is <code>fun</code>, held as a static on the class: set <code>StyleSheet.prefix</code> to change it globally, declare it on a subclass to scope it, or pass <a data-router href="/docs/api/#new-stylesheetstyles-options"><code>options.prefix</code></a> for a single stylesheet.</p>
<blockquote>
  <p><strong>Note</strong>: Examples in this documentation use the development format for readability.
  You can override generation via <a data-router href="/docs/api/#new-stylesheetstyles-options"><code>options.generateClassName</code></a> or by <a data-router href="/docs/api/#stylesheet__generateclassname">extending <code>StyleSheet</code></a>.</p>
</blockquote>
<h2 id="style-syntax">Style syntax</h2>
<p>The built-in <a data-router href="/docs/extending/#renderers">renderers</a> turn the style object into CSS with these transformations:</p>
<h3 id="camelized-keys-will-be-transformed-to-dashed-keys">Camelized keys will be transformed to dashed keys</h3>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    root : \{
        backgroundColor : <span class="hljs-string">&#x27;black&#x27;</span>,
        fontSize : <span class="hljs-string">&#x27;16px&#x27;</span>,
        paddingTop : <span class="hljs-string">&#x27;10px&#x27;</span>
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;uwitok&quot;</span>&gt;</span>
    .fun-uwitok-root \{
        background-color: black;
        font-size: 16px;
        padding-top: 10px;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}>
<h3 id="nested-selectors-will-be-expanded">Nested selectors will be expanded</h3>
<ul>
<li><p><strong>Use <code>&amp;</code> to reference the selector of the parent rule</strong></p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    button : \{
        backgroundColor : <span class="hljs-string">&#x27;white&#x27;</span>,
        <span class="hljs-string">&#x27;&amp;:hover&#x27;</span> : \{
            backgroundColor : <span class="hljs-string">&#x27;black&#x27;</span>
        \},
        <span class="hljs-string">&#x27;&amp; span&#x27;</span> : \{
            color : <span class="hljs-string">&#x27;blue&#x27;</span>
        \}
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-1">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;1pxyvx7&quot;</span>&gt;</span>
    .fun-1pxyvx7-button \{
        background-color: white;
    \}
    .fun-1pxyvx7-button:hover \{
        background-color: black;
    \}
    .fun-1pxyvx7-button span \{
        color: blue;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}></li>
<li><p><strong>Deep nesting</strong></p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    button : \{
        backgroundColor : <span class="hljs-string">&#x27;white&#x27;</span>,
        <span class="hljs-string">&#x27;&amp;:active&#x27;</span> : \{
            backgroundColor : <span class="hljs-string">&#x27;black&#x27;</span>,
            <span class="hljs-string">&#x27;&amp;:hover&#x27;</span> : \{
                backgroundColor : <span class="hljs-string">&#x27;blue&#x27;</span>
            \}
        \}
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-2">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;169vukw&quot;</span>&gt;</span>
    .fun-169vukw-button \{
        background-color: white;
    \}
    .fun-169vukw-button:active \{
        background-color: black;
    \}
    .fun-169vukw-button:active:hover \{
        background-color: blue;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}></li>
</ul>
<h3 id="class-references-will-be-replaced-by-the-generated-class-name">Class references will be replaced by the generated class name</h3>
<ul>
<li><p><strong>Use <code>\$</code> to reference a local class within the same <code>StyleSheet</code> instance</strong></p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    button : \{
        backgroundColor : <span class="hljs-string">&#x27;white&#x27;</span>
    \},
    <span class="hljs-string">&#x27;\$button:hover&#x27;</span> : \{
            backgroundColor : <span class="hljs-string">&#x27;black&#x27;</span>
        \},
    <span class="hljs-string">&#x27;\$button span&#x27;</span> : \{
        color : <span class="hljs-string">&#x27;blue&#x27;</span>
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-3">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;2xfpy0&quot;</span>&gt;</span>
    .fun-2xfpy0-button \{
        background-color: white;
    \}
    .fun-2xfpy0-button:hover \{
        background-color: black;
    \}
    .fun-2xfpy0-button span \{
        color: blue;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}></li>
</ul>
<h3 id="global-selectors-will-be-rendered-as-global-styles">Global selectors will be rendered as global styles</h3>
<ul>
<li><p><strong>Global block</strong></p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@global&#x27;</span> : \{
        body : \{
            backgroundColor : <span class="hljs-string">&#x27;black&#x27;</span>
        \}
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-4">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;ml03n3&quot;</span>&gt;</span>
    body \{
        background-color: black;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}></li>
<li><p><strong>Nested global block</strong></p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    root : \{
        <span class="hljs-string">&#x27;@global&#x27;</span> : \{
            a : \{
                color : <span class="hljs-string">&#x27;black&#x27;</span>
            \}
        \}
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-5">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;1eia2eq&quot;</span>&gt;</span>
    .fun-1eia2eq-root a \{
        color: black;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}></li>
<li><p><strong>Global prefix</strong></p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@global body&#x27;</span> : \{
        backgroundColor : <span class="hljs-string">&#x27;black&#x27;</span>
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-6">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;1p1av20&quot;</span>&gt;</span>
    body \{
        background-color: black;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}></li>
<li><p><strong>Nested global prefix</strong></p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    root : \{
        <span class="hljs-string">&#x27;@global a&#x27;</span> : \{
            color : <span class="hljs-string">&#x27;black&#x27;</span>
        \}
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-7">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;xvd6jj&quot;</span>&gt;</span>
    .fun-xvd6jj-root a \{
        color: black;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}></li>
</ul>
<h3 id="at-rules">At-rules</h3>
<ul>
<li><p><strong>Blocks</strong> can declare classes directly — same rule as the top level, so a <code>@layer</code> needs no empty top-level
declaration. The same name used in several blocks shares one class:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@layer base&#x27;</span> : \{
        button : \{
            color : <span class="hljs-string">&#x27;black&#x27;</span>,
            <span class="hljs-string">&#x27;&amp;:hover&#x27;</span> : \{
                color : <span class="hljs-string">&#x27;blue&#x27;</span>
            \}
        \}
    \},
    <span class="hljs-string">&#x27;@layer theme&#x27;</span> : \{
        button : \{
            color : <span class="hljs-string">&#x27;red&#x27;</span>
        \}
    \}
\});

classes.<span class="hljs-property">button</span>; <span class="hljs-comment">// &quot;fun-11ez4g7-button&quot; — the same class in both layers</span></code></pre></${i}>
<h5 id="renders-to-8">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;11ez4g7&quot;</span>&gt;</span>
    @layer base \{
        .fun-11ez4g7-button \{
            color: black;
        \}
        .fun-11ez4g7-button:hover \{
            color: blue;
        \}
    \}
    @layer theme \{
        .fun-11ez4g7-button \{
            color: red;
        \}
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}></li>
<li><p><strong>Statements</strong> (at-rules without a block) are written as the at-rule name with its prelude as the value. The prelude is
emitted as it is written:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@import&#x27;</span> : <span class="hljs-string">&#x27;url(&quot;reset.css&quot;) layer(base)&#x27;</span>,
    <span class="hljs-string">&#x27;@layer&#x27;</span>  : <span class="hljs-string">&#x27;base, components, utilities&#x27;</span>,
    button    : \{
        color : <span class="hljs-string">&#x27;red&#x27;</span>
    \}
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-9">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;l17gmc&quot;</span>&gt;</span>
    @import url(&quot;reset.css&quot;) layer(base);
    @layer base, components, utilities;
    .fun-l17gmc-button \{
        color: red;
    \}
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}>
<p>Object keys are unique, but an array value emits one statement per element, so a name can repeat — for example, several <code>@import</code> rules:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@import&#x27;</span> : [<span class="hljs-string">&#x27;url(&quot;reset.css&quot;)&#x27;</span>, <span class="hljs-string">&#x27;url(&quot;theme.css&quot;) layer(base)&#x27;</span>]
\}).<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<h5 id="renders-to-10">Renders to:</h5>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">style</span> <span class="hljs-attr">data-fun-uid</span>=<span class="hljs-string">&quot;l17gmc&quot;</span>&gt;</span>
    @import url(&quot;reset.css&quot;);
    @import url(&quot;theme.css&quot;) layer(base);
<span class="hljs-tag">&lt;/<span class="hljs-name">style</span>&gt;</span></code></pre></${i}>
<p>The same array form applies to properties, providing CSS fallback values (<code>color : ['#eee', 'var(--bg)']</code> renders
<code>color: #eee;</code> followed by <code>color: var(--bg);</code>).</p></li>
</ul></article>
        `;export{c as default};