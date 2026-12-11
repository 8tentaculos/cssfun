const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Styles-BpPfmCkr.js","assets/Table-CwOkExT_.js","assets/Api-DD-RozeO.js"])))=>i.map(i=>d[i]);
var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function t(e){return e}function n(e){if(typeof e!=`function`)throw TypeError(t(`Event listener must be a function`))}var r=class{on(e,t){return n(t),this.listeners||={},this.listeners[e]||(this.listeners[e]=[]),this.listeners[e].push(t),()=>this.off(e,t)}once(e,t){n(t);let r=(...n)=>{this.off(e,r),t(...n)};return this.on(e,r)}off(e,t){this.listeners&&(e?this.listeners[e]&&(t?(this.listeners[e]=this.listeners[e].filter(e=>e!==t),this.listeners[e].length||delete this.listeners[e]):delete this.listeners[e],Object.keys(this.listeners).length||delete this.listeners):delete this.listeners)}emit(e,...t){this.listeners&&this.listeners[e]&&this.listeners[e].slice().forEach(e=>e(...t))}listenTo(e,t,n){return e.on(t,n),this.listeningTo||=[],this.listeningTo.push({emitter:e,type:t,listener:n}),()=>this.stopListening(e,t,n)}listenToOnce(e,t,r){n(r);let i=(...n)=>{this.stopListening(e,t,i),r(...n)};return this.listenTo(e,t,i)}stopListening(e,t,n){this.listeningTo&&(this.listeningTo=this.listeningTo.filter(r=>!e||e===r.emitter&&!t||e===r.emitter&&t===r.type&&!n||e===r.emitter&&t===r.type&&n===r.listener?(r.emitter.off(r.type,r.listener),!1):!0),this.listeningTo.length||delete this.listeningTo)}},i=(e,t,...n)=>typeof e==`function`?e.apply(t,n):e,a=new WeakMap,o=new WeakMap,s=256,c=(e,t)=>{let n=e.constructor,r=a.get(n);r||a.set(n,r=new Map);let i=`${n.attributePrefix}\u0000${t.join(`\0`)}`,c=r.get(i);return c||(c=Object.create(Object.getPrototypeOf(e)),o.set(c,new Set),r.size<s&&r.set(i,c)),c},l=class extends r{constructor(){super(),this.preinitialize.apply(this,arguments),this.attributes=Object.assign({},i(this.defaults,this),this.parse.apply(this,arguments)),this.previous={};let e=Object.keys(this.attributes);Object.setPrototypeOf(this,c(this,e)),e.forEach(this.defineAttribute,this)}preinitialize(){}defineAttribute(e){let t=Object.getPrototypeOf(this),n=o.get(t);if(n.has(e))return;n.add(e);let r=`${this.constructor.attributePrefix}${e}`;Object.prototype.hasOwnProperty.call(this,r)||Object.defineProperty(t,r,{get(){return this.get(e)},set(t){this.set(e,t)}})}get(e){return this.attributes[e]}set(e,t,...n){let r,i;typeof e==`object`?(r=e,i=[t,...n]):(r={[e]:t},i=n);let a=this._changing;this._changing=!0;try{let e={};a||(this.previous=Object.assign({},this.attributes));let t=!1;Object.keys(r).forEach(n=>{r[n]!==this.attributes[n]&&(e[n]=r[n],this.attributes[n]=r[n],t=!0)}),t&&(this._pending?Object.assign(this._pending[2],e):this._pending=[`change`,this,e,...i]);for(let t in e)this.emit(`change:${t}`,this,r[t],...i);if(a)return this;for(;this._pending;){let e=this._pending;this._pending=null,this.emit.apply(this,e)}}finally{a||(this._pending=null,this._changing=!1)}return this}parse(e){return e}toJSON(){return Object.assign({},this.attributes)}};l.attributePrefix=``;var u=(e,t,n)=>{try{e[t]=n}catch(r){if(!(r instanceof TypeError))throw r;Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}return e},d=new Set([`el`,`tag`,`attributes`,`events`,`model`,`template`,`onDestroy`]),f=class e extends r{constructor(e={}){super(),this.preinitialize.apply(this,arguments),this.delegatedEventListeners=[],this.children=[],this.parent=null,this.destroyQueue=[];for(let t in e)d.has(t)&&u(this,t,e[t]);this.ensureUid(),this.ensureElement()}preinitialize(){}$(e){return this.el.querySelector(e)}$$(e){return this.el.querySelectorAll(e)}destroy(){return this.destroyChildren(),this.undelegateEvents(),this.stopListening(),this.off(),this.destroyQueue.forEach(e=>e()),this.destroyQueue=[],this.onDestroy.apply(this,arguments),this.parent=null,this.destroyed=!0,this}onDestroy(){}addChild(e){return this.children.push(e),e.parent=this,e}destroyChildren(){this.children.forEach(e=>e.destroy()),this.children=[]}ensureUid(){this.uid||=`r${++e.uid}`}ensureElement(){if(this.el)this.el=i(this.el,this);else{let e=i(this.tag,this),t=i(this.attributes,this);this.el=this.createElement(e,t)}this.delegateEvents()}createElement(e=`div`,t={}){let n=document.createElement(e);return Object.keys(t).forEach(e=>n.setAttribute(e,t[e])),n}removeElement(){return this.el.remove(),this}delegateEvents(e){if(e||=i(this.events,this),!e)return this;this.delegatedEventListeners.length&&this.undelegateEvents();let r={};return Object.keys(e).forEach(i=>{let a=i.match(/^(\S+)(?:\s+(.+))*$/);if(!a){let e=`Invalid event format: ${i}`;throw Error(t(e))}let[,o,s]=a,c=e[i];typeof c==`string`&&(c=this[c]),n(c),r[o]||(r[o]=[]),r[o].push([s,c])}),Object.keys(r).forEach(e=>{let t=(t,n)=>{n.matches&&r[e].forEach(([e,r])=>{(n===this.el&&!e||n!==this.el&&n.matches(e))&&r.call(this,t,this,n)})},n=e=>{if(!e.bubbles)return;let n=[];for(let t=e.target;t;t=t===this.el?null:t.parentElement)n.push(t);for(let r=0;r<n.length&&!e.cancelBubble;r++)this.el.contains(n[r])&&t(e,n[r])},i=e=>{e.bubbles||t(e,e.target)};this.delegatedEventListeners.push([e,n,!1],[e,i,!0]),this.el.addEventListener(e,n),this.el.addEventListener(e,i,!0)}),this}undelegateEvents(){return this.delegatedEventListeners.forEach(([e,t,n])=>{this.el.removeEventListener(e,t,n)}),this.delegatedEventListeners=[],this}render(){return this}static sanitize(e){return`${e}`.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#039;`})[e])}static resetUid(){e.uid=0}};f.uid=0;var p=class{constructor(e){this.value=e}toString(){return this.value}},m=class{constructor(e,t){this.partial=e,this.descriptor=t}hydrate(){}update(){}},h=`data-rst-el`,g=(e,t)=>`data-rst-on-${e}-${t}`,ee=e=>`rst-s-${e}`,_=e=>`rst-e-${e}`,te=e=>`rst-r-${e}`,ne=(e,t)=>{let n=document.createTreeWalker(e,NodeFilter.SHOW_COMMENT),r=n.nextNode();for(;r;)t.set(r.data.trim(),r),r=n.nextNode()},re=e=>{let t=e.querySelectorAll(`[${h}]`);return e.nodeType===Node.ELEMENT_NODE?e.getAttribute(`data-rst-el`)===null?t:[e,...t]:t},ie=class{constructor(e){this.comments=new Map,ne(e,this.comments),this.elements=re(e),this.cursor=0}nextElement(){return this.elements[this.cursor++]}comment(e){return this.comments.get(e)}},ae=e=>e==null||typeof e==`boolean`,oe=(e,t=e=>``+e)=>ae(e)?``:t(e),v=e=>e!=null,se=(e,t,n)=>{for(let r=n;r<t.length;r++){let n=t[r];Array.isArray(n)?se(e,n,0):ae(n)||e.push(n)}return e};function ce(e){for(let t=0;t<e.length;t++){let n=e[t];if(Array.isArray(n)||ae(n))return se(e.slice(0,t),e,t)}return e}var le={"http://www.w3.org/2000/svg":`svg`,"http://www.w3.org/1998/Math/MathML":`math`};function ue(e,t){let n=document.createElement(`template`),r=t&&le[t.namespaceURI];if(!r)return n.innerHTML=e,n.content;let i=t.localName===r?[r]:[r,t.localName];n.innerHTML=i.map(e=>`<${e}>`).join(``)+e;let a=n.content,o=a.firstChild,s=a;for(i.forEach(()=>{s=s.firstChild});s.firstChild;)a.insertBefore(s.firstChild,o);return a.removeChild(o),a}var de,fe,pe,me;typeof document<`u`&&(de=/Chrome/.test(navigator.userAgent),fe=!!Element.prototype.moveBefore,pe=!fe||de,me=fe&&de);function he(e,t){let n=pe&&document.activeElement&&e.contains(document.activeElement)?document.activeElement:null;n&&me&&n.blur(),t.parentNode[fe?`moveBefore`:`insertBefore`](e,t),n&&n!==document.activeElement&&e.contains(n)&&n.focus()}function ge(e){let t=[],n=[];for(let r=0;r<e.length;r++){let i=e[r];if(i<0)continue;let a=t[t.length-1];if(!t.length||e[a]<i){n[r]=a,t.push(r);continue}let o=0,s=t.length-1;for(;o<s;){let n=o+s>>1;e[t[n]]<i?o=n+1:s=n}i<e[t[o]]&&(o>0&&(n[r]=t[o-1]),t[o]=r)}let r=t.length,i=t[r-1];for(;r-->0;)t[r]=i,i=n[i];return t}var _e=e=>{let t=typeof e;return e===null||t===`undefined`||t===`boolean`||t===`string`||t===`number`||t===`bigint`},ve=e=>{let t=typeof e;return t===`number`||t===`bigint`||t===`string`&&e!==``},ye=e=>`${e}`.replace(/\r\n?/g,`
`),be=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0},xe=`components`,Se=`uniform`,Ce=`other`,we=(e,t)=>{let n=!0,r=t.length>0&&e.isPartial(t[0]),i=r?t[0].constructor:null;for(let a=0;a<t.length;a++){let o=t[a],s=e.isPartial(o);if(n&&!(s?o.isComponentTag():e.owner.isChild(o))&&(n=!1),r&&!(s&&o.constructor===i)&&(r=!1),!n&&!r)return Ce}return n?xe:r?Se:Ce},Te=class extends m{constructor(e,t){super(e,t),this.id=null,this.ref=null,this.content=null,this.keyed=null,this.order=null,this.strategy=null}evaluate(){let{partial:e,descriptor:t}=this,n=e.owner.evaluate(e.expressions[t.index],`interpolation`);return Array.isArray(n)?ce(n):n}isAnchored(){return this.partial.isAnchored()}anchorElement(){return this.partial.rootElement()}contentParent(){return this.isAnchored()?this.anchorElement().parentNode:this.ref[1].parentNode}toString(){let{partial:e}=this;this.id===null&&!this.isAnchored()&&(this.id=e.owner.nextMarkerId());let t=this.evaluate();this.content=t;let n=this.render(t,Array.isArray(t)?this.makePass():null);return this.isAnchored()?n:`<!--${ee(this.id)}-->${n}<!--${_(this.id)}-->`}render(e,t){if(!Array.isArray(e)){let n=this.renderValue(e,t);return this.keyed=this.order=this.strategy=null,n}let n=we(this.partial,e);t.keyed=new Map,t.order=n===xe?[]:null;let r=e.map(e=>this.renderValue(e,t)).join(``);return this.keyed=t.keyed,this.order=t.order,this.strategy=n,r}renderValue(e,t){if(e instanceof p)return e.toString();let{owner:n,host:r}=this.partial;if(this.partial.isPartial(e))return e.host=r,t&&e.isComponentTag()?e.toString(t):e.toString();if(n.isChild(e)){let n=t?this.claimRecyclable(e,e.constructor,t):null;return n?this.renderClaimed(n,e,t):this.renderMounted(e,t)}return oe(e,n.sanitize)}renderMounted(e,t){return t&&(t.order&&t.order.push(e),this.recordKeyed(t,e.key,e)),this.partial.host.addChild(e).toString()}renderClaimed(e,t,n){return n.order&&n.order.push(e),this.partial.host.addChild(e),n.recycled.set(t,e),this.recordKeyed(n,e.key,e),n.placed?``:`<!--${te(e.uid)}-->`}claimRecyclable(e,t,n){if(!v(e.key)||!n.previous)return null;let r=n.previous.get(e.key);return!r||r.constructor!==t||n.keyed&&n.keyed.get(e.key)===r?null:r}recordKeyed(e,t,n){v(t)&&e.keyed&&e.keyed.set(t,n)}hydrate(e){this.isAnchored()||(this.ref=[e.comment(ee(this.id)),e.comment(_(this.id))]),this.hydrateValue(this.content,e)}hydrateValue(e,t,n){let{owner:r}=this.partial;if(this.partial.isPartial(e))e.hydrate(t);else if(Array.isArray(e))for(let r=0;r<e.length;r++)this.hydrateValue(e[r],t,n);else r.isChild(e)&&!(n&&n.recycled.has(e))&&r.hydrateChild(e,t)}update(){let{partial:e}=this,t=this.evaluate(),n=this.content;if(_e(t)&&_e(n)&&(t===n||ve(t)&&ve(n)&&this.updateText(t)))return;if(e.isPartial(t)&&e.isPartial(n)&&t.constructor===n.constructor){n.update(t.expressions);return}let r=this.occupantChild(n);r&&e.owner.isChild(t)&&this.canRecycle(r,t.constructor,t.key)?(this.recycleInPlace(r,t),this.content=r):r&&e.isPartial(t)&&t.isComponentTag()?(t.host=e.host,t.adopt(r),this.content=t):this.canUpdateItems(t)?this.updateItems(t):this.regenerate(t)}updateText(e){let[t,n]=this.ref,r=t.nextSibling;return r!==n.previousSibling||r.nodeType!==Node.TEXT_NODE?!1:(r.nodeValue=ye(e),this.content=e,!0)}occupantChild(e){let{partial:t}=this;return t.owner.isChild(e)?e:t.isPartial(e)&&e.isComponentTag()?e.slots[0].content:null}keyedOccupant(){let e=this.occupantChild(this.content);return e&&v(e.key)?new Map([[e.key,e]]):null}canRecycle(e,t,n){return e.constructor===t?v(n)||v(e.key)?e.key===n:!0:!1}recycleInPlace(e,t){let{host:n}=this.partial;n.addChild(e),n.moveChild(e,null),n.reuseChild(e,t)}canUpdateItems(e){let t=this.content;return this.strategy!==Se||!Array.isArray(e)||we(this.partial,e)!==Se||e[0].constructor!==t[0].constructor?!1:e.length>=t.length||!!t[e.length].firstNode()}updateItems(e){let t=this.content,n=Math.min(t.length,e.length);for(let r=0;r<n;r++)t[r].update(e[r].expressions);if(e.length>n){let r=e.slice(n);this.appendItems(r),this.content=t.concat(r)}else t.length>n&&(this.dropItems(t[n]),this.content=t.slice(0,n))}appendItems(e){let t=this.makePass(),n=ue(e.map(e=>this.renderValue(e,t)).join(``),this.contentParent());t.index=new ie(n);let r=this.ref[1];r.parentNode.insertBefore(n,r),this.hydrateValue(e,t.index,t)}dropItems(e){let t=this.ref[1],n=document.createRange();n.setStartBefore(e.firstNode()),n.setEndBefore(t),n.deleteContents()}regenerate(e){let t=this.makePass(this.keyed||this.keyedOccupant());t.placed=this.order&&Array.isArray(e)&&we(this.partial,e)===xe?this.order:null;let n=ue(this.render(e,t),this.contentParent());t.index=new ie(n),this.isAnchored()?this.placeAnchored(n,t,e):t.placed&&t.recycled.size?this.placeInOrder(n,t,e):this.placeBetweenMarkers(n,t,e),this.finishPass(t),this.content=t.recycled.get(e)||e}placeInOrder(e,t,n){let{host:r}=this.partial,{order:i}=this,{placed:a}=t,o=this.ref[1],s=o.parentNode;if(t.recycled.forEach(e=>r.moveChild(e,null)),s.insertBefore(e,o),t.recycled.size<i.length&&this.hydrateValue(n,t.index,t),be(a,i))return;let c=new Map;for(let e=0;e<a.length;e++)c.set(a[e],e);let l=[],u=i.map(e=>{let t=c.get(e);return t===void 0?-1:(l[t]=!0,t)});for(let e=0;e<a.length;e++)l[e]||a[e].el.remove();let d=ge(u),f=d.length-1,p=o;for(let e=i.length-1;e>=0;e--){let{el:t}=i[e];f>=0&&d[f]===e?f--:t.nextSibling!==p&&he(t,p),p=t}}placeBetweenMarkers(e,t,n){let[r,i]=this.ref,a;r.nextSibling===i||(a=document.createComment(``),i.parentNode.insertBefore(a,i)),i.parentNode.insertBefore(e,i);let{host:o}=this.partial,{index:s}=t;if(t.recycled.forEach(e=>o.moveChild(e,s.comment(te(e.uid)))),this.hydrateValue(n,s,t),a){if(r.nextSibling===a)a.remove();else{let e=document.createRange();e.setStartAfter(r),e.setEndAfter(a),e.deleteContents()}}}placeAnchored(e,t,n){let r=this.anchorElement(),i=r.parentNode,a=document.createComment(``);i.insertBefore(a,r.nextSibling),i.insertBefore(e,a.nextSibling),this.hydrateValue(n,t.index,t),r.nextSibling===a&&i.removeChild(r),i.removeChild(a)}makePass(e=null){return{previous:e,keyed:null,placed:null,order:null,recycled:new Map,index:null}}finishPass(e){let{host:t}=this.partial;e.recycled.forEach((e,n)=>t.reuseChild(e,n))}},Ee=class extends m{toString(){let{partial:e}=this,{owner:t}=e;return t.sanitize(t.evaluate(e.expressions[this.descriptor.index],`dynamic tag`))}},y=class{constructor(e){this.index=e}};y.Slot=Ee;var De=class extends y{};De.Slot=Te;var Oe=class extends Te{constructor(e,t){super(e,t),this.claimed=!1}tag(){return this.partial.expressions[this.descriptor.index]}evaluate(){let{partial:e,descriptor:t}=this,n={},{attributes:r}=t;for(let t=0;t<r.length;t++)r[t].applyTo(n,e.expressions,e.owner);if(t.inner){let r=e.constructor.fromSkeleton(t.inner);n.renderChildren=()=>new r(e.expressions,e.owner)}return n}toString(e){let t=this.evaluate(),n=e?this.claimRecyclable(t,this.tag(),e):null;return this.claimed=!!n,n?(this.content=n,this.renderClaimed(n,t,e)):(this.content=this.tag().mount(t),this.renderMounted(this.content,e))}adopt(e){this.content=e,this.update()}hydrate(e){this.claimed||this.partial.owner.hydrateChild(this.content,e)}update(){let e=this.evaluate(),t=this.content,n=this.tag();this.canRecycle(t,n,e.key)?this.recycleInPlace(t,e):this.regenerate(n.mount(e))}isAnchored(){return!0}anchorElement(){return this.content.el}},ke=class extends De{constructor(e,t,n){super(e),this.attributes=t,this.inner=n}};ke.Slot=Oe;var Ae=class extends m{toString(){return this.descriptor.value}},je=class{constructor(e){this.value=e}};je.Slot=Ae;var Me=e=>e==null||e===!1,Ne=/^[^\s"'>/=\u0000-\u001F\u007F-\u009F]+$/,Pe=/[&<>"\u00A0]/,Fe=(e,t)=>{let n=`${e}`;return Pe.test(n)?(t||(n=n.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)),n.replace(/\u00A0/g,`&nbsp;`).replace(/"/g,`&quot;`)):n};function Ie(e,t){let n=[];for(let r in e){let i=e[r];Ne.test(r)&&(i===!0?n.push(r):Me(i)||n.push(`${r}="${Fe(i,!!t&&t.indexOf(r)!==-1)}"`))}return n.join(` `)}function Le(e,t={}){let n={},r=[];for(let r in e){let i=e[r];i!==t[r]&&(i===!0?n[r]=``:Me(i)||(n[r]=i))}for(let n in t){let i=e[n];(!(n in e)||t[n]!==i&&Me(i))&&r.push(n)}return{add:n,remove:r}}var Re=(e,t)=>{let n=e.indexOf(t);n!==-1&&e.splice(n,1)},ze=new Set([`value`,`checked`,`selected`]),Be=(e,t,n)=>{ze.has(t)&&t in e&&(e[t]=t===`value`?n:n!==!1&&n!==`false`)},Ve=class extends m{constructor(e,t){super(e,t),this.id=null,this.ref=null,this.previousAttributes=null}toString(){this.id===null&&(this.id=this.partial.owner.nextElementId());let e=[],t=this.buildAttributes(e);this.previousAttributes=t;let n=Ie(t,e),r=`${h}="${this.id}"`;return n?`${n} ${r}`:r}hydrate(e){this.ref=e.nextElement();let t=this.previousAttributes;for(let e in t){let n=t[e];Me(n)||Be(this.ref,e,n)}}update(){let e=this.buildAttributes(),{remove:t,add:n}=Le(e,this.previousAttributes);this.previousAttributes=e;for(let e=0;e<t.length;e++){let n=t[e];this.ref.removeAttribute(n),Be(this.ref,n,n===`value`&&``)}for(let e in n){let t=n[e];this.ref.setAttribute(e,t),Be(this.ref,e,t)}}buildAttributes(e){let{partial:t}=this,n={},r=this.descriptor.attributes;for(let i=0;i<r.length;i++)r[i].applyTo(n,t.expressions,t.owner,t.host,e);if(t.isRoot&&t.owner.rootAttributes&&this.descriptor.isFirst){let r=t.owner.rootAttributes();r&&(Object.assign(n,r),e&&Object.keys(r).forEach(t=>Re(e,t)))}return n}},He=class{constructor(e,t,n){this.attributes=e,this.isFirst=t,this.tag=n}};He.Slot=Ve;var Ue=/^on([A-Z][a-zA-Z]*)$/,We=/^on:(.+)$/,Ge=e=>{let t=Ue.exec(e);if(t)return t[1].toLowerCase();let n=We.exec(e);return n?n[1]:null},Ke=(e,t)=>e instanceof y?t[e.index]:e,qe=(e,t,n,r,i,a)=>{if(r&&a){let{attribute:t,index:o}=a.registerListener(n,r,i);e[t]=o}else e[t]=n},Je=class{constructor(e,t,n){this.key=e,this.value=t,this.quoted=n,this.eventType=typeof e==`string`?Ge(e):null}applyTo(e,t,n,r,i){let a=n.evaluate(Ke(this.key,t),`element attribute`),o=r?typeof this.key==`string`?this.eventType:Ge(a):null;if(this.value===void 0){if(a&&typeof a==`object`){let t=Object.keys(a);for(let o=0;o<t.length;o++){let s=t[o];qe(e,s,a[s],r?Ge(s):null,n,r),i&&Re(i,s)}}else typeof a==`string`&&(qe(e,a,!0,o,n,r),i&&Re(i,a))}else Array.isArray(this.value)?(qe(e,a,this.value.map(e=>e instanceof y?oe(n.evaluate(Ke(e,t),`element attribute`)):e).join(``),o,n,r),i&&Re(i,a)):(qe(e,a,this.quoted?n.evaluate(Ke(this.value,t),`element attribute`):Ke(this.value,t),o,n,r),i&&!o&&(typeof this.value==`string`?i.includes(a)||i.push(a):Re(i,a)))}},Ye=new Set([`area`,`base`,`br`,`col`,`embed`,`hr`,`img`,`input`,`link`,`meta`,`param`,`source`,`track`,`wbr`]),Xe=e=>Ye.has(`${e}`.toLowerCase()),Ze=e=>`__RASTI_EXPRESSION_${e}__`,Qe=e=>`__RASTI_ELEMENT_${e}__`,$e=e=>`__RASTI_INTERPOLATION_${e}__`,b=Ze(`(\\d+)`),et=Ze(`(?:\\d+)`),tt=new RegExp(b),nt=new RegExp(b,`g`),rt=/(?:^|\s)on(?:[A-Z][a-zA-Z]*|:[^\s"'<>/=]+)\s*=/,it=RegExp(`(</?)?${b}`,`g`),at=RegExp(`(?:${b}|([^\\s"'<>/=]+))(?:=(?:"(?:${b}|([^"]*))"|'(?:${b}|([^']*))'|(?:${b}|([^\\s>]+))))?`,`g`),ot=`((?:"[^"]*"|'[^']*'|[^>"'])*?)`,st=`[a-z][a-z0-9]*(?:-[a-z0-9]*)*`,ct=RegExp(`<(${b})${ot}/>|<(${b})${ot}>([\\s\\S]*?)</\\4>`,`g`),lt=RegExp(`<(/)?${b}${ot}(/?)>`,`g`),ut=RegExp(`<!--[\\s\\S]*?-->|<(${et}|${st})(?:\\s*)${ot}(\\s*/?>)`,`gi`),dt=RegExp(`<!--[\\s\\S]*?-->|<(/)?(${et}|${st})(?:\\s*)${ot}(\\s*/?>)`,`gi`),ft=RegExp(`^\\s*\\n\\s*(?=${et}|$)`),pt=RegExp(`(^|${et})\\s*\\n\\s*$`),mt=/^(?:pre|textarea|script|style)$/i,ht=`${Qe(`(\\d+)`)}|${$e(`(\\d+)`)}|${b}`,gt=RegExp(`^(?:${ht})$`),_t=new RegExp(ht,`g`),vt=(e,t)=>e.reduce((e,n,r)=>(e.push(n),r<t.length&&e.push(Ze(r)),e),[]).join(``),yt=(e,t,n,r)=>{t.lastIndex=0;let i=[],a=e=>{let t=r(e);t!==void 0&&i.push(t)},o=0,s;for(;(s=t.exec(e))!==null;)a(e.slice(o,s.index)),i.push(n(s)),o=s.index+s[0].length;return a(e.slice(o)),i},bt=e=>yt(e,nt,e=>new y(parseInt(e[1],10)),e=>e||void 0),xt=e=>{let t=[],n=at;n.lastIndex=0;let r;for(;(r=n.exec(e))!==null;){let[,e,n,i,a,o,s,c,l]=r,u=e=>e!==void 0,d=[i,a,o,s].some(u),f=[i,o,c].find(u),p=[a,s,l].find(u),m=u(e)?new y(parseInt(e,10)):n,h=u(f)?new y(parseInt(f,10)):p;d&&typeof h==`string`&&tt.test(h)&&(h=bt(h));let g=new Je(m,h,d);t.push(g)}return t},St=(e,t,n)=>{let r=[];return e.replace(lt,(e,i,a,o,s)=>n(t[a])?i?!r.length||t[r[r.length-1]]!==t[a]?e:`</${Ze(r.pop())}>`:(s||r.push(a),e):e)},Ct=(e,t,n,r)=>e.replace(ct,(e,i,a,o,s,c,l,u)=>{let d,f,p,m=null;if(s?(d=t[c],p=parseInt(c,10),f=l):(d=a===void 0?i:t[a],p=parseInt(a,10),f=o),!r(d))return e;s&&(m=jt(u,t,r));let h=n.length;return n.push(new ke(p,xt(f),m)),$e(h)}),wt=(e,t)=>e.replace(ut,t),Tt=(e,t)=>{let n=!0;return wt(e,(e,r,i,a)=>{if(!r)return e;let o=n;if(n=!1,!o&&!tt.test(i)&&!rt.test(i))return e;let s=t.length,c=tt.test(r)?null:r.toLowerCase();return t.push(new He(xt(i),o,c)),`<${r} ${Qe(s)}${a}`})},Et=(e,t)=>e.replace(it,(e,n,r)=>{if(n)return e;let i=t.length;return t.push(new De(parseInt(r,10))),$e(i)}),Dt=(e,t,n)=>{let r=e=>e[1]===void 0?e[2]===void 0?new y(parseInt(e[3],10)):n[parseInt(e[2],10)]:t[parseInt(e[1],10)],i=e.match(gt);return i?[r(i)]:yt(e,_t,r,e=>new je(e))},Ot=(e,t)=>{let n=dt;n.lastIndex=0;let r=0,i=null,a;for(;(a=n.exec(e))!==null;){let[,o,s,,c]=a,l=!!s&&!o&&!c.includes(`/`)&&!Xe(s);if(t(a,r,l,i)===!1)break;if(r=n.lastIndex,i=null,l&&mt.test(s)){i=s.toLowerCase();let t=e.toLowerCase().indexOf(`</${i}`,r);if(t===-1)break;n.lastIndex=t}}return r},kt=e=>e.replace(dt,(e,t,n)=>n?e:e.replace(nt,``)),At=e=>{let t=``,n=!1,r=Ot(e,(r,i,a,o)=>{let[s,c]=r,l=e.slice(i,r.index);o||(n&&(l=l.replace(ft,``)),c&&(l=l.replace(pt,`$1`))),t+=l+s,n=a});return t+e.slice(r)},jt=(e,t,n,r=null)=>{let i=[],a=[];return{parts:Dt(Et(Tt(Ct(e,t,a,n),i),a),i,a),source:r,singleRoot:null}},Mt=(e,t,n=()=>!1)=>jt(St(At(kt(vt(e,t).trim())),t,n),t,n,null),Nt=/^<[a-zA-Z][^>]*$/,Pt=class e{constructor(e,t){this.expressions=e,this.owner=t,this.host=t,this.isRoot=!1}isPartial(t){return t instanceof e}isTransparent(){let{parts:e}=this.constructor;return e.length===1&&e[0]instanceof De}isComponentTag(){let{parts:e}=this.constructor;return e.length===1&&e[0]instanceof ke}isAnchored(){return this.isTransparent()&&(this.isRoot||this.isComponentTag())}toString(e){return this.slots||this.createSlots(),this.slots.map(t=>t.toString(e)).join(``)}adopt(e){this.createSlots(),this.slots[0].adopt(e)}createSlots(){this.slots=this.constructor.parts.map(e=>new e.constructor.Slot(this,e))}firstSlot(e){return this.slots.find(t=>t instanceof e)}hydrate(e){let{slots:t}=this;for(let n=0;n<t.length;n++)t[n].hydrate(e)}rootElement(){if(!this.isTransparent())return this.firstSlot(Ve).ref;let e=this.slots[0].content;return this.isPartial(e)?e.rootElement():e.el}rootElementId(){if(!this.isTransparent())return this.firstSlot(Ve).id;let e=this.slots[0].content;return this.isPartial(e)?e.rootElementId():this.owner.childElementId(e)}firstNode(){let{parts:e}=this.constructor;for(let t=0;t<e.length;t++){let n=e[t];if(!(n instanceof je)){let e=this.slots[t];return e instanceof Ve?e.ref:e.isAnchored()?e.anchorElement():e.ref&&e.ref[0]}if(n.value!==``&&!Nt.test(n.value))return null}return null}update(e){this.expressions=e;let{slots:t}=this;for(let e=0;e<t.length;e++)t[e].update()}static create(e,t,n){let r=this.cache.get(e);return r||(r=this.fromSkeleton(Mt(e,t,n)),this.cache.set(e,r)),r}static fromSkeleton(t){let n=this.skeletonCache.get(t);return n||(n=class extends e{},Object.assign(n,t),this.skeletonCache.set(t,n)),n}};Pt.cache=new WeakMap,Pt.skeletonCache=new WeakMap;var Ft=class{constructor(e){this.uid=e,this.listeners=[],this.owners=[],this.types=new Map,this.attributes=[],this.previousSize=0}addListener(e,t){let n=this.listeners.push(e)-1;return t&&(this.owners[n]=t),n}attribute(e){let t=this.types.get(e);return t===void 0&&(t=this.types.size,this.types.set(e,t),this.attributes.push(g(t,this.uid))),this.attributes[t]}reset(){this.listeners=[],this.owners=[],this.previousSize=this.types.size}hasPendingTypes(){return this.types.size>this.previousSize}};function It(e,t){he(t,e),e.remove()}var Lt=(e,n,r)=>{try{return typeof e==`function`?e.call(n,n):e}catch(e){if(r&&!e._rasti){let r;r=t(`Error in ${n.constructor.name}#${n.uid} expression`);let i=Error(r,{cause:e});throw i._rasti=!0,i}throw e}},Rt=(e,n)=>{throw Error(t(n))},zt=e=>!!(e&&e.prototype instanceof x),Bt=new l;Object.freeze(Bt);var Vt=new Set([`key`,`state`,`onCreate`,`onChange`,`onHydrate`,`onBeforeRecycle`,`onRecycle`,`onBeforeUpdate`,`onUpdate`]),Ht=e=>{let t={};for(let n in e)!Vt.has(n)&&!d.has(n)&&(t[n]=e[n]);return t},Ut=[``,``];function Wt(){return i(this.component.attributes,this.component)}var Gt=class{constructor(e){this.component=e,this.elementId=0,this.markerId=0,this.rootAttributes=e.attributes?Wt:null}evaluate(e,t){return Lt(e,this.component,t)}registerListener(e,t,n){let{eventsManager:r}=this.component,i=r.attribute(t);return e?{attribute:i,index:r.addListener(e,n===this?void 0:n.component)}:{attribute:i,index:null}}nextElementId(){return`${this.component.uid}-${++this.elementId}`}nextMarkerId(){return`${this.component.uid}-${++this.markerId}`}addChild(e){return this.component.addChild(e)}isChild(e){return e instanceof x}childElementId(e){return e.rootPartial.rootElementId()}sanitize(e){return x.sanitize(e)}moveChild(e,t){return e.recycle(t)}hydrateChild(e,t){return e.hydrate(t)}reuseChild(e,t){let n=t instanceof x;this.component.propsQueue.push([e,n?t.props:Ht(t)]),n&&t.destroy()}},Kt=(e,t)=>{let n=`[${h}="${e.rootPartial.rootElementId()}"]`;return t.querySelector(n)||t},x=class e extends f{constructor(e={}){super(...arguments),this.props={};for(let t in e)Vt.has(t)?u(this,t,e[t]):d.has(t)||(this.props[t]=e[t]);this.options=e,this.onChange=this.onChange.bind(this),this.onCreate.apply(this,arguments)}events(){let e={};return this.eventsManager.types.forEach((t,r)=>{let i=this.eventsManager.attributes[t],a=function(e,t,r){let a=r.getAttribute(i);if(a){let t=parseInt(a,10),i=this.eventsManager.owners[t]||this,o=this.eventsManager.listeners[t];typeof o==`string`&&(o=i[o]),n(o),o.call(i,e,i,r)}};e[`${r} [${i}]`]=a,e[r]=a}),e}createProps(e){return new l(e)}provide(){return null}inject(e){for(let t=this.parent;t;t=t.parent)if(t.contexts&&e in t.contexts){let n=t.contexts[e];return this.injected||=[],this.injected.includes(n)||(this.injected.push(n),this.hydrated&&this.subscribe(n)),n}return Bt}updateContexts(){let e=this.provide();if(!e)return;this.contexts||=Object.create(null);let t=Reflect.ownKeys(e);for(let n=0;n<t.length;n++){let r=this.contexts[t[n]];r?r.set(e[t[n]]):this.contexts[t[n]]=new l(e[t[n]])}}ensureElement(){}ensureEngine(){this.eventsManager||(this.props=this.createProps(this.props),this.eventsManager=new Ft(this.uid),this.propsQueue=[],this.adapter=new Gt(this),this.partial=this.partial.bind(this),`html`in this||(this.html=this.partial),this.inject=this.inject.bind(this),this.rootPartial=this.buildRootPartial(),this.rootPartial.isRoot=!0)}buildRootPartial(){let t=Lt(this.template,this,`template`);if(t instanceof Pt&&t.owner===this.adapter)return t;if(t instanceof Pt||t instanceof e)return this.partial(Ut,t);Rt(!1,`Invalid template in ${this.constructor.name}#${this.uid}`)}subscribe(e,t=`change`,n=this.onChange){return e.on&&this.listenTo(e,t,n),this}hydrate(e){this._rendering=!0;try{if(this.model&&this.subscribe(this.model),this.state&&this.subscribe(this.state),this.subscribe(this.props),this.injected)for(let e=0;e<this.injected.length;e++)this.subscribe(this.injected[e]);this.rootPartial.hydrate(e),this.el=this.rootPartial.rootElement(),this.hydrated=!0,this.delegateEvents()}finally{this._rendering=!1}return this.onHydrate.call(this),this.renderIfRequested(),this}recycle(e){return this.onBeforeRecycle.call(this),e&&It(e,this.el),this}updateProps(e){return this.props.set(e),this.onRecycle.call(this),this}partial(e,...t){return new(Pt.create(e,t,zt))(t,this.adapter)}template(){let e=i(this.tag,this)||`div`;return Xe(e)?this.partial`<${e} />`:this.partial`<${e}>${({props:e})=>e.renderChildren&&e.renderChildren()}</${e}>`}toString(){return this.ensureEngine(),this.updateContexts(),this.destroyChildren(),this.eventsManager.reset(),this.rootPartial.toString()}render(){return this.destroyed?this:this._rendering?(this._renderRequested=!0,this):this.hydrated?this.renderUpdate():this.renderInitial()}renderIfRequested(){this._renderRequested&&(this._renderRequested=!1,this.render())}renderInitial(e,t){let n=this.toString(),r,a;r=this.el?this.el=i(this.el,this):t?Kt(this,e):a=ue(n,e);let o=new ie(r);return a&&e&&e.append(a),this.hydrate(o)}renderUpdate(){this.onBeforeUpdate.call(this),this._rendering=!0;let e=this.children,{listeners:t,owners:n}=this.eventsManager;try{this.updateContexts(),this.eventsManager.reset(),this.children=[],this.propsQueue=[];let t=this.buildRootPartial();if(t.constructor!==this.rootPartial.constructor&&Rt(!1,`Root template changed in ${this.constructor.name}#${this.uid}`),this.rootPartial.update(t.expressions),this.rootPartial.isTransparent()){let e=this.rootPartial.rootElement(),t=this.el;for(let n=this;n&&n.el===t&&e!==t;n=n.parent)n.undelegateEvents(),n.el=e,n.delegateEvents()}if(e.length){let t=new Set(this.children);for(let n=0;n<e.length;n++)t.has(e[n])||e[n].destroy()}let{propsQueue:n}=this;for(let e=0;e<n.length;e++)n[e][0].updateProps(n[e][1]);this.eventsManager.hasPendingTypes()&&this.delegateEvents()}catch(r){this.eventsManager.listeners=t,this.eventsManager.owners=n;let i=new Set(this.children);for(let t=0;t<e.length;t++)i.has(e[t])||this.children.push(e[t]);throw r}finally{this._rendering=!1}return this.onUpdate.call(this),this.renderIfRequested(),this}onCreate(){}onChange(){this.render()}onHydrate(){}onBeforeRecycle(){}onRecycle(){}onBeforeUpdate(){}onUpdate(){}onDestroy(){}static markAsSafeHTML(e){return new p(e)}static extend(e){let t=this;class n extends t{}return Object.assign(n.prototype,typeof e==`function`?e(t.prototype):e),n}static mount(e,t,n){let r=new this(e);return t&&r.renderInitial(t,n),r}static create(e,...t){let n=typeof e==`function`?e:function(){return this.partial(e,...t)};return this.extend({template:n})}},qt=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Jt=e=>e.replace(/([A-Z])/g,e=>`-${e[0].toLowerCase()}`),Yt=(e,t)=>typeof e==`function`?e.call(t):e,Xt=(e,t,n)=>Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0}),Zt=/^[^\s"'>/=\u0000-\u001F\u007F-\u009F]+$/,Qt=e=>String(e).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/\u00A0/g,`&nbsp;`),$t=e=>String(e).replace(/<(?=\/style([\s/>]|$))/gi,`\\3c `),en=[`prefix`,`generateUid`,`generateClassName`,`shouldAttachToDOM`,`attributes`,`renderers`],S=class e{constructor(t,n={}){this.preinitialize.apply(this,arguments),this.styles=t,this.classes={},en.forEach(e=>{e in n&&Xt(this,e,n[e])}),this.prefix||Xt(this,`prefix`,this.constructor.prefix),this.renderers||Xt(this,`renderers`,[this.parseStyles,this.renderStyles]),this.uid=this.generateUid();let r=0,i=t=>{Object.keys(t).forEach(n=>{n in this.classes||!qt(t[n])||(n.match(e.classRegex)?this.classes[n]=this.generateClassName(n,++r):n.match(e.atBlockRegex)&&i(t[n]))})};i(t)}preinitialize(){}generateUid(){let e=JSON.stringify(this.styles),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=t*16777619>>>0;return t.toString(36)}generateClassName(e,t){return`${this.prefix[0]}-${this.uid}-${t}`}render(){return Yt(this.renderers,this).reduce((e,t)=>(typeof t==`string`?this[t]:t).call(this,e),this.styles)}renderStyles(t,n=1){return Object.keys(t).reduce((r,i)=>{let a=t[i];if(qt(a)){if(Object.keys(a).length>0){let e=this.renderStyles(a,n+1);r.push(`${i}{${e}}`)}}else if(a!=null){let t=i.match(e.atRuleRegex)?` `:`:`;(Array.isArray(a)?a:[a]).forEach(e=>{e!=null&&r.push(`${i}${t}${e};`)})}return r},[]).join(``)}parseStyles(t,n,r,i){let a=e=>e in this.classes?`.${this.classes[e]}`:e,o=t=>i&&r?`${r} ${t}`:t.match(e.globalPrefixRegex)?`${r?`${r} `:``}${t.replace(e.globalPrefixRegex,``)}`:a(t).replace(e.referenceRegex,(e,t)=>a(t)).replace(e.nestedRegex,r||``);return Object.keys(t).reduce((i,a)=>{let s=t[a];if(qt(s)){if(a.match(e.globalRegex))Object.assign(n||i,this.parseStyles(s,i,r,!0));else if((a.match(e.nestedRegex)||a.match(e.globalPrefixRegex))&&n){let e=o(a);n[e]={},Object.assign(n[e],this.parseStyles(s,n,e))}else{let e=o(a);i[e]={};let t=e.match(/@/)?[]:[i,e];Object.assign(i[e],this.parseStyles(s,...t))}}else s!=null&&(i[a.match(/-/)?a:Jt(a)]=s);return i},{})}getDecoratedAttributes(){let e=Yt(this.attributes,this)||{},t=Object.keys(e).reduce((t,n)=>(e[n]!==void 0&&e[n]!==null&&(t[n]=e[n]),t),{});return t[`data-${this.prefix}-uid`]=this.uid,t}toString(){let e=this.getDecoratedAttributes();return`<style${Object.keys(e).filter(e=>Zt.test(e)).map(t=>` ${t}="${Qt(e[t])}"`).join(``)}>${$t(this.render())}</style>`}shouldAttachToDOM(){if(typeof document>`u`)return!1;let{prefix:e,uid:t}=this;return!document.querySelector(`style[data-${e}-uid="${t}"], link[data-${e}-uids~="${t}"]`)}attach(){let{registry:e}=this.constructor;if(e.some(({uid:e})=>e===this.uid)||e.push(this),this.shouldAttachToDOM()){this.el=document.createElement(`style`);let e=this.getDecoratedAttributes();Object.keys(e).forEach(t=>{this.el.setAttribute(t,e[t])}),this.el.textContent=this.render(),document.head.appendChild(this.el)}return this}destroy(){let{registry:e}=this.constructor,t=e.indexOf(this);return t>-1&&e.splice(t,1),this.el&&=(this.el.parentNode&&this.el.parentNode.removeChild(this.el),null),this}static toString(){return this.registry.join(``)}static toCSS(){return this.registry.map(e=>e.render()).join(``)}static getLinkAttributes(){return this.registry.reduce((e,{prefix:t,uid:n})=>{let r=`data-${t}-uids`;return Zt.test(r)&&(e[r]=e[r]?`${e[r]} ${n}`:n),e},{})}static destroy(){this.registry.slice().forEach(e=>e.destroy())}};S.classRegex=/^\w+$/,S.atRuleRegex=/^@/,S.atBlockRegex=/^@(media|supports|layer|container|scope|starting-style)\b/,S.globalRegex=/^@global$/,S.globalPrefixRegex=/^@global\s+/,S.referenceRegex=/\$(\w+)/g,S.nestedRegex=/&/g,S.prefix=`fun`,S.indent=`    `,S.registry=[],S.debug=!1;var tn=(e,t)=>new S(e,t).attach(),nn=(e,t)=>e&&t?e+` `+t:``+(e||t),rn=e=>{let t=``;for(let n of e){if(!n)continue;let e=typeof n;if(e===`string`||e===`number`)t=nn(t,n);else if(Array.isArray(n))t=nn(t,rn(n));else if(e===`object`)for(let e in n)n[e]&&(t=nn(t,e))}return t},C=(...e)=>rn(e),w=e=>({"@layer rui":e}),T=`@media (prefers-reduced-motion: reduce)`,E=e=>({fontFamily:`var(--rui-typography-${e}-fontFamily)`,fontWeight:`var(--rui-typography-${e}-fontWeight)`,fontSize:`var(--rui-typography-${e}-fontSize)`,lineHeight:`var(--rui-typography-${e}-lineHeight)`}),D=e=>({outline:`2px solid ${e}`,outlineOffset:`2px`}),O=e=>`var(--rui-c-${e})`,k=e=>`var(--rui-ink, ${O(e)})`,A=(e,t)=>`color-mix(in srgb, ${e} ${Math.round(t*1e3)/10}%, transparent)`,an=(e,t)=>e.reduce((e,n,r)=>(Object.assign(e,t(n,r)),e),{}),on=(e,t=`xs`,n=`xl`)=>{let r=[`xxs`,`xs`,`sm`,`md`,`lg`,`xl`,`xxl`,`xxxl`,`xxxxl`];return an(r.slice(r.indexOf(t),r.indexOf(n)+1),e)},sn={sm:640,md:768,lg:1024,xl:1280,xxl:1536},cn=e=>`(min-width: ${sn[e]}px)`,ln=e=>`@media ${cn(e)}`,un=e=>an([`primary`,`secondary`,`neutral`,`error`,`warning`,`success`],e),j=tn,dn=Symbol(`field`),fn=Symbol(`media`),pn=Symbol(`dialog`),mn=Symbol(`aside`),hn=Symbol(`buttonGroup`),gn=Symbol(`table`),M=(e,t,n,r=n)=>e[n]!==void 0&&e[n]!==null?e[n]:t[r],{classes:_n}=j(w({root:{display:`inline-flex`,alignItems:`center`,justifyContent:`space-evenly`,gap:`var(--rui-spacing-xs)`,boxSizing:`border-box`,cursor:`pointer`,borderRadius:`var(--rui-borderRadius-sm)`,padding:`var(--rui-spacing-sm)`,maxHeight:`100%`,fontFamily:`var(--rui-typography-button-fontFamily)`,fontWeight:`var(--rui-typography-button-fontWeight)`,fontSize:`var(--rui-typography-button-fontSize)`,lineHeight:`var(--rui-typography-button-lineHeight)`,textTransform:`var(--rui-typography-button-textTransform)`,textDecoration:`var(--rui-typography-button-textDecoration)`,transition:`background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)`,"&:where([data-disabled])":{cursor:`not-allowed`},'& > [data-slot^="icon-"]':{display:`inline-flex`},'&:where([data-size="sm"])':{fontSize:`var(--rui-fontSize-xs)`},'&:where([data-size="lg"])':{fontSize:`var(--rui-fontSize-xl)`},'&:where([data-shape="pill"])':{borderRadius:`var(--rui-borderRadius-full)`},'&:where([data-shape="circle"])':{borderRadius:`50%`,aspectRatio:`1 / 1`,maxHeight:`none`,padding:`var(--rui-spacing-xs)`,minWidth:`var(--rui-spacing-xxxxl)`,minHeight:`var(--rui-spacing-xxxxl)`,justifyContent:`center`},'&:where([data-shape="circle"]):where([data-size="sm"])':{padding:`var(--rui-spacing-xxs)`,minWidth:`var(--rui-spacing-xxl)`,minHeight:`var(--rui-spacing-xxl)`},'&:where([data-shape="circle"]):where([data-size="lg"])':{padding:`var(--rui-spacing-sm)`,minWidth:`calc(var(--rui-spacing-xxxxl) + var(--rui-spacing-sm))`,minHeight:`calc(var(--rui-spacing-xxxxl) + var(--rui-spacing-sm))`},'&:where([data-variant="solid"])':{border:`1px solid ${O(`main`)}`,color:A(O(`contrastMain`),.95),backgroundColor:O(`main`),"&:hover":{color:A(O(`contrastDark`),.95),backgroundColor:O(`dark`),borderColor:O(`dark`)},"&:where(:not([data-disabled])):active":{backgroundColor:O(`dark`),borderColor:O(`dark`),color:A(O(`contrastDark`),.95),boxShadow:`inset 0 1px 2px rgb(0 0 0 / 0.1)`,transform:`translateY(0.5px)`},"&:where([data-disabled])":{color:A(O(`contrastMain`),.6),backgroundColor:O(`light`),borderColor:O(`light`),boxShadow:`none`,transform:`none`,"&:hover":{color:A(O(`contrastMain`),.6),backgroundColor:O(`light`),borderColor:O(`light`)},"&:active":{color:A(O(`contrastMain`),.6),backgroundColor:O(`light`),borderColor:O(`light`),boxShadow:`none`,transform:`none`}}},'&:where([data-variant="outlined"])':{border:`1px solid ${k(`main`)}`,color:k(`foregroundMain`),backgroundColor:`transparent`,"&:hover":{backgroundColor:A(k(`light`),.14)},"&:where(:not([data-disabled])):active":{backgroundColor:A(k(`main`),.12),transform:`translateY(0.5px)`},"&:where([data-disabled])":{color:A(k(`foregroundLevel3`),.6),borderColor:A(k(`light`),.6),transform:`none`,"&:hover":{color:A(k(`foregroundLevel3`),.6),backgroundColor:`transparent`},"&:active":{transform:`none`,backgroundColor:`transparent`}}},'&:where([data-variant="plain"])':{border:`none`,background:`transparent`,color:k(`foregroundMain`),"&:hover":{color:k(`foregroundDark`),backgroundColor:A(k(`main`),.05)},"&:where(:not([data-disabled])):active":{color:k(`foregroundDark`),backgroundColor:A(k(`main`),.07),transform:`translateY(0.5px)`},"&:where([data-disabled])":{color:A(k(`foregroundLight`),.6),transform:`none`,"&:hover":{color:A(k(`foregroundLight`),.6),backgroundColor:`transparent`},"&:active":{backgroundColor:`transparent`,transform:`none`}}},'&:where([data-variant="soft"])':{"--rui-ink":`initial`,border:`1px solid transparent`,color:O(`foregroundMain`),backgroundColor:O(`backgroundLevel3`),"&:hover":{backgroundColor:O(`foregroundSoftLevel3`)},"&:where(:not([data-disabled])):active":{color:O(`foregroundLevel1`),backgroundColor:O(`foregroundSoftLevel2`),transform:`translateY(0.5px)`},"&:where([data-disabled])":{color:O(`foregroundSoftLevel2`),backgroundColor:O(`backgroundLevel3`),transform:`none`,"&:hover":{backgroundColor:O(`backgroundLevel3`)},"&:active":{transform:`none`}}},'&:where([data-variant="solid"]):where(:not([data-disabled])):focus-visible':D(A(O(`contrastMain`),.95)),'&:where([data-variant="outlined"], [data-variant="plain"], [data-variant="soft"]):where(:not([data-disabled])):focus-visible':D(k(`main`)),"&:where([data-current])":{fontWeight:`var(--rui-fontWeight-xl)`},'&:where([data-variant="outlined"][data-current])':{border:`1px solid ${k(`main`)}`,backgroundColor:A(k(`main`),.05),color:k(`foregroundDark`)},'&:where([data-variant="outlined"][data-current]):hover':{backgroundColor:A(k(`main`),.08),border:`1px solid ${k(`main`)}`,color:k(`foregroundDark`)},'&:where([data-variant="plain"][data-current])':{backgroundColor:A(k(`main`),.03),color:k(`foregroundDark`)},'&:where([data-variant="plain"][data-current]):hover':{backgroundColor:A(k(`main`),.05),color:k(`foregroundDark`)},'&:where([data-variant="soft"][data-current]:not([data-disabled]))':{color:O(`foregroundLevel1`),backgroundColor:O(`foregroundSoftLevel2`)},'&:where([data-variant="soft"][data-current]:not([data-disabled])):hover':{backgroundColor:O(`foregroundSoftLevel2`)},'&:where([data-variant="solid"][data-current])':{color:A(O(`contrastMain`),.98),backgroundColor:O(`dark`),border:`1px solid ${O(`dark`)}`,boxShadow:`none`},'&:where([data-variant="solid"][data-current]):hover':{color:A(O(`contrastDark`),.95),backgroundColor:O(`dark`),borderColor:O(`dark`)}},[T]:{root:{transition:`none`,"&:active":{transform:`none`}}}})),vn=class extends x{getDataAttributes(){let{props:e}=this,t=this.inject(hn);return{"data-rui":this.rui,"data-variant":M(e,t,`variant`)||`solid`,"data-color":M(e,t,`color`)||`neutral`,"data-size":M(e,t,`size`)||`md`,"data-shape":e.shape===`circle`||e.shape===`pill`?e.shape:!1,"data-disabled":!!e.disabled,"data-current":!!e.current}}handleClick(e){this.props.disabled?e.preventDefault():this.props.handleClick&&this.props.handleClick(e)}renderContent(){let{props:e}=this;return e.renderChildren?e.renderChildren():this.html`
            ${e.renderLeftIcon?this.html`<span data-slot="icon-left">${e.renderLeftIcon()}</span>`:null}
            <span data-slot="label">${e.label}</span>
            ${e.renderRightIcon?this.html`<span data-slot="icon-right">${e.renderRightIcon()}</span>`:null}
        `}},N=class extends vn{rui=`button`;template(){let{props:e}=this;return this.html`
            <button
                class="${C(_n.root,e.className)}"
                ${this.getDataAttributes()}
                id="${e.id}"
                type="${e.type||`button`}"
                disabled="${!!e.disabled}"
                aria-pressed="${typeof e.current==`boolean`&&String(e.current)}"
                aria-label="${e.ariaLabel}"
                aria-expanded="${typeof e.ariaExpanded==`boolean`&&String(e.ariaExpanded)}"
                aria-controls="${e.ariaControls}"
                aria-haspopup="${e.ariaHaspopup}"
                title="${e.title}"
                onClick=${e=>this.handleClick(e)}
            >
                ${this.renderContent()}
            </button>
        `}},yn=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
        </svg>
    `}),{classes:bn}=j(w({root:{borderRadius:`var(--rui-borderRadius-md)`,padding:`var(--rui-spacing-md)`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel2)`,fontFamily:`var(--rui-fontFamily-body)`,fontSize:`var(--rui-typography-bodyMd-fontSize)`,lineHeight:`var(--rui-typography-bodyMd-lineHeight)`,"--rui-ink":`initial`,"&:where([data-color])":{color:O(`foregroundMain`)},'&:where([data-variant="outlined"])':{border:`1px solid ${A(O(`level1`),.4)}`},'&:where([data-variant="solid"])':{backgroundColor:O(`main`),color:O(`contrastMain`),"--rui-ink":O(`contrastMain`)},...on(e=>({[`&:where([data-shadow="${e}"])`]:{boxShadow:`var(--rui-shadow-${e})`}})),'&:where([data-interactive][data-variant="solid"]):focus-visible':D(A(O(`contrastMain`),.95)),'&:where([data-interactive][data-variant="outlined"]):focus-visible':D(O(`main`)),'&:where([data-interactive][data-variant="plain"]):focus-visible':D(O(`main`))}})),{classes:P}=j(w({'@global html:has([data-rui="dialog"]:modal)':{overflow:`hidden`},root:{padding:0,border:`none`,borderRadius:`var(--rui-borderRadius-md)`,background:`none`,color:`inherit`,maxWidth:`none`,maxHeight:`none`,overflow:`visible`,transition:`opacity 0.2s ease, scale 0.2s ease`,"&::backdrop":{backgroundColor:A(`var(--rui-palette-neutral-level3)`,.2),backdropFilter:`blur(5px)`,transition:`opacity 0.2s ease`},"&:where([data-top])":{marginBlockStart:`var(--rui-spacing-md)`},"&:where([data-bottom])":{marginBlockEnd:`var(--rui-spacing-md)`},"&:where([data-left])":{marginInlineStart:`var(--rui-spacing-md)`},"&:where([data-right])":{marginInlineEnd:`var(--rui-spacing-md)`},"&:focus-visible":D(A(`var(--rui-palette-neutral-level2)`,.75))},"@starting-style":{root:{opacity:0,scale:.95},"$root::backdrop":{opacity:0}},dialog:{position:`relative`,display:`flex`,flexDirection:`column`,maxHeight:`calc(var(--rui-viewport-height) * 0.9)`,maxWidth:`calc(var(--rui-viewport-width) * 0.9)`,width:`auto`,minWidth:`250px`,padding:`var(--rui-spacing-sm)`},header:{position:`relative`,display:`flex`,justifyContent:`center`,alignItems:`center`,minHeight:`var(--rui-spacing-xxxl)`,"& :where(button)":{position:`absolute`,top:0,insetInlineEnd:0,margin:0,padding:0,borderRadius:`50%`}},title:{fontSize:`var(--rui-fontSize-md)`,fontWeight:`var(--rui-fontWeight-md)`,textAlign:`center`,padding:0,margin:`var(--rui-spacing-xs)`},content:{flex:1,overflowY:`auto`,overflowX:`hidden`,padding:`var(--rui-spacing-md)`,minHeight:0,"&:focus-visible":D(A(`var(--rui-palette-neutral-level2)`,.75))},footer:{display:`flex`,justifyContent:`space-evenly`,paddingTop:`var(--rui-spacing-md)`,flexShrink:0},[T]:{root:{transition:`none`},"$root::backdrop":{transition:`none`}}})),xn=class extends x{template(){return this.html`
            <div class="${C(P.header,this.props.className)}" data-rui="dialog-header">
                ${this.renderContent()}
            </div>
        `}renderContent(){let{props:e}=this;if(e.renderChildren)return e.renderChildren();let t=this.inject(pn),n=M(e,t,`handleClose`);return this.html`
            ${e.title?this.html`
                <h2 class="${P.title}" data-slot="title" id="${M(e,t,`titleId`)}">${e.title}</h2>
            `:null}
            ${n&&e.closeButton?this.html`
                <${N}
                    handleClick=${n}
                    color="neutral"
                    variant="outlined"
                    size="sm"
                    ariaLabel="${e.closeButtonLabel||`Close`}"
                    title="${e.closeButtonLabel||`Close`}"
                >
                    <${yn} />
                </${N}>
            `:null}
        `}},Sn=x.create`
    <div class="${({props:e})=>C(P.content,e.className)}" data-rui="dialog-content" tabindex="0">
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
    </div>
`,Cn=x.create`
    <div class="${({props:e})=>C(P.footer,e.className)}" data-rui="dialog-footer">
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
    </div>
`,F=class extends x{provide(){return{[pn]:{titleId:this.getTitleId(),handleClose:this.props.handleClose||null}}}template(){let{props:e}=this;return this.html`
            <dialog
                class="${C(P.root,e.className)}"
                data-rui="dialog"
                data-top="${!!e.top}"
                data-bottom="${!!e.bottom}"
                data-left="${!!e.left}"
                data-right="${!!e.right}"
                aria-labelledby="${e.labelledBy||!e.ariaLabel&&this.getTitleId()}"
                aria-label="${e.ariaLabel}"
                tabindex="-1"
                onClick=${e=>this.handleBackdropClick(e)}
            >
                <div
                    class="${C(bn.root,P.dialog)}"
                    data-slot="dialog"
                    data-variant="${e.variant||`outlined`}"
                    data-color="${e.color||`neutral`}"
                    data-shadow="${e.shadow}"
                >
                    ${e.renderChildren?e.renderChildren():null}
                </div>
            </dialog>
        `}getTitleId(){return this.props.labelledBy||`rui-dialog-${this.uid}-title`}handleBackdropClick(e){this.props.handleClose&&e.target===this.el&&this.props.handleClose()}onHydrate(){let e=this.el,t=document.activeElement,n=e=>{e.preventDefault(),this.props.handleClose&&this.props.handleClose()},r=()=>{this.destroyed||e.showModal()};e.addEventListener(`cancel`,n),e.addEventListener(`close`,r),e.showModal(),this.destroyQueue.push(()=>{e.removeEventListener(`cancel`,n),e.removeEventListener(`close`,r),e.open&&e.close(),t&&t.isConnected&&t.focus()})}};F.Header=xn,F.Content=Sn,F.Footer=Cn;var wn=e=>typeof matchMedia==`function`?matchMedia(e):null,Tn=class extends l{static queries=Object.fromEntries(Object.keys(sn).map(e=>[e,cn(e)]));get defaults(){return Object.fromEntries(this.matchQueries().map(([e,t])=>[e,!!t&&t.matches]))}listen(){let e=this.matchQueries().filter(([,e])=>e),t=e.map(([e,t])=>[t,t=>this.set(e,t.matches)]);return this.set(Object.fromEntries(e.map(([e,t])=>[e,t.matches]))),t.forEach(([e,t])=>e.addEventListener(`change`,t)),()=>t.forEach(([e,t])=>e.removeEventListener(`change`,t))}matchQueries(){return Object.entries(this.constructor.queries).map(([e,t])=>[e,wn(t)])}},En=class extends x{onCreate(){this.model||=new Tn}onHydrate(){this.destroyQueue.push(this.model.listen())}provide(){return{[fn]:this.model.toJSON()}}template(){return this.props.renderChildren()}},Dn=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.PathError=e.TokenData=void 0,e.compile=l,e.match=f;var t=`/`,n=e=>e,r=/^[$_\p{ID_Start}]$/u,i=/^[$\u200c\u200d\p{ID_Continue}]$/u;function a(e){return e.replace(/[.+*?^${}()[\]|/\\]/g,`\\$&`)}var o=class{constructor(e,t){this.tokens=e,this.originalPath=t}};e.TokenData=o;var s=class extends TypeError{constructor(e,t){let n=e;t&&(n+=`: ${t}`),n+=`; visit https://git.new/pathToRegexpError for info`,super(n),this.originalPath=t}};e.PathError=s;function c(e,t={}){let{encodePath:a=n}=t,c=[...e],l=0;function u(t){let n=[],o=``;function d(){o&&=(n.push({type:`text`,value:a(o)}),``)}for(;l<c.length;){let a=c[l++];if(a===t)return d(),n;if(a===`\\`){if(l===c.length)throw new s(`Unexpected end after \\ at index ${l}`,e);o+=c[l++]}else if(a===`:`||a===`*`){let t=a===`:`?`param`:`wildcard`,o=``;if(r.test(c[l]))do o+=c[l++];while(i.test(c[l]));else if(c[l]===`"`){let t=l;for(;l<c.length;){if(c[++l]===`"`){l++,t=0;break}c[l]===`\\`&&l++,o+=c[l]}if(t)throw new s(`Unterminated quote at index ${t}`,e)}if(!o)throw new s(`Missing parameter name at index ${l}`,e);d(),n.push({type:t,name:o})}else if(a===`{`)d(),n.push({type:`group`,tokens:u(`}`)});else{if(a===`}`||a===`(`||a===`)`||a===`[`||a===`]`||a===`+`||a===`?`||a===`!`)throw new s(`Unexpected ${a} at index ${l-1}`,e);o+=a}}if(t)throw new s(`Unexpected end at index ${l}, expected ${t}`,e);return d(),n}return new o(u(``),e)}function l(e,n={}){let{encode:r=encodeURIComponent,delimiter:i=t}=n,a=u((typeof e==`object`?e:c(e,n)).tokens,i,r);return function(e={}){let t=[],n=a(e,t);if(t.length)throw TypeError(`Missing parameters: ${t.join(`, `)}`);return n}}function u(e,t,n){let r=e.map(e=>d(e,t,n));return(e,t)=>{let n=``;for(let i of r)n+=i(e,t);return n}}function d(e,t,r){if(e.type===`text`)return()=>e.value;if(e.type===`group`){let n=u(e.tokens,t,r);return(e,t)=>{let r=t.length,i=n(e,t);return t.length===r?i:(t.length=r,``)}}let i=r||n;return e.type===`wildcard`&&r!==!1?(n,r)=>{let a=n[e.name];if(a==null)return r.push(e.name),``;if(!Array.isArray(a)||a.length===0)throw TypeError(`Expected "${e.name}" to be a non-empty array`);let o=``;for(let n=0;n<a.length;n++){if(typeof a[n]!=`string`)throw TypeError(`Expected "${e.name}/${n}" to be a string`);n>0&&(o+=t),o+=i(a[n])}return o}:(t,n)=>{let r=t[e.name];if(r==null)return n.push(e.name),``;if(typeof r!=`string`)throw TypeError(`Expected "${e.name}" to be a string`);return i(r)}}function f(e,r={}){let{decode:i=decodeURIComponent,delimiter:a=t}=r,{regexp:o,keys:s}=p(e,r),c=s.map(e=>i===!1?n:e.type===`param`?i:e=>e.split(a).map(i));return function(e){let t=o.exec(e);if(!t)return!1;let n=t[0],r=Object.create(null);for(let e=1;e<t.length;e++){if(t[e]===void 0)continue;let n=s[e-1],i=c[e-1];r[n.name]=i(t[e])}return{path:n,params:r}}}function p(e,n={}){let{delimiter:r=t,end:i=!0,sensitive:o=!1,trailing:l=!0}=n,u=[],d=``,f=0;function p(e){if(Array.isArray(e)){for(let t of e)p(t);return}let t=typeof e==`object`?e:c(e,n);m(t.tokens,0,[],e=>{if(f>=256)throw new s(`Too many path combinations`,t.originalPath);f>0&&(d+=`|`),d+=h(e,r,u,t.originalPath),f++})}p(e);let g=`^(?:${d})`;return l&&(g+=`(?:`+a(r)+`$)?`),g+=i?`$`:`(?=`+a(r)+`|$)`,{regexp:new RegExp(g,o?``:`i`),keys:u}}function m(e,t,n,r){for(;t<e.length;){let i=e[t++];if(i.type===`group`){let a=n.length;m(i.tokens,0,n,n=>m(e,t,n,r)),n.length=a}else n.push(i)}r(n)}function h(e,t,n,r){let i=``,o=``,c=``,l=0,u=0,d=0;function f(n,r){for(;n<e.length;){let i=e[n++];if(i.type===r)return!0;if(i.type===`text`&&i.value.includes(t))break}return!1}function p(t){let n=``;for(;t<e.length;){let r=e[t++];if(r.type!==`text`)break;n+=r.value}return n}for(;d<e.length;){let m=e[d++];if(m.type===`text`)i+=a(m.value),o+=m.value,l===2&&(c+=m.value),m.value.includes(t)&&(u=0);else if(m.type===`param`||m.type===`wildcard`){if(l&&!o)throw new s(`Missing text before "${m.name}" ${m.type}`,r);m.type===`param`?(i+=u&2?`(${g(t,o)}+)`:f(d,`wildcard`)?`(${g(t,p(d))}+)`:u&1?`(${g(t,o)}+|${a(o)})`:`(${g(t,``)}+)`,u|=l=1):(i+=u&2?`(${g(o,``)}+)`:c?`(${g(c,``)}+|${g(t,``)}+)`:`([^]+)`,c=``,u|=l=2),n.push(m),o=``}else throw TypeError(`Unknown token type: ${m.type}`)}return i}function g(e,t){return t.length>e.length?g(t,e):(e===t&&(t=``),t.length>1?`(?:(?!${a(e)}|${a(t)})[^])`:e.length>1?`(?:(?!${a(e)})[^${a(t)}])`:`[^${a(e+t)}]`)}}))();function On(e,t={}){let{baseUrl:n=``}=t,r=new Map,i=null,a=null,o=e=>{if(!n||!e.startsWith(n))return e;let t=e.slice(n.length);return t===``||t.startsWith(`/`)?t:e},s=e=>{let[t,n]=e.split(`#`)[0].split(`?`);return{pathname:o(t)||`/`,query:n}},c=e=>{let t=r.get(e);return t||(t=(0,Dn.match)(e,{decode:decodeURIComponent}),r.set(e,t)),t},l=(e,t)=>c(t)(e),u=t=>{let{pathname:n,query:r}=s(t);for(let t of e){let e=l(n,t.path);if(e)return{route:t,location:{path:t.path,params:e.params,query:Object.fromEntries(new URLSearchParams(r).entries()),test:e=>!!l(s(e).pathname,t.path)}}}return null},d=e=>{let t=e.split(`#`)[1],n=t;if(t)try{n=decodeURIComponent(t)}catch{}let r=n?document.getElementById(n):null;r?r.scrollIntoView({behavior:`instant`}):window.scrollTo({top:0,behavior:`instant`})},f=(e,t,n)=>{let{addToHistory:r=!0,replaceHistory:o=!1,resetScroll:s=!0}=t,c=u(e);if(!c){console.error(`No route matched:`,e);return}i?.abort();let{signal:l}=i=new AbortController;a=e.split(`#`)[0],r&&typeof window<`u`&&window.history[o?`replaceState`:`pushState`]({},``,e);let f=()=>{r&&s&&!l.aborted&&typeof window<`u`&&d(e)},p=c.route.action(c.location,{signal:l});return!p||typeof p.then!=`function`?(f(),p):Promise.resolve(p).then(e=>(f(),e),e=>{if(!l.aborted){if(n)return n(e);throw e}})};return{navigate:(e,t={})=>f(e,t),createUrl:(e,t={},r={})=>{let i=(0,Dn.compile)(e,{encode:encodeURIComponent})(t),a=new URLSearchParams(r).toString();return`${n}${a?`${i}?${a}`:i}`},delegateNavigation:e=>{let t=e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.target,n=typeof t?.closest==`function`?t.closest(`a[data-router]`):null;if(!n)return;let r=n.getAttribute(`target`),i=n.getAttribute(`rel`);if(n.hasAttribute(`download`)||r&&r!==`_self`||i&&i.split(/\s+/).includes(`external`))return;let o=typeof n.href==`string`?n.href:n.getAttribute(`href`);if(o===null)return;let s=new URL(o,window.location.href);if(s.origin!==window.location.origin)return;let c=s.pathname+s.search;s.hash&&c===a||(e.preventDefault(),f(c+s.hash,{},()=>window.location.replace(s.href)))};return e.addEventListener(`click`,t),()=>{e.removeEventListener(`click`,t)}},bindHistory:()=>{if(typeof window>`u`)return()=>{};let e=()=>{let e=window.location.pathname+window.location.search;e!==a&&f(e,{addToHistory:!1},()=>window.location.reload())};return window.addEventListener(`popstate`,e),()=>{window.removeEventListener(`popstate`,e)}}}}var kn=`/docs/:page/`,An=`/docs/`,jn=`/api/`,I=e=>`/docs/${e}/`,Mn=e=>`/docs/${e}.md`,L=e=>!(!e||e.params.notFound||e.path!==`/docs/:page/`),R=e=>L(e)?e.params.page:null,Nn=(e,t)=>e?.find(e=>e.slug===t)||null,{classes:Pn}=j(w({root:{margin:0,...Object.fromEntries([`h1`,`h2`,`h3`,`h4`,`titleLg`,`titleMd`,`titleSm`,`bodyLg`,`bodyMd`,`bodySm`,`caption`].map(e=>[`&:where([data-level="${e}"])`,E(e)]))}})),Fn={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,titleLg:`h2`,titleMd:`h2`,titleSm:`h2`},In=({tag:e,props:t})=>e||Fn[t.level]||`p`,z=x.create`
    <${In}
        class="${({props:e})=>C(Pn.root,e.className)}"
        data-rui="text"
        data-level="${({props:e})=>e.level||`bodyMd`}"
    >
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
    </${In}>
`,Ln=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z"/>
        </svg>
    `}),{classes:Rn}=j({root:{display:`flex`,justifyContent:`center`,alignItems:`center`,flexDirection:`column`,gap:`var(--rui-spacing-md)`,padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,minHeight:`var(--rui-viewport-height)`},iconContainer:{display:`flex`,justifyContent:`center`,alignItems:`center`,width:`140px`,height:`140px`,borderRadius:`50%`,backgroundColor:`var(--rui-palette-neutral-main)`,color:`var(--rui-palette-warning-main)`}}),zn=x.create`
    <div class="${Rn.root}">
        <div class="${Rn.iconContainer}">
            <${Ln} width="120" height="120" />
        </div>
        <${z} level="h1">
            404
        </${z}>
        <${z} level="h3" tag="h2">
            Page Not Found
        </${z}>
        <${z} level="bodyMd">
            The page you are looking for does not exist.
        </${z}>
    </div>
`,{classes:Bn}=j({"@global":{html:{scrollBehavior:`smooth`},body:{margin:0,backgroundColor:`var(--rui-palette-neutral-backgroundLevel1)`,fontFamily:`var(--rui-fontFamily-body)`},"code, pre, kbd, samp":{fontVariantLigatures:`none`},"a.anchor, h2":{scrollMarginTop:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-xs))`}},root:{}}),Vn=e=>{let t=document.head.querySelector(`link[rel="alternate"][type="text/markdown"]`);e?(t||(t=document.createElement(`link`),t.rel=`alternate`,t.type=`text/markdown`,document.head.appendChild(t)),t.setAttribute(`href`,e)):t?.remove()},Hn=e=>{let{title:t,alternateName:n,tagline:r,description:i,siteUrl:a,githubUrl:o,npmUrl:s,version:c,AppBar:u,AppBarMenuContent:d,Cover:f,Description:p,Features:m,Readme:h,AboutSite:g,Docs:ee,docsPages:_,Footer:te}=e,ne=_[0],re=Nn(_,`api`)??ne,ie=e=>{let t=L(e)&&Nn(_,R(e));return t?[t.Content]:[]},ae=e=>{let l={"@type":`Person`,name:`Alberto Masuelli`,alternateName:`8tentaculos`,url:`https://github.com/8tentaculos`},u={siteName:t,type:`website`,image:`${a}/social-preview.png`,imageAlt:`${t} logo`},d={...u,title:`Not Found – ${t}`,description:i,url:null,markdownPath:null,structuredData:null};if(e.params.notFound)return d;if(L(e)){let n=Nn(_,R(e));if(!n)return d;let r=a+I(n.slug),s=n.description||i;return{...u,title:`${n.title} – ${t}`,description:s,type:`article`,modifiedTime:n.modified,url:r,markdownPath:Mn(n.slug),structuredData:{"@context":`https://schema.org`,"@graph":[{"@type":`TechArticle`,headline:n.title,description:s,url:r,image:u.image,dateModified:n.modified,inLanguage:`en`,author:l,about:{"@type":`SoftwareSourceCode`,name:t,url:`${a}/`,codeRepository:o}},{"@type":`BreadcrumbList`,itemListElement:[{"@type":`ListItem`,position:1,name:t,item:`${a}/`},{"@type":`ListItem`,position:2,name:n.title,item:r}]}]}}}return{...u,title:`${t} – ${r}`,description:i,url:`${a}/`,markdownPath:`/index.md`,structuredData:{"@context":`https://schema.org`,"@graph":[{"@type":`WebSite`,name:t,alternateName:n,url:`${a}/`,inLanguage:`en`},{"@type":`SoftwareSourceCode`,name:t,description:i,url:`${a}/`,image:u.image,codeRepository:o,sameAs:[s],softwareVersion:c,programmingLanguage:`JavaScript`,license:`https://spdx.org/licenses/MIT.html`,author:l}]}}},oe=x.create`
        <div class="${Bn.root}">
            <${u}
                location="${({props:e})=>e.location}"
                handleMenuClick="${({state:e})=>()=>{e.menuOpen=!0}}"
            />

            ${({state:e,props:t,inject:n,html:r})=>e.menuOpen&&d&&!n(fn).sm?r`<${F}
                    ariaLabel="Menu"
                    handleClose=${()=>{e.menuOpen=!1}}
                    shadow="lg"
                >
                    <${F.Header} closeButton closeButtonLabel="Close menu" />
                    <${F.Content}>
                        <${d}
                            location=${t.location}
                            handleClose=${()=>{e.menuOpen=!1}}
                        />
                    </${F.Content}>
                </${F}>`:null}

            ${({props:e,html:n})=>e.location.params.notFound?n`<main><${zn} /></main>`:L(e.location)?Nn(_,R(e.location))?n`<${ee} location=${e.location} />`:n`<main><${zn} /></main>`:n`
                    <main data-pagefind-body data-pagefind-meta="title:${t}">
                        <${f} />
                        ${p?n`<${p} />`:null}
                        <${m} />
                        <${h} />
                        ${g?n`<${g} />`:null}
                    </main>
                `}

            <${te} />
        </div>
    `.extend({onCreate(){this.state=new l({menuOpen:!1})}}),v=x.create(({model:e,html:t})=>t`
        <${En}>
            <${oe} location=${e.location} />
        </${En}>
    `).extend({onHydrate(){let{router:e}=this.props;e&&this.destroyQueue.push(e.delegateNavigation(this.el),e.bindHistory())},getMeta(){return ae(this.model.location)}});return v.route=async e=>{let t=new l({location:null,redirect:null}),n=async(e,{signal:n})=>{if(await Promise.all(ie(e).map(e=>e.load())),!n.aborted&&(t.location=e,typeof document<`u`)){let t=ae(e);document.title=t.title,Vn(t.markdownPath)}},r=e=>{let n=typeof window<`u`?window.location.hash:``;return t.redirect=e,i.navigate(`${e}${n}`,{replaceHistory:!0})},i=On([{path:kn,action:n},{path:An,action:()=>r(I(ne.slug))},{path:jn,action:()=>r(I(re.slug))},{path:`/`,action:n},{path:`*notFound`,action:n}]),a=typeof window<`u`?window.location.pathname+window.location.search:null,o=a!==null&&e!==a;return await i.navigate(e,o?{replaceHistory:!0,resetScroll:!1}:{addToHistory:!1}),{model:t,router:i,lazies:ie(t.location)}},v},{classes:Un}=j(w({section:{display:`flex`,alignItems:`center`,gap:`var(--rui-spacing-sm)`},left:{flex:`0 0 auto`,justifyContent:`flex-start`},center:{flex:`1 1 auto`,justifyContent:`center`},right:{flex:`0 0 auto`,justifyContent:`flex-end`}})),Wn=(e,t)=>{let n=e===`top`?`borderBottom`:`borderTop`;return{root:{position:`sticky`,[e]:0,zIndex:`var(--rui-zIndex-${t}, 1000)`,display:`flex`,alignItems:`center`,minHeight:`56px`,padding:`var(--rui-spacing-sm) var(--rui-spacing-md)`,gap:`var(--rui-spacing-md)`,[n]:`1px solid ${A(`var(--rui-palette-neutral-foregroundSoftLevel3)`,.5)}`,transition:`background-color 0.2s ease, border-color 0.2s ease`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel1)`,'&:where([data-variant="outlined"])':{[`${n}Color`]:O(`foregroundSoftLevel3`)},'&:where([data-variant="solid"])':{backgroundColor:O(`main`),[`${n}Color`]:O(`main`),color:O(`contrastMain`),"--rui-ink":O(`contrastMain`)}},[T]:{root:{transition:`none`}}}},Gn=class extends x{template(){let{props:e}=this;return this.html`
            <div class="${C(Un.section,Un[this.position],e.className)}" data-rui="${this.rui}">
                ${e.renderChildren?e.renderChildren():null}
            </div>
        `}},Kn=Gn.extend({rui:`app-bar-left`,position:`left`}),qn=Gn.extend({rui:`app-bar-center`,position:`center`}),Jn=Gn.extend({rui:`app-bar-right`,position:`right`}),{classes:Yn}=j(w(Wn(`top`,`appBar`))),B=class extends x{template(){let{props:e}=this;return this.html`
            <header
                class="${C(Yn.root,e.className)}"
                data-rui="app-bar"
                data-variant="${e.variant||`outlined`}"
                data-color="${e.color||`neutral`}"
                aria-label="${e.ariaLabel}"
            >
                ${e.renderChildren?e.renderChildren():null}
            </header>
        `}};B.Left=Kn,B.Center=qn,B.Right=Jn;var V=class extends vn{rui=`button-link`;template(){let{props:e}=this;return this.html`
            <a
                class="${C(_n.root,e.className)}"
                ${this.getDataAttributes()}
                id="${e.id}"
                href="${!e.disabled&&e.href}"
                role="${e.disabled?`link`:!1}"
                target="${e.target}"
                rel="${e.target===`_blank`&&`noopener noreferrer`}"
                download="${e.download}"
                aria-disabled="${e.disabled?`true`:!1}"
                aria-current="${e.current?`page`:!1}"
                aria-label="${e.ariaLabel}"
                title="${e.title}"
                onClick=${e=>this.handleClick(e)}
            >
                ${this.renderContent()}
            </a>
        `}},{classes:Xn}=j(w({root:{display:`inline-flex`,alignItems:`center`,gap:`var(--rui-spacing-xxs)`,boxSizing:`border-box`,paddingBlock:`var(--rui-spacing-xxs)`,paddingInline:`var(--rui-spacing-sm)`,border:`1px solid transparent`,borderRadius:`var(--rui-borderRadius-full)`,fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-md)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,whiteSpace:`nowrap`,verticalAlign:`middle`,'& > [data-slot="icon-left"]':{display:`inline-flex`},'&:where([data-size="sm"])':{paddingBlock:0,paddingInline:`var(--rui-spacing-xs)`,fontSize:`var(--rui-fontSize-xs)`},'&:where([data-size="lg"])':{paddingInline:`var(--rui-spacing-md)`,fontSize:`var(--rui-fontSize-md)`},'&:where([data-variant="solid"])':{backgroundColor:O(`main`),color:O(`contrastMain`)},'&:where([data-variant="soft"])':{"--rui-ink":`initial`,backgroundColor:O(`backgroundLevel3`),color:O(`foregroundMain`)},'&:where([data-variant="outlined"])':{borderColor:A(k(`main`),.6),color:k(`foregroundMain`)},'&:where([data-variant="plain"])':{color:k(`foregroundMain`)}}})),Zn=class extends x{template(){let{props:e}=this;return this.html`
            <span
                class="${C(Xn.root,e.className)}"
                data-rui="badge"
                data-variant="${e.variant||`solid`}"
                data-color="${e.color||`neutral`}"
                data-size="${e.size||`md`}"
            >
                ${e.renderLeftIcon?this.html`<span data-slot="icon-left">${e.renderLeftIcon()}</span>`:null}
                ${e.renderChildren?e.renderChildren():this.html`<span data-slot="label">${e.label}</span>`}
            </span>
        `}},{classes:Qn}=j(w({root:{overflow:`visible`,transition:`opacity 0.2s ease`},"@starting-style":{root:{opacity:0}},"@supports (anchor-name: --a)":{root:{"&:where([data-placement])":{inset:`auto`,margin:0,marginBlock:`var(--rui-spacing-xs)`,positionTryFallbacks:`flip-block, flip-inline, flip-block flip-inline`},...Object.fromEntries(Object.entries({"bottom-start":`block-end span-inline-end`,bottom:`block-end`,"bottom-end":`block-end span-inline-start`,"top-start":`block-start span-inline-end`,top:`block-start`,"top-end":`block-start span-inline-start`}).map(([e,t])=>[`&:where([data-placement="${e}"])`,{positionArea:t}]))}},[T]:{root:{transition:`none`}}})),$n=class extends x{getPopoverAttributes({popover:e=`auto`,placement:t=`bottom-start`}={}){let{props:n}=this;return{"data-placement":n.anchorId?n.placement||t:!1,style:n.anchorId?`position-anchor: ${this.anchorName()}`:!1,popover:e}}anchorName(){return`--rui-popover-${this.uid}`}linkAnchor(){let e=this.props.anchorId?document.getElementById(this.props.anchorId):null;return e&&(er(e,this.anchorName()),this.destroyQueue.push(()=>tr(e,this.anchorName()))),e}showPopover(e){this.el.matches(`:popover-open`)||this.el.showPopover(e?{source:e}:void 0)}hidePopover(){this.el.matches(`:popover-open`)&&this.el.hidePopover()}onHydrate(){let e=this.el,t=this.linkAnchor(),n=e=>{e.newState===`closed`&&!this.destroyed&&this.props.handleClose&&this.props.handleClose(e)};e.addEventListener(`toggle`,n),this.showPopover(t),this.destroyQueue.push(()=>{e.removeEventListener(`toggle`,n),this.hidePopover()})}},er=(e,t)=>{let n=e.style.anchorName;e.style.anchorName=n&&n!==`none`?`${n}, ${t}`:t},tr=(e,t)=>{e.style.anchorName=e.style.anchorName.split(`,`).map(e=>e.trim()).filter(e=>e&&e!==t).join(`, `),e.getAttribute(`style`)||e.removeAttribute(`style`)},nr=300,rr=100,{classes:ir}=j(w({root:{maxWidth:`280px`,padding:`var(--rui-spacing-xs) var(--rui-spacing-sm)`,border:`none`,borderRadius:`var(--rui-borderRadius-sm)`,backgroundColor:O(`main`),color:O(`contrastMain`),boxShadow:`var(--rui-shadow-sm)`,overflowWrap:`break-word`,...E(`bodySm`)}})),H=class extends $n{template(){let{props:e}=this;return this.html`
            <div
                class="${C(Qn.root,ir.root,e.className)}"
                data-rui="tooltip"
                data-color="${e.color||`neutral`}"
                ${this.getPopoverAttributes({popover:`hint`,placement:`top`})}
                id="${this.getId()}"
                role="tooltip"
            >
                ${e.renderChildren?e.renderChildren():e.label}
            </div>
        `}getId(){return this.props.id||`rui-tooltip-${this.uid}`}onHydrate(){let e=this.el,t=this.linkAnchor();if(!t)return;let n=this.getId(),r,i=()=>{clearTimeout(r),this.showPopover(t)},a=()=>{clearTimeout(r),this.hidePopover()},o=(e,t)=>{clearTimeout(r),r=setTimeout(e,t)},s=e=>{e.pointerType!==`touch`&&o(i,nr)},c=()=>o(a,rr),l=()=>clearTimeout(r),u=e=>{e.target.matches(`:focus-visible`)&&i()},d=e=>{e.key===`Escape`&&a()},f={pointerenter:s,pointerleave:c,pointerdown:a,focusin:u,focusout:a},p={pointerenter:l,pointerleave:c};Object.entries(f).forEach(([e,n])=>t.addEventListener(e,n)),Object.entries(p).forEach(([t,n])=>e.addEventListener(t,n)),document.addEventListener(`keydown`,d),or(t,n),this.destroyQueue.push(()=>{clearTimeout(r),Object.entries(f).forEach(([e,n])=>t.removeEventListener(e,n)),Object.entries(p).forEach(([t,n])=>e.removeEventListener(t,n)),document.removeEventListener(`keydown`,d),sr(t,n),this.hidePopover()})}},ar=e=>(e.getAttribute(`aria-describedby`)||``).split(/\s+/).filter(Boolean),or=(e,t)=>{let n=ar(e);n.includes(t)||e.setAttribute(`aria-describedby`,[...n,t].join(` `))},sr=(e,t)=>{let n=ar(e).filter(e=>e!==t);n.length?e.setAttribute(`aria-describedby`,n.join(` `)):e.removeAttribute(`aria-describedby`)},cr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>
        </svg>
    `}),lr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/>
        </svg>
    `}),ur=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/>
        </svg>
    `}),{classes:dr}=j({root:{display:`flex`,alignItems:`center`},hiddenIfLight:{display:`var(--rui-app-hiddenIfLight)`},hiddenIfDark:{display:`var(--rui-app-hiddenIfDark)`}}),fr=e=>{document.documentElement.setAttribute(`data-color-scheme`,e)},pr=x.create`
    <div class="${dr.root}">
        <span class="${dr.hiddenIfDark}">
            <${N}
                id="color-scheme-dark"
                variant="plain"
                shape="circle"
                ariaLabel="Use dark mode"
                handleClick=${()=>fr(`dark`)}
            >
                <${ur} />
            </${N}>
            <${H} anchorId="color-scheme-dark" label="Dark mode" placement="bottom" />
        </span>
        <span class="${dr.hiddenIfLight}">
            <${N}
                id="color-scheme-light"
                variant="plain"
                shape="circle"
                ariaLabel="Use light mode"
                handleClick=${()=>fr(`light`)}
            >
                <${lr} />
            </${N}>
            <${H} anchorId="color-scheme-light" label="Light mode" placement="bottom" />
        </span>
    </div>
`,U=`:is([data-slot="input"], [data-slot="textarea"], [data-slot="select"])`,{classes:mr}=j(w({root:{display:`inline-flex`,alignItems:`center`,position:`relative`,"--rui-ink":`initial`,[`& > ${U}`]:{width:`100%`,padding:`var(--rui-spacing-sm)`,borderRadius:`var(--rui-borderRadius-sm)`,fontFamily:`var(--rui-fontFamily-body)`,fontSize:`var(--rui-fontSize-md)`,lineHeight:`var(--rui-lineHeight-md)`,boxSizing:`border-box`,minHeight:`calc(var(--rui-lineHeight-md) * var(--rui-fontSize-md) + 2 * var(--rui-spacing-sm))`,outline:`none`},[`&:where([data-size="sm"]) > ${U}`]:{padding:`var(--rui-spacing-xs) var(--rui-spacing-sm)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,minHeight:`calc(var(--rui-lineHeight-sm) * var(--rui-fontSize-sm) + 2 * var(--rui-spacing-xs))`},[`&:where([data-size="lg"]) > ${U}`]:{padding:`var(--rui-spacing-sm) var(--rui-spacing-md)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-lg)`,minHeight:`calc(var(--rui-lineHeight-lg) * var(--rui-fontSize-lg) + 2 * var(--rui-spacing-sm))`},"&:where([data-color])":{color:O(`foregroundMain`),[`&:focus-within > ${U}`]:{borderColor:A(O(`level2`),.6)},[`& > ${U}:focus-visible`]:D(A(O(`level2`),.85)),[`& > ${U}`]:{border:`1px solid ${A(O(`level1`),.6)}`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel1)`,color:`inherit`,"&:disabled":{border:`1px solid ${A(O(`level1`),.2)}`,backgroundColor:A(`var(--rui-palette-neutral-backgroundLevel3)`,.4),color:A(`var(--rui-palette-neutral-foregroundLevel3)`,.4)}}},'&:where([data-variant="solid"])':{color:A(O(`contrastMain`),.95),[`& > ${U}`]:{borderColor:O(`main`),backgroundColor:O(`main`),"&:disabled":{borderColor:A(O(`main`),.4),backgroundColor:A(O(`main`),.4),color:A(O(`contrastMain`),.4)}},[`&:focus-within > ${U}`]:{borderColor:O(`level3`)},[`& > ${U}:focus-visible`]:D(O(`level3`))},[`&:where([data-readonly]) > ${U}`]:{cursor:`default`,backgroundColor:A(`var(--rui-palette-neutral-backgroundLevel3)`,.35),color:`var(--rui-palette-neutral-foregroundLevel2)`},[`&:where([data-readonly]):focus-within > ${U}`]:{borderColor:A(`var(--rui-palette-neutral-level1)`,.45)},[`&:where([data-readonly]) > ${U}:focus-visible`]:D(A(`var(--rui-palette-neutral-level2)`,.55)),[`&:where([data-readonly][data-variant="solid"]) > ${U}`]:{backgroundColor:A(`var(--rui-palette-neutral-backgroundLevel3)`,.5),color:`var(--rui-palette-neutral-foregroundLevel2)`,borderColor:A(`var(--rui-palette-neutral-level2)`,.5)},"&:where([data-invalid])":{[`& > ${U}`]:{borderColor:`var(--rui-palette-error-main)`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel1)`,color:`inherit`},[`&:focus-within > ${U}`]:{borderColor:`var(--rui-palette-error-dark)`},[`& > ${U}:focus-visible`]:D(`var(--rui-palette-error-main)`)},'&:where([data-invalid][data-variant="solid"])':{[`& > ${U}`]:{borderColor:`var(--rui-palette-error-main)`,backgroundColor:`var(--rui-palette-error-main)`,color:A(`var(--rui-palette-error-contrastMain)`,.95)},[`&:focus-within > ${U}`]:{borderColor:`var(--rui-palette-error-dark)`},[`& > ${U}:focus-visible`]:D(`var(--rui-palette-error-level3)`)},'& > [data-slot="textarea"]':{resize:`vertical`},'& > [data-slot="select"]':{appearance:`none`,cursor:`pointer`,"&:disabled":{cursor:`not-allowed`}},'& > :is([data-slot^="icon-"], [data-slot="indicator"])':{position:`absolute`,display:`inline-flex`,alignItems:`center`},[`&:where(:has(> [data-slot="icon-left"])) > ${U}`]:{paddingInlineStart:`var(--rui-spacing-xxxxl)`},'& > [data-slot="icon-left"]':{insetInlineStart:0,"& > svg":{marginInlineStart:`var(--rui-spacing-sm)`},"& > button":{borderStartEndRadius:0,borderEndEndRadius:0}},[`&:where(:has(> :is([data-slot="icon-right"], [data-slot="indicator"]))) > ${U}`]:{paddingInlineEnd:`var(--rui-spacing-xxxxl)`},'& > [data-slot="icon-right"]':{insetInlineEnd:0,"& > svg":{marginInlineEnd:`var(--rui-spacing-sm)`},"& > button":{borderStartStartRadius:0,borderEndStartRadius:0}},'& > [data-slot="indicator"]':{insetInlineEnd:0,marginInlineEnd:`var(--rui-spacing-sm)`,pointerEvents:`none`},'&:where([data-disabled]) > [data-slot="indicator"]':{opacity:.4}}})),hr={handleChange:`onChange`,handleInput:`onInput`,handleKeyUp:`onKeyUp`,handleKeyDown:`onKeyDown`,handleFocusIn:`onFocusIn`,handleFocusOut:`onFocusOut`},gr=class extends x{getDataAttributes(){let{props:e}=this;return{"data-rui":this.rui,"data-variant":e.variant||`outlined`,"data-color":e.color||`neutral`,"data-size":e.size||`md`,"data-disabled":!!e.disabled,"data-readonly":!!e.readonly,"data-invalid":this.isInvalid()}}isInvalid(){return!!M(this.props,this.inject(dn),`invalid`)}getControlAttributes(e,t={}){let{props:n}=this,r=this.inject(dn),i={...n.toJSON(),id:M(n,r,`id`),required:M(n,r,`required`)},a=[n.ariaDescribedby,r.describedBy].filter(Boolean).join(` `)||null;return[...e.map(e=>[e,e]),...Object.entries(t)].reduce((e,[t,n])=>(e[n]=i[t],e),{"aria-invalid":this.isInvalid()?`true`:!1,"aria-label":n.ariaLabel,"aria-describedby":a})}getHandlers(){return Object.keys(hr).reduce((e,t)=>(this.props[t]&&(e[hr[t]]=e=>this.props[t](e)),e),{})}},_r=[`id`,`type`,`value`,`name`,`disabled`,`required`,`autocomplete`,`inputmode`,`list`,`min`,`max`,`step`,`maxlength`,`minlength`,`pattern`,`placeholder`,`readonly`,`spellcheck`],vr={htmlSize:`size`},yr=class extends gr{rui=`input`;template(){let{props:e}=this;return this.html`
            <div class="${C(mr.root,e.className)}" ${this.getDataAttributes()}>
                ${e.renderLeftIcon?this.html`<span data-slot="icon-left">${e.renderLeftIcon()}</span>`:null}
                <input
                    data-slot="input"
                    ${this.getControlAttributes(_r,vr)}
                    ${this.getHandlers()}
                />
                ${e.renderRightIcon?this.html`<span data-slot="icon-right">${e.renderRightIcon()}</span>`:null}
            </div>
        `}},br=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/>
        </svg>
    `}),{classes:xr}=j({dialog:{"&[data-top]":{marginBlockStart:`min(12vh, 96px)`},'& [data-slot="dialog"]':{width:`min(640px, calc(100vw - 2 * var(--rui-spacing-md)))`}},input:{width:`100%`,boxSizing:`border-box`},status:{margin:`var(--rui-spacing-sm) 0 0`,color:`var(--rui-palette-neutral-foregroundLevel3)`,fontSize:`var(--rui-fontSize-sm)`,"&:empty":{display:`none`}},results:{listStyle:`none`,margin:`var(--rui-spacing-sm) 0 0`,padding:0,display:`flex`,flexDirection:`column`,gap:`var(--rui-spacing-xs)`,"& ul":{listStyle:`none`,margin:`0 0 0 var(--rui-spacing-md)`,padding:`0 0 0 var(--rui-spacing-sm)`,borderInlineStart:`1px solid ${A(`var(--rui-palette-neutral-foregroundLevel3)`,.3)}`},"& a":{display:`block`,padding:`var(--rui-spacing-xs) var(--rui-spacing-sm)`,borderRadius:`var(--rui-borderRadius-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,textDecoration:`none`,fontSize:`var(--rui-fontSize-sm)`},"& a:hover, & a:focus-visible":{backgroundColor:A(`var(--rui-palette-primary-main)`,.1),outline:`none`},"& a strong":{display:`block`,color:`var(--rui-palette-neutral-foregroundLevel1)`,fontSize:`var(--rui-fontSize-md)`},"& mark":{backgroundColor:A(`var(--rui-palette-primary-main)`,.25),color:`inherit`,borderRadius:`2px`}}}),Sr=`/pagefind/pagefind.js`,Cr=8,wr=3,Tr=e=>x.markAsSafeHTML(e.replace(/<(?!\/?mark>)[^>]*>/g,``)),Er=e=>e.target instanceof Element&&e.target.closest(`input, textarea, select, [contenteditable]`)!==null,Dr=(e,{url:t,title:n,excerpt:r})=>e`
    <a href="${t}" data-router>
        <strong>${n}</strong>
        <span>${r}</span>
    </a>
`,Or=x.create`
    <div>
        <${N}
            id="app-bar-search"
            variant="plain"
            shape="circle"
            ariaLabel="Search"
            ariaHaspopup="dialog"
            attributes=${{"aria-keyshortcuts":`Control+K Meta+K /`}}
            handleClick="${e=>()=>e.open()}"
        >
            <${br} />
        </${N}>
        <${H} anchorId="app-bar-search" label="Search (Ctrl K)" placement="bottom" />
        ${e=>e.state.isOpen?e.html`
            <${F}
                className="${xr.dialog}"
                ariaLabel="Search the documentation"
                handleClose=${()=>e.close()}
                shadow="lg"
                top
            >
                <${F.Content}>
                    <${yr}
                        className="${xr.input}"
                        type="text"
                        inputmode="search"
                        ariaLabel="Search the documentation"
                        placeholder="Search the documentation"
                        autocomplete="off"
                        spellcheck=${!1}
                        value="${e.state.query}"
                        renderLeftIcon=${()=>e.html`<${br} width="18" height="18" />`}
                        handleInput=${t=>e.search(t.target.value)}
                        handleKeyDown=${t=>{t.key===`Enter`&&e.openFirstResult()}}
                    />
                    <p class="${xr.status}" role="status">${e.statusText()}</p>
                    <ul class="${xr.results}" onClick=${()=>setTimeout(()=>e.close())}>
                        ${e.state.results.map(t=>e.html`
                            <li>
                                ${Dr(e.html,t)}
                                ${t.sections.length?e.html`
                                    <ul>
                                        ${t.sections.map(t=>e.html`<li>${Dr(e.html,t)}</li>`)}
                                    </ul>
                                `:null}
                            </li>
                        `)}
                    </ul>
                </${F.Content}>
            </${F}>
        `:null}
    </div>
`.extend({onCreate(){this.state=new l({isOpen:!1,query:``,results:[],status:`idle`}),this.pagefind=null},onHydrate(){let e=e=>{(e.key===`k`&&(e.ctrlKey||e.metaKey)||e.key===`/`&&!e.ctrlKey&&!e.metaKey&&!Er(e))&&!this.state.isOpen&&(e.preventDefault(),this.open())};document.addEventListener(`keydown`,e),this.destroyQueue.push(()=>document.removeEventListener(`keydown`,e))},open(){this.state.isOpen=!0,this.loadPagefind(),this.el.querySelector(`[data-rui="dialog"] input`)?.focus()},close(){this.state.isOpen=!1},loadPagefind(){return this.pagefind??=import(Sr).catch(()=>(this.state.status=`unavailable`,null)),this.pagefind},async search(e){this.state.query=e;let t=await this.loadPagefind();if(!t)return;if(!e.trim()){this.state.set({results:[],status:`idle`});return}this.state.status=`searching`;let n=await t.debouncedSearch(e,{},150);if(!n)return;let r=await Promise.all(n.results.slice(0,Cr).map(e=>e.data()));e===this.state.query&&this.state.set({status:`done`,results:r.map(e=>({url:e.url,title:e.meta.title,excerpt:Tr(e.excerpt),sections:e.sub_results.filter(t=>t.url.includes(`#`)&&t.title!==e.meta.title).slice(0,wr).map(e=>({url:e.url,title:e.title,excerpt:Tr(e.excerpt)}))}))})},openFirstResult(){this.el.querySelector(`.${xr.results} a`)?.click()},statusText(){let{status:e,results:t}=this.state;return e===`unavailable`?`Search is available in the static build.`:e===`done`&&!t.length?`No results.`:e===`done`?`${t.length} ${t.length===1?`page`:`pages`} found.`:``}}),kr=x.create`
    <svg class="${({props:e})=>e.className||``}" width="${({props:e})=>e.width||`24`}" height="${({props:e})=>e.height||`24`}" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true" viewBox="0 0 30 30">
        <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"></path>
    </svg>
`,Ar=x.create`
    <svg class="${({props:e})=>e.className||``}" width="${({props:e})=>e.width||`24`}" height="${({props:e})=>e.height||`24`}" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true" viewBox="0 0 32 32">
        <path d="M 0 10 L 0 21 L 9 21 L 9 23 L 16 23 L 16 21 L 32 21 L 32 10 L 0 10 z M 1.7773438 11.777344 L 8.8886719 11.777344 L 8.890625 11.777344 L 8.890625 19.445312 L 7.1113281 19.445312 L 7.1113281 13.556641 L 5.3339844 13.556641 L 5.3339844 19.445312 L 1.7773438 19.445312 L 1.7773438 11.777344 z M 10.667969 11.777344 L 17.777344 11.777344 L 17.779297 11.777344 L 17.779297 19.443359 L 14.222656 19.443359 L 14.222656 21.222656 L 10.667969 21.222656 L 10.667969 11.777344 z M 19.556641 11.777344 L 30.222656 11.777344 L 30.224609 11.777344 L 30.224609 19.445312 L 28.445312 19.445312 L 28.445312 13.556641 L 26.667969 13.556641 L 26.667969 19.445312 L 24.890625 19.445312 L 24.890625 13.556641 L 23.111328 13.556641 L 23.111328 19.445312 L 19.556641 19.445312 L 19.556641 11.777344 z M 14.222656 13.556641 L 14.222656 17.667969 L 16 17.667969 L 16 13.556641 L 14.222656 13.556641 z"></path>
    </svg>
`,{classes:W}=j({root:{boxSizing:`border-box`,height:`var(--rui-app-appBarHeight)`,backgroundColor:A(`var(--rui-palette-neutral-backgroundLevel2)`,.75),backdropFilter:`saturate(1.4) blur(12px)`,position:`fixed`,top:0,left:0,right:0,zIndex:1e3},leftContent:{display:`flex`,alignItems:`center`,gap:`var(--rui-spacing-sm)`},version:{display:`flex`,textDecoration:`none`},rightContent:{display:`flex`,alignItems:`center`,gap:`var(--rui-spacing-sm)`},navLinks:{display:`none`,"& ul":{display:`flex`,alignItems:`center`,listStyle:`none`,padding:0,margin:0,gap:`var(--rui-spacing-sm)`}},menuButton:{display:`flex`},hiddenIfLight:{display:`var(--rui-app-hiddenIfLight)`},hiddenIfDark:{display:`var(--rui-app-hiddenIfDark)`},logoInactive:{opacity:.5},menuContent:{display:`flex`,justifyContent:`center`,"& ul":{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`var(--rui-spacing-md)`,listStyle:`none`,padding:0,margin:`var(--rui-spacing-md) 0`}},[ln(`sm`)]:{$navLinks:{display:`block`},$menuButton:{display:`none`}}}),jr=e=>{let{logoAlt:t,playgroundUrl:n,githubUrl:r,npmUrl:i,version:a,changelogUrl:o,docsHref:s=An}=e,c=x.create`
        <nav class="${W.menuContent}" aria-label="Main">
            <ul>
                <li>
                    <${V}
                        href="${s}"
                        attributes=${{"data-router":!0}}
                        label="Documentation"
                        variant="plain"
                        size="lg"
                        color="${({props:e})=>L(e.location)?`primary`:`neutral`}"
                        current="${({props:e})=>L(e.location)}"
                        handleClick="${({props:e})=>e.handleClose}"
                    />
                </li>
                <li>
                    <${V}
                        href="${n}"
                        target="_blank"
                        label="Playground"
                        variant="plain"
                        size="lg"
                        handleClick="${({props:e})=>e.handleClose}"
                    />
                </li>
                <li>
                    <${V}
                        href="${r}"
                        target="_blank"
                        label="GitHub"
                        variant="plain"
                        size="lg"
                        renderLeftIcon="${({html:e})=>()=>e`<${kr} />`}"
                        handleClick="${({props:e})=>e.handleClose}"
                    />
                </li>
                <li>
                    <${V}
                        href="${i}"
                        target="_blank"
                        label="npm"
                        variant="plain"
                        size="lg"
                        renderLeftIcon="${({html:e})=>()=>e`<${Ar} />`}"
                        handleClick="${({props:e})=>e.handleClose}"
                    />
                </li>
            </ul>
        </nav>
    `;return{AppBar:x.create`
        <${B} className="${W.root}">
            <${B.Left}>
                <div class="${W.leftContent}">
                    <a href="/" class="${({props:e})=>e.location.params.notFound||!e.location.test(`/`)?W.logoInactive:``}" aria-current="${({props:e})=>e.location.test(`/`)?`page`:null}" data-router>
                        <img height="24" class="${W.hiddenIfLight}" alt="${t}" src="/logo-dark.svg">
                        <img height="24" class="${W.hiddenIfDark}" alt="${t}" src="/logo.svg">
                    </a>
                    <a id="app-bar-version" class="${W.version}" href="${o}" target="_blank">
                        <${Zn} label="${`v${a}`}" variant="soft" size="sm" />
                    </a>
                    <${H} anchorId="app-bar-version" label="Changelog" placement="bottom" />
                </div>
            </${B.Left}>
            <${B.Center}>
            </${B.Center}>
            <${B.Right}>
                <div class="${W.rightContent}">
                    <nav class="${W.navLinks}" aria-label="Main">
                        <ul>
                            <li>
                                <${V}
                                    href="${s}"
                                    attributes=${{"data-router":!0}}
                                    label="Documentation"
                                    variant="plain"
                                    color="${({props:e})=>L(e.location)?`primary`:`neutral`}"
                                    current="${({props:e})=>L(e.location)}"
                                />
                            </li>
                            <li>
                                <${V}
                                    href="${n}"
                                    target="_blank"
                                    label="Playground"
                                    variant="plain"
                                />
                            </li>
                            <li>
                                <${V}
                                    id="app-bar-github"
                                    href="${r}"
                                    target="_blank"
                                    variant="plain"
                                    shape="circle"
                                    ariaLabel="GitHub"
                                >
                                    <${kr} />
                                </${V}>
                                <${H} anchorId="app-bar-github" label="GitHub repository" placement="bottom" />
                            </li>
                            <li>
                                <${V}
                                    id="app-bar-npm"
                                    href="${i}"
                                    target="_blank"
                                    variant="plain"
                                    shape="circle"
                                    ariaLabel="npm"
                                >
                                    <${Ar} />
                                </${V}>
                                <${H} anchorId="app-bar-npm" label="npm package" placement="bottom" />
                            </li>
                        </ul>
                    </nav>
                    <${Or} />
                    <${pr} />
                    <div class="${W.menuButton}">
                        <${N}
                            variant="plain"
                            shape="circle"
                            size="lg"
                            ariaLabel="Menu"
                            ariaHaspopup="dialog"
                            handleClick="${({props:e})=>e.handleMenuClick}"
                        >
                            <${cr} />
                        </${N}>
                    </div>
                </div>
            </${B.Right}>
        </${B}>
    `,AppBarMenuContent:c}},Mr=[`button`,`a`,`input`,`select`,`textarea`,`summary`],G=class extends x{template(){let{props:e}=this,t=this.tag||`div`,n=!!e.interactive&&!Mr.includes(t.toLowerCase());return this.html`
            <${t}
                class="${C(bn.root,e.className)}"
                data-rui="surface"
                data-variant="${e.variant||`outlined`}"
                data-color="${e.color||`neutral`}"
                data-shadow="${e.shadow}"
                data-interactive="${!!e.interactive}"
                tabindex="${n?`0`:!1}"
                role="${n&&e.handleClick?`button`:!1}"
                aria-label="${e.ariaLabel}"
                onClick=${t=>e.handleClick&&e.handleClick(t)}
                onKeyDown=${e=>this.handleKeyDown(e,n)}
            >
                ${e.renderChildren?e.renderChildren():null}
            </${t}>
        `}handleKeyDown(e,t){t&&this.props.handleClick&&e.target===this.el&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.props.handleClick(e))}},{classes:Nr}=j({root:{maxWidth:`var(--rui-app-maxWidth)`,margin:`0 auto var(--rui-spacing-xxxxl)`,padding:`var(--rui-spacing-lg)`,color:`var(--rui-palette-neutral-foregroundLevel2)`},panel:{display:`flex`,flexDirection:`column`,alignItems:`flex-start`,padding:`var(--rui-spacing-xl)`,"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{color:`var(--rui-palette-primary-foregroundDark)`,textDecoration:`underline`}}},text:{margin:`0 0 var(--rui-spacing-lg)`},lastText:{margin:0}}),Pr=e=>{let{projectName:t,projectGithubUrl:n}=e;return x.create`
        <section id="how-this-site-is-built" class="${Nr.root}">
            <${G} className="${Nr.panel}" variant="outlined" shadow="xs">
                <${z} level="h2">How this website is built</${z}>
                <${z} level="bodyLg" className="${Nr.text}">
                    This website is built with
                    <a href="https://rasti.js.org" target="_blank">Rasti</a> and
                    <a href="https://cssfun.js.org" target="_blank">CSSFUN</a>, using the
                    Static scaffold provided by
                    <a href="https://github.com/8tentaculos/create-rasti" target="_blank">create-rasti</a>.
                </${z}>
                <${z} level="bodyMd" className="${Nr.text}">
                    The Static template writes each public route as HTML that can be hosted
                    on services such as GitHub Pages. This combines fast static delivery and
                    SEO-friendly pages with fluid SPA navigation once Rasti hydrates the
                    markup in the browser.
                </${z}>
                <${z} level="bodyMd" className="${Nr.lastText}">
                    The home page and documentation are generated directly from the
                    Markdown in the
                    <a href="${n}" target="_blank">${t} repository</a>,
                    keeping the published website aligned with the project source.
                </${z}>
            </${G}>
        </section>
    `},{classes:K}=j({root:{position:`relative`,display:`flex`,justifyContent:`center`,alignItems:`center`,flexDirection:`column`,gap:`var(--rui-spacing-md)`,padding:`var(--rui-spacing-xxxxl) var(--rui-spacing-lg) calc(var(--rui-spacing-xxxxl) * 1.5)`,textAlign:`center`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel2)`,"&::before":{content:`""`,position:`absolute`,top:0,left:0,right:0,height:`3px`,background:`linear-gradient(90deg, var(--rui-palette-primary-main), var(--rui-palette-secondary-main))`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,textUnderlineOffset:`3px`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}}},license:{color:`var(--rui-palette-neutral-foregroundLevel1)`,letterSpacing:`0.01em`},text:{color:`var(--rui-palette-neutral-foregroundLevel3)`,letterSpacing:`0.02em`},llmsLine:{marginTop:`var(--rui-spacing-lg)`},llms:{display:`inline-block`,marginLeft:`var(--rui-spacing-xs)`,padding:`1px var(--rui-spacing-sm)`,fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.9em`,border:`1px solid ${A(`var(--rui-palette-primary-main)`,.4)}`,borderRadius:`var(--rui-borderRadius-full)`,backgroundColor:A(`var(--rui-palette-primary-main)`,.08)}}),Fr=e=>{let{licenseUrl:t,startYear:n}=e;return x.create`
        <footer class="${K.root}">
            <${z} level="titleMd" tag="p" className="${K.license}">
                Released under the <a href="${t}" target="_blank">MIT License</a>
            </${z}>
            <${z} level="bodySm" tag="p" className="${K.text}">
                Copyright © ${()=>{let e=new Date().getFullYear();return e===n?e:`${n}–${e}`}} by <a href="https://github.com/8tentaculos/" target="_blank">8tentaculos</a>
            </${z}>
            <${z} level="bodySm" tag="p" className="${C(K.text,K.llmsLine)}">
                Docs for LLMs:<a class="${K.llms}" href="/llms.txt">llms.txt</a>
            </${z}>
        </footer>
    `},Ir=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5A3.375 3.375 0 0 0 6.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.251 2.251 0 0 0-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 0 0-9-9Z"/>
        </svg>
    `}),Lr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>
        </svg>
    `}),{classes:Rr}=j({root:{"--rui-ink":`#abb2bf`,display:`inline-flex`,alignItems:`center`,gap:`var(--rui-spacing-sm)`,maxWidth:`100%`,boxSizing:`border-box`,padding:`var(--rui-spacing-xs) var(--rui-spacing-xs) var(--rui-spacing-xs) var(--rui-spacing-lg)`,borderRadius:`var(--rui-borderRadius-sm)`,boxShadow:`var(--rui-shadow-xs)`,backgroundColor:`#282c34`},prompt:{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`var(--rui-fontSize-md)`,color:`#5c6370`,userSelect:`none`},command:{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`var(--rui-fontSize-md)`,color:`#abb2bf`,whiteSpace:`nowrap`,overflowX:`auto`,userSelect:`all`},status:{position:`absolute`,width:`1px`,height:`1px`,padding:0,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,border:0}}),zr=2e3,Br=x.create`
    <div class="${Rr.root}">
        <span class="${Rr.prompt}" aria-hidden="true">$</span>
        <code class="${Rr.command}">${({props:e})=>e.command}</code>
        <${N}
            id="install-command-copy"
            variant="plain"
            color="neutral"
            size="sm"
            shape="circle"
            ariaLabel="Copy install command"
            handleClick="${e=>()=>e.copy()}"
        >
            ${({state:e,html:t})=>e.copied?t`<${Lr} width="18" height="18" />`:t`<${Ir} width="18" height="18" />`}
        </${N}>
        <${H}
            anchorId="install-command-copy"
            label="${({state:e})=>e.copied?`Copied`:`Copy to clipboard`}"
            placement="bottom"
        />
        <span class="${Rr.status}" aria-live="polite">${({state:e})=>e.copied?`Copied to clipboard`:``}</span>
    </div>
