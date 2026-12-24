(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={name:`jogos`,displayName:`Kobi Jogos`,apiEndpoint:``,themeColor:`#b3201f`,targets:[`pwa`],features:{kobijong:!0,sudoku:!0,bicharada:!0,blocos:!0,fliperama:!0,toupeiras:!0,cobrinha:!0,memoria:!0,minas:!0,frutas:!0,cacapalavras:!0,tintas:!0,caixas:!0,feira:!0,paciencia:!0,damas:!0,ladrilhos:!0,barquinhos:!0,domino:!0,bolhas:!0,sobre:!0}},t=Symbol.for(`kobi.basePath`),n=globalThis;function r(e){n[t]=e}function i(e=``){if(!n[t]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));r(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(n[t]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var a=Object.create,o=Object.defineProperty,s=Object.getOwnPropertyDescriptor,c=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),l=e=>{throw TypeError(e)},u=(e,t,n)=>t in e?o(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,d=(e,t)=>o(e,`name`,{value:t,configurable:!0}),f=e=>[,,,a(e?.[c(`metadata`)]??null)],p=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],m=e=>e!==void 0&&typeof e!=`function`?l(`Function expected`):e,ee=(e,t,n,r,i)=>({kind:p[e],name:t,metadata:r,addInitializer:e=>n._?l(`Already initialized`):i.push(m(e||null))}),te=(e,t)=>u(t,c(`metadata`),e[3]),h=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},g=(e,t,n,r,i,a)=>{var c,u,f,h,g,_=t&7,ne=!!(t&8),v=!!(t&16),se=_>3?e.length+1:_?ne?1:2:0,y=p[_+5],ce=_>3&&(e[se-1]=[]),le=e[se]||(e[se]=[]),ue=_&&(!v&&!ne&&(i=i.prototype),_<5&&(_>3||!v)&&s(_<4?i:{get[n](){return ie(this,a)},set[n](e){return ae(this,a,e)}},n));_?v&&_<4&&d(a,(_>2?`set `:_>1?`get `:``)+n):d(i,n);for(var de=r.length-1;de>=0;de--)h=ee(_,n,f={},e[3],le),_&&(h.static=ne,h.private=v,g=h.access={has:v?e=>re(i,e):e=>n in e},_^3&&(g.get=v?e=>(_^1?ie:oe)(e,i,_^4?a:ue.get):e=>e[n]),_>2&&(g.set=v?(e,t)=>ae(e,i,t,_^4?a:ue.set):(e,t)=>e[n]=t)),u=(0,r[de])(_?_<4?v?a:ue[y]:_>4?void 0:{get:ue.get,set:ue.set}:i,h),f._=1,_^4||u===void 0?m(u)&&(_>4?ce.unshift(u):_?v?a=u:ue[y]=u:i=u):typeof u!=`object`||!u?l(`Object expected`):(m(c=u.get)&&(ue.get=c),m(c=u.set)&&(ue.set=c),m(c=u.init)&&ce.unshift(c));return _||te(e,i),ue&&o(i,n,ue),v?_^4?a:ue:i},_=(e,t,n)=>u(e,typeof t==`symbol`?t:t+``,n),ne=(e,t,n)=>t.has(e)||l(`Cannot `+n),re=(e,t)=>Object(t)===t?e.has(t):l(`Cannot use the "in" operator on this value`),ie=(e,t,n)=>(ne(e,t,`read from private field`),n?n.call(e):t.get(e)),v=(e,t,n)=>t.has(e)?l(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ae=(e,t,n,r)=>(ne(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),oe=(e,t,n)=>(ne(e,t,`access private method`),n);function se(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function y(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}var ce=globalThis,le=ce.ShadowRoot&&(ce.ShadyCSS===void 0||ce.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ue=Symbol(),de=new WeakMap,fe=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ue)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(le&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=de.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&de.set(t,e))}return e}toString(){return this.cssText}},pe=e=>new fe(typeof e==`string`?e:e+``,void 0,ue),me=(e,...t)=>new fe(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,ue),he=(e,t)=>{if(le)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ce.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ge=le?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return pe(t)})(e):e,{is:_e,defineProperty:ve,getOwnPropertyDescriptor:ye,getOwnPropertyNames:be,getOwnPropertySymbols:xe,getPrototypeOf:Se}=Object,Ce=globalThis,we=Ce.trustedTypes,Te=we?we.emptyScript:``,Ee=Ce.reactiveElementPolyfillSupport,et=(e,t)=>e,tt={toAttribute(e,t){switch(t){case Boolean:e=e?Te:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},nt=(e,t)=>!_e(e,t),rt={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:nt};Symbol.metadata??=Symbol(`metadata`),Ce.litPropertyMetadata??=new WeakMap;var it=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=rt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ve(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ye(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??rt}static _$Ei(){if(this.hasOwnProperty(et(`elementProperties`)))return;let e=Se(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(et(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(et(`properties`))){let e=this.properties,t=[...be(e),...xe(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ge(e))}else e!==void 0&&t.push(ge(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return he(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?tt:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?tt:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??nt)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};it.elementStyles=[],it.shadowRootOptions={mode:`open`},it[et(`elementProperties`)]=new Map,it[et(`finalized`)]=new Map,Ee?.({ReactiveElement:it}),(Ce.reactiveElementVersions??=[]).push(`2.1.2`);var at=globalThis,ot=e=>e,st=at.trustedTypes,ct=st?st.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,lt=`$lit$`,ut=`lit$${Math.random().toFixed(9).slice(2)}$`,dt=`?`+ut,ft=`<${dt}>`,pt=document,mt=()=>pt.createComment(``),ht=e=>e===null||typeof e!=`object`&&typeof e!=`function`,gt=Array.isArray,_t=e=>gt(e)||typeof e?.[Symbol.iterator]==`function`,vt=`[ 	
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
  `}var oo=function(e){let t=()=>to(e,ro);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>no(e),mudarAcessibilidade:n=>{let r={...t(),...n};return function(e,t){no(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}(e,r),r},vibrar:e=>{!io()||!t().vibrar||navigator.vibrate(e)}}}(`jogos_acessibilidade`),{vibrar:so}=oo,co=[`pt-BR`,`en`,`es-ES`];function lo(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function uo(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=co.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=lo(e);return co.find(e=>e.split(`-`)[0]===r)??`en`}var fo=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),po=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var mo=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,ho={pt:e=>e.i===0||e.i===1?`one`:mo(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:mo(e)?`many`:`other`};function go(e,t,n){let r=ho[lo(e).lingua]??ho[lo(uo(e)).lingua];return r===void 0?`other`:r(function(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}(t,n))}var _o=`pt-BR`;function vo(e){_o=e}function yo(e,t){return e===0?t.zero??t.other:t[go(_o,e)]??t.other}var bo={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>yo(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${yo(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${yo(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function xo(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function So(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${xo(t)}T${n}:${r}`}function Co(e=new Date){return xo(e).slice(0,7)}function wo(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return xo(new Date(n,r-1,i+t))}function To(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var Eo=1;function es(e,t){let n=xo(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return wo(e,-((To(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>wo(n,t))}(n,Eo);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Co(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var ts={decimal:`,`,milhar:`.`};function ns(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function rs(e){return function(e,t,n){return ns(e,t,n,ts)}(e,0,3)}var is=[`B`,`KB`,`MB`,`GB`,`TB`];function as(e,t=ts){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),is.length-1),r=n===0?0:1;return`${ns(e/1024**n,r,r,t)} ${is[n]}`}var os=`\xA0`,ss=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,cs=(e,t)=>`${e}:${t}`,ls=e=>e%12||12,us=(e,t)=>(n,r)=>`${ls(n)}:${r}${os}${n<12?e:t}`,ds=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,fs={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ss,entreDataEHora:`, `,hora12:us(`AM`,`PM`),hora24:ss,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ds(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:function(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:us(`AM`,`PM`),entreDataEHora:`, `,hora12:us(`AM`,`PM`),hora24:ss,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ds(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${os}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${os}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:cs,entreDataEHora:`, `,hora12:us(`a.${os}m.`,`p.${os}m.`),hora24:cs,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ds(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function ps(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function ms(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var hs=e=>e===void 0||e===0||Number.isNaN(e),gs=e=>(To(e)+6)%7,_s=class{c;constructor(e){this.c=e}decimal(e,t,n){return ns(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return ns(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return as(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=ns(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(gs(e)+1)}inicialDe(e){return this.inicial(gs(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=ms(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return hs(e)?``:this.dataDeISO(xo(e))}diaMes(e){if(e===void 0||e===``)return``;let t=ms(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(hs(e))return``;let t=So(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=ps(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=ps(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=ps(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return hs(e)?``:this.comMes(xo(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=ps(e),[a,o,s]=ps(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(xo(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=es(`semana`,t);return this.faixa(e,n)}let[n,r]=ps(xo(t));return e===`mes`?this.mesEAno(n,r):String(n)}},vs=new Map;function ys(e){let t=uo(e),n=vs.get(t);return n===void 0&&(n=new _s(fs[t]),vs.set(t,n)),n}ys(`pt-BR`);var bs=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;(()=>{let e=new Map;return bs.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,bs.split(`|`).indexOf(`|`)),e})(),(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();var xs=`modulepreload`,Ss=function(e,t){return new URL(e,t).href},Cs={},ws={},Ts=function(e){return e.pathname.endsWith(`.css`)},Es=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ec=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=Ss(e,n);let t=i(e),r=Ts(t);return Es(Cs,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?ws[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:xs,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete ws[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(ws[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tc=`pt-BR`;function nc(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function rc(e,t){(function(e){vo(e),function(e){ys(e)}(e)})(e),document.documentElement.dir=function(e){let{lingua:t,escrita:n}=lo(e);return n===``?fo.has(t)?`rtl`:`ltr`:po.has(n)?`rtl`:`ltr`}(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var ic={app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`,chamada:`Vamos jogar?`,resumo:`Tudo da casa: sem conta, sem anúncio e sem internet.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama), o Frutas, os Ladrilhos, o Empurra-caixa e a Feira pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, os Ladrilhos, o Campo Minado, o Frutas, os Barquinhos, o Caça-palavras, as Tintas, o Empurra-caixa e a Feira`,recPecas:`Cartas e peças`,recPecasTexto:`O Dominó, a Paciência, as Damas, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`A Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}},ac=`jogos_idioma`,T=function(e,t){return nc(e,t)}(bo,ic);(function(e){vn=e})(()=>T);var oc=`#ffffff`,sc=`#0f1115`,{temaAtual:cc,aplicarTema:lc,alternarTema:uc}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?sc:oc);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`jogos_tema`),dc={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function fc(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,dc[e]),n.append(r,...t),document.body.append(n),n}function pc(e,t=`success`,n){let r=fc(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function mc(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),fc(`primary`,n,` ${e.texto} `,r).toast()}function hc(e,t=`success`){pc(e,t,so)}function gc(){return ao({acessibilidade:oo,tema:{temaAtual:cc,aplicarTema:lc},notificar:hc,frases:T.acessibilidade})}function _c(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await ec(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var E=e=>e??x;function vc(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}var yc=[{nome:`vermelho`,cor:`#f2503f`,sombra:`#a82a1d`},{nome:`verde`,cor:`#35b36a`,sombra:`#1d7a43`},{nome:`roxo`,cor:`#8a55dd`,sombra:`#5b2fa3`},{nome:`rosa`,cor:`#ff86b5`,sombra:`#c24a7c`},{nome:`laranja`,cor:`#ff9630`,sombra:`#b95f0a`},{nome:`branco`,cor:`#fdf6e6`,sombra:`#c2ae86`}],bc={nome:`amarelo`,cor:`#ffd22e`,sombra:`#b98500`};function xc(e,{cor:t,sombra:n}){let r=`M${-e+7} -15 H${e-20} Q${e-6} -13 ${e-2} 0
    Q${e-6} 13 ${e-20} 15 H${-e+7} Q${-e+2} 15 ${-e+2} 9 V-9
    Q${-e+2} -15 ${-e+7} -15 Z`;return C`<path d=${r} fill="#05384f" opacity="0.35" transform="translate(0 3.5)"></path>
    <path d=${r} fill=${t} stroke=${n} stroke-width="2"></path>
    <path d=${`M${-e+9} -10.5 H${e-22}`} stroke="#fff" stroke-width="3" stroke-linecap="round"
      opacity="0.6"></path>`}var Sc=e=>C`${xc(40,e)}
  <rect x="-27" y="-7.5" width="36" height="17" rx="6" fill=${e.sombra} opacity="0.45"></rect>
  <rect x="-22" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <rect x="-9" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <path d="M9 -10 Q18 0 9 10" stroke="#8be0ff" stroke-width="5" fill="none" stroke-linecap="round"></path>`,Cc=e=>C`${xc(60,e)}
  <rect x="-46" y="-6.5" width="26" height="15" rx="5" fill=${e.sombra} opacity="0.45"></rect>
  <path d="M-14 -12 Q26 -10 34 1 Q26 12 -14 14 Q-4 1 -14 -12 Z" fill="#fff"></path>
  <path d="M-9 -4 Q12 -3 22 1" stroke=${e.cor===`#fdf6e6`?`#2f7de1`:e.cor} stroke-width="4" fill="none"
    stroke-linecap="round"></path>
  <circle cx="-14" cy="1" r="4" fill="#8a4a14"></circle>`,wc=e=>C`${xc(60,e)}
  ${[-39,-16,7].map(e=>C`<rect x=${e-9} y="-8" width="19" height="18" rx="3" fill="#8a4a14"></rect>
      <rect x=${e-9} y="-9" width="19" height="16" rx="3" fill="#e2a052"></rect>
      <path d=${`M${e-5} -5 L${e+6} 3 M${e+6} -5 L${e-5} 3`} stroke="#8a4a14" stroke-width="2.4"></path>`)}
  <circle cx="34" cy="0" r="6" fill="#8be0ff" stroke="#fff" stroke-width="2.5"></circle>`,Tc=C`${xc(40,bc)}
  <circle cx="-19" cy="1" r="10.5" fill="#fff" stroke="#f2503f" stroke-width="5" stroke-dasharray="8.2 8.2"></circle>
  <circle cx="12" cy="-6" r="6.2" fill="#fff"></circle><circle cx="12" cy="7" r="6.2" fill="#fff"></circle>
  <circle cx="14" cy="-6" r="3.4" fill="#231a33"></circle><circle cx="14" cy="7" r="3.4" fill="#231a33"></circle>
  <circle cx="15" cy="-7.4" r="1.2" fill="#fff"></circle><circle cx="15" cy="5.6" r="1.2" fill="#fff"></circle>
  <path d="M25 -3 Q29 0.5 25 4" stroke="#231a33" stroke-width="2.4" fill="none" stroke-linecap="round"></path>`;function Ec(e,t){if(e===0)return Tc;let n=yc[(e-1)%yc.length];return t===2?Sc(n):e%2==0?Cc(n):wc(n)}var el=e=>e===0?bc.nome:yc[(e-1)%yc.length].nome,tl=C`<ellipse cy="4" rx="8" ry="4" fill="#05384f" opacity="0.35"></ellipse>
  <circle r="7.5" fill="#f2503f"></circle><path d="M-7.2 -2 H7.2 V2.5 H-7.2 Z" fill="#fff"></path>
  <circle cx="-2.5" cy="-4" r="1.6" fill="#fff" opacity="0.8"></circle>`,nl=(e,t,n)=>C`<circle r="48" fill=${t}></circle><circle cy="-3" r="44" fill=${e}></circle>
    ${n}
    <path d="M-31 -16 A34 34 0 0 1 -8 -36" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"
      opacity="0.85"></path>`,rl=[nl(`#ff5a4a`,`#b32c1f`,C`<path d="M0 25 C-34 2 -24 -20 -9 -18 Q-2 -17 0 -9 Q2 -17 9 -18 C24 -20 34 2 0 25 Z" fill="#fff"></path>`),nl(`#ffc62b`,`#c98a00`,C`<path d="M0 -23 L7 -6 L25 -5 L11 6 L16 24 L0 14 L-16 24 L-11 6 L-25 -5 L-7 -6 Z" fill="#fff"
      stroke="#fff" stroke-width="4" stroke-linejoin="round"></path>`),nl(`#35b36a`,`#1b7340`,C`<path d="M-20 20 C-26 -10 0 -22 23 -19 C25 6 10 25 -20 20 Z" fill="#fff"></path>
      <path d="M-18 18 L9 -7" stroke="#35b36a" stroke-width="5" stroke-linecap="round"></path>`),nl(`#2f86ee`,`#1a529c`,C`<path d="M0 -25 C15 -4 20 4 20 11 A20 17 0 0 1 -20 11 C-20 4 -15 -4 0 -25 Z" fill="#fff"></path>`),nl(`#9159e6`,`#5b2fa3`,C`<path d="M8 -23 A24 24 0 1 0 23 13 A20 20 0 0 1 8 -23 Z" fill="#fff"></path>`),nl(`#fff3d9`,`#cdb588`,C`<path d="M-24 1 Q-4 -19 14 0 L26 -12 V14 L14 3 Q-4 22 -24 1 Z" fill="#f2672e"></path>
      <circle cx="-11" cy="-1" r="3.6" fill="#231a33"></circle>`)],il=C`<g fill="none" stroke="#e0559b" stroke-width="8" stroke-linecap="round">
    <path d="M-20 14 C-36 12 -34 30 -48 24"></path><path d="M20 14 C36 12 34 30 48 24"></path>
    <path d="M-12 20 C-18 34 -28 26 -30 36"></path><path d="M12 20 C18 34 28 26 30 36"></path>
  </g>
  <path d="M-27 6 C-30 -26 30 -26 27 6 C27 26 -27 26 -27 6 Z" fill="#ff7fbd"></path>
  <ellipse cx="-14" cy="-9" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-24 -14 -9)"></ellipse>
  <circle cx="-10" cy="2" r="6.5" fill="#fff"></circle><circle cx="10" cy="2" r="6.5" fill="#fff"></circle>
  <circle cx="-10" cy="0.4" r="3.6" fill="#231a33"></circle><circle cx="10" cy="0.4" r="3.6" fill="#231a33"></circle>
  <circle cx="-18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <circle cx="18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <ellipse cy="13" rx="4.4" ry="3.4" fill="#a82a6b"></ellipse>`,al=`#231a33`,ol=e=>{let[t,n,r]=e?[`#1c7a39`,`#4cc46c`,`#2c9a4b`]:[`#8a4a14`,`#f0a040`,`#c97421`];return C`<rect x="-17" y="-13" width="34" height="31" rx="6" fill=${t}></rect>
    <rect x="-17" y="-17" width="34" height="31" rx="6" fill=${n}></rect>
    <path d="M-17 -8.5 H17 M-17 5.5 H17" stroke=${r} stroke-width="2.5"></path>
    <path d="M-12 -13.5 H-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"></path>
    ${e?C`<path d="M-8 -2 L-2 4 L9 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"
            stroke-linejoin="round"></path>`:C`<path d="M-12.5 5 L12.5 -8" stroke=${r} stroke-width="4" stroke-linecap="round"></path>`}`},sl=C`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd83d" opacity="0.45"></rect>
  <rect x="-13" y="-13" width="26" height="26" rx="6" fill="none" stroke="#d97a00" stroke-width="3"
    stroke-dasharray="7 5.5"></rect>
  <circle r="4" fill="#d97a00"></circle>`,cl=C`<ellipse cy="15" rx="13" ry="3.5" fill="#000" opacity="0.18"></ellipse>
  <circle cx="-11.5" cy="-5" r="4.5" fill="#7a431c"></circle><circle cx="11.5" cy="-5" r="4.5" fill="#7a431c"></circle>
  <ellipse cy="3" rx="14.5" ry="13.5" fill="#a8622c"></ellipse>
  <path d="M-14 -4 A14 14 0 0 1 14 -4 Z" fill="#ff4d3d"></path>
  <rect x="-17" y="-6" width="34" height="4.5" rx="2.2" fill="#d1281c"></rect>
  <path d="M-8 -11 Q-5 -15 0 -15.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.7"></path>
  <circle cx="-6" cy="2" r="2.6" fill=${al}></circle><circle cx="6" cy="2" r="2.6" fill=${al}></circle>
  <circle cx="-5.2" cy="1.2" r="0.9" fill="#fff"></circle><circle cx="6.8" cy="1.2" r="0.9" fill="#fff"></circle>
  <ellipse cy="8.5" rx="7.5" ry="5" fill="#f3d3ac"></ellipse>
  <ellipse cy="5.8" rx="3" ry="2.1" fill=${al}></ellipse>
  <rect x="-2.8" y="9.5" width="5.6" height="4.6" rx="1.2" fill="#fff"></rect>
  <path d="M0 9.5 V14" stroke="#d9c3a5" stroke-width="0.9"></path>`,ll=C`<path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke=${al} stroke-width="8.5"
    stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke="#ffd83d" stroke-width="4.5" stroke-linecap="round"
    stroke-linejoin="round"></path>`,ul=[``,`#e02f3a`,`#2f7de1`,`#1f9a4d`,`#8a3fd0`,`#e0720a`,`#0b8a92`],dl=[[],[[0,0]],[[-11,-11],[11,11]],[[-12,-12],[0,0],[12,12]],[[-11,-11],[11,-11],[-11,11],[11,11]],[[-12,-12],[12,-12],[0,0],[-12,12],[12,12]],[[-12,-11],[0,-11],[12,-11],[-12,11],[0,11],[12,11]]],fl=(e,t)=>C`${(dl[e]??[]).map(([n,r])=>C`<circle cx=${t+n} cy=${r} r="5.4" fill=${ul[e]}></circle>`)}`,pl=([e,t])=>C`<rect x="-49" y="-24" width="98" height="48" rx="9" fill="#fffaf0" stroke="#c9ad78" stroke-width="2"></rect>
    <path d="M0 -17 V17" stroke="#c9ad78" stroke-width="2.4" stroke-linecap="round"></path>
    <circle r="3.2" fill="#c9953a"></circle>${fl(e,-24.5)}${fl(t,24.5)}`,ml=[{nome:`tomate`,forma:C`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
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
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],hl=C`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,gl=C`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`;function _l(e){if(e.forca===`sacola`)return gl;let t=ml[e.tipo]?.forma??C``;return e.forca===`caixote`?C`${hl}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}var vl=2.4,yl={x:50,y:50,raio:47},bl={x:89.5,y:52},xl={x:93.6,y:146},Sl=46,Cl={y:140,comprimento:15.6,raio:1.9},wl=.5,Tl=-.52,El=.014,eu=[[32,50],[58,50],[45,71]],tu=6.5,nu=[[34,28],[46,28],[58,28]],ru=[69,78,87],iu=[10,50],au={x:80.5,y:64,meia:6},ou=([e,t])=>[92-e,t],su=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],cu=[...su,...su.map(e=>({...e,de:ou(e.de),ate:ou(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[bl.x,bl.y],ate:[bl.x,170],raio:.5},{de:[bl.x,bl.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],lu={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},uu={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},du=2,fu=13e-5,pu=.27,mu=.45,hu=.3,gu=.15,_u=.14,vu=.025,yu=900,bu=.18,xu=9e3,Su=12e3,Cu=800,wu=700,Tu=5,Eu=2500,ed=()=>({angulo:wl,giro:0,apertada:!1}),td=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:lu[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:ed(),direita:ed()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),nd=e=>e.restam<=0,rd=e=>{let t=lu[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},id=e=>e.puxada===null?0:Math.min(1,e.puxada/yu);function ad(e,t){let{angulo:n}=e.palhetas[t],r=26.8,i=[r,Cl.y],a=[r+Cl.comprimento*Math.cos(n),Cl.y+Cl.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:i,ponta:a}:{eixo:ou(i),ponta:ou(a)}}function od(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||nd(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}var sd=(e,t)=>{e.bolas.push({...xl,vx:0,vy:-t,quieta:0,noCatavento:!1})};function cd(e){return!e.pronta||e.puxada===null||nd(e)?!1:(sd(e,bu+.04500000000000001*id(e)),e.pronta=!1,e.puxada=null,e.salva=xu,!0)}var ld=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function ud(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function dd(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=vl+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function fd(e,t,n){if(t.y<yl.y){let e=yl.x-t.x,n=yl.y-t.y,r=Math.hypot(e,n),i=r-(yl.raio-vl);i>0&&ud(t,e/r,n/r,i,mu);return}if(t.x>94.6&&ud(t,-1,0,t.x-94.6,mu),t.x>=5.4)return;let r=ud(t,1,0,5.4-t.x,mu),i=ru.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<vu||(ld(e,uu.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function pd(e,t){for(let n of cu){let r=dd(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=ud(t,r.nx,r.ny,r.fundo,mu);!n.elastico||i<vu||(t.vx+=r.nx*_u,t.vy+=r.ny*_u,e.elasticos[t.x<Sl?`esquerda`:`direita`]=180,ld(e,uu.elastico))}for(let[n,[r,i]]of eu.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;ud(t,s,c,o,0),t.vx+=s*gu,t.vy+=c*gu,e.palhacos[n]=180,ld(e,uu.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=ad(e,n),a=dd(t,r,i,Cl.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);ud(t,a.nx,a.ny,a.fundo,hu,-o*(a.y-r[1]),o*(a.x-r[0]))}}function md(e,t,n){for(let[r,[i,a]]of nu.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,ld(e,uu.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<Tu&&(e.vezes+=1,n.push(`vezes`)),e.vezes===Tu&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-iu[0])<7&&Math.abs(t.y-iu[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-au.x)<au.meia&&t.y>au.y+1&&t.y<au.y+9)||e.naCartola>0?!1:(e.naCartola=Cu,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=wu,e.salva=Su,ld(e,uu.festa),n.push(`festa`)):(ld(e,uu.cartola),n.push(`cartola`)),!0)}function hd(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!nd(e)?Tl:wl,r=Math.min(El*du,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/du}}function gd(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.x-t.x,a=n.y-t.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=vl-o/2;n.x+=s*l,n.y+=c*l,t.x-=s*l,t.y-=c*l;let u=(n.vx-t.vx)*s+(n.vy-t.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,t.vx+=u*s,t.vy+=u*c)}}}function _d(e,t,n){t.vy+=fu*du;let r=Math.hypot(t.vx,t.vy);r>pu&&(t.vx*=pu/r,t.vy*=pu/r),t.x+=t.vx*du,t.y+=t.vy*du;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+du:0,t.quieta<Eu||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function vd(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,wu),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!nd(e),t.push(`perdeu`))}function yd(e,t,n){if(e.puxada!==null&&(e.puxada+=du),hd(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-du)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-du),e.elasticos.direita=Math.max(0,e.elasticos.direita-du),e.pronta||(e.salva=Math.max(0,e.salva-du)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*du,e.embalo*=1-.0022*du,Math.floor(e.catavento/Math.PI)!==t&&ld(e,uu.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-du),e.naCartola===0&&e.bolas.push({x:au.x-1,y:au.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=du,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=wu,sd(e,bu+.04500000000000001*t())));for(let n of e.bolas)_d(e,n,t);gd(e.bolas);for(let t of e.bolas)pd(e,t),fd(e,t,n),t.x>bl.x&&t.y>xl.y&&t.vy>0&&(t.y=xl.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!md(e,t,n)),vd(e,n)}function bd(e,t,n){let r=[];for(e.sobra+=t*lu[e.ritmo].pressa;e.sobra>=du&&!nd(e);)e.sobra-=du,yd(e,n,r);return r}var xd=`#231a33`,Sd=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],Cd=(e,t)=>C`
  <g fill=${Sd[e%Sd.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?C`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${xd} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:C`${[-17,17].map(e=>C`<circle cx=${e} cy="-8" r="7" fill=${xd}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,wd=C`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>C`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,Td=C`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${xd}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${xd}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,Ed=e=>C`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?Td:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,ef=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,tf=C`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>C`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return C`<circle cx=${yl.x+47.7*Math.cos(t)} cy=${yl.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${ef} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,nf=e=>C`<circle r="50" fill=${e}></circle>`,rf=C`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,af=e=>C`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${e}></path>`,of=(e,t)=>Array.from({length:e},(n,r)=>C`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),sf=[{nome:`jabuticaba`,forma:C`${nf(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${rf}`},{nome:`acerola`,forma:C`${nf(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${rf}`},{nome:`limão`,forma:C`${nf(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${of(8,C`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:C`${nf(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${of(7,C`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:C`${nf(`#f5821f`)}
      ${of(9,C`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${of(5,C`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${af(`#3f8a34`)}${rf}`},{nome:`goiaba`,forma:C`${nf(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${of(9,C`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${of(4,C`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:C`${nf(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${of(8,C`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${of(11,C`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${of(6,C`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:C`${nf(`#6b4326`)}
      ${of(16,C`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:C`${nf(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${rf}`},{nome:`melancia`,forma:C`${nf(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${of(10,C`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${of(5,C`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],cf=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${sf[e]?.forma}</svg>`,lf=[0,90,180,270],uf=(e,t,n)=>C`<rect x="-48" y="-48" width="96" height="96" rx="15" fill=${t}></rect>
    <rect x="-48" y="-48" width="96" height="88" rx="15" fill=${e}></rect>
    <g transform="translate(0 -4)">${n}</g>
    <path d="M-34 -39 H14" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.55"></path>`,df=[uf(`#2f7de1`,`#1c549f`,C`${lf.map(e=>C`<g transform=${`rotate(${e})`}>
        <path d="M-36 -36 H-6 A30 30 0 0 1 -36 -6 Z" fill="#fff"></path>
        <path d="M-36 -36 H-22 A14 14 0 0 1 -36 -22 Z" fill="#ffd83d"></path></g>`)}<circle r="7" fill="#fff"></circle>`),uf(`#ffc62b`,`#c98a00`,C`<path d="M0 -36 L36 0 L0 36 L-36 0 Z" fill="#fff"></path>
      <path d="M0 -20 L20 0 L0 20 L-20 0 Z" fill="#f2672e"></path>`),uf(`#ff6554`,`#bf3426`,C`${lf.map(e=>C`<path d="M0 -4 C-20 -14 -16 -36 0 -36 C16 -36 20 -14 0 -4 Z" fill="#fff"
          transform=${`rotate(${e})`}></path>`)}<circle r="9" fill="#ffd83d"></circle>`),uf(`#35b36a`,`#1d7a43`,C`${lf.map(e=>C`<path d="M-4 -4 C-28 -6 -36 -20 -34 -34 C-20 -36 -6 -28 -4 -4 Z" fill="#e4ffd9"
          transform=${`rotate(${e})`}></path>`)}`),uf(`#8a55dd`,`#5b2fa3`,C`<circle r="29" fill="none" stroke="#fff" stroke-width="9"></circle>
      <circle r="11" fill="#7fe3f5"></circle>`),uf(`#25bcc4`,`#127d84`,C`<path d="M0 -38 L9 -9 L38 0 L9 9 L0 38 L-9 9 L-38 0 L-9 -9 Z" fill="#fff"></path>
      <circle r="6" fill="#ff6554"></circle>`)],ff=[{nome:`copas`,forma:C`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:C`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:C`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:C`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],pf=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],mf={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},hf=e=>{let t=pf[e%13]??``;return`${mf[t]??t} de ${ff[Math.floor(e/13)]?.nome}`},gf=e=>S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${ff[e]?.forma}</svg>`,_f=(e,t,n)=>C`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>C`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,vf=_f(`#9a6240`,`#c98f66`,`#ff8f9c`),yf=C`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,bf=C`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,xf={toupeira:vf,dourada:_f(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:yf},Sf=e=>S`<svg viewBox="-32 -32 64 64" aria-hidden="true">${xf[e]}</svg>`,Cf=`#231a33`,D=(e,t,n,r,i=0)=>C`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,wf=(e,t,n,r)=>C`${[e-n,e+n].map(e=>C`<circle cx=${e} cy=${t} r=${r} fill=${Cf}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,Tf=(e,t,n,r,i)=>C`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,Ef=(e,t,n,r,i,a)=>C`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${Tf(e+n/2,t+n/2,n*.7,i,a)}`,ep=C`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,tp=(e,t,n,r=0)=>C`<g fill="#ffd83d" stroke="#ffd83d">${D(e,t,n,ep,r)}</g>`,np=C`${[0,60,120,180,240,300].map(e=>C`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,rp=C`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${Ef(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${Ef(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${Ef(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${Ef(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${Ef(48,39,20,`#ff6f61`,`#fff`,`9`)}${Ef(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${Ef(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${Ef(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${Ef(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  <g transform="translate(94 62) rotate(26)">
    <rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${Cf}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>
  </g>`,ip=C`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${D(97,16,.22,ep,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${D(97,16,.1,ep,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${wf(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,ap=(e,t,n,r,i=0)=>D(t,n,r/50,sf[e]?.forma??C``,i),op=C`${ap(5,24,70,15,10)}${ap(4,93,63,22,12)}${ap(9,57,55,33,-10)}
  ${ap(2,94,27,12,20)}${ap(1,25,41,9)}${ap(0,76,84,8)}`,sp=C`<g transform="rotate(-7 60 50)">
    ${Ef(6,16,25,`#fff`,`#3d2c00`,`S`)}${Ef(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${Ef(62,16,25,`#fff`,`#3d2c00`,`L`)}${Ef(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${Ef(6,44,25,`#fff`,`#b98b00`,`R`)}${Ef(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${Ef(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${Tf(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,cp=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?C`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:C`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,lp=C`${cp(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${cp(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${cp(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,up=C`${D(20,78,.7,sl)}${D(95,25,.75,ol(!0),6)}
  ${D(87,64,1.45,ol(!1))}${D(45,58,1.75,cl,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,dp=(e,t,n,r,i=0)=>D(t,n,r,ml[e]?.forma??C``,i),fp=C`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${dp(4,34,56,.4,-8)}${dp(5,86,57,.4,8)}${dp(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>C`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,pp=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,mp=C`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,hp=C`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>C`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,gp=C`${pp(28,56,-10,mp)}${pp(92,56,10,hp)}
  ${pp(60,44,0,D(0,0,.38,np))}`,_p=C`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${wf(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${Cf} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,vp=C`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${wf(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${Cf}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${Cf} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,yp=C`<path d="M-26 -8 L-25 -33 L-9 -24 H9 L25 -33 L26 -8 Z" fill="#7a5aa8"></path>
  <ellipse cy="1" rx="28" ry="27" fill="#9b7bd0"></ellipse>
  <path d="M-14 12 Q0 34 14 12 Q0 5 -14 12 Z" fill="#e9defb"></path>
  <circle cx="-11.5" cy="-6" r="12" fill="#fff"></circle><circle cx="11.5" cy="-6" r="12" fill="#fff"></circle>
  <circle cx="-11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>
  <circle cx="11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>${wf(0,-6,10,5.4)}
  <path d="M-4.5 1 H4.5 L0 10 Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="2" stroke-linejoin="round"></path>`,bp=C`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${Cf} stroke-width="3.5" stroke-linecap="round"></path>`,xp=C`${D(90,62,.95,vp,7)}${D(40,58,1.12,_p,-5)}
  ${D(93,19,.62,bp,16)}`,Sp=(e,t,n,r,i=`#fff`)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,Cp=(e,t,n)=>C`${Tf(-13,-20,14,t,n)}<g fill=${t}>${D(-13,-5,.28,ff[e]?.forma??C``)}</g>`,wp=C`${Sp(34,56,-20,Cp(3,Cf,`J`))}
  ${Sp(54,49,-5,Cp(0,`#e02f3a`,`Q`))}
  ${Sp(80,53,13,C`${Tf(-12,-20,15,Cf,`A`)}
      <g fill=${Cf}>${D(-15,-15,.34,ff[1].forma)}</g>`)}`,Tp=(e,t,n,r,i,a)=>C`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,Ep=C`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,em=C`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${Tp(38,36,.8,`#3b3350`,`#1d172c`,C``)}${Tp(79,60,1.05,`#fffaf0`,`#d9bf8f`,Ep)}`,tm=C`${Sp(30,54,-14,C`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${D(0,0,.24,ep)}</g>`,`#7447d6`)}${Sp(90,54,14,D(0,0,.42,np))}${Sp(60,47,0,D(0,0,.42,np))}
  ${tp(60,8,.1)}${tp(106,12,.08,20)}${tp(14,14,.08,-14)}`,nm=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,rm=C`<g fill="none" stroke-linecap="round">
    <path d=${nm} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${nm} stroke="#22a355" stroke-width="18"></path>
    <path d=${nm} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${Cf}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${Cf}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,im=C`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${D(60,45,1.02,vf)}${D(60,80,1.05,bf)}`,am=C`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:C`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,om=C`${D(97,26,.34,wd,20)}
  ${tp(18,22,.13,-14)}${tp(108,60,.09,12)}
  ${D(54,37,.66,Cd(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`,sm=(e,t,n)=>D(t,n,.26,df[e]??C``),cm=C`<rect x="8" y="8" width="84" height="84" rx="8" fill="#7a3115"></rect>
  <rect x="64" y="12" width="25" height="51" rx="4" fill="#ffe9d6"></rect>
  ${sm(0,24,24)}${sm(1,50,24)}${sm(3,24,50)}${sm(4,50,50)}
  ${sm(2,24,76)}${sm(0,50,76)}${sm(1,76,76)}
  <g transform="translate(97 37) rotate(14)">
    <rect x="-14" y="-24" width="30" height="55" rx="6" fill="#000" opacity="0.22"></rect>
    ${D(0,-13.5,.28,df[5]??C``)}${D(0,13.5,.28,df[5]??C``)}
  </g>`,lm=C`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.75">
    <path d="M6 58 q5 -5 10 0 t10 0"></path><path d="M84 88 q5 -5 10 0 t10 0"></path>
    <path d="M52 12 q5 -5 10 0 t10 0"></path>
  </g>
  ${D(31,24,.72,Ec(1,2),-14)}${D(98,34,.62,Ec(3,3),-78)}
  ${D(22,84,.95,tl)}${D(58,60,1.18,Tc,-14)}`,um=(e,t,n,r,i)=>C`<g transform=${`translate(${e} ${t}) rotate(${n}) scale(0.78)`}>
    <rect x="-46" y="-24" width="102" height="48" rx="9" fill="#1b2a86" opacity="0.55"></rect>${pl([r,i])}
  </g>`,dm=C`${um(28,54,78,5,3)}${um(92,54,102,4,2)}${um(60,48,90,6,6)}`,fm=(e,t,n,r=.21)=>D(t,n,r,rl[e]??C``),pm={sudoku:rp,minas:ip,frutas:op,cacapalavras:sp,tintas:lp,caixas:up,feira:fp,kobijong:gp,bicharada:xp,paciencia:wp,damas:em,memoria:tm,cobrinha:rm,toupeiras:im,blocos:am,fliperama:om,ladrilhos:cm,barquinhos:lm,domino:dm,bolhas:C`${fm(0,18,14)}${fm(1,39,14)}${fm(1,81,14)}${fm(3,102,14)}
  ${fm(2,28.5,32)}${fm(4,91.5,32)}${fm(0,13,48,.12)}${fm(3,107,52,.12)}
  <path d="M60 31 V8" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 8"></path>
  ${D(60,68,.72,il)}${fm(1,60,42,.2)}`},mm=e=>S`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${pm[e]}
  </svg>`,hm=S`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${ep}</g>
</svg>`,gm=(e,t)=>C`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,_m=S`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${tp(24,26,.2,-14)}${tp(74,14,.11,10)}
  ${D(113,30,.5,bp,18)}
  ${ap(9,34,78,26,-12)}
  ${D(117,88,.92,_p,8)}
  ${C`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${gm(59,49)}${gm(89,49)}${gm(74,64)}${gm(59,79)}${gm(89,79)}
  </g>`}
  ${ap(4,59,106,12,10)}
</svg>`;function O(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function k(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function A(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var j=e=>O(e)??{};function vm(e,t,n){let r=j(e),i=r[t];return i!==void 0&&i<=n?!1:(k(e,{...r,[t]:n}),!0)}function ym(e,t,n){let r=j(e);return n<=(r[t]??0)?!1:(k(e,{...r,[t]:n}),!0)}var M=(e,t)=>Math.floor(t()*e);function bm(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=M(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var N=(e,t,n)=>`${e} ${e===1?t:n}`,xm={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function Sm(e,t,n,r){let[i,a]=xm[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var Cm={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},wm=e=>Cm[e.toLowerCase()]??null,Tm=24;function Em(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<Tm||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}var eh=800,th=1e3/60,nh={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,rh))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,rh),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/eh*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/th,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function rh(){nh.medir()}function ih(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}function ah(e={}){if(document.documentElement.classList.contains(`kk-a11y-movimento`)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:ih()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return nh.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var oh=600,sh=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function P(){ah()}var ch=e=>{ah({origem:e,quantidade:14,duracao:120,velocidade:.6})};function lh(...e){for(let t of e)t!==null&&(ch(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),oh))}function uh(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),oh)}}var dh=class extends pa{constructor(e){if(super(e),this.it=w,e.type!==da.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===w||e==null)return this._t=void 0,this.it=e;if(e===bi)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};dh.directiveName=`unsafeHTML`,dh.resultType=1;var fh=fa(dh),ph=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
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
`,"../../../packages/kit/icones/outline/player-skip-forward.svg":`<!--
tags: [button, player, video, film, music, omit, skip, forward, content, entertainment]
category: Media
version: "1.28"
unicode: "ed49"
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
  <path d="M4 5v14l12 -7l-12 -7" />
  <path d="M20 5l0 14" />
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
`,"../../../packages/kit/icones/outline/switch-horizontal.svg":`<!--
tags: [toggle, left, right, arrows, switch, horizontal, navigation, flow, movement, route]
category: Arrows
version: "1.0"
unicode: "eb31"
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
  <path d="M16 3l4 4l-4 4" />
  <path d="M10 7l10 0" />
  <path d="M8 13l-4 4l4 4" />
  <path d="M4 17l9 0" />
</svg>
`}),mh={anotar:`pencil`,apagar:`eraser`,bandeira:`flag`,desfazer:`arrow-back-up`,dica:`bulb`,embaralhar:`arrows-shuffle`,passar:`player-skip-forward`,pausar:`player-pause`,continuar:`player-play`,recomecar:`refresh`,subir:`stack-push`,trocar:`switch-horizontal`,voltar:`chevron-left`};function hh(e){let t=mh[e],n=Object.entries(ph).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?w:S`<span class="jg__icone" aria-hidden="true">${fh(n)}</span>`}var gh=(e,t)=>S`<a class="jg__voltar" href=${e}>${hh(`voltar`)}${t}</a>`;function F(e,t,n=w,r=w){return S`<header class="jg__topo">
    ${gh(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function I(e){return S`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${gh(`#/home`,`Jogos`)} ${mm(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?S`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${hh(`continuar`)}${e.continuar.texto}</a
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
  </main>`}var _h=(e,t,n,r)=>S`<label
    ><input
      type="checkbox"
      name=${e}
      .checked=${n}
      @change=${e=>r(e.target.checked)}
    />
    ${t}</label
  >`;function L(e,t,n,r={}){return S`<button
    type="button"
    class="jg__botao"
    data-acao=${e}
    ?disabled=${r.desligado??!1}
    aria-pressed=${r.ligado??w}
    @click=${n}
  >
    ${hh(r.icone??e)}${t}
  </button>`}function R(e,t,n,r){return S`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
  </section>`}var vh=`jogos_barquinhos_partida`,yh=`jogos_barquinhos_tempos`,bh=()=>O(vh),xh=e=>k(vh,e),Sh=4,Ch={facil:{barcos:8,minimo:5,maximo:8},medio:{barcos:10,minimo:10,maximo:14},dificil:{barcos:13,minimo:16,maximo:40}},wh=e=>e.onde[0]===Sh,Th=(e,t)=>e.deitado?e.trilho*6+t:t*6+e.trilho;function Eh(e,t,n){n.fill(0);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<i.tamanho;e+=1)n[Th(i,t[r]+e)]=1}}function eg(e,t,n){let r=t,i=t;for(;r>0&&n[Th(e,r-1)]===0;)--r;for(;i+e.tamanho<6&&n[Th(e,i+e.tamanho)]===0;)i+=1;return[r,i]}function tg(e,t){let n=new Uint8Array(36);return Eh(e.barcos,e.onde,n),eg(e.barcos[t],e.onde[t],n)}var ng=e=>{let t=0;for(let n=0;n<e.length;n+=1)t=t*5+e[n];return t};function rg(e,t){let n=e;for(let e=t.length-1;e>=0;--e)t[e]=n%5,n=Math.floor(n/5)}function ig(e){let t=new Uint8Array(e.length),n=new Uint8Array(36),r=e.map((t,n)=>5**(e.length-1-n)),i=e.map(e=>e.deitado?1:6),a=e.map(e=>Th(e,0));return(o,s)=>{rg(o,t),Eh(e,t,n);for(let c=0;c<e.length;c+=1){let l=i[c],u=r[c],d=t[c],{tamanho:f}=e[c],p=a[c]+d*l;for(let e=1;e<=d&&n[p-e*l]===0;e+=1)s(o-e*u);let m=p+(f-1)*l;for(let e=1;d+f+e<=6&&n[m+e*l]===0;e+=1)s(o+e*u)}}}function ag(e,t=1/0){let n=ig(e.barcos),r=ng(e.onde),i=new Set([r]),a=[r],o=e=>{i.has(e)||(i.add(e),a.push(e))};for(let e=0;e<a.length;e+=1){if(a.length>t)return null;n(a[e],o)}let s=5**(e.barcos.length-1),c=a.filter(e=>Math.floor(e/s)===Sh),l=new Map(c.map(e=>[e,0])),u=0,d=e=>{l.has(e)||(l.set(e,u),c.push(e))};for(let e=0;e<c.length;e+=1){let t=c[e];u=l.get(t)+1,n(t,d)}return l}function og(e,t){let n=t.get(ng(e.onde));if(n===void 0||n===0)return null;for(let r=0;r<e.barcos.length;r+=1){let[i,a]=tg(e,r);for(let o=i;o<=a;o+=1){let i=e.onde.with(r,o);if(t.get(ng(i))===n-1)return[r,o]}}return null}function sg(e,t){let n=[{deitado:!0,tamanho:2,trilho:2}],r=[M(2,t)],i=new Uint8Array(36);for(let a=0;a<200&&n.length<e;a+=1){Eh(n,r,i);let e=t()<.45,a=t()<.35?3:2,o=M(6,t);if(e&&o===2)continue;let s={deitado:e,tamanho:a,trilho:o},c=M(6-a+1,t);Array.from({length:a},(e,t)=>Th(s,c+t)).every(e=>i[e]===0)&&(n.push(s),r.push(c))}return n.length===e?{barcos:n,onde:r}:null}var cg=12e3;function lg(e,t){let{barcos:n,minimo:r,maximo:i}=Ch[e];for(;;){let a=sg(n,t),o=a===null?null:ag(a,cg);if(a===null||o===null)continue;let s=0;for(let e of o.values())e<=i&&(s=Math.max(s,e));if(s<r)continue;let c=[...o].flatMap(([e,t])=>t===s?[e]:[]),l=new Uint8Array(n);rg(c[M(c.length,t)],l);let u=[...l];return{nivel:e,barcos:[...a.barcos],inicio:u,onde:[...u],feitas:[],minimo:s,segundos:0,dicas:0}}}function ug(e,[t,n]){if(wh(e)||e.barcos[t]===void 0||e.onde[t]===n)return!1;let[r,i]=tg(e,t);return n<r||n>i?!1:(e.onde[t]=n,e.feitas.push([t,n]),!0)}function dg(e){e.onde=[...e.inicio],e.feitas=[]}function fg(e){let t=e.feitas.slice(0,-1);dg(e);for(let n of t)ug(e,n)}var pg={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},mg=40,hg=6*mg,gg=hg+28,_g=.15,vg=null,yg=null,bg=null,xg=``,Sg=!1;function Cg(){bg=yg=vg=null,xg=``,Sg=!1}var wg=()=>document.querySelector(`.bq__barco[data-barco="0"]`);function Tg(e,t){for(let e of wg()?.getAnimations()??[])e.cancel();xh(lg(e,Math.random)),Cg(),y(`barquinhos/jogar`),t()}function Eg(e,t){let n=(t+e.tamanho/2)*mg,r=(e.trilho+.5)*mg;return e.deitado?`translate(${n}px, ${r}px)`:`translate(${r}px, ${n}px) rotate(-90deg)`}function e_(e){if(sh())return;let t=e.barcos[0];requestAnimationFrame(()=>{wg()?.animate([{transform:Eg(t,e.onde[0])},{transform:Eg(t,6.5)}],{duration:700,easing:`ease-in`,fill:`forwards`})})}function t_(e,t,n){let r=ug(e,t);return n(),r?(yg=null,xg=``,wh(e)&&(e.dicas===0&&(Sg=vm(yh,e.nivel,e.segundos)),e_(e),P()),xh(e),!0):!1}function n_(e,t,n){t(e),yg=null,xg=``,xh(e),n()}function r_(e,t){let n=t.currentTarget.getBoundingClientRect(),r=gg/n.width/mg;return(e.deitado?t.clientX-n.left:t.clientY-n.top)*r}function i_(e,t){let n=t.target.closest(`[data-barco]`);if(n===null||wh(e)||t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let r=Number(n.dataset.barco),[i,a]=tg(e,r),o=e.onde[r];vg={i:r,origem:r_(e.barcos[r],t)-o,de:i,ate:a,onde:o,andou:!1}}function a_(e,t,n){if(vg===null||!t.isPrimary)return;let r=r_(e.barcos[vg.i],t)-vg.origem;Math.abs(r-e.onde[vg.i])>_g&&(vg.andou=!0),vg.onde=Math.min(Math.max(r,vg.de),vg.ate),n()}function o_(e,t){let n=vg;if(vg=null,n===null)return;let r=n.de===n.ate;!n.andou&&yg?.[0]===n.i?t_(e,yg,t):(r?xg=`Este barco está preso: abra espaço para ele.`:n.andou||(xg=`Arraste o barco para a frente ou para trás.`),t_(e,[n.i,Math.round(n.onde)],t))}function s_(e){let t=bh(),n=j(yh);return I({jogo:`barquinhos`,classe:`bq`,nome:`Barquinhos`,regra:`A marina lotou, e o barco amarelo quer sair para o mar. Arraste os outros para abrir caminho: cada um só anda para a frente e para trás. Toda marina tem saída.`,continuar:t!==null&&!wh(t)&&t.feitas.length>0?{href:`#/barquinhos/jogar`,texto:`Continuar: ${pg[t.nivel]}`}:null,escolhas:Object.keys(Ch).map(t=>{let r=n[t];return{id:t,nome:pg[t],detalhe:r===void 0?`${Ch[t].barcos} barcos`:A(r),escolher:()=>Tg(t,e)}})})}var c_=[[30,26],[142,14],[205,62],[66,98],[168,118],[22,172],[112,186],[212,206],[60,226]].map(([e,t])=>C`<path class="bq__onda" d=${`M${e} ${t} q5 -5 10 0 t10 0 t10 0`}></path>`),l_=C`<rect class="bq__deque" x=${-14} y=${-14} width=${gg} height=${gg} rx="16"></rect>
  ${Array.from({length:11},(e,t)=>{let n=-14+(t+1)*(gg/12);return C`<path class="bq__tabua" d=${`M${n} -14 V${gg} M-14 ${n} H${gg}`}></path>`})}
  <rect class="bq__agua" x="-2" y="-2" width=${hg+4} height=${hg+4} rx="8"></rect>
  <rect class="bq__agua" x=${hg-2} y=${2*mg+1} width=${18} height=${38}></rect>
  ${c_}
  <path class="bq__rumo" d=${`M${hg-26} ${2.5*mg} h22 m-9 -9 l9 9 l-9 9`}></path>
  <g transform=${`translate(${hg+6} ${2*mg-2})`}>${tl}</g>
  <g transform=${`translate(${hg+6} ${3*mg+2})`}>${tl}</g>`;function u_(e,t){let n=N(e.feitas.length,`jogada`,`jogadas`),r=wh(e);return S`<main class="jg bq" data-jogo="barquinhos">
    ${F(`#/barquinhos`,`Menu`,n,A(e.segundos))}
    <svg
      class="bq__marina jg__toque"
      viewBox="${-14} ${-14} ${gg} ${gg}"
      role="group"
      aria-label="A marina, de 6 filas por 6 colunas. A saída fica à direita da fila 3."
      @pointerdown=${t=>i_(e,t)}
      @pointermove=${n=>a_(e,n,t)}
      @pointerup=${()=>o_(e,t)}
      @pointercancel=${()=>{vg=null,t()}}
    >
      ${l_}
      ${yg===null?w:C`<g class="bq__sombra" style=${`transform:${Eg(e.barcos[yg[0]],yg[1])}`}
              >${Ec(yg[0],e.barcos[yg[0]].tamanho)}</g>`}
      ${e.barcos.map((t,n)=>{let i=e.onde[n],a=vg?.i===n;return C`<g class="bq__barco" role="button" tabindex=${r?-1:0} aria-label=${function(e,t,n){let[r,i]=e.deitado?[`fila`,`colunas`]:[`coluna`,`filas`];return`Barco ${el(t)}, na ${r} ${e.trilho+1}, ${i} ${n+1} a ${n+e.tamanho}`}(t,n,i)}
          data-barco=${n} data-onde=${i} ?data-dica=${yg?.[0]===n} ?data-dedo=${a}
          style=${`transform:${Eg(t,a&&vg!==null?vg.onde:i)}`}>
          <rect class="bq__foco" x=${-t.tamanho*20+1} y="-19" width=${t.tamanho*40-2} height="38" rx="9"></rect>
          ${Ec(n,t.tamanho)}</g>`})}
    </svg>
    ${r?R(`Para o mar!`,`Em ${A(e.segundos)}${Sg?`, o seu melhor tempo`:``}. Foram ${n}, e ${e.feitas.length<=e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>Tg(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${xg}</p>
            <div class="jg__acoes jg__largura">
              ${L(`desfazer`,`Desfazer`,()=>n_(e,fg,t),{desligado:e.feitas.length===0})}
              ${L(`dica`,`Dica`,()=>function(e,t){bg??=ag(e),yg=bg===null?null:og(e,bg),xg=`Toque no barco que pisca, e ele vai para onde está a sombra.`,e.dicas+=1,xh(e),t()}(e,t))}
              ${L(`recomecar`,`Recomeçar`,()=>n_(e,dg,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var d_={id:`barquinhos`,nome:`Barquinhos`,frase:`A marina lotou: abra caminho para o barco amarelo sair.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?bh():null;return n===null?s_(t):u_(n,t)},esquecer:Cg,bater:()=>{let e=bh();return e===null||wh(e)||vg!==null?!1:(e.segundos+=1,xh(e),!0)},tecla:(e,t)=>{let n=bh(),r=document.activeElement?.closest(`[data-barco]`),i=wm(e);if(n===null||!r||i===null)return!1;let a=Number(r.dataset.barco),o=i===`direita`||i===`esquerda`;if(n.barcos[a]?.deitado!==o)return!0;let s=i===`direita`||i===`baixo`?1:-1;return t_(n,[a,n.onde[a]+s],t),!0}},f_=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),p_=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],m_=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],h_=p_.map(([e,t],n)=>({nome:t,cor:m_[n%m_.length]??m_[0],svg:Object.entries(f_).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),g_=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:h_.find(t=>t.nome===e)?.svg??``})),__=`jogos_bicharada_partida`,v_=`jogos_bicharada_opcoes`,y_=`jogos_bicharada_recordes`,b_={jogadores:1,mostrarLugares:!1},x_=()=>O(__),S_=e=>k(__,e),C_=()=>({...b_,...O(v_)}),w_=e=>k(v_,e),T_=()=>O(y_)??{},E_={facil:6,medio:8,dificil:10};function e1(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var t1=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function n1(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of t1[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var r1=e=>e*(e+1)/2,i1=e=>e.monte.length===0;function a1(e){let t=e.monte[0];return t===void 0?null:e1(t,e.giro)}function o1(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(n1(e.mesa,t,e1(n,i))>0)return i}return null}var s1=e=>e.mesa.some((t,n)=>o1(e,n)!==null);function c1(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function l1(e,t){let n=e.monte[0],r=a1(e);if(n===void 0||r===null)return!1;let i=n1(e.mesa,t,r);if(i===0)return!1;let a=r1(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,c1(e),!0}function u1(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function d1(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=n1(e.mesa,r,e1(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function f1(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function p1(e,t,n){let r=E_[e],i=f1(r,n),a=Array.from({length:24},()=>f1(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var m1=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],h1=e=>m1.find(([t])=>t===e)?.[1]??e,g1=e=>`Jogador ${e+1}`,_1=e=>N(e,`ponto`,`pontos`),v1=null,y1=!1;function b1(){v1=null,y1=!1}function x1(e,t,n){S_(p1(e,t,Math.random)),b1(),y(`bicharada/jogar`),n()}function S1(e,t,n){i1(e)||(v1=null,t(),i1(e)&&P(),i1(e)&&e.pontos.length===1&&e.ajudas===0&&(y1=function(e,t){let n=T_();return(n[e]??0)>=t?!1:(k(y_,{...n,[e]:t}),!0)}(e.nivel,e.pontos[0]??0)),S_(e),n())}var C1=[`em cima`,`à direita`,`embaixo`,`à esquerda`],w1=e=>e.map((e,t)=>`${g_[e]?.nome??``} ${C1[t]??``}`).join(`, `);function T1(e){let t=e.map(e=>g_[e]?.cor??``);return S`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>S`<i>${fh(g_[e]?.svg??``)}</i>`)}</span
  >`}function E1(e){let t=C_(),n=x_(),r=T_();return I({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!i1(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${h1(n.nivel)}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{w_({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:m1.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>x1(n,t.jogadores,e)}}),extra:S`<div class="jg__opcoes jg__largura">
      ${_h(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{w_({...t,mostrarLugares:n}),e()})}
    </div>`})}function e0(e){let t=e.pontos.length===1;return S`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>S`<li aria-current=${!t&&!i1(e)&&r===e.vez?`true`:w}>
          ${t?w:S`<small>${g1(r)}</small>`}
          <strong>${t?_1(n):n}</strong>
        </li>`)}
  </ol>`}function t0(e,t,n){let r=e.historico.at(-1)?.casa;return S`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?o1(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return S`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:w1(i)}`}
        data-i=${a}
        data-lugar=${s??w}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===v1}
        @click=${()=>{o!==null&&(o===e.giro?S1(e,()=>l1(e,a),n):t&&S1(e,()=>{e.giro=o},n))}}
      >
        ${i===null?w:T1(i)}
      </button>`})}
  </div>`}function n0(e,t,n){return S`<div class="bc__mao jg__largura">
      ${L(`desfazer`,`Desfazer`,()=>S1(e,()=>u1(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${w1(t)}`}
        @click=${()=>S1(e,()=>function(e){e.giro=(e.giro+1)%4}(e),n)}
      >
        ${T1(t)}
      </button>
      ${s1(e)?L(`dica`,`Dica`,()=>S1(e,()=>{v1=d1(e)},n)):S`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>S1(e,()=>function(e){let t=e.monte[0];return t===void 0||s1(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),c1(e),!0)}(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function r0(e){if(e.pontos.length===1)return`Você fez ${_1(e.pontos[0]??0)}${y1?`, o seu recorde`:``}.`;let t=function(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}(e),n=t.map(g1).join(` e `),r=_1(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function i0(e,t){let n=a1(e);return S`<main class="jg bc" data-jogo="bicharada">
    ${F(`#/bicharada`,`Menu`,h1(e.nivel),N(e.monte.length,`carta`,`cartas`))}
    ${e0(e)} ${t0(e,C_().mostrarLugares,t)}
    ${n===null?R(`Acabaram as cartas!`,r0(e),`Jogar outra`,()=>x1(e.nivel,e.pontos.length,t)):n0(e,n,t)}
  </main>`}var a0=500;function o0(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>a0?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var s0=`jogos_blocos_recordes`,c0=1.8,l0=3.2,u0=12.5,d0=5.5,f0=8,p0=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],m0=e=>e.larga>0?30:19,h0=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),g0=e=>p0[e%p0.length].flatMap(e=>Array.from({length:f0},(t,n)=>Number(e[n])||0)),_0=e=>({x:e,y:126.2,vx:0,vy:0});function v0(e){e.bolas=[_0(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}var y0=e=>e.vidas<=0;function b0(e,t){let n=m0(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function x0(e,t){let n=e.bolas[0];if(!e.pronta||!n||y0(e))return;let r=(t()-.5)*.9;n.vx=h0(e)*Math.sin(r),n.vy=-h0(e)*Math.cos(r),e.pronta=!1}function S0(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%f0*u0,a=14+Math.floor(r/f0)*d0,o=t.x-Math.min(i+u0,Math.max(i,t.x)),s=t.y-Math.min(a+d0,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+u0/2,y:a})}return}}}function C0(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function w0(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=h0(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(c0,t.x)),t.y=Math.max(c0,t.y);let s=m0(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=h0(e)*Math.sin(n),t.vy=-h0(e)*Math.cos(n),t.y=126.2}S0(e,t,r)}function T0(e,t,n){for(let r=t;r>0&&!e.pronta&&!y0(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)w0(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-c0<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=m0(e)/2+3;return r&&C0(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=g0(e.fase),v0(e)):e.bolas.length===0&&(--e.vidas,v0(e))}}var E0={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},ev=null,tv=null;function nv(){tv?.parar(),ev=tv=null}function rv(e){tv?.parar(),ev={jogo:function(){let e={fase:0,blocos:g0(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return v0(e),e}(),parada:!1,recorde:!1},tv=o0(t=>{let n=ev;if(n===null||n.parada||n.jogo.pronta||y0(n.jogo))return;let{fase:r}=n.jogo;T0(n.jogo,t,Math.random),y0(n.jogo)&&(n.recorde=ym(s0,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&P(),e()},()=>{ev!==null&&(ev.parada=!0),e()}),e()}function iv(e,t){ev===null||ev.parada||(b0(ev.jogo,e),t())}function av(e){ev!==null&&(ev.parada=!1,x0(ev.jogo,Math.random),e())}function ov(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var sv=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`];function cv(e){ev===null&&rv(e);let t=ev,n=t.jogo,r=m0(n)/2;return S`<main class="jg qb" data-jogo="blocos">
    ${F(`#/blocos`,`Menu`,`${n.pontos} pontos`,N(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>iv(ov(t),e)}
      @pointermove=${t=>iv(ov(t),e)}
      @pointerup=${()=>av(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:C`<rect class="qb__bloco" data-toques=${e}
              fill=${sv[Math.floor(t/8)%sv.length]}
              x=${t%8*u0+.5}
              y=${14+Math.floor(t/8)*d0+.5}
              width=${u0-1} height=${d0-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>C`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${E0[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${l0}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>C`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${c0}></circle>`)}
    </svg>
    ${y0(n)?R(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>rv(e)):S`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${L(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}var lv={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?cv(t):function(e){let t=j(s0).jogo;return I({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{nv(),y(`blocos/jogar`),e()}}]})}(t),esquecer:nv,tecla:(e,t)=>{if(e===` `)av(t);else if(e===`ArrowLeft`&&ev)iv(ev.jogo.raquete-7,t);else if(e===`ArrowRight`&&ev)iv(ev.jogo.raquete+7,t);else return!1;return!0}},uv={},dv=fa(class extends pa{constructor(){super(...arguments),this.ot=uv}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return bi}else if(this.ot===t)return bi;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),fv=`jogos_bolhas_partida`,pv=`jogos_bolhas_sopros`,mv=()=>O(fv),hv=e=>k(fv,e),gv={facil:{cores:4,filas:6,folga:8},medio:{cores:5,filas:7,folga:7},dificil:{cores:6,filas:8,folga:6}},_v=5*Math.sqrt(3),vv=5+11*_v+5+.6,yv={x:50,y:vv+13},bv=1.36,xv=3,Sv=e=>Math.floor(e/10),Cv=(e,t)=>e>=0&&e<=12&&t>=0&&t<10-e%2;function wv(e,t){let n=Sv(e);return[5+e%10*5*2+n%2*5,5+(n+t)*_v]}function Tv(e){let t=Sv(e),n=e%10,r=t%2==0?-1:0;return[[t,n-1],[t,n+1],[t-1,n+r],[t-1,n+r+1],[t+1,n+r],[t+1,n+r+1]].flatMap(([e,t])=>Cv(e,t)?[e*10+t]:[])}function Ev(e,t){let n=new Set(e.filter(t));for(let e of n)for(let r of Tv(e))t(r)&&n.add(r);return n}var ey=.5,ty=8.4**2;function ny(e,t){let n=Math.min(Math.max(t,-1.36),bv),r=e.casas.flatMap((t,n)=>t===0?[]:[wv(n,e.desceu)]),i=5+e.desceu*_v,a=[[yv.x,yv.y]],{x:o,y:s}=yv,c=Math.sin(n)*ey,l=Math.cos(n)*ey;for(;s>i&&!r.some(([e,t])=>(e-o)**2+(t-s)**2<ty);)o+=c,s-=l,o>=5&&o<=95||(o=o<5?5:95,c=-c,a.push([o,s]));let u=0,d=1/0;for(let t=0;t<130;t+=1){if(!Cv(Sv(t),t%10)||(e.casas[t]??0)!==0||t>=10&&!Tv(t).some(t=>(e.casas[t]??0)!==0))continue;let[n,r]=wv(t,e.desceu),i=(n-o)**2+(r-s)**2;i>=d||(d=i,u=t)}return{caminho:[...a,wv(u,e.desceu)],casa:u}}var ry=e=>[...new Set(e)].filter(e=>e!==0).sort((e,t)=>e-t);function iy(e,t){let n=ry(e);return n[M(n.length,t)]??1}function ay(e,t){let{cores:n,filas:r,folga:i}=gv[e],a=Array.from({length:130},()=>0);for(let e=0;e<r*10;e+=1){if(!Cv(Sv(e),e%10))continue;let r=Tv(e).filter(e=>a[e]!==0);a[e]=r.length>0&&t()<.3?a[r[M(r.length,t)]]:1+M(n,t)}return{nivel:e,casas:a,desceu:0,folga:i,vez:iy(a,t),proxima:iy(a,t),sopradas:0,estado:`jogando`}}var oy=e=>e.casas.filter(e=>e!==0).length;function sy(e,t,n){if(e.estado!==`jogando`)return null;let r=ny(e,t),i=e.vez,a=[...e.casas];a[r.casa]=i;let o=[...Ev([r.casa],e=>a[e]===i)],s=o.length>=xv?o:[];for(let e of s)a[e]=0;let c=function(e){let t=Ev(Array.from({length:10},(e,t)=>t),t=>(e[t]??0)!==0);return e.flatMap((e,n)=>e!==0&&!t.has(n)?[n]:[])}(a);for(let e of c)a[e]=0;e.casas=a,e.sopradas+=1;let l=!1;s.length===0&&(--e.folga,e.folga===0&&(l=!0,e.desceu+=1,e.folga=gv[e.nivel].folga));let u=ry(a);return e.vez=u.includes(e.proxima)?e.proxima:iy(a,n),e.proxima=iy(a,n),u.length===0?e.estado=`ganhou`:a.some((t,n)=>t!==0&&Sv(n)+e.desceu>=12)&&(e.estado=`perdeu`),{...r,cor:i,estouram:s,caem:c,teto:l}}var cy={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},ly=yv.y+21,uy={x:15,y:yv.y+9},dy=.24,fy=550,py=.05,my=null,hy=null,gy,_y=``,vy=!1;function yy(){hy=my=null,clearTimeout(gy),_y=``,vy=!1}function by(e,t){hv(ay(e,Math.random)),yy(),y(`bolhas/jogar`),t()}var xy=([e,t],[n,r])=>Math.hypot(n-e,r-t);function Sy({caminho:e}){let t=e.map((t,n)=>n===0?0:xy(e[n-1],t)),n=t.reduce((e,t)=>e+t,0),r=0,i=e.map(([e,i],a)=>(r+=t[a],{transform:`translate(${e}px, ${i}px)`,offset:Math.min(r/n,1)})),a=n/dy;return requestAnimationFrame(()=>{document.querySelector(`.bh__voo`)?.animate(i,{duration:a,fill:`forwards`})}),a}function Cy({caem:e,teto:t}){return e.length===1?`Mais uma caiu junto!`:e.length>1?`Caíram ${e.length} de uma vez!`:t?`O teto desceu.`:``}function wy(e,t,n){if(hy?.voando)return;let r=e.casas,{desceu:i}=e,a=sy(e,t,Math.random);if(a===null)return;my=null,_y=``,e.estado===`ganhou`&&(vy=vm(pv,e.nivel,e.sopradas)),hv(e);let o=()=>{_y=Cy(a),e.estado===`ganhou`&&P(),n()};if(clearTimeout(gy),sh()){hy=null,o();return}let s={sopro:a,antes:r,desceu:i,vez:e.sopradas,voando:!0};hy=s,n(),gy=setTimeout(()=>{s.voando=!1,o(),gy=setTimeout(()=>{hy=null,n()},fy)},Sy(a))}function Ty(e,t){e.estado!==`jogando`||hy?.voando||(function(e){[e.vez,e.proxima]=[e.proxima,e.vez]}(e),hv(e),t())}function Ey(e){let t=e.currentTarget.getBoundingClientRect(),n=100/t.width,r=(e.clientX-t.left)*n-yv.x,i=yv.y-(e.clientY-t.top)*n;return i<5?null:Math.min(Math.max(Math.atan2(r,i),-bv),bv)}function e2(e,t,n){!t.isPrimary||e.estado!==`jogando`||t.pointerType!==`mouse`&&t.buttons===0||(my=Ey(t),n())}function t2(e,t,n){if(!t.isPrimary||t.button!==0)return;let r=Ey(t);r===null?(my=null,n()):wy(e,r,n)}function n2(e){let t=mv(),n=j(pv);return I({jogo:`bolhas`,classe:`bh`,nome:`Bolhas`,regra:`Mire com o dedo e solte: o polvo sopra a bolha, que pode bater nas paredes. Três ou mais iguais juntas estouram, e o que fica solto cai. Limpe tudo antes que as bolhas passem da linha.`,continuar:t!==null&&t.estado===`jogando`&&t.sopradas>0?{href:`#/bolhas/jogar`,texto:`Continuar: ${N(oy(t),`bolha`,`bolhas`)} no teto`}:null,escolhas:Object.keys(gv).map(t=>{let r=n[t];return{id:t,nome:cy[t],detalhe:r===void 0?`${gv[t].cores} cores`:`em ${N(r,`sopro`,`sopros`)}`,escolher:()=>by(t,e)}})})}var r2=e=>C`<use href=${`#bh-${e}`} transform="scale(0.1)"></use>`,i2=(e,t)=>e.map((e,n)=>{if(e===0)return w;let[r,i]=wv(n,t);return C`<g class="bh__bolha" style=${`transform:translate(${r}px, ${i}px)`}>${r2(e)}</g>`});function a2({sopro:e,antes:t,desceu:n}){let r=(r,i)=>{let[a,o]=wv(r,n);return C`<g class=${i} transform=${`translate(${a} ${o})`}
      ><g>${r2(r===e.casa?e.cor:t[r])}</g></g>`};return C`${e.estouram.map(e=>r(e,`bh__estoura`))}
    ${e.caem.map(e=>r(e,`bh__cai`))}`}function o2(e,t){let n=hy?.voando??!1,r=n&&hy!==null?hy.antes:e.casas,i=n&&hy!==null?hy.desceu:e.desceu,a=r.filter(e=>e!==0).length,o=e.estado!==`jogando`&&!n;return S`<main class="jg bh" data-jogo="bolhas">
    ${F(`#/bolhas`,`Menu`,N(a,`bolha`,`bolhas`),N(e.sopradas,`sopro`,`sopros`))}
    <svg
      class="bh__mar jg__toque"
      style=${`--razao:${100/ly}`}
      viewBox="0 0 ${100} ${ly}"
      role="img"
      aria-label=${`Bolhas no teto: ${a}.`}
      data-bolhas=${a}
      data-sopradas=${e.sopradas}
      ?data-ocupado=${n}
      @pointerdown=${n=>e2(e,n,t)}
      @pointermove=${n=>e2(e,n,t)}
      @pointerup=${n=>t2(e,n,t)}
      @pointerleave=${()=>{my=null,t()}}
    >
      <defs>${dv([],()=>rl.map((e,t)=>C`<g id=${`bh-${t+1}`}>${e}</g>`))}</defs>
      <rect class="bh__fundo" y=${vv} width=${100} height=${ly-vv}></rect>
      <rect class="bh__teto" y="-2" width=${100} height=${wv(0,i)[1]-5+2} rx="1.5"></rect>
      <line class="bh__linha" x1="0" x2=${100} y1=${vv} y2=${vv}></line>
      ${i2(r,i)}
      ${my===null||n||o?w:function(e,t){let{caminho:n}=ny(e,t),r=e.nivel!==`dificil`,i=r?n:n.slice(0,2),[a,o]=n.at(-1);return C`<polyline class="bh__guia" points=${i.map(([e,t])=>`${e},${t}`).join(` `)}></polyline>
    ${r?C`<g class="bh__sombra" transform=${`translate(${a} ${o})`}>${r2(e.vez)}</g>`:w}`}(e,my)}
      ${hy===null||n?w:Ca(hy.vez,a2(hy))}
      <g transform=${`translate(${yv.x} ${yv.y+11.5}) scale(0.24)`}>${il}</g>
      ${o?w:C`<g transform=${`translate(${yv.x} ${yv.y})`}>${r2(e.vez)}</g>
              <g class="bh__proxima" @pointerup=${n=>{n.stopPropagation(),Ty(e,t)}}>
                <rect x=${uy.x-12} y=${uy.y-9} width="24" height="20" rx="5"></rect>
                <g transform=${`translate(${uy.x} ${uy.y-1.6}) scale(0.8)`}>${r2(e.proxima)}</g>
                <text x=${uy.x} y=${uy.y+8.4}>depois</text>
              </g>
              <g class="bh__folga">
                ${Array.from({length:gv[e.nivel].folga},(t,n)=>C`<circle cx=${77+n%4*5.4} cy=${uy.y-5+Math.floor(n/4)*5} r="1.9"
                      ?data-gasta=${n>=e.folga}></circle>`)}
                <text x="85.1" y=${uy.y+8.4}>até descer</text>
              </g>`}
      ${n&&hy!==null?C`<g class="bh__voo" style=${`transform:translate(${yv.x}px, ${yv.y}px)`}>${r2(hy.sopro.cor)}</g>`:w}
    </svg>
    ${o?R(e.estado===`ganhou`?`Tudo limpo!`:`As bolhas passaram da linha`,e.estado===`ganhou`?`Em ${N(e.sopradas,`sopro`,`sopros`)}${vy?`, o seu recorde`:``}.`:`Ainda havia ${N(a,`bolha`,`bolhas`)} no teto.`,`Jogar outra`,()=>by(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${_y}</p>
            <div class="jg__acoes jg__largura">
              ${L(`trocar`,`Trocar a bolha`,()=>Ty(e,t))}
            </div>`}
  </main>`}var s2={id:`bolhas`,nome:`Bolhas`,frase:`Mire, sopre e estoure três iguais até limpar o teto.`,grupo:`Reflexo`,tela:(e,t)=>{let n=e===`jogar`?mv():null;return n===null?n2(t):o2(n,t)},esquecer:yy,tecla:(e,t)=>{let n=mv();if(n===null||n.estado!==`jogando`)return!1;if(e===`ArrowLeft`||e===`ArrowRight`)my=Math.min(Math.max((my??0)+(e===`ArrowLeft`?-.05:py),-bv),bv),t();else if(e===`ArrowDown`)Ty(n,t);else if(e===`ArrowUp`||e===` `&&!document.activeElement?.matches(`a, button`))wy(n,my??0,t);else return!1;return!0}},c2=`jogos_cacapalavras_partida`,l2=`jogos_cacapalavras_tempos`,u2=`jogos_cacapalavras_tema`,d2=()=>O(c2),f2=e=>k(c2,e),p2=()=>O(u2),m2=e=>k(u2,e),h2=/[̀-ͯ]/g,g2=[1,0],_2=[0,1],v2=[g2,_2,[1,1],[1,-1]],y2=[...v2,...v2.map(([e,t])=>[-e,-t])],b2={facil:{lado:8,palavras:6,passos:[g2,_2]},medio:{lado:10,palavras:9,passos:v2},dificil:{lado:12,palavras:12,passos:y2}},x2=e=>e.normalize(`NFD`).replace(h2,``).toUpperCase();function S2(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function C2(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of y2)for(let n=1;n<r;n+=1){let c=S2(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}function w2(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of y2)S2(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function T2(e,t,n,r){for(let[i,a]of y2)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&S2(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var E2=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,e4=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function t4(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[M(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=S2(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[M(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function n4(e,t,n,r){let i=[];for(let a of bm(e.palavras,r)){if(i.length===t)break;let e=x2(a),r=i.map(x2).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}function r4(e,t,n){let{lado:r,palavras:i,passos:a}=b2[e];for(;;){let o=n4(t,i,r,n),s=o.map(x2),c=t4(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...e4];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=bm([...E2],n).find(t=>(l[e]=t,!d.some(t=>T2(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>w2(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}var i4=e=>e.palavras.every(e=>e.achada);function a4(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}var o4=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),s4=[o4(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),o4(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),o4(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),o4(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),o4(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),o4(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),o4(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),o4(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),o4(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),o4(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),o4(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),o4(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],c4={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},l4=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],z=null,u4=null,d4=!1,f4=0;function p4(){u4=z=null,d4=!1,f4=0}var m4=e=>s4.find(t=>t.id===e);function h4(e,t){f2(r4(e,m4(p2())??s4[M(s4.length,Math.random)],Math.random)),p4(),y(`cacapalavras/jogar`),t()}function g4(e,t,n){z=null,a4(e,t,n)!==null&&(i4(e)&&(e.dicas===0&&(d4=vm(l2,e.nivel,e.segundos)),P()),f2(e))}function _4(e,t,n){n===null?z={de:t,ate:t,dedo:!1}:n===t?z=null:g4(e,n,t)}function v4(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function y4(e,t,n){if(i4(e)||t.button!==0)return;let{lado:r}=b2[e.nivel],[i,a]=v4(t,r);t.currentTarget.setPointerCapture(t.pointerId),u4=z===null?null:z.de;let o=a*r+i;f4=o,z={de:o,ate:o,dedo:!0},n()}function b4(e,t,n){if(!z?.dedo)return;let{lado:r}=b2[e.nivel],i=C2(z.de,...v4(t,r),r);i!==z.ate&&(u4=null,z.ate=i,n())}function x4(e,t){if(!z?.dedo)return;let{de:n,ate:r}=z;n===r?_4(e,n,u4):g4(e,n,r),u4=null,t()}function S4(e){let t=d2(),n=j(l2),r=m4(p2())?.id??null;return I({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!i4(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${m4(t.tema)?.nome??``}, ${c4[t.nivel][0]}`}:null,escolhas:Object.keys(b2).map(t=>{let r=n[t];return{id:t,nome:c4[t][0],detalhe:r===void 0?c4[t][1]:A(r),escolher:()=>h4(t,e)}}),extra:S`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...s4].map(t=>S`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{m2(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}function C4(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return C`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var w4=e=>[e.casas[0],e.casas.at(-1)];function T4(e,t){let{lado:n}=b2[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return S`<main class="jg cp" data-jogo="cacapalavras">
    ${F(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,A(e.segundos))}
    <h1 class="cp__tema">${m4(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>y4(e,n,t)}
      @pointermove=${n=>b4(e,n,t)}
      @pointerup=${()=>x4(e,t)}
      @pointercancel=${()=>{z=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?C4(...w4(e),n,l4[t%l4.length]):w)}
        ${z===null?w:C4(z.de,z.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>S`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===f4?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||i4(e)||(_4(e,a,z?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>S`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${l4[t%l4.length]}`}
          >
            ${e.nome}${e.achada?S`<span class="cp__oculto">, achada</span>`:w}
          </li>`)}
    </ul>
    ${i4(e)?R(`Achou todas!`,`Em ${A(e.segundos)}${d4?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>h4(e.nivel,t)):S`<div class="jg__acoes jg__largura">
            ${L(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==z?.de)??r[0];if(n===void 0)return;let i=n.casas[0];z={de:i,ate:i,dedo:!1},f4=i,e.dicas+=1,f2(e),t()})}
          </div>`}
  </main>`}var E4={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?d2():null;return n===null?S4(t):T4(n,t)},esquecer:p4,bater:()=>{let e=d2();return e===null||i4(e)?!1:(e.segundos+=1,f2(e),!0)},tecla:(e,t)=>{let n=d2(),r=e.startsWith(`Arrow`)?wm(e):null;if(n===null||r===null)return!1;let{lado:i}=b2[n.nivel],a=Sm(f4,r,i,i);return a!==null&&(f4=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},e3=`jogos_caixas_partida`,t3=`jogos_caixas_tempos`,n3=()=>O(e3),r3=e=>k(e3,e),i3={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},a3=[`cima`,`direita`,`baixo`,`esquerda`],o3=e=>(e+2)%4,s3=e=>e.caixas.every(t=>e.alvos.includes(t)),c3=(e,t)=>t!==null&&!e.paredes.includes(t);function l3(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of a3){let a=Sm(i,t,e.largura,e.altura);!c3(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function u3(e,t){let n=l3(e,t);return n!==null&&(e.gente=t),n}function d3(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=Sm(r,a3[o3(a3.indexOf(n))],e.largura,e.altura),a=Sm(r,n,e.largura,e.altura);if(!c3(e,i)||!c3(e,a)||e.caixas.includes(a))return null;let o=l3(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function f3(e,t){let n=Sm(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?d3(e,[r,t]):u3(e,n)}function p3(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function m3(e){let t=e.feitas.slice(0,-1);p3(e);for(let n of t)d3(e,n)}var h3=64;function g3(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>c3(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>a3.map(r=>n.get(Sm(t,r,e.largura,e.altura)??-1)??-1))}}function _3({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var v3=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*h3+t,0)*h3+t;function y3(e,t){let n=[],r=Math.floor(e/h3);for(let e=0;e<t;e+=1)n.unshift(r%h3),r=Math.floor(r/h3);return{caixas:n,pedaco:e%h3}}var b3=(e,t,n)=>(e*h3+t)*4+n,x3=e=>Math.floor(e/256),S3=e=>Math.floor(e/4)%h3;function C3(e,t=1/0){let n=g3(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=v3(u,_3(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=x3(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=y3(e,r);i.fill(0);for(let e of d)i[e]=1;_3(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=v3(d.map(t=>t===e?r:t),_3(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,b3(u,r,o3(t))),l.push(p))}}return c}function w3(e,t){let n=g3(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(v3(i,_3(n,r,a,o,[])));return s===void 0||x3(s)===0?null:[i.indexOf(S3(s)),a3[s%4]]}function T3(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return _3(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}function E3(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=M(i,t);a.add(e);let o=Sm(e,a3[M(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=g3(o);if(!T3(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[M(s.casas.length,t)]);return{...o,alvos:[...c]}}var e6=40,t6=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function n6(e,t){let n=0,r=null;for(let i=w3(e,t);i!==null;i=w3(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,d3(e,i);return p3(e),n}function r6(e,t){let n=i3[e];for(;;){let r=E3(n,t);if(r===null)continue;let{casas:i}=g3(r),a=C3(r,n.ate),o=[...a].filter(([,e])=>x3(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<e6&&o.length>0;l+=1){let[l,u]=o[M(o.length,t)],{caixas:d,pedaco:f}=y3(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=t6(e,r,p,x3(u)),ee=n6(m,a);ee<=c||(s=m,c=ee)}if(s!==null)return s}}var i6={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},a6=40,o6=12,s6=55,c6=.6,l6={direita:0,baixo:90,esquerda:180,cima:270},u6=null,d6=null,f6=null,p6=``,m6=!1;function h6(){f6=d6=u6=null,p6=``,m6=!1}function g6(e,t){r3(r6(e,Math.random)),h6(),y(`caixas/jogar`),t()}var _6=(e,t)=>`translate(${(t%e.largura+.5)*a6}px, ${(Math.floor(t/e.largura)+.5)*a6}px)`;function v6(e,t,n,r){if(sh()||n.length===0)return;let i=Math.min(n.length*s6,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:_6(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}function y6(e,t,n){if(s3(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(p6=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(d6=null),s3(e)&&(e.dicas===0&&(m6=vm(t3,e.nivel,e.segundos)),P()),r3(e),v6(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function b6(e,t,n){t(e),d6=null,p6=``,r3(e),n()}function x6(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*a6+24)/n.width;return[((t.clientX-n.left)*r-o6)/a6,((t.clientY-n.top)*r-o6)/a6]}var S6=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t);function C6(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=x6(e,t),i=S6(e,n,r);u6={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}function w6(e,t,n){if(u6===null||!t.isPrimary)return;let[r,i]=x6(e,t),a=r-u6.x,o=i-u6.y;if(Math.max(Math.abs(a),Math.abs(o))<c6)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=u6,u=Math.sign(s?a:o);u6={x:s?u6.x+u:r,y:s?i:u6.y+u,caixa:l,andou:!0},l<0?y6(e,e=>f3(e,c),n):!y6(e,e=>d3(e,[l,c]),n)&&!s3(e)&&(p6=`Não dá para empurrar esta caixa para esse lado.`)}function T6(e,t,n){let r=u6;if(u6=null,r===null||r.andou||s3(e))return;if(r.caixa>=0){let t=d6;t?.[0]===r.caixa?y6(e,e=>d3(e,t),n):(p6=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=S6(e,...x6(e,t));i===null||e.paredes.includes(i)||y6(e,e=>u3(e,i),n)||(p6=`O castor não chega lá: há caixa no caminho.`)}function E6(e){let t=n3(),n=j(t3);return I({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!s3(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${i6[t.nivel]}`}:null,escolhas:Object.keys(i3).map(t=>{let r=n[t];return{id:t,nome:i6[t],detalhe:r===void 0?`${i3[t].caixas} caixas`:A(r),escolher:()=>g6(t,e)}})})}function eb(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*a6,i=Math.floor(n/e.largura)*a6;return e.paredes.includes(n)?C`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:C`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}function tb(e,t){let n=e.largura*a6+24,r=e.altura*a6+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=N(e.feitas.length,`empurrão`,`empurrões`);return S`<main class="jg ec" data-jogo="caixas">
    ${F(`#/caixas`,`Menu`,a,A(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>C6(e,t)}
      @pointermove=${n=>w6(e,n,t)}
      @pointerup=${n=>T6(e,n,t)}
      @pointercancel=${()=>{u6=null}}
    >
      ${eb(e)}
      ${e.alvos.map(t=>C`<g style=${`transform:${_6(e,t)}`}>${sl}</g>`)}
      ${e.caixas.map((t,n)=>C`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${d6?.[0]===n}
            style=${`transform:${_6(e,t)}`}>${ol(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${_6(e,e.gente)}`}>${cl}</g>
      ${d6===null?w:C`<g class="ec__seta" style=${`transform:${_6(e,e.caixas[d6[0]])}`}>
              <g transform=${`rotate(${l6[d6[1]]}) translate(22 0)`}>${ll}</g></g>`}
    </svg>
    ${s3(e)?R(`Tudo no lugar!`,`Em ${A(e.segundos)}${m6?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>g6(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${p6}</p>
            <div class="jg__acoes jg__largura">
              ${L(`desfazer`,`Desfazer`,()=>b6(e,m3,t),{desligado:e.feitas.length===0})}
              ${L(`dica`,`Dica`,()=>function(e,t){f6??=C3(e),d6=w3(e,f6),p6=d6===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,r3(e),t()}(e,t))}
              ${L(`recomecar`,`Recomeçar`,()=>b6(e,p3,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var nb={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?n3():null;return n===null?E6(t):tb(n,t)},esquecer:h6,bater:()=>{let e=n3();return e===null||s3(e)?!1:(e.segundos+=1,r3(e),!0)},tecla:(e,t)=>{let n=n3(),r=wm(e);return n===null||r===null?!1:(y6(n,e=>f3(e,r),t),!0)}},rb=`jogos_cobrinha_recordes`,ib={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function ab(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[M(n.length,t)]??-1}function ob(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=Sm(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),i||e.estrela.passos<=0)&&(e.estrela=null),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=ab(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:ab(n,t),passos:40})}}var sb=(e,t)=>Math.max(e*.55,e-t*3),cb={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},lb=`normal`,ub=null,db=null;function fb(){db?.parar(),ub=db=null}function pb(e){db?.parar(),ub={jogo:function(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:ab(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}(Math.random),parada:!0,sobra:0,recorde:!1},db=o0(t=>{let n=ub;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=sb(cb[lb][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,ob(n.jogo,Math.random),n.jogo.morta&&(n.recorde=ym(rb,lb,n.jogo.pontos)),n.recorde&&P(),e())},()=>{ub!==null&&(ub.parada=!0),e()}),e()}function mb(e,t){ub===null||ub.jogo.morta||(ub.parada=!1,function(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==ib[n]&&e.fila.push(t)}(ub.jogo,e),t())}function hb(e){let t=j(rb);return I({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(cb).map(n=>{let r=t[n];return{id:n,nome:cb[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>function(e,t){lb=e,fb(),y(`cobrinha/jogar`),t()}(n,e)}})})}var gb=e=>[e%15+.5,Math.floor(e/15)+.5],_b=(e,t)=>C`<g transform=${`translate(${gb(e).join(` `)})`}>${t}</g>`,vb=C`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,yb=C`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,bb={direita:0,baixo:90,esquerda:180,cima:270};function xb(e,t){return C`<polyline class="cb__corpo" points=${e.map(e=>gb(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:C`<circle class="cb__mancha" cx=${gb(e)[0]} cy=${gb(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${gb(e[0]).join(` `)}) rotate(${bb[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>C`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}function Sb(e){ub===null&&pb(e);let t=ub,n=t.jogo,r=Em(t=>mb(t,e));return S`<main class="jg cb" data-jogo="cobrinha">
    ${F(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,cb[lb][0])}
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
      ${_b(n.comida,vb)} ${n.estrela===null?``:_b(n.estrela.casa,yb)}
      ${xb(n.corpo,n.direcao)}
    </svg>
    ${n.morta?R(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>pb(e)):S`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${L(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var Cb={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?Sb(t):hb(t),esquecer:fb,tecla:(e,t)=>{let n=wm(e);return n!==null&&(mb(n,t),!0)}},wb=`jogos_damas_partida`,Tb=`jogos_damas_vitorias`,Eb=()=>O(wb),e8=e=>k(wb,e),t8=e=>(Math.floor(e/8)+e)%2==1,n8=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),r8=e=>Math.sign(e);function i8(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of n8[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&r8(e[d])===-r8(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];i8(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function a8(e,t){let n=[];for(let r=0;r<64;r+=1)r8(e[r])===t&&i8(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(r8(i)!==t)continue;let a=Math.abs(i)===2;n8[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function o8(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?r8(r)*2:r,n}var s8=e=>({modo:e,casas:Array.from({length:64},(e,t)=>t8(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),c8=`Pp.bB`,l8=e=>e.map(e=>c8[e+2]).join(``),u8=e=>[...e].map(e=>c8.indexOf(e)-2);function d8(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:l8(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=o8(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=l8(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;a8(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}function f8(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=u8(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}var p8=-1e5;function m8(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=r8(r)*(320+o);else{let e=r>0?7-i:i;n+=r8(r)*(100+e*3+o+(e===0?10:0))}}return n*t}var h8=e=>e===1?-1:1;function g8(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=a8(e,t);if(o.length===0)return p8-n;if(n<=0&&o[0]?.tomadas.length===0)return m8(e,t);let s=-1/0;for(let c of o){let o=-g8(o8(e,c),h8(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function _8(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-g8(o8(e,s),h8(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var v8=1/3,y8=25e3,b8=14;function x8(e,t,n,r){let i=a8(e,t);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<v8)return o[0]??null;let s={nos:0,teto:y8};if(n!==`dificil`)return _8(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=b8;n+=1){let r=_8(e,t,o,n,s);if(r===null)break;c=r}return c}var S8={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},C8=600,w8=[],T8;function E8(){w8=[],clearTimeout(T8),T8=void 0}function ex(e,t){e8(s8(e)),E8(),y(`damas/jogar`),t()}var tx=e=>e.modo!==`dupla`&&e.vez!==1;function nx(e,t,n){if(w8=[],uh(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),d8(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=j(Tb);k(Tb,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&P(),e8(e),n()}function rx(e,t){e.estado===`jogando`&&tx(e)&&T8===void 0&&(T8=setTimeout(()=>{if(T8=void 0,e.modo===`dupla`)return;let n=x8(e.casas,e.vez,e.modo,Math.random);n!==null&&nx(e,n,t)},C8))}var ix=e=>e.filter(e=>e.de===w8[0]&&w8.slice(1).every((t,n)=>e.caminho[n]===t));function ax(e,t,n){if(e.estado!==`jogando`||tx(e))return;let r=a8(e.casas,e.vez),i=w8.length-1,a=i<0?[]:ix(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===w8.length){nx(e,o,n);return}w8=[...w8,t]}else w8=r.some(e=>e.de===t)?w8.length===1&&w8[0]===t?[]:[t]:[];n()}function ox(e){let t=Eb(),n=j(Tb);return I({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${S8[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(S8).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:N(r,`vitória`,`vitórias`);return{id:t,nome:S8[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>ex(t,e)}})})}var sx=S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,cx=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,lx=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`;function ux(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return S`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?sx:w}</span
  >`}function dx(e,t){if(tx(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return w8.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}function fx(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${S8[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return R(n,r,`Jogar outra`,()=>ex(e.modo,t))}function px(e,t){rx(e,t);let n=e.estado===`jogando`,r=n&&!tx(e)?a8(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(w8.length===0?[]:ix(r).map(e=>e.caminho[w8.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return S`<main class="jg dm" data-jogo="damas">
    ${F(`#/damas`,`Menu`,S8[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!t8(r))return S`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:cx(n);return S`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${lx(r)}: ${s}`}
          aria-pressed=${w8[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&w8.length===0}
          ?data-alvo=${o}
          ?data-trilha=${w8.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>ax(e,r,t)}
        >
          ${n===0?w:ux(e,r)}
        </button>`})}
    </div>
    ${n?S`<p class="jg__aviso jg__largura" role="status">
            ${dx(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:fx(e,t)}
    <div class="jg__acoes jg__largura">
      ${L(`desfazer`,`Desfazer`,()=>{E8(),f8(e),e8(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}var mx={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?Eb():null;return n===null?ox(t):px(n,t)},esquecer:E8},hx=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},gx=fa(class extends pa{constructor(e){if(super(e),e.type!==da.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=xa(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=va(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=va(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=va(i[d],a[m]),_a(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=va(i[f],a[p]),_a(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=hx(o,p,m),u=hx(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=_a(e,i[d]);va(t,a[p]),c[p]=t}else c[p]=va(n,a[p]),_a(e,i[d],n),i[t]=null;p++}else Sa(i[f]),f--}else Sa(i[d]),d++;for(;p<=m;){let t=_a(e,c[m+1]);va(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Sa(e)}return this.ut=o,ba(e,c),bi}}),_x=`jogos_domino_partida`,vx=`jogos_domino_jogadores`,yx=`jogos_domino_vitorias`,bx=()=>O(_x),xx=e=>k(_x,e),Sx=()=>O(vx)===4?4:2,Cx=e=>k(vx,e),wx=7,Tx={simples:1,carroça:2,"lá-e-lô":3,cruzada:4,trancada:1},Ex=Array.from({length:7},(e,t)=>Array.from({length:7-t},(e,n)=>[t,t+n])).flat(),e5=e=>e%2,t5=(e,t)=>e[0]===t[0]&&e[1]===t[1]||e[0]===t[1]&&e[1]===t[0],n5=e=>e[0]===e[1],r5=e=>e.reduce((e,[t,n])=>e+t+n,0),i5=e=>{let t=e.mesa[0],n=e.mesa.at(-1);return t===void 0||n===void 0?null:[t[0],n[1]]};function a5(e,t=e.maos[e.vez]){if(e.fim!==null)return[];let n=i5(e);if(n===null){let{saida:n}=e;return(n===null?t:t.filter(e=>t5(e,n))).map(e=>({pedra:e,ponta:`direita`}))}let[r,i]=n,a=e.esquerda<e.mesa.length-1-e.esquerda?`esquerda`:`direita`;return t.flatMap(e=>{if(r===i)return e.includes(r)?[{pedra:e,ponta:a}]:[];let t=[];return e.includes(r)&&t.push({pedra:e,ponta:`esquerda`}),e.includes(i)&&t.push({pedra:e,ponta:`direita`}),t})}var o5=e=>{e.vez=(e.vez+1)%e.maos.length};function s5(e){let t=[0,0];e.maos.forEach((e,n)=>{t[e5(n)]=t[e5(n)]+r5(e)});let[n,r]=t;e.fim={batida:`trancada`,quem:null,lado:n===r?null:n<r?0:1}}function c5(e,{pedra:t,ponta:n}){let r=i5(e),i=e.maos[e.vez];i.splice(i.findIndex(e=>t5(e,t)),1);let[a,o]=t;r===null?e.mesa.push(t):n===`direita`?e.mesa.push(a===r[1]?t:[o,a]):(e.mesa.unshift(o===r[0]?t:[o,a]),e.esquerda+=1),e.lances.push({quem:e.vez,pedra:t,ponta:n}),i.length===0?e.fim={batida:function(e,t){let n=t!==null&&e.includes(t[0])&&e.includes(t[1]);return n5(e)?n?`cruzada`:`carroça`:n?`lá-e-lô`:`simples`}(t,r),quem:e.vez,lado:e5(e.vez)}:o5(e)}function l5(e){if(e.fim===null||e.fim.lado===null)return;let t=e.fim.lado;e.placar[t]+=Tx[e.fim.batida]}var u5=e=>e.placar.some(e=>e>=6);function d5(e,t){return a5(e).some(e=>e.ponta===t.ponta&&t5(e.pedra,t.pedra))?(c5(e,t),l5(e),!0):!1}function f5(e){if(e.fim!==null||a5(e).length>0)return!1;let t=e.vez,n=e.maos[t],r=0;for(;e.monte.length>0&&a5(e).length===0;)n.push(e.monte.pop()),r+=1;if(r>0&&e.lances.push({quem:t,comprou:r}),a5(e).length>0)return!0;e.lances.push({quem:t,passou:!0}),o5(e);let i=e.lances.filter(e=>!(`comprou`in e)).slice(-e.maos.length);return i.length===e.maos.length&&i.every(e=>`passou`in e)&&s5(e),!0}function p5(e){return f5(e)?(l5(e),!0):!1}var m5=e=>(n5(e)?100:0)+e[0]+e[1]+e[1]/10;function h5(e,t,n){let r=bm(Ex,n),i=Array.from({length:e},(e,t)=>r.slice(t*wx,(t+1)*wx)),a=i.flat().reduce((e,t)=>m5(t)>m5(e)?t:e);return{maos:i,monte:r.slice(e*wx),mesa:[],esquerda:0,vez:t??i.findIndex(e=>e.includes(a)),lances:[],saida:t===null?a:null,fim:null}}function g5(e){let t=e.maos.map(()=>new Set),n={pontas:null};for(let r of e.lances){if(`pedra`in r){let[e,t]=r.pedra;n.pontas===null?n.pontas=[e,t]:r.ponta===`direita`?n.pontas[1]=e===n.pontas[1]?t:e:n.pontas[0]=t===n.pontas[0]?e:t;continue}let e=t[r.quem];`comprou`in r&&e.clear();for(let t of n.pontas??[])e.add(t)}return t}function _5(e,t,{pedra:n,ponta:r}){let i=i5(e),[a,o]=n,s=i?.[r===`direita`?0:1],c=i?.[+(r===`direita`)],l=c===void 0||a===c?o:a,u=t.filter(e=>!t5(e,n)&&(e.includes(l)||s!==void 0&&e.includes(s))).length;return(n5(n)?4+a/3:0)+(a+o)/4+u*1.5}function v5(e,t,n){let r=e.maos[e.vez],i=t[0],a=-1/0;for(let o of t){let t=_5(e,r,o)+n();t<=a||(a=t,i=o)}return i}function y5(e,t,n){let r=e.vez,i=e.maos.map((e,t)=>t===r?0:e.length),a=e.maos.map((e,t)=>t===r?[...e]:[]),o=[],s=bm([...e.maos.flatMap((e,t)=>t===r?[]:e),...e.monte],n),c=e=>i.flatMap((n,r)=>n>0&&!e.some(e=>t[r]?.has(e))?[r]:[]),l=s.map(e=>({pedra:e,n:c(e).length})).sort((e,t)=>e.n-t.n),u=e.monte.length,d=[];for(let{pedra:e}of l){let t=c(e),r=t.reduce((e,t)=>e+i[t],0),s=M(r+u,n);if(r+u===0){d.push(e);continue}if(s>=r){o.push(e),--u;continue}let l=s,f=t.find(e=>(l-=i[e])<0);a[f].push(e),i[f]=i[f]-1}for(let e of d){let t=i.findIndex(e=>e>0);t<0?o.push(e):(a[t].push(e),i[t]=i[t]-1)}return{...e,maos:a,monte:o,mesa:[...e.mesa],lances:[...e.lances]}}var b5=e=>({...e,maos:e.maos.map(e=>[...e]),monte:[...e.monte],mesa:[...e.mesa],lances:[...e.lances]}),x5=60;function S5(e,t,n){let r=e5(e.vez),i=g5(e),a=t.map(()=>0);for(let o=0;o<x5;o+=1){let o=y5(e,i,n);t.forEach((e,t)=>{let i=b5(o);for(c5(i,e);i.fim===null;){let e=a5(i);e.length===0?f5(i):c5(i,v5(i,e,n))}let{lado:s,batida:c}=i.fim;s!==null&&(a[t]=a[t]+(s===r?1:-1)*Tx[c])})}return t[a.indexOf(Math.max(...a))]}function C5(e,t,n){let r=a5(e);return r.length===0?null:r.length===1?r[0]:t===`facil`?r[M(r.length,n)]:t===`medio`?v5(e,r,n):S5(e,r,n)}var w5=6,T5=3;function E5(e,t){let n=t,r=0,i=1,a=0;return e.map(e=>{let t=n5(e)?1:2;if(a===0&&i*n+t<=w5){let a={pedra:e,x:n+i*t/2,y:r,giro:(i>0?0:180)+(n5(e)?90:0)};return n+=i*t,a}let o={pedra:e,x:n+i/2,y:r+.5+a*2,giro:90};return(a+=1)===2&&(a=0,r+=T5,i=-i),o})}function e7({mesa:e,esquerda:t}){let n=e[t];if(n===void 0)return[];let r=n5(n),i=r?.5:1;return[...E5(e.slice(0,t).reverse().map(([e,t])=>[t,e]),i).map(({pedra:[e,t],x:n,y:r,giro:i})=>({pedra:[t,e],x:-n,y:-r,giro:i})).reverse(),{pedra:n,x:0,y:0,giro:r?90:0},...E5(e.slice(t+1),i)]}function t7(e,t,n){let[r,i]=t;if(n===`direita`){let n=e.mesa.at(-1)?.[1]===r||e.mesa.length===0?t:[i,r];return e7({mesa:[...e.mesa,n],esquerda:e.esquerda}).at(-1)}return e7({mesa:[e.mesa[0]?.[0]===i?t:[i,r],...e.mesa],esquerda:e.esquerda+1})[0]}function n7({x:e,y:t,giro:n}){let[r,i]=n%180==0?[2,1]:[1,2];return[e-r/2,t-i/2,r,i]}function r7(e){let t=e.map(n7),n=.5,r=Math.min(-6,...t.map(([e])=>e))-n,i=Math.max(w5,...t.map(([e,,t])=>e+t))+n,a=Math.min(-3,...t.map(([,e])=>e))-n,o=Math.max(3,...t.map(([,e,,t])=>e+t))+n;return`${r} ${a} ${i-r} ${o-a}`}var i7={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},a7=[{nome:`Gato`,artigo:`O`,cara:_p},{nome:`Cachorro`,artigo:`O`,cara:vp},{nome:`Coruja`,artigo:`A`,cara:yp}],o7={simples:`Batida simples`,carroça:`Batida de carroça`,"lá-e-lô":`Batida lá-e-lô, com a pedra que servia nas duas pontas`,cruzada:`Batida cruzada, com a carroça que servia nas duas pontas`,trancada:`Ninguém mais tinha pedra que servisse`},s7=900,c7=null,l7;function u7(){c7=null,clearTimeout(l7),l7=void 0}function d7(e,t,n){xx(function(e,t,n){return{...h5(t,null,n),nivel:e,jogadores:t,placar:[0,0]}}(e,t,Math.random)),u7(),y(`domino/jogar`),n()}var f7=e=>a7[e-1],p7=e=>`${f7(e).artigo} ${f7(e).nome}`,m7=([e,t])=>`${e} e ${t}`;function h7(e,t){if(c7=null,u5(e)&&e.fim?.lado===0){let t=j(yx),n=`${e.jogadores}-${e.nivel}`;k(yx,{...t,[n]:(t[n]??0)+1}),P()}xx(e),t()}function g7(e,t){e.fim===null&&e.vez!==0&&l7===void 0&&(l7=setTimeout(()=>{l7=void 0;let n=C5(e,e.nivel,Math.random);n===null?p5(e):d5(e,n),h7(e,t)},s7))}function _7(e,t,n){e.vez===0&&d5(e,t)&&h7(e,n)}function v7(e,t,n){if(e.vez!==0)return;let r=a5(e).filter(e=>t5(e.pedra,t)),i=r[0];if(r.length===1&&i!==void 0){_7(e,i,n);return}let a=c7!==null&&t5(c7,t);c7=r.length===0||a?null:t,n()}function y7(e){let t=bx(),n=Sx(),r=j(yx);return I({jogo:`domino`,classe:`do`,nome:`Dominó`,regra:`Encoste a pedra na ponta de número igual e acabe com as suas primeiro. Ganha quem chega a 6 pontos: a batida simples vale 1, a de carroça 2, a lá-e-lô 3 e a cruzada 4.`,continuar:t!==null&&!u5(t)&&t.lances.length>0?{href:`#/domino/jogar`,texto:`Continuar: ${i7[t.nivel]}, ${t.placar[0]} × ${t.placar[1]}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="do__quantos jg__largura">
        ${[{n:2,texto:`Dois`,detalhe:`contra o Gato`},{n:4,texto:`Quatro`,detalhe:`você e o Cachorro`}].map(({n:t,texto:r,detalhe:i})=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${t}
              aria-pressed=${n===t}
              @click=${()=>{Cx(t),e()}}
            >
              ${r}<small>${i}</small>
            </button>`)}
      </div>`,escolhas:Object.keys(i7).map(t=>{let i=r[`${n}-${t}`]??0;return{id:t,nome:i7[t],detalhe:i===0?`nenhuma vitória`:N(i,`vitória`,`vitórias`),escolher:()=>d7(t,n,e)}})})}function b7(e,t){if(e.fim!==null)return e.fim.quem===t?`Bati!`:``;let n=e.lances.findLast(e=>e.quem===t);if(n===void 0||e.vez===t)return``;if(`passou`in n)return`Passei`;let r=e.lances.at(e.lances.lastIndexOf(n)-1);return r!==void 0&&`comprou`in r&&r.quem===t?`Comprei ${r.comprou}`:``}function x7(e,t){let{nome:n,cara:r}=f7(t),i=e.maos[t],a=b7(e,t);return S`<li
    class="do__cadeira"
    data-quem=${t}
    data-pedras=${i.length}
    aria-current=${e.fim===null&&e.vez===t?`true`:w}
  >
    <svg viewBox="-42 -42 84 76" aria-hidden="true">${r}</svg>
    <span>
      <strong>${n}</strong>
      <small
        >${e.fim===null?N(i.length,`pedra`,`pedras`):N(r5(i),`ponto`,`pontos`)}${e5(t)===0?`, parceiro`:``}</small
      >
    </span>
    ${a===``?w:S`<em class="do__balao">${a}</em>`}
  </li>`}var S7=({x:e,y:t,giro:n})=>`translate(${e} ${t}) rotate(${n}) scale(0.02)`,C7=([e,t])=>`${Math.min(e,t)}-${Math.max(e,t)}`;function w7(e,t){let n=e7(e),r=e.lances.findLast(e=>`pedra`in e),i=c7===null||e.vez!==0?[]:a5(e).filter(e=>c7!==null&&t5(e.pedra,c7)).flatMap(t=>{let n=t7(e,t.pedra,t.ponta);return n===void 0?[]:[{jogada:t,lugar:n}]});return S`<svg
    class="do__mesa"
    viewBox=${r7([...n,...i.map(({lugar:e})=>e)])}
    role="group"
    aria-label=${e.mesa.length===0?`A mesa, vazia.`:`A mesa: ${N(e.mesa.length,`pedra`,`pedras`)}, com as pontas ${e.mesa[0]?.[0]} e ${e.mesa.at(-1)?.[1]}.`}
    data-pedras=${e.mesa.length}
  >
    ${gx(n,({pedra:e})=>C7(e),e=>C`<g class="do__posta"
        ?data-ultima=${r!==void 0&&`pedra`in r&&t5(r.pedra,e.pedra)}
        ><g transform=${S7(e)}>${pl(e.pedra)}</g></g>`)}
    ${i.map(({jogada:n,lugar:r})=>{let[i,a,o,s]=n7(r);return C`<g class="do__ponta" role="button" tabindex="0" data-ponta=${n.ponta}
        aria-label=${`Pôr na ponta da ${n.ponta}`}
        @click=${()=>_7(e,n,t)}
        @keydown=${r=>{(r.key===`Enter`||r.key===` `)&&(r.preventDefault(),_7(e,n,t))}}>
        <g transform=${S7(r)}>${pl(r.pedra)}</g>
        <rect x=${i-.12} y=${a-.12} width=${o+.24} height=${s+.24} rx="0.28"></rect></g>`})}
  </svg>`}function T7(e,t){let n=e.maos[0],r=e.vez===0?a5(e).map(e=>C7(e.pedra)):[];return S`<div class="do__mao jg__largura" style=${`--colunas:${n.length<=7?n.length:Math.ceil(n.length/2)}`} role="group" aria-label="A sua mão">
    ${n.map(n=>{let i=r.includes(C7(n));return S`<button
        type="button"
        class="do__pedra"
        data-pedra=${C7(n)}
        aria-label=${`Pedra ${m7(n)}${i?`, serve`:``}`}
        aria-pressed=${c7!==null&&t5(c7,n)}
        ?data-serve=${i}
        ?disabled=${!i}
        @click=${()=>v7(e,n,t)}
      >
        <svg viewBox="-26 -51 52 102" aria-hidden="true">
          <g transform="rotate(90)">${pl(n)}</g>
        </svg>
      </button>`})}
  </div>`}function E7(e,t){return e.vez===0?c7===null?t?e.monte.length>0?`Nenhuma pedra sua serve: compre do monte.`:`Nenhuma pedra sua serve: passe a vez.`:e.mesa.length===0?e.saida===null?`Você sai, com a pedra que quiser.`:`Você sai, com a pedra ${m7(e.saida)}.`:`A sua vez.`:`Ela serve nas duas pontas: toque na que você quer.`:`${p7(e.vez)} está pensando…`}function e9(e,t){let{batida:n,quem:r,lado:i}=e.fim,a=e.jogadores===4,o=i===0,s=i===null?`As mãos empataram, e ninguém marcou.`:`${N(Tx[n],`ponto`,`pontos`)} para ${o?a?`a sua dupla`:`você`:a?`a outra dupla`:`o Gato`}.`,c=r===null?`Mesa trancada`:r===0?`Você bateu`:`${p7(r)} bateu`;return u5(e)?R(o?a?`A sua dupla ganhou!`:`Você ganhou!`:a?`A outra dupla ganhou`:`O Gato ganhou`,`${c}: ${s} A partida ficou em ${e.placar[0]} a ${e.placar[1]}.`,`Jogar outra`,()=>d7(e.nivel,e.jogadores,t)):R(r===0?`${c}!`:c,`${o7[n]}. ${s}`,`Próxima rodada`,()=>{xx(function(e,t){let n=e.fim?.quem??null;return{...h5(e.jogadores,n,t),nivel:e.nivel,jogadores:e.jogadores,placar:e.placar}}(e,Math.random)),t()})}function t9(e,t){g7(e,t);let n=e.fim===null&&e.vez===0&&a5(e).length===0,r=e.monte.length>0;return S`<main class="jg do" data-jogo="domino">
    ${F(`#/domino`,`Menu`,`${e.placar[0]} × ${e.placar[1]}`,`até 6`)}
    <ul class="do__cadeiras jg__largura">
      ${e.maos.slice(1).map((t,n)=>x7(e,n+1))}
    </ul>
    ${w7(e,t)} ${T7(e,t)}
    ${e.fim===null?S`<p class="jg__aviso jg__largura" role="status">${E7(e,n)}</p>
            <div class="jg__acoes jg__largura">
              ${L(`comprar`,e.jogadores===4||!r?`Passar`:`Comprar (${e.monte.length} no monte)`,()=>{p5(e)&&h7(e,t)},{desligado:!n,icone:r?`subir`:`passar`})}
            </div>`:e9(e,t)}
  </main>`}var n9={id:`domino`,nome:`Dominó`,frase:`Contra o Gato, ou em dupla com o Cachorro.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?bx():null;return n===null?y7(t):t9(n,t)},esquecer:u7},r9=`jogos_feira_partida`,i9=`jogos_feira_sobras`,a9=()=>O(r9),o9=e=>k(r9,e),s9=56,c9={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},l9=new Set,u9=e=>e.pedidos.map(e=>e.faltam),d9=-1,f9=e=>e.pedidos.every(e=>e.faltam===0),p9=e=>f9(e)||e.trocas===0,m9=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function h9(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===d9?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function g9(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function _9(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<s9;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function v9(e,t){let n=new Set,r=new Map,i=h9(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:d9,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return _9(e,n),{saem:n,nascem:r}}function y9(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=v9(e,[t,n]);return r.saem.size===0?null:r}return _9(e,a),{saem:a,nascem:new Map}}var b9=(e,t,n)=>m9(t,n)&&y9(g9(e,t,n),t,n)!==null;function x9(e){let t=[];for(let n=0;n<s9;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<s9&&b9(e,n,r)&&t.push([n,r]);return t}function S9(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:M(t,n)};while(C9(r));if(h9(r).length===0&&x9(r).length>0)return r}}function C9(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function w9(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<s9;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:M(c9[e.nivel].produtos,i)}:s[t-c]}return a}function T9(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=c9[e],o=Array.from({length:s9},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(M(n,t));return{nivel:e,banca:S9(o,n,t),proxima:s9,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}function E9(e,t,n,r){if(p9(e)||!m9(t,n))return null;let i=g9(e.banca,t,n),a=y9(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:u9(e)}),i=w9(e,i,a,r),a=v9(i,[])}return o.push({banca:i,somem:l9,faltam:u9(e)}),x9(i).length===0&&(i=S9(i,c9[e.nivel].produtos,r),o.push({banca:i,somem:l9,faltam:u9(e)})),e.banca=i,o}function eS(e){let t=null,n=-1;for(let[r,i]of x9(e.banca)){let a=g9(e.banca,r,i),{saem:o,nascem:s}=y9(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}var tS={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},nS=260,rS=200,iS=.45,aS=.5,oS=null,sS=null,cS=0,lS=null,uS=null,dS=null,fS=null,pS=``,mS=!1;function hS(){clearTimeout(cS),fS=dS=uS=lS=sS=oS=null,pS=``,mS=!1}function gS(e,t){o9(T9(e,Math.random)),hS(),y(`feira/jogar`),t()}var _S=e=>new Set(e.map(e=>e.id));function vS(e,t,n,r){let[i,...a]=e;i===void 0?(oS=null,n(),r()):(oS={banca:i.banca,somem:new Set,faltam:t},r(),cS=window.setTimeout(()=>{sS=_S(i.banca),i.somem.size===0?vS(a,i.faltam,n,r):(oS=i,r(),cS=window.setTimeout(()=>vS(a,i.faltam,n,r),rS))},nS))}function yS(e,t,n){if(sh())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}function bS(e,t,n,r){if(oS!==null||p9(e))return;let i=u9(e);sS=_S(e.banca);let a=E9(e,t,n,Math.random);if(uS=null,r(),a===null){pS=`Essa troca não junta três iguais.`,yS(e,t,n);return}fS=null,pS=``,o9(e),f9(e)&&e.dicas===0&&(mS=ym(i9,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{f9(e)?P():o&&!p9(e)&&(pS=`Não havia mais troca: a banca foi misturada.`)};sh()?s():vS(a,i,s,r)}function xS(e,t,n){uS!==null&&m9(uS,t)?bS(e,uS,t,n):(uS=uS===t?null:t,pS=``,n())}function SS(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}function CS(e,t){if(t.button!==0||!t.isPrimary||oS!==null||p9(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=SS(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));dS=null,lS={casa:a*7+i,x:n,y:r}}function wS(e,t,n){if(lS===null||!t.isPrimary)return;let[r,i]=SS(t),a=r-lS.x,o=i-lS.y;if(Math.max(Math.abs(a),Math.abs(o))<iS)return;let{casa:s}=lS;lS=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*aS,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||bS(e,s,f*7+d,n)}var TS=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${_l(e)}</svg>`;function ES(e){let t=a9(),n=j(i9);return I({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!p9(t)&&t.trocas<c9[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${tS[t.nivel]}`}:null,escolhas:Object.keys(c9).map(t=>{let r=n[t],{pedidos:i,trocas:a}=c9[t];return{id:t,nome:tS[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>gS(t,e)}}),extra:S`<ul class="fe__forcas jg__largura">
      <li>
        ${TS({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${TS({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}var eC=e=>e?.forca===`sacola`?`sacola`:`${ml[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`;function tC({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)sS===null||sS.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return gx(n,({peca:e})=>e.id,({peca:e,casa:n})=>S`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??w}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${uS===n}
        ?data-cursor=${dS===n}
        ?data-dica=${fS?.includes(n)??!1}
        style=${`--queda:${sS?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${dv([e.tipo,e.forca],()=>TS(e))}</i
      >`)}function nC(e,t){let n=oS??{banca:e.banca,somem:new Set,faltam:u9(e)},r=p9(e)&&oS===null,i=uS??dS;return S`<main class="jg fe" data-jogo="feira">
    ${F(`#/feira`,`Menu`,N(e.trocas,`troca`,`trocas`),tS[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return S`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${TS({tipo:e})}
          <span aria-label=${`${ml[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${eC(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${uS===null?``:`, escolhida`}`}`}
      ?data-ocupada=${oS!==null}
      @pointerdown=${t=>CS(e,t)}
      @pointermove=${n=>wS(e,n,t)}
      @pointerup=${()=>function(e,t){let n=lS;lS=null,n!==null&&xS(e,n.casa,t)}(e,t)}
      @pointercancel=${()=>{lS=null}}
    >
      ${tC(n)}
    </div>
    ${r?f9(e)?R(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${N(e.trocas,`troca`,`trocas`)} de sobra`}${mS?`, o seu recorde`:``}.`,`Outro pedido`,()=>gS(e.nivel,t)):R(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${ml[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>gS(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${pS}</p>
            <div class="jg__acoes jg__largura">
              ${L(`dica`,`Dica`,()=>function(e,t){oS===null&&(fS=eS(e),uS=null,pS=`Troque as duas que brilham.`,e.dicas+=1,o9(e),t())}(e,t),{desligado:oS!==null})}
            </div>`}
  </main>`}var rC={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?a9():null;return n===null?ES(t):nC(n,t)},esquecer:hS,tecla:(e,t)=>{let n=a9();if(n===null||oS!==null||p9(n))return!1;if(e===`Enter`||e===` `)return dS===null||document.activeElement?.matches(`a, button`)?!1:(xS(n,dS,t),!0);let r=wm(e);if(r===null)return!1;let i=dS??31,a=dS===null?i:Sm(i,r,7,8);return a===null||(dS=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),uS!==null&&m9(uS,a)&&bS(n,uS,a,t),t()),!0}},iC=`jogos_fliperama_recordes`,aC=[`esquerda`,`direita`],oC=1800,sC=`normal`,B=null,cC=null,lC=new Map;function uC(){cC?.parar(),B=cC=null,lC.clear()}var dC=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function fC(e,t){if(B===null||B.parada||nd(B.partida))return;let n=B.partida;B.recado!==null&&(B.recado.falta-=e)<=0&&(B.recado=null);for(let t of bd(n,e,Math.random))B.recado={texto:dC(t,n),falta:oC},t===`festa`&&P();nd(n)&&(B.recado=null,B.recorde=ym(iC,n.ritmo,n.pontos),B.recorde&&P()),t()}function pC(e){uC(),B={partida:td(sC),parada:!1,recorde:!1,recado:null},cC=o0(t=>fC(t,e),()=>{B!==null&&(B.parada=!0),lC.clear(),mC(),e()}),e()}function mC(){if(B===null)return;let e=new Set(lC.values());for(let t of aC)od(B.partida,t,e.has(t))}function hC(e,t){B===null||B.parada||nd(B.partida)||(lC.set(e,t),mC(),function(e){e.pronta&&!nd(e)&&(e.puxada??=0)}(B.partida))}function gC(e){lC.delete(e)&&B!==null&&(mC(),B.parada||cd(B.partida))}function _C(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),hC(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}function vC(e){let t=j(iC);return I({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(lu).map(n=>{let r=t[n];return{id:n,nome:lu[n].nome,detalhe:`${lu[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${rs(r)}`,escolher:()=>function(e,t){uC(),sC=e,y(`fliperama/jogar`),t()}(n,e)}}),extra:S`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${ef}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${Ed(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}var yC=cu.map(e=>C`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),bC=e=>aC.map(t=>{let{eixo:n,ponta:r}=ad(e,t);return C`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${Cl.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),xC=(e,t)=>C`<circle class="fl__bola" cx=${e} cy=${t} r=${vl}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`;function SC(e){let t=id(e),n=xl.y+vl+t*7;return C`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!nd(e)?xC(xl.x,n-vl):``}`}var CC=e=>C`
  ${nu.map(([t,n],r)=>C`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${ef}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${ru.map((t,n)=>C`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${iu.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${wd}
  </g>
  <g transform=${`translate(${au.x} ${au.y})`}>${Ed(e.acesa)}</g>
  ${eu.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return C`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${tu-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${Cd(r,i)}</g>`})}`;function wC(e){B===null&&pC(e);let t=B,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!nd(n)?`Segure e solte para lançar`:null);return S`<main class="jg fl" data-jogo="fliperama">
    ${F(`#/fliperama`,`Menu`,`${rs(n.pontos)} pontos`,`Bola ${rd(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${_C}
      @pointerup=${e=>gC(e.pointerId)}
      @pointercancel=${e=>gC(e.pointerId)}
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
          ${dv([],()=>tf)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${dv([],()=>yC)} ${CC(n)} ${SC(n)} ${bC(n)}
          ${n.bolas.map(e=>xC(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${nd(n)?w:S`<div class="fl__botoes">
              <span class="fl__botao" ?data-apertado=${n.palhetas.esquerda.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M15 5 L7 12 L15 19 Z"></path></svg
              ></span>
              <span @pointerdown=${e=>e.stopPropagation()}>
                ${L(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
              </span>
              <span class="fl__botao" ?data-apertado=${n.palhetas.direita.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M9 5 L17 12 L9 19 Z"></path></svg
              ></span>
            </div>`}
    </div>
    ${nd(n)?R(`Acabaram as bolas`,`${rs(n.pontos)} pontos na velocidade ${lu[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>pC(e)):w}
  </main>`}var TC={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},EC={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?wC(t):vC(t),esquecer:uC,tecla:e=>{let t=TC[e.toLowerCase()];return t!==void 0&&(lC.has(e.toLowerCase())||hC(e.toLowerCase(),t),!0)},teclaSolta:e=>gC(e.toLowerCase())},ew=`jogos_frutas_partida`,tw=`jogos_frutas_recordes`,nw=()=>O(ew),rw=e=>k(ew,e),iw=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],aw=iw.length-1,ow=5,sw=100,cw=5,lw=6,uw=28e-5,dw=.22,fw=.35,pw=160,mw=500,hw=1600,gw=600,_w=.0015,vw=e=>{let t=iw[e.tipo];return e.cresce<=0?t:t-(t-(iw[e.tipo-1]??t))*(e.cresce/pw)},yw=e=>e===aw?sw:(e+1)*(e+2)/2,bw=e=>({frutas:[],vez:0,proxima:M(ow,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,acabou:!1}),xw=(e,t,n)=>Math.min(n,Math.max(t,e));function Sw(e,t){let n=iw[e.vez];e.mao=xw(t,n,100-n)}function Cw(e,t){if(e.acabou||e.espera>0)return!1;Sw(e,e.mao);let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:xw(n,iw[e.vez],100-iw[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=M(ow,t),Sw(e,e.mao),e.espera=mw,e.quieta=0,!0}function ww(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=n,u=(e.f.x-e.x)*c+(e.f.y-e.y)*l-e.r*(e.f.a-e.a);t!==null&&(u-=(t.f.x-t.x)*c+(t.f.y-t.y)*l+t.r*(t.f.a-t.a));let d=fw*s,f=xw(u/(3*(a+o)),-d,d);e.f.x-=c*f*a,e.f.y-=l*f*a,e.f.a+=2*f*a/e.r,t!==null&&(t.f.x+=c*f*o,t.f.y+=l*f*o,t.f.a+=2*f*o/t.r)}function Tw(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?ww(n,t,0,-1,o):ww(n,t,i/c,a/c,o-c)}n.f.x<n.r&&ww(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&ww(n,null,-1,0,n.f.x-(100-n.r)),n.f.y>140-n.r&&ww(n,null,0,-1,n.f.y-(140-n.r))}}function Ew(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>vw(a)+vw(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=yw(a.tipo),a.tipo!==aw&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:pw,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}function eT(e){e.espera=Math.max(0,e.espera-cw);let t=e.frutas.map(e=>{let t={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-cw),e.vy+=uw*cw,e.x+=e.vx*cw,e.y+=e.vy*cw,e.a+=e.va*cw;let n=vw(e);return{f:e,r:n,peso:n*n,...t}});for(let e=0;e<lw;e+=1)Tw(t);let n=0;for(let{f:e,r,x:i,y:a,a:o}of t){e.x=xw(e.x,r,100-r),e.y=Math.min(e.y,140-r),e.vx=(e.x-i)/cw,e.vy=(e.y-a)/cw,e.va=(e.a-o)/cw*.995;let t=Math.hypot(e.vx,e.vy);t>dw&&(e.vx*=dw/t,e.vy*=dw/t),n=Math.max(n,t),e.acima=e.y-r<24?e.acima+cw:0}let r=Ew(e);return e.acabou=e.frutas.some(e=>e.acima>=hw),e.quieta=r.length===0&&n<_w&&e.frutas.every(e=>e.acima===0)?e.quieta+cw:0,r}var tT=e=>!e.acabou&&(e.espera>0||e.frutas.length>0&&e.quieta<gw);function nT(e,t){let n=[];for(e.sobra+=t;e.sobra>=cw&&tT(e);)e.sobra-=cw,n.push(...eT(e));return tT(e)||(e.sobra=0),n}var rT=`caixote`,iT=4,aT=null,oT=!1,sT=null;function cT(){sT?.parar(),aT=sT=null,oT=!1}function lT(e,t,n){if(!tT(e))return;let r=nT(e,t);e.acabou&&(oT=ym(tw,rT,e.pontos)),(r.length>0||e.acabou)&&rw(e),(oT||r.some(e=>e>=aw-1))&&P(),n()}function uT(e){cT(),rw(bw(Math.random)),y(`frutas/jogar`),e()}function dT(e,t){aT===null||aT.acabou||(Sw(aT,e),t())}function fT(e){aT!==null&&Cw(aT,Math.random)&&(rw(aT),e())}function pT(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var mT=()=>S`<div
    class="ft__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${sf.map(e=>e.nome).join(`, `)}.`}
  >
    ${dv([],()=>sf.map((e,t)=>cf(t)))}
  </div>`;function hT(e){let t=nw(),n=j(tw)[rT];return I({jogo:`frutas`,classe:`ft`,nome:`Frutas`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Se as frutas pararem acima da linha, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/frutas/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>uT(e)}],extra:mT()})}var gT=(e,t,n,r,i)=>C`<use
    href=${`#ft-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`;function _T(e){let t=aT??function(e){let t=nw()??bw(Math.random);return aT=t,sT=o0(n=>lT(t,n,e),e),t}(e),n=t.frutas.some(e=>e.acima>hw/4);return S`<main class="jg ft" data-jogo="frutas">
    ${F(`#/frutas`,`Menu`,`${t.pontos} pontos`,S`<span class="ft__proxima" role="img" aria-label=${`Depois: ${sf[t.proxima]?.nome}`}
        >Depois ${cf(t.proxima)}</span
      >`)}
    <svg
      class="ft__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${sf[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      @pointerdown=${t=>dT(pT(t),e)}
      @pointermove=${t=>dT(pT(t),e)}
      @pointerup=${t=>{dT(pT(t),e),fT(e)}}
    >
      <defs>
        ${dv([],()=>sf.map((e,t)=>C`<g id=${`ft-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="ft__limite" ?data-perigo=${n} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0?w:C`<line class="ft__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              ${gT(t.vez,t.mao,11,iw[t.vez],0)}`}
      ${t.frutas.map(e=>gT(e.tipo,e.x,e.y,vw(e),e.a))}
    </svg>
    ${t.acabou?R(`O caixote encheu`,`${t.pontos} pontos${oT?`, o seu recorde`:``}. A maior fruta: ${sf[t.maior]?.nome}.`,`De novo`,()=>uT(e)):mT()}
  </main>`}var vT={id:`frutas`,nome:`Frutas`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?_T(t):hT(t),esquecer:cT,tecla:(e,t)=>{if(aT===null||aT.acabou)return!1;if(e===` `||e===`ArrowDown`)fT(t);else if(e===`ArrowLeft`)dT(aT.mao-iT,t);else if(e===`ArrowRight`)dT(aT.mao+iT,t);else return!1;return!0}},yT=`jogos_kobijong_partida`,bT=`jogos_kobijong_opcoes`,xT=`jogos_kobijong_tempos`,ST={relogio:!0,marcarPresas:!0,fundo:`musgo`},CT=()=>O(yT),wT=e=>k(yT,e),TT=()=>({...ST,...O(bT)}),ET=e=>k(bT,e);function eE(e){return new Set(e.fora.flat())}function tE(e){return e.faces.length-e.fora.length*2}function nE(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function rE(e,t){return e.flatMap((n,r)=>nE(e,t,r)?[r]:[])}function iE(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function aE(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=rE(e,r);if(t.length<2)break;let a=[iE(t,n),iE(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function oE(e,t){let n=aE(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(iE(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function sE(e,t){let n=new Map;for(let r of rE(e,eE(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function cE(e,t,n){let r=eE(t),i=aE(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=iE(a,n);t.faces[e]=i,t.faces[r]=i}return i}function lE(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var uE=lE([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),dE=lE([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),fE=lE([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),pE=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:uE},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:dE},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:fE}];function mE(e){let t=pE.find(t=>t.id===e)??pE[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var hE=.65,gE=null,_E=[],vE=``,yE=!1;function bE(){gE=null,_E=[],vE=``,yE=!1}function xE(e,t){let{mesa:n}=oE(mE(e).posicoes,Math.random);wT({tabuleiro:e,mesa:n,segundos:0}),bE(),y(`kobijong/jogar`),t()}var SE=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],CE=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function wE(e){let t=TT(),n=CT(),r=j(xT),i=n=>{ET({...t,...n}),e()};return I({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&tE(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${mE(n.tabuleiro).nome}, ${tE(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:pE.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${A(n)}`,escolher:()=>xE(t.id,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${CE.map(([e,n])=>_h(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${SE.map(([e,n])=>S`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}function TE(e,t){let{posicoes:n}=mE(e.tabuleiro);_E=[],vE=``,nE(n,eE(e.mesa),t)?gE===t?gE=null:gE===null||!function(e,t,n,r){return function(e,t,n,r){let i=eE(t);return n!==r&&t.faces[n]===t.faces[r]&&nE(e,i,n)&&nE(e,i,r)}(e,t,n,r)?(t.fora.push([n,r]),!0):!1}(n,e.mesa,gE,t)?gE=t:(uh(...[gE,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),gE=null,tE(e.mesa)===0&&(yE=vm(xT,e.tabuleiro,e.segundos),P())):vE=`Essa peça está presa.`}function EE(e,t,n){let{posicoes:r}=mE(e.tabuleiro),i=eE(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*hE,s=(Math.max(...r.map(e=>e.y))+2)*2+a*hE,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return S`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=h_[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return w;let f=nE(r,i,u),p=(a-l.z)*hE;return S`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${gE===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${_E.includes(u)}
        @click=${()=>{TE(e,u),wT(e),n()}}
      >
        ${fh(d.svg)}
      </button>`})}
  </div>`}function eD(e,t){let n=TT(),r=mE(e.tabuleiro),i=tE(e.mesa),a=i>0&&sE(r.posicoes,e.mesa)===null,o=n=>()=>{gE=null,_E=[],vE=``,n(),wT(e),t()};return S`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${F(`#/kobijong`,`Menu`,r.nome,S`<span data-restam=${i}>${N(i,`peça`,`peças`)}</span>${n.relogio?S`<br />${A(e.segundos)}`:w}`)}
    ${i===0?R(`Mesa limpa!`,`Em ${A(e.segundos)}${yE?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>xE(e.tabuleiro,t)):S`${EE(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:vE}
            </p>
            <div class="jg__acoes jg__largura">
              ${L(`desfazer`,`Desfazer`,o(()=>(e.mesa.fora.pop(),void 0)),{desligado:e.mesa.fora.length===0})}
              ${L(`dica`,`Dica`,o(()=>{_E=sE(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${L(`embaralhar`,`Embaralhar`,o(()=>{cE(r.posicoes,e.mesa,Math.random)===null&&(vE=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}var tD=`jogos_ladrilhos_partida`,nD=`jogos_ladrilhos_recordes`,rD=()=>O(tD),iD=e=>k(tD,e),aD=[[`#`,[3,1,1]],[`##`,[6,3,2]],[`###`,[6,5,4]],[`##/#.`,[6,5,3]],[`##/##`,[5,5,4]],[`####`,[3,5,5]],[`###/#..`,[3,4,5]],[`###/..#`,[3,4,5]],[`###/.#.`,[2,4,5]],[`##./.##`,[1,3,4]],[`.##/##.`,[1,3,4]],[`#####`,[0,3,5]],[`###/###`,[0,3,5]],[`###/#../#..`,[0,3,5]],[`###/###/###`,[0,2,4]],[`###/.#./.#.`,[0,0,2]],[`.#./###/.#.`,[0,0,2]]],oD=e=>Array.from({length:e[0]?.length??0},(t,n)=>e.map(e=>e[n]).reverse().join(``));function sD(e){let t=new Set,n=e.split(`/`);for(let e=0;e<4;e+=1)t.add(n.join(`/`)),n=oD(n);return[...t]}function cD(e){let t=e.split(`/`),n=t.flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[t*8+n]:[]));return{largura:t[0]?.length??0,altura:t.length,casas:n}}var lD=aD.map(([e])=>sD(e).map(cD)),uD=lD.flat(),dD=0,fD=e=>uD[e];function pD(e,t,n){let{largura:r,altura:i,casas:a}=fD(t);return n%8+r>8||Math.floor(n/8)+i>8?!1:a.every(t=>e[n+t]===0)}function mD(e,t){let n=[];for(let r=0;r<64;r+=1)pD(e,t,r)&&n.push(r);return n}function hD(e){let t=new Set,n=0;for(let r=0;r<8;r+=1){let i=Array.from({length:8},(e,t)=>r*8+t),a=Array.from({length:8},(e,t)=>t*8+r);for(let r of[i,a])if(!r.some(t=>e[t]===0)){n+=1;for(let e of r)t.add(e)}}return{casas:[...t],fileiras:n}}function gD(e,t,n,r){let i=[...e];for(let e of fD(t).casas)i[n+e]=r;return i}function _D(e){let{casas:t,fileiras:n}=hD(e);for(let n of t)e[n]=0;return n}var vD=1500;function yD(e,t){let n=0,r=(e,t)=>{if(t.length===0)return!0;for(let[i,a]of t.entries()){if(t.indexOf(a)<i)continue;let o=t.filter((e,t)=>t!==i);for(let t of mD(e,a)){if(o.length===0)return!0;if((n+=1)>vD)return!1;let i=gD(e,a,t,1);if(_D(i),r(i,o))return!0}}return!1};return r(e,t)}function bD(e,t){let n={facil:0,medio:1,dificil:2}[e],r=aD.map(([,e])=>e[n]),i=M(r.reduce((e,t)=>e+t,0),t)+1,a=lD[r.findIndex(e=>(i-=e)<=0)];return uD.indexOf(a[M(a.length,t)])}var xD=12;function SD(e,t,n){for(let r=0;;r+=1){let i=Math.floor(r/xD),a=Array.from({length:3},(e,r)=>r<i?dD:bD(t,n));if(!(i<3&&!yD(e,a)))return a.map(e=>({forma:e,cor:1+M(6,n)}))}}function CD(e,{i:t,casa:n},r){let i=e.mao[t];if(e.acabou||!i||!pD(e.parede,i.forma,n))return null;let a=gD(e.parede,i.forma,n,i.cor),{casas:o,fileiras:s}=hD(a),c=o.map(e=>({casa:e,cor:a[e]}));for(let e of o)a[e]=0;let l=s>0&&a.every(e=>e===0);e.sequencia=s>0?Math.min(e.sequencia+1,5):0;let u=fD(i.forma).casas.length+5*s*(s+1)*e.sequencia+(l?100:0);return e.pontos+=u,e.parede=a,e.mao[t]=null,e.mao.every(e=>e===null)&&(e.mao=SD(a,e.nivel,r)),e.acabou=!e.mao.some(e=>e!==null&&mD(a,e.forma).length>0),{saem:c,fileiras:s,pontos:u,limpou:l}}function wD(e){let t=0;for(let n=0;n<64;n+=1){let r=e[n]===0;n%8<7&&r!==(e[n+1]===0)&&(t+=1),n<56&&r!==(e[n+8]===0)&&(t+=1)}return t}function TD(e){let t=e.mao.flatMap((t,n)=>t===null?[]:mD(e.parede,t.forma).map(r=>{let i=gD(e.parede,t.forma,r,1),a=_D(i),o=i.filter(e=>e!==0).length;return{i:n,casa:r,parede:i,nota:a*6-wD(i)-o/2}}));t.sort((e,t)=>t.nota-e.nota);let n=t.find(({i:t,parede:n})=>yD(n,e.mao.flatMap((e,n)=>e===null||n===t?[]:[e.forma])))??t[0];return n===void 0?null:{i:n.i,casa:n.casa}}var ED={facil:{nome:`Fácil`,detalhe:`peças pequenas`},medio:{nome:`Médio`,detalhe:`de todo tamanho`},dificil:{nome:`Difícil`,detalhe:`peças grandes`}},V=12,eO=8*V,tO=4,nO=eO+22,rO=eO/3,iO=eO+8,aO=nO+20+tO,oO=({largura:e,altura:t})=>Math.min(.72,(rO-3)/(Math.max(e,t)*V)),sO=12,cO=3,lO=1.1,uO=700,dO=null,fO=null,pO=null,mO=null,hO=null,gO,_O=``,vO=!1;function yO(){hO=mO=pO=fO=dO=null,clearTimeout(gO),_O=``,vO=!1}function bO(e,t){iD(function(e,t){let n=Array.from({length:64},()=>0);return{nivel:e,parede:n,mao:SD(n,e,t),pontos:0,sequencia:0,dicas:3,acabou:!1}}(e,Math.random)),yO(),y(`ladrilhos/jogar`),t()}var xO=e=>uD[e.forma];function SO(e,t){if(e.limpou)return`Parede limpa! Mais ${e.pontos} pontos.`;if(e.fileiras===0)return``;let n=t.sequencia>1?` Sequência de ${t.sequencia}!`:``;return`${N(e.fileiras,`fileira`,`fileiras`)}: mais ${e.pontos} pontos.${n}`}function CO(e,t,n){let r=CD(e,t,Math.random);if(r===null)return;let i=(hO?.vez??0)+1;mO=pO=fO=null,_O=SO(r,e),hO={...r,vez:i},clearTimeout(gO),gO=setTimeout(()=>{hO=null,n()},uO),e.acabou&&(vO=ym(nD,e.nivel,e.pontos)),(vO||r.limpou)&&P(),iD(e),n()}function wO(e,t,n,r){let i=e.mao[t];if(!i)return null;let{largura:a,altura:o}=xO(i),s=n/V-a/2,c=r/V-o/2,l=null,u=lO;for(let n of mD(e.parede,i.forma)){let e=Math.hypot(n%8-s,Math.floor(n/8)-c);e>=u||(u=e,l={i:t,casa:n})}return l}function TO(e){let t=e.currentTarget.getBoundingClientRect(),n=iO/t.width;return[(e.clientX-t.left)*n-tO,(e.clientY-t.top)*n-tO]}var EO=(e,t,n)=>n.pointerType===`mouse`?t:t-sO-xO(e).altura*V/2;function ek(e,t,n){if(e.acabou||t.button!==0||!t.isPrimary)return;let[r,i]=TO(t);if(i>eO+tO){let n=Math.min(Math.max(Math.floor(r/rO),0),2);if(!e.mao[n])return;t.currentTarget.setPointerCapture(t.pointerId),dO={i:n,x0:r,y0:i,x:r,y:i,andou:!1};return}if(fO===null){_O=`Arraste uma peça do balcão até a parede.`,n();return}let a=tk(e,r,i)??wO(e,fO,r,i);a===null?(_O=`Aí esta peça não cabe.`,n()):CO(e,a,n)}function tk(e,t,n){let r=mO===null?null:e.mao[mO.i];if(mO===null||!r||mO.i!==fO)return null;let{largura:i,altura:a}=xO(r),o=Math.floor(t/V)-mO.casa%8,s=Math.floor(n/V)-Math.floor(mO.casa/8);return o>=0&&s>=0&&o<i&&s<a?mO:null}function nk(e,t,n){let r=dO===null?null:e.mao[dO.i];if(dO===null||!r||!t.isPrimary)return;let[i,a]=TO(t),o=dO.andou||Math.hypot(i-dO.x0,a-dO.y0)>cO;o&&(mO=pO=fO=null,_O=``),dO={...dO,andou:o,x:i,y:EO(r,a,t)},n()}function rk(e,t){let n=dO;if(dO=null,n!==null){if(!n.andou)fO=fO===n.i?null:n.i,mO=pO=null,_O=fO===null?``:`Agora toque na parede, ou arraste a peça até lá.`;else{let r=wO(e,n.i,n.x,n.y);if(r!==null){CO(e,r,t);return}}t()}}function ik(e){let t=rD(),n=j(nD);return I({jogo:`ladrilhos`,classe:`lj`,nome:`Ladrilhos`,regra:`Arraste as peças para a parede. A fileira cheia sai, deitada ou em pé, e abre espaço. Complete várias de uma vez, ou em jogadas seguidas, para valer mais. As peças não viram, e acaba quando nenhuma cabe.`,continuar:t!==null&&!t.acabou&&t.pontos>0?{href:`#/ladrilhos/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:Object.keys(ED).map(t=>{let r=n[t];return{id:t,nome:ED[t].nome,detalhe:r===void 0?ED[t].detalhe:`recorde: ${r}`,escolher:()=>bO(t,e)}})})}var ak=(e,t,n)=>C`<use href=${`#lj-${e}`} transform=${`translate(${t} ${n}) scale(${V/100})`}></use>`,ok=(e,t)=>ak(e,(t%8+.5)*V,(Math.floor(t/8)+.5)*V);function sk(e){let{largura:t,altura:n,casas:r}=xO(e);return C`<g transform=${`translate(${-t*V/2} ${-n*V/2})`}>
    ${r.map(t=>ok(e.cor,t))}</g>`}function ck(e,t,n){if(t===null||!n)return w;let{largura:r,altura:i,casas:a}=xO(n),o=t.casa%8*V,s=Math.floor(t.casa/8)*V,c=pD(e.parede,n.forma,t.casa);return C`${(c?hD(gD(e.parede,n.forma,t.casa,n.cor)).casas:[]).map(e=>C`<rect class="lj__cheia" x=${e%8*V} y=${Math.floor(e/8)*V}
      width=${V} height=${V}></rect>`)}
  <g class="lj__sombra" data-casa=${t.casa} ?data-dica=${t===mO} ?data-nao=${!c}
    transform=${`translate(${o} ${s})`}>
    <rect class="lj__alvo" width=${r*V} height=${i*V}></rect>
    ${a.map(e=>ok(n.cor,e))}
  </g>`}var lk=e=>C`${e.saem.map(({casa:e,cor:t})=>C`<g class="lj__sai" style=${`--espera:${(e%8+Math.floor(e/8))*18}ms`}
        >${ok(t,e)}</g>`)}${e.fileiras===0?w:C`<text class="lj__ganho" x=${eO/2} y=${eO/2}>+${e.pontos}</text>`}`,uk=Array.from({length:64},(e,t)=>C`<rect class="lj__vazia" x=${t%8*V+.4}
    y=${Math.floor(t/8)*V+.4} width=${11.2} height=${11.2} rx="1.8"></rect>`);function dk(e,t){let n=dO?.andou?dO:null,r=n===null?null:e.mao[n.i],i=n===null?fO===null||pO===null?mO:{i:fO,casa:pO}:wO(e,n.i,n.x,n.y),a=e.parede.filter(e=>e!==0).length;return S`<main class="jg lj" data-jogo="ladrilhos">
    ${F(`#/ladrilhos`,`Menu`,`${e.pontos} pontos`,e.sequencia>1?S`<span class="lj__sequencia">×${e.sequencia}</span>`:w)}
    <svg
      class="lj__quadro jg__toque"
      style=${`--razao:${iO/aO}`}
      viewBox="${-4} ${-4} ${iO} ${aO}"
      role="img"
      aria-label=${`A parede: ${a} de 64 casas com ladrilho.`}
      data-ocupadas=${a}
      @pointerdown=${n=>ek(e,n,t)}
      @pointermove=${n=>nk(e,n,t)}
      @pointerup=${()=>rk(e,t)}
      @pointercancel=${()=>{dO=null,t()}}
    >
      <defs>${dv([],()=>df.map((e,t)=>C`<g id=${`lj-${t+1}`}>${e}</g>`))}</defs>
      <rect class="lj__moldura" x="-3" y="-3" width=${eO+6} height=${eO+6} rx="4"></rect>
      ${uk}${e.parede.map((e,t)=>e===0?w:ok(e,t))}
      ${ck(e,i,i===null?null:e.mao[i.i])}
      ${hO===null||sh()?w:Ca(hO.vez,lk(hO))}
      <rect class="lj__balcao" x="-3" y=${eO+5} width=${eO+6} height="35" rx="4"></rect>
      ${e.mao.map((t,r)=>{if(t===null||n!==null&&n.i===r)return w;let i=(r+.5)*rO;return C`<g class="lj__peca" data-i=${r} ?data-escolhida=${fO===r}
          ?data-presa=${mD(e.parede,t.forma).length===0}>
          <rect class="lj__vaga" x=${i-rO/2+1} y=${nO-15.5} width=${rO-2} height="32" rx="4"></rect>
          <g transform=${`translate(${i} ${nO+.5}) scale(${oO(xO(t))})`}>${sk(t)}</g></g>`})}
      ${n===null||!r?w:C`<g class="lj__levada" transform=${`translate(${n.x} ${n.y})`}>${sk(r)}</g>`}
    </svg>
    ${e.acabou?R(`Não cabe mais nenhuma`,`${e.pontos} pontos${vO?`, o seu recorde`:``}.`,`De novo`,()=>bO(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${_O}</p>
            <div class="jg__acoes jg__largura">
              ${L(`dica`,e.dicas===0?`As dicas acabaram`:`Dica (${e.dicas})`,()=>function(e,t){(mO=TD(e))!==null&&(fO=mO.i,pO=null,--e.dicas,_O=`Toque na sombra, e a peça vai para lá.`,iD(e),t())}(e,t),{desligado:e.dicas===0})}
            </div>`}
  </main>`}var fk={id:`ladrilhos`,nome:`Ladrilhos`,frase:`Encaixe as peças na parede e feche fileiras inteiras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?rD():null;return n===null?ik(t):dk(n,t)},esquecer:yO,tecla:function(e,t){let n=rD();if(n===null||n.acabou)return!1;let r=Number(e)-1;if(e!==` `&&Number.isInteger(r)&&n.mao[r])return fO=r,mO=null,pO=mD(n.parede,n.mao[r].forma)[0]??0,t(),!0;let i=fO===null?null:n.mao[fO];if(fO===null||!i)return!1;let a=pO??mO?.casa??0,o=wm(e);if(o!==null){let{largura:e,altura:n}=xO(i),r=Sm(a,o,8,8)??a;return pO=r%8+e<=8&&Math.floor(r/8)+n<=8?r:a,mO=null,t(),!0}return e!==`Enter`&&e!==` `||document.activeElement?.matches(`a, button`)?!1:(pD(n.parede,i.forma,a)?CO(n,{i:fO,casa:a},t):(_O=`Aí esta peça não cabe.`,t()),!0)}},pk=`jogos_memoria_partida`,mk=`jogos_memoria_recordes`,hk=()=>O(pk),gk=e=>k(pk,e),_k={12:3,16:4,24:4},vk=e=>e.achadas.length===e.cartas.length;function yk(e){e.viradas.length===2&&(e.viradas=[])}function bk(e,t){if(yk(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var xk=1200,Sk=!1,Ck;function wk(){Sk=!1,clearTimeout(Ck)}function Tk(e,t){gk(function(e,t,n){let r=bm(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:bm([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}(e,h_.length,Math.random)),wk(),y(`memoria/jogar`),t()}function Ek(e,t,n){if(vk(e))return;clearTimeout(Ck);let r=e.achadas.length;bk(e,t),vk(e)&&(Sk=vm(mk,e.tamanho,e.jogadas)),gk(e),e.viradas.length===2&&(Ck=setTimeout(()=>{yk(e),gk(e),n()},xk)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{lh(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),vk(e)&&P()})}function eA(e){let t=hk(),n=j(mk);return I({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!vk(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(_k).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${N(r,`jogada`,`jogadas`)}`,escolher:()=>Tk(t,e)}})})}function tA(e,t){let n=_k[e.tamanho],r=e.cartas.length/n;return S`<main class="jg mm" data-jogo="memoria">
    ${F(`#/memoria`,`Menu`,N(e.jogadas,`jogada`,`jogadas`),A(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=h_[n];return S`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>Ek(e,r,t)}
        >
          ${a?fh(o?.svg??``):hm}
        </button>`})}
    </div>
    ${vk(e)?R(`Todos os pares!`,`Em ${N(e.jogadas,`jogada`,`jogadas`)} e ${A(e.segundos)}${Sk?`, o seu recorde`:``}.`,`Jogar outro`,()=>Tk(e.tamanho,t)):w}
  </main>`}var nA={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?hk():null;return n===null?eA(t):tA(n,t)},esquecer:wk,bater:()=>{let e=hk();return e===null||vk(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,gk(e),!0)}},rA=`jogos_minas_partida`,iA=`jogos_minas_tempos`,aA=()=>O(rA),oA=e=>k(rA,e),sA={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},cA=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function lA(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var uA=e=>{let{largura:t,altura:n}=sA[e];return Array.from({length:t*n},(e,r)=>lA(r,t,n))};function dA(e,t){let{largura:n,altura:r}=sA[e.nivel],i=new Set(e.minas);return lA(t,n,r).filter(e=>i.has(e)).length}function fA(e,t,n){let{largura:r,altura:i}=sA[e],a=r*i,o=uA(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function pA(e,t,n){let{largura:r,altura:i,minas:a}=sA[e],o=new Set([t,...lA(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=bm(s,n).slice(0,a);if(fA(e,new Set(r),t))return r}}var mA=e=>e.estado===`ganhou`||e.estado===`perdeu`;function hA(e,t){let{largura:n,altura:r,minas:i}=sA[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=lA(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function gA(e,t,n){if(mA(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=pA(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){hA(e,[t]);return}let{largura:r,altura:i}=sA[e.nivel],a=lA(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===dA(e,t)&&hA(e,a)}var _A={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},vA=400,yA=!1,bA=!1,xA,SA=!1;function CA(){clearTimeout(xA)}function wA(){bA=yA=!1,CA()}function TA(e,t){oA(cA(e)),wA(),y(`minas/jogar`),t()}function EA(e,t,n,r){mA(e)||(n?function(e,t){mA(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}(e,t):gA(e,t,Math.random),e.estado===`ganhou`&&(bA=vm(iA,e.nivel,e.segundos),P()),oA(e),r())}function ej(e){let t=aA(),n=j(iA);return I({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${_A[t.nivel]}`}:null,escolhas:Object.keys(sA).map(t=>{let r=n[t];return{id:t,nome:_A[t],detalhe:r===void 0?`${sA[t].minas} minas`:A(r),escolher:()=>TA(t,e)}})})}var tj=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,nj=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`;function rj(e,t){let{largura:n,altura:r,minas:i}=sA[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return S`<main class="jg cm" data-jogo="minas">
    ${F(`#/minas`,`Menu`,`${i-o.size} minas`,A(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?dA(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return S`<button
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
          @pointerdown=${n=>{SA=!1,CA(),n.pointerType!==`mouse`&&(xA=setTimeout(()=>{SA=!0,EA(e,i,!0,t)},vA))}}
          @pointerup=${CA}
          @pointerleave=${CA}
          @pointercancel=${CA}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&EA(e,i,!0,t)}}
          @click=${()=>{SA||EA(e,i,yA&&!c,t),SA=!1}}
        >
          ${d?nj:u?tj:c&&l>0?l:w}
        </button>`})}
    </div>
    ${mA(e)?R(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${A(e.segundos)}${bA?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>TA(e.nivel,t)):S`<div class="jg__acoes jg__largura">
            ${L(`bandeira`,`Pôr bandeiras`,()=>{yA=!yA,t()},{ligado:yA})}
          </div>`}
  </main>`}var ij={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?aA():null;return n===null?ej(t):rj(n,t)},esquecer:wA,bater:()=>{let e=aA();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,oA(e),!0)}},aj=`jogos_paciencia_partida`,oj=`jogos_paciencia_tempos`,sj=()=>O(aj),cj=e=>k(aj,e),lj=[8,7,0],uj=e=>Math.floor(e/13),dj=e=>e%13,fj=e=>uj(e)%2==0,pj=12;function mj(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var hj=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function gj(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function _j(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&uj(r)===i&&e.bases[i]===dj(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?dj(r)===pj:fj(a)!==fj(r)&&dj(a)===dj(r)+1}function vj(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=gj(e,t,r);return i!==null&&_j(e,n,i)}function yj(e,t,n){if(!vj(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=gj(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var bj=e=>e.bases.every(e=>e===13);function xj(e,t,n){let r=gj(e,t,n);if(r===null)return null;let i=9+uj(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>vj(e,[t,r,n]));return u===void 0?null:[t,u,n]}function Sj(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+uj(n),1];if(vj(e,r))return r}return null}function Cj(e,t){let n=dj(t),r=fj(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function wj(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function Tj(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&dj(e.abertas[0])===pj);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+uj(s),1];if(vj(e,c)){if(Cj(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!vj(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):dj(a[0])!==pj&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[uj(i)]===dj(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];vj(e,s)&&n.push({jogadas:[s,[t,9+uj(i),1]],peso:35})}}}for(let{carta:i,toques:a}of wj(e,t)){let o=Array.from({length:a},()=>lj),s=9+uj(i);if(_j(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&Cj(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!_j(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var Ej=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function eM(e,t,n){let r=new Set,i=[],a=e=>{if(bj(e))return!0;let o=Ej(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of Tj(e,t)){let r=hj(e);for(let e of n)yj(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var tM=400,nM=5e3;function rM(e,t){for(;;){let n=bm(Array.from({length:52},(e,t)=>t),t),r=mj(n);if(eM(r,e,tM)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}var iM=e=>JSON.stringify(e);function aM(e){let t=eM(e.mesa,e.compra,nM);if(t===null)return null;let n=new Map,r=hj(e.mesa);for(let i of t)n.set(iM(r),i),yj(r,e.compra,i);return n}var oM=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],sM=90,cM=8,lM=``,uM=null,dM=null,fM=!1,pM;function mM(){lM=``,dM=uM=null,fM=!1,clearTimeout(pM),pM=void 0,SM()}function hM(e,t){cj(rM(e,Math.random)),mM(),y(`paciencia/jogar`),t()}function gM(e,t,n){bj(e.mesa)||(uM=null,lM=``,t===null||!function(e,t){return yj(e.mesa,e.compra,t)?(e.feitas.push(t),!0):!1}(e,t)?lM=`Esta carta ainda não tem para onde ir.`:bj(e.mesa)&&(e.dicas===0&&(fM=vm(oj,String(e.compra),e.segundos)),P()),cj(e),n())}function _M(e){let t=sj(),n=t===null?null:Sj(t.mesa);t===null||n===null?(pM=void 0,e()):(pM=setTimeout(()=>_M(e),sM),gM(t,n,e))}function vM(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${hf(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${hf(i)}: leve para a coluna vazia.`:`${hf(i)}: ponha sobre ${hf(a)}.`}function yM(e,t){let n=iM(e.mesa);dM?.has(n)||(dM=aM(e)),uM=dM?.get(n)??null,e.dicas+=1,lM=uM===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:vM(e,uM),cj(e),t()}var bM=null,xM=!1;function SM(){for(let e of bM?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);bM=null}var CM=e=>e?.closest(`[data-pilha]`)??null;function wM(e){if(bM?.andou)return;SM(),xM=!1;let t=e.target.closest(`[data-quantas]`),n=CM(t);if(t===null||n===null||e.button!==0||pM!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];bM={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function TM(e){if(bM===null)return;let t=e.clientX-bM.x,n=e.clientY-bM.y;if(!bM.andou){if(Math.hypot(t,n)<cM)return;bM.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of bM.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of bM.cartas)e.style.translate=`${t}px ${n}px`}function EM(e,t,n){if(bM===null)return;let{de:r,quantas:i,andou:a,cartas:o}=bM,s=o[0]?.getBoundingClientRect();if(SM(),!a||s===void 0)return;xM=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=CM(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(vj(t.mesa,s)){gM(t,s,n);return}}}var eN=e=>S`<b>${pf[dj(e)]}${gf(uj(e))}</b>${gf(uj(e))}`,tN=(e,t=0)=>S`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${fj(e)}
    >${eN(e)}</span
  >`,nN=.14,rN=.3,iN=3.9;function aN(e){let t=sj(),n=j(oj);return I({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!bj(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${oM.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:oM.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:A(a),escolher:()=>hM(t,e)}})})}function oN(e,t){let n=pM!==void 0;return S`<p class="jg__aviso jg__largura" role="status">${lM}</p>
    <div class="jg__acoes jg__largura">
      ${L(`desfazer`,`Desfazer`,()=>{(function(e){e.feitas.pop(),e.mesa=mj(e.baralho);for(let t of e.feitas)yj(e.mesa,e.compra,t)})(e),uM=null,lM=``,cj(e),t()},{desligado:e.feitas.length===0||n})}
      ${L(`dica`,`Dica`,()=>yM(e,t),{desligado:n})}
      ${Sj(e.mesa)===null?w:L(`subir`,`Subir todas`,()=>_M(t),{desligado:n})}
    </div>`}function sN(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=uM?.[0],s=uM?.[1],c=(n,r,i,a=0)=>S`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${hf(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${fj(n)}
      ?data-dica=${o===r&&i<=(uM?.[2]??0)}
      @click=${()=>{xM?xM=!1:pM===void 0&&gM(e,xj(e.mesa,r,i),t)}}
    >
      ${eN(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return S`<main class="jg pc" data-jogo="paciencia">
    ${F(`#/paciencia`,`Menu`,N(e.feitas.length,`jogada`,`jogadas`),A(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${wM}
      @pointermove=${TM}
      @pointerup=${n=>EM(n,e,t)}
      @pointercancel=${SM}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return S`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${ff[t]?.nome}: ${N(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${gf(t)} ${e>1?tN(r-1):w}
            ${e>0?c(r,n,1):w}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>tN(e,(t+1-l.length)*u))}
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
          @click=${()=>gM(e,lj,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*nN+Math.max(0,t.length-1)*rN,i=Math.min(1,iN/Math.max(r,1));return S`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${N(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>S`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*nN*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*nN+a*rN)*i))}
          </div>`})}
      </div>
    </div>
    ${bj(e.mesa)?R(`Todas no lugar!`,`Em ${N(e.feitas.length,`jogada`,`jogadas`)} e ${A(e.segundos)}${fM?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>hM(e.compra,t)):oN(e,t)}
  </main>`}var cN={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?sj():null;return n===null?aN(t):sN(n,t)},esquecer:mM,bater:()=>{let e=sj();return e===null||e.feitas.length===0||bj(e.mesa)?!1:(e.segundos+=1,cj(e),!0)}},lN=`jogos_sudoku_partida`,uN=`jogos_sudoku_opcoes`,dN=`jogos_sudoku_tempos`,fN={relogio:!0,marcarRepetidos:!0,conferir:!1},pN=()=>O(lN),mN=e=>k(lN,e),hN=()=>({...fN,...O(uN)}),gN=e=>k(uN,e),_N=[1,2,3,4,5,6,7,8,9],vN=Array.from({length:81},(e,t)=>t),yN=[0,1,2,3,4,5,6,7,8].flatMap(e=>[vN.filter(t=>Math.floor(t/9)===e),vN.filter(t=>t%9===e),vN.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),bN=vN.map(e=>[...new Set(yN.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]),xN=1022;function SN(e,t){let n=0;for(let r of bN[t]??[])n|=1<<(e[r]??0);return xN&~n}function CN(e){let t=0;for(let n=e;n!==0;n&=n-1)t+=1;return t}var wN=e=>_N.filter(t=>!!(e&1<<t)),TN=e=>31-Math.clz32(e&-e);function EN(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function eP(e){let t=-1,n=0,r=10;for(let i of vN){if(e[i]!==0)continue;let a=SN(e,i),o=CN(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:wN(n)}}function tP(e,t=2){let n=[...e],r=0,i=()=>{let e=eP(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function nP(e){let t=vN.map(()=>0),n=()=>{let r=eP(t);if(r===null)return!0;for(let i of EN(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function rP(e){let t=vN.map(t=>e[t]===0?SN(e,t):0);for(let e of vN){let n=t[e]??0;if(n!==0&&!(n&n-1))return[e,TN(n)]}for(let e of yN){let n=0,r=0;for(let i of e){let e=t[i]??0;r|=n&e,n|=e}let i=n&~r;if(i===0)continue;let a=TN(i),o=e.find(e=>!!((t[e]??0)&1<<a));if(o!==void 0)return[o,a]}return null}function iP(e){let t=[...e];for(let e=rP(t);e!==null;e=rP(t))t[e[0]]=e[1];return!t.includes(0)}var aP={facil:40,medio:31,dificil:24};function oP(e,t,n){let r=[...e],i=81;for(let e of EN(vN,n)){if(i<=aP[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?tP(r)===1:iP(r))?--i:r[e]=n}return r}function sP(e,t){let n=nP(t),r=oP(n,e,t);for(let i=0;i<20&&e===`dificil`&&iP(r);i++)n=nP(t),r=oP(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:vN.map(()=>0),historico:[],segundos:0,dicas:0}}function cP(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function lP(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){cP(e,[[t,0,0]]);return}let r=(bN[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});cP(e,[[t,n,0],...r])}function uP(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||cP(e,[[t,0,0]])}function dP(e){return e.valores.every((t,n)=>t===e.solucao[n])}var fP=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],pP=e=>fP.find(([t])=>t===e)?.[1]??e,mP=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],H=null,hP=!1,gP=!1;function _P(){H=null,gP=hP=!1}function vP(e,t){mN(sP(e,Math.random)),_P(),y(`sudoku/jogar`),t()}function yP(e,t,n){dP(e)||(t(),dP(e)&&P(),dP(e)&&e.dicas===0&&(gP=vm(dN,e.nivel,e.segundos)),mN(e),n())}function bP(e,t){H!==null&&(hP?function(e,t,n){e.dados[t]===0&&e.valores[t]===0&&cP(e,[[t,0,(e.notas[t]??0)^1<<n]])}(e,H,t):lP(e,H,t))}var xP={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function SP(e){let t=hN(),n=pN(),r=j(dN);return I({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.`,continuar:n!==null&&!dP(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${pP(n.nivel)}`}:null,escolhas:fP.map(([t,n])=>{let i=r[t];return{id:t,nome:n,detalhe:i===void 0?`sem tempo ainda`:`melhor: ${A(i)}`,escolher:()=>vP(t,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${mP.map(([n,r])=>_h(n,r,t[n],r=>{gN({...t,[n]:r}),e()}))}
      </div>`})}function CP(e,t,n){let r=t.marcarRepetidos?function(e){return new Set(vN.filter(t=>e[t]!==0&&bN[t]?.some(n=>e[n]===e[t])))}(e.valores):new Set,i=new Set(H===null?[]:bN[H]),a=H===null?0:e.valores[H];return S`<div class="sd__grade">
    ${e.valores.map((o,s)=>{let c=e.dados[s]!==0,l=r.has(s)||t.conferir&&o!==0&&o!==e.solucao[s],u=e.notas[s]??0;return S`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${o===0?`vazia`:o}`}
        aria-pressed=${H===s}
        data-i=${s}
        ?data-quadro=${(Math.floor(s/27)+Math.floor(s%9/3))%2==1}
        data-valor=${o}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${o!==0&&o===a}
        ?data-errada=${l}
        @click=${()=>{H=s,n()}}
      >
        ${o===0?u===0?w:S`<span class="sd__notas"
                >${_N.map(e=>S`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function wP(e,t){let n=hN(),r=n=>()=>yP(e,n,t),i=e.dicas>0?`, com ${N(e.dicas,`dica`,`dicas`)}`:``;return S`<main class="jg sd" data-jogo="sudoku">
    ${F(`#/sudoku`,`Menu`,pP(e.nivel),n.relogio?A(e.segundos):w)}
    ${CP(e,n,t)}
    ${dP(e)?R(`Resolvido!`,`Em ${A(e.segundos)}${gP?`, o seu melhor tempo`:``}${i}.`,`Jogar outro`,()=>vP(e.nivel,t)):S`<div class="sd__acoes jg__largura">
              ${L(`desfazer`,`Desfazer`,r(()=>function(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}(e)),{desligado:e.historico.length===0})}
              ${L(`apagar`,`Apagar`,r(()=>H!==null&&uP(e,H)))}
              ${L(`anotar`,`Anotar`,()=>{hP=!hP,t()},{ligado:hP})}
              ${L(`dica`,`Dica`,r(()=>{H=function(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:vN.find(n);return r===void 0?null:(lP(e,r,e.solucao[r]??0),e.dicas+=1,r)}(e,H)}))}
            </div>
            <div class="sd__numeros jg__largura">
              ${_N.map(t=>S`<button
                    type="button"
                    class="jg__botao"
                    data-numero=${t}
                    ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                    @click=${r(()=>bP(e,t))}
                  >
                    ${t}
                  </button>`)}
            </div>`}
  </main>`}var TP=`jogos_tintas_partida`,EP=`jogos_tintas_jogadas`,eF=()=>O(TP),tF=e=>k(TP,e),nF={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},rF=2,iF=e=>e.map(e=>[...e]);function aF(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var oF=e=>e.length===4&&aF(e)===4,sF=e=>e.every(e=>e.length===0||oF(e));function cF(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(aF(r),4-i.length)}function lF(e,t){let n=cF(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function uF(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||oF(r))return;let a=aF(r);e.forEach((o,s)=>{let c=[i,s],l=cF(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function dF(e,t){let n=new Set,r=[],i=e=>{if(sF(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of uF(e)){let n=iF(e);if(lF(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(iF(e))?r:null}var fF=3e3,pF=2e4;function mF(e,t){let{cores:n}=nF[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=bm(r,t),a=Array.from({length:n+rF},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(oF)||dF(a,fF)===null))return{nivel:e,inicio:a,frascos:iF(a),feitas:[],dicas:0}}}function hF(e){e.feitas.pop(),e.frascos=iF(e.inicio);for(let t of e.feitas)lF(e.frascos,t)}function gF(e){e.frascos=iF(e.inicio),e.feitas=[]}var _F=e=>JSON.stringify(e);function vF(e){let t=dF(e.frascos,pF);if(t===null)return null;let n=new Map,r=iF(e.frascos);for(let e of t)n.set(_F(r),e),lF(r,e);return n}var yF={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},bF=[{nome:`vermelho`,cor:`#d93a35`,forma:C`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:C`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:C`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:C`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:C`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:C`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:C`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:C`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:C`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:C`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],xF=null,SF=null,CF=null,wF=``,TF=!1;function EF(){CF=SF=xF=null,wF=``,TF=!1}function eI(e,t){tF(mF(e,Math.random)),EF(),y(`tintas/jogar`),t()}function tI(e,t,n){t(e),SF=xF=null,wF=``,tF(e),n()}function nI(e,t,n){if(sF(e.frascos))return;let r=e.frascos[t]??[];if(wF=``,xF===t)xF=null;else if(xF!==null&&cF(e.frascos,[xF,t])>0){let r=[xF,t];tI(e,e=>function(e,t){return lF(e.frascos,t)?(e.feitas.push(t),!0):!1}(e,r),n),sF(e.frascos)?(e.dicas===0&&(TF=vm(EP,e.nivel,e.feitas.length)),P()):oF(e.frascos[t]??[])&&requestAnimationFrame(()=>lh(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!oF(r)?xF=t:(xF=null,wF=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}function rI(e,t){let n=_F(e.frascos);CF?.has(n)||(CF=vF(e)),SF=CF?.get(n)??null,xF=SF?.[0]??null,wF=SF===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${SF[0]+1} para o ${SF[1]+1}.`,e.dicas+=1,tF(e),t()}function iI(e){let t=eF(),n=j(EP);return I({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!sF(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${yF[t.nivel]}`}:null,escolhas:Object.keys(nF).map(t=>{let r=n[t];return{id:t,nome:yF[t],detalhe:r===void 0?`${nF[t].cores} cores`:`em ${N(r,`despejo`,`despejos`)}`,escolher:()=>eI(t,e)}})})}var aI=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>bF[e]?.nome??``).join(`, `)}`,oI=e=>S`<i class="tt__camada" style=${`--cor:${bF[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${bF[e]?.forma}</svg></i
  >`;function sI(e,t){let{colunas:n}=nF[e.nivel],r=Math.ceil(e.frascos.length/n),i=sF(e.frascos);return S`<main class="jg tt" data-jogo="tintas">
    ${F(`#/tintas`,`Menu`,N(e.feitas.length,`despejo`,`despejos`),yF[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>S`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${aI(n)}`}
            aria-pressed=${xF===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${oF(n)}
            ?data-recebe=${xF!==null&&cF(e.frascos,[xF,r])>0}
            ?data-dica=${SF?.[1]===r}
            @click=${()=>nI(e,r,t)}
          >
            ${n.map(oI)}
          </button>`)}
    </div>
    ${i?R(`Tudo separado!`,`Em ${N(e.feitas.length,`despejo`,`despejos`)}${TF?`, o seu recorde`:``}.`,`Jogar outro`,()=>eI(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${wF}</p>
            <div class="jg__acoes jg__largura">
              ${L(`desfazer`,`Desfazer`,()=>tI(e,hF,t),{desligado:e.feitas.length===0})}
              ${L(`dica`,`Dica`,()=>rI(e,t))}
              ${L(`recomecar`,`Recomeçar`,()=>tI(e,gF,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var cI={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?eF():null;return n===null?iI(t):sI(n,t)},esquecer:EF},lI=`jogos_toupeiras_recordes`,uI=6e4,dI=3e3,fI=()=>({resta:uI,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),pI=e=>Math.min(5,1+Math.floor(e.seguidas/5)),mI=e=>1-e.resta/uI;function hI(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*mI(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[M(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*mI(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function gI(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-dI),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*pI(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var _I={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},vI=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],yI=null,bI=null;function xI(){bI?.parar(),yI=bI=null}function SI(e){bI?.parar(),yI={rodada:fI(),parada:!1,recorde:!1},bI=o0(t=>{let n=yI;n===null||n.parada||n.rodada.resta<=0||(hI(n.rodada,t,Math.random),CI(),e())},()=>{yI!==null&&(yI.parada=!0),e()}),e()}function CI(){yI===null||yI.rodada.resta>0||ym(`jogos_toupeiras_recordes`,`minuto`,yI.rodada.pontos)&&(yI.recorde=!0,P())}function wI(e,t){yI===null||yI.parada||(gI(yI.rodada,e),CI(),t())}function TI(e){yI===null&&SI(e);let t=yI,n=t.rodada;return S`<main class="jg tp" data-jogo="toupeiras">
    ${F(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${pI(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return S`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${vI[r]}: ${i?_I[i.tipo]:`vazia`}`}
          @pointerdown=${()=>wI(r,e)}
          @click=${t=>{t.detail===0&&wI(r,e)}}
        >
          ${i?Sf(i.tipo):w}
        </button>`})}
    </div>
    ${n.resta<=0?R(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>SI(e)):S`<div class="jg__acoes jg__largura">
            ${L(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}var EI=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,tela:function(e,t){let n=e===`jogar`?pN():null;return n===null?SP(t):wP(n,t)},esquecer:_P,bater:function(){let e=pN();return e===null||dP(e)?!1:(e.segundos+=1,mN(e),hN().relogio)},tecla:function(e,t){let n=pN();if(n===null)return!1;let r=xP[e];if(r!==void 0)H=H===null?0:(H+r+81)%81,t();else if(/^[1-9]$/.test(e))yP(n,()=>bP(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)yP(n,()=>H!==null&&uP(n,H),t);else if(e.toLowerCase()===`n`)hP=!hP,t();else return!1;return!0}},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?CT():null;return n===null?wE(t):eD(n,t)},esquecer:bE,bater:function(){let e=CT();return e===null||tE(e.mesa)===0?!1:(e.segundos+=1,wT(e),TT().relogio)}},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?x_():null;return n===null?E1(t):i0(n,t)},esquecer:b1},fk,ij,vT,d_,E4,cI,nb,rC,n9,cN,mx,nA,Cb,s2,{id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?TI(t):function(e){let t=j(lI).minuto;return I({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{xI(),y(`toupeiras/jogar`),e()}}]})}(t),esquecer:xI,tecla:(e,t)=>{let n=vI.indexOf(e);return n<0?!1:(wI(n,t),!0)}},lv,EC],eL=function({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return b`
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
    `}}({frases:()=>T,marca:e.displayName,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:{projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-24T20:51:48.763Z`},admin:{versao:`2.0.30`,build:`2026-12-24T20:51:48.763Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.52`,build:`2026-12-19T19:24:02.687Z`},dev:{versao:`2.0.60`,build:`2026-12-24T16:43:21.618Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.19`,build:`2026-12-24T19:18:07.028Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.17`,build:`2026-12-19T21:02:46.447Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.30`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.60`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.19`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.17`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.52`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:91,linhas:27119,testes:13},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:120,linhas:16612,testes:20},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13251,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:171,linhas:52795,testes:77}},atividade:{loja:[0,0,0,0,58,81,67,85,12,14,19,1],admin:[25,17,19,14,16,12,11,20,18,25,16,5],note:[45,32,9,4,6,8,3,27,19,16,17,1],org:[64,16,3,2,5,9,3,34,17,17,20,1],corretor:[0,0,0,0,0,0,12,33,17,15,22,1],gota:[0,0,0,0,0,0,0,0,14,32,16,1],vendas:[0,0,0,0,14,8,8,16,7,13,9,1],jogos:[0,0,0,0,0,0,0,0,0,33,12,3],habits:[0,0,0,0,0,0,0,0,0,0,5,1],dev:[21,11,22,25,34,11,35,30,17,30,32,19],ui:[36,14,7,5,8,23,10,36,25,14,26,1],bioma:[56,14,24,18,33,26,45,64,37,66,42,11]}}.projetos.jogos?.build.slice(0,4)??``,tema:{temaAtual:cc,alternarTema:uc},faixa:()=>document.documentElement.dataset.modulo===`home`?S`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${T.home.chamada}</h2>
        <p>${T.home.resumo}</p>
      </div>
      ${_m}
    </div>
  </section>`:w}),tL=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function nL(e){return S`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${mm(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function rL(e,t,n){return S`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function iL(){return S`
    ${tL.map(e=>{let t=EI.filter(t=>t.grupo===e);return t.length===0?w:S`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(nL)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${rL(`ajustes`,`accessible`,T.modulos.ajustes)}
      ${rL(`sobre`,`info-circle`,T.modulos.sobre)}
    </div>
  `}var aL={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`},oL={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};function sL(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function cL(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${sL(t)}T${n}:${r}`}function lL(e=new Date){return sL(e).slice(0,7)}function uL(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return sL(new Date(n,r-1,i+t))}function dL(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var fL=1;function pL(e,t){let n=sL(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return uL(e,-((dL(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>uL(n,t))}(n,fL);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=lL(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var mL=[`pt-BR`,`en`,`es-ES`];function hL(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function gL(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=mL.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=hL(e);return mL.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var _L={decimal:`,`,milhar:`.`};function vL(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var yL=[`B`,`KB`,`MB`,`GB`,`TB`];function bL(e,t=_L){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),yL.length-1),r=n===0?0:1;return`${vL(e/1024**n,r,r,t)} ${yL[n]}`}var xL=`\xA0`,SL=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,CL=(e,t)=>`${e}:${t}`,wL=e=>e%12||12,TL=(e,t)=>(n,r)=>`${wL(n)}:${r}${xL}${n<12?e:t}`,EL=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,eR={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:SL,entreDataEHora:`, `,hora12:TL(`AM`,`PM`),hora24:SL,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${EL(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:function(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:TL(`AM`,`PM`),entreDataEHora:`, `,hora12:TL(`AM`,`PM`),hora24:SL,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${EL(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${xL}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${xL}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:CL,entreDataEHora:`, `,hora12:TL(`a.${xL}m.`,`p.${xL}m.`),hora24:CL,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${EL(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function tR(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function nR(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var rR=e=>e===void 0||e===0||Number.isNaN(e),iR=e=>(dL(e)+6)%7,aR=class{constructor(e){this.c=e}c;decimal(e,t,n){return vL(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return vL(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return bL(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=vL(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(iR(e)+1)}inicialDe(e){return this.inicial(iR(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=nR(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return rR(e)?``:this.dataDeISO(sL(e))}diaMes(e){if(e===void 0||e===``)return``;let t=nR(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(rR(e))return``;let t=cL(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=tR(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=tR(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=tR(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return rR(e)?``:this.comMes(sL(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=tR(e),[a,o,s]=tR(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(sL(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=pL(`semana`,t);return this.faixa(e,n)}let[n,r]=tR(sL(t));return e===`mes`?this.mesEAno(n,r):String(n)}},oR=new Map;function sR(e){let t=gL(e),n=oR.get(t);return n===void 0&&(n=new aR(eR[t]),oR.set(t,n)),n}sR(`pt-BR`);var cR={pt:()=>ec(()=>import(`./pt-BR.LXFIPOXP-BbMPlMKc.js`),[],import.meta.url),en:()=>ec(()=>import(`./en.2BCZ6F3S-X6ZhAgF1.js`),[],import.meta.url),es:()=>ec(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url)},lR=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,uR=(()=>{let e=new Map;return lR.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,lR.split(`|`).indexOf(`|`)),e})(),U={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},dR=2097152,fR={es:{ñ:[`n`,1]}},pR={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},mR={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},hR=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,gR=`ءأؤإئا`,_R=`αβγδεζηθικλμνξοπρστυφχψω`,vR=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),yR=`ぁぃぅぇぉっゃゅょゎゕゖ`,bR=`あいうえおつやゆよわかけ`,xR=e=>e!==e.toLowerCase();function SR(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var CR=e=>/\p{M}/u.test(e);function wR(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=fR[t]??{},s=(e,t)=>e*dR+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!xR(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(U.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(U.Digito,65536+SR(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(SR(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(U.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(U.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(U.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(U.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(U.Ideograma,65536+r));continue}let f=hR.indexOf(i);if(f>=0){c(s(U.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=gR.indexOf(t);t===`آ`?(c(s(U.Arabe,1575),0),c(s(U.Arabe,1575),gR.indexOf(`ا`))):e>=0?c(s(U.Arabe,1575),e):c(s(U.Arabe,r));continue}let p=uR.get(t);if(p!==void 0){c(s(U.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(CR).map(e=>e.codePointAt(0)??0),h=m.filter(e=>!CR(e)),g=te.reduce((e,t)=>e*1024+(t&1023),0);if(h.length===0)for(let e of te)l(e);else h.forEach((t,n)=>{let r=n===0?g:0,i=a+ee,l=TR(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function TR(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(U.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(U.Digito,65536+SR(i))];let a=n[e];if(a!==void 0)return[t(U.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=pR[e];if(o!==void 0)return[t(U.Latina,(o.charCodeAt(0)-97)*4)+3];let s=mR[e];if(s!==void 0)return[...s].map(e=>t(U.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(U.Latina,4096+i)];let c=_R.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(U.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(U.Grega,4096+i)];let l=hR.indexOf(e);if(l>=0)return[t(U.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(U.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(U.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(U.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=vR.get(i);if(a===void 0)return[t(U.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=yR.indexOf(n);return i>=0&&(n=bR[i]??n),[t(U.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(U.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(U.Simbolo,i)]:[t(U.Outra,i)]}var ER=new Map;function ez(e,t){let n=`${t.lingua} ${+!!t.numerico} ${e}`,r=ER.get(n);return r===void 0&&(ER.size>2e4&&ER.clear(),r=wR(e,t),ER.set(n,r)),r}function tz(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function nz(e,t,n,r={}){let{lingua:i}=hL(gL(e)),a={lingua:i,numerico:r.numerico===!0},o=ez(t,a),s=ez(n,a);return tz(o.primario,s.primario)||tz(o.secundario,s.secundario)||tz(o.terciario,s.terciario)||function(e,t){return e<t?-1:+(e>t)}(t,n)}var rz=new Set,iz=new Map,az,oz=new Map,sz=`ltr`,cz=`en`,lz=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;lz&&(sz=document.documentElement.dir||`ltr`,cz=document.documentElement.lang||navigator.language,dz(cz),new MutationObserver(()=>{let e=fz(document.documentElement.lang||navigator.language);e===void 0?pz():e.then(pz)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function uz(...e){for(let t of e){let e=t.$code.toLowerCase(),n=iz.get(e);iz.set(e,n?{...n,...t}:t),az??=t}pz()}function dz(e){fz(e)}function fz(e){let t=hL(e).lingua.toLowerCase();if(iz.has(t))return;let n=cR[t];if(n===void 0)return;let r=oz.get(t);return r===void 0&&(r=n().then(e=>uz(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),oz.set(t,r)),r}function pz(){lz&&(sz=document.documentElement.dir||`ltr`,cz=document.documentElement.lang||navigator.language,dz(cz));for(let e of rz)e.requestUpdate()}function mz(e){let t=hL(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?iz.get(`${n}-${r}`):void 0,idioma:iz.get(n)}}var hz=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){rz.add(this.host),this.host.lang&&dz(this.host.lang)}hostDisconnected(){rz.delete(this.host)}dir(){return`${this.host.dir||sz}`.toLowerCase()}lang(){return`${this.host.lang||cz}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=mz(r);return!!(i?.[e]??a?.[e]??(n?az?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=mz(this.lang()),i=n?.[e]??r?.[e]??az?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return sR(this.lang())}comparar(e,t,n){return nz(this.lang(),e,t,n)}};uz(oL);var gz=oL,_z,vz=({a:class extends hz{static#e=_z=()=>(uz(gz),this)}}.a,_z());uz(aL);var yz=me`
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
`,bz=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function xz(e){return typeof e==`string`&&bz.includes(e)}function Sz(e,t){if(xz(e))return e;if(xz(t))return t}var Cz=me`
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
`,wz={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Tz=e=>(...t)=>({_$litDirective$:e,values:t}),Ez=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},eB=Tz(class extends Ez{constructor(e){if(super(e),e.type!==wz.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return Et}}),tB=me`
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
`,nB={attribute:!0,type:String,converter:tt,reflect:!1,hasChanged:nt},rB=(e=nB,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function W(e){return(t,n)=>typeof n==`object`?rB(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function iB(e){return W({...e,state:!0,attribute:!1})}var aB=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function oB(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return aB(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return aB(n,r,{get(){return a(this)}})}}var sB=new WeakMap,cB=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=sB.get(this);r?r.push(t):sB.set(this,[t])})};function lB(e,t,n){let r=sB.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||tt,c=(typeof s==`function`?s:s?.fromAttribute??tt.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var uB=new WeakMap;function dB(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=uB.get(this);i?i.push(t):uB.set(this,[t])})}}function fB(e,t){let n=uB.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var pB=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function mB(e){return{...Object.fromEntries(pB.map(t=>[t,e[t]===!0])),valid:!pB.some(t=>e[t])}}var hB=class{states=void 0;#e;#t=mB({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=mB(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function gB(e){return typeof e.attachInternals==`function`?e.attachInternals():new hB(e)}var _B,vB,yB,bB,xB,SB,CB,wB=class extends (yB=_n,vB=[W()],_B=[W()],yB){constructor(){super(),_(this,`_internals`),v(this,xB,h(bB,8,this)),h(bB,11,this),v(this,SB,h(bB,12,this)),h(bB,15,this),v(this,CB,!1),_(this,`initialReflectedProperties`,new Map),this._internals=gB(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ie(this,CB)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ae(this,CB,!0)),lB(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){fB(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};bB=f(yB),xB=new WeakMap,SB=new WeakMap,CB=new WeakMap,g(bB,4,`dir`,vB,wB,xB),g(bB,4,`lang`,_B,wB,SB),te(bB,wB),_(wB,`version`,`0.0.0`),_(wB,`dependencies`,{});var TB,EB,eV,tV,nV,rV,iV,aV,oV,sV,cV=class extends (nV=wB,tV=[W({reflect:!0})],eV=[W({reflect:!0})],EB=[W({type:Boolean,reflect:!0})],TB=[W({type:Boolean,reflect:!0})],nV){constructor(){super(...arguments),v(this,iV,h(rV,8,this,``)),h(rV,11,this),v(this,aV,h(rV,12,this,`primary`)),h(rV,15,this),v(this,oV,h(rV,16,this,!1)),h(rV,19,this),v(this,sV,h(rV,20,this,!1)),h(rV,23,this)}render(){return b`
      <span
        part="base"
        class=${eB({badge:!0,[`tema--${Sz(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};rV=f(nV),iV=new WeakMap,aV=new WeakMap,oV=new WeakMap,sV=new WeakMap,g(rV,4,`tema`,tV,cV,iV),g(rV,4,`variant`,eV,cV,aV),g(rV,4,`pill`,EB,cV,oV),g(rV,4,`pulse`,TB,cV,sV),te(rV,cV),_(cV,`styles`,[tB,Cz,yz]);var lV=me`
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
`,uV=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},{I:dV}=mn,fV=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,pV=e=>e.strings===void 0,mV={},hV=(e,t=mV)=>e._$AH=t,gV={name:`default`,resolver:(e,t)=>i(`assets/icons/${t}/${e}.svg`)},_V=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>i(`assets/${e}/${t}.svg`)})),vV={caret:`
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
  `},yV=[gV,{name:`system`,resolver:e=>e in vV?`data:image/svg+xml,${encodeURIComponent(vV[e])}`:``},..._V],bV=[];function xV(e){bV.push(e)}function SV(e){bV=bV.filter(t=>t!==e)}function CV(e){return yV.find(t=>t.name===e)}var wV=me`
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
`,TV=Symbol(),EV=Symbol(),eH,tH=new Map,nH,rH,iH,aH,oH,sH,cH,lH,uH,G,dH,fH,pH,mH,hH,gH,_H=class extends (uH=wB,lH=[iB()],cH=[W({reflect:!0})],sH=[W()],oH=[W()],aH=[W({reflect:!0})],iH=[W({reflect:!0})],rH=[dB(`label`)],nH=[dB([`name`,`src`,`library`,`variant`])],uH){constructor(){super(...arguments),h(G,5,this),_(this,`initialRender`,!1),v(this,dH,h(G,8,this,null)),h(G,11,this),v(this,fH,h(G,12,this)),h(G,15,this),v(this,pH,h(G,16,this)),h(G,19,this),v(this,mH,h(G,20,this,``)),h(G,23,this),v(this,hH,h(G,24,this,`default`)),h(G,27,this),v(this,gH,h(G,28,this,`outline`)),h(G,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?TV:EV}catch{return EV}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return TV;eH||=new DOMParser;let r=eH.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):TV}catch{return TV}}connectedCallback(){super.connectedCallback(),xV(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),SV(this)}getIconSource(){let e=CV(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?CV(this.library):void 0;if(!e){this.svg=null;return}let r=tH.get(e);if(r||(r=this.resolveIcon(e,n),tH.set(e,r)),!this.initialRender)return;let i=await r;if(i===EV&&tH.delete(e),e===this.getIconSource().url){if(fV(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case EV:case TV:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};G=f(uH),dH=new WeakMap,fH=new WeakMap,pH=new WeakMap,mH=new WeakMap,hH=new WeakMap,gH=new WeakMap,g(G,4,`svg`,lH,_H,dH),g(G,4,`name`,cH,_H,fH),g(G,4,`src`,sH,_H,pH),g(G,4,`label`,oH,_H,mH),g(G,4,`library`,aH,_H,hH),g(G,4,`variant`,iH,_H,gH),g(G,1,`handleLabelChange`,rH,_H),g(G,1,`setIcon`,nH,_H),te(G,_H),_(_H,`styles`,[tB,wV]);var vH,yH,bH,xH,SH,CH,wH,TH,EH,eU,tU,nU,rU,iU,aU,oU,K,sU,cU,lU,uU,dU,fU,pU,mU,hU,gU,_U,vU,yU,bU,xU,q=class extends (oU=wB,aU=[W()],iU=[W()],rU=[W()],nU=[W()],tU=[W()],eU=[W()],EH=[W()],TH=[W()],wH=[W({attribute:`features-label`})],CH=[W({attribute:!1})],SH=[W({attribute:!1})],xH=[W({attribute:!1})],bH=[W({attribute:!1})],yH=[W({attribute:!1})],vH=[W({attribute:!1})],oU){constructor(){super(...arguments),_(this,`localize`,new vz(this)),_(this,`hasSlotController`,new uV(this,`logo`,`name`)),v(this,sU,h(K,8,this,``)),h(K,11,this),v(this,cU,h(K,12,this,``)),h(K,15,this),v(this,lU,h(K,16,this,``)),h(K,19,this),v(this,uU,h(K,20,this,``)),h(K,23,this),v(this,dU,h(K,24,this,``)),h(K,27,this),v(this,fU,h(K,28,this,``)),h(K,31,this),v(this,pU,h(K,32,this,``)),h(K,35,this),v(this,mU,h(K,36,this,``)),h(K,39,this),v(this,hU,h(K,40,this,``)),h(K,43,this),v(this,gU,h(K,44,this,[])),h(K,47,this),v(this,_U,h(K,48,this,[])),h(K,51,this),v(this,vU,h(K,52,this,[])),h(K,55,this),v(this,yU,h(K,56,this,[])),h(K,59,this),v(this,bU,h(K,60,this,[])),h(K,63,this),v(this,xU,h(K,64,this,null)),h(K,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return b`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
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
    `:this.renderDocumento(this.document)}};K=f(oU),sU=new WeakMap,cU=new WeakMap,lU=new WeakMap,uU=new WeakMap,dU=new WeakMap,fU=new WeakMap,pU=new WeakMap,mU=new WeakMap,hU=new WeakMap,gU=new WeakMap,_U=new WeakMap,vU=new WeakMap,yU=new WeakMap,bU=new WeakMap,xU=new WeakMap,g(K,4,`name`,aU,q,sU),g(K,4,`version`,iU,q,cU),g(K,4,`tagline`,rU,q,lU),g(K,4,`logo`,nU,q,uU),g(K,4,`author`,tU,q,dU),g(K,4,`year`,eU,q,fU),g(K,4,`license`,EH,q,pU),g(K,4,`email`,TH,q,mU),g(K,4,`featuresLabel`,wH,q,hU),g(K,4,`badges`,CH,q,gU),g(K,4,`features`,SH,q,_U),g(K,4,`notices`,xH,q,vU),g(K,4,`actions`,bH,q,yU),g(K,4,`documents`,yH,q,bU),g(K,4,`document`,vH,q,xU),te(K,q),_(q,`styles`,[tB,lV]),_(q,`dependencies`,{"kk-badge":cV,"kk-icon":_H}),q.define(`kk-about`),cV.define(`kk-badge`);var SU=me`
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
`,CU=class extends wB{static styles=[tB,SU];localize=new vz(this);render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function wU(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function TU(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var EU=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),TU(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,wU(t),t)}},eW=me`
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
`,tW=Symbol.for(``),nW=e=>{if(e?.r===tW)return e?._$litStatic$},rW=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:tW}),iW=new Map,aW=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=nW(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=iW.get(e))===void 0&&(o.raw=o,iW.set(e,t=o)),n=s}return e(t,...n)})(b),oW={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},sW=new WeakMap,cW=new WeakMap,lW=new WeakMap,uW=new WeakSet,dW=new WeakMap,fW=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),dW.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),dW.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,sW.has(this.form)?sW.get(this.form).add(this.host):sW.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),cW.has(this.form)||(cW.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),lW.has(this.form)||(lW.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=sW.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),cW.has(this.form)&&(this.form.reportValidity=cW.get(this.form),cW.delete(this.form)),lW.has(this.form)&&(this.form.checkValidity=lW.get(this.form),lW.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&sW.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),dW.set(this.host,[])};handleInteraction=e=>{let t=dW.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?uW.add(e):uW.delete(e),e.requestUpdate()}doAction(e,t){this.form&&mW(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!uW.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},pW=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function mW(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var hW,gW,_W,vW,yW,bW,xW,SW,CW,wW,TW,EW,eG,tG,nG,rG,iG,aG,oG,sG,cG,lG,uG,dG,fG,pG,mG,hG,gG,_G,vG,J,yG,bG,xG,SG,CG,wG,TG,EG,eK,tK,nK,rK,iK,aK,oK,sK,cK,lK,uK,dK,fK,pK,mK,hK,gK,_K,vK,yK,Y=class extends (vG=wB,_G=[oB(`.button`)],gG=[iB()],hG=[iB()],mG=[W()],pG=[W({reflect:!0})],fG=[W({reflect:!0})],dG=[W({reflect:!0})],uG=[W({type:Boolean,reflect:!0})],lG=[W({type:Boolean,reflect:!0})],cG=[W({type:Boolean,reflect:!0})],sG=[W({type:Boolean,reflect:!0})],oG=[W({type:Boolean,reflect:!0})],aG=[W({type:Boolean,reflect:!0})],iG=[W({type:Boolean,reflect:!0})],rG=[W({type:Boolean,reflect:!0})],nG=[W()],tG=[W()],eG=[W()],EW=[W()],TW=[W()],wW=[W()],CW=[W()],SW=[W()],xW=[W({attribute:`formaction`})],bW=[W({attribute:`formenctype`})],yW=[W({attribute:`formmethod`})],vW=[W({attribute:`formnovalidate`,type:Boolean})],_W=[W({attribute:`formtarget`})],gW=[dB(`disabled`,{waitUntilFirstUpdate:!0})],hW=[dB(`loading`,{waitUntilFirstUpdate:!0})],vG){constructor(){super(...arguments),h(J,5,this),_(this,`formControlController`,new fW(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new uV(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new vz(this)),v(this,yG,h(J,8,this)),h(J,11,this),v(this,bG,h(J,12,this,!1)),h(J,15,this),v(this,xG,h(J,16,this,!1)),h(J,19,this),v(this,SG,h(J,20,this,``)),h(J,23,this),v(this,CG,h(J,24,this,``)),h(J,27,this),v(this,wG,h(J,28,this,`default`)),h(J,31,this),v(this,TG,h(J,32,this,`medium`)),h(J,35,this),v(this,EG,h(J,36,this,!1)),h(J,39,this),v(this,eK,h(J,40,this,!1)),h(J,43,this),v(this,tK,h(J,44,this,!1)),h(J,47,this),v(this,nK,h(J,48,this,!1)),h(J,51,this),v(this,rK,h(J,52,this,!1)),h(J,55,this),v(this,iK,h(J,56,this,!1)),h(J,59,this),v(this,aK,h(J,60,this,!1)),h(J,63,this),v(this,oK,h(J,64,this,!1)),h(J,67,this),v(this,sK,h(J,68,this,`button`)),h(J,71,this),v(this,cK,h(J,72,this,``)),h(J,75,this),v(this,lK,h(J,76,this,``)),h(J,79,this),v(this,uK,h(J,80,this,``)),h(J,83,this),v(this,dK,h(J,84,this)),h(J,87,this),v(this,fK,h(J,88,this,`noreferrer noopener`)),h(J,91,this),v(this,pK,h(J,92,this)),h(J,95,this),v(this,mK,h(J,96,this)),h(J,99,this),v(this,hK,h(J,100,this)),h(J,103,this),v(this,gK,h(J,104,this)),h(J,107,this),v(this,_K,h(J,108,this)),h(J,111,this),v(this,vK,h(J,112,this)),h(J,115,this),v(this,yK,h(J,116,this)),h(J,119,this)}get validity(){return this.isButton()?this.button.validity:pW}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),TU(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=Sz(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?rW`a`:rW`button`;return aW`
      <${r}
        part="base"
        class=${eB({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?aW`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?aW`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:aW`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?aW` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?aW`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};J=f(vG),yG=new WeakMap,bG=new WeakMap,xG=new WeakMap,SG=new WeakMap,CG=new WeakMap,wG=new WeakMap,TG=new WeakMap,EG=new WeakMap,eK=new WeakMap,tK=new WeakMap,nK=new WeakMap,rK=new WeakMap,iK=new WeakMap,aK=new WeakMap,oK=new WeakMap,sK=new WeakMap,cK=new WeakMap,lK=new WeakMap,uK=new WeakMap,dK=new WeakMap,fK=new WeakMap,pK=new WeakMap,mK=new WeakMap,hK=new WeakMap,gK=new WeakMap,_K=new WeakMap,vK=new WeakMap,yK=new WeakMap,g(J,4,`button`,_G,Y,yG),g(J,4,`hasFocus`,gG,Y,bG),g(J,4,`invalid`,hG,Y,xG),g(J,4,`title`,mG,Y,SG),g(J,4,`tema`,pG,Y,CG),g(J,4,`variant`,fG,Y,wG),g(J,4,`size`,dG,Y,TG),g(J,4,`caret`,uG,Y,EG),g(J,4,`disabled`,lG,Y,eK),g(J,4,`loading`,cG,Y,tK),g(J,4,`outline`,sG,Y,nK),g(J,4,`pill`,oG,Y,rK),g(J,4,`circle`,aG,Y,iK),g(J,4,`swipe`,iG,Y,aK),g(J,4,`expand`,rG,Y,oK),g(J,4,`type`,nG,Y,sK),g(J,4,`name`,tG,Y,cK),g(J,4,`value`,eG,Y,lK),g(J,4,`href`,EW,Y,uK),g(J,4,`target`,TW,Y,dK),g(J,4,`rel`,wW,Y,fK),g(J,4,`download`,CW,Y,pK),g(J,4,`form`,SW,Y,mK),g(J,4,`formAction`,xW,Y,hK),g(J,4,`formEnctype`,bW,Y,gK),g(J,4,`formMethod`,yW,Y,_K),g(J,4,`formNoValidate`,vW,Y,vK),g(J,4,`formTarget`,_W,Y,yK),g(J,1,`handleDisabledChange`,gW,Y),g(J,1,`handleLoadingChange`,hW,Y),te(J,Y),_(Y,`styles`,[tB,Cz,eW]),_(Y,`dependencies`,{"kk-icon":_H,"kk-spinner":CU}),Y.define(`kk-button`);var bK=me`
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
`,xK=me`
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
`,SK,CK,wK,TK,EK,eq,tq,nq,rq,iq,aq,oq,sq,cq,X,lq,uq,dq,fq,pq,mq,hq,gq,_q,vq,yq,bq,xq,Sq=class extends (cq=wB,sq=[oB(`.icon-button`)],oq=[iB()],aq=[W()],iq=[W()],rq=[W()],nq=[W()],tq=[W()],eq=[W()],EK=[W()],TK=[W()],wK=[W({type:Boolean,reflect:!0})],CK=[W()],SK=[W({reflect:!0})],cq){constructor(){super(...arguments),v(this,lq,h(X,8,this)),h(X,11,this),v(this,uq,h(X,12,this,!1)),h(X,15,this),v(this,dq,h(X,16,this)),h(X,19,this),v(this,fq,h(X,20,this)),h(X,23,this),v(this,pq,h(X,24,this,`outline`)),h(X,27,this),v(this,mq,h(X,28,this)),h(X,31,this),v(this,hq,h(X,32,this)),h(X,35,this),v(this,gq,h(X,36,this)),h(X,39,this),v(this,_q,h(X,40,this)),h(X,43,this),v(this,vq,h(X,44,this,``)),h(X,47,this),v(this,yq,h(X,48,this,!1)),h(X,51,this),v(this,bq,h(X,52,this,`button`)),h(X,55,this),v(this,xq,h(X,56,this)),h(X,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&mW(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?rW`a`:rW`button`;return aW`
      <${t}
        part="base"
        class=${eB({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};X=f(cq),lq=new WeakMap,uq=new WeakMap,dq=new WeakMap,fq=new WeakMap,pq=new WeakMap,mq=new WeakMap,hq=new WeakMap,gq=new WeakMap,_q=new WeakMap,vq=new WeakMap,yq=new WeakMap,bq=new WeakMap,xq=new WeakMap,g(X,4,`button`,sq,Sq,lq),g(X,4,`hasFocus`,oq,Sq,uq),g(X,4,`name`,aq,Sq,dq),g(X,4,`library`,iq,Sq,fq),g(X,4,`variant`,rq,Sq,pq),g(X,4,`src`,nq,Sq,mq),g(X,4,`href`,tq,Sq,hq),g(X,4,`target`,eq,Sq,gq),g(X,4,`download`,EK,Sq,_q),g(X,4,`label`,TK,Sq,vq),g(X,4,`disabled`,wK,Sq,yq),g(X,4,`type`,CK,Sq,bq),g(X,4,`form`,SK,Sq,xq),te(X,Sq),_(Sq,`styles`,[tB,xK]),_(Sq,`dependencies`,{"kk-icon":_H});var Cq,wq,Tq,Eq,eJ,tJ,nJ,Z,rJ,iJ,aJ,oJ,sJ,cJ=class extends (nJ=wB,tJ=[oB(`.dialog`)],eJ=[W({type:Boolean,reflect:!0})],Eq=[W({reflect:!0})],Tq=[W({attribute:`no-header`,type:Boolean,reflect:!0})],wq=[W({attribute:`has-form`,type:Boolean,reflect:!0})],Cq=[dB(`open`,{waitUntilFirstUpdate:!0})],nJ){constructor(){super(...arguments),h(Z,5,this),_(this,`hasSlotController`,new uV(this,`footer`)),_(this,`localize`,new vz(this)),v(this,rJ,h(Z,8,this)),h(Z,11,this),v(this,iJ,h(Z,12,this,!1)),h(Z,15,this),v(this,aJ,h(Z,16,this,``)),h(Z,19,this),v(this,oJ,h(Z,20,this,!1)),h(Z,23,this),v(this,sJ,h(Z,24,this,!1)),h(Z,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return b`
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
    `}};Z=f(nJ),rJ=new WeakMap,iJ=new WeakMap,aJ=new WeakMap,oJ=new WeakMap,sJ=new WeakMap,g(Z,4,`dialog`,tJ,cJ,rJ),g(Z,4,`open`,eJ,cJ,iJ),g(Z,4,`label`,Eq,cJ,aJ),g(Z,4,`noHeader`,Tq,cJ,oJ),g(Z,4,`hasForm`,wq,cJ,sJ),g(Z,1,`handleOpenChange`,Cq,cJ),te(Z,cJ),_(cJ,`styles`,[tB,bK]),_(cJ,`dependencies`,{"kk-icon-button":Sq}),cJ.define(`kk-dialog`),_H.define(`kk-icon`),Sq.define(`kk-icon-button`);var lJ=me`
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
`;(class extends wB{static styles=[tB,lJ];static dependencies={"kk-icon":_H};localize=new vz(this);render(){return b`
      <div
        part="base"
        class=${eB({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),CU.define(`kk-spinner`);var uJ=me`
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
`,dJ=Tz(class extends Ez{constructor(e){if(super(e),e.type!==wz.PROPERTY&&e.type!==wz.ATTRIBUTE&&e.type!==wz.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!pV(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Et||t===x)return t;let n=e.element,r=e.name;if(e.type===wz.PROPERTY){if(t===n[r])return Et}else if(e.type===wz.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return Et}else if(e.type===wz.ATTRIBUTE&&n.getAttribute(r)===t+``)return Et;return hV(e),t}}),fJ=me`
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
`,pJ,mJ,hJ,gJ,_J,vJ,yJ,bJ,xJ,SJ,CJ,wJ,TJ,EJ,eY,Q,tY,nY,rY,iY,aY,oY,sY,cY,lY,uY,dY,fY=class extends (eY=wB,EJ=[oB(`input[type="checkbox"]`)],TJ=[iB()],wJ=[W()],CJ=[W()],SJ=[W()],xJ=[W({reflect:!0})],bJ=[W({type:Boolean,reflect:!0})],yJ=[W({type:Boolean,reflect:!0})],vJ=[cB(`checked`)],_J=[W({reflect:!0,converter:oW})],gJ=[W({type:Boolean,reflect:!0})],hJ=[W({attribute:`help-text`})],mJ=[dB([`checked`,`value`],{waitUntilFirstUpdate:!0})],pJ=[dB(`disabled`,{waitUntilFirstUpdate:!0})],eY){constructor(){super(...arguments),h(Q,5,this),_(this,`validade`,new EU(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new uV(this,`help-text`)),v(this,tY,h(Q,8,this)),h(Q,11,this),v(this,nY,h(Q,12,this,!1)),h(Q,15,this),v(this,rY,h(Q,16,this,``)),h(Q,19,this),v(this,iY,h(Q,20,this,``)),h(Q,23,this),v(this,aY,h(Q,24,this)),h(Q,27,this),v(this,oY,h(Q,28,this,`medium`)),h(Q,31,this),v(this,sY,h(Q,32,this,!1)),h(Q,35,this),v(this,cY,h(Q,36,this,!1)),h(Q,39,this),_(this,`defaultChecked`,h(Q,52,this,!1)),h(Q,55,this),v(this,lY,h(Q,40,this,``)),h(Q,43,this),v(this,uY,h(Q,44,this,!1)),h(Q,47,this),v(this,dY,h(Q,48,this,``)),h(Q,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return b`
      <div
        class=${eB({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${eB({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${E(this.value)}
            .checked=${dJ(this.checked)}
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
    `}};Q=f(eY),tY=new WeakMap,nY=new WeakMap,rY=new WeakMap,iY=new WeakMap,aY=new WeakMap,oY=new WeakMap,sY=new WeakMap,cY=new WeakMap,lY=new WeakMap,uY=new WeakMap,dY=new WeakMap,g(Q,4,`input`,EJ,fY,tY),g(Q,4,`hasFocus`,TJ,fY,nY),g(Q,4,`title`,wJ,fY,rY),g(Q,4,`name`,CJ,fY,iY),g(Q,4,`value`,SJ,fY,aY),g(Q,4,`size`,xJ,fY,oY),g(Q,4,`disabled`,bJ,fY,sY),g(Q,4,`checked`,yJ,fY,cY),g(Q,4,`form`,_J,fY,lY),g(Q,4,`required`,gJ,fY,uY),g(Q,4,`helpText`,hJ,fY,dY),g(Q,1,`handleStateChange`,mJ,fY),g(Q,1,`handleDisabledChange`,pJ,fY),g(Q,5,`defaultChecked`,vJ,fY),te(Q,fY),_(fY,`styles`,[tB,fJ,uJ]),_(fY,`formAssociated`,!0),fY.define(`kk-switch`);async function pY(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{hn(n(a,i,o),i)};return o(),i.ask(t)}function mY(e,t){return pY(t.titulo,!1,n=>b`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}var hY=`instalar-ios`,gY=`instalar`;function _Y(e,t){return e===gY?(tr(),!0):e===hY&&(pY(t.instalarIos,void 0,e=>b`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}var vY=e=>({type:`paragraph`,parts:[{text:e}]}),yY=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),$=e=>({type:`heading`,text:e}),bY=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),xY=`Última atualização: dezembro de 2026`,SY=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:xY,blocks:[$(`1. Aceitação dos termos`),vY(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),$(`2. O que é o aplicativo`),vY(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),$(`3. As partidas`),vY(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),$(`4. Uso permitido`),vY(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),bY(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),$(`5. Limitação de responsabilidade`),yY(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),$(`6. Alterações nos termos`),vY(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),$(`7. Lei aplicável`),vY(`Estes termos seguem a legislação brasileira.`),$(`8. Contato`),vY(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:xY,blocks:[$(`1. Nada sai do aparelho`),yY(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),$(`2. O que fica guardado`),vY(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),bY(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),vY(`Nenhum desses dados diz quem você é, e nenhum é enviado a lugar algum.`),$(`3. Conexão com a internet`),vY(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),$(`4. Como apagar`),vY(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),$(`5. Lei Geral de Proteção de Dados`),vY(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),$(`6. Alterações nesta política`),vY(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:xY,blocks:[vY(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),$(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},vY(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),$(`2. Ícones e fontes`),yY(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[yY(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),$(`1. Uso permitido`),yY(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),$(`2. Restrições`),vY(`Sem autorização por escrito do titular, não é permitido:`),bY(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),$(`3. Materiais de terceiros`),vY(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),$(`4. Isenção de garantias`),yY(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],CY=new Map(SY.map(e=>[e.id,e])),wY={projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-24T20:51:48.763Z`},admin:{versao:`2.0.30`,build:`2026-12-24T20:51:48.763Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.52`,build:`2026-12-19T19:24:02.687Z`},dev:{versao:`2.0.60`,build:`2026-12-24T16:43:21.618Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.19`,build:`2026-12-24T19:18:07.028Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.17`,build:`2026-12-19T21:02:46.447Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.30`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.60`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.19`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.17`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.52`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:91,linhas:27119,testes:13},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:120,linhas:16612,testes:20},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13251,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:171,linhas:52795,testes:77}},atividade:{loja:[0,0,0,0,58,81,67,85,12,14,19,1],admin:[25,17,19,14,16,12,11,20,18,25,16,5],note:[45,32,9,4,6,8,3,27,19,16,17,1],org:[64,16,3,2,5,9,3,34,17,17,20,1],corretor:[0,0,0,0,0,0,12,33,17,15,22,1],gota:[0,0,0,0,0,0,0,0,14,32,16,1],vendas:[0,0,0,0,14,8,8,16,7,13,9,1],jogos:[0,0,0,0,0,0,0,0,0,33,12,3],habits:[0,0,0,0,0,0,0,0,0,0,5,1],dev:[21,11,22,25,34,11,35,30,17,30,32,19],ui:[36,14,7,5,8,23,10,36,25,14,26,1],bioma:[56,14,24,18,33,26,45,64,37,66,42,11]}}.projetos.jogos?.versao??``,TY=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function EY(){if(!await mY(T.acoes,{titulo:T.sobre.apagarTitulo,texto:T.sobre.apagarTexto,rotuloConfirmar:T.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!TY.has(t)&&localStorage.removeItem(t);hc(T.sobre.apagado),xn()}function eX(){return[{icon:`puzzle`,color:`#1458a8`,title:T.sobre.recRaciocinio,text:T.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:T.sobre.recPecas,text:T.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:T.sobre.recReflexo,text:T.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:T.sobre.recPartida,text:T.sobre.recPartidaTexto}]}function tX(e){let{kind:t,id:n}=e.detail;t===`action`&&_Y(n,{...T.instalacao,fechar:T.acoes.fechar})||(t===`document`?y(`sobre/${n}`):t===`notice`?y(`ajustes`):n===`apagar`&&EY())}function nX(){var e;let t=[...(e=T.instalacao,[...er()?[{id:hY,icon:`brand-apple`,label:e.instalarIos}]:[],...wn===null?[]:[{id:gY,icon:`download`,label:e.instalar}]]),{id:`apagar`,icon:`trash`,label:T.sobre.apagarPartidas,danger:!0}];return S`<kk-about
    name=${T.app.nome}
    version=${wY}
    tagline=${T.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${T.sobre.email}
    features-label=${T.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:T.sobre.seloOffline},{icon:`ad-off`,label:T.sobre.seloSemAnuncio},{icon:`eye-off`,label:T.sobre.seloSemRastreio},{icon:`accessible`,label:T.sobre.seloAcessivel}]}
    .features=${eX()}
    .notices=${[{icon:`shield-lock`,title:T.sobre.privacidadeTitulo,text:T.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:T.sobre.acessibilidadeTitulo,text:T.sobre.acessibilidadeTexto}]}
    .actions=${t}
    .documents=${SY}
    @kk-about-select=${tX}
  ></kk-about>`}function rX(e){let t=e===void 0?void 0:function(e){return CY.get(e)}(e);return t===void 0?{cabecalho:{titulo:T.modulos.sobre,voltarPara:`home`},conteudo:nX()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:function(e){return S`<kk-about .document=${e} .documents=${SY} @kk-about-select=${tX}></kk-about>`}(t)}}r(`./ui`);var iX=document.querySelector(`#app`),aX={modulo:`home`,args:[],query:new URLSearchParams},oX=()=>EI.find(e=>e.id===aX.modulo);function sX(){switch(aX.modulo){case`home`:return{cabecalho:{titulo:T.app.nome},conteudo:iL()};case`sobre`:return rX(aX.args[0]);case`ajustes`:return{cabecalho:{titulo:T.modulos.ajustes,voltarPara:`home`},conteudo:gc()};default:return{cabecalho:{titulo:T.erro.naoEncontrado,voltarPara:`home`},conteudo:Sn()}}}function cX(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function lX(){if(iX===null)return;let t=oX();if(document.documentElement.dataset.modulo=t===void 0?aX.modulo:`jogo`,t!==void 0){document.title=`${t.nome} — ${e.displayName}`,ca(S`${Ca(`${aX.modulo}/${aX.args[0]??``}`,t.tela(aX.args[0],dX))}`,iX);return}let{cabecalho:n,conteudo:r}=sX();document.title=aX.modulo===`home`?e.displayName:`${n.titulo} — ${e.displayName}`,ca(S`${Ca(aX.modulo,eL(n,r,dX))}`,iX),cX()}var uX=!1;function dX(){uX||(uX=!0,requestAnimationFrame(()=>{uX=!1,lX()}))}function fX(){rc(tc,ac),iX!==null&&(iX.removeAttribute(`aria-busy`),function(e){bn=e}(lX),Cn(e=>{aX=e;for(let e of EI)e.esquecer();lX(),cX()}),document.addEventListener(`keydown`,e=>{aX.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&oX()?.tecla?.(e.key,dX)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>oX()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||aX.args[0]!==`jogar`||oX()?.bater?.()&&dX()},1e3),function(e){return Tn.add(e),()=>Tn.delete(e)}(dX),function(){let e=_c({onNeedRefresh(){mc(T.atualizacao,()=>{e(!0)})}})}(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&y(`home`);try{fX()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{aL as n,oL as t};