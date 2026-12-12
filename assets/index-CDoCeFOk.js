(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`jogos`,displayName:`Kobi Jogos`,apiEndpoint:``,themeColor:`#b3201f`,targets:[`pwa`],features:{kobijong:!0,sudoku:!0,bicharada:!0,blocos:!0,fliperama:!0,toupeiras:!0,cobrinha:!0,memoria:!0,minas:!0,pomar:!0,cacapalavras:!0,tintas:!0,caixas:!0,feira:!0,paciencia:!0,damas:!0,sobre:!0}}),n=Symbol.for(`kobi.basePath`),r=globalThis;function i(e){r[n]=e}function a(e=``){if(!r[n]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));i(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(r[n]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var o=Object.create,s=Object.defineProperty,c=Object.getOwnPropertyDescriptor,l=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),u=e=>{throw TypeError(e)},d=(e,t,n)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,f=(e,t)=>s(e,`name`,{value:t,configurable:!0}),p=e=>[,,,o(e?.[l(`metadata`)]??null)],m=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],ee=e=>e!==void 0&&typeof e!=`function`?u(`Function expected`):e,te=(e,t,n,r,i)=>({kind:m[e],name:t,metadata:r,addInitializer:e=>n._?u(`Already initialized`):i.push(ee(e||null))}),ne=(e,t)=>d(t,l(`metadata`),e[3]),h=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},g=(e,t,n,r,i,a)=>{var o,l,d,p,h,g=t&7,_=!!(t&8),re=!!(t&16),v=g>3?e.length+1:g?_?1:2:0,ce=m[g+5],y=g>3&&(e[v-1]=[]),le=e[v]||(e[v]=[]),ue=g&&(!re&&!_&&(i=i.prototype),g<5&&(g>3||!re)&&c(g<4?i:{get[n](){return ae(this,a)},set[n](e){return oe(this,a,e)}},n));g?re&&g<4&&f(a,(g>2?`set `:g>1?`get `:``)+n):f(i,n);for(var de=r.length-1;de>=0;de--)p=te(g,n,d={},e[3],le),g&&(p.static=_,p.private=re,h=p.access={has:re?e=>ie(i,e):e=>n in e},g^3&&(h.get=re?e=>(g^1?ae:se)(e,i,g^4?a:ue.get):e=>e[n]),g>2&&(h.set=re?(e,t)=>oe(e,i,t,g^4?a:ue.set):(e,t)=>e[n]=t)),l=(0,r[de])(g?g<4?re?a:ue[ce]:g>4?void 0:{get:ue.get,set:ue.set}:i,p),d._=1,g^4||l===void 0?ee(l)&&(g>4?y.unshift(l):g?re?a=l:ue[ce]=l:i=l):typeof l!=`object`||!l?u(`Object expected`):(ee(o=l.get)&&(ue.get=o),ee(o=l.set)&&(ue.set=o),ee(o=l.init)&&y.unshift(o));return g||ne(e,i),ue&&s(i,n,ue),re?g^4?a:ue:i},_=(e,t,n)=>d(e,typeof t==`symbol`?t:t+``,n),re=(e,t,n)=>t.has(e)||u(`Cannot `+n),ie=(e,t)=>Object(t)===t?e.has(t):u(`Cannot use the "in" operator on this value`),ae=(e,t,n)=>(re(e,t,`read from private field`),n?n.call(e):t.get(e)),v=(e,t,n)=>t.has(e)?u(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),oe=(e,t,n,r)=>(re(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),se=(e,t,n)=>(re(e,t,`access private method`),n);function ce(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function y(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}function le(e){addEventListener(`hashchange`,()=>e(ce())),e(ce())}var ue=globalThis,de=ue.ShadowRoot&&(ue.ShadyCSS===void 0||ue.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,fe=Symbol(),pe=new WeakMap,me=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==fe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(de&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=pe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&pe.set(t,e))}return e}toString(){return this.cssText}},he=e=>new me(typeof e==`string`?e:e+``,void 0,fe),ge=(e,...t)=>new me(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,fe),_e=(e,t)=>{if(de)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ue.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ve=de?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return he(t)})(e):e,{is:ye,defineProperty:be,getOwnPropertyDescriptor:xe,getOwnPropertyNames:Se,getOwnPropertySymbols:Ce,getPrototypeOf:we}=Object,Te=globalThis,Ee=Te.trustedTypes,De=Ee?Ee.emptyScript:``,Oe=Te.reactiveElementPolyfillSupport,ke=(e,t)=>e,Ae={toAttribute(e,t){switch(t){case Boolean:e=e?De:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},je=(e,t)=>!ye(e,t),Me={attribute:!0,type:String,converter:Ae,reflect:!1,useDefault:!1,hasChanged:je};Symbol.metadata??=Symbol(`metadata`),Te.litPropertyMetadata??=new WeakMap;var Ne=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Me){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&be(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=xe(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Me}static _$Ei(){if(this.hasOwnProperty(ke(`elementProperties`)))return;let e=we(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ke(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ke(`properties`))){let e=this.properties,t=[...Se(e),...Ce(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ve(e))}else e!==void 0&&t.push(ve(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _e(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?Ae:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Ae:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??je)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Ne.elementStyles=[],Ne.shadowRootOptions={mode:`open`},Ne[ke(`elementProperties`)]=new Map,Ne[ke(`finalized`)]=new Map,Oe?.({ReactiveElement:Ne}),(Te.reactiveElementVersions??=[]).push(`2.1.2`);var Pe=globalThis,Fe=e=>e,Ie=Pe.trustedTypes,Le=Ie?Ie.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Re=`$lit$`,ze=`lit$${Math.random().toFixed(9).slice(2)}$`,Be=`?`+ze,Ve=`<${Be}>`,He=document,Ue=()=>He.createComment(``),We=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Ge=Array.isArray,Ke=e=>Ge(e)||typeof e?.[Symbol.iterator]==`function`,qe=`[ 	
\f\r]`,Je=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ye=/-->/g,Xe=/>/g,Ze=RegExp(`>|${qe}(?:([^\\s"'>=/]+)(${qe}*=${qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),Qe=/'/g,$e=/"/g,et=/^(?:script|style|textarea|title)$/i,b=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),tt=Symbol.for(`lit-noChange`),x=Symbol.for(`lit-nothing`),nt=new WeakMap,rt=He.createTreeWalker(He,129);function it(e,t){if(!Ge(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Le===void 0?t:Le.createHTML(t)}var at=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Je;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Je?c[1]===`!--`?o=Ye:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Ze):(et.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Ze):o=Xe:o===Ze?c[0]===`>`?(o=i??Je,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Ze:c[3]===`"`?$e:Qe):o===$e||o===Qe?o=Ze:o===Ye||o===Xe?o=Je:(o=Ze,i=void 0);let d=o===Ze&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Je?n+Ve:l>=0?(r.push(s),n.slice(0,l)+Re+n.slice(l)+ze+d):n+ze+(l===-2?t:d)}return[it(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},ot=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=at(t,n);if(this.el=e.createElement(l,r),rt.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=rt.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Re)){let t=u[o++],n=i.getAttribute(e).split(ze),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?dt:r[1]===`?`?ft:r[1]===`@`?pt:ut}),i.removeAttribute(e)}else e.startsWith(ze)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(et.test(i.tagName)){let e=i.textContent.split(ze),t=e.length-1;if(t>0){i.textContent=Ie?Ie.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Ue()),rt.nextNode(),c.push({type:2,index:++a});i.append(e[t],Ue())}}}else if(i.nodeType===8){if(i.data===Be)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(ze,e+1))!==-1;)c.push({type:7,index:a}),e+=ze.length-1}}a++}}static createElement(e,t){let n=He.createElement(`template`);return n.innerHTML=e,n}};function st(e,t,n=e,r){if(t===tt)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=We(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=st(e,i._$AS(e,t.values),i,r)),t}var ct=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??He).importNode(t,!0);rt.currentNode=r;let i=rt.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new lt(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new mt(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=rt.nextNode(),a++)}return rt.currentNode=He,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},lt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=st(this,e,t),We(e)?e===x||e==null||e===``?(this._$AH!==x&&this._$AR(),this._$AH=x):e!==this._$AH&&e!==tt&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Ke(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==x&&We(this._$AH)?this._$AA.nextSibling.data=e:this.T(He.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=ot.createElement(it(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ct(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=nt.get(e.strings);return t===void 0&&nt.set(e.strings,t=new ot(e)),t}k(t){Ge(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Ue()),this.O(Ue()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Fe(e).nextSibling;Fe(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ut=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=x}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=st(this,e,t,0),a=!We(e)||e!==this._$AH&&e!==tt,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=st(this,r[n+o],t,o),s===tt&&(s=this._$AH[o]),a||=!We(s)||s!==this._$AH[o],s===x?e=x:e!==x&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},dt=class extends ut{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}},ft=class extends ut{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}},pt=class extends ut{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=st(this,e,t,0)??x)===tt)return;let n=this._$AH,r=e===x&&n!==x||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==x&&(n===x||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},mt=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){st(this,e)}},ht={M:Re,P:ze,A:Be,C:1,L:at,R:ct,D:Ke,V:st,I:lt,H:ut,N:ft,U:pt,B:dt,F:mt};(0,Pe.litHtmlPolyfillSupport)?.(ot,lt),(Pe.litHtmlVersions??=[]).push(`3.3.3`);var gt=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new lt(t.insertBefore(Ue(),e),e,void 0,n??{})}return i._$AI(e),i},_t=globalThis,vt=class extends Ne{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=gt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return tt}};vt._$litElement$=!0,vt.finalized=!0,_t.litElementHydrateSupport?.({LitElement:vt}),(0,_t.litElementPolyfillSupport)?.({LitElement:vt}),(_t.litElementVersions??=[]).push(`4.2.2`);var yt;function bt(e){yt=e}function xt(){if(yt===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return yt()}var St=()=>{};function Ct(e){St=e}function wt(){St()}function Tt(){return b`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${xt().erro.naoEncontrado}</h2>
      <p>${xt().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>y(`home`)}>
        ${xt().emBreve.voltar}
      </kk-button>
    </div>
  `}function Et(e,t){let n=!0;le(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}var Dt=null,Ot=new Set;function kt(){for(let e of[...Ot])e()}function At(e){e.preventDefault(),Dt=e,kt()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,At),window.addEventListener(`appinstalled`,()=>{Dt=null,kt()}));function jt(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}function Mt(){return Dt!==null}async function Nt(){let e=Dt;if(e===null)return!1;Dt=null,kt();let{outcome:t}=await e.prompt();return t===`accepted`}function Pt(e){return Ot.add(e),()=>Ot.delete(e)}var Ft=globalThis,It=Ft.ShadowRoot&&(Ft.ShadyCSS===void 0||Ft.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,Lt=Symbol(),Rt=new WeakMap,zt=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==Lt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(It&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=Rt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Rt.set(t,e))}return e}toString(){return this.cssText}},Bt=e=>new zt(typeof e==`string`?e:e+``,void 0,Lt),Vt=(e,t)=>{if(It)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=Ft.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},Ht=It?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return Bt(t)})(e):e,{is:Ut,defineProperty:Wt,getOwnPropertyDescriptor:Gt,getOwnPropertyNames:Kt,getOwnPropertySymbols:qt,getPrototypeOf:Jt}=Object,Yt=globalThis,Xt=Yt.trustedTypes,Zt=Xt?Xt.emptyScript:``,Qt=Yt.reactiveElementPolyfillSupport,$t=(e,t)=>e,en={toAttribute(e,t){switch(t){case Boolean:e=e?Zt:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},tn=(e,t)=>!Ut(e,t),nn={attribute:!0,type:String,converter:en,reflect:!1,useDefault:!1,hasChanged:tn};Symbol.metadata??=Symbol(`metadata`),Yt.litPropertyMetadata??=new WeakMap;var rn=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=nn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Wt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=Gt(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??nn}static _$Ei(){if(this.hasOwnProperty($t(`elementProperties`)))return;let e=Jt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty($t(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($t(`properties`))){let e=this.properties,t=[...Kt(e),...qt(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(Ht(e))}else e!==void 0&&t.push(Ht(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Vt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?en:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?en:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??tn)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};rn.elementStyles=[],rn.shadowRootOptions={mode:`open`},rn[$t(`elementProperties`)]=new Map,rn[$t(`finalized`)]=new Map,Qt?.({ReactiveElement:rn}),(Yt.reactiveElementVersions??=[]).push(`2.1.2`);var an=globalThis,on=e=>e,sn=an.trustedTypes,cn=sn?sn.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ln=`$lit$`,un=`lit$${Math.random().toFixed(9).slice(2)}$`,dn=`?`+un,fn=`<${dn}>`,pn=document,mn=()=>pn.createComment(``),hn=e=>e===null||typeof e!=`object`&&typeof e!=`function`,gn=Array.isArray,_n=e=>gn(e)||typeof e?.[Symbol.iterator]==`function`,vn=`[ 	
\f\r]`,yn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,bn=/-->/g,xn=/>/g,Sn=RegExp(`>|${vn}(?:([^\\s"'>=/]+)(${vn}*=${vn}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),Cn=/'/g,wn=/"/g,Tn=/^(?:script|style|textarea|title)$/i,En=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),S=En(1),C=En(2),Dn=Symbol.for(`lit-noChange`),w=Symbol.for(`lit-nothing`),On=new WeakMap,kn=pn.createTreeWalker(pn,129);function An(e,t){if(!gn(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return cn===void 0?t:cn.createHTML(t)}var jn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=yn;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===yn?c[1]===`!--`?o=bn:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Sn):(Tn.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Sn):o=xn:o===Sn?c[0]===`>`?(o=i??yn,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Sn:c[3]===`"`?wn:Cn):o===wn||o===Cn?o=Sn:o===bn||o===xn?o=yn:(o=Sn,i=void 0);let d=o===Sn&&e[t+1].startsWith(`/>`)?` `:``;a+=o===yn?n+fn:l>=0?(r.push(s),n.slice(0,l)+ln+n.slice(l)+un+d):n+un+(l===-2?t:d)}return[An(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Mn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=jn(t,n);if(this.el=e.createElement(l,r),kn.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=kn.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ln)){let t=u[o++],n=i.getAttribute(e).split(un),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Ln:r[1]===`?`?Rn:r[1]===`@`?zn:In}),i.removeAttribute(e)}else e.startsWith(un)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Tn.test(i.tagName)){let e=i.textContent.split(un),t=e.length-1;if(t>0){i.textContent=sn?sn.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],mn()),kn.nextNode(),c.push({type:2,index:++a});i.append(e[t],mn())}}}else if(i.nodeType===8){if(i.data===dn)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(un,e+1))!==-1;)c.push({type:7,index:a}),e+=un.length-1}}a++}}static createElement(e,t){let n=pn.createElement(`template`);return n.innerHTML=e,n}};function Nn(e,t,n=e,r){if(t===Dn)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=hn(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=Nn(e,i._$AS(e,t.values),i,r)),t}var Pn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??pn).importNode(t,!0);kn.currentNode=r;let i=kn.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Fn(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Bn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=kn.nextNode(),a++)}return kn.currentNode=pn,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Fn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=w,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Nn(this,e,t),hn(e)?e===w||e==null||e===``?(this._$AH!==w&&this._$AR(),this._$AH=w):e!==this._$AH&&e!==Dn&&this._(e):e._$litType$===void 0?e.nodeType===void 0?_n(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==w&&hn(this._$AH)?this._$AA.nextSibling.data=e:this.T(pn.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Mn.createElement(An(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Pn(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=On.get(e.strings);return t===void 0&&On.set(e.strings,t=new Mn(e)),t}k(t){gn(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(mn()),this.O(mn()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=on(e).nextSibling;on(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},In=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=w,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=w}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=Nn(this,e,t,0),a=!hn(e)||e!==this._$AH&&e!==Dn,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=Nn(this,r[n+o],t,o),s===Dn&&(s=this._$AH[o]),a||=!hn(s)||s!==this._$AH[o],s===w?e=w:e!==w&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===w?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Ln=class extends In{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===w?void 0:e}},Rn=class extends In{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==w)}},zn=class extends In{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=Nn(this,e,t,0)??w)===Dn)return;let n=this._$AH,r=e===w&&n!==w||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==w&&(n===w||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Bn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Nn(this,e)}},Vn={M:ln,P:un,A:dn,C:1,L:jn,R:Pn,D:_n,V:Nn,I:Fn,H:In,N:Rn,U:zn,B:Ln,F:Bn};(0,an.litHtmlPolyfillSupport)?.(Mn,Fn),(an.litHtmlVersions??=[]).push(`3.3.3`);var Hn=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Fn(t.insertBefore(mn(),e),e,void 0,n??{})}return i._$AI(e),i},Un=globalThis,Wn=class extends rn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Hn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Dn}};Wn._$litElement$=!0,Wn.finalized=!0,Un.litElementHydrateSupport?.({LitElement:Wn}),(0,Un.litElementPolyfillSupport)?.({LitElement:Wn}),(Un.litElementVersions??=[]).push(`4.2.2`);var Gn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Kn=e=>(...t)=>({_$litDirective$:e,values:t}),qn=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Jn}=Vn,Yn=e=>e,Xn=()=>document.createComment(``),Zn=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new Jn(r.insertBefore(Xn(),i),r.insertBefore(Xn(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=Yn(e).nextSibling;Yn(r).insertBefore(e,i),e=t}}}return n},Qn=(e,t,n=e)=>(e._$AI(t,n),e),$n={},er=(e,t=$n)=>e._$AH=t,tr=e=>e._$AH,nr=e=>{e._$AR(),e._$AA.remove()},rr=Kn(class extends qn{constructor(){super(...arguments),this.key=w}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(er(e),this.key=t),n}}),ir=[100,115,130,150],ar={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},or=`kk-a11y-`;function sr(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${or}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function cr(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&ir.includes(t)&&(i[e]=t)}return i}function lr(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...sr(e))}function ur(e,t){lr(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var dr={...ar,vibrar:!1};function fr(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function pr(e){let t=()=>cr(e,dr);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>lr(e),mudarAcessibilidade:n=>{let r={...t(),...n};return ur(e,r),r},vibrar:e=>{!fr()||!t().vibrar||navigator.vibrate(e)}}}function mr({acessibilidade:e,tema:t,notificar:n,frases:r}){let{lerAcessibilidade:i,mudarAcessibilidade:a}=e;function o(e){a(e),wt()}function s(e,t,n){return b`
      <kk-switch
        class="kk-acessibilidade__opcao"
        name=${e}
        help-text=${n}
        ?checked=${i()[e]}
        @kk-change=${t=>{o({[e]:t.target.checked})}}
      >
        ${t}
      </kk-switch>
    `}function c(){let e=i().texto;return b`
      <div class="kk-acessibilidade__opcao">
        <span class="kk-acessibilidade__rotulo" id="a11y-texto">${r.texto}</span>
        <div class="kk-acessibilidade__graus" role="radiogroup" aria-labelledby="a11y-texto">
          ${ir.map(t=>b`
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
    `}function l(){return b`
      <kk-switch
        class="kk-acessibilidade__opcao"
        help-text=${r.temaAjuda}
        ?checked=${t.temaAtual()===`escuro`}
        @kk-change=${e=>{t.aplicarTema(e.target.checked?`escuro`:`claro`),wt()}}
      >
        ${r.tema}
      </kk-switch>
    `}function u(e,t,n){return b`
      <div class="kk-acessibilidade__sistema">
        <kk-icon name=${e}></kk-icon>
        <div>
          <strong>${t}</strong>
          <p>${n}</p>
        </div>
      </div>
    `}let d=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return b`
    <div class="kk-acessibilidade">
      <p class="kk-acessibilidade__intro">${r.intro}</p>

      <h3 class="secao"><kk-icon name="eye"></kk-icon>${r.visao}</h3>
      ${c()} ${l()}
      ${s(`contraste`,r.contraste,r.contrasteAjuda)}
      ${s(`sublinhar`,r.sublinhar,r.sublinharAjuda)}
      ${s(`espacamento`,r.espacamento,r.espacamentoAjuda)}

      <h3 class="secao"><kk-icon name="player-pause"></kk-icon>${r.movimentoSecao}</h3>
      ${s(`movimento`,r.movimento,r.movimentoAjuda)}
      ${d?b`<p class="kk-acessibilidade__nota">${r.movimentoSistema}</p>`:x}

      <h3 class="secao"><kk-icon name="hand-finger"></kk-icon>${r.toqueSecao}</h3>
      ${s(`alvos`,r.alvos,r.alvosAjuda)} ${s(`foco`,r.foco,r.focoAjuda)}

      <h3 class="secao"><kk-icon name="ear"></kk-icon>${r.avisosSecao}</h3>
      ${fr()?s(`vibrar`,r.vibrar,r.vibrarAjuda):b`<p class="kk-acessibilidade__nota">${r.semVibracao}</p>`}

      <h3 class="secao"><kk-icon name="device-mobile"></kk-icon>${r.sistemaSecao}</h3>
      ${u(`speakerphone`,r.leitorTitulo,r.leitorTexto)}
      ${u(`typography`,r.fonteTitulo,r.fonteTexto)}
      ${u(`zoom-in`,r.zoomTitulo,r.zoomTexto)}

      <div class="kk-acessibilidade__normas">
        <kk-icon name="accessible"></kk-icon>
        <p>${r.normas}</p>
      </div>

      <kk-button
        class="kk-acessibilidade__restaurar"
        variant="neutral"
        outline
        @click=${()=>{o(dr),n(r.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${r.restaurar}
      </kk-button>
    </div>
  `}var hr=pr(`jogos_acessibilidade`),{vibrar:gr}=hr,_r=[`pt-BR`,`en`,`es-ES`];function vr(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function yr(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=_r.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=vr(e);return _r.find(e=>e.split(`-`)[0]===r)??`en`}var br=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),xr=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);function Sr(e){let{lingua:t,escrita:n}=vr(e);return n===``?br.has(t)?`rtl`:`ltr`:xr.has(n)?`rtl`:`ltr`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};function Cr(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}var wr=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,Tr={pt:e=>e.i===0||e.i===1?`one`:wr(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:wr(e)?`many`:`other`};function Er(e,t,n){let r=Tr[vr(e).lingua]??Tr[vr(yr(e)).lingua];return r===void 0?`other`:r(Cr(t,n))}var Dr=`pt-BR`;function Or(e){Dr=e}function kr(e,t){return e===0?t.zero??t.other:t[Er(Dr,e)]??t.other}var Ar={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>kr(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${kr(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${kr(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function jr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Mr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${jr(t)}T${n}:${r}`}function Nr(e=new Date){return jr(e).slice(0,7)}function Pr(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return jr(new Date(n,r-1,i+t))}function Fr(e,t){return new Date(e,t,0).getDate()}function Ir(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Fr(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Lr(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Rr(e,t){return Pr(e,-((Lr(e)-t+7)%7))}function zr(e,t){let n=Rr(e,t);return Array.from({length:7},(e,t)=>Pr(n,t))}var Br=1;function Vr(e,t){let n=jr(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=zr(n,Br);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Nr(t);return{de:`${e}-01`,ate:Ir(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Hr={decimal:`,`,milhar:`.`};function Ur(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function Wr(e,t,n){return Ur(e,t,n,Hr)}function Gr(e){return Wr(e,0,3)}var Kr=[`B`,`KB`,`MB`,`GB`,`TB`];function qr(e,t=Hr){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),Kr.length-1),r=n===0?0:1;return`${Ur(e/1024**n,r,r,t)} ${Kr[n]}`}var Jr=`\xA0`;function Yr(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function Xr(e,t){return`${e}${Jr}${t}`}var Zr=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Qr=(e,t)=>`${e}:${t}`,$r=e=>e%12||12,ei=(e,t)=>(n,r)=>`${$r(n)}:${r}${Jr}${n<12?e:t}`,ti=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,ni={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Zr,entreDataEHora:`, `,hora12:ei(`AM`,`PM`),hora24:Zr,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ti(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Yr},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:ei(`AM`,`PM`),entreDataEHora:`, `,hora12:ei(`AM`,`PM`),hora24:Zr,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ti(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${Jr}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:Xr},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Qr,entreDataEHora:`, `,hora12:ei(`a.${Jr}m.`,`p.${Jr}m.`),hora24:Qr,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ti(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function ri(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function ii(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var ai=e=>e===void 0||e===0||Number.isNaN(e),oi=e=>(Lr(e)+6)%7,si=class{c;constructor(e){this.c=e}decimal(e,t,n){return Ur(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Ur(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return qr(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Ur(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(oi(e)+1)}inicialDe(e){return this.inicial(oi(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=ii(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return ai(e)?``:this.dataDeISO(jr(e))}diaMes(e){if(e===void 0||e===``)return``;let t=ii(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(ai(e))return``;let t=Mr(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=ri(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=ri(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=ri(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return ai(e)?``:this.comMes(jr(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=ri(e),[a,o,s]=ri(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(jr(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=Vr(`semana`,t);return this.faixa(e,n)}let[n,r]=ri(jr(t));return e===`mes`?this.mesEAno(n,r):String(n)}},ci=new Map;function li(e){let t=yr(e),n=ci.get(t);return n===void 0&&(n=new si(ni[t]),ci.set(t,n)),n}li(`pt-BR`);function ui(e){li(e)}var di=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;(()=>{let e=new Map;return di.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,di.split(`|`).indexOf(`|`)),e})(),(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();function fi(e){Or(e),ui(e)}var pi=`modulepreload`,mi=function(e,t){return new URL(e,t).href},hi={},gi={},_i=function(e){return e.pathname.endsWith(`.css`)},vi=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},yi=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=mi(e,n);let t=i(e),r=_i(t);return vi(hi,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?gi[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:pi,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete gi[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(gi[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},bi=`pt-BR`;function xi(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function Si(e,t){return xi(e,t)}function Ci(e,t){fi(e),document.documentElement.dir=Sr(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var wi={app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`,chamada:`Vamos jogar?`,resumo:`Tudo da casa: sem conta, sem anúncio e sem internet.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (a Cobrinha, as Toupeiras, o Quebra-blocos e o Fliperama), o Pomar, o Empurra-caixa e a Feira pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, o Campo Minado, o Pomar, o Caça-palavras, as Tintas, o Empurra-caixa e a Feira`,recPecas:`Cartas e peças`,recPecasTexto:`A Paciência, as Damas, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`A Cobrinha, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}},Ti=`jogos_idioma`,T=Si(Ar,wi);bt(()=>T);function Ei(){Ci(bi,Ti)}var Di=`#ffffff`,Oi=`#0f1115`;function ki(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?Oi:Di);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}var{temaAtual:Ai,aplicarTema:ji,alternarTema:Mi}=ki(`jogos_tema`),Ni={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function Pi(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,Ni[e]),n.append(r,...t),document.body.append(n),n}function Fi(e,t=`success`,n){let r=Pi(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function Ii(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),Pi(`primary`,n,` ${e.texto} `,r).toast()}function Li(e,t=`success`){Fi(e,t,gr)}function Ri(){return mr({acessibilidade:hr,tema:{temaAtual:Ai,aplicarTema:ji},notificar:Li,frases:T.acessibilidade})}var zi=`false`,Bi=`false`,Vi=zi===`true`,Hi=Bi===`true`;function Ui(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,Vi||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await yi(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Hi){if(Vi)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function Wi(){let e=Ui({onNeedRefresh(){Ii(T.atualizacao,()=>{e(!0)})}})}var E=e=>e??x;function Gi(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}function Ki({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return b`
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
      <a class="pular" href="#conteudo" @click=${Gi}>${l.acoes.pularParaConteudo}</a>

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
    `}}var qi=`#231a33`,Ji=e=>{let[t,n,r]=e?[`#1c7a39`,`#4cc46c`,`#2c9a4b`]:[`#8a4a14`,`#f0a040`,`#c97421`];return C`<rect x="-17" y="-13" width="34" height="31" rx="6" fill=${t}></rect>
    <rect x="-17" y="-17" width="34" height="31" rx="6" fill=${n}></rect>
    <path d="M-17 -8.5 H17 M-17 5.5 H17" stroke=${r} stroke-width="2.5"></path>
    <path d="M-12 -13.5 H-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"></path>
    ${e?C`<path d="M-8 -2 L-2 4 L9 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"
            stroke-linejoin="round"></path>`:C`<path d="M-12.5 5 L12.5 -8" stroke=${r} stroke-width="4" stroke-linecap="round"></path>`}`},Yi=C`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd83d" opacity="0.45"></rect>
  <rect x="-13" y="-13" width="26" height="26" rx="6" fill="none" stroke="#d97a00" stroke-width="3"
    stroke-dasharray="7 5.5"></rect>
  <circle r="4" fill="#d97a00"></circle>`,Xi=C`<ellipse cy="15" rx="13" ry="3.5" fill="#000" opacity="0.18"></ellipse>
  <circle cx="-11.5" cy="-5" r="4.5" fill="#7a431c"></circle><circle cx="11.5" cy="-5" r="4.5" fill="#7a431c"></circle>
  <ellipse cy="3" rx="14.5" ry="13.5" fill="#a8622c"></ellipse>
  <path d="M-14 -4 A14 14 0 0 1 14 -4 Z" fill="#ff4d3d"></path>
  <rect x="-17" y="-6" width="34" height="4.5" rx="2.2" fill="#d1281c"></rect>
  <path d="M-8 -11 Q-5 -15 0 -15.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.7"></path>
  <circle cx="-6" cy="2" r="2.6" fill=${qi}></circle><circle cx="6" cy="2" r="2.6" fill=${qi}></circle>
  <circle cx="-5.2" cy="1.2" r="0.9" fill="#fff"></circle><circle cx="6.8" cy="1.2" r="0.9" fill="#fff"></circle>
  <ellipse cy="8.5" rx="7.5" ry="5" fill="#f3d3ac"></ellipse>
  <ellipse cy="5.8" rx="3" ry="2.1" fill=${qi}></ellipse>
  <rect x="-2.8" y="9.5" width="5.6" height="4.6" rx="1.2" fill="#fff"></rect>
  <path d="M0 9.5 V14" stroke="#d9c3a5" stroke-width="0.9"></path>`,Zi=C`<path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke=${qi} stroke-width="8.5"
    stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke="#ffd83d" stroke-width="4.5" stroke-linecap="round"
    stroke-linejoin="round"></path>`,Qi=[{nome:`tomate`,forma:C`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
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
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],$i=C`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,ea=C`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`;function ta(e){if(e.forca===`sacola`)return ea;let t=Qi[e.tipo]?.forma??C``;return e.forca===`caixote`?C`${$i}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}var na=2.4,ra={x:50,y:50,raio:47},ia={x:89.5,y:52},aa={x:93.6,y:146},oa=46,sa={y:140,comprimento:15.6,raio:1.9},ca=.5,la=-.52,ua=.014,da=[[32,50],[58,50],[45,71]],fa=6.5,pa=[[34,28],[46,28],[58,28]],ma=[69,78,87],ha=[10,50],ga={x:80.5,y:64,meia:6},_a=([e,t])=>[92-e,t],va=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],ya=[...va,...va.map(e=>({...e,de:_a(e.de),ate:_a(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[ia.x,ia.y],ate:[ia.x,170],raio:.5},{de:[ia.x,ia.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],ba={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},xa={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},D=2,Sa=13e-5,Ca=.27,wa=.45,Ta=.3,Ea=.15,Da=.14,Oa=.025,ka=900,Aa=.18,ja=9e3,Ma=12e3,Na=800,Pa=700,Fa=5,Ia=2500,La=()=>({angulo:ca,giro:0,apertada:!1}),Ra=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:ba[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:La(),direita:La()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),za=e=>e.restam<=0,Ba=e=>{let t=ba[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},Va=e=>e.puxada===null?0:Math.min(1,e.puxada/ka);function Ha(e,t){let{angulo:n}=e.palhetas[t],r=26.8,i=[r,sa.y],a=[r+sa.comprimento*Math.cos(n),sa.y+sa.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:i,ponta:a}:{eixo:_a(i),ponta:_a(a)}}function Ua(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||za(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}function Wa(e){e.pronta&&!za(e)&&(e.puxada??=0)}var Ga=(e,t)=>{e.bolas.push({...aa,vx:0,vy:-t,quieta:0,noCatavento:!1})};function Ka(e){return!e.pronta||e.puxada===null||za(e)?!1:(Ga(e,Aa+.04500000000000001*Va(e)),e.pronta=!1,e.puxada=null,e.salva=ja,!0)}var qa=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function Ja(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function Ya(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=na+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function Xa(e,t,n){if(t.y<ra.y){let e=ra.x-t.x,n=ra.y-t.y,r=Math.hypot(e,n),i=r-(ra.raio-na);i>0&&Ja(t,e/r,n/r,i,wa);return}if(t.x>94.6&&Ja(t,-1,0,t.x-94.6,wa),t.x>=5.4)return;let r=Ja(t,1,0,5.4-t.x,wa),i=ma.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<Oa||(qa(e,xa.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function Za(e,t){for(let n of ya){let r=Ya(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=Ja(t,r.nx,r.ny,r.fundo,wa);!n.elastico||i<Oa||(t.vx+=r.nx*Da,t.vy+=r.ny*Da,e.elasticos[t.x<oa?`esquerda`:`direita`]=180,qa(e,xa.elastico))}for(let[n,[r,i]]of da.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;Ja(t,s,c,o,0),t.vx+=s*Ea,t.vy+=c*Ea,e.palhacos[n]=180,qa(e,xa.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=Ha(e,n),a=Ya(t,r,i,sa.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);Ja(t,a.nx,a.ny,a.fundo,Ta,-o*(a.y-r[1]),o*(a.x-r[0]))}}function Qa(e,t,n){for(let[r,[i,a]]of pa.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,qa(e,xa.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<Fa&&(e.vezes+=1,n.push(`vezes`)),e.vezes===Fa&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-ha[0])<7&&Math.abs(t.y-ha[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-ga.x)<ga.meia&&t.y>ga.y+1&&t.y<ga.y+9)||e.naCartola>0?!1:(e.naCartola=Na,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=Pa,e.salva=Ma,qa(e,xa.festa),n.push(`festa`)):(qa(e,xa.cartola),n.push(`cartola`)),!0)}function $a(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!za(e)?la:ca,r=Math.min(ua*D,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/D}}function eo(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.x-t.x,a=n.y-t.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=na-o/2;n.x+=s*l,n.y+=c*l,t.x-=s*l,t.y-=c*l;let u=(n.vx-t.vx)*s+(n.vy-t.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,t.vx+=u*s,t.vy+=u*c)}}}function to(e,t,n){t.vy+=Sa*D;let r=Math.hypot(t.vx,t.vy);r>Ca&&(t.vx*=Ca/r,t.vy*=Ca/r),t.x+=t.vx*D,t.y+=t.vy*D;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+D:0,t.quieta<Ia||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function no(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,Pa),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!za(e),t.push(`perdeu`))}function ro(e,t,n){if(e.puxada!==null&&(e.puxada+=D),$a(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-D)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-D),e.elasticos.direita=Math.max(0,e.elasticos.direita-D),e.pronta||(e.salva=Math.max(0,e.salva-D)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*D,e.embalo*=1-.0022*D,Math.floor(e.catavento/Math.PI)!==t&&qa(e,xa.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-D),e.naCartola===0&&e.bolas.push({x:ga.x-1,y:ga.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=D,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=Pa,Ga(e,Aa+.04500000000000001*t())));for(let n of e.bolas)to(e,n,t);eo(e.bolas);for(let t of e.bolas)Za(e,t),Xa(e,t,n),t.x>ia.x&&t.y>aa.y&&t.vy>0&&(t.y=aa.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!Qa(e,t,n)),no(e,n)}function io(e,t,n){let r=[];for(e.sobra+=t*ba[e.ritmo].pressa;e.sobra>=D&&!za(e);)e.sobra-=D,ro(e,n,r);return r}var ao=`#231a33`,oo=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],so=(e,t)=>C`
  <g fill=${oo[e%oo.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?C`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${ao} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:C`${[-17,17].map(e=>C`<circle cx=${e} cy="-8" r="7" fill=${ao}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,co=C`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>C`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,lo=C`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${ao}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${ao}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,uo=e=>C`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?lo:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,fo=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,po=C`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>C`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return C`<circle cx=${ra.x+47.7*Math.cos(t)} cy=${ra.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${fo} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,mo=[{nome:`copas`,forma:C`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:C`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:C`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:C`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],ho=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],go={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},_o=e=>{let t=ho[e%13]??``;return`${go[t]??t} de ${mo[Math.floor(e/13)]?.nome}`},vo=e=>S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${mo[e]?.forma}</svg>`,yo=e=>C`<circle r="50" fill=${e}></circle>`,bo=C`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,xo=e=>C`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${e}></path>`,So=(e,t)=>Array.from({length:e},(n,r)=>C`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),Co=[{nome:`jabuticaba`,forma:C`${yo(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${bo}`},{nome:`acerola`,forma:C`${yo(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${bo}`},{nome:`limão`,forma:C`${yo(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${So(8,C`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:C`${yo(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${So(7,C`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:C`${yo(`#f5821f`)}
      ${So(9,C`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${So(5,C`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${xo(`#3f8a34`)}${bo}`},{nome:`goiaba`,forma:C`${yo(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${So(9,C`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${So(4,C`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:C`${yo(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${So(8,C`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${So(11,C`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${So(6,C`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:C`${yo(`#6b4326`)}
      ${So(16,C`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:C`${yo(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${bo}`},{nome:`melancia`,forma:C`${yo(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${So(10,C`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${So(5,C`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],wo=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${Co[e]?.forma}</svg>`,To=(e,t,n)=>C`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>C`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,Eo=To(`#9a6240`,`#c98f66`,`#ff8f9c`),Do=C`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,Oo=C`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,ko={toupeira:Eo,dourada:To(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:Do},Ao=e=>S`<svg viewBox="-32 -32 64 64" aria-hidden="true">${ko[e]}</svg>`,jo=`#231a33`,O=(e,t,n,r,i=0)=>C`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,Mo=(e,t,n,r)=>C`${[e-n,e+n].map(e=>C`<circle cx=${e} cy=${t} r=${r} fill=${jo}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,No=(e,t,n,r,i)=>C`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,Po=(e,t,n,r,i,a)=>C`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${No(e+n/2,t+n/2,n*.7,i,a)}`,Fo=C`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,Io=(e,t,n,r=0)=>C`<g fill="#ffd83d" stroke="#ffd83d">${O(e,t,n,Fo,r)}</g>`,Lo=C`${[0,60,120,180,240,300].map(e=>C`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,Ro=C`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${Po(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${Po(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${Po(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${Po(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${Po(48,39,20,`#ff6f61`,`#fff`,`9`)}${Po(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${Po(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${Po(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${Po(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  <g transform="translate(94 62) rotate(26)">
    <rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${jo}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>
  </g>`,zo=C`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${O(97,16,.22,Fo,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${O(97,16,.1,Fo,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${Mo(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,Bo=(e,t,n,r,i=0)=>O(t,n,r/50,Co[e]?.forma??C``,i),Vo=C`${Bo(5,24,70,15,10)}${Bo(4,93,63,22,12)}${Bo(9,57,55,33,-10)}
  ${Bo(2,94,27,12,20)}${Bo(1,25,41,9)}${Bo(0,76,84,8)}`,Ho=C`<g transform="rotate(-7 60 50)">
    ${Po(6,16,25,`#fff`,`#3d2c00`,`S`)}${Po(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${Po(62,16,25,`#fff`,`#3d2c00`,`L`)}${Po(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${Po(6,44,25,`#fff`,`#b98b00`,`R`)}${Po(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${Po(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${No(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,Uo=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?C`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:C`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,Wo=C`${Uo(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${Uo(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${Uo(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,Go=C`${O(20,78,.7,Yi)}${O(95,25,.75,Ji(!0),6)}
  ${O(87,64,1.45,Ji(!1))}${O(45,58,1.75,Xi,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,Ko=(e,t,n,r,i=0)=>O(t,n,r,Qi[e]?.forma??C``,i),qo=C`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${Ko(4,34,56,.4,-8)}${Ko(5,86,57,.4,8)}${Ko(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>C`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,Jo=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,Yo=C`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,Xo=C`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>C`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,Zo=C`${Jo(28,56,-10,Yo)}${Jo(92,56,10,Xo)}
  ${Jo(60,44,0,O(0,0,.38,Lo))}`,Qo=C`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${Mo(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${jo} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,$o=C`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${Mo(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${jo}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${jo} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,es=C`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${jo} stroke-width="3.5" stroke-linecap="round"></path>`,ts=C`${O(90,62,.95,$o,7)}${O(40,58,1.12,Qo,-5)}
  ${O(93,19,.62,es,16)}`,ns=(e,t,n,r,i=`#fff`)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,rs=(e,t,n)=>C`${No(-13,-20,14,t,n)}<g fill=${t}>${O(-13,-5,.28,mo[e]?.forma??C``)}</g>`,is=C`${ns(34,56,-20,rs(3,jo,`J`))}
  ${ns(54,49,-5,rs(0,`#e02f3a`,`Q`))}
  ${ns(80,53,13,C`${No(-12,-20,15,jo,`A`)}
      <g fill=${jo}>${O(-15,-15,.34,mo[1].forma)}</g>`)}`,as=(e,t,n,r,i,a)=>C`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,os=C`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,ss=C`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${as(38,36,.8,`#3b3350`,`#1d172c`,C``)}${as(79,60,1.05,`#fffaf0`,`#d9bf8f`,os)}`,cs=C`${ns(30,54,-14,C`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${O(0,0,.24,Fo)}</g>`,`#7447d6`)}${ns(90,54,14,O(0,0,.42,Lo))}${ns(60,47,0,O(0,0,.42,Lo))}
  ${Io(60,8,.1)}${Io(106,12,.08,20)}${Io(14,14,.08,-14)}`,ls=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,us={sudoku:Ro,minas:zo,pomar:Vo,cacapalavras:Ho,tintas:Wo,caixas:Go,feira:qo,kobijong:Zo,bicharada:ts,paciencia:is,damas:ss,memoria:cs,cobrinha:C`<g fill="none" stroke-linecap="round">
    <path d=${ls} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${ls} stroke="#22a355" stroke-width="18"></path>
    <path d=${ls} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${jo}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${jo}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,toupeiras:C`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${O(60,45,1.02,Eo)}${O(60,80,1.05,Oo)}`,blocos:C`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:C`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,fliperama:C`${O(97,26,.34,co,20)}
  ${Io(18,22,.13,-14)}${Io(108,60,.09,12)}
  ${O(54,37,.66,so(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`},ds=e=>S`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${us[e]}
  </svg>`,fs=S`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${Fo}</g>
</svg>`,ps=(e,t)=>C`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,ms=S`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${Io(24,26,.2,-14)}${Io(74,14,.11,10)}
  ${O(113,30,.5,es,18)}
  ${Bo(9,34,78,26,-12)}
  ${O(117,88,.92,Qo,8)}
  ${C`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${ps(59,49)}${ps(89,49)}${ps(74,64)}${ps(59,79)}${ps(89,79)}
  </g>`}
  ${Bo(4,59,106,12,10)}
</svg>`,hs=class extends qn{constructor(e){if(super(e),this.it=w,e.type!==Gn.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===w||e==null)return this._t=void 0,this.it=e;if(e===Dn)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};hs.directiveName=`unsafeHTML`,hs.resultType=1;var gs=Kn(hs);function k(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function A(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function j(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var M=e=>k(e)??{};function _s(e,t,n){let r=M(e),i=r[t];return i!==void 0&&i<=n?!1:(A(e,{...r,[t]:n}),!0)}function vs(e,t,n){let r=M(e);return n<=(r[t]??0)?!1:(A(e,{...r,[t]:n}),!0)}var ys=(e,t)=>Math.floor(t()*e);function bs(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=ys(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var N=(e,t,n)=>`${e} ${e===1?t:n}`;function xs(){return document.documentElement.classList.contains(`kk-a11y-movimento`)?!0:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Ss=800,Cs=1e3/60,ws={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,Ts))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,Ts),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/Ss*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/Cs,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function Ts(){ws.medir()}function Es(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}function Ds(e={}){if(xs())return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:Es()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return ws.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var Os=600,ks=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function As(){Ds()}var js=e=>{Ds({origem:e,quantidade:14,duracao:120,velocidade:.6})};function Ms(...e){for(let t of e)t!==null&&(js(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),Os))}function Ns(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),Os)}}var Ps=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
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
`}),Fs={anotar:`pencil`,apagar:`eraser`,bandeira:`flag`,desfazer:`arrow-back-up`,dica:`bulb`,embaralhar:`arrows-shuffle`,pausar:`player-pause`,continuar:`player-play`,recomecar:`refresh`,subir:`stack-push`,voltar:`chevron-left`};function Is(e){let t=Fs[e],n=Object.entries(Ps).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?w:S`<span class="jg__icone" aria-hidden="true">${gs(n)}</span>`}var Ls=(e,t)=>S`<a class="jg__voltar" href=${e}>${Is(`voltar`)}${t}</a>`;function Rs(e,t,n=w,r=w){return S`<header class="jg__topo">
    ${Ls(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function zs(e){return S`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${Ls(`#/home`,`Jogos`)} ${ds(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?S`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${Is(`continuar`)}${e.continuar.texto}</a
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
  </main>`}var Bs=(e,t,n,r)=>S`<label
    ><input
      type="checkbox"
      name=${e}
      .checked=${n}
      @change=${e=>r(e.target.checked)}
    />
    ${t}</label
  >`;function P(e,t,n,r={}){return S`<button
    type="button"
    class="jg__botao"
    data-acao=${e}
    ?disabled=${r.desligado??!1}
    aria-pressed=${r.ligado??w}
    @click=${n}
  >
    ${Is(r.icone??e)}${t}
  </button>`}function F(e,t,n,r){return S`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
  </section>`}var Vs=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),Hs=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],Us=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],Ws=Hs.map(([e,t],n)=>({nome:t,cor:Us[n%Us.length]??Us[0],svg:Object.entries(Vs).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),Gs=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:Ws.find(t=>t.nome===e)?.svg??``})),Ks=`jogos_bicharada_partida`,qs=`jogos_bicharada_opcoes`,Js=`jogos_bicharada_recordes`,Ys={jogadores:1,mostrarLugares:!1},Xs=()=>k(Ks),Zs=e=>A(Ks,e),Qs=()=>({...Ys,...k(qs)}),$s=e=>A(qs,e),ec=()=>k(Js)??{};function tc(e,t){let n=ec();return(n[e]??0)>=t?!1:(A(Js,{...n,[e]:t}),!0)}var nc={facil:6,medio:8,dificil:10};function rc(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var ic=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function ac(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of ic[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var oc=e=>e*(e+1)/2,sc=e=>e.monte.length===0;function cc(e){let t=e.monte[0];return t===void 0?null:rc(t,e.giro)}function lc(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(ac(e.mesa,t,rc(n,i))>0)return i}return null}var uc=e=>e.mesa.some((t,n)=>lc(e,n)!==null);function dc(e){e.giro=(e.giro+1)%4}function fc(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function pc(e,t){let n=e.monte[0],r=cc(e);if(n===void 0||r===null)return!1;let i=ac(e.mesa,t,r);if(i===0)return!1;let a=oc(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,fc(e),!0}function mc(e){let t=e.monte[0];return t===void 0||uc(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),fc(e),!0)}function hc(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function gc(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=ac(e.mesa,r,rc(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function _c(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}function vc(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function yc(e,t,n){let r=nc[e],i=vc(r,n),a=Array.from({length:24},()=>vc(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var bc=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],xc=e=>bc.find(([t])=>t===e)?.[1]??e,Sc=e=>`Jogador ${e+1}`,Cc=e=>N(e,`ponto`,`pontos`),wc=null,Tc=!1;function Ec(){wc=null,Tc=!1}function Dc(e,t,n){Zs(yc(e,t,Math.random)),Ec(),y(`bicharada/jogar`),n()}function Oc(e,t,n){sc(e)||(wc=null,t(),sc(e)&&As(),sc(e)&&e.pontos.length===1&&e.ajudas===0&&(Tc=tc(e.nivel,e.pontos[0]??0)),Zs(e),n())}var kc=[`em cima`,`à direita`,`embaixo`,`à esquerda`],Ac=e=>e.map((e,t)=>`${Gs[e]?.nome??``} ${kc[t]??``}`).join(`, `);function jc(e){let t=e.map(e=>Gs[e]?.cor??``);return S`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>S`<i>${gs(Gs[e]?.svg??``)}</i>`)}</span
  >`}function Mc(e){let t=Qs(),n=Xs(),r=ec();return zs({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!sc(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${xc(n.nivel)}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{$s({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:bc.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>Dc(n,t.jogadores,e)}}),extra:S`<div class="jg__opcoes jg__largura">
      ${Bs(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{$s({...t,mostrarLugares:n}),e()})}
    </div>`})}function Nc(e){let t=e.pontos.length===1;return S`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>S`<li aria-current=${!t&&!sc(e)&&r===e.vez?`true`:w}>
          ${t?w:S`<small>${Sc(r)}</small>`}
          <strong>${t?Cc(n):n}</strong>
        </li>`)}
  </ol>`}function Pc(e,t,n){let r=e.historico.at(-1)?.casa;return S`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?lc(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return S`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:Ac(i)}`}
        data-i=${a}
        data-lugar=${s??w}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===wc}
        @click=${()=>{o!==null&&(o===e.giro?Oc(e,()=>pc(e,a),n):t&&Oc(e,()=>{e.giro=o},n))}}
      >
        ${i===null?w:jc(i)}
      </button>`})}
  </div>`}function Fc(e,t,n){return S`<div class="bc__mao jg__largura">
      ${P(`desfazer`,`Desfazer`,()=>Oc(e,()=>hc(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${Ac(t)}`}
        @click=${()=>Oc(e,()=>dc(e),n)}
      >
        ${jc(t)}
      </button>
      ${uc(e)?P(`dica`,`Dica`,()=>Oc(e,()=>{wc=gc(e)},n)):S`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>Oc(e,()=>mc(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function Ic(e){if(e.pontos.length===1)return`Você fez ${Cc(e.pontos[0]??0)}${Tc?`, o seu recorde`:``}.`;let t=_c(e),n=t.map(Sc).join(` e `),r=Cc(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function Lc(e,t){let n=cc(e);return S`<main class="jg bc" data-jogo="bicharada">
    ${Rs(`#/bicharada`,`Menu`,xc(e.nivel),N(e.monte.length,`carta`,`cartas`))}
    ${Nc(e)} ${Pc(e,Qs().mostrarLugares,t)}
    ${n===null?F(`Acabaram as cartas!`,Ic(e),`Jogar outra`,()=>Dc(e.nivel,e.pontos.length,t)):Fc(e,n,t)}
  </main>`}function Rc(e,t){let n=e===`jogar`?Xs():null;return n===null?Mc(t):Lc(n,t)}var zc=500;function Bc(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>zc?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var Vc=`jogos_blocos_recordes`,Hc=1.8,Uc=3.2,Wc=12.5,Gc=5.5,Kc=8,qc=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],Jc=e=>e.larga>0?30:19,Yc=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),Xc=e=>qc[e%qc.length].flatMap(e=>Array.from({length:Kc},(t,n)=>Number(e[n])||0)),Zc=e=>({x:e,y:126.2,vx:0,vy:0});function Qc(e){e.bolas=[Zc(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}function $c(){let e={fase:0,blocos:Xc(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return Qc(e),e}var el=e=>e.vidas<=0;function tl(e,t){let n=Jc(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function nl(e,t){let n=e.bolas[0];if(!e.pronta||!n||el(e))return;let r=(t()-.5)*.9;n.vx=Yc(e)*Math.sin(r),n.vy=-Yc(e)*Math.cos(r),e.pronta=!1}function rl(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%Kc*Wc,a=14+Math.floor(r/Kc)*Gc,o=t.x-Math.min(i+Wc,Math.max(i,t.x)),s=t.y-Math.min(a+Gc,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+Wc/2,y:a})}return}}}function il(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function al(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=Yc(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(Hc,t.x)),t.y=Math.max(Hc,t.y);let s=Jc(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=Yc(e)*Math.sin(n),t.vy=-Yc(e)*Math.cos(n),t.y=126.2}rl(e,t,r)}function ol(e,t,n){for(let r=t;r>0&&!e.pronta&&!el(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)al(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-Hc<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=Jc(e)/2+3;return r&&il(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=Xc(e.fase),Qc(e)):e.bolas.length===0&&(--e.vidas,Qc(e))}}var sl={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},I=null,cl=null;function ll(){cl?.parar(),cl=null,I=null}function ul(e){cl?.parar(),I={jogo:$c(),parada:!1,recorde:!1},cl=Bc(t=>{let n=I;if(n===null||n.parada||n.jogo.pronta||el(n.jogo))return;let{fase:r}=n.jogo;ol(n.jogo,t,Math.random),el(n.jogo)&&(n.recorde=vs(Vc,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&As(),e()},()=>{I!==null&&(I.parada=!0),e()}),e()}function dl(e,t){I===null||I.parada||(tl(I.jogo,e),t())}function fl(e){I!==null&&(I.parada=!1,nl(I.jogo,Math.random),e())}function pl(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}function ml(e){let t=M(Vc).jogo;return zs({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{ll(),y(`blocos/jogar`),e()}}]})}var hl=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`];function gl(e){I===null&&ul(e);let t=I,n=t.jogo,r=Jc(n)/2;return S`<main class="jg qb" data-jogo="blocos">
    ${Rs(`#/blocos`,`Menu`,`${n.pontos} pontos`,N(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>dl(pl(t),e)}
      @pointermove=${t=>dl(pl(t),e)}
      @pointerup=${()=>fl(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:C`<rect class="qb__bloco" data-toques=${e}
              fill=${hl[Math.floor(t/8)%hl.length]}
              x=${t%8*Wc+.5}
              y=${14+Math.floor(t/8)*Gc+.5}
              width=${Wc-1} height=${Gc-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>C`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${sl[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${Uc}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>C`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${Hc}></circle>`)}
    </svg>
    ${el(n)?F(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>ul(e)):S`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${P(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}var _l={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?gl(t):ml(t),esquecer:ll,tecla:(e,t)=>{if(e===` `)fl(t);else if(e===`ArrowLeft`&&I)dl(I.jogo.raquete-7,t);else if(e===`ArrowRight`&&I)dl(I.jogo.raquete+7,t);else return!1;return!0}},vl={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function yl(e,t,n,r){let[i,a]=vl[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var bl={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},xl=e=>bl[e.toLowerCase()]??null,Sl=24;function Cl(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<Sl||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}var wl=`jogos_cacapalavras_partida`,Tl=`jogos_cacapalavras_tempos`,El=`jogos_cacapalavras_tema`,Dl=()=>k(wl),Ol=e=>A(wl,e),kl=()=>k(El),Al=e=>A(El,e),jl=/[̀-ͯ]/g;function Ml(e){return e.normalize(`NFD`).replace(jl,``)}var Nl=[1,0],Pl=[0,1],Fl=[Nl,Pl,[1,1],[1,-1]],Il=[...Fl,...Fl.map(([e,t])=>[-e,-t])],Ll={facil:{lado:8,palavras:6,passos:[Nl,Pl]},medio:{lado:10,palavras:9,passos:Fl},dificil:{lado:12,palavras:12,passos:Il}},Rl=e=>Ml(e).toUpperCase();function zl(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function Bl(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of Il)for(let n=1;n<r;n+=1){let c=zl(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}function Vl(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of Il)zl(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function Hl(e,t,n,r){for(let[i,a]of Il)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&zl(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var Ul=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,Wl=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function Gl(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[ys(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=zl(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[ys(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function Kl(e,t,n,r){let i=[];for(let a of bs(e.palavras,r)){if(i.length===t)break;let e=Rl(a),r=i.map(Rl).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}function ql(e,t,n){let{lado:r,palavras:i,passos:a}=Ll[e];for(;;){let o=Kl(t,i,r,n),s=o.map(Rl),c=Gl(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...Wl];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=bs([...Ul],n).find(t=>(l[e]=t,!d.some(t=>Hl(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>Vl(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}var Jl=e=>e.palavras.every(e=>e.achada);function Yl(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}var Xl=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),Zl=[Xl(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),Xl(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),Xl(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),Xl(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),Xl(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),Xl(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),Xl(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),Xl(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),Xl(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),Xl(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),Xl(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),Xl(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],Ql={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},$l=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],L=null,eu=null,tu=!1,nu=0;function ru(){L=null,eu=null,tu=!1,nu=0}var iu=e=>Zl.find(t=>t.id===e);function au(e,t){Ol(ql(e,iu(kl())??Zl[ys(Zl.length,Math.random)],Math.random)),ru(),y(`cacapalavras/jogar`),t()}function ou(e,t,n){L=null,Yl(e,t,n)!==null&&(Jl(e)&&(e.dicas===0&&(tu=_s(Tl,e.nivel,e.segundos)),As()),Ol(e))}function su(e,t,n){n===null?L={de:t,ate:t,dedo:!1}:n===t?L=null:ou(e,n,t)}function cu(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function lu(e,t,n){if(Jl(e)||t.button!==0)return;let{lado:r}=Ll[e.nivel],[i,a]=cu(t,r);t.currentTarget.setPointerCapture(t.pointerId),eu=L===null?null:L.de;let o=a*r+i;nu=o,L={de:o,ate:o,dedo:!0},n()}function uu(e,t,n){if(!L?.dedo)return;let{lado:r}=Ll[e.nivel],i=Bl(L.de,...cu(t,r),r);i!==L.ate&&(eu=null,L.ate=i,n())}function du(e,t){if(!L?.dedo)return;let{de:n,ate:r}=L;n===r?su(e,n,eu):ou(e,n,r),eu=null,t()}function fu(e){let t=Dl(),n=M(Tl),r=iu(kl())?.id??null;return zs({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!Jl(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${iu(t.tema)?.nome??``}, ${Ql[t.nivel][0]}`}:null,escolhas:Object.keys(Ll).map(t=>{let r=n[t];return{id:t,nome:Ql[t][0],detalhe:r===void 0?Ql[t][1]:j(r),escolher:()=>au(t,e)}}),extra:S`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...Zl].map(t=>S`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{Al(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}function pu(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return C`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var mu=e=>[e.casas[0],e.casas.at(-1)];function hu(e,t){let{lado:n}=Ll[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return S`<main class="jg cp" data-jogo="cacapalavras">
    ${Rs(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,j(e.segundos))}
    <h1 class="cp__tema">${iu(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>lu(e,n,t)}
      @pointermove=${n=>uu(e,n,t)}
      @pointerup=${()=>du(e,t)}
      @pointercancel=${()=>{L=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?pu(...mu(e),n,$l[t%$l.length]):w)}
        ${L===null?w:pu(L.de,L.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>S`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===nu?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||Jl(e)||(su(e,a,L?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>S`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${$l[t%$l.length]}`}
          >
            ${e.nome}${e.achada?S`<span class="cp__oculto">, achada</span>`:w}
          </li>`)}
    </ul>
    ${Jl(e)?F(`Achou todas!`,`Em ${j(e.segundos)}${tu?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>au(e.nivel,t)):S`<div class="jg__acoes jg__largura">
            ${P(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==L?.de)??r[0];if(n===void 0)return;let i=n.casas[0];L={de:i,ate:i,dedo:!1},nu=i,e.dicas+=1,Ol(e),t()})}
          </div>`}
  </main>`}var gu={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?Dl():null;return n===null?fu(t):hu(n,t)},esquecer:ru,bater:()=>{let e=Dl();return e===null||Jl(e)?!1:(e.segundos+=1,Ol(e),!0)},tecla:(e,t)=>{let n=Dl(),r=e.startsWith(`Arrow`)?xl(e):null;if(n===null||r===null)return!1;let{lado:i}=Ll[n.nivel],a=yl(nu,r,i,i);return a!==null&&(nu=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},_u=`jogos_caixas_partida`,vu=`jogos_caixas_tempos`,yu=()=>k(_u),bu=e=>A(_u,e),xu={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},Su=[`cima`,`direita`,`baixo`,`esquerda`],Cu=e=>(e+2)%4,wu=e=>e.caixas.every(t=>e.alvos.includes(t)),Tu=(e,t)=>t!==null&&!e.paredes.includes(t);function Eu(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of Su){let a=yl(i,t,e.largura,e.altura);!Tu(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function Du(e,t){let n=Eu(e,t);return n!==null&&(e.gente=t),n}function Ou(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=yl(r,Su[Cu(Su.indexOf(n))],e.largura,e.altura),a=yl(r,n,e.largura,e.altura);if(!Tu(e,i)||!Tu(e,a)||e.caixas.includes(a))return null;let o=Eu(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function ku(e,t){let n=yl(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?Ou(e,[r,t]):Du(e,n)}function Au(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function ju(e){let t=e.feitas.slice(0,-1);Au(e);for(let n of t)Ou(e,n)}var Mu=64;function Nu(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>Tu(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>Su.map(r=>n.get(yl(t,r,e.largura,e.altura)??-1)??-1))}}function Pu({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var Fu=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*Mu+t,0)*Mu+t;function Iu(e,t){let n=[],r=Math.floor(e/Mu);for(let e=0;e<t;e+=1)n.unshift(r%Mu),r=Math.floor(r/Mu);return{caixas:n,pedaco:e%Mu}}var Lu=(e,t,n)=>(e*Mu+t)*4+n,Ru=e=>Math.floor(e/256),zu=e=>Math.floor(e/4)%Mu;function Bu(e,t=1/0){let n=Nu(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=Fu(u,Pu(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=Ru(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=Iu(e,r);i.fill(0);for(let e of d)i[e]=1;Pu(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=Fu(d.map(t=>t===e?r:t),Pu(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,Lu(u,r,Cu(t))),l.push(p))}}return c}function Vu(e,t){let n=Nu(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(Fu(i,Pu(n,r,a,o,[])));return s===void 0||Ru(s)===0?null:[i.indexOf(zu(s)),Su[s%4]]}function Hu(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return Pu(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}function Uu(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=ys(i,t);a.add(e);let o=yl(e,Su[ys(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=Nu(o);if(!Hu(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[ys(s.casas.length,t)]);return{...o,alvos:[...c]}}var Wu=40,Gu=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function Ku(e,t){let n=0,r=null;for(let i=Vu(e,t);i!==null;i=Vu(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,Ou(e,i);return Au(e),n}function qu(e,t){let n=xu[e];for(;;){let r=Uu(n,t);if(r===null)continue;let{casas:i}=Nu(r),a=Bu(r,n.ate),o=[...a].filter(([,e])=>Ru(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<Wu&&o.length>0;l+=1){let[l,u]=o[ys(o.length,t)],{caixas:d,pedaco:f}=Iu(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=Gu(e,r,p,Ru(u)),ee=Ku(m,a);ee<=c||(s=m,c=ee)}if(s!==null)return s}}var Ju={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Yu=40,Xu=12,Zu=55,Qu=.6,$u={direita:0,baixo:90,esquerda:180,cima:270},ed=null,td=null,nd=null,rd=``,id=!1;function ad(){ed=null,td=null,nd=null,rd=``,id=!1}function od(e,t){bu(qu(e,Math.random)),ad(),y(`caixas/jogar`),t()}var sd=(e,t)=>`translate(${(t%e.largura+.5)*Yu}px, ${(Math.floor(t/e.largura)+.5)*Yu}px)`;function cd(e,t,n,r){if(ks()||n.length===0)return;let i=Math.min(n.length*Zu,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:sd(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}function ld(e,t,n){if(wu(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(rd=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(td=null),wu(e)&&(e.dicas===0&&(id=_s(vu,e.nivel,e.segundos)),As()),bu(e),cd(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function ud(e,t,n){t(e),td=null,rd=``,bu(e),n()}function dd(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*Yu+24)/n.width;return[((t.clientX-n.left)*r-Xu)/Yu,((t.clientY-n.top)*r-Xu)/Yu]}var fd=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t);function pd(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=dd(e,t),i=fd(e,n,r);ed={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}function md(e,t,n){if(ed===null||!t.isPrimary)return;let[r,i]=dd(e,t),a=r-ed.x,o=i-ed.y;if(Math.max(Math.abs(a),Math.abs(o))<Qu)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=ed,u=Math.sign(s?a:o);ed={x:s?ed.x+u:r,y:s?i:ed.y+u,caixa:l,andou:!0},l<0?ld(e,e=>ku(e,c),n):!ld(e,e=>Ou(e,[l,c]),n)&&!wu(e)&&(rd=`Não dá para empurrar esta caixa para esse lado.`)}function hd(e,t,n){let r=ed;if(ed=null,r===null||r.andou||wu(e))return;if(r.caixa>=0){let t=td;t?.[0]===r.caixa?ld(e,e=>Ou(e,t),n):(rd=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=fd(e,...dd(e,t));i===null||e.paredes.includes(i)||ld(e,e=>Du(e,i),n)||(rd=`O castor não chega lá: há caixa no caminho.`)}function gd(e,t){nd??=Bu(e),td=Vu(e,nd),rd=td===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,bu(e),t()}function _d(e){let t=yu(),n=M(vu);return zs({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!wu(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${Ju[t.nivel]}`}:null,escolhas:Object.keys(xu).map(t=>{let r=n[t];return{id:t,nome:Ju[t],detalhe:r===void 0?`${xu[t].caixas} caixas`:j(r),escolher:()=>od(t,e)}})})}function vd(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*Yu,i=Math.floor(n/e.largura)*Yu;return e.paredes.includes(n)?C`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:C`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}function yd(e,t){let n=e.largura*Yu+24,r=e.altura*Yu+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=N(e.feitas.length,`empurrão`,`empurrões`);return S`<main class="jg ec" data-jogo="caixas">
    ${Rs(`#/caixas`,`Menu`,a,j(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>pd(e,t)}
      @pointermove=${n=>md(e,n,t)}
      @pointerup=${n=>hd(e,n,t)}
      @pointercancel=${()=>{ed=null}}
    >
      ${vd(e)}
      ${e.alvos.map(t=>C`<g style=${`transform:${sd(e,t)}`}>${Yi}</g>`)}
      ${e.caixas.map((t,n)=>C`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${td?.[0]===n}
            style=${`transform:${sd(e,t)}`}>${Ji(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${sd(e,e.gente)}`}>${Xi}</g>
      ${td===null?w:C`<g class="ec__seta" style=${`transform:${sd(e,e.caixas[td[0]])}`}>
              <g transform=${`rotate(${$u[td[1]]}) translate(22 0)`}>${Zi}</g></g>`}
    </svg>
    ${wu(e)?F(`Tudo no lugar!`,`Em ${j(e.segundos)}${id?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>od(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${rd}</p>
            <div class="jg__acoes jg__largura">
              ${P(`desfazer`,`Desfazer`,()=>ud(e,ju,t),{desligado:e.feitas.length===0})}
              ${P(`dica`,`Dica`,()=>gd(e,t))}
              ${P(`recomecar`,`Recomeçar`,()=>ud(e,Au,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var bd={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?yu():null;return n===null?_d(t):yd(n,t)},esquecer:ad,bater:()=>{let e=yu();return e===null||wu(e)?!1:(e.segundos+=1,bu(e),!0)},tecla:(e,t)=>{let n=yu(),r=xl(e);return n===null||r===null?!1:(ld(n,e=>ku(e,r),t),!0)}},xd=`jogos_cobrinha_recordes`,Sd={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function Cd(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[ys(n.length,t)]??-1}function wd(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:Cd(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}function Td(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==Sd[n]&&e.fila.push(t)}function Ed(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=yl(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),(i||e.estrela.passos<=0)&&(e.estrela=null)),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=Cd(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:Cd(n,t),passos:40})}}var Dd=(e,t)=>Math.max(e*.55,e-t*3),Od={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},kd=`normal`,Ad=null,jd=null;function Md(){jd?.parar(),jd=null,Ad=null}function Nd(e){jd?.parar(),Ad={jogo:wd(Math.random),parada:!0,sobra:0,recorde:!1},jd=Bc(t=>{let n=Ad;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=Dd(Od[kd][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,Ed(n.jogo,Math.random),n.jogo.morta&&(n.recorde=vs(xd,kd,n.jogo.pontos)),n.recorde&&As(),e())},()=>{Ad!==null&&(Ad.parada=!0),e()}),e()}function Pd(e,t){kd=e,Md(),y(`cobrinha/jogar`),t()}function Fd(e,t){Ad===null||Ad.jogo.morta||(Ad.parada=!1,Td(Ad.jogo,e),t())}function Id(e){let t=M(xd);return zs({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(Od).map(n=>{let r=t[n];return{id:n,nome:Od[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>Pd(n,e)}})})}var Ld=e=>[e%15+.5,Math.floor(e/15)+.5],Rd=(e,t)=>C`<g transform=${`translate(${Ld(e).join(` `)})`}>${t}</g>`,zd=C`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,Bd=C`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,Vd={direita:0,baixo:90,esquerda:180,cima:270};function Hd(e,t){return C`<polyline class="cb__corpo" points=${e.map(e=>Ld(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:C`<circle class="cb__mancha" cx=${Ld(e)[0]} cy=${Ld(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${Ld(e[0]).join(` `)}) rotate(${Vd[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>C`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}function Ud(e){Ad===null&&Nd(e);let t=Ad,n=t.jogo,r=Cl(t=>Fd(t,e));return S`<main class="jg cb" data-jogo="cobrinha">
    ${Rs(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,Od[kd][0])}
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
      ${Rd(n.comida,zd)} ${n.estrela===null?``:Rd(n.estrela.casa,Bd)}
      ${Hd(n.corpo,n.direcao)}
    </svg>
    ${n.morta?F(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>Nd(e)):S`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${P(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var Wd={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?Ud(t):Id(t),esquecer:Md,tecla:(e,t)=>{let n=xl(e);return n!==null&&(Fd(n,t),!0)}},Gd=`jogos_damas_partida`,Kd=`jogos_damas_vitorias`,qd=()=>k(Gd),Jd=e=>A(Gd,e),Yd=e=>(Math.floor(e/8)+e)%2==1,Xd=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),Zd=e=>Math.sign(e);function Qd(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of Xd[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&Zd(e[d])===-Zd(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];Qd(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function $d(e,t){let n=[];for(let r=0;r<64;r+=1)Zd(e[r])===t&&Qd(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(Zd(i)!==t)continue;let a=Math.abs(i)===2;Xd[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function ef(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?Zd(r)*2:r,n}var tf=e=>({modo:e,casas:Array.from({length:64},(e,t)=>Yd(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),nf=`Pp.bB`,rf=e=>e.map(e=>nf[e+2]).join(``),af=e=>[...e].map(e=>nf.indexOf(e)-2);function of(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:rf(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=ef(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=rf(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;$d(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}function sf(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=af(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}var cf=-1e5;function lf(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=Zd(r)*(320+o);else{let e=r>0?7-i:i;n+=Zd(r)*(100+e*3+o+(e===0?10:0))}}return n*t}var uf=e=>e===1?-1:1;function df(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=$d(e,t);if(o.length===0)return cf-n;if(n<=0&&o[0]?.tomadas.length===0)return lf(e,t);let s=-1/0;for(let c of o){let o=-df(ef(e,c),uf(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function ff(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-df(ef(e,s),uf(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var pf=1/3,mf=25e3,hf=14;function gf(e,t,n,r){let i=$d(e,t);if(i.length<2)return i[0]??null;let a=ys(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<pf)return o[0]??null;let s={nos:0,teto:mf};if(n!==`dificil`)return ff(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=hf;n+=1){let r=ff(e,t,o,n,s);if(r===null)break;c=r}return c}var _f={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},vf=600,R=[],yf;function bf(){R=[],clearTimeout(yf),yf=void 0}function xf(e,t){Jd(tf(e)),bf(),y(`damas/jogar`),t()}var Sf=e=>e.modo!==`dupla`&&e.vez!==1;function Cf(e,t,n){if(R=[],Ns(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),of(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=M(Kd);A(Kd,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&As(),Jd(e),n()}function wf(e,t){e.estado===`jogando`&&Sf(e)&&yf===void 0&&(yf=setTimeout(()=>{if(yf=void 0,e.modo===`dupla`)return;let n=gf(e.casas,e.vez,e.modo,Math.random);n!==null&&Cf(e,n,t)},vf))}var Tf=e=>e.filter(e=>e.de===R[0]&&R.slice(1).every((t,n)=>e.caminho[n]===t));function Ef(e,t,n){if(e.estado!==`jogando`||Sf(e))return;let r=$d(e.casas,e.vez),i=R.length-1,a=i<0?[]:Tf(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===R.length){Cf(e,o,n);return}R=[...R,t]}else R=r.some(e=>e.de===t)?R.length===1&&R[0]===t?[]:[t]:[];n()}function Df(e){let t=qd(),n=M(Kd);return zs({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${_f[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(_f).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:N(r,`vitória`,`vitórias`);return{id:t,nome:_f[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>xf(t,e)}})})}var Of=S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,kf=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,Af=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`;function jf(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return S`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?Of:w}</span
  >`}function Mf(e,t){if(Sf(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return R.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}function Nf(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${_f[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return F(n,r,`Jogar outra`,()=>xf(e.modo,t))}function Pf(e,t){wf(e,t);let n=e.estado===`jogando`,r=n&&!Sf(e)?$d(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(R.length===0?[]:Tf(r).map(e=>e.caminho[R.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return S`<main class="jg dm" data-jogo="damas">
    ${Rs(`#/damas`,`Menu`,_f[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!Yd(r))return S`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:kf(n);return S`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${Af(r)}: ${s}`}
          aria-pressed=${R[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&R.length===0}
          ?data-alvo=${o}
          ?data-trilha=${R.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>Ef(e,r,t)}
        >
          ${n===0?w:jf(e,r)}
        </button>`})}
    </div>
    ${n?S`<p class="jg__aviso jg__largura" role="status">
            ${Mf(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:Nf(e,t)}
    <div class="jg__acoes jg__largura">
      ${P(`desfazer`,`Desfazer`,()=>{bf(),sf(e),Jd(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}var Ff={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?qd():null;return n===null?Df(t):Pf(n,t)},esquecer:bf},If={},Lf=Kn(class extends qn{constructor(){super(...arguments),this.ot=If}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return Dn}else if(this.ot===t)return Dn;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),Rf=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},zf=Kn(class extends qn{constructor(e){if(super(e),e.type!==Gn.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=tr(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=Qn(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=Qn(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=Qn(i[d],a[m]),Zn(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=Qn(i[f],a[p]),Zn(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=Rf(o,p,m),u=Rf(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=Zn(e,i[d]);Qn(t,a[p]),c[p]=t}else c[p]=Qn(n,a[p]),Zn(e,i[d],n),i[t]=null;p++}else nr(i[f]),f--}else nr(i[d]),d++;for(;p<=m;){let t=Zn(e,c[m+1]);Qn(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&nr(e)}return this.ut=o,er(e,c),Dn}}),Bf=`jogos_feira_partida`,Vf=`jogos_feira_sobras`,Hf=()=>k(Bf),Uf=e=>A(Bf,e),Wf=56,Gf={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},Kf=new Set,qf=e=>e.pedidos.map(e=>e.faltam),Jf=-1,Yf=e=>e.pedidos.every(e=>e.faltam===0),Xf=e=>Yf(e)||e.trocas===0,Zf=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function Qf(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===Jf?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function $f(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function ep(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<Wf;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function tp(e,t){let n=new Set,r=new Map,i=Qf(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:Jf,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return ep(e,n),{saem:n,nascem:r}}function np(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=tp(e,[t,n]);return r.saem.size===0?null:r}return ep(e,a),{saem:a,nascem:new Map}}var rp=(e,t,n)=>Zf(t,n)&&np($f(e,t,n),t,n)!==null;function ip(e){let t=[];for(let n=0;n<Wf;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<Wf&&rp(e,n,r)&&t.push([n,r]);return t}function ap(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:ys(t,n)};while(op(r));if(Qf(r).length===0&&ip(r).length>0)return r}}function op(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function sp(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<Wf;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:ys(Gf[e.nivel].produtos,i)}:s[t-c]}return a}function cp(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=Gf[e],o=Array.from({length:Wf},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(ys(n,t));return{nivel:e,banca:ap(o,n,t),proxima:Wf,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}function lp(e,t,n,r){if(Xf(e)||!Zf(t,n))return null;let i=$f(e.banca,t,n),a=np(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:qf(e)}),i=sp(e,i,a,r),a=tp(i,[])}return o.push({banca:i,somem:Kf,faltam:qf(e)}),ip(i).length===0&&(i=ap(i,Gf[e.nivel].produtos,r),o.push({banca:i,somem:Kf,faltam:qf(e)})),e.banca=i,o}function up(e){let t=null,n=-1;for(let[r,i]of ip(e.banca)){let a=$f(e.banca,r,i),{saem:o,nascem:s}=np(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}var dp={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},fp=260,pp=200,mp=.45,hp=.5,gp=null,_p=null,vp=0,yp=null,bp=null,xp=null,Sp=null,Cp=``,wp=!1;function Tp(){clearTimeout(vp),gp=null,_p=null,yp=null,bp=null,xp=null,Sp=null,Cp=``,wp=!1}function Ep(e,t){Uf(cp(e,Math.random)),Tp(),y(`feira/jogar`),t()}var Dp=e=>new Set(e.map(e=>e.id));function Op(e,t,n,r){let[i,...a]=e;i===void 0?(gp=null,n(),r()):(gp={banca:i.banca,somem:new Set,faltam:t},r(),vp=window.setTimeout(()=>{_p=Dp(i.banca),i.somem.size===0?Op(a,i.faltam,n,r):(gp=i,r(),vp=window.setTimeout(()=>Op(a,i.faltam,n,r),pp))},fp))}function kp(e,t,n){if(ks())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}function Ap(e,t,n,r){if(gp!==null||Xf(e))return;let i=qf(e);_p=Dp(e.banca);let a=lp(e,t,n,Math.random);if(bp=null,r(),a===null){Cp=`Essa troca não junta três iguais.`,kp(e,t,n);return}Sp=null,Cp=``,Uf(e),Yf(e)&&e.dicas===0&&(wp=vs(Vf,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{Yf(e)?As():o&&!Xf(e)&&(Cp=`Não havia mais troca: a banca foi misturada.`)};ks()?s():Op(a,i,s,r)}function jp(e,t,n){bp!==null&&Zf(bp,t)?Ap(e,bp,t,n):(bp=bp===t?null:t,Cp=``,n())}function Mp(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}function Np(e,t){if(t.button!==0||!t.isPrimary||gp!==null||Xf(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=Mp(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));xp=null,yp={casa:a*7+i,x:n,y:r}}function Pp(e,t,n){if(yp===null||!t.isPrimary)return;let[r,i]=Mp(t),a=r-yp.x,o=i-yp.y;if(Math.max(Math.abs(a),Math.abs(o))<mp)return;let{casa:s}=yp;yp=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*hp,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||Ap(e,s,f*7+d,n)}function Fp(e,t){let n=yp;yp=null,n!==null&&jp(e,n.casa,t)}function Ip(e,t){gp===null&&(Sp=up(e),bp=null,Cp=`Troque as duas que brilham.`,e.dicas+=1,Uf(e),t())}var Lp=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${ta(e)}</svg>`;function Rp(e){let t=Hf(),n=M(Vf);return zs({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!Xf(t)&&t.trocas<Gf[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${dp[t.nivel]}`}:null,escolhas:Object.keys(Gf).map(t=>{let r=n[t],{pedidos:i,trocas:a}=Gf[t];return{id:t,nome:dp[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>Ep(t,e)}}),extra:S`<ul class="fe__forcas jg__largura">
      <li>
        ${Lp({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${Lp({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}var zp=e=>e?.forca===`sacola`?`sacola`:`${Qi[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`;function Bp({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)_p===null||_p.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return zf(n,({peca:e})=>e.id,({peca:e,casa:n})=>S`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??w}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${bp===n}
        ?data-cursor=${xp===n}
        ?data-dica=${Sp?.includes(n)??!1}
        style=${`--queda:${_p?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${Lf([e.tipo,e.forca],()=>Lp(e))}</i
      >`)}function Vp(e,t){let n=gp??{banca:e.banca,somem:new Set,faltam:qf(e)},r=Xf(e)&&gp===null,i=bp??xp;return S`<main class="jg fe" data-jogo="feira">
    ${Rs(`#/feira`,`Menu`,N(e.trocas,`troca`,`trocas`),dp[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return S`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${Lp({tipo:e})}
          <span aria-label=${`${Qi[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${zp(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${bp===null?``:`, escolhida`}`}`}
      ?data-ocupada=${gp!==null}
      @pointerdown=${t=>Np(e,t)}
      @pointermove=${n=>Pp(e,n,t)}
      @pointerup=${()=>Fp(e,t)}
      @pointercancel=${()=>{yp=null}}
    >
      ${Bp(n)}
    </div>
    ${r?Yf(e)?F(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${N(e.trocas,`troca`,`trocas`)} de sobra`}${wp?`, o seu recorde`:``}.`,`Outro pedido`,()=>Ep(e.nivel,t)):F(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${Qi[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>Ep(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${Cp}</p>
            <div class="jg__acoes jg__largura">
              ${P(`dica`,`Dica`,()=>Ip(e,t),{desligado:gp!==null})}
            </div>`}
  </main>`}var Hp={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?Hf():null;return n===null?Rp(t):Vp(n,t)},esquecer:Tp,tecla:(e,t)=>{let n=Hf();if(n===null||gp!==null||Xf(n))return!1;if(e===`Enter`||e===` `)return xp===null||document.activeElement?.matches(`a, button`)?!1:(jp(n,xp,t),!0);let r=xl(e);if(r===null)return!1;let i=xp??31,a=xp===null?i:yl(i,r,7,8);return a===null||(xp=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),bp!==null&&Zf(bp,a)&&Ap(n,bp,a,t),t()),!0}},Up=`jogos_fliperama_recordes`,Wp=[`esquerda`,`direita`],Gp=1800,Kp=`normal`,z=null,qp=null,Jp=new Map;function Yp(){qp?.parar(),qp=null,z=null,Jp.clear()}var Xp=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function Zp(e,t){if(z===null||z.parada||za(z.partida))return;let n=z.partida;z.recado!==null&&(z.recado.falta-=e)<=0&&(z.recado=null);for(let t of io(n,e,Math.random))z.recado={texto:Xp(t,n),falta:Gp},t===`festa`&&As();za(n)&&(z.recado=null,z.recorde=vs(Up,n.ritmo,n.pontos),z.recorde&&As()),t()}function Qp(e){Yp(),z={partida:Ra(Kp),parada:!1,recorde:!1,recado:null},qp=Bc(t=>Zp(t,e),()=>{z!==null&&(z.parada=!0),Jp.clear(),em(),e()}),e()}function $p(e,t){Yp(),Kp=e,y(`fliperama/jogar`),t()}function em(){if(z===null)return;let e=new Set(Jp.values());for(let t of Wp)Ua(z.partida,t,e.has(t))}function tm(e,t){z===null||z.parada||za(z.partida)||(Jp.set(e,t),em(),Wa(z.partida))}function nm(e){Jp.delete(e)&&z!==null&&(em(),z.parada||Ka(z.partida))}function rm(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),tm(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}function im(e){let t=M(Up);return zs({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(ba).map(n=>{let r=t[n];return{id:n,nome:ba[n].nome,detalhe:`${ba[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${Gr(r)}`,escolher:()=>$p(n,e)}}),extra:S`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${fo}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${uo(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}var am=ya.map(e=>C`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),om=e=>Wp.map(t=>{let{eixo:n,ponta:r}=Ha(e,t);return C`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${sa.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),sm=(e,t)=>C`<circle class="fl__bola" cx=${e} cy=${t} r=${na}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`;function cm(e){let t=Va(e),n=aa.y+na+t*7;return C`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!za(e)?sm(aa.x,n-na):``}`}var lm=e=>C`
  ${pa.map(([t,n],r)=>C`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${fo}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${ma.map((t,n)=>C`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${ha.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${co}
  </g>
  <g transform=${`translate(${ga.x} ${ga.y})`}>${uo(e.acesa)}</g>
  ${da.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return C`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${fa-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${so(r,i)}</g>`})}`;function um(e){z===null&&Qp(e);let t=z,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!za(n)?`Segure e solte para lançar`:null);return S`<main class="jg fl" data-jogo="fliperama">
    ${Rs(`#/fliperama`,`Menu`,`${Gr(n.pontos)} pontos`,`Bola ${Ba(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${rm}
      @pointerup=${e=>nm(e.pointerId)}
      @pointercancel=${e=>nm(e.pointerId)}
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
          ${Lf([],()=>po)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${Lf([],()=>am)} ${lm(n)} ${cm(n)} ${om(n)}
          ${n.bolas.map(e=>sm(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${za(n)?w:S`<div class="fl__botoes">
              <span class="fl__botao" ?data-apertado=${n.palhetas.esquerda.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M15 5 L7 12 L15 19 Z"></path></svg
              ></span>
              <span @pointerdown=${e=>e.stopPropagation()}>
                ${P(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
              </span>
              <span class="fl__botao" ?data-apertado=${n.palhetas.direita.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M9 5 L17 12 L9 19 Z"></path></svg
              ></span>
            </div>`}
    </div>
    ${za(n)?F(`Acabaram as bolas`,`${Gr(n.pontos)} pontos na velocidade ${ba[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>Qp(e)):w}
  </main>`}var dm={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},fm={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?um(t):im(t),esquecer:Yp,tecla:e=>{let t=dm[e.toLowerCase()];return t!==void 0&&(Jp.has(e.toLowerCase())||tm(e.toLowerCase(),t),!0)},teclaSolta:e=>nm(e.toLowerCase())},pm=`jogos_kobijong_partida`,mm=`jogos_kobijong_opcoes`,hm=`jogos_kobijong_tempos`,gm={relogio:!0,marcarPresas:!0,fundo:`musgo`},_m=()=>k(pm),vm=e=>A(pm,e),ym=()=>({...gm,...k(mm)}),bm=e=>A(mm,e);function xm(e){return new Set(e.fora.flat())}function Sm(e){return e.faces.length-e.fora.length*2}function Cm(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function wm(e,t){return e.flatMap((n,r)=>Cm(e,t,r)?[r]:[])}function Tm(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function Em(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=wm(e,r);if(t.length<2)break;let a=[Tm(t,n),Tm(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function Dm(e,t){let n=Em(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(Tm(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function Om(e,t,n,r){let i=xm(t);return n!==r&&t.faces[n]===t.faces[r]&&Cm(e,i,n)&&Cm(e,i,r)}function km(e,t,n,r){return Om(e,t,n,r)?(t.fora.push([n,r]),!0):!1}function Am(e){e.fora.pop()}function jm(e,t){let n=new Map;for(let r of wm(e,xm(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function Mm(e,t,n){let r=xm(t),i=Em(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=Tm(a,n);t.faces[e]=i,t.faces[r]=i}return i}function Nm(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var Pm=Nm([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),Fm=Nm([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),Im=Nm([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),Lm=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:Pm},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:Fm},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:Im}];function Rm(e){let t=Lm.find(t=>t.id===e)??Lm[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var zm=.65,Bm=null,Vm=[],Hm=``,Um=!1;function Wm(){Bm=null,Vm=[],Hm=``,Um=!1}function Gm(){let e=_m();return e===null||Sm(e.mesa)===0?!1:(e.segundos+=1,vm(e),ym().relogio)}function Km(e,t){let{mesa:n}=Dm(Rm(e).posicoes,Math.random);vm({tabuleiro:e,mesa:n,segundos:0}),Wm(),y(`kobijong/jogar`),t()}var qm=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],Jm=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function Ym(e){let t=ym(),n=_m(),r=M(hm),i=n=>{bm({...t,...n}),e()};return zs({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&Sm(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${Rm(n.tabuleiro).nome}, ${Sm(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:Lm.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${j(n)}`,escolher:()=>Km(t.id,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${Jm.map(([e,n])=>Bs(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${qm.map(([e,n])=>S`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}function Xm(e,t){let{posicoes:n}=Rm(e.tabuleiro);Vm=[],Hm=``,Cm(n,xm(e.mesa),t)?Bm===t?Bm=null:Bm===null||!km(n,e.mesa,Bm,t)?Bm=t:(Ns(...[Bm,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),Bm=null,Sm(e.mesa)===0&&(Um=_s(hm,e.tabuleiro,e.segundos),As())):Hm=`Essa peça está presa.`}function Zm(e,t,n){let{posicoes:r}=Rm(e.tabuleiro),i=xm(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*zm,s=(Math.max(...r.map(e=>e.y))+2)*2+a*zm,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return S`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=Ws[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return w;let f=Cm(r,i,u),p=(a-l.z)*zm;return S`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${Bm===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${Vm.includes(u)}
        @click=${()=>{Xm(e,u),vm(e),n()}}
      >
        ${gs(d.svg)}
      </button>`})}
  </div>`}function Qm(e,t){let n=ym(),r=Rm(e.tabuleiro),i=Sm(e.mesa),a=i>0&&jm(r.posicoes,e.mesa)===null,o=n=>()=>{Bm=null,Vm=[],Hm=``,n(),vm(e),t()};return S`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${Rs(`#/kobijong`,`Menu`,r.nome,S`<span data-restam=${i}>${N(i,`peça`,`peças`)}</span>${n.relogio?S`<br />${j(e.segundos)}`:w}`)}
    ${i===0?F(`Mesa limpa!`,`Em ${j(e.segundos)}${Um?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>Km(e.tabuleiro,t)):S`${Zm(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:Hm}
            </p>
            <div class="jg__acoes jg__largura">
              ${P(`desfazer`,`Desfazer`,o(()=>Am(e.mesa)),{desligado:e.mesa.fora.length===0})}
              ${P(`dica`,`Dica`,o(()=>{Vm=jm(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${P(`embaralhar`,`Embaralhar`,o(()=>{Mm(r.posicoes,e.mesa,Math.random)===null&&(Hm=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}function $m(e,t){let n=e===`jogar`?_m():null;return n===null?Ym(t):Qm(n,t)}var eh=`jogos_memoria_partida`,th=`jogos_memoria_recordes`,nh=()=>k(eh),rh=e=>A(eh,e),ih={12:3,16:4,24:4};function ah(e,t,n){let r=bs(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:bs([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}var oh=e=>e.achadas.length===e.cartas.length;function sh(e){e.viradas.length===2&&(e.viradas=[])}function ch(e,t){if(sh(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var lh=1200,uh=!1,dh;function fh(){uh=!1,clearTimeout(dh)}function ph(e,t){rh(ah(e,Ws.length,Math.random)),fh(),y(`memoria/jogar`),t()}function mh(e,t,n){if(oh(e))return;clearTimeout(dh);let r=e.achadas.length;ch(e,t),oh(e)&&(uh=_s(th,e.tamanho,e.jogadas)),rh(e),e.viradas.length===2&&(dh=setTimeout(()=>{sh(e),rh(e),n()},lh)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{Ms(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),oh(e)&&As()})}function hh(e){let t=nh(),n=M(th);return zs({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!oh(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(ih).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${N(r,`jogada`,`jogadas`)}`,escolher:()=>ph(t,e)}})})}function gh(e,t){let n=ih[e.tamanho],r=e.cartas.length/n;return S`<main class="jg mm" data-jogo="memoria">
    ${Rs(`#/memoria`,`Menu`,N(e.jogadas,`jogada`,`jogadas`),j(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=Ws[n];return S`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>mh(e,r,t)}
        >
          ${a?gs(o?.svg??``):fs}
        </button>`})}
    </div>
    ${oh(e)?F(`Todos os pares!`,`Em ${N(e.jogadas,`jogada`,`jogadas`)} e ${j(e.segundos)}${uh?`, o seu recorde`:``}.`,`Jogar outro`,()=>ph(e.tamanho,t)):w}
  </main>`}var _h={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?nh():null;return n===null?hh(t):gh(n,t)},esquecer:fh,bater:()=>{let e=nh();return e===null||oh(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,rh(e),!0)}},vh=`jogos_minas_partida`,yh=`jogos_minas_tempos`,bh=()=>k(vh),xh=e=>A(vh,e),Sh={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},Ch=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function wh(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var Th=e=>{let{largura:t,altura:n}=Sh[e];return Array.from({length:t*n},(e,r)=>wh(r,t,n))};function Eh(e,t){let{largura:n,altura:r}=Sh[e.nivel],i=new Set(e.minas);return wh(t,n,r).filter(e=>i.has(e)).length}function Dh(e,t,n){let{largura:r,altura:i}=Sh[e],a=r*i,o=Th(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function Oh(e,t,n){let{largura:r,altura:i,minas:a}=Sh[e],o=new Set([t,...wh(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=bs(s,n).slice(0,a);if(Dh(e,new Set(r),t))return r}}var kh=e=>e.estado===`ganhou`||e.estado===`perdeu`;function Ah(e,t){let{largura:n,altura:r,minas:i}=Sh[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=wh(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function jh(e,t,n){if(kh(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=Oh(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){Ah(e,[t]);return}let{largura:r,altura:i}=Sh[e.nivel],a=wh(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===Eh(e,t)&&Ah(e,a)}function Mh(e,t){kh(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}var Nh={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Ph=400,Fh=!1,Ih=!1,Lh,Rh=!1;function zh(){clearTimeout(Lh)}function Bh(){Fh=!1,Ih=!1,zh()}function Vh(e,t){xh(Ch(e)),Bh(),y(`minas/jogar`),t()}function Hh(e,t,n,r){kh(e)||(n?Mh(e,t):jh(e,t,Math.random),e.estado===`ganhou`&&(Ih=_s(yh,e.nivel,e.segundos),As()),xh(e),r())}function Uh(e){let t=bh(),n=M(yh);return zs({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${Nh[t.nivel]}`}:null,escolhas:Object.keys(Sh).map(t=>{let r=n[t];return{id:t,nome:Nh[t],detalhe:r===void 0?`${Sh[t].minas} minas`:j(r),escolher:()=>Vh(t,e)}})})}var Wh=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,Gh=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`;function Kh(e,t){let{largura:n,altura:r,minas:i}=Sh[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return S`<main class="jg cm" data-jogo="minas">
    ${Rs(`#/minas`,`Menu`,`${i-o.size} minas`,j(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?Eh(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return S`<button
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
          @pointerdown=${n=>{Rh=!1,zh(),n.pointerType!==`mouse`&&(Lh=setTimeout(()=>{Rh=!0,Hh(e,i,!0,t)},Ph))}}
          @pointerup=${zh}
          @pointerleave=${zh}
          @pointercancel=${zh}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&Hh(e,i,!0,t)}}
          @click=${()=>{Rh||Hh(e,i,Fh&&!c,t),Rh=!1}}
        >
          ${d?Gh:u?Wh:c&&l>0?l:w}
        </button>`})}
    </div>
    ${kh(e)?F(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${j(e.segundos)}${Ih?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>Vh(e.nivel,t)):S`<div class="jg__acoes jg__largura">
            ${P(`bandeira`,`Pôr bandeiras`,()=>{Fh=!Fh,t()},{ligado:Fh})}
          </div>`}
  </main>`}var qh={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?bh():null;return n===null?Uh(t):Kh(n,t)},esquecer:Bh,bater:()=>{let e=bh();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,xh(e),!0)}},Jh=`jogos_paciencia_partida`,Yh=`jogos_paciencia_tempos`,Xh=()=>k(Jh),Zh=e=>A(Jh,e),Qh=[8,7,0],$h=e=>Math.floor(e/13),eg=e=>e%13,tg=e=>$h(e)%2==0,ng=12;function rg(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var ig=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function ag(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function og(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&$h(r)===i&&e.bases[i]===eg(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?eg(r)===ng:tg(a)!==tg(r)&&eg(a)===eg(r)+1}function sg(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=ag(e,t,r);return i!==null&&og(e,n,i)}function cg(e,t,n){if(!sg(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=ag(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var lg=e=>e.bases.every(e=>e===13);function ug(e,t,n){let r=ag(e,t,n);if(r===null)return null;let i=9+$h(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>sg(e,[t,r,n]));return u===void 0?null:[t,u,n]}function dg(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+$h(n),1];if(sg(e,r))return r}return null}function fg(e,t){let n=eg(t),r=tg(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function pg(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function mg(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&eg(e.abertas[0])===ng);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+$h(s),1];if(sg(e,c)){if(fg(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!sg(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):eg(a[0])!==ng&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[$h(i)]===eg(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];sg(e,s)&&n.push({jogadas:[s,[t,9+$h(i),1]],peso:35})}}}for(let{carta:i,toques:a}of pg(e,t)){let o=Array.from({length:a},()=>Qh),s=9+$h(i);if(og(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&fg(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!og(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var hg=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function gg(e,t,n){let r=new Set,i=[],a=e=>{if(lg(e))return!0;let o=hg(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of mg(e,t)){let r=ig(e);for(let e of n)cg(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var _g=400,vg=5e3;function yg(e,t){for(;;){let n=bs(Array.from({length:52},(e,t)=>t),t),r=rg(n);if(gg(r,e,_g)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}function bg(e,t){return cg(e.mesa,e.compra,t)?(e.feitas.push(t),!0):!1}function xg(e){e.feitas.pop(),e.mesa=rg(e.baralho);for(let t of e.feitas)cg(e.mesa,e.compra,t)}var Sg=e=>JSON.stringify(e);function Cg(e){let t=gg(e.mesa,e.compra,vg);if(t===null)return null;let n=new Map,r=ig(e.mesa);for(let i of t)n.set(Sg(r),i),cg(r,e.compra,i);return n}var wg=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],Tg=90,Eg=8,Dg=``,Og=null,kg=null,Ag=!1,jg;function Mg(){Dg=``,Og=null,kg=null,Ag=!1,clearTimeout(jg),jg=void 0,Bg()}function Ng(e,t){Zh(yg(e,Math.random)),Mg(),y(`paciencia/jogar`),t()}function Pg(e,t,n){lg(e.mesa)||(Og=null,Dg=``,t===null||!bg(e,t)?Dg=`Esta carta ainda não tem para onde ir.`:lg(e.mesa)&&(e.dicas===0&&(Ag=_s(Yh,String(e.compra),e.segundos)),As()),Zh(e),n())}function Fg(e){let t=Xh(),n=t===null?null:dg(t.mesa);t===null||n===null?(jg=void 0,e()):(jg=setTimeout(()=>Fg(e),Tg),Pg(t,n,e))}function Ig(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${_o(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${_o(i)}: leve para a coluna vazia.`:`${_o(i)}: ponha sobre ${_o(a)}.`}function Lg(e,t){let n=Sg(e.mesa);kg?.has(n)||(kg=Cg(e)),Og=kg?.get(n)??null,e.dicas+=1,Dg=Og===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:Ig(e,Og),Zh(e),t()}var Rg=null,zg=!1;function Bg(){for(let e of Rg?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);Rg=null}var Vg=e=>e?.closest(`[data-pilha]`)??null;function Hg(e){if(Rg?.andou)return;Bg(),zg=!1;let t=e.target.closest(`[data-quantas]`),n=Vg(t);if(t===null||n===null||e.button!==0||jg!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];Rg={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function Ug(e){if(Rg===null)return;let t=e.clientX-Rg.x,n=e.clientY-Rg.y;if(!Rg.andou){if(Math.hypot(t,n)<Eg)return;Rg.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of Rg.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of Rg.cartas)e.style.translate=`${t}px ${n}px`}function Wg(e,t,n){if(Rg===null)return;let{de:r,quantas:i,andou:a,cartas:o}=Rg,s=o[0]?.getBoundingClientRect();if(Bg(),!a||s===void 0)return;zg=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=Vg(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(sg(t.mesa,s)){Pg(t,s,n);return}}}var Gg=e=>S`<b>${ho[eg(e)]}${vo($h(e))}</b>${vo($h(e))}`,Kg=(e,t=0)=>S`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${tg(e)}
    >${Gg(e)}</span
  >`,qg=.14,Jg=.3,Yg=3.9;function Xg(e){let t=Xh(),n=M(Yh);return zs({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!lg(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${wg.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:wg.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:j(a),escolher:()=>Ng(t,e)}})})}function Zg(e,t){let n=jg!==void 0;return S`<p class="jg__aviso jg__largura" role="status">${Dg}</p>
    <div class="jg__acoes jg__largura">
      ${P(`desfazer`,`Desfazer`,()=>{xg(e),Og=null,Dg=``,Zh(e),t()},{desligado:e.feitas.length===0||n})}
      ${P(`dica`,`Dica`,()=>Lg(e,t),{desligado:n})}
      ${dg(e.mesa)===null?w:P(`subir`,`Subir todas`,()=>Fg(t),{desligado:n})}
    </div>`}function Qg(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=Og?.[0],s=Og?.[1],c=(n,r,i,a=0)=>S`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${_o(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${tg(n)}
      ?data-dica=${o===r&&i<=(Og?.[2]??0)}
      @click=${()=>{zg?zg=!1:jg===void 0&&Pg(e,ug(e.mesa,r,i),t)}}
    >
      ${Gg(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return S`<main class="jg pc" data-jogo="paciencia">
    ${Rs(`#/paciencia`,`Menu`,N(e.feitas.length,`jogada`,`jogadas`),j(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${Hg}
      @pointermove=${Ug}
      @pointerup=${n=>Wg(n,e,t)}
      @pointercancel=${Bg}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return S`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${mo[t]?.nome}: ${N(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${vo(t)} ${e>1?Kg(r-1):w}
            ${e>0?c(r,n,1):w}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>Kg(e,(t+1-l.length)*u))}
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
          @click=${()=>Pg(e,Qh,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*qg+Math.max(0,t.length-1)*Jg,i=Math.min(1,Yg/Math.max(r,1));return S`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${N(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>S`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*qg*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*qg+a*Jg)*i))}
          </div>`})}
      </div>
    </div>
    ${lg(e.mesa)?F(`Todas no lugar!`,`Em ${N(e.feitas.length,`jogada`,`jogadas`)} e ${j(e.segundos)}${Ag?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>Ng(e.compra,t)):Zg(e,t)}
  </main>`}var $g={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?Xh():null;return n===null?Xg(t):Qg(n,t)},esquecer:Mg,bater:()=>{let e=Xh();return e===null||e.feitas.length===0||lg(e.mesa)?!1:(e.segundos+=1,Zh(e),!0)}},e_=`jogos_pomar_partida`,t_=`jogos_pomar_recordes`,n_=()=>k(e_),r_=e=>A(e_,e),i_=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],a_=i_.length-1,o_=5,s_=100,c_=5,l_=6,u_=28e-5,d_=.22,f_=.35,p_=160,m_=500,h_=1600,g_=600,__=.0015,v_=e=>{let t=i_[e.tipo];return e.cresce<=0?t:t-(t-(i_[e.tipo-1]??t))*(e.cresce/p_)},y_=e=>e===a_?s_:(e+1)*(e+2)/2,b_=e=>({frutas:[],vez:0,proxima:ys(o_,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,acabou:!1}),x_=(e,t,n)=>Math.min(n,Math.max(t,e));function S_(e,t){let n=i_[e.vez];e.mao=x_(t,n,100-n)}function C_(e,t){if(e.acabou||e.espera>0)return!1;S_(e,e.mao);let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:x_(n,i_[e.vez],100-i_[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=ys(o_,t),S_(e,e.mao),e.espera=m_,e.quieta=0,!0}function w_(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=n,u=(e.f.x-e.x)*c+(e.f.y-e.y)*l-e.r*(e.f.a-e.a);t!==null&&(u-=(t.f.x-t.x)*c+(t.f.y-t.y)*l+t.r*(t.f.a-t.a));let d=f_*s,f=x_(u/(3*(a+o)),-d,d);e.f.x-=c*f*a,e.f.y-=l*f*a,e.f.a+=2*f*a/e.r,t!==null&&(t.f.x+=c*f*o,t.f.y+=l*f*o,t.f.a+=2*f*o/t.r)}function T_(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?w_(n,t,0,-1,o):w_(n,t,i/c,a/c,o-c)}n.f.x<n.r&&w_(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&w_(n,null,-1,0,n.f.x-(100-n.r)),n.f.y>140-n.r&&w_(n,null,0,-1,n.f.y-(140-n.r))}}function E_(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>v_(a)+v_(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=y_(a.tipo),a.tipo!==a_&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:p_,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}function D_(e){e.espera=Math.max(0,e.espera-c_);let t=e.frutas.map(e=>{let t={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-c_),e.vy+=u_*c_,e.x+=e.vx*c_,e.y+=e.vy*c_,e.a+=e.va*c_;let n=v_(e);return{f:e,r:n,peso:n*n,...t}});for(let e=0;e<l_;e+=1)T_(t);let n=0;for(let{f:e,r,x:i,y:a,a:o}of t){e.x=x_(e.x,r,100-r),e.y=Math.min(e.y,140-r),e.vx=(e.x-i)/c_,e.vy=(e.y-a)/c_,e.va=(e.a-o)/c_*.995;let t=Math.hypot(e.vx,e.vy);t>d_&&(e.vx*=d_/t,e.vy*=d_/t),n=Math.max(n,t),e.acima=e.y-r<24?e.acima+c_:0}let r=E_(e);return e.acabou=e.frutas.some(e=>e.acima>=h_),e.quieta=r.length===0&&n<__&&e.frutas.every(e=>e.acima===0)?e.quieta+c_:0,r}var O_=e=>!e.acabou&&(e.espera>0||e.frutas.length>0&&e.quieta<g_);function k_(e,t){let n=[];for(e.sobra+=t;e.sobra>=c_&&O_(e);)e.sobra-=c_,n.push(...D_(e));return O_(e)||(e.sobra=0),n}var A_=`caixote`,j_=4,M_=null,N_=!1,P_=null;function F_(){P_?.parar(),P_=null,M_=null,N_=!1}function I_(e,t,n){if(!O_(e))return;let r=k_(e,t);e.acabou&&(N_=vs(t_,A_,e.pontos)),(r.length>0||e.acabou)&&r_(e),(N_||r.some(e=>e>=a_-1))&&As(),n()}function L_(e){let t=n_()??b_(Math.random);return M_=t,P_=Bc(n=>I_(t,n,e),e),t}function R_(e){F_(),r_(b_(Math.random)),y(`pomar/jogar`),e()}function z_(e,t){M_===null||M_.acabou||(S_(M_,e),t())}function B_(e){M_!==null&&C_(M_,Math.random)&&(r_(M_),e())}function V_(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var H_=()=>S`<div
    class="pm__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${Co.map(e=>e.nome).join(`, `)}.`}
  >
    ${Lf([],()=>Co.map((e,t)=>wo(t)))}
  </div>`;function U_(e){let t=n_(),n=M(t_)[A_];return zs({jogo:`pomar`,classe:`pm`,nome:`Pomar`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Se as frutas pararem acima da linha, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/pomar/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>R_(e)}],extra:H_()})}var W_=(e,t,n,r,i)=>C`<use
    href=${`#pm-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`;function G_(e){let t=M_??L_(e),n=t.frutas.some(e=>e.acima>h_/4);return S`<main class="jg pm" data-jogo="pomar">
    ${Rs(`#/pomar`,`Menu`,`${t.pontos} pontos`,S`<span class="pm__proxima" role="img" aria-label=${`Depois: ${Co[t.proxima]?.nome}`}
        >Depois ${wo(t.proxima)}</span
      >`)}
    <svg
      class="pm__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${Co[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      @pointerdown=${t=>z_(V_(t),e)}
      @pointermove=${t=>z_(V_(t),e)}
      @pointerup=${t=>{z_(V_(t),e),B_(e)}}
    >
      <defs>
        ${Lf([],()=>Co.map((e,t)=>C`<g id=${`pm-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="pm__limite" ?data-perigo=${n} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0?w:C`<line class="pm__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              ${W_(t.vez,t.mao,11,i_[t.vez],0)}`}
      ${t.frutas.map(e=>W_(e.tipo,e.x,e.y,v_(e),e.a))}
    </svg>
    ${t.acabou?F(`O caixote encheu`,`${t.pontos} pontos${N_?`, o seu recorde`:``}. A maior fruta: ${Co[t.maior]?.nome}.`,`De novo`,()=>R_(e)):H_()}
  </main>`}var K_={id:`pomar`,nome:`Pomar`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?G_(t):U_(t),esquecer:F_,tecla:(e,t)=>{if(M_===null||M_.acabou)return!1;if(e===` `||e===`ArrowDown`)B_(t);else if(e===`ArrowLeft`)z_(M_.mao-j_,t);else if(e===`ArrowRight`)z_(M_.mao+j_,t);else return!1;return!0}},q_=`jogos_sudoku_partida`,J_=`jogos_sudoku_opcoes`,Y_=`jogos_sudoku_tempos`,X_={relogio:!0,marcarRepetidos:!0,conferir:!1},Z_=()=>k(q_),Q_=e=>A(q_,e),$_=()=>({...X_,...k(J_)}),e1=e=>A(J_,e),t1=[1,2,3,4,5,6,7,8,9],n1=Array.from({length:81},(e,t)=>t),r1=[0,1,2,3,4,5,6,7,8].flatMap(e=>[n1.filter(t=>Math.floor(t/9)===e),n1.filter(t=>t%9===e),n1.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),i1=n1.map(e=>[...new Set(r1.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]),a1=1022;function o1(e,t){let n=0;for(let r of i1[t]??[])n|=1<<(e[r]??0);return a1&~n}function s1(e){let t=0;for(let n=e;n!==0;n&=n-1)t+=1;return t}var c1=e=>t1.filter(t=>!!(e&1<<t)),l1=e=>31-Math.clz32(e&-e);function u1(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function d1(e){let t=-1,n=0,r=10;for(let i of n1){if(e[i]!==0)continue;let a=o1(e,i),o=s1(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:c1(n)}}function f1(e,t=2){let n=[...e],r=0,i=()=>{let e=d1(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function p1(e){let t=n1.map(()=>0),n=()=>{let r=d1(t);if(r===null)return!0;for(let i of u1(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function m1(e){let t=n1.map(t=>e[t]===0?o1(e,t):0);for(let e of n1){let n=t[e]??0;if(n!==0&&!(n&n-1))return[e,l1(n)]}for(let e of r1){let n=0,r=0;for(let i of e){let e=t[i]??0;r|=n&e,n|=e}let i=n&~r;if(i===0)continue;let a=l1(i),o=e.find(e=>!!((t[e]??0)&1<<a));if(o!==void 0)return[o,a]}return null}function h1(e){let t=[...e];for(let e=m1(t);e!==null;e=m1(t))t[e[0]]=e[1];return!t.includes(0)}var g1={facil:40,medio:31,dificil:24};function _1(e,t,n){let r=[...e],i=81;for(let e of u1(n1,n)){if(i<=g1[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?f1(r)===1:h1(r))?--i:r[e]=n}return r}function v1(e,t){let n=p1(t),r=_1(n,e,t);for(let i=0;i<20&&e===`dificil`&&h1(r);i++)n=p1(t),r=_1(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:n1.map(()=>0),historico:[],segundos:0,dicas:0}}function y1(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function b1(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){y1(e,[[t,0,0]]);return}let r=(i1[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});y1(e,[[t,n,0],...r])}function x1(e,t,n){e.dados[t]===0&&e.valores[t]===0&&y1(e,[[t,0,(e.notas[t]??0)^1<<n]])}function S1(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||y1(e,[[t,0,0]])}function C1(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}function w1(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:n1.find(n);return r===void 0?null:(b1(e,r,e.solucao[r]??0),e.dicas+=1,r)}function T1(e){return new Set(n1.filter(t=>e[t]!==0&&i1[t]?.some(n=>e[n]===e[t])))}function E1(e){return e.valores.every((t,n)=>t===e.solucao[n])}var D1=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],O1=e=>D1.find(([t])=>t===e)?.[1]??e,k1=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],B=null,A1=!1,j1=!1;function M1(){B=null,A1=!1,j1=!1}function N1(){let e=Z_();return e===null||E1(e)?!1:(e.segundos+=1,Q_(e),$_().relogio)}function P1(e,t){Q_(v1(e,Math.random)),M1(),y(`sudoku/jogar`),t()}function F1(e,t,n){E1(e)||(t(),E1(e)&&As(),E1(e)&&e.dicas===0&&(j1=_s(Y_,e.nivel,e.segundos)),Q_(e),n())}function I1(e,t){B!==null&&(A1?x1(e,B,t):b1(e,B,t))}var L1={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function R1(e,t){let n=Z_();if(n===null)return!1;let r=L1[e];if(r!==void 0)B=B===null?0:(B+r+81)%81,t();else if(/^[1-9]$/.test(e))F1(n,()=>I1(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)F1(n,()=>B!==null&&S1(n,B),t);else if(e.toLowerCase()===`n`)A1=!A1,t();else return!1;return!0}function z1(e){let t=$_(),n=Z_(),r=M(Y_);return zs({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.`,continuar:n!==null&&!E1(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${O1(n.nivel)}`}:null,escolhas:D1.map(([t,n])=>{let i=r[t];return{id:t,nome:n,detalhe:i===void 0?`sem tempo ainda`:`melhor: ${j(i)}`,escolher:()=>P1(t,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${k1.map(([n,r])=>Bs(n,r,t[n],r=>{e1({...t,[n]:r}),e()}))}
      </div>`})}function B1(e,t,n){let r=t.marcarRepetidos?T1(e.valores):new Set,i=new Set(B===null?[]:i1[B]),a=B===null?0:e.valores[B];return S`<div class="sd__grade">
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
                >${t1.map(e=>S`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function V1(e,t){let n=$_(),r=n=>()=>F1(e,n,t),i=e.dicas>0?`, com ${N(e.dicas,`dica`,`dicas`)}`:``;return S`<main class="jg sd" data-jogo="sudoku">
    ${Rs(`#/sudoku`,`Menu`,O1(e.nivel),n.relogio?j(e.segundos):w)}
    ${B1(e,n,t)}
    ${E1(e)?F(`Resolvido!`,`Em ${j(e.segundos)}${j1?`, o seu melhor tempo`:``}${i}.`,`Jogar outro`,()=>P1(e.nivel,t)):S`<div class="sd__acoes jg__largura">
              ${P(`desfazer`,`Desfazer`,r(()=>C1(e)),{desligado:e.historico.length===0})}
              ${P(`apagar`,`Apagar`,r(()=>B!==null&&S1(e,B)))}
              ${P(`anotar`,`Anotar`,()=>{A1=!A1,t()},{ligado:A1})}
              ${P(`dica`,`Dica`,r(()=>{B=w1(e,B)}))}
            </div>
            <div class="sd__numeros jg__largura">
              ${t1.map(t=>S`<button
                    type="button"
                    class="jg__botao"
                    data-numero=${t}
                    ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                    @click=${r(()=>I1(e,t))}
                  >
                    ${t}
                  </button>`)}
            </div>`}
  </main>`}function H1(e,t){let n=e===`jogar`?Z_():null;return n===null?z1(t):V1(n,t)}var U1=`jogos_tintas_partida`,W1=`jogos_tintas_jogadas`,G1=()=>k(U1),K1=e=>A(U1,e),q1={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},J1=2,Y1=e=>e.map(e=>[...e]);function X1(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var Z1=e=>e.length===4&&X1(e)===4,Q1=e=>e.every(e=>e.length===0||Z1(e));function $1(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(X1(r),4-i.length)}function e0(e,t){let n=$1(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function t0(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||Z1(r))return;let a=X1(r);e.forEach((o,s)=>{let c=[i,s],l=$1(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function n0(e,t){let n=new Set,r=[],i=e=>{if(Q1(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of t0(e)){let n=Y1(e);if(e0(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(Y1(e))?r:null}var r0=3e3,i0=2e4;function a0(e,t){let{cores:n}=q1[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=bs(r,t),a=Array.from({length:n+J1},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(Z1)||n0(a,r0)===null))return{nivel:e,inicio:a,frascos:Y1(a),feitas:[],dicas:0}}}function o0(e,t){return e0(e.frascos,t)?(e.feitas.push(t),!0):!1}function s0(e){e.feitas.pop(),e.frascos=Y1(e.inicio);for(let t of e.feitas)e0(e.frascos,t)}function c0(e){e.frascos=Y1(e.inicio),e.feitas=[]}var l0=e=>JSON.stringify(e);function u0(e){let t=n0(e.frascos,i0);if(t===null)return null;let n=new Map,r=Y1(e.frascos);for(let e of t)n.set(l0(r),e),e0(r,e);return n}var d0={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},f0=[{nome:`vermelho`,cor:`#d93a35`,forma:C`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:C`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:C`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:C`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:C`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:C`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:C`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:C`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:C`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:C`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],p0=null,m0=null,h0=null,g0=``,_0=!1;function v0(){p0=null,m0=null,h0=null,g0=``,_0=!1}function y0(e,t){K1(a0(e,Math.random)),v0(),y(`tintas/jogar`),t()}function b0(e,t,n){t(e),p0=null,m0=null,g0=``,K1(e),n()}function x0(e,t,n){if(Q1(e.frascos))return;let r=e.frascos[t]??[];if(g0=``,p0===t)p0=null;else if(p0!==null&&$1(e.frascos,[p0,t])>0){let r=[p0,t];b0(e,e=>o0(e,r),n),Q1(e.frascos)?(e.dicas===0&&(_0=_s(W1,e.nivel,e.feitas.length)),As()):Z1(e.frascos[t]??[])&&requestAnimationFrame(()=>Ms(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!Z1(r)?p0=t:(p0=null,g0=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}function S0(e,t){let n=l0(e.frascos);h0?.has(n)||(h0=u0(e)),m0=h0?.get(n)??null,p0=m0?.[0]??null,g0=m0===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${m0[0]+1} para o ${m0[1]+1}.`,e.dicas+=1,K1(e),t()}function C0(e){let t=G1(),n=M(W1);return zs({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!Q1(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${d0[t.nivel]}`}:null,escolhas:Object.keys(q1).map(t=>{let r=n[t];return{id:t,nome:d0[t],detalhe:r===void 0?`${q1[t].cores} cores`:`em ${N(r,`despejo`,`despejos`)}`,escolher:()=>y0(t,e)}})})}var w0=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>f0[e]?.nome??``).join(`, `)}`,T0=e=>S`<i class="tt__camada" style=${`--cor:${f0[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${f0[e]?.forma}</svg></i
  >`;function E0(e,t){let{colunas:n}=q1[e.nivel],r=Math.ceil(e.frascos.length/n),i=Q1(e.frascos);return S`<main class="jg tt" data-jogo="tintas">
    ${Rs(`#/tintas`,`Menu`,N(e.feitas.length,`despejo`,`despejos`),d0[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>S`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${w0(n)}`}
            aria-pressed=${p0===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${Z1(n)}
            ?data-recebe=${p0!==null&&$1(e.frascos,[p0,r])>0}
            ?data-dica=${m0?.[1]===r}
            @click=${()=>x0(e,r,t)}
          >
            ${n.map(T0)}
          </button>`)}
    </div>
    ${i?F(`Tudo separado!`,`Em ${N(e.feitas.length,`despejo`,`despejos`)}${_0?`, o seu recorde`:``}.`,`Jogar outro`,()=>y0(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${g0}</p>
            <div class="jg__acoes jg__largura">
              ${P(`desfazer`,`Desfazer`,()=>b0(e,s0,t),{desligado:e.feitas.length===0})}
              ${P(`dica`,`Dica`,()=>S0(e,t))}
              ${P(`recomecar`,`Recomeçar`,()=>b0(e,c0,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var D0={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?G1():null;return n===null?C0(t):E0(n,t)},esquecer:v0},O0=`jogos_toupeiras_recordes`,k0=6e4,A0=3e3,j0=()=>({resta:k0,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),M0=e=>Math.min(5,1+Math.floor(e.seguidas/5)),N0=e=>1-e.resta/k0;function P0(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*N0(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[ys(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*N0(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function F0(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-A0),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*M0(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var I0={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},L0=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],R0=null,z0=null;function B0(){z0?.parar(),z0=null,R0=null}function V0(e){z0?.parar(),R0={rodada:j0(),parada:!1,recorde:!1},z0=Bc(t=>{let n=R0;n===null||n.parada||n.rodada.resta<=0||(P0(n.rodada,t,Math.random),H0(),e())},()=>{R0!==null&&(R0.parada=!0),e()}),e()}function H0(){R0===null||R0.rodada.resta>0||vs(`jogos_toupeiras_recordes`,`minuto`,R0.rodada.pontos)&&(R0.recorde=!0,As())}function U0(e,t){R0===null||R0.parada||(F0(R0.rodada,e),H0(),t())}function W0(e){let t=M(O0).minuto;return zs({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{B0(),y(`toupeiras/jogar`),e()}}]})}function G0(e){R0===null&&V0(e);let t=R0,n=t.rodada;return S`<main class="jg tp" data-jogo="toupeiras">
    ${Rs(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${M0(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return S`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${L0[r]}: ${i?I0[i.tipo]:`vazia`}`}
          @pointerdown=${()=>U0(r,e)}
          @click=${t=>{t.detail===0&&U0(r,e)}}
        >
          ${i?Ao(i.tipo):w}
        </button>`})}
    </div>
    ${n.resta<=0?F(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>V0(e)):S`<div class="jg__acoes jg__largura">
            ${P(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}var K0=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,tela:H1,esquecer:M1,bater:N1,tecla:R1},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:$m,esquecer:Wm,bater:Gm},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:Rc,esquecer:Ec},qh,K_,gu,D0,bd,Hp,$g,Ff,_h,Wd,{id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?G0(t):W0(t),esquecer:B0,tecla:(e,t)=>{let n=L0.indexOf(e);return n<0?!1:(U0(n,t),!0)}},_l,fm],q0=Ki({frases:()=>T,marca:t.displayName,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:{projetos:{loja:{versao:`2.0.17`,build:`2026-12-12T19:07:04.360Z`},bioma:{versao:`2.0.0`,build:`2026-12-12T22:02:05.401Z`},admin:{versao:`2.0.21`,build:`2026-12-12T22:02:05.401Z`},note:{versao:`2.0.13`,build:`2026-12-12T21:57:31.052Z`},ui:{versao:`2.0.48`,build:`2026-12-12T21:52:29.289Z`},dev:{versao:`2.0.35`,build:`2026-12-12T15:21:20.929Z`},corretor:{versao:`2.0.14`,build:`2026-12-12T22:01:28.980Z`},gota:{versao:`0.1.11`,build:`2026-12-12T22:01:48.139Z`},jogos:{versao:`2.0.16`,build:`2026-12-12T18:59:35.560Z`},org:{versao:`2.0.12`,build:`2026-12-12T22:01:00.121Z`},vendas:{versao:`2.0.14`,build:`2026-12-12T19:00:26.825Z`},sql:{versao:`3.54.1`,build:`2026-12-11T19:31:41.407Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.21`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.14`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.35`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.11`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.16`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.17`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.13`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.12`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.14`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.48`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:86,linhas:25778,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1622,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},dev:{arquivos:44,linhas:13080,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:167,linhas:52532,testes:77}},atividade:{loja:[0,0,0,0,0,0,71,74,84,73,8,23],admin:[21,26,27,17,17,13,17,13,10,31,14,23],note:[33,29,53,23,6,4,9,7,4,42,9,25],org:[0,0,74,8,1,2,8,8,4,47,6,31],corretor:[0,0,0,0,0,0,0,0,18,44,5,31],gota:[0,0,0,0,0,0,0,0,0,14,18,29],vendas:[0,0,0,0,0,5,11,9,7,20,7,13],jogos:[0,0,0,0,0,0,0,0,0,0,0,43],dev:[10,19,18,17,21,23,33,24,21,44,14,23],ui:[15,17,36,11,7,4,16,19,13,52,5,34],bioma:[20,22,53,17,28,17,34,31,41,90,28,59]}}.projetos.jogos?.build.slice(0,4)??``,tema:{temaAtual:Ai,alternarTema:Mi},faixa:()=>document.documentElement.dataset.modulo===`home`?Y0():w}),J0=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function Y0(){return S`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${T.home.chamada}</h2>
        <p>${T.home.resumo}</p>
      </div>
      ${ms}
    </div>
  </section>`}function X0(e){return S`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${ds(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function Z0(e,t,n){return S`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function Q0(){return S`
    ${J0.map(e=>{let t=K0.filter(t=>t.grupo===e);return t.length===0?w:S`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(X0)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${Z0(`ajustes`,`accessible`,T.modulos.ajustes)}
      ${Z0(`sobre`,`info-circle`,T.modulos.sobre)}
    </div>
  `}var $0={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Vers\xE3o ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`V\xE1 para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} op\xE7\xF5es selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do c\xF3digo.`,page:e=>`P\xE1gina ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cart\xF5es selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}\u2013${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} n\xE3o tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posi\xE7\xE3o ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posi\xE7\xE3o ${t} de ${n}. Use as setas para mover, Espa\xE7o para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posi\xE7\xE3o ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`m\xEDnimo ${e}, m\xE1ximo ${t}, \xFAltimo ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar \u201C${e}\u201D`,valueMissing:`Preencha este campo.`,yes:`Sim`},ev={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}\u2013${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use \u201C${e}\u201D`,valueMissing:`Please fill out this field.`,yes:`Yes`};function tv(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function nv(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${tv(t)}T${n}:${r}`}function rv(e=new Date){return tv(e).slice(0,7)}function iv(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return tv(new Date(n,r-1,i+t))}function av(e,t){return new Date(e,t,0).getDate()}function ov(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),av(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function sv(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function cv(e,t){return iv(e,-((sv(e)-t+7)%7))}function lv(e,t){let n=cv(e,t);return Array.from({length:7},(e,t)=>iv(n,t))}var uv=1;function dv(e,t){let n=tv(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=lv(n,uv);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=rv(t);return{de:`${e}-01`,ate:ov(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var fv=[`pt-BR`,`en`,`es-ES`];function pv(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function mv(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=fv.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=pv(e);return fv.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var hv={decimal:`,`,milhar:`.`};function gv(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var _v=[`B`,`KB`,`MB`,`GB`,`TB`];function vv(e,t=hv){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),_v.length-1),r=n===0?0:1;return`${gv(e/1024**n,r,r,t)} ${_v[n]}`}var yv=`\xA0`;function bv(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function xv(e,t){return`${e}${yv}${t}`}var Sv=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Cv=(e,t)=>`${e}:${t}`,wv=e=>e%12||12,Tv=(e,t)=>(n,r)=>`${wv(n)}:${r}${yv}${n<12?e:t}`,Ev=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,Dv={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Sv,entreDataEHora:`, `,hora12:Tv(`AM`,`PM`),hora24:Sv,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Ev(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} \u2013 ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:bv},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Tv(`AM`,`PM`),entreDataEHora:`, `,hora12:Tv(`AM`,`PM`),hora24:Sv,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Ev(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} \u2013 ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${yv}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:xv},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Cv,entreDataEHora:`, `,hora12:Tv(`a.${yv}m.`,`p.${yv}m.`),hora24:Cv,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Ev(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}\u2013${t} ${n} ${r}`}};function Ov(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function kv(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var Av=e=>e===void 0||e===0||Number.isNaN(e),jv=e=>(sv(e)+6)%7,Mv=class{constructor(e){this.c=e}c;decimal(e,t,n){return gv(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return gv(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return vv(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=gv(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(jv(e)+1)}inicialDe(e){return this.inicial(jv(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=kv(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return Av(e)?``:this.dataDeISO(tv(e))}diaMes(e){if(e===void 0||e===``)return``;let t=kv(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(Av(e))return``;let t=nv(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=Ov(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=Ov(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=Ov(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return Av(e)?``:this.comMes(tv(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=Ov(e),[a,o,s]=Ov(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} \u2013 ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(tv(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=dv(`semana`,t);return this.faixa(e,n)}let[n,r]=Ov(tv(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Nv=new Map;function Pv(e){let t=mv(e),n=Nv.get(t);return n===void 0&&(n=new Mv(Dv[t]),Nv.set(t,n)),n}Pv(`pt-BR`);var Fv={pt:()=>yi(()=>import(`./pt-BR.LXFIPOXP-B3a4sMT4.js`),[],import.meta.url),en:()=>yi(()=>import(`./en.2BCZ6F3S-DUVv9W48.js`),[],import.meta.url),es:()=>yi(()=>import(`./es-ES.ZJZPIZCW-vppzxLtP.js`),[],import.meta.url)},Iv=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,Lv=(()=>{let e=new Map;return Iv.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Iv.split(`|`).indexOf(`|`)),e})(),V={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},Rv=2097152,zv={es:{ñ:[`n`,1]}},Bv={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Vv={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},Hv=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Uv=`ءأؤإئا`,Wv=`αβγδεζηθικλμνξοπρστυφχψω`,Gv=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Kv=`ぁぃぅぇぉっゃゅょゎゕゖ`,qv=`あいうえおつやゆよわかけ`,Jv=e=>e!==e.toLowerCase();function Yv(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Xv=e=>/\p{M}/u.test(e);function Zv(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=zv[t]??{},s=(e,t)=>e*Rv+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Jv(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(V.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(V.Digito,65536+Yv(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(Yv(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(V.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(V.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(V.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(V.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(V.Ideograma,65536+r));continue}let f=Hv.indexOf(i);if(f>=0){c(s(V.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Uv.indexOf(t);t===`آ`?(c(s(V.Arabe,1575),0),c(s(V.Arabe,1575),Uv.indexOf(`ا`))):e>=0?c(s(V.Arabe,1575),e):c(s(V.Arabe,r));continue}let p=Lv.get(t);if(p!==void 0){c(s(V.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(Xv).map(e=>e.codePointAt(0)??0),ne=m.filter(e=>!Xv(e)),h=te.reduce((e,t)=>e*1024+(t&1023),0);if(ne.length===0)for(let e of te)l(e);else ne.forEach((t,n)=>{let r=n===0?h:0,i=a+ee,l=Qv(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function Qv(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(V.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(V.Digito,65536+Yv(i))];let a=n[e];if(a!==void 0)return[t(V.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Bv[e];if(o!==void 0)return[t(V.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Vv[e];if(s!==void 0)return[...s].map(e=>t(V.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(V.Latina,4096+i)];let c=Wv.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(V.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(V.Grega,4096+i)];let l=Hv.indexOf(e);if(l>=0)return[t(V.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(V.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(V.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(V.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Gv.get(i);if(a===void 0)return[t(V.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Kv.indexOf(n);return i>=0&&(n=qv[i]??n),[t(V.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(V.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(V.Simbolo,i)]:[t(V.Outra,i)]}var $v=new Map;function ey(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=$v.get(n);return r===void 0&&($v.size>2e4&&$v.clear(),r=Zv(e,t),$v.set(n,r)),r}function ty(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function ny(e,t){return e<t?-1:+(e>t)}function ry(e,t,n,r={}){let{lingua:i}=pv(mv(e)),a={lingua:i,numerico:r.numerico===!0},o=ey(t,a),s=ey(n,a);return ty(o.primario,s.primario)||ty(o.secundario,s.secundario)||ty(o.terciario,s.terciario)||ny(t,n)}var iy=new Set,ay=new Map,oy,sy=new Map,cy=`ltr`,ly=`en`,uy=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;uy&&(cy=document.documentElement.dir||`ltr`,ly=document.documentElement.lang||navigator.language,fy(ly),new MutationObserver(()=>{let e=py(document.documentElement.lang||navigator.language);e===void 0?my():e.then(my)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function dy(...e){for(let t of e){let e=t.$code.toLowerCase(),n=ay.get(e);ay.set(e,n?{...n,...t}:t),oy??=t}my()}function fy(e){py(e)}function py(e){let t=pv(e).lingua.toLowerCase();if(ay.has(t))return;let n=Fv[t];if(n===void 0)return;let r=sy.get(t);return r===void 0&&(r=n().then(e=>dy(e.default),e=>console.error(`Kobi Kit: os r\xF3tulos de "${t}" n\xE3o chegaram.`,e)),sy.set(t,r)),r}function my(){uy&&(cy=document.documentElement.dir||`ltr`,ly=document.documentElement.lang||navigator.language,fy(ly));for(let e of iy)e.requestUpdate()}function hy(e){let t=pv(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?ay.get(`${n}-${r}`):void 0,idioma:ay.get(n)}}var gy=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){iy.add(this.host),this.host.lang&&fy(this.host.lang)}hostDisconnected(){iy.delete(this.host)}dir(){return`${this.host.dir||cy}`.toLowerCase()}lang(){return`${this.host.lang||ly}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=hy(r);return!!(i?.[e]??a?.[e]??(n?oy?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=hy(this.lang()),i=n?.[e]??r?.[e]??oy?.[e];return i===void 0?(console.error(`Nenhuma tradu\xE7\xE3o encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return Pv(this.lang())}comparar(e,t,n){return ry(this.lang(),e,t,n)}};dy(ev);var _y=ev,vy,yy=({a:class extends gy{static#e=vy=()=>(dy(_y),this)}}.a,vy());dy($0);var by=ge`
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
`,xy=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function Sy(e){return typeof e==`string`&&xy.includes(e)}function Cy(e,t){if(Sy(e))return e;if(Sy(t))return t}var wy=ge`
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
`,Ty={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ey=e=>(...t)=>({_$litDirective$:e,values:t}),Dy=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},Oy=Ey(class extends Dy{constructor(e){if(super(e),e.type!==Ty.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return tt}}),ky=ge`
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
`,Ay={attribute:!0,type:String,converter:Ae,reflect:!1,hasChanged:je},jy=(e=Ay,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function H(e){return(t,n)=>typeof n==`object`?jy(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function My(e){return H({...e,state:!0,attribute:!1})}var Ny=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Py(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Ny(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return Ny(n,r,{get(){return a(this)}})}}var Fy=new WeakMap,Iy=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=Fy.get(this);r?r.push(t):Fy.set(this,[t])})};function Ly(e,t,n){let r=Fy.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||Ae,c=(typeof s==`function`?s:s?.fromAttribute??Ae.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var Ry=new WeakMap;function zy(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=Ry.get(this);i?i.push(t):Ry.set(this,[t])})}}function By(e,t){let n=Ry.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var Vy=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function Hy(e){return{...Object.fromEntries(Vy.map(t=>[t,e[t]===!0])),valid:!Vy.some(t=>e[t])}}var Uy=class{states=void 0;#e;#t=Hy({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=Hy(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function Wy(e){return typeof e.attachInternals==`function`?e.attachInternals():new Uy(e)}var Gy,Ky,qy,Jy,Yy,Xy,Zy,Qy=class extends (qy=vt,Ky=[H()],Gy=[H()],qy){constructor(){super(),_(this,`_internals`),v(this,Yy,h(Jy,8,this)),h(Jy,11,this),v(this,Xy,h(Jy,12,this)),h(Jy,15,this),v(this,Zy,!1),_(this,`initialReflectedProperties`,new Map),this._internals=Wy(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ae(this,Zy)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),oe(this,Zy,!0)),Ly(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){By(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Jy=p(qy),Yy=new WeakMap,Xy=new WeakMap,Zy=new WeakMap,g(Jy,4,`dir`,Ky,Qy,Yy),g(Jy,4,`lang`,Gy,Qy,Xy),ne(Jy,Qy),_(Qy,`version`,`0.0.0`),_(Qy,`dependencies`,{});var $y,e2,t2,n2,r2,i2,a2,o2,s2,c2,l2=class extends (r2=Qy,n2=[H({reflect:!0})],t2=[H({reflect:!0})],e2=[H({type:Boolean,reflect:!0})],$y=[H({type:Boolean,reflect:!0})],r2){constructor(){super(...arguments),v(this,a2,h(i2,8,this,``)),h(i2,11,this),v(this,o2,h(i2,12,this,`primary`)),h(i2,15,this),v(this,s2,h(i2,16,this,!1)),h(i2,19,this),v(this,c2,h(i2,20,this,!1)),h(i2,23,this)}render(){return b`
      <span
        part="base"
        class=${Oy({badge:!0,[`tema--${Cy(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};i2=p(r2),a2=new WeakMap,o2=new WeakMap,s2=new WeakMap,c2=new WeakMap,g(i2,4,`tema`,n2,l2,a2),g(i2,4,`variant`,t2,l2,o2),g(i2,4,`pill`,e2,l2,s2),g(i2,4,`pulse`,$y,l2,c2),ne(i2,l2),_(l2,`styles`,[ky,wy,by]);var u2=ge`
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
`,d2=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},{I:f2}=ht,p2=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,m2=e=>e.strings===void 0,h2={},g2=(e,t=h2)=>e._$AH=t,_2={name:`default`,resolver:(e,t)=>a(`assets/icons/${t}/${e}.svg`)},v2=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>a(`assets/${e}/${t}.svg`)})),y2={caret:`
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
  `},b2=[_2,{name:`system`,resolver:e=>e in y2?`data:image/svg+xml,${encodeURIComponent(y2[e])}`:``},...v2],x2=[];function S2(e){x2.push(e)}function C2(e){x2=x2.filter(t=>t!==e)}function w2(e){return b2.find(t=>t.name===e)}var T2=ge`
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
`,E2=Symbol(),D2=Symbol(),O2,k2=new Map,A2,j2,M2,N2,P2,F2,I2,L2,R2,U,z2,B2,V2,H2,U2,W2,G2=class extends (R2=Qy,L2=[My()],I2=[H({reflect:!0})],F2=[H()],P2=[H()],N2=[H({reflect:!0})],M2=[H({reflect:!0})],j2=[zy(`label`)],A2=[zy([`name`,`src`,`library`,`variant`])],R2){constructor(){super(...arguments),h(U,5,this),_(this,`initialRender`,!1),v(this,z2,h(U,8,this,null)),h(U,11,this),v(this,B2,h(U,12,this)),h(U,15,this),v(this,V2,h(U,16,this)),h(U,19,this),v(this,H2,h(U,20,this,``)),h(U,23,this),v(this,U2,h(U,24,this,`default`)),h(U,27,this),v(this,W2,h(U,28,this,`outline`)),h(U,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(n=await fetch(e,{mode:`cors`}),!n.ok)return n.status===410?E2:D2}catch{return D2}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return E2;O2||=new DOMParser;let r=O2.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):E2}catch{return E2}}connectedCallback(){super.connectedCallback(),S2(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),C2(this)}getIconSource(){let e=w2(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?w2(this.library):void 0;if(!e){this.svg=null;return}let r=k2.get(e);if(r||(r=this.resolveIcon(e,n),k2.set(e,r)),!this.initialRender)return;let i=await r;if(i===D2&&k2.delete(e),e===this.getIconSource().url){if(p2(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case D2:case E2:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};U=p(R2),z2=new WeakMap,B2=new WeakMap,V2=new WeakMap,H2=new WeakMap,U2=new WeakMap,W2=new WeakMap,g(U,4,`svg`,L2,G2,z2),g(U,4,`name`,I2,G2,B2),g(U,4,`src`,F2,G2,V2),g(U,4,`label`,P2,G2,H2),g(U,4,`library`,N2,G2,U2),g(U,4,`variant`,M2,G2,W2),g(U,1,`handleLabelChange`,j2,G2),g(U,1,`setIcon`,A2,G2),ne(U,G2),_(G2,`styles`,[ky,T2]);var K2,q2,J2,Y2,X2,Z2,Q2,$2,e4,t4,n4,r4,i4,a4,o4,s4,W,c4,l4,u4,d4,f4,p4,m4,h4,g4,_4,v4,y4,b4,x4,S4,G=class extends (s4=Qy,o4=[H()],a4=[H()],i4=[H()],r4=[H()],n4=[H()],t4=[H()],e4=[H()],$2=[H()],Q2=[H({attribute:`features-label`})],Z2=[H({attribute:!1})],X2=[H({attribute:!1})],Y2=[H({attribute:!1})],J2=[H({attribute:!1})],q2=[H({attribute:!1})],K2=[H({attribute:!1})],s4){constructor(){super(...arguments),_(this,`localize`,new yy(this)),_(this,`hasSlotController`,new d2(this,`logo`,`name`)),v(this,c4,h(W,8,this,``)),h(W,11,this),v(this,l4,h(W,12,this,``)),h(W,15,this),v(this,u4,h(W,16,this,``)),h(W,19,this),v(this,d4,h(W,20,this,``)),h(W,23,this),v(this,f4,h(W,24,this,``)),h(W,27,this),v(this,p4,h(W,28,this,``)),h(W,31,this),v(this,m4,h(W,32,this,``)),h(W,35,this),v(this,h4,h(W,36,this,``)),h(W,39,this),v(this,g4,h(W,40,this,``)),h(W,43,this),v(this,_4,h(W,44,this,[])),h(W,47,this),v(this,v4,h(W,48,this,[])),h(W,51,this),v(this,y4,h(W,52,this,[])),h(W,55,this),v(this,b4,h(W,56,this,[])),h(W,59,this),v(this,x4,h(W,60,this,[])),h(W,63,this),v(this,S4,h(W,64,this,null)),h(W,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return b`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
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
    `:this.renderDocumento(this.document)}};W=p(s4),c4=new WeakMap,l4=new WeakMap,u4=new WeakMap,d4=new WeakMap,f4=new WeakMap,p4=new WeakMap,m4=new WeakMap,h4=new WeakMap,g4=new WeakMap,_4=new WeakMap,v4=new WeakMap,y4=new WeakMap,b4=new WeakMap,x4=new WeakMap,S4=new WeakMap,g(W,4,`name`,o4,G,c4),g(W,4,`version`,a4,G,l4),g(W,4,`tagline`,i4,G,u4),g(W,4,`logo`,r4,G,d4),g(W,4,`author`,n4,G,f4),g(W,4,`year`,t4,G,p4),g(W,4,`license`,e4,G,m4),g(W,4,`email`,$2,G,h4),g(W,4,`featuresLabel`,Q2,G,g4),g(W,4,`badges`,Z2,G,_4),g(W,4,`features`,X2,G,v4),g(W,4,`notices`,Y2,G,y4),g(W,4,`actions`,J2,G,b4),g(W,4,`documents`,q2,G,x4),g(W,4,`document`,K2,G,S4),ne(W,G),_(G,`styles`,[ky,u2]),_(G,`dependencies`,{"kk-badge":l2,"kk-icon":G2}),G.define(`kk-about`),l2.define(`kk-badge`);var C4=ge`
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
`,w4=class extends Qy{static styles=[ky,C4];localize=new yy(this);render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function T4(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function E4(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var D4=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),E4(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,T4(t),t)}},O4=ge`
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
`,k4=Symbol.for(``),A4=e=>{if(e?.r===k4)return e?._$litStatic$},j4=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:k4}),M4=new Map,N4=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=A4(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=M4.get(e))===void 0&&(o.raw=o,M4.set(e,t=o)),n=s}return e(t,...n)})(b),P4={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},F4=new WeakMap,I4=new WeakMap,L4=new WeakMap,R4=new WeakSet,z4=new WeakMap,B4=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),z4.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),z4.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,F4.has(this.form)?F4.get(this.form).add(this.host):F4.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),I4.has(this.form)||(I4.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),L4.has(this.form)||(L4.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=F4.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),I4.has(this.form)&&(this.form.reportValidity=I4.get(this.form),I4.delete(this.form)),L4.has(this.form)&&(this.form.checkValidity=L4.get(this.form),L4.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&F4.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),z4.set(this.host,[])};handleInteraction=e=>{let t=z4.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?R4.add(e):R4.delete(e),e.requestUpdate()}doAction(e,t){this.form&&H4(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!R4.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},V4=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function H4(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var U4,W4,G4,K4,q4,J4,Y4,X4,Z4,Q4,$4,e3,t3,n3,r3,i3,a3,o3,s3,c3,l3,u3,d3,f3,p3,m3,h3,g3,_3,v3,y3,K,b3,x3,S3,C3,w3,T3,E3,D3,O3,k3,A3,j3,M3,N3,P3,F3,I3,L3,R3,z3,B3,V3,H3,U3,W3,G3,K3,q3,q=class extends (y3=Qy,v3=[Py(`.button`)],_3=[My()],g3=[My()],h3=[H()],m3=[H({reflect:!0})],p3=[H({reflect:!0})],f3=[H({reflect:!0})],d3=[H({type:Boolean,reflect:!0})],u3=[H({type:Boolean,reflect:!0})],l3=[H({type:Boolean,reflect:!0})],c3=[H({type:Boolean,reflect:!0})],s3=[H({type:Boolean,reflect:!0})],o3=[H({type:Boolean,reflect:!0})],a3=[H({type:Boolean,reflect:!0})],i3=[H({type:Boolean,reflect:!0})],r3=[H()],n3=[H()],t3=[H()],e3=[H()],$4=[H()],Q4=[H()],Z4=[H()],X4=[H()],Y4=[H({attribute:`formaction`})],J4=[H({attribute:`formenctype`})],q4=[H({attribute:`formmethod`})],K4=[H({attribute:`formnovalidate`,type:Boolean})],G4=[H({attribute:`formtarget`})],W4=[zy(`disabled`,{waitUntilFirstUpdate:!0})],U4=[zy(`loading`,{waitUntilFirstUpdate:!0})],y3){constructor(){super(...arguments),h(K,5,this),_(this,`formControlController`,new B4(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new d2(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new yy(this)),v(this,b3,h(K,8,this)),h(K,11,this),v(this,x3,h(K,12,this,!1)),h(K,15,this),v(this,S3,h(K,16,this,!1)),h(K,19,this),v(this,C3,h(K,20,this,``)),h(K,23,this),v(this,w3,h(K,24,this,``)),h(K,27,this),v(this,T3,h(K,28,this,`default`)),h(K,31,this),v(this,E3,h(K,32,this,`medium`)),h(K,35,this),v(this,D3,h(K,36,this,!1)),h(K,39,this),v(this,O3,h(K,40,this,!1)),h(K,43,this),v(this,k3,h(K,44,this,!1)),h(K,47,this),v(this,A3,h(K,48,this,!1)),h(K,51,this),v(this,j3,h(K,52,this,!1)),h(K,55,this),v(this,M3,h(K,56,this,!1)),h(K,59,this),v(this,N3,h(K,60,this,!1)),h(K,63,this),v(this,P3,h(K,64,this,!1)),h(K,67,this),v(this,F3,h(K,68,this,`button`)),h(K,71,this),v(this,I3,h(K,72,this,``)),h(K,75,this),v(this,L3,h(K,76,this,``)),h(K,79,this),v(this,R3,h(K,80,this,``)),h(K,83,this),v(this,z3,h(K,84,this)),h(K,87,this),v(this,B3,h(K,88,this,`noreferrer noopener`)),h(K,91,this),v(this,V3,h(K,92,this)),h(K,95,this),v(this,H3,h(K,96,this)),h(K,99,this),v(this,U3,h(K,100,this)),h(K,103,this),v(this,W3,h(K,104,this)),h(K,107,this),v(this,G3,h(K,108,this)),h(K,111,this),v(this,K3,h(K,112,this)),h(K,115,this),v(this,q3,h(K,116,this)),h(K,119,this)}get validity(){return this.isButton()?this.button.validity:V4}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),E4(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=Cy(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?j4`a`:j4`button`;return N4`
      <${r}
        part="base"
        class=${Oy({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?N4`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?N4`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:N4`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?N4` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?N4`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};K=p(y3),b3=new WeakMap,x3=new WeakMap,S3=new WeakMap,C3=new WeakMap,w3=new WeakMap,T3=new WeakMap,E3=new WeakMap,D3=new WeakMap,O3=new WeakMap,k3=new WeakMap,A3=new WeakMap,j3=new WeakMap,M3=new WeakMap,N3=new WeakMap,P3=new WeakMap,F3=new WeakMap,I3=new WeakMap,L3=new WeakMap,R3=new WeakMap,z3=new WeakMap,B3=new WeakMap,V3=new WeakMap,H3=new WeakMap,U3=new WeakMap,W3=new WeakMap,G3=new WeakMap,K3=new WeakMap,q3=new WeakMap,g(K,4,`button`,v3,q,b3),g(K,4,`hasFocus`,_3,q,x3),g(K,4,`invalid`,g3,q,S3),g(K,4,`title`,h3,q,C3),g(K,4,`tema`,m3,q,w3),g(K,4,`variant`,p3,q,T3),g(K,4,`size`,f3,q,E3),g(K,4,`caret`,d3,q,D3),g(K,4,`disabled`,u3,q,O3),g(K,4,`loading`,l3,q,k3),g(K,4,`outline`,c3,q,A3),g(K,4,`pill`,s3,q,j3),g(K,4,`circle`,o3,q,M3),g(K,4,`swipe`,a3,q,N3),g(K,4,`expand`,i3,q,P3),g(K,4,`type`,r3,q,F3),g(K,4,`name`,n3,q,I3),g(K,4,`value`,t3,q,L3),g(K,4,`href`,e3,q,R3),g(K,4,`target`,$4,q,z3),g(K,4,`rel`,Q4,q,B3),g(K,4,`download`,Z4,q,V3),g(K,4,`form`,X4,q,H3),g(K,4,`formAction`,Y4,q,U3),g(K,4,`formEnctype`,J4,q,W3),g(K,4,`formMethod`,q4,q,G3),g(K,4,`formNoValidate`,K4,q,K3),g(K,4,`formTarget`,G4,q,q3),g(K,1,`handleDisabledChange`,W4,q),g(K,1,`handleLoadingChange`,U4,q),ne(K,q),_(q,`styles`,[ky,wy,O4]),_(q,`dependencies`,{"kk-icon":G2,"kk-spinner":w4}),q.define(`kk-button`);var J3=ge`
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
`,Y3=ge`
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
`,X3,Z3,Q3,$3,e6,t6,n6,r6,i6,a6,o6,s6,c6,l6,J,u6,d6,f6,p6,m6,h6,g6,_6,v6,y6,b6,x6,S6,Y=class extends (l6=Qy,c6=[Py(`.icon-button`)],s6=[My()],o6=[H()],a6=[H()],i6=[H()],r6=[H()],n6=[H()],t6=[H()],e6=[H()],$3=[H()],Q3=[H({type:Boolean,reflect:!0})],Z3=[H()],X3=[H({reflect:!0})],l6){constructor(){super(...arguments),v(this,u6,h(J,8,this)),h(J,11,this),v(this,d6,h(J,12,this,!1)),h(J,15,this),v(this,f6,h(J,16,this)),h(J,19,this),v(this,p6,h(J,20,this)),h(J,23,this),v(this,m6,h(J,24,this,`outline`)),h(J,27,this),v(this,h6,h(J,28,this)),h(J,31,this),v(this,g6,h(J,32,this)),h(J,35,this),v(this,_6,h(J,36,this)),h(J,39,this),v(this,v6,h(J,40,this)),h(J,43,this),v(this,y6,h(J,44,this,``)),h(J,47,this),v(this,b6,h(J,48,this,!1)),h(J,51,this),v(this,x6,h(J,52,this,`button`)),h(J,55,this),v(this,S6,h(J,56,this)),h(J,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&H4(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?j4`a`:j4`button`;return N4`
      <${t}
        part="base"
        class=${Oy({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};J=p(l6),u6=new WeakMap,d6=new WeakMap,f6=new WeakMap,p6=new WeakMap,m6=new WeakMap,h6=new WeakMap,g6=new WeakMap,_6=new WeakMap,v6=new WeakMap,y6=new WeakMap,b6=new WeakMap,x6=new WeakMap,S6=new WeakMap,g(J,4,`button`,c6,Y,u6),g(J,4,`hasFocus`,s6,Y,d6),g(J,4,`name`,o6,Y,f6),g(J,4,`library`,a6,Y,p6),g(J,4,`variant`,i6,Y,m6),g(J,4,`src`,r6,Y,h6),g(J,4,`href`,n6,Y,g6),g(J,4,`target`,t6,Y,_6),g(J,4,`download`,e6,Y,v6),g(J,4,`label`,$3,Y,y6),g(J,4,`disabled`,Q3,Y,b6),g(J,4,`type`,Z3,Y,x6),g(J,4,`form`,X3,Y,S6),ne(J,Y),_(Y,`styles`,[ky,Y3]),_(Y,`dependencies`,{"kk-icon":G2});var C6,w6,T6,E6,D6,O6,k6,X,A6,j6,M6,N6,P6,F6=class extends (k6=Qy,O6=[Py(`.dialog`)],D6=[H({type:Boolean,reflect:!0})],E6=[H({reflect:!0})],T6=[H({attribute:`no-header`,type:Boolean,reflect:!0})],w6=[H({attribute:`has-form`,type:Boolean,reflect:!0})],C6=[zy(`open`,{waitUntilFirstUpdate:!0})],k6){constructor(){super(...arguments),h(X,5,this),_(this,`hasSlotController`,new d2(this,`footer`)),_(this,`localize`,new yy(this)),v(this,A6,h(X,8,this)),h(X,11,this),v(this,j6,h(X,12,this,!1)),h(X,15,this),v(this,M6,h(X,16,this,``)),h(X,19,this),v(this,N6,h(X,20,this,!1)),h(X,23,this),v(this,P6,h(X,24,this,!1)),h(X,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return b`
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
    `}};X=p(k6),A6=new WeakMap,j6=new WeakMap,M6=new WeakMap,N6=new WeakMap,P6=new WeakMap,g(X,4,`dialog`,O6,F6,A6),g(X,4,`open`,D6,F6,j6),g(X,4,`label`,E6,F6,M6),g(X,4,`noHeader`,T6,F6,N6),g(X,4,`hasForm`,w6,F6,P6),g(X,1,`handleOpenChange`,C6,F6),ne(X,F6),_(F6,`styles`,[ky,J3]),_(F6,`dependencies`,{"kk-icon-button":Y}),F6.define(`kk-dialog`),G2.define(`kk-icon`),Y.define(`kk-icon-button`);var I6=ge`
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
`;(class extends Qy{static styles=[ky,I6];static dependencies={"kk-icon":G2};localize=new yy(this);render(){return b`
      <div
        part="base"
        class=${Oy({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),w4.define(`kk-spinner`);var L6=ge`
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
`,R6=Ey(class extends Dy{constructor(e){if(super(e),e.type!==Ty.PROPERTY&&e.type!==Ty.ATTRIBUTE&&e.type!==Ty.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!m2(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===tt||t===x)return t;let n=e.element,r=e.name;if(e.type===Ty.PROPERTY){if(t===n[r])return tt}else if(e.type===Ty.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return tt}else if(e.type===Ty.ATTRIBUTE&&n.getAttribute(r)===t+``)return tt;return g2(e),t}}),z6=ge`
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
`,B6,V6,H6,U6,W6,G6,K6,q6,J6,Y6,X6,Z6,Q6,$6,eb,Z,tb,nb,rb,ib,ab,ob,sb,cb,lb,ub,db,Q=class extends (eb=Qy,$6=[Py(`input[type="checkbox"]`)],Q6=[My()],Z6=[H()],X6=[H()],Y6=[H()],J6=[H({reflect:!0})],q6=[H({type:Boolean,reflect:!0})],K6=[H({type:Boolean,reflect:!0})],G6=[Iy(`checked`)],W6=[H({reflect:!0,converter:P4})],U6=[H({type:Boolean,reflect:!0})],H6=[H({attribute:`help-text`})],V6=[zy([`checked`,`value`],{waitUntilFirstUpdate:!0})],B6=[zy(`disabled`,{waitUntilFirstUpdate:!0})],eb){constructor(){super(...arguments),h(Z,5,this),_(this,`validade`,new D4(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new d2(this,`help-text`)),v(this,tb,h(Z,8,this)),h(Z,11,this),v(this,nb,h(Z,12,this,!1)),h(Z,15,this),v(this,rb,h(Z,16,this,``)),h(Z,19,this),v(this,ib,h(Z,20,this,``)),h(Z,23,this),v(this,ab,h(Z,24,this)),h(Z,27,this),v(this,ob,h(Z,28,this,`medium`)),h(Z,31,this),v(this,sb,h(Z,32,this,!1)),h(Z,35,this),v(this,cb,h(Z,36,this,!1)),h(Z,39,this),_(this,`defaultChecked`,h(Z,52,this,!1)),h(Z,55,this),v(this,lb,h(Z,40,this,``)),h(Z,43,this),v(this,ub,h(Z,44,this,!1)),h(Z,47,this),v(this,db,h(Z,48,this,``)),h(Z,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return b`
      <div
        class=${Oy({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${Oy({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${E(this.value)}
            .checked=${R6(this.checked)}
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
    `}};Z=p(eb),tb=new WeakMap,nb=new WeakMap,rb=new WeakMap,ib=new WeakMap,ab=new WeakMap,ob=new WeakMap,sb=new WeakMap,cb=new WeakMap,lb=new WeakMap,ub=new WeakMap,db=new WeakMap,g(Z,4,`input`,$6,Q,tb),g(Z,4,`hasFocus`,Q6,Q,nb),g(Z,4,`title`,Z6,Q,rb),g(Z,4,`name`,X6,Q,ib),g(Z,4,`value`,Y6,Q,ab),g(Z,4,`size`,J6,Q,ob),g(Z,4,`disabled`,q6,Q,sb),g(Z,4,`checked`,K6,Q,cb),g(Z,4,`form`,W6,Q,lb),g(Z,4,`required`,U6,Q,ub),g(Z,4,`helpText`,H6,Q,db),g(Z,1,`handleStateChange`,V6,Q),g(Z,1,`handleDisabledChange`,B6,Q),g(Z,5,`defaultChecked`,G6,Q),ne(Z,Q),_(Q,`styles`,[ky,z6,L6]),_(Q,`formAssociated`,!0),Q.define(`kk-switch`);async function fb(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{gt(n(a,i,o),i)};return o(),i.ask(t)}function pb(e,t){return fb(t.titulo,!1,n=>b`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}var mb=`instalar-ios`,hb=`instalar`;function gb(e){return[...jt()?[{id:mb,icon:`brand-apple`,label:e.instalarIos}]:[],...Mt()?[{id:hb,icon:`download`,label:e.instalar}]:[]]}function _b(e,t){return e===hb?(Nt(),!0):e===mb&&(fb(t.instalarIos,void 0,e=>b`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}var vb=e=>({type:`paragraph`,parts:[{text:e}]}),yb=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),$=e=>({type:`heading`,text:e}),bb=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),xb=`Última atualização: dezembro de 2026`,Sb=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:xb,blocks:[$(`1. Aceitação dos termos`),vb(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),$(`2. O que é o aplicativo`),vb(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),$(`3. As partidas`),vb(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),$(`4. Uso permitido`),vb(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),bb(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),$(`5. Limitação de responsabilidade`),yb(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),$(`6. Alterações nos termos`),vb(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),$(`7. Lei aplicável`),vb(`Estes termos seguem a legislação brasileira.`),$(`8. Contato`),vb(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:xb,blocks:[$(`1. Nada sai do aparelho`),yb(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),$(`2. O que fica guardado`),vb(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),bb(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),vb(`Nenhum desses dados diz quem você é, e nenhum é enviado a lugar algum.`),$(`3. Conexão com a internet`),vb(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),$(`4. Como apagar`),vb(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),$(`5. Lei Geral de Proteção de Dados`),vb(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),$(`6. Alterações nesta política`),vb(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:xb,blocks:[vb(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),$(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},vb(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),$(`2. Ícones e fontes`),yb(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[yb(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),$(`1. Uso permitido`),yb(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),$(`2. Restrições`),vb(`Sem autorização por escrito do titular, não é permitido:`),bb(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),$(`3. Materiais de terceiros`),vb(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),$(`4. Isenção de garantias`),yb(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],Cb=new Map(Sb.map(e=>[e.id,e]));function wb(e){return Cb.get(e)}var Tb={projetos:{loja:{versao:`2.0.17`,build:`2026-12-12T19:07:04.360Z`},bioma:{versao:`2.0.0`,build:`2026-12-12T22:02:05.401Z`},admin:{versao:`2.0.21`,build:`2026-12-12T22:02:05.401Z`},note:{versao:`2.0.13`,build:`2026-12-12T21:57:31.052Z`},ui:{versao:`2.0.48`,build:`2026-12-12T21:52:29.289Z`},dev:{versao:`2.0.35`,build:`2026-12-12T15:21:20.929Z`},corretor:{versao:`2.0.14`,build:`2026-12-12T22:01:28.980Z`},gota:{versao:`0.1.11`,build:`2026-12-12T22:01:48.139Z`},jogos:{versao:`2.0.16`,build:`2026-12-12T18:59:35.560Z`},org:{versao:`2.0.12`,build:`2026-12-12T22:01:00.121Z`},vendas:{versao:`2.0.14`,build:`2026-12-12T19:00:26.825Z`},sql:{versao:`3.54.1`,build:`2026-12-11T19:31:41.407Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.21`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.14`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.35`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.11`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.16`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.17`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.13`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.12`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.14`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.48`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:86,linhas:25778,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1622,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},dev:{arquivos:44,linhas:13080,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:167,linhas:52532,testes:77}},atividade:{loja:[0,0,0,0,0,0,71,74,84,73,8,23],admin:[21,26,27,17,17,13,17,13,10,31,14,23],note:[33,29,53,23,6,4,9,7,4,42,9,25],org:[0,0,74,8,1,2,8,8,4,47,6,31],corretor:[0,0,0,0,0,0,0,0,18,44,5,31],gota:[0,0,0,0,0,0,0,0,0,14,18,29],vendas:[0,0,0,0,0,5,11,9,7,20,7,13],jogos:[0,0,0,0,0,0,0,0,0,0,0,43],dev:[10,19,18,17,21,23,33,24,21,44,14,23],ui:[15,17,36,11,7,4,16,19,13,52,5,34],bioma:[20,22,53,17,28,17,34,31,41,90,28,59]}}.projetos.jogos?.versao??``,Eb=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function Db(){if(!await pb(T.acoes,{titulo:T.sobre.apagarTitulo,texto:T.sobre.apagarTexto,rotuloConfirmar:T.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!Eb.has(t)&&localStorage.removeItem(t);Li(T.sobre.apagado),wt()}function Ob(){return[{icon:`puzzle`,color:`#1458a8`,title:T.sobre.recRaciocinio,text:T.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:T.sobre.recPecas,text:T.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:T.sobre.recReflexo,text:T.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:T.sobre.recPartida,text:T.sobre.recPartidaTexto}]}function kb(e){let{kind:t,id:n}=e.detail;t===`action`&&_b(n,{...T.instalacao,fechar:T.acoes.fechar})||(t===`document`?y(`sobre/${n}`):t===`notice`?y(`ajustes`):n===`apagar`&&Db())}function Ab(e){return S`<kk-about .document=${e} .documents=${Sb} @kk-about-select=${kb}></kk-about>`}function jb(){let e=[...gb(T.instalacao),{id:`apagar`,icon:`trash`,label:T.sobre.apagarPartidas,danger:!0}];return S`<kk-about
    name=${T.app.nome}
    version=${Tb}
    tagline=${T.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${T.sobre.email}
    features-label=${T.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:T.sobre.seloOffline},{icon:`ad-off`,label:T.sobre.seloSemAnuncio},{icon:`eye-off`,label:T.sobre.seloSemRastreio},{icon:`accessible`,label:T.sobre.seloAcessivel}]}
    .features=${Ob()}
    .notices=${[{icon:`shield-lock`,title:T.sobre.privacidadeTitulo,text:T.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:T.sobre.acessibilidadeTitulo,text:T.sobre.acessibilidadeTexto}]}
    .actions=${e}
    .documents=${Sb}
    @kk-about-select=${kb}
  ></kk-about>`}function Mb(e){let t=e===void 0?void 0:wb(e);return t===void 0?{cabecalho:{titulo:T.modulos.sobre,voltarPara:`home`},conteudo:jb()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:Ab(t)}}i(`./ui`);var Nb=document.querySelector(`#app`),Pb={modulo:`home`,args:[],query:new URLSearchParams},Fb=()=>K0.find(e=>e.id===Pb.modulo);function Ib(){switch(Pb.modulo){case`home`:return{cabecalho:{titulo:T.app.nome},conteudo:Q0()};case`sobre`:return Mb(Pb.args[0]);case`ajustes`:return{cabecalho:{titulo:T.modulos.ajustes,voltarPara:`home`},conteudo:Ri()};default:return{cabecalho:{titulo:T.erro.naoEncontrado,voltarPara:`home`},conteudo:Tt()}}}function Lb(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function Rb(){if(Nb===null)return;let e=Fb();if(document.documentElement.dataset.modulo=e===void 0?Pb.modulo:`jogo`,e!==void 0){document.title=`${e.nome} — ${t.displayName}`,Hn(S`${rr(`${Pb.modulo}/${Pb.args[0]??``}`,e.tela(Pb.args[0],Bb))}`,Nb);return}let{cabecalho:n,conteudo:r}=Ib();document.title=Pb.modulo===`home`?t.displayName:`${n.titulo} — ${t.displayName}`,Hn(S`${rr(Pb.modulo,q0(n,r,Bb))}`,Nb),Lb()}var zb=!1;function Bb(){zb||(zb=!0,requestAnimationFrame(()=>{zb=!1,Rb()}))}function Vb(){Ei(),Nb!==null&&(Nb.removeAttribute(`aria-busy`),Ct(Rb),Et(e=>{Pb=e;for(let e of K0)e.esquecer();Rb(),Lb()}),document.addEventListener(`keydown`,e=>{Pb.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&Fb()?.tecla?.(e.key,Bb)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>Fb()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||Pb.args[0]!==`jogar`||Fb()?.bater?.()&&Bb()},1e3),Pt(Bb),Wi(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&y(`home`);try{Vb()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{$0 as n,ev as t};