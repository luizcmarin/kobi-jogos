(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={name:`jogos`,displayName:`Kobi Jogos`,apiEndpoint:``,themeColor:`#b3201f`,targets:[`pwa`],features:{kobijong:!0,sudoku:!0,bicharada:!0,blocos:!0,fliperama:!0,toupeiras:!0,cobrinha:!0,memoria:!0,minas:!0,frutas:!0,cacapalavras:!0,tintas:!0,caixas:!0,feira:!0,paciencia:!0,damas:!0,sobre:!0}},t=Symbol.for(`kobi.basePath`),n=globalThis;function r(e){n[t]=e}function i(e=``){if(!n[t]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));r(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(n[t]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var a=Object.create,o=Object.defineProperty,s=Object.getOwnPropertyDescriptor,c=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),l=e=>{throw TypeError(e)},u=(e,t,n)=>t in e?o(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,d=(e,t)=>o(e,`name`,{value:t,configurable:!0}),f=e=>[,,,a(e?.[c(`metadata`)]??null)],p=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],m=e=>e!==void 0&&typeof e!=`function`?l(`Function expected`):e,ee=(e,t,n,r,i)=>({kind:p[e],name:t,metadata:r,addInitializer:e=>n._?l(`Already initialized`):i.push(m(e||null))}),te=(e,t)=>u(t,c(`metadata`),e[3]),h=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},g=(e,t,n,r,i,a)=>{var c,u,f,h,g,_=t&7,ne=!!(t&8),v=!!(t&16),se=_>3?e.length+1:_?ne?1:2:0,y=p[_+5],ce=_>3&&(e[se-1]=[]),le=e[se]||(e[se]=[]),ue=_&&(!v&&!ne&&(i=i.prototype),_<5&&(_>3||!v)&&s(_<4?i:{get[n](){return ie(this,a)},set[n](e){return ae(this,a,e)}},n));_?v&&_<4&&d(a,(_>2?`set `:_>1?`get `:``)+n):d(i,n);for(var de=r.length-1;de>=0;de--)h=ee(_,n,f={},e[3],le),_&&(h.static=ne,h.private=v,g=h.access={has:v?e=>re(i,e):e=>n in e},_^3&&(g.get=v?e=>(_^1?ie:oe)(e,i,_^4?a:ue.get):e=>e[n]),_>2&&(g.set=v?(e,t)=>ae(e,i,t,_^4?a:ue.set):(e,t)=>e[n]=t)),u=(0,r[de])(_?_<4?v?a:ue[y]:_>4?void 0:{get:ue.get,set:ue.set}:i,h),f._=1,_^4||u===void 0?m(u)&&(_>4?ce.unshift(u):_?v?a=u:ue[y]=u:i=u):typeof u!=`object`||!u?l(`Object expected`):(m(c=u.get)&&(ue.get=c),m(c=u.set)&&(ue.set=c),m(c=u.init)&&ce.unshift(c));return _||te(e,i),ue&&o(i,n,ue),v?_^4?a:ue:i},_=(e,t,n)=>u(e,typeof t==`symbol`?t:t+``,n),ne=(e,t,n)=>t.has(e)||l(`Cannot `+n),re=(e,t)=>Object(t)===t?e.has(t):l(`Cannot use the "in" operator on this value`),ie=(e,t,n)=>(ne(e,t,`read from private field`),n?n.call(e):t.get(e)),v=(e,t,n)=>t.has(e)?l(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ae=(e,t,n,r)=>(ne(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),oe=(e,t,n)=>(ne(e,t,`access private method`),n);function se(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function y(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}var ce=globalThis,le=ce.ShadowRoot&&(ce.ShadyCSS===void 0||ce.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ue=Symbol(),de=new WeakMap,fe=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ue)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(le&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=de.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&de.set(t,e))}return e}toString(){return this.cssText}},pe=e=>new fe(typeof e==`string`?e:e+``,void 0,ue),me=(e,...t)=>new fe(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,ue),he=(e,t)=>{if(le)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ce.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ge=le?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return pe(t)})(e):e,{is:_e,defineProperty:ve,getOwnPropertyDescriptor:ye,getOwnPropertyNames:be,getOwnPropertySymbols:xe,getPrototypeOf:Se}=Object,Ce=globalThis,we=Ce.trustedTypes,Te=we?we.emptyScript:``,Ee=Ce.reactiveElementPolyfillSupport,et=(e,t)=>e,tt={toAttribute(e,t){switch(t){case Boolean:e=e?Te:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},nt=(e,t)=>!_e(e,t),rt={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:nt};Symbol.metadata??=Symbol(`metadata`),Ce.litPropertyMetadata??=new WeakMap;var it=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=rt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ve(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ye(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??rt}static _$Ei(){if(this.hasOwnProperty(et(`elementProperties`)))return;let e=Se(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(et(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(et(`properties`))){let e=this.properties,t=[...be(e),...xe(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ge(e))}else e!==void 0&&t.push(ge(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return he(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?tt:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?tt:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??nt)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};it.elementStyles=[],it.shadowRootOptions={mode:`open`},it[et(`elementProperties`)]=new Map,it[et(`finalized`)]=new Map,Ee?.({ReactiveElement:it}),(Ce.reactiveElementVersions??=[]).push(`2.1.2`);var at=globalThis,ot=e=>e,st=at.trustedTypes,ct=st?st.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,lt=`$lit$`,ut=`lit$${Math.random().toFixed(9).slice(2)}$`,dt=`?`+ut,ft=`<${dt}>`,pt=document,mt=()=>pt.createComment(``),ht=e=>e===null||typeof e!=`object`&&typeof e!=`function`,gt=Array.isArray,_t=e=>gt(e)||typeof e?.[Symbol.iterator]==`function`,vt=`[ 	
\f\r]`,yt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,bt=/-->/g,xt=/>/g,St=RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),Ct=/'/g,wt=/"/g,Tt=/^(?:script|style|textarea|title)$/i,b=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),Et=Symbol.for(`lit-noChange`),x=Symbol.for(`lit-nothing`),en=new WeakMap,tn=pt.createTreeWalker(pt,129);function nn(e,t){if(!gt(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ct===void 0?t:ct.createHTML(t)}var rn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=yt;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===yt?c[1]===`!--`?o=bt:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=St):(Tt.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=St):o=xt:o===St?c[0]===`>`?(o=i??yt,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?St:c[3]===`"`?wt:Ct):o===wt||o===Ct?o=St:o===bt||o===xt?o=yt:(o=St,i=void 0);let d=o===St&&e[t+1].startsWith(`/>`)?` `:``;a+=o===yt?n+ft:l>=0?(r.push(s),n.slice(0,l)+lt+n.slice(l)+ut+d):n+ut+(l===-2?t:d)}return[nn(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},an=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=rn(t,n);if(this.el=e.createElement(l,r),tn.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=tn.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(lt)){let t=u[o++],n=i.getAttribute(e).split(ut),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?un:r[1]===`?`?dn:r[1]===`@`?fn:ln}),i.removeAttribute(e)}else e.startsWith(ut)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Tt.test(i.tagName)){let e=i.textContent.split(ut),t=e.length-1;if(t>0){i.textContent=st?st.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],mt()),tn.nextNode(),c.push({type:2,index:++a});i.append(e[t],mt())}}}else if(i.nodeType===8){if(i.data===dt)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(ut,e+1))!==-1;)c.push({type:7,index:a}),e+=ut.length-1}}a++}}static createElement(e,t){let n=pt.createElement(`template`);return n.innerHTML=e,n}};function on(e,t,n=e,r){if(t===Et)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=ht(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=on(e,i._$AS(e,t.values),i,r)),t}var sn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??pt).importNode(t,!0);tn.currentNode=r;let i=tn.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new cn(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new pn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=tn.nextNode(),a++)}return tn.currentNode=pt,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},cn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=on(this,e,t),ht(e)?e===x||e==null||e===``?(this._$AH!==x&&this._$AR(),this._$AH=x):e!==this._$AH&&e!==Et&&this._(e):e._$litType$===void 0?e.nodeType===void 0?_t(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==x&&ht(this._$AH)?this._$AA.nextSibling.data=e:this.T(pt.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=an.createElement(nn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new sn(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=en.get(e.strings);return t===void 0&&en.set(e.strings,t=new an(e)),t}k(t){gt(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(mt()),this.O(mt()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ot(e).nextSibling;ot(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ln=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=x}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=on(this,e,t,0),(a=!ht(e)||e!==this._$AH&&e!==Et)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=on(this,r[n+o],t,o))===Et&&(s=this._$AH[o]),a||=!ht(s)||s!==this._$AH[o],s===x?e=x:e!==x&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},un=class extends ln{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}},dn=class extends ln{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}},fn=class extends ln{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=on(this,e,t,0)??x)===Et)return;let n=this._$AH,r=e===x&&n!==x||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==x&&(n===x||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},pn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){on(this,e)}},mn={M:lt,P:ut,A:dt,C:1,L:rn,R:sn,D:_t,V:on,I:cn,H:ln,N:dn,U:fn,B:un,F:pn};(0,at.litHtmlPolyfillSupport)?.(an,cn),(at.litHtmlVersions??=[]).push(`3.3.3`);var hn=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new cn(t.insertBefore(mt(),e),e,void 0,n??{})}return i._$AI(e),i},gn=globalThis,_n=class extends it{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=hn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Et}};_n._$litElement$=!0,_n.finalized=!0,gn.litElementHydrateSupport?.({LitElement:_n}),(0,gn.litElementPolyfillSupport)?.({LitElement:_n}),(gn.litElementVersions??=[]).push(`4.2.2`);var vn;function yn(){if(vn===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return vn()}var bn=()=>{};function xn(){bn()}function Sn(){return b`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${yn().erro.naoEncontrado}</h2>
      <p>${yn().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>y(`home`)}>
        ${yn().emBreve.voltar}
      </kk-button>
    </div>
  `}function Cn(e,t){let n=!0;(function(e){addEventListener(`hashchange`,()=>e(se())),e(se())})(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}var wn=null,Tn=new Set;function En(){for(let e of[...Tn])e()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,function(e){e.preventDefault(),wn=e,En()}),window.addEventListener(`appinstalled`,()=>{wn=null,En()}));function er(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}async function tr(){let e=wn;if(e===null)return!1;wn=null,En();let{outcome:t}=await e.prompt();return t===`accepted`}var nr=globalThis,rr=nr.ShadowRoot&&(nr.ShadyCSS===void 0||nr.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ir=Symbol(),ar=new WeakMap,or=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ir)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(rr&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ar.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ar.set(t,e))}return e}toString(){return this.cssText}},sr=e=>new or(typeof e==`string`?e:e+``,void 0,ir),cr=(e,t)=>{if(rr)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=nr.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},lr=rr?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return sr(t)})(e):e,{is:ur,defineProperty:dr,getOwnPropertyDescriptor:fr,getOwnPropertyNames:pr,getOwnPropertySymbols:mr,getPrototypeOf:hr}=Object,gr=globalThis,_r=gr.trustedTypes,vr=_r?_r.emptyScript:``,yr=gr.reactiveElementPolyfillSupport,br=(e,t)=>e,xr={toAttribute(e,t){switch(t){case Boolean:e=e?vr:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Sr=(e,t)=>!ur(e,t),Cr={attribute:!0,type:String,converter:xr,reflect:!1,useDefault:!1,hasChanged:Sr};Symbol.metadata??=Symbol(`metadata`),gr.litPropertyMetadata??=new WeakMap;var wr=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Cr){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&dr(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=fr(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Cr}static _$Ei(){if(this.hasOwnProperty(br(`elementProperties`)))return;let e=hr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(br(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(br(`properties`))){let e=this.properties,t=[...pr(e),...mr(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(lr(e))}else e!==void 0&&t.push(lr(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return cr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?xr:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?xr:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??Sr)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};wr.elementStyles=[],wr.shadowRootOptions={mode:`open`},wr[br(`elementProperties`)]=new Map,wr[br(`finalized`)]=new Map,yr?.({ReactiveElement:wr}),(gr.reactiveElementVersions??=[]).push(`2.1.2`);var Tr=globalThis,Er=e=>e,ei=Tr.trustedTypes,ti=ei?ei.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ni=`$lit$`,ri=`lit$${Math.random().toFixed(9).slice(2)}$`,ii=`?`+ri,ai=`<${ii}>`,oi=document,si=()=>oi.createComment(``),ci=e=>e===null||typeof e!=`object`&&typeof e!=`function`,li=Array.isArray,ui=e=>li(e)||typeof e?.[Symbol.iterator]==`function`,di=`[ 	
\f\r]`,fi=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,pi=/-->/g,mi=/>/g,hi=RegExp(`>|${di}(?:([^\\s"'>=/]+)(${di}*=${di}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),gi=/'/g,_i=/"/g,vi=/^(?:script|style|textarea|title)$/i,yi=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),S=yi(1),C=yi(2),bi=Symbol.for(`lit-noChange`),w=Symbol.for(`lit-nothing`),xi=new WeakMap,Si=oi.createTreeWalker(oi,129);function Ci(e,t){if(!li(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ti===void 0?t:ti.createHTML(t)}var wi=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=fi;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===fi?c[1]===`!--`?o=pi:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=hi):(vi.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=hi):o=mi:o===hi?c[0]===`>`?(o=i??fi,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?hi:c[3]===`"`?_i:gi):o===_i||o===gi?o=hi:o===pi||o===mi?o=fi:(o=hi,i=void 0);let d=o===hi&&e[t+1].startsWith(`/>`)?` `:``;a+=o===fi?n+ai:l>=0?(r.push(s),n.slice(0,l)+ni+n.slice(l)+ri+d):n+ri+(l===-2?t:d)}return[Ci(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Ti=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=wi(t,n);if(this.el=e.createElement(l,r),Si.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Si.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ni)){let t=u[o++],n=i.getAttribute(e).split(ri),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?ra:r[1]===`?`?ia:r[1]===`@`?aa:na}),i.removeAttribute(e)}else e.startsWith(ri)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(vi.test(i.tagName)){let e=i.textContent.split(ri),t=e.length-1;if(t>0){i.textContent=ei?ei.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],si()),Si.nextNode(),c.push({type:2,index:++a});i.append(e[t],si())}}}else if(i.nodeType===8){if(i.data===ii)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(ri,e+1))!==-1;)c.push({type:7,index:a}),e+=ri.length-1}}a++}}static createElement(e,t){let n=oi.createElement(`template`);return n.innerHTML=e,n}};function Ei(e,t,n=e,r){if(t===bi)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=ci(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=Ei(e,i._$AS(e,t.values),i,r)),t}var ea=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??oi).importNode(t,!0);Si.currentNode=r;let i=Si.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new ta(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new oa(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Si.nextNode(),a++)}return Si.currentNode=oi,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},ta=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=w,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Ei(this,e,t),ci(e)?e===w||e==null||e===``?(this._$AH!==w&&this._$AR(),this._$AH=w):e!==this._$AH&&e!==bi&&this._(e):e._$litType$===void 0?e.nodeType===void 0?ui(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==w&&ci(this._$AH)?this._$AA.nextSibling.data=e:this.T(oi.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Ti.createElement(Ci(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ea(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=xi.get(e.strings);return t===void 0&&xi.set(e.strings,t=new Ti(e)),t}k(t){li(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(si()),this.O(si()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Er(e).nextSibling;Er(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},na=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=w,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=w}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=Ei(this,e,t,0),(a=!ci(e)||e!==this._$AH&&e!==bi)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=Ei(this,r[n+o],t,o))===bi&&(s=this._$AH[o]),a||=!ci(s)||s!==this._$AH[o],s===w?e=w:e!==w&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===w?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},ra=class extends na{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===w?void 0:e}},ia=class extends na{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==w)}},aa=class extends na{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=Ei(this,e,t,0)??w)===bi)return;let n=this._$AH,r=e===w&&n!==w||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==w&&(n===w||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},oa=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Ei(this,e)}},sa={M:ni,P:ri,A:ii,C:1,L:wi,R:ea,D:ui,V:Ei,I:ta,H:na,N:ia,U:aa,B:ra,F:oa};(0,Tr.litHtmlPolyfillSupport)?.(Ti,ta),(Tr.litHtmlVersions??=[]).push(`3.3.3`);var ca=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new ta(t.insertBefore(si(),e),e,void 0,n??{})}return i._$AI(e),i},la=globalThis,ua=class extends wr{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ca(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return bi}};ua._$litElement$=!0,ua.finalized=!0,la.litElementHydrateSupport?.({LitElement:ua}),(0,la.litElementPolyfillSupport)?.({LitElement:ua}),(la.litElementVersions??=[]).push(`4.2.2`);var da={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},fa=e=>(...t)=>({_$litDirective$:e,values:t}),pa=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:ma}=sa,ha=e=>e,ga=()=>document.createComment(``),_a=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new ma(r.insertBefore(ga(),i),r.insertBefore(ga(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=ha(e).nextSibling;ha(r).insertBefore(e,i),e=t}}}return n},va=(e,t,n=e)=>(e._$AI(t,n),e),ya={},ba=(e,t=ya)=>e._$AH=t,xa=e=>e._$AH,Sa=e=>{e._$AR(),e._$AA.remove()},Ca=fa(class extends pa{constructor(){super(...arguments),this.key=w}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(ba(e),this.key=t),n}}),wa=[100,115,130,150],Ta={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},Ea=`kk-a11y-`;function eo(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${Ea}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function to(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&wa.includes(t)&&(i[e]=t)}return i}function no(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...eo(e))}var ro={...Ta,vibrar:!1};function io(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function ao({acessibilidade:e,tema:t,notificar:n,frases:r}){let{lerAcessibilidade:i,mudarAcessibilidade:a}=e;function o(e){a(e),xn()}function s(e,t,n){return b`
      <kk-switch
        class="kk-acessibilidade__opcao"
        name=${e}
        help-text=${n}
        ?checked=${i()[e]}
        @kk-change=${t=>{o({[e]:t.target.checked})}}
      >
        ${t}
      </kk-switch>
    `}function c(e,t,n){return b`
      <div class="kk-acessibilidade__sistema">
        <kk-icon name=${e}></kk-icon>
        <div>
          <strong>${t}</strong>
          <p>${n}</p>
        </div>
      </div>
    `}let l=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return b`
    <div class="kk-acessibilidade">
      <p class="kk-acessibilidade__intro">${r.intro}</p>

      <h3 class="secao"><kk-icon name="eye"></kk-icon>${r.visao}</h3>
      ${function(){let e=i().texto;return b`
      <div class="kk-acessibilidade__opcao">
        <span class="kk-acessibilidade__rotulo" id="a11y-texto">${r.texto}</span>
        <div class="kk-acessibilidade__graus" role="radiogroup" aria-labelledby="a11y-texto">
          ${wa.map(t=>b`
              <button
                type="button"
                class="chip kk-acessibilidade__grau"
                role="radio"
                aria-checked=${t===e}
                ?data-ativo=${t===e}
                data-grau=${t}
                style="font-size: ${t/100}em"
                @click=${()=>o({texto:t})}
              >
                ${r.grau(t)}
              </button>
            `)}
        </div>
        <p class="kk-acessibilidade__ajuda">${r.textoAjuda}</p>
      </div>
    `}()} ${b`
      <kk-switch
        class="kk-acessibilidade__opcao"
        help-text=${r.temaAjuda}
        ?checked=${t.temaAtual()===`escuro`}
        @kk-change=${e=>{t.aplicarTema(e.target.checked?`escuro`:`claro`),xn()}}
      >
        ${r.tema}
      </kk-switch>
    `}
      ${s(`contraste`,r.contraste,r.contrasteAjuda)}
      ${s(`sublinhar`,r.sublinhar,r.sublinharAjuda)}
      ${s(`espacamento`,r.espacamento,r.espacamentoAjuda)}

      <h3 class="secao"><kk-icon name="player-pause"></kk-icon>${r.movimentoSecao}</h3>
      ${s(`movimento`,r.movimento,r.movimentoAjuda)}
      ${l?b`<p class="kk-acessibilidade__nota">${r.movimentoSistema}</p>`:x}

      <h3 class="secao"><kk-icon name="hand-finger"></kk-icon>${r.toqueSecao}</h3>
      ${s(`alvos`,r.alvos,r.alvosAjuda)} ${s(`foco`,r.foco,r.focoAjuda)}

      <h3 class="secao"><kk-icon name="ear"></kk-icon>${r.avisosSecao}</h3>
      ${io()?s(`vibrar`,r.vibrar,r.vibrarAjuda):b`<p class="kk-acessibilidade__nota">${r.semVibracao}</p>`}

      <h3 class="secao"><kk-icon name="device-mobile"></kk-icon>${r.sistemaSecao}</h3>
      ${c(`speakerphone`,r.leitorTitulo,r.leitorTexto)}
      ${c(`typography`,r.fonteTitulo,r.fonteTexto)}
      ${c(`zoom-in`,r.zoomTitulo,r.zoomTexto)}

      <div class="kk-acessibilidade__normas">
        <kk-icon name="accessible"></kk-icon>
        <p>${r.normas}</p>
      </div>

      <kk-button
        class="kk-acessibilidade__restaurar"
        variant="neutral"
        outline
        @click=${()=>{o(ro),n(r.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${r.restaurar}
      </kk-button>
    </div>
  `}var oo=function(e){let t=()=>to(e,ro);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>no(e),mudarAcessibilidade:n=>{let r={...t(),...n};return function(e,t){no(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}(e,r),r},vibrar:e=>{!io()||!t().vibrar||navigator.vibrate(e)}}}(`jogos_acessibilidade`),{vibrar:so}=oo,co=[`pt-BR`,`en`,`es-ES`];function lo(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function uo(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=co.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=lo(e);return co.find(e=>e.split(`-`)[0]===r)??`en`}var fo=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),po=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var mo=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,ho={pt:e=>e.i===0||e.i===1?`one`:mo(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:mo(e)?`many`:`other`};function go(e,t,n){let r=ho[lo(e).lingua]??ho[lo(uo(e)).lingua];return r===void 0?`other`:r(function(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}(t,n))}var _o=`pt-BR`;function vo(e){_o=e}function yo(e,t){return e===0?t.zero??t.other:t[go(_o,e)]??t.other}var bo={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>yo(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${yo(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${yo(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function xo(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function So(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${xo(t)}T${n}:${r}`}function Co(e=new Date){return xo(e).slice(0,7)}function wo(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return xo(new Date(n,r-1,i+t))}function To(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var Eo=1;function es(e,t){let n=xo(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return wo(e,-((To(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>wo(n,t))}(n,Eo);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Co(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var ts={decimal:`,`,milhar:`.`};function ns(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function rs(e){return function(e,t,n){return ns(e,t,n,ts)}(e,0,3)}var is=[`B`,`KB`,`MB`,`GB`,`TB`];function as(e,t=ts){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),is.length-1),r=n===0?0:1;return`${ns(e/1024**n,r,r,t)} ${is[n]}`}var os=`\xA0`,ss=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,cs=(e,t)=>`${e}:${t}`,ls=e=>e%12||12,us=(e,t)=>(n,r)=>`${ls(n)}:${r}${os}${n<12?e:t}`,ds=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,fs={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ss,entreDataEHora:`, `,hora12:us(`AM`,`PM`),hora24:ss,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ds(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:function(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:us(`AM`,`PM`),entreDataEHora:`, `,hora12:us(`AM`,`PM`),hora24:ss,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ds(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${os}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${os}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:cs,entreDataEHora:`, `,hora12:us(`a.${os}m.`,`p.${os}m.`),hora24:cs,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ds(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function ps(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function ms(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var hs=e=>e===void 0||e===0||Number.isNaN(e),gs=e=>(To(e)+6)%7,_s=class{c;constructor(e){this.c=e}decimal(e,t,n){return ns(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return ns(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return as(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=ns(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(gs(e)+1)}inicialDe(e){return this.inicial(gs(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=ms(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return hs(e)?``:this.dataDeISO(xo(e))}diaMes(e){if(e===void 0||e===``)return``;let t=ms(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(hs(e))return``;let t=So(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=ps(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=ps(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=ps(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return hs(e)?``:this.comMes(xo(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=ps(e),[a,o,s]=ps(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(xo(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=es(`semana`,t);return this.faixa(e,n)}let[n,r]=ps(xo(t));return e===`mes`?this.mesEAno(n,r):String(n)}},vs=new Map;function ys(e){let t=uo(e),n=vs.get(t);return n===void 0&&(n=new _s(fs[t]),vs.set(t,n)),n}ys(`pt-BR`);var bs=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;(()=>{let e=new Map;return bs.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,bs.split(`|`).indexOf(`|`)),e})(),(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();var xs=`modulepreload`,Ss=function(e,t){return new URL(e,t).href},Cs={},ws={},Ts=function(e){return e.pathname.endsWith(`.css`)},Es=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ec=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=Ss(e,n);let t=i(e),r=Ts(t);return Es(Cs,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?ws[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:xs,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete ws[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(ws[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tc=`pt-BR`;function nc(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function rc(e,t){(function(e){vo(e),function(e){ys(e)}(e)})(e),document.documentElement.dir=function(e){let{lingua:t,escrita:n}=lo(e);return n===``?fo.has(t)?`rtl`:`ltr`:po.has(n)?`rtl`:`ltr`}(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var ic={app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`,chamada:`Vamos jogar?`,resumo:`Tudo da casa: sem conta, sem anúncio e sem internet.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (a Cobrinha, as Toupeiras, o Quebra-blocos e o Fliperama), o Frutas, o Empurra-caixa e a Feira pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, o Campo Minado, o Frutas, o Caça-palavras, as Tintas, o Empurra-caixa e a Feira`,recPecas:`Cartas e peças`,recPecasTexto:`A Paciência, as Damas, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`A Cobrinha, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}},ac=`jogos_idioma`,T=function(e,t){return nc(e,t)}(bo,ic);(function(e){vn=e})(()=>T);var oc=`#ffffff`,sc=`#0f1115`,{temaAtual:cc,aplicarTema:lc,alternarTema:uc}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?sc:oc);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`jogos_tema`),dc={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function fc(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,dc[e]),n.append(r,...t),document.body.append(n),n}function pc(e,t=`success`,n){let r=fc(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function mc(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),fc(`primary`,n,` ${e.texto} `,r).toast()}function hc(e,t=`success`){pc(e,t,so)}function gc(){return ao({acessibilidade:oo,tema:{temaAtual:cc,aplicarTema:lc},notificar:hc,frases:T.acessibilidade})}function _c(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await ec(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var E=e=>e??x;function vc(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}var yc=`#231a33`,bc=e=>{let[t,n,r]=e?[`#1c7a39`,`#4cc46c`,`#2c9a4b`]:[`#8a4a14`,`#f0a040`,`#c97421`];return C`<rect x="-17" y="-13" width="34" height="31" rx="6" fill=${t}></rect>
    <rect x="-17" y="-17" width="34" height="31" rx="6" fill=${n}></rect>
    <path d="M-17 -8.5 H17 M-17 5.5 H17" stroke=${r} stroke-width="2.5"></path>
    <path d="M-12 -13.5 H-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"></path>
    ${e?C`<path d="M-8 -2 L-2 4 L9 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"
            stroke-linejoin="round"></path>`:C`<path d="M-12.5 5 L12.5 -8" stroke=${r} stroke-width="4" stroke-linecap="round"></path>`}`},xc=C`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd83d" opacity="0.45"></rect>
  <rect x="-13" y="-13" width="26" height="26" rx="6" fill="none" stroke="#d97a00" stroke-width="3"
    stroke-dasharray="7 5.5"></rect>
  <circle r="4" fill="#d97a00"></circle>`,Sc=C`<ellipse cy="15" rx="13" ry="3.5" fill="#000" opacity="0.18"></ellipse>
  <circle cx="-11.5" cy="-5" r="4.5" fill="#7a431c"></circle><circle cx="11.5" cy="-5" r="4.5" fill="#7a431c"></circle>
  <ellipse cy="3" rx="14.5" ry="13.5" fill="#a8622c"></ellipse>
  <path d="M-14 -4 A14 14 0 0 1 14 -4 Z" fill="#ff4d3d"></path>
  <rect x="-17" y="-6" width="34" height="4.5" rx="2.2" fill="#d1281c"></rect>
  <path d="M-8 -11 Q-5 -15 0 -15.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.7"></path>
  <circle cx="-6" cy="2" r="2.6" fill=${yc}></circle><circle cx="6" cy="2" r="2.6" fill=${yc}></circle>
  <circle cx="-5.2" cy="1.2" r="0.9" fill="#fff"></circle><circle cx="6.8" cy="1.2" r="0.9" fill="#fff"></circle>
  <ellipse cy="8.5" rx="7.5" ry="5" fill="#f3d3ac"></ellipse>
  <ellipse cy="5.8" rx="3" ry="2.1" fill=${yc}></ellipse>
  <rect x="-2.8" y="9.5" width="5.6" height="4.6" rx="1.2" fill="#fff"></rect>
  <path d="M0 9.5 V14" stroke="#d9c3a5" stroke-width="0.9"></path>`,Cc=C`<path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke=${yc} stroke-width="8.5"
    stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke="#ffd83d" stroke-width="4.5" stroke-linecap="round"
    stroke-linejoin="round"></path>`,wc=[{nome:`tomate`,forma:C`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
      <path d="M-24 24 Q0 42 24 24 Q12 40 0 40 Q-12 40 -24 24 Z" fill="#b81d22"></path>
      <path d="M0 -24 L-22 -30 L-11 -17 L-17 -5 L0 -14 L17 -5 L11 -17 L22 -30 Z" fill="#2c9a4b" stroke="#2c9a4b"
        stroke-width="4" stroke-linejoin="round"></path>
      <path d="M0 -24 V-38" stroke="#1c7a39" stroke-width="6" stroke-linecap="round"></path>
      <ellipse cx="-21" cy="2" rx="5" ry="10" fill="#fff" opacity="0.55" transform="rotate(25 -21 2)"></ellipse>`},{nome:`banana`,forma:C`<path d="M-30 -34 C-38 10 -8 42 36 30 C42 28 42 20 36 18 C10 16 -10 -4 -16 -36 C-18 -42 -29 -42 -30 -34 Z"
        fill="#ffd21f"></path>
      <path d="M-31 -14 C-27 18 2 40 37 29 C10 48 -34 30 -31 -14 Z" fill="#e6a300"></path>
      <path d="M-30 -34 C-29 -42 -18 -42 -16 -36 L-17 -29 H-30 Z" fill="#7a4a12"></path>
      <path d="M-18 -14 C-12 2 0 14 14 19" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"
        opacity="0.6"></path>`},{nome:`uva`,forma:C`<path d="M0 -26 V-42" stroke="#7a4a12" stroke-width="6" stroke-linecap="round"></path>
      <path d="M2 -32 q20 -14 30 2 q-16 14 -30 -2 Z" fill="#37b35a"></path>
      ${[[-24,-12],[0,-14],[24,-12],[-12,6],[12,6],[0,25]].map(([e,t])=>C`<circle cx=${e} cy=${t} r="14.5" fill="#8a3fd1" stroke="#5c2199" stroke-width="3"></circle>
          <circle cx=${e-4} cy=${t-5} r="3.6" fill="#fff" opacity="0.6"></circle>`)}`},{nome:`cenoura`,forma:C`<g transform="rotate(38)">
      <path d="M-4 -22 Q-20 -34 -15 -46 Q-4 -42 0 -26 Q0 -44 8 -49 Q15 -38 5 -22 Z" fill="#2fae52"></path>
      <path d="M-17 -18 Q0 -30 17 -18 Q15 14 0 44 Q-15 14 -17 -18 Z" fill="#ff7f1f" stroke="#ff7f1f" stroke-width="5"
        stroke-linejoin="round"></path>
      <path d="M-17 -6 H-5 M17 4 H6 M-11 16 H-2" stroke="#c9540a" stroke-width="4.5" stroke-linecap="round"></path>
      <path d="M8 -17 Q10 -13 9 -6" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.6"></path>
    </g>`},{nome:`brócolis`,forma:C`<path d="M-11 4 H11 L14 36 Q0 44 -14 36 Z" fill="#a9d86b"></path>
      <path d="M-4 12 V32 M5 14 V28" stroke="#7cb342" stroke-width="4" stroke-linecap="round"></path>
      <g fill="#2a8f3f"><circle cx="-23" cy="-4" r="17"></circle><circle cx="23" cy="-4" r="17"></circle>
        <circle cx="0" cy="3" r="15"></circle><circle cx="-12" cy="-21" r="18"></circle>
        <circle cx="12" cy="-21" r="18"></circle></g>
      <g fill="#5cc46c"><circle cx="-17" cy="-25" r="6"></circle><circle cx="8" cy="-27" r="6"></circle>
        <circle cx="-27" cy="-7" r="4.5"></circle><circle cx="23" cy="-9" r="4.5"></circle>
        <circle cx="0" cy="-8" r="4.5"></circle></g>`},{nome:`peixe`,forma:C`<path d="M20 0 L43 -21 Q36 0 43 21 Z" fill="#1673c9" stroke="#1673c9" stroke-width="5"
        stroke-linejoin="round"></path>
      <path d="M-8 -20 Q6 -38 18 -20 Z" fill="#1673c9"></path>
      <path d="M-42 2 Q-16 -32 26 0 Q-16 36 -42 2 Z" fill="#35aef2" stroke="#35aef2" stroke-width="4"
        stroke-linejoin="round"></path>
      <path d="M-34 8 Q-10 30 18 6 Q-10 18 -34 8 Z" fill="#d6f1ff"></path>
      <path d="M-13 -13 Q-5 0 -13 13" stroke="#1673c9" stroke-width="4" fill="none" stroke-linecap="round"></path>
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],Tc=C`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,Ec=C`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`;function el(e){if(e.forca===`sacola`)return Ec;let t=wc[e.tipo]?.forma??C``;return e.forca===`caixote`?C`${Tc}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}var tl=2.4,nl={x:50,y:50,raio:47},rl={x:89.5,y:52},il={x:93.6,y:146},al=46,ol={y:140,comprimento:15.6,raio:1.9},sl=.5,cl=-.52,ll=.014,ul=[[32,50],[58,50],[45,71]],dl=6.5,fl=[[34,28],[46,28],[58,28]],pl=[69,78,87],ml=[10,50],hl={x:80.5,y:64,meia:6},gl=([e,t])=>[92-e,t],_l=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],vl=[..._l,..._l.map(e=>({...e,de:gl(e.de),ate:gl(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[rl.x,rl.y],ate:[rl.x,170],raio:.5},{de:[rl.x,rl.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],yl={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},bl={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},D=2,xl=13e-5,Sl=.27,Cl=.45,wl=.3,Tl=.15,El=.14,eu=.025,tu=900,nu=.18,ru=9e3,iu=12e3,au=800,ou=700,su=5,cu=2500,lu=()=>({angulo:sl,giro:0,apertada:!1}),uu=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:yl[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:lu(),direita:lu()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),du=e=>e.restam<=0,fu=e=>{let t=yl[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},pu=e=>e.puxada===null?0:Math.min(1,e.puxada/tu);function mu(e,t){let{angulo:n}=e.palhetas[t],r=26.8,i=[r,ol.y],a=[r+ol.comprimento*Math.cos(n),ol.y+ol.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:i,ponta:a}:{eixo:gl(i),ponta:gl(a)}}function hu(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||du(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}var gu=(e,t)=>{e.bolas.push({...il,vx:0,vy:-t,quieta:0,noCatavento:!1})};function _u(e){return!e.pronta||e.puxada===null||du(e)?!1:(gu(e,nu+.04500000000000001*pu(e)),e.pronta=!1,e.puxada=null,e.salva=ru,!0)}var vu=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function yu(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function bu(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=tl+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function xu(e,t,n){if(t.y<nl.y){let e=nl.x-t.x,n=nl.y-t.y,r=Math.hypot(e,n),i=r-(nl.raio-tl);i>0&&yu(t,e/r,n/r,i,Cl);return}if(t.x>94.6&&yu(t,-1,0,t.x-94.6,Cl),t.x>=5.4)return;let r=yu(t,1,0,5.4-t.x,Cl),i=pl.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<eu||(vu(e,bl.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function Su(e,t){for(let n of vl){let r=bu(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=yu(t,r.nx,r.ny,r.fundo,Cl);!n.elastico||i<eu||(t.vx+=r.nx*El,t.vy+=r.ny*El,e.elasticos[t.x<al?`esquerda`:`direita`]=180,vu(e,bl.elastico))}for(let[n,[r,i]]of ul.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;yu(t,s,c,o,0),t.vx+=s*Tl,t.vy+=c*Tl,e.palhacos[n]=180,vu(e,bl.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=mu(e,n),a=bu(t,r,i,ol.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);yu(t,a.nx,a.ny,a.fundo,wl,-o*(a.y-r[1]),o*(a.x-r[0]))}}function Cu(e,t,n){for(let[r,[i,a]]of fl.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,vu(e,bl.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<su&&(e.vezes+=1,n.push(`vezes`)),e.vezes===su&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-ml[0])<7&&Math.abs(t.y-ml[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-hl.x)<hl.meia&&t.y>hl.y+1&&t.y<hl.y+9)||e.naCartola>0?!1:(e.naCartola=au,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=ou,e.salva=iu,vu(e,bl.festa),n.push(`festa`)):(vu(e,bl.cartola),n.push(`cartola`)),!0)}function wu(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!du(e)?cl:sl,r=Math.min(ll*D,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/D}}function Tu(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.x-t.x,a=n.y-t.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=tl-o/2;n.x+=s*l,n.y+=c*l,t.x-=s*l,t.y-=c*l;let u=(n.vx-t.vx)*s+(n.vy-t.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,t.vx+=u*s,t.vy+=u*c)}}}function Eu(e,t,n){t.vy+=xl*D;let r=Math.hypot(t.vx,t.vy);r>Sl&&(t.vx*=Sl/r,t.vy*=Sl/r),t.x+=t.vx*D,t.y+=t.vy*D;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+D:0,t.quieta<cu||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function ed(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,ou),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!du(e),t.push(`perdeu`))}function td(e,t,n){if(e.puxada!==null&&(e.puxada+=D),wu(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-D)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-D),e.elasticos.direita=Math.max(0,e.elasticos.direita-D),e.pronta||(e.salva=Math.max(0,e.salva-D)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*D,e.embalo*=1-.0022*D,Math.floor(e.catavento/Math.PI)!==t&&vu(e,bl.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-D),e.naCartola===0&&e.bolas.push({x:hl.x-1,y:hl.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=D,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=ou,gu(e,nu+.04500000000000001*t())));for(let n of e.bolas)Eu(e,n,t);Tu(e.bolas);for(let t of e.bolas)Su(e,t),xu(e,t,n),t.x>rl.x&&t.y>il.y&&t.vy>0&&(t.y=il.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!Cu(e,t,n)),ed(e,n)}function nd(e,t,n){let r=[];for(e.sobra+=t*yl[e.ritmo].pressa;e.sobra>=D&&!du(e);)e.sobra-=D,td(e,n,r);return r}var rd=`#231a33`,id=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],ad=(e,t)=>C`
  <g fill=${id[e%id.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?C`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${rd} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:C`${[-17,17].map(e=>C`<circle cx=${e} cy="-8" r="7" fill=${rd}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,od=C`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>C`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,sd=C`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${rd}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${rd}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,cd=e=>C`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?sd:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,ld=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,ud=C`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>C`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return C`<circle cx=${nl.x+47.7*Math.cos(t)} cy=${nl.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${ld} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,dd=e=>C`<circle r="50" fill=${e}></circle>`,fd=C`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,pd=e=>C`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${e}></path>`,md=(e,t)=>Array.from({length:e},(n,r)=>C`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),hd=[{nome:`jabuticaba`,forma:C`${dd(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${fd}`},{nome:`acerola`,forma:C`${dd(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${fd}`},{nome:`limão`,forma:C`${dd(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${md(8,C`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:C`${dd(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${md(7,C`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:C`${dd(`#f5821f`)}
      ${md(9,C`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${md(5,C`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${pd(`#3f8a34`)}${fd}`},{nome:`goiaba`,forma:C`${dd(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${md(9,C`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${md(4,C`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:C`${dd(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${md(8,C`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${md(11,C`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${md(6,C`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:C`${dd(`#6b4326`)}
      ${md(16,C`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:C`${dd(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${fd}`},{nome:`melancia`,forma:C`${dd(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${md(10,C`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${md(5,C`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],gd=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${hd[e]?.forma}</svg>`,_d=[{nome:`copas`,forma:C`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:C`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:C`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:C`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],vd=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],yd={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},bd=e=>{let t=vd[e%13]??``;return`${yd[t]??t} de ${_d[Math.floor(e/13)]?.nome}`},xd=e=>S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${_d[e]?.forma}</svg>`,Sd=(e,t,n)=>C`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>C`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,Cd=Sd(`#9a6240`,`#c98f66`,`#ff8f9c`),wd=C`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,Td=C`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,Ed={toupeira:Cd,dourada:Sd(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:wd},ef=e=>S`<svg viewBox="-32 -32 64 64" aria-hidden="true">${Ed[e]}</svg>`,tf=`#231a33`,O=(e,t,n,r,i=0)=>C`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,nf=(e,t,n,r)=>C`${[e-n,e+n].map(e=>C`<circle cx=${e} cy=${t} r=${r} fill=${tf}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,rf=(e,t,n,r,i)=>C`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,af=(e,t,n,r,i,a)=>C`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${rf(e+n/2,t+n/2,n*.7,i,a)}`,of=C`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,sf=(e,t,n,r=0)=>C`<g fill="#ffd83d" stroke="#ffd83d">${O(e,t,n,of,r)}</g>`,cf=C`${[0,60,120,180,240,300].map(e=>C`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,lf=C`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${af(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${af(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${af(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${af(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${af(48,39,20,`#ff6f61`,`#fff`,`9`)}${af(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${af(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${af(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${af(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  <g transform="translate(94 62) rotate(26)">
    <rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${tf}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>
  </g>`,uf=C`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${O(97,16,.22,of,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${O(97,16,.1,of,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${nf(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,df=(e,t,n,r,i=0)=>O(t,n,r/50,hd[e]?.forma??C``,i),ff=C`${df(5,24,70,15,10)}${df(4,93,63,22,12)}${df(9,57,55,33,-10)}
  ${df(2,94,27,12,20)}${df(1,25,41,9)}${df(0,76,84,8)}`,pf=C`<g transform="rotate(-7 60 50)">
    ${af(6,16,25,`#fff`,`#3d2c00`,`S`)}${af(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${af(62,16,25,`#fff`,`#3d2c00`,`L`)}${af(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${af(6,44,25,`#fff`,`#b98b00`,`R`)}${af(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${af(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${rf(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,mf=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?C`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:C`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,hf=C`${mf(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${mf(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${mf(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,gf=C`${O(20,78,.7,xc)}${O(95,25,.75,bc(!0),6)}
  ${O(87,64,1.45,bc(!1))}${O(45,58,1.75,Sc,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,_f=(e,t,n,r,i=0)=>O(t,n,r,wc[e]?.forma??C``,i),vf=C`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${_f(4,34,56,.4,-8)}${_f(5,86,57,.4,8)}${_f(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>C`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,yf=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,bf=C`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,xf=C`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>C`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,Sf=C`${yf(28,56,-10,bf)}${yf(92,56,10,xf)}
  ${yf(60,44,0,O(0,0,.38,cf))}`,Cf=C`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${nf(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${tf} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,wf=C`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${nf(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${tf}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${tf} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,Tf=C`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${tf} stroke-width="3.5" stroke-linecap="round"></path>`,Ef=C`${O(90,62,.95,wf,7)}${O(40,58,1.12,Cf,-5)}
  ${O(93,19,.62,Tf,16)}`,ep=(e,t,n,r,i=`#fff`)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,tp=(e,t,n)=>C`${rf(-13,-20,14,t,n)}<g fill=${t}>${O(-13,-5,.28,_d[e]?.forma??C``)}</g>`,np=C`${ep(34,56,-20,tp(3,tf,`J`))}
  ${ep(54,49,-5,tp(0,`#e02f3a`,`Q`))}
  ${ep(80,53,13,C`${rf(-12,-20,15,tf,`A`)}
      <g fill=${tf}>${O(-15,-15,.34,_d[1].forma)}</g>`)}`,rp=(e,t,n,r,i,a)=>C`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,ip=C`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,ap=C`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${rp(38,36,.8,`#3b3350`,`#1d172c`,C``)}${rp(79,60,1.05,`#fffaf0`,`#d9bf8f`,ip)}`,op=C`${ep(30,54,-14,C`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${O(0,0,.24,of)}</g>`,`#7447d6`)}${ep(90,54,14,O(0,0,.42,cf))}${ep(60,47,0,O(0,0,.42,cf))}
  ${sf(60,8,.1)}${sf(106,12,.08,20)}${sf(14,14,.08,-14)}`,sp=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,cp={sudoku:lf,minas:uf,frutas:ff,cacapalavras:pf,tintas:hf,caixas:gf,feira:vf,kobijong:Sf,bicharada:Ef,paciencia:np,damas:ap,memoria:op,cobrinha:C`<g fill="none" stroke-linecap="round">
    <path d=${sp} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${sp} stroke="#22a355" stroke-width="18"></path>
    <path d=${sp} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${tf}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${tf}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,toupeiras:C`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${O(60,45,1.02,Cd)}${O(60,80,1.05,Td)}`,blocos:C`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:C`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,fliperama:C`${O(97,26,.34,od,20)}
  ${sf(18,22,.13,-14)}${sf(108,60,.09,12)}
  ${O(54,37,.66,ad(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`},lp=e=>S`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${cp[e]}
  </svg>`,up=S`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${of}</g>
</svg>`,dp=(e,t)=>C`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,fp=S`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${sf(24,26,.2,-14)}${sf(74,14,.11,10)}
  ${O(113,30,.5,Tf,18)}
  ${df(9,34,78,26,-12)}
  ${O(117,88,.92,Cf,8)}
  ${C`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${dp(59,49)}${dp(89,49)}${dp(74,64)}${dp(59,79)}${dp(89,79)}
  </g>`}
  ${df(4,59,106,12,10)}
</svg>`,pp=class extends pa{constructor(e){if(super(e),this.it=w,e.type!==da.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===w||e==null)return this._t=void 0,this.it=e;if(e===bi)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};pp.directiveName=`unsafeHTML`,pp.resultType=1;var mp=fa(pp);function k(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function A(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function j(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var M=e=>k(e)??{};function hp(e,t,n){let r=M(e),i=r[t];return i!==void 0&&i<=n?!1:(A(e,{...r,[t]:n}),!0)}function gp(e,t,n){let r=M(e);return n<=(r[t]??0)?!1:(A(e,{...r,[t]:n}),!0)}var _p=(e,t)=>Math.floor(t()*e);function vp(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=_p(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var N=(e,t,n)=>`${e} ${e===1?t:n}`,yp=800,bp=1e3/60,xp={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,Sp))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,Sp),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/yp*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/bp,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function Sp(){xp.medir()}function Cp(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}function wp(e={}){if(document.documentElement.classList.contains(`kk-a11y-movimento`)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:Cp()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return xp.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var Tp=600,Ep=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function P(){wp()}var em=e=>{wp({origem:e,quantidade:14,duracao:120,velocidade:.6})};function tm(...e){for(let t of e)t!==null&&(em(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),Tp))}function nm(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),Tp)}}var rm=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
tags: [pointer, return, revert, reverse, undo, left, arrow, back, direction, top]
category: Arrows
version: "1.3"
unicode: "eb77"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14l-4 -4l4 -4" />
  <path d="M5 10h11a4 4 0 1 1 0 8h-1" />
</svg>
`,"../../../packages/kit/icones/outline/arrows-shuffle.svg":`<!--
tags: [direction, random, cross, mix, music, arrows, shuffle, navigation, flow, movement]
category: Arrows
version: "1.53"
unicode: "f000"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 4l3 3l-3 3" />
  <path d="M18 20l3 -3l-3 -3" />
  <path d="M3 7h3a5 5 0 0 1 5 5a5 5 0 0 0 5 5h5" />
  <path d="M21 7h-5a4.978 4.978 0 0 0 -3 1m-4 8a4.984 4.984 0 0 1 -3 1h-3" />
</svg>
`,"../../../packages/kit/icones/outline/bulb.svg":`<!--
category: Design
tags: [energy, power, electricity, creativity, light, idea, bulb]
version: "1.0"
unicode: "ea51"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" />
  <path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" />
  <path d="M9.7 17l4.6 0" />
</svg>
`,"../../../packages/kit/icones/outline/chevron-left.svg":`<!--
tags: [move, previous, back, chevron, left, navigation, flow, movement, route, path]
category: Arrows
version: "1.0"
unicode: "ea60"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 6l-6 6l6 6" />
</svg>
`,"../../../packages/kit/icones/outline/eraser.svg":`<!--
tags: [delete, remove, eliminate, wipe-out, eraser, typography, writing, font, character, word]
category: Text
version: "1.3"
unicode: "eb8b"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 20h-10.5l-4.21 -4.3a1 1 0 0 1 0 -1.41l10 -10a1 1 0 0 1 1.41 0l5 5a1 1 0 0 1 0 1.41l-9.2 9.3" />
  <path d="M18 13.3l-6.3 -6.3" />
</svg>
`,"../../../packages/kit/icones/outline/flag.svg":`<!--
tags: [banner, pin, report, map, warning, alert, flag, location, navigation, geography]
category: Map
version: "1.0"
unicode: "eaa6"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9" />
  <path d="M5 21v-7" />
</svg>
`,"../../../packages/kit/icones/outline/pencil.svg":`<!--
tags: [write, draft, edit, note, pencil, creative, artistic, visual, aesthetic, style]
category: Design
version: "1.1"
unicode: "eb04"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
  <path d="M13.5 6.5l4 4" />
</svg>
`,"../../../packages/kit/icones/outline/player-pause.svg":`<!--
tags: [video, film, music, player, stop, pause, content, entertainment, break, suspend]
category: Media
version: "1.28"
unicode: "ed45"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />
  <path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />
</svg>
`,"../../../packages/kit/icones/outline/player-play.svg":`<!--
tags: [start, video, film, music, player, play, content, entertainment, multimedia, broadcast]
category: Media
version: "1.28"
unicode: "ed46"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 4v16l13 -8l-13 -8" />
</svg>
`,"../../../packages/kit/icones/outline/refresh.svg":`<!--
tags: [synchronization, reload, restart, spinner, loader, ajax, update, arrows, refresh, navigation]
category: Arrows
version: "1.0"
unicode: "eb13"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" />
  <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />
</svg>
`,"../../../packages/kit/icones/outline/stack-push.svg":`<!--
tags: [arrange, data, level, layout, arrow, stack, push, creative, artistic, visual]
category: Design
version: "1.73"
unicode: "f235"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 10l-2 1l8 4l8 -4l-2 -1" />
  <path d="M4 15l8 4l8 -4" />
  <path d="M12 4v7" />
  <path d="M15 8l-3 3l-3 -3" />
</svg>
`}),im={anotar:`pencil`,apagar:`eraser`,bandeira:`flag`,desfazer:`arrow-back-up`,dica:`bulb`,embaralhar:`arrows-shuffle`,pausar:`player-pause`,continuar:`player-play`,recomecar:`refresh`,subir:`stack-push`,voltar:`chevron-left`};function am(e){let t=im[e],n=Object.entries(rm).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?w:S`<span class="jg__icone" aria-hidden="true">${mp(n)}</span>`}var om=(e,t)=>S`<a class="jg__voltar" href=${e}>${am(`voltar`)}${t}</a>`;function sm(e,t,n=w,r=w){return S`<header class="jg__topo">
    ${om(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function cm(e){return S`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${om(`#/home`,`Jogos`)} ${lp(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?S`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${am(`continuar`)}${e.continuar.texto}</a
        >`:w}
    ${e.antes??w}
    <h2 class="jg__largura">${e.titulo??`Jogo novo`}</h2>
    <div class="jg__escolhas jg__largura">
      ${e.escolhas.map(e=>S`<button type="button" class="jg__botao" data-nivel=${e.id} @click=${e.escolher}>
            <strong>${e.nome}</strong>
            <small>${e.detalhe}</small>
            ${e.recorde===void 0?w:S`<small>${e.recorde}</small>`}
          </button>`)}
    </div>
    ${e.extra??w}
  </main>`}var lm=(e,t,n,r)=>S`<label
    ><input
      type="checkbox"
      name=${e}
      .checked=${n}
      @change=${e=>r(e.target.checked)}
    />
    ${t}</label
  >`;function F(e,t,n,r={}){return S`<button
    type="button"
    class="jg__botao"
    data-acao=${e}
    ?disabled=${r.desligado??!1}
    aria-pressed=${r.ligado??w}
    @click=${n}
  >
    ${am(r.icone??e)}${t}
  </button>`}function I(e,t,n,r){return S`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
  </section>`}var um=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
tags: [hold, ship, harbor, docks, anchor, location, navigation, geography, place, position]
category: Map
version: "1.3"
unicode: "eb76"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 9v12m-8 -8a8 8 0 0 0 16 0m1 0h-2m-14 0h-2" />
  <path d="M9 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
</svg>
`,"../../../../packages/kit/icones/outline/apple.svg":`<!--
tags: [fruit, healthy, diet, fitness, apple, meal, cuisine, eating, nutrition, culinary]
category: Food
version: "1.41"
unicode: "ef21"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 11.319c0 3.102 .444 5.319 2.222 7.978c1.351 1.797 3.156 2.247 5.08 .988c.426 -.268 .97 -.268 1.397 0c1.923 1.26 3.728 .809 5.079 -.988c1.778 -2.66 2.222 -4.876 2.222 -7.977c0 -2.661 -1.99 -5.32 -4.444 -5.32c-1.267 0 -2.41 .693 -3.22 1.44a.5 .5 0 0 1 -.672 0c-.809 -.746 -1.953 -1.44 -3.22 -1.44c-2.454 0 -4.444 2.66 -4.444 5.319" />
  <path d="M7 12c0 -1.47 .454 -2.34 1.5 -3" />
  <path d="M12 7c0 -1.2 .867 -4 3 -4" />
</svg>
`,"../../../../packages/kit/icones/outline/bat.svg":`<!--
tags: [animal, halloween, vampire, scary, blood, bat, creature, wildlife, nature, living]
category: Animals
version: "1.78"
unicode: "f284"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 16c.74 -2.286 2.778 -3.762 5 -3c-.173 -2.595 .13 -5.314 -2 -7.5c-1.708 2.648 -3.358 2.557 -5 2.5v-4l-3 2l-3 -2v4c-1.642 .057 -3.292 .148 -5 -2.5c-2.13 2.186 -1.827 4.905 -2 7.5c2.222 -.762 4.26 .714 5 3c2.593 0 3.889 .952 5 4c1.111 -3.048 2.407 -4 5 -4" />
  <path d="M9 8a3 3 0 0 0 6 0" />
</svg>
`,"../../../../packages/kit/icones/outline/bolt.svg":`<!--
category: Design
tags: [energy, power, electricity, storm, lightning, flash, bolt, quick, fast, speed]
version: "1.0"
unicode: "ea38"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11" />
</svg>
`,"../../../../packages/kit/icones/outline/bug.svg":`<!--
tags: [germ, insect, error, nature, bug, programming, software, coding, technical, developer]
category: Development
version: "1.1"
unicode: "ea48"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 9v-1a3 3 0 0 1 6 0v1" />
  <path d="M8 9h8a6 6 0 0 1 1 3v3a5 5 0 0 1 -10 0v-3a6 6 0 0 1 1 -3" />
  <path d="M3 13l4 0" />
  <path d="M17 13l4 0" />
  <path d="M12 20l0 -6" />
  <path d="M4 19l3.35 -2" />
  <path d="M20 19l-3.35 -2" />
  <path d="M4 7l3.75 2.4" />
  <path d="M20 7l-3.75 2.4" />
</svg>
`,"../../../../packages/kit/icones/outline/butterfly.svg":`<!--
tags: [animal, insect, nature, fly, wings, butterfly, environment, natural, outdoor, ecosystem]
category: Nature
version: "1.51"
unicode: "efd9"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 18.176a3 3 0 1 1 -4.953 -2.449l-.025 .023a4.502 4.502 0 0 1 1.483 -8.75c1.414 0 2.675 .652 3.5 1.671a4.5 4.5 0 1 1 4.983 7.079a3 3 0 1 1 -4.983 2.25l-.005 .176" />
  <path d="M12 19v-10" />
  <path d="M9 3l3 2l3 -2" />
</svg>
`,"../../../../packages/kit/icones/outline/cactus.svg":`<!--
tags: [plant, desert, spikes, nature, garden, cactus, environment, natural, outdoor, ecosystem]
category: Nature
version: "1.72"
unicode: "f21b"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 9v1a3 3 0 0 0 3 3h1" />
  <path d="M18 8v5a3 3 0 0 1 -3 3h-1" />
  <path d="M10 21v-16a2 2 0 1 1 4 0v16" />
  <path d="M7 21h10" />
</svg>
`,"../../../../packages/kit/icones/outline/carrot.svg":`<!--
tags: [food, healthy, rabbit, vegetable, carrot, meal, cuisine, eating, nutrition, culinary]
category: Food
version: "1.72"
unicode: "f21c"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 21s9.834 -3.489 12.684 -6.34a4.487 4.487 0 0 0 0 -6.344a4.483 4.483 0 0 0 -6.342 0c-2.86 2.861 -6.347 12.689 -6.347 12.689l.005 -.005" />
  <path d="M9 13l-1.5 -1.5" />
  <path d="M16 14l-2 -2" />
  <path d="M22 8s-1.14 -2 -3 -2c-1.406 0 -3 2 -3 2s1.14 2 3 2s3 -2 3 -2" />
  <path d="M16 2s-2 1.14 -2 3s2 3 2 3s2 -1.577 2 -3c0 -1.86 -2 -3 -2 -3" />
</svg>
`,"../../../../packages/kit/icones/outline/cat.svg":`<!--
tags: [animal, pet, kitty, cute, cat, creature, wildlife, nature, living, organism]
category: Animals
version: "1.119"
unicode: "f65b"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 3v10a8 8 0 1 1 -16 0v-10l3.432 3.432a7.963 7.963 0 0 1 4.568 -1.432c1.769 0 3.403 .574 4.728 1.546l3.272 -3.546" />
  <path d="M2 16h5l-4 4" />
  <path d="M22 16h-5l4 4" />
  <path d="M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
  <path d="M9 11v.01" />
  <path d="M15 11v.01" />
</svg>
`,"../../../../packages/kit/icones/outline/cherry.svg":`<!--
tags: [fruit, food, sweet, healthy, cherry, environment, natural, outdoor, ecosystem, earth]
category: Nature
version: "1.102"
unicode: "f511"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 16.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0" />
  <path d="M14 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
  <path d="M9 13c.366 -2 1.866 -3.873 4.5 -5.6" />
  <path d="M17 15c-1.333 -2.333 -2.333 -5.333 -1 -9" />
  <path d="M5 6c3.667 -2.667 7.333 -2.667 11 0c-3.667 2.667 -7.333 2.667 -11 0" />
</svg>
`,"../../../../packages/kit/icones/outline/cloud.svg":`<!--
tags: [weather, online, cloud, storage, climate, forecast, server, sync, meteorology, atmospheric]
category: Weather
version: "1.0"
unicode: "ea76"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878" />
</svg>
`,"../../../../packages/kit/icones/outline/clover.svg":`<!--
tags: [luck, leaf, patrick, irleand, irish, clover, environment, natural, outdoor, ecosystem]
category: Nature
version: "1.69"
unicode: "f1ea"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 10l-3.397 -3.44a2.104 2.104 0 0 1 0 -2.95a2.04 2.04 0 0 1 2.912 0l.485 .39l.485 -.39a2.04 2.04 0 0 1 2.912 0a2.104 2.104 0 0 1 0 2.95l-3.397 3.44" />
  <path d="M12 14l-3.397 3.44a2.104 2.104 0 0 0 0 2.95a2.04 2.04 0 0 0 2.912 0l.485 -.39l.485 .39a2.04 2.04 0 0 0 2.912 0a2.104 2.104 0 0 0 0 -2.95l-3.397 -3.44" />
  <path d="M14 12l3.44 -3.397a2.104 2.104 0 0 1 2.95 0a2.04 2.04 0 0 1 0 2.912l-.39 .485l.39 .485a2.04 2.04 0 0 1 0 2.912a2.104 2.104 0 0 1 -2.95 0l-3.44 -3.397" />
  <path d="M10 12l-3.44 -3.397a2.104 2.104 0 0 0 -2.95 0a2.04 2.04 0 0 0 0 2.912l.39 .485l-.39 .485a2.04 2.04 0 0 0 0 2.912a2.104 2.104 0 0 0 2.95 0l3.44 -3.397" />
</svg>
`,"../../../../packages/kit/icones/outline/deer.svg":`<!--
tags: [animal, christmas, santa, forest, deer, creature, wildlife, nature, living, organism]
category: Animals
version: "1.98"
unicode: "f4c5"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3c0 2 1 3 4 3c2 0 3 1 3 3" />
  <path d="M21 3c0 2 -1 3 -4 3c-2 0 -3 .333 -3 3" />
  <path d="M12 18c-1 0 -4 -3 -4 -6c0 -2 1.333 -3 4 -3s4 1 4 3c0 3 -3 6 -4 6" />
  <path d="M15.185 14.889l.095 -.18a4 4 0 1 1 -6.56 0" />
  <path d="M17 3c0 1.333 -.333 2.333 -1 3" />
  <path d="M7 3c0 1.333 .333 2.333 1 3" />
  <path d="M7 6c-2.667 .667 -4.333 1.667 -5 3" />
  <path d="M17 6c2.667 .667 4.333 1.667 5 3" />
  <path d="M8.5 10l-1.5 -1" />
  <path d="M15.5 10l1.5 -1" />
  <path d="M12 15h.01" />
</svg>
`,"../../../../packages/kit/icones/outline/dog.svg":`<!--
tags: [pet, animal, cute, bone, home, puppy, dog, creature, wildlife, nature]
category: Animals
version: "1.119"
unicode: "f660"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 5h2" />
  <path d="M19 12c-.667 5.333 -2.333 8 -5 8h-4c-2.667 0 -4.333 -2.667 -5 -8" />
  <path d="M11 16c0 .667 .333 1 1 1s1 -.333 1 -1h-2" />
  <path d="M12 18v2" />
  <path d="M10 11v.01" />
  <path d="M14 11v.01" />
  <path d="M5 4l6 .97l-6.238 6.688a1.021 1.021 0 0 1 -1.41 .111a.953 .953 0 0 1 -.327 -.954l1.975 -6.815" />
  <path d="M19 4l-6 .97l6.238 6.688c.358 .408 .989 .458 1.41 .111a.953 .953 0 0 0 .327 -.954l-1.975 -6.815" />
</svg>
`,"../../../../packages/kit/icones/outline/droplet.svg":`<!--
tags: [water, rain, liquid, droplet, creative, artistic, visual, aesthetic, style]
category: Design
version: "1.0"
unicode: "ea97"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7.502 19.423c2.602 2.105 6.395 2.105 8.996 0c2.602 -2.105 3.262 -5.708 1.566 -8.546l-4.89 -7.26c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546" />
</svg>
`,"../../../../packages/kit/icones/outline/egg.svg":`<!--
tags: [food, easter, chicken, egg, meal, cuisine, eating, nutrition, culinary]
category: Food
version: "1.3"
unicode: "eb8a"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 14.083c0 4.154 -2.966 6.74 -7 6.917c-4.2 0 -7 -2.763 -7 -6.917c0 -5.538 3.5 -11.09 7 -11.083c3.5 .007 7 5.545 7 11.083" />
</svg>
`,"../../../../packages/kit/icones/outline/feather.svg":`<!--
tags: [bird, animal, nature, feather, environment, natural, outdoor, ecosystem, earth]
category: Nature
version: "1.39"
unicode: "ee8b"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 20l10 -10m0 -5v5h5m-9 -1v5h5m-9 -1v5h5m-5 -5l4 -4l4 -4" />
  <path d="M19 10c.638 -.636 1 -1.515 1 -2.486a3.515 3.515 0 0 0 -3.517 -3.514c-.97 0 -1.847 .367 -2.483 1m-3 13l4 -4l4 -4" />
</svg>
`,"../../../../packages/kit/icones/outline/fish.svg":`<!--
tags: [food, sea, animal, fishing, ocean, sushi, fish, creature, wildlife, nature]
category: Animals
version: "1.41"
unicode: "ef2b"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16.69 7.44a6.973 6.973 0 0 0 -1.69 4.56c0 1.747 .64 3.345 1.699 4.571" />
  <path d="M2 9.504c7.715 8.647 14.75 10.265 20 2.498c-5.25 -7.761 -12.285 -6.142 -20 2.504" />
  <path d="M18 11v.01" />
  <path d="M11.5 10.5c-.667 1 -.667 2 0 3" />
</svg>
`,"../../../../packages/kit/icones/outline/flame.svg":`<!--
category: Nature
tags: [fire, fireplace, light, burn, bonfire, smoke, barbecue, flame]
version: "1.35"
unicode: "ec2c"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235" />
</svg>
`,"../../../../packages/kit/icones/outline/flower.svg":`<!--
tags: [plant, garden, rose, lotus, flower, environment, natural, outdoor, ecosystem, earth]
category: Nature
version: "1.52"
unicode: "eff6"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
  <path d="M12 2a3 3 0 0 1 3 3c0 .562 -.259 1.442 -.776 2.64l-.724 1.36l1.76 -1.893c.499 -.6 .922 -1 1.27 -1.205a2.968 2.968 0 0 1 4.07 1.099a3.011 3.011 0 0 1 -1.09 4.098c-.374 .217 -.99 .396 -1.846 .535l-2.664 .366l2.4 .326c1 .145 1.698 .337 2.11 .576a3.011 3.011 0 0 1 1.09 4.098a2.968 2.968 0 0 1 -4.07 1.098c-.348 -.202 -.771 -.604 -1.27 -1.205l-1.76 -1.893l.724 1.36c.516 1.199 .776 2.079 .776 2.64a3 3 0 0 1 -6 0c0 -.562 .259 -1.442 .776 -2.64l.724 -1.36l-1.76 1.893c-.499 .601 -.922 1 -1.27 1.205a2.968 2.968 0 0 1 -4.07 -1.098a3.011 3.011 0 0 1 1.09 -4.098c.374 -.218 .99 -.396 1.846 -.536l2.664 -.366l-2.4 -.325c-1 -.145 -1.698 -.337 -2.11 -.576a3.011 3.011 0 0 1 -1.09 -4.099a2.968 2.968 0 0 1 4.07 -1.099c.348 .203 .771 .604 1.27 1.205l1.76 1.894c-1 -2.292 -1.5 -3.625 -1.5 -4a3 3 0 0 1 3 -3" />
</svg>
`,"../../../../packages/kit/icones/outline/horse.svg":`<!--
category: Animals
tags: [equine, equestrian, stallion, mare, pony, steed, riding, hoofed-animal, horseback, thoroughbred]
version: "2.31"
unicode: "fc46"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 10l-.85 8.507a1.357 1.357 0 0 0 1.35 1.493h.146a2 2 0 0 0 1.857 -1.257l.994 -2.486a2 2 0 0 1 1.857 -1.257h1.292a2 2 0 0 1 1.857 1.257l.994 2.486a2 2 0 0 0 1.857 1.257h.146a1.37 1.37 0 0 0 1.364 -1.494l-.864 -9.506h-8c0 -3 -3 -5 -6 -5l-3 6l2 2l3 -2" />
  <path d="M22 14v-2a3 3 0 0 0 -3 -3" />
</svg>
`,"../../../../packages/kit/icones/outline/leaf.svg":`<!--
tags: [nature, plant, tree, autumn, fall, greenery, flower, forest, garden, leaf]
category: Nature
version: "1.29"
unicode: "ed4f"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 21c.5 -4.5 2.5 -8 7 -10" />
  <path d="M9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3l.014 0" />
</svg>
`,"../../../../packages/kit/icones/outline/lemon.svg":`<!--
tags: [fruit, citrus, lime, food, vitamin, slice, lemon, meal, cuisine, eating]
category: Food
version: "1.40"
unicode: "ef10"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.536 3.393c3.905 3.906 3.905 10.237 0 14.143c-3.906 3.905 -10.237 3.905 -14.143 0l14.143 -14.143" />
  <path d="M5.868 15.06a6.5 6.5 0 0 0 9.193 -9.192" />
  <path d="M10.464 10.464l4.597 4.597" />
  <path d="M10.464 10.464v6.364" />
  <path d="M10.464 10.464h6.364" />
</svg>
`,"../../../../packages/kit/icones/outline/moon.svg":`<!--
tags: [night, dark mode, moon, climate, forecast, meteorology, atmospheric, conditions]
category: Weather
version: "1.0"
unicode: "eaf8"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />
</svg>
`,"../../../../packages/kit/icones/outline/mountain.svg":`<!--
tags: [alps, camping, mount everest, trekking, mountain, environment, natural, outdoor, ecosystem, earth]
category: Nature
version: "1.47"
unicode: "ef97"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612" />
  <path d="M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2" />
</svg>
`,"../../../../packages/kit/icones/outline/mushroom.svg":`<!--
tags: [food, vegetable, cooking, fungus, mushrooming, mushroom, meal, cuisine, eating, nutrition]
category: Food
version: "1.40"
unicode: "ef14"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 11.1c0 -4.474 -3.582 -8.1 -8 -8.1s-8 3.626 -8 8.1a.9 .9 0 0 0 .9 .9h14.2a.9 .9 0 0 0 .9 -.9" />
  <path d="M10 12v7a2 2 0 1 0 4 0v-7" />
</svg>
`,"../../../../packages/kit/icones/outline/paw.svg":`<!--
category: Animals
tags: [animal, dog, cat, foot, pets, paw]
version: "1.52"
unicode: "eff9"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.7 13.5c-1.1 -2 -1.441 -2.5 -2.7 -2.5c-1.259 0 -1.736 .755 -2.836 2.747c-.942 1.703 -2.846 1.845 -3.321 3.291c-.097 .265 -.145 .677 -.143 .962c0 1.176 .787 2 1.8 2c1.259 0 3 -1 4.5 -1s3.241 1 4.5 1c1.013 0 1.8 -.823 1.8 -2c0 -.285 -.049 -.697 -.146 -.962c-.475 -1.451 -2.512 -1.835 -3.454 -3.538" />
  <path d="M20.188 8.082a1.039 1.039 0 0 0 -.406 -.082h-.015c-.735 .012 -1.56 .75 -1.993 1.866c-.519 1.335 -.28 2.7 .538 3.052c.129 .055 .267 .082 .406 .082c.739 0 1.575 -.742 2.011 -1.866c.516 -1.335 .273 -2.7 -.54 -3.052l-.001 0" />
  <path d="M9.474 9c.055 0 .109 0 .163 -.011c.944 -.128 1.533 -1.346 1.32 -2.722c-.203 -1.297 -1.047 -2.267 -1.932 -2.267c-.055 0 -.109 0 -.163 .011c-.944 .128 -1.533 1.346 -1.32 2.722c.204 1.293 1.048 2.267 1.933 2.267" />
  <path d="M16.456 6.733c.214 -1.376 -.375 -2.594 -1.32 -2.722a1.164 1.164 0 0 0 -.162 -.011c-.885 0 -1.728 .97 -1.93 2.267c-.214 1.376 .375 2.594 1.32 2.722c.054 .007 .108 .011 .162 .011c.885 0 1.73 -.974 1.93 -2.267" />
  <path d="M5.69 12.918c.816 -.352 1.054 -1.719 .536 -3.052c-.436 -1.124 -1.271 -1.866 -2.009 -1.866c-.14 0 -.277 .027 -.407 .082c-.816 .352 -1.054 1.719 -.536 3.052c.436 1.124 1.271 1.866 2.009 1.866c.14 0 .277 -.027 .407 -.082" />
</svg>
`,"../../../../packages/kit/icones/outline/pepper.svg":`<!--
tags: [food, spice, chili, jalapeño, hot, spicy, pepper, meal, cuisine, eating]
category: Food
version: "1.40"
unicode: "ef15"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 11c0 2.21 -2.239 4 -5 4s-5 -1.79 -5 -4a8 8 0 1 0 16 0a3 3 0 0 0 -6 0" />
  <path d="M16 8c0 -2 2 -4 4 -4" />
</svg>
`,"../../../../packages/kit/icones/outline/pig.svg":`<!--
tags: [animal, farm, pork, mud, pink, piggy, bank, pig, creature, wildlife]
category: Animals
version: "1.43"
unicode: "ef52"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 11v.01" />
  <path d="M16 3l0 3.803a6.019 6.019 0 0 1 2.658 3.197h1.341a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-1.342a6.008 6.008 0 0 1 -1.658 2.473v2.027a1.5 1.5 0 0 1 -3 0v-.583a6.04 6.04 0 0 1 -1 .083h-4a6.04 6.04 0 0 1 -1 -.083v.583a1.5 1.5 0 0 1 -3 0v-2l0 -.027a6 6 0 0 1 4 -10.473h2.5l4.5 -3" />
</svg>
`,"../../../../packages/kit/icones/outline/rainbow.svg":`<!--
tags: [colorful, weather, colors, colour, nature, rainbow, climate, forecast, meteorology, atmospheric]
category: Weather
version: "1.35"
unicode: "edbc"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 17c0 -5.523 -4.477 -10 -10 -10c-5.523 0 -10 4.477 -10 10" />
  <path d="M18 17a6 6 0 1 0 -12 0" />
  <path d="M14 17a2 2 0 1 0 -4 0" />
</svg>
`,"../../../../packages/kit/icones/outline/snowflake.svg":`<!--
tags: [winter, weather, cold, frost, snowflake, climate, forecast, meteorology, atmospheric, conditions]
category: Weather
version: "1.8"
unicode: "ec0b"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 4l2 1l2 -1" />
  <path d="M12 2v6.5l3 1.72" />
  <path d="M17.928 6.268l.134 2.232l1.866 1.232" />
  <path d="M20.66 7l-5.629 3.25l.01 3.458" />
  <path d="M19.928 14.268l-1.866 1.232l-.134 2.232" />
  <path d="M20.66 17l-5.629 -3.25l-2.99 1.738" />
  <path d="M14 20l-2 -1l-2 1" />
  <path d="M12 22v-6.5l-3 -1.72" />
  <path d="M6.072 17.732l-.134 -2.232l-1.866 -1.232" />
  <path d="M3.34 17l5.629 -3.25l-.01 -3.458" />
  <path d="M4.072 9.732l1.866 -1.232l.134 -2.232" />
  <path d="M3.34 7l5.629 3.25l2.99 -1.738" />
</svg>
`,"../../../../packages/kit/icones/outline/spider.svg":`<!--
tags: [halloween, animal, scary, horror, cobweb, insect, spider, creature, wildlife, nature]
category: Animals
version: "1.78"
unicode: "f293"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 4v2l5 5" />
  <path d="M2.5 9.5l1.5 1.5h6" />
  <path d="M4 19v-2l6 -6" />
  <path d="M19 4v2l-5 5" />
  <path d="M21.5 9.5l-1.5 1.5h-6" />
  <path d="M20 19v-2l-6 -6" />
  <path d="M8 15a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
  <path d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
</svg>
`,"../../../../packages/kit/icones/outline/star.svg":`<!--
tags: [favorite, like, mark, bookmark, grade, star, control, operation, rating, function]
category: System
version: "1.0"
unicode: "eb2e"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245" />
</svg>
`,"../../../../packages/kit/icones/outline/sun.svg":`<!--
tags: [weather, light, mode, brightness, sun, climate, forecast, meteorology, atmospheric, conditions]
category: Weather
version: "1.0"
unicode: "eb30"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
  <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />
</svg>
`,"../../../../packages/kit/icones/outline/tree.svg":`<!--
tags: [nature, greenery, park, leaf, trunk, stem, root, forest, garden, tree]
category: Map
version: "1.39"
unicode: "ef01"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 13l-2 -2" />
  <path d="M12 12l2 -2" />
  <path d="M12 21v-13" />
  <path d="M9.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005" />
</svg>
`,"../../../../packages/kit/icones/outline/wind.svg":`<!--
tags: [weather, breeze, tornado, typhoon, cyclone, hurricane, wind, climate, forecast, meteorology]
category: Weather
version: "1.10"
unicode: "ec34"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 8h8.5a2.5 2.5 0 1 0 -2.34 -3.24" />
  <path d="M3 12h15.5a2.5 2.5 0 1 1 -2.34 3.24" />
  <path d="M4 16h5.5a2.5 2.5 0 1 1 -2.34 3.24" />
</svg>
`}),dm=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],fm=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],pm=dm.map(([e,t],n)=>({nome:t,cor:fm[n%fm.length]??fm[0],svg:Object.entries(um).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),mm=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:pm.find(t=>t.nome===e)?.svg??``})),hm=`jogos_bicharada_partida`,gm=`jogos_bicharada_opcoes`,_m=`jogos_bicharada_recordes`,vm={jogadores:1,mostrarLugares:!1},ym=()=>k(hm),bm=e=>A(hm,e),xm=()=>({...vm,...k(gm)}),Sm=e=>A(gm,e),Cm=()=>k(_m)??{},wm={facil:6,medio:8,dificil:10};function Tm(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var Em=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function eh(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of Em[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var th=e=>e*(e+1)/2,nh=e=>e.monte.length===0;function rh(e){let t=e.monte[0];return t===void 0?null:Tm(t,e.giro)}function ih(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(eh(e.mesa,t,Tm(n,i))>0)return i}return null}var ah=e=>e.mesa.some((t,n)=>ih(e,n)!==null);function oh(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function sh(e,t){let n=e.monte[0],r=rh(e);if(n===void 0||r===null)return!1;let i=eh(e.mesa,t,r);if(i===0)return!1;let a=th(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,oh(e),!0}function ch(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function lh(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=eh(e.mesa,r,Tm(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function uh(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function dh(e,t,n){let r=wm[e],i=uh(r,n),a=Array.from({length:24},()=>uh(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var fh=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],ph=e=>fh.find(([t])=>t===e)?.[1]??e,mh=e=>`Jogador ${e+1}`,hh=e=>N(e,`ponto`,`pontos`),gh=null,_h=!1;function vh(){gh=null,_h=!1}function yh(e,t,n){bm(dh(e,t,Math.random)),vh(),y(`bicharada/jogar`),n()}function bh(e,t,n){nh(e)||(gh=null,t(),nh(e)&&P(),nh(e)&&e.pontos.length===1&&e.ajudas===0&&(_h=function(e,t){let n=Cm();return(n[e]??0)>=t?!1:(A(_m,{...n,[e]:t}),!0)}(e.nivel,e.pontos[0]??0)),bm(e),n())}var xh=[`em cima`,`à direita`,`embaixo`,`à esquerda`],Sh=e=>e.map((e,t)=>`${mm[e]?.nome??``} ${xh[t]??``}`).join(`, `);function Ch(e){let t=e.map(e=>mm[e]?.cor??``);return S`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>S`<i>${mp(mm[e]?.svg??``)}</i>`)}</span
  >`}function wh(e){let t=xm(),n=ym(),r=Cm();return cm({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!nh(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${ph(n.nivel)}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{Sm({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:fh.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>yh(n,t.jogadores,e)}}),extra:S`<div class="jg__opcoes jg__largura">
      ${lm(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{Sm({...t,mostrarLugares:n}),e()})}
    </div>`})}function Th(e){let t=e.pontos.length===1;return S`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>S`<li aria-current=${!t&&!nh(e)&&r===e.vez?`true`:w}>
          ${t?w:S`<small>${mh(r)}</small>`}
          <strong>${t?hh(n):n}</strong>
        </li>`)}
  </ol>`}function Eh(e,t,n){let r=e.historico.at(-1)?.casa;return S`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?ih(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return S`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:Sh(i)}`}
        data-i=${a}
        data-lugar=${s??w}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===gh}
        @click=${()=>{o!==null&&(o===e.giro?bh(e,()=>sh(e,a),n):t&&bh(e,()=>{e.giro=o},n))}}
      >
        ${i===null?w:Ch(i)}
      </button>`})}
  </div>`}function eg(e,t,n){return S`<div class="bc__mao jg__largura">
      ${F(`desfazer`,`Desfazer`,()=>bh(e,()=>ch(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${Sh(t)}`}
        @click=${()=>bh(e,()=>function(e){e.giro=(e.giro+1)%4}(e),n)}
      >
        ${Ch(t)}
      </button>
      ${ah(e)?F(`dica`,`Dica`,()=>bh(e,()=>{gh=lh(e)},n)):S`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>bh(e,()=>function(e){let t=e.monte[0];return t===void 0||ah(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),oh(e),!0)}(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function tg(e){if(e.pontos.length===1)return`Você fez ${hh(e.pontos[0]??0)}${_h?`, o seu recorde`:``}.`;let t=function(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}(e),n=t.map(mh).join(` e `),r=hh(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function ng(e,t){let n=rh(e);return S`<main class="jg bc" data-jogo="bicharada">
    ${sm(`#/bicharada`,`Menu`,ph(e.nivel),N(e.monte.length,`carta`,`cartas`))}
    ${Th(e)} ${Eh(e,xm().mostrarLugares,t)}
    ${n===null?I(`Acabaram as cartas!`,tg(e),`Jogar outra`,()=>yh(e.nivel,e.pontos.length,t)):eg(e,n,t)}
  </main>`}var rg=500;function ig(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>rg?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var ag=`jogos_blocos_recordes`,og=1.8,sg=3.2,cg=12.5,lg=5.5,ug=8,dg=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],fg=e=>e.larga>0?30:19,pg=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),mg=e=>dg[e%dg.length].flatMap(e=>Array.from({length:ug},(t,n)=>Number(e[n])||0)),hg=e=>({x:e,y:126.2,vx:0,vy:0});function gg(e){e.bolas=[hg(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}var _g=e=>e.vidas<=0;function vg(e,t){let n=fg(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function yg(e,t){let n=e.bolas[0];if(!e.pronta||!n||_g(e))return;let r=(t()-.5)*.9;n.vx=pg(e)*Math.sin(r),n.vy=-pg(e)*Math.cos(r),e.pronta=!1}function bg(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%ug*cg,a=14+Math.floor(r/ug)*lg,o=t.x-Math.min(i+cg,Math.max(i,t.x)),s=t.y-Math.min(a+lg,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+cg/2,y:a})}return}}}function xg(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function Sg(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=pg(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(og,t.x)),t.y=Math.max(og,t.y);let s=fg(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=pg(e)*Math.sin(n),t.vy=-pg(e)*Math.cos(n),t.y=126.2}bg(e,t,r)}function Cg(e,t,n){for(let r=t;r>0&&!e.pronta&&!_g(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)Sg(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-og<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=fg(e)/2+3;return r&&xg(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=mg(e.fase),gg(e)):e.bolas.length===0&&(--e.vidas,gg(e))}}var wg={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},L=null,Tg=null;function Eg(){Tg?.parar(),L=Tg=null}function e_(e){Tg?.parar(),L={jogo:function(){let e={fase:0,blocos:mg(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return gg(e),e}(),parada:!1,recorde:!1},Tg=ig(t=>{let n=L;if(n===null||n.parada||n.jogo.pronta||_g(n.jogo))return;let{fase:r}=n.jogo;Cg(n.jogo,t,Math.random),_g(n.jogo)&&(n.recorde=gp(ag,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&P(),e()},()=>{L!==null&&(L.parada=!0),e()}),e()}function t_(e,t){L===null||L.parada||(vg(L.jogo,e),t())}function n_(e){L!==null&&(L.parada=!1,yg(L.jogo,Math.random),e())}function r_(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var i_=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`];function a_(e){L===null&&e_(e);let t=L,n=t.jogo,r=fg(n)/2;return S`<main class="jg qb" data-jogo="blocos">
    ${sm(`#/blocos`,`Menu`,`${n.pontos} pontos`,N(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>t_(r_(t),e)}
      @pointermove=${t=>t_(r_(t),e)}
      @pointerup=${()=>n_(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:C`<rect class="qb__bloco" data-toques=${e}
              fill=${i_[Math.floor(t/8)%i_.length]}
              x=${t%8*cg+.5}
              y=${14+Math.floor(t/8)*lg+.5}
              width=${cg-1} height=${lg-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>C`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${wg[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${sg}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>C`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${og}></circle>`)}
    </svg>
    ${_g(n)?I(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>e_(e)):S`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${F(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}var o_={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?a_(t):function(e){let t=M(ag).jogo;return cm({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{Eg(),y(`blocos/jogar`),e()}}]})}(t),esquecer:Eg,tecla:(e,t)=>{if(e===` `)n_(t);else if(e===`ArrowLeft`&&L)t_(L.jogo.raquete-7,t);else if(e===`ArrowRight`&&L)t_(L.jogo.raquete+7,t);else return!1;return!0}},s_={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function c_(e,t,n,r){let[i,a]=s_[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var l_={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},u_=e=>l_[e.toLowerCase()]??null,d_=24;function f_(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<d_||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}var p_=`jogos_cacapalavras_partida`,m_=`jogos_cacapalavras_tempos`,h_=`jogos_cacapalavras_tema`,g_=()=>k(p_),__=e=>A(p_,e),v_=()=>k(h_),y_=e=>A(h_,e),b_=/[̀-ͯ]/g,x_=[1,0],S_=[0,1],C_=[x_,S_,[1,1],[1,-1]],w_=[...C_,...C_.map(([e,t])=>[-e,-t])],T_={facil:{lado:8,palavras:6,passos:[x_,S_]},medio:{lado:10,palavras:9,passos:C_},dificil:{lado:12,palavras:12,passos:w_}},E_=e=>e.normalize(`NFD`).replace(b_,``).toUpperCase();function e1(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function t1(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of w_)for(let n=1;n<r;n+=1){let c=e1(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}function n1(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of w_)e1(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function r1(e,t,n,r){for(let[i,a]of w_)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&e1(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var i1=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,a1=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function o1(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[_p(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=e1(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[_p(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function s1(e,t,n,r){let i=[];for(let a of vp(e.palavras,r)){if(i.length===t)break;let e=E_(a),r=i.map(E_).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}function c1(e,t,n){let{lado:r,palavras:i,passos:a}=T_[e];for(;;){let o=s1(t,i,r,n),s=o.map(E_),c=o1(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...a1];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=vp([...i1],n).find(t=>(l[e]=t,!d.some(t=>r1(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>n1(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}var l1=e=>e.palavras.every(e=>e.achada);function u1(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}var d1=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),f1=[d1(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),d1(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),d1(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),d1(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),d1(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),d1(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),d1(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),d1(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),d1(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),d1(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),d1(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),d1(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],p1={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},m1=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],R=null,h1=null,g1=!1,_1=0;function v1(){h1=R=null,g1=!1,_1=0}var y1=e=>f1.find(t=>t.id===e);function b1(e,t){__(c1(e,y1(v_())??f1[_p(f1.length,Math.random)],Math.random)),v1(),y(`cacapalavras/jogar`),t()}function x1(e,t,n){R=null,u1(e,t,n)!==null&&(l1(e)&&(e.dicas===0&&(g1=hp(m_,e.nivel,e.segundos)),P()),__(e))}function S1(e,t,n){n===null?R={de:t,ate:t,dedo:!1}:n===t?R=null:x1(e,n,t)}function C1(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function w1(e,t,n){if(l1(e)||t.button!==0)return;let{lado:r}=T_[e.nivel],[i,a]=C1(t,r);t.currentTarget.setPointerCapture(t.pointerId),h1=R===null?null:R.de;let o=a*r+i;_1=o,R={de:o,ate:o,dedo:!0},n()}function T1(e,t,n){if(!R?.dedo)return;let{lado:r}=T_[e.nivel],i=t1(R.de,...C1(t,r),r);i!==R.ate&&(h1=null,R.ate=i,n())}function E1(e,t){if(!R?.dedo)return;let{de:n,ate:r}=R;n===r?S1(e,n,h1):x1(e,n,r),h1=null,t()}function e0(e){let t=g_(),n=M(m_),r=y1(v_())?.id??null;return cm({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!l1(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${y1(t.tema)?.nome??``}, ${p1[t.nivel][0]}`}:null,escolhas:Object.keys(T_).map(t=>{let r=n[t];return{id:t,nome:p1[t][0],detalhe:r===void 0?p1[t][1]:j(r),escolher:()=>b1(t,e)}}),extra:S`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...f1].map(t=>S`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{y_(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}function t0(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return C`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var n0=e=>[e.casas[0],e.casas.at(-1)];function r0(e,t){let{lado:n}=T_[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return S`<main class="jg cp" data-jogo="cacapalavras">
    ${sm(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,j(e.segundos))}
    <h1 class="cp__tema">${y1(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>w1(e,n,t)}
      @pointermove=${n=>T1(e,n,t)}
      @pointerup=${()=>E1(e,t)}
      @pointercancel=${()=>{R=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?t0(...n0(e),n,m1[t%m1.length]):w)}
        ${R===null?w:t0(R.de,R.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>S`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===_1?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||l1(e)||(S1(e,a,R?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>S`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${m1[t%m1.length]}`}
          >
            ${e.nome}${e.achada?S`<span class="cp__oculto">, achada</span>`:w}
          </li>`)}
    </ul>
    ${l1(e)?I(`Achou todas!`,`Em ${j(e.segundos)}${g1?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>b1(e.nivel,t)):S`<div class="jg__acoes jg__largura">
            ${F(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==R?.de)??r[0];if(n===void 0)return;let i=n.casas[0];R={de:i,ate:i,dedo:!1},_1=i,e.dicas+=1,__(e),t()})}
          </div>`}
  </main>`}var i0={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?g_():null;return n===null?e0(t):r0(n,t)},esquecer:v1,bater:()=>{let e=g_();return e===null||l1(e)?!1:(e.segundos+=1,__(e),!0)},tecla:(e,t)=>{let n=g_(),r=e.startsWith(`Arrow`)?u_(e):null;if(n===null||r===null)return!1;let{lado:i}=T_[n.nivel],a=c_(_1,r,i,i);return a!==null&&(_1=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},a0=`jogos_caixas_partida`,o0=`jogos_caixas_tempos`,s0=()=>k(a0),c0=e=>A(a0,e),l0={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},u0=[`cima`,`direita`,`baixo`,`esquerda`],d0=e=>(e+2)%4,f0=e=>e.caixas.every(t=>e.alvos.includes(t)),p0=(e,t)=>t!==null&&!e.paredes.includes(t);function m0(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of u0){let a=c_(i,t,e.largura,e.altura);!p0(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function h0(e,t){let n=m0(e,t);return n!==null&&(e.gente=t),n}function g0(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=c_(r,u0[d0(u0.indexOf(n))],e.largura,e.altura),a=c_(r,n,e.largura,e.altura);if(!p0(e,i)||!p0(e,a)||e.caixas.includes(a))return null;let o=m0(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function _0(e,t){let n=c_(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?g0(e,[r,t]):h0(e,n)}function v0(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function y0(e){let t=e.feitas.slice(0,-1);v0(e);for(let n of t)g0(e,n)}var b0=64;function x0(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>p0(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>u0.map(r=>n.get(c_(t,r,e.largura,e.altura)??-1)??-1))}}function S0({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var C0=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*b0+t,0)*b0+t;function w0(e,t){let n=[],r=Math.floor(e/b0);for(let e=0;e<t;e+=1)n.unshift(r%b0),r=Math.floor(r/b0);return{caixas:n,pedaco:e%b0}}var T0=(e,t,n)=>(e*b0+t)*4+n,E0=e=>Math.floor(e/256),ev=e=>Math.floor(e/4)%b0;function tv(e,t=1/0){let n=x0(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=C0(u,S0(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=E0(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=w0(e,r);i.fill(0);for(let e of d)i[e]=1;S0(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=C0(d.map(t=>t===e?r:t),S0(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,T0(u,r,d0(t))),l.push(p))}}return c}function nv(e,t){let n=x0(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(C0(i,S0(n,r,a,o,[])));return s===void 0||E0(s)===0?null:[i.indexOf(ev(s)),u0[s%4]]}function rv(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return S0(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}function iv(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=_p(i,t);a.add(e);let o=c_(e,u0[_p(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=x0(o);if(!rv(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[_p(s.casas.length,t)]);return{...o,alvos:[...c]}}var av=40,ov=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function sv(e,t){let n=0,r=null;for(let i=nv(e,t);i!==null;i=nv(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,g0(e,i);return v0(e),n}function cv(e,t){let n=l0[e];for(;;){let r=iv(n,t);if(r===null)continue;let{casas:i}=x0(r),a=tv(r,n.ate),o=[...a].filter(([,e])=>E0(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<av&&o.length>0;l+=1){let[l,u]=o[_p(o.length,t)],{caixas:d,pedaco:f}=w0(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=ov(e,r,p,E0(u)),ee=sv(m,a);ee<=c||(s=m,c=ee)}if(s!==null)return s}}var lv={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},uv=40,dv=12,fv=55,pv=.6,mv={direita:0,baixo:90,esquerda:180,cima:270},hv=null,gv=null,_v=null,vv=``,yv=!1;function bv(){_v=gv=hv=null,vv=``,yv=!1}function xv(e,t){c0(cv(e,Math.random)),bv(),y(`caixas/jogar`),t()}var Sv=(e,t)=>`translate(${(t%e.largura+.5)*uv}px, ${(Math.floor(t/e.largura)+.5)*uv}px)`;function Cv(e,t,n,r){if(Ep()||n.length===0)return;let i=Math.min(n.length*fv,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:Sv(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}function wv(e,t,n){if(f0(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(vv=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(gv=null),f0(e)&&(e.dicas===0&&(yv=hp(o0,e.nivel,e.segundos)),P()),c0(e),Cv(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function Tv(e,t,n){t(e),gv=null,vv=``,c0(e),n()}function Ev(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*uv+24)/n.width;return[((t.clientX-n.left)*r-dv)/uv,((t.clientY-n.top)*r-dv)/uv]}var ey=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t);function ty(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=Ev(e,t),i=ey(e,n,r);hv={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}function ny(e,t,n){if(hv===null||!t.isPrimary)return;let[r,i]=Ev(e,t),a=r-hv.x,o=i-hv.y;if(Math.max(Math.abs(a),Math.abs(o))<pv)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=hv,u=Math.sign(s?a:o);hv={x:s?hv.x+u:r,y:s?i:hv.y+u,caixa:l,andou:!0},l<0?wv(e,e=>_0(e,c),n):!wv(e,e=>g0(e,[l,c]),n)&&!f0(e)&&(vv=`Não dá para empurrar esta caixa para esse lado.`)}function ry(e,t,n){let r=hv;if(hv=null,r===null||r.andou||f0(e))return;if(r.caixa>=0){let t=gv;t?.[0]===r.caixa?wv(e,e=>g0(e,t),n):(vv=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=ey(e,...Ev(e,t));i===null||e.paredes.includes(i)||wv(e,e=>h0(e,i),n)||(vv=`O castor não chega lá: há caixa no caminho.`)}function iy(e){let t=s0(),n=M(o0);return cm({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!f0(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${lv[t.nivel]}`}:null,escolhas:Object.keys(l0).map(t=>{let r=n[t];return{id:t,nome:lv[t],detalhe:r===void 0?`${l0[t].caixas} caixas`:j(r),escolher:()=>xv(t,e)}})})}function ay(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*uv,i=Math.floor(n/e.largura)*uv;return e.paredes.includes(n)?C`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:C`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}function oy(e,t){let n=e.largura*uv+24,r=e.altura*uv+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=N(e.feitas.length,`empurrão`,`empurrões`);return S`<main class="jg ec" data-jogo="caixas">
    ${sm(`#/caixas`,`Menu`,a,j(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>ty(e,t)}
      @pointermove=${n=>ny(e,n,t)}
      @pointerup=${n=>ry(e,n,t)}
      @pointercancel=${()=>{hv=null}}
    >
      ${ay(e)}
      ${e.alvos.map(t=>C`<g style=${`transform:${Sv(e,t)}`}>${xc}</g>`)}
      ${e.caixas.map((t,n)=>C`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${gv?.[0]===n}
            style=${`transform:${Sv(e,t)}`}>${bc(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${Sv(e,e.gente)}`}>${Sc}</g>
      ${gv===null?w:C`<g class="ec__seta" style=${`transform:${Sv(e,e.caixas[gv[0]])}`}>
              <g transform=${`rotate(${mv[gv[1]]}) translate(22 0)`}>${Cc}</g></g>`}
    </svg>
    ${f0(e)?I(`Tudo no lugar!`,`Em ${j(e.segundos)}${yv?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>xv(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${vv}</p>
            <div class="jg__acoes jg__largura">
              ${F(`desfazer`,`Desfazer`,()=>Tv(e,y0,t),{desligado:e.feitas.length===0})}
              ${F(`dica`,`Dica`,()=>function(e,t){_v??=tv(e),gv=nv(e,_v),vv=gv===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,c0(e),t()}(e,t))}
              ${F(`recomecar`,`Recomeçar`,()=>Tv(e,v0,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var sy={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?s0():null;return n===null?iy(t):oy(n,t)},esquecer:bv,bater:()=>{let e=s0();return e===null||f0(e)?!1:(e.segundos+=1,c0(e),!0)},tecla:(e,t)=>{let n=s0(),r=u_(e);return n===null||r===null?!1:(wv(n,e=>_0(e,r),t),!0)}},cy=`jogos_cobrinha_recordes`,ly={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function uy(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[_p(n.length,t)]??-1}function dy(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=c_(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),i||e.estrela.passos<=0)&&(e.estrela=null),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=uy(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:uy(n,t),passos:40})}}var fy=(e,t)=>Math.max(e*.55,e-t*3),py={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},my=`normal`,hy=null,gy=null;function _y(){gy?.parar(),hy=gy=null}function vy(e){gy?.parar(),hy={jogo:function(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:uy(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}(Math.random),parada:!0,sobra:0,recorde:!1},gy=ig(t=>{let n=hy;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=fy(py[my][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,dy(n.jogo,Math.random),n.jogo.morta&&(n.recorde=gp(cy,my,n.jogo.pontos)),n.recorde&&P(),e())},()=>{hy!==null&&(hy.parada=!0),e()}),e()}function yy(e,t){hy===null||hy.jogo.morta||(hy.parada=!1,function(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==ly[n]&&e.fila.push(t)}(hy.jogo,e),t())}function by(e){let t=M(cy);return cm({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(py).map(n=>{let r=t[n];return{id:n,nome:py[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>function(e,t){my=e,_y(),y(`cobrinha/jogar`),t()}(n,e)}})})}var xy=e=>[e%15+.5,Math.floor(e/15)+.5],Sy=(e,t)=>C`<g transform=${`translate(${xy(e).join(` `)})`}>${t}</g>`,Cy=C`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,wy=C`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,Ty={direita:0,baixo:90,esquerda:180,cima:270};function Ey(e,t){return C`<polyline class="cb__corpo" points=${e.map(e=>xy(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:C`<circle class="cb__mancha" cx=${xy(e)[0]} cy=${xy(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${xy(e[0]).join(` `)}) rotate(${Ty[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>C`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}function e2(e){hy===null&&vy(e);let t=hy,n=t.jogo,r=f_(t=>yy(t,e));return S`<main class="jg cb" data-jogo="cobrinha">
    ${sm(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,py[my][0])}
    <svg
      class="cb__campo jg__toque"
      viewBox="0 0 ${15} ${19}"
      role="img"
      aria-label=${`Cobra com ${n.corpo.length} casas`}
      data-cabeca=${n.corpo[0]}
      @pointerdown=${r.comecar}
      @pointermove=${r.mover}
      @pointerup=${r.soltar}
      @pointercancel=${r.soltar}
    >
      ${Sy(n.comida,Cy)} ${n.estrela===null?``:Sy(n.estrela.casa,wy)}
      ${Ey(n.corpo,n.direcao)}
    </svg>
    ${n.morta?I(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>vy(e)):S`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${F(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var t2={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?e2(t):by(t),esquecer:_y,tecla:(e,t)=>{let n=u_(e);return n!==null&&(yy(n,t),!0)}},n2=`jogos_damas_partida`,r2=`jogos_damas_vitorias`,i2=()=>k(n2),a2=e=>A(n2,e),o2=e=>(Math.floor(e/8)+e)%2==1,s2=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),c2=e=>Math.sign(e);function l2(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of s2[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&c2(e[d])===-c2(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];l2(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function u2(e,t){let n=[];for(let r=0;r<64;r+=1)c2(e[r])===t&&l2(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(c2(i)!==t)continue;let a=Math.abs(i)===2;s2[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function d2(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?c2(r)*2:r,n}var f2=e=>({modo:e,casas:Array.from({length:64},(e,t)=>o2(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),p2=`Pp.bB`,m2=e=>e.map(e=>p2[e+2]).join(``),h2=e=>[...e].map(e=>p2.indexOf(e)-2);function g2(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:m2(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=d2(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=m2(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;u2(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}function _2(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=h2(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}var v2=-1e5;function y2(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=c2(r)*(320+o);else{let e=r>0?7-i:i;n+=c2(r)*(100+e*3+o+(e===0?10:0))}}return n*t}var b2=e=>e===1?-1:1;function x2(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=u2(e,t);if(o.length===0)return v2-n;if(n<=0&&o[0]?.tomadas.length===0)return y2(e,t);let s=-1/0;for(let c of o){let o=-x2(d2(e,c),b2(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function S2(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-x2(d2(e,s),b2(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var C2=1/3,w2=25e3,T2=14;function E2(e,t,n,r){let i=u2(e,t);if(i.length<2)return i[0]??null;let a=_p(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<C2)return o[0]??null;let s={nos:0,teto:w2};if(n!==`dificil`)return S2(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=T2;n+=1){let r=S2(e,t,o,n,s);if(r===null)break;c=r}return c}var e4={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},t4=600,n4=[],r4;function i4(){n4=[],clearTimeout(r4),r4=void 0}function a4(e,t){a2(f2(e)),i4(),y(`damas/jogar`),t()}var o4=e=>e.modo!==`dupla`&&e.vez!==1;function s4(e,t,n){if(n4=[],nm(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),g2(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=M(r2);A(r2,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&P(),a2(e),n()}function c4(e,t){e.estado===`jogando`&&o4(e)&&r4===void 0&&(r4=setTimeout(()=>{if(r4=void 0,e.modo===`dupla`)return;let n=E2(e.casas,e.vez,e.modo,Math.random);n!==null&&s4(e,n,t)},t4))}var l4=e=>e.filter(e=>e.de===n4[0]&&n4.slice(1).every((t,n)=>e.caminho[n]===t));function u4(e,t,n){if(e.estado!==`jogando`||o4(e))return;let r=u2(e.casas,e.vez),i=n4.length-1,a=i<0?[]:l4(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===n4.length){s4(e,o,n);return}n4=[...n4,t]}else n4=r.some(e=>e.de===t)?n4.length===1&&n4[0]===t?[]:[t]:[];n()}function d4(e){let t=i2(),n=M(r2);return cm({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${e4[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(e4).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:N(r,`vitória`,`vitórias`);return{id:t,nome:e4[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>a4(t,e)}})})}var f4=S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,p4=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,m4=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`;function h4(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return S`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?f4:w}</span
  >`}function g4(e,t){if(o4(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return n4.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}function _4(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${e4[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return I(n,r,`Jogar outra`,()=>a4(e.modo,t))}function v4(e,t){c4(e,t);let n=e.estado===`jogando`,r=n&&!o4(e)?u2(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(n4.length===0?[]:l4(r).map(e=>e.caminho[n4.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return S`<main class="jg dm" data-jogo="damas">
    ${sm(`#/damas`,`Menu`,e4[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!o2(r))return S`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:p4(n);return S`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${m4(r)}: ${s}`}
          aria-pressed=${n4[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&n4.length===0}
          ?data-alvo=${o}
          ?data-trilha=${n4.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>u4(e,r,t)}
        >
          ${n===0?w:h4(e,r)}
        </button>`})}
    </div>
    ${n?S`<p class="jg__aviso jg__largura" role="status">
            ${g4(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:_4(e,t)}
    <div class="jg__acoes jg__largura">
      ${F(`desfazer`,`Desfazer`,()=>{i4(),_2(e),a2(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}var y4={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?i2():null;return n===null?d4(t):v4(n,t)},esquecer:i4},b4={},x4=fa(class extends pa{constructor(){super(...arguments),this.ot=b4}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return bi}else if(this.ot===t)return bi;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),S4=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},C4=fa(class extends pa{constructor(e){if(super(e),e.type!==da.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=xa(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=va(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=va(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=va(i[d],a[m]),_a(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=va(i[f],a[p]),_a(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=S4(o,p,m),u=S4(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=_a(e,i[d]);va(t,a[p]),c[p]=t}else c[p]=va(n,a[p]),_a(e,i[d],n),i[t]=null;p++}else Sa(i[f]),f--}else Sa(i[d]),d++;for(;p<=m;){let t=_a(e,c[m+1]);va(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Sa(e)}return this.ut=o,ba(e,c),bi}}),w4=`jogos_feira_partida`,T4=`jogos_feira_sobras`,E4=()=>k(w4),e3=e=>A(w4,e),t3=56,n3={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},r3=new Set,i3=e=>e.pedidos.map(e=>e.faltam),a3=-1,o3=e=>e.pedidos.every(e=>e.faltam===0),s3=e=>o3(e)||e.trocas===0,c3=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function l3(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===a3?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function u3(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function d3(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<t3;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function f3(e,t){let n=new Set,r=new Map,i=l3(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:a3,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return d3(e,n),{saem:n,nascem:r}}function p3(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=f3(e,[t,n]);return r.saem.size===0?null:r}return d3(e,a),{saem:a,nascem:new Map}}var m3=(e,t,n)=>c3(t,n)&&p3(u3(e,t,n),t,n)!==null;function h3(e){let t=[];for(let n=0;n<t3;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<t3&&m3(e,n,r)&&t.push([n,r]);return t}function g3(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:_p(t,n)};while(_3(r));if(l3(r).length===0&&h3(r).length>0)return r}}function _3(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function v3(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<t3;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:_p(n3[e.nivel].produtos,i)}:s[t-c]}return a}function y3(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=n3[e],o=Array.from({length:t3},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(_p(n,t));return{nivel:e,banca:g3(o,n,t),proxima:t3,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}function b3(e,t,n,r){if(s3(e)||!c3(t,n))return null;let i=u3(e.banca,t,n),a=p3(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:i3(e)}),i=v3(e,i,a,r),a=f3(i,[])}return o.push({banca:i,somem:r3,faltam:i3(e)}),h3(i).length===0&&(i=g3(i,n3[e.nivel].produtos,r),o.push({banca:i,somem:r3,faltam:i3(e)})),e.banca=i,o}function x3(e){let t=null,n=-1;for(let[r,i]of h3(e.banca)){let a=u3(e.banca,r,i),{saem:o,nascem:s}=p3(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}var S3={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},C3=260,w3=200,T3=.45,E3=.5,e6=null,t6=null,n6=0,r6=null,i6=null,a6=null,o6=null,s6=``,c6=!1;function l6(){clearTimeout(n6),o6=a6=i6=r6=t6=e6=null,s6=``,c6=!1}function u6(e,t){e3(y3(e,Math.random)),l6(),y(`feira/jogar`),t()}var d6=e=>new Set(e.map(e=>e.id));function f6(e,t,n,r){let[i,...a]=e;i===void 0?(e6=null,n(),r()):(e6={banca:i.banca,somem:new Set,faltam:t},r(),n6=window.setTimeout(()=>{t6=d6(i.banca),i.somem.size===0?f6(a,i.faltam,n,r):(e6=i,r(),n6=window.setTimeout(()=>f6(a,i.faltam,n,r),w3))},C3))}function p6(e,t,n){if(Ep())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}function m6(e,t,n,r){if(e6!==null||s3(e))return;let i=i3(e);t6=d6(e.banca);let a=b3(e,t,n,Math.random);if(i6=null,r(),a===null){s6=`Essa troca não junta três iguais.`,p6(e,t,n);return}o6=null,s6=``,e3(e),o3(e)&&e.dicas===0&&(c6=gp(T4,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{o3(e)?P():o&&!s3(e)&&(s6=`Não havia mais troca: a banca foi misturada.`)};Ep()?s():f6(a,i,s,r)}function h6(e,t,n){i6!==null&&c3(i6,t)?m6(e,i6,t,n):(i6=i6===t?null:t,s6=``,n())}function g6(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}function _6(e,t){if(t.button!==0||!t.isPrimary||e6!==null||s3(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=g6(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));a6=null,r6={casa:a*7+i,x:n,y:r}}function v6(e,t,n){if(r6===null||!t.isPrimary)return;let[r,i]=g6(t),a=r-r6.x,o=i-r6.y;if(Math.max(Math.abs(a),Math.abs(o))<T3)return;let{casa:s}=r6;r6=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*E3,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||m6(e,s,f*7+d,n)}var y6=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${el(e)}</svg>`;function b6(e){let t=E4(),n=M(T4);return cm({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!s3(t)&&t.trocas<n3[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${S3[t.nivel]}`}:null,escolhas:Object.keys(n3).map(t=>{let r=n[t],{pedidos:i,trocas:a}=n3[t];return{id:t,nome:S3[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>u6(t,e)}}),extra:S`<ul class="fe__forcas jg__largura">
      <li>
        ${y6({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${y6({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}var x6=e=>e?.forca===`sacola`?`sacola`:`${wc[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`;function S6({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)t6===null||t6.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return C4(n,({peca:e})=>e.id,({peca:e,casa:n})=>S`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??w}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${i6===n}
        ?data-cursor=${a6===n}
        ?data-dica=${o6?.includes(n)??!1}
        style=${`--queda:${t6?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${x4([e.tipo,e.forca],()=>y6(e))}</i
      >`)}function C6(e,t){let n=e6??{banca:e.banca,somem:new Set,faltam:i3(e)},r=s3(e)&&e6===null,i=i6??a6;return S`<main class="jg fe" data-jogo="feira">
    ${sm(`#/feira`,`Menu`,N(e.trocas,`troca`,`trocas`),S3[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return S`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${y6({tipo:e})}
          <span aria-label=${`${wc[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${x6(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${i6===null?``:`, escolhida`}`}`}
      ?data-ocupada=${e6!==null}
      @pointerdown=${t=>_6(e,t)}
      @pointermove=${n=>v6(e,n,t)}
      @pointerup=${()=>function(e,t){let n=r6;r6=null,n!==null&&h6(e,n.casa,t)}(e,t)}
      @pointercancel=${()=>{r6=null}}
    >
      ${S6(n)}
    </div>
    ${r?o3(e)?I(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${N(e.trocas,`troca`,`trocas`)} de sobra`}${c6?`, o seu recorde`:``}.`,`Outro pedido`,()=>u6(e.nivel,t)):I(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${wc[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>u6(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${s6}</p>
            <div class="jg__acoes jg__largura">
              ${F(`dica`,`Dica`,()=>function(e,t){e6===null&&(o6=x3(e),i6=null,s6=`Troque as duas que brilham.`,e.dicas+=1,e3(e),t())}(e,t),{desligado:e6!==null})}
            </div>`}
  </main>`}var w6={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?E4():null;return n===null?b6(t):C6(n,t)},esquecer:l6,tecla:(e,t)=>{let n=E4();if(n===null||e6!==null||s3(n))return!1;if(e===`Enter`||e===` `)return a6===null||document.activeElement?.matches(`a, button`)?!1:(h6(n,a6,t),!0);let r=u_(e);if(r===null)return!1;let i=a6??31,a=a6===null?i:c_(i,r,7,8);return a===null||(a6=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),i6!==null&&c3(i6,a)&&m6(n,i6,a,t),t()),!0}},T6=`jogos_fliperama_recordes`,E6=[`esquerda`,`direita`],eb=1800,tb=`normal`,z=null,nb=null,rb=new Map;function ib(){nb?.parar(),z=nb=null,rb.clear()}var ab=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function ob(e,t){if(z===null||z.parada||du(z.partida))return;let n=z.partida;z.recado!==null&&(z.recado.falta-=e)<=0&&(z.recado=null);for(let t of nd(n,e,Math.random))z.recado={texto:ab(t,n),falta:eb},t===`festa`&&P();du(n)&&(z.recado=null,z.recorde=gp(T6,n.ritmo,n.pontos),z.recorde&&P()),t()}function sb(e){ib(),z={partida:uu(tb),parada:!1,recorde:!1,recado:null},nb=ig(t=>ob(t,e),()=>{z!==null&&(z.parada=!0),rb.clear(),cb(),e()}),e()}function cb(){if(z===null)return;let e=new Set(rb.values());for(let t of E6)hu(z.partida,t,e.has(t))}function lb(e,t){z===null||z.parada||du(z.partida)||(rb.set(e,t),cb(),function(e){e.pronta&&!du(e)&&(e.puxada??=0)}(z.partida))}function ub(e){rb.delete(e)&&z!==null&&(cb(),z.parada||_u(z.partida))}function db(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),lb(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}function fb(e){let t=M(T6);return cm({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(yl).map(n=>{let r=t[n];return{id:n,nome:yl[n].nome,detalhe:`${yl[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${rs(r)}`,escolher:()=>function(e,t){ib(),tb=e,y(`fliperama/jogar`),t()}(n,e)}}),extra:S`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${ld}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${cd(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}var pb=vl.map(e=>C`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),mb=e=>E6.map(t=>{let{eixo:n,ponta:r}=mu(e,t);return C`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${ol.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),hb=(e,t)=>C`<circle class="fl__bola" cx=${e} cy=${t} r=${tl}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`;function gb(e){let t=pu(e),n=il.y+tl+t*7;return C`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!du(e)?hb(il.x,n-tl):``}`}var _b=e=>C`
  ${fl.map(([t,n],r)=>C`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${ld}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${pl.map((t,n)=>C`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${ml.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${od}
  </g>
  <g transform=${`translate(${hl.x} ${hl.y})`}>${cd(e.acesa)}</g>
  ${ul.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return C`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${dl-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${ad(r,i)}</g>`})}`;function vb(e){z===null&&sb(e);let t=z,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!du(n)?`Segure e solte para lançar`:null);return S`<main class="jg fl" data-jogo="fliperama">
    ${sm(`#/fliperama`,`Menu`,`${rs(n.pontos)} pontos`,`Bola ${fu(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${db}
      @pointerup=${e=>ub(e.pointerId)}
      @pointercancel=${e=>ub(e.pointerId)}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div class="fl__moldura">
        <svg
          class="fl__mesa"
          viewBox="0 0 ${100} ${160}"
          role="img"
          aria-label=${`Bolas na mesa: ${n.bolas.length}`}
          data-pronta=${n.pronta}
          data-bolas=${n.bolas.length}
        >
          ${x4([],()=>ud)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${x4([],()=>pb)} ${_b(n)} ${gb(n)} ${mb(n)}
          ${n.bolas.map(e=>hb(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${du(n)?w:S`<div class="fl__botoes">
              <span class="fl__botao" ?data-apertado=${n.palhetas.esquerda.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M15 5 L7 12 L15 19 Z"></path></svg
              ></span>
              <span @pointerdown=${e=>e.stopPropagation()}>
                ${F(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
              </span>
              <span class="fl__botao" ?data-apertado=${n.palhetas.direita.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M9 5 L17 12 L9 19 Z"></path></svg
              ></span>
            </div>`}
    </div>
    ${du(n)?I(`Acabaram as bolas`,`${rs(n.pontos)} pontos na velocidade ${yl[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>sb(e)):w}
  </main>`}var yb={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},bb={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?vb(t):fb(t),esquecer:ib,tecla:e=>{let t=yb[e.toLowerCase()];return t!==void 0&&(rb.has(e.toLowerCase())||lb(e.toLowerCase(),t),!0)},teclaSolta:e=>ub(e.toLowerCase())},xb=`jogos_frutas_partida`,Sb=`jogos_frutas_recordes`,Cb=()=>k(xb),wb=e=>A(xb,e),Tb=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],Eb=Tb.length-1,e8=5,t8=100,n8=5,r8=6,i8=28e-5,a8=.22,o8=.35,s8=160,c8=500,l8=1600,u8=600,d8=.0015,f8=e=>{let t=Tb[e.tipo];return e.cresce<=0?t:t-(t-(Tb[e.tipo-1]??t))*(e.cresce/s8)},p8=e=>e===Eb?t8:(e+1)*(e+2)/2,m8=e=>({frutas:[],vez:0,proxima:_p(e8,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,acabou:!1}),h8=(e,t,n)=>Math.min(n,Math.max(t,e));function g8(e,t){let n=Tb[e.vez];e.mao=h8(t,n,100-n)}function _8(e,t){if(e.acabou||e.espera>0)return!1;g8(e,e.mao);let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:h8(n,Tb[e.vez],100-Tb[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=_p(e8,t),g8(e,e.mao),e.espera=c8,e.quieta=0,!0}function v8(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=n,u=(e.f.x-e.x)*c+(e.f.y-e.y)*l-e.r*(e.f.a-e.a);t!==null&&(u-=(t.f.x-t.x)*c+(t.f.y-t.y)*l+t.r*(t.f.a-t.a));let d=o8*s,f=h8(u/(3*(a+o)),-d,d);e.f.x-=c*f*a,e.f.y-=l*f*a,e.f.a+=2*f*a/e.r,t!==null&&(t.f.x+=c*f*o,t.f.y+=l*f*o,t.f.a+=2*f*o/t.r)}function y8(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?v8(n,t,0,-1,o):v8(n,t,i/c,a/c,o-c)}n.f.x<n.r&&v8(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&v8(n,null,-1,0,n.f.x-(100-n.r)),n.f.y>140-n.r&&v8(n,null,0,-1,n.f.y-(140-n.r))}}function b8(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>f8(a)+f8(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=p8(a.tipo),a.tipo!==Eb&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:s8,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}function x8(e){e.espera=Math.max(0,e.espera-n8);let t=e.frutas.map(e=>{let t={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-n8),e.vy+=i8*n8,e.x+=e.vx*n8,e.y+=e.vy*n8,e.a+=e.va*n8;let n=f8(e);return{f:e,r:n,peso:n*n,...t}});for(let e=0;e<r8;e+=1)y8(t);let n=0;for(let{f:e,r,x:i,y:a,a:o}of t){e.x=h8(e.x,r,100-r),e.y=Math.min(e.y,140-r),e.vx=(e.x-i)/n8,e.vy=(e.y-a)/n8,e.va=(e.a-o)/n8*.995;let t=Math.hypot(e.vx,e.vy);t>a8&&(e.vx*=a8/t,e.vy*=a8/t),n=Math.max(n,t),e.acima=e.y-r<24?e.acima+n8:0}let r=b8(e);return e.acabou=e.frutas.some(e=>e.acima>=l8),e.quieta=r.length===0&&n<d8&&e.frutas.every(e=>e.acima===0)?e.quieta+n8:0,r}var S8=e=>!e.acabou&&(e.espera>0||e.frutas.length>0&&e.quieta<u8);function C8(e,t){let n=[];for(e.sobra+=t;e.sobra>=n8&&S8(e);)e.sobra-=n8,n.push(...x8(e));return S8(e)||(e.sobra=0),n}var w8=`caixote`,T8=4,E8=null,ex=!1,tx=null;function nx(){tx?.parar(),E8=tx=null,ex=!1}function rx(e,t,n){if(!S8(e))return;let r=C8(e,t);e.acabou&&(ex=gp(Sb,w8,e.pontos)),(r.length>0||e.acabou)&&wb(e),(ex||r.some(e=>e>=Eb-1))&&P(),n()}function ix(e){nx(),wb(m8(Math.random)),y(`frutas/jogar`),e()}function ax(e,t){E8===null||E8.acabou||(g8(E8,e),t())}function ox(e){E8!==null&&_8(E8,Math.random)&&(wb(E8),e())}function sx(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var cx=()=>S`<div
    class="ft__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${hd.map(e=>e.nome).join(`, `)}.`}
  >
    ${x4([],()=>hd.map((e,t)=>gd(t)))}
  </div>`;function lx(e){let t=Cb(),n=M(Sb)[w8];return cm({jogo:`frutas`,classe:`ft`,nome:`Frutas`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Se as frutas pararem acima da linha, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/frutas/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>ix(e)}],extra:cx()})}var ux=(e,t,n,r,i)=>C`<use
    href=${`#ft-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`;function dx(e){let t=E8??function(e){let t=Cb()??m8(Math.random);return E8=t,tx=ig(n=>rx(t,n,e),e),t}(e),n=t.frutas.some(e=>e.acima>l8/4);return S`<main class="jg ft" data-jogo="frutas">
    ${sm(`#/frutas`,`Menu`,`${t.pontos} pontos`,S`<span class="ft__proxima" role="img" aria-label=${`Depois: ${hd[t.proxima]?.nome}`}
        >Depois ${gd(t.proxima)}</span
      >`)}
    <svg
      class="ft__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${hd[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      @pointerdown=${t=>ax(sx(t),e)}
      @pointermove=${t=>ax(sx(t),e)}
      @pointerup=${t=>{ax(sx(t),e),ox(e)}}
    >
      <defs>
        ${x4([],()=>hd.map((e,t)=>C`<g id=${`ft-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="ft__limite" ?data-perigo=${n} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0?w:C`<line class="ft__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              ${ux(t.vez,t.mao,11,Tb[t.vez],0)}`}
      ${t.frutas.map(e=>ux(e.tipo,e.x,e.y,f8(e),e.a))}
    </svg>
    ${t.acabou?I(`O caixote encheu`,`${t.pontos} pontos${ex?`, o seu recorde`:``}. A maior fruta: ${hd[t.maior]?.nome}.`,`De novo`,()=>ix(e)):cx()}
  </main>`}var fx={id:`frutas`,nome:`Frutas`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?dx(t):lx(t),esquecer:nx,tecla:(e,t)=>{if(E8===null||E8.acabou)return!1;if(e===` `||e===`ArrowDown`)ox(t);else if(e===`ArrowLeft`)ax(E8.mao-T8,t);else if(e===`ArrowRight`)ax(E8.mao+T8,t);else return!1;return!0}},px=`jogos_kobijong_partida`,mx=`jogos_kobijong_opcoes`,hx=`jogos_kobijong_tempos`,gx={relogio:!0,marcarPresas:!0,fundo:`musgo`},_x=()=>k(px),vx=e=>A(px,e),yx=()=>({...gx,...k(mx)}),bx=e=>A(mx,e);function xx(e){return new Set(e.fora.flat())}function Sx(e){return e.faces.length-e.fora.length*2}function Cx(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function wx(e,t){return e.flatMap((n,r)=>Cx(e,t,r)?[r]:[])}function Tx(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function Ex(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=wx(e,r);if(t.length<2)break;let a=[Tx(t,n),Tx(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function e5(e,t){let n=Ex(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(Tx(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function t5(e,t){let n=new Map;for(let r of wx(e,xx(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function n5(e,t,n){let r=xx(t),i=Ex(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=Tx(a,n);t.faces[e]=i,t.faces[r]=i}return i}function r5(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var i5=r5([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),a5=r5([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),o5=r5([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),s5=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:i5},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:a5},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:o5}];function c5(e){let t=s5.find(t=>t.id===e)??s5[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var l5=.65,u5=null,d5=[],f5=``,p5=!1;function m5(){u5=null,d5=[],f5=``,p5=!1}function h5(e,t){let{mesa:n}=e5(c5(e).posicoes,Math.random);vx({tabuleiro:e,mesa:n,segundos:0}),m5(),y(`kobijong/jogar`),t()}var g5=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],_5=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function v5(e){let t=yx(),n=_x(),r=M(hx),i=n=>{bx({...t,...n}),e()};return cm({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&Sx(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${c5(n.tabuleiro).nome}, ${Sx(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:s5.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${j(n)}`,escolher:()=>h5(t.id,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${_5.map(([e,n])=>lm(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${g5.map(([e,n])=>S`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}function y5(e,t){let{posicoes:n}=c5(e.tabuleiro);d5=[],f5=``,Cx(n,xx(e.mesa),t)?u5===t?u5=null:u5===null||!function(e,t,n,r){return function(e,t,n,r){let i=xx(t);return n!==r&&t.faces[n]===t.faces[r]&&Cx(e,i,n)&&Cx(e,i,r)}(e,t,n,r)?(t.fora.push([n,r]),!0):!1}(n,e.mesa,u5,t)?u5=t:(nm(...[u5,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),u5=null,Sx(e.mesa)===0&&(p5=hp(hx,e.tabuleiro,e.segundos),P())):f5=`Essa peça está presa.`}function b5(e,t,n){let{posicoes:r}=c5(e.tabuleiro),i=xx(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*l5,s=(Math.max(...r.map(e=>e.y))+2)*2+a*l5,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return S`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=pm[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return w;let f=Cx(r,i,u),p=(a-l.z)*l5;return S`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${u5===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${d5.includes(u)}
        @click=${()=>{y5(e,u),vx(e),n()}}
      >
        ${mp(d.svg)}
      </button>`})}
  </div>`}function x5(e,t){let n=yx(),r=c5(e.tabuleiro),i=Sx(e.mesa),a=i>0&&t5(r.posicoes,e.mesa)===null,o=n=>()=>{u5=null,d5=[],f5=``,n(),vx(e),t()};return S`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${sm(`#/kobijong`,`Menu`,r.nome,S`<span data-restam=${i}>${N(i,`peça`,`peças`)}</span>${n.relogio?S`<br />${j(e.segundos)}`:w}`)}
    ${i===0?I(`Mesa limpa!`,`Em ${j(e.segundos)}${p5?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>h5(e.tabuleiro,t)):S`${b5(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:f5}
            </p>
            <div class="jg__acoes jg__largura">
              ${F(`desfazer`,`Desfazer`,o(()=>(e.mesa.fora.pop(),void 0)),{desligado:e.mesa.fora.length===0})}
              ${F(`dica`,`Dica`,o(()=>{d5=t5(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${F(`embaralhar`,`Embaralhar`,o(()=>{n5(r.posicoes,e.mesa,Math.random)===null&&(f5=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}var S5=`jogos_memoria_partida`,C5=`jogos_memoria_recordes`,w5=()=>k(S5),T5=e=>A(S5,e),E5={12:3,16:4,24:4},e7=e=>e.achadas.length===e.cartas.length;function t7(e){e.viradas.length===2&&(e.viradas=[])}function n7(e,t){if(t7(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var r7=1200,i7=!1,a7;function o7(){i7=!1,clearTimeout(a7)}function s7(e,t){T5(function(e,t,n){let r=vp(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:vp([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}(e,pm.length,Math.random)),o7(),y(`memoria/jogar`),t()}function c7(e,t,n){if(e7(e))return;clearTimeout(a7);let r=e.achadas.length;n7(e,t),e7(e)&&(i7=hp(C5,e.tamanho,e.jogadas)),T5(e),e.viradas.length===2&&(a7=setTimeout(()=>{t7(e),T5(e),n()},r7)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{tm(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),e7(e)&&P()})}function l7(e){let t=w5(),n=M(C5);return cm({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!e7(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(E5).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${N(r,`jogada`,`jogadas`)}`,escolher:()=>s7(t,e)}})})}function u7(e,t){let n=E5[e.tamanho],r=e.cartas.length/n;return S`<main class="jg mm" data-jogo="memoria">
    ${sm(`#/memoria`,`Menu`,N(e.jogadas,`jogada`,`jogadas`),j(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=pm[n];return S`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>c7(e,r,t)}
        >
          ${a?mp(o?.svg??``):up}
        </button>`})}
    </div>
    ${e7(e)?I(`Todos os pares!`,`Em ${N(e.jogadas,`jogada`,`jogadas`)} e ${j(e.segundos)}${i7?`, o seu recorde`:``}.`,`Jogar outro`,()=>s7(e.tamanho,t)):w}
  </main>`}var d7={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?w5():null;return n===null?l7(t):u7(n,t)},esquecer:o7,bater:()=>{let e=w5();return e===null||e7(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,T5(e),!0)}},f7=`jogos_minas_partida`,p7=`jogos_minas_tempos`,m7=()=>k(f7),h7=e=>A(f7,e),g7={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},_7=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function v7(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var y7=e=>{let{largura:t,altura:n}=g7[e];return Array.from({length:t*n},(e,r)=>v7(r,t,n))};function b7(e,t){let{largura:n,altura:r}=g7[e.nivel],i=new Set(e.minas);return v7(t,n,r).filter(e=>i.has(e)).length}function x7(e,t,n){let{largura:r,altura:i}=g7[e],a=r*i,o=y7(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function S7(e,t,n){let{largura:r,altura:i,minas:a}=g7[e],o=new Set([t,...v7(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=vp(s,n).slice(0,a);if(x7(e,new Set(r),t))return r}}var C7=e=>e.estado===`ganhou`||e.estado===`perdeu`;function w7(e,t){let{largura:n,altura:r,minas:i}=g7[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=v7(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function T7(e,t,n){if(C7(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=S7(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){w7(e,[t]);return}let{largura:r,altura:i}=g7[e.nivel],a=v7(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===b7(e,t)&&w7(e,a)}var E7={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},e9=400,t9=!1,n9=!1,r9,i9=!1;function a9(){clearTimeout(r9)}function o9(){n9=t9=!1,a9()}function s9(e,t){h7(_7(e)),o9(),y(`minas/jogar`),t()}function c9(e,t,n,r){C7(e)||(n?function(e,t){C7(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}(e,t):T7(e,t,Math.random),e.estado===`ganhou`&&(n9=hp(p7,e.nivel,e.segundos),P()),h7(e),r())}function l9(e){let t=m7(),n=M(p7);return cm({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${E7[t.nivel]}`}:null,escolhas:Object.keys(g7).map(t=>{let r=n[t];return{id:t,nome:E7[t],detalhe:r===void 0?`${g7[t].minas} minas`:j(r),escolher:()=>s9(t,e)}})})}var u9=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,d9=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`;function f9(e,t){let{largura:n,altura:r,minas:i}=g7[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return S`<main class="jg cm" data-jogo="minas">
    ${sm(`#/minas`,`Menu`,`${i-o.size} minas`,j(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?b7(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return S`<button
          type="button"
          class="cm__casa"
          aria-label=${`Linha ${Math.floor(i/n)+1}, coluna ${i%n+1}: ${f}`}
          data-i=${i}
          data-numero=${l}
          ?data-par=${(Math.floor(i/n)+i)%2==0}
          ?data-aberta=${c}
          ?data-bandeira=${u}
          ?data-mina=${d}
          ?data-estourada=${e.estourada===i}
          @pointerdown=${n=>{i9=!1,a9(),n.pointerType!==`mouse`&&(r9=setTimeout(()=>{i9=!0,c9(e,i,!0,t)},e9))}}
          @pointerup=${a9}
          @pointerleave=${a9}
          @pointercancel=${a9}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&c9(e,i,!0,t)}}
          @click=${()=>{i9||c9(e,i,t9&&!c,t),i9=!1}}
        >
          ${d?d9:u?u9:c&&l>0?l:w}
        </button>`})}
    </div>
    ${C7(e)?I(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${j(e.segundos)}${n9?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>s9(e.nivel,t)):S`<div class="jg__acoes jg__largura">
            ${F(`bandeira`,`Pôr bandeiras`,()=>{t9=!t9,t()},{ligado:t9})}
          </div>`}
  </main>`}var p9={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?m7():null;return n===null?l9(t):f9(n,t)},esquecer:o9,bater:()=>{let e=m7();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,h7(e),!0)}},m9=`jogos_paciencia_partida`,h9=`jogos_paciencia_tempos`,g9=()=>k(m9),_9=e=>A(m9,e),v9=[8,7,0],y9=e=>Math.floor(e/13),b9=e=>e%13,x9=e=>y9(e)%2==0,S9=12;function C9(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var w9=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function T9(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function E9(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&y9(r)===i&&e.bases[i]===b9(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?b9(r)===S9:x9(a)!==x9(r)&&b9(a)===b9(r)+1}function eS(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=T9(e,t,r);return i!==null&&E9(e,n,i)}function tS(e,t,n){if(!eS(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=T9(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var nS=e=>e.bases.every(e=>e===13);function rS(e,t,n){let r=T9(e,t,n);if(r===null)return null;let i=9+y9(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>eS(e,[t,r,n]));return u===void 0?null:[t,u,n]}function iS(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+y9(n),1];if(eS(e,r))return r}return null}function aS(e,t){let n=b9(t),r=x9(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function oS(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function sS(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&b9(e.abertas[0])===S9);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+y9(s),1];if(eS(e,c)){if(aS(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!eS(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):b9(a[0])!==S9&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[y9(i)]===b9(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];eS(e,s)&&n.push({jogadas:[s,[t,9+y9(i),1]],peso:35})}}}for(let{carta:i,toques:a}of oS(e,t)){let o=Array.from({length:a},()=>v9),s=9+y9(i);if(E9(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&aS(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!E9(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var cS=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function lS(e,t,n){let r=new Set,i=[],a=e=>{if(nS(e))return!0;let o=cS(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of sS(e,t)){let r=w9(e);for(let e of n)tS(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var uS=400,dS=5e3;function fS(e,t){for(;;){let n=vp(Array.from({length:52},(e,t)=>t),t),r=C9(n);if(lS(r,e,uS)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}var pS=e=>JSON.stringify(e);function mS(e){let t=lS(e.mesa,e.compra,dS);if(t===null)return null;let n=new Map,r=w9(e.mesa);for(let i of t)n.set(pS(r),i),tS(r,e.compra,i);return n}var hS=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],gS=90,_S=8,vS=``,yS=null,bS=null,xS=!1,SS;function CS(){vS=``,bS=yS=null,xS=!1,clearTimeout(SS),SS=void 0,iC()}function wS(e,t){_9(fS(e,Math.random)),CS(),y(`paciencia/jogar`),t()}function TS(e,t,n){nS(e.mesa)||(yS=null,vS=``,t===null||!function(e,t){return tS(e.mesa,e.compra,t)?(e.feitas.push(t),!0):!1}(e,t)?vS=`Esta carta ainda não tem para onde ir.`:nS(e.mesa)&&(e.dicas===0&&(xS=hp(h9,String(e.compra),e.segundos)),P()),_9(e),n())}function ES(e){let t=g9(),n=t===null?null:iS(t.mesa);t===null||n===null?(SS=void 0,e()):(SS=setTimeout(()=>ES(e),gS),TS(t,n,e))}function eC(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${bd(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${bd(i)}: leve para a coluna vazia.`:`${bd(i)}: ponha sobre ${bd(a)}.`}function tC(e,t){let n=pS(e.mesa);bS?.has(n)||(bS=mS(e)),yS=bS?.get(n)??null,e.dicas+=1,vS=yS===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:eC(e,yS),_9(e),t()}var nC=null,rC=!1;function iC(){for(let e of nC?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);nC=null}var aC=e=>e?.closest(`[data-pilha]`)??null;function oC(e){if(nC?.andou)return;iC(),rC=!1;let t=e.target.closest(`[data-quantas]`),n=aC(t);if(t===null||n===null||e.button!==0||SS!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];nC={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function sC(e){if(nC===null)return;let t=e.clientX-nC.x,n=e.clientY-nC.y;if(!nC.andou){if(Math.hypot(t,n)<_S)return;nC.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of nC.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of nC.cartas)e.style.translate=`${t}px ${n}px`}function cC(e,t,n){if(nC===null)return;let{de:r,quantas:i,andou:a,cartas:o}=nC,s=o[0]?.getBoundingClientRect();if(iC(),!a||s===void 0)return;rC=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=aC(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(eS(t.mesa,s)){TS(t,s,n);return}}}var lC=e=>S`<b>${vd[b9(e)]}${xd(y9(e))}</b>${xd(y9(e))}`,uC=(e,t=0)=>S`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${x9(e)}
    >${lC(e)}</span
  >`,dC=.14,fC=.3,pC=3.9;function mC(e){let t=g9(),n=M(h9);return cm({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!nS(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${hS.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:hS.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:j(a),escolher:()=>wS(t,e)}})})}function hC(e,t){let n=SS!==void 0;return S`<p class="jg__aviso jg__largura" role="status">${vS}</p>
    <div class="jg__acoes jg__largura">
      ${F(`desfazer`,`Desfazer`,()=>{(function(e){e.feitas.pop(),e.mesa=C9(e.baralho);for(let t of e.feitas)tS(e.mesa,e.compra,t)})(e),yS=null,vS=``,_9(e),t()},{desligado:e.feitas.length===0||n})}
      ${F(`dica`,`Dica`,()=>tC(e,t),{desligado:n})}
      ${iS(e.mesa)===null?w:F(`subir`,`Subir todas`,()=>ES(t),{desligado:n})}
    </div>`}function gC(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=yS?.[0],s=yS?.[1],c=(n,r,i,a=0)=>S`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${bd(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${x9(n)}
      ?data-dica=${o===r&&i<=(yS?.[2]??0)}
      @click=${()=>{rC?rC=!1:SS===void 0&&TS(e,rS(e.mesa,r,i),t)}}
    >
      ${lC(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return S`<main class="jg pc" data-jogo="paciencia">
    ${sm(`#/paciencia`,`Menu`,N(e.feitas.length,`jogada`,`jogadas`),j(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${oC}
      @pointermove=${sC}
      @pointerup=${n=>cC(n,e,t)}
      @pointercancel=${iC}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return S`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${_d[t]?.nome}: ${N(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${xd(t)} ${e>1?uC(r-1):w}
            ${e>0?c(r,n,1):w}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>uC(e,(t+1-l.length)*u))}
          ${l.slice(-1).map(e=>c(e,7,1))}
        </div>
        <button
          type="button"
          class="pc__pilha pc__monte"
          data-acao="monte"
          aria-label=${r.length>0?`Virar o monte: ${N(r.length,`carta`,`cartas`)}`:`Dar a volta no monte`}
          ?data-cheio=${r.length>0}
          ?data-dica=${o===8}
          ?disabled=${r.length+i.length===0}
          @click=${()=>TS(e,v9,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*dC+Math.max(0,t.length-1)*fC,i=Math.min(1,pC/Math.max(r,1));return S`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${N(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>S`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*dC*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*dC+a*fC)*i))}
          </div>`})}
      </div>
    </div>
    ${nS(e.mesa)?I(`Todas no lugar!`,`Em ${N(e.feitas.length,`jogada`,`jogadas`)} e ${j(e.segundos)}${xS?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>wS(e.compra,t)):hC(e,t)}
  </main>`}var _C={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?g9():null;return n===null?mC(t):gC(n,t)},esquecer:CS,bater:()=>{let e=g9();return e===null||e.feitas.length===0||nS(e.mesa)?!1:(e.segundos+=1,_9(e),!0)}},vC=`jogos_sudoku_partida`,yC=`jogos_sudoku_opcoes`,bC=`jogos_sudoku_tempos`,xC={relogio:!0,marcarRepetidos:!0,conferir:!1},SC=()=>k(vC),CC=e=>A(vC,e),wC=()=>({...xC,...k(yC)}),TC=e=>A(yC,e),EC=[1,2,3,4,5,6,7,8,9],ew=Array.from({length:81},(e,t)=>t),tw=[0,1,2,3,4,5,6,7,8].flatMap(e=>[ew.filter(t=>Math.floor(t/9)===e),ew.filter(t=>t%9===e),ew.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),nw=ew.map(e=>[...new Set(tw.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]),rw=1022;function iw(e,t){let n=0;for(let r of nw[t]??[])n|=1<<(e[r]??0);return rw&~n}function aw(e){let t=0;for(let n=e;n!==0;n&=n-1)t+=1;return t}var ow=e=>EC.filter(t=>!!(e&1<<t)),sw=e=>31-Math.clz32(e&-e);function cw(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function lw(e){let t=-1,n=0,r=10;for(let i of ew){if(e[i]!==0)continue;let a=iw(e,i),o=aw(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:ow(n)}}function uw(e,t=2){let n=[...e],r=0,i=()=>{let e=lw(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function dw(e){let t=ew.map(()=>0),n=()=>{let r=lw(t);if(r===null)return!0;for(let i of cw(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function fw(e){let t=ew.map(t=>e[t]===0?iw(e,t):0);for(let e of ew){let n=t[e]??0;if(n!==0&&!(n&n-1))return[e,sw(n)]}for(let e of tw){let n=0,r=0;for(let i of e){let e=t[i]??0;r|=n&e,n|=e}let i=n&~r;if(i===0)continue;let a=sw(i),o=e.find(e=>!!((t[e]??0)&1<<a));if(o!==void 0)return[o,a]}return null}function pw(e){let t=[...e];for(let e=fw(t);e!==null;e=fw(t))t[e[0]]=e[1];return!t.includes(0)}var mw={facil:40,medio:31,dificil:24};function hw(e,t,n){let r=[...e],i=81;for(let e of cw(ew,n)){if(i<=mw[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?uw(r)===1:pw(r))?--i:r[e]=n}return r}function gw(e,t){let n=dw(t),r=hw(n,e,t);for(let i=0;i<20&&e===`dificil`&&pw(r);i++)n=dw(t),r=hw(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:ew.map(()=>0),historico:[],segundos:0,dicas:0}}function _w(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function vw(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){_w(e,[[t,0,0]]);return}let r=(nw[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});_w(e,[[t,n,0],...r])}function yw(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||_w(e,[[t,0,0]])}function bw(e){return e.valores.every((t,n)=>t===e.solucao[n])}var xw=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],Sw=e=>xw.find(([t])=>t===e)?.[1]??e,Cw=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],B=null,ww=!1,Tw=!1;function Ew(){B=null,Tw=ww=!1}function eT(e,t){CC(gw(e,Math.random)),Ew(),y(`sudoku/jogar`),t()}function tT(e,t,n){bw(e)||(t(),bw(e)&&P(),bw(e)&&e.dicas===0&&(Tw=hp(bC,e.nivel,e.segundos)),CC(e),n())}function nT(e,t){B!==null&&(ww?function(e,t,n){e.dados[t]===0&&e.valores[t]===0&&_w(e,[[t,0,(e.notas[t]??0)^1<<n]])}(e,B,t):vw(e,B,t))}var rT={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function iT(e){let t=wC(),n=SC(),r=M(bC);return cm({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.`,continuar:n!==null&&!bw(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${Sw(n.nivel)}`}:null,escolhas:xw.map(([t,n])=>{let i=r[t];return{id:t,nome:n,detalhe:i===void 0?`sem tempo ainda`:`melhor: ${j(i)}`,escolher:()=>eT(t,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${Cw.map(([n,r])=>lm(n,r,t[n],r=>{TC({...t,[n]:r}),e()}))}
      </div>`})}function aT(e,t,n){let r=t.marcarRepetidos?function(e){return new Set(ew.filter(t=>e[t]!==0&&nw[t]?.some(n=>e[n]===e[t])))}(e.valores):new Set,i=new Set(B===null?[]:nw[B]),a=B===null?0:e.valores[B];return S`<div class="sd__grade">
    ${e.valores.map((o,s)=>{let c=e.dados[s]!==0,l=r.has(s)||t.conferir&&o!==0&&o!==e.solucao[s],u=e.notas[s]??0;return S`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${o===0?`vazia`:o}`}
        aria-pressed=${B===s}
        data-i=${s}
        ?data-quadro=${(Math.floor(s/27)+Math.floor(s%9/3))%2==1}
        data-valor=${o}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${o!==0&&o===a}
        ?data-errada=${l}
        @click=${()=>{B=s,n()}}
      >
        ${o===0?u===0?w:S`<span class="sd__notas"
                >${EC.map(e=>S`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function oT(e,t){let n=wC(),r=n=>()=>tT(e,n,t),i=e.dicas>0?`, com ${N(e.dicas,`dica`,`dicas`)}`:``;return S`<main class="jg sd" data-jogo="sudoku">
    ${sm(`#/sudoku`,`Menu`,Sw(e.nivel),n.relogio?j(e.segundos):w)}
    ${aT(e,n,t)}
    ${bw(e)?I(`Resolvido!`,`Em ${j(e.segundos)}${Tw?`, o seu melhor tempo`:``}${i}.`,`Jogar outro`,()=>eT(e.nivel,t)):S`<div class="sd__acoes jg__largura">
              ${F(`desfazer`,`Desfazer`,r(()=>function(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}(e)),{desligado:e.historico.length===0})}
              ${F(`apagar`,`Apagar`,r(()=>B!==null&&yw(e,B)))}
              ${F(`anotar`,`Anotar`,()=>{ww=!ww,t()},{ligado:ww})}
              ${F(`dica`,`Dica`,r(()=>{B=function(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:ew.find(n);return r===void 0?null:(vw(e,r,e.solucao[r]??0),e.dicas+=1,r)}(e,B)}))}
            </div>
            <div class="sd__numeros jg__largura">
              ${EC.map(t=>S`<button
                    type="button"
                    class="jg__botao"
                    data-numero=${t}
                    ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                    @click=${r(()=>nT(e,t))}
                  >
                    ${t}
                  </button>`)}
            </div>`}
  </main>`}var sT=`jogos_tintas_partida`,cT=`jogos_tintas_jogadas`,lT=()=>k(sT),uT=e=>A(sT,e),dT={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},fT=2,pT=e=>e.map(e=>[...e]);function mT(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var hT=e=>e.length===4&&mT(e)===4,gT=e=>e.every(e=>e.length===0||hT(e));function _T(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(mT(r),4-i.length)}function vT(e,t){let n=_T(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function yT(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||hT(r))return;let a=mT(r);e.forEach((o,s)=>{let c=[i,s],l=_T(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function bT(e,t){let n=new Set,r=[],i=e=>{if(gT(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of yT(e)){let n=pT(e);if(vT(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(pT(e))?r:null}var xT=3e3,ST=2e4;function CT(e,t){let{cores:n}=dT[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=vp(r,t),a=Array.from({length:n+fT},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(hT)||bT(a,xT)===null))return{nivel:e,inicio:a,frascos:pT(a),feitas:[],dicas:0}}}function wT(e){e.feitas.pop(),e.frascos=pT(e.inicio);for(let t of e.feitas)vT(e.frascos,t)}function TT(e){e.frascos=pT(e.inicio),e.feitas=[]}var ET=e=>JSON.stringify(e);function eE(e){let t=bT(e.frascos,ST);if(t===null)return null;let n=new Map,r=pT(e.frascos);for(let e of t)n.set(ET(r),e),vT(r,e);return n}var tE={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},nE=[{nome:`vermelho`,cor:`#d93a35`,forma:C`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:C`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:C`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:C`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:C`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:C`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:C`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:C`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:C`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:C`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],rE=null,iE=null,aE=null,oE=``,sE=!1;function cE(){aE=iE=rE=null,oE=``,sE=!1}function lE(e,t){uT(CT(e,Math.random)),cE(),y(`tintas/jogar`),t()}function uE(e,t,n){t(e),iE=rE=null,oE=``,uT(e),n()}function dE(e,t,n){if(gT(e.frascos))return;let r=e.frascos[t]??[];if(oE=``,rE===t)rE=null;else if(rE!==null&&_T(e.frascos,[rE,t])>0){let r=[rE,t];uE(e,e=>function(e,t){return vT(e.frascos,t)?(e.feitas.push(t),!0):!1}(e,r),n),gT(e.frascos)?(e.dicas===0&&(sE=hp(cT,e.nivel,e.feitas.length)),P()):hT(e.frascos[t]??[])&&requestAnimationFrame(()=>tm(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!hT(r)?rE=t:(rE=null,oE=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}function fE(e,t){let n=ET(e.frascos);aE?.has(n)||(aE=eE(e)),iE=aE?.get(n)??null,rE=iE?.[0]??null,oE=iE===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${iE[0]+1} para o ${iE[1]+1}.`,e.dicas+=1,uT(e),t()}function pE(e){let t=lT(),n=M(cT);return cm({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!gT(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${tE[t.nivel]}`}:null,escolhas:Object.keys(dT).map(t=>{let r=n[t];return{id:t,nome:tE[t],detalhe:r===void 0?`${dT[t].cores} cores`:`em ${N(r,`despejo`,`despejos`)}`,escolher:()=>lE(t,e)}})})}var mE=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>nE[e]?.nome??``).join(`, `)}`,hE=e=>S`<i class="tt__camada" style=${`--cor:${nE[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${nE[e]?.forma}</svg></i
  >`;function gE(e,t){let{colunas:n}=dT[e.nivel],r=Math.ceil(e.frascos.length/n),i=gT(e.frascos);return S`<main class="jg tt" data-jogo="tintas">
    ${sm(`#/tintas`,`Menu`,N(e.feitas.length,`despejo`,`despejos`),tE[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>S`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${mE(n)}`}
            aria-pressed=${rE===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${hT(n)}
            ?data-recebe=${rE!==null&&_T(e.frascos,[rE,r])>0}
            ?data-dica=${iE?.[1]===r}
            @click=${()=>dE(e,r,t)}
          >
            ${n.map(hE)}
          </button>`)}
    </div>
    ${i?I(`Tudo separado!`,`Em ${N(e.feitas.length,`despejo`,`despejos`)}${sE?`, o seu recorde`:``}.`,`Jogar outro`,()=>lE(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${oE}</p>
            <div class="jg__acoes jg__largura">
              ${F(`desfazer`,`Desfazer`,()=>uE(e,wT,t),{desligado:e.feitas.length===0})}
              ${F(`dica`,`Dica`,()=>fE(e,t))}
              ${F(`recomecar`,`Recomeçar`,()=>uE(e,TT,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var _E={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?lT():null;return n===null?pE(t):gE(n,t)},esquecer:cE},vE=`jogos_toupeiras_recordes`,yE=6e4,bE=3e3,xE=()=>({resta:yE,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),SE=e=>Math.min(5,1+Math.floor(e.seguidas/5)),CE=e=>1-e.resta/yE;function wE(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*CE(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[_p(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*CE(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function TE(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-bE),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*SE(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var EE={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},eD=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],tD=null,nD=null;function rD(){nD?.parar(),tD=nD=null}function iD(e){nD?.parar(),tD={rodada:xE(),parada:!1,recorde:!1},nD=ig(t=>{let n=tD;n===null||n.parada||n.rodada.resta<=0||(wE(n.rodada,t,Math.random),aD(),e())},()=>{tD!==null&&(tD.parada=!0),e()}),e()}function aD(){tD===null||tD.rodada.resta>0||gp(`jogos_toupeiras_recordes`,`minuto`,tD.rodada.pontos)&&(tD.recorde=!0,P())}function oD(e,t){tD===null||tD.parada||(TE(tD.rodada,e),aD(),t())}function sD(e){tD===null&&iD(e);let t=tD,n=t.rodada;return S`<main class="jg tp" data-jogo="toupeiras">
    ${sm(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${SE(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return S`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${eD[r]}: ${i?EE[i.tipo]:`vazia`}`}
          @pointerdown=${()=>oD(r,e)}
          @click=${t=>{t.detail===0&&oD(r,e)}}
        >
          ${i?ef(i.tipo):w}
        </button>`})}
    </div>
    ${n.resta<=0?I(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>iD(e)):S`<div class="jg__acoes jg__largura">
            ${F(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}var cD=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,tela:function(e,t){let n=e===`jogar`?SC():null;return n===null?iT(t):oT(n,t)},esquecer:Ew,bater:function(){let e=SC();return e===null||bw(e)?!1:(e.segundos+=1,CC(e),wC().relogio)},tecla:function(e,t){let n=SC();if(n===null)return!1;let r=rT[e];if(r!==void 0)B=B===null?0:(B+r+81)%81,t();else if(/^[1-9]$/.test(e))tT(n,()=>nT(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)tT(n,()=>B!==null&&yw(n,B),t);else if(e.toLowerCase()===`n`)ww=!ww,t();else return!1;return!0}},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?_x():null;return n===null?v5(t):x5(n,t)},esquecer:m5,bater:function(){let e=_x();return e===null||Sx(e.mesa)===0?!1:(e.segundos+=1,vx(e),yx().relogio)}},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?ym():null;return n===null?wh(t):ng(n,t)},esquecer:vh},p9,fx,i0,_E,sy,w6,_C,y4,d7,t2,{id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?sD(t):function(e){let t=M(vE).minuto;return cm({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{rD(),y(`toupeiras/jogar`),e()}}]})}(t),esquecer:rD,tecla:(e,t)=>{let n=eD.indexOf(e);return n<0?!1:(oD(n,t),!0)}},o_,bb],lD=function({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return b`
      <footer class="rodape">
        <kk-signature>
          <nav class="rodape__links">
            <button class="rodape__link" @click=${()=>y(`sobre/termos`)}>${n.rodape.termos}</button>
            <button class="rodape__link" @click=${()=>y(`sobre/privacidade`)}>
              ${n.rodape.privacidade}
            </button>
            <a class="rodape__link" href=${`mailto:${n.sobre.email}?subject=${encodeURIComponent(t)}`}>
              ${n.rodape.contato}
            </a>
          </nav>
          ${r===``?x:b`<span>${n.rodape.direitos(r)}</span>`}
        </kk-signature>
      </footer>
    `}return(t,r,c)=>{let l=e(),u=i.temaAtual()===`escuro`,d=n();return b`
      <a class="pular" href="#conteudo" @click=${vc}>${l.acoes.pularParaConteudo}</a>

      <header class="barra">
        ${t.voltarPara===void 0?b`<img class="barra__logo" src=${d.src} alt="" width="30" height=${E(d.altura)} />`:b`
              <kk-icon-button
                name="arrow-left"
                label=${l.acoes.voltar}
                @click=${()=>{t.aoVoltar?.()!==!0&&y(t.voltarPara??`home`)}}
              ></kk-icon-button>
            `}

        <h1 class="barra__titulo">${l.app.nome}</h1>

        <div class="barra__acoes">
          ${t.acoes??x}
          ${a?.()??x}
          <kk-icon-button
            name=${u?`sun`:`moon`}
            label=${l.acoes.tema}
            @click=${()=>{i.alternarTema(),c()}}
          ></kk-icon-button>
        </div>
      </header>

      ${o?.()??x}

      <main class="conteudo" id="conteudo" tabindex="-1">
        ${t.capaPropria===!0||t.titulo===l.app.nome?x:b`<h2 class="conteudo__titulo">${t.titulo}</h2>`}
        ${r}
      </main>

      ${s()}
    `}}({frases:()=>T,marca:e.displayName,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:{projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-24T19:18:04.713Z`},admin:{versao:`2.0.30`,build:`2026-12-24T19:18:04.713Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.52`,build:`2026-12-19T19:24:02.687Z`},dev:{versao:`2.0.60`,build:`2026-12-24T16:43:21.618Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.18`,build:`2026-12-19T21:01:15.114Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.17`,build:`2026-12-19T21:02:46.447Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.30`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.60`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.18`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.17`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.52`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:91,linhas:27119,testes:13},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13251,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:171,linhas:52789,testes:77}},atividade:{loja:[0,0,0,0,57,80,69,82,15,14,18,2],admin:[24,19,17,16,15,12,12,18,20,23,17,6],note:[42,36,9,4,6,7,4,21,25,12,21,1],org:[58,22,3,2,5,8,4,29,22,10,27,1],corretor:[0,0,0,0,0,0,12,30,20,10,27,1],gota:[0,0,0,0,0,0,0,0,14,28,20,1],vendas:[0,0,0,0,14,6,10,14,9,11,11,1],jogos:[0,0,0,0,0,0,0,0,0,31,14,1],habits:[0,0,0,0,0,0,0,0,0,0,5,1],dev:[22,10,19,29,34,10,36,27,20,29,31,21],ui:[33,18,6,6,8,22,11,31,30,10,29,2],bioma:[51,18,22,21,31,26,47,58,43,61,45,11]}}.projetos.jogos?.build.slice(0,4)??``,tema:{temaAtual:cc,alternarTema:uc},faixa:()=>document.documentElement.dataset.modulo===`home`?S`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${T.home.chamada}</h2>
        <p>${T.home.resumo}</p>
      </div>
      ${fp}
    </div>
  </section>`:w}),uD=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function dD(e){return S`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${lp(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function fD(e,t,n){return S`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function pD(){return S`
    ${uD.map(e=>{let t=cD.filter(t=>t.grupo===e);return t.length===0?w:S`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(dD)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${fD(`ajustes`,`accessible`,T.modulos.ajustes)}
      ${fD(`sobre`,`info-circle`,T.modulos.sobre)}
    </div>
  `}var mD={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`},hD={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};function gD(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function _D(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${gD(t)}T${n}:${r}`}function vD(e=new Date){return gD(e).slice(0,7)}function yD(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return gD(new Date(n,r-1,i+t))}function bD(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var xD=1;function SD(e,t){let n=gD(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return yD(e,-((bD(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>yD(n,t))}(n,xD);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=vD(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var CD=[`pt-BR`,`en`,`es-ES`];function wD(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function TD(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=CD.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=wD(e);return CD.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var ED={decimal:`,`,milhar:`.`};function eO(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var tO=[`B`,`KB`,`MB`,`GB`,`TB`];function nO(e,t=ED){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),tO.length-1),r=n===0?0:1;return`${eO(e/1024**n,r,r,t)} ${tO[n]}`}var rO=`\xA0`,iO=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,aO=(e,t)=>`${e}:${t}`,oO=e=>e%12||12,sO=(e,t)=>(n,r)=>`${oO(n)}:${r}${rO}${n<12?e:t}`,cO=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,lO={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:iO,entreDataEHora:`, `,hora12:sO(`AM`,`PM`),hora24:iO,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${cO(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:function(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:sO(`AM`,`PM`),entreDataEHora:`, `,hora12:sO(`AM`,`PM`),hora24:iO,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${cO(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${rO}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${rO}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:aO,entreDataEHora:`, `,hora12:sO(`a.${rO}m.`,`p.${rO}m.`),hora24:aO,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${cO(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function uO(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function dO(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var fO=e=>e===void 0||e===0||Number.isNaN(e),pO=e=>(bD(e)+6)%7,mO=class{constructor(e){this.c=e}c;decimal(e,t,n){return eO(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return eO(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return nO(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=eO(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(pO(e)+1)}inicialDe(e){return this.inicial(pO(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=dO(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return fO(e)?``:this.dataDeISO(gD(e))}diaMes(e){if(e===void 0||e===``)return``;let t=dO(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(fO(e))return``;let t=_D(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=uO(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=uO(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=uO(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return fO(e)?``:this.comMes(gD(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=uO(e),[a,o,s]=uO(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(gD(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=SD(`semana`,t);return this.faixa(e,n)}let[n,r]=uO(gD(t));return e===`mes`?this.mesEAno(n,r):String(n)}},hO=new Map;function gO(e){let t=TD(e),n=hO.get(t);return n===void 0&&(n=new mO(lO[t]),hO.set(t,n)),n}gO(`pt-BR`);var _O={pt:()=>ec(()=>import(`./pt-BR.LXFIPOXP-BLbvBRQL.js`),[],import.meta.url),en:()=>ec(()=>import(`./en.2BCZ6F3S-BG9NNgZA.js`),[],import.meta.url),es:()=>ec(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url)},vO=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,yO=(()=>{let e=new Map;return vO.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,vO.split(`|`).indexOf(`|`)),e})(),V={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},bO=2097152,xO={es:{ñ:[`n`,1]}},SO={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},CO={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},wO=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,TO=`ءأؤإئا`,EO=`αβγδεζηθικλμνξοπρστυφχψω`,ek=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),tk=`ぁぃぅぇぉっゃゅょゎゕゖ`,nk=`あいうえおつやゆよわかけ`,rk=e=>e!==e.toLowerCase();function ik(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var ak=e=>/\p{M}/u.test(e);function ok(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=xO[t]??{},s=(e,t)=>e*bO+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!rk(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(V.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(V.Digito,65536+ik(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(ik(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(V.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(V.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(V.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(V.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(V.Ideograma,65536+r));continue}let f=wO.indexOf(i);if(f>=0){c(s(V.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=TO.indexOf(t);t===`آ`?(c(s(V.Arabe,1575),0),c(s(V.Arabe,1575),TO.indexOf(`ا`))):e>=0?c(s(V.Arabe,1575),e):c(s(V.Arabe,r));continue}let p=yO.get(t);if(p!==void 0){c(s(V.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(ak).map(e=>e.codePointAt(0)??0),h=m.filter(e=>!ak(e)),g=te.reduce((e,t)=>e*1024+(t&1023),0);if(h.length===0)for(let e of te)l(e);else h.forEach((t,n)=>{let r=n===0?g:0,i=a+ee,l=sk(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function sk(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(V.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(V.Digito,65536+ik(i))];let a=n[e];if(a!==void 0)return[t(V.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=SO[e];if(o!==void 0)return[t(V.Latina,(o.charCodeAt(0)-97)*4)+3];let s=CO[e];if(s!==void 0)return[...s].map(e=>t(V.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(V.Latina,4096+i)];let c=EO.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(V.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(V.Grega,4096+i)];let l=wO.indexOf(e);if(l>=0)return[t(V.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(V.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(V.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(V.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=ek.get(i);if(a===void 0)return[t(V.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=tk.indexOf(n);return i>=0&&(n=nk[i]??n),[t(V.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(V.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(V.Simbolo,i)]:[t(V.Outra,i)]}var ck=new Map;function lk(e,t){let n=`${t.lingua} ${+!!t.numerico} ${e}`,r=ck.get(n);return r===void 0&&(ck.size>2e4&&ck.clear(),r=ok(e,t),ck.set(n,r)),r}function uk(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function dk(e,t,n,r={}){let{lingua:i}=wD(TD(e)),a={lingua:i,numerico:r.numerico===!0},o=lk(t,a),s=lk(n,a);return uk(o.primario,s.primario)||uk(o.secundario,s.secundario)||uk(o.terciario,s.terciario)||function(e,t){return e<t?-1:+(e>t)}(t,n)}var fk=new Set,pk=new Map,mk,hk=new Map,gk=`ltr`,_k=`en`,vk=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;vk&&(gk=document.documentElement.dir||`ltr`,_k=document.documentElement.lang||navigator.language,bk(_k),new MutationObserver(()=>{let e=xk(document.documentElement.lang||navigator.language);e===void 0?Sk():e.then(Sk)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function yk(...e){for(let t of e){let e=t.$code.toLowerCase(),n=pk.get(e);pk.set(e,n?{...n,...t}:t),mk??=t}Sk()}function bk(e){xk(e)}function xk(e){let t=wD(e).lingua.toLowerCase();if(pk.has(t))return;let n=_O[t];if(n===void 0)return;let r=hk.get(t);return r===void 0&&(r=n().then(e=>yk(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),hk.set(t,r)),r}function Sk(){vk&&(gk=document.documentElement.dir||`ltr`,_k=document.documentElement.lang||navigator.language,bk(_k));for(let e of fk)e.requestUpdate()}function Ck(e){let t=wD(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?pk.get(`${n}-${r}`):void 0,idioma:pk.get(n)}}var wk=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){fk.add(this.host),this.host.lang&&bk(this.host.lang)}hostDisconnected(){fk.delete(this.host)}dir(){return`${this.host.dir||gk}`.toLowerCase()}lang(){return`${this.host.lang||_k}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=Ck(r);return!!(i?.[e]??a?.[e]??(n?mk?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=Ck(this.lang()),i=n?.[e]??r?.[e]??mk?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return gO(this.lang())}comparar(e,t,n){return dk(this.lang(),e,t,n)}};yk(hD);var Tk=hD,Ek,eA=({a:class extends wk{static#e=Ek=()=>(yk(Tk),this)}}.a,Ek());yk(mD);var tA=me`
  :host {
    display: inline-flex;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: max(12px, 0.75em);
    font-weight: var(--kk-font-weight-semibold);
    letter-spacing: var(--kk-letter-spacing-normal);
    line-height: 1;
    border-radius: var(--kk-border-radius-small);
    border: solid 1px var(--kk-color-neutral-0);
    white-space: nowrap;
    padding: 0.35em 0.6em;
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;
  }

  /* A cor é a do tema (styles/tema.styles.ts): uma regra para todos os papéis. */
  .badge {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* Modificador pill */
  .badge--pill {
    border-radius: var(--kk-border-radius-pill);
  }

  /* Modificador pulse */
  .badge--pulse {
    --kk-badge-pulse-color: var(--kk-tema-bg);
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--kk-badge-pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }
`,nA=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function rA(e){return typeof e==`string`&&nA.includes(e)}function iA(e,t){if(rA(e))return e;if(rA(t))return t}var aA=me`
  :host([tema='primary']),
  .tema--primary {
    --kk-tema-bg: var(--kk-primary-bg);
    --kk-tema-bg-subtle: var(--kk-primary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-primary-bg-muted);
    --kk-tema-fg: var(--kk-primary-fg);
    --kk-tema-fg-emphasis: var(--kk-primary-fg-emphasis);
    --kk-tema-contrast: var(--kk-primary-contrast);
    --kk-tema-border: var(--kk-primary-border);
  }

  :host([tema='accent']),
  .tema--accent {
    --kk-tema-bg: var(--kk-accent-bg);
    --kk-tema-bg-subtle: var(--kk-accent-bg-subtle);
    --kk-tema-bg-muted: var(--kk-accent-bg-muted);
    --kk-tema-fg: var(--kk-accent-fg);
    --kk-tema-fg-emphasis: var(--kk-accent-fg-emphasis);
    --kk-tema-contrast: var(--kk-accent-contrast);
    --kk-tema-border: var(--kk-accent-border);
  }

  :host([tema='success']),
  .tema--success {
    --kk-tema-bg: var(--kk-success-bg);
    --kk-tema-bg-subtle: var(--kk-success-bg-subtle);
    --kk-tema-bg-muted: var(--kk-success-bg-muted);
    --kk-tema-fg: var(--kk-success-fg);
    --kk-tema-fg-emphasis: var(--kk-success-fg-emphasis);
    --kk-tema-contrast: var(--kk-success-contrast);
    --kk-tema-border: var(--kk-success-border);
  }

  :host([tema='warning']),
  .tema--warning {
    --kk-tema-bg: var(--kk-warning-bg);
    --kk-tema-bg-subtle: var(--kk-warning-bg-subtle);
    --kk-tema-bg-muted: var(--kk-warning-bg-muted);
    --kk-tema-fg: var(--kk-warning-fg);
    --kk-tema-fg-emphasis: var(--kk-warning-fg-emphasis);
    --kk-tema-contrast: var(--kk-warning-contrast);
    --kk-tema-border: var(--kk-warning-border);
  }

  :host([tema='danger']),
  .tema--danger {
    --kk-tema-bg: var(--kk-danger-bg);
    --kk-tema-bg-subtle: var(--kk-danger-bg-subtle);
    --kk-tema-bg-muted: var(--kk-danger-bg-muted);
    --kk-tema-fg: var(--kk-danger-fg);
    --kk-tema-fg-emphasis: var(--kk-danger-fg-emphasis);
    --kk-tema-contrast: var(--kk-danger-contrast);
    --kk-tema-border: var(--kk-danger-border);
  }

  :host([tema='info']),
  .tema--info {
    --kk-tema-bg: var(--kk-info-bg);
    --kk-tema-bg-subtle: var(--kk-info-bg-subtle);
    --kk-tema-bg-muted: var(--kk-info-bg-muted);
    --kk-tema-fg: var(--kk-info-fg);
    --kk-tema-fg-emphasis: var(--kk-info-fg-emphasis);
    --kk-tema-contrast: var(--kk-info-contrast);
    --kk-tema-border: var(--kk-info-border);
  }

  :host([tema='inverse']),
  .tema--inverse {
    --kk-tema-bg: var(--kk-inverse-bg);
    --kk-tema-bg-subtle: var(--kk-inverse-bg-subtle);
    --kk-tema-bg-muted: var(--kk-inverse-bg-muted);
    --kk-tema-fg: var(--kk-inverse-fg);
    --kk-tema-fg-emphasis: var(--kk-inverse-fg-emphasis);
    --kk-tema-contrast: var(--kk-inverse-contrast);
    --kk-tema-border: var(--kk-inverse-border);
  }

  :host([tema='secondary']),
  .tema--secondary {
    --kk-tema-bg: var(--kk-secondary-bg);
    --kk-tema-bg-subtle: var(--kk-secondary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-secondary-bg-muted);
    --kk-tema-fg: var(--kk-secondary-fg);
    --kk-tema-fg-emphasis: var(--kk-secondary-fg-emphasis);
    --kk-tema-contrast: var(--kk-secondary-contrast);
    --kk-tema-border: var(--kk-secondary-border);
  }

  :host([tema='neutral']),
  .tema--neutral {
    --kk-tema-bg: var(--kk-neutral-bg);
    --kk-tema-bg-subtle: var(--kk-neutral-bg-subtle);
    --kk-tema-bg-muted: var(--kk-neutral-bg-muted);
    --kk-tema-fg: var(--kk-neutral-fg);
    --kk-tema-fg-emphasis: var(--kk-neutral-fg-emphasis);
    --kk-tema-contrast: var(--kk-neutral-contrast);
    --kk-tema-border: var(--kk-neutral-border);
  }
`,oA={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},sA=e=>(...t)=>({_$litDirective$:e,values:t}),cA=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},lA=sA(class extends cA{constructor(e){if(super(e),e.type!==oA.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return Et}}),uA=me`
  @layer kobi.components {
    :host {
      box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
      box-sizing: inherit;
    }

    [hidden] {
      display: none !important;
    }
  }
`,dA={attribute:!0,type:String,converter:tt,reflect:!1,hasChanged:nt},fA=(e=dA,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function H(e){return(t,n)=>typeof n==`object`?fA(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function pA(e){return H({...e,state:!0,attribute:!1})}var mA=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function hA(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return mA(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return mA(n,r,{get(){return a(this)}})}}var gA=new WeakMap,_A=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=gA.get(this);r?r.push(t):gA.set(this,[t])})};function vA(e,t,n){let r=gA.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||tt,c=(typeof s==`function`?s:s?.fromAttribute??tt.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var yA=new WeakMap;function bA(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=yA.get(this);i?i.push(t):yA.set(this,[t])})}}function xA(e,t){let n=yA.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var SA=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function CA(e){return{...Object.fromEntries(SA.map(t=>[t,e[t]===!0])),valid:!SA.some(t=>e[t])}}var wA=class{states=void 0;#e;#t=CA({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=CA(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function TA(e){return typeof e.attachInternals==`function`?e.attachInternals():new wA(e)}var EA,ej,tj,nj,rj,ij,aj,oj=class extends (tj=_n,ej=[H()],EA=[H()],tj){constructor(){super(),_(this,`_internals`),v(this,rj,h(nj,8,this)),h(nj,11,this),v(this,ij,h(nj,12,this)),h(nj,15,this),v(this,aj,!1),_(this,`initialReflectedProperties`,new Map),this._internals=TA(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ie(this,aj)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ae(this,aj,!0)),vA(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){xA(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};nj=f(tj),rj=new WeakMap,ij=new WeakMap,aj=new WeakMap,g(nj,4,`dir`,ej,oj,rj),g(nj,4,`lang`,EA,oj,ij),te(nj,oj),_(oj,`version`,`0.0.0`),_(oj,`dependencies`,{});var sj,cj,lj,uj,dj,fj,pj,mj,hj,gj,_j=class extends (dj=oj,uj=[H({reflect:!0})],lj=[H({reflect:!0})],cj=[H({type:Boolean,reflect:!0})],sj=[H({type:Boolean,reflect:!0})],dj){constructor(){super(...arguments),v(this,pj,h(fj,8,this,``)),h(fj,11,this),v(this,mj,h(fj,12,this,`primary`)),h(fj,15,this),v(this,hj,h(fj,16,this,!1)),h(fj,19,this),v(this,gj,h(fj,20,this,!1)),h(fj,23,this)}render(){return b`
      <span
        part="base"
        class=${lA({badge:!0,[`tema--${iA(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};fj=f(dj),pj=new WeakMap,mj=new WeakMap,hj=new WeakMap,gj=new WeakMap,g(fj,4,`tema`,uj,_j,pj),g(fj,4,`variant`,lj,_j,mj),g(fj,4,`pill`,cj,_j,hj),g(fj,4,`pulse`,sj,_j,gj),te(fj,_j),_(_j,`styles`,[uA,aA,tA]);var vj=me`
  :host {
    --kk-about-logo-size: 6rem;

    display: block;
  }

  h2 {
    margin: 0;
  }

  /* ── A capa ─────────────────────────────────────────────────────────────── */

  .cover {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-x-small);
    padding: var(--kk-spacing-large) var(--kk-spacing-medium);
    border-radius: var(--kk-border-radius-large);
    background-color: var(--kk-color-neutral-100);
    text-align: center;
  }

  /* A medida é pela largura: a figura de um mascote é mais alta do que larga. */
  .cover__logo,
  ::slotted([slot='logo']) {
    inline-size: var(--kk-about-logo-size);
    block-size: auto;
  }

  .cover__name {
    font-size: var(--kk-font-size-x-large);
    font-weight: var(--kk-font-weight-semibold);
  }

  .cover__tagline {
    max-inline-size: 34rem;
    margin: 0;
    line-height: var(--kk-line-height-loose);
  }

  /* ── Os selos e os recursos ─────────────────────────────────────────────── */

  .badges {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--kk-spacing-2x-small);
    margin-block: var(--kk-spacing-medium);
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    padding: var(--kk-spacing-3x-small) var(--kk-spacing-x-small);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-pill);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  .section {
    margin-block: var(--kk-spacing-large) var(--kk-spacing-x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
  }

  /* Duas colunas mesmo no telefone: são cartões curtos, e uma coluna só alongaria a lista. */
  .features {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--kk-spacing-x-small);
  }

  .feature {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
    padding: var(--kk-spacing-small);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  /* A cor da área misturada ao texto: o ícone passa no contraste nos dois temas. */
  .feature__icon {
    font-size: var(--kk-font-size-x-large);
    color: color-mix(in oklab, var(--kk-about-feature-color) 70%, var(--kk-color-neutral-1000));
  }

  .feature__title {
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
  }

  .feature__text {
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-x-small);
  }

  /* ── Os avisos ──────────────────────────────────────────────────────────── */

  .notice {
    display: flex;
    gap: var(--kk-spacing-small);
    margin-block-start: var(--kk-spacing-large);
    padding: var(--kk-spacing-medium);
    border-radius: var(--kk-border-radius-large);
    background-color: var(--kk-color-neutral-100);
  }

  .notice--button {
    align-items: center;
    inline-size: 100%;
    border: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .notice--button:focus-visible,
  .row:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .notice__icon {
    flex: none;
    font-size: var(--kk-font-size-2x-large);
    color: var(--kk-primary-fg);
  }

  .notice__body p {
    margin-block: var(--kk-spacing-3x-small) 0;
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  /* ── As linhas (ações e documentos) ─────────────────────────────────────── */

  .rows {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  .actions {
    margin-block-start: var(--kk-spacing-large);
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-small);
    inline-size: 100%;
    min-block-size: 3rem;
    padding: var(--kk-spacing-x-small) var(--kk-spacing-medium);
    border: none;
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .row:last-child {
    border-block-end: none;
  }

  @media (hover: hover) {
    .row:hover {
      background-color: var(--kk-color-neutral-50);
    }
  }

  .row__icon {
    flex: none;
    font-size: var(--kk-font-size-large);
    color: var(--kk-primary-fg);
  }

  .row__label {
    flex: 1;
  }

  .row__arrow {
    flex: none;
    margin-inline-start: auto;
    color: var(--kk-color-text-muted);
  }

  .row--danger,
  .row--danger .row__icon {
    color: var(--kk-danger-fg);
  }

  /* ── O pé ───────────────────────────────────────────────────────────────── */

  .legal,
  .contact {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--kk-spacing-3x-small);
    margin-block: var(--kk-spacing-large) 0;
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
    text-align: center;
  }

  .contact {
    margin-block-start: var(--kk-spacing-x-small);
  }

  .contact a {
    color: var(--kk-primary-fg);
  }

  /* ── O documento ────────────────────────────────────────────────────────── */

  .doc {
    line-height: var(--kk-line-height-loose);
  }

  .doc__subtitle {
    margin-block: 0 var(--kk-spacing-large);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  .doc__heading {
    margin-block: var(--kk-spacing-large) var(--kk-spacing-x-small);
    font-size: var(--kk-font-size-large);
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc p {
    margin-block: 0 var(--kk-spacing-small);
  }

  .doc__list {
    margin-block: 0 var(--kk-spacing-small);
    padding-inline-start: var(--kk-spacing-large);
  }

  .doc__list li {
    margin-block-end: var(--kk-spacing-2x-small);
  }

  .doc__definitions {
    margin: 0;
  }

  .doc__definition {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-3x-small);
    padding-block: var(--kk-spacing-2x-small);
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
  }

  .doc__definition:last-child {
    border-block-end: 0;
  }

  .doc__definition dt {
    min-inline-size: 10rem;
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc__definition dd {
    flex: 1;
    min-inline-size: 12rem;
    margin: 0;
    color: var(--kk-color-text-muted);
  }

  /* A tabela e o texto de licença rolam sozinhos: a página nunca rola na horizontal. */
  .doc__scroll {
    overflow-x: auto;
    margin-block-end: var(--kk-spacing-small);
  }

  .doc__table {
    inline-size: 100%;
    border-collapse: collapse;
    font-size: var(--kk-font-size-small);
  }

  .doc__table th,
  .doc__table td {
    padding: var(--kk-spacing-2x-small) var(--kk-spacing-x-small);
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    text-align: start;
    vertical-align: top;
  }

  .doc__table th {
    color: var(--kk-color-text-muted);
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc__code {
    overflow-x: auto;
    margin-block: 0 var(--kk-spacing-medium);
    padding: var(--kk-spacing-small);
    border-radius: var(--kk-border-radius-medium);
    background-color: var(--kk-color-neutral-100);
    font-family: var(--kk-font-mono);
    font-size: var(--kk-font-size-x-small);
    line-height: var(--kk-line-height-normal);
    white-space: pre-wrap;
  }

  .doc__see {
    margin-block-start: var(--kk-spacing-large);
  }
`,yj=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},{I:bj}=mn,xj=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Sj=e=>e.strings===void 0,Cj={},wj=(e,t=Cj)=>e._$AH=t,Tj={name:`default`,resolver:(e,t)=>i(`assets/icons/${t}/${e}.svg`)},Ej=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>i(`assets/${e}/${t}.svg`)})),eM={caret:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M15 6l-6 6l6 6" /> </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M9 6l6 6l-6 6" /> </svg>
  `,calendar:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" /> <path d="M16 3v4" /> <path d="M8 3v4" /> <path d="M4 11h16" /> <path d="M11 15h1" /> <path d="M12 15v3" /> </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" /> <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" /> </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /> </svg>
  `,"eye-off":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" /> <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" /> <path d="M3 3l18 18" /> </svg>
  `,"color-picker":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M11 7l6 6" /> <path d="M4 16l11.7 -11.7a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-11.7 11.7h-4v-4" /> </svg>
  `,menu:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" /> </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> </svg>
  `,user:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z" /> <path d="M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z" /> </svg>
  `,"player-play":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" /> </svg>
  `,"player-pause":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> <path d="M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> </svg>
  `,star:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" /> </svg>
  `,x:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M18 6l-12 12" /> <path d="M6 6l12 12" /> </svg>
  `,"circle-x":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" /> </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `},tM=[Tj,{name:`system`,resolver:e=>e in eM?`data:image/svg+xml,${encodeURIComponent(eM[e])}`:``},...Ej],nM=[];function rM(e){nM.push(e)}function iM(e){nM=nM.filter(t=>t!==e)}function aM(e){return tM.find(t=>t.name===e)}var oM=me`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`,sM=Symbol(),cM=Symbol(),lM,uM=new Map,dM,fM,pM,mM,hM,gM,_M,vM,yM,U,bM,xM,SM,CM,wM,TM,EM=class extends (yM=oj,vM=[pA()],_M=[H({reflect:!0})],gM=[H()],hM=[H()],mM=[H({reflect:!0})],pM=[H({reflect:!0})],fM=[bA(`label`)],dM=[bA([`name`,`src`,`library`,`variant`])],yM){constructor(){super(...arguments),h(U,5,this),_(this,`initialRender`,!1),v(this,bM,h(U,8,this,null)),h(U,11,this),v(this,xM,h(U,12,this)),h(U,15,this),v(this,SM,h(U,16,this)),h(U,19,this),v(this,CM,h(U,20,this,``)),h(U,23,this),v(this,wM,h(U,24,this,`default`)),h(U,27,this),v(this,TM,h(U,28,this,`outline`)),h(U,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?sM:cM}catch{return cM}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return sM;lM||=new DOMParser;let r=lM.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):sM}catch{return sM}}connectedCallback(){super.connectedCallback(),rM(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),iM(this)}getIconSource(){let e=aM(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?aM(this.library):void 0;if(!e){this.svg=null;return}let r=uM.get(e);if(r||(r=this.resolveIcon(e,n),uM.set(e,r)),!this.initialRender)return;let i=await r;if(i===cM&&uM.delete(e),e===this.getIconSource().url){if(xj(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case cM:case sM:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};U=f(yM),bM=new WeakMap,xM=new WeakMap,SM=new WeakMap,CM=new WeakMap,wM=new WeakMap,TM=new WeakMap,g(U,4,`svg`,vM,EM,bM),g(U,4,`name`,_M,EM,xM),g(U,4,`src`,gM,EM,SM),g(U,4,`label`,hM,EM,CM),g(U,4,`library`,mM,EM,wM),g(U,4,`variant`,pM,EM,TM),g(U,1,`handleLabelChange`,fM,EM),g(U,1,`setIcon`,dM,EM),te(U,EM),_(EM,`styles`,[uA,oM]);var eN,tN,nN,rN,iN,aN,oN,sN,cN,lN,uN,dN,fN,pN,mN,hN,W,gN,_N,vN,yN,bN,xN,SN,CN,wN,TN,EN,eP,tP,nP,rP,G=class extends (hN=oj,mN=[H()],pN=[H()],fN=[H()],dN=[H()],uN=[H()],lN=[H()],cN=[H()],sN=[H()],oN=[H({attribute:`features-label`})],aN=[H({attribute:!1})],iN=[H({attribute:!1})],rN=[H({attribute:!1})],nN=[H({attribute:!1})],tN=[H({attribute:!1})],eN=[H({attribute:!1})],hN){constructor(){super(...arguments),_(this,`localize`,new eA(this)),_(this,`hasSlotController`,new yj(this,`logo`,`name`)),v(this,gN,h(W,8,this,``)),h(W,11,this),v(this,_N,h(W,12,this,``)),h(W,15,this),v(this,vN,h(W,16,this,``)),h(W,19,this),v(this,yN,h(W,20,this,``)),h(W,23,this),v(this,bN,h(W,24,this,``)),h(W,27,this),v(this,xN,h(W,28,this,``)),h(W,31,this),v(this,SN,h(W,32,this,``)),h(W,35,this),v(this,CN,h(W,36,this,``)),h(W,39,this),v(this,wN,h(W,40,this,``)),h(W,43,this),v(this,TN,h(W,44,this,[])),h(W,47,this),v(this,EN,h(W,48,this,[])),h(W,51,this),v(this,eP,h(W,52,this,[])),h(W,55,this),v(this,tP,h(W,56,this,[])),h(W,59,this),v(this,nP,h(W,60,this,[])),h(W,63,this),v(this,rP,h(W,64,this,null)),h(W,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return b`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
      library="system"></kk-icon>`}linhaDeDocumento(e){return b`<button class="row" type="button" data-document=${e.id} @click=${()=>this.escolher(`document`,e.id)}>
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.title}</span>
      ${this.seta()}
    </button>`}trechos(e){return b`${e.map(e=>e.strong===!0?b`<strong>${e.text}</strong>`:e.text)}`}bloco(e){switch(e.type){case`heading`:return b`<h2 class="doc__heading">${e.text}</h2>`;case`paragraph`:return b`<p>${this.trechos(e.parts)}</p>`;case`list`:return b`<ul class="doc__list">${e.items.map(e=>b`<li>${this.trechos(e)}</li>`)}</ul>`;case`definitions`:return b`<dl class="doc__definitions">
          ${e.items.map(e=>b`<div class="doc__definition">
              <dt>${e.term}</dt>
              <dd>${e.text}</dd>
            </div>`)}
        </dl>`;case`table`:return b`<div class="doc__scroll">
          <table class="doc__table">
            <thead>
              <tr>${e.columns.map(e=>b`<th>${e}</th>`)}</tr>
            </thead>
            <tbody>
              ${e.rows.map(e=>b`<tr>${e.map(e=>b`<td>${e}</td>`)}</tr>`)}
            </tbody>
          </table>
        </div>`;case`code`:return b`<pre class="doc__code">${e.text}</pre>`;case`see`:{let t=e.documents.map(e=>this.documents.find(t=>t.id===e)).filter(e=>e!==void 0);return t.length===0?x:b`<nav class="doc__see" aria-label=${this.localize.term(`aboutSeeAlso`)}>
          <h2 class="doc__heading">${this.localize.term(`aboutSeeAlso`)}</h2>
          <div class="rows">${t.map(e=>this.linhaDeDocumento(e))}</div>
        </nav>`}}}renderDocumento(e){return b`<article part="document" class="doc">
      ${e.subtitle===``?x:b`<p class="doc__subtitle">${e.subtitle}</p>`}
      ${e.blocks.map(e=>this.bloco(e))}
    </article>`}renderCapa(){return b`<section part="cover" class="cover">
      ${this.logo!==``||this.hasSlotController.test(`logo`)?b`<slot name="logo"><img class="cover__logo" src=${this.logo} alt="" /></slot>`:x}
      <h2 class="cover__name"><slot name="name">${this.name}</slot></h2>
      ${this.version===``?x:b`<kk-badge class="cover__version" variant="primary" pill>${this.localize.term(`aboutVersion`,this.version)}</kk-badge>`}
      ${this.tagline===``?x:b`<p class="cover__tagline">${this.tagline}</p>`}
    </section>`}renderAviso(e){let t=b`<kk-icon class="notice__icon" name=${e.icon}></kk-icon>
      <div class="notice__body">
        <strong>${e.title}</strong>
        <p>${e.text}</p>
      </div>`,n=e.id;return n===void 0?b`<div class="notice">${t}</div>`:b`<button class="notice notice--button" type="button" data-notice=${n} @click=${()=>this.escolher(`notice`,n)}>
          ${t} ${this.seta()}
        </button>`}renderAcao(e){return b`<button
      class=${e.danger===!0?`row row--danger`:`row`}
      type="button"
      data-action=${e.id}
      @click=${()=>this.escolher(`action`,e.id)}
    >
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.label}</span>
      ${e.badge===void 0?x:b`<kk-badge variant=${e.badge.variant} pill>${e.badge.label}</kk-badge>`}
      ${this.seta()}
    </button>`}renderLegal(){return this.author===``?x:b`<p part="legal" class="legal">© ${[this.year,this.author].filter(e=>e!==``).join(` `)}. ${this.license===``?this.localize.term(`aboutAllRightsReserved`):this.license}</p>`}render(){return this.document===null?b`
      ${this.renderCapa()}
      ${this.badges.length===0?x:b`<div part="badges" class="badges">
            ${this.badges.map(e=>b`<span class="badge"><kk-icon name=${e.icon}></kk-icon>${e.label}</span>`)}
          </div>`}
      ${this.features.length===0?x:b`${this.featuresLabel===``?x:b`<h2 class="section">${this.featuresLabel}</h2>`}
            <div part="features" class="features">
              ${this.features.map(e=>b`<div class="feature" style="--kk-about-feature-color: ${e.color}">
                  <kk-icon class="feature__icon" name=${e.icon}></kk-icon>
                  <span class="feature__title">${e.title}</span>
                  <span class="feature__text">${e.text}</span>
                </div>`)}
            </div>`}
      ${this.notices.map(e=>this.renderAviso(e))}
      <slot></slot>
      ${this.actions.length===0?x:b`<div part="actions" class="rows actions">${this.actions.map(e=>this.renderAcao(e))}</div>`}
      ${this.documents.length===0?x:b`<h2 class="section">${this.localize.term(`aboutDocuments`)}</h2>
            <div part="documents" class="rows">${this.documents.map(e=>this.linhaDeDocumento(e))}</div>`}
      ${this.renderLegal()}
      ${this.email===``?x:b`<p class="contact">
            <kk-icon name="mail"></kk-icon>
            ${this.localize.term(`aboutContact`)}
            <a href=${`mailto:${this.email}`}>${this.email}</a>
          </p>`}
      <slot name="footer"></slot>
    `:this.renderDocumento(this.document)}};W=f(hN),gN=new WeakMap,_N=new WeakMap,vN=new WeakMap,yN=new WeakMap,bN=new WeakMap,xN=new WeakMap,SN=new WeakMap,CN=new WeakMap,wN=new WeakMap,TN=new WeakMap,EN=new WeakMap,eP=new WeakMap,tP=new WeakMap,nP=new WeakMap,rP=new WeakMap,g(W,4,`name`,mN,G,gN),g(W,4,`version`,pN,G,_N),g(W,4,`tagline`,fN,G,vN),g(W,4,`logo`,dN,G,yN),g(W,4,`author`,uN,G,bN),g(W,4,`year`,lN,G,xN),g(W,4,`license`,cN,G,SN),g(W,4,`email`,sN,G,CN),g(W,4,`featuresLabel`,oN,G,wN),g(W,4,`badges`,aN,G,TN),g(W,4,`features`,iN,G,EN),g(W,4,`notices`,rN,G,eP),g(W,4,`actions`,nN,G,tP),g(W,4,`documents`,tN,G,nP),g(W,4,`document`,eN,G,rP),te(W,G),_(G,`styles`,[uA,vj]),_(G,`dependencies`,{"kk-badge":_j,"kk-icon":EM}),G.define(`kk-about`),_j.define(`kk-badge`);var iP=me`
  :host {
    --kk-spinner-track-width: 2px;
    --kk-spinner-track-color: var(--kk-color-neutral-agnostic);
    --kk-spinner-indicator-color: var(--kk-color-primary-600);
    --kk-spinner-speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--kk-spinner-track-width);
    r: calc(0.5em - var(--kk-spinner-track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--kk-spinner-track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--kk-spinner-indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--kk-spinner-speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`,aP=class extends oj{static styles=[uA,iP];localize=new eA(this);render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function oP(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function sP(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var cP=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),sP(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,oP(t),t)}},lP=me`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--kk-input-border-width);
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) color,
      var(--kk-transition-x-fast) border,
      var(--kk-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .button {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Desabilitado, os eventos de mouse dos filhos não sobem. */
  :host(:state(--disabled)) .button * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(kk-icon) {
    vertical-align: -2px;
  }

  /*
   * Botão padrão
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:hover {
    background-color: var(--kk-color-primary-50);
    border-color: var(--kk-color-primary-300);
    color: var(--kk-primary-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:active {
    background-color: var(--kk-color-primary-100);
    border-color: var(--kk-color-primary-400);
    color: var(--kk-primary-fg);
  }

  /* Com tema: a cor cheia do papel (styles/tema.styles.ts), uma regra para todos. */
  .button--standard.button--tema {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O passar do mouse puxa a cor cheia na direção do texto que vai sobre ela. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:hover {
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:active {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
  }

  /*
   * Botão de contorno
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default.button--checked {
    border-color: var(--kk-color-primary-600);
    background-color: var(--kk-color-primary-600);
    color: var(--kk-color-neutral-0);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:active {
    border-color: var(--kk-color-primary-700);
    background-color: var(--kk-color-primary-700);
    color: var(--kk-color-neutral-0);
  }

  /* Com tema */
  .button--outline.button--tema {
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema.button--checked {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O apertar afunda a cor cheia na direção do texto da página: escurece no claro e clareia no escuro. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:active {
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    color: var(--kk-tema-contrast);
  }

  @media (forced-colors: active) {
    :host(:not(:state(--disabled))) .button.button--outline.button--checked {
      outline: solid 2px transparent;
    }
  }

  /*
   * Botão de texto
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:hover {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:focus-visible {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:active {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  /*
   * Modificadores de tamanho
   */

  .button--small {
    height: auto;
    min-height: var(--kk-input-height-small);
    font-size: var(--kk-button-font-size-small);
    line-height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--kk-input-height-medium);
    font-size: var(--kk-button-font-size-medium);
    line-height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--kk-input-height-large);
    font-size: var(--kk-button-font-size-large);
    line-height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-large);
  }

  /*
   * Modificador pill
   */

  .button--pill.button--small {
    border-radius: var(--kk-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Modificador circle
   */

  .button--circle {
    padding-inline: 0;
  }

  .button--circle.button--small {
    width: var(--kk-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--kk-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--kk-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Modificador caret
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Modificador loading
   */

  :host(:state(--loading)) .button {
    position: relative;
    cursor: wait;
  }

  :host(:state(--loading)) .button .button__prefix,
  :host(:state(--loading)) .button .button__label,
  :host(:state(--loading)) .button .button__suffix,
  :host(:state(--loading)) .button .button__caret {
    visibility: hidden;
  }

  :host(:state(--loading)) .button kk-spinner {
    --kk-spinner-indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    inset-block-start: calc(50% - 0.5em);
    inset-inline-start: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(kk-badge) {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(kk-badge) {
    inset-inline-end: auto;
    inset-inline-start: 0;
    translate: -50% -50%;
  }

  /*
   * Espaçamento dos botões
   */

  .button--has-label.button--small .button__label {
    padding-inline: var(--kk-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding-inline: var(--kk-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding-inline: var(--kk-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  /*
   * Modificador swipe
   *
   * Placa de ícone na cor da variante encostada na borda, corpo claro, e um
   * painel da mesma cor que entra deslizando da esquerda no hover.
   *
   * swipe é FORMA, não é cor: quem escolhe a cor continua sendo o tema (ou a
   * variante). Sem tema, vale o --kk-tema-bg da raiz, o primário.
   *
   * Os seletores levam .button junto (.button.button--swipe) porque as regras
   * de variant lá em cima têm duas classes; sem isso o swipe perde a disputa
   * de especificidade em vez de vencer por vir depois.
   */

  .button--swipe {
    --kk-button-accent-color: var(--kk-tema-bg);
  }

  .button.button--swipe {
    position: relative;
    overflow: hidden;
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-color-neutral-700);
    box-shadow: var(--kk-shadow-large);
    /*
     * A cor do rótulo acompanha o painel: no x-fast herdado o texto ficaria
     * branco no branco enquanto o painel ainda estivesse a caminho.
     */
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) border-color,
      var(--kk-transition-medium) color;
  }

  /* A placa encosta na borda — o respiro do prefixo é dela, não do botão. */
  .button.button--swipe.button--has-prefix {
    padding-inline-start: 0;
  }

  .button--swipe .button__decor {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-color: var(--kk-button-accent-color);
    translate: -100% 0;
    transition: var(--kk-transition-medium) translate;
  }

  /* Tudo o que é conteúdo passa por cima do painel. */
  .button--swipe .button__prefix,
  .button--swipe .button__label,
  .button--swipe .button__suffix,
  .button--swipe .button__caret,
  .button--swipe kk-spinner {
    position: relative;
    z-index: 1;
  }

  .button--swipe .button__prefix {
    align-self: stretch;
    justify-content: center;
    padding-inline: var(--kk-spacing-small);
    background-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  .button--swipe.button--has-label .button__label,
  .button--swipe.button--has-prefix .button__label {
    padding-inline: var(--kk-spacing-small) var(--kk-spacing-large);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:focus-visible {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:hover .button__decor,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:focus-visible .button__decor {
    translate: 0 0;
  }

  /*
   * Modificador expand
   *
   * Fechado é um círculo com o ícone do slot prefix; no hover — e no foco de
   * teclado, que o original não previa — cresce em pílula, o ícone sobe para
   * fora de vista e o rótulo ocupa o lugar. O rótulo está sempre no DOM, só
   * recortado: quem usa leitor de tela ouve o botão fechado do mesmo jeito.
   *
   * A largura não é animada — não há como transicionar até "auto". Quem cresce
   * é a coluna do rótulo (0fr → 1fr) e o botão vai atrás; o min-width segura o
   * círculo enquanto ela está fechada. É também por isso que o ícone sai do
   * fluxo: no estado fechado ele não pode ter voto na largura.
   */

  .button.button--expand {
    position: relative;
    overflow: hidden;
    padding-inline: 0;
    /* Raio de pílula numa caixa quadrada é um círculo — sem animar o raio. */
    border-radius: var(--kk-border-radius-pill);
  }

  .button--expand.button--small {
    min-width: var(--kk-input-height-small);
  }

  .button--expand.button--medium {
    min-width: var(--kk-input-height-medium);
  }

  .button--expand.button--large {
    min-width: var(--kk-input-height-large);
  }

  /* O circle fixa a largura e esconde o prefixo; com expand os dois têm de ceder. */
  .button--expand.button--circle {
    width: auto;
  }

  .button--expand .button__prefix {
    display: flex;
    position: absolute;
    inset: 0;
    justify-content: center;
    transition: var(--kk-transition-medium) translate;
  }

  .button--expand .button__reveal {
    display: grid;
    grid-template-columns: 0fr;
    padding-inline: 0;
    transition:
      var(--kk-transition-medium) grid-template-columns,
      var(--kk-transition-medium) padding-inline;
  }

  .button--expand .button__label {
    min-width: 0;
    overflow: hidden;
  }

  /* O respiro do rótulo é do invólucro, que fecha junto com a coluna. */
  .button--expand.button--has-label .button__label,
  .button--expand.button--has-prefix .button__label {
    padding-inline: 0;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__prefix,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__prefix {
    translate: 0 -200%;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__reveal,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__reveal {
    grid-template-columns: 1fr;
    padding-inline: var(--kk-spacing-large);
  }

  /*
   * Sem movimento: os dois estados continuam existindo, o caminho entre eles é
   * que deixa de ser desenhado.
   */
  @media (prefers-reduced-motion: reduce) {
    .button--swipe .button__decor,
    .button--expand .button__prefix,
    .button--expand .button__reveal {
      transition: none;
    }
  }

  /*
   * O grupo aceita botões de todo tipo (com tooltip, gatilho de dropdown...), e por isso o botão nem
   * sempre é filho direto do grupo — o ::slotted não o alcança. O grupo põe estas classes nos
   * botões, e a folha as desenha aqui.
   */

  :host([data-kk-button-group__button--first]:not([data-kk-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-kk-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-kk-button-group__button--last]:not([data-kk-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Todos menos o primeiro. */
  :host([data-kk-button-group__button]:not([data-kk-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--kk-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-kk-button-group__button]:not(
          [data-kk-button-group__button--first],
          [data-kk-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    inset-block-end: 0;
    border-inline-start: solid 1px var(--kk-color-neutral-agnostic-strong);
    mix-blend-mode: multiply;
  }

  /* O botão sob o ponteiro, com foco ou marcado sobe, para o anel de foco não ficar cortado. */
  :host([data-kk-button-group__button--hover]) {
    z-index: 1;
  }

  /* Foco e marcado ficam sempre por cima. */
  :host([data-kk-button-group__button--focus]),
  :host([data-kk-button-group__button][checked]) {
    z-index: 2;
  }
`,uP=Symbol.for(``),dP=e=>{if(e?.r===uP)return e?._$litStatic$},fP=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:uP}),pP=new Map,mP=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=dP(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=pP.get(e))===void 0&&(o.raw=o,pP.set(e,t=o)),n=s}return e(t,...n)})(b),hP={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},gP=new WeakMap,_P=new WeakMap,vP=new WeakMap,yP=new WeakSet,bP=new WeakMap,xP=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),bP.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),bP.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,gP.has(this.form)?gP.get(this.form).add(this.host):gP.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),_P.has(this.form)||(_P.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),vP.has(this.form)||(vP.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=gP.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),_P.has(this.form)&&(this.form.reportValidity=_P.get(this.form),_P.delete(this.form)),vP.has(this.form)&&(this.form.checkValidity=vP.get(this.form),vP.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&gP.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),bP.set(this.host,[])};handleInteraction=e=>{let t=bP.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?yP.add(e):yP.delete(e),e.requestUpdate()}doAction(e,t){this.form&&CP(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!yP.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},SP=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function CP(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var wP,TP,EP,eF,tF,nF,rF,iF,aF,oF,sF,cF,lF,uF,dF,fF,pF,mF,hF,gF,_F,vF,yF,bF,xF,SF,CF,wF,TF,EF,eI,K,tI,nI,rI,iI,aI,oI,sI,cI,lI,uI,dI,fI,pI,mI,hI,gI,_I,vI,yI,bI,xI,SI,CI,wI,TI,EI,eL,tL,q=class extends (eI=oj,EF=[hA(`.button`)],TF=[pA()],wF=[pA()],CF=[H()],SF=[H({reflect:!0})],xF=[H({reflect:!0})],bF=[H({reflect:!0})],yF=[H({type:Boolean,reflect:!0})],vF=[H({type:Boolean,reflect:!0})],_F=[H({type:Boolean,reflect:!0})],gF=[H({type:Boolean,reflect:!0})],hF=[H({type:Boolean,reflect:!0})],mF=[H({type:Boolean,reflect:!0})],pF=[H({type:Boolean,reflect:!0})],fF=[H({type:Boolean,reflect:!0})],dF=[H()],uF=[H()],lF=[H()],cF=[H()],sF=[H()],oF=[H()],aF=[H()],iF=[H()],rF=[H({attribute:`formaction`})],nF=[H({attribute:`formenctype`})],tF=[H({attribute:`formmethod`})],eF=[H({attribute:`formnovalidate`,type:Boolean})],EP=[H({attribute:`formtarget`})],TP=[bA(`disabled`,{waitUntilFirstUpdate:!0})],wP=[bA(`loading`,{waitUntilFirstUpdate:!0})],eI){constructor(){super(...arguments),h(K,5,this),_(this,`formControlController`,new xP(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new yj(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new eA(this)),v(this,tI,h(K,8,this)),h(K,11,this),v(this,nI,h(K,12,this,!1)),h(K,15,this),v(this,rI,h(K,16,this,!1)),h(K,19,this),v(this,iI,h(K,20,this,``)),h(K,23,this),v(this,aI,h(K,24,this,``)),h(K,27,this),v(this,oI,h(K,28,this,`default`)),h(K,31,this),v(this,sI,h(K,32,this,`medium`)),h(K,35,this),v(this,cI,h(K,36,this,!1)),h(K,39,this),v(this,lI,h(K,40,this,!1)),h(K,43,this),v(this,uI,h(K,44,this,!1)),h(K,47,this),v(this,dI,h(K,48,this,!1)),h(K,51,this),v(this,fI,h(K,52,this,!1)),h(K,55,this),v(this,pI,h(K,56,this,!1)),h(K,59,this),v(this,mI,h(K,60,this,!1)),h(K,63,this),v(this,hI,h(K,64,this,!1)),h(K,67,this),v(this,gI,h(K,68,this,`button`)),h(K,71,this),v(this,_I,h(K,72,this,``)),h(K,75,this),v(this,vI,h(K,76,this,``)),h(K,79,this),v(this,yI,h(K,80,this,``)),h(K,83,this),v(this,bI,h(K,84,this)),h(K,87,this),v(this,xI,h(K,88,this,`noreferrer noopener`)),h(K,91,this),v(this,SI,h(K,92,this)),h(K,95,this),v(this,CI,h(K,96,this)),h(K,99,this),v(this,wI,h(K,100,this)),h(K,103,this),v(this,TI,h(K,104,this)),h(K,107,this),v(this,EI,h(K,108,this)),h(K,111,this),v(this,eL,h(K,112,this)),h(K,115,this),v(this,tL,h(K,116,this)),h(K,119,this)}get validity(){return this.isButton()?this.button.validity:SP}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),sP(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=iA(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?fP`a`:fP`button`;return mP`
      <${r}
        part="base"
        class=${lA({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${E(n?void 0:this.disabled)}
        type=${E(n?void 0:this.type)}
        title=${this.title}
        name=${E(n?void 0:this.name)}
        value=${E(n?void 0:this.value)}
        href=${E(n&&!this.disabled?this.href:void 0)}
        target=${E(n?this.target:void 0)}
        download=${E(n?this.download:void 0)}
        rel=${E(n?this.rel:void 0)}
        role=${E(n?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        ${this.swipe?mP`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?mP`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:mP`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?mP` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?mP`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};K=f(eI),tI=new WeakMap,nI=new WeakMap,rI=new WeakMap,iI=new WeakMap,aI=new WeakMap,oI=new WeakMap,sI=new WeakMap,cI=new WeakMap,lI=new WeakMap,uI=new WeakMap,dI=new WeakMap,fI=new WeakMap,pI=new WeakMap,mI=new WeakMap,hI=new WeakMap,gI=new WeakMap,_I=new WeakMap,vI=new WeakMap,yI=new WeakMap,bI=new WeakMap,xI=new WeakMap,SI=new WeakMap,CI=new WeakMap,wI=new WeakMap,TI=new WeakMap,EI=new WeakMap,eL=new WeakMap,tL=new WeakMap,g(K,4,`button`,EF,q,tI),g(K,4,`hasFocus`,TF,q,nI),g(K,4,`invalid`,wF,q,rI),g(K,4,`title`,CF,q,iI),g(K,4,`tema`,SF,q,aI),g(K,4,`variant`,xF,q,oI),g(K,4,`size`,bF,q,sI),g(K,4,`caret`,yF,q,cI),g(K,4,`disabled`,vF,q,lI),g(K,4,`loading`,_F,q,uI),g(K,4,`outline`,gF,q,dI),g(K,4,`pill`,hF,q,fI),g(K,4,`circle`,mF,q,pI),g(K,4,`swipe`,pF,q,mI),g(K,4,`expand`,fF,q,hI),g(K,4,`type`,dF,q,gI),g(K,4,`name`,uF,q,_I),g(K,4,`value`,lF,q,vI),g(K,4,`href`,cF,q,yI),g(K,4,`target`,sF,q,bI),g(K,4,`rel`,oF,q,xI),g(K,4,`download`,aF,q,SI),g(K,4,`form`,iF,q,CI),g(K,4,`formAction`,rF,q,wI),g(K,4,`formEnctype`,nF,q,TI),g(K,4,`formMethod`,tF,q,EI),g(K,4,`formNoValidate`,eF,q,eL),g(K,4,`formTarget`,EP,q,tL),g(K,1,`handleDisabledChange`,TP,q),g(K,1,`handleLoadingChange`,wP,q),te(K,q),_(q,`styles`,[uA,aA,lP]),_(q,`dependencies`,{"kk-icon":EM,"kk-spinner":aP}),q.define(`kk-button`);var nL=me`
  :host {
    display: contents;
  }

  .dialog {
    padding: 0;
    border: none;
    background: none;
    max-width: 100vw;
    max-height: 100vh;
    overflow: visible;
  }

  .dialog::backdrop {
    background-color: var(--kk-overlay-background-color);
    transition:
      opacity var(--kk-dialog-transition, var(--kk-transition-slow)),
      display var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete,
      overlay var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete;
    opacity: 0;
  }

  /*
   * :modal, e não :show-modal — o segundo não existe em CSS, e um seletor
   * inválido derruba a regra inteira em silêncio, e o painel ficaria parado em
   * opacity 0 depois do showModal(): aberto de fato, prendendo o foco
   * inclusive, mas invisível.
   */
  .dialog:modal::backdrop {
    opacity: 1;
  }

  @starting-style {
    .dialog:modal::backdrop {
      opacity: 0;
    }
  }

  .dialog__panel {
    display: flex;
    flex-direction: column;
    z-index: 2;
    width: var(--kk-dialog-width, auto);
    max-width: calc(100vw - var(--kk-spacing-2x-large));
    max-height: calc(100vh - var(--kk-spacing-2x-large));
    background-color: var(--kk-panel-background-color);
    border-radius: var(--kk-border-radius-large);
    box-shadow: var(--kk-shadow-x-large);
    overflow: hidden;

    /* Estado de partida da animação */
    opacity: 0;
    scale: 0.9;
    transition:
      opacity var(--kk-dialog-transition, var(--kk-transition-slow)),
      scale var(--kk-dialog-transition, var(--kk-transition-slow)),
      display var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete,
      overlay var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete;
  }

  .dialog:modal .dialog__panel {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .dialog:modal .dialog__panel {
      opacity: 0;
      scale: 0.9;
    }
  }

  .dialog__header {
    display: flex;
    align-items: center;
    padding: var(--kk-spacing-large);
  }

  .dialog__title {
    flex: 1 1 auto;
    font-size: var(--kk-font-size-large);
    line-height: var(--kk-line-height-dense);
    margin: 0;
  }

  .dialog__header-actions {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-x-small);
  }

  .dialog__body {
    flex: 1 1 auto;
    padding: var(--kk-spacing-large);
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .dialog__footer {
    flex: 0 0 auto;
    padding: var(--kk-spacing-large);
    text-align: end;
    display: grid;
    grid-auto-flow: column;
    gap: 16px;
  }
`,rL=me`
  :host {
    display: inline-block;
    color: var(--kk-color-neutral-600);
    font-size: x-medium;
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--kk-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--kk-spacing-x-small);
    cursor: pointer;
    transition: var(--kk-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`,iL,aL,oL,sL,cL,lL,uL,dL,fL,pL,mL,hL,gL,_L,J,vL,yL,bL,xL,SL,CL,wL,TL,EL,eR,tR,nR,rR,Y=class extends (_L=oj,gL=[hA(`.icon-button`)],hL=[pA()],mL=[H()],pL=[H()],fL=[H()],dL=[H()],uL=[H()],lL=[H()],cL=[H()],sL=[H()],oL=[H({type:Boolean,reflect:!0})],aL=[H()],iL=[H({reflect:!0})],_L){constructor(){super(...arguments),v(this,vL,h(J,8,this)),h(J,11,this),v(this,yL,h(J,12,this,!1)),h(J,15,this),v(this,bL,h(J,16,this)),h(J,19,this),v(this,xL,h(J,20,this)),h(J,23,this),v(this,SL,h(J,24,this,`outline`)),h(J,27,this),v(this,CL,h(J,28,this)),h(J,31,this),v(this,wL,h(J,32,this)),h(J,35,this),v(this,TL,h(J,36,this)),h(J,39,this),v(this,EL,h(J,40,this)),h(J,43,this),v(this,eR,h(J,44,this,``)),h(J,47,this),v(this,tR,h(J,48,this,!1)),h(J,51,this),v(this,nR,h(J,52,this,`button`)),h(J,55,this),v(this,rR,h(J,56,this)),h(J,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&CP(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?fP`a`:fP`button`;return mP`
      <${t}
        part="base"
        class=${lA({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${E(e?void 0:this.disabled)}
        type=${E(e?void 0:this.type)}
        href=${E(e?this.href:void 0)}
        target=${E(e?this.target:void 0)}
        download=${E(e?this.download:void 0)}
        rel=${E(e&&this.target?`noreferrer noopener`:void 0)}
        role=${E(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <kk-icon
          class="icon-button__icon"
          name=${E(this.name)}
          library=${E(this.library)}
          variant=${this.variant}
          src=${E(this.src)}
          aria-hidden="true"
        ></kk-icon>
      </${t}>
    `}};J=f(_L),vL=new WeakMap,yL=new WeakMap,bL=new WeakMap,xL=new WeakMap,SL=new WeakMap,CL=new WeakMap,wL=new WeakMap,TL=new WeakMap,EL=new WeakMap,eR=new WeakMap,tR=new WeakMap,nR=new WeakMap,rR=new WeakMap,g(J,4,`button`,gL,Y,vL),g(J,4,`hasFocus`,hL,Y,yL),g(J,4,`name`,mL,Y,bL),g(J,4,`library`,pL,Y,xL),g(J,4,`variant`,fL,Y,SL),g(J,4,`src`,dL,Y,CL),g(J,4,`href`,uL,Y,wL),g(J,4,`target`,lL,Y,TL),g(J,4,`download`,cL,Y,EL),g(J,4,`label`,sL,Y,eR),g(J,4,`disabled`,oL,Y,tR),g(J,4,`type`,aL,Y,nR),g(J,4,`form`,iL,Y,rR),te(J,Y),_(Y,`styles`,[uA,rL]),_(Y,`dependencies`,{"kk-icon":EM});var iR,aR,oR,sR,cR,lR,uR,X,dR,fR,pR,mR,hR,gR=class extends (uR=oj,lR=[hA(`.dialog`)],cR=[H({type:Boolean,reflect:!0})],sR=[H({reflect:!0})],oR=[H({attribute:`no-header`,type:Boolean,reflect:!0})],aR=[H({attribute:`has-form`,type:Boolean,reflect:!0})],iR=[bA(`open`,{waitUntilFirstUpdate:!0})],uR){constructor(){super(...arguments),h(X,5,this),_(this,`hasSlotController`,new yj(this,`footer`)),_(this,`localize`,new eA(this)),v(this,dR,h(X,8,this)),h(X,11,this),v(this,fR,h(X,12,this,!1)),h(X,15,this),v(this,pR,h(X,16,this,``)),h(X,19,this),v(this,mR,h(X,20,this,!1)),h(X,23,this),v(this,hR,h(X,24,this,!1)),h(X,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return b`
      <dialog
        part="base"
        class="dialog"
        @cancel=${this.handleCancel}
        @close=${this.handleClose}
        @click=${e=>e.target===this.dialog&&this.requestClose(`overlay`)}
      >
        <div
          part="panel"
          class="dialog__panel"
          role="dialog"
          aria-label=${E(this.noHeader?this.label:void 0)}
          aria-labelledby=${E(this.noHeader?void 0:`title`)}
        >
          ${this.noHeader?``:b`
                <header part="header" class="dialog__header">
                  <h2 part="title" class="dialog__title" id="title">
                    <slot name="label"> ${this.label.length>0?this.label:`﻿`} </slot>
                  </h2>
                  <div part="header-actions" class="dialog__header-actions">
                    <slot name="header-actions"></slot>
                    <kk-icon-button
                      part="close-button"
                      exportparts="base:close-button__base"
                      class="dialog__close"
                      name="x"
                      label=${this.localize.term(`close`)}
                      library="system"
                      @click="${()=>this.requestClose(`close-button`)}"
                    ></kk-icon-button>
                  </div>
                </header>
              `}
          <div part="body" class="dialog__body"><slot></slot></div>

          ${this.hasSlotController.test(`footer`)?b`
                <footer part="footer" class="dialog__footer">
                  <slot name="footer"></slot>
                </footer>
              `:``}
        </div>
      </dialog>
    `}};X=f(uR),dR=new WeakMap,fR=new WeakMap,pR=new WeakMap,mR=new WeakMap,hR=new WeakMap,g(X,4,`dialog`,lR,gR,dR),g(X,4,`open`,cR,gR,fR),g(X,4,`label`,sR,gR,pR),g(X,4,`noHeader`,oR,gR,mR),g(X,4,`hasForm`,aR,gR,hR),g(X,1,`handleOpenChange`,iR,gR),te(X,gR),_(gR,`styles`,[uA,nL]),_(gR,`dependencies`,{"kk-icon-button":Y}),gR.define(`kk-dialog`),EM.define(`kk-icon`),Y.define(`kk-icon-button`);var _R=me`
  :host {
    --kk-signature-max-width: 37.5rem;

    display: block;
    color: var(--kk-color-text-muted);
  }

  .signature {
    position: relative;
    max-inline-size: var(--kk-signature-max-width);
    margin-inline: auto;
  }

  .signature__cat {
    display: block;
    inline-size: 100%;
    block-size: auto;
    aspect-ratio: 8;
  }

  .signature--rtl .signature__cat {
    transform: scaleX(-1);
  }

  .signature__note {
    position: absolute;
    inset-inline: 38% 0;
    inset-block-end: 30%;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 0 var(--kk-spacing-small);
    margin: 0;
    text-align: start;
    font-size: var(--kk-font-size-x-small);
  }
`;(class extends oj{static styles=[uA,_R];static dependencies={"kk-icon":EM};localize=new eA(this);render(){return b`
      <div
        part="base"
        class=${lA({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),aP.define(`kk-spinner`);var vR=me`
  :host {
    display: inline-block;
  }

  :host([size='small']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-small);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-small) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-small);
  }

  :host([size='medium']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-medium);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-medium) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-medium);
  }

  :host([size='large']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-large);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-large) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-large);
  }

  .switch {
    position: relative;
    display: flex; /* esticado pela grade, a linha inteira responde ao toque (como o kk-checkbox) */
    align-items: center;
    font-family: var(--kk-input-font-family);
    font-size: inherit;
    font-weight: var(--kk-input-font-weight);
    color: var(--kk-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--kk-switch-width);
    height: var(--kk-switch-height);
    background-color: var(--kk-color-neutral-400);
    border: solid var(--kk-input-border-width) var(--kk-color-neutral-400);
    border-radius: var(--kk-switch-height);
    transition:
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) background-color;
  }

  .switch__control .switch__thumb {
    width: var(--kk-switch-thumb-size);
    height: var(--kk-switch-thumb-size);
    background-color: var(--kk-color-neutral-0);
    border-radius: 50%;
    border: solid var(--kk-input-border-width) var(--kk-color-neutral-400);
    translate: calc((var(--kk-switch-width) - var(--kk-switch-height)) / -2);
    transition:
      var(--kk-transition-fast) translate ease,
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) box-shadow;
  }

  .switch__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Hover */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover {
    background-color: var(--kk-color-neutral-400);
    border-color: var(--kk-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-neutral-400);
  }

  /* Focus */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--kk-color-neutral-400);
    border-color: var(--kk-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Checked */
  .switch--checked .switch__control {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch--checked .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    translate: calc((var(--kk-switch-width) - var(--kk-switch-height)) / 2);
  }

  /* Marcado + hover */
  .switch.switch--checked:not(.switch--disabled) .switch__control:hover {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
  }

  /* Marcado + foco */
  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Disabled */
  .switch--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .switch__label {
    display: inline-block;
    line-height: var(--kk-switch-height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .switch__label::after {
    content: var(--kk-input-required-content);
    color: var(--kk-input-required-content-color);
    margin-inline-start: var(--kk-input-required-content-offset);
  }

  @media (forced-colors: active) {
    .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb,
    .switch--checked .switch__control .switch__thumb {
      background-color: ButtonText;
    }
  }
`,yR=sA(class extends cA{constructor(e){if(super(e),e.type!==oA.PROPERTY&&e.type!==oA.ATTRIBUTE&&e.type!==oA.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Sj(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Et||t===x)return t;let n=e.element,r=e.name;if(e.type===oA.PROPERTY){if(t===n[r])return Et}else if(e.type===oA.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return Et}else if(e.type===oA.ATTRIBUTE&&n.getAttribute(r)===t+``)return Et;return wj(e),t}}),bR=me`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--kk-input-label-color);
    margin-block-end: var(--kk-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--kk-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--kk-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--kk-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--kk-input-required-content);
    margin-inline-start: var(--kk-input-required-content-offset);
    color: var(--kk-input-required-content-color);
  }

  /* Texto de ajuda */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--kk-input-help-text-color);
    margin-block-start: var(--kk-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-block-start: var(--kk-spacing-2x-small);
  }

  /* Validation */
  :host(:state(--invalid)) .form-control__label {
    color: var(--kk-danger-fg);
  }

  :host(:state(--invalid)) .form-control__help-text {
    color: var(--kk-danger-fg);
  }
`,xR,SR,CR,wR,TR,ER,ez,tz,nz,rz,iz,az,oz,sz,cz,Z,lz,uz,dz,fz,pz,mz,hz,gz,_z,vz,yz,Q=class extends (cz=oj,sz=[hA(`input[type="checkbox"]`)],oz=[pA()],az=[H()],iz=[H()],rz=[H()],nz=[H({reflect:!0})],tz=[H({type:Boolean,reflect:!0})],ez=[H({type:Boolean,reflect:!0})],ER=[_A(`checked`)],TR=[H({reflect:!0,converter:hP})],wR=[H({type:Boolean,reflect:!0})],CR=[H({attribute:`help-text`})],SR=[bA([`checked`,`value`],{waitUntilFirstUpdate:!0})],xR=[bA(`disabled`,{waitUntilFirstUpdate:!0})],cz){constructor(){super(...arguments),h(Z,5,this),_(this,`validade`,new cP(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new yj(this,`help-text`)),v(this,lz,h(Z,8,this)),h(Z,11,this),v(this,uz,h(Z,12,this,!1)),h(Z,15,this),v(this,dz,h(Z,16,this,``)),h(Z,19,this),v(this,fz,h(Z,20,this,``)),h(Z,23,this),v(this,pz,h(Z,24,this)),h(Z,27,this),v(this,mz,h(Z,28,this,`medium`)),h(Z,31,this),v(this,hz,h(Z,32,this,!1)),h(Z,35,this),v(this,gz,h(Z,36,this,!1)),h(Z,39,this),_(this,`defaultChecked`,h(Z,52,this,!1)),h(Z,55,this),v(this,_z,h(Z,40,this,``)),h(Z,43,this),v(this,vz,h(Z,44,this,!1)),h(Z,47,this),v(this,yz,h(Z,48,this,``)),h(Z,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return b`
      <div
        class=${lA({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${lA({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${E(this.value)}
            .checked=${yR(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            role="switch"
            aria-checked=${this.checked?`true`:`false`}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
            @keydown=${this.handleKeyDown}
          />

          <span part="control" class="switch__control">
            <span part="thumb" class="switch__thumb"></span>
          </span>

          <div part="label" class="switch__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${t?`false`:`true`}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};Z=f(cz),lz=new WeakMap,uz=new WeakMap,dz=new WeakMap,fz=new WeakMap,pz=new WeakMap,mz=new WeakMap,hz=new WeakMap,gz=new WeakMap,_z=new WeakMap,vz=new WeakMap,yz=new WeakMap,g(Z,4,`input`,sz,Q,lz),g(Z,4,`hasFocus`,oz,Q,uz),g(Z,4,`title`,az,Q,dz),g(Z,4,`name`,iz,Q,fz),g(Z,4,`value`,rz,Q,pz),g(Z,4,`size`,nz,Q,mz),g(Z,4,`disabled`,tz,Q,hz),g(Z,4,`checked`,ez,Q,gz),g(Z,4,`form`,TR,Q,_z),g(Z,4,`required`,wR,Q,vz),g(Z,4,`helpText`,CR,Q,yz),g(Z,1,`handleStateChange`,SR,Q),g(Z,1,`handleDisabledChange`,xR,Q),g(Z,5,`defaultChecked`,ER,Q),te(Z,Q),_(Q,`styles`,[uA,bR,vR]),_(Q,`formAssociated`,!0),Q.define(`kk-switch`);async function bz(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{hn(n(a,i,o),i)};return o(),i.ask(t)}function xz(e,t){return bz(t.titulo,!1,n=>b`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}var Sz=`instalar-ios`,Cz=`instalar`;function wz(e,t){return e===Cz?(tr(),!0):e===Sz&&(bz(t.instalarIos,void 0,e=>b`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}var Tz=e=>({type:`paragraph`,parts:[{text:e}]}),Ez=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),$=e=>({type:`heading`,text:e}),eB=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),tB=`Última atualização: dezembro de 2026`,nB=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:tB,blocks:[$(`1. Aceitação dos termos`),Tz(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),$(`2. O que é o aplicativo`),Tz(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),$(`3. As partidas`),Tz(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),$(`4. Uso permitido`),Tz(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),eB(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),$(`5. Limitação de responsabilidade`),Ez(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),$(`6. Alterações nos termos`),Tz(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),$(`7. Lei aplicável`),Tz(`Estes termos seguem a legislação brasileira.`),$(`8. Contato`),Tz(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:tB,blocks:[$(`1. Nada sai do aparelho`),Ez(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),$(`2. O que fica guardado`),Tz(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),eB(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),Tz(`Nenhum desses dados diz quem você é, e nenhum é enviado a lugar algum.`),$(`3. Conexão com a internet`),Tz(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),$(`4. Como apagar`),Tz(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),$(`5. Lei Geral de Proteção de Dados`),Tz(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),$(`6. Alterações nesta política`),Tz(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:tB,blocks:[Tz(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),$(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},Tz(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),$(`2. Ícones e fontes`),Ez(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[Ez(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),$(`1. Uso permitido`),Ez(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),$(`2. Restrições`),Tz(`Sem autorização por escrito do titular, não é permitido:`),eB(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),$(`3. Materiais de terceiros`),Tz(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),$(`4. Isenção de garantias`),Ez(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],rB=new Map(nB.map(e=>[e.id,e])),iB={projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-24T19:18:04.713Z`},admin:{versao:`2.0.30`,build:`2026-12-24T19:18:04.713Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.52`,build:`2026-12-19T19:24:02.687Z`},dev:{versao:`2.0.60`,build:`2026-12-24T16:43:21.618Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.18`,build:`2026-12-19T21:01:15.114Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.17`,build:`2026-12-19T21:02:46.447Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.30`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.60`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.18`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.17`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.52`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:91,linhas:27119,testes:13},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13251,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:171,linhas:52789,testes:77}},atividade:{loja:[0,0,0,0,57,80,69,82,15,14,18,2],admin:[24,19,17,16,15,12,12,18,20,23,17,6],note:[42,36,9,4,6,7,4,21,25,12,21,1],org:[58,22,3,2,5,8,4,29,22,10,27,1],corretor:[0,0,0,0,0,0,12,30,20,10,27,1],gota:[0,0,0,0,0,0,0,0,14,28,20,1],vendas:[0,0,0,0,14,6,10,14,9,11,11,1],jogos:[0,0,0,0,0,0,0,0,0,31,14,1],habits:[0,0,0,0,0,0,0,0,0,0,5,1],dev:[22,10,19,29,34,10,36,27,20,29,31,21],ui:[33,18,6,6,8,22,11,31,30,10,29,2],bioma:[51,18,22,21,31,26,47,58,43,61,45,11]}}.projetos.jogos?.versao??``,aB=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function oB(){if(!await xz(T.acoes,{titulo:T.sobre.apagarTitulo,texto:T.sobre.apagarTexto,rotuloConfirmar:T.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!aB.has(t)&&localStorage.removeItem(t);hc(T.sobre.apagado),xn()}function sB(){return[{icon:`puzzle`,color:`#1458a8`,title:T.sobre.recRaciocinio,text:T.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:T.sobre.recPecas,text:T.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:T.sobre.recReflexo,text:T.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:T.sobre.recPartida,text:T.sobre.recPartidaTexto}]}function cB(e){let{kind:t,id:n}=e.detail;t===`action`&&wz(n,{...T.instalacao,fechar:T.acoes.fechar})||(t===`document`?y(`sobre/${n}`):t===`notice`?y(`ajustes`):n===`apagar`&&oB())}function lB(){var e;let t=[...(e=T.instalacao,[...er()?[{id:Sz,icon:`brand-apple`,label:e.instalarIos}]:[],...wn===null?[]:[{id:Cz,icon:`download`,label:e.instalar}]]),{id:`apagar`,icon:`trash`,label:T.sobre.apagarPartidas,danger:!0}];return S`<kk-about
    name=${T.app.nome}
    version=${iB}
    tagline=${T.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${T.sobre.email}
    features-label=${T.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:T.sobre.seloOffline},{icon:`ad-off`,label:T.sobre.seloSemAnuncio},{icon:`eye-off`,label:T.sobre.seloSemRastreio},{icon:`accessible`,label:T.sobre.seloAcessivel}]}
    .features=${sB()}
    .notices=${[{icon:`shield-lock`,title:T.sobre.privacidadeTitulo,text:T.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:T.sobre.acessibilidadeTitulo,text:T.sobre.acessibilidadeTexto}]}
    .actions=${t}
    .documents=${nB}
    @kk-about-select=${cB}
  ></kk-about>`}function uB(e){let t=e===void 0?void 0:function(e){return rB.get(e)}(e);return t===void 0?{cabecalho:{titulo:T.modulos.sobre,voltarPara:`home`},conteudo:lB()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:function(e){return S`<kk-about .document=${e} .documents=${nB} @kk-about-select=${cB}></kk-about>`}(t)}}r(`./ui`);var dB=document.querySelector(`#app`),fB={modulo:`home`,args:[],query:new URLSearchParams},pB=()=>cD.find(e=>e.id===fB.modulo);function mB(){switch(fB.modulo){case`home`:return{cabecalho:{titulo:T.app.nome},conteudo:pD()};case`sobre`:return uB(fB.args[0]);case`ajustes`:return{cabecalho:{titulo:T.modulos.ajustes,voltarPara:`home`},conteudo:gc()};default:return{cabecalho:{titulo:T.erro.naoEncontrado,voltarPara:`home`},conteudo:Sn()}}}function hB(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function gB(){if(dB===null)return;let t=pB();if(document.documentElement.dataset.modulo=t===void 0?fB.modulo:`jogo`,t!==void 0){document.title=`${t.nome} — ${e.displayName}`,ca(S`${Ca(`${fB.modulo}/${fB.args[0]??``}`,t.tela(fB.args[0],vB))}`,dB);return}let{cabecalho:n,conteudo:r}=mB();document.title=fB.modulo===`home`?e.displayName:`${n.titulo} — ${e.displayName}`,ca(S`${Ca(fB.modulo,lD(n,r,vB))}`,dB),hB()}var _B=!1;function vB(){_B||(_B=!0,requestAnimationFrame(()=>{_B=!1,gB()}))}function yB(){rc(tc,ac),dB!==null&&(dB.removeAttribute(`aria-busy`),function(e){bn=e}(gB),Cn(e=>{fB=e;for(let e of cD)e.esquecer();gB(),hB()}),document.addEventListener(`keydown`,e=>{fB.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&pB()?.tecla?.(e.key,vB)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>pB()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||fB.args[0]!==`jogar`||pB()?.bater?.()&&vB()},1e3),function(e){return Tn.add(e),()=>Tn.delete(e)}(vB),function(){let e=_c({onNeedRefresh(){mc(T.atualizacao,()=>{e(!0)})}})}(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&y(`home`);try{yB()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{mD as n,hD as t};