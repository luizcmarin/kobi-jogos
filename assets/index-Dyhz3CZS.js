(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`jogos`,displayName:`Kobi Jogos`,apiEndpoint:``,themeColor:`#b3201f`,targets:[`pwa`],features:{kobijong:!0,sudoku:!0,bicharada:!0,sombra:!0,carimbo:!0,espelhos:!0,fios:!0,sonar:!0,blocos:!0,toupeiras:!0,cobrinha:!0,memoria:!0,dobradinha:!0,minas:!0,sobre:!0}}),n=Symbol.for(`kobi.basePath`),r=globalThis;function i(e){r[n]=e}function a(e=``){if(!r[n]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));i(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(r[n]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var o=Object.create,s=Object.defineProperty,c=Object.getOwnPropertyDescriptor,l=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),u=e=>{throw TypeError(e)},d=(e,t,n)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,f=(e,t)=>s(e,`name`,{value:t,configurable:!0}),p=e=>[,,,o(e?.[l(`metadata`)]??null)],ee=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],te=e=>e!==void 0&&typeof e!=`function`?u(`Function expected`):e,ne=(e,t,n,r,i)=>({kind:ee[e],name:t,metadata:r,addInitializer:e=>n._?u(`Already initialized`):i.push(te(e||null))}),re=(e,t)=>d(t,l(`metadata`),e[3]),m=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},h=(e,t,n,r,i,a)=>{var o,l,d,p,m,h=t&7,g=!!(t&8),_=!!(t&16),v=h>3?e.length+1:h?g?1:2:0,ce=ee[h+5],y=h>3&&(e[v-1]=[]),le=e[v]||(e[v]=[]),b=h&&(!_&&!g&&(i=i.prototype),h<5&&(h>3||!_)&&c(h<4?i:{get[n](){return ae(this,a)},set[n](e){return oe(this,a,e)}},n));h?_&&h<4&&f(a,(h>2?`set `:h>1?`get `:``)+n):f(i,n);for(var ue=r.length-1;ue>=0;ue--)p=ne(h,n,d={},e[3],le),h&&(p.static=g,p.private=_,m=p.access={has:_?e=>ie(i,e):e=>n in e},h^3&&(m.get=_?e=>(h^1?ae:se)(e,i,h^4?a:b.get):e=>e[n]),h>2&&(m.set=_?(e,t)=>oe(e,i,t,h^4?a:b.set):(e,t)=>e[n]=t)),l=(0,r[ue])(h?h<4?_?a:b[ce]:h>4?void 0:{get:b.get,set:b.set}:i,p),d._=1,h^4||l===void 0?te(l)&&(h>4?y.unshift(l):h?_?a=l:b[ce]=l:i=l):typeof l!=`object`||!l?u(`Object expected`):(te(o=l.get)&&(b.get=o),te(o=l.set)&&(b.set=o),te(o=l.init)&&y.unshift(o));return h||re(e,i),b&&s(i,n,b),_?h^4?a:b:i},g=(e,t,n)=>d(e,typeof t==`symbol`?t:t+``,n),_=(e,t,n)=>t.has(e)||u(`Cannot `+n),ie=(e,t)=>Object(t)===t?e.has(t):u(`Cannot use the "in" operator on this value`),ae=(e,t,n)=>(_(e,t,`read from private field`),n?n.call(e):t.get(e)),v=(e,t,n)=>t.has(e)?u(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),oe=(e,t,n,r)=>(_(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),se=(e,t,n)=>(_(e,t,`access private method`),n);function ce(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function y(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}function le(e){addEventListener(`hashchange`,()=>e(ce())),e(ce())}var b=globalThis,ue=b.ShadowRoot&&(b.ShadyCSS===void 0||b.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,de=Symbol(),fe=new WeakMap,pe=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==de)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ue&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=fe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&fe.set(t,e))}return e}toString(){return this.cssText}},me=e=>new pe(typeof e==`string`?e:e+``,void 0,de),x=(e,...t)=>new pe(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,de),he=(e,t)=>{if(ue)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=b.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ge=ue?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return me(t)})(e):e,{is:_e,defineProperty:ve,getOwnPropertyDescriptor:ye,getOwnPropertyNames:be,getOwnPropertySymbols:xe,getPrototypeOf:Se}=Object,Ce=globalThis,we=Ce.trustedTypes,Te=we?we.emptyScript:``,Ee=Ce.reactiveElementPolyfillSupport,De=(e,t)=>e,Oe={toAttribute(e,t){switch(t){case Boolean:e=e?Te:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ke=(e,t)=>!_e(e,t),Ae={attribute:!0,type:String,converter:Oe,reflect:!1,useDefault:!1,hasChanged:ke};Symbol.metadata??=Symbol(`metadata`),Ce.litPropertyMetadata??=new WeakMap;var je=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ae){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ve(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ye(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ae}static _$Ei(){if(this.hasOwnProperty(De(`elementProperties`)))return;let e=Se(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(De(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(De(`properties`))){let e=this.properties,t=[...be(e),...xe(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ge(e))}else e!==void 0&&t.push(ge(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return he(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?Oe:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Oe:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ke)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};je.elementStyles=[],je.shadowRootOptions={mode:`open`},je[De(`elementProperties`)]=new Map,je[De(`finalized`)]=new Map,Ee?.({ReactiveElement:je}),(Ce.reactiveElementVersions??=[]).push(`2.1.2`);var Me=globalThis,Ne=e=>e,Pe=Me.trustedTypes,Fe=Pe?Pe.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Ie=`$lit$`,Le=`lit$${Math.random().toFixed(9).slice(2)}$`,Re=`?`+Le,ze=`<${Re}>`,Be=document,Ve=()=>Be.createComment(``),He=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Ue=Array.isArray,We=e=>Ue(e)||typeof e?.[Symbol.iterator]==`function`,Ge=`[ 	
\f\r]`,Ke=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qe=/-->/g,Je=/>/g,Ye=RegExp(`>|${Ge}(?:([^\\s"'>=/]+)(${Ge}*=${Ge}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),Xe=/'/g,Ze=/"/g,Qe=/^(?:script|style|textarea|title)$/i,S=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),$e=Symbol.for(`lit-noChange`),C=Symbol.for(`lit-nothing`),et=new WeakMap,tt=Be.createTreeWalker(Be,129);function nt(e,t){if(!Ue(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Fe===void 0?t:Fe.createHTML(t)}var rt=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ke;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Ke?c[1]===`!--`?o=qe:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Ye):(Qe.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Ye):o=Je:o===Ye?c[0]===`>`?(o=i??Ke,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Ye:c[3]===`"`?Ze:Xe):o===Ze||o===Xe?o=Ye:o===qe||o===Je?o=Ke:(o=Ye,i=void 0);let d=o===Ye&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ke?n+ze:l>=0?(r.push(s),n.slice(0,l)+Ie+n.slice(l)+Le+d):n+Le+(l===-2?t:d)}return[nt(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},it=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=rt(t,n);if(this.el=e.createElement(l,r),tt.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=tt.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Ie)){let t=u[o++],n=i.getAttribute(e).split(Le),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?lt:r[1]===`?`?ut:r[1]===`@`?dt:ct}),i.removeAttribute(e)}else e.startsWith(Le)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Qe.test(i.tagName)){let e=i.textContent.split(Le),t=e.length-1;if(t>0){i.textContent=Pe?Pe.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Ve()),tt.nextNode(),c.push({type:2,index:++a});i.append(e[t],Ve())}}}else if(i.nodeType===8){if(i.data===Re)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Le,e+1))!==-1;)c.push({type:7,index:a}),e+=Le.length-1}}a++}}static createElement(e,t){let n=Be.createElement(`template`);return n.innerHTML=e,n}};function at(e,t,n=e,r){if(t===$e)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=He(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=at(e,i._$AS(e,t.values),i,r)),t}var ot=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Be).importNode(t,!0);tt.currentNode=r;let i=tt.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new st(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ft(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=tt.nextNode(),a++)}return tt.currentNode=Be,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},st=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=C,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=at(this,e,t),He(e)?e===C||e==null||e===``?(this._$AH!==C&&this._$AR(),this._$AH=C):e!==this._$AH&&e!==$e&&this._(e):e._$litType$===void 0?e.nodeType===void 0?We(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==C&&He(this._$AH)?this._$AA.nextSibling.data=e:this.T(Be.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=it.createElement(nt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ot(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=et.get(e.strings);return t===void 0&&et.set(e.strings,t=new it(e)),t}k(t){Ue(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Ve()),this.O(Ve()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Ne(e).nextSibling;Ne(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ct=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=C,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=C}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=at(this,e,t,0),a=!He(e)||e!==this._$AH&&e!==$e,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=at(this,r[n+o],t,o),s===$e&&(s=this._$AH[o]),a||=!He(s)||s!==this._$AH[o],s===C?e=C:e!==C&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===C?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},lt=class extends ct{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===C?void 0:e}},ut=class extends ct{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==C)}},dt=class extends ct{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=at(this,e,t,0)??C)===$e)return;let n=this._$AH,r=e===C&&n!==C||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==C&&(n===C||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ft=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){at(this,e)}},pt={M:Ie,P:Le,A:Re,C:1,L:rt,R:ot,D:We,V:at,I:st,H:ct,N:ut,U:dt,B:lt,F:ft};(0,Me.litHtmlPolyfillSupport)?.(it,st),(Me.litHtmlVersions??=[]).push(`3.3.3`);var mt=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new st(t.insertBefore(Ve(),e),e,void 0,n??{})}return i._$AI(e),i},ht=globalThis,gt=class extends je{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=mt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $e}};gt._$litElement$=!0,gt.finalized=!0,ht.litElementHydrateSupport?.({LitElement:gt}),(0,ht.litElementPolyfillSupport)?.({LitElement:gt}),(ht.litElementVersions??=[]).push(`4.2.2`);var _t;function vt(e){_t=e}function yt(){if(_t===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return _t()}var bt=()=>{};function xt(e){bt=e}function St(){bt()}function Ct(){return S`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${yt().erro.naoEncontrado}</h2>
      <p>${yt().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>y(`home`)}>
        ${yt().emBreve.voltar}
      </kk-button>
    </div>
  `}function wt(e,t){let n=!0;le(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}var Tt=null,Et=new Set;function Dt(){for(let e of[...Et])e()}function Ot(e){e.preventDefault(),Tt=e,Dt()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,Ot),window.addEventListener(`appinstalled`,()=>{Tt=null,Dt()}));function kt(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}function At(){return Tt!==null}async function jt(){let e=Tt;if(e===null)return!1;Tt=null,Dt();let{outcome:t}=await e.prompt();return t===`accepted`}function Mt(e){return Et.add(e),()=>Et.delete(e)}var Nt=globalThis,Pt=Nt.ShadowRoot&&(Nt.ShadyCSS===void 0||Nt.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,Ft=Symbol(),It=new WeakMap,Lt=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==Ft)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Pt&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=It.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&It.set(t,e))}return e}toString(){return this.cssText}},Rt=e=>new Lt(typeof e==`string`?e:e+``,void 0,Ft),zt=(e,t)=>{if(Pt)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=Nt.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},Bt=Pt?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return Rt(t)})(e):e,{is:Vt,defineProperty:Ht,getOwnPropertyDescriptor:Ut,getOwnPropertyNames:Wt,getOwnPropertySymbols:Gt,getPrototypeOf:Kt}=Object,qt=globalThis,Jt=qt.trustedTypes,Yt=Jt?Jt.emptyScript:``,Xt=qt.reactiveElementPolyfillSupport,Zt=(e,t)=>e,Qt={toAttribute(e,t){switch(t){case Boolean:e=e?Yt:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},$t=(e,t)=>!Vt(e,t),en={attribute:!0,type:String,converter:Qt,reflect:!1,useDefault:!1,hasChanged:$t};Symbol.metadata??=Symbol(`metadata`),qt.litPropertyMetadata??=new WeakMap;var tn=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=en){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Ht(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=Ut(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??en}static _$Ei(){if(this.hasOwnProperty(Zt(`elementProperties`)))return;let e=Kt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Zt(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Zt(`properties`))){let e=this.properties,t=[...Wt(e),...Gt(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(Bt(e))}else e!==void 0&&t.push(Bt(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return zt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?Qt:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Qt:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??$t)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};tn.elementStyles=[],tn.shadowRootOptions={mode:`open`},tn[Zt(`elementProperties`)]=new Map,tn[Zt(`finalized`)]=new Map,Xt?.({ReactiveElement:tn}),(qt.reactiveElementVersions??=[]).push(`2.1.2`);var nn=globalThis,rn=e=>e,an=nn.trustedTypes,on=an?an.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,sn=`$lit$`,cn=`lit$${Math.random().toFixed(9).slice(2)}$`,ln=`?`+cn,un=`<${ln}>`,dn=document,fn=()=>dn.createComment(``),pn=e=>e===null||typeof e!=`object`&&typeof e!=`function`,mn=Array.isArray,hn=e=>mn(e)||typeof e?.[Symbol.iterator]==`function`,gn=`[ 	
\f\r]`,_n=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,vn=/-->/g,yn=/>/g,bn=RegExp(`>|${gn}(?:([^\\s"'>=/]+)(${gn}*=${gn}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),xn=/'/g,Sn=/"/g,Cn=/^(?:script|style|textarea|title)$/i,wn=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),w=wn(1),Tn=wn(2),En=Symbol.for(`lit-noChange`),T=Symbol.for(`lit-nothing`),Dn=new WeakMap,On=dn.createTreeWalker(dn,129);function kn(e,t){if(!mn(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return on===void 0?t:on.createHTML(t)}var An=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=_n;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===_n?c[1]===`!--`?o=vn:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=bn):(Cn.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=bn):o=yn:o===bn?c[0]===`>`?(o=i??_n,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?bn:c[3]===`"`?Sn:xn):o===Sn||o===xn?o=bn:o===vn||o===yn?o=_n:(o=bn,i=void 0);let d=o===bn&&e[t+1].startsWith(`/>`)?` `:``;a+=o===_n?n+un:l>=0?(r.push(s),n.slice(0,l)+sn+n.slice(l)+cn+d):n+cn+(l===-2?t:d)}return[kn(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},jn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=An(t,n);if(this.el=e.createElement(l,r),On.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=On.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(sn)){let t=u[o++],n=i.getAttribute(e).split(cn),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?In:r[1]===`?`?Ln:r[1]===`@`?Rn:Fn}),i.removeAttribute(e)}else e.startsWith(cn)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Cn.test(i.tagName)){let e=i.textContent.split(cn),t=e.length-1;if(t>0){i.textContent=an?an.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],fn()),On.nextNode(),c.push({type:2,index:++a});i.append(e[t],fn())}}}else if(i.nodeType===8){if(i.data===ln)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(cn,e+1))!==-1;)c.push({type:7,index:a}),e+=cn.length-1}}a++}}static createElement(e,t){let n=dn.createElement(`template`);return n.innerHTML=e,n}};function Mn(e,t,n=e,r){if(t===En)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=pn(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=Mn(e,i._$AS(e,t.values),i,r)),t}var Nn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??dn).importNode(t,!0);On.currentNode=r;let i=On.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Pn(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new zn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=On.nextNode(),a++)}return On.currentNode=dn,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Pn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=T,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Mn(this,e,t),pn(e)?e===T||e==null||e===``?(this._$AH!==T&&this._$AR(),this._$AH=T):e!==this._$AH&&e!==En&&this._(e):e._$litType$===void 0?e.nodeType===void 0?hn(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==T&&pn(this._$AH)?this._$AA.nextSibling.data=e:this.T(dn.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=jn.createElement(kn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Nn(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Dn.get(e.strings);return t===void 0&&Dn.set(e.strings,t=new jn(e)),t}k(t){mn(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(fn()),this.O(fn()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=rn(e).nextSibling;rn(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Fn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=T,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=T}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=Mn(this,e,t,0),a=!pn(e)||e!==this._$AH&&e!==En,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=Mn(this,r[n+o],t,o),s===En&&(s=this._$AH[o]),a||=!pn(s)||s!==this._$AH[o],s===T?e=T:e!==T&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===T?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},In=class extends Fn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===T?void 0:e}},Ln=class extends Fn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==T)}},Rn=class extends Fn{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=Mn(this,e,t,0)??T)===En)return;let n=this._$AH,r=e===T&&n!==T||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==T&&(n===T||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},zn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Mn(this,e)}},Bn={M:sn,P:cn,A:ln,C:1,L:An,R:Nn,D:hn,V:Mn,I:Pn,H:Fn,N:Ln,U:Rn,B:In,F:zn};(0,nn.litHtmlPolyfillSupport)?.(jn,Pn),(nn.litHtmlVersions??=[]).push(`3.3.3`);var Vn=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Pn(t.insertBefore(fn(),e),e,void 0,n??{})}return i._$AI(e),i},Hn=globalThis,Un=class extends tn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Vn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return En}};Un._$litElement$=!0,Un.finalized=!0,Hn.litElementHydrateSupport?.({LitElement:Un}),(0,Hn.litElementPolyfillSupport)?.({LitElement:Un}),(Hn.litElementVersions??=[]).push(`4.2.2`);var Wn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Gn=e=>(...t)=>({_$litDirective$:e,values:t}),Kn=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:qn}=Bn,Jn={},Yn=(e,t=Jn)=>e._$AH=t,Xn=Gn(class extends Kn{constructor(){super(...arguments),this.key=T}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(Yn(e),this.key=t),n}}),Zn=[100,115,130,150],Qn={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},$n=`kk-a11y-`;function er(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${$n}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function tr(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&Zn.includes(t)&&(i[e]=t)}return i}function nr(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...er(e))}function rr(e,t){nr(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var ir={...Qn,vibrar:!1};function ar(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function or(e){let t=()=>tr(e,ir);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>nr(e),mudarAcessibilidade:n=>{let r={...t(),...n};return rr(e,r),r},vibrar:e=>{!ar()||!t().vibrar||navigator.vibrate(e)}}}function sr({acessibilidade:e,tema:t,notificar:n,frases:r}){let{lerAcessibilidade:i,mudarAcessibilidade:a}=e;function o(e){a(e),St()}function s(e,t,n){return S`
      <kk-switch
        class="kk-acessibilidade__opcao"
        name=${e}
        help-text=${n}
        ?checked=${i()[e]}
        @kk-change=${t=>{o({[e]:t.target.checked})}}
      >
        ${t}
      </kk-switch>
    `}function c(){let e=i().texto;return S`
      <div class="kk-acessibilidade__opcao">
        <span class="kk-acessibilidade__rotulo" id="a11y-texto">${r.texto}</span>
        <div class="kk-acessibilidade__graus" role="radiogroup" aria-labelledby="a11y-texto">
          ${Zn.map(t=>S`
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
    `}function l(){return S`
      <kk-switch
        class="kk-acessibilidade__opcao"
        help-text=${r.temaAjuda}
        ?checked=${t.temaAtual()===`escuro`}
        @kk-change=${e=>{t.aplicarTema(e.target.checked?`escuro`:`claro`),St()}}
      >
        ${r.tema}
      </kk-switch>
    `}function u(e,t,n){return S`
      <div class="kk-acessibilidade__sistema">
        <kk-icon name=${e}></kk-icon>
        <div>
          <strong>${t}</strong>
          <p>${n}</p>
        </div>
      </div>
    `}let d=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return S`
    <div class="kk-acessibilidade">
      <p class="kk-acessibilidade__intro">${r.intro}</p>

      <h3 class="secao"><kk-icon name="eye"></kk-icon>${r.visao}</h3>
      ${c()} ${l()}
      ${s(`contraste`,r.contraste,r.contrasteAjuda)}
      ${s(`sublinhar`,r.sublinhar,r.sublinharAjuda)}
      ${s(`espacamento`,r.espacamento,r.espacamentoAjuda)}

      <h3 class="secao"><kk-icon name="player-pause"></kk-icon>${r.movimentoSecao}</h3>
      ${s(`movimento`,r.movimento,r.movimentoAjuda)}
      ${d?S`<p class="kk-acessibilidade__nota">${r.movimentoSistema}</p>`:C}

      <h3 class="secao"><kk-icon name="hand-finger"></kk-icon>${r.toqueSecao}</h3>
      ${s(`alvos`,r.alvos,r.alvosAjuda)} ${s(`foco`,r.foco,r.focoAjuda)}

      <h3 class="secao"><kk-icon name="ear"></kk-icon>${r.avisosSecao}</h3>
      ${ar()?s(`vibrar`,r.vibrar,r.vibrarAjuda):S`<p class="kk-acessibilidade__nota">${r.semVibracao}</p>`}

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
        @click=${()=>{o(ir),n(r.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${r.restaurar}
      </kk-button>
    </div>
  `}var cr=or(`jogos_acessibilidade`),{vibrar:lr}=cr,ur=[`pt-BR`,`en`,`es-ES`];function dr(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function fr(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=ur.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=dr(e);return ur.find(e=>e.split(`-`)[0]===r)??`en`}var pr=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),mr=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);function hr(e){let{lingua:t,escrita:n}=dr(e);return n===``?pr.has(t)?`rtl`:`ltr`:mr.has(n)?`rtl`:`ltr`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};function gr(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}var _r=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,vr={pt:e=>e.i===0||e.i===1?`one`:_r(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:_r(e)?`many`:`other`};function yr(e,t,n){let r=vr[dr(e).lingua]??vr[dr(fr(e)).lingua];return r===void 0?`other`:r(gr(t,n))}var br=`pt-BR`;function xr(e){br=e}function Sr(e,t){return e===0?t.zero??t.other:t[yr(br,e)]??t.other}var Cr={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>Sr(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${Sr(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${Sr(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function wr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Tr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${wr(t)}T${n}:${r}`}function Er(e=new Date){return wr(e).slice(0,7)}function Dr(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return wr(new Date(n,r-1,i+t))}function Or(e,t){return new Date(e,t,0).getDate()}function kr(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Or(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Ar(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function jr(e,t){return Dr(e,-((Ar(e)-t+7)%7))}function Mr(e,t){let n=jr(e,t);return Array.from({length:7},(e,t)=>Dr(n,t))}var Nr=1;function Pr(e,t){let n=wr(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Mr(n,Nr);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Er(t);return{de:`${e}-01`,ate:kr(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Fr={decimal:`,`,milhar:`.`};function Ir(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var Lr=[`B`,`KB`,`MB`,`GB`,`TB`];function Rr(e,t=Fr){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),Lr.length-1),r=n===0?0:1;return`${Ir(e/1024**n,r,r,t)} ${Lr[n]}`}var zr=`\xA0`;function Br(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function Vr(e,t){return`${e}${zr}${t}`}var Hr=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Ur=(e,t)=>`${e}:${t}`,Wr=e=>e%12||12,Gr=(e,t)=>(n,r)=>`${Wr(n)}:${r}${zr}${n<12?e:t}`,Kr=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,qr={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Hr,entreDataEHora:`, `,hora12:Gr(`AM`,`PM`),hora24:Hr,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Kr(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Br},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Gr(`AM`,`PM`),entreDataEHora:`, `,hora12:Gr(`AM`,`PM`),hora24:Hr,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Kr(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${zr}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:Vr},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Ur,entreDataEHora:`, `,hora12:Gr(`a.${zr}m.`,`p.${zr}m.`),hora24:Ur,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Kr(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function Jr(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function Yr(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var Xr=e=>e===void 0||e===0||Number.isNaN(e),Zr=e=>(Ar(e)+6)%7,Qr=class{c;constructor(e){this.c=e}decimal(e,t,n){return Ir(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Ir(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Rr(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Ir(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(Zr(e)+1)}inicialDe(e){return this.inicial(Zr(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=Yr(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return Xr(e)?``:this.dataDeISO(wr(e))}diaMes(e){if(e===void 0||e===``)return``;let t=Yr(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(Xr(e))return``;let t=Tr(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=Jr(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=Jr(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=Jr(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return Xr(e)?``:this.comMes(wr(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=Jr(e),[a,o,s]=Jr(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(wr(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=Pr(`semana`,t);return this.faixa(e,n)}let[n,r]=Jr(wr(t));return e===`mes`?this.mesEAno(n,r):String(n)}},$r=new Map;function ei(e){let t=fr(e),n=$r.get(t);return n===void 0&&(n=new Qr(qr[t]),$r.set(t,n)),n}ei(`pt-BR`);function ti(e){ei(e)}var ni=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;(()=>{let e=new Map;return ni.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,ni.split(`|`).indexOf(`|`)),e})(),(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();function ri(e){xr(e),ti(e)}var ii=`modulepreload`,ai=function(e,t){return new URL(e,t).href},oi={},si={},ci=function(e){return e.pathname.endsWith(`.css`)},li=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ui=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=ai(e,n);let t=i(e),r=ci(t);return li(oi,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?si[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:ii,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete si[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(si[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},di=`pt-BR`;function fi(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function pi(e,t){return fi(e,t)}function mi(e,t){ri(e),document.documentElement.dir=hr(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var hi={app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (a Cobrinha, as Toupeiras e o Quebra-blocos) pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`Sudoku, Campo Minado, Dobradinha e outros quebra-cabeças, em níveis`,recPecas:`Cartas e peças`,recPecasTexto:`O Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`A Cobrinha, as Toupeiras e o Quebra-blocos`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}},gi=`jogos_idioma`,E=pi(Cr,hi);vt(()=>E);function _i(){mi(di,gi)}var vi=`#ffffff`,yi=`#0f1115`;function bi(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?yi:vi);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}var{temaAtual:xi,aplicarTema:Si,alternarTema:Ci}=bi(`jogos_tema`),wi={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function Ti(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,wi[e]),n.append(r,...t),document.body.append(n),n}function Ei(e,t=`success`,n){let r=Ti(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function Di(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),Ti(`primary`,n,` ${e.texto} `,r).toast()}function Oi(e,t=`success`){Ei(e,t,lr)}function ki(){return sr({acessibilidade:cr,tema:{temaAtual:xi,aplicarTema:Si},notificar:Oi,frases:E.acessibilidade})}var Ai=`false`,ji=`false`,Mi=Ai===`true`,Ni=ji===`true`;function Pi(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,Mi||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await ui(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Ni){if(Mi)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function Fi(){let e=Pi({onNeedRefresh(){Di(E.atualizacao,()=>{e(!0)})}})}var D=e=>e??C;function Ii(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}function Li({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return S`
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
          ${r===``?C:S`<span>${n.rodape.direitos(r)}</span>`}
        </kk-signature>
      </footer>
    `}return(t,r,c)=>{let l=e(),u=i.temaAtual()===`escuro`,d=n();return S`
      <a class="pular" href="#conteudo" @click=${Ii}>${l.acoes.pularParaConteudo}</a>

      <header class="barra">
        ${t.voltarPara===void 0?S`<img class="barra__logo" src=${d.src} alt="" width="30" height=${D(d.altura)} />`:S`
              <kk-icon-button
                name="arrow-left"
                label=${l.acoes.voltar}
                @click=${()=>{t.aoVoltar?.()!==!0&&y(t.voltarPara??`home`)}}
              ></kk-icon-button>
            `}

        <h1 class="barra__titulo">${l.app.nome}</h1>

        <div class="barra__acoes">
          ${t.acoes??C}
          ${a?.()??C}
          <kk-icon-button
            name=${u?`sun`:`moon`}
            label=${l.acoes.tema}
            @click=${()=>{i.alternarTema(),c()}}
          ></kk-icon-button>
        </div>
      </header>

      ${o?.()??C}

      <main class="conteudo" id="conteudo" tabindex="-1">
        ${t.capaPropria===!0||t.titulo===l.app.nome?C:S`<h2 class="conteudo__titulo">${t.titulo}</h2>`}
        ${r}
      </main>

      ${s()}
    `}}var Ri=class extends Kn{constructor(e){if(super(e),this.it=T,e.type!==Wn.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===T||e==null)return this._t=void 0,this.it=e;if(e===En)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Ri.directiveName=`unsafeHTML`,Ri.resultType=1;var zi=Gn(Ri),Bi=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),Vi=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],Hi=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],Ui=Vi.map(([e,t],n)=>({nome:t,cor:Hi[n%Hi.length]??Hi[0],svg:Object.entries(Bi).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),Wi=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:Ui.find(t=>t.nome===e)?.svg??``}));function O(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function k(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function Gi(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var A=e=>O(e)??{};function Ki(e,t,n){let r=A(e),i=r[t];return i!==void 0&&i<=n?!1:(k(e,{...r,[t]:n}),!0)}function qi(e,t,n){let r=A(e);return n<=(r[t]??0)?!1:(k(e,{...r,[t]:n}),!0)}var Ji=(e,t)=>Math.floor(t()*e);function Yi(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=Ji(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var Xi=(e,t,n)=>`${e} ${e===1?t:n}`,Zi=`jogos_bicharada_partida`,Qi=`jogos_bicharada_opcoes`,$i=`jogos_bicharada_recordes`,ea={jogadores:1,mostrarLugares:!0},ta=()=>O(Zi),na=e=>k(Zi,e),ra=()=>({...ea,...O(Qi)}),ia=e=>k(Qi,e),aa=()=>O($i)??{};function oa(e,t){let n=aa();return(n[e]??0)>=t?!1:(k($i,{...n,[e]:t}),!0)}var sa={facil:6,medio:8,dificil:10};function ca(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var la=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function ua(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of la[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var da=e=>e*(e+1)/2,fa=e=>e.monte.length===0;function pa(e){let t=e.monte[0];return t===void 0?null:ca(t,e.giro)}function ma(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(ua(e.mesa,t,ca(n,i))>0)return i}return null}var ha=e=>e.mesa.some((t,n)=>ma(e,n)!==null);function ga(e){e.giro=(e.giro+1)%4}function _a(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function va(e,t){let n=e.monte[0],r=pa(e);if(n===void 0||r===null)return!1;let i=ua(e.mesa,t,r);if(i===0)return!1;let a=da(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,_a(e),!0}function ya(e){let t=e.monte[0];return t===void 0||ha(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),_a(e),!0)}function ba(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function xa(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=ua(e.mesa,r,ca(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function Sa(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}function Ca(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function wa(e,t,n){let r=sa[e],i=Ca(r,n),a=Array.from({length:24},()=>Ca(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var Ta=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],Ea=e=>Ta.find(([t])=>t===e)?.[1]??e,Da=e=>`Jogador ${e+1}`,Oa=e=>`${e} ${e===1?`ponto`:`pontos`}`,ka=null,Aa=!1;function ja(){ka=null,Aa=!1}function Ma(e,t,n){na(wa(e,t,Math.random)),ja(),y(`bicharada/jogar`),n()}function Na(e,t,n){fa(e)||(ka=null,t(),fa(e)&&e.pontos.length===1&&e.ajudas===0&&(Aa=oa(e.nivel,e.pontos[0]??0)),na(e),n())}var Pa=[`em cima`,`à direita`,`embaixo`,`à esquerda`],Fa=e=>e.map((e,t)=>`${Wi[e]?.nome??``} ${Pa[t]??``}`).join(`, `);function Ia(e){let t=e.map(e=>Wi[e]?.cor??``);return w`<span
    class="bc__carta"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>w`<i>${zi(Wi[e]?.svg??``)}</i>`)}</span
  >`}function La(e){let t=ra(),n=ta(),r=aa();return w`<main class="bc">
    <header class="bc__topo">
      <a href="#/home">‹ Jogos</a>
      <h1>Bicharada</h1>
    </header>
    <p class="bc__largura">
      Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho.
      Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.
    </p>
    ${n!==null&&!fa(n)?w`<a class="bc__botao bc__botao--forte bc__largura" href="#/bicharada/jogar"
          >Continuar: ${Ea(n.nivel)}</a
        >`:T}
    <h2 class="bc__largura">Quantos jogam</h2>
    <div class="bc__quantos bc__largura">
      ${[1,2,3,4].map(n=>w`<button
            type="button"
            class="bc__botao"
            data-jogadores=${n}
            aria-pressed=${t.jogadores===n}
            @click=${()=>{ia({...t,jogadores:n}),e()}}
          >
            ${n}
          </button>`)}
    </div>
    <h2 class="bc__largura">Jogo novo</h2>
    <div class="bc__niveis bc__largura">
      ${Ta.map(([n,i,a])=>{let o=r[n];return w`<button
          type="button"
          class="bc__botao"
          data-nivel=${n}
          @click=${()=>Ma(n,t.jogadores,e)}
        >
          <strong>${i}</strong>
          <small>${a}</small>
          ${t.jogadores===1&&o!==void 0?w`<small>recorde: ${o}</small>`:T}
        </button>`})}
    </div>
    <h2 class="bc__largura">Opções</h2>
    <div class="bc__opcoes bc__largura">
      <label
        ><input
          type="checkbox"
          name="mostrarLugares"
          .checked=${t.mostrarLugares}
          @change=${n=>{ia({...t,mostrarLugares:n.target.checked}),e()}}
        />
        Mostrar onde a carta cabe</label
      >
    </div>
  </main>`}function Ra(e){let t=e.pontos.length===1;return w`<ol class="bc__placar bc__largura">
    ${e.pontos.map((n,r)=>w`<li aria-current=${!t&&!fa(e)&&r===e.vez?`true`:T}>
          ${t?T:w`<small>${Da(r)}</small>`}
          <strong>${t?Oa(n):n}</strong>
        </li>`)}
  </ol>`}function za(e,t,n){let r=e.historico.at(-1)?.casa;return w`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?ma(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return w`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:Fa(i)}`}
        data-i=${a}
        data-lugar=${s??T}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===ka}
        @click=${()=>{o!==null&&(o===e.giro?Na(e,()=>va(e,a),n):t&&Na(e,()=>{e.giro=o},n))}}
      >
        ${i===null?T:Ia(i)}
      </button>`})}
  </div>`}function Ba(e,t,n){let r=ha(e);return w`<div class="bc__mao bc__largura">
    <button
      type="button"
      class="bc__botao"
      data-acao="desfazer"
      ?disabled=${e.historico.length===0}
      @click=${()=>Na(e,()=>ba(e),n)}
    >
      Desfazer
    </button>
    <button
      type="button"
      class="bc__vez"
      data-acao="girar"
      aria-label=${`Girar a carta: ${Fa(t)}`}
      @click=${()=>Na(e,()=>ga(e),n)}
    >
      ${Ia(t)}
    </button>
    ${r?w`<button
            type="button"
            class="bc__botao"
            data-acao="dica"
            @click=${()=>Na(e,()=>{ka=xa(e)},n)}
          >
            Dica
          </button>`:w`<button
            type="button"
            class="bc__botao bc__botao--forte"
            data-acao="descartar"
            @click=${()=>Na(e,()=>ya(e),n)}
          >
            Não cabe: passar
          </button>`}
  </div>
  <p class="bc__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function Va(e){if(e.pontos.length===1)return`Você fez ${Oa(e.pontos[0]??0)}${Aa?`, o seu recorde`:``}.`;let t=Sa(e),n=t.map(Da).join(` e `),r=Oa(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function Ha(e,t){let n=pa(e),r=e.monte.length;return w`<main class="bc">
    <header class="bc__topo">
      <a href="#/bicharada">‹ Menu</a>
      <strong>${Ea(e.nivel)}</strong>
      <span>${r===1?`1 carta`:`${r} cartas`}</span>
    </header>
    ${Ra(e)} ${za(e,ra().mostrarLugares,t)}
    ${n===null?w`<section class="bc__fim" role="status">
          <h2>Acabaram as cartas!</h2>
          <p>${Va(e)}</p>
          <button
            type="button"
            class="bc__botao bc__botao--forte"
            @click=${()=>Ma(e.nivel,e.pontos.length,t)}
          >
            Jogar outra
          </button>
        </section>`:Ba(e,n,t)}
  </main>`}function Ua(e,t){let n=e===`jogar`?ta():null;return n===null?La(t):Ha(n,t)}var Wa=500;function Ga(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>Wa?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}function j(e,t,n=T,r=T){return w`<header class="jg__topo">
    <a href=${e}>‹ ${t}</a>
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function Ka(e){return w`<main class=${`jg ${e.classe}`}>
    ${j(`#/home`,`Jogos`)}
    <h1 class="jg__largura">${e.nome}</h1>
    <p class="jg__largura">${e.regra}</p>
    ${e.continuar?w`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${e.continuar.texto}</a
        >`:T}
    <h2 class="jg__largura">${e.titulo??`Jogo novo`}</h2>
    <div class="jg__escolhas jg__largura">
      ${e.escolhas.map(e=>w`<button type="button" class="jg__botao" data-nivel=${e.id} @click=${e.escolher}>
            <strong>${e.nome}</strong>
            <small>${e.detalhe}</small>
          </button>`)}
    </div>
    ${e.extra??T}
  </main>`}function M(e,t,n,r={}){return w`<button
    type="button"
    class="jg__botao"
    data-acao=${e}
    ?disabled=${r.desligado??!1}
    aria-pressed=${r.ligado??T}
    @click=${n}
  >
    ${t}
  </button>`}function qa(e,t,n,r){return w`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
  </section>`}var Ja=(e,t,n)=>`${e<=t?`★ `:``}Gasto ${e}, meta ${t}${n?`: o seu melhor`:``}.`,Ya=`jogos_blocos_recordes`,Xa=1.8,Za=3.2,Qa=12.5,$a=5.5,eo=8,to=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],no=e=>e.larga>0?30:19,ro=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),io=e=>to[e%to.length].flatMap(e=>Array.from({length:eo},(t,n)=>Number(e[n])||0)),ao=e=>({x:e,y:126.2,vx:0,vy:0});function oo(e){e.bolas=[ao(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}function so(){let e={fase:0,blocos:io(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return oo(e),e}var co=e=>e.vidas<=0;function lo(e,t){let n=no(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function uo(e,t){let n=e.bolas[0];if(!e.pronta||!n||co(e))return;let r=(t()-.5)*.9;n.vx=ro(e)*Math.sin(r),n.vy=-ro(e)*Math.cos(r),e.pronta=!1}function fo(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%eo*Qa,a=14+Math.floor(r/eo)*$a,o=t.x-Math.min(i+Qa,Math.max(i,t.x)),s=t.y-Math.min(a+$a,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+Qa/2,y:a})}return}}}function po(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function mo(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=ro(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(Xa,t.x)),t.y=Math.max(Xa,t.y);let s=no(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=ro(e)*Math.sin(n),t.vy=-ro(e)*Math.cos(n),t.y=126.2}fo(e,t,r)}function ho(e,t,n){for(let r=t;r>0&&!e.pronta&&!co(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)mo(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-Xa<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=no(e)/2+3;return r&&po(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=io(e.fase),oo(e)):e.bolas.length===0&&(--e.vidas,oo(e))}}var go={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},N=null,_o=null;function vo(){_o?.parar(),_o=null,N=null}function yo(e){_o?.parar(),N={jogo:so(),parada:!1,recorde:!1},_o=Ga(t=>{let n=N;n===null||n.parada||n.jogo.pronta||co(n.jogo)||(ho(n.jogo,t,Math.random),co(n.jogo)&&(n.recorde=qi(Ya,`jogo`,n.jogo.pontos)),e())},()=>{N!==null&&(N.parada=!0),e()}),e()}function bo(e,t){N===null||N.parada||(lo(N.jogo,e),t())}function xo(e){N!==null&&(N.parada=!1,uo(N.jogo,Math.random),e())}function So(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}function Co(e){let t=A(Ya).jogo;return Ka({classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{vo(),y(`blocos/jogar`),e()}}]})}function wo(e){N===null&&yo(e);let t=N,n=t.jogo,r=no(n)/2;return w`<main class="jg qb">
    ${j(`#/blocos`,`Menu`,`${n.pontos} pontos`,Xi(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>bo(So(t),e)}
      @pointermove=${t=>bo(So(t),e)}
      @pointerup=${()=>xo(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:Tn`<rect class="qb__bloco" data-toques=${e}
              x=${t%8*Qa+.5}
              y=${14+Math.floor(t/8)*$a+.5}
              width=${Qa-1} height=${$a-1} rx="1"></rect>`)}
      ${n.premios.map(e=>Tn`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${go[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${Za}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>Tn`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${Xa}></circle>`)}
    </svg>
    ${co(n)?qa(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>yo(e)):w`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${M(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()})}
            </div>`}
  </main>`}var To={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,peca:()=>w`▦`,tela:(e,t)=>e===`jogar`?wo(t):Co(t),esquecer:vo,tecla:(e,t)=>{if(e===` `)xo(t);else if(e===`ArrowLeft`&&N)bo(N.jogo.raquete-7,t);else if(e===`ArrowRight`&&N)bo(N.jogo.raquete+7,t);else return!1;return!0}},Eo=[`cima`,`direita`,`baixo`,`esquerda`],Do={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function Oo(e,t,n,r){let[i,a]=Do[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var ko={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},Ao=e=>ko[e.toLowerCase()]??null,jo=24;function Mo(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<jo||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}var No=[`facil`,`medio`,`dificil`],Po={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`};function Fo(e,t,n,r,i){let a=Mo(i);return w`<div
    class=${`jg__grade jg__toque ${e}`}
    style=${`--lado:${t}`}
    @pointerdown=${a.comecar}
    @pointermove=${a.mover}
    @pointerup=${a.soltar}
    @pointercancel=${a.soltar}
  >
    ${Array.from({length:t*t},(e,a)=>{let o=r(a);return w`<button
        type="button"
        class="jg__casa"
        data-i=${a}
        data-marca=${o.marca??``}
        ?data-aqui=${a===n}
        aria-label=${`Linha ${Math.floor(a/t)+1}, coluna ${a%t+1}: ${o.nome}`}
        @click=${()=>{let e=Eo.find(e=>Oo(n,e,t,t)===a);e&&i(e)}}
      >
        ${o.conteudo}
      </button>`})}
  </div>`}var Io=`jogos_carimbo_partida`,Lo=`jogos_carimbo_recordes`,Ro=()=>O(Io),zo=e=>k(Io,e),Bo={facil:{lado:5,marcas:3,minimo:6,maximo:10},medio:{lado:6,marcas:4,minimo:11,maximo:16},dificil:{lado:6,marcas:6,minimo:17,maximo:30}},Vo={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function Ho(e,t){return e===t?`fundo`:e===`fundo`?Vo[t]:e===Vo[t]?`topo`:e===`topo`?t:e}function Uo(e,t,n,r){let i=Oo(e.casa,t,n,n);if(i===null)return null;let a=Ho(e.tinta,t);return a===`fundo`?r.includes(i)?{casa:i,tinta:a,impressas:e.impressas.includes(i)?e.impressas:[...e.impressas,i]}:null:{casa:i,tinta:a,impressas:e.impressas}}function Wo(e,t,n){let r=e=>`${e.casa}/${e.tinta}/${n.map(t=>+!!e.impressas.includes(t)).join(``)}`,i=new Set([r(e)]),a=[{posicao:e,caminho:[]}];for(;a.length>0;){let e=[];for(let{posicao:o,caminho:s}of a){if(o.impressas.length===n.length)return s;for(let a of Eo){let c=Uo(o,a,t,n);c===null||i.has(r(c))||(i.add(r(c)),e.push({posicao:c,caminho:[...s,a]}))}}a=e}return null}function Go(e,t){let{lado:n,marcas:r,minimo:i,maximo:a}=Bo[e],o=Array.from({length:n*n},(e,t)=>t);for(;;){let[s,...c]=Yi(o,t).slice(0,r+1),l={casa:s,tinta:`topo`,impressas:[]},u=Wo(l,n,c);if(!(u===null||u.length<i||u.length>a))return{...l,nivel:e,inicio:s,marcas:c,meta:u.length,roladas:0,historico:[]}}}var Ko=e=>e.impressas.length===e.marcas.length,qo=({casa:e,tinta:t,impressas:n})=>({casa:e,tinta:t,impressas:n});function Jo(e,t){if(Ko(e))return!1;let n=Uo(e,t,Bo[e.nivel].lado,e.marcas);return n!==null&&(e.historico.push(qo(e)),Object.assign(e,n),e.roladas+=1,!0)}function Yo(e){let t=e.historico.pop();t&&Object.assign(e,t)}function Xo(e){Object.assign(e,{casa:e.inicio,tinta:`topo`,impressas:[],historico:[]})}var Zo={topo:`em cima`,fundo:`no papel`,cima:`virada para o alto`,baixo:`virada para baixo`,esquerda:`virada para a esquerda`,direita:`virada para a direita`},Qo=!1;function $o(){Qo=!1}function es(e,t){zo(Go(e,Math.random)),$o(),y(`carimbo/jogar`),t()}function ts(e,t,n){t(),zo(e),n()}function ns(e,t,n){ts(e,()=>{Jo(e,t)&&Ko(e)&&(Qo=Ki(Lo,e.nivel,e.roladas))},n)}function rs(e){let t=Ro(),n=A(Lo);return Ka({classe:`ca`,nome:`Carimbo`,regra:`Role o dado pelo papel. Um lado dele tem tinta e imprime a casa quando cai virado para baixo, mas só pode tocar as casas marcadas. Imprima todas, em poucas roladas.`,continuar:t!==null&&!Ko(t)?{href:`#/carimbo/jogar`,texto:`Continuar: ${Po[t.nivel]}`}:null,escolhas:No.map(t=>{let r=n[t];return{id:t,nome:Po[t],detalhe:r===void 0?`${Bo[t].marcas} marcas`:`melhor: ${r}`,escolher:()=>es(t,e)}})})}var is=e=>w`<span class="ca__dado" data-tinta=${e}></span>`;function as(e,t){let{lado:n}=Bo[e.nivel],r=new Map;for(let t of Eo){let i=Oo(e.casa,t,n,n);if(i===null)continue;let a=Uo(e,t,n,e.marcas);r.set(i,a===null?`proibida`:a.tinta===`fundo`?`imprime`:``)}return w`<main class="jg ca">
    ${j(`#/carimbo`,`Menu`,Xi(e.roladas,`rolada`,`roladas`),`meta ${e.meta}`)}
    ${Fo(`ca__papel`,n,e.casa,t=>{let n=e.impressas.includes(t)?`impressa`:e.marcas.includes(t)?`marca`:``,i=Ko(e)?``:r.get(t)??``;return{marca:n,nome:t===e.casa?`o dado, tinta ${Zo[e.tinta]}`:n||`em branco`,conteudo:t===e.casa?is(e.tinta):i===``?T:w`<span class="ca__aviso">${i===`imprime`?`●`:`×`}</span>`}},n=>ns(e,n,t))}
    ${Ko(e)?qa(`Tudo impresso!`,Ja(e.roladas,e.meta,Qo),`Jogar outro`,()=>es(e.nivel,t)):w`<p class="jg__aviso">Tinta ${Zo[e.tinta]}.</p>
            <div class="jg__acoes jg__largura">
              ${M(`desfazer`,`Desfazer`,()=>ts(e,()=>Yo(e),t),{desligado:e.historico.length===0})}
              ${M(`recomecar`,`Recomeçar`,()=>ts(e,()=>Xo(e),t),{desligado:e.historico.length===0})}
            </div>`}
  </main>`}var os={id:`carimbo`,nome:`Carimbo`,frase:`Role o dado e carimbe só as casas marcadas.`,grupo:`Raciocínio`,peca:()=>w`▣`,tela:(e,t)=>{let n=e===`jogar`?Ro():null;return n===null?rs(t):as(n,t)},esquecer:$o,tecla:(e,t)=>{let n=Ao(e),r=Ro();return n===null||r===null?!1:(ns(r,n,t),!0)}},ss=`jogos_cobrinha_recordes`,cs={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function ls(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[Ji(n.length,t)]??-1}function us(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:ls(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}function ds(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==cs[n]&&e.fila.push(t)}function fs(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=Oo(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),(i||e.estrela.passos<=0)&&(e.estrela=null)),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=ls(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:ls(n,t),passos:40})}}var ps=(e,t)=>Math.max(e*.55,e-t*3),ms={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},hs=`normal`,gs=null,_s=null;function vs(){_s?.parar(),_s=null,gs=null}function ys(e){_s?.parar(),gs={jogo:us(Math.random),parada:!0,sobra:0,recorde:!1},_s=Ga(t=>{let n=gs;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=ps(ms[hs][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,fs(n.jogo,Math.random),n.jogo.morta&&(n.recorde=qi(ss,hs,n.jogo.pontos)),e())},()=>{gs!==null&&(gs.parada=!0),e()}),e()}function bs(e,t){hs=e,vs(),y(`cobrinha/jogar`),t()}function xs(e,t){gs===null||gs.jogo.morta||(gs.parada=!1,ds(gs.jogo,e),t())}function Ss(e){let t=A(ss);return Ka({classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(ms).map(n=>{let r=t[n];return{id:n,nome:ms[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>bs(n,e)}})})}var Cs=(e,t,n,r)=>Tn`<rect class=${t} x=${e%15+n} y=${Math.floor(e/15)+n}
    width=${1-2*n} height=${1-2*n} rx=${r}></rect>`;function ws(e){gs===null&&ys(e);let t=gs,n=t.jogo,r=Mo(t=>xs(t,e));return w`<main class="jg cb">
    ${j(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,ms[hs][0])}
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
      ${Cs(n.comida,`cb__comida`,.15,.5)}
      ${n.estrela===null?``:Cs(n.estrela.casa,`cb__estrela`,0,.2)}
      ${n.corpo.map((e,t)=>Cs(e,t===0?`cb__cabeca`:`cb__corpo`,.06,.25))}
    </svg>
    ${n.morta?qa(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>ys(e)):w`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${M(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var Ts={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,peca:()=>w`§`,tela:(e,t)=>e===`jogar`?ws(t):Ss(t),esquecer:vs,tecla:(e,t)=>{let n=Ao(e);return n!==null&&(xs(n,t),!0)}},Es=`jogos_dobradinha_partida`,Ds=`jogos_dobradinha_recordes`,Os=()=>O(Es),ks=e=>k(Es,e);function As(e){let t=e.filter(e=>e!==0),n=[],r=0;for(let e=0;e<t.length;e+=1){let i=t[e];t[e+1]===i?(n.push(i*2),r+=i*2,e+=1):n.push(i)}for(;n.length<e.length;)n.push(0);return{fileira:n,pontos:r}}function js(e,t){let[n,r]=Do[t];return Array.from({length:e},(t,i)=>Array.from({length:e},(t,a)=>{let o=n+r>0?e-1-a:a;return n===0?o*e+i:i*e+o}))}function Ms(e,t,n){let r=[...e],i=0;for(let a of js(t,n)){let t=As(a.map(t=>e[t]));i+=t.pontos,a.forEach((e,n)=>{r[e]=t.fileira[n]})}return{casas:r,pontos:i,andou:r.some((t,n)=>t!==e[n])}}function Ns(e,t){let n=e.flatMap((e,t)=>e===0?[t]:[]);n.length!==0&&(e[n[Ji(n.length,t)]]=t()<.9?2:4)}function Ps(e,t){let n=Array.from({length:e*e},()=>0);return Ns(n,t),Ns(n,t),{lado:e,casas:n,pontos:0,anterior:null}}function Fs(e,t,n){let r=Ms(e.casas,e.lado,t);return r.andou?(e.anterior={casas:e.casas,pontos:e.pontos},e.casas=r.casas,e.pontos+=r.pontos,Ns(e.casas,n),!0):!1}function Is(e){e.anterior!==null&&(e.casas=e.anterior.casas,e.pontos=e.anterior.pontos,e.anterior=null)}var Ls=e=>Eo.every(t=>!Ms(e.casas,e.lado,t).andou),Rs=e=>Math.max(...e.casas),zs=[[4,`Justo`],[5,`Folgado`],[6,`Largo`]],Bs=!1;function Vs(){Bs=!1}function Hs(e,t){ks(Ps(e,Math.random)),Vs(),y(`dobradinha/jogar`),t()}function Us(e,t,n){Fs(e,t,Math.random)&&(Bs=qi(`jogos_dobradinha_recordes`,String(e.lado),e.pontos)||Bs,ks(e),n())}function Ws(e){let t=Os(),n=A(Ds);return Ka({classe:`db`,nome:`Dobradinha`,regra:`Deslize o dedo e todos os números escorregam juntos. Dois iguais que se encontram viram o dobro. Chegue ao 2048, e além.`,continuar:t!==null&&!Ls(t)?{href:`#/dobradinha/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:zs.map(([t,r])=>{let i=n[String(t)];return{id:String(t),nome:r,detalhe:i===void 0?`${t} × ${t}`:`recorde: ${i}`,escolher:()=>Hs(t,e)}})})}function Gs(e,t){let n=Mo(n=>Us(e,n,t));return w`<main class="jg db">
    ${j(`#/dobradinha`,`Menu`,`${e.pontos} pontos`,`maior: ${Rs(e)}`)}
    <div
      class="db__quadrado jg__toque"
      style=${`--lado:${e.lado}`}
      @pointerdown=${n.comecar}
      @pointermove=${n.mover}
      @pointerup=${n.soltar}
      @pointercancel=${n.soltar}
    >
      ${e.casas.map(e=>w`<div class="db__casa" data-valor=${e} data-digitos=${String(e).length}>
            ${e===0?T:e}
          </div>`)}
    </div>
    ${Ls(e)?qa(`Não há mais jogada`,`${e.pontos} pontos${Bs?`, o seu recorde`:``}.`,`Jogar outro`,()=>Hs(e.lado,t)):w`<div class="jg__acoes jg__largura">
            ${M(`desfazer`,`Desfazer`,()=>{Is(e),ks(e),t()},{desligado:e.anterior===null})}
          </div>`}
  </main>`}var Ks={id:`dobradinha`,nome:`Dobradinha`,frase:`Junte os números iguais até o 2048.`,grupo:`Raciocínio`,peca:()=>w`2`,tela:(e,t)=>{let n=e===`jogar`?Os():null;return n===null?Ws(t):Gs(n,t)},esquecer:Vs,tecla:(e,t)=>{let n=Ao(e),r=Os();return n===null||r===null?!1:(Us(r,n,t),!0)}},qs=`jogos_espelhos_partida`,Js=`jogos_espelhos_recordes`,Ys=()=>O(qs),Xs=e=>k(qs,e),Zs={facil:{lado:4,espelhos:3,meta:6},medio:{lado:5,espelhos:5,meta:8},dificil:{lado:6,espelhos:7,meta:11}},Qs={1:{direita:`cima`,cima:`direita`,esquerda:`baixo`,baixo:`esquerda`},2:{direita:`baixo`,baixo:`direita`,esquerda:`cima`,cima:`esquerda`}};function $s(e,t){let n=e%t;switch(Math.floor(e/t)){case 0:return{casa:n,direcao:`baixo`};case 1:return{casa:n*t+t-1,direcao:`esquerda`};case 2:return{casa:(t-1)*t+n,direcao:`cima`};default:return{casa:n*t,direcao:`direita`}}}function ec(e,t,n){let r=e%n,i=Math.floor(e/n);return t===`cima`?r:t===`direita`?n+i:t===`baixo`?2*n+r:3*n+i}function tc(e,t,n){let r=$s(n,t),i=r.casa,a=r.direcao,o=[];for(;;){o.push(i);let n=e[i];n!==0&&(a=Qs[n][a]);let r=Oo(i,a,t,t);if(r===null)return{casas:o,boca:ec(i,a,t)};i=r}}var nc=e=>Array.from({length:e*e},()=>0);function rc(e,t){let{lado:n,espelhos:r}=Zs[e],i=nc(n),a=Yi(Array.from({length:n*n},(e,t)=>t),t);for(let e of a.slice(0,r))i[e]=t()<.5?1:2;return{nivel:e,espelhos:i,fachos:[],provas:[],marcas:nc(n),erros:0,resolvida:!1}}var ic=e=>e.fachos.length+2*e.erros;function ac(e,t){let{lado:n}=Zs[e.nivel];return[...e.fachos,...e.provas].find(r=>r===t||tc(e.espelhos,n,r).boca===t)}function oc(e,t){!e.resolvida&&ac(e,t)===void 0&&e.fachos.push(t)}function sc(e,t){e.resolvida||(e.marcas[t]=(e.marcas[t]+1)%3)}var cc=(e,t)=>{let{lado:n}=Zs[e.nivel];return tc(e.marcas,n,t).boca===tc(e.espelhos,n,t).boca},lc=e=>[...e.fachos,...e.provas].filter(t=>!cc(e,t));function uc(e){if(e.resolvida)return null;let{lado:t}=Zs[e.nivel],n=Array.from({length:4*t},(e,t)=>t).filter(t=>!cc(e,t)),r=n.find(t=>ac(e,t)===void 0)??n[0];return r===void 0?(e.resolvida=!0,null):(e.erros+=1,ac(e,r)===void 0&&e.provas.push(r),r)}var dc=[``,`╱`,`╲`],fc=null,pc=``,mc=!1;function hc(){fc=null,pc=``,mc=!1}function gc(e,t){Xs(rc(e,Math.random)),hc(),y(`espelhos/jogar`),t()}function _c(e,t,n){pc=``,t(),Xs(e),n()}function vc(e){let t=Ys(),n=A(Js);return Ka({classe:`es`,nome:`Espelhos`,regra:`A caixa escura esconde espelhos inclinados. Dispare um facho pela beirada e veja só por onde ele sai: as duas bocas ganham o mesmo número. Toque nas casas para marcar os espelhos e confira.`,continuar:t!==null&&!t.resolvida?{href:`#/espelhos/jogar`,texto:`Continuar: ${Po[t.nivel]}`}:null,escolhas:No.map(t=>{let r=n[t];return{id:t,nome:Po[t],detalhe:r===void 0?`${Zs[t].espelhos} espelhos`:`melhor: ${r}`,escolher:()=>gc(t,e)}})})}function yc(e,t){let{lado:n,meta:r}=Zs[e.nivel],i=[...e.fachos,...e.provas],a=new Set(lc(e)),o=new Set(fc===null?[]:tc(e.marcas,n,fc).casas),s=r=>{let o=ac(e,r),s=o===void 0?0:i.indexOf(o)+1,c=o!==void 0&&tc(e.espelhos,n,o).boca===o;return w`<button
      type="button"
      class="es__boca"
      data-boca=${r}
      data-facho=${s}
      ?data-errada=${o!==void 0&&a.has(o)}
      aria-label=${`Boca ${r+1}: ${s===0?`sem facho`:`facho ${s}`}`}
      aria-pressed=${o!==void 0&&o===fc}
      @click=${()=>_c(e,()=>{oc(e,r),fc=ac(e,r)??null},t)}
    >
      ${s===0?`·`:c?`${s}↩`:s}
    </button>`},c=r=>w`<button
      type="button"
      class="es__casa"
      data-i=${r}
      data-marca=${e.marcas[r]}
      ?data-caminho=${o.has(r)}
      aria-label=${`Linha ${Math.floor(r/n)+1}, coluna ${r%n+1}`}
      @click=${()=>_c(e,()=>sc(e,r),t)}
    >
      ${e.resolvida?dc[e.espelhos[r]??0]:dc[e.marcas[r]??0]}
    </button>`,l=Array.from({length:n},(e,t)=>t),u=w`<span></span>`;return w`<main class="jg es">
    ${j(`#/espelhos`,`Menu`,`gasto ${ic(e)}`,`meta ${r}`)}
    <div class="es__caixa jg__largura" style=${`--lado:${n}`}>
      ${u}${l.map(e=>s(e))}${u}
      ${l.map(e=>w`${s(3*n+e)}${l.map(t=>c(e*n+t))}${s(n+e)}`)}
      ${u}${l.map(e=>s(2*n+e))}${u}
    </div>
    ${e.resolvida?qa(`Luz feita!`,Ja(ic(e),r,mc),`Jogar outro`,()=>gc(e.nivel,t)):w`<p class="jg__aviso" role="status">
              ${pc||(i.length===0?`Toque numa boca da beirada para disparar.`:a.size===0?`As marcas explicam todos os fachos.`:`A borda vermelha é facho que as marcas ainda não explicam.`)}
            </p>
            <div class="jg__acoes jg__largura">
              ${M(`conferir`,`Conferir`,()=>_c(e,()=>{let t=uc(e);t===null?e.resolvida&&(mc=Ki(Js,e.nivel,ic(e))):(fc=ac(e,t)??null,pc=`Ainda não: o facho escolhido prova. Custou 2.`)},t),{desligado:i.length===0||a.size>0})}
            </div>`}
  </main>`}var bc={id:`espelhos`,nome:`Espelhos`,frase:`Dispare a luz na caixa escura e ache os espelhos.`,grupo:`Raciocínio`,peca:()=>w`╱`,tela:(e,t)=>{let n=e===`jogar`?Ys():null;return n===null?vc(t):yc(n,t)},esquecer:hc},xc=`jogos_fios_partida`,Sc=`jogos_fios_recordes`,Cc=()=>O(xc),wc=e=>k(xc,e),Tc={facil:{estacoes:5,meta:6},medio:{estacoes:6,meta:8},dificil:{estacoes:7,meta:9}},Ec=(e,t)=>e<t?[e,t]:[t,e],Dc=(e,t)=>e[0]===t[0]&&e[1]===t[1];function Oc(e,t,n){let r=new Set([t]),i=[t];for(let t=0;i.length>0;t+=1){if(i.includes(n))return t;i=i.flatMap(t=>e.flatMap(([e,n])=>{let i=e===t?n:n===t?e:null;return i===null||r.has(i)?[]:(r.add(i),[i])}))}return-1}function kc(e,t){let n=Array.from({length:e-2},()=>Ji(e,t)),r=Array.from({length:e},(e,t)=>1+n.filter(e=>e===t).length),i=[];for(let e of n){let t=r.findIndex(e=>e===1);i.push(Ec(t,e)),r[t]=0,r[e]=r[e]-1}let[a,o]=r.flatMap((e,t)=>e===1?[t]:[]);return i.push(Ec(a,o)),i}function Ac(e,t){return{nivel:e,linhas:kc(Tc[e].estacoes,t),medidas:[],marcas:[],erros:0,resolvida:!1}}var jc=e=>e.medidas.filter(e=>!e.prova).length+2*e.erros,Mc=(e,t,n)=>e.medidas.find(e=>Dc(e.par,Ec(t,n))),Nc=(e,t)=>e.marcas.some(e=>Dc(e,t));function Pc(e,t,n){let r=Oc(e.linhas,t[0],t[1]);e.medidas.push({par:t,passos:r,prova:n}),r===1&&!Nc(e,t)&&e.marcas.push(t)}function Fc(e,t,n){!e.resolvida&&t!==n&&!Mc(e,t,n)&&Pc(e,Ec(t,n),!1)}function Ic(e,t,n){if(e.resolvida||t===n)return;let r=Ec(t,n);Nc(e,r)?e.marcas=e.marcas.filter(e=>!Dc(e,r)):e.marcas.push(r)}function Lc(e){let{estacoes:t}=Tc[e.nivel];if(e.resolvida||e.marcas.length!==t-1)return null;let n=[];for(let r=0;r<t;r+=1)for(let i=r+1;i<t;i+=1)Oc(e.marcas,r,i)!==Oc(e.linhas,r,i)&&n.push([r,i]);let r=n.find(([t,n])=>!Mc(e,t,n))??n[0];return r===void 0?(e.resolvida=!0,null):(e.erros+=1,Mc(e,...r)||Pc(e,r,!0),r)}var Rc=`ABCDEFG`,zc=([e,t])=>`${Rc[e]}–${Rc[t]}`,Bc=!1,Vc=null,Hc=``,Uc=!1;function Wc(){Bc=!1,Vc=null,Hc=``,Uc=!1}function Gc(e,t){wc(Ac(e,Math.random)),Wc(),y(`fios/jogar`),t()}function Kc(e,t,n){if(!e.resolvida){if(Hc=``,Vc===null||Vc===t)Vc=Vc===null?t:null;else{if(Bc)Ic(e,Vc,t);else{Fc(e,Vc,t);let n=Mc(e,Vc,t);n&&(Hc=`${zc(n.par)}: ${n.passos} ${n.passos===1?`linha`:`linhas`}.`)}Vc=null,wc(e)}n()}}function qc(e){let t=Cc(),n=A(Sc);return Ka({classe:`fi`,nome:`Fios`,regra:`As estações estão ligadas por fios escondidos, sem volta fechada. Toque em duas e saiba só quantas linhas há no caminho. Descubra a rede toda, marque e confira, gastando pouco.`,continuar:t!==null&&!t.resolvida?{href:`#/fios/jogar`,texto:`Continuar: ${Po[t.nivel]}`}:null,escolhas:No.map(t=>{let r=n[t];return{id:t,nome:Po[t],detalhe:r===void 0?`${Tc[t].estacoes} estações`:`melhor: ${r}`,escolher:()=>Gc(t,e)}})})}function Jc(e,t){let n=e/t*2*Math.PI-Math.PI/2;return[50+38*Math.cos(n),50+38*Math.sin(n)]}function Yc(e,t){let{estacoes:n,meta:r}=Tc[e.nivel];return w`<main class="jg fi">
    ${j(`#/fios`,`Menu`,`gasto ${jc(e)}`,`meta ${r}`)}
    <svg class="fi__mesa" viewBox="0 0 100 100">
      ${e.marcas.map(([e,t])=>{let[r,i]=Jc(e,n),[a,o]=Jc(t,n);return Tn`<line class="fi__fio" x1=${r} y1=${i} x2=${a} y2=${o}></line>`})}
      ${Array.from({length:n},(r,i)=>{let[a,o]=Jc(i,n);return Tn`<g class="fi__estacao" role="button" tabindex="0" data-i=${i}
          aria-label=${`Estação ${Rc[i]}`} aria-pressed=${Vc===i}
          @click=${()=>Kc(e,i,t)}
          @keydown=${n=>{(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),Kc(e,i,t))}}>
          <circle cx=${a} cy=${o} r="8"></circle>
          <text x=${a} y=${o+2.6}>${Rc[i]}</text>
        </g>`})}
    </svg>
    <ul class="fi__medidas jg__largura">
      ${e.medidas.map(e=>w`<li ?data-prova=${e.prova}>${zc(e.par)}: <strong>${e.passos}</strong></li>`)}
    </ul>
    ${e.resolvida?qa(`Rede completa!`,Ja(jc(e),r,Uc),`Jogar outro`,()=>Gc(e.nivel,t)):w`<p class="jg__aviso" role="status">
              ${Hc||`Fios marcados: ${e.marcas.length} de ${n-1}.`}
            </p>
            <div class="jg__acoes jg__largura">
              ${M(`medir`,`Medir`,()=>{Bc=!1,t()},{ligado:!Bc})}
              ${M(`marcar`,`Marcar fio`,()=>{Bc=!0,t()},{ligado:Bc})}
              ${M(`conferir`,`Conferir`,()=>{let n=Lc(e);n===null?e.resolvida&&(Uc=Ki(Sc,e.nivel,jc(e))):Hc=`Não é essa rede: veja ${zc(n)}. Custou 2.`,wc(e),t()},{desligado:e.marcas.length!==n-1})}
            </div>`}
  </main>`}var Xc={id:`fios`,nome:`Fios`,frase:`Meça as distâncias e desenhe a rede escondida.`,grupo:`Raciocínio`,peca:()=>w`⌁`,tela:(e,t)=>{let n=e===`jogar`?Cc():null;return n===null?qc(t):Yc(n,t)},esquecer:Wc},Zc=`jogos_kobijong_partida`,Qc=`jogos_kobijong_opcoes`,$c=`jogos_kobijong_tempos`,el={relogio:!0,marcarPresas:!0,fundo:`musgo`},tl=()=>O(Zc),nl=e=>k(Zc,e),rl=()=>({...el,...O(Qc)}),il=e=>k(Qc,e);function al(e){return new Set(e.fora.flat())}function ol(e){return e.faces.length-e.fora.length*2}function sl(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function cl(e,t){return e.flatMap((n,r)=>sl(e,t,r)?[r]:[])}function ll(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function ul(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=cl(e,r);if(t.length<2)break;let a=[ll(t,n),ll(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function dl(e,t){let n=ul(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(ll(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function fl(e,t,n,r){let i=al(t);return n!==r&&t.faces[n]===t.faces[r]&&sl(e,i,n)&&sl(e,i,r)}function pl(e,t,n,r){return fl(e,t,n,r)?(t.fora.push([n,r]),!0):!1}function ml(e){e.fora.pop()}function hl(e,t){let n=new Map;for(let r of cl(e,al(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function gl(e,t,n){let r=al(t),i=ul(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=ll(a,n);t.faces[e]=i,t.faces[r]=i}return i}function _l(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var vl=_l([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),yl=_l([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),bl=_l([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),xl=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:vl},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:yl},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:bl}];function Sl(e){let t=xl.find(t=>t.id===e)??xl[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var Cl=.65,wl=null,Tl=[],El=``,Dl=!1;function Ol(){wl=null,Tl=[],El=``,Dl=!1}function kl(){let e=tl();return e===null||ol(e.mesa)===0?!1:(e.segundos+=1,nl(e),rl().relogio)}function Al(e,t){let{mesa:n}=dl(Sl(e).posicoes,Math.random);nl({tabuleiro:e,mesa:n,segundos:0}),Ol(),y(`kobijong/jogar`),t()}var jl=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],Ml=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function Nl(e){let t=rl(),n=tl(),r=A($c),i=n=>{il({...t,...n}),e()};return w`<main class="kj kj--abertura" data-fundo=${t.fundo}>
    <header class="kj__topo">
      <a href="#/home">‹ Jogos</a>
      <h1>Kobijong</h1>
    </header>
    <p>Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.</p>
    ${n!==null&&ol(n.mesa)>0?w`<a class="kj__botao kj__botao--forte" href="#/kobijong/jogar"
          >Continuar: ${Sl(n.tabuleiro).nome}, ${ol(n.mesa)} peças</a
        >`:T}
    <h2>Mesa nova</h2>
    <div class="kj__tabuleiros">
      ${xl.map(t=>{let n=r[t.id];return w`<button
          type="button"
          class="kj__botao"
          data-tabuleiro=${t.id}
          @click=${()=>Al(t.id,e)}
        >
          <strong>${t.nome}</strong>
          <small>${t.nivel} · ${t.posicoes.length} peças</small>
          <small>${n===void 0?`sem tempo ainda`:`melhor: ${Gi(n)}`}</small>
        </button>`})}
    </div>
    <h2>Opções</h2>
    <div class="kj__opcoes">
      ${Ml.map(([e,n])=>w`<label
            ><input
              type="checkbox"
              name=${e}
              .checked=${t[e]}
              @change=${t=>i({[e]:t.target.checked})}
            />
            ${n}</label
          >`)}
      <fieldset>
        <legend>Cor da mesa</legend>
        ${jl.map(([e,n])=>w`<label
              ><input
                type="radio"
                name="fundo"
                value=${e}
                .checked=${t.fundo===e}
                @change=${()=>i({fundo:e})}
              />
              ${n}</label
            >`)}
      </fieldset>
    </div>
  </main>`}function Pl(e,t){let{posicoes:n}=Sl(e.tabuleiro);Tl=[],El=``,sl(n,al(e.mesa),t)?wl===t?wl=null:wl===null||!pl(n,e.mesa,wl,t)?wl=t:(wl=null,ol(e.mesa)===0&&(Dl=Ki($c,e.tabuleiro,e.segundos))):El=`Essa peça está presa.`}function Fl(e,t,n){let{posicoes:r}=Sl(e.tabuleiro),i=al(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*Cl,s=(Math.max(...r.map(e=>e.y))+2)*2+a*Cl,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return w`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=Ui[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return T;let f=sl(r,i,u),p=(a-l.z)*Cl;return w`<button
        type="button"
        class="kj__peca"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${wl===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${Tl.includes(u)}
        @click=${()=>{Pl(e,u),nl(e),n()}}
      >
        ${zi(d.svg)}
      </button>`})}
  </div>`}function Il(e,t){let n=rl(),r=Sl(e.tabuleiro),i=ol(e.mesa),a=i>0&&hl(r.posicoes,e.mesa)===null,o=n=>()=>{wl=null,Tl=[],El=``,n(),nl(e),t()};return w`<main class="kj" data-fundo=${n.fundo}>
    <header class="kj__topo">
      <a href="#/kobijong">‹ Menu</a>
      <strong>${r.nome}</strong>
      <span data-restam=${i}>${i} peças</span>
      ${n.relogio?w`<span>${Gi(e.segundos)}</span>`:T}
    </header>
    ${i===0?w`<section class="kj__fim">
          <h2>Mesa limpa!</h2>
          <p>Em ${Gi(e.segundos)}${Dl?`, o seu melhor tempo.`:`.`}</p>
          <button
            type="button"
            class="kj__botao kj__botao--forte"
            @click=${()=>Al(e.tabuleiro,t)}
          >
            Jogar outra
          </button>
        </section>`:Fl(e,n,t)}
    <p class="kj__recado" role="status">
      ${a?`Não há par livre: embaralhe ou desfaça.`:El}
    </p>
    <footer class="kj__acoes">
      <button
        type="button"
        class="kj__botao"
        data-acao="desfazer"
        ?disabled=${e.mesa.fora.length===0||i===0}
        @click=${o(()=>ml(e.mesa))}
      >
        Desfazer
      </button>
      <button
        type="button"
        class="kj__botao"
        data-acao="dica"
        ?disabled=${i===0||a}
        @click=${o(()=>{Tl=hl(r.posicoes,e.mesa)??[]})}
      >
        Dica
      </button>
      <button
        type="button"
        class="kj__botao"
        data-acao="embaralhar"
        ?disabled=${i===0}
        @click=${o(()=>{gl(r.posicoes,e.mesa,Math.random)===null&&(El=`Estas peças não saem embaralhando: desfaça uma jogada.`)})}
      >
        Embaralhar
      </button>
    </footer>
  </main>`}function Ll(e,t){let n=e===`jogar`?tl():null;return n===null?Nl(t):Il(n,t)}var Rl=`jogos_memoria_partida`,zl=`jogos_memoria_recordes`,Bl=()=>O(Rl),Vl=e=>k(Rl,e),Hl={12:3,16:4,24:4};function Ul(e,t,n){let r=Yi(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:Yi([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}var Wl=e=>e.achadas.length===e.cartas.length;function Gl(e){e.viradas.length===2&&(e.viradas=[])}function Kl(e,t){if(Gl(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var ql=1200,Jl=!1,Yl;function Xl(){Jl=!1,clearTimeout(Yl)}function Zl(e,t){Vl(Ul(e,Ui.length,Math.random)),Xl(),y(`memoria/jogar`),t()}function Ql(e,t,n){Wl(e)||(clearTimeout(Yl),Kl(e,t),Wl(e)&&(Jl=Ki(zl,e.tamanho,e.jogadas)),Vl(e),e.viradas.length===2&&(Yl=setTimeout(()=>{Gl(e),Vl(e),n()},ql)),n())}function $l(e){let t=Bl(),n=A(zl);return Ka({classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!Wl(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(Hl).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${Xi(r,`jogada`,`jogadas`)}`,escolher:()=>Zl(t,e)}})})}function eu(e,t){let n=Hl[e.tamanho],r=e.cartas.length/n;return w`<main class="jg mm">
    ${j(`#/memoria`,`Menu`,Xi(e.jogadas,`jogada`,`jogadas`),Gi(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=Ui[n];return w`<button
          type="button"
          class="mm__carta"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>Ql(e,r,t)}
        >
          ${a?zi(o?.svg??``):T}
        </button>`})}
    </div>
    ${Wl(e)?qa(`Todos os pares!`,`Em ${Xi(e.jogadas,`jogada`,`jogadas`)} e ${Gi(e.segundos)}${Jl?`, o seu recorde`:``}.`,`Jogar outro`,()=>Zl(e.tamanho,t)):T}
  </main>`}var tu={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,peca:()=>w`${zi(Ui[1]?.svg??``)}`,tela:(e,t)=>{let n=e===`jogar`?Bl():null;return n===null?$l(t):eu(n,t)},esquecer:Xl,bater:()=>{let e=Bl();return e===null||Wl(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,Vl(e),!0)}},nu=`jogos_minas_partida`,ru=`jogos_minas_tempos`,iu=()=>O(nu),au=e=>k(nu,e),ou={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},su=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function cu(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var lu=e=>{let{largura:t,altura:n}=ou[e];return Array.from({length:t*n},(e,r)=>cu(r,t,n))};function uu(e,t){let{largura:n,altura:r}=ou[e.nivel],i=new Set(e.minas);return cu(t,n,r).filter(e=>i.has(e)).length}function du(e,t,n){let{largura:r,altura:i}=ou[e],a=r*i,o=lu(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function fu(e,t,n){let{largura:r,altura:i,minas:a}=ou[e],o=new Set([t,...cu(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=Yi(s,n).slice(0,a);if(du(e,new Set(r),t))return r}}var pu=e=>e.estado===`ganhou`||e.estado===`perdeu`;function mu(e,t){let{largura:n,altura:r,minas:i}=ou[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=cu(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function hu(e,t,n){if(pu(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=fu(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){mu(e,[t]);return}let{largura:r,altura:i}=ou[e.nivel],a=cu(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===uu(e,t)&&mu(e,a)}function gu(e,t){pu(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}var _u={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},vu=400,yu=!1,bu=!1,xu,Su=!1;function Cu(){clearTimeout(xu)}function wu(){yu=!1,bu=!1,Cu()}function Tu(e,t){au(su(e)),wu(),y(`minas/jogar`),t()}function Eu(e,t,n,r){pu(e)||(n?gu(e,t):hu(e,t,Math.random),e.estado===`ganhou`&&(bu=Ki(ru,e.nivel,e.segundos)),au(e),r())}function Du(e){let t=iu(),n=A(ru);return Ka({classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${_u[t.nivel]}`}:null,escolhas:Object.keys(ou).map(t=>{let r=n[t];return{id:t,nome:_u[t],detalhe:r===void 0?`${ou[t].minas} minas`:Gi(r),escolher:()=>Tu(t,e)}})})}function Ou(e,t){let{largura:n,altura:r,minas:i}=ou[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return w`<main class="jg cm">
    ${j(`#/minas`,`Menu`,`${i-o.size} minas`,Gi(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?uu(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return w`<button
          type="button"
          class="cm__casa"
          aria-label=${`Linha ${Math.floor(i/n)+1}, coluna ${i%n+1}: ${f}`}
          data-i=${i}
          data-numero=${l}
          ?data-aberta=${c}
          ?data-bandeira=${u}
          ?data-mina=${d}
          ?data-estourada=${e.estourada===i}
          @pointerdown=${n=>{Su=!1,Cu(),n.pointerType!==`mouse`&&(xu=setTimeout(()=>{Su=!0,Eu(e,i,!0,t)},vu))}}
          @pointerup=${Cu}
          @pointerleave=${Cu}
          @pointercancel=${Cu}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&Eu(e,i,!0,t)}}
          @click=${()=>{Su||Eu(e,i,yu&&!c,t),Su=!1}}
        >
          ${d?`✹`:u?`⚑`:c&&l>0?l:T}
        </button>`})}
    </div>
    ${pu(e)?qa(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${Gi(e.segundos)}${bu?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>Tu(e.nivel,t)):w`<div class="jg__acoes jg__largura">
            ${M(`bandeira`,`⚑ Pôr bandeiras`,()=>{yu=!yu,t()},{ligado:yu})}
          </div>`}
  </main>`}var ku={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,peca:()=>w`⚑`,tela:(e,t)=>{let n=e===`jogar`?iu():null;return n===null?Du(t):Ou(n,t)},esquecer:wu,bater:()=>{let e=iu();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,au(e),!0)}},Au=`jogos_sombra_partida`,ju=`jogos_sombra_recordes`,Mu=()=>O(Au),Nu=e=>k(Au,e),Pu={facil:{lado:5,muros:3,buracos:2,minimo:5,maximo:8},medio:{lado:6,muros:5,buracos:4,minimo:9,maximo:13},dificil:{lado:7,muros:8,buracos:6,minimo:14,maximo:24}},Fu=(e,t)=>t.buracos.includes(e.sombra),Iu=(e,t)=>e.eu===t.sol&&e.sombra===t.lua;function Lu(e,t,n){let r=Oo(e.eu,t,n.lado,n.lado);if(r===null||r===e.sombra||n.muros.includes(r)||n.buracos.includes(r))return null;let i=Ru(e,n);return{eu:r,sombra:i===null||i===r?e.sombra:i,anterior:t}}function Ru(e,t){if(e.anterior===null)return null;let n=Oo(e.sombra,e.anterior,t.lado,t.lado);return n===null||t.muros.includes(n)?null:n}function zu(e,t){let n=e=>`${e.eu}/${e.sombra}/${e.anterior}`,r=new Set([n(e)]),i=[{posicao:e,caminho:[]}];for(;i.length>0;){let e=[];for(let{posicao:a,caminho:o}of i){if(Iu(a,t))return o;for(let i of Eo){let s=Lu(a,i,t);s===null||Fu(s,t)||r.has(n(s))||(r.add(n(s)),e.push({posicao:s,caminho:[...o,i]}))}}i=e}return null}function Bu(e,t){let{lado:n,muros:r,buracos:i,minimo:a,maximo:o}=Pu[e],s=Array.from({length:n*n},(e,t)=>t);for(;;){let c=Yi(s,t),[l,u,d,f]=c,p={lado:n,muros:c.slice(4,4+r),buracos:c.slice(4+r,4+r+i),sol:d,lua:f},ee={eu:l,sombra:u,anterior:null},te=zu(ee,p);if(!(te===null||te.length<a||te.length>o))return{...ee,nivel:e,mapa:p,inicio:ee,meta:te.length,passos:0,historico:[]}}}var Vu=({eu:e,sombra:t,anterior:n})=>({eu:e,sombra:t,anterior:n});function Hu(e,t){if(Iu(e,e.mapa)||Fu(e,e.mapa))return!1;let n=Lu(e,t,e.mapa);return n!==null&&(e.historico.push(Vu(e)),Object.assign(e,n),e.passos+=1,!0)}function Uu(e){let t=e.historico.pop();t&&Object.assign(e,t)}function Wu(e){Object.assign(e,Vu(e.inicio),{historico:[]})}var Gu={cima:`↑`,direita:`→`,baixo:`↓`,esquerda:`←`},Ku=!1;function qu(){Ku=!1}function Ju(e,t){Nu(Bu(e,Math.random)),qu(),y(`sombra/jogar`),t()}function Yu(e,t,n){t(),Nu(e),n()}function Xu(e,t,n){Yu(e,()=>{Hu(e,t)&&Iu(e,e.mapa)&&(Ku=Ki(ju,e.nivel,e.passos))},n)}function Zu(e){let t=Mu(),n=A(ju);return Ka({classe:`so`,nome:`Sombra`,regra:`A sua sombra repete o passo que você deu antes. Você não pisa em buraco; ela cai. Ponha você no sol e a sombra na lua ao mesmo tempo, em poucos passos.`,continuar:t!==null&&!Iu(t,t.mapa)?{href:`#/sombra/jogar`,texto:`Continuar: ${Po[t.nivel]}`}:null,escolhas:No.map(t=>{let r=n[t];return{id:t,nome:Po[t],detalhe:r===void 0?`sem recorde`:`melhor: ${r}`,escolher:()=>Ju(t,e)}})})}function Qu(e,t){let{mapa:n}=e,r=Ru(e,n),i=r!==null&&n.buracos.includes(r),a=Fu(e,n);return w`<main class="jg so">
    ${j(`#/sombra`,`Menu`,Xi(e.passos,`passo`,`passos`),`meta ${e.meta}`)}
    ${Fo(`so__terreno`,n.lado,e.eu,t=>{let r=n.muros.includes(t)?`muro`:n.buracos.includes(t)?`buraco`:t===n.sol?`sol`:t===n.lua?`lua`:``,o=t===n.sol?`☀`:t===n.lua?`☾`:T,s=e.anterior===null?``:Gu[e.anterior];return{marca:r,nome:t===e.eu?`você`:t===e.sombra?`a sombra`:r||`chão`,conteudo:t===e.eu?w`<span class="so__eu"></span>`:t===e.sombra?w`<span class="so__sombra" ?data-perigo=${i||a}>${s}</span>`:o}},n=>Xu(e,n,t))}
    ${Iu(e,n)?qa(`Sol e lua!`,Ja(e.passos,e.meta,Ku),`Jogar outro`,()=>Ju(e.nivel,t)):w`<p class="jg__aviso" role="status">
              ${a?`A sombra caiu. Desfaça ou recomece.`:i?`Cuidado: o próximo passo da sombra é um buraco.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${M(`desfazer`,`Desfazer`,()=>Yu(e,()=>Uu(e),t),{desligado:e.historico.length===0})}
              ${M(`recomecar`,`Recomeçar`,()=>Yu(e,()=>Wu(e),t),{desligado:e.historico.length===0})}
            </div>`}
  </main>`}var $u={id:`sombra`,nome:`Sombra`,frase:`A sua sombra anda um passo atrasada.`,grupo:`Raciocínio`,peca:()=>w`☾`,tela:(e,t)=>{let n=e===`jogar`?Mu():null;return n===null?Zu(t):Qu(n,t)},esquecer:qu,tecla:(e,t)=>{let n=Ao(e),r=Mu();return n===null||r===null?!1:(Xu(r,n,t),!0)}},ed=`jogos_sonar_partida`,td=`jogos_sonar_recordes`,nd=()=>O(ed),rd=e=>k(ed,e),id={facil:{lado:5,pedras:2,meta:5},medio:{lado:6,pedras:3,meta:7},dificil:{lado:7,pedras:4,meta:10}};function ad(e,t,n){return Math.min(...e.map(e=>Math.abs(e%n-t%n)+Math.abs(Math.floor(e/n)-Math.floor(t/n))))}function od(e,t){let{lado:n,pedras:r}=id[e];return{nivel:e,pedras:Yi(Array.from({length:n*n},(e,t)=>t),t).slice(0,r),sondas:[],provas:[],marcas:[],erros:0,resolvida:!1}}var sd=e=>e.sondas.length+2*e.erros,cd=(e,t)=>e.sondas.includes(t)||e.provas.includes(t);function ld(e,t){!e.resolvida&&!cd(e,t)&&e.sondas.push(t)}function ud(e,t){e.resolvida||(e.marcas.includes(t)?e.marcas=e.marcas.filter(e=>e!==t):e.marcas.length<id[e.nivel].pedras&&e.marcas.push(t))}function dd(e){let{lado:t,pedras:n}=id[e.nivel];if(e.resolvida||e.marcas.length!==n)return null;let r=Array.from({length:t*t},(e,t)=>t).filter(n=>ad(e.marcas,n,t)!==ad(e.pedras,n,t)),i=r.find(t=>!cd(e,t))??r[0];return i===void 0?(e.resolvida=!0,null):(e.erros+=1,cd(e,i)||e.provas.push(i),i)}var fd=!1,pd=``,md=!1;function hd(){fd=!1,pd=``,md=!1}function gd(e,t){rd(od(e,Math.random)),hd(),y(`sonar/jogar`),t()}function _d(e,t,n){pd=``,t(),rd(e),n()}function vd(e){let t=nd(),n=A(td);return Ka({classe:`sn`,nome:`Sonar`,regra:`Há pedras escondidas no mar. Cada sondagem diz só a quantos passos (para os lados e para cima ou baixo) está a mais próxima. Descubra onde estão, marque e confira, gastando pouco.`,continuar:t!==null&&!t.resolvida?{href:`#/sonar/jogar`,texto:`Continuar: ${Po[t.nivel]}`}:null,escolhas:No.map(t=>{let r=n[t];return{id:t,nome:Po[t],detalhe:r===void 0?`${id[t].pedras} pedras`:`melhor: ${r}`,escolher:()=>gd(t,e)}})})}function yd(e,t){let{lado:n,pedras:r,meta:i}=id[e.nivel],a=n=>()=>_d(e,()=>fd?ud(e,n):ld(e,n),t);return w`<main class="jg sn">
    ${j(`#/sonar`,`Menu`,`gasto ${sd(e)}`,`meta ${i}`)}
    <div class="sn__mar jg__largura" style=${`--lado:${n}`}>
      ${Array.from({length:n*n},(t,r)=>{let i=cd(e,r),o=e.marcas.includes(r),s=e.resolvida&&e.pedras.includes(r),c=i?ad(e.pedras,r,n):null;return w`<button
          type="button"
          class="sn__casa"
          data-i=${r}
          ?data-sonda=${i}
          ?data-prova=${e.provas.includes(r)}
          ?data-marca=${o}
          ?data-pedra=${s}
          aria-label=${`Linha ${Math.floor(r/n)+1}, coluna ${r%n+1}: ${c===null?`sem sondar`:`${c} passos`}${o?`, marcada`:``}`}
          @click=${a(r)}
        >
          ${c??(o?`◆`:T)}
        </button>`})}
    </div>
    ${e.resolvida?qa(`Achou!`,Ja(sd(e),i,md),`Jogar outro`,()=>gd(e.nivel,t)):w`<p class="jg__aviso" role="status">
              ${pd||`Marcadas ${e.marcas.length} de ${r}.`}
            </p>
            <div class="jg__acoes jg__largura">
              ${M(`sondar`,`Sondar`,()=>{fd=!1,t()},{ligado:!fd})}
              ${M(`marcar`,`Marcar ◆`,()=>{fd=!0,t()},{ligado:fd})}
              ${M(`conferir`,`Conferir`,()=>_d(e,()=>{dd(e)===null?e.resolvida&&(md=Ki(td,e.nivel,sd(e))):pd=`Não é aí: veja a casa com a borda vermelha. Custou 2.`},t),{desligado:e.marcas.length!==r})}
            </div>`}
  </main>`}var bd={id:`sonar`,nome:`Sonar`,frase:`Sonde o mar e descubra onde estão as pedras.`,grupo:`Raciocínio`,peca:()=>w`◎`,tela:(e,t)=>{let n=e===`jogar`?nd():null;return n===null?vd(t):yd(n,t)},esquecer:hd},xd=`jogos_sudoku_partida`,Sd=`jogos_sudoku_opcoes`,Cd=`jogos_sudoku_tempos`,wd={relogio:!0,marcarRepetidos:!0,conferir:!1},Td=()=>O(xd),Ed=e=>k(xd,e),Dd=()=>({...wd,...O(Sd)}),Od=e=>k(Sd,e),kd=[1,2,3,4,5,6,7,8,9],P=Array.from({length:81},(e,t)=>t),Ad=[0,1,2,3,4,5,6,7,8].flatMap(e=>[P.filter(t=>Math.floor(t/9)===e),P.filter(t=>t%9===e),P.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),jd=P.map(e=>[...new Set(Ad.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]);function Md(e,t){let n=new Set(jd[t]?.map(t=>e[t]));return kd.filter(e=>!n.has(e))}function Nd(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function Pd(e){let t=null;for(let n of P){if(e[n]!==0)continue;let r=Md(e,n);if((t===null||r.length<t.opcoes.length)&&(t={casa:n,opcoes:r}),r.length<2)break}return t}function Fd(e,t=2){let n=[...e],r=0,i=()=>{let e=Pd(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function Id(e){let t=P.map(()=>0),n=()=>{let r=Pd(t);if(r===null)return!0;for(let i of Nd(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function Ld(e){let t=P.map(t=>e[t]===0?Md(e,t):[]);for(let e of P){let[n,r]=t[e]??[];if(n!==void 0&&r===void 0)return[e,n]}for(let e of Ad)for(let n of kd){let[r,i]=e.filter(e=>t[e]?.includes(n));if(r!==void 0&&i===void 0)return[r,n]}return null}function Rd(e){let t=[...e];for(let e=Ld(t);e!==null;e=Ld(t))t[e[0]]=e[1];return!t.includes(0)}var zd={facil:40,medio:31,dificil:24};function Bd(e,t,n){let r=[...e],i=81;for(let e of Nd(P,n)){if(i<=zd[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?Fd(r)===1:Rd(r))?--i:r[e]=n}return r}function Vd(e,t){let n=Id(t),r=Bd(n,e,t);for(let i=0;i<20&&e===`dificil`&&Rd(r);i++)n=Id(t),r=Bd(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:P.map(()=>0),historico:[],segundos:0,dicas:0}}function Hd(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function Ud(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){Hd(e,[[t,0,0]]);return}let r=(jd[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});Hd(e,[[t,n,0],...r])}function Wd(e,t,n){e.dados[t]===0&&e.valores[t]===0&&Hd(e,[[t,0,(e.notas[t]??0)^1<<n]])}function Gd(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||Hd(e,[[t,0,0]])}function Kd(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}function qd(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:P.find(n);return r===void 0?null:(Ud(e,r,e.solucao[r]??0),e.dicas+=1,r)}function Jd(e){return new Set(P.filter(t=>e[t]!==0&&jd[t]?.some(n=>e[n]===e[t])))}function Yd(e){return e.valores.every((t,n)=>t===e.solucao[n])}var Xd=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],Zd=e=>Xd.find(([t])=>t===e)?.[1]??e,Qd=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],F=null,$d=!1,ef=!1;function tf(){F=null,$d=!1,ef=!1}function nf(){let e=Td();return e===null||Yd(e)?!1:(e.segundos+=1,Ed(e),Dd().relogio)}function rf(e,t){Ed(Vd(e,Math.random)),tf(),y(`sudoku/jogar`),t()}function af(e,t,n){Yd(e)||(t(),Yd(e)&&e.dicas===0&&(ef=Ki(Cd,e.nivel,e.segundos)),Ed(e),n())}function of(e,t){F!==null&&($d?Wd(e,F,t):Ud(e,F,t))}var sf={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function cf(e,t){let n=Td();if(n===null)return!1;let r=sf[e];if(r!==void 0)F=F===null?0:(F+r+81)%81,t();else if(/^[1-9]$/.test(e))af(n,()=>of(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)af(n,()=>F!==null&&Gd(n,F),t);else if(e.toLowerCase()===`n`)$d=!$d,t();else return!1;return!0}function lf(e){let t=Dd(),n=Td(),r=A(Cd);return w`<main class="sd">
    <header class="sd__topo">
      <a href="#/home">‹ Jogos</a>
      <h1>Sudoku</h1>
    </header>
    <p class="sd__largura">
      Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.
    </p>
    ${n!==null&&!Yd(n)?w`<a class="sd__botao sd__botao--forte sd__largura" href="#/sudoku/jogar"
          >Continuar: ${Zd(n.nivel)}</a
        >`:T}
    <h2 class="sd__largura">Jogo novo</h2>
    <div class="sd__niveis sd__largura">
      ${Xd.map(([t,n])=>{let i=r[t];return w`<button
          type="button"
          class="sd__botao"
          data-nivel=${t}
          @click=${()=>rf(t,e)}
        >
          <strong>${n}</strong>
          <small>${i===void 0?`sem tempo ainda`:`melhor: ${Gi(i)}`}</small>
        </button>`})}
    </div>
    <h2 class="sd__largura">Opções</h2>
    <div class="sd__opcoes sd__largura">
      ${Qd.map(([n,r])=>w`<label
            ><input
              type="checkbox"
              name=${n}
              .checked=${t[n]}
              @change=${r=>{Od({...t,[n]:r.target.checked}),e()}}
            />
            ${r}</label
          >`)}
    </div>
  </main>`}function uf(e,t,n){let r=t.marcarRepetidos?Jd(e.valores):new Set,i=new Set(F===null?[]:jd[F]),a=F===null?0:e.valores[F];return w`<div class="sd__grade">
    ${e.valores.map((o,s)=>{let c=e.dados[s]!==0,l=r.has(s)||t.conferir&&o!==0&&o!==e.solucao[s],u=e.notas[s]??0;return w`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${o===0?`vazia`:o}`}
        aria-pressed=${F===s}
        data-i=${s}
        data-valor=${o}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${o!==0&&o===a}
        ?data-errada=${l}
        @click=${()=>{F=s,n()}}
      >
        ${o===0?u===0?T:w`<span class="sd__notas"
                >${kd.map(e=>w`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function df(e,t){let n=Dd(),r=Yd(e),i=n=>()=>af(e,n,t);return w`<main class="sd">
    <header class="sd__topo">
      <a href="#/sudoku">‹ Menu</a>
      <strong>${Zd(e.nivel)}</strong>
      <span>${n.relogio?Gi(e.segundos):T}</span>
    </header>
    ${uf(e,n,t)}
    ${r?w`<section class="sd__fim" role="status">
          <h2>Resolvido!</h2>
          <p>
            Em ${Gi(e.segundos)}${ef?`, o seu melhor tempo`:``}${e.dicas>0?`, com ${e.dicas} ${e.dicas===1?`dica`:`dicas`}`:``}.
          </p>
          <button
            type="button"
            class="sd__botao sd__botao--forte"
            @click=${()=>rf(e.nivel,t)}
          >
            Jogar outro
          </button>
        </section>`:w`<div class="sd__acoes sd__largura">
            <button
              type="button"
              class="sd__botao"
              data-acao="desfazer"
              ?disabled=${e.historico.length===0}
              @click=${i(()=>Kd(e))}
            >
              Desfazer
            </button>
            <button
              type="button"
              class="sd__botao"
              data-acao="apagar"
              @click=${i(()=>F!==null&&Gd(e,F))}
            >
              Apagar
            </button>
            <button
              type="button"
              class="sd__botao"
              data-acao="anotar"
              aria-pressed=${$d}
              @click=${()=>{$d=!$d,t()}}
            >
              Anotar
            </button>
            <button
              type="button"
              class="sd__botao"
              data-acao="dica"
              @click=${i(()=>{F=qd(e,F)})}
            >
              Dica
            </button>
          </div>
          <div class="sd__numeros sd__largura">
            ${kd.map(t=>w`<button
                  type="button"
                  class="sd__botao"
                  data-numero=${t}
                  ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                  @click=${i(()=>of(e,t))}
                >
                  ${t}
                </button>`)}
          </div>`}
  </main>`}function ff(e,t){let n=e===`jogar`?Td():null;return n===null?lf(t):df(n,t)}var pf=(e,t)=>Tn`
  <path d="M10 64 V34 C10 6 54 6 54 34 V64 Z" fill=${e}></path>
  <circle cx="23" cy="30" r="4" fill="#1d1208"></circle>
  <circle cx="41" cy="30" r="4" fill="#1d1208"></circle>
  <ellipse cx="32" cy="42" rx="10" ry="7" fill=${t}></ellipse>
  <rect x="27" y="49" width="10" height="7" rx="1" fill="#fff"></rect>`,mf=Tn`
  <path d="M38 20 q8 -14 16 -8" stroke="#7a5a2b" stroke-width="4" fill="none"></path>
  <circle cx="55" cy="11" r="5" fill="#f28c28"></circle>
  <circle cx="31" cy="40" r="22" fill="#26262e"></circle>
  <circle cx="23" cy="32" r="5" fill="#6b6b7a"></circle>`,hf={toupeira:pf(`#8a5a3c`,`#e8a09a`),dourada:pf(`#e0a100`,`#fbe3a0`),bomba:mf},gf=e=>w`<svg viewBox="0 0 64 64" aria-hidden="true">${hf[e]}</svg>`,_f=`jogos_toupeiras_recordes`,vf=6e4,yf=3e3,bf=()=>({resta:vf,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),xf=e=>Math.min(5,1+Math.floor(e.seguidas/5)),Sf=e=>1-e.resta/vf;function Cf(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*Sf(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[Ji(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*Sf(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function wf(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-yf),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*xf(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var Tf={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},Ef=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],I=null,Df=null;function Of(){Df?.parar(),Df=null,I=null}function kf(e){Df?.parar(),I={rodada:bf(),parada:!1,recorde:!1},Df=Ga(t=>{let n=I;n===null||n.parada||n.rodada.resta<=0||(Cf(n.rodada,t,Math.random),Af(),e())},()=>{I!==null&&(I.parada=!0),e()}),e()}function Af(){I===null||I.rodada.resta>0||(I.recorde=qi(`jogos_toupeiras_recordes`,`minuto`,I.rodada.pontos)||I.recorde)}function jf(e,t){I===null||I.parada||(wf(I.rodada,e),Af(),t())}function Mf(e){let t=A(_f).minuto;return Ka({classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{Of(),y(`toupeiras/jogar`),e()}}]})}function Nf(e){I===null&&kf(e);let t=I,n=t.rodada;return w`<main class="jg tp">
    ${j(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${xf(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return w`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${Ef[r]}: ${i?Tf[i.tipo]:`vazia`}`}
          @pointerdown=${()=>jf(r,e)}
          @click=${t=>{t.detail===0&&jf(r,e)}}
        >
          ${i?gf(i.tipo):T}
        </button>`})}
    </div>
    ${n.resta<=0?qa(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>kf(e)):w`<div class="jg__acoes jg__largura">
            ${M(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()})}
          </div>`}
  </main>`}var Pf=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,peca:()=>w`9`,tela:ff,esquecer:tf,bater:nf,tecla:cf},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,peca:()=>w`${zi(Ui[0]?.svg??``)}`,tela:Ll,esquecer:Ol,bater:kl},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,peca:()=>w`${zi(Wi[0]?.svg??``)}`,tela:Ua,esquecer:ja},ku,Ks,tu,Ts,{id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,peca:()=>gf(`toupeira`),tela:(e,t)=>e===`jogar`?Nf(t):Mf(t),esquecer:Of,tecla:(e,t)=>{let n=Ef.indexOf(e);return n<0?!1:(jf(n,t),!0)}},To,bd,Xc,bc,os,$u],Ff=Li({frases:()=>E,marca:t.displayName,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:{projetos:{loja:{versao:`2.0.11`,build:`2026-12-05T22:09:46.633Z`},bioma:{versao:`2.0.0`,build:`2026-12-08T22:27:52.361Z`},admin:{versao:`2.0.16`,build:`2026-12-08T22:27:52.361Z`},note:{versao:`2.0.7`,build:`2026-12-05T22:25:26.921Z`},ui:{versao:`2.0.28`,build:`2026-12-08T22:15:39.953Z`},dev:{versao:`2.0.27`,build:`2026-12-08T21:56:34.715Z`},corretor:{versao:`2.0.7`,build:`2026-12-08T20:14:51.788Z`},gota:{versao:`0.1.4`,build:`2026-12-08T20:04:25.297Z`},jogos:{versao:`2.0.4`,build:`2026-12-08T22:12:59.005Z`},org:{versao:`2.0.6`,build:`2026-12-05T22:41:29.085Z`},vendas:{versao:`2.0.8`,build:`2026-12-05T22:47:03.933Z`},sql:{versao:`3.54.1`,build:`2026-12-04T20:08:58.000Z`}},componentesUi:96,pacotes:[{nome:`@kobi/admin`,versao:`2.0.16`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.7`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.27`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.4`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.4`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.11`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.7`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.6`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.8`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.28`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151463,testes:58},admin:{arquivos:82,linhas:23317,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:72,linhas:15759,testes:8},vendas:{arquivos:16,linhas:1658,testes:1},jogos:{arquivos:83,linhas:8036,testes:14},dev:{arquivos:44,linhas:13038,testes:20},ui:{arquivos:432,linhas:67191,testes:116},bioma:{arquivos:163,linhas:50265,testes:74}},atividade:{loja:[0,0,0,0,0,0,8,77,79,90,48,11],admin:[6,28,23,23,15,17,13,18,10,19,25,22],note:[14,43,29,45,17,8,2,9,6,14,33,11],org:[0,0,28,47,7,3,1,8,7,14,38,9],corretor:[0,0,0,0,0,0,0,0,0,27,35,8],gota:[0,0,0,0,0,0,0,0,0,0,14,25],vendas:[0,0,0,0,0,0,7,11,7,13,15,8],jogos:[0,0,0,0,0,0,0,0,0,0,0,23],dev:[3,13,22,15,18,26,17,33,29,20,37,23],ui:[11,20,20,26,11,8,3,18,18,22,41,10],bioma:[9,24,45,27,17,25,18,34,45,34,80,52]}}.projetos.jogos?.build.slice(0,4)??``,tema:{temaAtual:xi,alternarTema:Ci}}),If=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function Lf(e){return w`<a class="jogo" href=${`#/${e.id}`}>
    <span class="jogo__peca" aria-hidden="true">${e.peca()}</span>
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function Rf(e,t,n){return w`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function zf(){return w`
    <p class="intro">${E.home.sub}</p>
    ${If.map(e=>{let t=Pf.filter(t=>t.grupo===e);return t.length===0?T:w`<h2 class="secao">${e}</h2>
            <div class="jogos">${t.map(Lf)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${Rf(`ajustes`,`accessible`,E.modulos.ajustes)}
      ${Rf(`sobre`,`info-circle`,E.modulos.sobre)}
    </div>
  `}var Bf={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Vers\xE3o ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`V\xE1 para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} op\xE7\xF5es selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do c\xF3digo.`,page:e=>`P\xE1gina ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cart\xF5es selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}\u2013${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} n\xE3o tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posi\xE7\xE3o ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posi\xE7\xE3o ${t} de ${n}. Use as setas para mover, Espa\xE7o para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posi\xE7\xE3o ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`m\xEDnimo ${e}, m\xE1ximo ${t}, \xFAltimo ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,valueMissing:`Preencha este campo.`,yes:`Sim`},Vf={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}\u2013${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,valueMissing:`Please fill out this field.`,yes:`Yes`};function Hf(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Uf(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Hf(t)}T${n}:${r}`}function Wf(e=new Date){return Hf(e).slice(0,7)}function Gf(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Hf(new Date(n,r-1,i+t))}function Kf(e,t){return new Date(e,t,0).getDate()}function qf(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Kf(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Jf(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Yf(e,t){return Gf(e,-((Jf(e)-t+7)%7))}function Xf(e,t){let n=Yf(e,t);return Array.from({length:7},(e,t)=>Gf(n,t))}var Zf=1;function Qf(e,t){let n=Hf(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Xf(n,Zf);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Wf(t);return{de:`${e}-01`,ate:qf(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var $f=[`pt-BR`,`en`,`es-ES`];function ep(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function tp(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=$f.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=ep(e);return $f.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var np={decimal:`,`,milhar:`.`};function rp(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var ip=[`B`,`KB`,`MB`,`GB`,`TB`];function ap(e,t=np){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),ip.length-1),r=n===0?0:1;return`${rp(e/1024**n,r,r,t)} ${ip[n]}`}var op=`\xA0`;function sp(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function cp(e,t){return`${e}${op}${t}`}var lp=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,up=(e,t)=>`${e}:${t}`,dp=e=>e%12||12,fp=(e,t)=>(n,r)=>`${dp(n)}:${r}${op}${n<12?e:t}`,pp=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,mp={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:lp,entreDataEHora:`, `,hora12:fp(`AM`,`PM`),hora24:lp,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${pp(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} \u2013 ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:sp},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:fp(`AM`,`PM`),entreDataEHora:`, `,hora12:fp(`AM`,`PM`),hora24:lp,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${pp(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} \u2013 ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${op}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:cp},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:up,entreDataEHora:`, `,hora12:fp(`a.${op}m.`,`p.${op}m.`),hora24:up,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${pp(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}\u2013${t} ${n} ${r}`}};function hp(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function gp(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var _p=e=>e===void 0||e===0||Number.isNaN(e),vp=e=>(Jf(e)+6)%7,yp=class{constructor(e){this.c=e}c;decimal(e,t,n){return rp(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return rp(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return ap(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=rp(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(vp(e)+1)}inicialDe(e){return this.inicial(vp(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=gp(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return _p(e)?``:this.dataDeISO(Hf(e))}diaMes(e){if(e===void 0||e===``)return``;let t=gp(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(_p(e))return``;let t=Uf(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=hp(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=hp(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=hp(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return _p(e)?``:this.comMes(Hf(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=hp(e),[a,o,s]=hp(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} \u2013 ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Hf(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=Qf(`semana`,t);return this.faixa(e,n)}let[n,r]=hp(Hf(t));return e===`mes`?this.mesEAno(n,r):String(n)}},bp=new Map;function xp(e){let t=tp(e),n=bp.get(t);return n===void 0&&(n=new yp(mp[t]),bp.set(t,n)),n}xp(`pt-BR`);var Sp={pt:()=>ui(()=>import(`./pt-BR.KSNNHFU6-DVrSER9D.js`),[],import.meta.url),en:()=>ui(()=>import(`./en.JTZGPPG5-BR6Aus3l.js`),[],import.meta.url),es:()=>ui(()=>import(`./es-ES.UR632WR7-D-MYGx8n.js`),[],import.meta.url)},Cp=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,wp=(()=>{let e=new Map;return Cp.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Cp.split(`|`).indexOf(`|`)),e})(),L={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},Tp=2097152,Ep={es:{ñ:[`n`,1]}},Dp={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Op={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},kp=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Ap=`ءأؤإئا`,jp=`αβγδεζηθικλμνξοπρστυφχψω`,Mp=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Np=`ぁぃぅぇぉっゃゅょゎゕゖ`,Pp=`あいうえおつやゆよわかけ`,Fp=e=>e!==e.toLowerCase();function Ip(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Lp=e=>/\p{M}/u.test(e);function Rp(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=Ep[t]??{},s=(e,t)=>e*Tp+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Fp(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(L.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(L.Digito,65536+Ip(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(Ip(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(L.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(L.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(L.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(L.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(L.Ideograma,65536+r));continue}let f=kp.indexOf(i);if(f>=0){c(s(L.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Ap.indexOf(t);t===`آ`?(c(s(L.Arabe,1575),0),c(s(L.Arabe,1575),Ap.indexOf(`ا`))):e>=0?c(s(L.Arabe,1575),e):c(s(L.Arabe,r));continue}let p=wp.get(t);if(p!==void 0){c(s(L.Pontuacao,p));continue}let ee=[...i.normalize(`NFKD`)],te=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,ne=ee.filter(Lp).map(e=>e.codePointAt(0)??0),re=ee.filter(e=>!Lp(e)),m=ne.reduce((e,t)=>e*1024+(t&1023),0);if(re.length===0)for(let e of ne)l(e);else re.forEach((t,n)=>{let r=n===0?m:0,i=a+te,l=zp(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function zp(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(L.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(L.Digito,65536+Ip(i))];let a=n[e];if(a!==void 0)return[t(L.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Dp[e];if(o!==void 0)return[t(L.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Op[e];if(s!==void 0)return[...s].map(e=>t(L.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(L.Latina,4096+i)];let c=jp.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(L.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(L.Grega,4096+i)];let l=kp.indexOf(e);if(l>=0)return[t(L.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(L.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(L.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(L.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Mp.get(i);if(a===void 0)return[t(L.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Np.indexOf(n);return i>=0&&(n=Pp[i]??n),[t(L.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(L.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(L.Simbolo,i)]:[t(L.Outra,i)]}var Bp=new Map;function Vp(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=Bp.get(n);return r===void 0&&(Bp.size>2e4&&Bp.clear(),r=Rp(e,t),Bp.set(n,r)),r}function Hp(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Up(e,t){return e<t?-1:+(e>t)}function Wp(e,t,n,r={}){let{lingua:i}=ep(tp(e)),a={lingua:i,numerico:r.numerico===!0},o=Vp(t,a),s=Vp(n,a);return Hp(o.primario,s.primario)||Hp(o.secundario,s.secundario)||Hp(o.terciario,s.terciario)||Up(t,n)}var Gp=new Set,Kp=new Map,qp,Jp=new Map,Yp=`ltr`,Xp=`en`,Zp=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;Zp&&(Yp=document.documentElement.dir||`ltr`,Xp=document.documentElement.lang||navigator.language,$p(Xp),new MutationObserver(()=>{let e=em(document.documentElement.lang||navigator.language);e===void 0?tm():e.then(tm)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function Qp(...e){for(let t of e){let e=t.$code.toLowerCase(),n=Kp.get(e);Kp.set(e,n?{...n,...t}:t),qp??=t}tm()}function $p(e){em(e)}function em(e){let t=ep(e).lingua.toLowerCase();if(Kp.has(t))return;let n=Sp[t];if(n===void 0)return;let r=Jp.get(t);return r===void 0&&(r=n().then(e=>Qp(e.default),e=>console.error(`Kobi Kit: os r\xF3tulos de "${t}" n\xE3o chegaram.`,e)),Jp.set(t,r)),r}function tm(){Zp&&(Yp=document.documentElement.dir||`ltr`,Xp=document.documentElement.lang||navigator.language,$p(Xp));for(let e of Gp)e.requestUpdate()}function nm(e){let t=ep(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?Kp.get(`${n}-${r}`):void 0,idioma:Kp.get(n)}}var rm=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){Gp.add(this.host),this.host.lang&&$p(this.host.lang)}hostDisconnected(){Gp.delete(this.host)}dir(){return`${this.host.dir||Yp}`.toLowerCase()}lang(){return`${this.host.lang||Xp}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=nm(r);return!!(i?.[e]??a?.[e]??(n?qp?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=nm(this.lang()),i=n?.[e]??r?.[e]??qp?.[e];return i===void 0?(console.error(`Nenhuma tradu\xE7\xE3o encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return xp(this.lang())}comparar(e,t,n){return Wp(this.lang(),e,t,n)}};Qp(Vf);var im=Vf,am,om=({a:class extends rm{static#e=am=()=>(Qp(im),this)}}.a,am());Qp(Bf);var sm=x`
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
`,cm=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function lm(e){return typeof e==`string`&&cm.includes(e)}function um(e,t){if(lm(e))return e;if(lm(t))return t}var dm=x`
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
`,fm={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},pm=e=>(...t)=>({_$litDirective$:e,values:t}),mm=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},hm=pm(class extends mm{constructor(e){if(super(e),e.type!==fm.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return $e}}),gm=x`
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
`,_m={attribute:!0,type:String,converter:Oe,reflect:!1,hasChanged:ke},vm=(e=_m,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function R(e){return(t,n)=>typeof n==`object`?vm(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function ym(e){return R({...e,state:!0,attribute:!1})}var bm=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function xm(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return bm(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return bm(n,r,{get(){return a(this)}})}}var Sm=new WeakMap,Cm=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=Sm.get(this);r?r.push(t):Sm.set(this,[t])})};function wm(e,t,n){let r=Sm.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||Oe,c=(typeof s==`function`?s:s?.fromAttribute??Oe.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var Tm=new WeakMap;function Em(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=Tm.get(this);i?i.push(t):Tm.set(this,[t])})}}function Dm(e,t){let n=Tm.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var Om=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function km(e){return{...Object.fromEntries(Om.map(t=>[t,e[t]===!0])),valid:!Om.some(t=>e[t])}}var Am=class{states=void 0;#e;#t=km({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=km(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function jm(e){return typeof e.attachInternals==`function`?e.attachInternals():new Am(e)}var Mm,Nm,Pm,Fm,Im,Lm,Rm,z=class extends (Pm=gt,Nm=[R()],Mm=[R()],Pm){constructor(){super(),g(this,`_internals`),v(this,Im,m(Fm,8,this)),m(Fm,11,this),v(this,Lm,m(Fm,12,this)),m(Fm,15,this),v(this,Rm,!1),g(this,`initialReflectedProperties`,new Map),this._internals=jm(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ae(this,Rm)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),oe(this,Rm,!0)),wm(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){Dm(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Fm=p(Pm),Im=new WeakMap,Lm=new WeakMap,Rm=new WeakMap,h(Fm,4,`dir`,Nm,z,Im),h(Fm,4,`lang`,Mm,z,Lm),re(Fm,z),g(z,`version`,`0.0.0`),g(z,`dependencies`,{});var zm,Bm,Vm,Hm,Um,B,Wm,Gm,Km,qm,Jm=class extends (Um=z,Hm=[R({reflect:!0})],Vm=[R({reflect:!0})],Bm=[R({type:Boolean,reflect:!0})],zm=[R({type:Boolean,reflect:!0})],Um){constructor(){super(...arguments),v(this,Wm,m(B,8,this,``)),m(B,11,this),v(this,Gm,m(B,12,this,`primary`)),m(B,15,this),v(this,Km,m(B,16,this,!1)),m(B,19,this),v(this,qm,m(B,20,this,!1)),m(B,23,this)}render(){return S`
      <span
        part="base"
        class=${hm({badge:!0,[`tema--${um(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};B=p(Um),Wm=new WeakMap,Gm=new WeakMap,Km=new WeakMap,qm=new WeakMap,h(B,4,`tema`,Hm,Jm,Wm),h(B,4,`variant`,Vm,Jm,Gm),h(B,4,`pill`,Bm,Jm,Km),h(B,4,`pulse`,zm,Jm,qm),re(B,Jm),g(Jm,`styles`,[gm,dm,sm]);var Ym=x`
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
`,Xm=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},{I:Zm}=pt,Qm=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,$m=e=>e.strings===void 0,eh={},th=(e,t=eh)=>e._$AH=t,nh=x`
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
`,rh={name:`default`,resolver:(e,t)=>a(`assets/icons/${t}/${e}.svg`)},ih=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>a(`assets/${e}/${t}.svg`)})),ah={caret:`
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
  `},oh=[rh,{name:`system`,resolver:e=>e in ah?`data:image/svg+xml,${encodeURIComponent(ah[e])}`:``},...ih],sh=[];function ch(e){sh.push(e)}function lh(e){sh=sh.filter(t=>t!==e)}function uh(e){return oh.find(t=>t.name===e)}var dh=Symbol(),fh=Symbol(),ph,mh=new Map,hh,gh,_h,vh,yh,bh,xh,Sh,Ch,V,wh,Th,Eh,Dh,Oh,kh,H=class extends (Ch=z,Sh=[ym()],xh=[R({reflect:!0})],bh=[R()],yh=[R()],vh=[R({reflect:!0})],_h=[R({reflect:!0})],gh=[Em(`label`)],hh=[Em([`name`,`src`,`library`,`variant`])],Ch){constructor(){super(...arguments),m(V,5,this),g(this,`initialRender`,!1),v(this,wh,m(V,8,this,null)),m(V,11,this),v(this,Th,m(V,12,this)),m(V,15,this),v(this,Eh,m(V,16,this)),m(V,19,this),v(this,Dh,m(V,20,this,``)),m(V,23,this),v(this,Oh,m(V,24,this,`default`)),m(V,27,this),v(this,kh,m(V,28,this,`outline`)),m(V,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=S`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(n=await fetch(e,{mode:`cors`}),!n.ok)return n.status===410?dh:fh}catch{return fh}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return dh;ph||=new DOMParser;let r=ph.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):dh}catch{return dh}}connectedCallback(){super.connectedCallback(),ch(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),lh(this)}getIconSource(){let e=uh(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?uh(this.library):void 0;if(!e){this.svg=null;return}let r=mh.get(e);if(r||(r=this.resolveIcon(e,n),mh.set(e,r)),!this.initialRender)return;let i=await r;if(i===fh&&mh.delete(e),e===this.getIconSource().url){if(Qm(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case fh:case dh:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};V=p(Ch),wh=new WeakMap,Th=new WeakMap,Eh=new WeakMap,Dh=new WeakMap,Oh=new WeakMap,kh=new WeakMap,h(V,4,`svg`,Sh,H,wh),h(V,4,`name`,xh,H,Th),h(V,4,`src`,bh,H,Eh),h(V,4,`label`,yh,H,Dh),h(V,4,`library`,vh,H,Oh),h(V,4,`variant`,_h,H,kh),h(V,1,`handleLabelChange`,gh,H),h(V,1,`setIcon`,hh,H),re(V,H),g(H,`styles`,[gm,nh]);var Ah,jh,Mh,Nh,Ph,Fh,Ih,Lh,Rh,zh,Bh,Vh,Hh,Uh,Wh,Gh,U,Kh,qh,Jh,Yh,Xh,Zh,Qh,$h,eg,tg,ng,rg,ig,ag,og,W=class extends (Gh=z,Wh=[R()],Uh=[R()],Hh=[R()],Vh=[R()],Bh=[R()],zh=[R()],Rh=[R()],Lh=[R()],Ih=[R({attribute:`features-label`})],Fh=[R({attribute:!1})],Ph=[R({attribute:!1})],Nh=[R({attribute:!1})],Mh=[R({attribute:!1})],jh=[R({attribute:!1})],Ah=[R({attribute:!1})],Gh){constructor(){super(...arguments),g(this,`localize`,new om(this)),g(this,`hasSlotController`,new Xm(this,`logo`,`name`)),v(this,Kh,m(U,8,this,``)),m(U,11,this),v(this,qh,m(U,12,this,``)),m(U,15,this),v(this,Jh,m(U,16,this,``)),m(U,19,this),v(this,Yh,m(U,20,this,``)),m(U,23,this),v(this,Xh,m(U,24,this,``)),m(U,27,this),v(this,Zh,m(U,28,this,``)),m(U,31,this),v(this,Qh,m(U,32,this,``)),m(U,35,this),v(this,$h,m(U,36,this,``)),m(U,39,this),v(this,eg,m(U,40,this,``)),m(U,43,this),v(this,tg,m(U,44,this,[])),m(U,47,this),v(this,ng,m(U,48,this,[])),m(U,51,this),v(this,rg,m(U,52,this,[])),m(U,55,this),v(this,ig,m(U,56,this,[])),m(U,59,this),v(this,ag,m(U,60,this,[])),m(U,63,this),v(this,og,m(U,64,this,null)),m(U,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return S`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
      library="system"></kk-icon>`}linhaDeDocumento(e){return S`<button class="row" type="button" data-document=${e.id} @click=${()=>this.escolher(`document`,e.id)}>
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.title}</span>
      ${this.seta()}
    </button>`}trechos(e){return S`${e.map(e=>e.strong===!0?S`<strong>${e.text}</strong>`:e.text)}`}bloco(e){switch(e.type){case`heading`:return S`<h2 class="doc__heading">${e.text}</h2>`;case`paragraph`:return S`<p>${this.trechos(e.parts)}</p>`;case`list`:return S`<ul class="doc__list">${e.items.map(e=>S`<li>${this.trechos(e)}</li>`)}</ul>`;case`definitions`:return S`<dl class="doc__definitions">
          ${e.items.map(e=>S`<div class="doc__definition">
              <dt>${e.term}</dt>
              <dd>${e.text}</dd>
            </div>`)}
        </dl>`;case`table`:return S`<div class="doc__scroll">
          <table class="doc__table">
            <thead>
              <tr>${e.columns.map(e=>S`<th>${e}</th>`)}</tr>
            </thead>
            <tbody>
              ${e.rows.map(e=>S`<tr>${e.map(e=>S`<td>${e}</td>`)}</tr>`)}
            </tbody>
          </table>
        </div>`;case`code`:return S`<pre class="doc__code">${e.text}</pre>`;case`see`:{let t=e.documents.map(e=>this.documents.find(t=>t.id===e)).filter(e=>e!==void 0);return t.length===0?C:S`<nav class="doc__see" aria-label=${this.localize.term(`aboutSeeAlso`)}>
          <h2 class="doc__heading">${this.localize.term(`aboutSeeAlso`)}</h2>
          <div class="rows">${t.map(e=>this.linhaDeDocumento(e))}</div>
        </nav>`}}}renderDocumento(e){return S`<article part="document" class="doc">
      ${e.subtitle===``?C:S`<p class="doc__subtitle">${e.subtitle}</p>`}
      ${e.blocks.map(e=>this.bloco(e))}
    </article>`}renderCapa(){return S`<section part="cover" class="cover">
      ${this.logo!==``||this.hasSlotController.test(`logo`)?S`<slot name="logo"><img class="cover__logo" src=${this.logo} alt="" /></slot>`:C}
      <h2 class="cover__name"><slot name="name">${this.name}</slot></h2>
      ${this.version===``?C:S`<kk-badge class="cover__version" variant="primary" pill>${this.localize.term(`aboutVersion`,this.version)}</kk-badge>`}
      ${this.tagline===``?C:S`<p class="cover__tagline">${this.tagline}</p>`}
    </section>`}renderAviso(e){let t=S`<kk-icon class="notice__icon" name=${e.icon}></kk-icon>
      <div class="notice__body">
        <strong>${e.title}</strong>
        <p>${e.text}</p>
      </div>`,n=e.id;return n===void 0?S`<div class="notice">${t}</div>`:S`<button class="notice notice--button" type="button" data-notice=${n} @click=${()=>this.escolher(`notice`,n)}>
          ${t} ${this.seta()}
        </button>`}renderAcao(e){return S`<button
      class=${e.danger===!0?`row row--danger`:`row`}
      type="button"
      data-action=${e.id}
      @click=${()=>this.escolher(`action`,e.id)}
    >
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.label}</span>
      ${e.badge===void 0?C:S`<kk-badge variant=${e.badge.variant} pill>${e.badge.label}</kk-badge>`}
      ${this.seta()}
    </button>`}renderLegal(){return this.author===``?C:S`<p part="legal" class="legal">© ${[this.year,this.author].filter(e=>e!==``).join(` `)}. ${this.license===``?this.localize.term(`aboutAllRightsReserved`):this.license}</p>`}render(){return this.document===null?S`
      ${this.renderCapa()}
      ${this.badges.length===0?C:S`<div part="badges" class="badges">
            ${this.badges.map(e=>S`<span class="badge"><kk-icon name=${e.icon}></kk-icon>${e.label}</span>`)}
          </div>`}
      ${this.features.length===0?C:S`${this.featuresLabel===``?C:S`<h2 class="section">${this.featuresLabel}</h2>`}
            <div part="features" class="features">
              ${this.features.map(e=>S`<div class="feature" style="--kk-about-feature-color: ${e.color}">
                  <kk-icon class="feature__icon" name=${e.icon}></kk-icon>
                  <span class="feature__title">${e.title}</span>
                  <span class="feature__text">${e.text}</span>
                </div>`)}
            </div>`}
      ${this.notices.map(e=>this.renderAviso(e))}
      <slot></slot>
      ${this.actions.length===0?C:S`<div part="actions" class="rows actions">${this.actions.map(e=>this.renderAcao(e))}</div>`}
      ${this.documents.length===0?C:S`<h2 class="section">${this.localize.term(`aboutDocuments`)}</h2>
            <div part="documents" class="rows">${this.documents.map(e=>this.linhaDeDocumento(e))}</div>`}
      ${this.renderLegal()}
      ${this.email===``?C:S`<p class="contact">
            <kk-icon name="mail"></kk-icon>
            ${this.localize.term(`aboutContact`)}
            <a href=${`mailto:${this.email}`}>${this.email}</a>
          </p>`}
      <slot name="footer"></slot>
    `:this.renderDocumento(this.document)}};U=p(Gh),Kh=new WeakMap,qh=new WeakMap,Jh=new WeakMap,Yh=new WeakMap,Xh=new WeakMap,Zh=new WeakMap,Qh=new WeakMap,$h=new WeakMap,eg=new WeakMap,tg=new WeakMap,ng=new WeakMap,rg=new WeakMap,ig=new WeakMap,ag=new WeakMap,og=new WeakMap,h(U,4,`name`,Wh,W,Kh),h(U,4,`version`,Uh,W,qh),h(U,4,`tagline`,Hh,W,Jh),h(U,4,`logo`,Vh,W,Yh),h(U,4,`author`,Bh,W,Xh),h(U,4,`year`,zh,W,Zh),h(U,4,`license`,Rh,W,Qh),h(U,4,`email`,Lh,W,$h),h(U,4,`featuresLabel`,Ih,W,eg),h(U,4,`badges`,Fh,W,tg),h(U,4,`features`,Ph,W,ng),h(U,4,`notices`,Nh,W,rg),h(U,4,`actions`,Mh,W,ig),h(U,4,`documents`,jh,W,ag),h(U,4,`document`,Ah,W,og),re(U,W),g(W,`styles`,[gm,Ym]),g(W,`dependencies`,{"kk-badge":Jm,"kk-icon":H}),W.define(`kk-about`),Jm.define(`kk-badge`);var sg=x`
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
`,cg=class extends z{static styles=[gm,sg];localize=new om(this);render(){return S`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function lg(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function ug(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var dg=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),ug(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}},fg=x`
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
`,pg=Symbol.for(``),mg=e=>{if(e?.r===pg)return e?._$litStatic$},hg=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:pg}),gg=new Map,_g=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=mg(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=gg.get(e))===void 0&&(o.raw=o,gg.set(e,t=o)),n=s}return e(t,...n)})(S),vg={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},yg=new WeakMap,bg=new WeakMap,xg=new WeakMap,Sg=new WeakSet,Cg=new WeakMap,wg=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),Cg.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Cg.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,yg.has(this.form)?yg.get(this.form).add(this.host):yg.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),bg.has(this.form)||(bg.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),xg.has(this.form)||(xg.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=yg.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),bg.has(this.form)&&(this.form.reportValidity=bg.get(this.form),bg.delete(this.form)),xg.has(this.form)&&(this.form.checkValidity=xg.get(this.form),xg.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&yg.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Cg.set(this.host,[])};handleInteraction=e=>{let t=Cg.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.checkValidity==`function`&&!t.checkValidity())return!1}return!0};reportFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.reportValidity==`function`&&!t.reportValidity())return!1}return!0};setUserInteracted(e,t){t?Sg.add(e):Sg.delete(e),e.requestUpdate()}doAction(e,t){this.form&&Eg(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!Sg.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},Tg=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function Eg(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var Dg,Og,kg,Ag,jg,Mg,Ng,Pg,Fg,Ig,Lg,Rg,zg,Bg,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg,Yg,Xg,Zg,Qg,$g,e_,t_,n_,r_,G,i_,a_,o_,s_,c_,l_,u_,d_,f_,p_,m_,h_,g_,__,v_,y_,b_,x_,S_,C_,w_,T_,E_,D_,O_,k_,A_,j_,K=class extends (r_=z,n_=[xm(`.button`)],t_=[ym()],e_=[ym()],$g=[R()],Qg=[R({reflect:!0})],Zg=[R({reflect:!0})],Xg=[R({reflect:!0})],Yg=[R({type:Boolean,reflect:!0})],Jg=[R({type:Boolean,reflect:!0})],qg=[R({type:Boolean,reflect:!0})],Kg=[R({type:Boolean,reflect:!0})],Gg=[R({type:Boolean,reflect:!0})],Wg=[R({type:Boolean,reflect:!0})],Ug=[R({type:Boolean,reflect:!0})],Hg=[R({type:Boolean,reflect:!0})],Vg=[R()],Bg=[R()],zg=[R()],Rg=[R()],Lg=[R()],Ig=[R()],Fg=[R()],Pg=[R()],Ng=[R({attribute:`formaction`})],Mg=[R({attribute:`formenctype`})],jg=[R({attribute:`formmethod`})],Ag=[R({attribute:`formnovalidate`,type:Boolean})],kg=[R({attribute:`formtarget`})],Og=[Em(`disabled`,{waitUntilFirstUpdate:!0})],Dg=[Em(`loading`,{waitUntilFirstUpdate:!0})],r_){constructor(){super(...arguments),m(G,5,this),g(this,`formControlController`,new wg(this,{assumeInteractionOn:[`click`]})),g(this,`hasSlotController`,new Xm(this,`[default]`,`prefix`,`suffix`)),g(this,`localize`,new om(this)),v(this,i_,m(G,8,this)),m(G,11,this),v(this,a_,m(G,12,this,!1)),m(G,15,this),v(this,o_,m(G,16,this,!1)),m(G,19,this),v(this,s_,m(G,20,this,``)),m(G,23,this),v(this,c_,m(G,24,this,``)),m(G,27,this),v(this,l_,m(G,28,this,`default`)),m(G,31,this),v(this,u_,m(G,32,this,`medium`)),m(G,35,this),v(this,d_,m(G,36,this,!1)),m(G,39,this),v(this,f_,m(G,40,this,!1)),m(G,43,this),v(this,p_,m(G,44,this,!1)),m(G,47,this),v(this,m_,m(G,48,this,!1)),m(G,51,this),v(this,h_,m(G,52,this,!1)),m(G,55,this),v(this,g_,m(G,56,this,!1)),m(G,59,this),v(this,__,m(G,60,this,!1)),m(G,63,this),v(this,v_,m(G,64,this,!1)),m(G,67,this),v(this,y_,m(G,68,this,`button`)),m(G,71,this),v(this,b_,m(G,72,this,``)),m(G,75,this),v(this,x_,m(G,76,this,``)),m(G,79,this),v(this,S_,m(G,80,this,``)),m(G,83,this),v(this,C_,m(G,84,this)),m(G,87,this),v(this,w_,m(G,88,this,`noreferrer noopener`)),m(G,91,this),v(this,T_,m(G,92,this)),m(G,95,this),v(this,E_,m(G,96,this)),m(G,99,this),v(this,D_,m(G,100,this)),m(G,103,this),v(this,O_,m(G,104,this)),m(G,107,this),v(this,k_,m(G,108,this)),m(G,111,this),v(this,A_,m(G,112,this)),m(G,115,this),v(this,j_,m(G,116,this)),m(G,119,this)}get validity(){return this.isButton()?this.button.validity:Tg}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),ug(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=um(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?hg`a`:hg`button`;return _g`
      <${r}
        part="base"
        class=${hm({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${D(n?void 0:this.disabled)}
        type=${D(n?void 0:this.type)}
        title=${this.title}
        name=${D(n?void 0:this.name)}
        value=${D(n?void 0:this.value)}
        href=${D(n&&!this.disabled?this.href:void 0)}
        target=${D(n?this.target:void 0)}
        download=${D(n?this.download:void 0)}
        rel=${D(n?this.rel:void 0)}
        role=${D(n?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        ${this.swipe?_g`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?_g`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:_g`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?_g` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?_g`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};G=p(r_),i_=new WeakMap,a_=new WeakMap,o_=new WeakMap,s_=new WeakMap,c_=new WeakMap,l_=new WeakMap,u_=new WeakMap,d_=new WeakMap,f_=new WeakMap,p_=new WeakMap,m_=new WeakMap,h_=new WeakMap,g_=new WeakMap,__=new WeakMap,v_=new WeakMap,y_=new WeakMap,b_=new WeakMap,x_=new WeakMap,S_=new WeakMap,C_=new WeakMap,w_=new WeakMap,T_=new WeakMap,E_=new WeakMap,D_=new WeakMap,O_=new WeakMap,k_=new WeakMap,A_=new WeakMap,j_=new WeakMap,h(G,4,`button`,n_,K,i_),h(G,4,`hasFocus`,t_,K,a_),h(G,4,`invalid`,e_,K,o_),h(G,4,`title`,$g,K,s_),h(G,4,`tema`,Qg,K,c_),h(G,4,`variant`,Zg,K,l_),h(G,4,`size`,Xg,K,u_),h(G,4,`caret`,Yg,K,d_),h(G,4,`disabled`,Jg,K,f_),h(G,4,`loading`,qg,K,p_),h(G,4,`outline`,Kg,K,m_),h(G,4,`pill`,Gg,K,h_),h(G,4,`circle`,Wg,K,g_),h(G,4,`swipe`,Ug,K,__),h(G,4,`expand`,Hg,K,v_),h(G,4,`type`,Vg,K,y_),h(G,4,`name`,Bg,K,b_),h(G,4,`value`,zg,K,x_),h(G,4,`href`,Rg,K,S_),h(G,4,`target`,Lg,K,C_),h(G,4,`rel`,Ig,K,w_),h(G,4,`download`,Fg,K,T_),h(G,4,`form`,Pg,K,E_),h(G,4,`formAction`,Ng,K,D_),h(G,4,`formEnctype`,Mg,K,O_),h(G,4,`formMethod`,jg,K,k_),h(G,4,`formNoValidate`,Ag,K,A_),h(G,4,`formTarget`,kg,K,j_),h(G,1,`handleDisabledChange`,Og,K),h(G,1,`handleLoadingChange`,Dg,K),re(G,K),g(K,`styles`,[gm,dm,fg]),g(K,`dependencies`,{"kk-icon":H,"kk-spinner":cg}),K.define(`kk-button`);var M_=x`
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
`,N_=x`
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
`,P_,F_,I_,L_,R_,z_,B_,V_,H_,U_,W_,G_,K_,q_,q,J_,Y_,X_,Z_,Q_,$_,e1,t1,n1,r1,i1,a1,o1,J=class extends (q_=z,K_=[xm(`.icon-button`)],G_=[ym()],W_=[R()],U_=[R()],H_=[R()],V_=[R()],B_=[R()],z_=[R()],R_=[R()],L_=[R()],I_=[R({type:Boolean,reflect:!0})],F_=[R()],P_=[R({reflect:!0})],q_){constructor(){super(...arguments),v(this,J_,m(q,8,this)),m(q,11,this),v(this,Y_,m(q,12,this,!1)),m(q,15,this),v(this,X_,m(q,16,this)),m(q,19,this),v(this,Z_,m(q,20,this)),m(q,23,this),v(this,Q_,m(q,24,this,`outline`)),m(q,27,this),v(this,$_,m(q,28,this)),m(q,31,this),v(this,e1,m(q,32,this)),m(q,35,this),v(this,t1,m(q,36,this)),m(q,39,this),v(this,n1,m(q,40,this)),m(q,43,this),v(this,r1,m(q,44,this,``)),m(q,47,this),v(this,i1,m(q,48,this,!1)),m(q,51,this),v(this,a1,m(q,52,this,`button`)),m(q,55,this),v(this,o1,m(q,56,this)),m(q,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&Eg(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?hg`a`:hg`button`;return _g`
      <${t}
        part="base"
        class=${hm({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${D(e?void 0:this.disabled)}
        type=${D(e?void 0:this.type)}
        href=${D(e?this.href:void 0)}
        target=${D(e?this.target:void 0)}
        download=${D(e?this.download:void 0)}
        rel=${D(e&&this.target?`noreferrer noopener`:void 0)}
        role=${D(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <kk-icon
          class="icon-button__icon"
          name=${D(this.name)}
          library=${D(this.library)}
          variant=${this.variant}
          src=${D(this.src)}
          aria-hidden="true"
        ></kk-icon>
      </${t}>
    `}};q=p(q_),J_=new WeakMap,Y_=new WeakMap,X_=new WeakMap,Z_=new WeakMap,Q_=new WeakMap,$_=new WeakMap,e1=new WeakMap,t1=new WeakMap,n1=new WeakMap,r1=new WeakMap,i1=new WeakMap,a1=new WeakMap,o1=new WeakMap,h(q,4,`button`,K_,J,J_),h(q,4,`hasFocus`,G_,J,Y_),h(q,4,`name`,W_,J,X_),h(q,4,`library`,U_,J,Z_),h(q,4,`variant`,H_,J,Q_),h(q,4,`src`,V_,J,$_),h(q,4,`href`,B_,J,e1),h(q,4,`target`,z_,J,t1),h(q,4,`download`,R_,J,n1),h(q,4,`label`,L_,J,r1),h(q,4,`disabled`,I_,J,i1),h(q,4,`type`,F_,J,a1),h(q,4,`form`,P_,J,o1),re(q,J),g(J,`styles`,[gm,N_]),g(J,`dependencies`,{"kk-icon":H});var s1,c1,l1,u1,d1,f1,p1,Y,m1,h1,g1,_1,v1,y1=class extends (p1=z,f1=[xm(`.dialog`)],d1=[R({type:Boolean,reflect:!0})],u1=[R({reflect:!0})],l1=[R({attribute:`no-header`,type:Boolean,reflect:!0})],c1=[R({attribute:`has-form`,type:Boolean,reflect:!0})],s1=[Em(`open`,{waitUntilFirstUpdate:!0})],p1){constructor(){super(...arguments),m(Y,5,this),g(this,`hasSlotController`,new Xm(this,`footer`)),g(this,`localize`,new om(this)),v(this,m1,m(Y,8,this)),m(Y,11,this),v(this,h1,m(Y,12,this,!1)),m(Y,15,this),v(this,g1,m(Y,16,this,``)),m(Y,19,this),v(this,_1,m(Y,20,this,!1)),m(Y,23,this),v(this,v1,m(Y,24,this,!1)),m(Y,27,this),g(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return S`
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
          aria-label=${D(this.noHeader?this.label:void 0)}
          aria-labelledby=${D(this.noHeader?void 0:`title`)}
        >
          ${this.noHeader?``:S`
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

          ${this.hasSlotController.test(`footer`)?S`
                <footer part="footer" class="dialog__footer">
                  <slot name="footer"></slot>
                </footer>
              `:``}
        </div>
      </dialog>
    `}};Y=p(p1),m1=new WeakMap,h1=new WeakMap,g1=new WeakMap,_1=new WeakMap,v1=new WeakMap,h(Y,4,`dialog`,f1,y1,m1),h(Y,4,`open`,d1,y1,h1),h(Y,4,`label`,u1,y1,g1),h(Y,4,`noHeader`,l1,y1,_1),h(Y,4,`hasForm`,c1,y1,v1),h(Y,1,`handleOpenChange`,s1,y1),re(Y,y1),g(y1,`styles`,[gm,M_]),g(y1,`dependencies`,{"kk-icon-button":J}),y1.define(`kk-dialog`),H.define(`kk-icon`),J.define(`kk-icon-button`);var b1=x`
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
`;(class extends z{static styles=[gm,b1];static dependencies={"kk-icon":H};localize=new om(this);render(){return S`
      <div
        part="base"
        class=${hm({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),cg.define(`kk-spinner`);var x1=x`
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
    display: inline-flex;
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
`,S1=pm(class extends mm{constructor(e){if(super(e),e.type!==fm.PROPERTY&&e.type!==fm.ATTRIBUTE&&e.type!==fm.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!$m(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===$e||t===C)return t;let n=e.element,r=e.name;if(e.type===fm.PROPERTY){if(t===n[r])return $e}else if(e.type===fm.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return $e}else if(e.type===fm.ATTRIBUTE&&n.getAttribute(r)===t+``)return $e;return th(e),t}}),C1=x`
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
`,w1,T1,E1,D1,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,X,z1,B1,V1,H1,U1,W1,G1,K1,q1,J1,Y1,Z=class extends (R1=z,L1=[xm(`input[type="checkbox"]`)],I1=[ym()],F1=[R()],P1=[R()],N1=[R()],M1=[R({reflect:!0})],j1=[R({type:Boolean,reflect:!0})],A1=[R({type:Boolean,reflect:!0})],k1=[Cm(`checked`)],O1=[R({reflect:!0,converter:vg})],D1=[R({type:Boolean,reflect:!0})],E1=[R({attribute:`help-text`})],T1=[Em([`checked`,`value`],{waitUntilFirstUpdate:!0})],w1=[Em(`disabled`,{waitUntilFirstUpdate:!0})],R1){constructor(){super(...arguments),m(X,5,this),g(this,`validade`,new dg(this,{interacaoEm:[`kk-input`]})),g(this,`hasSlotController`,new Xm(this,`help-text`)),v(this,z1,m(X,8,this)),m(X,11,this),v(this,B1,m(X,12,this,!1)),m(X,15,this),v(this,V1,m(X,16,this,``)),m(X,19,this),v(this,H1,m(X,20,this,``)),m(X,23,this),v(this,U1,m(X,24,this)),m(X,27,this),v(this,W1,m(X,28,this,`medium`)),m(X,31,this),v(this,G1,m(X,32,this,!1)),m(X,35,this),v(this,K1,m(X,36,this,!1)),m(X,39,this),g(this,`defaultChecked`,m(X,52,this,!1)),m(X,55,this),v(this,q1,m(X,40,this,``)),m(X,43,this),v(this,J1,m(X,44,this,!1)),m(X,47,this),v(this,Y1,m(X,48,this,``)),m(X,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.aplicar(this.input.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,lg(this.input),this.input)}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return S`
      <div
        class=${hm({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${hm({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${D(this.value)}
            .checked=${S1(this.checked)}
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
    `}};X=p(R1),z1=new WeakMap,B1=new WeakMap,V1=new WeakMap,H1=new WeakMap,U1=new WeakMap,W1=new WeakMap,G1=new WeakMap,K1=new WeakMap,q1=new WeakMap,J1=new WeakMap,Y1=new WeakMap,h(X,4,`input`,L1,Z,z1),h(X,4,`hasFocus`,I1,Z,B1),h(X,4,`title`,F1,Z,V1),h(X,4,`name`,P1,Z,H1),h(X,4,`value`,N1,Z,U1),h(X,4,`size`,M1,Z,W1),h(X,4,`disabled`,j1,Z,G1),h(X,4,`checked`,A1,Z,K1),h(X,4,`form`,O1,Z,q1),h(X,4,`required`,D1,Z,J1),h(X,4,`helpText`,E1,Z,Y1),h(X,1,`handleStateChange`,T1,Z),h(X,1,`handleDisabledChange`,w1,Z),h(X,5,`defaultChecked`,k1,Z),re(X,Z),g(Z,`styles`,[gm,C1,x1]),g(Z,`formAssociated`,!0),Z.define(`kk-switch`);async function X1(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{mt(n(a,i,o),i)};return o(),i.ask(t)}function Z1(e,t){return X1(t.titulo,!1,n=>S`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}var Q=e=>({type:`paragraph`,parts:[{text:e}]}),Q1=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),$=e=>({type:`heading`,text:e}),$1=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),e0=`Última atualização: dezembro de 2026`,t0=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:e0,blocks:[$(`1. Aceitação dos termos`),Q(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),$(`2. O que é o aplicativo`),Q(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),$(`3. As partidas`),Q(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),$(`4. Uso permitido`),Q(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),$1(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),$(`5. Limitação de responsabilidade`),Q1(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),$(`6. Alterações nos termos`),Q(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),$(`7. Lei aplicável`),Q(`Estes termos seguem a legislação brasileira.`),$(`8. Contato`),Q(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:e0,blocks:[$(`1. Nada sai do aparelho`),Q1(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),$(`2. O que fica guardado`),Q(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),$1(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),Q(`Nenhum desses dados diz quem você é, e nenhum é enviado a lugar algum.`),$(`3. Conexão com a internet`),Q(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),$(`4. Como apagar`),Q(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),$(`5. Lei Geral de Proteção de Dados`),Q(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),$(`6. Alterações nesta política`),Q(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:e0,blocks:[Q(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),$(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},Q(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),$(`2. Ícones e fontes`),Q1(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[Q1(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),$(`1. Uso permitido`),Q1(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),$(`2. Restrições`),Q(`Sem autorização por escrito do titular, não é permitido:`),$1(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),$(`3. Materiais de terceiros`),Q(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),$(`4. Isenção de garantias`),Q1(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],n0=new Map(t0.map(e=>[e.id,e]));function r0(e){return n0.get(e)}var i0={projetos:{loja:{versao:`2.0.11`,build:`2026-12-05T22:09:46.633Z`},bioma:{versao:`2.0.0`,build:`2026-12-08T22:27:52.361Z`},admin:{versao:`2.0.16`,build:`2026-12-08T22:27:52.361Z`},note:{versao:`2.0.7`,build:`2026-12-05T22:25:26.921Z`},ui:{versao:`2.0.28`,build:`2026-12-08T22:15:39.953Z`},dev:{versao:`2.0.27`,build:`2026-12-08T21:56:34.715Z`},corretor:{versao:`2.0.7`,build:`2026-12-08T20:14:51.788Z`},gota:{versao:`0.1.4`,build:`2026-12-08T20:04:25.297Z`},jogos:{versao:`2.0.4`,build:`2026-12-08T22:12:59.005Z`},org:{versao:`2.0.6`,build:`2026-12-05T22:41:29.085Z`},vendas:{versao:`2.0.8`,build:`2026-12-05T22:47:03.933Z`},sql:{versao:`3.54.1`,build:`2026-12-04T20:08:58.000Z`}},componentesUi:96,pacotes:[{nome:`@kobi/admin`,versao:`2.0.16`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.7`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.27`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.4`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.4`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.11`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.7`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.6`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.8`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.28`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151463,testes:58},admin:{arquivos:82,linhas:23317,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:72,linhas:15759,testes:8},vendas:{arquivos:16,linhas:1658,testes:1},jogos:{arquivos:83,linhas:8036,testes:14},dev:{arquivos:44,linhas:13038,testes:20},ui:{arquivos:432,linhas:67191,testes:116},bioma:{arquivos:163,linhas:50265,testes:74}},atividade:{loja:[0,0,0,0,0,0,8,77,79,90,48,11],admin:[6,28,23,23,15,17,13,18,10,19,25,22],note:[14,43,29,45,17,8,2,9,6,14,33,11],org:[0,0,28,47,7,3,1,8,7,14,38,9],corretor:[0,0,0,0,0,0,0,0,0,27,35,8],gota:[0,0,0,0,0,0,0,0,0,0,14,25],vendas:[0,0,0,0,0,0,7,11,7,13,15,8],jogos:[0,0,0,0,0,0,0,0,0,0,0,23],dev:[3,13,22,15,18,26,17,33,29,20,37,23],ui:[11,20,20,26,11,8,3,18,18,22,41,10],bioma:[9,24,45,27,17,25,18,34,45,34,80,52]}}.projetos.jogos?.versao??``,a0=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);function o0(){return X1(E.instalacao.instalarIos,void 0,e=>w`
      <p>${E.instalacao.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${E.acoes.fechar}
      </kk-button>
    `)}async function s0(){if(!await Z1(E.acoes,{titulo:E.sobre.apagarTitulo,texto:E.sobre.apagarTexto,rotuloConfirmar:E.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!a0.has(t)&&localStorage.removeItem(t);Oi(E.sobre.apagado),St()}function c0(){return[{icon:`puzzle`,color:`#1458a8`,title:E.sobre.recRaciocinio,text:E.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:E.sobre.recPecas,text:E.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:E.sobre.recReflexo,text:E.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:E.sobre.recPartida,text:E.sobre.recPartidaTexto}]}function l0(e){let{kind:t,id:n}=e.detail;t===`document`?y(`sobre/${n}`):t===`notice`?y(`ajustes`):n===`instalar-ios`?o0():n===`instalar`?jt():n===`apagar`&&s0()}function u0(e){return w`<kk-about .document=${e} .documents=${t0} @kk-about-select=${l0}></kk-about>`}function d0(){let e=[...kt()?[{id:`instalar-ios`,icon:`brand-apple`,label:E.instalacao.instalarIos}]:[],...At()?[{id:`instalar`,icon:`download`,label:E.instalacao.instalar}]:[],{id:`apagar`,icon:`trash`,label:E.sobre.apagarPartidas,danger:!0}];return w`<kk-about
    name=${E.app.nome}
    version=${i0}
    tagline=${E.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${E.sobre.email}
    features-label=${E.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:E.sobre.seloOffline},{icon:`ad-off`,label:E.sobre.seloSemAnuncio},{icon:`eye-off`,label:E.sobre.seloSemRastreio},{icon:`accessible`,label:E.sobre.seloAcessivel}]}
    .features=${c0()}
    .notices=${[{icon:`shield-lock`,title:E.sobre.privacidadeTitulo,text:E.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:E.sobre.acessibilidadeTitulo,text:E.sobre.acessibilidadeTexto}]}
    .actions=${e}
    .documents=${t0}
    @kk-about-select=${l0}
  ></kk-about>`}function f0(e){let t=e===void 0?void 0:r0(e);return t===void 0?{cabecalho:{titulo:E.modulos.sobre,voltarPara:`home`},conteudo:d0()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:u0(t)}}i(`./ui`);var p0=document.querySelector(`#app`),m0={modulo:`home`,args:[],query:new URLSearchParams},h0=()=>Pf.find(e=>e.id===m0.modulo);function g0(){switch(m0.modulo){case`home`:return{cabecalho:{titulo:E.app.nome},conteudo:zf()};case`sobre`:return f0(m0.args[0]);case`ajustes`:return{cabecalho:{titulo:E.modulos.ajustes,voltarPara:`home`},conteudo:ki()};default:return{cabecalho:{titulo:E.erro.naoEncontrado,voltarPara:`home`},conteudo:Ct()}}}function _0(){if(p0===null)return;let e=h0();if(document.documentElement.dataset.modulo=e===void 0?m0.modulo:`jogo`,e!==void 0){document.title=`${e.nome} — ${t.displayName}`,Vn(w`${Xn(`${m0.modulo}/${m0.args[0]??``}`,e.tela(m0.args[0],y0))}`,p0);return}let{cabecalho:n,conteudo:r}=g0();document.title=m0.modulo===`home`?t.displayName:`${n.titulo} — ${t.displayName}`,Vn(w`${Xn(m0.modulo,Ff(n,r,y0))}`,p0)}var v0=!1;function y0(){v0||(v0=!0,requestAnimationFrame(()=>{v0=!1,_0()}))}function b0(){_i(),p0!==null&&(p0.removeAttribute(`aria-busy`),xt(_0),wt(e=>{m0=e;for(let e of Pf)e.esquecer();_0()}),document.addEventListener(`keydown`,e=>{m0.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&h0()?.tecla?.(e.key,y0)&&e.preventDefault()}),setInterval(()=>{document.hidden||m0.args[0]!==`jogar`||h0()?.bater?.()&&y0()},1e3),Mt(y0),Fi(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&y(`home`);try{b0()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{Bf as n,Vf as t};