`.extend({onCreate(){this.state=new l({copied:!1}),this.copiedTimeout=null},onHydrate(){this.destroyQueue.push(()=>clearTimeout(this.copiedTimeout))},async copy(){try{await navigator.clipboard.writeText(this.props.command)}catch{return}this.state.copied=!0,clearTimeout(this.copiedTimeout),this.copiedTimeout=setTimeout(()=>{this.state.copied=!1},zr)}}),{classes:q}=j({root:{position:`relative`,isolation:`isolate`,boxSizing:`border-box`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel3)`,boxShadow:`var(--rui-shadow-xs)`,padding:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-xxxxl)) var(--rui-spacing-xl) var(--rui-spacing-xxxxl)`,overflow:`hidden`,"&::before":{content:`""`,position:`absolute`,inset:0,zIndex:-1,background:[`radial-gradient(40rem 26rem at 15% 25%, ${A(`var(--rui-palette-primary-main)`,.18)}, transparent 70%)`,`radial-gradient(36rem 26rem at 90% 85%, ${A(`var(--rui-palette-secondary-main)`,.14)}, transparent 70%)`].join(`, `)}},layout:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,textAlign:`center`,maxWidth:`1200px`,margin:`0 auto`},logo:{margin:0,"& img":{verticalAlign:`top`,width:`100%`,maxWidth:`520px`}},tagline:{color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-xl) 0 0`},subtitle:{color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-sm) 0 0`},example:{"--rui-ink":`#abb2bf`,maxWidth:`100%`,marginTop:`var(--rui-spacing-xxl)`,borderRadius:`var(--rui-borderRadius-md)`,boxShadow:`var(--rui-shadow-md)`,backgroundColor:`#282c34`,color:`#abb2bf`,textAlign:`left`,overflow:`hidden`,"& pre":{margin:0},"& pre code":{display:`block`,fontFamily:`var(--rui-fontFamily-code)`,fontSize:`var(--rui-fontSize-xs)`,overflowX:`auto`,padding:`1.25em`}},demo:{borderTop:`1px solid ${A(`#abb2bf`,.15)}`,padding:`var(--rui-spacing-md) 1.25em`},install:{marginTop:`var(--rui-spacing-xxl)`},buttons:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--rui-spacing-md)`,marginTop:`var(--rui-spacing-xxl)`},[ln(`lg`)]:{$root:{padding:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-xxxxl) * 2) var(--rui-spacing-xxxxl) calc(var(--rui-spacing-xxxxl) * 2)`},$layout:{gridTemplateColumns:`minmax(0, 5fr) minmax(0, 6fr)`,gridTemplateRows:`auto auto auto auto 1fr`,gridTemplateAreas:`"logo example" "tagline example" "subtitle example" "install example" "buttons example"`,columnGap:`calc(var(--rui-spacing-xxxxl) * 2)`,alignItems:`center`,justifyItems:`start`,textAlign:`left`},$logo:{gridArea:`logo`},$tagline:{gridArea:`tagline`},$subtitle:{gridArea:`subtitle`},$example:{gridArea:`example`,marginTop:0,justifySelf:`stretch`},$install:{gridArea:`install`},$buttons:{gridArea:`buttons`,alignSelf:`start`,justifyContent:`flex-start`}},hiddenIfLight:{display:`var(--rui-app-hiddenIfLight)`},hiddenIfDark:{display:`var(--rui-app-hiddenIfDark)`}}),Vr=(e=>{let{logoAlt:t,tagline:n,renderSubtitle:r,CoverCodeExample:i,CoverDemo:a,packageName:o,githubUrl:s}=e;return x.create`
        <section class="${q.root}">
            <div class="${q.layout}">
                <h1 class="${q.logo}">
                    <img class="${q.hiddenIfLight}" alt="${t}" src="/logo-dark.svg">
                    <img class="${q.hiddenIfDark}" alt="${t}" src="/logo.svg">
                </h1>

                <${z} level="h2" tag="p" className="${q.tagline}">${n}</${z}>

                ${({html:e})=>r?e`<${z} level="h4" tag="p" className="${q.subtitle}">${r}</${z}>`:null}

                <div class="${q.example}">
                    <${i} />
                    ${({html:e})=>a?e`<div class="${q.demo}"><${a} /></div>`:null}
                </div>

                <div class="${q.install}">
                    <${Br} command="${`npm i ${o}`}" />
                </div>

                <div class="${q.buttons}">
                    <${V}
                        label="Get Started"
                        color="primary"
                        variant="solid"
                        size="lg"
                        href="#getting-started"
                    />
                    <${V}
                        label="GitHub"
                        color="secondary"
                        variant="outlined"
                        size="lg"
                        href="${s}"
                        target="_blank"
                        renderLeftIcon="${({html:e})=>()=>e`<${kr} />`}"
                    />
                </div>
            </div>
        </section>
    `})({logoAlt:`CSSFUN`,tagline:`Near-zero runtime CSS-in-JS library`,renderSubtitle:e=>e.html`Write modular <strong>CSS</strong> within your <strong>JavaScript</strong> code with built-in <strong>themes</strong> and <strong>SSR</strong> support.`,CoverCodeExample:x.create`
    <pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    button : \{
        backgroundColor : <span class="hljs-string">&#x27;blue&#x27;</span>,
        color : <span class="hljs-string">&#x27;white&#x27;</span>,
        padding : <span class="hljs-string">&#x27;10px&#x27;</span>,
        borderRadius : <span class="hljs-string">&#x27;5px&#x27;</span>
    \}
