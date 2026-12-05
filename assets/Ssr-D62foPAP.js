import{d as e,l as t,o as n,r,t as i,u as a}from"./index-BR978D6D.js";var{classes:o}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),s=e.create`
            <article class="${({props:e})=>a(o.root,e.className)}"><h1 id="server-side-rendering">Server-side rendering</h1>
<p>On the server, <code>css()</code> and <code>createTheme()</code> register each StyleSheet without touching the DOM.
<code>StyleSheet.toString()</code> renders every registered StyleSheet as a <code>&lt;style&gt;</code> tag, ready to embed
in the <code>&lt;head&gt;</code> of the page.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> express <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;express&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react&#x27;</span>;
<span class="hljs-keyword">import</span> \{ renderToString \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react-dom/server&#x27;</span>;
<span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">StyleSheet</span>, createTheme \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">App</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./App.js&#x27;</span>;

<span class="hljs-comment">// Create a theme with light and dark modes</span>
<span class="hljs-keyword">const</span> theme = <span class="hljs-title function_">createTheme</span>(\{
    light : \{
        bg : <span class="hljs-string">&#x27;#fff&#x27;</span>,
        color : <span class="hljs-string">&#x27;#000&#x27;</span>
    \},
    dark : \{
        bg : <span class="hljs-string">&#x27;#000&#x27;</span>,
        color : <span class="hljs-string">&#x27;#fff&#x27;</span>
    \}
\});

<span class="hljs-keyword">const</span> app = <span class="hljs-title function_">express</span>();

app.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;*&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">req, res</span>) =&gt;</span> \{
    <span class="hljs-comment">// Render the app</span>
    <span class="hljs-keyword">const</span> html = <span class="hljs-title function_">renderToString</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">App</span> /&gt;</span></span>);
    <span class="hljs-comment">// Get generated styles as string</span>
    <span class="hljs-keyword">const</span> styles = <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-title function_">toString</span>();
    <span class="hljs-comment">// Get theme root class</span>
    <span class="hljs-keyword">const</span> cls = theme.<span class="hljs-property">classes</span>.<span class="hljs-property">root</span>;

    <span class="hljs-keyword">const</span> template = <span class="hljs-string">\`
        &lt;!DOCTYPE html&gt;
        &lt;html lang=&quot;en&quot;&gt;
            &lt;head&gt;
                &lt;meta charset=&quot;UTF-8&quot;&gt;
                &lt;title&gt;SSR App&lt;/title&gt;
                <span class="hljs-subst">\$\{styles\}</span>
            &lt;/head&gt;
            &lt;body class=&quot;<span class="hljs-subst">\$\{cls\}</span>&quot;&gt;
                &lt;div id=&quot;root&quot;&gt;<span class="hljs-subst">\$\{html\}</span>&lt;/div&gt;
                &lt;script src=&quot;/bundle.js&quot;&gt;&lt;/script&gt;
            &lt;/body&gt;
        &lt;/html&gt;
    \`</span>;

    res.<span class="hljs-title function_">send</span>(template);
\});</code></pre></${i}>
<h2 id="hydration">Hydration</h2>
<p>Class names are hashed from the content of the styles, so the browser generates the same ones as
the server. When <code>css()</code> runs in the browser, it finds the server-rendered <code>&lt;style data-fun-uid="…"&gt;</code>
tag of its StyleSheet, or a <a href="#linking-a-stylesheet">linked stylesheet</a> that holds it, and doesn't
insert it again. A StyleSheet that isn't in the page is attached as a new <code>&lt;style&gt;</code> tag at the end
of the <code>&lt;head&gt;</code>.</p>
<h2 id="what-stylesheettostring-renders">What <code>StyleSheet.toString()</code> renders</h2>
<p>A StyleSheet is registered when its <code>css()</code> call runs, the first time its module is imported, and
stays registered for the life of the process. <code>StyleSheet.toString()</code> renders every StyleSheet
registered so far, not only the ones the current page uses. When every module is imported before
the first request, that is the same set for every page.</p>
<h2 id="code-splitting">Code splitting</h2>
<p>A module loaded on demand with <code>import()</code> (a page behind a route, a dialog loaded the first time
it opens) runs its <code>css()</code> calls when it is first imported:</p>
<ul>
<li><strong>In the browser</strong>, its StyleSheets are attached when the module loads, as new <code>&lt;style&gt;</code> tags at
the end of the <code>&lt;head&gt;</code>, unless the server already rendered them. They stay in the page after the
UI that used them is gone.</li>
<li><strong>On the server</strong>, they are registered the first time any request imports the module, and from
then on <code>StyleSheet.toString()</code> renders them for every page. What a page includes depends on the
modules earlier requests loaded (in a pre-render, on the pages rendered before it). Scoped class
names keep that harmless: a rule for a class the page doesn't use matches nothing.</li>
</ul>
<h3 id="rendering-the-same-styles-for-every-page">Rendering the same styles for every page</h3>
<p>To make the output deterministic, import every module the app loads on demand before the server
handles its first request. Keep their loaders in one module, so the router and the server share
the list:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// lazy.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">loadAbout</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-keyword">import</span>(<span class="hljs-string">&#x27;./pages/About.js&#x27;</span>);
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">loadSettings</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-keyword">import</span>(<span class="hljs-string">&#x27;./dialogs/Settings.js&#x27;</span>);</code></pre></${i}>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// server.js</span>
<span class="hljs-keyword">import</span> * <span class="hljs-keyword">as</span> loaders <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./lazy.js&#x27;</span>;

<span class="hljs-comment">// Registers the StyleSheets of every module loaded on demand</span>
<span class="hljs-keyword">await</span> <span class="hljs-title class_">Promise</span>.<span class="hljs-title function_">all</span>(<span class="hljs-title class_">Object</span>.<span class="hljs-title function_">values</span>(loaders).<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">load</span>) =&gt;</span> <span class="hljs-title function_">load</span>()));

app.<span class="hljs-title function_">listen</span>(<span class="hljs-number">3000</span>);</code></pre></${i}>
<p>Every page then embeds the styles of the whole app, as it would without code splitting, while the
browser still loads the JavaScript of each module on demand. With <a target="_blank" href="https://vite.dev">Vite</a>,
<code>import.meta.glob('./pages/*.js', \{ eager : true \})</code> in the server entry imports a whole folder.</p>
<p>Since the browser then finds every StyleSheet in the page, it creates no <code>&lt;style&gt;</code> tags of its own,
which also lets <a href="#nonce-on-the-server-only">a CSP nonce stay on the server</a>.</p>
<h3 id="order-between-stylesheets">Order between StyleSheets</h3>
<p>Rules of the same specificity are resolved by the order of their <code>&lt;style&gt;</code> tags. That order follows
the import graph: a module's StyleSheets come after those of the modules it imports, on the server
and in the browser. A component can therefore override the classes of a component it imports, for
example through a class name passed as a prop:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Header.js imports Button, so its rules come after Button&#x27;s</span>
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Button</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./Button.js&#x27;</span>;

<span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    compactButton : \{
        padding : <span class="hljs-string">&#x27;0 16px&#x27;</span>
    \}
\});

<span class="hljs-keyword">const</span> <span class="hljs-title function_">Header</span> = (<span class="hljs-params"></span>) =&gt; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.compactButton\}</span>&gt;</span>Menu<span class="hljs-tag">&lt;/<span class="hljs-name">Button</span>&gt;</span></span>;</code></pre></${i}>
<p>Between modules that don't import each other, the order is the order in which they loaded, which
code splitting makes vary between pages and between visits. Don't let rules of the same specificity
from such modules compete for the same element: raise the specificity of the rule that should win,
or use <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Web/CSS/@layer">cascade layers</a>, whose order is
set by their declaration instead of by the order of the tags:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// layers.js, imported first by the entry</span>
<span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@layer&#x27;</span> : <span class="hljs-string">&#x27;base, components, pages&#x27;</span>
\});

<span class="hljs-comment">// Button.js</span>
<span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@layer components&#x27;</span> : \{
        button : \{
            padding : <span class="hljs-string">&#x27;0 32px&#x27;</span>
        \}
    \}
\});

<span class="hljs-comment">// pages/Checkout.js, loaded on demand: its layer wins over \`components\` whatever the load order</span>
<span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    <span class="hljs-string">&#x27;@layer pages&#x27;</span> : \{
        payButton : \{
            padding : <span class="hljs-string">&#x27;0 48px&#x27;</span>
        \}
    \}
\});</code></pre></${i}>
<p>A layer takes its place in the order where its name first appears, so declare the order in a
StyleSheet that comes before any other using the layers. Rules outside any layer win over layered
ones, so once you use layers, put the rules of every StyleSheet in one.</p>
<h3 id="global-styles-and-themes">Global styles and themes</h3>
<p>Keep <code>@global</code> rules and themes in modules the entry imports. The global rules of a module loaded on
demand apply to every page once it has loaded, for the rest of the visit in the browser and for
every later request on the server, not only to the UI that module renders.</p>
<h2 id="content-security-policy-csp">Content Security Policy (CSP)</h2>
<p>With a strict <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP">Content Security Policy</a> that
allows styles by nonce (<code>style-src 'nonce-…'</code>), every <code>&lt;style&gt;</code> tag needs the nonce of the response:
the ones <code>StyleSheet.toString()</code> renders on the server and the ones <code>attach()</code> creates in the browser.
The browser creates a tag for each StyleSheet that isn't already in the page:</p>
<ul>
<li>all of them, in an app rendered only in the browser;</li>
<li>with server-side rendering, the StyleSheets of modules loaded after the page, unless the server
<a href="#rendering-the-same-styles-for-every-page">renders them all</a>;</li>
<li>in development, a StyleSheet whose styles changed in a hot update, since new styles get a new <code>uid</code>.</li>
</ul>
<p>A tag without the nonce is blocked: its rules don't apply, and the browser reports the violation in
the console.</p>
<p>Add the nonce through the <a data-router href="/docs/api/#new-stylesheetstyles-options"><code>attributes</code></a> option or member.
Instances without their own fall back to <code>StyleSheet.prototype.attributes</code>, which is read every time
a <code>&lt;style&gt;</code> tag is rendered or created, so set it there once for every StyleSheet.
<code>StyleSheet.toString()</code> then emits <code>&lt;style nonce="…" data-fun-uid="…"&gt;</code>.</p>
<p>The examples below generate a nonce for each response and send it in the policy:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> crypto <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:crypto&#x27;</span>;

app.<span class="hljs-title function_">use</span>(<span class="hljs-function">(<span class="hljs-params">req, res, next</span>) =&gt;</span> \{
    res.<span class="hljs-property">locals</span>.<span class="hljs-property">cspNonce</span> = crypto.<span class="hljs-title function_">randomBytes</span>(<span class="hljs-number">16</span>).<span class="hljs-title function_">toString</span>(<span class="hljs-string">&#x27;base64&#x27;</span>);
    <span class="hljs-comment">// Add your other directives to the policy</span>
    res.<span class="hljs-title function_">setHeader</span>(<span class="hljs-string">&#x27;Content-Security-Policy&#x27;</span>, <span class="hljs-string">\`style-src &#x27;nonce-<span class="hljs-subst">\$\{res.locals.cspNonce\}</span>&#x27;\`</span>);
    <span class="hljs-title function_">next</span>();
\});</code></pre></${i}>
<h3 id="on-the-server">On the server</h3>
<p><code>StyleSheet.prototype</code> is shared by every request the process handles, and an async render lets other
requests run while it waits. Set the nonce right before <code>StyleSheet.toString()</code>, with no <code>await</code> in
between, so no other request can replace it:</p>
<${i}><pre><code class="javascript language-javascript">app.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;*&#x27;</span>, <span class="hljs-title function_">async</span> (req, res) =&gt; \{
    <span class="hljs-comment">// Other requests may run while the page renders</span>
    <span class="hljs-keyword">const</span> html = <span class="hljs-keyword">await</span> <span class="hljs-title function_">render</span>(req.<span class="hljs-property">url</span>);

    <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">attributes</span> = \{ nonce : res.<span class="hljs-property">locals</span>.<span class="hljs-property">cspNonce</span> \};
    <span class="hljs-keyword">const</span> styles = <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-title function_">toString</span>();

    <span class="hljs-comment">// …embed \`styles\` in the &lt;head&gt; as in the SSR example above</span>
\});</code></pre></${i}>
<p>When you don't call <code>StyleSheet.toString()</code> yourself, or it isn't next to the code that knows the
nonce, read the nonce from the request context instead. The function form is called every time a
tag is rendered, so it can read it from an
<a target="_blank" href="https://nodejs.org/api/async_context.html#class-asynclocalstorage"><code>AsyncLocalStorage</code></a>:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">AsyncLocalStorage</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:async_hooks&#x27;</span>;
<span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">StyleSheet</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;

<span class="hljs-keyword">const</span> requestContext = <span class="hljs-keyword">new</span> <span class="hljs-title class_">AsyncLocalStorage</span>();

<span class="hljs-comment">// Outside a request the nonce is undefined, and attributes without a value are left out</span>
<span class="hljs-title class_">StyleSheet</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">attributes</span> = <span class="hljs-function">() =&gt;</span> (\{ nonce : requestContext.<span class="hljs-title function_">getStore</span>()?.<span class="hljs-property">nonce</span> \});

app.<span class="hljs-title function_">use</span>(<span class="hljs-function">(<span class="hljs-params">req, res, next</span>) =&gt;</span> requestContext.<span class="hljs-title function_">run</span>(\{ nonce : res.<span class="hljs-property">locals</span>.<span class="hljs-property">cspNonce</span> \}, next));</code></pre></${i}>
<h3 id="in-the-browser">In the browser</h3>
<p>Pass the nonce to the page in a <code>&lt;meta&gt;</code> tag in the <code>&lt;head&gt;</code>. <a target="_blank" href="https://vite.dev/config/shared-options#html-cspnonce">Vite</a>
emits this tag for its <code>html.cspNonce</code> option.</p>
<${i}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">meta</span> <span class="hljs-attr">property</span>=<span class="hljs-string">&quot;csp-nonce&quot;</span> <span class="hljs-attr">nonce</span>=<span class="hljs-string">&quot;\$\{res.locals.cspNonce\}&quot;</span>&gt;</span></code></pre></${i}>
<p>Read it from the <code>nonce</code> property. When the policy comes in a header, browsers hide the attribute
from scripts, and <code>getAttribute('nonce')</code> returns an empty string.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// csp-nonce.js</span>
<span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">StyleSheet</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;

<span class="hljs-keyword">const</span> meta = <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">querySelector</span>(<span class="hljs-string">&#x27;meta[property=&quot;csp-nonce&quot;]&#x27;</span>);
<span class="hljs-title class_">StyleSheet</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">attributes</span> = \{ nonce : meta?.<span class="hljs-property">nonce</span> \};</code></pre></${i}>
<p>Import it in the client entry before any module that calls <code>css()</code> or <code>createTheme()</code>. Modules run
in the order they are imported, and those calls attach their StyleSheets as their module runs.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// entry-client.js</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&#x27;./csp-nonce.js&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">App</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./App.js&#x27;</span>;</code></pre></${i}>
<h3 id="pre-rendered-pages">Pre-rendered pages</h3>
<p>A nonce must be new for every response, so pages rendered at build time can't hold the final one.
Render a placeholder instead, in the <code>&lt;style&gt;</code> tags and in the <code>&lt;meta&gt;</code> tag, and have the host replace
it with a fresh value in the HTML and in the policy header of every response, for example from an
edge function:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Build script, before rendering the pages</span>
<span class="hljs-title class_">StyleSheet</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">attributes</span> = \{ nonce : <span class="hljs-string">&#x27;CSP_NONCE&#x27;</span> \};</code></pre></${i}>
<h3 id="nonce-on-the-server-only">Nonce on the server only</h3>
<p>When the server <a href="#rendering-the-same-styles-for-every-page">renders every StyleSheet</a>, the browser
finds all of them in the page and creates no tags, so the nonce on the server is enough. That holds
only while:</p>
<ul>
<li>every module that calls <code>css()</code> and is loaded with <code>import()</code> is imported on the server, not only
the pages behind routes;</li>
<li>no module calls <code>css()</code> only in the browser, for example one imported only by the client entry;</li>
<li>each StyleSheet has the same styles on the server and in the browser, so its <code>uid</code> matches.</li>
</ul>
<p>When one of these breaks, the browser creates a tag without the nonce and its styles are blocked.
Setting the nonce in the browser too keeps the page working. To find the break during development,
report every StyleSheet the browser has to create, from a module imported first like <code>csp-nonce.js</code>:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Development only: every StyleSheet should be in the server-rendered page</span>
<span class="hljs-keyword">const</span> shouldAttachToDOM = <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">shouldAttachToDOM</span>;

<span class="hljs-title class_">StyleSheet</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">shouldAttachToDOM</span> = <span class="hljs-keyword">function</span> (<span class="hljs-params"></span>) \{
    <span class="hljs-keyword">const</span> attach = shouldAttachToDOM.<span class="hljs-title function_">call</span>(<span class="hljs-variable language_">this</span>);
    <span class="hljs-keyword">if</span> (attach) \{
        <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">warn</span>(<span class="hljs-string">\`StyleSheet not rendered by the server: <span class="hljs-subst">\$\{<span class="hljs-built_in">Object</span>.values(<span class="hljs-variable language_">this</span>.classes).join(<span class="hljs-string">&#x27;, &#x27;</span>)\}</span>\`</span>);
    \}
    <span class="hljs-keyword">return</span> attach;
\};</code></pre></${i}>
<p>A hot update of a module's styles is reported too, since its new StyleSheet isn't in the page.</p>
<h3 id="scoped-alternative-a-subclass">Scoped alternative: a subclass</h3>
<p>To keep the nonce off the shared prototype, for example in a library that ships its own styles
alongside the app's, declare it on a subclass and create your StyleSheets through it. Declare
<code>attributes</code> as a getter, so the nonce is read every time a tag is rendered or created:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">StyleSheet</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;

<span class="hljs-keyword">class</span> <span class="hljs-title class_">CSPStyleSheet</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">StyleSheet</span> \{
    <span class="hljs-keyword">get</span> <span class="hljs-title function_">attributes</span>() \{
        <span class="hljs-keyword">return</span> \{ nonce : <span class="hljs-title function_">getNonce</span>() \};
    \}
\}

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">css</span> = (<span class="hljs-params">styles, options</span>) =&gt; <span class="hljs-keyword">new</span> <span class="hljs-title class_">CSPStyleSheet</span>(styles, options).<span class="hljs-title function_">attach</span>();</code></pre></${i}>
<p><code>getNonce</code> reads the nonce of each environment: the request context on the server, the <code>&lt;meta&gt;</code> tag
in the browser. Import <code>css</code> from this module instead of from <code>cssfun</code>, and pass it to
<a data-router href="/docs/themes/"><code>createTheme</code></a> as <a data-router href="/docs/api/#createtheme"><code>options.createStyleSheet</code></a>, so the theme
carries the nonce too:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> theme = <span class="hljs-title function_">createTheme</span>(themes, \{ createStyleSheet : css \});</code></pre></${i}>
<p>The subclass shares <code>StyleSheet.registry</code>, so <code>StyleSheet.toString()</code> still renders its instances.</p>
<h2 id="rendering-registered-styles">Rendering registered styles</h2>
<p><code>StyleSheet.toString()</code> renders the registered StyleSheets as <code>&lt;style&gt;</code> tags to embed in HTML, and
<code>StyleSheet.toCSS()</code> renders them as plain CSS, for example to write an external stylesheet. Both
render what is registered when they are called: to write a stylesheet for the whole app, first
import every module that calls <code>css()</code>, including the ones loaded on demand.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// &lt;style&gt; tags, to embed in HTML</span>
<span class="hljs-keyword">const</span> styles = <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-title function_">toString</span>();

<span class="hljs-comment">// Plain CSS</span>
<span class="hljs-keyword">const</span> cssText = <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-title function_">toCSS</span>();</code></pre></${i}>
<h2 id="linking-a-stylesheet">Linking a stylesheet</h2>
<p>Instead of embedding the styles in every page, write them to a CSS file the browser can cache, and
link it. <code>StyleSheet.getLinkAttributes()</code> returns the attributes that list the registered
StyleSheets, <code>data-fun-uids</code>. Set them on the <code>&lt;link&gt;</code>, and the browser doesn't attach the
StyleSheets they list:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title class_">StyleSheet</span>.<span class="hljs-title function_">getLinkAttributes</span>();
<span class="hljs-comment">// → \{ &#x27;data-fun-uids&#x27; : &#x27;4slwei 14cqp70 …&#x27; \}</span></code></pre></${i}>
<p>Take the CSS, the attribute and the StyleSheets they cover together, with no <code>await</code> in between, so
all three describe the same registry. Do it once, after importing every module that calls <code>css()</code>,
as in <a href="#rendering-the-same-styles-for-every-page">rendering the same styles for every page</a>. Derive
the file name from the CSS, so a new version gets a new URL:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> crypto <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:crypto&#x27;</span>;
<span class="hljs-keyword">import</span> fs <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;node:fs/promises&#x27;</span>;
<span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">StyleSheet</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;

<span class="hljs-keyword">const</span> linked = <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-property">registry</span>.<span class="hljs-title function_">slice</span>();
<span class="hljs-keyword">const</span> cssText = <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-title function_">toCSS</span>();
<span class="hljs-keyword">const</span> linkAttributes = <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-title function_">getLinkAttributes</span>();

<span class="hljs-keyword">const</span> hash = crypto.<span class="hljs-title function_">createHash</span>(<span class="hljs-string">&#x27;sha256&#x27;</span>).<span class="hljs-title function_">update</span>(cssText).<span class="hljs-title function_">digest</span>(<span class="hljs-string">&#x27;hex&#x27;</span>).<span class="hljs-title function_">slice</span>(<span class="hljs-number">0</span>, <span class="hljs-number">16</span>);
<span class="hljs-keyword">const</span> href = <span class="hljs-string">\`/assets/styles-<span class="hljs-subst">\$\{hash\}</span>.css\`</span>;
<span class="hljs-keyword">await</span> fs.<span class="hljs-title function_">writeFile</span>(<span class="hljs-string">\`dist<span class="hljs-subst">\$\{href\}</span>\`</span>, cssText);</code></pre></${i}>
<p>Render the <code>&lt;link&gt;</code> in every page, followed by the StyleSheets registered after the file was written,
for example by a module that a page loads on demand. The browser attaches nothing for the linked ones:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> attributesHtml = <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">entries</span>(linkAttributes)
    .<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">[key, value]</span>) =&gt;</span> <span class="hljs-string">\` <span class="hljs-subst">\$\{key\}</span>=&quot;<span class="hljs-subst">\$\{value\}</span>&quot;\`</span>).<span class="hljs-title function_">join</span>(<span class="hljs-string">&#x27;&#x27;</span>);

<span class="hljs-keyword">const</span> styles = <span class="hljs-string">\`&lt;link rel=&quot;stylesheet&quot; href=&quot;<span class="hljs-subst">\$\{href\}</span>&quot;<span class="hljs-subst">\$\{attributesHtml\}</span>&gt;\`</span> +
    <span class="hljs-title class_">StyleSheet</span>.<span class="hljs-property">registry</span>.<span class="hljs-title function_">filter</span>(<span class="hljs-function">(<span class="hljs-params">instance</span>) =&gt;</span> !linked.<span class="hljs-title function_">includes</span>(instance)).<span class="hljs-title function_">join</span>(<span class="hljs-string">&#x27;&#x27;</span>);</code></pre></${i}>
<p>The link must not list a StyleSheet that its file doesn't hold. If the file is missing or older than
the attribute, the StyleSheets it lists stay unstyled, since the browser doesn't attach them. A
StyleSheet that the file holds but the link doesn't list is only attached again.</p>
<h3 id="serving-the-file-from-the-server">Serving the file from the server</h3>
<p>Without a build step, the server can compute the file when it starts and serve it from a route.
Since its URL changes with its content, it can be cached for good:</p>
<${i}><pre><code class="javascript language-javascript">app.<span class="hljs-title function_">get</span>(href, <span class="hljs-function">(<span class="hljs-params">req, res</span>) =&gt;</span> \{
    res.<span class="hljs-title function_">type</span>(<span class="hljs-string">&#x27;css&#x27;</span>).<span class="hljs-title function_">set</span>(<span class="hljs-string">&#x27;Cache-Control&#x27;</span>, <span class="hljs-string">&#x27;public, max-age=31536000, immutable&#x27;</span>).<span class="hljs-title function_">send</span>(cssText);
\});</code></pre></${i}>
<p>When several processes serve the app, each one computes its own file, and a request for the CSS can
reach a process other than the one that rendered the page. Import the same modules in every process
before taking the CSS, so they all compute the same file and the same URL.</p>
<h3 id="several-files">Several files</h3>
<p>A subclass that <a data-router href="/docs/extending/">declares its own registry</a> has its own <code>getLinkAttributes()</code> and
<code>toCSS()</code>, so its StyleSheets can go to another file, or stay inline. For example, shared styles
linked and the theme of each tenant rendered inline, kept out of the shared file by their own
registry:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">ThemeStyleSheet</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">StyleSheet</span> \{
    <span class="hljs-keyword">static</span> registry = [];
\}

<span class="hljs-keyword">const</span> <span class="hljs-title function_">createStyleSheet</span> = (<span class="hljs-params">styles, options</span>) =&gt; <span class="hljs-keyword">new</span> <span class="hljs-title class_">ThemeStyleSheet</span>(styles, options).<span class="hljs-title function_">attach</span>();
<span class="hljs-keyword">const</span> themes = \{
    acme : <span class="hljs-title function_">createTheme</span>(acmeThemes, \{ createStyleSheet \}),
    globex : <span class="hljs-title function_">createTheme</span>(globexThemes, \{ createStyleSheet \})
\};

<span class="hljs-comment">// …in every page, the shared styles linked as above, then the theme of the tenant</span>
<span class="hljs-keyword">const</span> styles = linkedStyles + themes[tenant].<span class="hljs-title function_">toString</span>();</code></pre></${i}>
<p>A StyleSheet with another <code>prefix</code> is listed in the attribute of its prefix, <code>data-&lt;prefix&gt;-uids</code>,
so one link can hold StyleSheets with several prefixes.</p>
<h3 id="order">Order</h3>
<p>The StyleSheets in the file keep the order of the registry, and those attached in the browser go
at the end of the <code>&lt;head&gt;</code>, after the <code>&lt;link&gt;</code>. When the file and the code don't match, for example
during a deployment, the StyleSheets whose styles changed are attached after the linked ones, and
their rules may <a href="#order-between-stylesheets">win over rules</a> that came after them. Cascade layers
keep the order whatever the order of the tags.</p>
<h3 id="csp">CSP</h3>
<p>A <code>&lt;link&gt;</code> is allowed by its URL, for example by <code>style-src 'self'</code> for a file on the same origin.
With a policy that allows styles only by nonce, render the nonce of the response on the <code>&lt;link&gt;</code> too.</p></article>
        `;export{s as default};