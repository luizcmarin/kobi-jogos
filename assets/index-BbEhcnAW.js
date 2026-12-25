(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={name:`jogos`,displayName:`Kobi Jogos`,apiEndpoint:``,themeColor:`#b3201f`,targets:[`pwa`],features:{kobijong:!0,sudoku:!0,bicharada:!0,blocos:!0,fliperama:!0,toupeiras:!0,cobrinha:!0,memoria:!0,minas:!0,frutas:!0,cacapalavras:!0,tintas:!0,caixas:!0,feira:!0,paciencia:!0,damas:!0,ladrilhos:!0,barquinhos:!0,domino:!0,bolhas:!0,escondido:!0,palpite:!0,mancala:!0,minigolfe:!0,telhado:!0,sobre:!0}},t=Symbol.for(`kobi.basePath`),n=globalThis;function r(e){n[t]=e}function i(e=``){if(!n[t]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));r(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(n[t]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var a=Object.create,o=Object.defineProperty,s=Object.getOwnPropertyDescriptor,c=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),l=e=>{throw TypeError(e)},u=(e,t,n)=>t in e?o(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,d=(e,t)=>o(e,`name`,{value:t,configurable:!0}),f=e=>[,,,a(e?.[c(`metadata`)]??null)],p=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],m=e=>e!==void 0&&typeof e!=`function`?l(`Function expected`):e,ee=(e,t,n,r,i)=>({kind:p[e],name:t,metadata:r,addInitializer:e=>n._?l(`Already initialized`):i.push(m(e||null))}),te=(e,t)=>u(t,c(`metadata`),e[3]),h=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},g=(e,t,n,r,i,a)=>{var c,u,f,h,g,_=t&7,ne=!!(t&8),v=!!(t&16),se=_>3?e.length+1:_?ne?1:2:0,y=p[_+5],ce=_>3&&(e[se-1]=[]),le=e[se]||(e[se]=[]),ue=_&&(!v&&!ne&&(i=i.prototype),_<5&&(_>3||!v)&&s(_<4?i:{get[n](){return ie(this,a)},set[n](e){return ae(this,a,e)}},n));_?v&&_<4&&d(a,(_>2?`set `:_>1?`get `:``)+n):d(i,n);for(var de=r.length-1;de>=0;de--)h=ee(_,n,f={},e[3],le),_&&(h.static=ne,h.private=v,g=h.access={has:v?e=>re(i,e):e=>n in e},_^3&&(g.get=v?e=>(_^1?ie:oe)(e,i,_^4?a:ue.get):e=>e[n]),_>2&&(g.set=v?(e,t)=>ae(e,i,t,_^4?a:ue.set):(e,t)=>e[n]=t)),u=(0,r[de])(_?_<4?v?a:ue[y]:_>4?void 0:{get:ue.get,set:ue.set}:i,h),f._=1,_^4||u===void 0?m(u)&&(_>4?ce.unshift(u):_?v?a=u:ue[y]=u:i=u):typeof u!=`object`||!u?l(`Object expected`):(m(c=u.get)&&(ue.get=c),m(c=u.set)&&(ue.set=c),m(c=u.init)&&ce.unshift(c));return _||te(e,i),ue&&o(i,n,ue),v?_^4?a:ue:i},_=(e,t,n)=>u(e,typeof t==`symbol`?t:t+``,n),ne=(e,t,n)=>t.has(e)||l(`Cannot `+n),re=(e,t)=>Object(t)===t?e.has(t):l(`Cannot use the "in" operator on this value`),ie=(e,t,n)=>(ne(e,t,`read from private field`),n?n.call(e):t.get(e)),v=(e,t,n)=>t.has(e)?l(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ae=(e,t,n,r)=>(ne(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),oe=(e,t,n)=>(ne(e,t,`access private method`),n);function se(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function y(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}var ce=globalThis,le=ce.ShadowRoot&&(ce.ShadyCSS===void 0||ce.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ue=Symbol(),de=new WeakMap,fe=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ue)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(le&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=de.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&de.set(t,e))}return e}toString(){return this.cssText}},pe=e=>new fe(typeof e==`string`?e:e+``,void 0,ue),me=(e,...t)=>new fe(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,ue),he=(e,t)=>{if(le)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ce.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ge=le?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return pe(t)})(e):e,{is:_e,defineProperty:ve,getOwnPropertyDescriptor:ye,getOwnPropertyNames:be,getOwnPropertySymbols:xe,getPrototypeOf:Se}=Object,Ce=globalThis,we=Ce.trustedTypes,Te=we?we.emptyScript:``,Ee=Ce.reactiveElementPolyfillSupport,et=(e,t)=>e,tt={toAttribute(e,t){switch(t){case Boolean:e=e?Te:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},nt=(e,t)=>!_e(e,t),rt={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:nt};Symbol.metadata??=Symbol(`metadata`),Ce.litPropertyMetadata??=new WeakMap;var it=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=rt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ve(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ye(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??rt}static _$Ei(){if(this.hasOwnProperty(et(`elementProperties`)))return;let e=Se(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(et(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(et(`properties`))){let e=this.properties,t=[...be(e),...xe(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ge(e))}else e!==void 0&&t.push(ge(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return he(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?tt:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?tt:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??nt)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};it.elementStyles=[],it.shadowRootOptions={mode:`open`},it[et(`elementProperties`)]=new Map,it[et(`finalized`)]=new Map,Ee?.({ReactiveElement:it}),(Ce.reactiveElementVersions??=[]).push(`2.1.2`);var at=globalThis,ot=e=>e,st=at.trustedTypes,ct=st?st.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,lt=`$lit$`,ut=`lit$${Math.random().toFixed(9).slice(2)}$`,dt=`?`+ut,ft=`<${dt}>`,pt=document,mt=()=>pt.createComment(``),ht=e=>e===null||typeof e!=`object`&&typeof e!=`function`,gt=Array.isArray,_t=e=>gt(e)||typeof e?.[Symbol.iterator]==`function`,vt=`[ 	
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
  `}var oo=function(e){let t=()=>to(e,ro);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>no(e),mudarAcessibilidade:n=>{let r={...t(),...n};return function(e,t){no(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}(e,r),r},vibrar:e=>{!io()||!t().vibrar||navigator.vibrate(e)}}}(`jogos_acessibilidade`),{vibrar:so}=oo,co=[`pt-BR`,`en`,`es-ES`];function lo(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function uo(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=co.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=lo(e);return co.find(e=>e.split(`-`)[0]===r)??`en`}var fo=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),po=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var mo=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,ho={pt:e=>e.i===0||e.i===1?`one`:mo(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:mo(e)?`many`:`other`};function go(e,t,n){let r=ho[lo(e).lingua]??ho[lo(uo(e)).lingua];return r===void 0?`other`:r(function(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}(t,n))}var _o=`pt-BR`;function vo(e){_o=e}function yo(e,t){return e===0?t.zero??t.other:t[go(_o,e)]??t.other}var bo={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>yo(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${yo(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${yo(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function xo(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function So(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${xo(t)}T${n}:${r}`}function Co(e=new Date){return xo(e).slice(0,7)}function wo(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return xo(new Date(n,r-1,i+t))}function To(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var Eo=1;function es(e,t){let n=xo(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return wo(e,-((To(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>wo(n,t))}(n,Eo);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Co(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var ts={decimal:`,`,milhar:`.`};function ns(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function rs(e){return function(e,t,n){return ns(e,t,n,ts)}(e,0,3)}var is=[`B`,`KB`,`MB`,`GB`,`TB`];function as(e,t=ts){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),is.length-1),r=n===0?0:1;return`${ns(e/1024**n,r,r,t)} ${is[n]}`}var os=`\xA0`,ss=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,cs=(e,t)=>`${e}:${t}`,ls=e=>e%12||12,us=(e,t)=>(n,r)=>`${ls(n)}:${r}${os}${n<12?e:t}`,ds=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,fs={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ss,entreDataEHora:`, `,hora12:us(`AM`,`PM`),hora24:ss,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ds(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:function(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:us(`AM`,`PM`),entreDataEHora:`, `,hora12:us(`AM`,`PM`),hora24:ss,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ds(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${os}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${os}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:cs,entreDataEHora:`, `,hora12:us(`a.${os}m.`,`p.${os}m.`),hora24:cs,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ds(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function ps(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function ms(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var hs=e=>e===void 0||e===0||Number.isNaN(e),gs=e=>(To(e)+6)%7,_s=class{c;constructor(e){this.c=e}decimal(e,t,n){return ns(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return ns(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return as(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=ns(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(gs(e)+1)}inicialDe(e){return this.inicial(gs(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=ms(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return hs(e)?``:this.dataDeISO(xo(e))}diaMes(e){if(e===void 0||e===``)return``;let t=ms(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(hs(e))return``;let t=So(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=ps(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=ps(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=ps(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return hs(e)?``:this.comMes(xo(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=ps(e),[a,o,s]=ps(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(xo(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=es(`semana`,t);return this.faixa(e,n)}let[n,r]=ps(xo(t));return e===`mes`?this.mesEAno(n,r):String(n)}},vs=new Map;function ys(e){let t=uo(e),n=vs.get(t);return n===void 0&&(n=new _s(fs[t]),vs.set(t,n)),n}ys(`pt-BR`);var bs=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;(()=>{let e=new Map;return bs.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,bs.split(`|`).indexOf(`|`)),e})(),(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();var xs=`modulepreload`,Ss=function(e,t){return new URL(e,t).href},Cs={},ws={},Ts=function(e){return e.pathname.endsWith(`.css`)},Es=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ec=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=Ss(e,n);let t=i(e),r=Ts(t);return Es(Cs,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?ws[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:xs,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete ws[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(ws[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tc=`pt-BR`;function nc(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function rc(e,t){(function(e){vo(e),function(e){ys(e)}(e)})(e),document.documentElement.dir=function(e){let{lingua:t,escrita:n}=lo(e);return n===``?fo.has(t)?`rtl`:`ltr`:po.has(n)?`rtl`:`ltr`}(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var ic={app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`,chamada:`Vamos jogar?`,resumo:`Tudo da casa: sem conta, sem anúncio e sem internet.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (o Gato no Telhado, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama), o Frutas, os Ladrilhos, o Empurra-caixa e a Feira pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, os Ladrilhos, o Desenho Escondido, o Campo Minado, o Frutas, os Barquinhos, o Palpite, o Caça-palavras, as Tintas, o Empurra-caixa e a Feira`,recPecas:`Cartas e peças`,recPecasTexto:`O Dominó, a Paciência, as Damas, a Mancala, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`O Gato no Telhado, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}},ac=`jogos_idioma`,T=function(e,t){return nc(e,t)}(bo,ic);(function(e){vn=e})(()=>T);var oc=`#ffffff`,sc=`#0f1115`,{temaAtual:cc,aplicarTema:lc,alternarTema:uc}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?sc:oc);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`jogos_tema`),dc={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function fc(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,dc[e]),n.append(r,...t),document.body.append(n),n}function pc(e,t=`success`,n){let r=fc(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function mc(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),fc(`primary`,n,` ${e.texto} `,r).toast()}function hc(e,t=`success`){pc(e,t,so)}function gc(){return ao({acessibilidade:oo,tema:{temaAtual:cc,aplicarTema:lc},notificar:hc,frases:T.acessibilidade})}function _c(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await ec(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var E=e=>e??x;function vc(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}var yc=[{nome:`vermelho`,cor:`#f2503f`,sombra:`#a82a1d`},{nome:`verde`,cor:`#35b36a`,sombra:`#1d7a43`},{nome:`roxo`,cor:`#8a55dd`,sombra:`#5b2fa3`},{nome:`rosa`,cor:`#ff86b5`,sombra:`#c24a7c`},{nome:`laranja`,cor:`#ff9630`,sombra:`#b95f0a`},{nome:`branco`,cor:`#fdf6e6`,sombra:`#c2ae86`}],bc={nome:`amarelo`,cor:`#ffd22e`,sombra:`#b98500`};function xc(e,{cor:t,sombra:n}){let r=`M${-e+7} -15 H${e-20} Q${e-6} -13 ${e-2} 0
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
    <circle r="3.2" fill="#c9953a"></circle>${fl(e,-24.5)}${fl(t,24.5)}`,ml={k:`#2b2140`,w:`#ffffff`,r:`#ef3e36`,o:`#ff9a1f`,y:`#ffd02e`,g:`#3dbb6c`,d:`#1d7a43`,b:`#2f7de1`,c:`#5ecdf2`,p:`#ff86b5`,v:`#8a55dd`,n:`#8f5226`,t:`#f2c791`,s:`#a9b6cf`},D=(e,t)=>({nome:e,linhas:t.trim().split(/\s+/)}),hl=[D(`um coração`,`.rr..rr.
     rwrrrrrr
     rwrrrrrr
     rrrrrrrr
     rrrrrrrr
     .rrrrrr.
     ..rrrr..
     ...rr...`),D(`um gato`,`oo....oo
     oo....oo
     oooooooo
     okooooko
     oooooooo
     owwppwwo
     oowkkwoo
     ..oooo..`),D(`um peixe`,`...oo...
     ..oooo.y
     .oyooyyy
     okooyoyy
     ooooyoyy
     .oyooyyy
     ..oooo.y
     ...oo...`),D(`uma casa`,`...rr.n.
     ..rrrrn.
     .rrrrrr.
     rrrrrrrr
     .yyyyyy.
     .ybbyny.
     .ybbyny.
     .yyyyny.`),D(`um barco a vela`,`...n....
     ..rnw...
     .rrnww..
     rrrnwww.
     ...n....
     vvvvvvvv
     .vvvvvv.
     cccccccc`),D(`um cogumelo`,`..rrrr..
     .rwrrrr.
     rrrrrwwr
     rwwrrwwr
     rwwrrrrr
     ..tttt..
     ..tttt..
     .ggttgg.`),D(`uma flor`,`..pppp..
     .pppppp.
     .ppyypp.
     .ppyypp.
     ..pppp..
     g..gg..g
     ggggggg.
     ...gg...`),D(`uma árvore`,`..gggg..
     .ggrggg.
     gggggggg
     grgggrgg
     .gggggg.
     ...nn...
     ...nn...
     ..nnnn..`),D(`uma xícara`,`..s..s..
     ...s..s.
     bbbbbb..
     bwbbbbbb
     bwbbbb.b
     bbbbbbbb
     .bbbb...
     ssssss..`),D(`um sorvete`,`..pppp..
     .pwpppp.
     .pppppp.
     vvvvvvvv
     .tntntt.
     ..tntn..
     ..ntnt..
     ...tn...`),D(`um pato`,`..yyy...
     .yyky...
     ooyyy...
     ..yyy..y
     .yyyyyyy
     .yyoooyy
     .yyyyyy.
     ..yyyy..`),D(`um foguete`,`...rr...
     ..rrrr..
     ..sccs..
     ..sccs..
     ..ssss..
     .rssssr.
     rrssssrr
     rr.oo.rr`),D(`uma borboleta`,`vv......vv
     vvvk..kvvv
     vpvvkkvvpv
     vppvkkvppv
     vvvvkkvvvv
     .vvvkkvvv.
     ..oooooo..
     .oyokkoyo.
     .ooo..ooo.
     ..o....o..`),D(`uma coruja`,`nn......nn
     nnnnnnnnnn
     nnnnnnnnnn
     nwwwnnwwwn
     nwkwnnwkwn
     nwwwyywwwn
     nnnnyynnnn
     nttttttttn
     .nttttttn.
     ..oo..oo..`),D(`um carro`,`..........
     ...rrrr...
     ..rccrccr.
     .rcccrcccr
     rrrrrrrrrr
     yrrrrrrrrr
     rrkkrrkkrr
     .kwwk.kwwk
     .kwwk.kwwk
     ..kk...kk.`),D(`uma maçã`,`.....n.gg.
     ....n.ggg.
     .rrrnrrr..
     rrrrrrrrrr
     rwrrrrrrrr
     rwrrrrrrrr
     rwrrrrrrrr
     .rrrrrrrr.
     .rrrrrrrr.
     ..rrr.rr..`),D(`um abacaxi`,`..g.gg.g..
     .gg.gg.gg.
     ..gggggg..
     ...gggg...
     ..yyoyyo..
     .yoyyoyyo.
     .oyyoyyoy.
     .yyoyyoyy.
     .yoyyoyyo.
     ..yyoyyo..`),D(`um pinguim`,`...kkkk...
     ..kkkkkk..
     ..kwkkwk..
     ..wwoowww.
     .kkwwwwkk.
     kkwwwwwwkk
     k.wwwwww.k
     ..wwwwww..
     ..kwwwwk..
     .ooo..ooo.`),D(`um coelho`,`..ss..ss..
     .sps..sps.
     .sps..sps.
     .sps..sps.
     .ssssssss.
     ssksssskss
     ssssppssss
     swwwwwwwws
     .sswwwwss.
     ..ssssss..`),D(`uma baleia`,`..cc.cc...
     .c..c..c..
     ....c.....
     ..bbbbb..b
     .bbbbbbb.b
     bbkbbbbbbb
     bbbbbbbbbb
     bbbbbbbbb.
     wwwwwwbb..
     .wwwwww...`),D(`um cacto`,`....pp....
     ...gggg...
     g..gggg...
     g..ggdg..g
     gg.gggg..g
     ggggdgg.gg
     .ggggggggg
     ...gdggg..
     ..rrrrrr..
     ...rrrr...`),D(`um bule`,`....yy....
     ...rrrr...
     .rrrrrrr..
     rrwrrrrrrr
     r.rwrrrr.r
     rrrrrrrr.r
     .rrrrrrrrr
     ..rrrrrr..
     ..rrrrrr..
     .rrrrrrrr.`),D(`um guarda-chuva`,`....rr....
     ..rryyrr..
     rrryyyyrrr
     rrryyyyrrr
     rrryyyyrrr
     r...yy...r
     ....nn....
     ....nn....
     .n..nn....
     .nnnn.....`),D(`uma joaninha`,`..k....k..
     ...kkkk...
     ..kwkkwk..
     .rrrkkrrr.
     rrkrkkrkrr
     rrrrkkrrrr
     rkkrkkrkkr
     rkkrkkrkkr
     .rrrkkrrr.
     ..rrkkrr..`),D(`um elefante`,`............
     ...ssssss...
     ..ssssssssss
     .sskssppssss
     ssssspppssss
     ssssspppssss
     ss.sssssssss
     ss..sssssss.
     ss..sss.sss.
     .ss.sss.sss.
     ..s.sss.sss.
     ....www.www.`),D(`um dinossauro`,`.......ggggg
     .......gkggg
     .......ggggg
     .......gggrr
     g.....gggg..
     gg...ggggggg
     ggg.ggyyg.g.
     .ggggyyyg...
     ..gggyyyg...
     ...ggggg....
     ...gg.gg....
     ...ggg.gg...`),D(`um castelo`,`.rr..rr..rr.
     .r...r...r..
     .s...s...s..
     sss.sss.sss.
     sss.sss.sss.
     sssssssssss.
     sskssksskss.
     sssssssssss.
     ssssnnnssss.
     ssssnnnssss.
     ssssnnnssss.
     gggggggggggg`),D(`um caranguejo`,`rr........rr
     r.rr....rr.r
     rrr......rrr
     .rr.k..k.rr.
     ..r.r..r.r..
     ..rrrrrrrr..
     .rrrrrrrrrr.
     rrrkrrrrkrrr
     .rrrrkkrrrr.
     r.rrrrrrrr.r
     .r.r....r.r.
     r..r....r..r`),D(`um trem`,`............
     .sss..kkkkkk
     ss....kccckk
     .ss...kccck.
     .kk...kccck.
     .kk.yykrrrr.
     rrrrrrrrrrr.
     rrrrrrrrrrr.
     yrrrrrrrrrr.
     rkkkrkkkrkkk
     .kwk.kwk.kwk
     .kkk.kkk.kkk`),D(`um balão`,`...rryyrr...
     ..rrryyrrr..
     .rrryyyyrrr.
     .rrryyyyrrr.
     .rrryyyyrrr.
     .rrryyyyrrr.
     ..rryyyyrr..
     ...rryyrr...
     ....n..n....
     ....n..n....
     ....nnnn....
     ....nnnn....`),D(`um robô`,`.....rr.....
     .....ss.....
     ..ssssssss..
     .sscccccccs.
     rssckccckcsr
     rsscccccccsr
     .ssccrrrccs.
     ..ssssssss..
     ....yyyy....
     .bbbbbbbbbb.
     .b.bbyybb.b.
     .s.bbbbbb.s.`),D(`uma tartaruga`,`....dddd....
     ..ddgddgdd..
     .ddggddggdd.
     .dgddggddgd.
     ddgddggddgdg
     dddggddggddg
     .ddddddddggg
     yyyyyyyyyggk
     .ggg...ggggg
     .ggg...ggg..
     .gg....gg...
     ............`),D(`uma girafa`,`...o.o......
     ..yyyy......
     .yykyyn.....
     yyyyyy......
     .oo.yyn.....
     ....yyy.....
     ....nyyn....
     ....yyyyyyy.
     ....ynyynyyn
     ....yyynyy.n
     ....yy..yy..
     ....nn..nn..`),D(`um farol`,`....rrrr....
     ...rrrrrr...
     yyykyykyyyyy
     yyykyykyyyyy
     ...kkkkkk...
     ....wwww....
     ....rrrr....
     ....wwww....
     ...rrrrrr...
     ...wwwwww...
     .nnnnnnnnnn.
     cccccccccccc`),D(`uma abelha`,`...cc..cc...
     ..cwwccwwc..
     ..cwwccwwc..
     ...cccccc...
     ..yykkyykk..
     .yyykkyykkk.
     kykykkyykkyk
     .yyykkyykkk.
     .yyykkyykkk.
     ..yykkyykk..
     ...k.kk.k...
     ..k..k..k...`),D(`um cachorro`,`............
     .nn......nn.
     nnnttttttnnn
     nnttttttttnn
     nntkttttktnn
     nnttttttttnn
     .nttkkkkttn.
     ..ttkkkktt..
     ..tttkkttt..
     ...tkrrkt...
     ...ttrrtt...
     ....tttt....`)],gl=[{nome:`tomate`,forma:C`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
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
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],_l=C`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,vl=C`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`;function yl(e){if(e.forca===`sacola`)return vl;let t=gl[e.tipo]?.forma??C``;return e.forca===`caixote`?C`${_l}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}var bl=2.4,xl={x:50,y:50,raio:47},Sl={x:89.5,y:52},Cl={x:93.6,y:146},wl=46,Tl={y:140,comprimento:15.6,raio:1.9},El=.5,eu=-.52,tu=.014,nu=[[32,50],[58,50],[45,71]],ru=6.5,iu=[[34,28],[46,28],[58,28]],au=[69,78,87],ou=[10,50],su={x:80.5,y:64,meia:6},cu=([e,t])=>[92-e,t],lu=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],uu=[...lu,...lu.map(e=>({...e,de:cu(e.de),ate:cu(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[Sl.x,Sl.y],ate:[Sl.x,170],raio:.5},{de:[Sl.x,Sl.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],du={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},fu={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},pu=2,mu=13e-5,hu=.27,gu=.45,_u=.3,vu=.15,yu=.14,bu=.025,xu=900,Su=.18,Cu=9e3,wu=12e3,Tu=800,Eu=700,ed=5,td=2500,nd=()=>({angulo:El,giro:0,apertada:!1}),rd=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:du[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:nd(),direita:nd()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),id=e=>e.restam<=0,ad=e=>{let t=du[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},od=e=>e.puxada===null?0:Math.min(1,e.puxada/xu);function sd(e,t){let{angulo:n}=e.palhetas[t],r=26.8,i=[r,Tl.y],a=[r+Tl.comprimento*Math.cos(n),Tl.y+Tl.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:i,ponta:a}:{eixo:cu(i),ponta:cu(a)}}function cd(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||id(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}var ld=(e,t)=>{e.bolas.push({...Cl,vx:0,vy:-t,quieta:0,noCatavento:!1})};function ud(e){return!e.pronta||e.puxada===null||id(e)?!1:(ld(e,Su+.04500000000000001*od(e)),e.pronta=!1,e.puxada=null,e.salva=Cu,!0)}var dd=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function fd(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function pd(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=bl+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function md(e,t,n){if(t.y<xl.y){let e=xl.x-t.x,n=xl.y-t.y,r=Math.hypot(e,n),i=r-(xl.raio-bl);i>0&&fd(t,e/r,n/r,i,gu);return}if(t.x>94.6&&fd(t,-1,0,t.x-94.6,gu),t.x>=5.4)return;let r=fd(t,1,0,5.4-t.x,gu),i=au.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<bu||(dd(e,fu.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function hd(e,t){for(let n of uu){let r=pd(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=fd(t,r.nx,r.ny,r.fundo,gu);!n.elastico||i<bu||(t.vx+=r.nx*yu,t.vy+=r.ny*yu,e.elasticos[t.x<wl?`esquerda`:`direita`]=180,dd(e,fu.elastico))}for(let[n,[r,i]]of nu.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;fd(t,s,c,o,0),t.vx+=s*vu,t.vy+=c*vu,e.palhacos[n]=180,dd(e,fu.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=sd(e,n),a=pd(t,r,i,Tl.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);fd(t,a.nx,a.ny,a.fundo,_u,-o*(a.y-r[1]),o*(a.x-r[0]))}}function gd(e,t,n){for(let[r,[i,a]]of iu.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,dd(e,fu.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<ed&&(e.vezes+=1,n.push(`vezes`)),e.vezes===ed&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-ou[0])<7&&Math.abs(t.y-ou[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-su.x)<su.meia&&t.y>su.y+1&&t.y<su.y+9)||e.naCartola>0?!1:(e.naCartola=Tu,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=Eu,e.salva=wu,dd(e,fu.festa),n.push(`festa`)):(dd(e,fu.cartola),n.push(`cartola`)),!0)}function _d(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!id(e)?eu:El,r=Math.min(tu*pu,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/pu}}function vd(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.x-t.x,a=n.y-t.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=bl-o/2;n.x+=s*l,n.y+=c*l,t.x-=s*l,t.y-=c*l;let u=(n.vx-t.vx)*s+(n.vy-t.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,t.vx+=u*s,t.vy+=u*c)}}}function yd(e,t,n){t.vy+=mu*pu;let r=Math.hypot(t.vx,t.vy);r>hu&&(t.vx*=hu/r,t.vy*=hu/r),t.x+=t.vx*pu,t.y+=t.vy*pu;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+pu:0,t.quieta<td||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function bd(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,Eu),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!id(e),t.push(`perdeu`))}function xd(e,t,n){if(e.puxada!==null&&(e.puxada+=pu),_d(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-pu)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-pu),e.elasticos.direita=Math.max(0,e.elasticos.direita-pu),e.pronta||(e.salva=Math.max(0,e.salva-pu)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*pu,e.embalo*=1-.0022*pu,Math.floor(e.catavento/Math.PI)!==t&&dd(e,fu.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-pu),e.naCartola===0&&e.bolas.push({x:su.x-1,y:su.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=pu,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=Eu,ld(e,Su+.04500000000000001*t())));for(let n of e.bolas)yd(e,n,t);vd(e.bolas);for(let t of e.bolas)hd(e,t),md(e,t,n),t.x>Sl.x&&t.y>Cl.y&&t.vy>0&&(t.y=Cl.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!gd(e,t,n)),bd(e,n)}function Sd(e,t,n){let r=[];for(e.sobra+=t*du[e.ritmo].pressa;e.sobra>=pu&&!id(e);)e.sobra-=pu,xd(e,n,r);return r}var Cd=`#231a33`,wd=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],Td=(e,t)=>C`
  <g fill=${wd[e%wd.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?C`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${Cd} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:C`${[-17,17].map(e=>C`<circle cx=${e} cy="-8" r="7" fill=${Cd}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,Ed=C`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>C`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,ef=C`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${Cd}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${Cd}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,tf=e=>C`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?ef:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,nf=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,rf=C`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>C`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return C`<circle cx=${xl.x+47.7*Math.cos(t)} cy=${xl.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${nf} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,af=e=>C`<circle r="50" fill=${e}></circle>`,of=C`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,sf=e=>C`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${e}></path>`,cf=(e,t)=>Array.from({length:e},(n,r)=>C`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),lf=[{nome:`jabuticaba`,forma:C`${af(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${of}`},{nome:`acerola`,forma:C`${af(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${of}`},{nome:`limão`,forma:C`${af(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${cf(8,C`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:C`${af(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${cf(7,C`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:C`${af(`#f5821f`)}
      ${cf(9,C`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${cf(5,C`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${sf(`#3f8a34`)}${of}`},{nome:`goiaba`,forma:C`${af(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${cf(9,C`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${cf(4,C`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:C`${af(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${cf(8,C`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${cf(11,C`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${cf(6,C`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:C`${af(`#6b4326`)}
      ${cf(16,C`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:C`${af(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${of}`},{nome:`melancia`,forma:C`${af(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${cf(10,C`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${cf(5,C`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],uf=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${lf[e]?.forma}</svg>`,df=[0,90,180,270],ff=(e,t,n)=>C`<rect x="-48" y="-48" width="96" height="96" rx="15" fill=${t}></rect>
    <rect x="-48" y="-48" width="96" height="88" rx="15" fill=${e}></rect>
    <g transform="translate(0 -4)">${n}</g>
    <path d="M-34 -39 H14" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.55"></path>`,pf=[ff(`#2f7de1`,`#1c549f`,C`${df.map(e=>C`<g transform=${`rotate(${e})`}>
        <path d="M-36 -36 H-6 A30 30 0 0 1 -36 -6 Z" fill="#fff"></path>
        <path d="M-36 -36 H-22 A14 14 0 0 1 -36 -22 Z" fill="#ffd83d"></path></g>`)}<circle r="7" fill="#fff"></circle>`),ff(`#ffc62b`,`#c98a00`,C`<path d="M0 -36 L36 0 L0 36 L-36 0 Z" fill="#fff"></path>
      <path d="M0 -20 L20 0 L0 20 L-20 0 Z" fill="#f2672e"></path>`),ff(`#ff6554`,`#bf3426`,C`${df.map(e=>C`<path d="M0 -4 C-20 -14 -16 -36 0 -36 C16 -36 20 -14 0 -4 Z" fill="#fff"
          transform=${`rotate(${e})`}></path>`)}<circle r="9" fill="#ffd83d"></circle>`),ff(`#35b36a`,`#1d7a43`,C`${df.map(e=>C`<path d="M-4 -4 C-28 -6 -36 -20 -34 -34 C-20 -36 -6 -28 -4 -4 Z" fill="#e4ffd9"
          transform=${`rotate(${e})`}></path>`)}`),ff(`#8a55dd`,`#5b2fa3`,C`<circle r="29" fill="none" stroke="#fff" stroke-width="9"></circle>
      <circle r="11" fill="#7fe3f5"></circle>`),ff(`#25bcc4`,`#127d84`,C`<path d="M0 -38 L9 -9 L38 0 L9 9 L0 38 L-9 9 L-38 0 L-9 -9 Z" fill="#fff"></path>
      <circle r="6" fill="#ff6554"></circle>`)],mf=`#231a33`,hf=C`${[-1,1].map(e=>C`<g transform=${`scale(${e} 1)`}>
    <path d="M-20 -26 C-48 -40 -54 -8 -44 10 C-38 22 -24 18 -20 6 Z" fill="#6f8fd0"></path>
    <path d="M-24 -18 C-42 -26 -45 -6 -38 5 C-34 12 -26 9 -24 2 Z" fill="#ffb3cd"></path>
  </g>`)}
  <path d="M-27 -8 C-27 -40 27 -40 27 -8 C27 12 14 20 0 20 C-14 20 -27 12 -27 -8 Z" fill="#8fadea"></path>
  <path d="M0 8 C-1 26 -4 38 8 40 C16 41 19 35 17 30" fill="none" stroke="#8fadea" stroke-width="14"
    stroke-linecap="round"></path>
  <path d="M-6 22 H5 M-6 30 H5" stroke="#6f8fd0" stroke-width="2.4" stroke-linecap="round"></path>
  <path d="M-12 15 C-15 22 -20 25 -25 24 C-23 19 -21 16 -20 11 Z M12 15 C15 22 20 25 25 24 C23 19 21 16 20 11 Z"
    fill="#fff"></path>
  <circle cx="-12" cy="-7" r="5" fill=${mf}></circle><circle cx="12" cy="-7" r="5" fill=${mf}></circle>
  <circle cx="-10.3" cy="-8.8" r="1.8" fill="#fff"></circle><circle cx="13.7" cy="-8.8" r="1.8" fill="#fff"></circle>
  <circle cx="-19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <circle cx="19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <path d="M-7 -29 Q0 -40 7 -29" stroke="#6f8fd0" stroke-width="3.5" fill="none" stroke-linecap="round"></path>`,gf=[[`#ef3e36`,`#a51f1a`],[`#ffd02e`,`#c58f00`],[`#3dbb6c`,`#1d7a43`],[`#4aa8f5`,`#1f64ac`],[`#ff8fc0`,`#c04a83`],[`#fff3dc`,`#cdb58a`]],_f=e=>{let[t,n]=gf[e%gf.length];return C`<ellipse cy="0.8" rx="5" ry="4.4" fill=${n}></ellipse>
    <ellipse rx="4.8" ry="4" fill=${t}></ellipse>
    <ellipse cx="-1.6" cy="-1.5" rx="1.5" ry="0.9" fill="#fff" opacity="0.75"></ellipse>`},vf=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],yf=(e,t,n,r)=>Array.from({length:28},(i,a)=>{let o=a/28*Math.PI*2;return[e+Math.cos(o)*n,t+Math.sin(o)*r]}),bf=[{nome:`O passeio`,meta:2,saida:[50,124],buraco:[50,32],cerca:vf(32,14,68,136)},{nome:`O cotovelo`,meta:2,saida:[27,124],buraco:[76,34],cerca:[[11,136],[11,40],[33,18],[89,18],[89,50],[43,50],[43,136]]},{nome:`O canteiro`,meta:2,saida:[50,124],buraco:[50,30],cerca:vf(18,14,82,136),canteiros:[{x:50,y:76,r:15}]},{nome:`Os cogumelos`,meta:3,saida:[50,126],buraco:[50,28],cerca:vf(14,12,86,138),cogumelos:[[32,52],[68,52],[50,72],[28,88],[72,88]]},{nome:`O tanque de areia`,meta:3,saida:[68,124],buraco:[32,28],cerca:vf(16,12,84,138),areia:[{x:38,y:80,rx:21,ry:15},{x:66,y:40,rx:14,ry:12}]},{nome:`O ziguezague`,meta:3,saida:[28,124],buraco:[74,26],cerca:vf(12,12,88,138),blocos:[vf(12,92,60,97),vf(40,48,88,53)]}],xf=[{nome:`A poça`,meta:2,saida:[50,126],buraco:[50,28],cerca:vf(14,12,86,138),agua:[{x:50,y:78,rx:20,ry:17}]},{nome:`A ponte`,meta:2,saida:[32,126],buraco:[66,28],cerca:vf(14,12,86,138),agua:[{x:27,y:74,rx:13,ry:14,reta:!0},{x:73,y:74,rx:13,ry:14,reta:!0}]},{nome:`O caranguejo`,meta:2,saida:[50,126],buraco:[50,28],cerca:vf(26,12,74,138),moveis:[{tipo:`caranguejo`,de:[35,86],ate:[65,86],volta:3600},{tipo:`caranguejo`,de:[65,56],ate:[35,56],volta:2800}]},{nome:`A enseada`,meta:3,saida:[25,126],buraco:[76,122],cerca:[[12,138],[12,34],[32,14],[68,14],[88,34],[88,138],[62,138],[62,46],[38,46],[38,138]],areia:[{x:81,y:84,rx:7,ry:13}]},{nome:`O canal`,meta:3,saida:[28,126],buraco:[72,28],cerca:vf(12,12,88,138),agua:[{x:30,y:52,rx:18,ry:12,reta:!0},{x:70,y:98,rx:18,ry:12,reta:!0}],areia:[{x:50,y:75,rx:12,ry:7}]},{nome:`O farol`,meta:3,saida:[50,126],buraco:[50,26],cerca:yf(50,75,40,64),canteiros:[{x:50,y:58,r:9}],agua:[{x:22,y:74,rx:9,ry:16},{x:78,y:74,rx:9,ry:16}],moveis:[{tipo:`caranguejo`,de:[38,90],ate:[62,90],volta:3e3}]}],Sf=[{nome:`O catavento`,meta:2,saida:[50,126],buraco:[50,28],cerca:[[30,138],[30,104],[22,76],[30,48],[30,12],[70,12],[70,48],[78,76],[70,104],[70,138]],moveis:[{tipo:`catavento`,x:50,y:76,r:18,volta:5200}]},{nome:`A toca`,meta:2,saida:[28,124],buraco:[70,26],cerca:vf(12,12,88,138),blocos:[vf(12,73,88,78)],tocas:[{entra:[70,94],sai:[28,58],rumo:-52}],cogumelos:[[48,108]]},{nome:`A ladeira`,meta:2,saida:[50,128],buraco:[50,28],cerca:vf(24,12,76,140),ladeiras:[{x:50,y:78,rx:26,ry:22,reta:!0,fx:0,fy:46}]},{nome:`O atalho`,meta:3,saida:[26,126],buraco:[26,28],cerca:vf(12,12,88,138),blocos:[vf(12,94,64,99),vf(36,52,88,57)],tocas:[{entra:[78,127],sai:[76,32],rumo:168}],cogumelos:[[54,122]],areia:[{x:24,y:74,rx:10,ry:12}]},{nome:`As duas ladeiras`,meta:3,saida:[26,126],buraco:[74,28],cerca:vf(12,12,88,138),blocos:[vf(47,44,53,138)],ladeiras:[{x:29.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40},{x:70.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40}],cogumelos:[[50,28]]},{nome:`O carrossel`,meta:3,saida:[38,126],buraco:[50,74],cerca:yf(50,75,42,66),canteiros:[{x:50,y:34,r:8},{x:26,y:60,r:6},{x:74,y:60,r:6}],moveis:[{tipo:`catavento`,x:50,y:104,r:15,volta:-4600}],areia:[{x:50,y:56,rx:11,ry:6}]}],Cf={jardim:{nome:`Jardim`,buracos:bf},praia:{nome:`Praia`,buracos:xf},parque:{nome:`Parque`,buracos:Sf}},wf=2.2,Tf=3.7,Ef=1.5,ep=1.2,tp=4,np=tp/1e3,rp=14,ip=[14,.9],ap=[70,4],op=85,sp={a:1.6,v:45,puxa:90},cp=.76,lp=1.2,up=[55,150],dp=25e3,fp=e=>Cf[e.campo].buracos,pp=e=>fp(e)[e.qual],mp=e=>({x:e.saida[0],y:e.saida[1],vx:0,vy:0}),hp=e=>e.bola.vx!==0||e.bola.vy!==0,gp=e=>e.qual===fp(e).length-1,_p=e=>e.feito!==null&&gp(e),vp=e=>e.tacadas.reduce((e,t)=>e+t,0),yp=e=>Cf[e].buracos.reduce((e,t)=>e+t.meta,0);function bp(e){return e.feito===null||gp(e)?!1:(e.qual+=1,e.tacadas.push(0),e.feito=null,e.bola=mp(pp(e)),e.de=pp(e).saida,e.rola=0,!0)}var xp=(e,t,n)=>{let[r,i]=[(t-e.x)/e.rx,(n-e.y)/e.ry];return e.reta?Math.abs(r)<=1&&Math.abs(i)<=1:r*r+i*i<=1},Sp=new WeakMap;function Cp(e){let t=Sp.get(e);return t===void 0&&(t=[e.cerca,...e.blocos??[]].flatMap(e=>e.map((t,n)=>[t,e[(n+1)%e.length]])),Sp.set(e,t)),t}function wp(e,t,[n,r],[i,a]){let[o,s]=[i-n,a-r],c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s)));return[n+o*c,r+s*c]}function Tp(e,t,n,r,i,a=0,o=0){let[s,c]=[e.x-t,e.y-n],l=Math.hypot(s,c);if(l>=r||l===0)return!1;let[u,d]=[s/l,c/l];e.x=t+u*r,e.y=n+d*r;let f=(e.vx-a)*u+(e.vy-o)*d;return f<0&&(e.vx-=(1+i)*f*u,e.vy-=(1+i)*f*d),!0}function Ep(e,t){let n=(t+(e.atraso??0))/e.volta*Math.PI*2,r=(1-Math.cos(n))/2,i=Math.sin(n)/2*(Math.PI*2e3/e.volta),[a,o]=[e.ate[0]-e.de[0],e.ate[1]-e.de[1]];return[e.de[0]+a*r,e.de[1]+o*r,a*i,o*i]}var em=(e,t)=>t/e.volta*Math.PI*2;function tm(e,t,n){if(t.tipo===`caranguejo`){let[r,i,a,o]=Ep(t,n);Tp(e,r,i,6.8,cp,a,o);return}if(Math.hypot(e.x-t.x,e.y-t.y)>t.r+2.2+1.2)return;let r=Math.PI*2e3/t.volta;for(let i of[0,1]){let a=em(t,n)+i*Math.PI/2,[o,s]=[Math.cos(a)*t.r,Math.sin(a)*t.r],[c,l]=wp(e.x,e.y,[t.x-o,t.y-s],[t.x+o,t.y+s]);Tp(e,c,l,3.4000000000000004,cp,-(l-t.y)*r,(c-t.x)*r)}}var nm=(e,t,n)=>e.ladeiras?.find(e=>xp(e,t,n));function rm(e,t,n){for(let r of t.moveis??[])tm(e,r,n);if(e.vx===0&&e.vy===0)return null;let r=nm(t,e.x,e.y);r!==void 0&&(e.vx+=r.fx*np,e.vy+=r.fy*np);let[i,a]=[t.buraco[0]-e.x,t.buraco[1]-e.y],o=Math.hypot(i,a),s=Math.hypot(e.vx,e.vy);if(o<3.7&&s<op)return`caiu`;o<3.7+sp.a&&s<sp.v&&(e.vx+=i/o*sp.puxa*np,e.vy+=a/o*sp.puxa*np);let[c,l]=t.areia?.some(t=>xp(t,e.x,e.y))?ap:ip,u=Math.hypot(e.vx,e.vy),d=Math.max(0,u-(c+l*u)*np)/u;e.vx*=d,e.vy*=d,e.x+=e.vx*np,e.y+=e.vy*np;let f=null;for(let[n,r]of t.cogumelos??[]){if(!Tp(e,n,r,7.2,lp))continue;f=`cogumelo`;let t=Math.hypot(e.vx,e.vy);if(t===0)continue;let i=Math.min(up[1],Math.max(up[0],t))/t;e.vx*=i,e.vy*=i}for(let n=0;n<2;n+=1){for(let n of t.canteiros??[])Tp(e,n.x,n.y,wf+n.r,cp);for(let[n,r]of Cp(t)){let[t,i]=wp(e.x,e.y,n,r);Tp(e,t,i,3.7,cp)}}if(t.agua?.some(t=>xp(t,e.x,e.y)))return`agua`;for(let{entra:n,sai:r,rumo:i}of t.tocas??[]){if(Math.hypot(e.x-n[0],e.y-n[1])>4)continue;let t=i*Math.PI/180,a=Math.min(up[1],Math.max(up[0],Math.hypot(e.vx,e.vy)));return Object.assign(e,{x:r[0],y:r[1],vx:Math.cos(t)*a,vy:Math.sin(t)*a}),`toca`}return f}function im(e,t){let n=rp+161*Math.min(1,Math.max(0,t))**1.35;return[Math.cos(e)*n,Math.sin(e)*n]}function am(e,t,n){return hp(e)||e.feito!==null?!1:(e.tacadas[e.qual]=(e.tacadas[e.qual]??0)+1,e.de=[e.bola.x,e.bola.y],[e.bola.vx,e.bola.vy]=im(t,n),e.rola=0,!0)}function om(e,t,n,r){let i=pp(e),[a,o]=im(t,n),s={x:e.bola.x,y:e.bola.y,vx:a,vy:o},c={...i,moveis:[]},l=[],u=0;for(let e=0;u<r&&e<1500;e+=1){let[e,t]=[s.x,s.y];if(rm(s,c,0)!==null||s.vx===0&&s.vy===0)break;(u+=Math.hypot(s.x-e,s.y-t))>=(l.length+1)*5&&l.push([s.x,s.y])}return l}var sm=(e,t,n)=>{e.bola={x:t,y:n,vx:0,vy:0},e.rola=0};function cm(e,t){let n=e.tacadas[e.qual]??0;if(t===`caiu`)return sm(e,...pp(e).buraco),e.feito=`caiu`,[`caiu`];if(t===`agua`)e.tacadas[e.qual]=Math.min(10,n+1),sm(e,...e.de);else if(hp(e)&&e.rola<dp)return t===null?[]:[t];else sm(e,e.bola.x,e.bola.y);let r=[t===`agua`?`agua`:`parou`];return(e.tacadas[e.qual]??0)>=10&&(e.feito=`teto`,r.push(`teto`)),r}function lm(e,t){let n=[];for(e.sobra+=t;e.sobra>=tp;){if(e.sobra-=tp,e.tempo+=tp,e.feito!==null)continue;let t=hp(e),r=rm(e.bola,pp(e),e.tempo);(t||hp(e))&&(e.rola+=tp,n.push(...cm(e,r)))}return n}var um=e=>e.feito===null&&(hp(e)||(pp(e).moveis??[]).length>0),dm=`#231a33`,fm={jardim:{fora:`#2f9150`,cerca:`#b5642a`,brilho:`#e79a55`,sombra:`#1f6b39`,grama:`#86dd5c`,listra:`#77d04f`},praia:{fora:`#ffd98a`,cerca:`#2273d1`,brilho:`#8ec5ff`,sombra:`#e0ae52`,grama:`#6fdc9a`,listra:`#5fd08c`},parque:{fora:`#6b46c4`,cerca:`#ff4f7b`,brilho:`#ffb0c4`,sombra:`#4a2c94`,grama:`#a5e34f`,listra:`#96d642`}},pm=e=>C`${[0,72,144,216,288].map(t=>C`<circle r="1.35" cy="-1.7" transform=${`rotate(${t})`} fill=${e}></circle>`)}<circle r="1.1" fill="#ffd83d"></circle>`,mm={jardim:[pm(`#ff7aa8`),pm(`#ffffff`),pm(`#c79bff`),C`<path d="M-2 1.5 Q-2.4 -1.5 -3 -2.5 M0 1.5 V-3.4 M2 1.5 Q2.4 -1.5 3 -2.5" stroke="#6fd07a"
      stroke-width="0.9" fill="none" stroke-linecap="round"></path>`],praia:[C`<path d="M0 -3.4 L1 -1 L3.5 -1 L1.5 0.6 L2.3 3.2 L0 1.7 L-2.3 3.2 L-1.5 0.6 L-3.5 -1 L-1 -1 Z" fill="#ff7d4d"
      stroke="#ff7d4d" stroke-width="0.8" stroke-linejoin="round"></path>`,C`<path d="M-3 0 A3 3 0 0 1 3 0 L0.8 2.6 H-0.8 Z" fill="#ff9ec0"></path>
      <path d="M0 2 V-2.4 M0 2 L-1.7 -1.6 M0 2 L1.7 -1.6" stroke="#fff" stroke-width="0.5"></path>`,C`<g fill="#e8b04e"><circle r="0.6"></circle><circle cx="2" cy="1" r="0.5"></circle>
      <circle cx="-1.6" cy="1.6" r="0.5"></circle></g>`,C`<circle r="2.8" fill="#fff"></circle><path d="M0 -2.8 A2.8 2.8 0 0 1 2.42 1.4 L0 0 Z" fill="#f5333f"></path>
      <path d="M0 0 L2.42 1.4 A2.8 2.8 0 0 1 -2.42 1.4 Z" fill="#ffd83d"></path>
      <path d="M0 0 L-2.42 1.4 A2.8 2.8 0 0 1 0 -2.8 Z" fill="#3fa9f5"></path>`],parque:[C`<path d="M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z" fill="#ffd83d"></path>`,C`<path d="M0 2.4 Q1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#ff5d8f"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,C`<path d="M0 2.4 Q-1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#3fc1f0"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,C`<g><rect x="-2" y="-1" width="1.6" height="1.6" fill="#7dffb0" transform="rotate(20)"></rect>
      <rect x="1" y="1" width="1.5" height="1.5" fill="#ffb347" transform="rotate(-24)"></rect></g>`]},hm=e=>`M${e.map(([e,t])=>`${e} ${t}`).join(`L`)}Z`;function gm(e,t,n){let r=!1;return e.cerca.forEach(([i,a],o)=>{let[s,c]=e.cerca[(o+1)%e.cerca.length];a>n!=c>n&&t<(s-i)*(n-a)/(c-a)+i&&(r=!r)}),r}var _m=(e,t,n)=>Cp(e).every(([[e,r],[i,a]])=>{let[o,s]=[i-e,a-r],c=Math.max(0,Math.min(1,((t-e)*o+(n-r)*s)/(o*o+s*s)));return Math.hypot(t-e-o*c,n-r-s*c)>Ef+4}),vm=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)};function ym(e,t){let n=mm[t],r=[];for(let t=0;t<204;t+=1){let i=3+t%12*8.6+(vm(t+1)-.5)*5,a=4+Math.floor(t/12)*8.8+(vm(t+400)-.5)*5;if(vm(t+900)<.3||gm(e,i,a)||!_m(e,i,a))continue;let o=n[Math.floor(vm(t+77)*n.length)];r.push(C`<g transform=${`translate(${i.toFixed(1)} ${a.toFixed(1)}) rotate(${Math.round(vm(t+5)*50-25)})`}>${o}</g>`)}return r}var bm=(e,t,n=0)=>e.reta?C`<rect x=${e.x-e.rx-n} y=${e.y-e.ry-n} width=${(e.rx+n)*2}
        height=${(e.ry+n)*2} rx="2" fill=${t}></rect>`:C`<ellipse cx=${e.x} cy=${e.y} rx=${e.rx+n} ry=${e.ry+n} fill=${t}></ellipse>`;function xm(e,t,n){let r=[],i={...e,rx:e.rx-n,ry:e.ry-n};for(let n=e.y-e.ry;n<=e.y+e.ry;n+=t)for(let a=e.x-e.rx;a<=e.x+e.rx;a+=t){let e=a+(vm(a*7+n)-.5)*t,o=n+(vm(a+n*13)-.5)*t;xp(i,e,o)&&r.push([e,o])}return r}var Sm=e=>C`${bm(e,`#e8b95c`,.8)}${bm(e,`#ffe2a0`)}
  ${xm(e,5,1.5).map(([e,t])=>C`<circle cx=${e.toFixed(1)} cy=${t.toFixed(1)} r="0.5" fill="#dba648"></circle>`)}`,Cm=e=>C`${bm(e,`#eafaff`,1)}${bm(e,`#36b3f2`)}
  ${xm(e,8,3.5).map(([e,t])=>C`<path class="mg__onda" d=${`M${(e-2).toFixed(1)} ${t.toFixed(1)}q1 -1.3 2 0t2 0`}></path>`)}`;function wm(e){let t=Math.atan2(e.fy,e.fx)*180/Math.PI,n=[];for(let r=e.y-e.ry+7;r<=e.y+e.ry-4;r+=10)for(let i=e.x-e.rx+8;i<=e.x+e.rx-6;i+=9.5)n.push(C`<path class="mg__seta" transform=${`translate(${i} ${r}) rotate(${t})`} d="M-1.4 -2.4 L1.4 0 L-1.4 2.4"></path>`);return C`${bm(e,`#ffffff66`)}${n}`}function Tm(e,t){if(e===`praia`)return C`<circle r=${t} fill="#f5333f"></circle><circle r=${t*.76} fill="#fff"></circle>
      <circle r=${t*.52} fill="#f5333f"></circle><circle r=${t*.3} fill="#ffe14d"></circle>
      <path d=${`M0 0 L${t*2.2} ${-t*.7} A${t*2.3} ${t*2.3} 0 0 1 ${t*2.2} ${t*.7} Z`} class="mg__facho"></path>`;if(e===`parque`)return C`${Array.from({length:8},(e,n)=>{let[r,i]=[n*Math.PI/4,(n+1)*Math.PI/4];return C`<path d=${`M0 0 L${Math.cos(r)*t} ${Math.sin(r)*t} A${t} ${t} 0 0 1 ${Math.cos(i)*t} ${Math.sin(i)*t} Z`}
        fill=${n%2==0?`#ff5d8f`:`#fff`}></path>`})}<circle r=${t*.24} fill="#ffd83d"></circle>`;let n=t>10?9:5;return C`<circle r=${t} fill="#b5642a"></circle><circle r=${t-1.4} fill="#2f9150"></circle>
    ${Array.from({length:n},(e,r)=>{let i=r/n*Math.PI*2,a=[`#ff7aa8`,`#ffffff`,`#ffb347`][r%3];return C`<g transform=${`translate(${Math.cos(i)*t*.62} ${Math.sin(i)*t*.62})`}>${pm(a)}</g>`})}<g transform="scale(1.3)">${pm(`#c79bff`)}</g>`}var Em=C`<circle r="6" fill="#a5642f"></circle><circle r="4.6" fill="#7c451c"></circle>
  <circle r="3.8" fill="#2a1408"></circle>`,eh=C`<circle r="6" fill="#a5642f"></circle>
  <circle r="4.3" fill="#7a5a86"></circle><ellipse cy="1.7" rx="2.3" ry="1.7" fill="#f7d9e6"></ellipse>
  <circle cx="-1.6" cy="-0.9" r="0.75" fill=${dm}></circle><circle cx="1.6" cy="-0.9" r="0.75" fill=${dm}></circle>
  <ellipse cy="0.9" rx="1" ry="0.75" fill="#ff6f9c"></ellipse>`,th=C`<circle cy="0.8" r="5" fill="#8f1420"></circle><circle r="5" fill="#f5333f"></circle>
  <g fill="#fff"><circle r="1.5"></circle><circle cx="-2.8" cy="-1.6" r="0.95"></circle><circle cx="2.6" cy="-2.2" r="0.85"></circle>
  <circle cx="2.7" cy="1.9" r="1"></circle><circle cx="-1.9" cy="2.7" r="0.85"></circle></g>`,nh=C`<g stroke="#d5381f" stroke-width="0.9" stroke-linecap="round">
    <path d="M-3 1.6 L-5.4 3 M-3.2 0.4 L-5.8 0.8 M3 1.6 L5.4 3 M3.2 0.4 L5.8 0.8"></path></g>
  <circle cx="-4" cy="-3" r="1.7" fill="#ff6a3d"></circle><circle cx="4" cy="-3" r="1.7" fill="#ff6a3d"></circle>
  <path d="M-4 -3 L-4.6 -5 M4 -3 L4.6 -5" stroke="#ffd9a0" stroke-width="0.8"></path>
  <ellipse cy="0.6" rx="4.3" ry="3.4" fill="#ff6a3d"></ellipse>
  <circle cx="-1.5" cy="-1.5" r="1.25" fill="#fff"></circle><circle cx="1.5" cy="-1.5" r="1.25" fill="#fff"></circle>
  <circle cx="-1.4" cy="-1.7" r="0.6" fill=${dm}></circle><circle cx="1.6" cy="-1.7" r="0.6" fill=${dm}></circle>
  <path d="M-1.4 1.4 Q0 2.6 1.4 1.4" stroke="#8f1420" stroke-width="0.6" fill="none" stroke-linecap="round"></path>`,rh=e=>C`${[`#ff4f7b`,`#ffd83d`,`#3fa9f5`,`#ff9f1c`].map((t,n)=>C`<g transform=${`rotate(${n*90})`}><path d=${`M0 0 L${e*.45} 5 L${e} ${ep} Z`} fill=${t} opacity="0.45"></path>
      <line x2=${e} stroke=${t} stroke-width=${ep*2} stroke-linecap="round"></line></g>`)}<circle r="2.6" fill="#fff"></circle><circle r="1.2" fill="#ff4f7b"></circle>`;function ih(e,t){let n=fm[t],r=hm(e.cerca),i=`mg-listras-${t}`;return C`
    <defs>
      <pattern id=${i} width="100" height="16" patternUnits="userSpaceOnUse">
        <rect width="100" height="16" fill=${n.grama}></rect><rect width="100" height="8" fill=${n.listra}></rect>
      </pattern>
      <clipPath id="mg-gramado"><path d=${r}></path></clipPath>
    </defs>
    <rect width=${100} height=${150} fill=${n.fora}></rect>
    ${ym(e,t)}
    <path d=${r} transform="translate(0 2.4)" fill=${n.sombra} stroke=${n.sombra} stroke-width=${Ef*2}
      stroke-linejoin="round"></path>
    <path d=${r} fill=${`url(#${i})`}></path>
    <g clip-path="url(#mg-gramado)">
      ${(e.ladeiras??[]).map(wm)}${(e.areia??[]).map(Sm)}${(e.agua??[]).map(Cm)}
    </g>
    <circle cx=${e.saida[0]} cy=${e.saida[1]} r="4.4" fill="#fff" opacity="0.45"></circle>
    ${(e.tocas??[]).map(({entra:e,sai:t})=>C`<g transform=${`translate(${e[0]} ${e[1]})`}>${Em}</g>
        <g transform=${`translate(${t[0]} ${t[1]})`}>${eh}</g>`)}
    ${(e.blocos??[]).map(e=>{let t=hm(e);return C`<path d=${t} transform="translate(0 2)" fill="#00000033" stroke="#00000033" stroke-width=${Ef*2}
          stroke-linejoin="round"></path>
        <path d=${t} fill=${n.brilho} stroke=${n.cerca} stroke-width=${Ef*2} stroke-linejoin="round"></path>`})}
    ${(e.canteiros??[]).map(e=>C`<circle cx=${e.x} cy=${e.y+2} r=${e.r} fill="#00000033"></circle>
        <g transform=${`translate(${e.x} ${e.y})`}>${Tm(t,e.r)}</g>`)}
    <path d=${r} fill="none" stroke=${n.cerca} stroke-width=${Ef*2} stroke-linejoin="round"></path>
    <path d=${r} fill="none" stroke=${n.brilho} stroke-width="0.9" stroke-linejoin="round" transform="translate(0 -0.5)"></path>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${Tf+.7} fill="#ffffffaa"></circle>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${Tf} fill="#1d1430"></circle>`}var ah=C`<path d="M0 0 V-17" stroke="#fff" stroke-width="1.1" stroke-linecap="round"></path>
  <path class="mg__pano" d="M0.4 -17 Q4 -18.6 6.5 -16.4 T12 -15.4 L11.4 -9.6 Q8.4 -9.2 6 -10.6 T0.4 -10.4 Z" fill="#f5333f"></path>`,oh=C`<ellipse cx="0.6" cy="1.3" rx="2.3" ry="1.9" fill="#00000040"></ellipse>
  <circle r="2.2" fill="#fff"></circle><circle r="2" fill="none" stroke="#b9c6e6" stroke-width="0.4"></circle>
  <g fill="#c5d0ea"><circle cx="0.5" cy="0.6" r="0.28"></circle><circle cx="-0.6" cy="0.9" r="0.28"></circle>
  <circle cx="1.1" cy="-0.4" r="0.28"></circle><circle cx="-0.2" cy="-0.3" r="0.28"></circle></g>
  <circle cx="-0.8" cy="-0.9" r="0.55" fill="#fff"></circle>`,sh=e=>{let t=-5-e*13;return C`<rect x=${t-2.6} y="-5" width="3" height="10" rx="1.2" fill="#2d3a66"></rect>
    <rect x=${t-.6} y="-5" width="1" height="10" rx="0.5" fill="#dfe8ff"></rect>
    <path d=${`M${t-1.6} -4 L${t-9} -19`} stroke="#ff9f1c" stroke-width="1.7" stroke-linecap="round"></path>`},ch=[{nome:`copas`,forma:C`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:C`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:C`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:C`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],lh=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],uh={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},dh=e=>{let t=lh[e%13]??``;return`${uh[t]??t} de ${ch[Math.floor(e/13)]?.nome}`},fh=e=>S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${ch[e]?.forma}</svg>`;function O(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function k(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function A(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var j=e=>O(e)??{};function ph(e,t,n){let r=j(e),i=r[t];return i!==void 0&&i<=n?!1:(k(e,{...r,[t]:n}),!0)}function mh(e,t,n){let r=j(e);return n<=(r[t]??0)?!1:(k(e,{...r,[t]:n}),!0)}var M=(e,t)=>Math.floor(t()*e);function hh(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=M(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var N=(e,t,n)=>`${e} ${e===1?t:n}`,gh={calma:[`Calma`,44,.4],normal:[`Normal`,56,.7],ligeira:[`Ligeira`,68,1]},_h=10,vh=5,yh=4,bh=yh/1e3,xh=.6,Sh=4e3,Ch=330,wh=96,Th=.45,Eh=280,eg=84,tg=112,ng=110,rg=90,ig=4.5,ag=2.5,og=3.4,sg=8.5,cg=1500,lg=50,ug=70,dg={chamine:{largura:8,altura:9},antena:{largura:2.4,altura:14},pombo:{largura:6,altura:5.5}},fg=(e,t=e.x)=>gh[e.ritmo][1]*(1+xh*(1-Math.exp(-t/Sh))),pg=e=>e.vidas<=0,mg=e=>Math.floor(e.x/_h),hg=e=>mg(e)+(e.peixes+e.dourados*4)*vh,gg=(e,t,n)=>e+(t-e)*n();function _g(e,t){let n=e.telhados.at(-1),r=fg(e,n.fim),i=gh[e.ritmo][2]*(1-Math.exp(-n.fim/Sh)),a=r*gg(.2,.32+.2*i,t),o=n.fim+a,s=Math.min(106,Math.max(74,n.y+gg(-13,15,t))),c=M(2+Math.round(i*2),t),l=[],u=o+r*gg(.75,1.1,t);for(let e=0;e<c;e+=1){let e=t(),n=e<.28?`pombo`:e<.28+.3*i?`antena`:`chamine`;l.push({tipo:n,x:u,usada:!1}),u+=r*gg(1.05,1.5,t)}let d=Math.max(o+r*1.3,u-r*gg(.3,.6,t));e.feitos+=1,e.telhados.push({numero:e.feitos,x:o,fim:d,y:s,coisas:l});let f=(t,n,r=!1)=>{e.noCeu.push({numero:e.feitos*100+e.noCeu.length,x:t,y:n,dourado:r})},p=Math.max(9.5,r*.14),m=(e,t,n,r)=>{for(let i=0;i<r;i+=1){let a=i-(r-1)/2;f(e+a*p,t-n+a*a*(22/(r*r))*2)}};t()<.65&&m((n.fim+o)/2,Math.min(n.y,s),21,5);for(let e of l){let n=dg[e.tipo].altura;e.tipo===`pombo`?t()<.6&&f(e.x+r*.3,s-38,!0):t()<.6&&m(e.x,s,n+13,3)}if(l.length===0){let e=3+M(3,t);for(let t=0;t<e;t+=1)f(o+r*.4+t*p,s-5);t()<.3&&f(o+r*.75,s-44,!0)}}function vg(e,t){for(;e.telhados.at(-1).fim<e.x+220;)_g(e,t);for(;e.telhados[0].fim<e.x-110;)e.telhados.shift();(e.noCeu[0]?.x??e.x)<e.x-110&&(e.noCeu=e.noCeu.filter(t=>t.x>e.x-26))}function yg(e){e.segura=null}function bg(e,t){e.vy=-t,e.chao=!1,e.noAr=rg,e.pedido=0}function xg(e){let t=e.telhados.find(t=>e.x+ag>t.x&&e.x-ag<t.fim);if(t===void 0)return null;let n=t.coisas.find(t=>t.tipo===`chamine`&&Math.abs(t.x-e.x)<dg.chamine.largura/2+ag-1),r=t.y-dg.chamine.altura;return n!==void 0&&e.y<=r+2.5?r:t.y}function Sg(e,t){return--e.vidas,e.susto=cg,t===`queda`&&!pg(e)&&(e.balao=!0,e.vy=-95,e.gira=null),pg(e)?[t,`fim`]:[t]}function Cg(e){let t=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);e.vy=e.vy>0||e.y<=51&&function(e){let t=fg(e),n=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);return n!==void 0&&e.x+t*((n.y-e.y)/ug+.35)<n.fim}(e)?ug:e.y>lg?-95:0,e.y+=e.vy*bh,t===void 0||e.vy<=0||e.y<t.y||(e.y=t.y,e.vy=0,e.balao=!1,e.chao=!0,e.cambalhota=!0,e.susto=cg)}function wg(e){let t=[];if(e.pedido>0){if(e.pedido-=yh,e.chao||e.noAr<rg)bg(e,wh),e.cambalhota=!0,t.push(`pulo`);else if(e.cambalhota&&e.pedido>=106){let n=xg(e);(n===null||e.vy<0||n-e.y>7)&&(bg(e,eg),e.cambalhota=!1,e.gira=0,t.push(`cambalhota`))}}let n=e.segura!==null&&e.segura<Eh&&e.vy<0,r=e.y;e.vy+=Ch*(n?Th:1)*bh,e.y+=e.vy*bh;let i=xg(e);return i!==null&&e.vy>=0&&e.y>=i&&r<=i+ig?(e.y=i,e.vy=0,e.chao=!0,e.noAr=0,e.gira=null,t):(e.chao=!1,e.noAr+=yh,e.y>(i??130)+ig&&t.push(...Sg(e,`queda`)),t)}function Tg(e){let t=[];for(let n of e.telhados){if(n.x>e.x+110)break;for(let r of n.coisas){let{largura:i,altura:a}=dg[r.tipo];if(r.usada||Math.abs(r.x-e.x)>i/2+og)continue;let o=n.y-a;if(!(e.y<=o+.01||e.y-sg>n.y)){if(r.tipo===`pombo`){if(r.usada=!0,e.vy<=0)continue;bg(e,tg),e.cambalhota=!0,t.push(`pombo`)}else e.susto<=0&&e.y>o+2.5&&(r.usada=!0,t.push(...Sg(e,`susto`)))}}}return t}function Eg(e){let t=[],n=e.noCeu.filter(t=>Math.abs(t.x-e.x)<6.8&&t.y>e.y-sg-4&&t.y<e.y+3);if(n.length===0)return t;e.noCeu=e.noCeu.filter(e=>!n.includes(e));for(let r of n)e.peixes+=1,r.dourado&&(e.dourados+=1),t.push(r.dourado?`dourado`:`peixe`),e.peixes%50==0&&e.vidas<7&&(e.vidas+=1,t.push(`vida`));return t}function e_(e,t,n){let r=[];for(e.sobra+=t;e.sobra>=yh&&!pg(e);)e.sobra-=yh,e.x+=fg(e)*bh,e.segura!==null&&(e.segura+=yh),e.gira!==null&&(e.gira+=yh),e.susto>0&&(e.susto-=yh),e.balao?Cg(e):(r.push(...wg(e)),!e.balao&&!pg(e)&&r.push(...Tg(e))),pg(e)||r.push(...Eg(e)),vg(e,n);return r}var t_=`#231a33`,n_=C`<g fill="#fff">${[[9,18,.7],[24,34,.5],[38,12,.6],[52,26,.8],[66,9,.5],[74,38,.6],[97,44,.7],[104,14,.5],[14,52,.5],[46,48,.5]].map(([e,t,n])=>C`<circle cx=${e} cy=${t} r=${n}></circle>`)}</g>`,r_=(e,t,n,r)=>C`<path transform=${`translate(${e} ${t}) scale(${n})`} fill=${r}
    d="M-12 4 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>`,i_=[{cores:[`#ff6f61`,`#ffa45e`,`#ffe3a1`],astro:C`<circle cx="80" cy="50" r="15" fill="#ffd34d" opacity="0.4"></circle><circle cx="80" cy="50" r="11" fill="#fff0a8"></circle>
      ${r_(28,32,1,`#ffd0b0`)}${r_(92,26,.7,`#ffc09c`)}`},{cores:[`#4d389f`,`#c4569f`,`#ffac84`],astro:C`${r_(30,40,1.1,`#e08bbd`)}${r_(86,30,.8,`#a85fb8`)}<g opacity="0.6">${n_}</g>`},{cores:[`#10174a`,`#2a3288`,`#6553b0`],astro:C`${n_}<circle cx="82" cy="28" r="10" fill="#fff6d0"></circle><circle cx="79" cy="25" r="2" fill="#e9dcae"></circle>
      <circle cx="85" cy="31" r="1.5" fill="#e9dcae"></circle>${r_(30,40,1,`#3f4aa3`)}`},{cores:[`#59a8f5`,`#a9d8ff`,`#fff0c9`],astro:C`${r_(26,30,1.1,`#ffffff`)}${r_(84,44,.9,`#ffffff`)}${r_(66,18,.6,`#eaf7ff`)}`}],a_=3200,o_=.35,s_=C`<defs>${i_.map(({cores:e},t)=>C`<linearGradient id=${`gt-ceu-${t}`} x2="0" y2="1">
    ${e.map((e,t)=>C`<stop offset=${t/2} stop-color=${e}></stop>`)}</linearGradient>`)}</defs>`,c_=i_.map(({astro:e},t)=>C`<rect width=${110} height=${130} fill=${`url(#gt-ceu-${t})`}></rect>${e}`),l_=180,u_=(e,t)=>{let n=l_/e.length;return`M0 130${e.map((e,r)=>{let[i,a]=[r*n,t-e];return r%3==1?`L${i} ${a}L${i+n/2} ${a-7}L${i+n} ${a}`:`L${i} ${a}H${i+n}`}).join(``)}V130Z`},d_=u_([14,26,18,34,22,12,30,20,38,16,24,28],84),f_=u_([10,22,30,14,26,18,8,28,20],100),p_=(e,t)=>C`${[0,l_].map(n=>C`<path d=${e} transform=${`translate(${n} 0)`} fill=${t}></path>`)}`,m_=[{anda:.1,volta:l_,desenho:p_(d_,`#2c1c5c38`)},{anda:.26,volta:l_,desenho:p_(f_,`#2c1c5c52`)}],h_=[{telha:`#e8463c`,funda:`#a92a2c`,parede:`#ffdca8`,sombra:`#eebf83`},{telha:`#3f7be0`,funda:`#2653a6`,parede:`#fff0d2`,sombra:`#ecd3a4`},{telha:`#26a56c`,funda:`#157348`,parede:`#ffd0dc`,sombra:`#efafc0`},{telha:`#8f57e3`,funda:`#6234ad`,parede:`#d3ecff`,sombra:`#aacfee`}],g_=(e,t,n)=>C`<g transform=${`translate(${e} ${t})`}><rect x="-4" y="-5" width="8" height="10" rx="1.4" fill="#fff"></rect>
    <rect x="-3" y="-4" width="6" height="8" rx="0.7" fill="#ffc93c"></rect><path d="M0 -4 V4 M-3 0 H3" stroke="#fff" stroke-width="0.9"></path>
    ${n?C`<rect x="-4.4" y="4.6" width="8.8" height="2.4" rx="0.8" fill="#b5642a"></rect><g fill="#ff5d8f">
            <circle cx="-2.6" cy="4" r="1.3"></circle><circle cx="0" cy="3.6" r="1.3"></circle><circle cx="2.6" cy="4" r="1.3"></circle></g>`:``}</g>`,__=C`<rect x="-4" y="-9" width="8" height="10" fill="#c4523a"></rect>
  <path d="M-4 -5.6 H4 M-4 -2.4 H4 M-1 -5.6 V-2.4 M1.8 -8 V-5.6 M1.8 -2.4 V0" stroke="#f09a7c" stroke-width="0.6"></path>
  <rect x="-5" y="-9" width="10" height="2.4" rx="0.8" fill="#7d2b20"></rect>`,v_=C`<g stroke-linecap="round"><path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke=${t_} stroke-width="2.6"></path>
  <path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke="#eef1ff" stroke-width="1.3"></path></g>
  <circle cy="-13.2" r="1.5" fill="#ff3d4f"></circle>`,y_=e=>C`<path d="M-4.4 -3.4 L-7 -1.6 L-3.4 -1.2 Z" fill="#8ea6e8"></path>
  <ellipse cx="-0.6" cy="-2.6" rx="4" ry="2.5" fill="#fff"></ellipse><circle cx="2.6" cy="-4.7" r="1.8" fill="#fff"></circle>
  <path d="M4.1 -5 L6 -4.4 L4.1 -3.9 Z" fill="#ff9f1c"></path><circle cx="3" cy="-5" r="0.45" fill=${t_}></circle>
  <path d=${e?`M-2.6 -3.4 L-5 -9 L1.4 -4 Z`:`M-3.6 -3.4 Q-0.6 -5 1.2 -2.4 Q-1.4 -0.6 -3.6 -3.4 Z`} fill="#8ea6e8"></path>
  ${e?``:C`<path d="M-1 -0.4 V0.4 M0.8 -0.4 V0.4" stroke="#ff9f1c" stroke-width="0.7"></path>`}`;function b_(e){let t=h_[e.numero%h_.length],n=e.fim-e.x,r=Math.max(3,Math.round((n+2)/5)),i=(n+2)/r,a=Math.floor((n-4)/17),o=(n-a*17)/2+8.5;return C`<rect y=${e.y+3} width=${n} height=${130-e.y} fill=${t.parede}></rect>
    <rect y=${e.y+5} width=${n} height="4.5" fill=${t.sombra}></rect>
    ${Array.from({length:a},(t,n)=>[18,36].map((t,r)=>g_(o+n*17,e.y+t,(n+r+e.numero)%3==0)))}
    <rect x="-1" y=${e.y} width=${n+2} height="5" fill=${t.telha}></rect>
    ${Array.from({length:r},(n,r)=>C`<path d=${`M${-1+r*i} ${e.y+4.6} a${i/2} 2.8 0 0 0 ${i} 0 Z`} fill=${r%2==0?t.telha:t.funda}></path>`)}
    <rect x="-1.6" y=${e.y-.6} width=${n+3.2} height="2.2" rx="1.1" fill=${t.funda}></rect>
    ${e.coisas.filter(e=>e.tipo!==`pombo`).map(t=>C`<g transform=${`translate(${t.x-e.x} ${e.y})`}>${t.tipo===`antena`?v_:__}</g>`)}`}var x_=y_(!1),S_=y_(!0),C_=(e,t,n)=>C`<path d="M-2.4 0 L-5 -2.2 V2.2 Z" fill=${n}></path><ellipse rx="3.6" ry="2" fill=${e}></ellipse>
    <path d="M-3.2 0.7 Q0 2.6 3.2 0.7 Q0 1.4 -3.2 0.7 Z" fill=${t}></path>
    <circle cx="2" cy="-0.5" r="0.7" fill="#fff"></circle><circle cx="2.15" cy="-0.5" r="0.38" fill=${t_}></circle>
    <path d="M0.4 -1.3 Q-0.3 0 0.4 1.3" stroke="#ffffffb0" stroke-width="0.45" fill="none"></path>`,w_=C_(`#1f9fe8`,`#c9f0ff`,`#1277bd`),T_=C`<g transform="scale(1.45)">${C_(`#ffd02e`,`#fff6c2`,`#f09a00`)}</g>`,E_=`#ff9a1f`,e1=`#d86a08`,t1=(e,t)=>(t?[[-4.6,-3,-8,-1.6],[-3.4,-3,-6.4,-.4],[3,-3,6.8,-1.8],[2,-3,5.4,-.4]]:[[-4.6,0],[-3.2,Math.PI],[2.8,Math.PI*.6],[1.6,Math.PI*1.6]].map(([t,n])=>{let r=e+n;return[t,-3,t+Math.cos(r)*2.6,-Math.max(0,Math.sin(r))*1.8]})).map(([e,t,n,r])=>`M${e} ${t}L${n?.toFixed(2)} ${r?.toFixed(2)}`).join(``),n1=`M-6 -5.4 Q-10.5 -5.5 -10 -10.5`,r1=C`<path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"
    fill=${E_}></path><path d="M3.3 -12 V-13.8 L4.8 -12.6 Z M9.2 -12 V-13.8 L7.8 -12.6 Z" fill="#ffd1dc"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7" fill=${E_}></ellipse>
  <path d="M5.6 -13 V-11.6 M7 -13 V-11.6" stroke=${e1} stroke-width="0.7" stroke-linecap="round"></path>
  <ellipse cx="7.4" cy="-7.8" rx="2.3" ry="1.6" fill="#fff1dc"></ellipse>
  <circle cx="5.4" cy="-9.8" r="0.8" fill=${t_}></circle><circle cx="8.8" cy="-9.8" r="0.8" fill=${t_}></circle>
  <circle cx="5.7" cy="-10.1" r="0.28" fill="#fff"></circle><circle cx="9.1" cy="-10.1" r="0.28" fill="#fff"></circle>
  <path d="M6.9 -8.8 H8.1 L7.5 -8 Z" fill="#e8476f"></path>`,i1=C`<g fill="#fff" stroke="#fff" stroke-width="1.8" stroke-linejoin="round">
  <path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7"></ellipse><ellipse cx="-1" cy="-5" rx="6" ry="3.2"></ellipse></g>`,a1=C`<ellipse cx="-1" cy="-5" rx="6" ry="3.2" fill=${E_}></ellipse>
  <path d="M-3.6 -7.8 V-5.4 M-1.4 -8.1 V-5.8 M0.8 -7.9 V-5.6" stroke=${e1} stroke-width="0.9" stroke-linecap="round"></path>`;function o1(e,t){let n=t1(e,t);return C`<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3.4"><path d=${n1}></path><path d=${n}></path></g>
    ${i1}
    <g fill="none" stroke-linecap="round"><path d=${n1} stroke=${e1} stroke-width="1.9"></path>
    <path d=${n} stroke="#e8820f" stroke-width="1.8"></path></g>${a1}${r1}`}var s1=C`<path d="M0 -9 Q2 -14 0 -18" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M-1.4 -16.6 H1.4 L0 -19 Z" fill="#b3201f"></path><ellipse cy="-26.5" rx="7.4" ry="8.6" fill="#f5333f"></ellipse>
  <ellipse cx="-2.8" cy="-29.4" rx="1.7" ry="2.7" fill="#fff" opacity="0.7" transform="rotate(20 -2.8 -29.4)"></ellipse>`,c1=`M0 2.6 C-4.4 -0.4 -3 -3.4 -1.1 -3.1 C-0.4 -3 0 -2.4 0 -2 C0 -2.4 0.4 -3 1.1 -3.1 C3 -3.4 4.4 -0.4 0 2.6 Z`,l1=`M0 -4 L0.9 -0.9 L4 0 L0.9 0.9 L0 4 L-0.9 0.9 L-4 0 L-0.9 -0.9 Z`,u1=(e,t,n)=>C`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>C`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,d1=u1(`#9a6240`,`#c98f66`,`#ff8f9c`),f1=C`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,p1=C`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,m1={toupeira:d1,dourada:u1(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:f1},h1=e=>S`<svg viewBox="-32 -32 64 64" aria-hidden="true">${m1[e]}</svg>`,g1=`#231a33`,P=(e,t,n,r,i=0)=>C`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,_1=(e,t,n,r)=>C`${[e-n,e+n].map(e=>C`<circle cx=${e} cy=${t} r=${r} fill=${g1}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,v1=(e,t,n,r,i)=>C`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,F=(e,t,n,r,i,a)=>C`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${v1(e+n/2,t+n/2,n*.7,i,a)}`,y1=C`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,b1=(e,t,n,r=0)=>C`<g fill="#ffd83d" stroke="#ffd83d">${P(e,t,n,y1,r)}</g>`,x1=C`${[0,60,120,180,240,300].map(e=>C`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,S1=C`<rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${g1}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>`,C1=C`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${F(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${F(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${F(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${F(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${F(48,39,20,`#ff6f61`,`#fff`,`9`)}${F(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${F(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${F(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${F(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  ${P(94,62,1,S1,26)}`,w1=C`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${P(97,16,.22,y1,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${P(97,16,.1,y1,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${_1(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,T1=(e,t,n,r,i=0)=>P(t,n,r/50,lf[e]?.forma??C``,i),E1=C`${T1(5,24,70,15,10)}${T1(4,93,63,22,12)}${T1(9,57,55,33,-10)}
  ${T1(2,94,27,12,20)}${T1(1,25,41,9)}${T1(0,76,84,8)}`,e0=C`<g transform="rotate(-7 60 50)">
    ${F(6,16,25,`#fff`,`#3d2c00`,`S`)}${F(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${F(62,16,25,`#fff`,`#3d2c00`,`L`)}${F(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${F(6,44,25,`#fff`,`#b98b00`,`R`)}${F(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${F(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${v1(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,t0=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?C`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:C`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,n0=C`${t0(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${t0(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${t0(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,r0=C`${P(20,78,.7,sl)}${P(95,25,.75,ol(!0),6)}
  ${P(87,64,1.45,ol(!1))}${P(45,58,1.75,cl,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,i0=(e,t,n,r,i=0)=>P(t,n,r,gl[e]?.forma??C``,i),a0=C`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${i0(4,34,56,.4,-8)}${i0(5,86,57,.4,8)}${i0(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>C`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,o0=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,s0=C`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,c0=C`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>C`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,l0=C`${o0(28,56,-10,s0)}${o0(92,56,10,c0)}
  ${o0(60,44,0,P(0,0,.38,x1))}`,u0=C`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${_1(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${g1} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,d0=C`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${_1(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${g1}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${g1} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,f0=C`<path d="M-26 -8 L-25 -33 L-9 -24 H9 L25 -33 L26 -8 Z" fill="#7a5aa8"></path>
  <ellipse cy="1" rx="28" ry="27" fill="#9b7bd0"></ellipse>
  <path d="M-14 12 Q0 34 14 12 Q0 5 -14 12 Z" fill="#e9defb"></path>
  <circle cx="-11.5" cy="-6" r="12" fill="#fff"></circle><circle cx="11.5" cy="-6" r="12" fill="#fff"></circle>
  <circle cx="-11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>
  <circle cx="11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>${_1(0,-6,10,5.4)}
  <path d="M-4.5 1 H4.5 L0 10 Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="2" stroke-linejoin="round"></path>`,p0=C`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${g1} stroke-width="3.5" stroke-linecap="round"></path>`,m0=C`${P(90,62,.95,d0,7)}${P(40,58,1.12,u0,-5)}
  ${P(93,19,.62,p0,16)}`,h0=(e,t,n,r,i=`#fff`)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,g0=(e,t,n)=>C`${v1(-13,-20,14,t,n)}<g fill=${t}>${P(-13,-5,.28,ch[e]?.forma??C``)}</g>`,_0=C`${h0(34,56,-20,g0(3,g1,`J`))}
  ${h0(54,49,-5,g0(0,`#e02f3a`,`Q`))}
  ${h0(80,53,13,C`${v1(-12,-20,15,g1,`A`)}
      <g fill=${g1}>${P(-15,-15,.34,ch[1].forma)}</g>`)}`,v0=(e,t,n,r,i,a)=>C`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,y0=C`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,b0=C`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${v0(38,36,.8,`#3b3350`,`#1d172c`,C``)}${v0(79,60,1.05,`#fffaf0`,`#d9bf8f`,y0)}`,x0=C`${h0(30,54,-14,C`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${P(0,0,.24,y1)}</g>`,`#7447d6`)}${h0(90,54,14,P(0,0,.42,x1))}${h0(60,47,0,P(0,0,.42,x1))}
  ${b1(60,8,.1)}${b1(106,12,.08,20)}${b1(14,14,.08,-14)}`,S0=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,C0=C`<g fill="none" stroke-linecap="round">
    <path d=${S0} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${S0} stroke="#22a355" stroke-width="18"></path>
    <path d=${S0} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${g1}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${g1}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,w0=C`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${P(60,45,1.02,d1)}${P(60,80,1.05,p1)}`,T0=C`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:C`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,E0=C`${P(97,26,.34,Ed,20)}
  ${b1(18,22,.13,-14)}${b1(108,60,.09,12)}
  ${P(54,37,.66,Td(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`,ev=(e,t,n)=>P(t,n,.26,pf[e]??C``),tv=C`<rect x="8" y="8" width="84" height="84" rx="8" fill="#7a3115"></rect>
  <rect x="64" y="12" width="25" height="51" rx="4" fill="#ffe9d6"></rect>
  ${ev(0,24,24)}${ev(1,50,24)}${ev(3,24,50)}${ev(4,50,50)}
  ${ev(2,24,76)}${ev(0,50,76)}${ev(1,76,76)}
  <g transform="translate(97 37) rotate(14)">
    <rect x="-14" y="-24" width="30" height="55" rx="6" fill="#000" opacity="0.22"></rect>
    ${P(0,-13.5,.28,pf[5]??C``)}${P(0,13.5,.28,pf[5]??C``)}
  </g>`,nv=C`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.75">
    <path d="M6 58 q5 -5 10 0 t10 0"></path><path d="M84 88 q5 -5 10 0 t10 0"></path>
    <path d="M52 12 q5 -5 10 0 t10 0"></path>
  </g>
  ${P(31,24,.72,Ec(1,2),-14)}${P(98,34,.62,Ec(3,3),-78)}
  ${P(22,84,.95,tl)}${P(58,60,1.18,Tc,-14)}`,rv=(e,t,n,r,i)=>C`<g transform=${`translate(${e} ${t}) rotate(${n}) scale(0.78)`}>
    <rect x="-46" y="-24" width="102" height="48" rx="9" fill="#1b2a86" opacity="0.55"></rect>${pl([r,i])}
  </g>`,iv=C`${rv(28,54,78,5,3)}${rv(92,54,102,4,2)}${rv(60,48,90,6,6)}`,av=(e,t,n,r=.21)=>P(t,n,r,rl[e]??C``),ov=C`${av(0,18,14)}${av(1,39,14)}${av(1,81,14)}${av(3,102,14)}
  ${av(2,28.5,32)}${av(4,91.5,32)}${av(0,13,48,.12)}${av(3,107,52,.12)}
  <path d="M60 31 V8" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 8"></path>
  ${P(60,68,.72,il)}${av(1,60,42,.2)}`,sv=C`<g transform="rotate(-6 56 50)">
    <rect x="17" y="13" width="78" height="78" rx="12" fill="#5e1259"></rect>
    <rect x="17" y="9" width="78" height="78" rx="12" fill="#fff"></rect>
    ${(hl.find(e=>e.nome===`um pato`)?.linhas??[]).flatMap((e,t)=>[...e].map((e,n)=>{let r=n+t>9,i=e===`.`?`#f1e3f3`:r?`#9c2a8f`:ml[e];return C`<rect x=${22+n*8.6} y=${14+t*8.6} width="7.8" height="7.8" rx="1.8" fill=${i}></rect>`}))}
  </g>
  ${P(98,60,.95,S1,24)}`,cv=C`<g transform="rotate(-5 60 50)">
    ${F(5,19,26,`#6470ad`,`#fff`,`P`)}${F(33,19,26,`#ffc62b`,`#3d2c00`,`A`)}
    ${F(61,19,26,`#1b8044`,`#fff`,`T`)}${F(89,19,26,`#1b8044`,`#fff`,`O`)}
    ${F(5,48,26,`#1b8044`,`#fff`,`G`)}${F(33,48,26,`#1b8044`,`#fff`,`A`)}
    ${F(61,48,26,`#1b8044`,`#fff`,`T`)}${F(89,48,26,`#1b8044`,`#fff`,`O`)}
  </g>
  ${b1(100,14,.18,14)}${b1(16,88,.12,-10)}`,lv=(e,t,n)=>C`<ellipse cx=${e} cy=${t} rx="16" ry="9.5" fill="#6b3410"></ellipse>
    ${n.map((n,r)=>{let[i,a]=[[-6,-1],[6,-2],[0,3],[-1,-5]][r%4];return P(e+i,t+a,1.05,_f(n))})}`,uv={sudoku:C1,minas:w1,frutas:E1,cacapalavras:e0,tintas:n0,caixas:r0,feira:a0,kobijong:l0,bicharada:m0,paciencia:_0,damas:b0,memoria:x0,cobrinha:C0,toupeiras:w0,blocos:T0,fliperama:E0,ladrilhos:tv,barquinhos:nv,domino:iv,bolhas:ov,escondido:sv,palpite:cv,mancala:C`${P(60,36,.86,hf)}
  <g transform="rotate(-4 60 76)">
    <rect x="4" y="56" width="112" height="42" rx="19" fill="#7a3f14"></rect>
    <rect x="4" y="52" width="112" height="42" rx="19" fill="#d98a42"></rect>
    ${lv(25,64,[0,1])}${lv(60,64,[2,3,4])}${lv(95,64,[5])}
    ${lv(25,83,[3,5,0,1])}${lv(60,83,[1])}${lv(95,83,[4,2,3])}
  </g>`,minigolfe:C`<path d="M2 72 Q30 50 62 56 T118 60 V84 Q60 104 2 86 Z" fill="#2a8a47"></path>
  <path d="M2 66 Q30 44 62 50 T118 54 V78 Q60 98 2 80 Z" fill="#8be05f"></path>
  <path d="M30 62 Q56 56 82 60 M22 76 Q56 68 96 74" stroke="#74cb4a" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <ellipse cx="82" cy="66" rx="13" ry="5.5" fill="#fff" opacity="0.7"></ellipse><ellipse cx="82" cy="66" rx="10.5" ry="4.2" fill="#1d1430"></ellipse>
  <path d="M82 66 V10" stroke="#fff" stroke-width="4" stroke-linecap="round"></path>
  <path d="M84 10 Q96 4 104 12 T118 14 L116 33 Q108 36 101 30 T84 32 Z" fill="#f5333f"></path>
  <path d="M41 74 L60 71" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0.1 7"></path>
  <ellipse cx="29" cy="84" rx="12" ry="4" fill="#1d5a30" opacity="0.5"></ellipse>
  <circle cx="28" cy="73" r="11.5" fill="#fff"></circle><g fill="#c5d0ea"><circle cx="31" cy="75" r="1.5"></circle><circle cx="26" cy="79" r="1.5"></circle>
  <circle cx="34" cy="70" r="1.5"></circle><circle cx="29" cy="69" r="1.5"></circle><circle cx="33" cy="80" r="1.5"></circle></g>
  ${P(14,48,2.1,th)}`,telhado:C`<circle cx="94" cy="24" r="14" fill="#fff3b0"></circle>
  <path d="M2 100 V52 H12 V40 L22 32 L32 40 V58 H46 V46 H60 V62 H78 V50 L88 42 L98 50 V60 H120 V100 H2 Z" fill="#7a3a8a" opacity="0.45"></path>
  <svg x="2" y="70" width="54" height="30" viewBox="0 90 54 30">${b_({numero:0,x:0,fim:50,y:93,coisas:[]})}</svg>
  <svg x="70" y="62" width="50" height="38" viewBox="-2 82 50 38">${b_({numero:1,x:0,fim:60,y:85,coisas:[]})}</svg>
  ${P(54,56,2.5,o1(0,!0),-12)}${P(92,47,1.7,w_,-14)}${P(18,50,1.4,w_,12)}`},dv=e=>S`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${uv[e]}
  </svg>`,fv=S`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${y1}</g>
</svg>`,pv=(e,t)=>C`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,mv=S`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${b1(24,26,.2,-14)}${b1(74,14,.11,10)}
  ${P(113,30,.5,p0,18)}
  ${T1(9,34,78,26,-12)}
  ${P(117,88,.92,u0,8)}
  ${C`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${pv(59,49)}${pv(89,49)}${pv(74,64)}${pv(59,79)}${pv(89,79)}
  </g>`}
  ${T1(4,59,106,12,10)}
</svg>`,hv={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function gv(e,t,n,r){let[i,a]=hv[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var _v={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},vv=e=>_v[e.toLowerCase()]??null,yv=24;function bv(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<yv||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}async function xv(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var Sv=800,Cv=1e3/60,wv={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,Tv))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,Tv),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/Sv*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/Cv,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function Tv(){wv.medir()}function Ev(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}function ey(e={}){if(document.documentElement.classList.contains(`kk-a11y-movimento`)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:Ev()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return wv.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var ty=600,ny=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function I(){ey()}var ry=e=>{ey({origem:e,quantidade:14,duracao:120,velocidade:.6})};function iy(...e){for(let t of e)t!==null&&(ry(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),ty))}function ay(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),ty)}}var oy=class extends pa{constructor(e){if(super(e),this.it=w,e.type!==da.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===w||e==null)return this._t=void 0,this.it=e;if(e===bi)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};oy.directiveName=`unsafeHTML`,oy.resultType=1;var sy=fa(oy),cy=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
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
`,"../../../packages/kit/icones/outline/arrows-horizontal.svg":`<!--
tags: [zoom, stretch, left, right, arrows, horizontal, navigation, flow, movement, route]
category: Arrows
version: "1.2"
unicode: "eb59"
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
  <path d="M7 8l-4 4l4 4" />
  <path d="M17 8l4 4l-4 4" />
  <path d="M3 12l18 0" />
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
`,"../../../packages/kit/icones/outline/backspace.svg":`<!--
tags: [delete, remove, eliminate, backspace, typography, writing, font, character, word]
category: Text
version: "1.0"
unicode: "ea2d"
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
  <path d="M20 6a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-11l-5 -5a1.5 1.5 0 0 1 0 -2l5 -5l11 0" />
  <path d="M12 10l4 4m0 -4l-4 4" />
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
`,"../../../packages/kit/icones/outline/send.svg":`<!--
tags: [message, mail, email, gmail, paper, airplane, aeroplane, send, contact, conversation]
category: Communication
version: "1.0"
unicode: "eb1e"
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
  <path d="M10 14l11 -11" />
  <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />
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
`,"../../../packages/kit/icones/outline/x.svg":`<!--
category: System
tags: [cancel, remove, delete, empty, close, x]
version: "1.0"
unicode: "eb55"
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
  <path d="M18 6l-12 12" />
  <path d="M6 6l12 12" />
</svg>
`}),ly={anotar:`pencil`,apagar:`eraser`,apagarLetra:`backspace`,bandeira:`flag`,desfazer:`arrow-back-up`,dica:`bulb`,enviar:`send`,embaralhar:`arrows-shuffle`,passar:`player-skip-forward`,pausar:`player-pause`,continuar:`player-play`,recomecar:`refresh`,sacudir:`arrows-horizontal`,subir:`stack-push`,trocar:`switch-horizontal`,voltar:`chevron-left`,xis:`x`};function uy(e){let t=ly[e],n=Object.entries(cy).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?w:S`<span class="jg__icone" aria-hidden="true">${sy(n)}</span>`}var dy=(e,t)=>S`<a class="jg__voltar" href=${e}>${uy(`voltar`)}${t}</a>`;function L(e,t,n=w,r=w){return S`<header class="jg__topo">
    ${dy(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function R(e){return S`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${dy(`#/home`,`Jogos`)} ${dv(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?S`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${uy(`continuar`)}${e.continuar.texto}</a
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
  </main>`}var fy=(e,t,n,r)=>S`<label
    ><input
      type="checkbox"
      name=${e}
      .checked=${n}
      @change=${e=>r(e.target.checked)}
    />
    ${t}</label
  >`;function z(e,t,n,r={}){return S`<button
    type="button"
    class="jg__botao"
    data-acao=${e}
    ?disabled=${r.desligado??!1}
    aria-pressed=${r.ligado??w}
    @click=${n}
  >
    ${uy(r.icone??e)}${t}
  </button>`}function B(e,t,n,r){return S`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
  </section>`}var py=`jogos_barquinhos_partida`,my=`jogos_barquinhos_tempos`,hy=()=>O(py),gy=e=>k(py,e),_y=4,vy={facil:{barcos:8,minimo:5,maximo:8},medio:{barcos:10,minimo:10,maximo:14},dificil:{barcos:13,minimo:16,maximo:40}},yy=e=>e.onde[0]===_y,by=(e,t)=>e.deitado?e.trilho*6+t:t*6+e.trilho;function xy(e,t,n){n.fill(0);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<i.tamanho;e+=1)n[by(i,t[r]+e)]=1}}function Sy(e,t,n){let r=t,i=t;for(;r>0&&n[by(e,r-1)]===0;)--r;for(;i+e.tamanho<6&&n[by(e,i+e.tamanho)]===0;)i+=1;return[r,i]}function Cy(e,t){let n=new Uint8Array(36);return xy(e.barcos,e.onde,n),Sy(e.barcos[t],e.onde[t],n)}var wy=e=>{let t=0;for(let n=0;n<e.length;n+=1)t=t*5+e[n];return t};function Ty(e,t){let n=e;for(let e=t.length-1;e>=0;--e)t[e]=n%5,n=Math.floor(n/5)}function Ey(e){let t=new Uint8Array(e.length),n=new Uint8Array(36),r=e.map((t,n)=>5**(e.length-1-n)),i=e.map(e=>e.deitado?1:6),a=e.map(e=>by(e,0));return(o,s)=>{Ty(o,t),xy(e,t,n);for(let c=0;c<e.length;c+=1){let l=i[c],u=r[c],d=t[c],{tamanho:f}=e[c],p=a[c]+d*l;for(let e=1;e<=d&&n[p-e*l]===0;e+=1)s(o-e*u);let m=p+(f-1)*l;for(let e=1;d+f+e<=6&&n[m+e*l]===0;e+=1)s(o+e*u)}}}function e2(e,t=1/0){let n=Ey(e.barcos),r=wy(e.onde),i=new Set([r]),a=[r],o=e=>{i.has(e)||(i.add(e),a.push(e))};for(let e=0;e<a.length;e+=1){if(a.length>t)return null;n(a[e],o)}let s=5**(e.barcos.length-1),c=a.filter(e=>Math.floor(e/s)===_y),l=new Map(c.map(e=>[e,0])),u=0,d=e=>{l.has(e)||(l.set(e,u),c.push(e))};for(let e=0;e<c.length;e+=1){let t=c[e];u=l.get(t)+1,n(t,d)}return l}function t2(e,t){let n=t.get(wy(e.onde));if(n===void 0||n===0)return null;for(let r=0;r<e.barcos.length;r+=1){let[i,a]=Cy(e,r);for(let o=i;o<=a;o+=1){let i=e.onde.with(r,o);if(t.get(wy(i))===n-1)return[r,o]}}return null}function n2(e,t){let n=[{deitado:!0,tamanho:2,trilho:2}],r=[M(2,t)],i=new Uint8Array(36);for(let a=0;a<200&&n.length<e;a+=1){xy(n,r,i);let e=t()<.45,a=t()<.35?3:2,o=M(6,t);if(e&&o===2)continue;let s={deitado:e,tamanho:a,trilho:o},c=M(6-a+1,t);Array.from({length:a},(e,t)=>by(s,c+t)).every(e=>i[e]===0)&&(n.push(s),r.push(c))}return n.length===e?{barcos:n,onde:r}:null}var r2=12e3;function i2(e,t){let{barcos:n,minimo:r,maximo:i}=vy[e];for(;;){let a=n2(n,t),o=a===null?null:e2(a,r2);if(a===null||o===null)continue;let s=0;for(let e of o.values())e<=i&&(s=Math.max(s,e));if(s<r)continue;let c=[...o].flatMap(([e,t])=>t===s?[e]:[]),l=new Uint8Array(n);Ty(c[M(c.length,t)],l);let u=[...l];return{nivel:e,barcos:[...a.barcos],inicio:u,onde:[...u],feitas:[],minimo:s,segundos:0,dicas:0}}}function a2(e,[t,n]){if(yy(e)||e.barcos[t]===void 0||e.onde[t]===n)return!1;let[r,i]=Cy(e,t);return n<r||n>i?!1:(e.onde[t]=n,e.feitas.push([t,n]),!0)}function o2(e){e.onde=[...e.inicio],e.feitas=[]}function s2(e){let t=e.feitas.slice(0,-1);o2(e);for(let n of t)a2(e,n)}var c2={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},l2=40,u2=6*l2,d2=u2+28,f2=.15,p2=null,m2=null,h2=null,g2=``,_2=!1;function v2(){h2=m2=p2=null,g2=``,_2=!1}var y2=()=>document.querySelector(`.bq__barco[data-barco="0"]`);function b2(e,t){for(let e of y2()?.getAnimations()??[])e.cancel();gy(i2(e,Math.random)),v2(),y(`barquinhos/jogar`),t()}function x2(e,t){let n=(t+e.tamanho/2)*l2,r=(e.trilho+.5)*l2;return e.deitado?`translate(${n}px, ${r}px)`:`translate(${r}px, ${n}px) rotate(-90deg)`}function S2(e){if(ny())return;let t=e.barcos[0];requestAnimationFrame(()=>{y2()?.animate([{transform:x2(t,e.onde[0])},{transform:x2(t,6.5)}],{duration:700,easing:`ease-in`,fill:`forwards`})})}function C2(e,t,n){let r=a2(e,t);return n(),r?(m2=null,g2=``,yy(e)&&(e.dicas===0&&(_2=ph(my,e.nivel,e.segundos)),S2(e),I()),gy(e),!0):!1}function w2(e,t,n){t(e),m2=null,g2=``,gy(e),n()}function T2(e,t){let n=t.currentTarget.getBoundingClientRect(),r=d2/n.width/l2;return(e.deitado?t.clientX-n.left:t.clientY-n.top)*r}function E2(e,t){let n=t.target.closest(`[data-barco]`);if(n===null||yy(e)||t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let r=Number(n.dataset.barco),[i,a]=Cy(e,r),o=e.onde[r];p2={i:r,origem:T2(e.barcos[r],t)-o,de:i,ate:a,onde:o,andou:!1}}function e4(e,t,n){if(p2===null||!t.isPrimary)return;let r=T2(e.barcos[p2.i],t)-p2.origem;Math.abs(r-e.onde[p2.i])>f2&&(p2.andou=!0),p2.onde=Math.min(Math.max(r,p2.de),p2.ate),n()}function t4(e,t){let n=p2;if(p2=null,n===null)return;let r=n.de===n.ate;!n.andou&&m2?.[0]===n.i?C2(e,m2,t):(r?g2=`Este barco está preso: abra espaço para ele.`:n.andou||(g2=`Arraste o barco para a frente ou para trás.`),C2(e,[n.i,Math.round(n.onde)],t))}function n4(e){let t=hy(),n=j(my);return R({jogo:`barquinhos`,classe:`bq`,nome:`Barquinhos`,regra:`A marina lotou, e o barco amarelo quer sair para o mar. Arraste os outros para abrir caminho: cada um só anda para a frente e para trás. Toda marina tem saída.`,continuar:t!==null&&!yy(t)&&t.feitas.length>0?{href:`#/barquinhos/jogar`,texto:`Continuar: ${c2[t.nivel]}`}:null,escolhas:Object.keys(vy).map(t=>{let r=n[t];return{id:t,nome:c2[t],detalhe:r===void 0?`${vy[t].barcos} barcos`:A(r),escolher:()=>b2(t,e)}})})}var r4=[[30,26],[142,14],[205,62],[66,98],[168,118],[22,172],[112,186],[212,206],[60,226]].map(([e,t])=>C`<path class="bq__onda" d=${`M${e} ${t} q5 -5 10 0 t10 0 t10 0`}></path>`),i4=C`<rect class="bq__deque" x=${-14} y=${-14} width=${d2} height=${d2} rx="16"></rect>
  ${Array.from({length:11},(e,t)=>{let n=-14+(t+1)*(d2/12);return C`<path class="bq__tabua" d=${`M${n} -14 V${d2} M-14 ${n} H${d2}`}></path>`})}
  <rect class="bq__agua" x="-2" y="-2" width=${u2+4} height=${u2+4} rx="8"></rect>
  <rect class="bq__agua" x=${u2-2} y=${2*l2+1} width=${18} height=${38}></rect>
  ${r4}
  <path class="bq__rumo" d=${`M${u2-26} ${2.5*l2} h22 m-9 -9 l9 9 l-9 9`}></path>
  <g transform=${`translate(${u2+6} ${2*l2-2})`}>${tl}</g>
  <g transform=${`translate(${u2+6} ${3*l2+2})`}>${tl}</g>`;function a4(e,t){let n=N(e.feitas.length,`jogada`,`jogadas`),r=yy(e);return S`<main class="jg bq" data-jogo="barquinhos">
    ${L(`#/barquinhos`,`Menu`,n,A(e.segundos))}
    <svg
      class="bq__marina jg__toque"
      viewBox="${-14} ${-14} ${d2} ${d2}"
      role="group"
      aria-label="A marina, de 6 filas por 6 colunas. A saída fica à direita da fila 3."
      @pointerdown=${t=>E2(e,t)}
      @pointermove=${n=>e4(e,n,t)}
      @pointerup=${()=>t4(e,t)}
      @pointercancel=${()=>{p2=null,t()}}
    >
      ${i4}
      ${m2===null?w:C`<g class="bq__sombra" style=${`transform:${x2(e.barcos[m2[0]],m2[1])}`}
              >${Ec(m2[0],e.barcos[m2[0]].tamanho)}</g>`}
      ${e.barcos.map((t,n)=>{let i=e.onde[n],a=p2?.i===n;return C`<g class="bq__barco" role="button" tabindex=${r?-1:0} aria-label=${function(e,t,n){let[r,i]=e.deitado?[`fila`,`colunas`]:[`coluna`,`filas`];return`Barco ${el(t)}, na ${r} ${e.trilho+1}, ${i} ${n+1} a ${n+e.tamanho}`}(t,n,i)}
          data-barco=${n} data-onde=${i} ?data-dica=${m2?.[0]===n} ?data-dedo=${a}
          style=${`transform:${x2(t,a&&p2!==null?p2.onde:i)}`}>
          <rect class="bq__foco" x=${-t.tamanho*20+1} y="-19" width=${t.tamanho*40-2} height="38" rx="9"></rect>
          ${Ec(n,t.tamanho)}</g>`})}
    </svg>
    ${r?B(`Para o mar!`,`Em ${A(e.segundos)}${_2?`, o seu melhor tempo`:``}. Foram ${n}, e ${e.feitas.length<=e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>b2(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${g2}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>w2(e,s2,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){h2??=e2(e),m2=h2===null?null:t2(e,h2),g2=`Toque no barco que pisca, e ele vai para onde está a sombra.`,e.dicas+=1,gy(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>w2(e,o2,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var o4={id:`barquinhos`,nome:`Barquinhos`,frase:`A marina lotou: abra caminho para o barco amarelo sair.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?hy():null;return n===null?n4(t):a4(n,t)},esquecer:v2,bater:()=>{let e=hy();return e===null||yy(e)||p2!==null?!1:(e.segundos+=1,gy(e),!0)},tecla:(e,t)=>{let n=hy(),r=document.activeElement?.closest(`[data-barco]`),i=vv(e);if(n===null||!r||i===null)return!1;let a=Number(r.dataset.barco),o=i===`direita`||i===`esquerda`;if(n.barcos[a]?.deitado!==o)return!0;let s=i===`direita`||i===`baixo`?1:-1;return C2(n,[a,n.onde[a]+s],t),!0}},s4=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),c4=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],l4=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],u4=c4.map(([e,t],n)=>({nome:t,cor:l4[n%l4.length]??l4[0],svg:Object.entries(s4).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),d4=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:u4.find(t=>t.nome===e)?.svg??``})),f4=`jogos_bicharada_partida`,p4=`jogos_bicharada_opcoes`,m4=`jogos_bicharada_recordes`,h4={jogadores:1,mostrarLugares:!1},g4=()=>O(f4),_4=e=>k(f4,e),v4=()=>({...h4,...O(p4)}),y4=e=>k(p4,e),b4=()=>O(m4)??{},x4={facil:6,medio:8,dificil:10};function S4(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var C4=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function w4(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of C4[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var T4=e=>e*(e+1)/2,E4=e=>e.monte.length===0;function e3(e){let t=e.monte[0];return t===void 0?null:S4(t,e.giro)}function t3(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(w4(e.mesa,t,S4(n,i))>0)return i}return null}var n3=e=>e.mesa.some((t,n)=>t3(e,n)!==null);function r3(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function i3(e,t){let n=e.monte[0],r=e3(e);if(n===void 0||r===null)return!1;let i=w4(e.mesa,t,r);if(i===0)return!1;let a=T4(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,r3(e),!0}function a3(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function o3(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=w4(e.mesa,r,S4(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function s3(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function c3(e,t,n){let r=x4[e],i=s3(r,n),a=Array.from({length:24},()=>s3(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var l3=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],u3=e=>l3.find(([t])=>t===e)?.[1]??e,d3=e=>`Jogador ${e+1}`,f3=e=>N(e,`ponto`,`pontos`),p3=null,m3=!1;function h3(){p3=null,m3=!1}function g3(e,t,n){_4(c3(e,t,Math.random)),h3(),y(`bicharada/jogar`),n()}function _3(e,t,n){E4(e)||(p3=null,t(),E4(e)&&I(),E4(e)&&e.pontos.length===1&&e.ajudas===0&&(m3=function(e,t){let n=b4();return(n[e]??0)>=t?!1:(k(m4,{...n,[e]:t}),!0)}(e.nivel,e.pontos[0]??0)),_4(e),n())}var v3=[`em cima`,`à direita`,`embaixo`,`à esquerda`],y3=e=>e.map((e,t)=>`${d4[e]?.nome??``} ${v3[t]??``}`).join(`, `);function b3(e){let t=e.map(e=>d4[e]?.cor??``);return S`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>S`<i>${sy(d4[e]?.svg??``)}</i>`)}</span
  >`}function x3(e){let t=v4(),n=g4(),r=b4();return R({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!E4(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${u3(n.nivel)}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{y4({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:l3.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>g3(n,t.jogadores,e)}}),extra:S`<div class="jg__opcoes jg__largura">
      ${fy(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{y4({...t,mostrarLugares:n}),e()})}
    </div>`})}function S3(e){let t=e.pontos.length===1;return S`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>S`<li aria-current=${!t&&!E4(e)&&r===e.vez?`true`:w}>
          ${t?w:S`<small>${d3(r)}</small>`}
          <strong>${t?f3(n):n}</strong>
        </li>`)}
  </ol>`}function C3(e,t,n){let r=e.historico.at(-1)?.casa;return S`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?t3(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return S`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:y3(i)}`}
        data-i=${a}
        data-lugar=${s??w}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===p3}
        @click=${()=>{o!==null&&(o===e.giro?_3(e,()=>i3(e,a),n):t&&_3(e,()=>{e.giro=o},n))}}
      >
        ${i===null?w:b3(i)}
      </button>`})}
  </div>`}function w3(e,t,n){return S`<div class="bc__mao jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>_3(e,()=>a3(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${y3(t)}`}
        @click=${()=>_3(e,()=>function(e){e.giro=(e.giro+1)%4}(e),n)}
      >
        ${b3(t)}
      </button>
      ${n3(e)?z(`dica`,`Dica`,()=>_3(e,()=>{p3=o3(e)},n)):S`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>_3(e,()=>function(e){let t=e.monte[0];return t===void 0||n3(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),r3(e),!0)}(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function T3(e){if(e.pontos.length===1)return`Você fez ${f3(e.pontos[0]??0)}${m3?`, o seu recorde`:``}.`;let t=function(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}(e),n=t.map(d3).join(` e `),r=f3(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function E3(e,t){let n=e3(e);return S`<main class="jg bc" data-jogo="bicharada">
    ${L(`#/bicharada`,`Menu`,u3(e.nivel),N(e.monte.length,`carta`,`cartas`))}
    ${S3(e)} ${C3(e,v4().mostrarLugares,t)}
    ${n===null?B(`Acabaram as cartas!`,T3(e),`Jogar outra`,()=>g3(e.nivel,e.pontos.length,t)):w3(e,n,t)}
  </main>`}var e6=500;function t6(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>e6?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var n6=`jogos_blocos_recordes`,r6=1.8,i6=3.2,a6=12.5,o6=5.5,s6=8,c6=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],l6=e=>e.larga>0?30:19,u6=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),d6=e=>c6[e%c6.length].flatMap(e=>Array.from({length:s6},(t,n)=>Number(e[n])||0)),f6=e=>({x:e,y:126.2,vx:0,vy:0});function p6(e){e.bolas=[f6(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}var m6=e=>e.vidas<=0;function h6(e,t){let n=l6(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function g6(e,t){let n=e.bolas[0];if(!e.pronta||!n||m6(e))return;let r=(t()-.5)*.9;n.vx=u6(e)*Math.sin(r),n.vy=-u6(e)*Math.cos(r),e.pronta=!1}function _6(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%s6*a6,a=14+Math.floor(r/s6)*o6,o=t.x-Math.min(i+a6,Math.max(i,t.x)),s=t.y-Math.min(a+o6,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+a6/2,y:a})}return}}}function v6(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function y6(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=u6(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(r6,t.x)),t.y=Math.max(r6,t.y);let s=l6(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=u6(e)*Math.sin(n),t.vy=-u6(e)*Math.cos(n),t.y=126.2}_6(e,t,r)}function b6(e,t,n){for(let r=t;r>0&&!e.pronta&&!m6(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)y6(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-r6<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=l6(e)/2+3;return r&&v6(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=d6(e.fase),p6(e)):e.bolas.length===0&&(--e.vidas,p6(e))}}var x6={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},S6=null,C6=null;function w6(){C6?.parar(),S6=C6=null}function T6(e){C6?.parar(),S6={jogo:function(){let e={fase:0,blocos:d6(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return p6(e),e}(),parada:!1,recorde:!1},C6=t6(t=>{let n=S6;if(n===null||n.parada||n.jogo.pronta||m6(n.jogo))return;let{fase:r}=n.jogo;b6(n.jogo,t,Math.random),m6(n.jogo)&&(n.recorde=mh(n6,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&I(),e()},()=>{S6!==null&&(S6.parada=!0),e()}),e()}function E6(e,t){S6===null||S6.parada||(h6(S6.jogo,e),t())}function eb(e){S6!==null&&(S6.parada=!1,g6(S6.jogo,Math.random),e())}function tb(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var nb=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`];function rb(e){S6===null&&T6(e);let t=S6,n=t.jogo,r=l6(n)/2;return S`<main class="jg qb" data-jogo="blocos">
    ${L(`#/blocos`,`Menu`,`${n.pontos} pontos`,N(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>E6(tb(t),e)}
      @pointermove=${t=>E6(tb(t),e)}
      @pointerup=${()=>eb(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:C`<rect class="qb__bloco" data-toques=${e}
              fill=${nb[Math.floor(t/8)%nb.length]}
              x=${t%8*a6+.5}
              y=${14+Math.floor(t/8)*o6+.5}
              width=${a6-1} height=${o6-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>C`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${x6[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${i6}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>C`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${r6}></circle>`)}
    </svg>
    ${m6(n)?B(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>T6(e)):S`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}var ib={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?rb(t):function(e){let t=j(n6).jogo;return R({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{w6(),y(`blocos/jogar`),e()}}]})}(t),esquecer:w6,tecla:(e,t)=>{if(e===` `)eb(t);else if(e===`ArrowLeft`&&S6)E6(S6.jogo.raquete-7,t);else if(e===`ArrowRight`&&S6)E6(S6.jogo.raquete+7,t);else return!1;return!0}},ab={},ob=fa(class extends pa{constructor(){super(...arguments),this.ot=ab}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return bi}else if(this.ot===t)return bi;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),sb=`jogos_bolhas_partida`,cb=`jogos_bolhas_sopros`,lb=()=>O(sb),ub=e=>k(sb,e),db={facil:{cores:4,filas:6,folga:8},medio:{cores:5,filas:7,folga:7},dificil:{cores:6,filas:8,folga:6}},fb=5*Math.sqrt(3),pb=5+11*fb+5+.6,mb={x:50,y:pb+13},hb=1.36,gb=3,_b=e=>Math.floor(e/10),vb=(e,t)=>e>=0&&e<=12&&t>=0&&t<10-e%2;function yb(e,t){let n=_b(e);return[5+e%10*5*2+n%2*5,5+(n+t)*fb]}function bb(e){let t=_b(e),n=e%10,r=t%2==0?-1:0;return[[t,n-1],[t,n+1],[t-1,n+r],[t-1,n+r+1],[t+1,n+r],[t+1,n+r+1]].flatMap(([e,t])=>vb(e,t)?[e*10+t]:[])}function xb(e,t){let n=new Set(e.filter(t));for(let e of n)for(let r of bb(e))t(r)&&n.add(r);return n}var Sb=.5,Cb=8.4**2;function wb(e,t){let n=Math.min(Math.max(t,-1.36),hb),r=e.casas.flatMap((t,n)=>t===0?[]:[yb(n,e.desceu)]),i=5+e.desceu*fb,a=[[mb.x,mb.y]],{x:o,y:s}=mb,c=Math.sin(n)*Sb,l=Math.cos(n)*Sb;for(;s>i&&!r.some(([e,t])=>(e-o)**2+(t-s)**2<Cb);)o+=c,s-=l,o>=5&&o<=95||(o=o<5?5:95,c=-c,a.push([o,s]));let u=0,d=1/0;for(let t=0;t<130;t+=1){if(!vb(_b(t),t%10)||(e.casas[t]??0)!==0||t>=10&&!bb(t).some(t=>(e.casas[t]??0)!==0))continue;let[n,r]=yb(t,e.desceu),i=(n-o)**2+(r-s)**2;i>=d||(d=i,u=t)}return{caminho:[...a,yb(u,e.desceu)],casa:u}}var Tb=e=>[...new Set(e)].filter(e=>e!==0).sort((e,t)=>e-t);function Eb(e,t){let n=Tb(e);return n[M(n.length,t)]??1}function e8(e,t){let{cores:n,filas:r,folga:i}=db[e],a=Array.from({length:130},()=>0);for(let e=0;e<r*10;e+=1){if(!vb(_b(e),e%10))continue;let r=bb(e).filter(e=>a[e]!==0);a[e]=r.length>0&&t()<.3?a[r[M(r.length,t)]]:1+M(n,t)}return{nivel:e,casas:a,desceu:0,folga:i,vez:Eb(a,t),proxima:Eb(a,t),sopradas:0,estado:`jogando`}}var t8=e=>e.casas.filter(e=>e!==0).length;function n8(e,t,n){if(e.estado!==`jogando`)return null;let r=wb(e,t),i=e.vez,a=[...e.casas];a[r.casa]=i;let o=[...xb([r.casa],e=>a[e]===i)],s=o.length>=gb?o:[];for(let e of s)a[e]=0;let c=function(e){let t=xb(Array.from({length:10},(e,t)=>t),t=>(e[t]??0)!==0);return e.flatMap((e,n)=>e!==0&&!t.has(n)?[n]:[])}(a);for(let e of c)a[e]=0;e.casas=a,e.sopradas+=1;let l=!1;s.length===0&&(--e.folga,e.folga===0&&(l=!0,e.desceu+=1,e.folga=db[e.nivel].folga));let u=Tb(a);return e.vez=u.includes(e.proxima)?e.proxima:Eb(a,n),e.proxima=Eb(a,n),u.length===0?e.estado=`ganhou`:a.some((t,n)=>t!==0&&_b(n)+e.desceu>=12)&&(e.estado=`perdeu`),{...r,cor:i,estouram:s,caem:c,teto:l}}var r8={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},i8=mb.y+21,a8={x:15,y:mb.y+9},o8=.24,s8=550,c8=.05,l8=null,u8=null,d8,f8=``,p8=!1;function m8(){u8=l8=null,clearTimeout(d8),f8=``,p8=!1}function h8(e,t){ub(e8(e,Math.random)),m8(),y(`bolhas/jogar`),t()}var g8=([e,t],[n,r])=>Math.hypot(n-e,r-t);function _8({caminho:e}){let t=e.map((t,n)=>n===0?0:g8(e[n-1],t)),n=t.reduce((e,t)=>e+t,0),r=0,i=e.map(([e,i],a)=>(r+=t[a],{transform:`translate(${e}px, ${i}px)`,offset:Math.min(r/n,1)})),a=n/o8;return requestAnimationFrame(()=>{document.querySelector(`.bh__voo`)?.animate(i,{duration:a,fill:`forwards`})}),a}function v8({caem:e,teto:t}){return e.length===1?`Mais uma caiu junto!`:e.length>1?`Caíram ${e.length} de uma vez!`:t?`O teto desceu.`:``}function y8(e,t,n){if(u8?.voando)return;let r=e.casas,{desceu:i}=e,a=n8(e,t,Math.random);if(a===null)return;l8=null,f8=``,e.estado===`ganhou`&&(p8=ph(cb,e.nivel,e.sopradas)),ub(e);let o=()=>{f8=v8(a),e.estado===`ganhou`&&I(),n()};if(clearTimeout(d8),ny()){u8=null,o();return}let s={sopro:a,antes:r,desceu:i,vez:e.sopradas,voando:!0};u8=s,n(),d8=setTimeout(()=>{s.voando=!1,o(),d8=setTimeout(()=>{u8=null,n()},s8)},_8(a))}function b8(e,t){e.estado!==`jogando`||u8?.voando||(function(e){[e.vez,e.proxima]=[e.proxima,e.vez]}(e),ub(e),t())}function x8(e){let t=e.currentTarget.getBoundingClientRect(),n=100/t.width,r=(e.clientX-t.left)*n-mb.x,i=mb.y-(e.clientY-t.top)*n;return i<5?null:Math.min(Math.max(Math.atan2(r,i),-hb),hb)}function S8(e,t,n){!t.isPrimary||e.estado!==`jogando`||t.pointerType!==`mouse`&&t.buttons===0||(l8=x8(t),n())}function C8(e,t,n){if(!t.isPrimary||t.button!==0)return;let r=x8(t);r===null?(l8=null,n()):y8(e,r,n)}function w8(e){let t=lb(),n=j(cb);return R({jogo:`bolhas`,classe:`bh`,nome:`Bolhas`,regra:`Mire com o dedo e solte: o polvo sopra a bolha, que pode bater nas paredes. Três ou mais iguais juntas estouram, e o que fica solto cai. Limpe tudo antes que as bolhas passem da linha.`,continuar:t!==null&&t.estado===`jogando`&&t.sopradas>0?{href:`#/bolhas/jogar`,texto:`Continuar: ${N(t8(t),`bolha`,`bolhas`)} no teto`}:null,escolhas:Object.keys(db).map(t=>{let r=n[t];return{id:t,nome:r8[t],detalhe:r===void 0?`${db[t].cores} cores`:`em ${N(r,`sopro`,`sopros`)}`,escolher:()=>h8(t,e)}})})}var T8=e=>C`<use href=${`#bh-${e}`} transform="scale(0.1)"></use>`,E8=(e,t)=>e.map((e,n)=>{if(e===0)return w;let[r,i]=yb(n,t);return C`<g class="bh__bolha" style=${`transform:translate(${r}px, ${i}px)`}>${T8(e)}</g>`});function ex({sopro:e,antes:t,desceu:n}){let r=(r,i)=>{let[a,o]=yb(r,n);return C`<g class=${i} transform=${`translate(${a} ${o})`}
      ><g>${T8(r===e.casa?e.cor:t[r])}</g></g>`};return C`${e.estouram.map(e=>r(e,`bh__estoura`))}
    ${e.caem.map(e=>r(e,`bh__cai`))}`}function tx(e,t){let n=u8?.voando??!1,r=n&&u8!==null?u8.antes:e.casas,i=n&&u8!==null?u8.desceu:e.desceu,a=r.filter(e=>e!==0).length,o=e.estado!==`jogando`&&!n;return S`<main class="jg bh" data-jogo="bolhas">
    ${L(`#/bolhas`,`Menu`,N(a,`bolha`,`bolhas`),N(e.sopradas,`sopro`,`sopros`))}
    <svg
      class="bh__mar jg__toque"
      style=${`--razao:${100/i8}`}
      viewBox="0 0 ${100} ${i8}"
      role="img"
      aria-label=${`Bolhas no teto: ${a}.`}
      data-bolhas=${a}
      data-sopradas=${e.sopradas}
      ?data-ocupado=${n}
      @pointerdown=${n=>S8(e,n,t)}
      @pointermove=${n=>S8(e,n,t)}
      @pointerup=${n=>C8(e,n,t)}
      @pointerleave=${()=>{l8=null,t()}}
    >
      <defs>${ob([],()=>rl.map((e,t)=>C`<g id=${`bh-${t+1}`}>${e}</g>`))}</defs>
      <rect class="bh__fundo" y=${pb} width=${100} height=${i8-pb}></rect>
      <rect class="bh__teto" y="-2" width=${100} height=${yb(0,i)[1]-5+2} rx="1.5"></rect>
      <line class="bh__linha" x1="0" x2=${100} y1=${pb} y2=${pb}></line>
      ${E8(r,i)}
      ${l8===null||n||o?w:function(e,t){let{caminho:n}=wb(e,t),r=e.nivel!==`dificil`,i=r?n:n.slice(0,2),[a,o]=n.at(-1);return C`<polyline class="bh__guia" points=${i.map(([e,t])=>`${e},${t}`).join(` `)}></polyline>
    ${r?C`<g class="bh__sombra" transform=${`translate(${a} ${o})`}>${T8(e.vez)}</g>`:w}`}(e,l8)}
      ${u8===null||n?w:Ca(u8.vez,ex(u8))}
      <g transform=${`translate(${mb.x} ${mb.y+11.5}) scale(0.24)`}>${il}</g>
      ${o?w:C`<g transform=${`translate(${mb.x} ${mb.y})`}>${T8(e.vez)}</g>
              <g class="bh__proxima" @pointerup=${n=>{n.stopPropagation(),b8(e,t)}}>
                <rect x=${a8.x-12} y=${a8.y-9} width="24" height="20" rx="5"></rect>
                <g transform=${`translate(${a8.x} ${a8.y-1.6}) scale(0.8)`}>${T8(e.proxima)}</g>
                <text x=${a8.x} y=${a8.y+8.4}>depois</text>
              </g>
              <g class="bh__folga">
                ${Array.from({length:db[e.nivel].folga},(t,n)=>C`<circle cx=${77+n%4*5.4} cy=${a8.y-5+Math.floor(n/4)*5} r="1.9"
                      ?data-gasta=${n>=e.folga}></circle>`)}
                <text x="85.1" y=${a8.y+8.4}>até descer</text>
              </g>`}
      ${n&&u8!==null?C`<g class="bh__voo" style=${`transform:translate(${mb.x}px, ${mb.y}px)`}>${T8(u8.sopro.cor)}</g>`:w}
    </svg>
    ${o?B(e.estado===`ganhou`?`Tudo limpo!`:`As bolhas passaram da linha`,e.estado===`ganhou`?`Em ${N(e.sopradas,`sopro`,`sopros`)}${p8?`, o seu recorde`:``}.`:`Ainda havia ${N(a,`bolha`,`bolhas`)} no teto.`,`Jogar outra`,()=>h8(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${f8}</p>
            <div class="jg__acoes jg__largura">
              ${z(`trocar`,`Trocar a bolha`,()=>b8(e,t))}
            </div>`}
  </main>`}var nx={id:`bolhas`,nome:`Bolhas`,frase:`Mire, sopre e estoure três iguais até limpar o teto.`,grupo:`Reflexo`,tela:(e,t)=>{let n=e===`jogar`?lb():null;return n===null?w8(t):tx(n,t)},esquecer:m8,tecla:(e,t)=>{let n=lb();if(n===null||n.estado!==`jogando`)return!1;if(e===`ArrowLeft`||e===`ArrowRight`)l8=Math.min(Math.max((l8??0)+(e===`ArrowLeft`?-.05:c8),-hb),hb),t();else if(e===`ArrowDown`)b8(n,t);else if(e===`ArrowUp`||e===` `&&!document.activeElement?.matches(`a, button`))y8(n,l8??0,t);else return!1;return!0}},rx=`jogos_cacapalavras_partida`,ix=`jogos_cacapalavras_tempos`,ax=`jogos_cacapalavras_tema`,ox=()=>O(rx),sx=e=>k(rx,e),cx=()=>O(ax),lx=e=>k(ax,e),ux=/[̀-ͯ]/g;function dx(e){return e.normalize(`NFD`).replace(ux,``)}var fx=[1,0],px=[0,1],mx=[fx,px,[1,1],[1,-1]],hx=[...mx,...mx.map(([e,t])=>[-e,-t])],gx={facil:{lado:8,palavras:6,passos:[fx,px]},medio:{lado:10,palavras:9,passos:mx},dificil:{lado:12,palavras:12,passos:hx}},_x=e=>dx(e).toUpperCase();function vx(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function yx(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of hx)for(let n=1;n<r;n+=1){let c=vx(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}function bx(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of hx)vx(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function xx(e,t,n,r){for(let[i,a]of hx)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&vx(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var Sx=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,Cx=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function wx(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[M(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=vx(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[M(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function Tx(e,t,n,r){let i=[];for(let a of hh(e.palavras,r)){if(i.length===t)break;let e=_x(a),r=i.map(_x).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}function Ex(e,t,n){let{lado:r,palavras:i,passos:a}=gx[e];for(;;){let o=Tx(t,i,r,n),s=o.map(_x),c=wx(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...Cx];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=hh([...Sx],n).find(t=>(l[e]=t,!d.some(t=>xx(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>bx(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}var e5=e=>e.palavras.every(e=>e.achada);function t5(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}var n5=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),r5=[n5(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),n5(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),n5(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),n5(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),n5(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),n5(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),n5(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),n5(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),n5(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),n5(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),n5(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),n5(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],i5={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},a5=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],V=null,o5=null,s5=!1,c5=0;function l5(){o5=V=null,s5=!1,c5=0}var u5=e=>r5.find(t=>t.id===e);function d5(e,t){sx(Ex(e,u5(cx())??r5[M(r5.length,Math.random)],Math.random)),l5(),y(`cacapalavras/jogar`),t()}function f5(e,t,n){V=null,t5(e,t,n)!==null&&(e5(e)&&(e.dicas===0&&(s5=ph(ix,e.nivel,e.segundos)),I()),sx(e))}function p5(e,t,n){n===null?V={de:t,ate:t,dedo:!1}:n===t?V=null:f5(e,n,t)}function m5(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function h5(e,t,n){if(e5(e)||t.button!==0)return;let{lado:r}=gx[e.nivel],[i,a]=m5(t,r);t.currentTarget.setPointerCapture(t.pointerId),o5=V===null?null:V.de;let o=a*r+i;c5=o,V={de:o,ate:o,dedo:!0},n()}function g5(e,t,n){if(!V?.dedo)return;let{lado:r}=gx[e.nivel],i=yx(V.de,...m5(t,r),r);i!==V.ate&&(o5=null,V.ate=i,n())}function _5(e,t){if(!V?.dedo)return;let{de:n,ate:r}=V;n===r?p5(e,n,o5):f5(e,n,r),o5=null,t()}function v5(e){let t=ox(),n=j(ix),r=u5(cx())?.id??null;return R({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!e5(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${u5(t.tema)?.nome??``}, ${i5[t.nivel][0]}`}:null,escolhas:Object.keys(gx).map(t=>{let r=n[t];return{id:t,nome:i5[t][0],detalhe:r===void 0?i5[t][1]:A(r),escolher:()=>d5(t,e)}}),extra:S`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...r5].map(t=>S`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{lx(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}function y5(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return C`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var b5=e=>[e.casas[0],e.casas.at(-1)];function x5(e,t){let{lado:n}=gx[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return S`<main class="jg cp" data-jogo="cacapalavras">
    ${L(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,A(e.segundos))}
    <h1 class="cp__tema">${u5(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>h5(e,n,t)}
      @pointermove=${n=>g5(e,n,t)}
      @pointerup=${()=>_5(e,t)}
      @pointercancel=${()=>{V=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?y5(...b5(e),n,a5[t%a5.length]):w)}
        ${V===null?w:y5(V.de,V.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>S`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===c5?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||e5(e)||(p5(e,a,V?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>S`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${a5[t%a5.length]}`}
          >
            ${e.nome}${e.achada?S`<span class="cp__oculto">, achada</span>`:w}
          </li>`)}
    </ul>
    ${e5(e)?B(`Achou todas!`,`Em ${A(e.segundos)}${s5?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>d5(e.nivel,t)):S`<div class="jg__acoes jg__largura">
            ${z(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==V?.de)??r[0];if(n===void 0)return;let i=n.casas[0];V={de:i,ate:i,dedo:!1},c5=i,e.dicas+=1,sx(e),t()})}
          </div>`}
  </main>`}var S5={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?ox():null;return n===null?v5(t):x5(n,t)},esquecer:l5,bater:()=>{let e=ox();return e===null||e5(e)?!1:(e.segundos+=1,sx(e),!0)},tecla:(e,t)=>{let n=ox(),r=e.startsWith(`Arrow`)?vv(e):null;if(n===null||r===null)return!1;let{lado:i}=gx[n.nivel],a=gv(c5,r,i,i);return a!==null&&(c5=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},C5=`jogos_caixas_partida`,w5=`jogos_caixas_tempos`,T5=()=>O(C5),E5=e=>k(C5,e),e7={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},t7=[`cima`,`direita`,`baixo`,`esquerda`],n7=e=>(e+2)%4,r7=e=>e.caixas.every(t=>e.alvos.includes(t)),i7=(e,t)=>t!==null&&!e.paredes.includes(t);function a7(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of t7){let a=gv(i,t,e.largura,e.altura);!i7(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function o7(e,t){let n=a7(e,t);return n!==null&&(e.gente=t),n}function s7(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=gv(r,t7[n7(t7.indexOf(n))],e.largura,e.altura),a=gv(r,n,e.largura,e.altura);if(!i7(e,i)||!i7(e,a)||e.caixas.includes(a))return null;let o=a7(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function c7(e,t){let n=gv(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?s7(e,[r,t]):o7(e,n)}function l7(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function u7(e){let t=e.feitas.slice(0,-1);l7(e);for(let n of t)s7(e,n)}var d7=64;function f7(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>i7(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>t7.map(r=>n.get(gv(t,r,e.largura,e.altura)??-1)??-1))}}function p7({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var m7=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*d7+t,0)*d7+t;function h7(e,t){let n=[],r=Math.floor(e/d7);for(let e=0;e<t;e+=1)n.unshift(r%d7),r=Math.floor(r/d7);return{caixas:n,pedaco:e%d7}}var g7=(e,t,n)=>(e*d7+t)*4+n,_7=e=>Math.floor(e/256),v7=e=>Math.floor(e/4)%d7;function y7(e,t=1/0){let n=f7(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=m7(u,p7(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=_7(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=h7(e,r);i.fill(0);for(let e of d)i[e]=1;p7(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=m7(d.map(t=>t===e?r:t),p7(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,g7(u,r,n7(t))),l.push(p))}}return c}function b7(e,t){let n=f7(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(m7(i,p7(n,r,a,o,[])));return s===void 0||_7(s)===0?null:[i.indexOf(v7(s)),t7[s%4]]}function x7(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return p7(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}function S7(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=M(i,t);a.add(e);let o=gv(e,t7[M(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=f7(o);if(!x7(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[M(s.casas.length,t)]);return{...o,alvos:[...c]}}var C7=40,w7=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function T7(e,t){let n=0,r=null;for(let i=b7(e,t);i!==null;i=b7(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,s7(e,i);return l7(e),n}function E7(e,t){let n=e7[e];for(;;){let r=S7(n,t);if(r===null)continue;let{casas:i}=f7(r),a=y7(r,n.ate),o=[...a].filter(([,e])=>_7(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<C7&&o.length>0;l+=1){let[l,u]=o[M(o.length,t)],{caixas:d,pedaco:f}=h7(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=w7(e,r,p,_7(u)),ee=T7(m,a);ee<=c||(s=m,c=ee)}if(s!==null)return s}}var e9={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},t9=40,n9=12,r9=55,i9=.6,a9={direita:0,baixo:90,esquerda:180,cima:270},o9=null,s9=null,c9=null,l9=``,u9=!1;function d9(){c9=s9=o9=null,l9=``,u9=!1}function f9(e,t){E5(E7(e,Math.random)),d9(),y(`caixas/jogar`),t()}var p9=(e,t)=>`translate(${(t%e.largura+.5)*t9}px, ${(Math.floor(t/e.largura)+.5)*t9}px)`;function m9(e,t,n,r){if(ny()||n.length===0)return;let i=Math.min(n.length*r9,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:p9(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}function h9(e,t,n){if(r7(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(l9=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(s9=null),r7(e)&&(e.dicas===0&&(u9=ph(w5,e.nivel,e.segundos)),I()),E5(e),m9(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function g9(e,t,n){t(e),s9=null,l9=``,E5(e),n()}function _9(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*t9+24)/n.width;return[((t.clientX-n.left)*r-n9)/t9,((t.clientY-n.top)*r-n9)/t9]}var v9=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t);function y9(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=_9(e,t),i=v9(e,n,r);o9={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}function b9(e,t,n){if(o9===null||!t.isPrimary)return;let[r,i]=_9(e,t),a=r-o9.x,o=i-o9.y;if(Math.max(Math.abs(a),Math.abs(o))<i9)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=o9,u=Math.sign(s?a:o);o9={x:s?o9.x+u:r,y:s?i:o9.y+u,caixa:l,andou:!0},l<0?h9(e,e=>c7(e,c),n):!h9(e,e=>s7(e,[l,c]),n)&&!r7(e)&&(l9=`Não dá para empurrar esta caixa para esse lado.`)}function x9(e,t,n){let r=o9;if(o9=null,r===null||r.andou||r7(e))return;if(r.caixa>=0){let t=s9;t?.[0]===r.caixa?h9(e,e=>s7(e,t),n):(l9=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=v9(e,..._9(e,t));i===null||e.paredes.includes(i)||h9(e,e=>o7(e,i),n)||(l9=`O castor não chega lá: há caixa no caminho.`)}function S9(e){let t=T5(),n=j(w5);return R({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!r7(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${e9[t.nivel]}`}:null,escolhas:Object.keys(e7).map(t=>{let r=n[t];return{id:t,nome:e9[t],detalhe:r===void 0?`${e7[t].caixas} caixas`:A(r),escolher:()=>f9(t,e)}})})}function C9(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*t9,i=Math.floor(n/e.largura)*t9;return e.paredes.includes(n)?C`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:C`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}function w9(e,t){let n=e.largura*t9+24,r=e.altura*t9+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=N(e.feitas.length,`empurrão`,`empurrões`);return S`<main class="jg ec" data-jogo="caixas">
    ${L(`#/caixas`,`Menu`,a,A(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>y9(e,t)}
      @pointermove=${n=>b9(e,n,t)}
      @pointerup=${n=>x9(e,n,t)}
      @pointercancel=${()=>{o9=null}}
    >
      ${C9(e)}
      ${e.alvos.map(t=>C`<g style=${`transform:${p9(e,t)}`}>${sl}</g>`)}
      ${e.caixas.map((t,n)=>C`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${s9?.[0]===n}
            style=${`transform:${p9(e,t)}`}>${ol(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${p9(e,e.gente)}`}>${cl}</g>
      ${s9===null?w:C`<g class="ec__seta" style=${`transform:${p9(e,e.caixas[s9[0]])}`}>
              <g transform=${`rotate(${a9[s9[1]]}) translate(22 0)`}>${ll}</g></g>`}
    </svg>
    ${r7(e)?B(`Tudo no lugar!`,`Em ${A(e.segundos)}${u9?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>f9(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${l9}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>g9(e,u7,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){c9??=y7(e),s9=b7(e,c9),l9=s9===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,E5(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>g9(e,l7,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var T9={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?T5():null;return n===null?S9(t):w9(n,t)},esquecer:d9,bater:()=>{let e=T5();return e===null||r7(e)?!1:(e.segundos+=1,E5(e),!0)},tecla:(e,t)=>{let n=T5(),r=vv(e);return n===null||r===null?!1:(h9(n,e=>c7(e,r),t),!0)}},E9=`jogos_cobrinha_recordes`,eS={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function tS(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[M(n.length,t)]??-1}function nS(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=gv(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),i||e.estrela.passos<=0)&&(e.estrela=null),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=tS(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:tS(n,t),passos:40})}}var rS=(e,t)=>Math.max(e*.55,e-t*3),iS={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},aS=`normal`,oS=null,sS=null;function cS(){sS?.parar(),oS=sS=null}function lS(e){sS?.parar(),oS={jogo:function(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:tS(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}(Math.random),parada:!0,sobra:0,recorde:!1},sS=t6(t=>{let n=oS;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=rS(iS[aS][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,nS(n.jogo,Math.random),n.jogo.morta&&(n.recorde=mh(E9,aS,n.jogo.pontos)),n.recorde&&I(),e())},()=>{oS!==null&&(oS.parada=!0),e()}),e()}function uS(e,t){oS===null||oS.jogo.morta||(oS.parada=!1,function(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==eS[n]&&e.fila.push(t)}(oS.jogo,e),t())}function dS(e){let t=j(E9);return R({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(iS).map(n=>{let r=t[n];return{id:n,nome:iS[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>function(e,t){aS=e,cS(),y(`cobrinha/jogar`),t()}(n,e)}})})}var fS=e=>[e%15+.5,Math.floor(e/15)+.5],pS=(e,t)=>C`<g transform=${`translate(${fS(e).join(` `)})`}>${t}</g>`,mS=C`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,hS=C`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,gS={direita:0,baixo:90,esquerda:180,cima:270};function _S(e,t){return C`<polyline class="cb__corpo" points=${e.map(e=>fS(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:C`<circle class="cb__mancha" cx=${fS(e)[0]} cy=${fS(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${fS(e[0]).join(` `)}) rotate(${gS[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>C`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}function vS(e){oS===null&&lS(e);let t=oS,n=t.jogo,r=bv(t=>uS(t,e));return S`<main class="jg cb" data-jogo="cobrinha">
    ${L(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,iS[aS][0])}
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
      ${pS(n.comida,mS)} ${n.estrela===null?``:pS(n.estrela.casa,hS)}
      ${_S(n.corpo,n.direcao)}
    </svg>
    ${n.morta?B(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>lS(e)):S`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var yS={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?vS(t):dS(t),esquecer:cS,tecla:(e,t)=>{let n=vv(e);return n!==null&&(uS(n,t),!0)}},bS=`jogos_damas_partida`,xS=`jogos_damas_vitorias`,SS=()=>O(bS),CS=e=>k(bS,e),wS=e=>(Math.floor(e/8)+e)%2==1,TS=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),ES=e=>Math.sign(e);function eC(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of TS[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&ES(e[d])===-ES(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];eC(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function tC(e,t){let n=[];for(let r=0;r<64;r+=1)ES(e[r])===t&&eC(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(ES(i)!==t)continue;let a=Math.abs(i)===2;TS[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function nC(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?ES(r)*2:r,n}var rC=e=>({modo:e,casas:Array.from({length:64},(e,t)=>wS(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),iC=`Pp.bB`,aC=e=>e.map(e=>iC[e+2]).join(``),oC=e=>[...e].map(e=>iC.indexOf(e)-2);function sC(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:aC(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=nC(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=aC(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;tC(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}function cC(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=oC(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}var lC=-1e5;function uC(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=ES(r)*(320+o);else{let e=r>0?7-i:i;n+=ES(r)*(100+e*3+o+(e===0?10:0))}}return n*t}var dC=e=>e===1?-1:1;function fC(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=tC(e,t);if(o.length===0)return lC-n;if(n<=0&&o[0]?.tomadas.length===0)return uC(e,t);let s=-1/0;for(let c of o){let o=-fC(nC(e,c),dC(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function pC(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-fC(nC(e,s),dC(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var mC=1/3,hC=25e3,gC=14;function _C(e,t,n,r){let i=tC(e,t);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<mC)return o[0]??null;let s={nos:0,teto:hC};if(n!==`dificil`)return pC(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=gC;n+=1){let r=pC(e,t,o,n,s);if(r===null)break;c=r}return c}var vC={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},yC=600,bC=[],xC;function SC(){bC=[],clearTimeout(xC),xC=void 0}function CC(e,t){CS(rC(e)),SC(),y(`damas/jogar`),t()}var wC=e=>e.modo!==`dupla`&&e.vez!==1;function TC(e,t,n){if(bC=[],ay(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),sC(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=j(xS);k(xS,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&I(),CS(e),n()}function EC(e,t){e.estado===`jogando`&&wC(e)&&xC===void 0&&(xC=setTimeout(()=>{if(xC=void 0,e.modo===`dupla`)return;let n=_C(e.casas,e.vez,e.modo,Math.random);n!==null&&TC(e,n,t)},yC))}var ew=e=>e.filter(e=>e.de===bC[0]&&bC.slice(1).every((t,n)=>e.caminho[n]===t));function tw(e,t,n){if(e.estado!==`jogando`||wC(e))return;let r=tC(e.casas,e.vez),i=bC.length-1,a=i<0?[]:ew(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===bC.length){TC(e,o,n);return}bC=[...bC,t]}else bC=r.some(e=>e.de===t)?bC.length===1&&bC[0]===t?[]:[t]:[];n()}function nw(e){let t=SS(),n=j(xS);return R({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${vC[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(vC).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:N(r,`vitória`,`vitórias`);return{id:t,nome:vC[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>CC(t,e)}})})}var rw=S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,iw=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,aw=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`;function ow(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return S`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?rw:w}</span
  >`}function sw(e,t){if(wC(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return bC.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}function cw(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${vC[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return B(n,r,`Jogar outra`,()=>CC(e.modo,t))}function lw(e,t){EC(e,t);let n=e.estado===`jogando`,r=n&&!wC(e)?tC(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(bC.length===0?[]:ew(r).map(e=>e.caminho[bC.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return S`<main class="jg dm" data-jogo="damas">
    ${L(`#/damas`,`Menu`,vC[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!wS(r))return S`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:iw(n);return S`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${aw(r)}: ${s}`}
          aria-pressed=${bC[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&bC.length===0}
          ?data-alvo=${o}
          ?data-trilha=${bC.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>tw(e,r,t)}
        >
          ${n===0?w:ow(e,r)}
        </button>`})}
    </div>
    ${n?S`<p class="jg__aviso jg__largura" role="status">
            ${sw(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:cw(e,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{SC(),cC(e),CS(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}var uw={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?SS():null;return n===null?nw(t):lw(n,t)},esquecer:SC},dw=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},fw=fa(class extends pa{constructor(e){if(super(e),e.type!==da.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=xa(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=va(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=va(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=va(i[d],a[m]),_a(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=va(i[f],a[p]),_a(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=dw(o,p,m),u=dw(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=_a(e,i[d]);va(t,a[p]),c[p]=t}else c[p]=va(n,a[p]),_a(e,i[d],n),i[t]=null;p++}else Sa(i[f]),f--}else Sa(i[d]),d++;for(;p<=m;){let t=_a(e,c[m+1]);va(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Sa(e)}return this.ut=o,ba(e,c),bi}}),pw=`jogos_domino_partida`,mw=`jogos_domino_jogadores`,hw=`jogos_domino_vitorias`,gw=()=>O(pw),_w=e=>k(pw,e),vw=()=>O(mw)===4?4:2,yw=e=>k(mw,e),bw=7,xw={simples:1,carroça:2,"lá-e-lô":3,cruzada:4,trancada:1},Sw=Array.from({length:7},(e,t)=>Array.from({length:7-t},(e,n)=>[t,t+n])).flat(),Cw=e=>e%2,ww=(e,t)=>e[0]===t[0]&&e[1]===t[1]||e[0]===t[1]&&e[1]===t[0],Tw=e=>e[0]===e[1],Ew=e=>e.reduce((e,[t,n])=>e+t+n,0),eT=e=>{let t=e.mesa[0],n=e.mesa.at(-1);return t===void 0||n===void 0?null:[t[0],n[1]]};function tT(e,t=e.maos[e.vez]){if(e.fim!==null)return[];let n=eT(e);if(n===null){let{saida:n}=e;return(n===null?t:t.filter(e=>ww(e,n))).map(e=>({pedra:e,ponta:`direita`}))}let[r,i]=n,a=e.esquerda<e.mesa.length-1-e.esquerda?`esquerda`:`direita`;return t.flatMap(e=>{if(r===i)return e.includes(r)?[{pedra:e,ponta:a}]:[];let t=[];return e.includes(r)&&t.push({pedra:e,ponta:`esquerda`}),e.includes(i)&&t.push({pedra:e,ponta:`direita`}),t})}var nT=e=>{e.vez=(e.vez+1)%e.maos.length};function rT(e){let t=[0,0];e.maos.forEach((e,n)=>{t[Cw(n)]=t[Cw(n)]+Ew(e)});let[n,r]=t;e.fim={batida:`trancada`,quem:null,lado:n===r?null:n<r?0:1}}function iT(e,{pedra:t,ponta:n}){let r=eT(e),i=e.maos[e.vez];i.splice(i.findIndex(e=>ww(e,t)),1);let[a,o]=t;r===null?e.mesa.push(t):n===`direita`?e.mesa.push(a===r[1]?t:[o,a]):(e.mesa.unshift(o===r[0]?t:[o,a]),e.esquerda+=1),e.lances.push({quem:e.vez,pedra:t,ponta:n}),i.length===0?e.fim={batida:function(e,t){let n=t!==null&&e.includes(t[0])&&e.includes(t[1]);return Tw(e)?n?`cruzada`:`carroça`:n?`lá-e-lô`:`simples`}(t,r),quem:e.vez,lado:Cw(e.vez)}:nT(e)}function aT(e){if(e.fim===null||e.fim.lado===null)return;let t=e.fim.lado;e.placar[t]+=xw[e.fim.batida]}var oT=e=>e.placar.some(e=>e>=6);function sT(e,t){return tT(e).some(e=>e.ponta===t.ponta&&ww(e.pedra,t.pedra))?(iT(e,t),aT(e),!0):!1}function cT(e){if(e.fim!==null||tT(e).length>0)return!1;let t=e.vez,n=e.maos[t],r=0;for(;e.monte.length>0&&tT(e).length===0;)n.push(e.monte.pop()),r+=1;if(r>0&&e.lances.push({quem:t,comprou:r}),tT(e).length>0)return!0;e.lances.push({quem:t,passou:!0}),nT(e);let i=e.lances.filter(e=>!(`comprou`in e)).slice(-e.maos.length);return i.length===e.maos.length&&i.every(e=>`passou`in e)&&rT(e),!0}function lT(e){return cT(e)?(aT(e),!0):!1}var uT=e=>(Tw(e)?100:0)+e[0]+e[1]+e[1]/10;function dT(e,t,n){let r=hh(Sw,n),i=Array.from({length:e},(e,t)=>r.slice(t*bw,(t+1)*bw)),a=i.flat().reduce((e,t)=>uT(t)>uT(e)?t:e);return{maos:i,monte:r.slice(e*bw),mesa:[],esquerda:0,vez:t??i.findIndex(e=>e.includes(a)),lances:[],saida:t===null?a:null,fim:null}}function fT(e){let t=e.maos.map(()=>new Set),n={pontas:null};for(let r of e.lances){if(`pedra`in r){let[e,t]=r.pedra;n.pontas===null?n.pontas=[e,t]:r.ponta===`direita`?n.pontas[1]=e===n.pontas[1]?t:e:n.pontas[0]=t===n.pontas[0]?e:t;continue}let e=t[r.quem];`comprou`in r&&e.clear();for(let t of n.pontas??[])e.add(t)}return t}function pT(e,t,{pedra:n,ponta:r}){let i=eT(e),[a,o]=n,s=i?.[r===`direita`?0:1],c=i?.[+(r===`direita`)],l=c===void 0||a===c?o:a,u=t.filter(e=>!ww(e,n)&&(e.includes(l)||s!==void 0&&e.includes(s))).length;return(Tw(n)?4+a/3:0)+(a+o)/4+u*1.5}function mT(e,t,n){let r=e.maos[e.vez],i=t[0],a=-1/0;for(let o of t){let t=pT(e,r,o)+n();t<=a||(a=t,i=o)}return i}function hT(e,t,n){let r=e.vez,i=e.maos.map((e,t)=>t===r?0:e.length),a=e.maos.map((e,t)=>t===r?[...e]:[]),o=[],s=hh([...e.maos.flatMap((e,t)=>t===r?[]:e),...e.monte],n),c=e=>i.flatMap((n,r)=>n>0&&!e.some(e=>t[r]?.has(e))?[r]:[]),l=s.map(e=>({pedra:e,n:c(e).length})).sort((e,t)=>e.n-t.n),u=e.monte.length,d=[];for(let{pedra:e}of l){let t=c(e),r=t.reduce((e,t)=>e+i[t],0),s=M(r+u,n);if(r+u===0){d.push(e);continue}if(s>=r){o.push(e),--u;continue}let l=s,f=t.find(e=>(l-=i[e])<0);a[f].push(e),i[f]=i[f]-1}for(let e of d){let t=i.findIndex(e=>e>0);t<0?o.push(e):(a[t].push(e),i[t]=i[t]-1)}return{...e,maos:a,monte:o,mesa:[...e.mesa],lances:[...e.lances]}}var gT=e=>({...e,maos:e.maos.map(e=>[...e]),monte:[...e.monte],mesa:[...e.mesa],lances:[...e.lances]}),_T=60;function vT(e,t,n){let r=Cw(e.vez),i=fT(e),a=t.map(()=>0);for(let o=0;o<_T;o+=1){let o=hT(e,i,n);t.forEach((e,t)=>{let i=gT(o);for(iT(i,e);i.fim===null;){let e=tT(i);e.length===0?cT(i):iT(i,mT(i,e,n))}let{lado:s,batida:c}=i.fim;s!==null&&(a[t]=a[t]+(s===r?1:-1)*xw[c])})}return t[a.indexOf(Math.max(...a))]}function yT(e,t,n){let r=tT(e);return r.length===0?null:r.length===1?r[0]:t===`facil`?r[M(r.length,n)]:t===`medio`?mT(e,r,n):vT(e,r,n)}var bT=6,xT=3;function ST(e,t){let n=t,r=0,i=1,a=0;return e.map(e=>{let t=Tw(e)?1:2;if(a===0&&i*n+t<=bT){let a={pedra:e,x:n+i*t/2,y:r,giro:(i>0?0:180)+(Tw(e)?90:0)};return n+=i*t,a}let o={pedra:e,x:n+i/2,y:r+.5+a*2,giro:90};return(a+=1)===2&&(a=0,r+=xT,i=-i),o})}function CT({mesa:e,esquerda:t}){let n=e[t];if(n===void 0)return[];let r=Tw(n),i=r?.5:1;return[...ST(e.slice(0,t).reverse().map(([e,t])=>[t,e]),i).map(({pedra:[e,t],x:n,y:r,giro:i})=>({pedra:[t,e],x:-n,y:-r,giro:i})).reverse(),{pedra:n,x:0,y:0,giro:r?90:0},...ST(e.slice(t+1),i)]}function wT(e,t,n){let[r,i]=t;if(n===`direita`){let n=e.mesa.at(-1)?.[1]===r||e.mesa.length===0?t:[i,r];return CT({mesa:[...e.mesa,n],esquerda:e.esquerda}).at(-1)}return CT({mesa:[e.mesa[0]?.[0]===i?t:[i,r],...e.mesa],esquerda:e.esquerda+1})[0]}function TT({x:e,y:t,giro:n}){let[r,i]=n%180==0?[2,1]:[1,2];return[e-r/2,t-i/2,r,i]}function ET(e){let t=e.map(TT),n=.5,r=Math.min(-6,...t.map(([e])=>e))-n,i=Math.max(bT,...t.map(([e,,t])=>e+t))+n,a=Math.min(-3,...t.map(([,e])=>e))-n,o=Math.max(3,...t.map(([,e,,t])=>e+t))+n;return`${r} ${a} ${i-r} ${o-a}`}var eE={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},tE=[{nome:`Gato`,artigo:`O`,cara:u0},{nome:`Cachorro`,artigo:`O`,cara:d0},{nome:`Coruja`,artigo:`A`,cara:f0}],nE={simples:`Batida simples`,carroça:`Batida de carroça`,"lá-e-lô":`Batida lá-e-lô, com a pedra que servia nas duas pontas`,cruzada:`Batida cruzada, com a carroça que servia nas duas pontas`,trancada:`Ninguém mais tinha pedra que servisse`},rE=900,iE=null,aE;function oE(){iE=null,clearTimeout(aE),aE=void 0}function sE(e,t,n){_w(function(e,t,n){return{...dT(t,null,n),nivel:e,jogadores:t,placar:[0,0]}}(e,t,Math.random)),oE(),y(`domino/jogar`),n()}var cE=e=>tE[e-1],lE=e=>`${cE(e).artigo} ${cE(e).nome}`,uE=([e,t])=>`${e} e ${t}`;function dE(e,t){if(iE=null,oT(e)&&e.fim?.lado===0){let t=j(hw),n=`${e.jogadores}-${e.nivel}`;k(hw,{...t,[n]:(t[n]??0)+1}),I()}_w(e),t()}function fE(e,t){e.fim===null&&e.vez!==0&&aE===void 0&&(aE=setTimeout(()=>{aE=void 0;let n=yT(e,e.nivel,Math.random);n===null?lT(e):sT(e,n),dE(e,t)},rE))}function pE(e,t,n){e.vez===0&&sT(e,t)&&dE(e,n)}function mE(e,t,n){if(e.vez!==0)return;let r=tT(e).filter(e=>ww(e.pedra,t)),i=r[0];if(r.length===1&&i!==void 0){pE(e,i,n);return}let a=iE!==null&&ww(iE,t);iE=r.length===0||a?null:t,n()}function hE(e){let t=gw(),n=vw(),r=j(hw);return R({jogo:`domino`,classe:`do`,nome:`Dominó`,regra:`Encoste a pedra na ponta de número igual e acabe com as suas primeiro. Ganha quem chega a 6 pontos: a batida simples vale 1, a de carroça 2, a lá-e-lô 3 e a cruzada 4.`,continuar:t!==null&&!oT(t)&&t.lances.length>0?{href:`#/domino/jogar`,texto:`Continuar: ${eE[t.nivel]}, ${t.placar[0]} × ${t.placar[1]}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="do__quantos jg__largura">
        ${[{n:2,texto:`Dois`,detalhe:`contra o Gato`},{n:4,texto:`Quatro`,detalhe:`você e o Cachorro`}].map(({n:t,texto:r,detalhe:i})=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${t}
              aria-pressed=${n===t}
              @click=${()=>{yw(t),e()}}
            >
              ${r}<small>${i}</small>
            </button>`)}
      </div>`,escolhas:Object.keys(eE).map(t=>{let i=r[`${n}-${t}`]??0;return{id:t,nome:eE[t],detalhe:i===0?`nenhuma vitória`:N(i,`vitória`,`vitórias`),escolher:()=>sE(t,n,e)}})})}function gE(e,t){if(e.fim!==null)return e.fim.quem===t?`Bati!`:``;let n=e.lances.findLast(e=>e.quem===t);if(n===void 0||e.vez===t)return``;if(`passou`in n)return`Passei`;let r=e.lances.at(e.lances.lastIndexOf(n)-1);return r!==void 0&&`comprou`in r&&r.quem===t?`Comprei ${r.comprou}`:``}function _E(e,t){let{nome:n,cara:r}=cE(t),i=e.maos[t],a=gE(e,t);return S`<li
    class="do__cadeira"
    data-quem=${t}
    data-pedras=${i.length}
    aria-current=${e.fim===null&&e.vez===t?`true`:w}
  >
    <svg viewBox="-42 -42 84 76" aria-hidden="true">${r}</svg>
    <span>
      <strong>${n}</strong>
      <small
        >${e.fim===null?N(i.length,`pedra`,`pedras`):N(Ew(i),`ponto`,`pontos`)}${Cw(t)===0?`, parceiro`:``}</small
      >
    </span>
    ${a===``?w:S`<em class="do__balao">${a}</em>`}
  </li>`}var vE=({x:e,y:t,giro:n})=>`translate(${e} ${t}) rotate(${n}) scale(0.02)`,yE=([e,t])=>`${Math.min(e,t)}-${Math.max(e,t)}`;function bE(e,t){let n=CT(e),r=e.lances.findLast(e=>`pedra`in e),i=iE===null||e.vez!==0?[]:tT(e).filter(e=>iE!==null&&ww(e.pedra,iE)).flatMap(t=>{let n=wT(e,t.pedra,t.ponta);return n===void 0?[]:[{jogada:t,lugar:n}]});return S`<svg
    class="do__mesa"
    viewBox=${ET([...n,...i.map(({lugar:e})=>e)])}
    role="group"
    aria-label=${e.mesa.length===0?`A mesa, vazia.`:`A mesa: ${N(e.mesa.length,`pedra`,`pedras`)}, com as pontas ${e.mesa[0]?.[0]} e ${e.mesa.at(-1)?.[1]}.`}
    data-pedras=${e.mesa.length}
  >
    ${fw(n,({pedra:e})=>yE(e),e=>C`<g class="do__posta"
        ?data-ultima=${r!==void 0&&`pedra`in r&&ww(r.pedra,e.pedra)}
        ><g transform=${vE(e)}>${pl(e.pedra)}</g></g>`)}
    ${i.map(({jogada:n,lugar:r})=>{let[i,a,o,s]=TT(r);return C`<g class="do__ponta" role="button" tabindex="0" data-ponta=${n.ponta}
        aria-label=${`Pôr na ponta da ${n.ponta}`}
        @click=${()=>pE(e,n,t)}
        @keydown=${r=>{(r.key===`Enter`||r.key===` `)&&(r.preventDefault(),pE(e,n,t))}}>
        <g transform=${vE(r)}>${pl(r.pedra)}</g>
        <rect x=${i-.12} y=${a-.12} width=${o+.24} height=${s+.24} rx="0.28"></rect></g>`})}
  </svg>`}function xE(e,t){let n=e.maos[0],r=e.vez===0?tT(e).map(e=>yE(e.pedra)):[];return S`<div class="do__mao jg__largura" style=${`--colunas:${n.length<=7?n.length:Math.ceil(n.length/2)}`} role="group" aria-label="A sua mão">
    ${n.map(n=>{let i=r.includes(yE(n));return S`<button
        type="button"
        class="do__pedra"
        data-pedra=${yE(n)}
        aria-label=${`Pedra ${uE(n)}${i?`, serve`:``}`}
        aria-pressed=${iE!==null&&ww(iE,n)}
        ?data-serve=${i}
        ?disabled=${!i}
        @click=${()=>mE(e,n,t)}
      >
        <svg viewBox="-26 -51 52 102" aria-hidden="true">
          <g transform="rotate(90)">${pl(n)}</g>
        </svg>
      </button>`})}
  </div>`}function SE(e,t){return e.vez===0?iE===null?t?e.monte.length>0?`Nenhuma pedra sua serve: compre do monte.`:`Nenhuma pedra sua serve: passe a vez.`:e.mesa.length===0?e.saida===null?`Você sai, com a pedra que quiser.`:`Você sai, com a pedra ${uE(e.saida)}.`:`A sua vez.`:`Ela serve nas duas pontas: toque na que você quer.`:`${lE(e.vez)} está pensando…`}function CE(e,t){let{batida:n,quem:r,lado:i}=e.fim,a=e.jogadores===4,o=i===0,s=i===null?`As mãos empataram, e ninguém marcou.`:`${N(xw[n],`ponto`,`pontos`)} para ${o?a?`a sua dupla`:`você`:a?`a outra dupla`:`o Gato`}.`,c=r===null?`Mesa trancada`:r===0?`Você bateu`:`${lE(r)} bateu`;return oT(e)?B(o?a?`A sua dupla ganhou!`:`Você ganhou!`:a?`A outra dupla ganhou`:`O Gato ganhou`,`${c}: ${s} A partida ficou em ${e.placar[0]} a ${e.placar[1]}.`,`Jogar outra`,()=>sE(e.nivel,e.jogadores,t)):B(r===0?`${c}!`:c,`${nE[n]}. ${s}`,`Próxima rodada`,()=>{_w(function(e,t){let n=e.fim?.quem??null;return{...dT(e.jogadores,n,t),nivel:e.nivel,jogadores:e.jogadores,placar:e.placar}}(e,Math.random)),t()})}function wE(e,t){fE(e,t);let n=e.fim===null&&e.vez===0&&tT(e).length===0,r=e.monte.length>0;return S`<main class="jg do" data-jogo="domino">
    ${L(`#/domino`,`Menu`,`${e.placar[0]} × ${e.placar[1]}`,`até 6`)}
    <ul class="do__cadeiras jg__largura">
      ${e.maos.slice(1).map((t,n)=>_E(e,n+1))}
    </ul>
    ${bE(e,t)} ${xE(e,t)}
    ${e.fim===null?S`<p class="jg__aviso jg__largura" role="status">${SE(e,n)}</p>
            <div class="jg__acoes jg__largura">
              ${z(`comprar`,e.jogadores===4||!r?`Passar`:`Comprar (${e.monte.length} no monte)`,()=>{lT(e)&&dE(e,t)},{desligado:!n,icone:r?`subir`:`passar`})}
            </div>`:CE(e,t)}
  </main>`}var TE={id:`domino`,nome:`Dominó`,frase:`Contra o Gato, ou em dupla com o Cachorro.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?gw():null;return n===null?hE(t):wE(n,t)},esquecer:oE},EE=`jogos_escondido_partida`,eD=`jogos_escondido_galeria`,tD=`jogos_escondido_tempos`,nD=()=>O(EE),rD=e=>k(EE,e),iD=()=>O(eD)??[],aD={facil:8,medio:10,dificil:12},oD=e=>hl.filter(t=>t.linhas.length===aD[e]);function sD(e,t=!1){return e.linhas.flatMap(e=>t?[...e].reverse():[...e])}var cD=e=>hl.find(t=>t.nome===e.figura)??oD(e.nivel)[0],lD=e=>sD(cD(e),e.virada).map(e=>e!==`.`);function uD(e){let t=Array.from({length:e},(e,t)=>t);return[...t.map(n=>t.map(t=>n*e+t)),...t.map(n=>t.map(t=>t*e+n))]}function dD(e){let t=[];return e.forEach((n,r)=>{n&&(r>0&&e[r-1]?t.push(t.pop()+1):t.push(1))}),t}var fD=(e,t)=>uD(t).map(t=>dD(t.map(t=>e[t]))),pD=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);function mD(e,t){return uD(aD[e.nivel]).map((n,r)=>pD(dD(n.map(t=>e.casas[t]===1)),t[r]))}var hD=e=>mD(e,fD(lD(e),aD[e.nivel])).every(Boolean);function gD(e,t){let n=t.length,[r,i]=[Array.from({length:n},()=>!1),Array.from({length:n},()=>!1)],a=new Map,o=(s,c)=>{let l=s*16+c,u=a.get(l);if(u!==void 0)return u;let d=!1;if(s>=n)d=c===e.length;else{t[s]!==1&&o(s+1,c)&&(d=!0,i[s]=!0);let a=e[c];if(a!==void 0&&s+a<=n&&t[s+a]!==1&&t.slice(s,s+a).every(e=>e!==2)&&o(Math.min(s+a+1,n),c+1)){d=!0;for(let e=s;e<s+a;e+=1)r[e]=!0;s+a<n&&(i[s+a]=!0)}}return a.set(l,d),d};return o(0,0)?t.map((e,t)=>r[t]&&i[t]?0:r[t]?1:2):[...t]}function _D(e){let t=aD[e.nivel],n=lD(e),r=e.casas.findIndex((e,t)=>n[t]?e===2:e===1);if(r>=0)return{casa:r,trilho:null};let i=fD(n,t),a=[...e.casas];for(;;){let e=null,n=!1;if(uD(t).forEach((t,r)=>{let o=gD(i[r],t.map(e=>a[e]));t.forEach((t,i)=>{a[t]===0&&o[i]!==0&&(o[i]===1?e??={casa:t,trilho:r}:(a[t]=2,n=!0))})}),e!==null||!n)return e}}function vD(e,t,n){let r=t.filter(t=>e.casas[t]!==n);if(r.length===0)return!1;e.historico.push(r.map(t=>[t,e.casas[t]]));for(let t of r)e.casas[t]=n;return!0}var yD={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},bD={facil:4,medio:5,dificil:4},xD=.58,SD=null,CD=!1,wD=null,TD=``,ED=!1,eO=!1;function tO(){SD=null,CD=!1,wD=null,TD=``,eO=ED=!1}function nO(e,t){rD(function(e,t,n){let r=oD(e),i=r.filter(e=>!t.includes(e.nome)),a=i.length>0?i:r;return{nivel:e,figura:a[M(a.length,n)].nome,virada:n()<.5,casas:Array.from({length:aD[e]**2},()=>0),historico:[],dicas:0,segundos:0}}(e,iD(),Math.random)),tO(),y(`escondido/jogar`),t()}function rO(e,t){hD(e)&&(e.casas=e.casas.map(e=>e===1?e:0),e.historico=[],eO=function(e){let t=iD();return!t.includes(e)&&(k(eD,[...t,e]),!0)}(e.figura),e.dicas===0&&(ED=ph(tD,e.nivel,e.segundos)),I()),rD(e),t()}var iO=(e,t,n)=>{let r=n?2:1;return e.casas[t]===r?0:r},aO=(e,t)=>{let n=document.elementFromPoint(e,t)?.closest(`.es__casa`);return n?Number(n.dataset.i):null};function oO(e,t,n){let r=aD[e.nivel],[i,a]=[t.de%r,Math.floor(t.de/r)],[o,s]=[n%r,Math.floor(n/r)],c=Math.abs(o-i)>=Math.abs(s-a),l=c?o-i:s-a;return Array.from({length:Math.abs(l)+1},(e,t)=>{let n=t*Math.sign(l);return c?a*r+i+n:(a+n)*r+i}).filter(n=>e.casas[n]===t.antes)}function sO(e,t,n){if(hD(e)||!t.isPrimary||t.button!==0&&t.button!==2)return;let r=aO(t.clientX,t.clientY);r!==null&&(t.currentTarget.setPointerCapture(t.pointerId),SD={de:r,valor:iO(e,r,CD||t.button===2),antes:e.casas[r],casas:[r]},wD=null,TD=``,n())}function cO(e,t,n){if(SD===null||!t.isPrimary)return;let r=aO(t.clientX,t.clientY);r!==null&&(SD.casas=oO(e,SD,r),n())}function lO(e,t){if((wD=_D(e))===null)return;let n=aD[e.nivel];(function(e,t){e.dicas+=1,vD(e,[t.casa],+!!lD(e)[t.casa])})(e,wD),TD=wD.trilho===null?`Aqui havia um engano, e ele foi desfeito.`:wD.trilho<n?`A linha ${wD.trilho+1} já entrega esta casa.`:`A coluna ${wD.trilho-n+1} já entrega esta casa.`,rO(e,t)}function uO(){let e=new Set(iD());return S`<h2 class="jg__largura">A sua galeria: ${e.size} de ${hl.length}</h2>
    <ul class="es__galeria jg__largura">
      ${hl.map(t=>S`<li ?data-achada=${e.has(t.nome)}>
            ${e.has(t.nome)?function(e){let t=e.linhas.length;return S`<svg viewBox="0 0 ${t} ${t}" role="img" aria-label=${e.nome}>
    ${sD(e).map((e,n)=>e===`.`?w:C`<rect x=${n%t} y=${Math.floor(n/t)} width="1.03" height="1.03" fill=${ml[e]}></rect>`)}
  </svg>`}(t):S`<span aria-label="ainda escondida">?</span>`}
          </li>`)}
    </ul>`}function dO(e){let t=nD(),n=j(tD);return R({jogo:`escondido`,classe:`es`,nome:`Desenho Escondido`,regra:`Os números dizem quantas casas seguidas se pintam em cada linha e em cada coluna, na ordem. Entre um trecho e outro sobra ao menos uma casa vazia. Pinte as certas, e o desenho aparece. Nunca é preciso chutar.`,continuar:t!==null&&!hD(t)&&t.casas.some(e=>e!==0)?{href:`#/escondido/jogar`,texto:`Continuar: ${yD[t.nivel]}`}:null,escolhas:Object.keys(aD).map(t=>{let r=n[t];return{id:t,nome:yD[t],detalhe:r===void 0?`${aD[t]} por ${aD[t]}`:A(r),escolher:()=>nO(t,e)}}),extra:ob([iD().length],uO)})}var fO=e=>e.length===0?`nenhuma`:e.join(` e `),pO={0:`em branco`,1:`pintada`,2:`com xis`};function mO(e,t){let n=aD[e.nivel],r=fD(lD(e),n),i=mD(e,r),a=i.every(Boolean),o=sD(cD(e),e.virada),s=new Set(SD?.casas),c=bD[e.nivel],l=e=>Math.max(1,...r.slice(e,e+n).map(e=>e.length))*xD+.2,[u,d]=[l(0),l(n)],f=e=>S`<span
      class="es__pista"
      ?data-coluna=${e>=n}
      ?data-bate=${i[e]&&!a}
      ?data-dica=${wD?.trilho===e}
      aria-label=${`${e<n?`Linha`:`Coluna`} ${e%n+1}: ${fO(r[e])}`}
      >${r[e].map(e=>S`<b>${e}</b>`)}</span
    >`;return S`<main class="jg es" data-jogo="escondido">
    ${L(`#/escondido`,`Menu`,yD[e.nivel],A(e.segundos))}
    <div
      class="es__folha jg__toque"
      style=${`--casas:${u+n};--razao:${(u+n)/(d+n)};grid-template:${d}fr repeat(${n}, 1fr) / ${u}fr repeat(${n}, 1fr)`}
      ?data-pronta=${a}
      @pointerdown=${n=>sO(e,n,t)}
      @pointermove=${n=>cO(e,n,t)}
      @pointerup=${()=>function(e,t){let n=SD;SD=null,n!==null&&(vD(e,n.casas,n.valor),rO(e,t))}(e,t)}
      @pointercancel=${()=>{SD=null,t()}}
      @contextmenu=${e=>e.preventDefault()}
    >
      <span></span>
      ${Array.from({length:n},(e,t)=>f(n+t))}
      ${Array.from({length:n},(t,r)=>[f(r),...Array.from({length:n},(t,i)=>{let l=r*n+i,u=s.has(l)&&SD!==null?SD.valor:e.casas[l];return S`<button
            type="button"
            class="es__casa"
            tabindex=${a?-1:0}
            aria-label=${`Linha ${r+1}, coluna ${i+1}: ${pO[u]}`}
            data-i=${l}
            data-tem=${u}
            ?data-divide-x=${i%c===0&&i>0}
            ?data-divide-y=${r%c===0&&r>0}
            ?data-dica=${wD?.casa===l&&!a}
            style=${a?`--cor:${ml[o[l]]??`transparent`};--espera:${(i+r)*45}ms`:w}
          ></button>`})])}
    </div>
    ${a?B(`É ${e.figura}!`,`Em ${A(e.segundos)}${ED?`, o seu melhor tempo`:``}.${eO?` Já está na galeria, com ${N(iD().length,`desenho`,`desenhos`)}.`:``}`,`Descobrir outro`,()=>nO(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${TD}</p>
            <div class="jg__acoes jg__largura">
              ${z(`xis`,`Marcar xis`,()=>{CD=!CD,TD=CD?`O xis lembra você de que ali não se pinta.`:``,t()},{ligado:CD})}
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){for(let[t,n]of e.historico.pop()??[])e.casas[t]=n})(e),wD=null,TD=``,rO(e,t)},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>lO(e,t))}
            </div>`}
  </main>`}var hO={id:`escondido`,nome:`Desenho Escondido`,frase:`Siga os números, pinte as casas e veja o que aparece.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?nD():null;return n===null?dO(t):mO(n,t)},esquecer:tO,bater:()=>{let e=nD();return e===null||SD!==null||hD(e)?!1:(e.segundos+=1,rD(e),!0)},tecla:(e,t)=>{let n=nD();if(n===null||hD(n))return!1;let r=document.activeElement?.closest(`.es__casa`),i=r?Number(r.dataset.i):null,a=vv(e);if(a!==null){let e=aD[n.nivel],t=i===null?0:gv(i,a,e,e)??i;return document.querySelector(`.es__casa[data-i="${t}"]`)?.focus(),!0}let o=e.toLowerCase()===`x`;return i===null||!(o||e===` `||e===`Enter`)?!1:(wD=null,TD=``,vD(n,[i],iO(n,i,o)),rO(n,t),!0)}},gO=`jogos_feira_partida`,_O=`jogos_feira_sobras`,vO=()=>O(gO),yO=e=>k(gO,e),bO=56,xO={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},SO=new Set,CO=e=>e.pedidos.map(e=>e.faltam),wO=-1,TO=e=>e.pedidos.every(e=>e.faltam===0),EO=e=>TO(e)||e.trocas===0,ek=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function tk(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===wO?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function nk(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function rk(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<bO;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function ik(e,t){let n=new Set,r=new Map,i=tk(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:wO,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return rk(e,n),{saem:n,nascem:r}}function ak(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=ik(e,[t,n]);return r.saem.size===0?null:r}return rk(e,a),{saem:a,nascem:new Map}}var ok=(e,t,n)=>ek(t,n)&&ak(nk(e,t,n),t,n)!==null;function sk(e){let t=[];for(let n=0;n<bO;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<bO&&ok(e,n,r)&&t.push([n,r]);return t}function ck(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:M(t,n)};while(lk(r));if(tk(r).length===0&&sk(r).length>0)return r}}function lk(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function uk(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<bO;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:M(xO[e.nivel].produtos,i)}:s[t-c]}return a}function dk(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=xO[e],o=Array.from({length:bO},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(M(n,t));return{nivel:e,banca:ck(o,n,t),proxima:bO,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}function fk(e,t,n,r){if(EO(e)||!ek(t,n))return null;let i=nk(e.banca,t,n),a=ak(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:CO(e)}),i=uk(e,i,a,r),a=ik(i,[])}return o.push({banca:i,somem:SO,faltam:CO(e)}),sk(i).length===0&&(i=ck(i,xO[e.nivel].produtos,r),o.push({banca:i,somem:SO,faltam:CO(e)})),e.banca=i,o}function pk(e){let t=null,n=-1;for(let[r,i]of sk(e.banca)){let a=nk(e.banca,r,i),{saem:o,nascem:s}=ak(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}var mk={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},hk=260,gk=200,_k=.45,vk=.5,yk=null,bk=null,xk=0,Sk=null,Ck=null,wk=null,Tk=null,Ek=``,eA=!1;function tA(){clearTimeout(xk),Tk=wk=Ck=Sk=bk=yk=null,Ek=``,eA=!1}function nA(e,t){yO(dk(e,Math.random)),tA(),y(`feira/jogar`),t()}var rA=e=>new Set(e.map(e=>e.id));function iA(e,t,n,r){let[i,...a]=e;i===void 0?(yk=null,n(),r()):(yk={banca:i.banca,somem:new Set,faltam:t},r(),xk=window.setTimeout(()=>{bk=rA(i.banca),i.somem.size===0?iA(a,i.faltam,n,r):(yk=i,r(),xk=window.setTimeout(()=>iA(a,i.faltam,n,r),gk))},hk))}function aA(e,t,n){if(ny())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}function oA(e,t,n,r){if(yk!==null||EO(e))return;let i=CO(e);bk=rA(e.banca);let a=fk(e,t,n,Math.random);if(Ck=null,r(),a===null){Ek=`Essa troca não junta três iguais.`,aA(e,t,n);return}Tk=null,Ek=``,yO(e),TO(e)&&e.dicas===0&&(eA=mh(_O,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{TO(e)?I():o&&!EO(e)&&(Ek=`Não havia mais troca: a banca foi misturada.`)};ny()?s():iA(a,i,s,r)}function sA(e,t,n){Ck!==null&&ek(Ck,t)?oA(e,Ck,t,n):(Ck=Ck===t?null:t,Ek=``,n())}function cA(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}function lA(e,t){if(t.button!==0||!t.isPrimary||yk!==null||EO(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=cA(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));wk=null,Sk={casa:a*7+i,x:n,y:r}}function uA(e,t,n){if(Sk===null||!t.isPrimary)return;let[r,i]=cA(t),a=r-Sk.x,o=i-Sk.y;if(Math.max(Math.abs(a),Math.abs(o))<_k)return;let{casa:s}=Sk;Sk=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*vk,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||oA(e,s,f*7+d,n)}var dA=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${yl(e)}</svg>`;function fA(e){let t=vO(),n=j(_O);return R({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!EO(t)&&t.trocas<xO[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${mk[t.nivel]}`}:null,escolhas:Object.keys(xO).map(t=>{let r=n[t],{pedidos:i,trocas:a}=xO[t];return{id:t,nome:mk[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>nA(t,e)}}),extra:S`<ul class="fe__forcas jg__largura">
      <li>
        ${dA({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${dA({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}var pA=e=>e?.forca===`sacola`?`sacola`:`${gl[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`;function mA({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)bk===null||bk.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return fw(n,({peca:e})=>e.id,({peca:e,casa:n})=>S`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??w}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${Ck===n}
        ?data-cursor=${wk===n}
        ?data-dica=${Tk?.includes(n)??!1}
        style=${`--queda:${bk?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${ob([e.tipo,e.forca],()=>dA(e))}</i
      >`)}function hA(e,t){let n=yk??{banca:e.banca,somem:new Set,faltam:CO(e)},r=EO(e)&&yk===null,i=Ck??wk;return S`<main class="jg fe" data-jogo="feira">
    ${L(`#/feira`,`Menu`,N(e.trocas,`troca`,`trocas`),mk[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return S`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${dA({tipo:e})}
          <span aria-label=${`${gl[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${pA(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${Ck===null?``:`, escolhida`}`}`}
      ?data-ocupada=${yk!==null}
      @pointerdown=${t=>lA(e,t)}
      @pointermove=${n=>uA(e,n,t)}
      @pointerup=${()=>function(e,t){let n=Sk;Sk=null,n!==null&&sA(e,n.casa,t)}(e,t)}
      @pointercancel=${()=>{Sk=null}}
    >
      ${mA(n)}
    </div>
    ${r?TO(e)?B(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${N(e.trocas,`troca`,`trocas`)} de sobra`}${eA?`, o seu recorde`:``}.`,`Outro pedido`,()=>nA(e.nivel,t)):B(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${gl[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>nA(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${Ek}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,`Dica`,()=>function(e,t){yk===null&&(Tk=pk(e),Ck=null,Ek=`Troque as duas que brilham.`,e.dicas+=1,yO(e),t())}(e,t),{desligado:yk!==null})}
            </div>`}
  </main>`}var gA={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?vO():null;return n===null?fA(t):hA(n,t)},esquecer:tA,tecla:(e,t)=>{let n=vO();if(n===null||yk!==null||EO(n))return!1;if(e===`Enter`||e===` `)return wk===null||document.activeElement?.matches(`a, button`)?!1:(sA(n,wk,t),!0);let r=vv(e);if(r===null)return!1;let i=wk??31,a=wk===null?i:gv(i,r,7,8);return a===null||(wk=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Ck!==null&&ek(Ck,a)&&oA(n,Ck,a,t),t()),!0}},_A=`jogos_fliperama_recordes`,vA=[`esquerda`,`direita`],yA=1800,bA=`normal`,H=null,xA=null,SA=new Map;function CA(){xA?.parar(),H=xA=null,SA.clear()}var wA=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function TA(e,t){if(H===null||H.parada||id(H.partida))return;let n=H.partida;H.recado!==null&&(H.recado.falta-=e)<=0&&(H.recado=null);for(let t of Sd(n,e,Math.random))H.recado={texto:wA(t,n),falta:yA},t===`festa`&&I();id(n)&&(H.recado=null,H.recorde=mh(_A,n.ritmo,n.pontos),H.recorde&&I()),t()}function EA(e){CA(),H={partida:rd(bA),parada:!1,recorde:!1,recado:null},xA=t6(t=>TA(t,e),()=>{H!==null&&(H.parada=!0),SA.clear(),ej(),e()}),e()}function ej(){if(H===null)return;let e=new Set(SA.values());for(let t of vA)cd(H.partida,t,e.has(t))}function tj(e,t){H===null||H.parada||id(H.partida)||(SA.set(e,t),ej(),function(e){e.pronta&&!id(e)&&(e.puxada??=0)}(H.partida))}function nj(e){SA.delete(e)&&H!==null&&(ej(),H.parada||ud(H.partida))}function rj(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),tj(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}function ij(e){let t=j(_A);return R({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(du).map(n=>{let r=t[n];return{id:n,nome:du[n].nome,detalhe:`${du[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${rs(r)}`,escolher:()=>function(e,t){CA(),bA=e,y(`fliperama/jogar`),t()}(n,e)}}),extra:S`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${nf}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${tf(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}var aj=uu.map(e=>C`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),oj=e=>vA.map(t=>{let{eixo:n,ponta:r}=sd(e,t);return C`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${Tl.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),sj=(e,t)=>C`<circle class="fl__bola" cx=${e} cy=${t} r=${bl}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`;function cj(e){let t=od(e),n=Cl.y+bl+t*7;return C`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!id(e)?sj(Cl.x,n-bl):``}`}var lj=e=>C`
  ${iu.map(([t,n],r)=>C`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${nf}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${au.map((t,n)=>C`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${ou.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${Ed}
  </g>
  <g transform=${`translate(${su.x} ${su.y})`}>${tf(e.acesa)}</g>
  ${nu.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return C`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${ru-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${Td(r,i)}</g>`})}`;function uj(e){H===null&&EA(e);let t=H,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!id(n)?`Segure e solte para lançar`:null);return S`<main class="jg fl" data-jogo="fliperama">
    ${L(`#/fliperama`,`Menu`,`${rs(n.pontos)} pontos`,`Bola ${ad(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${rj}
      @pointerup=${e=>nj(e.pointerId)}
      @pointercancel=${e=>nj(e.pointerId)}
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
          ${ob([],()=>rf)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${ob([],()=>aj)} ${lj(n)} ${cj(n)} ${oj(n)}
          ${n.bolas.map(e=>sj(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${id(n)?w:S`<div class="fl__botoes">
              <span class="fl__botao" ?data-apertado=${n.palhetas.esquerda.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M15 5 L7 12 L15 19 Z"></path></svg
              ></span>
              <span @pointerdown=${e=>e.stopPropagation()}>
                ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
              </span>
              <span class="fl__botao" ?data-apertado=${n.palhetas.direita.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M9 5 L17 12 L9 19 Z"></path></svg
              ></span>
            </div>`}
    </div>
    ${id(n)?B(`Acabaram as bolas`,`${rs(n.pontos)} pontos na velocidade ${du[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>EA(e)):w}
  </main>`}var dj={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},fj={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?uj(t):ij(t),esquecer:CA,tecla:e=>{let t=dj[e.toLowerCase()];return t!==void 0&&(SA.has(e.toLowerCase())||tj(e.toLowerCase(),t),!0)},teclaSolta:e=>nj(e.toLowerCase())},pj=`jogos_frutas_partida`,mj=`jogos_frutas_recordes`;function hj(){let e=O(pj);return e===null?null:{...e,sacode:e.sacode??0,recarga:e.recarga??0,socorreu:e.socorreu??!1}}var gj=e=>k(pj,e),_j=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],vj=_j.length-1,yj=5,bj=100,xj=-10,Sj=5,Cj=6,wj=28e-5,Tj=.22,Ej=.35,eM=160,tM=500,nM=3e3,rM=.5,iM=.008,aM=3,oM=1e3,sM=4,cM=7e-4,lM=3e-4,uM=600,dM=.0015,fM=e=>{let t=_j[e.tipo];return e.cresce<=0?t:t-(t-(_j[e.tipo-1]??t))*(e.cresce/eM)},pM=e=>e===vj?bj:(e+1)*(e+2)/2,mM=e=>({frutas:[],vez:0,proxima:M(yj,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,sacode:0,recarga:0,socorreu:!1,acabou:!1}),hM=(e,t,n)=>Math.min(n,Math.max(t,e));function gM(e,t){let n=_j[e.vez];e.mao=hM(t,n,100-n)}function _M(e){let t=_j[e.vez];return e.frutas.every(n=>n.vy>iM||Math.hypot(n.x-e.mao,n.y-11)>(t+fM(n))*.9)}function vM(e,t){if(e.acabou||e.espera>0||e.sacode>0||(gM(e,e.mao),!_M(e)))return!1;let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:hM(n,_j[e.vez],100-_j[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=M(yj,t),gM(e,e.mao),e.espera=tM,e.quieta=0,e.recarga=Math.max(0,e.recarga-1),!0}var yM=e=>!e.acabou&&e.sacode===0&&e.recarga===0&&e.frutas.length>0,bM=e=>e.sacode===0?0:Math.sin((1-e.sacode/oM)*Math.PI*2*sM),xM=e=>Math.max(0,...e.frutas.map(e=>e.acima));function SM(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=n,u=(e.f.x-e.x)*c+(e.f.y-e.y)*l-e.r*(e.f.a-e.a);t!==null&&(u-=(t.f.x-t.x)*c+(t.f.y-t.y)*l+t.r*(t.f.a-t.a));let d=Ej*s,f=hM(u/(3*(a+o)),-d,d);e.f.x-=c*f*a,e.f.y-=l*f*a,e.f.a+=2*f*a/e.r,t!==null&&(t.f.x+=c*f*o,t.f.y+=l*f*o,t.f.a+=2*f*o/t.r)}function CM(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?SM(n,t,0,-1,o):SM(n,t,i/c,a/c,o-c)}n.f.x<n.r&&SM(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&SM(n,null,-1,0,n.f.x-(100-n.r)),n.f.y<n.r+xj&&SM(n,null,0,1,n.r+xj-n.f.y),n.f.y>140-n.r&&SM(n,null,0,-1,n.f.y-(140-n.r))}}function wM(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>fM(a)+fM(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=pM(a.tipo),a.tipo!==vj&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:eM,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}function TM(e){e.espera=Math.max(0,e.espera-Sj);let t=bM(e),n=e.sacode===0?0:(1-t*t)*lM;e.sacode=Math.max(0,e.sacode-Sj);let r=e.frutas.map(e=>{let r={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-Sj),e.vx+=t*cM*Sj,e.vy+=(wj-n)*Sj,e.x+=e.vx*Sj,e.y+=e.vy*Sj,e.a+=e.va*Sj;let i=fM(e);return{f:e,r:i,peso:i*i,...r}});for(let e=0;e<Cj;e+=1)CM(r);let i=0;for(let{f:e,r:t,x:n,y:a,a:o}of r){e.x=hM(e.x,t,100-t),e.y=hM(e.y,t+xj,140-t),e.vx=(e.x-n)/Sj,e.vy=(e.y-a)/Sj,e.va=(e.a-o)/Sj*.995;let r=Math.hypot(e.vx,e.vy);r>Tj&&(e.vx*=Tj/r,e.vy*=Tj/r),i=Math.max(i,r)}let a=e.sacode===0&&i<iM&&r.every(({f:e})=>e.cresce===0);for(let{f:t,r:n}of r)t.y-n>=24?t.acima=0:e.sacode===0&&(t.acima+=a?Sj:Sj*rM);let o=wM(e),s=xM(e);if(e.sacode===0&&s===0)e.socorreu=!1;else if(o.length===0&&s>=3e3&&(a||s>=3e3*aM)){if(e.socorreu)e.acabou=!0;else{e.socorreu=!0,e.sacode=oM;for(let t of e.frutas)t.acima=0}}return e.quieta=o.length===0&&i<dM&&e.frutas.every(e=>e.acima===0)?e.quieta+Sj:0,o}var EM=e=>!e.acabou&&(e.espera>0||e.sacode>0||e.frutas.length>0&&e.quieta<uM);function eN(e,t){let n=[];for(e.sobra+=t;e.sobra>=Sj&&EM(e);)e.sobra-=Sj,n.push(...TM(e));return EM(e)||(e.sobra=0),n}var tN=`caixote`,nN=4,rN=500,iN=null,aN=!1,oN=null;function sN(){oN?.parar(),iN=oN=null,aN=!1}function cN(e,t,n){if(!EM(e))return;let r=eN(e,t);e.acabou&&(aN=mh(mj,tN,e.pontos)),(r.length>0||e.acabou)&&gj(e),(aN||r.some(e=>e>=vj-1))&&I(),n()}function lN(e){sN(),gj(mM(Math.random)),y(`frutas/jogar`),e()}function uN(e,t){iN===null||iN.acabou||(gM(iN,e),t())}function dN(e){iN!==null&&vM(iN,Math.random)&&(gj(iN),e())}function fN(e){var t;iN!==null&&(t=iN,yM(t)&&(t.sacode=oM,t.recarga=12,t.quieta=0,1))&&(gj(iN),e())}function pN(e){if(e.acabou)return null;if(e.sacode>0)return e.socorreu?`Última chance: sacudindo!`:null;let t=xM(e);if(t<rN)return null;let n=Math.max(1,Math.ceil((nM-t)/1e3));return e.socorreu?`Ainda passa da linha: ${n}`:`Passou da linha: ${n}`}function mN(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var hN=()=>S`<div
    class="ft__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${lf.map(e=>e.nome).join(`, `)}.`}
  >
    ${ob([],()=>lf.map((e,t)=>uf(t)))}
  </div>`;function gN(e){let t=hj(),n=j(mj)[tN];return R({jogo:`frutas`,classe:`ft`,nome:`Frutas`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Sacuda o caixote para elas se ajeitarem. Se passarem da linha e não descerem nem sacudindo, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/frutas/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>lN(e)}],extra:hN()})}var _N=(e,t,n,r,i)=>C`<use
    href=${`#ft-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`;function vN(e){let t=iN??function(e){let t=hj()??mM(Math.random);return iN=t,oN=t6(n=>cN(t,n,e),e),t}(e),n=pN(t),r=_M(t),i=ny()?0:-bM(t);return S`<main class="jg ft" data-jogo="frutas">
    ${L(`#/frutas`,`Menu`,`${t.pontos} pontos`,S`<span class="ft__proxima" role="img" aria-label=${`Depois: ${lf[t.proxima]?.nome}`}
        >Depois ${uf(t.proxima)}</span
      >`)}
    <div class="ft__lugar" style=${`transform:translateX(${i}%) rotate(${i*.7}deg)`}>
    <svg
      class="ft__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${lf[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      ?data-sacudindo=${t.sacode>0}
      @pointerdown=${t=>uN(mN(t),e)}
      @pointermove=${t=>uN(mN(t),e)}
      @pointerup=${t=>{uN(mN(t),e),dN(e)}}
    >
      <defs>
        ${ob([],()=>lf.map((e,t)=>C`<g id=${`ft-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="ft__limite" ?data-perigo=${n!==null} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0||t.sacode>0?w:C`<line class="ft__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              <g opacity=${r?1:.4}>${_N(t.vez,t.mao,11,_j[t.vez],0)}</g>`}
      ${t.frutas.map(e=>_N(e.tipo,e.x,e.y,fM(e),e.a))}
    </svg>
    <p class="ft__recado" role="status" ?data-vazio=${n===null}>${n??w}</p>
    </div>
    ${t.acabou?B(`O caixote encheu`,`${t.pontos} pontos${aN?`, o seu recorde`:``}. A maior fruta: ${lf[t.maior]?.nome}.`,`De novo`,()=>lN(e)):S`<div class="ft__pe jg__largura">
            ${hN()}
            ${z(`sacudir`,t.recarga===0?`Sacudir`:`Sacudir em ${t.recarga}`,()=>fN(e),{desligado:!yM(t)})}
          </div>`}
  </main>`}var yN={id:`frutas`,nome:`Frutas`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?vN(t):gN(t),esquecer:sN,tecla:(e,t)=>{if(iN===null||iN.acabou||e===` `&&document.activeElement?.matches(`a, button`))return!1;if(e===` `||e===`ArrowDown`)dN(t);else if(e.toLowerCase()===`s`)fN(t);else if(e===`ArrowLeft`)uN(iN.mao-nN,t);else if(e===`ArrowRight`)uN(iN.mao+nN,t);else return!1;return!0}},bN=`jogos_kobijong_partida`,xN=`jogos_kobijong_opcoes`,SN=`jogos_kobijong_tempos`,CN={relogio:!0,marcarPresas:!0,fundo:`musgo`},wN=()=>O(bN),TN=e=>k(bN,e),EN=()=>({...CN,...O(xN)}),eP=e=>k(xN,e);function tP(e){return new Set(e.fora.flat())}function nP(e){return e.faces.length-e.fora.length*2}function rP(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function iP(e,t){return e.flatMap((n,r)=>rP(e,t,r)?[r]:[])}function aP(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function oP(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=iP(e,r);if(t.length<2)break;let a=[aP(t,n),aP(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function sP(e,t){let n=oP(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(aP(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function cP(e,t){let n=new Map;for(let r of iP(e,tP(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function lP(e,t,n){let r=tP(t),i=oP(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=aP(a,n);t.faces[e]=i,t.faces[r]=i}return i}function uP(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var dP=uP([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),fP=uP([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),pP=uP([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),mP=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:dP},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:fP},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:pP}];function hP(e){let t=mP.find(t=>t.id===e)??mP[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var gP=.65,_P=null,vP=[],yP=``,bP=!1;function xP(){_P=null,vP=[],yP=``,bP=!1}function SP(e,t){let{mesa:n}=sP(hP(e).posicoes,Math.random);TN({tabuleiro:e,mesa:n,segundos:0}),xP(),y(`kobijong/jogar`),t()}var CP=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],wP=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function TP(e){let t=EN(),n=wN(),r=j(SN),i=n=>{eP({...t,...n}),e()};return R({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&nP(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${hP(n.tabuleiro).nome}, ${nP(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:mP.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${A(n)}`,escolher:()=>SP(t.id,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${wP.map(([e,n])=>fy(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${CP.map(([e,n])=>S`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}function EP(e,t){let{posicoes:n}=hP(e.tabuleiro);vP=[],yP=``,rP(n,tP(e.mesa),t)?_P===t?_P=null:_P===null||!function(e,t,n,r){return function(e,t,n,r){let i=tP(t);return n!==r&&t.faces[n]===t.faces[r]&&rP(e,i,n)&&rP(e,i,r)}(e,t,n,r)?(t.fora.push([n,r]),!0):!1}(n,e.mesa,_P,t)?_P=t:(ay(...[_P,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),_P=null,nP(e.mesa)===0&&(bP=ph(SN,e.tabuleiro,e.segundos),I())):yP=`Essa peça está presa.`}function eF(e,t,n){let{posicoes:r}=hP(e.tabuleiro),i=tP(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*gP,s=(Math.max(...r.map(e=>e.y))+2)*2+a*gP,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return S`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=u4[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return w;let f=rP(r,i,u),p=(a-l.z)*gP;return S`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${_P===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${vP.includes(u)}
        @click=${()=>{EP(e,u),TN(e),n()}}
      >
        ${sy(d.svg)}
      </button>`})}
  </div>`}function tF(e,t){let n=EN(),r=hP(e.tabuleiro),i=nP(e.mesa),a=i>0&&cP(r.posicoes,e.mesa)===null,o=n=>()=>{_P=null,vP=[],yP=``,n(),TN(e),t()};return S`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${L(`#/kobijong`,`Menu`,r.nome,S`<span data-restam=${i}>${N(i,`peça`,`peças`)}</span>${n.relogio?S`<br />${A(e.segundos)}`:w}`)}
    ${i===0?B(`Mesa limpa!`,`Em ${A(e.segundos)}${bP?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>SP(e.tabuleiro,t)):S`${eF(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:yP}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,o(()=>(e.mesa.fora.pop(),void 0)),{desligado:e.mesa.fora.length===0})}
              ${z(`dica`,`Dica`,o(()=>{vP=cP(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${z(`embaralhar`,`Embaralhar`,o(()=>{lP(r.posicoes,e.mesa,Math.random)===null&&(yP=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}var nF=`jogos_ladrilhos_partida`,rF=`jogos_ladrilhos_recordes`,iF=()=>O(nF),aF=e=>k(nF,e),oF=[[`#`,[3,1,1]],[`##`,[6,3,2]],[`###`,[6,5,4]],[`##/#.`,[6,5,3]],[`##/##`,[5,5,4]],[`####`,[3,5,5]],[`###/#..`,[3,4,5]],[`###/..#`,[3,4,5]],[`###/.#.`,[2,4,5]],[`##./.##`,[1,3,4]],[`.##/##.`,[1,3,4]],[`#####`,[0,3,5]],[`###/###`,[0,3,5]],[`###/#../#..`,[0,3,5]],[`###/###/###`,[0,2,4]],[`###/.#./.#.`,[0,0,2]],[`.#./###/.#.`,[0,0,2]]],sF=e=>Array.from({length:e[0]?.length??0},(t,n)=>e.map(e=>e[n]).reverse().join(``));function cF(e){let t=new Set,n=e.split(`/`);for(let e=0;e<4;e+=1)t.add(n.join(`/`)),n=sF(n);return[...t]}function lF(e){let t=e.split(`/`),n=t.flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[t*8+n]:[]));return{largura:t[0]?.length??0,altura:t.length,casas:n}}var uF=oF.map(([e])=>cF(e).map(lF)),dF=uF.flat(),fF=0,pF=e=>dF[e];function mF(e,t,n){let{largura:r,altura:i,casas:a}=pF(t);return n%8+r>8||Math.floor(n/8)+i>8?!1:a.every(t=>e[n+t]===0)}function hF(e,t){let n=[];for(let r=0;r<64;r+=1)mF(e,t,r)&&n.push(r);return n}function gF(e){let t=new Set,n=0;for(let r=0;r<8;r+=1){let i=Array.from({length:8},(e,t)=>r*8+t),a=Array.from({length:8},(e,t)=>t*8+r);for(let r of[i,a])if(!r.some(t=>e[t]===0)){n+=1;for(let e of r)t.add(e)}}return{casas:[...t],fileiras:n}}function _F(e,t,n,r){let i=[...e];for(let e of pF(t).casas)i[n+e]=r;return i}function vF(e){let{casas:t,fileiras:n}=gF(e);for(let n of t)e[n]=0;return n}var yF=1500;function bF(e,t){let n=0,r=(e,t)=>{if(t.length===0)return!0;for(let[i,a]of t.entries()){if(t.indexOf(a)<i)continue;let o=t.filter((e,t)=>t!==i);for(let t of hF(e,a)){if(o.length===0)return!0;if((n+=1)>yF)return!1;let i=_F(e,a,t,1);if(vF(i),r(i,o))return!0}}return!1};return r(e,t)}function xF(e,t){let n={facil:0,medio:1,dificil:2}[e],r=oF.map(([,e])=>e[n]),i=M(r.reduce((e,t)=>e+t,0),t)+1,a=uF[r.findIndex(e=>(i-=e)<=0)];return dF.indexOf(a[M(a.length,t)])}var SF=12;function CF(e,t,n){for(let r=0;;r+=1){let i=Math.floor(r/SF),a=Array.from({length:3},(e,r)=>r<i?fF:xF(t,n));if(!(i<3&&!bF(e,a)))return a.map(e=>({forma:e,cor:1+M(6,n)}))}}function wF(e,{i:t,casa:n},r){let i=e.mao[t];if(e.acabou||!i||!mF(e.parede,i.forma,n))return null;let a=_F(e.parede,i.forma,n,i.cor),{casas:o,fileiras:s}=gF(a),c=o.map(e=>({casa:e,cor:a[e]}));for(let e of o)a[e]=0;let l=s>0&&a.every(e=>e===0);e.sequencia=s>0?Math.min(e.sequencia+1,5):0;let u=pF(i.forma).casas.length+5*s*(s+1)*e.sequencia+(l?100:0);return e.pontos+=u,e.parede=a,e.mao[t]=null,e.mao.every(e=>e===null)&&(e.mao=CF(a,e.nivel,r)),e.acabou=!e.mao.some(e=>e!==null&&hF(a,e.forma).length>0),{saem:c,fileiras:s,pontos:u,limpou:l}}function TF(e){let t=0;for(let n=0;n<64;n+=1){let r=e[n]===0;n%8<7&&r!==(e[n+1]===0)&&(t+=1),n<56&&r!==(e[n+8]===0)&&(t+=1)}return t}function EF(e){let t=e.mao.flatMap((t,n)=>t===null?[]:hF(e.parede,t.forma).map(r=>{let i=_F(e.parede,t.forma,r,1),a=vF(i),o=i.filter(e=>e!==0).length;return{i:n,casa:r,parede:i,nota:a*6-TF(i)-o/2}}));t.sort((e,t)=>t.nota-e.nota);let n=t.find(({i:t,parede:n})=>bF(n,e.mao.flatMap((e,n)=>e===null||n===t?[]:[e.forma])))??t[0];return n===void 0?null:{i:n.i,casa:n.casa}}var eI={facil:{nome:`Fácil`,detalhe:`peças pequenas`},medio:{nome:`Médio`,detalhe:`de todo tamanho`},dificil:{nome:`Difícil`,detalhe:`peças grandes`}},U=12,tI=8*U,nI=4,rI=tI+22,iI=tI/3,aI=tI+8,oI=rI+20+nI,sI=({largura:e,altura:t})=>Math.min(.72,(iI-3)/(Math.max(e,t)*U)),cI=12,lI=3,uI=1.1,dI=700,fI=null,pI=null,mI=null,hI=null,gI=null,_I,vI=``,yI=!1;function bI(){gI=hI=mI=pI=fI=null,clearTimeout(_I),vI=``,yI=!1}function xI(e,t){aF(function(e,t){let n=Array.from({length:64},()=>0);return{nivel:e,parede:n,mao:CF(n,e,t),pontos:0,sequencia:0,dicas:3,acabou:!1}}(e,Math.random)),bI(),y(`ladrilhos/jogar`),t()}var SI=e=>dF[e.forma];function CI(e,t){if(e.limpou)return`Parede limpa! Mais ${e.pontos} pontos.`;if(e.fileiras===0)return``;let n=t.sequencia>1?` Sequência de ${t.sequencia}!`:``;return`${N(e.fileiras,`fileira`,`fileiras`)}: mais ${e.pontos} pontos.${n}`}function wI(e,t,n){let r=wF(e,t,Math.random);if(r===null)return;let i=(gI?.vez??0)+1;hI=mI=pI=null,vI=CI(r,e),gI={...r,vez:i},clearTimeout(_I),_I=setTimeout(()=>{gI=null,n()},dI),e.acabou&&(yI=mh(rF,e.nivel,e.pontos)),(yI||r.limpou)&&I(),aF(e),n()}function TI(e,t,n,r){let i=e.mao[t];if(!i)return null;let{largura:a,altura:o}=SI(i),s=n/U-a/2,c=r/U-o/2,l=null,u=uI;for(let n of hF(e.parede,i.forma)){let e=Math.hypot(n%8-s,Math.floor(n/8)-c);e>=u||(u=e,l={i:t,casa:n})}return l}function EI(e){let t=e.currentTarget.getBoundingClientRect(),n=aI/t.width;return[(e.clientX-t.left)*n-nI,(e.clientY-t.top)*n-nI]}var eL=(e,t,n)=>n.pointerType===`mouse`?t:t-cI-SI(e).altura*U/2;function tL(e,t,n){if(e.acabou||t.button!==0||!t.isPrimary)return;let[r,i]=EI(t);if(i>tI+nI){let n=Math.min(Math.max(Math.floor(r/iI),0),2);if(!e.mao[n])return;t.currentTarget.setPointerCapture(t.pointerId),fI={i:n,x0:r,y0:i,x:r,y:i,andou:!1};return}if(pI===null){vI=`Arraste uma peça do balcão até a parede.`,n();return}let a=nL(e,r,i)??TI(e,pI,r,i);a===null?(vI=`Aí esta peça não cabe.`,n()):wI(e,a,n)}function nL(e,t,n){let r=hI===null?null:e.mao[hI.i];if(hI===null||!r||hI.i!==pI)return null;let{largura:i,altura:a}=SI(r),o=Math.floor(t/U)-hI.casa%8,s=Math.floor(n/U)-Math.floor(hI.casa/8);return o>=0&&s>=0&&o<i&&s<a?hI:null}function rL(e,t,n){let r=fI===null?null:e.mao[fI.i];if(fI===null||!r||!t.isPrimary)return;let[i,a]=EI(t),o=fI.andou||Math.hypot(i-fI.x0,a-fI.y0)>lI;o&&(hI=mI=pI=null,vI=``),fI={...fI,andou:o,x:i,y:eL(r,a,t)},n()}function iL(e,t){let n=fI;if(fI=null,n!==null){if(!n.andou)pI=pI===n.i?null:n.i,hI=mI=null,vI=pI===null?``:`Agora toque na parede, ou arraste a peça até lá.`;else{let r=TI(e,n.i,n.x,n.y);if(r!==null){wI(e,r,t);return}}t()}}function aL(e){let t=iF(),n=j(rF);return R({jogo:`ladrilhos`,classe:`lj`,nome:`Ladrilhos`,regra:`Arraste as peças para a parede. A fileira cheia sai, deitada ou em pé, e abre espaço. Complete várias de uma vez, ou em jogadas seguidas, para valer mais. As peças não viram, e acaba quando nenhuma cabe.`,continuar:t!==null&&!t.acabou&&t.pontos>0?{href:`#/ladrilhos/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:Object.keys(eI).map(t=>{let r=n[t];return{id:t,nome:eI[t].nome,detalhe:r===void 0?eI[t].detalhe:`recorde: ${r}`,escolher:()=>xI(t,e)}})})}var oL=(e,t,n)=>C`<use href=${`#lj-${e}`} transform=${`translate(${t} ${n}) scale(${U/100})`}></use>`,sL=(e,t)=>oL(e,(t%8+.5)*U,(Math.floor(t/8)+.5)*U);function cL(e){let{largura:t,altura:n,casas:r}=SI(e);return C`<g transform=${`translate(${-t*U/2} ${-n*U/2})`}>
    ${r.map(t=>sL(e.cor,t))}</g>`}function lL(e,t,n){if(t===null||!n)return w;let{largura:r,altura:i,casas:a}=SI(n),o=t.casa%8*U,s=Math.floor(t.casa/8)*U,c=mF(e.parede,n.forma,t.casa);return C`${(c?gF(_F(e.parede,n.forma,t.casa,n.cor)).casas:[]).map(e=>C`<rect class="lj__cheia" x=${e%8*U} y=${Math.floor(e/8)*U}
      width=${U} height=${U}></rect>`)}
  <g class="lj__sombra" data-casa=${t.casa} ?data-dica=${t===hI} ?data-nao=${!c}
    transform=${`translate(${o} ${s})`}>
    <rect class="lj__alvo" width=${r*U} height=${i*U}></rect>
    ${a.map(e=>sL(n.cor,e))}
  </g>`}var uL=e=>C`${e.saem.map(({casa:e,cor:t})=>C`<g class="lj__sai" style=${`--espera:${(e%8+Math.floor(e/8))*18}ms`}
        >${sL(t,e)}</g>`)}${e.fileiras===0?w:C`<text class="lj__ganho" x=${tI/2} y=${tI/2}>+${e.pontos}</text>`}`,dL=Array.from({length:64},(e,t)=>C`<rect class="lj__vazia" x=${t%8*U+.4}
    y=${Math.floor(t/8)*U+.4} width=${11.2} height=${11.2} rx="1.8"></rect>`);function fL(e,t){let n=fI?.andou?fI:null,r=n===null?null:e.mao[n.i],i=n===null?pI===null||mI===null?hI:{i:pI,casa:mI}:TI(e,n.i,n.x,n.y),a=e.parede.filter(e=>e!==0).length;return S`<main class="jg lj" data-jogo="ladrilhos">
    ${L(`#/ladrilhos`,`Menu`,`${e.pontos} pontos`,e.sequencia>1?S`<span class="lj__sequencia">×${e.sequencia}</span>`:w)}
    <svg
      class="lj__quadro jg__toque"
      style=${`--razao:${aI/oI}`}
      viewBox="${-4} ${-4} ${aI} ${oI}"
      role="img"
      aria-label=${`A parede: ${a} de 64 casas com ladrilho.`}
      data-ocupadas=${a}
      @pointerdown=${n=>tL(e,n,t)}
      @pointermove=${n=>rL(e,n,t)}
      @pointerup=${()=>iL(e,t)}
      @pointercancel=${()=>{fI=null,t()}}
    >
      <defs>${ob([],()=>pf.map((e,t)=>C`<g id=${`lj-${t+1}`}>${e}</g>`))}</defs>
      <rect class="lj__moldura" x="-3" y="-3" width=${tI+6} height=${tI+6} rx="4"></rect>
      ${dL}${e.parede.map((e,t)=>e===0?w:sL(e,t))}
      ${lL(e,i,i===null?null:e.mao[i.i])}
      ${gI===null||ny()?w:Ca(gI.vez,uL(gI))}
      <rect class="lj__balcao" x="-3" y=${tI+5} width=${tI+6} height="35" rx="4"></rect>
      ${e.mao.map((t,r)=>{if(t===null||n!==null&&n.i===r)return w;let i=(r+.5)*iI;return C`<g class="lj__peca" data-i=${r} ?data-escolhida=${pI===r}
          ?data-presa=${hF(e.parede,t.forma).length===0}>
          <rect class="lj__vaga" x=${i-iI/2+1} y=${rI-15.5} width=${iI-2} height="32" rx="4"></rect>
          <g transform=${`translate(${i} ${rI+.5}) scale(${sI(SI(t))})`}>${cL(t)}</g></g>`})}
      ${n===null||!r?w:C`<g class="lj__levada" transform=${`translate(${n.x} ${n.y})`}>${cL(r)}</g>`}
    </svg>
    ${e.acabou?B(`Não cabe mais nenhuma`,`${e.pontos} pontos${yI?`, o seu recorde`:``}.`,`De novo`,()=>xI(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${vI}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dicas===0?`As dicas acabaram`:`Dica (${e.dicas})`,()=>function(e,t){(hI=EF(e))!==null&&(pI=hI.i,mI=null,--e.dicas,vI=`Toque na sombra, e a peça vai para lá.`,aF(e),t())}(e,t),{desligado:e.dicas===0})}
            </div>`}
  </main>`}var pL={id:`ladrilhos`,nome:`Ladrilhos`,frase:`Encaixe as peças na parede e feche fileiras inteiras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?iF():null;return n===null?aL(t):fL(n,t)},esquecer:bI,tecla:function(e,t){let n=iF();if(n===null||n.acabou)return!1;let r=Number(e)-1;if(e!==` `&&Number.isInteger(r)&&n.mao[r])return pI=r,hI=null,mI=hF(n.parede,n.mao[r].forma)[0]??0,t(),!0;let i=pI===null?null:n.mao[pI];if(pI===null||!i)return!1;let a=mI??hI?.casa??0,o=vv(e);if(o!==null){let{largura:e,altura:n}=SI(i),r=gv(a,o,8,8)??a;return mI=r%8+e<=8&&Math.floor(r/8)+n<=8?r:a,hI=null,t(),!0}return e!==`Enter`&&e!==` `||document.activeElement?.matches(`a, button`)?!1:(mF(n.parede,i.forma,a)?wI(n,{i:pI,casa:a},t):(vI=`Aí esta peça não cabe.`,t()),!0)}},mL=`jogos_mancala_partida`,hL=`jogos_mancala_vitorias`,gL=()=>O(mL),_L=e=>k(mL,e),vL=14,W=e=>e===0?6:13,yL=e=>Array.from({length:6},(t,n)=>n+(e===0?0:7)),bL=e=>+(e===0),xL=e=>12-e,SL=e=>({modo:e,lugares:Array.from({length:vL},(e,t)=>t===W(0)||t===W(1)?[]:Array.from({length:4},(e,n)=>(t-+(t>6))*4+n)),vez:0,acabou:!1,ultima:null,historico:[]}),CL=(e,t)=>(e.lugares[W(t)]??[]).length,wL=(e,t)=>!e.acabou&&yL(e.vez).includes(t)&&(e.lugares[t]??[]).length>0;function TL(e,t,n){let r=W(bL(n)),i=[];for(let n=e;i.length<t;)(n=(n+1)%vL)!==r&&i.push(n);return i}function EL(e,t){if(!wL(e,t))return null;let n=e.vez;e.historico.push({lugares:e.lugares,vez:n});let r=e.lugares.map(e=>[...e]),i=r[t];r[t]=[];let a=TL(t,i.length,n);i.forEach((e,t)=>r[a[t]]?.push(e));let o=a.at(-1),s=r[W(n)],c=xL(o),l=null;if(yL(n).includes(o)&&r[o]?.length===1&&(r[c]??[]).length>0){l=[o,c];for(let e of l)s.push(...r[e]),r[e]=[]}let u=[0,1].some(e=>yL(e).every(e=>r[e]?.length===0));if(u)for(let e of[0,1])for(let t of yL(e))r[W(e)]?.push(...r[t]),r[t]=[];let d=!u&&o===W(n);return e.lugares=r,e.acabou=u,e.ultima=t,d||(e.vez=bL(n)),{cova:t,caminho:a,repete:d,tomou:l,varreu:u}}function eR(e){let t=CL(e,0)-CL(e,1);return t===0?null:t>0?0:1}function tR(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.lugares=t.lugares,e.vez=t.vez,e.acabou=!1,e.ultima=null,e.modo===`dupla`||e.vez===0))return}}var nR=e=>e.lugares.map(e=>e.length);function rR(e,t,n){let r=[...e],i=W(bL(n)),a=r[t],o=t;for(r[t]=0;a>0;)(o=(o+1)%vL)!==i&&(r[o]=r[o]+1,--a);let s=n===0?0:7,c=W(n);if(o>=s&&o<s+6&&r[o]===1){let e=xL(o);r[e]>0&&(r[c]=r[c]+1+r[e],r[o]=0,r[e]=0)}let l=0,u=0;for(let e=0;e<6;e+=1)l+=r[e],u+=r[e+6+1];if(l>0&&u>0)return{contas:r,vez:o===c?n:bL(n)};r[6]+=l,r[13]+=u;for(let e=0;e<6;e+=1)r[e]=0,r[e+6+1]=0;return{contas:r,vez:null}}function iR(e,t,n,r,i,a){a.nos+=1;let o=e[6]-e[13];if(t===null)return o*100;if(n<=0||a.nos>a.teto)return o;let s=t===0?0:7,c=t===0?-1/0:1/0,[l,u]=[r,i];for(let r=5;r>=0;--r){let i=s+r;if(e[i]===0)continue;let o=rR(e,i,t),d=iR(o.contas,o.vez,n-1,l,u,a);if(t===0?(c=Math.max(c,d),l=Math.max(l,c)):(c=Math.min(c,d),u=Math.min(u,c)),l>=u)break}return c}var aR=.5,oR={facil:1,medio:3},sR=6e4,cR=16;function lR(e,t,n,r,i){let a=t===0?1:-1,o=null,s=-1/0;for(let c of n){let n=rR(e,c,t),l=a*iR(n.contas,n.vez,r-1,-1/0,1/0,i);if(i.nos>i.teto)return null;l>s&&([o,s]=[c,l])}return o}function uR(e,t,n,r){let i=yL(t).filter(t=>e[t]!==0);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<aR)return o[0]??null;let s={nos:0,teto:sR};if(n!==`dificil`)return lR(e,t,o,oR[n],s);let c=o[0]??null;for(let n=2;n<=cR;n+=1){let r=lR(e,t,o,n,s);if(r===null)break;c=r}return c}var dR={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},fR=220,pR=44,mR=74,hR=mR+pR*6+66,gR=62,_R=158,vR=230,yR=650,bR=null,xR,SR,CR=null,wR=``;function TR(){clearTimeout(xR),clearTimeout(SR),SR=void 0,CR=bR=null,wR=``}function ER(e,t){_L(SL(e)),TR(),y(`mancala/jogar`),t()}var ez=e=>e.modo!==`dupla`&&e.vez===1,tz=e=>{if(e===W(0))return[fR/2,hR-33];if(e===W(1))return[fR/2,33];let[t,n]=e<6?[gR,e]:[_R,12-e];return[t,mR+pR*(n+.5)]};function nz(e,t,n){let r=e.map(e=>[...e]),i=r[t.cova];r[t.cova]=[];let a=e=>({lugares:r.map(e=>[...e]),mao:[...i],sobre:e}),o=[a(t.cova)];for(let e of t.caminho)r[e]?.push(i.shift()),o.push(a(e));if(t.tomou!==null){for(let e of t.tomou)r[W(n)]?.push(...r[e]),r[e]=[];o.push(a(W(n)),a(W(n)))}return o}var rz=(e,t)=>e.modo===`dupla`?t===0?`O lado esquerdo`:`O lado direito`:`O Elefante`;function iz(e,t,n,r){let i=n===0&&e.modo!==`dupla`;if(t.tomou!==null){let t=N(r,`semente`,`sementes`);return i?`Você levou ${t}!`:`${rz(e,n)} levou ${t}.`}return t.repete?i?`Caiu no seu pote: jogue de novo!`:`${rz(e,n)} joga de novo.`:``}function az(e,t,n){let r=e.vez,i=e.lugares,a=EL(e,t);if(a===null)return;CR=null,wR=``;let o=e.acabou&&eR(e)===0&&e.modo!==`dupla`;if(o){let t=j(hL);k(hL,{...t,[e.modo]:(t[e.modo]??0)+1})}_L(e);let s=nz(i,a,r),c=a.tomou===null?0:(s.at(-1)?.lugares[W(r)]??[]).length-(s.at(-3)?.lugares[W(r)]??[]).length,l=()=>{bR=null,wR=iz(e,a,r,c),(o||e.acabou&&e.modo===`dupla`&&eR(e)!==null)&&I(),n()};if(ny()){l();return}let u=e=>{(bR=s[e]??null)===null?l():(n(),xR=setTimeout(()=>u(e+1),vR))};u(0)}function oz(e,t){!e.acabou&&ez(e)&&bR===null&&SR===void 0&&(SR=setTimeout(()=>{if(SR=void 0,e.modo===`dupla`)return;let n=uR(nR(e),e.vez,e.modo,Math.random);n!==null&&az(e,n,t)},yR))}function sz(e,t,n){e.acabou||bR!==null||ez(e)||(wL(e,t)?az(e,t,n):(wR=yL(e.vez).includes(t)?`Esta cova está vazia.`:`As suas covas são as da ${e.vez===0?`esquerda`:`direita`}.`,n()))}function cz(e){let t=gL(),n=j(hL);return R({jogo:`mancala`,classe:`mc`,nome:`Mancala`,regra:`Toque numa cova sua: as sementes dela caem uma a uma nas seguintes e no seu pote. Se a última cair no pote, você joga de novo. Se cair numa cova sua que estava vazia, leva essa e as da cova em frente. Ganha quem juntar mais.`,continuar:t!==null&&!t.acabou&&t.historico.length>0?{href:`#/mancala/jogar`,texto:`Continuar: ${dR[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(dR).map(t=>{let r=n[t]??0,i=r===0?`o Elefante`:N(r,`vitória`,`vitórias`);return{id:t,nome:dR[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>ER(t,e)}})})}function lz(e,t){let[n,r,i]=e===W(0)||e===W(1)?[26,52,15]:[11,23,10.5],a=t%n,o=Math.sqrt((a+.4)/n),s=a*2.4+e,c=Math.floor(t/n);return[Math.cos(s)*o*r+c*1.5,Math.sin(s)*o*i-c*2.5]}var uz=C`<rect x="2" y="6" width=${216} height=${hR-6} rx="34" fill="#7a3f14"></rect>
  <rect x="2" y="1" width=${216} height=${hR-8} rx="34" fill="#c97a35"></rect>
  <path d="M12 60 V300 M20 44 V330 M200 44 V330 M208 70 V290 M104 90 V320 M116 100 V300" stroke="#b56a29"
    stroke-width="2.5" stroke-linecap="round" fill="none"></path>
  <path class="mc__rumo" d="M110 176 v60 m-8 -9 l8 9 l8 -9"></path>`;function dz(e){let t=new Map;if((bR?.lugares??e.lugares).forEach((e,n)=>{let[r,i]=tz(n);e.forEach((e,a)=>{let[o,s]=lz(n,a);t.set(e,[r+o,i+s,!1])})}),bR!==null){let[e,n]=tz(bR.sobre);bR.mao.forEach((r,i)=>{let a=i*2.4,o=3.6*Math.sqrt(i);t.set(r,[e+Math.cos(a)*o,n-15+Math.sin(a)*o,!0])})}return[...t.keys()].sort((e,t)=>e-t).map(e=>{let[n,r,i]=t.get(e);return C`<g class="mc__semente" ?data-mao=${i}
        style=${`transform:translate(${n.toFixed(1)}px,${r.toFixed(1)}px)`}>${_f(e)}</g>`})}function fz(e,t,n){let[r,i]=tz(t),a=t<6,o=bR===null&&!ez(e)&&wL(e,t),s=a?`da esquerda`:`da direita`,c=a?t+1:12-t+1;return C`<g class="mc__cova" role="button" tabindex=${o?0:-1} data-cova=${t} data-lado=${+!a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${CR===t}
      ?data-ultima=${e.ultima===t&&bR===null}
      aria-label=${`Cova ${c} ${s}: ${N(n,`semente`,`sementes`)}`}>
    <ellipse class="mc__beira" cx=${r} cy=${i} rx="36" ry="19.5"></ellipse>
    <ellipse class="mc__fundo" cx=${r} cy=${i+1} rx="32" ry="16.5"></ellipse>
    <text class="mc__conta" x=${a?15:205} y=${i+5}>${n}</text>
  </g>`}function pz(e,t){let[n,r]=tz(W(e));return C`<g data-pote=${e} data-quantas=${t}>
    <rect class="mc__beira" data-lado=${e} x=${n-74} y=${r-25} width="148" height="50" rx="25"></rect>
    <rect class="mc__fundo" x=${n-70} y=${r-20} width="140" height="42" rx="21"></rect>
  </g>`}function mz(e,t){let[n,r]=[CL(e,0),CL(e,1)],i=eR(e),a=`${Math.max(n,r)} sementes a ${Math.min(n,r)}.`,[o,s]=i===null?[`Empate`,`Vinte e quatro sementes para cada lado.`]:e.modo===`dupla`?[`${rz(e,i)} ganhou!`,a]:i===0?[`Você ganhou!`,a]:[`O Elefante ganhou`,`${a} Desfazer volta a última jogada, para tentar outro caminho.`];return B(o,s,`Jogar outra`,()=>ER(e.modo,t))}function hz(e){return bR===null?ez(e)?wR===``?`O Elefante está pensando…`:wR:wR===``?e.modo===`dupla`?`A vez é do lado ${e.vez===0?`esquerdo`:`direito`}.`:`A sua vez: as suas covas são as da esquerda.`:wR:``}function gz(e,t){oz(e,t);let n=bR?.lugares??e.lugares,r=e=>(n[e]??[]).length,i=e.acabou&&bR===null,a=bR===null&&!ez(e);return S`<main class="jg mc" data-jogo="mancala">
    ${L(`#/mancala`,`Menu`,dR[e.modo],`${r(W(0))} × ${r(W(1))}`)}
    <svg
      class="mc__tabuleiro"
      viewBox="0 0 ${fR} ${hR}"
      role="group"
      aria-label="O tabuleiro. As covas da esquerda descem para o pote de baixo, e as da direita sobem para o de cima."
      data-vez=${e.vez}
      ?data-ocupado=${bR!==null}
      @click=${n=>{let r=n.target.closest(`[data-cova]`);r!==null&&sz(e,Number(r.dataset.cova),t)}}
    >
      ${ob([],()=>uz)} ${pz(1,r(W(1)))} ${pz(0,r(W(0)))}
      ${n.map((t,n)=>n===W(0)||n===W(1)?w:fz(e,n,r(n)))}
      ${dz(e)}
      <g class="mc__placa" transform=${`translate(196 33)`}>
        <text class="mc__conta" y="5">${r(W(1))}</text>
      </g>
      <g class="mc__placa" transform=${`translate(24 ${hR-33})`}>
        <text class="mc__conta" y="5">${r(W(0))}</text>
      </g>
      ${e.modo===`dupla`?w:C`<g class="mc__elefante" ?data-pensa=${ez(e)&&!e.acabou} transform="translate(25 27) scale(0.44)"
              >${hf}</g>`}
    </svg>
    ${i?mz(e,t):S`<p class="jg__aviso jg__largura" role="status">${hz(e)}</p>`}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{TR(),tR(e),_L(e),t()},{desligado:e.historico.length===0||e.acabou&&eR(e)===0})}
      ${z(`dica`,`Dica`,()=>{CR=uR(nR(e),e.vez,`dificil`,Math.random),wR=`Experimente a cova acesa.`,t()},{desligado:e.acabou||!a})}
    </div>
  </main>`}var _z={id:`mancala`,nome:`Mancala`,frase:`Semeie cova a cova e encha o pote antes do Elefante.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?gL():null;return n===null?cz(t):gz(n,t)},esquecer:TR,tecla:(e,t)=>{let n=gL();if(n===null)return!1;let r=Number(e);if(e!==` `&&Number.isInteger(r)&&r>=1&&r<=6)return sz(n,n.vez===0?r-1:12-r+1,t),!0;let i=document.activeElement?.closest(`[data-cova]`);return!i||e!==`Enter`&&e!==` `?!1:(sz(n,Number(i.dataset.cova),t),!0)}},vz=`jogos_memoria_partida`,yz=`jogos_memoria_recordes`,bz=()=>O(vz),xz=e=>k(vz,e),Sz={12:3,16:4,24:4},Cz=e=>e.achadas.length===e.cartas.length;function wz(e){e.viradas.length===2&&(e.viradas=[])}function Tz(e,t){if(wz(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var Ez=1200,eB=!1,tB;function nB(){eB=!1,clearTimeout(tB)}function rB(e,t){xz(function(e,t,n){let r=hh(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:hh([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}(e,u4.length,Math.random)),nB(),y(`memoria/jogar`),t()}function iB(e,t,n){if(Cz(e))return;clearTimeout(tB);let r=e.achadas.length;Tz(e,t),Cz(e)&&(eB=ph(yz,e.tamanho,e.jogadas)),xz(e),e.viradas.length===2&&(tB=setTimeout(()=>{wz(e),xz(e),n()},Ez)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{iy(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),Cz(e)&&I()})}function aB(e){let t=bz(),n=j(yz);return R({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!Cz(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(Sz).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${N(r,`jogada`,`jogadas`)}`,escolher:()=>rB(t,e)}})})}function oB(e,t){let n=Sz[e.tamanho],r=e.cartas.length/n;return S`<main class="jg mm" data-jogo="memoria">
    ${L(`#/memoria`,`Menu`,N(e.jogadas,`jogada`,`jogadas`),A(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=u4[n];return S`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>iB(e,r,t)}
        >
          ${a?sy(o?.svg??``):fv}
        </button>`})}
    </div>
    ${Cz(e)?B(`Todos os pares!`,`Em ${N(e.jogadas,`jogada`,`jogadas`)} e ${A(e.segundos)}${eB?`, o seu recorde`:``}.`,`Jogar outro`,()=>rB(e.tamanho,t)):w}
  </main>`}var sB={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?bz():null;return n===null?aB(t):oB(n,t)},esquecer:nB,bater:()=>{let e=bz();return e===null||Cz(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,xz(e),!0)}},cB=`jogos_minas_partida`,lB=`jogos_minas_tempos`,uB=()=>O(cB),dB=e=>k(cB,e),fB={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},pB=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function mB(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var hB=e=>{let{largura:t,altura:n}=fB[e];return Array.from({length:t*n},(e,r)=>mB(r,t,n))};function gB(e,t){let{largura:n,altura:r}=fB[e.nivel],i=new Set(e.minas);return mB(t,n,r).filter(e=>i.has(e)).length}function _B(e,t,n){let{largura:r,altura:i}=fB[e],a=r*i,o=hB(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function vB(e,t,n){let{largura:r,altura:i,minas:a}=fB[e],o=new Set([t,...mB(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=hh(s,n).slice(0,a);if(_B(e,new Set(r),t))return r}}var yB=e=>e.estado===`ganhou`||e.estado===`perdeu`;function bB(e,t){let{largura:n,altura:r,minas:i}=fB[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=mB(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function xB(e,t,n){if(yB(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=vB(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){bB(e,[t]);return}let{largura:r,altura:i}=fB[e.nivel],a=mB(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===gB(e,t)&&bB(e,a)}var SB={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},CB=400,wB=!1,TB=!1,EB,eV=!1;function tV(){clearTimeout(EB)}function nV(){TB=wB=!1,tV()}function rV(e,t){dB(pB(e)),nV(),y(`minas/jogar`),t()}function iV(e,t,n,r){yB(e)||(n?function(e,t){yB(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}(e,t):xB(e,t,Math.random),e.estado===`ganhou`&&(TB=ph(lB,e.nivel,e.segundos),I()),dB(e),r())}function aV(e){let t=uB(),n=j(lB);return R({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${SB[t.nivel]}`}:null,escolhas:Object.keys(fB).map(t=>{let r=n[t];return{id:t,nome:SB[t],detalhe:r===void 0?`${fB[t].minas} minas`:A(r),escolher:()=>rV(t,e)}})})}var oV=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,sV=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`;function cV(e,t){let{largura:n,altura:r,minas:i}=fB[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return S`<main class="jg cm" data-jogo="minas">
    ${L(`#/minas`,`Menu`,`${i-o.size} minas`,A(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?gB(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return S`<button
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
          @pointerdown=${n=>{eV=!1,tV(),n.pointerType!==`mouse`&&(EB=setTimeout(()=>{eV=!0,iV(e,i,!0,t)},CB))}}
          @pointerup=${tV}
          @pointerleave=${tV}
          @pointercancel=${tV}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&iV(e,i,!0,t)}}
          @click=${()=>{eV||iV(e,i,wB&&!c,t),eV=!1}}
        >
          ${d?sV:u?oV:c&&l>0?l:w}
        </button>`})}
    </div>
    ${yB(e)?B(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${A(e.segundos)}${TB?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>rV(e.nivel,t)):S`<div class="jg__acoes jg__largura">
            ${z(`bandeira`,`Pôr bandeiras`,()=>{wB=!wB,t()},{ligado:wB})}
          </div>`}
  </main>`}var lV={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?uB():null;return n===null?aV(t):cV(n,t)},esquecer:nV,bater:()=>{let e=uB();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,dB(e),!0)}},uV=`jogos_minigolfe_partida`,dV=`jogos_minigolfe_recordes`,fV=e=>e!==null&&Cf[e.campo]?.buracos[e.qual]!==void 0&&Array.isArray(e.tacadas)&&e.tacadas.length===e.qual+1&&Number.isFinite(e.bola?.x+e.bola?.y);function pV(){let e=O(uV);return fV(e)?e:null}function mV(e){let t=e.bola.vx===0&&e.bola.vy===0,[n,r]=t?[e.bola.x,e.bola.y]:e.de,i=!t&&(e.tacadas[e.qual]??0)>=10;k(uV,{...e,bola:{x:n,y:r,vx:0,vy:0},feito:i?`teto`:e.feito,rola:0,sobra:0})}var hV=4,gV=3,_V=.05,vV=160,yV=null,bV=null,xV=null,SV=null,CV=``,wV=!1,TV=null;function EV(){bV?.parar(),SV=xV=yV=bV=null,CV=``,wV=!1,TV=null}function eH(e,t){var n;EV(),mV((n=Cf[e].buracos[0],{campo:e,qual:0,tacadas:[0],bola:mp(n),de:n.saida,feito:null,tempo:0,rola:0,sobra:0})),y(`minigolfe/jogar`),t()}var tH={agua:`Caiu na água: mais uma tacada.`,toca:`Entrou na toca!`,cogumelo:`Boing!`,parou:``};function nH(e,t){CV=tH[t]??CV,t===`cogumelo`?TV={qual:(pp(e).cogumelos??[]).findIndex(([t,n])=>Math.hypot(e.bola.x-t,e.bola.y-n)<5+wf+1),falta:vV}:t!==`toca`&&(_p(e)&&(wV=ph(dV,e.campo,vp(e))),(wV||t===`caiu`&&e.tacadas[e.qual]===1)&&I(),mV(e))}function rH(e,t){if(!(yV===null||!um(yV)&&TV===null)){TV!==null&&(TV.falta-=e)<=0&&(TV=null);for(let t of lm(yV,e))nH(yV,t);t()}}function iH(e,t,n){xV=null,CV=``,am(e,t.rumo,t.forca)&&mV(e),n()}var aH=e=>e.feito===null&&!hp(e);function oH(e,t){if(SV?.id!==e.pointerId)return;let n=e.currentTarget.querySelector(`.mg__campo`);if(n===null)return;let r=100/n.getBoundingClientRect().width,[i,a]=[(SV.x-e.clientX)*r,(SV.y-e.clientY)*r],o=Math.hypot(i,a);xV=o<hV?null:{rumo:Math.atan2(a,i),forca:Math.min(1,(o-hV)/42)},t()}function sH(e,t,n,r){SV?.id===t.pointerId&&(SV=null,n&&xV!==null?iH(e,xV,r):(xV=null,r()))}function cH(e){let t=pV(),n=j(dV);return R({jogo:`minigolfe`,classe:`mg`,nome:`Minigolfe`,regra:`Puxe para trás, em qualquer lugar da tela, e solte: quanto mais longe, mais forte. Leve a bola ao buraco da bandeira com o mínimo de tacadas. São seis buracos por campo.`,continuar:t!==null&&!_p(t)&&vp(t)>0?{href:`#/minigolfe/jogar`,texto:`Continuar: ${Cf[t.campo].nome}, buraco ${t.qual+1}`}:null,titulo:`Escolha o campo`,escolhas:Object.keys(Cf).map(t=>{let r=n[t];return{id:t,nome:Cf[t].nome,detalhe:r===void 0?`meta: ${yp(t)}`:`recorde: ${r}`,escolher:()=>eH(t,e)}})})}function lH(e,t){let n=`hsl(${Math.round(52-t.forca*52)} 100% ${Math.round(62-t.forca*8)}%)`,r=om(e,t.rumo,t.forca,18+t.forca*42);return C`${r.map(([e,t],i)=>C`<circle class="mg__ponto" cx=${e} cy=${t} r=${1.5-i/r.length*.7} fill=${n}></circle>`)}
    <g transform=${`translate(${e.bola.x} ${e.bola.y}) rotate(${t.rumo*180/Math.PI})`}>${sh(t.forca)}</g>`}var uH=e=>(pp(e).moveis??[]).map(t=>{if(t.tipo===`catavento`){let n=em(t,e.tempo)*180/Math.PI;return C`<g transform=${`translate(${t.x} ${t.y}) rotate(${n})`}>${ob([t],()=>rh(t.r))}</g>`}let[n,r]=Ep(t,e.tempo);return C`<g transform=${`translate(${n} ${r}) rotate(${Math.sin(e.tempo/90)*6})`}>${nh}</g>`}),dH=e=>(pp(e).cogumelos??[]).map(([e,t],n)=>C`<g transform=${`translate(${e} ${t}) scale(${TV?.qual===n?1.18:1})`}>${th}</g>`);function fH(e){return S`<ol class="mg__cartao jg__largura" aria-label="As tacadas em cada buraco">
    ${fp(e).map((t,n)=>{let r=e.tacadas[n],i=n<e.qual||n===e.qual&&e.feito!==null;return S`<li
        ?data-agora=${n===e.qual}
        ?data-bom=${i&&(r??0)<=t.meta}
        aria-label=${`Buraco ${n+1}, meta ${t.meta}: ${r===void 0?`por jogar`:N(r,`tacada`,`tacadas`)}`}
      >
        <small>meta ${t.meta}</small><b>${r??`·`}</b>
      </li>`})}
  </ol>`}function pH(e,t){let n=e.tacadas[e.qual]??0,{meta:r}=pp(e);if(_p(e)){let n=vp(e);return B(wV?`Recorde do campo!`:`Campo completo!`,`${N(n,`tacada`,`tacadas`)} nos seis buracos. A meta era ${yp(e.campo)}.`,`Jogar de novo`,()=>eH(e.campo,t))}return B(e.feito===`teto`?`Este fica para a próxima`:n===1?`De primeira!`:n<r?`Melhor que a meta!`:n===r?`Na meta!`:`Entrou!`,e.feito===`teto`?`Foram 10 tacadas, o máximo por buraco.`:`${N(n,`tacada`,`tacadas`)}. A meta era ${r}.`,`Próximo buraco`,()=>{bp(e),CV=``,mV(e),t()})}function mH(e,t){bV??=t6(e=>rH(e,t),t);let n=pp(e),r=Math.hypot(e.bola.x-n.buraco[0],e.bola.y-n.buraco[1])<14,i=CV!==``||!aH(e)||(e.tacadas[e.qual]??0)>0||e.qual>0?CV:`Puxe para trás e solte.`;return S`<main class="jg mg" data-jogo="minigolfe">
    ${L(`#/minigolfe`,`Menu`,n.nome,S`<span aria-label=${`Buraco ${e.qual+1} de ${fp(e).length}`}
        >${e.qual+1} de ${fp(e).length}</span
      >`)}
    <div
      class="mg__area jg__toque"
      @pointerdown=${t=>function(e,t){aH(e)&&SV===null&&t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),SV={id:t.pointerId,x:t.clientX,y:t.clientY})}(e,t)}
      @pointermove=${e=>oH(e,t)}
      @pointerup=${n=>sH(e,n,!0,t)}
      @pointercancel=${n=>sH(e,n,!1,t)}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div
        class="mg__campo"
        role="img"
        aria-label=${`${n.nome}: ${hp(e)?`a bola está rolando`:`a bola está parada`}`}
        data-qual=${e.qual}
        data-tacadas=${e.tacadas[e.qual]??0}
        data-feito=${e.feito??w}
        ?data-rola=${hp(e)}
        ?data-mira=${xV!==null}
      >
        ${ob([e.campo,e.qual],()=>S`<svg viewBox="0 0 ${100} ${150}">${ih(n,e.campo)}</svg>`)}
        <svg viewBox="0 0 ${100} ${150}">
          ${dH(e)} ${uH(e)} ${xV===null?w:lH(e,xV)}
          ${e.feito===`caiu`?w:C`<g transform=${`translate(${e.bola.x} ${e.bola.y})`}>${oh}</g>`}
          <g class="mg__bandeira" ?data-perto=${r} transform=${`translate(${n.buraco[0]} ${n.buraco[1]})`}>
            ${ah}
          </g>
        </svg>
      </div>
    </div>
    ${fH(e)}
    ${e.feito===null?S`<p class="jg__aviso mg__aviso jg__largura" role="status">${i}</p>`:pH(e,t)}
  </main>`}var hH={id:`minigolfe`,nome:`Minigolfe`,frase:`Puxe, mire e solte: três campos, com água, ladeira e catavento.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?(yV??=pV())===null?cH(t):mH(yV,t):cH(t),esquecer:EV,tecla:(e,t)=>{if(yV===null||!aH(yV))return!1;let n={ArrowLeft:-3,ArrowRight:gV}[e],r={ArrowUp:_V,ArrowDown:-.05}[e],[i,a]=pp(yV).buraco,o=xV??{rumo:Math.atan2(a-yV.bola.y,i-yV.bola.x),forca:.4};if(e===` `||e===`Enter`){if(xV===null)xV=o;else return iH(yV,xV,t),!0}else if(n!==void 0)xV={...o,rumo:o.rumo+n*Math.PI/180};else if(r!==void 0)xV={...o,forca:Math.min(1,Math.max(0,o.forca+r))};else return!1;return t(),!0}},gH=`jogos_paciencia_partida`,_H=`jogos_paciencia_tempos`,vH=()=>O(gH),yH=e=>k(gH,e),bH=[8,7,0],xH=e=>Math.floor(e/13),SH=e=>e%13,CH=e=>xH(e)%2==0,wH=12;function TH(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var EH=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function eU(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function tU(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&xH(r)===i&&e.bases[i]===SH(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?SH(r)===wH:CH(a)!==CH(r)&&SH(a)===SH(r)+1}function nU(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=eU(e,t,r);return i!==null&&tU(e,n,i)}function rU(e,t,n){if(!nU(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=eU(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var iU=e=>e.bases.every(e=>e===13);function aU(e,t,n){let r=eU(e,t,n);if(r===null)return null;let i=9+xH(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>nU(e,[t,r,n]));return u===void 0?null:[t,u,n]}function oU(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+xH(n),1];if(nU(e,r))return r}return null}function sU(e,t){let n=SH(t),r=CH(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function cU(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function lU(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&SH(e.abertas[0])===wH);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+xH(s),1];if(nU(e,c)){if(sU(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!nU(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):SH(a[0])!==wH&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[xH(i)]===SH(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];nU(e,s)&&n.push({jogadas:[s,[t,9+xH(i),1]],peso:35})}}}for(let{carta:i,toques:a}of cU(e,t)){let o=Array.from({length:a},()=>bH),s=9+xH(i);if(tU(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&sU(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!tU(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var uU=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function dU(e,t,n){let r=new Set,i=[],a=e=>{if(iU(e))return!0;let o=uU(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of lU(e,t)){let r=EH(e);for(let e of n)rU(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var fU=400,pU=5e3;function mU(e,t){for(;;){let n=hh(Array.from({length:52},(e,t)=>t),t),r=TH(n);if(dU(r,e,fU)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}var hU=e=>JSON.stringify(e);function gU(e){let t=dU(e.mesa,e.compra,pU);if(t===null)return null;let n=new Map,r=EH(e.mesa);for(let i of t)n.set(hU(r),i),rU(r,e.compra,i);return n}var _U=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],vU=90,yU=8,bU=``,xU=null,SU=null,CU=!1,wU;function TU(){bU=``,SU=xU=null,CU=!1,clearTimeout(wU),wU=void 0,oW()}function EU(e,t){yH(mU(e,Math.random)),TU(),y(`paciencia/jogar`),t()}function eW(e,t,n){iU(e.mesa)||(xU=null,bU=``,t===null||!function(e,t){return rU(e.mesa,e.compra,t)?(e.feitas.push(t),!0):!1}(e,t)?bU=`Esta carta ainda não tem para onde ir.`:iU(e.mesa)&&(e.dicas===0&&(CU=ph(_H,String(e.compra),e.segundos)),I()),yH(e),n())}function tW(e){let t=vH(),n=t===null?null:oU(t.mesa);t===null||n===null?(wU=void 0,e()):(wU=setTimeout(()=>tW(e),vU),eW(t,n,e))}function nW(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${dh(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${dh(i)}: leve para a coluna vazia.`:`${dh(i)}: ponha sobre ${dh(a)}.`}function rW(e,t){let n=hU(e.mesa);SU?.has(n)||(SU=gU(e)),xU=SU?.get(n)??null,e.dicas+=1,bU=xU===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:nW(e,xU),yH(e),t()}var iW=null,aW=!1;function oW(){for(let e of iW?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);iW=null}var sW=e=>e?.closest(`[data-pilha]`)??null;function cW(e){if(iW?.andou)return;oW(),aW=!1;let t=e.target.closest(`[data-quantas]`),n=sW(t);if(t===null||n===null||e.button!==0||wU!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];iW={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function lW(e){if(iW===null)return;let t=e.clientX-iW.x,n=e.clientY-iW.y;if(!iW.andou){if(Math.hypot(t,n)<yU)return;iW.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of iW.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of iW.cartas)e.style.translate=`${t}px ${n}px`}function uW(e,t,n){if(iW===null)return;let{de:r,quantas:i,andou:a,cartas:o}=iW,s=o[0]?.getBoundingClientRect();if(oW(),!a||s===void 0)return;aW=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=sW(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(nU(t.mesa,s)){eW(t,s,n);return}}}var dW=e=>S`<b>${lh[SH(e)]}${fh(xH(e))}</b>${fh(xH(e))}`,fW=(e,t=0)=>S`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${CH(e)}
    >${dW(e)}</span
  >`,pW=.14,mW=.3,hW=3.9;function gW(e){let t=vH(),n=j(_H);return R({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!iU(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${_U.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:_U.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:A(a),escolher:()=>EU(t,e)}})})}function _W(e,t){let n=wU!==void 0;return S`<p class="jg__aviso jg__largura" role="status">${bU}</p>
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{(function(e){e.feitas.pop(),e.mesa=TH(e.baralho);for(let t of e.feitas)rU(e.mesa,e.compra,t)})(e),xU=null,bU=``,yH(e),t()},{desligado:e.feitas.length===0||n})}
      ${z(`dica`,`Dica`,()=>rW(e,t),{desligado:n})}
      ${oU(e.mesa)===null?w:z(`subir`,`Subir todas`,()=>tW(t),{desligado:n})}
    </div>`}function vW(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=xU?.[0],s=xU?.[1],c=(n,r,i,a=0)=>S`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${dh(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${CH(n)}
      ?data-dica=${o===r&&i<=(xU?.[2]??0)}
      @click=${()=>{aW?aW=!1:wU===void 0&&eW(e,aU(e.mesa,r,i),t)}}
    >
      ${dW(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return S`<main class="jg pc" data-jogo="paciencia">
    ${L(`#/paciencia`,`Menu`,N(e.feitas.length,`jogada`,`jogadas`),A(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${cW}
      @pointermove=${lW}
      @pointerup=${n=>uW(n,e,t)}
      @pointercancel=${oW}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return S`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${ch[t]?.nome}: ${N(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${fh(t)} ${e>1?fW(r-1):w}
            ${e>0?c(r,n,1):w}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>fW(e,(t+1-l.length)*u))}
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
          @click=${()=>eW(e,bH,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*pW+Math.max(0,t.length-1)*mW,i=Math.min(1,hW/Math.max(r,1));return S`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${N(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>S`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*pW*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*pW+a*mW)*i))}
          </div>`})}
      </div>
    </div>
    ${iU(e.mesa)?B(`Todas no lugar!`,`Em ${N(e.feitas.length,`jogada`,`jogadas`)} e ${A(e.segundos)}${CU?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>EU(e.compra,t)):_W(e,t)}
  </main>`}var yW={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?vH():null;return n===null?gW(t):vW(n,t)},esquecer:TU,bater:()=>{let e=vH();return e===null||e.feitas.length===0||iU(e.mesa)?!1:(e.segundos+=1,yH(e),!0)}},bW=e=>e.split(` `),xW={facil:bW(`gato pato sapo vaca foca galo lobo urso leão tatu boca dedo mesa sofá cama copo faca bule pote bolo pipa bola dado roda moto trem casa muro rede lago lama lixo lupa luva meia mala saia neve vela vaso flor rosa pera coco caju figo café suco sopa sino selo sala piso rolo rato rabo onda ilha mapa foto fogo fita gelo gota grão hora jogo lata mato moça mola olho pano pele pena poço raio ramo remo seda seta tela teto tubo vale vila alho arca arco anel aula aipo alvo amor beco bico bife boia bota cabo cano capa cera chão cola copa cuia dama doce duna eixo gado gema gola goma guia irmã isca jaca jipe juba lava leme loja maçã mico nave onça osso ouro pavê pião pino raia riso roça saco soja sono taça teia time toca vara viga xale zero ioiô robô bebê judô vovó`),medio:bW(`metrô amigo anzol areia arroz avião balão balde banco barco barro beijo bicho bloco blusa bolha bolso botão braço brisa burro cabra caixa calça calor caldo campo canal canoa canto carro carta cauda cerca cesta chave chuva cinto circo cobra coala colar conta coral corda coroa corpo couve cravo creme dança dente disco farol feira festa ficha filme fogão folha forno fruta funil gaita galho ganso garfo golfe gorro grade grama grilo grupo hotel jarra jaula lagoa lápis leite lenço letra limão linha livro lousa louça manga mamão manto metal milho moeda moita molho morro mundo museu navio ninho nuvem palco palha panda papel pasta pedal pedra peixe pente piano pilha pinha pista placa poeta pomar pomba ponte porco porta praia prato prego prima pulga pulso rádio rampa régua reino renda ritmo rocha ronco roupa sabão salsa salto samba selva sinal sítio sonho surfe tampa tango tarde tecla tênis terra tigre tinta torre torta touro trigo troca trono turma urubu vagem vagão vapor varal vento verão vidro viola zebra aluno bacia banho barba batom berço brejo buquê chalé chefe clube dupla fenda flora fonte garoa haste jegue lebre lince malha marca melão morsa nariz pavão pudim quati salão senha telha texto trave valsa vespa gruta potro túnel`),dificil:bW(`tromba abelha açúcar agenda agulha alface âncora árvore azeite baleia banana batata boneca botina brinco cabana cabelo cabide caneca caneta canela carona casaco castor cavalo cebola cereja chapéu cidade cinema coelho colete colher coluna concha cometa coruja dragão escada escola escova esfera espiga estojo estufa fábula faísca farofa feijão figura flauta gaveta geleia girafa goiaba gorila hélice jacaré janela jardim jiboia joelho jornal lancha leitão macaco maleta médico melado menino moinho muleta música novelo óculos orelha ovelha palito panela paçoca parede parque pastel patins pepino pérola peteca picolé pijama pintor pipoca pirata planta pomada queijo quadro raposa riacho sacola salada sapato semana sirene tambor tapete teatro tecido tijolo tomada tomate toalha trança tucano tulipa veludo viagem violão vulcão xadrez xícara cocada bigode bolero bombom broche bronze careta desejo diário enxada fivela folião garoto guache jaleco laptop oceano pincel rabeca rabada regata safira salsão soneca tabela tigela trator treino varejo vitral zangão`)},SW=`jogos_palpite_partida`,CW=`jogos_palpite_placar`,wW=`jogos_palpite_recentes`,TW=()=>O(SW),EW=e=>k(SW,e),eG=e=>O(CW)?.[e]??{vitorias:0,seguidas:0},tG=(e,t)=>k(CW,{...O(CW),[e]:t}),nG=e=>O(wW)?.[e]??[],rG={facil:{letras:4,palpites:7},medio:{letras:5,palpites:6},dificil:{letras:6,palpites:6}},iG=e=>dx(e).toUpperCase();function aG(e,t){let n=[...t].filter((t,n)=>t!==e[n]);return[...e].map((e,r)=>{if(e===t[r])return`certa`;let i=n.indexOf(e);return i<0?`fora`:(n.splice(i,1),`noutra`)})}var oG=e=>e.palpites.at(-1)===iG(e.palavra),sG=e=>oG(e)||e.palpites.length>=rG[e.nivel].palpites;function cG(e){let t=iG(e.palavra),n=new Map;for(let r of e.palpites)aG(r,t).forEach((e,t)=>{let i=r[t],a=n.get(i);(a===void 0||e===`certa`||e===`noutra`&&a===`fora`)&&n.set(i,e)});return n}function lG(e){if(e.dica!==null||sG(e))return!1;let t=[...iG(e.palavra)].findIndex((t,n)=>!e.palpites.some(e=>e[n]===t));return t<0?!1:(e.dica=t,!0)}var uG={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},dG={certa:`no lugar certo`,noutra:`em outro lugar`,fora:`não tem`},fG=[`De primeira!`,`Que pontaria!`,`Muito bem!`,`Boa!`,`Na conta!`,`Ufa!`,`No último!`],pG=[`QWERTYUIOP`,`ASDFGHJKL`,`ZXCVBNM`],mG=400,hG=170,gG=``,_G=null,vG,yG=0;function bG(){gG=``,_G=null,yG=0,clearTimeout(vG)}function xG(e,t){let n=function(e,t,n){let r=xW[e],i=r.filter(e=>!t.includes(e)),a=i.length>0?i:r;return{nivel:e,palavra:a[M(a.length,n)],palpites:[],rascunho:``,dica:null}}(e,nG(e),Math.random);(function(e,t){let n=Math.floor(xW[e].length*2/3),r=[...nG(e),t].slice(-n);k(wW,{...O(wW),[e]:r})})(e,n.palavra),EW(n),bG(),y(`palpite/jogar`),t()}function SG(e,t){var n=e;let r=n.rascunho.length<rG[n.nivel].letras?`curto`:n.palpites.includes(n.rascunho)?`repetido`:(n.palpites.push(n.rascunho),n.rascunho=``,`valeu`);if(r!==`valeu`){yG+=1,gG=r===`curto`?`Faltam letras.`:`Este palpite você já deu.`,t();return}gG=``,sG(e)&&tG(e.nivel,function(e,t){return oG(t)?{vitorias:e.vitorias+1,seguidas:e.seguidas+ +(t.dica===null)}:{...e,seguidas:0}}(eG(e.nivel),e)),EW(e);let i=()=>{_G=null,oG(e)&&I(),t()};clearTimeout(vG),ny()?i():(_G=e.palpites.length-1,vG=setTimeout(i,mG+hG*rG[e.nivel].letras),t())}function CG(e,t,n){if(sG(e))return!1;if(t===`Enter`)return SG(e,n),!0;if(t===`Backspace`){let t=e;t.rascunho=t.rascunho.slice(0,-1)}else if(!function(e,t){let n=iG(t);return sG(e)||!/^[A-Z]$/.test(n)||e.rascunho.length>=rG[e.nivel].letras?!1:(e.rascunho+=n,!0)}(e,t))return!1;return gG=``,EW(e),n(),!0}var wG=(e,t,n)=>S`<span class="pl__letra" data-marca=${t??w} aria-label=${n}>${e}</span>`,TG=(e,t,n)=>S`<li>${wG(e,t,`${e}, ${dG[t]}`)} ${n}</li>`;function EG(e){let t=TW();return R({jogo:`palpite`,classe:`pl`,nome:`Palpite`,regra:`Há uma palavra secreta, sempre uma coisa do dia a dia. Dê um palpite do mesmo tamanho, e as cores contam o que você acertou. Não precisa pôr acento, e o cê vale por cê-cedilha.`,continuar:t!==null&&!sG(t)&&t.palpites.length>0?{href:`#/palpite/jogar`,texto:`Continuar: ${uG[t.nivel]}`}:null,escolhas:Object.keys(rG).map(t=>{let{vitorias:n,seguidas:r}=eG(t);return{id:t,nome:uG[t],detalhe:`${rG[t].letras} letras`,recorde:n===0?void 0:r>1?`${r} seguidas`:N(n,`vitória`,`vitórias`),escolher:()=>xG(t,e)}}),extra:S`<ul class="pl__legenda jg__largura">
      ${TG(`G`,`certa`,`A letra está no lugar certo.`)}
      ${TG(`A`,`noutra`,`A palavra tem a letra, mas em outro lugar.`)}
      ${TG(`T`,`fora`,`A palavra não tem a letra, ou não a tem outra vez.`)}
    </ul>`})}function eK(e,t){let{letras:n}=rG[e.nivel],r=iG(e.palavra),i=e.palpites[t];if(i!==void 0){let e=aG(i,r);return S`<div class="pl__linha" ?data-virando=${_G===t}>
      ${e.map((e,t)=>wG(i[t],e,`${i[t]}, ${dG[e]}`))}
    </div>`}let a=t===e.palpites.length&&!sG(e);return S`<div class="pl__linha" ?data-vez=${a} data-recusa=${a&&yG>0?yG%2:w}>
    ${Array.from({length:n},(t,n)=>{let i=a?e.rascunho[n]??``:``,o=a&&i===``&&e.dica===n;return S`<span
        class="pl__letra"
        ?data-cheia=${i!==``}
        ?data-dada=${o}
        aria-label=${i===``?o?`a dica: ${r[n]}`:`vazia`:i}
        >${o?r[n]:i}</span
      >`})}
  </div>`}function tK(e,t){let n=cG(e),r=(n,r,i,a)=>S`<button
      type="button"
      class="pl__tecla"
      data-tecla=${n}
      data-marca=${a??w}
      aria-label=${a===void 0?r:`${r}, ${dG[a]}`}
      @pointerdown=${e=>e.preventDefault()}
      @click=${()=>CG(e,n,t)}
    >
      ${i}
    </button>`;return S`<div class="pl__teclado" role="group" aria-label="O teclado">
    ${pG.map((e,t)=>S`<div class="pl__fila">
          ${t===2?r(`Backspace`,`Apagar`,uy(`apagarLetra`)):w}
          ${[...e].map(e=>r(e,e,e,n.get(e)))}
          ${t===2?r(`Enter`,`Dar o palpite`,uy(`enviar`)):w}
        </div>`)}
  </div>`}function nK(e,t){let{seguidas:n}=eG(e.nivel),r=e.palavra.toUpperCase();return oG(e)?B(fG[e.palpites.length-1]??`Boa!`,`A palavra era ${r}, em ${N(e.palpites.length,`palpite`,`palpites`)}.${n>1?` São ${n} seguidas!`:``}`,`Outra palavra`,()=>xG(e.nivel,t)):B(`Era ${r}`,`A próxima você pega.`,`Outra palavra`,()=>xG(e.nivel,t))}function rK(e,t){let{letras:n,palpites:r}=rG[e.nivel],i=sG(e)&&_G===null;return S`<main class="jg pl" data-jogo="palpite">
    ${L(`#/palpite`,`Menu`,uG[e.nivel],`${Math.min(e.palpites.length+1,r)} de ${r}`)}
    <div
      class="pl__palpites"
      style=${`--letras:${n};--linhas:${r}`}
      data-palpites=${e.palpites.length}
    >
      ${Array.from({length:r},(t,n)=>eK(e,n))}
    </div>
    ${i?nK(e,t):S`<p class="jg__aviso pl__aviso jg__largura" role="status">${gG}</p>
            ${tK(e,t)}
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dica===null?`Dica: mostrar uma letra`:`A dica já foi`,()=>{lG(e)&&(gG=`Esta letra é do lugar dela.`),EW(e),t()},{desligado:e.dica!==null||sG(e)})}
            </div>`}
  </main>`}var iK={id:`palpite`,nome:`Palpite`,frase:`Descubra a palavra secreta pelas cores das letras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?TW():null;return n===null?EG(t):rK(n,t)},esquecer:bG,tecla:(e,t)=>{let n=TW();return n===null||e===`Enter`&&document.activeElement?.matches(`a, button:not(.pl__tecla)`)?!1:CG(n,e,t)}},aK=`jogos_sudoku_partida`,oK=`jogos_sudoku_opcoes`,sK=`jogos_sudoku_tempos`,cK={relogio:!0,marcarRepetidos:!0,conferir:!1},lK=()=>O(aK),uK=e=>k(aK,e),dK=()=>({...cK,...O(oK)}),fK=e=>k(oK,e),pK=[1,2,3,4,5,6,7,8,9],mK=Array.from({length:81},(e,t)=>t),hK=[0,1,2,3,4,5,6,7,8].flatMap(e=>[mK.filter(t=>Math.floor(t/9)===e),mK.filter(t=>t%9===e),mK.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),gK=mK.map(e=>[...new Set(hK.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]),_K=1022;function vK(e,t){let n=0;for(let r of gK[t]??[])n|=1<<(e[r]??0);return _K&~n}function yK(e){let t=0;for(let n=e;n!==0;n&=n-1)t+=1;return t}var bK=e=>pK.filter(t=>!!(e&1<<t)),xK=e=>31-Math.clz32(e&-e);function SK(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function CK(e){let t=-1,n=0,r=10;for(let i of mK){if(e[i]!==0)continue;let a=vK(e,i),o=yK(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:bK(n)}}function wK(e,t=2){let n=[...e],r=0,i=()=>{let e=CK(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function TK(e){let t=mK.map(()=>0),n=()=>{let r=CK(t);if(r===null)return!0;for(let i of SK(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function EK(e){let t=mK.map(t=>e[t]===0?vK(e,t):0);for(let e of mK){let n=t[e]??0;if(n!==0&&!(n&n-1))return[e,xK(n)]}for(let e of hK){let n=0,r=0;for(let i of e){let e=t[i]??0;r|=n&e,n|=e}let i=n&~r;if(i===0)continue;let a=xK(i),o=e.find(e=>!!((t[e]??0)&1<<a));if(o!==void 0)return[o,a]}return null}function eq(e){let t=[...e];for(let e=EK(t);e!==null;e=EK(t))t[e[0]]=e[1];return!t.includes(0)}var tq={facil:40,medio:31,dificil:24};function nq(e,t,n){let r=[...e],i=81;for(let e of SK(mK,n)){if(i<=tq[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?wK(r)===1:eq(r))?--i:r[e]=n}return r}function rq(e,t){let n=TK(t),r=nq(n,e,t);for(let i=0;i<20&&e===`dificil`&&eq(r);i++)n=TK(t),r=nq(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:mK.map(()=>0),historico:[],segundos:0,dicas:0}}function iq(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function aq(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){iq(e,[[t,0,0]]);return}let r=(gK[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});iq(e,[[t,n,0],...r])}function oq(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||iq(e,[[t,0,0]])}function sq(e){return e.valores.every((t,n)=>t===e.solucao[n])}var cq=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],lq=e=>cq.find(([t])=>t===e)?.[1]??e,uq=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],dq=null,fq=!1,pq=!1;function mq(){dq=null,pq=fq=!1}function hq(e,t){uK(rq(e,Math.random)),mq(),y(`sudoku/jogar`),t()}function gq(e,t,n){sq(e)||(t(),sq(e)&&I(),sq(e)&&e.dicas===0&&(pq=ph(sK,e.nivel,e.segundos)),uK(e),n())}function _q(e,t){dq!==null&&(fq?function(e,t,n){e.dados[t]===0&&e.valores[t]===0&&iq(e,[[t,0,(e.notas[t]??0)^1<<n]])}(e,dq,t):aq(e,dq,t))}var vq={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function yq(e){let t=dK(),n=lK(),r=j(sK);return R({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.`,continuar:n!==null&&!sq(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${lq(n.nivel)}`}:null,escolhas:cq.map(([t,n])=>{let i=r[t];return{id:t,nome:n,detalhe:i===void 0?`sem tempo ainda`:`melhor: ${A(i)}`,escolher:()=>hq(t,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${uq.map(([n,r])=>fy(n,r,t[n],r=>{fK({...t,[n]:r}),e()}))}
      </div>`})}function bq(e,t,n){let r=t.marcarRepetidos?function(e){return new Set(mK.filter(t=>e[t]!==0&&gK[t]?.some(n=>e[n]===e[t])))}(e.valores):new Set,i=new Set(dq===null?[]:gK[dq]),a=dq===null?0:e.valores[dq];return S`<div class="sd__grade">
    ${e.valores.map((o,s)=>{let c=e.dados[s]!==0,l=r.has(s)||t.conferir&&o!==0&&o!==e.solucao[s],u=e.notas[s]??0;return S`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${o===0?`vazia`:o}`}
        aria-pressed=${dq===s}
        data-i=${s}
        ?data-quadro=${(Math.floor(s/27)+Math.floor(s%9/3))%2==1}
        data-valor=${o}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${o!==0&&o===a}
        ?data-errada=${l}
        @click=${()=>{dq=s,n()}}
      >
        ${o===0?u===0?w:S`<span class="sd__notas"
                >${pK.map(e=>S`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function xq(e,t){let n=dK(),r=n=>()=>gq(e,n,t),i=e.dicas>0?`, com ${N(e.dicas,`dica`,`dicas`)}`:``;return S`<main class="jg sd" data-jogo="sudoku">
    ${L(`#/sudoku`,`Menu`,lq(e.nivel),n.relogio?A(e.segundos):w)}
    ${bq(e,n,t)}
    ${sq(e)?B(`Resolvido!`,`Em ${A(e.segundos)}${pq?`, o seu melhor tempo`:``}${i}.`,`Jogar outro`,()=>hq(e.nivel,t)):S`<div class="sd__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,r(()=>function(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}(e)),{desligado:e.historico.length===0})}
              ${z(`apagar`,`Apagar`,r(()=>dq!==null&&oq(e,dq)))}
              ${z(`anotar`,`Anotar`,()=>{fq=!fq,t()},{ligado:fq})}
              ${z(`dica`,`Dica`,r(()=>{dq=function(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:mK.find(n);return r===void 0?null:(aq(e,r,e.solucao[r]??0),e.dicas+=1,r)}(e,dq)}))}
            </div>
            <div class="sd__numeros jg__largura">
              ${pK.map(t=>S`<button
                    type="button"
                    class="jg__botao"
                    data-numero=${t}
                    ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                    @click=${r(()=>_q(e,t))}
                  >
                    ${t}
                  </button>`)}
            </div>`}
  </main>`}var Sq=`jogos_telhado_recordes`,Cq=1500,wq=320,Tq=380,Eq=`normal`,eJ=null,tJ=null;function nJ(){tJ?.parar(),eJ=tJ=null}var rJ={susto:`Ai!`,queda:`Lá vem o balão!`,vida:`Uma vida de volta!`,pombo:`Que pulo!`};function iJ(e,t){let n=eJ;if(n===null||n.parada||pg(n.partida))return;let r=n.partida;n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null);for(let t of n.brilhos)t.idade+=e;n.brilhos=n.brilhos.filter(e=>e.idade<wq);for(let t of e_(r,e,Math.random)){let e=rJ[t];e!==void 0&&(n.recado={texto:e,falta:Cq}),(t===`peixe`||t===`dourado`)&&n.brilhos.push({x:r.x+5,y:r.y-6,dourado:t===`dourado`,idade:0})}pg(r)&&(n.recado=null,n.recorde=mh(Sq,r.ritmo,hg(r)),n.recorde&&I()),t()}function aJ(e){nJ(),eJ={partida:function(e,t){let n={ritmo:e,x:0,y:92,vy:0,chao:!0,noAr:0,segura:null,pedido:0,cambalhota:!0,gira:null,vidas:7,peixes:0,dourados:0,balao:!1,susto:0,telhados:[{numero:0,x:-110,fim:110*1.1,y:92,coisas:[]}],noCeu:[],feitos:0,sobra:0};return vg(n,t),n}(Eq,Math.random),parada:!0,comecou:!1,recorde:!1,recado:null,brilhos:[]},tJ=t6(t=>iJ(t,e),()=>{eJ!==null&&(eJ.parada=!0,yg(eJ.partida)),e()}),e()}function oJ(e){eJ===null||pg(eJ.partida)||(eJ.parada?(eJ.parada=!1,eJ.comecou=!0,e()):function(e){pg(e)||e.segura!==null||(e.segura=0,e.pedido=ng)}(eJ.partida))}var sJ=()=>{eJ!==null&&yg(eJ.partida)};function cJ(e){let t=j(Sq);return R({jogo:`telhado`,classe:`gt`,nome:`Gato no Telhado`,regra:`O gato corre sozinho, e o toque pula. Segure para ir mais alto, e toque de novo no ar para dar a cambalhota. Pesque os peixes: a cada 50, uma das sete vidas volta.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(gh).map(n=>{let r=t[n];return{id:n,nome:gh[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${rs(r)}`,escolher:()=>function(e,t){nJ(),Eq=e,y(`telhado/jogar`),t()}(n,e)}})})}function lJ(e){let t=e.gira===null||ny()?0:Math.min(1,e.gira/Tq)*360,n=e.chao||e.balao?0:Math.max(-18,Math.min(18,e.vy/7));return C`<g class="gt__gato" opacity=${e.susto>0&&!e.balao&&!pg(e)&&Math.floor(e.susto/110)%2==1?.35:1} transform=${`translate(26 ${e.y.toFixed(2)})`}>
    ${e.balao?s1:w}
    <g transform=${`rotate(${(t+n).toFixed(1)} 0 -6)`}>${o1(e.x/3.2,!e.chao)}</g>
  </g>`}var uJ=e=>C`<g role="img" aria-label=${N(e,`vida`,`vidas`)}>${Array.from({length:7},(t,n)=>C`<path class="gt__vida" ?data-foi=${n>=e} d=${c1}
      transform=${`translate(${7+n*7.6} 8) scale(1.05)`}></path>`)}</g>`;function dJ(e,t){let n=e.x-26,r=e.telhados.filter(e=>e.x<n+110+4&&e.fim>n-4);return C`${ob([],()=>s_)} ${function(e){let t=Math.floor(e/a_),n=Math.max(0,(e/a_-t-.65)/o_);return C`${c_[t%i_.length]}
    ${n>0?C`<g opacity=${n.toFixed(2)}>${c_[(t+1)%i_.length]}</g>`:``}`}(e.x)}
    ${m_.map(({anda:t,volta:n,desenho:r})=>C`<g transform=${`translate(${(-(e.x*t%n)).toFixed(2)} 0)`}>${r}</g>`)}
    <g transform=${`translate(${(-n).toFixed(2)} 0)`}>
      ${fw(r,e=>e.numero,t=>C`<g transform=${`translate(${t.x.toFixed(2)} 0)`}>${ob([t],()=>b_(t))}</g>
          ${t.coisas.filter(e=>e.tipo===`pombo`).map(n=>function(e,t,n){let r=e.usada?Math.max(0,n-e.x):0,i=e.usada&&Math.floor(r/5)%2==0;return C`<g transform=${`translate(${e.x+r*1.3} ${t-r*1.1})`}>${e.usada?C`<g transform=${i?`scale(1 0.8)`:``}>${S_}</g>`:x_}</g>`}(n,t.y,e.x))}`)}
      ${fw(e.noCeu.filter(e=>e.x<n+110+6&&e.x>n-6),e=>e.numero,e=>C`<g transform=${`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`}>${e.dourado?T_:w_}</g>`)}
      ${t.map(e=>{let t=e.idade/wq;return C`<path d=${l1} fill=${e.dourado?`#ffd83d`:`#fff`} opacity=${(1-t).toFixed(2)}
          transform=${`translate(${e.x+t*6} ${e.y-t*9}) scale(${.7+t*(e.dourado?1.8:1)})`}></path>`})}
    </g>
    ${lJ(e)} ${uJ(e.vidas)}`}function fJ(e){eJ===null&&aJ(e);let t=eJ,n=t.partida,r=pg(n)?null:t.parada?t.comecou?`Pausado: toque para correr`:`Toque para correr`:t.recado?.texto??null;return S`<main class="jg gt" data-jogo="telhado">
    ${L(`#/telhado`,`Menu`,`${rs(hg(n))} pontos`,`${rs(mg(n))} m`)}
    <div
      class="gt__area jg__toque"
      @pointerdown=${t=>{t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),oJ(e))}}
      @pointerup=${sJ}
      @pointercancel=${sJ}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div class="gt__moldura">
        <svg
          class="gt__cena"
          viewBox="0 0 ${110} ${130}"
          role="img"
          aria-label="O gato correndo pelos telhados"
          data-vidas=${n.vidas}
          ?data-parada=${t.parada}
          ?data-chao=${n.chao}
        >
          ${dJ(n,t.brilhos)}
        </svg>
        <p class="gt__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${pg(n)?w:S`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Correr`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${pg(n)?B(t.recorde?`Recorde!`:`Foram-se as sete vidas`,`${rs(mg(n))} metros e ${N(n.peixes,`peixe`,`peixes`)}: ${rs(hg(n))} pontos no ritmo ${gh[n.ritmo][0]}.`,`De novo`,()=>aJ(e)):w}
  </main>`}var pJ=new Set([` `,`ArrowUp`,`w`,`W`]),mJ={id:`telhado`,nome:`Gato no Telhado`,frase:`Um toque pula: corra pelos telhados e pesque os peixes.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?fJ(t):cJ(t),esquecer:nJ,tecla:(e,t)=>eJ===null||pg(eJ.partida)||!pJ.has(e)?!1:(oJ(t),!0),teclaSolta:e=>{pJ.has(e)&&sJ()}},hJ=`jogos_tintas_partida`,gJ=`jogos_tintas_jogadas`,_J=()=>O(hJ),vJ=e=>k(hJ,e),yJ={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},bJ=2,xJ=e=>e.map(e=>[...e]);function SJ(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var CJ=e=>e.length===4&&SJ(e)===4,wJ=e=>e.every(e=>e.length===0||CJ(e));function TJ(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(SJ(r),4-i.length)}function EJ(e,t){let n=TJ(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function eY(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||CJ(r))return;let a=SJ(r);e.forEach((o,s)=>{let c=[i,s],l=TJ(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function tY(e,t){let n=new Set,r=[],i=e=>{if(wJ(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of eY(e)){let n=xJ(e);if(EJ(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(xJ(e))?r:null}var nY=3e3,rY=2e4;function iY(e,t){let{cores:n}=yJ[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=hh(r,t),a=Array.from({length:n+bJ},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(CJ)||tY(a,nY)===null))return{nivel:e,inicio:a,frascos:xJ(a),feitas:[],dicas:0}}}function aY(e){e.feitas.pop(),e.frascos=xJ(e.inicio);for(let t of e.feitas)EJ(e.frascos,t)}function oY(e){e.frascos=xJ(e.inicio),e.feitas=[]}var sY=e=>JSON.stringify(e);function cY(e){let t=tY(e.frascos,rY);if(t===null)return null;let n=new Map,r=xJ(e.frascos);for(let e of t)n.set(sY(r),e),EJ(r,e);return n}var lY={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},uY=[{nome:`vermelho`,cor:`#d93a35`,forma:C`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:C`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:C`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:C`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:C`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:C`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:C`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:C`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:C`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:C`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],dY=null,fY=null,pY=null,mY=``,hY=!1;function gY(){pY=fY=dY=null,mY=``,hY=!1}function _Y(e,t){vJ(iY(e,Math.random)),gY(),y(`tintas/jogar`),t()}function vY(e,t,n){t(e),fY=dY=null,mY=``,vJ(e),n()}function yY(e,t,n){if(wJ(e.frascos))return;let r=e.frascos[t]??[];if(mY=``,dY===t)dY=null;else if(dY!==null&&TJ(e.frascos,[dY,t])>0){let r=[dY,t];vY(e,e=>function(e,t){return EJ(e.frascos,t)?(e.feitas.push(t),!0):!1}(e,r),n),wJ(e.frascos)?(e.dicas===0&&(hY=ph(gJ,e.nivel,e.feitas.length)),I()):CJ(e.frascos[t]??[])&&requestAnimationFrame(()=>iy(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!CJ(r)?dY=t:(dY=null,mY=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}function bY(e,t){let n=sY(e.frascos);pY?.has(n)||(pY=cY(e)),fY=pY?.get(n)??null,dY=fY?.[0]??null,mY=fY===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${fY[0]+1} para o ${fY[1]+1}.`,e.dicas+=1,vJ(e),t()}function xY(e){let t=_J(),n=j(gJ);return R({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!wJ(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${lY[t.nivel]}`}:null,escolhas:Object.keys(yJ).map(t=>{let r=n[t];return{id:t,nome:lY[t],detalhe:r===void 0?`${yJ[t].cores} cores`:`em ${N(r,`despejo`,`despejos`)}`,escolher:()=>_Y(t,e)}})})}var SY=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>uY[e]?.nome??``).join(`, `)}`,CY=e=>S`<i class="tt__camada" style=${`--cor:${uY[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${uY[e]?.forma}</svg></i
  >`;function wY(e,t){let{colunas:n}=yJ[e.nivel],r=Math.ceil(e.frascos.length/n),i=wJ(e.frascos);return S`<main class="jg tt" data-jogo="tintas">
    ${L(`#/tintas`,`Menu`,N(e.feitas.length,`despejo`,`despejos`),lY[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>S`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${SY(n)}`}
            aria-pressed=${dY===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${CJ(n)}
            ?data-recebe=${dY!==null&&TJ(e.frascos,[dY,r])>0}
            ?data-dica=${fY?.[1]===r}
            @click=${()=>yY(e,r,t)}
          >
            ${n.map(CY)}
          </button>`)}
    </div>
    ${i?B(`Tudo separado!`,`Em ${N(e.feitas.length,`despejo`,`despejos`)}${hY?`, o seu recorde`:``}.`,`Jogar outro`,()=>_Y(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${mY}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>vY(e,aY,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>bY(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>vY(e,oY,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var TY={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?_J():null;return n===null?xY(t):wY(n,t)},esquecer:gY},EY=`jogos_toupeiras_recordes`,eX=6e4,tX=3e3,nX=()=>({resta:eX,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),rX=e=>Math.min(5,1+Math.floor(e.seguidas/5)),iX=e=>1-e.resta/eX;function aX(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*iX(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[M(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*iX(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function oX(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-tX),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*rX(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var sX={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},cX=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],lX=null,uX=null;function dX(){uX?.parar(),lX=uX=null}function fX(e){uX?.parar(),lX={rodada:nX(),parada:!1,recorde:!1},uX=t6(t=>{let n=lX;n===null||n.parada||n.rodada.resta<=0||(aX(n.rodada,t,Math.random),pX(),e())},()=>{lX!==null&&(lX.parada=!0),e()}),e()}function pX(){lX===null||lX.rodada.resta>0||mh(`jogos_toupeiras_recordes`,`minuto`,lX.rodada.pontos)&&(lX.recorde=!0,I())}function mX(e,t){lX===null||lX.parada||(oX(lX.rodada,e),pX(),t())}function hX(e){lX===null&&fX(e);let t=lX,n=t.rodada;return S`<main class="jg tp" data-jogo="toupeiras">
    ${L(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${rX(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return S`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${cX[r]}: ${i?sX[i.tipo]:`vazia`}`}
          @pointerdown=${()=>mX(r,e)}
          @click=${t=>{t.detail===0&&mX(r,e)}}
        >
          ${i?h1(i.tipo):w}
        </button>`})}
    </div>
    ${n.resta<=0?B(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>fX(e)):S`<div class="jg__acoes jg__largura">
            ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}var gX=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,tela:function(e,t){let n=e===`jogar`?lK():null;return n===null?yq(t):xq(n,t)},esquecer:mq,bater:function(){let e=lK();return e===null||sq(e)?!1:(e.segundos+=1,uK(e),dK().relogio)},tecla:function(e,t){let n=lK();if(n===null)return!1;let r=vq[e];if(r!==void 0)dq=dq===null?0:(dq+r+81)%81,t();else if(/^[1-9]$/.test(e))gq(n,()=>_q(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)gq(n,()=>dq!==null&&oq(n,dq),t);else if(e.toLowerCase()===`n`)fq=!fq,t();else return!1;return!0}},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?wN():null;return n===null?TP(t):tF(n,t)},esquecer:xP,bater:function(){let e=wN();return e===null||nP(e.mesa)===0?!1:(e.segundos+=1,TN(e),EN().relogio)}},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?g4():null;return n===null?x3(t):E3(n,t)},esquecer:h3},pL,hO,lV,yN,o4,iK,S5,TY,T9,gA,TE,yW,uw,_z,sB,mJ,hH,yS,nx,{id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?hX(t):function(e){let t=j(EY).minuto;return R({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{dX(),y(`toupeiras/jogar`),e()}}]})}(t),esquecer:dX,tecla:(e,t)=>{let n=cX.indexOf(e);return n<0?!1:(mX(n,t),!0)}},ib,fj],_X=function({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return b`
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
    `}}({frases:()=>T,marca:e.displayName,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:{projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-25T01:17:12.846Z`},admin:{versao:`2.0.33`,build:`2026-12-25T01:17:12.846Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.54`,build:`2026-12-25T00:50:46.247Z`},dev:{versao:`2.0.62`,build:`2026-12-25T00:05:52.094Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.20`,build:`2026-12-24T20:51:50.835Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-24T21:04:50.445Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.33`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.62`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.20`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.54`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150752,testes:60},admin:{arquivos:108,linhas:34277,testes:15},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:146,linhas:22306,testes:25},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13262,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:177,linhas:55383,testes:82}},atividade:{loja:[0,0,0,0,63,80,67,87,6,19,14,2],admin:[25,17,19,13,17,12,11,28,9,27,14,17],note:[48,28,8,4,7,7,4,37,8,22,11,2],org:[70,11,2,2,6,8,4,41,9,23,14,2],corretor:[0,0,0,0,0,0,14,39,9,20,17,2],gota:[0,0,0,0,0,0,0,0,14,36,12,2],vendas:[0,0,0,2,13,8,8,17,5,16,6,2],jogos:[0,0,0,0,0,0,0,0,0,40,5,10],habits:[0,0,0,0,0,0,0,0,0,0,5,2],dev:[20,12,21,26,33,14,32,35,11,33,29,20],ui:[35,14,6,5,12,20,12,47,11,18,22,2],bioma:[55,14,25,20,31,28,45,78,19,75,33,27]}}.projetos.jogos?.build.slice(0,4)??``,tema:{temaAtual:cc,alternarTema:uc},faixa:()=>document.documentElement.dataset.modulo===`home`?S`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${T.home.chamada}</h2>
        <p>${T.home.resumo}</p>
      </div>
      ${mv}
    </div>
  </section>`:w}),vX=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function yX(e){return S`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${dv(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function bX(e,t,n){return S`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function xX(){return S`
    ${vX.map(e=>{let t=gX.filter(t=>t.grupo===e);return t.length===0?w:S`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(yX)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${bX(`ajustes`,`accessible`,T.modulos.ajustes)}
      ${bX(`sobre`,`info-circle`,T.modulos.sobre)}
    </div>
  `}var SX={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`},CX={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};function wX(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function TX(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${wX(t)}T${n}:${r}`}function EX(e=new Date){return wX(e).slice(0,7)}function eZ(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return wX(new Date(n,r-1,i+t))}function tZ(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var nZ=1;function rZ(e,t){let n=wX(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return eZ(e,-((tZ(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>eZ(n,t))}(n,nZ);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=EX(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var iZ=[`pt-BR`,`en`,`es-ES`];function aZ(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function oZ(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=iZ.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=aZ(e);return iZ.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var sZ={decimal:`,`,milhar:`.`};function cZ(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var lZ=[`B`,`KB`,`MB`,`GB`,`TB`];function uZ(e,t=sZ){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),lZ.length-1),r=n===0?0:1;return`${cZ(e/1024**n,r,r,t)} ${lZ[n]}`}var dZ=`\xA0`,fZ=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,pZ=(e,t)=>`${e}:${t}`,mZ=e=>e%12||12,hZ=(e,t)=>(n,r)=>`${mZ(n)}:${r}${dZ}${n<12?e:t}`,gZ=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,_Z={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:fZ,entreDataEHora:`, `,hora12:hZ(`AM`,`PM`),hora24:fZ,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${gZ(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:function(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:hZ(`AM`,`PM`),entreDataEHora:`, `,hora12:hZ(`AM`,`PM`),hora24:fZ,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${gZ(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${dZ}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${dZ}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:pZ,entreDataEHora:`, `,hora12:hZ(`a.${dZ}m.`,`p.${dZ}m.`),hora24:pZ,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${gZ(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function vZ(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function yZ(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var bZ=e=>e===void 0||e===0||Number.isNaN(e),xZ=e=>(tZ(e)+6)%7,SZ=class{constructor(e){this.c=e}c;decimal(e,t,n){return cZ(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return cZ(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return uZ(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=cZ(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(xZ(e)+1)}inicialDe(e){return this.inicial(xZ(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=yZ(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return bZ(e)?``:this.dataDeISO(wX(e))}diaMes(e){if(e===void 0||e===``)return``;let t=yZ(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(bZ(e))return``;let t=TX(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=vZ(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=vZ(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=vZ(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return bZ(e)?``:this.comMes(wX(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=vZ(e),[a,o,s]=vZ(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(wX(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=rZ(`semana`,t);return this.faixa(e,n)}let[n,r]=vZ(wX(t));return e===`mes`?this.mesEAno(n,r):String(n)}},CZ=new Map;function wZ(e){let t=oZ(e),n=CZ.get(t);return n===void 0&&(n=new SZ(_Z[t]),CZ.set(t,n)),n}wZ(`pt-BR`);var TZ={pt:()=>ec(()=>import(`./pt-BR.LXFIPOXP-CSFQw0Pn.js`),[],import.meta.url),en:()=>ec(()=>import(`./en.2BCZ6F3S-DjoRpjtH.js`),[],import.meta.url),es:()=>ec(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url)},EZ=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,eQ=(()=>{let e=new Map;return EZ.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,EZ.split(`|`).indexOf(`|`)),e})(),G={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},tQ=2097152,nQ={es:{ñ:[`n`,1]}},rQ={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},iQ={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},aQ=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,oQ=`ءأؤإئا`,sQ=`αβγδεζηθικλμνξοπρστυφχψω`,cQ=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),lQ=`ぁぃぅぇぉっゃゅょゎゕゖ`,uQ=`あいうえおつやゆよわかけ`,dQ=e=>e!==e.toLowerCase();function fQ(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var pQ=e=>/\p{M}/u.test(e);function mQ(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=nQ[t]??{},s=(e,t)=>e*tQ+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!dQ(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(G.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(G.Digito,65536+fQ(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(fQ(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(G.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(G.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(G.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(G.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(G.Ideograma,65536+r));continue}let f=aQ.indexOf(i);if(f>=0){c(s(G.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=oQ.indexOf(t);t===`آ`?(c(s(G.Arabe,1575),0),c(s(G.Arabe,1575),oQ.indexOf(`ا`))):e>=0?c(s(G.Arabe,1575),e):c(s(G.Arabe,r));continue}let p=eQ.get(t);if(p!==void 0){c(s(G.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(pQ).map(e=>e.codePointAt(0)??0),h=m.filter(e=>!pQ(e)),g=te.reduce((e,t)=>e*1024+(t&1023),0);if(h.length===0)for(let e of te)l(e);else h.forEach((t,n)=>{let r=n===0?g:0,i=a+ee,l=hQ(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function hQ(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(G.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(G.Digito,65536+fQ(i))];let a=n[e];if(a!==void 0)return[t(G.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=rQ[e];if(o!==void 0)return[t(G.Latina,(o.charCodeAt(0)-97)*4)+3];let s=iQ[e];if(s!==void 0)return[...s].map(e=>t(G.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(G.Latina,4096+i)];let c=sQ.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(G.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(G.Grega,4096+i)];let l=aQ.indexOf(e);if(l>=0)return[t(G.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(G.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(G.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(G.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=cQ.get(i);if(a===void 0)return[t(G.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=lQ.indexOf(n);return i>=0&&(n=uQ[i]??n),[t(G.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(G.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(G.Simbolo,i)]:[t(G.Outra,i)]}var gQ=new Map;function _Q(e,t){let n=`${t.lingua} ${+!!t.numerico} ${e}`,r=gQ.get(n);return r===void 0&&(gQ.size>2e4&&gQ.clear(),r=mQ(e,t),gQ.set(n,r)),r}function vQ(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function yQ(e,t,n,r={}){let{lingua:i}=aZ(oZ(e)),a={lingua:i,numerico:r.numerico===!0},o=_Q(t,a),s=_Q(n,a);return vQ(o.primario,s.primario)||vQ(o.secundario,s.secundario)||vQ(o.terciario,s.terciario)||function(e,t){return e<t?-1:+(e>t)}(t,n)}var bQ=new Set,xQ=new Map,SQ,CQ=new Map,wQ=`ltr`,TQ=`en`,EQ=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;EQ&&(wQ=document.documentElement.dir||`ltr`,TQ=document.documentElement.lang||navigator.language,t$(TQ),new MutationObserver(()=>{let e=n$(document.documentElement.lang||navigator.language);e===void 0?r$():e.then(r$)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function e$(...e){for(let t of e){let e=t.$code.toLowerCase(),n=xQ.get(e);xQ.set(e,n?{...n,...t}:t),SQ??=t}r$()}function t$(e){n$(e)}function n$(e){let t=aZ(e).lingua.toLowerCase();if(xQ.has(t))return;let n=TZ[t];if(n===void 0)return;let r=CQ.get(t);return r===void 0&&(r=n().then(e=>e$(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),CQ.set(t,r)),r}function r$(){EQ&&(wQ=document.documentElement.dir||`ltr`,TQ=document.documentElement.lang||navigator.language,t$(TQ));for(let e of bQ)e.requestUpdate()}function i$(e){let t=aZ(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?xQ.get(`${n}-${r}`):void 0,idioma:xQ.get(n)}}var a$=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){bQ.add(this.host),this.host.lang&&t$(this.host.lang)}hostDisconnected(){bQ.delete(this.host)}dir(){return`${this.host.dir||wQ}`.toLowerCase()}lang(){return`${this.host.lang||TQ}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=i$(r);return!!(i?.[e]??a?.[e]??(n?SQ?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=i$(this.lang()),i=n?.[e]??r?.[e]??SQ?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return wZ(this.lang())}comparar(e,t,n){return yQ(this.lang(),e,t,n)}};e$(CX);var o$=CX,s$,c$=({a:class extends a${static#e=s$=()=>(e$(o$),this)}}.a,s$());e$(SX);var l$=me`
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
`,u$=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function d$(e){return typeof e==`string`&&u$.includes(e)}function f$(e,t){if(d$(e))return e;if(d$(t))return t}var p$=me`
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
`,m$={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},h$=e=>(...t)=>({_$litDirective$:e,values:t}),g$=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},_$=h$(class extends g${constructor(e){if(super(e),e.type!==m$.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return Et}}),v$=me`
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
`,y$={attribute:!0,type:String,converter:tt,reflect:!1,hasChanged:nt},b$=(e=y$,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function K(e){return(t,n)=>typeof n==`object`?b$(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function x$(e){return K({...e,state:!0,attribute:!1})}var S$=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function C$(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return S$(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return S$(n,r,{get(){return a(this)}})}}var w$=new WeakMap,T$=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=w$.get(this);r?r.push(t):w$.set(this,[t])})};function E$(e,t,n){let r=w$.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||tt,c=(typeof s==`function`?s:s?.fromAttribute??tt.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var De=new WeakMap;function Oe(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=De.get(this);i?i.push(t):De.set(this,[t])})}}function ke(e,t){let n=De.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var Ae=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function je(e){return{...Object.fromEntries(Ae.map(t=>[t,e[t]===!0])),valid:!Ae.some(t=>e[t])}}var Me=class{states=void 0;#e;#t=je({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=je(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function Ne(e){return typeof e.attachInternals==`function`?e.attachInternals():new Me(e)}var Pe,Fe,Ie,Le,Re,ze,Be,Ve=class extends (Ie=_n,Fe=[K()],Pe=[K()],Ie){constructor(){super(),_(this,`_internals`),v(this,Re,h(Le,8,this)),h(Le,11,this),v(this,ze,h(Le,12,this)),h(Le,15,this),v(this,Be,!1),_(this,`initialReflectedProperties`,new Map),this._internals=Ne(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ie(this,Be)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ae(this,Be,!0)),E$(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){ke(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Le=f(Ie),Re=new WeakMap,ze=new WeakMap,Be=new WeakMap,g(Le,4,`dir`,Fe,Ve,Re),g(Le,4,`lang`,Pe,Ve,ze),te(Le,Ve),_(Ve,`version`,`0.0.0`),_(Ve,`dependencies`,{});var He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe=class extends (Ke=Ve,Ge=[K({reflect:!0})],We=[K({reflect:!0})],Ue=[K({type:Boolean,reflect:!0})],He=[K({type:Boolean,reflect:!0})],Ke){constructor(){super(...arguments),v(this,Je,h(qe,8,this,``)),h(qe,11,this),v(this,Ye,h(qe,12,this,`primary`)),h(qe,15,this),v(this,Xe,h(qe,16,this,!1)),h(qe,19,this),v(this,Ze,h(qe,20,this,!1)),h(qe,23,this)}render(){return b`
      <span
        part="base"
        class=${_$({badge:!0,[`tema--${f$(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};qe=f(Ke),Je=new WeakMap,Ye=new WeakMap,Xe=new WeakMap,Ze=new WeakMap,g(qe,4,`tema`,Ge,Qe,Je),g(qe,4,`variant`,We,Qe,Ye),g(qe,4,`pill`,Ue,Qe,Xe),g(qe,4,`pulse`,He,Qe,Ze),te(qe,Qe),_(Qe,`styles`,[v$,p$,l$]);var $e=me`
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
`,Dt=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},{I:Ot}=mn,kt=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,At=e=>e.strings===void 0,jt={},Mt=(e,t=jt)=>e._$AH=t,Nt={name:`default`,resolver:(e,t)=>i(`assets/icons/${t}/${e}.svg`)},Pt=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>i(`assets/${e}/${t}.svg`)})),Ft={caret:`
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
  `},It=[Nt,{name:`system`,resolver:e=>e in Ft?`data:image/svg+xml,${encodeURIComponent(Ft[e])}`:``},...Pt],Lt=[];function Rt(e){Lt.push(e)}function zt(e){Lt=Lt.filter(t=>t!==e)}function Bt(e){return It.find(t=>t.name===e)}var Vt=me`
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
`,Ht=Symbol(),Ut=Symbol(),Wt,Gt=new Map,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,Dn,q,On,kn,An,jn,Mn,Nn,Pn=class extends (Dn=Ve,$t=[x$()],Qt=[K({reflect:!0})],Zt=[K()],Xt=[K()],Yt=[K({reflect:!0})],Jt=[K({reflect:!0})],qt=[Oe(`label`)],Kt=[Oe([`name`,`src`,`library`,`variant`])],Dn){constructor(){super(...arguments),h(q,5,this),_(this,`initialRender`,!1),v(this,On,h(q,8,this,null)),h(q,11,this),v(this,kn,h(q,12,this)),h(q,15,this),v(this,An,h(q,16,this)),h(q,19,this),v(this,jn,h(q,20,this,``)),h(q,23,this),v(this,Mn,h(q,24,this,`default`)),h(q,27,this),v(this,Nn,h(q,28,this,`outline`)),h(q,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?Ht:Ut}catch{return Ut}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return Ht;Wt||=new DOMParser;let r=Wt.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):Ht}catch{return Ht}}connectedCallback(){super.connectedCallback(),Rt(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),zt(this)}getIconSource(){let e=Bt(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?Bt(this.library):void 0;if(!e){this.svg=null;return}let r=Gt.get(e);if(r||(r=this.resolveIcon(e,n),Gt.set(e,r)),!this.initialRender)return;let i=await r;if(i===Ut&&Gt.delete(e),e===this.getIconSource().url){if(kt(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case Ut:case Ht:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};q=f(Dn),On=new WeakMap,kn=new WeakMap,An=new WeakMap,jn=new WeakMap,Mn=new WeakMap,Nn=new WeakMap,g(q,4,`svg`,$t,Pn,On),g(q,4,`name`,Qt,Pn,kn),g(q,4,`src`,Zt,Pn,An),g(q,4,`label`,Xt,Pn,jn),g(q,4,`library`,Yt,Pn,Mn),g(q,4,`variant`,Jt,Pn,Nn),g(q,1,`handleLabelChange`,qt,Pn),g(q,1,`setIcon`,Kt,Pn),te(q,Pn),_(Pn,`styles`,[v$,Vt]);var Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,J,Zn,Qn,$n,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr,zr=class extends (Xn=Ve,Yn=[K()],Jn=[K()],qn=[K()],Kn=[K()],Gn=[K()],Wn=[K()],Un=[K()],Hn=[K()],Vn=[K({attribute:`features-label`})],Bn=[K({attribute:!1})],zn=[K({attribute:!1})],Rn=[K({attribute:!1})],Ln=[K({attribute:!1})],In=[K({attribute:!1})],Fn=[K({attribute:!1})],Xn){constructor(){super(...arguments),_(this,`localize`,new c$(this)),_(this,`hasSlotController`,new Dt(this,`logo`,`name`)),v(this,Zn,h(J,8,this,``)),h(J,11,this),v(this,Qn,h(J,12,this,``)),h(J,15,this),v(this,$n,h(J,16,this,``)),h(J,19,this),v(this,Dr,h(J,20,this,``)),h(J,23,this),v(this,Or,h(J,24,this,``)),h(J,27,this),v(this,kr,h(J,28,this,``)),h(J,31,this),v(this,Ar,h(J,32,this,``)),h(J,35,this),v(this,jr,h(J,36,this,``)),h(J,39,this),v(this,Mr,h(J,40,this,``)),h(J,43,this),v(this,Nr,h(J,44,this,[])),h(J,47,this),v(this,Pr,h(J,48,this,[])),h(J,51,this),v(this,Fr,h(J,52,this,[])),h(J,55,this),v(this,Ir,h(J,56,this,[])),h(J,59,this),v(this,Lr,h(J,60,this,[])),h(J,63,this),v(this,Rr,h(J,64,this,null)),h(J,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return b`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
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
    `:this.renderDocumento(this.document)}};J=f(Xn),Zn=new WeakMap,Qn=new WeakMap,$n=new WeakMap,Dr=new WeakMap,Or=new WeakMap,kr=new WeakMap,Ar=new WeakMap,jr=new WeakMap,Mr=new WeakMap,Nr=new WeakMap,Pr=new WeakMap,Fr=new WeakMap,Ir=new WeakMap,Lr=new WeakMap,Rr=new WeakMap,g(J,4,`name`,Yn,zr,Zn),g(J,4,`version`,Jn,zr,Qn),g(J,4,`tagline`,qn,zr,$n),g(J,4,`logo`,Kn,zr,Dr),g(J,4,`author`,Gn,zr,Or),g(J,4,`year`,Wn,zr,kr),g(J,4,`license`,Un,zr,Ar),g(J,4,`email`,Hn,zr,jr),g(J,4,`featuresLabel`,Vn,zr,Mr),g(J,4,`badges`,Bn,zr,Nr),g(J,4,`features`,zn,zr,Pr),g(J,4,`notices`,Rn,zr,Fr),g(J,4,`actions`,Ln,zr,Ir),g(J,4,`documents`,In,zr,Lr),g(J,4,`document`,Fn,zr,Rr),te(J,zr),_(zr,`styles`,[v$,$e]),_(zr,`dependencies`,{"kk-badge":Qe,"kk-icon":Pn}),zr.define(`kk-about`);var Br=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function Vr(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var Hr=me`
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
`,Ur=Symbol.for(``),Wr=e=>{if(e?.r===Ur)return e?._$litStatic$},Gr=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Ur}),Kr=new Map,qr=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Wr(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=Kr.get(e))===void 0&&(o.raw=o,Kr.set(e,t=o)),n=s}return e(t,...n)})(b),Jr={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},Yr=new WeakMap,Xr=new WeakMap,Zr=new WeakMap,Qr=new WeakSet,$r=new WeakMap,Di=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),$r.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),$r.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,Yr.has(this.form)?Yr.get(this.form).add(this.host):Yr.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),Xr.has(this.form)||(Xr.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Zr.has(this.form)||(Zr.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=Yr.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),Xr.has(this.form)&&(this.form.reportValidity=Xr.get(this.form),Xr.delete(this.form)),Zr.has(this.form)&&(this.form.checkValidity=Zr.get(this.form),Zr.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&Yr.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),$r.set(this.host,[])};handleInteraction=e=>{let t=$r.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?Qr.add(e):Qr.delete(e),e.requestUpdate()}doAction(e,t){this.form&&ki(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!Qr.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},Oi=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function ki(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var Ai,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui,Y,Wi,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,Da,Oa,ka,Aa=class extends (Ui=Ve,Hi=[C$(`.icon-button`)],Vi=[x$()],Bi=[K()],zi=[K()],Ri=[K()],Li=[K()],Ii=[K()],Fi=[K()],Pi=[K()],Ni=[K()],Mi=[K({type:Boolean,reflect:!0})],ji=[K()],Ai=[K({reflect:!0})],Ui){constructor(){super(...arguments),v(this,Wi,h(Y,8,this)),h(Y,11,this),v(this,Gi,h(Y,12,this,!1)),h(Y,15,this),v(this,Ki,h(Y,16,this)),h(Y,19,this),v(this,qi,h(Y,20,this)),h(Y,23,this),v(this,Ji,h(Y,24,this,`outline`)),h(Y,27,this),v(this,Yi,h(Y,28,this)),h(Y,31,this),v(this,Xi,h(Y,32,this)),h(Y,35,this),v(this,Zi,h(Y,36,this)),h(Y,39,this),v(this,Qi,h(Y,40,this)),h(Y,43,this),v(this,$i,h(Y,44,this,``)),h(Y,47,this),v(this,Da,h(Y,48,this,!1)),h(Y,51,this),v(this,Oa,h(Y,52,this,`button`)),h(Y,55,this),v(this,ka,h(Y,56,this)),h(Y,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&ki(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?Gr`a`:Gr`button`;return qr`
      <${t}
        part="base"
        class=${_$({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};Y=f(Ui),Wi=new WeakMap,Gi=new WeakMap,Ki=new WeakMap,qi=new WeakMap,Ji=new WeakMap,Yi=new WeakMap,Xi=new WeakMap,Zi=new WeakMap,Qi=new WeakMap,$i=new WeakMap,Da=new WeakMap,Oa=new WeakMap,ka=new WeakMap,g(Y,4,`button`,Hi,Aa,Wi),g(Y,4,`hasFocus`,Vi,Aa,Gi),g(Y,4,`name`,Bi,Aa,Ki),g(Y,4,`library`,zi,Aa,qi),g(Y,4,`variant`,Ri,Aa,Ji),g(Y,4,`src`,Li,Aa,Yi),g(Y,4,`href`,Ii,Aa,Xi),g(Y,4,`target`,Fi,Aa,Zi),g(Y,4,`download`,Pi,Aa,Qi),g(Y,4,`label`,Ni,Aa,$i),g(Y,4,`disabled`,Mi,Aa,Da),g(Y,4,`type`,ji,Aa,Oa),g(Y,4,`form`,Ai,Aa,ka),te(Y,Aa),_(Aa,`styles`,[v$,Hr]),_(Aa,`dependencies`,{"kk-icon":Pn});var ja=me`
  :host {
    display: contents;

    /* A margem zera aqui, e a parte base a herda de quem usa. */
    margin: 0;

    /*
     * **A tinta é chapada, e a barra é lateral.** Foi o desenho pedido nas quatro
     * referências de packages/kit/referencias/: um bloco de aviso é lido de
     * relance, e um véu que desbota tira do corpo justamente a cor que diz de que
     * tipo de aviso se trata — a metade de baixo de um alerta longo ficava igual à
     * de um alerta de outra variante. A barra à esquerda corre a altura inteira e
     * responde a mesma pergunta sem depender de o topo estar visível.
     *
     * O kk-card e o kk-stat continuam com a faixa no topo e o véu que desce: lá o
     * conteúdo é painel, não aviso, e o degradê é o que separa o cabeçalho do
     * corpo. É por isso que a força da tinta ainda vem do tema — o
     * --kk-tint-strength é o mesmo dos três — e só o alcance saiu: sem degradê
     * não há até onde descer.
     */
    --kk-alert-tint-strength: var(--kk-tint-strength);
  }

  .alert {
    /*
     * A cor do tema (styles/tema.styles.ts), ou a que o app der em
     * --kk-alert-accent-color: a barra, o ícone, a contagem regressiva e a tinta
     * saem dela só, e seguem juntos por construção.
     */
    --_acento: var(--kk-alert-accent-color, var(--kk-tema-bg));

    /*
     * A mistura é com o fundo do painel, e não com transparent: chapada, ela é
     * uma cor só, e uma cor com alfa por cima de um fundo que já pode ser
     * translúcido (o alerta flutuante empilhado) mudaria de tom conforme o que
     * estivesse atrás dele.
     */
    --kk-alert-tint-color: color-mix(
      in oklab,
      var(--_acento) var(--kk-alert-tint-strength),
      var(--kk-panel-background-color)
    );

    position: relative;
    display: flex;
    align-items: stretch;
    background-color: var(--kk-alert-tint-color);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-inline-start-width: calc(var(--kk-panel-border-width) * 3);
    border-inline-start-color: var(--_acento);
    border-radius: var(--kk-border-radius-medium);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-normal);
    line-height: 1.6;
    color: var(--kk-color-neutral-700);
    margin: inherit;
    overflow: hidden;

    /*
     * Abrir e fechar é CSS: opacidade e escala, com o display saindo de none pelo
     * allow-discrete — ele entra no começo ao abrir e só sai no FIM ao fechar — e o
     * @starting-style dando o ponto de partida. Ele vale também para o PRIMEIRO desenho,
     * e é isso que a classe alert--transicao segura: um <kk-alert open> nasceria a 80 % e
     * cresceria à vista — e o botão de fechar andaria debaixo de quem já foi clicá-lo. Ela
     * só entra depois do primeiro desenho, na primeira troca de open. Quem espera o fim é
     * o componente, pelo getAnimations().
     */
    opacity: 1;
    scale: 1;
    transition:
      opacity var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      scale var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      display var(--kk-alert-transition, var(--kk-transition-medium)) allow-discrete;

    /*
     * NÃO declare container-type aqui. Como o :host é display: contents, é este .alert
     * que participa do layout do avô — e com contenção de tamanho inline ele para de
     * tirar a largura do próprio conteúdo. Em contexto de bloco ainda funcionava, mas
     * dentro de um flex o alerta encolhia para 2px e virava um risco na tela. Vale o
     * mesmo raciocínio do card.styles.ts, onde isto está explicado por extenso.
     */
  }

  .alert:not(.alert--open) {
    display: none;
    opacity: 0;
    scale: 0.8;
  }

  @starting-style {
    .alert--open.alert--transicao {
      opacity: 0;
      scale: 0.8;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .alert {
      transition: none;
    }
  }

  .alert:not(.alert--has-icon) .alert__icon,
  .alert:not(.alert--closable) .alert__close-button {
    display: none;
  }

  .alert__icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-large);
    padding-inline-start: var(--kk-spacing-large);
    color: var(--_acento);
  }

  .alert--has-countdown {
    border-block-end: none;
  }

  .alert__message {
    flex: 1 1 auto;
    display: block;
    padding: var(--kk-spacing-large);
    overflow: hidden;
  }

  /* O ícone e o traço trazem a cor do tipo de aviso; o título fica no texto, para o contraste. */
  .alert__heading {
    margin-block-end: var(--kk-spacing-3x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-neutral-1000);
  }

  .alert__action {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-x-small);
    margin-block-start: var(--kk-spacing-small);
  }

  .alert__action[hidden] {
    display: none;
  }

  .alert__close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-medium);
    margin-inline-end: var(--kk-spacing-medium);
    align-self: center;
  }

  .alert__countdown {
    position: absolute;
    inset-block-end: 0;
    inset-inline-start: 0;
    width: 100%;
    height: calc(var(--kk-panel-border-width) * 3);
    background-color: var(--kk-panel-border-color);
    display: flex;
  }

  .alert__countdown--ltr {
    justify-content: flex-end;
  }

  .alert__countdown .alert__countdown-elapsed {
    height: 100%;
    width: 0;
    background-color: var(--_acento);
  }

  .alert__timer {
    display: none;
  }
`,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,X,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,Do,Oo,ko,Ao=class e extends (Ga=Ve,Wa=[C$(`[part~="base"]`)],Ua=[C$(`.alert__countdown-elapsed`)],Ha=[K({type:Boolean,reflect:!0})],Va=[K()],Ba=[K({type:Boolean,reflect:!0})],za=[K({reflect:!0})],Ra=[K({reflect:!0})],La=[K({type:Number})],Ia=[K({type:String,reflect:!0})],Fa=[x$()],Pa=[x$()],Na=[Oe(`open`,{waitUntilFirstUpdate:!0})],Ma=[Oe(`duration`)],Ga){constructor(){super(...arguments),h(X,5,this),_(this,`autoHideTimeout`),_(this,`remainingTimeInterval`),_(this,`countdownAnimation`),_(this,`hasSlotController`,new Dt(this,`icon`,`heading`,`action`)),_(this,`localize`,new c$(this)),_(this,`origemDoFoco`),v(this,Ka,h(X,8,this)),h(X,11,this),v(this,qa,h(X,12,this)),h(X,15,this),v(this,Ja,h(X,16,this,!1)),h(X,19,this),v(this,Ya,h(X,20,this,``)),h(X,23,this),v(this,Xa,h(X,24,this,!1)),h(X,27,this),v(this,Za,h(X,28,this,``)),h(X,31,this),v(this,Qa,h(X,32,this,`primary`)),h(X,35,this),v(this,$a,h(X,36,this,1/0)),h(X,39,this),v(this,Do,h(X,40,this)),h(X,43,this),v(this,Oo,h(X,44,this,this.duration)),h(X,47,this),v(this,ko,h(X,48,this,!1)),h(X,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await xv(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);Br(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await xv(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,Vr(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,Vr(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return b`
      <div
        part="base"
        class=${_$({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${f$(this.tema,this.variant)??`primary`}`]:!0})}
        role="alert"
        aria-hidden=${this.open?`false`:`true`}
        @mouseenter=${this.pauseAutoHide}
        @mouseleave=${this.resumeAutoHide}
        @focusin=${this.handleFocusIn}
      >
        <div part="icon" class="alert__icon">
          <slot name="icon"></slot>
        </div>

        <div part="message" class="alert__message" aria-live="polite">
          ${this.heading||this.hasSlotController.test(`heading`)?b`<div part="heading" class="alert__heading"><slot name="heading">${this.heading}</slot></div>`:x}
          <slot></slot>
          <div part="action" class="alert__action" ?hidden=${!this.hasSlotController.test(`action`)}>
            <slot name="action"></slot>
          </div>
        </div>

        ${this.closable?b`
              <kk-icon-button
                part="close-button"
                exportparts="base:close-button__base"
                class="alert__close-button"
                name="x"
                library="system"
                label=${this.localize.term(`close`)}
                @click=${this.handleCloseClick}
              ></kk-icon-button>
            `:``}

        <div role="timer" class="alert__timer">${this.remainingTime}</div>

        ${this.countdown?b`
              <div
                class=${_$({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};X=f(Ga),Ka=new WeakMap,qa=new WeakMap,Ja=new WeakMap,Ya=new WeakMap,Xa=new WeakMap,Za=new WeakMap,Qa=new WeakMap,$a=new WeakMap,Do=new WeakMap,Oo=new WeakMap,ko=new WeakMap,g(X,4,`base`,Wa,Ao,Ka),g(X,4,`countdownElement`,Ua,Ao,qa),g(X,4,`open`,Ha,Ao,Ja),g(X,4,`heading`,Va,Ao,Ya),g(X,4,`closable`,Ba,Ao,Xa),g(X,4,`tema`,za,Ao,Za),g(X,4,`variant`,Ra,Ao,Qa),g(X,4,`duration`,La,Ao,$a),g(X,4,`countdown`,Ia,Ao,Do),g(X,4,`remainingTime`,Fa,Ao,Oo),g(X,4,`transicao`,Pa,Ao,ko),g(X,1,`handleOpenChange`,Na,Ao),g(X,1,`handleDurationChange`,Ma,Ao),te(X,Ao),_(Ao,`styles`,[v$,p$,ja]),_(Ao,`dependencies`,{"kk-icon-button":Aa}),_(Ao,`currentToastStack`),Ao.define(`kk-alert`),Qe.define(`kk-badge`);var jo=me`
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
`,Mo=class extends Ve{static styles=[v$,jo];localize=new c$(this);render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function No(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function Po(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var Fo=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),Po(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,No(t),t)}},Io=me`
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
`,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo,Qo,$o,Ds,Os,ks,As,js,Ms,Ns,Ps,Fs,Is,Ls,Rs,zs,Bs,Z,Vs,Hs,Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs,Qs,$s,Dc,Oc,kc,Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Q=class extends (Bs=Ve,zs=[C$(`.button`)],Rs=[x$()],Ls=[x$()],Is=[K()],Fs=[K({reflect:!0})],Ps=[K({reflect:!0})],Ns=[K({reflect:!0})],Ms=[K({type:Boolean,reflect:!0})],js=[K({type:Boolean,reflect:!0})],As=[K({type:Boolean,reflect:!0})],ks=[K({type:Boolean,reflect:!0})],Os=[K({type:Boolean,reflect:!0})],Ds=[K({type:Boolean,reflect:!0})],$o=[K({type:Boolean,reflect:!0})],Qo=[K({type:Boolean,reflect:!0})],Zo=[K()],Xo=[K()],Yo=[K()],Jo=[K()],qo=[K()],Ko=[K()],Go=[K()],Wo=[K()],Uo=[K({attribute:`formaction`})],Ho=[K({attribute:`formenctype`})],Vo=[K({attribute:`formmethod`})],Bo=[K({attribute:`formnovalidate`,type:Boolean})],zo=[K({attribute:`formtarget`})],Ro=[Oe(`disabled`,{waitUntilFirstUpdate:!0})],Lo=[Oe(`loading`,{waitUntilFirstUpdate:!0})],Bs){constructor(){super(...arguments),h(Z,5,this),_(this,`formControlController`,new Di(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new Dt(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new c$(this)),v(this,Vs,h(Z,8,this)),h(Z,11,this),v(this,Hs,h(Z,12,this,!1)),h(Z,15,this),v(this,Us,h(Z,16,this,!1)),h(Z,19,this),v(this,Ws,h(Z,20,this,``)),h(Z,23,this),v(this,Gs,h(Z,24,this,``)),h(Z,27,this),v(this,Ks,h(Z,28,this,`default`)),h(Z,31,this),v(this,qs,h(Z,32,this,`medium`)),h(Z,35,this),v(this,Js,h(Z,36,this,!1)),h(Z,39,this),v(this,Ys,h(Z,40,this,!1)),h(Z,43,this),v(this,Xs,h(Z,44,this,!1)),h(Z,47,this),v(this,Zs,h(Z,48,this,!1)),h(Z,51,this),v(this,Qs,h(Z,52,this,!1)),h(Z,55,this),v(this,$s,h(Z,56,this,!1)),h(Z,59,this),v(this,Dc,h(Z,60,this,!1)),h(Z,63,this),v(this,Oc,h(Z,64,this,!1)),h(Z,67,this),v(this,kc,h(Z,68,this,`button`)),h(Z,71,this),v(this,Ac,h(Z,72,this,``)),h(Z,75,this),v(this,jc,h(Z,76,this,``)),h(Z,79,this),v(this,Mc,h(Z,80,this,``)),h(Z,83,this),v(this,Nc,h(Z,84,this)),h(Z,87,this),v(this,Pc,h(Z,88,this,`noreferrer noopener`)),h(Z,91,this),v(this,Fc,h(Z,92,this)),h(Z,95,this),v(this,Ic,h(Z,96,this)),h(Z,99,this),v(this,Lc,h(Z,100,this)),h(Z,103,this),v(this,Rc,h(Z,104,this)),h(Z,107,this),v(this,zc,h(Z,108,this)),h(Z,111,this),v(this,Bc,h(Z,112,this)),h(Z,115,this),v(this,Vc,h(Z,116,this)),h(Z,119,this)}get validity(){return this.isButton()?this.button.validity:Oi}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),Po(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=f$(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?Gr`a`:Gr`button`;return qr`
      <${r}
        part="base"
        class=${_$({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?qr`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?qr`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:qr`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?qr` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?qr`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};Z=f(Bs),Vs=new WeakMap,Hs=new WeakMap,Us=new WeakMap,Ws=new WeakMap,Gs=new WeakMap,Ks=new WeakMap,qs=new WeakMap,Js=new WeakMap,Ys=new WeakMap,Xs=new WeakMap,Zs=new WeakMap,Qs=new WeakMap,$s=new WeakMap,Dc=new WeakMap,Oc=new WeakMap,kc=new WeakMap,Ac=new WeakMap,jc=new WeakMap,Mc=new WeakMap,Nc=new WeakMap,Pc=new WeakMap,Fc=new WeakMap,Ic=new WeakMap,Lc=new WeakMap,Rc=new WeakMap,zc=new WeakMap,Bc=new WeakMap,Vc=new WeakMap,g(Z,4,`button`,zs,Q,Vs),g(Z,4,`hasFocus`,Rs,Q,Hs),g(Z,4,`invalid`,Ls,Q,Us),g(Z,4,`title`,Is,Q,Ws),g(Z,4,`tema`,Fs,Q,Gs),g(Z,4,`variant`,Ps,Q,Ks),g(Z,4,`size`,Ns,Q,qs),g(Z,4,`caret`,Ms,Q,Js),g(Z,4,`disabled`,js,Q,Ys),g(Z,4,`loading`,As,Q,Xs),g(Z,4,`outline`,ks,Q,Zs),g(Z,4,`pill`,Os,Q,Qs),g(Z,4,`circle`,Ds,Q,$s),g(Z,4,`swipe`,$o,Q,Dc),g(Z,4,`expand`,Qo,Q,Oc),g(Z,4,`type`,Zo,Q,kc),g(Z,4,`name`,Xo,Q,Ac),g(Z,4,`value`,Yo,Q,jc),g(Z,4,`href`,Jo,Q,Mc),g(Z,4,`target`,qo,Q,Nc),g(Z,4,`rel`,Ko,Q,Pc),g(Z,4,`download`,Go,Q,Fc),g(Z,4,`form`,Wo,Q,Ic),g(Z,4,`formAction`,Uo,Q,Lc),g(Z,4,`formEnctype`,Ho,Q,Rc),g(Z,4,`formMethod`,Vo,Q,zc),g(Z,4,`formNoValidate`,Bo,Q,Bc),g(Z,4,`formTarget`,zo,Q,Vc),g(Z,1,`handleDisabledChange`,Ro,Q),g(Z,1,`handleLoadingChange`,Lo,Q),te(Z,Q),_(Q,`styles`,[v$,p$,Io]),_(Q,`dependencies`,{"kk-icon":Pn,"kk-spinner":Mo}),Q.define(`kk-button`);var Hc=me`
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
`,Uc,Wc,Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc,$c,Dl,Ol,kl=class extends (Yc=Ve,Jc=[C$(`.dialog`)],qc=[K({type:Boolean,reflect:!0})],Kc=[K({reflect:!0})],Gc=[K({attribute:`no-header`,type:Boolean,reflect:!0})],Wc=[K({attribute:`has-form`,type:Boolean,reflect:!0})],Uc=[Oe(`open`,{waitUntilFirstUpdate:!0})],Yc){constructor(){super(...arguments),h(Xc,5,this),_(this,`hasSlotController`,new Dt(this,`footer`)),_(this,`localize`,new c$(this)),v(this,Zc,h(Xc,8,this)),h(Xc,11,this),v(this,Qc,h(Xc,12,this,!1)),h(Xc,15,this),v(this,$c,h(Xc,16,this,``)),h(Xc,19,this),v(this,Dl,h(Xc,20,this,!1)),h(Xc,23,this),v(this,Ol,h(Xc,24,this,!1)),h(Xc,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return b`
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
    `}};Xc=f(Yc),Zc=new WeakMap,Qc=new WeakMap,$c=new WeakMap,Dl=new WeakMap,Ol=new WeakMap,g(Xc,4,`dialog`,Jc,kl,Zc),g(Xc,4,`open`,qc,kl,Qc),g(Xc,4,`label`,Kc,kl,$c),g(Xc,4,`noHeader`,Gc,kl,Dl),g(Xc,4,`hasForm`,Wc,kl,Ol),g(Xc,1,`handleOpenChange`,Uc,kl),te(Xc,kl),_(kl,`styles`,[v$,Hc]),_(kl,`dependencies`,{"kk-icon-button":Aa}),kl.define(`kk-dialog`),Pn.define(`kk-icon`),Aa.define(`kk-icon-button`);var Al=me`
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
`;(class extends Ve{static styles=[v$,Al];static dependencies={"kk-icon":Pn};localize=new c$(this);render(){return b`
      <div
        part="base"
        class=${_$({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),Mo.define(`kk-spinner`);var jl=me`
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
`,Ml=h$(class extends g${constructor(e){if(super(e),e.type!==m$.PROPERTY&&e.type!==m$.ATTRIBUTE&&e.type!==m$.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!At(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Et||t===x)return t;let n=e.element,r=e.name;if(e.type===m$.PROPERTY){if(t===n[r])return Et}else if(e.type===m$.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return Et}else if(e.type===m$.ATTRIBUTE&&n.getAttribute(r)===t+``)return Et;return Mt(e),t}}),Nl=me`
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
`,Pl,Fl,Il,Ll,Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl,$,Yl,Xl,Zl,Ql,$l,Du,Ou,ku,Au,ju,Mu,Nu=class extends (Jl=Ve,ql=[C$(`input[type="checkbox"]`)],Kl=[x$()],Gl=[K()],Wl=[K()],Ul=[K()],Hl=[K({reflect:!0})],Vl=[K({type:Boolean,reflect:!0})],Bl=[K({type:Boolean,reflect:!0})],zl=[T$(`checked`)],Rl=[K({reflect:!0,converter:Jr})],Ll=[K({type:Boolean,reflect:!0})],Il=[K({attribute:`help-text`})],Fl=[Oe([`checked`,`value`],{waitUntilFirstUpdate:!0})],Pl=[Oe(`disabled`,{waitUntilFirstUpdate:!0})],Jl){constructor(){super(...arguments),h($,5,this),_(this,`validade`,new Fo(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new Dt(this,`help-text`)),v(this,Yl,h($,8,this)),h($,11,this),v(this,Xl,h($,12,this,!1)),h($,15,this),v(this,Zl,h($,16,this,``)),h($,19,this),v(this,Ql,h($,20,this,``)),h($,23,this),v(this,$l,h($,24,this)),h($,27,this),v(this,Du,h($,28,this,`medium`)),h($,31,this),v(this,Ou,h($,32,this,!1)),h($,35,this),v(this,ku,h($,36,this,!1)),h($,39,this),_(this,`defaultChecked`,h($,52,this,!1)),h($,55,this),v(this,Au,h($,40,this,``)),h($,43,this),v(this,ju,h($,44,this,!1)),h($,47,this),v(this,Mu,h($,48,this,``)),h($,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return b`
      <div
        class=${_$({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${_$({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${E(this.value)}
            .checked=${Ml(this.checked)}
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
    `}};$=f(Jl),Yl=new WeakMap,Xl=new WeakMap,Zl=new WeakMap,Ql=new WeakMap,$l=new WeakMap,Du=new WeakMap,Ou=new WeakMap,ku=new WeakMap,Au=new WeakMap,ju=new WeakMap,Mu=new WeakMap,g($,4,`input`,ql,Nu,Yl),g($,4,`hasFocus`,Kl,Nu,Xl),g($,4,`title`,Gl,Nu,Zl),g($,4,`name`,Wl,Nu,Ql),g($,4,`value`,Ul,Nu,$l),g($,4,`size`,Hl,Nu,Du),g($,4,`disabled`,Vl,Nu,Ou),g($,4,`checked`,Bl,Nu,ku),g($,4,`form`,Rl,Nu,Au),g($,4,`required`,Ll,Nu,ju),g($,4,`helpText`,Il,Nu,Mu),g($,1,`handleStateChange`,Fl,Nu),g($,1,`handleDisabledChange`,Pl,Nu),g($,5,`defaultChecked`,zl,Nu),te($,Nu),_(Nu,`styles`,[v$,Nl,jl]),_(Nu,`formAssociated`,!0),Nu.define(`kk-switch`);async function Pu(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{hn(n(a,i,o),i)};return o(),i.ask(t)}function Fu(e,t){return Pu(t.titulo,!1,n=>b`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}var Iu=`instalar-ios`,Lu=`instalar`;function Ru(e,t){return e===Lu?(tr(),!0):e===Iu&&(Pu(t.instalarIos,void 0,e=>b`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}var zu=e=>({type:`paragraph`,parts:[{text:e}]}),Bu=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),Vu=e=>({type:`heading`,text:e}),Hu=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),Uu=`Última atualização: dezembro de 2026`,Wu=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:Uu,blocks:[Vu(`1. Aceitação dos termos`),zu(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),Vu(`2. O que é o aplicativo`),zu(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),Vu(`3. As partidas`),zu(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),Vu(`4. Uso permitido`),zu(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),Hu(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),Vu(`5. Limitação de responsabilidade`),Bu(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),Vu(`6. Alterações nos termos`),zu(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),Vu(`7. Lei aplicável`),zu(`Estes termos seguem a legislação brasileira.`),Vu(`8. Contato`),zu(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:Uu,blocks:[Vu(`1. Nada sai do aparelho`),Bu(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),Vu(`2. O que fica guardado`),zu(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),Hu(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),zu(`Nenhum desses dados diz quem você é, e nenhum é enviado a lugar algum.`),Vu(`3. Conexão com a internet`),zu(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),Vu(`4. Como apagar`),zu(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),Vu(`5. Lei Geral de Proteção de Dados`),zu(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),Vu(`6. Alterações nesta política`),zu(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:Uu,blocks:[zu(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),Vu(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},zu(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),Vu(`2. Ícones e fontes`),Bu(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[Bu(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),Vu(`1. Uso permitido`),Bu(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),Vu(`2. Restrições`),zu(`Sem autorização por escrito do titular, não é permitido:`),Hu(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),Vu(`3. Materiais de terceiros`),zu(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),Vu(`4. Isenção de garantias`),Bu(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],Gu=new Map(Wu.map(e=>[e.id,e])),Ku={projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-25T01:17:12.846Z`},admin:{versao:`2.0.33`,build:`2026-12-25T01:17:12.846Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.54`,build:`2026-12-25T00:50:46.247Z`},dev:{versao:`2.0.62`,build:`2026-12-25T00:05:52.094Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.20`,build:`2026-12-24T20:51:50.835Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-24T21:04:50.445Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.33`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.62`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.20`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.54`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150752,testes:60},admin:{arquivos:108,linhas:34277,testes:15},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:146,linhas:22306,testes:25},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13262,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:177,linhas:55383,testes:82}},atividade:{loja:[0,0,0,0,63,80,67,87,6,19,14,2],admin:[25,17,19,13,17,12,11,28,9,27,14,17],note:[48,28,8,4,7,7,4,37,8,22,11,2],org:[70,11,2,2,6,8,4,41,9,23,14,2],corretor:[0,0,0,0,0,0,14,39,9,20,17,2],gota:[0,0,0,0,0,0,0,0,14,36,12,2],vendas:[0,0,0,2,13,8,8,17,5,16,6,2],jogos:[0,0,0,0,0,0,0,0,0,40,5,10],habits:[0,0,0,0,0,0,0,0,0,0,5,2],dev:[20,12,21,26,33,14,32,35,11,33,29,20],ui:[35,14,6,5,12,20,12,47,11,18,22,2],bioma:[55,14,25,20,31,28,45,78,19,75,33,27]}}.projetos.jogos?.versao??``,qu=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function Ju(){if(!await Fu(T.acoes,{titulo:T.sobre.apagarTitulo,texto:T.sobre.apagarTexto,rotuloConfirmar:T.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!qu.has(t)&&localStorage.removeItem(t);hc(T.sobre.apagado),xn()}function Yu(){return[{icon:`puzzle`,color:`#1458a8`,title:T.sobre.recRaciocinio,text:T.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:T.sobre.recPecas,text:T.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:T.sobre.recReflexo,text:T.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:T.sobre.recPartida,text:T.sobre.recPartidaTexto}]}function Xu(e){let{kind:t,id:n}=e.detail;t===`action`&&Ru(n,{...T.instalacao,fechar:T.acoes.fechar})||(t===`document`?y(`sobre/${n}`):t===`notice`?y(`ajustes`):n===`apagar`&&Ju())}function Zu(){var e;let t=[...(e=T.instalacao,[...er()?[{id:Iu,icon:`brand-apple`,label:e.instalarIos}]:[],...wn===null?[]:[{id:Lu,icon:`download`,label:e.instalar}]]),{id:`apagar`,icon:`trash`,label:T.sobre.apagarPartidas,danger:!0}];return S`<kk-about
    name=${T.app.nome}
    version=${Ku}
    tagline=${T.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${T.sobre.email}
    features-label=${T.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:T.sobre.seloOffline},{icon:`ad-off`,label:T.sobre.seloSemAnuncio},{icon:`eye-off`,label:T.sobre.seloSemRastreio},{icon:`accessible`,label:T.sobre.seloAcessivel}]}
    .features=${Yu()}
    .notices=${[{icon:`shield-lock`,title:T.sobre.privacidadeTitulo,text:T.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:T.sobre.acessibilidadeTitulo,text:T.sobre.acessibilidadeTexto}]}
    .actions=${t}
    .documents=${Wu}
    @kk-about-select=${Xu}
  ></kk-about>`}function Qu(e){let t=e===void 0?void 0:function(e){return Gu.get(e)}(e);return t===void 0?{cabecalho:{titulo:T.modulos.sobre,voltarPara:`home`},conteudo:Zu()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:function(e){return S`<kk-about .document=${e} .documents=${Wu} @kk-about-select=${Xu}></kk-about>`}(t)}}r(`./ui`);var $u=document.querySelector(`#app`),Dd={modulo:`home`,args:[],query:new URLSearchParams},Od=()=>gX.find(e=>e.id===Dd.modulo);function kd(){switch(Dd.modulo){case`home`:return{cabecalho:{titulo:T.app.nome},conteudo:xX()};case`sobre`:return Qu(Dd.args[0]);case`ajustes`:return{cabecalho:{titulo:T.modulos.ajustes,voltarPara:`home`},conteudo:gc()};default:return{cabecalho:{titulo:T.erro.naoEncontrado,voltarPara:`home`},conteudo:Sn()}}}function Ad(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function jd(){if($u===null)return;let t=Od();if(document.documentElement.dataset.modulo=t===void 0?Dd.modulo:`jogo`,t!==void 0){document.title=`${t.nome} — ${e.displayName}`,ca(S`${Ca(`${Dd.modulo}/${Dd.args[0]??``}`,t.tela(Dd.args[0],Nd))}`,$u);return}let{cabecalho:n,conteudo:r}=kd();document.title=Dd.modulo===`home`?e.displayName:`${n.titulo} — ${e.displayName}`,ca(S`${Ca(Dd.modulo,_X(n,r,Nd))}`,$u),Ad()}var Md=!1;function Nd(){Md||(Md=!0,requestAnimationFrame(()=>{Md=!1,jd()}))}function Pd(){rc(tc,ac),$u!==null&&($u.removeAttribute(`aria-busy`),function(e){bn=e}(jd),Cn(e=>{Dd=e;for(let e of gX)e.esquecer();jd(),Ad()}),document.addEventListener(`keydown`,e=>{Dd.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&Od()?.tecla?.(e.key,Nd)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>Od()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||Dd.args[0]!==`jogar`||Od()?.bater?.()&&Nd()},1e3),function(e){return Tn.add(e),()=>Tn.delete(e)}(Nd),function(){let e=_c({onNeedRefresh(){mc(T.atualizacao,()=>{e(!0)})}})}(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&y(`home`);try{Pd()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{SX as n,CX as t};