\});

<span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params"></span>) =&gt; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.button\}</span>&gt;</span>Click me<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>;</code></pre>
`,packageName:`cssfun`,githubUrl:`https://github.com/8tentaculos/cssfun`}),Hr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"/>
        </svg>
    `}),Ur=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 0 1-1.125-1.125v-3.75ZM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-8.25ZM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-2.25Z"/>
        </svg>
    `}),Wr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.864 4.243A7.5 7.5 0 0 1 19.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 0 0 4.5 10.5a7.464 7.464 0 0 1-1.15 3.993m1.989 3.559A11.209 11.209 0 0 0 8.25 10.5a3.75 3.75 0 1 1 7.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 0 1-3.6 9.75m6.633-4.596a18.666 18.666 0 0 1-2.485 5.33"/>
        </svg>
    `}),Gr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z"/>
        </svg>
    `}),Kr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"/>
        </svg>
    `}),qr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.39 48.39 0 0 1-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 0 1-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 0 0-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 0 1-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 0 0 .657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 0 0 5.427-.63 48.05 48.05 0 0 0 .582-4.717.532.532 0 0 0-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 0 0 .658-.663 48.422 48.422 0 0 0-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 0 1-.61-.58v0Z"/>
        </svg>
    `}),Jr=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/>
        </svg>
    `}),{classes:J}=j({root:{...E(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...E(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...E(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${A(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...E(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...E(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...E(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...E(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:A(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${A(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:A(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${A(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gridAutoFlow:`dense`,gap:`var(--rui-spacing-xl)`,"& > h2":{position:`absolute`,width:`1px`,height:`1px`,padding:0,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,border:0},"& > section":{transition:`transform 0.15s ease, box-shadow 0.15s ease`,"&:hover":{transform:`translateY(-2px)`,boxShadow:`var(--rui-shadow-md)`},[T]:{transition:`none`,"&:hover":{transform:`none`}},"& h3":{color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0 var(--rui-spacing-xs)`,padding:`0`}}},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`},icon:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,width:`36px`,height:`36px`,borderRadius:`var(--rui-borderRadius-md)`,color:`var(--rui-palette-primary-foregroundMain)`,backgroundColor:A(`var(--rui-palette-primary-main)`,.12)},wide:{},tall:{},[ln(`sm`)]:{$root:{gridTemplateColumns:`repeat(2, minmax(0, 1fr))`},$wide:{gridColumn:`span 2`}},[ln(`lg`)]:{$root:{gridTemplateColumns:`repeat(3, minmax(0, 1fr))`,maxWidth:`1200px`},$tall:{gridRow:`span 2`}}}),Yr=x.create`
            <section class="${({props:e})=>C(J.root,e.className)}"><h2>Key Features</h2><${G} tag="section" shadow="xs" className="${C(J.wide)}"><span class="${J.icon}" aria-hidden="true"><${Hr} width="20" height="20" /></span><h3 id="near-zero-runtime">Near-zero runtime</h3>
