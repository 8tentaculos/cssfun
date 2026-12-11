import{d as e,l as t,o as n,r,t as i,u as a}from"./index-BgSNknHC.js";var{classes:o}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),s=e.create`
            <article class="${({props:e})=>a(o.root,e.className)}"><h1 id="themes">Themes</h1>
<p>A theme is a <a data-router href="/docs/api/#stylesheet"><code>StyleSheet</code></a> that provides access to CSS variables
for consistent styling across your application. It supports multiple color schemes,
including <code>light</code>, <code>dark</code>, <code>light dark</code> (default, adapts to system preferences), and <code>normal</code>.
Themes allow your components to automatically adapt to changes in the user's system preferences
or use a fixed color scheme.</p>
<p>The <a data-router href="/docs/api/#createtheme"><code>createTheme</code></a> function generates a theme StyleSheet instance.
It accepts a <code>themes</code> object, which defines variables for the specified color schemes, and an
<code>options</code> object to customize the theme generation.<br />
Each key in the <code>themes</code> object corresponds to a color scheme (<code>light</code>, <code>dark</code>, <code>normal</code>),
and its value is an object of key-value pairs that will be converted into CSS variables.</p>
<h2 id="creating-a-theme">Creating a theme</h2>
<p>Define styles for <code>light</code> and <code>dark</code> color schemes using the <code>createTheme</code> function.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> theme = <span class="hljs-title function_">createTheme</span>(\{
    light : \{
        colorPrimary : <span class="hljs-string">&#x27;black&#x27;</span>,
        backgroundLevel1 : <span class="hljs-string">&#x27;white&#x27;</span>
    \},
    dark : \{
        colorPrimary : <span class="hljs-string">&#x27;white&#x27;</span>,
        backgroundLevel1 : <span class="hljs-string">&#x27;black&#x27;</span>
    \}
\});</code></pre></${i}>
<h2 id="customizing-the-theme">Customizing the theme</h2>
<h3 id="color-scheme">Color scheme</h3>
<p>The <code>options.colorScheme</code> parameter specifies which color scheme(s) to use. Possible values are:</p>
<ul>
<li><code>light</code>: Uses the <code>light</code> theme only.</li>
<li><code>dark</code>: Uses the <code>dark</code> theme only.</li>
<li><code>light dark</code> (default): Supports both <code>light</code> and <code>dark</code> themes, adapting to system preferences. You can override the system preference by setting the <code>data-color-scheme</code> attribute to <code>light</code> or <code>dark</code> on a parent element.</li>
<li><code>normal</code>: Uses the <code>normal</code> theme only.</li>
</ul>
<h3 id="css-variables-prefix">CSS variables prefix</h3>
<p>The <code>options.cssVarsPrefix</code> parameter allows you to customize the prefix for the generated CSS variables.
By default, the prefix is <code>fun</code>. For example, a key <code>colorPrimary</code> in the theme will generate a CSS variable
like <code>--fun-colorPrimary</code>.</p>
<h2 id="applying-the-theme-class">Applying the theme class</h2>
<p>The generated theme includes a <code>root</code> class, which exposes all the theme's CSS variables to any element
that uses this class and its descendants. You can apply this class to the <code>body</code> element to style the
entire application, or to the root element of a specific component to apply the theme to just part of your UI.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Add theme class to the body</span>
<span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>.<span class="hljs-property">classList</span>.<span class="hljs-title function_">add</span>(theme.<span class="hljs-property">classes</span>.<span class="hljs-property">root</span>);</code></pre></${i}>
<h2 id="using-theme-variables-in-styles">Using theme variables in styles</h2>
<p>The <code>themes</code> object is automatically converted into CSS variables. For example:</p>
<${i}><pre><code class="javascript language-javascript">\{ backgroundLevel1 : <span class="hljs-string">&#x27;black&#x27;</span> \}</code></pre></${i}>
<p>is converted into the CSS variable <code>--fun-backgroundLevel1</code>.  </p>
<p>Nested structures like:</p>
<${i}><pre><code class="javascript language-javascript">\{
    palette : \{
        common : \{
            black : <span class="hljs-string">&#x27;#000&#x27;</span>
        \}
    \}
\}</code></pre></${i}>
<p>are converted into <code>--fun-palette-common-black</code>.  </p>
<p>You can use these variables in your component styles, even before the theme is applied.
Your components will automatically update when the theme or system color scheme changes.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    button : \{
        color : <span class="hljs-string">&#x27;var(--fun-colorPrimary)&#x27;</span>,
        backgroundColor : <span class="hljs-string">&#x27;var(--fun-backgroundLevel1)&#x27;</span>
    \},
\});

<span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params">\{ label \}</span>) =&gt; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.button\}</span>&gt;</span>\{label\}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>;</code></pre></${i}></article>
        `;export{s as default};