<p>Styles are generated once, when the module is initialized, rather than during component rendering.
  Components only read class names, which are plain strings, so rendering carries no styling cost.
  With a linked CSS file, the browser only computes the class names: no CSS is built or injected.</p></${G}><${G} tag="section" shadow="xs"><span class="${J.icon}" aria-hidden="true"><${Ur} width="20" height="20" /></span><h3 id="component-scoped-styles">Component-scoped styles</h3>
<p>Styles live in the same file as the component that uses them. Each class gets a unique generated
  name, so styles never leak between components.</p></${G}><${G} tag="section" shadow="xs"><span class="${J.icon}" aria-hidden="true"><${Wr} width="20" height="20" /></span><h3 id="stable-class-names">Stable class names</h3>
<p>Class names are hashed from the content of the styles, not from a counter or load order. Identical
  styles produce identical names on the server and in the browser, across hot reloads and repeated
  calls, so server-rendered markup always matches the client.</p></${G}><${G} tag="section" shadow="xs" className="${C(J.tall)}"><span class="${J.icon}" aria-hidden="true"><${Gr} width="20" height="20" /></span><h3 id="server-side-rendering-ssr-support">Server-side rendering (SSR) support</h3>
<p><a data-router href="/docs/ssr/"><code>StyleSheet.toString()</code></a> renders every stylesheet as <code>&lt;style&gt;</code> tags for
  the server response, or <a data-router href="/docs/ssr/#linking-a-stylesheet"><code>StyleSheet.toCSS()</code></a> writes them to
  a CSS file the page links. In the browser, stylesheets already in the page, inline or linked, are
  not injected again.</p></${G}><${G} tag="section" shadow="xs"><span class="${J.icon}" aria-hidden="true"><${Kr} width="20" height="20" /></span><h3 id="built-in-theme-management">Built-in theme management</h3>
<p><a data-router href="/docs/themes/"><code>createTheme</code></a> turns light and dark values into <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties">CSS variables</a>
  that follow the user's color scheme, or a fixed one set with <code>data-color-scheme</code>. Switching schemes
  needs no re-render.</p></${G}><${G} tag="section" shadow="xs"><span class="${J.icon}" aria-hidden="true"><${qr} width="20" height="20" /></span><h3 id="framework-agnostic-no-build-tools">Framework-agnostic, no build tools</h3>
<p><code>classes</code> maps your style keys to plain class name strings, usable with any UI library or with the
  DOM directly. Styles are plain JavaScript objects processed at runtime: no compiler, no bundler
  plugin, no CSS extraction step.</p></${G}><${G} tag="section" shadow="xs"><span class="${J.icon}" aria-hidden="true"><${Jr} width="20" height="20" /></span><h3 id="typescript-support">TypeScript support</h3>
<p>Ships with type definitions. The <code>classes</code> object is typed from your styles, so you get autocomplete
  for class names and a type error on typos. CSS properties autocomplete via <a target="_blank" href="https://github.com/frenic/csstype">csstype</a>.</p></${G}></section>
        `,{classes:Xr}=j({root:{"--rui-ink":`#abb2bf`,position:`relative`,margin:`1em 0`,"& > pre":{margin:0},"&:hover $copy, &:focus-within $copy":{opacity:1}},copy:{position:`absolute`,top:`var(--rui-spacing-xs)`,right:`var(--rui-spacing-xs)`,backgroundColor:`#282c34`,opacity:0,transition:`opacity 0.15s ease`,"@media (hover: none)":{opacity:1}},status:{position:`absolute`,width:`1px`,height:`1px`,padding:0,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,border:0}}),Zr=2e3,Y=x.create`
    <div class="${Xr.root}">
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
        <${N}
            className="${Xr.copy}"
            variant="plain"
            color="neutral"
            size="sm"
            shape="circle"
            ariaLabel="Copy code"
            handleClick="${e=>()=>e.copy()}"
        >
            ${({state:e,html:t})=>e.copied?t`<${Lr} width="16" height="16" />`:t`<${Ir} width="16" height="16" />`}
        </${N}>
        <span class="${Xr.status}" aria-live="polite">${({state:e})=>e.copied?`Copied to clipboard`:``}</span>
    </div>
`.extend({onCreate(){this.state=new l({copied:!1}),this.copiedTimeout=null},onHydrate(){this.destroyQueue.push(()=>clearTimeout(this.copiedTimeout))},async copy(){try{await navigator.clipboard.writeText(this.el.querySelector(`code`).textContent)}catch{return}this.state.copied=!0,clearTimeout(this.copiedTimeout),this.copiedTimeout=setTimeout(()=>{this.state.copied=!1},Zr)}}),{classes:Qr}=j({root:{...E(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...E(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...E(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${A(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...E(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...E(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...E(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...E(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:A(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${A(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:A(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${A(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& > h2":{fontFamily:`'Pixelify Sans Variable', var(--rui-fontFamily-heading)`}},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),$r=x.create`
            <section class="${({props:e})=>C(Qr.root,e.className)}"><h2 id="getting-started">Getting Started</h2>
<h3 id="installing-via-npm">Installing via npm</h3>
<${Y}><pre><code class="bash language-bash">\$ npm install cssfun</code></pre></${Y}>
<${Y}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> \{ css \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;</code></pre></${Y}>
<h3 id="using-native-es-modules">Using native ES modules</h3>
<p>No bundler needed: an import map points <code>cssfun</code> to the ES module build, so imports read the same as with npm.</p>
<${Y}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;importmap&quot;</span>&gt;</span><span class="language-javascript">
    \{
        <span class="hljs-string">&quot;imports&quot;</span>: \{
            <span class="hljs-string">&quot;cssfun&quot;</span>: <span class="hljs-string">&quot;https://cdn.jsdelivr.net/npm/cssfun/dist/cssfun.esm.min.js&quot;</span>
        \}
    \}
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span>

<span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;module&quot;</span>&gt;</span><span class="language-javascript">
    <span class="hljs-keyword">import</span> \{ css \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;cssfun&#x27;</span>;
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></code></pre></${Y}>
<p>The import map can also point to a copy of the file served from your own site, or to <code>https://esm.run/cssfun</code>. During development, use <code>cssfun.esm.js</code> for readable class names.</p>
<h3 id="using-the-umd-build">Using the UMD build</h3>
<p>For a classic <code>&lt;script&gt;</code> tag, the UMD build exposes the <code>CSSFUN</code> global object. It also loads as an AMD module, with RequireJS for example.</p>
<${Y}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">src</span>=<span class="hljs-string">&quot;https://cdn.jsdelivr.net/npm/cssfun/dist/cssfun.umd.min.js&quot;</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></code></pre></${Y}>
<${Y}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> \{ css \} = <span class="hljs-variable constant_">CSSFUN</span>;</code></pre></${Y}>
<p>The development build is <code>cssfun.umd.js</code>.</p>
<h3 id="create-your-styles">Create your styles</h3>
<p><code>css()</code> injects the styles and returns a <code>StyleSheet</code> instance. Its <code>classes</code> property maps class name selectors to their generated unique class name:</p>
<${Y}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> \{ classes \} = <span class="hljs-title function_">css</span>(\{
    button : \{
        backgroundColor : <span class="hljs-string">&#x27;blue&#x27;</span>,
        color : <span class="hljs-string">&#x27;white&#x27;</span>,
        padding : <span class="hljs-string">&#x27;10px&#x27;</span>,
        borderRadius : <span class="hljs-string">&#x27;5px&#x27;</span>
    \}
\});</code></pre></${Y}>
<h3 id="apply-the-styles-to-your-components">Apply the styles to your components:</h3>
<${Y}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params"></span>) =&gt; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">\{classes.button\}</span>&gt;</span>Click me<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>;</code></pre></${Y}>
<p>See <a data-router href="/docs/styles/#class-name-generation">Class name generation</a> for how the names are built.</p>
<h2 id="documentation">Documentation</h2>
<ul>
<li><a data-router href="/docs/styles/">Writing styles</a> — class name generation and the style syntax: nesting, class references, global styles and at-rules.</li>
<li><a data-router href="/docs/themes/">Themes</a> — creating a theme, color schemes and using its CSS variables.</li>
<li><a data-router href="/docs/ssr/">Server-side rendering</a> — rendering styles on the server, hydration, code splitting and Content Security Policy nonces.</li>
<li><a data-router href="/docs/extending/">Extending</a> — custom renderers, subclassing <code>StyleSheet</code> and separate registries.</li>
<li><a data-router href="/docs/typescript/">TypeScript</a> — class name inference, CSS property autocomplete and exported types.</li>
<li><a data-router href="/docs/api/">API documentation</a> — every CSSFUN function, class, method and option.</li>
<li><a target="_blank" href="https://github.com/8tentaculos/cssfun/blob/master/skills/cssfun/SKILL.md">Agent skill</a> — the API, style syntax, themes and best practices for coding agents. Install it with <code>npx skills add 8tentaculos/cssfun</code>, or copy <code>node_modules/cssfun/skills/cssfun</code> into your agent's skills folder.</li>
</ul>
<h2 id="typescript">TypeScript</h2>
<p><strong>CSSFUN</strong> ships with TypeScript declarations out of the box. The types are bundled in the package and resolved automatically. How <code>classes</code> is inferred from your styles is in the <a data-router href="/docs/typescript/">TypeScript guide</a>.</p>
<h2 id="examples">Examples</h2>
<p>The <code>example</code> folder contains various sample projects demonstrating how to use <strong>CSSFUN</strong> in
different environments and frameworks. Each example is a standalone project that you can run locally
to see <strong>CSSFUN</strong> in action.</p>
<h3 id="available-examples">Available Examples</h3>
<ul>
<li><strong><a target="_blank" href="https://github.com/8tentaculos/cssfun/tree/master/example/react">React Example</a></strong>: A basic React application demonstrating the use of <strong>CSSFUN</strong> for styling React components. <a target="_blank" href="https://plnkr.co/plunk/hLIWLlAHGsE2ojO1">Try it</a>.</li>
<li><strong><a target="_blank" href="https://github.com/8tentaculos/cssfun/tree/master/example/rasti">Rasti Example</a></strong>: A simple Rasti application illustrating how to apply <strong>CSSFUN</strong> to style Rasti components. <a target="_blank" href="https://plnkr.co/plunk/ivxPfUB5szwcuncf">Try it</a>.</li>
<li><strong><a target="_blank" href="https://github.com/8tentaculos/cssfun/tree/master/example/vanilla">Vanilla JS Example</a></strong>: A straightforward JavaScript example showing how to use <strong>CSSFUN</strong> for styling HTML components. <a target="_blank" href="https://plnkr.co/plunk/4ypn83Ru5Z6uwZew">Try it</a>.</li>
</ul></section>
        `,{classes:ei}=j(w({header:{display:`flex`,alignItems:`center`,gap:`var(--rui-spacing-xs)`,marginBottom:`var(--rui-spacing-sm)`,flexShrink:0,"&:where([data-collapsed]) $pane":{fillOpacity:0},'&:where([data-variant="solid"]) > $toggle':{opacity:1}},toggle:{width:`32px`,height:`32px`,padding:0,opacity:.65,transition:`opacity 0.2s ease`,"&:hover, &:focus-visible":{opacity:1},"&:dir(rtl) svg":{transform:`scaleX(-1)`}},pane:{fill:`currentColor`,fillOpacity:.25,transition:`fill-opacity 0.2s ease`},[T]:{toggle:{transition:`none`},pane:{transition:`none`}}})),ti=x.create`
    <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
        <path class="${ei.pane}" stroke="none" d="M4.5 4.5h4.5v15H4.5a1.5 1.5 0 0 1-1.5-1.5V6a1.5 1.5 0 0 1 1.5-1.5Z"/>
        <rect x="3" y="4.5" width="18" height="15" rx="1.5" stroke-linejoin="round"/>
        <path stroke-linecap="round" d="M9 4.5v15"/>
    </svg>
`,ni=class extends x{template(){let{props:e}=this,t=this.inject(mn),n=!!M(e,t,`collapsed`),r=M(e,t,`color`)||`neutral`,i=e.collapseButtonTitle||`Toggle sidebar`;return this.html`
            <div
                class="${C(ei.header,e.className)}"
                data-rui="aside-header"
                data-variant="${M(e,t,`variant`)||`outlined`}"
                data-color="${r}"
                data-collapsed="${n}"
            >
                <${N}
                    variant="plain"
                    color="${r}"
                    size="sm"
                    title="${i}"
                    ariaLabel="${i}"
                    ariaExpanded="${!n}"
                    ariaControls="${M(e,t,`contentId`)}"
                    className="${ei.toggle}"
                    handleClick=${e.handleToggle}
                >
                    <${ti} />
                </${N}>
            </div>
        `}},{classes:ri}=j(w({root:{position:`sticky`,top:0,alignSelf:`flex-start`,height:`100%`,maxHeight:`var(--rui-viewport-height)`,display:`flex`,flexDirection:`column`,maxWidth:`280px`,borderInlineEnd:`1px solid ${A(`var(--rui-palette-neutral-foregroundSoftLevel3)`,.5)}`,transition:`max-width 0.2s ease, padding 0.2s ease, background-color 0.2s ease, border-color 0.2s ease`,padding:`var(--rui-spacing-lg)`,"&:where([data-collapsed])":{maxWidth:`32px`,overflow:`hidden`},'&:where([data-variant="outlined"])':{borderInlineEndColor:O(`foregroundSoftLevel3`)},'&:where([data-variant="solid"])':{backgroundColor:O(`main`),borderInlineEndColor:O(`main`),color:O(`contrastMain`),"--rui-ink":O(`contrastMain`)}},content:{flex:1,minHeight:0,overflowY:`auto`,overflowX:`hidden`,opacity:1,transition:`opacity 0.2s ease, color 0.2s ease`,"&:where([data-collapsed])":{opacity:0,visibility:`hidden`}},[T]:{root:{transition:`none`},content:{transition:`none`}}})),ii=x.create`
    <div
        class="${({props:e})=>C(ri.content,e.className)}"
        data-rui="aside-content"
        id="${({props:e,inject:t})=>M(e,t(mn),`id`,`contentId`)}"
        data-collapsed="${({props:e,inject:t})=>!!M(e,t(mn),`collapsed`)}"
    >
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
    </div>
`,X=class extends x{provide(){let{props:e}=this;return{[mn]:{collapsed:!!e.collapsed,variant:e.variant||`outlined`,color:e.color||`neutral`,contentId:`rui-aside-${this.uid}-content`}}}template(){let{props:e}=this;return this.html`
            <aside
                class="${C(ri.root,e.className)}"
                data-rui="aside"
                data-variant="${e.variant||`outlined`}"
                data-color="${e.color||`neutral`}"
                data-collapsed="${!!e.collapsed}"
                aria-label="${e.ariaLabel}"
            >
                ${e.renderChildren?e.renderChildren():null}
            </aside>
        `}};X.Header=ni,X.Content=ii;var ai=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>
        </svg>
    `}),oi=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/>
        </svg>
    `}),si=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/>
        </svg>
    `}),ci=x.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
        </svg>
    `}),{classes:Z}=j({root:{display:`flex`,flexDirection:`column`,marginTop:`var(--rui-app-appBarHeight)`,minHeight:`calc(var(--rui-viewport-height) - var(--rui-app-appBarHeight))`,"& a.anchor, & h2, & h3":{scrollMarginTop:`calc(var(--rui-app-appBarHeight) * 2 + var(--rui-spacing-xs) * 6)`},'& nav a[aria-current="location"]':{color:`var(--rui-palette-neutral-foregroundLevel1)`,fontWeight:`var(--rui-fontWeight-md)`}},aside:{display:`none`,flexShrink:0,width:`280px`,position:`static`,alignSelf:`stretch`,height:`auto`,maxHeight:`none`,"&[data-collapsed]":{overflow:`clip`}},asidePanel:{position:`sticky`,top:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-lg))`,display:`flex`,flexDirection:`column`,minHeight:0,maxHeight:`calc(var(--rui-viewport-height) - var(--rui-app-appBarHeight) - var(--rui-spacing-lg) * 2)`,"& > *:last-child":{paddingBottom:`var(--rui-spacing-md)`}},content:{flex:1,minWidth:0,width:`100%`,paddingTop:`var(--rui-app-appBarHeight)`},secondaryHeader:{position:`fixed`,top:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-lg))`,left:`var(--rui-spacing-md)`,right:`var(--rui-spacing-md)`,zIndex:`calc(var(--rui-zIndex-appBar, 1000) - 1)`,display:`flex`,alignItems:`center`,justifyContent:`flex-start`,padding:`var(--rui-spacing-sm) var(--rui-spacing-md)`},docsNav:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-md)`,fontSize:`var(--rui-fontSize-md)`,lineHeight:`var(--rui-lineHeight-sm)`,marginBottom:`var(--rui-spacing-md)`,"& ul":{listStyle:`none`,padding:0,margin:0},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:0},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`},'&[aria-current="page"]':{color:`var(--rui-palette-neutral-foregroundLevel1)`,fontWeight:`var(--rui-fontWeight-lg)`}}},nestedIndex:{paddingLeft:`var(--rui-spacing-lg)`},markdownLink:{display:`inline-flex`,alignItems:`center`,gap:`var(--rui-spacing-xs)`,fontFamily:`var(--rui-fontFamily-body)`,fontSize:`var(--rui-fontSize-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-neutral-foregroundLevel2)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-neutral-foregroundLevel1)`}},pager:{display:`grid`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:`var(--rui-spacing-md)`,boxSizing:`border-box`,maxWidth:`var(--rui-app-maxWidth)`,margin:`0 auto`,padding:`var(--rui-spacing-lg) var(--rui-spacing-lg) calc(var(--rui-spacing-xxxxl) * 2)`},pagerLink:{display:`grid`,gap:`var(--rui-spacing-xxs)`,padding:`var(--rui-spacing-md) var(--rui-spacing-lg)`,border:`1px solid ${A(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,borderRadius:`var(--rui-borderRadius-md)`,textDecoration:`none`,color:`var(--rui-palette-neutral-foregroundLevel1)`,transition:`border-color 0.15s ease`,"&:hover":{borderColor:`var(--rui-palette-primary-main)`},"&:focus-visible":{outline:`2px solid var(--rui-palette-primary-main)`,outlineOffset:`2px`},"& span":{display:`inline-flex`,alignItems:`center`,gap:`var(--rui-spacing-xs)`,fontSize:`var(--rui-fontSize-sm)`,color:`var(--rui-palette-neutral-foregroundLevel3)`},"& strong":{fontFamily:`var(--rui-fontFamily-heading)`,fontWeight:`var(--rui-fontWeight-lg)`,color:`var(--rui-palette-primary-foregroundMain)`}},pagerNext:{gridColumn:2,textAlign:`end`,"& span":{justifyContent:`flex-end`}},[ln(`sm`)]:{$root:{flexDirection:`row`,"& a.anchor, & h2, & h3":{scrollMarginTop:`var(--rui-app-appBarHeight)`}},$aside:{display:`flex`},$content:{flex:1,minWidth:0,paddingTop:0,paddingLeft:`var(--rui-spacing-xl)`,paddingRight:`var(--rui-spacing-xl)`},$secondaryHeader:{display:`none`}}}),li=x.create`
    <nav class="${Z.docsNav}" aria-label="Documentation pages">
        <ul>
            ${({props:e,html:t})=>e.pages.map(n=>{let r=R(e.location)===n.slug;return t`<li>
                    <a
                        href="${I(n.slug)}"
                        data-router
                        aria-current="${r?`page`:null}"
                    >${n.title}</a>
                    ${r&&n.Index?t`<${n.Index} className="${Z.nestedIndex}" />`:null}
                </li>`})}
        </ul>
    </nav>
`,ui=x.create`
    <a
        class="${Z.markdownLink}"
        href="${({props:e})=>Mn(e.slug)}"
        type="text/markdown"
    >
        <${oi} width="16" height="16" />
        View as Markdown
    </a>
`,di=x.create`
    <nav class="${Z.pager}" aria-label="Previous and next pages" data-pagefind-ignore>
        ${({props:e,html:t})=>{let n=e.pages.findIndex(t=>t.slug===e.slug),r=e.pages[n-1],i=e.pages[n+1];return[r?t`<a class="${Z.pagerLink}" href="${I(r.slug)}" data-router rel="prev">
                    <span><${si} width="14" height="14" />Previous</span>
                    <strong>${r.title}</strong>
                </a>`:null,i?t`<a class="${C(Z.pagerLink,Z.pagerNext)}" href="${I(i.slug)}" data-router rel="next">
                    <span>Next<${ci} width="14" height="14" /></span>
                    <strong>${i.title}</strong>
                </a>`:null]}}
    </nav>
`,fi=e=>{let{pages:t}=e,n=t.length>1,r=(e,r)=>{let i=t.find(e=>e.slug===R(r));return e`
            ${n?e`<${li} pages=${t} location=${r} />`:i?.Index?e`<${i.Index} />`:null}
            ${i?e`<${ui} slug="${i.slug}" />`:null}
        `},i=x.create`
        <div class="${Z.root}">
            <${X}
                className="${Z.aside}"
                ariaLabel="Documentation"
                collapsed="${({state:e})=>e.collapsed}"
            >
                <div class="${Z.asidePanel}">
                    <${X.Header}
                        collapseButtonTitle="Toggle sidebar"
                        handleToggle="${({state:e})=>()=>{e.collapsed=!e.collapsed}}"
                    />
                    <${X.Content}>
                        ${({props:e,html:t})=>r(t,e.location)}
                    </${X.Content}>
                </div>
            </${X}>
            <${G}
                className="${Z.secondaryHeader}"
                color="neutral"
            >
                <${N}
                    label="Index"
                    variant="plain"
                    color="neutral"
                    ariaHaspopup="dialog"
                    renderLeftIcon="${({html:e})=>()=>e`<${ai} />`}"
                    handleClick="${({state:e})=>()=>{e.dialogOpen=!0}}"
                />
            </${G}>
            ${({state:e,props:t,inject:n,html:i})=>e.dialogOpen&&!n(fn).sm?i`<${F}
                    handleClose=${()=>{e.dialogOpen=!1}}
                    shadow="lg"
                >
                    <${F.Header} title="Index" closeButton />
                    <${F.Content}>
                        <div onClick=${t=>{t.target.closest(`a`)&&(e.dialogOpen=!1)}}>
                            ${r(i,t.location)}
                        </div>
                    </${F.Content}>
                </${F}>`:null}
            <main
                class="${Z.content}"
                data-pagefind-body
                data-pagefind-meta="${({props:e})=>`title:${t.find(t=>t.slug===R(e.location))?.title??``}`}"
            >
                ${({props:e,html:n})=>{let r=t.find(t=>t.slug===R(e.location));return r?n`<${r.Content.Component} />`:null}}
                ${({props:e,html:r})=>n?r`<${di} pages=${t} slug="${R(e.location)}" />`:null}
            </main>
        </div>
    `.extend({onCreate(){this.state=new l({collapsed:!1,dialogOpen:!1})},onHydrate(){this.currentSectionId=null;let e=null,t=()=>{e===null&&(e=requestAnimationFrame(()=>{e=null,this.updateCurrentSection()}))};window.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),this.destroyQueue.push(()=>{window.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),e!==null&&cancelAnimationFrame(e)}),this.updateCurrentSection()},onUpdate(){this.updateCurrentSection()},updateCurrentSection(){let e=[...this.el.querySelectorAll(`nav[aria-label="On this page"] a[href*="#"]`)],t=e=>decodeURIComponent(e.hash.slice(1)),n=[...new Set(e.map(t))].map(e=>document.getElementById(e)).filter(Boolean),r=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-1,i=window.innerHeight/3,a=r?n[n.length-1]:n.findLast(e=>e.getBoundingClientRect().top<=i);e.forEach(e=>{a&&t(e)===a.id?e.setAttribute(`aria-current`,`location`):e.removeAttribute(`aria-current`)});let o=a?.id??null;if(o===this.currentSectionId)return;this.currentSectionId=o;let s=this.el.querySelector(`[data-rui="aside-content"] a[aria-current="location"]`),c=s?.closest(`[data-rui="aside-content"]`);if(!c)return;let l=s.getBoundingClientRect(),u=c.getBoundingClientRect();(l.top<u.top||l.bottom>u.bottom)&&(c.scrollTop+=l.top-u.top-c.clientHeight/2)}});return i.pages=t,i},pi=[],Q=(e,t)=>{let n=null,r={source:t,Component:null,load(){return n??=e().then(e=>{r.Component=e.default},e=>{throw n=null,e}),n}};return pi.push(r),r},{classes:mi}=j({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`}}}),hi=x.create`
            <nav aria-label="On this page" class="${({props:e})=>C(mi.root,e.className)}"><ul><li><a href="/docs/styles/#class-name-generation">Class name generation</a><ul><li><a href="/docs/styles/#which-selectors-get-a-class">Which selectors get a class</a></li><li><a href="/docs/styles/#stable-across-environments">Stable across environments</a></li><li><a href="/docs/styles/#name-format">Name format</a></li></ul></li><li><a href="/docs/styles/#style-syntax">Style syntax</a><ul><li><a href="/docs/styles/#camelized-keys-will-be-transformed-to-dashed-keys">Camelized keys will be transformed to dashed keys</a></li><li><a href="/docs/styles/#nested-selectors-will-be-expanded">Nested selectors will be expanded</a></li><li><a href="/docs/styles/#class-references-will-be-replaced-by-the-generated-class-name">Class references will be replaced by the generated class name</a></li><li><a href="/docs/styles/#global-selectors-will-be-rendered-as-global-styles">Global selectors will be rendered as global styles</a></li><li><a href="/docs/styles/#at-rules">At-rules</a></li></ul></li></ul></nav>
        `,{classes:gi}=j({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`}}}),_i=x.create`
            <nav aria-label="On this page" class="${({props:e})=>C(gi.root,e.className)}"><ul><li><a href="/docs/themes/#creating-a-theme">Creating a theme</a></li><li><a href="/docs/themes/#customizing-the-theme">Customizing the theme</a><ul><li><a href="/docs/themes/#color-scheme">Color scheme</a></li><li><a href="/docs/themes/#css-variables-prefix">CSS variables prefix</a></li></ul></li><li><a href="/docs/themes/#applying-the-theme-class">Applying the theme class</a></li><li><a href="/docs/themes/#using-theme-variables-in-styles">Using theme variables in styles</a></li></ul></nav>
        `,{classes:vi}=j({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`}}}),yi=x.create`
            <nav aria-label="On this page" class="${({props:e})=>C(vi.root,e.className)}"><ul><li><a href="/docs/ssr/#hydration">Hydration</a></li><li><a href="/docs/ssr/#what-stylesheettostring-renders">What <code>StyleSheet.toString()</code> renders</a></li><li><a href="/docs/ssr/#code-splitting">Code splitting</a><ul><li><a href="/docs/ssr/#rendering-the-same-styles-for-every-page">Rendering the same styles for every page</a></li><li><a href="/docs/ssr/#order-between-stylesheets">Order between StyleSheets</a></li><li><a href="/docs/ssr/#global-styles-and-themes">Global styles and themes</a></li></ul></li><li><a href="/docs/ssr/#content-security-policy-csp">Content Security Policy (CSP)</a><ul><li><a href="/docs/ssr/#on-the-server">On the server</a></li><li><a href="/docs/ssr/#in-the-browser">In the browser</a></li><li><a href="/docs/ssr/#pre-rendered-pages">Pre-rendered pages</a></li><li><a href="/docs/ssr/#nonce-on-the-server-only">Nonce on the server only</a></li><li><a href="/docs/ssr/#scoped-alternative-a-subclass">Scoped alternative: a subclass</a></li></ul></li><li><a href="/docs/ssr/#rendering-registered-styles">Rendering registered styles</a></li><li><a href="/docs/ssr/#linking-a-stylesheet">Linking a stylesheet</a><ul><li><a href="/docs/ssr/#serving-the-file-from-the-server">Serving the file from the server</a></li><li><a href="/docs/ssr/#several-files">Several files</a></li><li><a href="/docs/ssr/#order">Order</a></li><li><a href="/docs/ssr/#csp">CSP</a></li></ul></li></ul></nav>
        `,{classes:bi}=j({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`}}}),xi=x.create`
            <nav aria-label="On this page" class="${({props:e})=>C(bi.root,e.className)}"><ul><li><a href="/docs/extending/#renderers">Renderers</a><ul><li><a href="/docs/extending/#custom-renderers">Custom renderers</a></li></ul></li><li><a href="/docs/extending/#subclassing--dynamic-values">Subclassing &amp; dynamic values</a></li></ul></nav>
        `,{classes:Si}=j({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`}}}),Ci=x.create`
            <nav aria-label="On this page" class="${({props:e})=>C(Si.root,e.className)}"><ul><li><a href="/docs/typescript/#class-name-inference">Class name inference</a></li><li><a href="/docs/typescript/#css-property-autocomplete">CSS property autocomplete</a></li><li><a href="/docs/typescript/#exported-types">Exported types</a></li></ul></nav>
        `,{classes:wi}=j({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& > ul > li":{fontSize:`var(--rui-fontSize-md)`,fontWeight:`var(--rui-fontWeight-md)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`,marginTop:`var(--rui-spacing-xs)`,fontSize:`var(--rui-fontSize-sm)`,fontWeight:`var(--rui-fontWeight-sm)`}}}),Ti=x.create`
            <nav aria-label="On this page" class="${({props:e})=>C(wi.root,e.className)}"><p>Classes</p>
<ul>
<li><a href="/docs/api/#stylesheet">StyleSheet</a><ul>
<li><a href="/docs/api/#new_stylesheet_new">new StyleSheet(styles, [options])</a></li>
<li><em>instance</em><ul>
<li><a href="/docs/api/#stylesheet__preinitialize">.preinitialize(styles, [options])</a></li>
<li><a href="/docs/api/#stylesheet__generateuid">.generateUid()</a></li>
<li><a href="/docs/api/#stylesheet__generateclassname">.generateClassName(className, index)</a></li>
<li><a href="/docs/api/#stylesheet__render">.render()</a></li>
<li><a href="/docs/api/#stylesheet__tostring">.toString()</a></li>
<li><a href="/docs/api/#stylesheet__shouldattachtodom">.shouldAttachToDOM()</a></li>
<li><a href="/docs/api/#stylesheet__attach">.attach()</a></li>
<li><a href="/docs/api/#stylesheet__destroy">.destroy()</a></li></ul></li>
<li><em>static</em><ul>
<li><a href="/docs/api/#stylesheet_prefix">.prefix</a></li>
<li><a href="/docs/api/#stylesheet_indent">.indent</a></li>
<li><a href="/docs/api/#stylesheet_registry">.registry</a></li>
<li><a href="/docs/api/#stylesheet_debug">.debug</a></li>
<li><a href="/docs/api/#stylesheet_tostring">.toString()</a></li>
<li><a href="/docs/api/#stylesheet_tocss">.toCSS()</a></li>
<li><a href="/docs/api/#stylesheet_getlinkattributes">.getLinkAttributes()</a></li>
<li><a href="/docs/api/#stylesheet_destroy">.destroy()</a></li></ul></li></ul></li>
</ul>
<p>Functions</p>
<ul>
<li><a href="/docs/api/#createtheme">createTheme(themes, [options])</a></li>
<li><a href="/docs/api/#css">css(styles, [options])</a></li>
</ul>
</nav>
        `,Ei=`modulepreload`,Di=function(e){return`/`+e},Oi={},ki=function(e){return e.pathname.endsWith(`.css`)},Ai=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},$=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Di(t,n);let r=s(t),i=ki(r);return Ai(Oi,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Ei,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ji=[{slug:`styles`,title:`Writing styles`,description:`Class name generation and the style syntax: nesting, class references, global styles and at-rules.`,modified:`2026-12-01`,Index:hi,Content:Q(()=>$(()=>import(`./Styles-BpPfmCkr.js`),__vite__mapDeps([0,1])),`src/Styles.js`)},{slug:`themes`,title:`Themes`,description:`Creating a theme, color schemes and using its CSS variables.`,modified:`2026-12-01`,Index:_i,Content:Q(()=>$(()=>import(`./Themes-Bw0XFF3d.js`),[]),`src/Themes.js`)},{slug:`ssr`,title:`Server-side rendering`,description:`Rendering styles on the server, hydration, code splitting and Content Security Policy nonces.`,modified:`2026-12-01`,Index:yi,Content:Q(()=>$(()=>import(`./Ssr-CXiZAEzo.js`),[]),`src/Ssr.js`)},{slug:`extending`,title:`Extending`,description:`Custom renderers, subclassing StyleSheet and separate registries.`,modified:`2026-12-01`,Index:xi,Content:Q(()=>$(()=>import(`./Extending-DUOJLven.js`),[]),`src/Extending.js`)},{slug:`typescript`,title:`TypeScript`,description:`Class name inference, CSS property autocomplete and exported types.`,modified:`2026-12-01`,Index:Ci,Content:Q(()=>$(()=>import(`./TypeScript-W4Wmq31G.js`),[]),`src/TypeScript.js`)},{slug:`api`,title:`API`,description:`Every CSSFUN function, class, method and option.`,modified:`2026-12-01`,Index:Ti,Content:Q(()=>$(()=>import(`./Api-DD-RozeO.js`),__vite__mapDeps([2,1])),`src/Api.js`)}],Mi=fi({pages:ji}),Ni=`0.4.1`,Pi=`https://github.com/8tentaculos/cssfun`,Fi=`https://www.npmjs.com/package/cssfun`,{AppBar:Ii,AppBarMenuContent:Li}=jr({docsHref:I(ji[0].slug),logoAlt:`CSSFUN`,playgroundUrl:`https://plnkr.co/edit/hLIWLlAHGsE2ojO1?preview`,githubUrl:Pi,npmUrl:Fi,version:Ni,changelogUrl:`${Pi}/blob/master/CHANGELOG.md`}),Ri=Hn({title:`CSSFUN`,alternateName:`cssfun`,tagline:`Near-zero runtime CSS-in-JS library`,description:`Near-zero runtime CSS-in-JS library. Write modular CSS within your JavaScript code with built-in themes and SSR support.`,siteUrl:`https://cssfun.js.org`,githubUrl:Pi,npmUrl:Fi,version:Ni,AppBar:Ii,AppBarMenuContent:Li,Cover:Vr,Features:Yr,Readme:$r,AboutSite:Pr({projectName:`CSSFUN`,projectGithubUrl:Pi}),Docs:Mi,docsPages:ji,Footer:Fr({licenseUrl:`${Pi}/blob/master/LICENSE`,startYear:2024})});Ri.route(window.__APP_OPTIONS__.url).then(({model:e,router:t})=>Ri.mount({model:e,router:t},document.getElementById(`root`),!0),e=>console.error(`Could not load the page to hydrate it`,e));export{O as a,w as c,x as d,un as i,E as l,gn as n,j as o,A as r,D as s,Y as t,C as u};