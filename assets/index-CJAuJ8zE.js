(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={name:`jogos`,displayName:`Kobi Jogos`,apiEndpoint:``,themeColor:`#b3201f`,targets:[`pwa`],features:{kobijong:!0,sudoku:!0,bicharada:!0,blocos:!0,fliperama:!0,toupeiras:!0,cobrinha:!0,memoria:!0,minas:!0,frutas:!0,cacapalavras:!0,tintas:!0,caixas:!0,feira:!0,paciencia:!0,damas:!0,ladrilhos:!0,barquinhos:!0,domino:!0,bolhas:!0,escondido:!0,palpite:!0,mancala:!0,minigolfe:!0,telhado:!0,pontes:!0,jardim:!0,vagalumes:!0,quatro:!0,bolo:!0,sobre:!0}},t=Symbol.for(`kobi.basePath`),n=globalThis;function r(e){n[t]=e}function i(e=``){if(!n[t]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));r(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(n[t]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var a=Object.create,o=Object.defineProperty,s=Object.getOwnPropertyDescriptor,c=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),l=e=>{throw TypeError(e)},u=(e,t,n)=>t in e?o(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,d=(e,t)=>o(e,`name`,{value:t,configurable:!0}),f=e=>[,,,a(e?.[c(`metadata`)]??null)],p=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],m=e=>e!==void 0&&typeof e!=`function`?l(`Function expected`):e,ee=(e,t,n,r,i)=>({kind:p[e],name:t,metadata:r,addInitializer:e=>n._?l(`Already initialized`):i.push(m(e||null))}),te=(e,t)=>u(t,c(`metadata`),e[3]),h=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},g=(e,t,n,r,i,a)=>{var c,u,f,h,g,_=t&7,ne=!!(t&8),v=!!(t&16),se=_>3?e.length+1:_?ne?1:2:0,y=p[_+5],ce=_>3&&(e[se-1]=[]),le=e[se]||(e[se]=[]),ue=_&&(!v&&!ne&&(i=i.prototype),_<5&&(_>3||!v)&&s(_<4?i:{get[n](){return ie(this,a)},set[n](e){return ae(this,a,e)}},n));_?v&&_<4&&d(a,(_>2?`set `:_>1?`get `:``)+n):d(i,n);for(var de=r.length-1;de>=0;de--)h=ee(_,n,f={},e[3],le),_&&(h.static=ne,h.private=v,g=h.access={has:v?e=>re(i,e):e=>n in e},_^3&&(g.get=v?e=>(_^1?ie:oe)(e,i,_^4?a:ue.get):e=>e[n]),_>2&&(g.set=v?(e,t)=>ae(e,i,t,_^4?a:ue.set):(e,t)=>e[n]=t)),u=(0,r[de])(_?_<4?v?a:ue[y]:_>4?void 0:{get:ue.get,set:ue.set}:i,h),f._=1,_^4||u===void 0?m(u)&&(_>4?ce.unshift(u):_?v?a=u:ue[y]=u:i=u):typeof u!=`object`||!u?l(`Object expected`):(m(c=u.get)&&(ue.get=c),m(c=u.set)&&(ue.set=c),m(c=u.init)&&ce.unshift(c));return _||te(e,i),ue&&o(i,n,ue),v?_^4?a:ue:i},_=(e,t,n)=>u(e,typeof t==`symbol`?t:t+``,n),ne=(e,t,n)=>t.has(e)||l(`Cannot `+n),re=(e,t)=>Object(t)===t?e.has(t):l(`Cannot use the "in" operator on this value`),ie=(e,t,n)=>(ne(e,t,`read from private field`),n?n.call(e):t.get(e)),v=(e,t,n)=>t.has(e)?l(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ae=(e,t,n,r)=>(ne(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),oe=(e,t,n)=>(ne(e,t,`access private method`),n);function se(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function y(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}var ce=globalThis,le=ce.ShadowRoot&&(ce.ShadyCSS===void 0||ce.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ue=Symbol(),de=new WeakMap,fe=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ue)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(le&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=de.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&de.set(t,e))}return e}toString(){return this.cssText}},pe=e=>new fe(typeof e==`string`?e:e+``,void 0,ue),me=(e,...t)=>new fe(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,ue),he=(e,t)=>{if(le)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ce.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ge=le?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return pe(t)})(e):e,{is:_e,defineProperty:ve,getOwnPropertyDescriptor:ye,getOwnPropertyNames:be,getOwnPropertySymbols:xe,getPrototypeOf:Se}=Object,Ce=globalThis,we=Ce.trustedTypes,Te=we?we.emptyScript:``,Ee=Ce.reactiveElementPolyfillSupport,et=(e,t)=>e,tt={toAttribute(e,t){switch(t){case Boolean:e=e?Te:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},nt=(e,t)=>!_e(e,t),rt={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:nt};Symbol.metadata??=Symbol(`metadata`),Ce.litPropertyMetadata??=new WeakMap;var it=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=rt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ve(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ye(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??rt}static _$Ei(){if(this.hasOwnProperty(et(`elementProperties`)))return;let e=Se(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(et(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(et(`properties`))){let e=this.properties,t=[...be(e),...xe(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ge(e))}else e!==void 0&&t.push(ge(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return he(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?tt:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?tt:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??nt)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};it.elementStyles=[],it.shadowRootOptions={mode:`open`},it[et(`elementProperties`)]=new Map,it[et(`finalized`)]=new Map,Ee?.({ReactiveElement:it}),(Ce.reactiveElementVersions??=[]).push(`2.1.2`);var at=globalThis,ot=e=>e,st=at.trustedTypes,ct=st?st.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,lt=`$lit$`,ut=`lit$${Math.random().toFixed(9).slice(2)}$`,dt=`?`+ut,ft=`<${dt}>`,pt=document,mt=()=>pt.createComment(``),ht=e=>e===null||typeof e!=`object`&&typeof e!=`function`,gt=Array.isArray,_t=e=>gt(e)||typeof e?.[Symbol.iterator]==`function`,vt=`[ 	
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
  `}function Cn(e,t){let n=!0;(function(e){addEventListener(`hashchange`,()=>e(se())),e(se())})(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}var wn=null,Tn=new Set;function En(){for(let e of[...Tn])e()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,function(e){e.preventDefault(),wn=e,En()}),window.addEventListener(`appinstalled`,()=>{wn=null,En()}));function er(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}function tr(){return wn!==null}async function nr(){let e=wn;if(e===null)return!1;wn=null,En();let{outcome:t}=await e.prompt();return t===`accepted`}var rr=globalThis,ir=rr.ShadowRoot&&(rr.ShadyCSS===void 0||rr.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ar=Symbol(),or=new WeakMap,sr=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ar)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ir&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=or.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&or.set(t,e))}return e}toString(){return this.cssText}},cr=e=>new sr(typeof e==`string`?e:e+``,void 0,ar),lr=(e,t)=>{if(ir)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=rr.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ur=ir?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return cr(t)})(e):e,{is:dr,defineProperty:fr,getOwnPropertyDescriptor:pr,getOwnPropertyNames:mr,getOwnPropertySymbols:hr,getPrototypeOf:gr}=Object,_r=globalThis,vr=_r.trustedTypes,yr=vr?vr.emptyScript:``,br=_r.reactiveElementPolyfillSupport,xr=(e,t)=>e,Sr={toAttribute(e,t){switch(t){case Boolean:e=e?yr:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Cr=(e,t)=>!dr(e,t),wr={attribute:!0,type:String,converter:Sr,reflect:!1,useDefault:!1,hasChanged:Cr};Symbol.metadata??=Symbol(`metadata`),_r.litPropertyMetadata??=new WeakMap;var Tr=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=wr){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&fr(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=pr(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??wr}static _$Ei(){if(this.hasOwnProperty(xr(`elementProperties`)))return;let e=gr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(xr(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(xr(`properties`))){let e=this.properties,t=[...mr(e),...hr(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ur(e))}else e!==void 0&&t.push(ur(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return lr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?Sr:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Sr:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??Cr)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Tr.elementStyles=[],Tr.shadowRootOptions={mode:`open`},Tr[xr(`elementProperties`)]=new Map,Tr[xr(`finalized`)]=new Map,br?.({ReactiveElement:Tr}),(_r.reactiveElementVersions??=[]).push(`2.1.2`);var Er=globalThis,ei=e=>e,ti=Er.trustedTypes,ni=ti?ti.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ri=`$lit$`,ii=`lit$${Math.random().toFixed(9).slice(2)}$`,ai=`?`+ii,oi=`<${ai}>`,si=document,ci=()=>si.createComment(``),li=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ui=Array.isArray,di=e=>ui(e)||typeof e?.[Symbol.iterator]==`function`,fi=`[ 	
\f\r]`,pi=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,mi=/-->/g,hi=/>/g,gi=RegExp(`>|${fi}(?:([^\\s"'>=/]+)(${fi}*=${fi}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),_i=/'/g,vi=/"/g,yi=/^(?:script|style|textarea|title)$/i,bi=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),S=bi(1),C=bi(2),xi=Symbol.for(`lit-noChange`),w=Symbol.for(`lit-nothing`),Si=new WeakMap,Ci=si.createTreeWalker(si,129);function wi(e,t){if(!ui(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ni===void 0?t:ni.createHTML(t)}var Ti=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=pi;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===pi?c[1]===`!--`?o=mi:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=gi):(yi.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=gi):o=hi:o===gi?c[0]===`>`?(o=i??pi,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?gi:c[3]===`"`?vi:_i):o===vi||o===_i?o=gi:o===mi||o===hi?o=pi:(o=gi,i=void 0);let d=o===gi&&e[t+1].startsWith(`/>`)?` `:``;a+=o===pi?n+oi:l>=0?(r.push(s),n.slice(0,l)+ri+n.slice(l)+ii+d):n+ii+(l===-2?t:d)}return[wi(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Ei=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Ti(t,n);if(this.el=e.createElement(l,r),Ci.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Ci.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ri)){let t=u[o++],n=i.getAttribute(e).split(ii),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?ia:r[1]===`?`?aa:r[1]===`@`?oa:ra}),i.removeAttribute(e)}else e.startsWith(ii)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(yi.test(i.tagName)){let e=i.textContent.split(ii),t=e.length-1;if(t>0){i.textContent=ti?ti.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],ci()),Ci.nextNode(),c.push({type:2,index:++a});i.append(e[t],ci())}}}else if(i.nodeType===8){if(i.data===ai)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(ii,e+1))!==-1;)c.push({type:7,index:a}),e+=ii.length-1}}a++}}static createElement(e,t){let n=si.createElement(`template`);return n.innerHTML=e,n}};function ea(e,t,n=e,r){if(t===xi)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=li(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=ea(e,i._$AS(e,t.values),i,r)),t}var ta=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??si).importNode(t,!0);Ci.currentNode=r;let i=Ci.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new na(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new sa(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Ci.nextNode(),a++)}return Ci.currentNode=si,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},na=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=w,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ea(this,e,t),li(e)?e===w||e==null||e===``?(this._$AH!==w&&this._$AR(),this._$AH=w):e!==this._$AH&&e!==xi&&this._(e):e._$litType$===void 0?e.nodeType===void 0?di(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==w&&li(this._$AH)?this._$AA.nextSibling.data=e:this.T(si.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Ei.createElement(wi(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ta(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Si.get(e.strings);return t===void 0&&Si.set(e.strings,t=new Ei(e)),t}k(t){ui(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(ci()),this.O(ci()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ei(e).nextSibling;ei(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ra=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=w,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=w}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=ea(this,e,t,0),(a=!li(e)||e!==this._$AH&&e!==xi)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=ea(this,r[n+o],t,o))===xi&&(s=this._$AH[o]),a||=!li(s)||s!==this._$AH[o],s===w?e=w:e!==w&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===w?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},ia=class extends ra{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===w?void 0:e}},aa=class extends ra{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==w)}},oa=class extends ra{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=ea(this,e,t,0)??w)===xi)return;let n=this._$AH,r=e===w&&n!==w||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==w&&(n===w||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},sa=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ea(this,e)}},ca={M:ri,P:ii,A:ai,C:1,L:Ti,R:ta,D:di,V:ea,I:na,H:ra,N:aa,U:oa,B:ia,F:sa};(0,Er.litHtmlPolyfillSupport)?.(Ei,na),(Er.litHtmlVersions??=[]).push(`3.3.3`);var la=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new na(t.insertBefore(ci(),e),e,void 0,n??{})}return i._$AI(e),i},ua=globalThis,da=class extends Tr{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=la(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return xi}};da._$litElement$=!0,da.finalized=!0,ua.litElementHydrateSupport?.({LitElement:da}),(0,ua.litElementPolyfillSupport)?.({LitElement:da}),(ua.litElementVersions??=[]).push(`4.2.2`);var fa={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},pa=e=>(...t)=>({_$litDirective$:e,values:t}),ma=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:ha}=ca,ga=e=>e,_a=()=>document.createComment(``),va=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new ha(r.insertBefore(_a(),i),r.insertBefore(_a(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=ga(e).nextSibling;ga(r).insertBefore(e,i),e=t}}}return n},ya=(e,t,n=e)=>(e._$AI(t,n),e),ba={},xa=(e,t=ba)=>e._$AH=t,Sa=e=>e._$AH,Ca=e=>{e._$AR(),e._$AA.remove()},wa=pa(class extends ma{constructor(){super(...arguments),this.key=w}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(xa(e),this.key=t),n}}),Ta=[100,115,130,150],Ea={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},eo=`kk-a11y-`;function to(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${eo}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function no(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&Ta.includes(t)&&(i[e]=t)}return i}function ro(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...to(e))}var io={...Ea,vibrar:!1};function ao(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function oo({acessibilidade:e,tema:t,notificar:n,frases:r}){let{lerAcessibilidade:i,mudarAcessibilidade:a}=e;function o(e){a(e),xn()}function s(e,t,n){return b`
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
          ${Ta.map(t=>b`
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
      ${ao()?s(`vibrar`,r.vibrar,r.vibrarAjuda):b`<p class="kk-acessibilidade__nota">${r.semVibracao}</p>`}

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
        @click=${()=>{o(io),n(r.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${r.restaurar}
      </kk-button>
    </div>
  `}var so=function(e){let t=()=>no(e,io);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>ro(e),mudarAcessibilidade:n=>{let r={...t(),...n};return function(e,t){ro(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}(e,r),r},vibrar:e=>{!ao()||!t().vibrar||navigator.vibrate(e)}}}(`jogos_acessibilidade`),{vibrar:co}=so,lo=[`pt-BR`,`en`,`es-ES`,`ko`];function uo(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function fo(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=lo.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=uo(e);return lo.find(e=>e.split(`-`)[0]===r)??`en`}var po=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),mo=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var ho=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,go={pt:e=>e.i===0||e.i===1?`one`:ho(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:ho(e)?`many`:`other`,ko:()=>`other`};function _o(e,t,n){let r=go[uo(e).lingua]??go[uo(fo(e)).lingua];return r===void 0?`other`:r(function(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}(t,n))}var vo=`pt-BR`;function yo(e){vo=e}function bo(e,t){return e===0?t.zero??t.other:t[_o(vo,e)]??t.other}var xo={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>bo(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${bo(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${bo(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function So(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Co(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${So(t)}T${n}:${r}`}function wo(e=new Date){return So(e).slice(0,7)}function To(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return So(new Date(n,r-1,i+t))}function Eo(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var es=1;function ts(e,t){let n=So(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return To(e,-((Eo(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>To(n,t))}(n,es);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=wo(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var ns={decimal:`,`,milhar:`.`};function rs(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function is(e){return function(e,t,n){return rs(e,t,n,ns)}(e,0,3)}var as=[`B`,`KB`,`MB`,`GB`,`TB`];function os(e,t=ns){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),as.length-1),r=n===0?0:1;return`${rs(e/1024**n,r,r,t)} ${as[n]}`}var ss=`\xA0`;function cs(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var ls=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,us=(e,t)=>`${e}:${t}`,ds=e=>e%12||12,fs=(e,t)=>(n,r)=>`${ds(n)}:${r}${ss}${n<12?e:t}`,ps=(e,t)=>(n,r)=>`${n<12?e:t}${ss}${ds(n)}:${r}`,ms=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,hs=Array.from({length:12},(e,t)=>`${t+1}월`),gs={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ls,entreDataEHora:`, `,hora12:fs(`AM`,`PM`),hora24:ls,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ms(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:cs},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:fs(`AM`,`PM`),entreDataEHora:`, `,hora12:fs(`AM`,`PM`),hora24:ls,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ms(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${ss}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${ss}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:us,entreDataEHora:`, `,hora12:fs(`a.${ss}m.`,`p.${ss}m.`),hora24:us,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ms(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:cs(e,t)},data:(e,t,n)=>`${n}.${ss}${Number(t)}.${ss}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${ss}${Number(e)}.`,hora:ps(`오전`,`오후`),entreDataEHora:` `,hora12:ps(`오전`,`오후`),hora24:ls,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:hs,mesesCurtos:hs,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${ms(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function _s(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function vs(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var ys=e=>e===void 0||e===0||Number.isNaN(e),bs=e=>(Eo(e)+6)%7,xs=class{c;constructor(e){this.c=e}decimal(e,t,n){return rs(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return rs(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return os(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=rs(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(bs(e)+1)}inicialDe(e){return this.inicial(bs(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=vs(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return ys(e)?``:this.dataDeISO(So(e))}diaMes(e){if(e===void 0||e===``)return``;let t=vs(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(ys(e))return``;let t=Co(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=_s(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=_s(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=_s(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return ys(e)?``:this.comMes(So(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=_s(e),[a,o,s]=_s(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(So(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=ts(`semana`,t);return this.faixa(e,n)}let[n,r]=_s(So(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Ss=new Map;function Cs(e){let t=fo(e),n=Ss.get(t);return n===void 0&&(n=new xs(gs[t]),Ss.set(t,n)),n}Cs(`pt-BR`);var ws=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;{let e=new Map;ws.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,ws.split(`|`).indexOf(`|`))}var Ts={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18};Ts.Hangul,Ts.Ideograma,(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();var Es=`modulepreload`,ec=function(e,t){return new URL(e,t).href},tc={},nc={},rc=function(e){return e.pathname.endsWith(`.css`)},ic=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ac=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=ec(e,n);let t=i(e),r=rc(t);return ic(tc,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?nc[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Es,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete nc[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(nc[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},oc=`pt-BR`;function sc(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function cc(e,t){(function(e){yo(e),function(e){Cs(e)}(e)})(e),document.documentElement.dir=function(e){let{lingua:t,escrita:n}=uo(e);return n===``?po.has(t)?`rtl`:`ltr`:mo.has(n)?`rtl`:`ltr`}(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var lc={app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`,chamada:`Vamos jogar?`,resumo:`Tudo da casa: sem conta, sem anúncio e sem internet.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},compartilhar:{rotulo:`Compartilhar`,app:e=>`Conhece o Kobi Jogos? São ${e} jogos num aplicativo só, grátis, sem anúncio e sem internet:`,jogo:e=>`Conhece o jogo ${e}? É do Kobi Jogos, grátis, sem anúncio e sem internet:`,resultado:e=>`${e} E você?

Kobi Jogos, grátis e sem anúncio:`,copiado:`Texto copiado: é só colar na conversa.`,falhou:`Este aparelho não deixou compartilhar nem copiar.`},instalacao:{convite:`Instalar`,atalho:`Criar atalho`,instalou:`O Kobi Jogos foi instalado. Abra pelo ícone dele.`,textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (o Gato no Telhado, o Bolo de Andares, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama), o Frutas, os Ladrilhos, o Empurra-caixa e a Feira pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, as Pontes, os Ladrilhos, o Desenho Escondido, o Campo Minado, o Jardim, o Frutas, os Barquinhos, os Vaga-lumes, o Palpite, o Caça-palavras, as Tintas, o Empurra-caixa e a Feira`,recPecas:`Cartas e peças`,recPecasTexto:`O Dominó, o Quatro em Linha, a Paciência, as Damas, a Mancala, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`O Gato no Telhado, o Bolo de Andares, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui. O Compartilhar manda só o texto que você vê, para quem você escolher.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}},uc=`jogos_idioma`,T=function(e,t){return sc(e,t)}(xo,lc);(function(e){vn=e})(()=>T);var dc=`#ffffff`,fc=`#0f1115`,{temaAtual:pc,aplicarTema:mc,alternarTema:hc}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?fc:dc);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`jogos_tema`),gc={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function _c(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,gc[e]),n.append(r,...t),document.body.append(n),n}function vc(e,t=`success`,n){let r=_c(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function yc(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),_c(`primary`,n,` ${e.texto} `,r).toast()}function bc(e,t=`success`){vc(e,t,co)}function xc(){return oo({acessibilidade:so,tema:{temaAtual:pc,aplicarTema:mc},notificar:bc,frases:T.acessibilidade})}function Sc(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await ac(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var E=e=>e??x;function Cc(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}var wc=[{nome:`vermelho`,cor:`#f2503f`,sombra:`#a82a1d`},{nome:`verde`,cor:`#35b36a`,sombra:`#1d7a43`},{nome:`roxo`,cor:`#8a55dd`,sombra:`#5b2fa3`},{nome:`rosa`,cor:`#ff86b5`,sombra:`#c24a7c`},{nome:`laranja`,cor:`#ff9630`,sombra:`#b95f0a`},{nome:`branco`,cor:`#fdf6e6`,sombra:`#c2ae86`}],Tc={nome:`amarelo`,cor:`#ffd22e`,sombra:`#b98500`};function Ec(e,{cor:t,sombra:n}){let r=`M${-e+7} -15 H${e-20} Q${e-6} -13 ${e-2} 0
    Q${e-6} 13 ${e-20} 15 H${-e+7} Q${-e+2} 15 ${-e+2} 9 V-9
    Q${-e+2} -15 ${-e+7} -15 Z`;return C`<path d=${r} fill="#05384f" opacity="0.35" transform="translate(0 3.5)"></path>
    <path d=${r} fill=${t} stroke=${n} stroke-width="2"></path>
    <path d=${`M${-e+9} -10.5 H${e-22}`} stroke="#fff" stroke-width="3" stroke-linecap="round"
      opacity="0.6"></path>`}var el=e=>C`${Ec(40,e)}
  <rect x="-27" y="-7.5" width="36" height="17" rx="6" fill=${e.sombra} opacity="0.45"></rect>
  <rect x="-22" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <rect x="-9" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <path d="M9 -10 Q18 0 9 10" stroke="#8be0ff" stroke-width="5" fill="none" stroke-linecap="round"></path>`,tl=e=>C`${Ec(60,e)}
  <rect x="-46" y="-6.5" width="26" height="15" rx="5" fill=${e.sombra} opacity="0.45"></rect>
  <path d="M-14 -12 Q26 -10 34 1 Q26 12 -14 14 Q-4 1 -14 -12 Z" fill="#fff"></path>
  <path d="M-9 -4 Q12 -3 22 1" stroke=${e.cor===`#fdf6e6`?`#2f7de1`:e.cor} stroke-width="4" fill="none"
    stroke-linecap="round"></path>
  <circle cx="-14" cy="1" r="4" fill="#8a4a14"></circle>`,nl=e=>C`${Ec(60,e)}
  ${[-39,-16,7].map(e=>C`<rect x=${e-9} y="-8" width="19" height="18" rx="3" fill="#8a4a14"></rect>
      <rect x=${e-9} y="-9" width="19" height="16" rx="3" fill="#e2a052"></rect>
      <path d=${`M${e-5} -5 L${e+6} 3 M${e+6} -5 L${e-5} 3`} stroke="#8a4a14" stroke-width="2.4"></path>`)}
  <circle cx="34" cy="0" r="6" fill="#8be0ff" stroke="#fff" stroke-width="2.5"></circle>`,rl=C`${Ec(40,Tc)}
  <circle cx="-19" cy="1" r="10.5" fill="#fff" stroke="#f2503f" stroke-width="5" stroke-dasharray="8.2 8.2"></circle>
  <circle cx="12" cy="-6" r="6.2" fill="#fff"></circle><circle cx="12" cy="7" r="6.2" fill="#fff"></circle>
  <circle cx="14" cy="-6" r="3.4" fill="#231a33"></circle><circle cx="14" cy="7" r="3.4" fill="#231a33"></circle>
  <circle cx="15" cy="-7.4" r="1.2" fill="#fff"></circle><circle cx="15" cy="5.6" r="1.2" fill="#fff"></circle>
  <path d="M25 -3 Q29 0.5 25 4" stroke="#231a33" stroke-width="2.4" fill="none" stroke-linecap="round"></path>`;function il(e,t){if(e===0)return rl;let n=wc[(e-1)%wc.length];return t===2?el(n):e%2==0?tl(n):nl(n)}var al=e=>e===0?Tc.nome:wc[(e-1)%wc.length].nome,ol=C`<ellipse cy="4" rx="8" ry="4" fill="#05384f" opacity="0.35"></ellipse>
  <circle r="7.5" fill="#f2503f"></circle><path d="M-7.2 -2 H7.2 V2.5 H-7.2 Z" fill="#fff"></path>
  <circle cx="-2.5" cy="-4" r="1.6" fill="#fff" opacity="0.8"></circle>`,sl=(e,t,n)=>C`<circle r="48" fill=${t}></circle><circle cy="-3" r="44" fill=${e}></circle>
    ${n}
    <path d="M-31 -16 A34 34 0 0 1 -8 -36" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"
      opacity="0.85"></path>`,cl=[sl(`#ff5a4a`,`#b32c1f`,C`<path d="M0 25 C-34 2 -24 -20 -9 -18 Q-2 -17 0 -9 Q2 -17 9 -18 C24 -20 34 2 0 25 Z" fill="#fff"></path>`),sl(`#ffc62b`,`#c98a00`,C`<path d="M0 -23 L7 -6 L25 -5 L11 6 L16 24 L0 14 L-16 24 L-11 6 L-25 -5 L-7 -6 Z" fill="#fff"
      stroke="#fff" stroke-width="4" stroke-linejoin="round"></path>`),sl(`#35b36a`,`#1b7340`,C`<path d="M-20 20 C-26 -10 0 -22 23 -19 C25 6 10 25 -20 20 Z" fill="#fff"></path>
      <path d="M-18 18 L9 -7" stroke="#35b36a" stroke-width="5" stroke-linecap="round"></path>`),sl(`#2f86ee`,`#1a529c`,C`<path d="M0 -25 C15 -4 20 4 20 11 A20 17 0 0 1 -20 11 C-20 4 -15 -4 0 -25 Z" fill="#fff"></path>`),sl(`#9159e6`,`#5b2fa3`,C`<path d="M8 -23 A24 24 0 1 0 23 13 A20 20 0 0 1 8 -23 Z" fill="#fff"></path>`),sl(`#fff3d9`,`#cdb588`,C`<path d="M-24 1 Q-4 -19 14 0 L26 -12 V14 L14 3 Q-4 22 -24 1 Z" fill="#f2672e"></path>
      <circle cx="-11" cy="-1" r="3.6" fill="#231a33"></circle>`)],ll=C`<g fill="none" stroke="#e0559b" stroke-width="8" stroke-linecap="round">
    <path d="M-20 14 C-36 12 -34 30 -48 24"></path><path d="M20 14 C36 12 34 30 48 24"></path>
    <path d="M-12 20 C-18 34 -28 26 -30 36"></path><path d="M12 20 C18 34 28 26 30 36"></path>
  </g>
  <path d="M-27 6 C-30 -26 30 -26 27 6 C27 26 -27 26 -27 6 Z" fill="#ff7fbd"></path>
  <ellipse cx="-14" cy="-9" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-24 -14 -9)"></ellipse>
  <circle cx="-10" cy="2" r="6.5" fill="#fff"></circle><circle cx="10" cy="2" r="6.5" fill="#fff"></circle>
  <circle cx="-10" cy="0.4" r="3.6" fill="#231a33"></circle><circle cx="10" cy="0.4" r="3.6" fill="#231a33"></circle>
  <circle cx="-18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <circle cx="18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <ellipse cy="13" rx="4.4" ry="3.4" fill="#a82a6b"></ellipse>`,ul=46,dl=58,fl={calma:[`Calma`,34],normal:[`Normal`,46],ligeira:[`Ligeira`,62]},pl=.35,ml=12,hl=3,gl=5,_l=1,vl=5,yl=.6,bl=e=>e.ate-e.de,xl=e=>(e.de+e.ate)/2,Sl=e=>e.camadas.at(-1),Cl=e=>e.camadas.length-1,wl=e=>fl[e.ritmo][1]*(1+pl*Math.log1p(Cl(e)/ml)),Tl=(e,t)=>({ritmo:e,camadas:[{numero:0,meio:0,de:-23,ate:23}],lado:t()<.5?-1:1,tempo:0,seguidos:0,cheios:0,pontos:0,acabou:!1});function El(e){let t=dl+bl(Sl(e))/2,n=-e.lado,r=e.tempo/1e3*wl(e),i=(t-ul)/hl;if(r<i)return{fora:e.lado*(t-r*hl),vai:n};let a=(r-i)%184;return a<92?{fora:e.lado*(ul-a),vai:n}:{fora:e.lado*(a-138),vai:e.lado}}function eu(e){let t=Sl(e),n=xl(t)+El(e).fora,r=bl(t)/2;return{numero:e.camadas.length,meio:n,de:n-r,ate:n+r}}var tu=(e,t)=>{e.acabou||(e.tempo+=t)};function nu(e){if(e.acabou)return null;let t=Sl(e),n=eu(e),r=n.meio-xl(t);if(Math.abs(r)<=1.6){e.seguidos+=1,e.cheios+=1;let r=e.seguidos%3==0&&bl(t)<46,i=Math.min(46,bl(t)+(r?gl:0))/2,a=xl(t),o=_l+Math.min(vl,e.seguidos);return e.camadas.push({numero:n.numero,meio:a,de:a-i,ate:a+i}),ru(e,{tipo:`cheio`,sobra:null,alargou:r,pontos:o})}e.seguidos=0;let i=Math.max(n.de,t.de),a=Math.min(n.ate,t.ate);return a-i<yl?(e.acabou=!0,{tipo:`errou`,sobra:n,alargou:!1,pontos:0}):(e.camadas.push({...n,de:i,ate:a}),ru(e,{tipo:`cortou`,sobra:r>0?{...n,de:a}:{...n,ate:i},alargou:!1,pontos:_l}))}function ru(e,t){return e.pontos+=t.pontos,e.lado=-e.lado,e.tempo=0,t}var iu=`#231a33`,au=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},ou=[{massa:`#ffb13d`,sombra:`#ee8f14`,recheio:`#fff3d6`,cobertura:`#ff5f9e`,brilho:`#ffb3d1`},{massa:`#8a4b2a`,sombra:`#6b3519`,recheio:`#ffcf70`,cobertura:`#fff1dc`,brilho:`#ffffff`},{massa:`#ff8fb8`,sombra:`#ec6a9b`,recheio:`#ffffff`,cobertura:`#a8326e`,brilho:`#e071a6`},{massa:`#5cc97a`,sombra:`#37a858`,recheio:`#fff6c4`,cobertura:`#5a2d18`,brilho:`#9a5a38`},{massa:`#ffe06b`,sombra:`#f2be2e`,recheio:`#ff7a59`,cobertura:`#37b6e6`,brilho:`#a6e6ff`},{massa:`#9b6be8`,sombra:`#7a48cc`,recheio:`#ffe3f4`,cobertura:`#ffd43b`,brilho:`#fff3b0`},{massa:`#ff7355`,sombra:`#e0512f`,recheio:`#fff0d9`,cobertura:`#7ddf92`,brilho:`#d2ffdc`},{massa:`#4ea7f2`,sombra:`#2a82d4`,recheio:`#ffffff`,cobertura:`#ff8a3c`,brilho:`#ffcfa6`}],su=[`#ffffff`,`#ffe14d`,`#3fd0ff`,`#7df06b`,`#ff5f9e`],cu=5;function lu(e){let t=ou[e.numero%ou.length],[n,r]=[e.de-e.meio,e.ate-e.meio],i=bl(e),a=Math.min(1.6,i/2),o=`M${n} ${1.4+a}V${a} Q${n} 0 ${n+a} 0 H${r-a} Q${r} 0 ${r} ${a}V2.6`;for(let t=Math.ceil(r/cu);t*cu>n-cu;--t){let[i,a]=[Math.min(r,t*cu),Math.max(n,(t-1)*cu)];if(i-a<.3)continue;let s=3.4+au(e.numero,t)*3.6;o+=` L${i} 2.6 C${i} ${s} ${a} ${s} ${a} 2.6`}let s=[];for(let t=Math.ceil(n/4);t*4<r-.8;t+=1){let i=t*4+au(t,e.numero)*2.4;i>n+.8&&i<r-.8&&s.push(C`<path d=${`M${(i-.5).toFixed(2)} ${(.9+au(e.numero+9,t)*1.1).toFixed(2)} l1 ${(au(t,5)-.5).toFixed(2)}`}
        stroke=${su[Math.floor(au(t+3,e.numero)*su.length)]}></path>`)}return C`<rect x=${n} y="0.6" width=${i} height=${10.4} rx=${Math.min(1.4,i/2)} fill=${t.massa}></rect>
    <rect x=${n} y=${8.6} width=${i} height="2.4" rx=${Math.min(1.2,i/2)} fill=${t.sombra}></rect>
    <rect x=${n} y="6.6" width=${i} height="1.5" fill=${t.recheio}></rect>
    <path d=${`${o} Z`} fill=${t.cobertura}></path>
    ${i>5?C`<path d=${`M${n+2} 0.9 H${n+Math.min(i*.4,9)}`} stroke=${t.brilho} stroke-width="0.8" stroke-linecap="round"></path>`:``}
    <g stroke-width="0.8" stroke-linecap="round">${s}</g>`}var uu=C`<path d="M-6 2 Q-2.5 10 -10 15.5 Q-12 18 0 18 Q12 18 10 15.5 Q2.5 10 6 2 Z" fill="#d9f1ff"></path>
  <path d="M-30 0 H30 Q29 5.6 20 5.6 H-20 Q-29 5.6 -30 0 Z" fill="#f4fbff"></path>
  <path d="M-30 0 H30 Q29.8 1.8 28.6 2.8 H-28.6 Q-29.8 1.8 -30 0 Z" fill="#a9dcfa"></path>
  ${[-24,-16,-8,0,8,16,24].map(e=>C`<circle cx=${e} cy="4.2" r="0.9" fill="#ff8fb8"></circle>`)}`,du=C`<rect x="-400" y="17" width="800" height="120" fill="#ff5d73"></rect>
  <path d="M-400 17 H400" stroke="#fff" stroke-width="2.4"></path>
  ${Array.from({length:41},(e,t)=>C`<rect x=${(t-20)*20} y="18.2" width="10" height="120" fill="#fff" opacity="0.3"></rect>`)}
  ${[24,36,48,60,72].map(e=>C`<rect x="-400" y=${e} width="800" height="6" fill="#fff" opacity="0.3"></rect>`)}
  <ellipse cx="0" cy="18" rx="19" ry="2.6" fill="#a81e45" opacity="0.45"></ellipse>
  ${uu}`,fu=C`<path d="M0.4 -5 Q1 -11 5.6 -12.6" stroke="#3a8f3f" stroke-width="1" fill="none" stroke-linecap="round"></path>
  <path d="M5.6 -12.6 q4.6 -2 6 1 q-3.6 2.4 -6 -1 Z" fill="#55c35b"></path>
  <circle cy="-3" r="4" fill="#d3122f"></circle><circle cx="-0.4" cy="-3.5" r="3.3" fill="#f5333f"></circle>
  <circle cx="-1.6" cy="-4.8" r="1" fill="#fff" opacity="0.85"></circle>`;function pu(e,t,n){let r=Math.sin(n/55)*26,i=e/2;return C`<path d=${`M${-i+.6} 1 L0 -13 L${i-.6} 1`} fill="none" stroke="#ff3d7f" stroke-width="0.9" stroke-linejoin="round"></path>
    <g transform=${`translate(0 -16) scale(${t} 1)`}>
      <path d="M-5 0 L-10.5 -2.4 L-9.6 0.6 L-11 2.8 L-5 2.6 Z" fill="#1d7fd1"></path>
      <ellipse cx="0" cy="0.6" rx="6.4" ry="4.8" fill="#41aef5"></ellipse>
      <ellipse cx="1.4" cy="2.4" rx="4" ry="2.6" fill="#ffffff"></ellipse>
      <circle cx="4.6" cy="-2.6" r="3.7" fill="#41aef5"></circle>
      <path d="M7.8 -3.4 L12 -2 L7.8 -0.8 Z" fill="#ffb300"></path>
      <circle cx="5.6" cy="-3.2" r="1.3" fill="#fff"></circle><circle cx="6" cy="-3.1" r="0.75" fill=${iu}></circle>
      <circle cx="4" cy="-0.8" r="0.9" fill="#ff8fb8" opacity="0.9"></circle>
      <path d="M1.6 -1 Q-3 -10 -7.4 -8.4 Q-7 -2 -1.6 1 Z" fill="#1d7fd1" transform=${`rotate(${r.toFixed(0)} 0 0)`}></path>
      <path d="M0.4 4.8 L0 3.6 M2 4.8 L2 3.6" stroke="#ffb300" stroke-width="0.9" stroke-linecap="round"></path>
    </g>`}var mu=`M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z`,hu=[[0,`#5db8f8`,`#d9f5ff`],[8,`#58a5fb`,`#ffd6ee`],[13,`#a884f5`,`#ffc4cf`],[18,`#ff6f91`,`#ffd27a`],[28,`#7440c4`,`#ff8fb0`],[40,`#1a1f63`,`#6a51c0`],[60,`#0d0f3a`,`#2f2a86`],[95,`#12082e`,`#5a1f86`]],gu=(e,t)=>Number.parseInt(e.slice(1+t*2,3+t*2),16),_u=(e,t,n)=>`rgb(${[0,1,2].map(r=>Math.round(gu(e,r)+(gu(t,r)-gu(e,r))*n)).join(` `)})`;function vu(e){let t=hu.findLastIndex(([t])=>t<=e),n=hu[Math.max(0,t)],r=hu[t+1];if(r===void 0)return[n[1],n[2]];let i=Math.max(0,(e-n[0])/(r[0]-n[0]));return[_u(n[1],r[1],i),_u(n[2],r[2],i)]}var yu=(e,t)=>C`<path fill=${t}
    d="M-12 5 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>
  <path fill=${e} d="M-12 3.6 a4.5 4.5 0 0 1 1 -8.4 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.1 Z"></path>`,bu=yu(`#ffffff`,`#d3ecfb`),xu=yu(`#ffe3d3`,`#ffb9a6`),Su=(e,t)=>C`<path d="M-3 9 L-1.8 15 M3 9 L1.8 15" stroke="#8a4b2a" stroke-width="0.6"></path>
  <path d="M0 -11 A10 10 0 0 1 10 -1 Q9.4 5 3 9.6 H-3 Q-9.4 5 -10 -1 A10 10 0 0 1 0 -11 Z" fill=${e}></path>
  <path d="M0 -11 Q5.6 -6 4.6 1 Q3.8 6 1.4 9.6 H-1.4 Q-3.8 6 -4.6 1 Q-5.6 -6 0 -11 Z" fill=${t}></path>
  <rect x="-2.4" y="14.6" width="4.8" height="3.6" rx="0.9" fill="#b9692f"></rect>`,Cu=C`<path d="M0 7 q3 4 -1 8 q-4 4 0 8" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M0 -8 L6 0 L0 8 L-6 0 Z" fill="#ffd43b"></path><path d="M0 -8 L6 0 H0 Z M0 8 L-6 0 H0 Z" fill="#ff5f9e"></path>
  <path d="M-2.4 14 l3 1.4 m-5 3 l3.4 0.6" stroke="#37b6e6" stroke-width="1.4" stroke-linecap="round"></path>`,wu=C`<path d="M-34 0.6 H-14" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.7"></path>
  <path d="M-11 -6 L-7 -1 H-12 Z" fill="#ff5f9e"></path><path d="M-12 -1.6 H7 Q12 -1 12 1 Q12 3 7 3 H-9 Q-12 2 -12 -1.6 Z" fill="#fff"></path>
  <path d="M-3 1 L-9 8 H-5.6 L3 1 Z" fill="#37b6e6"></path>
  ${[-5,-1.6,1.8,5.2].map(e=>C`<circle cx=${e} cy="0" r="0.8" fill="#2a82d4"></circle>`)}`,Tu=C`<circle r="14" fill="#fff6d0" opacity="0.25"></circle><circle r="10.5" fill="#fff2b8"></circle>
  <circle cx="-3.4" cy="-3" r="2.1" fill="#f0dc8c"></circle><circle cx="3.6" cy="1" r="1.5" fill="#f0dc8c"></circle>
  <circle cx="-1" cy="5" r="1.3" fill="#f0dc8c"></circle>`,Eu=C`<circle r="8" fill="#ff9d5c"></circle><path d="M-7.6 -2.4 Q0 0.6 7.6 -2.4 M-7.8 2 Q0 5 7.8 2" stroke="#ffc48f" stroke-width="1.6" fill="none"></path>
  <ellipse rx="14" ry="3.6" fill="none" stroke="#ffe08a" stroke-width="1.7" transform="rotate(-16)" stroke-dasharray="30 15.4" stroke-dashoffset="-1"></ellipse>`,ed=C`<circle r="6.4" fill="#37d0c4"></circle><circle cx="-2" cy="-2" r="1.7" fill="#8ff2e4"></circle><circle cx="2.4" cy="1.6" r="1.1" fill="#1ba99e"></circle>`,td=C`<path d="M-5 -1 A5 5.6 0 0 1 5 -1 Z" fill="#c9fbff"></path><circle cx="0" cy="-2.6" r="1.7" fill="#6fe06a"></circle>
  <circle cx="-0.6" cy="-3" r="0.4" fill=${iu}></circle><circle cx="0.7" cy="-3" r="0.4" fill=${iu}></circle>
  <ellipse cy="0.6" rx="10" ry="2.9" fill="#ff5f9e"></ellipse>${[-6,-2,2,6].map(e=>C`<circle cx=${e} cy="1" r="0.9" fill="#ffe14d"></circle>`)}`,nd=C`<path d="M-2.4 8 Q0 15 2.4 8 Z" fill="#ffb300"></path><path d="M-3.4 3 L-6.6 8.6 L-2.6 7 Z M3.4 3 L6.6 8.6 L2.6 7 Z" fill="#f5333f"></path>
  <path d="M0 -11 Q5.4 -4 3 8 H-3 Q-5.4 -4 0 -11 Z" fill="#fff"></path><path d="M0 -11 Q2.7 -7.6 3.5 -4.4 H-3.5 Q-2.7 -7.6 0 -11 Z" fill="#f5333f"></path>
  <circle cy="0" r="1.9" fill="#37b6e6"></circle>`,rd=[[0,20,1,bu],[2.5,92,.8,bu],[5,16,1,Cu],[7,84,1.1,bu],[10,95,.85,Su(`#ff5f9e`,`#ffe06b`)],[12,22,1.1,bu],[14.5,14,.65,Su(`#37b6e6`,`#ffffff`)],[17,90,1,xu],[20,26,1,wu],[23,92,1.2,xu],[25,18,.9,xu],[32,88,1.1,Tu],[44,18,.9,nd],[52,92,1,Eu],[60,18,1,ed],[68,90,.95,td],[78,20,1.2,Eu],[90,92,1,nd],[102,18,1,td],[116,92,1.3,ed]],id=9,ad=C`${Array.from({length:46},(e,t)=>{let n=.35+au(t,3)*.55;return C`<circle cx=${(au(t,1)*110).toFixed(1)} cy=${(au(t,2)*130).toFixed(1)} r=${n.toFixed(2)}></circle>`})}`;function od(e){let[t,n]=vu(e),r=Math.min(1,Math.max(0,(e-24)/14));return C`<defs><linearGradient id="bl-ceu" x2="0" y2="1"><stop stop-color=${t}></stop><stop offset="1" stop-color=${n}></stop></linearGradient></defs>
    <rect width=${110} height=${130} fill="url(#bl-ceu)"></rect>
    ${r>0?C`<g fill="#fff" opacity=${r.toFixed(2)}>${ad}</g>`:``}
    ${rd.map(([t,n,r,i])=>{let a=40+(e-t)*id;return a<-25||a>155?``:C`<g transform=${`translate(${n} ${a.toFixed(2)}) scale(${r})`}>${i}</g>`})}`}var sd=`#231a33`,cd=e=>{let[t,n,r]=e?[`#1c7a39`,`#4cc46c`,`#2c9a4b`]:[`#8a4a14`,`#f0a040`,`#c97421`];return C`<rect x="-17" y="-13" width="34" height="31" rx="6" fill=${t}></rect>
    <rect x="-17" y="-17" width="34" height="31" rx="6" fill=${n}></rect>
    <path d="M-17 -8.5 H17 M-17 5.5 H17" stroke=${r} stroke-width="2.5"></path>
    <path d="M-12 -13.5 H-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"></path>
    ${e?C`<path d="M-8 -2 L-2 4 L9 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"
            stroke-linejoin="round"></path>`:C`<path d="M-12.5 5 L12.5 -8" stroke=${r} stroke-width="4" stroke-linecap="round"></path>`}`},ld=C`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd83d" opacity="0.45"></rect>
  <rect x="-13" y="-13" width="26" height="26" rx="6" fill="none" stroke="#d97a00" stroke-width="3"
    stroke-dasharray="7 5.5"></rect>
  <circle r="4" fill="#d97a00"></circle>`,ud=C`<ellipse cy="15" rx="13" ry="3.5" fill="#000" opacity="0.18"></ellipse>
  <circle cx="-11.5" cy="-5" r="4.5" fill="#7a431c"></circle><circle cx="11.5" cy="-5" r="4.5" fill="#7a431c"></circle>
  <ellipse cy="3" rx="14.5" ry="13.5" fill="#a8622c"></ellipse>
  <path d="M-14 -4 A14 14 0 0 1 14 -4 Z" fill="#ff4d3d"></path>
  <rect x="-17" y="-6" width="34" height="4.5" rx="2.2" fill="#d1281c"></rect>
  <path d="M-8 -11 Q-5 -15 0 -15.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.7"></path>
  <circle cx="-6" cy="2" r="2.6" fill=${sd}></circle><circle cx="6" cy="2" r="2.6" fill=${sd}></circle>
  <circle cx="-5.2" cy="1.2" r="0.9" fill="#fff"></circle><circle cx="6.8" cy="1.2" r="0.9" fill="#fff"></circle>
  <ellipse cy="8.5" rx="7.5" ry="5" fill="#f3d3ac"></ellipse>
  <ellipse cy="5.8" rx="3" ry="2.1" fill=${sd}></ellipse>
  <rect x="-2.8" y="9.5" width="5.6" height="4.6" rx="1.2" fill="#fff"></rect>
  <path d="M0 9.5 V14" stroke="#d9c3a5" stroke-width="0.9"></path>`,dd=C`<path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke=${sd} stroke-width="8.5"
    stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke="#ffd83d" stroke-width="4.5" stroke-linecap="round"
    stroke-linejoin="round"></path>`,fd=[``,`#e02f3a`,`#2f7de1`,`#1f9a4d`,`#8a3fd0`,`#e0720a`,`#0b8a92`],pd=[[],[[0,0]],[[-11,-11],[11,11]],[[-12,-12],[0,0],[12,12]],[[-11,-11],[11,-11],[-11,11],[11,11]],[[-12,-12],[12,-12],[0,0],[-12,12],[12,12]],[[-12,-11],[0,-11],[12,-11],[-12,11],[0,11],[12,11]]],md=(e,t)=>C`${(pd[e]??[]).map(([n,r])=>C`<circle cx=${t+n} cy=${r} r="5.4" fill=${fd[e]}></circle>`)}`,hd=([e,t])=>C`<rect x="-49" y="-24" width="98" height="48" rx="9" fill="#fffaf0" stroke="#c9ad78" stroke-width="2"></rect>
    <path d="M0 -17 V17" stroke="#c9ad78" stroke-width="2.4" stroke-linecap="round"></path>
    <circle r="3.2" fill="#c9953a"></circle>${md(e,-24.5)}${md(t,24.5)}`,gd={k:`#2b2140`,w:`#ffffff`,r:`#ef3e36`,o:`#ff9a1f`,y:`#ffd02e`,g:`#3dbb6c`,d:`#1d7a43`,b:`#2f7de1`,c:`#5ecdf2`,p:`#ff86b5`,v:`#8a55dd`,n:`#8f5226`,t:`#f2c791`,s:`#a9b6cf`},D=(e,t)=>({nome:e,linhas:t.trim().split(/\s+/)}),_d=[D(`um coração`,`.rr..rr.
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
     ....tttt....`)],vd=[{nome:`tomate`,forma:C`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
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
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],yd=C`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,bd=C`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`;function xd(e){if(e.forca===`sacola`)return bd;let t=vd[e.tipo]?.forma??C``;return e.forca===`caixote`?C`${yd}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}var Sd=2.4,Cd={x:50,y:50,raio:47},wd={x:89.5,y:52},Td={x:93.6,y:146},Ed=46,ef={y:140,comprimento:15.6,raio:1.9},tf=.5,nf=-.52,rf=.014,af=[[32,50],[58,50],[45,71]],of=6.5,sf=[[34,28],[46,28],[58,28]],cf=[69,78,87],lf=[10,50],uf={x:80.5,y:64,meia:6},df=([e,t])=>[92-e,t],ff=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],pf=[...ff,...ff.map(e=>({...e,de:df(e.de),ate:df(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[wd.x,wd.y],ate:[wd.x,170],raio:.5},{de:[wd.x,wd.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],mf={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},hf={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},gf=2,_f=13e-5,vf=.27,yf=.45,bf=.3,xf=.15,Sf=.14,Cf=.025,wf=900,Tf=.18,Ef=9e3,ep=12e3,tp=800,np=700,rp=5,ip=2500,ap=()=>({angulo:tf,giro:0,apertada:!1}),op=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:mf[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:ap(),direita:ap()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),sp=e=>e.restam<=0,cp=e=>{let t=mf[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},lp=e=>e.puxada===null?0:Math.min(1,e.puxada/wf);function up(e,t){let{angulo:n}=e.palhetas[t],r=26.8,i=[r,ef.y],a=[r+ef.comprimento*Math.cos(n),ef.y+ef.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:i,ponta:a}:{eixo:df(i),ponta:df(a)}}function dp(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||sp(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}var fp=(e,t)=>{e.bolas.push({...Td,vx:0,vy:-t,quieta:0,noCatavento:!1})};function pp(e){return!e.pronta||e.puxada===null||sp(e)?!1:(fp(e,Tf+.04500000000000001*lp(e)),e.pronta=!1,e.puxada=null,e.salva=Ef,!0)}var mp=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function hp(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function gp(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=Sd+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function _p(e,t,n){if(t.y<Cd.y){let e=Cd.x-t.x,n=Cd.y-t.y,r=Math.hypot(e,n),i=r-(Cd.raio-Sd);i>0&&hp(t,e/r,n/r,i,yf);return}if(t.x>94.6&&hp(t,-1,0,t.x-94.6,yf),t.x>=5.4)return;let r=hp(t,1,0,5.4-t.x,yf),i=cf.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<Cf||(mp(e,hf.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function vp(e,t){for(let n of pf){let r=gp(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=hp(t,r.nx,r.ny,r.fundo,yf);!n.elastico||i<Cf||(t.vx+=r.nx*Sf,t.vy+=r.ny*Sf,e.elasticos[t.x<Ed?`esquerda`:`direita`]=180,mp(e,hf.elastico))}for(let[n,[r,i]]of af.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;hp(t,s,c,o,0),t.vx+=s*xf,t.vy+=c*xf,e.palhacos[n]=180,mp(e,hf.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=up(e,n),a=gp(t,r,i,ef.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);hp(t,a.nx,a.ny,a.fundo,bf,-o*(a.y-r[1]),o*(a.x-r[0]))}}function yp(e,t,n){for(let[r,[i,a]]of sf.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,mp(e,hf.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<rp&&(e.vezes+=1,n.push(`vezes`)),e.vezes===rp&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-lf[0])<7&&Math.abs(t.y-lf[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-uf.x)<uf.meia&&t.y>uf.y+1&&t.y<uf.y+9)||e.naCartola>0?!1:(e.naCartola=tp,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=np,e.salva=ep,mp(e,hf.festa),n.push(`festa`)):(mp(e,hf.cartola),n.push(`cartola`)),!0)}function bp(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!sp(e)?nf:tf,r=Math.min(rf*gf,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/gf}}function xp(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.x-t.x,a=n.y-t.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=Sd-o/2;n.x+=s*l,n.y+=c*l,t.x-=s*l,t.y-=c*l;let u=(n.vx-t.vx)*s+(n.vy-t.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,t.vx+=u*s,t.vy+=u*c)}}}function Sp(e,t,n){t.vy+=_f*gf;let r=Math.hypot(t.vx,t.vy);r>vf&&(t.vx*=vf/r,t.vy*=vf/r),t.x+=t.vx*gf,t.y+=t.vy*gf;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+gf:0,t.quieta<ip||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function Cp(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,np),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!sp(e),t.push(`perdeu`))}function wp(e,t,n){if(e.puxada!==null&&(e.puxada+=gf),bp(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-gf)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-gf),e.elasticos.direita=Math.max(0,e.elasticos.direita-gf),e.pronta||(e.salva=Math.max(0,e.salva-gf)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*gf,e.embalo*=1-.0022*gf,Math.floor(e.catavento/Math.PI)!==t&&mp(e,hf.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-gf),e.naCartola===0&&e.bolas.push({x:uf.x-1,y:uf.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=gf,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=np,fp(e,Tf+.04500000000000001*t())));for(let n of e.bolas)Sp(e,n,t);xp(e.bolas);for(let t of e.bolas)vp(e,t),_p(e,t,n),t.x>wd.x&&t.y>Td.y&&t.vy>0&&(t.y=Td.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!yp(e,t,n)),Cp(e,n)}function Tp(e,t,n){let r=[];for(e.sobra+=t*mf[e.ritmo].pressa;e.sobra>=gf&&!sp(e);)e.sobra-=gf,wp(e,n,r);return r}var Ep=`#231a33`,em=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],tm=(e,t)=>C`
  <g fill=${em[e%em.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?C`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${Ep} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:C`${[-17,17].map(e=>C`<circle cx=${e} cy="-8" r="7" fill=${Ep}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,nm=C`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>C`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,rm=C`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${Ep}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${Ep}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,im=e=>C`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?rm:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,am=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,om=C`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>C`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return C`<circle cx=${Cd.x+47.7*Math.cos(t)} cy=${Cd.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${am} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,sm=e=>C`<circle r="50" fill=${e}></circle>`,cm=C`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,lm=e=>C`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${e}></path>`,um=(e,t)=>Array.from({length:e},(n,r)=>C`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),dm=[{nome:`jabuticaba`,forma:C`${sm(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${cm}`},{nome:`acerola`,forma:C`${sm(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${cm}`},{nome:`limão`,forma:C`${sm(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${um(8,C`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:C`${sm(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${um(7,C`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:C`${sm(`#f5821f`)}
      ${um(9,C`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${um(5,C`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${lm(`#3f8a34`)}${cm}`},{nome:`goiaba`,forma:C`${sm(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${um(9,C`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${um(4,C`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:C`${sm(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${um(8,C`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${um(11,C`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${um(6,C`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:C`${sm(`#6b4326`)}
      ${um(16,C`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:C`${sm(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${cm}`},{nome:`melancia`,forma:C`${sm(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${um(10,C`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${um(5,C`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],fm=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${dm[e]?.forma}</svg>`;function O(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function k(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function A(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var j=e=>O(e)??{};function pm(e,t,n){let r=j(e),i=r[t];return i!==void 0&&i<=n?!1:(k(e,{...r,[t]:n}),!0)}function mm(e,t,n){let r=j(e);return n<=(r[t]??0)?!1:(k(e,{...r,[t]:n}),!0)}var M=(e,t)=>Math.floor(t()*e);function hm(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=M(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var N=(e,t,n)=>`${e} ${e===1?t:n}`,gm={facil:{largura:5,altura:6,suposicoes:4},medio:{largura:6,altura:8,suposicoes:40},dificil:{largura:7,altura:10,suposicoes:200}},_m=[1,2,4,8],vm=e=>e<<1&15|e>>3,ym=e=>vm(vm(e));function bm(e,t){let n=e;for(let e=0;e<t%4;e+=1)n=vm(n);return n}function xm(e,t){return Array.from({length:e*t},(n,r)=>{let i=r%e,a=Math.floor(r/e),o=[];return a>0&&o.push([1,r-e]),i<e-1&&o.push([2,r+1]),a<t-1&&o.push([4,r+e]),i>0&&o.push([8,r-1]),o})}var Sm={facil:xm(gm.facil.largura,gm.facil.altura),medio:xm(gm.medio.largura,gm.medio.altura),dificil:xm(gm.dificil.largura,gm.dificil.altura)},Cm=e=>_m.filter(t=>(e&t)!==0).length;function wm(e,t){let n=t.length,r=Array.from({length:n},(e,t)=>t),i=new Uint8Array(n).fill(1);for(;r.length>0;){let n=r.pop();i[n]=0;let a=15,o=0;for(let e of t[n])a&=e,o|=e;for(let[s,c]of e[n]){let e=ym(s),n=(a&s)!==0;if(!n&&(o&s)!==0)continue;let l=t[c],u=l.filter(t=>(t&e)!==0===n);if(u.length!==l.length){if(u.length===0)return!1;t[c]=u,i[c]===0&&(i[c]=1,r.push(c))}}}return Tm(e,t)}function Tm(e,t){let n=t.length,r=t.map(e=>e.reduce((e,t)=>e&t,15)),i=t.map(e=>e.reduce((e,t)=>e|t,0)),a=new Uint8Array(n);a[0]=1;let o=[0];for(let t=0;t<o.length;t+=1){let n=o[t];for(let[t,r]of e[n])a[r]!==1&&(i[n]&t)!==0&&(a[r]=1,o.push(r))}if(o.length<n)return!1;let s=Array.from({length:n},(e,t)=>t),c=e=>{let t=e;for(;s[t]!==t;)t=s[t];return t};for(let t=0;t<n;t+=1)for(let[n,i]of e[t]){if(i<t||(r[t]&n)===0)continue;let[e,a]=[c(t),c(i)];if(e===a)return!1;s[e]=a}return!0}function Em(e,t,n){let r=Sm[e],i=t.map((e,t)=>function(e,t,n){let r=e[n].reduce((e,[t])=>e|t,0);return[...new Set([0,1,2,3].map(e=>bm(t,e)))].filter(e=>(e&~r)===0)}(r,e,t)),a=[],o=new Uint8Array(t.length),s=()=>{i.forEach((e,t)=>{e.length>1||o[t]===1||(o[t]=1,a.push(t))})};if(!wm(r,i))return null;s();let c=0;for(;a.length<t.length;){let e=!1;for(let n=0;n<t.length&&!e;n+=1){let t=i[n];if(!(t.length<2))for(let a of t){let o=[...i];if(o[n]=[a],!wm(r,o)){i[n]=t.filter(e=>e!==a),e=!0;break}}}if(c+=1,!e||c>n||!wm(r,i))return null;s()}return a}function eh(e,t,n){let r=e.map(()=>0),i=new Set([t]);for(;i.size<e.length;){let a=[...i].filter(t=>Cm(r[t])<3&&e[t].some(([,e])=>!i.has(e)));if(a.length===0)return eh(e,t,n);let o=a[M(a.length,n)],s=e[o].filter(([,e])=>!i.has(e)),[c,l]=s[M(s.length,n)];r[o]=r[o]|c,r[l]=ym(c),i.add(l)}return r}function th(e,t){let{largura:n,altura:r,suposicoes:i}=gm[e],a=Sm[e],o=Math.floor(r/2)*n+Math.floor(n/2);for(;;){let n=eh(a,o,t),r=Em(e,n,i);if(r===null)continue;let s={nivel:e,fonte:o,canos:n,giros:n.map(()=>M(4,t)),presos:[],ordem:r,historico:[],segundos:0,dicas:0};if(!ih(s))return s}}var nh=(e,t)=>bm(e.canos[t],e.giros[t]);function rh(e){let t=Sm[e.nivel],n=new Map([[e.fonte,0]]);for(let[r,i]of n){let a=nh(e,r);for(let[o,s]of t[r])n.has(s)||(a&o)===0||(nh(e,s)&ym(o))===0||n.set(s,i+1)}return n}var ih=e=>rh(e).size===e.canos.length,ah=(e,t)=>t!==e.fonte&&Cm(e.canos[t])===1;function oh(e,t){return e.canos[t]===void 0||e.presos.includes(t)?!1:(e.giros[t]=e.giros[t]+1,e.historico.push(t),!0)}function sh(e){let t=e.ordem.find(t=>nh(e,t)!==e.canos[t]);if(t===void 0)return null;for(;nh(e,t)!==e.canos[t];)e.giros[t]=e.giros[t]+1;return e.presos.includes(t)||e.presos.push(t),e.historico=e.historico.filter(e=>e!==t),e.dicas+=1,t}var ch={1:`V-20`,2:`H20`,4:`V20`,8:`H-20`};function lh(e){let t=_m.filter(t=>(e&t)!==0).map(e=>`M0 0 ${ch[e]}`).join(` `);return C`<path class="jd__barro" d=${t}></path><path class="jd__agua" d=${t}></path>
    <path class="jd__brilho" d=${t}></path>`}var uh=C`<circle cy="2" r="17" fill="#8a4a14"></circle><circle r="17" fill="#f0a850"></circle>
  <circle r="13" fill="#1f86cf"></circle><circle r="13" fill="#5cc8ff" cy="-1"></circle>
  <path d="M0 2 C-3 -6 -9 -9 -11 -4 M0 2 C3 -6 9 -9 11 -4 M0 2 V-11" stroke="#fff" stroke-width="2.8" fill="none"
    stroke-linecap="round"></path>
  <circle cy="3" r="4.2" fill="#fff"></circle><circle cx="-7" cy="5" r="1.5" fill="#fff"></circle>
  <circle cx="7" cy="5" r="1.5" fill="#fff"></circle>`,dh=(e,t,n,r,i)=>C`${Array.from({length:e},(a,o)=>C`<ellipse cy=${-t} rx=${n} ry=${r} fill=${i} transform=${`rotate(${o*360/e})`}></ellipse>`)}`,fh=C`${dh(9,9,3.6,6.6,`#fff`)}<circle r="5.4" fill="#ffc21c"></circle>
  <circle cx="-1.4" cy="-1.6" r="1.6" fill="#ffe27a"></circle>`,ph=C`${dh(12,9.6,3,6.4,`#ffb81c`)}${dh(6,7.6,2.8,5.4,`#ffd83d`)}
  <circle r="6.2" fill="#7a3e12"></circle><circle cx="-1.6" cy="-1.8" r="1.8" fill="#a8622a"></circle>`,mh=[fh,C`${dh(6,7.4,6,6.6,`#ff5d8f`)}${dh(5,4,4.6,4.6,`#ff8fb3`)}
  <circle r="3.4" fill="#ffd83d"></circle>`,ph,C`${dh(5,8,5.6,7.2,`#8f5cf0`)}${dh(5,4,2.4,4,`#c9adff`)}
  <circle r="3.6" fill="#ffd83d"></circle>`,C`${dh(4,6.6,8,7.6,`#f5433f`)}${dh(4,4,3,4,`#b3201f`)}
  <circle r="3.6" fill="#231a33"></circle><circle cx="-1" cy="-1.2" r="1.1" fill="#fff"></circle>`],hh=[`#fff`,`#ff5d8f`,`#ffb81c`,`#8f5cf0`,`#f5433f`],gh=e=>(e*7+3)%mh.length,_h=e=>mh[gh(e)],vh=e=>C`<circle r="9" fill="#2a7d2f"></circle>
    <path d="M0 -8 C6 -4 6 4 0 7 C-6 4 -6 -4 0 -8 Z" fill=${hh[gh(e)]}></path>
    <path d="M-7 1 C-5 8 5 8 7 1 C4 4 2 3 0 0 C-2 3 -4 4 -7 1 Z" fill="#57c04f"></path>`,yh=[0,90,180,270],bh=(e,t,n)=>C`<rect x="-48" y="-48" width="96" height="96" rx="15" fill=${t}></rect>
    <rect x="-48" y="-48" width="96" height="88" rx="15" fill=${e}></rect>
    <g transform="translate(0 -4)">${n}</g>
    <path d="M-34 -39 H14" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.55"></path>`,xh=[bh(`#2f7de1`,`#1c549f`,C`${yh.map(e=>C`<g transform=${`rotate(${e})`}>
        <path d="M-36 -36 H-6 A30 30 0 0 1 -36 -6 Z" fill="#fff"></path>
        <path d="M-36 -36 H-22 A14 14 0 0 1 -36 -22 Z" fill="#ffd83d"></path></g>`)}<circle r="7" fill="#fff"></circle>`),bh(`#ffc62b`,`#c98a00`,C`<path d="M0 -36 L36 0 L0 36 L-36 0 Z" fill="#fff"></path>
      <path d="M0 -20 L20 0 L0 20 L-20 0 Z" fill="#f2672e"></path>`),bh(`#ff6554`,`#bf3426`,C`${yh.map(e=>C`<path d="M0 -4 C-20 -14 -16 -36 0 -36 C16 -36 20 -14 0 -4 Z" fill="#fff"
          transform=${`rotate(${e})`}></path>`)}<circle r="9" fill="#ffd83d"></circle>`),bh(`#35b36a`,`#1d7a43`,C`${yh.map(e=>C`<path d="M-4 -4 C-28 -6 -36 -20 -34 -34 C-20 -36 -6 -28 -4 -4 Z" fill="#e4ffd9"
          transform=${`rotate(${e})`}></path>`)}`),bh(`#8a55dd`,`#5b2fa3`,C`<circle r="29" fill="none" stroke="#fff" stroke-width="9"></circle>
      <circle r="11" fill="#7fe3f5"></circle>`),bh(`#25bcc4`,`#127d84`,C`<path d="M0 -38 L9 -9 L38 0 L9 9 L0 38 L-9 9 L-38 0 L-9 -9 Z" fill="#fff"></path>
      <circle r="6" fill="#ff6554"></circle>`)],Sh=`#231a33`,Ch=C`${[-1,1].map(e=>C`<g transform=${`scale(${e} 1)`}>
    <path d="M-20 -26 C-48 -40 -54 -8 -44 10 C-38 22 -24 18 -20 6 Z" fill="#6f8fd0"></path>
    <path d="M-24 -18 C-42 -26 -45 -6 -38 5 C-34 12 -26 9 -24 2 Z" fill="#ffb3cd"></path>
  </g>`)}
  <path d="M-27 -8 C-27 -40 27 -40 27 -8 C27 12 14 20 0 20 C-14 20 -27 12 -27 -8 Z" fill="#8fadea"></path>
  <path d="M0 8 C-1 26 -4 38 8 40 C16 41 19 35 17 30" fill="none" stroke="#8fadea" stroke-width="14"
    stroke-linecap="round"></path>
  <path d="M-6 22 H5 M-6 30 H5" stroke="#6f8fd0" stroke-width="2.4" stroke-linecap="round"></path>
  <path d="M-12 15 C-15 22 -20 25 -25 24 C-23 19 -21 16 -20 11 Z M12 15 C15 22 20 25 25 24 C23 19 21 16 20 11 Z"
    fill="#fff"></path>
  <circle cx="-12" cy="-7" r="5" fill=${Sh}></circle><circle cx="12" cy="-7" r="5" fill=${Sh}></circle>
  <circle cx="-10.3" cy="-8.8" r="1.8" fill="#fff"></circle><circle cx="13.7" cy="-8.8" r="1.8" fill="#fff"></circle>
  <circle cx="-19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <circle cx="19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <path d="M-7 -29 Q0 -40 7 -29" stroke="#6f8fd0" stroke-width="3.5" fill="none" stroke-linecap="round"></path>`,wh=[[`#ef3e36`,`#a51f1a`],[`#ffd02e`,`#c58f00`],[`#3dbb6c`,`#1d7a43`],[`#4aa8f5`,`#1f64ac`],[`#ff8fc0`,`#c04a83`],[`#fff3dc`,`#cdb58a`]],Th=e=>{let[t,n]=wh[e%wh.length];return C`<ellipse cy="0.8" rx="5" ry="4.4" fill=${n}></ellipse>
    <ellipse rx="4.8" ry="4" fill=${t}></ellipse>
    <ellipse cx="-1.6" cy="-1.5" rx="1.5" ry="0.9" fill="#fff" opacity="0.75"></ellipse>`},Eh=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],eg=(e,t,n,r)=>Array.from({length:28},(i,a)=>{let o=a/28*Math.PI*2;return[e+Math.cos(o)*n,t+Math.sin(o)*r]}),tg=[{nome:`O passeio`,meta:2,saida:[50,124],buraco:[50,32],cerca:Eh(32,14,68,136)},{nome:`O cotovelo`,meta:2,saida:[27,124],buraco:[76,34],cerca:[[11,136],[11,40],[33,18],[89,18],[89,50],[43,50],[43,136]]},{nome:`O canteiro`,meta:2,saida:[50,124],buraco:[50,30],cerca:Eh(18,14,82,136),canteiros:[{x:50,y:76,r:15}]},{nome:`Os cogumelos`,meta:3,saida:[50,126],buraco:[50,28],cerca:Eh(14,12,86,138),cogumelos:[[32,52],[68,52],[50,72],[28,88],[72,88]]},{nome:`O tanque de areia`,meta:3,saida:[68,124],buraco:[32,28],cerca:Eh(16,12,84,138),areia:[{x:38,y:80,rx:21,ry:15},{x:66,y:40,rx:14,ry:12}]},{nome:`O ziguezague`,meta:3,saida:[28,124],buraco:[74,26],cerca:Eh(12,12,88,138),blocos:[Eh(12,92,60,97),Eh(40,48,88,53)]}],ng=[{nome:`A poça`,meta:2,saida:[50,126],buraco:[50,28],cerca:Eh(14,12,86,138),agua:[{x:50,y:78,rx:20,ry:17}]},{nome:`A ponte`,meta:2,saida:[32,126],buraco:[66,28],cerca:Eh(14,12,86,138),agua:[{x:27,y:74,rx:13,ry:14,reta:!0},{x:73,y:74,rx:13,ry:14,reta:!0}]},{nome:`O caranguejo`,meta:2,saida:[50,126],buraco:[50,28],cerca:Eh(26,12,74,138),moveis:[{tipo:`caranguejo`,de:[35,86],ate:[65,86],volta:3600},{tipo:`caranguejo`,de:[65,56],ate:[35,56],volta:2800}]},{nome:`A enseada`,meta:3,saida:[25,126],buraco:[76,122],cerca:[[12,138],[12,34],[32,14],[68,14],[88,34],[88,138],[62,138],[62,46],[38,46],[38,138]],areia:[{x:81,y:84,rx:7,ry:13}]},{nome:`O canal`,meta:3,saida:[28,126],buraco:[72,28],cerca:Eh(12,12,88,138),agua:[{x:30,y:52,rx:18,ry:12,reta:!0},{x:70,y:98,rx:18,ry:12,reta:!0}],areia:[{x:50,y:75,rx:12,ry:7}]},{nome:`O farol`,meta:3,saida:[50,126],buraco:[50,26],cerca:eg(50,75,40,64),canteiros:[{x:50,y:58,r:9}],agua:[{x:22,y:74,rx:9,ry:16},{x:78,y:74,rx:9,ry:16}],moveis:[{tipo:`caranguejo`,de:[38,90],ate:[62,90],volta:3e3}]}],rg=[{nome:`O catavento`,meta:2,saida:[50,126],buraco:[50,28],cerca:[[30,138],[30,104],[22,76],[30,48],[30,12],[70,12],[70,48],[78,76],[70,104],[70,138]],moveis:[{tipo:`catavento`,x:50,y:76,r:18,volta:5200}]},{nome:`A toca`,meta:2,saida:[28,124],buraco:[70,26],cerca:Eh(12,12,88,138),blocos:[Eh(12,73,88,78)],tocas:[{entra:[70,94],sai:[28,58],rumo:-52}],cogumelos:[[48,108]]},{nome:`A ladeira`,meta:2,saida:[50,128],buraco:[50,28],cerca:Eh(24,12,76,140),ladeiras:[{x:50,y:78,rx:26,ry:22,reta:!0,fx:0,fy:46}]},{nome:`O atalho`,meta:3,saida:[26,126],buraco:[26,28],cerca:Eh(12,12,88,138),blocos:[Eh(12,94,64,99),Eh(36,52,88,57)],tocas:[{entra:[78,127],sai:[76,32],rumo:168}],cogumelos:[[54,122]],areia:[{x:24,y:74,rx:10,ry:12}]},{nome:`As duas ladeiras`,meta:3,saida:[26,126],buraco:[74,28],cerca:Eh(12,12,88,138),blocos:[Eh(47,44,53,138)],ladeiras:[{x:29.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40},{x:70.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40}],cogumelos:[[50,28]]},{nome:`O carrossel`,meta:3,saida:[38,126],buraco:[50,74],cerca:eg(50,75,42,66),canteiros:[{x:50,y:34,r:8},{x:26,y:60,r:6},{x:74,y:60,r:6}],moveis:[{tipo:`catavento`,x:50,y:104,r:15,volta:-4600}],areia:[{x:50,y:56,rx:11,ry:6}]}],ig={jardim:{nome:`Jardim`,buracos:tg},praia:{nome:`Praia`,buracos:ng},parque:{nome:`Parque`,buracos:rg}},ag=2.2,og=3.7,sg=1.5,cg=1.2,lg=4,ug=lg/1e3,dg=14,fg=[14,.9],pg=[70,4],mg=85,hg={a:1.6,v:45,puxa:90},gg=.76,_g=1.2,vg=[55,150],yg=25e3,bg=e=>ig[e.campo].buracos,xg=e=>bg(e)[e.qual],Sg=e=>({x:e.saida[0],y:e.saida[1],vx:0,vy:0}),Cg=e=>e.bola.vx!==0||e.bola.vy!==0,wg=e=>e.qual===bg(e).length-1,Tg=e=>e.feito!==null&&wg(e),Eg=e=>e.tacadas.reduce((e,t)=>e+t,0),e_=e=>ig[e].buracos.reduce((e,t)=>e+t.meta,0);function t_(e){return e.feito===null||wg(e)?!1:(e.qual+=1,e.tacadas.push(0),e.feito=null,e.bola=Sg(xg(e)),e.de=xg(e).saida,e.rola=0,!0)}var n_=(e,t,n)=>{let[r,i]=[(t-e.x)/e.rx,(n-e.y)/e.ry];return e.reta?Math.abs(r)<=1&&Math.abs(i)<=1:r*r+i*i<=1},r_=new WeakMap;function i_(e){let t=r_.get(e);return t===void 0&&(t=[e.cerca,...e.blocos??[]].flatMap(e=>e.map((t,n)=>[t,e[(n+1)%e.length]])),r_.set(e,t)),t}function a_(e,t,[n,r],[i,a]){let[o,s]=[i-n,a-r],c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s)));return[n+o*c,r+s*c]}function o_(e,t,n,r,i,a=0,o=0){let[s,c]=[e.x-t,e.y-n],l=Math.hypot(s,c);if(l>=r||l===0)return!1;let[u,d]=[s/l,c/l];e.x=t+u*r,e.y=n+d*r;let f=(e.vx-a)*u+(e.vy-o)*d;return f<0&&(e.vx-=(1+i)*f*u,e.vy-=(1+i)*f*d),!0}function s_(e,t){let n=(t+(e.atraso??0))/e.volta*Math.PI*2,r=(1-Math.cos(n))/2,i=Math.sin(n)/2*(Math.PI*2e3/e.volta),[a,o]=[e.ate[0]-e.de[0],e.ate[1]-e.de[1]];return[e.de[0]+a*r,e.de[1]+o*r,a*i,o*i]}var c_=(e,t)=>t/e.volta*Math.PI*2;function l_(e,t,n){if(t.tipo===`caranguejo`){let[r,i,a,o]=s_(t,n);o_(e,r,i,6.8,gg,a,o);return}if(Math.hypot(e.x-t.x,e.y-t.y)>t.r+2.2+1.2)return;let r=Math.PI*2e3/t.volta;for(let i of[0,1]){let a=c_(t,n)+i*Math.PI/2,[o,s]=[Math.cos(a)*t.r,Math.sin(a)*t.r],[c,l]=a_(e.x,e.y,[t.x-o,t.y-s],[t.x+o,t.y+s]);o_(e,c,l,3.4000000000000004,gg,-(l-t.y)*r,(c-t.x)*r)}}var u_=(e,t,n)=>e.ladeiras?.find(e=>n_(e,t,n));function d_(e,t,n){for(let r of t.moveis??[])l_(e,r,n);if(e.vx===0&&e.vy===0)return null;let r=u_(t,e.x,e.y);r!==void 0&&(e.vx+=r.fx*ug,e.vy+=r.fy*ug);let[i,a]=[t.buraco[0]-e.x,t.buraco[1]-e.y],o=Math.hypot(i,a),s=Math.hypot(e.vx,e.vy);if(o<3.7&&s<mg)return`caiu`;o<3.7+hg.a&&s<hg.v&&(e.vx+=i/o*hg.puxa*ug,e.vy+=a/o*hg.puxa*ug);let[c,l]=t.areia?.some(t=>n_(t,e.x,e.y))?pg:fg,u=Math.hypot(e.vx,e.vy),d=Math.max(0,u-(c+l*u)*ug)/u;e.vx*=d,e.vy*=d,e.x+=e.vx*ug,e.y+=e.vy*ug;let f=null;for(let[n,r]of t.cogumelos??[]){if(!o_(e,n,r,7.2,_g))continue;f=`cogumelo`;let t=Math.hypot(e.vx,e.vy);if(t===0)continue;let i=Math.min(vg[1],Math.max(vg[0],t))/t;e.vx*=i,e.vy*=i}for(let n=0;n<2;n+=1){for(let n of t.canteiros??[])o_(e,n.x,n.y,ag+n.r,gg);for(let[n,r]of i_(t)){let[t,i]=a_(e.x,e.y,n,r);o_(e,t,i,3.7,gg)}}if(t.agua?.some(t=>n_(t,e.x,e.y)))return`agua`;for(let{entra:n,sai:r,rumo:i}of t.tocas??[]){if(Math.hypot(e.x-n[0],e.y-n[1])>4)continue;let t=i*Math.PI/180,a=Math.min(vg[1],Math.max(vg[0],Math.hypot(e.vx,e.vy)));return Object.assign(e,{x:r[0],y:r[1],vx:Math.cos(t)*a,vy:Math.sin(t)*a}),`toca`}return f}function f_(e,t){let n=dg+161*Math.min(1,Math.max(0,t))**1.35;return[Math.cos(e)*n,Math.sin(e)*n]}function p_(e,t,n){return Cg(e)||e.feito!==null?!1:(e.tacadas[e.qual]=(e.tacadas[e.qual]??0)+1,e.de=[e.bola.x,e.bola.y],[e.bola.vx,e.bola.vy]=f_(t,n),e.rola=0,!0)}function m_(e,t,n,r){let i=xg(e),[a,o]=f_(t,n),s={x:e.bola.x,y:e.bola.y,vx:a,vy:o},c={...i,moveis:[]},l=[],u=0;for(let e=0;u<r&&e<1500;e+=1){let[e,t]=[s.x,s.y];if(d_(s,c,0)!==null||s.vx===0&&s.vy===0)break;(u+=Math.hypot(s.x-e,s.y-t))>=(l.length+1)*5&&l.push([s.x,s.y])}return l}var h_=(e,t,n)=>{e.bola={x:t,y:n,vx:0,vy:0},e.rola=0};function g_(e,t){let n=e.tacadas[e.qual]??0;if(t===`caiu`)return h_(e,...xg(e).buraco),e.feito=`caiu`,[`caiu`];if(t===`agua`)e.tacadas[e.qual]=Math.min(10,n+1),h_(e,...e.de);else if(Cg(e)&&e.rola<yg)return t===null?[]:[t];else h_(e,e.bola.x,e.bola.y);let r=[t===`agua`?`agua`:`parou`];return(e.tacadas[e.qual]??0)>=10&&(e.feito=`teto`,r.push(`teto`)),r}function __(e,t){let n=[];for(e.sobra+=t;e.sobra>=lg;){if(e.sobra-=lg,e.tempo+=lg,e.feito!==null)continue;let t=Cg(e),r=d_(e.bola,xg(e),e.tempo);(t||Cg(e))&&(e.rola+=lg,n.push(...g_(e,r)))}return n}var v_=e=>e.feito===null&&(Cg(e)||(xg(e).moveis??[]).length>0),y_=`#231a33`,b_={jardim:{fora:`#2f9150`,cerca:`#b5642a`,brilho:`#e79a55`,sombra:`#1f6b39`,grama:`#86dd5c`,listra:`#77d04f`},praia:{fora:`#ffd98a`,cerca:`#2273d1`,brilho:`#8ec5ff`,sombra:`#e0ae52`,grama:`#6fdc9a`,listra:`#5fd08c`},parque:{fora:`#6b46c4`,cerca:`#ff4f7b`,brilho:`#ffb0c4`,sombra:`#4a2c94`,grama:`#a5e34f`,listra:`#96d642`}},x_=e=>C`${[0,72,144,216,288].map(t=>C`<circle r="1.35" cy="-1.7" transform=${`rotate(${t})`} fill=${e}></circle>`)}<circle r="1.1" fill="#ffd83d"></circle>`,S_={jardim:[x_(`#ff7aa8`),x_(`#ffffff`),x_(`#c79bff`),C`<path d="M-2 1.5 Q-2.4 -1.5 -3 -2.5 M0 1.5 V-3.4 M2 1.5 Q2.4 -1.5 3 -2.5" stroke="#6fd07a"
      stroke-width="0.9" fill="none" stroke-linecap="round"></path>`],praia:[C`<path d="M0 -3.4 L1 -1 L3.5 -1 L1.5 0.6 L2.3 3.2 L0 1.7 L-2.3 3.2 L-1.5 0.6 L-3.5 -1 L-1 -1 Z" fill="#ff7d4d"
      stroke="#ff7d4d" stroke-width="0.8" stroke-linejoin="round"></path>`,C`<path d="M-3 0 A3 3 0 0 1 3 0 L0.8 2.6 H-0.8 Z" fill="#ff9ec0"></path>
      <path d="M0 2 V-2.4 M0 2 L-1.7 -1.6 M0 2 L1.7 -1.6" stroke="#fff" stroke-width="0.5"></path>`,C`<g fill="#e8b04e"><circle r="0.6"></circle><circle cx="2" cy="1" r="0.5"></circle>
      <circle cx="-1.6" cy="1.6" r="0.5"></circle></g>`,C`<circle r="2.8" fill="#fff"></circle><path d="M0 -2.8 A2.8 2.8 0 0 1 2.42 1.4 L0 0 Z" fill="#f5333f"></path>
      <path d="M0 0 L2.42 1.4 A2.8 2.8 0 0 1 -2.42 1.4 Z" fill="#ffd83d"></path>
      <path d="M0 0 L-2.42 1.4 A2.8 2.8 0 0 1 0 -2.8 Z" fill="#3fa9f5"></path>`],parque:[C`<path d="M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z" fill="#ffd83d"></path>`,C`<path d="M0 2.4 Q1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#ff5d8f"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,C`<path d="M0 2.4 Q-1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#3fc1f0"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,C`<g><rect x="-2" y="-1" width="1.6" height="1.6" fill="#7dffb0" transform="rotate(20)"></rect>
      <rect x="1" y="1" width="1.5" height="1.5" fill="#ffb347" transform="rotate(-24)"></rect></g>`]},C_=e=>`M${e.map(([e,t])=>`${e} ${t}`).join(`L`)}Z`;function w_(e,t,n){let r=!1;return e.cerca.forEach(([i,a],o)=>{let[s,c]=e.cerca[(o+1)%e.cerca.length];a>n!=c>n&&t<(s-i)*(n-a)/(c-a)+i&&(r=!r)}),r}var T_=(e,t,n)=>i_(e).every(([[e,r],[i,a]])=>{let[o,s]=[i-e,a-r],c=Math.max(0,Math.min(1,((t-e)*o+(n-r)*s)/(o*o+s*s)));return Math.hypot(t-e-o*c,n-r-s*c)>sg+4}),E_=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)};function e1(e,t){let n=S_[t],r=[];for(let t=0;t<204;t+=1){let i=3+t%12*8.6+(E_(t+1)-.5)*5,a=4+Math.floor(t/12)*8.8+(E_(t+400)-.5)*5;if(E_(t+900)<.3||w_(e,i,a)||!T_(e,i,a))continue;let o=n[Math.floor(E_(t+77)*n.length)];r.push(C`<g transform=${`translate(${i.toFixed(1)} ${a.toFixed(1)}) rotate(${Math.round(E_(t+5)*50-25)})`}>${o}</g>`)}return r}var t1=(e,t,n=0)=>e.reta?C`<rect x=${e.x-e.rx-n} y=${e.y-e.ry-n} width=${(e.rx+n)*2}
        height=${(e.ry+n)*2} rx="2" fill=${t}></rect>`:C`<ellipse cx=${e.x} cy=${e.y} rx=${e.rx+n} ry=${e.ry+n} fill=${t}></ellipse>`;function n1(e,t,n){let r=[],i={...e,rx:e.rx-n,ry:e.ry-n};for(let n=e.y-e.ry;n<=e.y+e.ry;n+=t)for(let a=e.x-e.rx;a<=e.x+e.rx;a+=t){let e=a+(E_(a*7+n)-.5)*t,o=n+(E_(a+n*13)-.5)*t;n_(i,e,o)&&r.push([e,o])}return r}var r1=e=>C`${t1(e,`#e8b95c`,.8)}${t1(e,`#ffe2a0`)}
  ${n1(e,5,1.5).map(([e,t])=>C`<circle cx=${e.toFixed(1)} cy=${t.toFixed(1)} r="0.5" fill="#dba648"></circle>`)}`,i1=e=>C`${t1(e,`#eafaff`,1)}${t1(e,`#36b3f2`)}
  ${n1(e,8,3.5).map(([e,t])=>C`<path class="mg__onda" d=${`M${(e-2).toFixed(1)} ${t.toFixed(1)}q1 -1.3 2 0t2 0`}></path>`)}`;function a1(e){let t=Math.atan2(e.fy,e.fx)*180/Math.PI,n=[];for(let r=e.y-e.ry+7;r<=e.y+e.ry-4;r+=10)for(let i=e.x-e.rx+8;i<=e.x+e.rx-6;i+=9.5)n.push(C`<path class="mg__seta" transform=${`translate(${i} ${r}) rotate(${t})`} d="M-1.4 -2.4 L1.4 0 L-1.4 2.4"></path>`);return C`${t1(e,`#ffffff66`)}${n}`}function o1(e,t){if(e===`praia`)return C`<circle r=${t} fill="#f5333f"></circle><circle r=${t*.76} fill="#fff"></circle>
      <circle r=${t*.52} fill="#f5333f"></circle><circle r=${t*.3} fill="#ffe14d"></circle>
      <path d=${`M0 0 L${t*2.2} ${-t*.7} A${t*2.3} ${t*2.3} 0 0 1 ${t*2.2} ${t*.7} Z`} class="mg__facho"></path>`;if(e===`parque`)return C`${Array.from({length:8},(e,n)=>{let[r,i]=[n*Math.PI/4,(n+1)*Math.PI/4];return C`<path d=${`M0 0 L${Math.cos(r)*t} ${Math.sin(r)*t} A${t} ${t} 0 0 1 ${Math.cos(i)*t} ${Math.sin(i)*t} Z`}
        fill=${n%2==0?`#ff5d8f`:`#fff`}></path>`})}<circle r=${t*.24} fill="#ffd83d"></circle>`;let n=t>10?9:5;return C`<circle r=${t} fill="#b5642a"></circle><circle r=${t-1.4} fill="#2f9150"></circle>
    ${Array.from({length:n},(e,r)=>{let i=r/n*Math.PI*2,a=[`#ff7aa8`,`#ffffff`,`#ffb347`][r%3];return C`<g transform=${`translate(${Math.cos(i)*t*.62} ${Math.sin(i)*t*.62})`}>${x_(a)}</g>`})}<g transform="scale(1.3)">${x_(`#c79bff`)}</g>`}var s1=C`<circle r="6" fill="#a5642f"></circle><circle r="4.6" fill="#7c451c"></circle>
  <circle r="3.8" fill="#2a1408"></circle>`,c1=C`<circle r="6" fill="#a5642f"></circle>
  <circle r="4.3" fill="#7a5a86"></circle><ellipse cy="1.7" rx="2.3" ry="1.7" fill="#f7d9e6"></ellipse>
  <circle cx="-1.6" cy="-0.9" r="0.75" fill=${y_}></circle><circle cx="1.6" cy="-0.9" r="0.75" fill=${y_}></circle>
  <ellipse cy="0.9" rx="1" ry="0.75" fill="#ff6f9c"></ellipse>`,l1=C`<circle cy="0.8" r="5" fill="#8f1420"></circle><circle r="5" fill="#f5333f"></circle>
  <g fill="#fff"><circle r="1.5"></circle><circle cx="-2.8" cy="-1.6" r="0.95"></circle><circle cx="2.6" cy="-2.2" r="0.85"></circle>
  <circle cx="2.7" cy="1.9" r="1"></circle><circle cx="-1.9" cy="2.7" r="0.85"></circle></g>`,u1=C`<g stroke="#d5381f" stroke-width="0.9" stroke-linecap="round">
    <path d="M-3 1.6 L-5.4 3 M-3.2 0.4 L-5.8 0.8 M3 1.6 L5.4 3 M3.2 0.4 L5.8 0.8"></path></g>
  <circle cx="-4" cy="-3" r="1.7" fill="#ff6a3d"></circle><circle cx="4" cy="-3" r="1.7" fill="#ff6a3d"></circle>
  <path d="M-4 -3 L-4.6 -5 M4 -3 L4.6 -5" stroke="#ffd9a0" stroke-width="0.8"></path>
  <ellipse cy="0.6" rx="4.3" ry="3.4" fill="#ff6a3d"></ellipse>
  <circle cx="-1.5" cy="-1.5" r="1.25" fill="#fff"></circle><circle cx="1.5" cy="-1.5" r="1.25" fill="#fff"></circle>
  <circle cx="-1.4" cy="-1.7" r="0.6" fill=${y_}></circle><circle cx="1.6" cy="-1.7" r="0.6" fill=${y_}></circle>
  <path d="M-1.4 1.4 Q0 2.6 1.4 1.4" stroke="#8f1420" stroke-width="0.6" fill="none" stroke-linecap="round"></path>`,d1=e=>C`${[`#ff4f7b`,`#ffd83d`,`#3fa9f5`,`#ff9f1c`].map((t,n)=>C`<g transform=${`rotate(${n*90})`}><path d=${`M0 0 L${e*.45} 5 L${e} ${cg} Z`} fill=${t} opacity="0.45"></path>
      <line x2=${e} stroke=${t} stroke-width=${cg*2} stroke-linecap="round"></line></g>`)}<circle r="2.6" fill="#fff"></circle><circle r="1.2" fill="#ff4f7b"></circle>`;function f1(e,t){let n=b_[t],r=C_(e.cerca),i=`mg-listras-${t}`;return C`
    <defs>
      <pattern id=${i} width="100" height="16" patternUnits="userSpaceOnUse">
        <rect width="100" height="16" fill=${n.grama}></rect><rect width="100" height="8" fill=${n.listra}></rect>
      </pattern>
      <clipPath id="mg-gramado"><path d=${r}></path></clipPath>
    </defs>
    <rect width=${100} height=${150} fill=${n.fora}></rect>
    ${e1(e,t)}
    <path d=${r} transform="translate(0 2.4)" fill=${n.sombra} stroke=${n.sombra} stroke-width=${sg*2}
      stroke-linejoin="round"></path>
    <path d=${r} fill=${`url(#${i})`}></path>
    <g clip-path="url(#mg-gramado)">
      ${(e.ladeiras??[]).map(a1)}${(e.areia??[]).map(r1)}${(e.agua??[]).map(i1)}
    </g>
    <circle cx=${e.saida[0]} cy=${e.saida[1]} r="4.4" fill="#fff" opacity="0.45"></circle>
    ${(e.tocas??[]).map(({entra:e,sai:t})=>C`<g transform=${`translate(${e[0]} ${e[1]})`}>${s1}</g>
        <g transform=${`translate(${t[0]} ${t[1]})`}>${c1}</g>`)}
    ${(e.blocos??[]).map(e=>{let t=C_(e);return C`<path d=${t} transform="translate(0 2)" fill="#00000033" stroke="#00000033" stroke-width=${sg*2}
          stroke-linejoin="round"></path>
        <path d=${t} fill=${n.brilho} stroke=${n.cerca} stroke-width=${sg*2} stroke-linejoin="round"></path>`})}
    ${(e.canteiros??[]).map(e=>C`<circle cx=${e.x} cy=${e.y+2} r=${e.r} fill="#00000033"></circle>
        <g transform=${`translate(${e.x} ${e.y})`}>${o1(t,e.r)}</g>`)}
    <path d=${r} fill="none" stroke=${n.cerca} stroke-width=${sg*2} stroke-linejoin="round"></path>
    <path d=${r} fill="none" stroke=${n.brilho} stroke-width="0.9" stroke-linejoin="round" transform="translate(0 -0.5)"></path>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${og+.7} fill="#ffffffaa"></circle>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${og} fill="#1d1430"></circle>`}var p1=C`<path d="M0 0 V-17" stroke="#fff" stroke-width="1.1" stroke-linecap="round"></path>
  <path class="mg__pano" d="M0.4 -17 Q4 -18.6 6.5 -16.4 T12 -15.4 L11.4 -9.6 Q8.4 -9.2 6 -10.6 T0.4 -10.4 Z" fill="#f5333f"></path>`,m1=C`<ellipse cx="0.6" cy="1.3" rx="2.3" ry="1.9" fill="#00000040"></ellipse>
  <circle r="2.2" fill="#fff"></circle><circle r="2" fill="none" stroke="#b9c6e6" stroke-width="0.4"></circle>
  <g fill="#c5d0ea"><circle cx="0.5" cy="0.6" r="0.28"></circle><circle cx="-0.6" cy="0.9" r="0.28"></circle>
  <circle cx="1.1" cy="-0.4" r="0.28"></circle><circle cx="-0.2" cy="-0.3" r="0.28"></circle></g>
  <circle cx="-0.8" cy="-0.9" r="0.55" fill="#fff"></circle>`,h1=e=>{let t=-5-e*13;return C`<rect x=${t-2.6} y="-5" width="3" height="10" rx="1.2" fill="#2d3a66"></rect>
    <rect x=${t-.6} y="-5" width="1" height="10" rx="0.5" fill="#dfe8ff"></rect>
    <path d=${`M${t-1.6} -4 L${t-9} -19`} stroke="#ff9f1c" stroke-width="1.7" stroke-linecap="round"></path>`},g1=[{nome:`copas`,forma:C`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:C`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:C`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:C`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],_1=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],v1={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},y1=e=>{let t=_1[e%13]??``;return`${v1[t]??t} de ${g1[Math.floor(e/13)]?.nome}`},b1=e=>S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${g1[e]?.forma}</svg>`,x1=C`<path d="M0 0 Q-2 -8 2 -15" stroke="#8a5a2c" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M2 -15 Q-7 -20 -11 -13 M2 -15 Q-3 -24 -9 -22 M2 -15 Q8 -24 13 -19 M2 -15 Q11 -17 13 -10" stroke="#1f8f43"
    stroke-width="3.4" fill="none" stroke-linecap="round"></path>
  <circle cx="1" cy="-13" r="1.7" fill="#7a3e12"></circle><circle cx="4.4" cy="-13.6" r="1.7" fill="#7a3e12"></circle>`,S1=C`<rect x="-6" y="-9" width="12" height="9" rx="1" fill="#fff6e0"></rect>
  <path d="M-8.5 -8.5 L0 -16.5 L8.5 -8.5 Z" fill="#e5423a" stroke="#e5423a" stroke-width="1.6" stroke-linejoin="round"></path>
  <rect x="-1.8" y="-6" width="3.8" height="6" rx="0.8" fill="#2b66d9"></rect>`,C1=C`<path d="M-4.4 0 L-3 -13 H3 L4.4 0 Z" fill="#fff"></path>
  <path d="M-3.9 -4.5 L-3.4 -9 H3.4 L3.9 -4.5 Z" fill="#e5423a"></path>
  <rect x="-3.6" y="-16.5" width="7.2" height="4" rx="1" fill="#ffd83d"></rect>
  <path d="M-4.4 -16 L0 -20 L4.4 -16 Z" fill="#e5423a"></path>`,w1=[x1,S1,C`<path d="M0 0 V-13" stroke="#fff" stroke-width="2" stroke-linecap="round"></path>
  <path d="M-10 -9 A10 9 0 0 1 10 -9 Z" fill="#ff5d8f"></path>
  <path d="M-4 -9 A5 9 0 0 1 4 -9 Z" fill="#fff"></path>`,C1],T1=e=>w1[e*7%w1.length],E1=C`<circle r="19.4" fill="#fff" opacity="0.38"></circle>
  <circle cy="2" r="17" fill="#d99f3f"></circle><circle r="17" fill="#ffdf94"></circle>
  <path class="pn__grama" d="M-13 -2 Q-14 -13 -2 -13.4 Q12 -14 13.4 -2 Q14 11 2 13.4 Q-12 13 -13 -2 Z"></path>`,e0=(e,t)=>C`<g transform=${`translate(0 ${t})`}>
    <path d=${`M0 1.6 H${e}`} stroke="#6b3410" stroke-width="7.4"></path>
    <path d=${`M0 0 H${e}`} stroke="#f0a850" stroke-width="6.4"></path>
    <path d=${`M2 0 H${e}`} stroke="#b8702a" stroke-width="6.4" stroke-dasharray="1.1 4.2"></path>
    <path d=${`M0 -3.2 H${e}`} stroke="#ffd08a" stroke-width="1.2"></path>
  </g>`,t0=(e,t)=>e===1?e0(t,0):C`${e0(t,-5)}${e0(t,5)}`,n0=C`<path d="M-6 0 Q0 -5 6 0 Q0 5 -6 0 Z M-5 0 L-10 -3.4 V3.4 Z" fill="#ff9f1c"></path>
  <circle cx="3" cy="-0.8" r="0.9" fill="#231a33"></circle>`,r0=`#231a33`,i0=C`<circle cx="-4.6" cy="-6" r="3.4" fill="#fff"></circle><circle cx="4.6" cy="-6" r="3.4" fill="#fff"></circle>
  <circle cx="-4" cy="-5.6" r="1.8" fill=${r0}></circle><circle cx="4" cy="-5.6" r="1.8" fill=${r0}></circle>
  <circle cx="-3.4" cy="-6.2" r="0.6" fill="#fff"></circle><circle cx="4.6" cy="-6.2" r="0.6" fill="#fff"></circle>`,a0=C`<circle r="16" fill="#a81218"></circle><circle r="16" cy="-1" fill="#f23b3b"></circle>
  <path d="M-14.6 -6.5 A16 16 0 0 1 14.6 -6.5 Q0 2.5 -14.6 -6.5 Z" fill=${r0}></path>
  <path d="M0 -2 V14.6" stroke="#a81218" stroke-width="1.8"></path>
  <circle cx="-7.6" cy="3" r="3" fill=${r0}></circle><circle cx="7.6" cy="3" r="3" fill=${r0}></circle>
  <circle cx="-5" cy="10" r="2.2" fill=${r0}></circle><circle cx="5" cy="10" r="2.2" fill=${r0}></circle>
  ${i0}`,o0=C`<circle r="16" fill="#c77f00"></circle><circle r="16" cy="-1" fill="#ffc81f"></circle>
  <path d="M-15.2 3.4 H15.2 L14.2 7.6 H-14.2 Z M-11.6 11 H11.6 L7.6 14 H-7.6 Z" fill=${r0}></path>
  <ellipse cx="-9" cy="-12" rx="6.4" ry="3.8" fill="#e4f6ff" transform="rotate(32 -9 -12)"></ellipse>
  <ellipse cx="9" cy="-12" rx="6.4" ry="3.8" fill="#e4f6ff" transform="rotate(-32 9 -12)"></ellipse>
  ${i0}
  <path d="M-2.6 -1.2 Q0 1.4 2.6 -1.2" stroke=${r0} stroke-width="1.5" fill="none" stroke-linecap="round"></path>`,s0=e=>e>0?a0:o0,c0={calma:[`Calma`,44,.4],normal:[`Normal`,56,.7],ligeira:[`Ligeira`,68,1]},l0=10,u0=5,d0=4,f0=d0/1e3,p0=.6,m0=4e3,h0=330,g0=96,_0=.45,v0=280,y0=84,b0=112,x0=110,S0=90,C0=4.5,w0=2.5,T0=3.4,E0=8.5,ev=1500,tv=50,nv=70,rv={chamine:{largura:8,altura:9},antena:{largura:2.4,altura:14},pombo:{largura:6,altura:5.5}},iv=(e,t=e.x)=>c0[e.ritmo][1]*(1+p0*(1-Math.exp(-t/m0))),av=e=>e.vidas<=0,ov=e=>Math.floor(e.x/l0),sv=e=>ov(e)+(e.peixes+e.dourados*4)*u0,cv=(e,t,n)=>e+(t-e)*n();function lv(e,t){let n=e.telhados.at(-1),r=iv(e,n.fim),i=c0[e.ritmo][2]*(1-Math.exp(-n.fim/m0)),a=r*cv(.2,.32+.2*i,t),o=n.fim+a,s=Math.min(106,Math.max(74,n.y+cv(-13,15,t))),c=M(2+Math.round(i*2),t),l=[],u=o+r*cv(.75,1.1,t);for(let e=0;e<c;e+=1){let e=t(),n=e<.28?`pombo`:e<.28+.3*i?`antena`:`chamine`;l.push({tipo:n,x:u,usada:!1}),u+=r*cv(1.05,1.5,t)}let d=Math.max(o+r*1.3,u-r*cv(.3,.6,t));e.feitos+=1,e.telhados.push({numero:e.feitos,x:o,fim:d,y:s,coisas:l});let f=(t,n,r=!1)=>{e.noCeu.push({numero:e.feitos*100+e.noCeu.length,x:t,y:n,dourado:r})},p=Math.max(9.5,r*.14),m=(e,t,n,r)=>{for(let i=0;i<r;i+=1){let a=i-(r-1)/2;f(e+a*p,t-n+a*a*(22/(r*r))*2)}};t()<.65&&m((n.fim+o)/2,Math.min(n.y,s),21,5);for(let e of l){let n=rv[e.tipo].altura;e.tipo===`pombo`?t()<.6&&f(e.x+r*.3,s-38,!0):t()<.6&&m(e.x,s,n+13,3)}if(l.length===0){let e=3+M(3,t);for(let t=0;t<e;t+=1)f(o+r*.4+t*p,s-5);t()<.3&&f(o+r*.75,s-44,!0)}}function uv(e,t){for(;e.telhados.at(-1).fim<e.x+220;)lv(e,t);for(;e.telhados[0].fim<e.x-110;)e.telhados.shift();(e.noCeu[0]?.x??e.x)<e.x-110&&(e.noCeu=e.noCeu.filter(t=>t.x>e.x-26))}function dv(e){e.segura=null}function fv(e,t){e.vy=-t,e.chao=!1,e.noAr=S0,e.pedido=0}function pv(e){let t=e.telhados.find(t=>e.x+w0>t.x&&e.x-w0<t.fim);if(t===void 0)return null;let n=t.coisas.find(t=>t.tipo===`chamine`&&Math.abs(t.x-e.x)<rv.chamine.largura/2+w0-1),r=t.y-rv.chamine.altura;return n!==void 0&&e.y<=r+2.5?r:t.y}function mv(e,t){return--e.vidas,e.susto=ev,t===`queda`&&!av(e)&&(e.balao=!0,e.vy=-95,e.gira=null),av(e)?[t,`fim`]:[t]}function hv(e){let t=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);e.vy=e.vy>0||e.y<=51&&function(e){let t=iv(e),n=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);return n!==void 0&&e.x+t*((n.y-e.y)/nv+.35)<n.fim}(e)?nv:e.y>tv?-95:0,e.y+=e.vy*f0,t===void 0||e.vy<=0||e.y<t.y||(e.y=t.y,e.vy=0,e.balao=!1,e.chao=!0,e.cambalhota=!0,e.susto=ev)}function gv(e){let t=[];if(e.pedido>0){if(e.pedido-=d0,e.chao||e.noAr<S0)fv(e,g0),e.cambalhota=!0,t.push(`pulo`);else if(e.cambalhota&&e.pedido>=106){let n=pv(e);(n===null||e.vy<0||n-e.y>7)&&(fv(e,y0),e.cambalhota=!1,e.gira=0,t.push(`cambalhota`))}}let n=e.segura!==null&&e.segura<v0&&e.vy<0,r=e.y;e.vy+=h0*(n?_0:1)*f0,e.y+=e.vy*f0;let i=pv(e);return i!==null&&e.vy>=0&&e.y>=i&&r<=i+C0?(e.y=i,e.vy=0,e.chao=!0,e.noAr=0,e.gira=null,t):(e.chao=!1,e.noAr+=d0,e.y>(i??130)+C0&&t.push(...mv(e,`queda`)),t)}function _v(e){let t=[];for(let n of e.telhados){if(n.x>e.x+110)break;for(let r of n.coisas){let{largura:i,altura:a}=rv[r.tipo];if(r.usada||Math.abs(r.x-e.x)>i/2+T0)continue;let o=n.y-a;if(!(e.y<=o+.01||e.y-E0>n.y)){if(r.tipo===`pombo`){if(r.usada=!0,e.vy<=0)continue;fv(e,b0),e.cambalhota=!0,t.push(`pombo`)}else e.susto<=0&&e.y>o+2.5&&(r.usada=!0,t.push(...mv(e,`susto`)))}}}return t}function vv(e){let t=[],n=e.noCeu.filter(t=>Math.abs(t.x-e.x)<6.8&&t.y>e.y-E0-4&&t.y<e.y+3);if(n.length===0)return t;e.noCeu=e.noCeu.filter(e=>!n.includes(e));for(let r of n)e.peixes+=1,r.dourado&&(e.dourados+=1),t.push(r.dourado?`dourado`:`peixe`),e.peixes%50==0&&e.vidas<7&&(e.vidas+=1,t.push(`vida`));return t}function yv(e,t,n){let r=[];for(e.sobra+=t;e.sobra>=d0&&!av(e);)e.sobra-=d0,e.x+=iv(e)*f0,e.segura!==null&&(e.segura+=d0),e.gira!==null&&(e.gira+=d0),e.susto>0&&(e.susto-=d0),e.balao?hv(e):(r.push(...gv(e)),!e.balao&&!av(e)&&r.push(..._v(e))),av(e)||r.push(...vv(e)),uv(e,n);return r}var bv=`#231a33`,xv=C`<g fill="#fff">${[[9,18,.7],[24,34,.5],[38,12,.6],[52,26,.8],[66,9,.5],[74,38,.6],[97,44,.7],[104,14,.5],[14,52,.5],[46,48,.5]].map(([e,t,n])=>C`<circle cx=${e} cy=${t} r=${n}></circle>`)}</g>`,Sv=(e,t,n,r)=>C`<path transform=${`translate(${e} ${t}) scale(${n})`} fill=${r}
    d="M-12 4 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>`,Cv=[{cores:[`#ff6f61`,`#ffa45e`,`#ffe3a1`],astro:C`<circle cx="80" cy="50" r="15" fill="#ffd34d" opacity="0.4"></circle><circle cx="80" cy="50" r="11" fill="#fff0a8"></circle>
      ${Sv(28,32,1,`#ffd0b0`)}${Sv(92,26,.7,`#ffc09c`)}`},{cores:[`#4d389f`,`#c4569f`,`#ffac84`],astro:C`${Sv(30,40,1.1,`#e08bbd`)}${Sv(86,30,.8,`#a85fb8`)}<g opacity="0.6">${xv}</g>`},{cores:[`#10174a`,`#2a3288`,`#6553b0`],astro:C`${xv}<circle cx="82" cy="28" r="10" fill="#fff6d0"></circle><circle cx="79" cy="25" r="2" fill="#e9dcae"></circle>
      <circle cx="85" cy="31" r="1.5" fill="#e9dcae"></circle>${Sv(30,40,1,`#3f4aa3`)}`},{cores:[`#59a8f5`,`#a9d8ff`,`#fff0c9`],astro:C`${Sv(26,30,1.1,`#ffffff`)}${Sv(84,44,.9,`#ffffff`)}${Sv(66,18,.6,`#eaf7ff`)}`}],wv=3200,Tv=.35,Ev=C`<defs>${Cv.map(({cores:e},t)=>C`<linearGradient id=${`gt-ceu-${t}`} x2="0" y2="1">
    ${e.map((e,t)=>C`<stop offset=${t/2} stop-color=${e}></stop>`)}</linearGradient>`)}</defs>`,ey=Cv.map(({astro:e},t)=>C`<rect width=${110} height=${130} fill=${`url(#gt-ceu-${t})`}></rect>${e}`),ty=180,ny=(e,t)=>{let n=ty/e.length;return`M0 130${e.map((e,r)=>{let[i,a]=[r*n,t-e];return r%3==1?`L${i} ${a}L${i+n/2} ${a-7}L${i+n} ${a}`:`L${i} ${a}H${i+n}`}).join(``)}V130Z`},ry=ny([14,26,18,34,22,12,30,20,38,16,24,28],84),iy=ny([10,22,30,14,26,18,8,28,20],100),ay=(e,t)=>C`${[0,ty].map(n=>C`<path d=${e} transform=${`translate(${n} 0)`} fill=${t}></path>`)}`,oy=[{anda:.1,volta:ty,desenho:ay(ry,`#2c1c5c38`)},{anda:.26,volta:ty,desenho:ay(iy,`#2c1c5c52`)}],sy=[{telha:`#e8463c`,funda:`#a92a2c`,parede:`#ffdca8`,sombra:`#eebf83`},{telha:`#3f7be0`,funda:`#2653a6`,parede:`#fff0d2`,sombra:`#ecd3a4`},{telha:`#26a56c`,funda:`#157348`,parede:`#ffd0dc`,sombra:`#efafc0`},{telha:`#8f57e3`,funda:`#6234ad`,parede:`#d3ecff`,sombra:`#aacfee`}],cy=(e,t,n)=>C`<g transform=${`translate(${e} ${t})`}><rect x="-4" y="-5" width="8" height="10" rx="1.4" fill="#fff"></rect>
    <rect x="-3" y="-4" width="6" height="8" rx="0.7" fill="#ffc93c"></rect><path d="M0 -4 V4 M-3 0 H3" stroke="#fff" stroke-width="0.9"></path>
    ${n?C`<rect x="-4.4" y="4.6" width="8.8" height="2.4" rx="0.8" fill="#b5642a"></rect><g fill="#ff5d8f">
            <circle cx="-2.6" cy="4" r="1.3"></circle><circle cx="0" cy="3.6" r="1.3"></circle><circle cx="2.6" cy="4" r="1.3"></circle></g>`:``}</g>`,ly=C`<rect x="-4" y="-9" width="8" height="10" fill="#c4523a"></rect>
  <path d="M-4 -5.6 H4 M-4 -2.4 H4 M-1 -5.6 V-2.4 M1.8 -8 V-5.6 M1.8 -2.4 V0" stroke="#f09a7c" stroke-width="0.6"></path>
  <rect x="-5" y="-9" width="10" height="2.4" rx="0.8" fill="#7d2b20"></rect>`,uy=C`<g stroke-linecap="round"><path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke=${bv} stroke-width="2.6"></path>
  <path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke="#eef1ff" stroke-width="1.3"></path></g>
  <circle cy="-13.2" r="1.5" fill="#ff3d4f"></circle>`,dy=e=>C`<path d="M-4.4 -3.4 L-7 -1.6 L-3.4 -1.2 Z" fill="#8ea6e8"></path>
  <ellipse cx="-0.6" cy="-2.6" rx="4" ry="2.5" fill="#fff"></ellipse><circle cx="2.6" cy="-4.7" r="1.8" fill="#fff"></circle>
  <path d="M4.1 -5 L6 -4.4 L4.1 -3.9 Z" fill="#ff9f1c"></path><circle cx="3" cy="-5" r="0.45" fill=${bv}></circle>
  <path d=${e?`M-2.6 -3.4 L-5 -9 L1.4 -4 Z`:`M-3.6 -3.4 Q-0.6 -5 1.2 -2.4 Q-1.4 -0.6 -3.6 -3.4 Z`} fill="#8ea6e8"></path>
  ${e?``:C`<path d="M-1 -0.4 V0.4 M0.8 -0.4 V0.4" stroke="#ff9f1c" stroke-width="0.7"></path>`}`;function fy(e){let t=sy[e.numero%sy.length],n=e.fim-e.x,r=Math.max(3,Math.round((n+2)/5)),i=(n+2)/r,a=Math.floor((n-4)/17),o=(n-a*17)/2+8.5;return C`<rect y=${e.y+3} width=${n} height=${130-e.y} fill=${t.parede}></rect>
    <rect y=${e.y+5} width=${n} height="4.5" fill=${t.sombra}></rect>
    ${Array.from({length:a},(t,n)=>[18,36].map((t,r)=>cy(o+n*17,e.y+t,(n+r+e.numero)%3==0)))}
    <rect x="-1" y=${e.y} width=${n+2} height="5" fill=${t.telha}></rect>
    ${Array.from({length:r},(n,r)=>C`<path d=${`M${-1+r*i} ${e.y+4.6} a${i/2} 2.8 0 0 0 ${i} 0 Z`} fill=${r%2==0?t.telha:t.funda}></path>`)}
    <rect x="-1.6" y=${e.y-.6} width=${n+3.2} height="2.2" rx="1.1" fill=${t.funda}></rect>
    ${e.coisas.filter(e=>e.tipo!==`pombo`).map(t=>C`<g transform=${`translate(${t.x-e.x} ${e.y})`}>${t.tipo===`antena`?uy:ly}</g>`)}`}var py=dy(!1),my=dy(!0),hy=(e,t,n)=>C`<path d="M-2.4 0 L-5 -2.2 V2.2 Z" fill=${n}></path><ellipse rx="3.6" ry="2" fill=${e}></ellipse>
    <path d="M-3.2 0.7 Q0 2.6 3.2 0.7 Q0 1.4 -3.2 0.7 Z" fill=${t}></path>
    <circle cx="2" cy="-0.5" r="0.7" fill="#fff"></circle><circle cx="2.15" cy="-0.5" r="0.38" fill=${bv}></circle>
    <path d="M0.4 -1.3 Q-0.3 0 0.4 1.3" stroke="#ffffffb0" stroke-width="0.45" fill="none"></path>`,gy=hy(`#1f9fe8`,`#c9f0ff`,`#1277bd`),_y=C`<g transform="scale(1.45)">${hy(`#ffd02e`,`#fff6c2`,`#f09a00`)}</g>`,vy=`#ff9a1f`,yy=`#d86a08`,by=(e,t)=>(t?[[-4.6,-3,-8,-1.6],[-3.4,-3,-6.4,-.4],[3,-3,6.8,-1.8],[2,-3,5.4,-.4]]:[[-4.6,0],[-3.2,Math.PI],[2.8,Math.PI*.6],[1.6,Math.PI*1.6]].map(([t,n])=>{let r=e+n;return[t,-3,t+Math.cos(r)*2.6,-Math.max(0,Math.sin(r))*1.8]})).map(([e,t,n,r])=>`M${e} ${t}L${n?.toFixed(2)} ${r?.toFixed(2)}`).join(``),xy=`M-6 -5.4 Q-10.5 -5.5 -10 -10.5`,Sy=C`<path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"
    fill=${vy}></path><path d="M3.3 -12 V-13.8 L4.8 -12.6 Z M9.2 -12 V-13.8 L7.8 -12.6 Z" fill="#ffd1dc"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7" fill=${vy}></ellipse>
  <path d="M5.6 -13 V-11.6 M7 -13 V-11.6" stroke=${yy} stroke-width="0.7" stroke-linecap="round"></path>
  <ellipse cx="7.4" cy="-7.8" rx="2.3" ry="1.6" fill="#fff1dc"></ellipse>
  <circle cx="5.4" cy="-9.8" r="0.8" fill=${bv}></circle><circle cx="8.8" cy="-9.8" r="0.8" fill=${bv}></circle>
  <circle cx="5.7" cy="-10.1" r="0.28" fill="#fff"></circle><circle cx="9.1" cy="-10.1" r="0.28" fill="#fff"></circle>
  <path d="M6.9 -8.8 H8.1 L7.5 -8 Z" fill="#e8476f"></path>`,Cy=C`<g fill="#fff" stroke="#fff" stroke-width="1.8" stroke-linejoin="round">
  <path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7"></ellipse><ellipse cx="-1" cy="-5" rx="6" ry="3.2"></ellipse></g>`,wy=C`<ellipse cx="-1" cy="-5" rx="6" ry="3.2" fill=${vy}></ellipse>
  <path d="M-3.6 -7.8 V-5.4 M-1.4 -8.1 V-5.8 M0.8 -7.9 V-5.6" stroke=${yy} stroke-width="0.9" stroke-linecap="round"></path>`;function Ty(e,t){let n=by(e,t);return C`<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3.4"><path d=${xy}></path><path d=${n}></path></g>
    ${Cy}
    <g fill="none" stroke-linecap="round"><path d=${xy} stroke=${yy} stroke-width="1.9"></path>
    <path d=${n} stroke="#e8820f" stroke-width="1.8"></path></g>${wy}${Sy}`}var Ey=C`<path d="M0 -9 Q2 -14 0 -18" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M-1.4 -16.6 H1.4 L0 -19 Z" fill="#b3201f"></path><ellipse cy="-26.5" rx="7.4" ry="8.6" fill="#f5333f"></ellipse>
  <ellipse cx="-2.8" cy="-29.4" rx="1.7" ry="2.7" fill="#fff" opacity="0.7" transform="rotate(20 -2.8 -29.4)"></ellipse>`,e2=`M0 2.6 C-4.4 -0.4 -3 -3.4 -1.1 -3.1 C-0.4 -3 0 -2.4 0 -2 C0 -2.4 0.4 -3 1.1 -3.1 C3 -3.4 4.4 -0.4 0 2.6 Z`,t2=`M0 -4 L0.9 -0.9 L4 0 L0.9 0.9 L0 4 L-0.9 0.9 L-4 0 L-0.9 -0.9 Z`,n2=(e,t,n)=>C`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>C`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,r2=n2(`#9a6240`,`#c98f66`,`#ff8f9c`),i2=C`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,a2=C`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,o2={toupeira:r2,dourada:n2(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:i2},s2=e=>S`<svg viewBox="-32 -32 64 64" aria-hidden="true">${o2[e]}</svg>`,c2=(e=!1)=>C`<circle class="vl__halo" r="18" fill="#fff6b8" opacity="0.55"></circle>
  <ellipse cx="-9" cy="-1" rx="8" ry="5" fill="#d7f1ff" opacity="0.95" transform="rotate(28 -9 -1)"></ellipse>
  <ellipse cx="9" cy="-1" rx="8" ry="5" fill="#d7f1ff" opacity="0.95" transform="rotate(-28 9 -1)"></ellipse>
  <path d="M-6 0 H6 V6 H-6 Z" fill="#4a2f6e"></path>
  <path d="M-7 4.6 H7 Q8 15.6 0 16.4 Q-8 15.6 -7 4.6 Z" fill=${e?`#ff5a3d`:`#c8f53a`}></path>
  <path d="M-3.6 7.4 Q-4 11.4 -1.8 13" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.85"></path>
  <circle cy="-5" r="7.4" fill="#4a2f6e"></circle>
  <path d="M-3 -11.5 Q-5 -16 -8 -15.4 M3 -11.5 Q5 -16 8 -15.4" stroke="#4a2f6e" stroke-width="1.8" fill="none"
    stroke-linecap="round"></path>
  <circle cx="-2.8" cy="-5.6" r="2.3" fill="#fff"></circle><circle cx="2.8" cy="-5.6" r="2.3" fill="#fff"></circle>
  <circle cx="-2.4" cy="-5.2" r="1.2" fill="#231a33"></circle><circle cx="2.4" cy="-5.2" r="1.2" fill="#231a33"></circle>
  ${e?C`<path d="M-5.6 -9 L-1.2 -7.2 M5.6 -9 L1.2 -7.2 M-1.8 -0.4 Q0 -2 1.8 -0.4" stroke="#fff" stroke-width="1.3"
          fill="none" stroke-linecap="round"></path>`:C`<path d="M-2 -1.6 Q0 0.4 2 -1.6" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"></path>`}`,l2=e=>C`<ellipse cy="14" rx="16" ry="4" fill="#0c1736" opacity="0.5"></ellipse>
    <path class="vl__folhas" d="M-14 13 A8 8 0 0 1 -16 -1 A9 9 0 0 1 -8 -13 A10 10 0 0 1 9 -13 A9 9 0 0 1 16 0
      A8 8 0 0 1 14 13 Q0 17 -14 13 Z"></path>
    <path d="M-11 -4 A7 7 0 0 1 -5 -10 M3 -12 A7 7 0 0 1 9 -8" stroke="#fff" stroke-width="2" opacity="0.4" fill="none"
      stroke-linecap="round"></path>
    ${e<0?C`<circle cx="-6" cy="3" r="2.8" fill="#ff5d8f"></circle><circle cx="5" cy="-2" r="2.8" fill="#ff5d8f"></circle>
            <circle cx="4" cy="8" r="2.8" fill="#ff5d8f"></circle>`:C`<circle class="vl__placa" cy="1" r="9.4"></circle><text class="vl__numero" y="6.4">${e}</text>`}`,u2=C`<path class="vl__xis" d="M-5 -5 L5 5 M5 -5 L-5 5"></path>`,d2=`#231a33`,P=(e,t,n,r,i=0)=>C`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,f2=(e,t,n,r)=>C`${[e-n,e+n].map(e=>C`<circle cx=${e} cy=${t} r=${r} fill=${d2}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,p2=(e,t,n,r,i)=>C`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,F=(e,t,n,r,i,a)=>C`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${p2(e+n/2,t+n/2,n*.7,i,a)}`,m2=C`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,h2=(e,t,n,r=0)=>C`<g fill="#ffd83d" stroke="#ffd83d">${P(e,t,n,m2,r)}</g>`,g2=C`${[0,60,120,180,240,300].map(e=>C`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,_2=C`<rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${d2}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>`,v2=C`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${F(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${F(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${F(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${F(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${F(48,39,20,`#ff6f61`,`#fff`,`9`)}${F(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${F(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${F(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${F(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  ${P(94,62,1,_2,26)}`,y2=C`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${P(97,16,.22,m2,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${P(97,16,.1,m2,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${f2(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,b2=(e,t,n,r,i=0)=>P(t,n,r/50,dm[e]?.forma??C``,i),x2=C`${b2(5,24,70,15,10)}${b2(4,93,63,22,12)}${b2(9,57,55,33,-10)}
  ${b2(2,94,27,12,20)}${b2(1,25,41,9)}${b2(0,76,84,8)}`,S2=C`<g transform="rotate(-7 60 50)">
    ${F(6,16,25,`#fff`,`#3d2c00`,`S`)}${F(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${F(62,16,25,`#fff`,`#3d2c00`,`L`)}${F(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${F(6,44,25,`#fff`,`#b98b00`,`R`)}${F(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${F(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${p2(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,C2=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?C`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:C`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,w2=C`${C2(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${C2(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${C2(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,T2=C`${P(20,78,.7,ld)}${P(95,25,.75,cd(!0),6)}
  ${P(87,64,1.45,cd(!1))}${P(45,58,1.75,ud,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,E2=(e,t,n,r,i=0)=>P(t,n,r,vd[e]?.forma??C``,i),e4=C`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${E2(4,34,56,.4,-8)}${E2(5,86,57,.4,8)}${E2(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>C`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,t4=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,n4=C`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,r4=C`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>C`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,i4=C`${t4(28,56,-10,n4)}${t4(92,56,10,r4)}
  ${t4(60,44,0,P(0,0,.38,g2))}`,a4=C`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${f2(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${d2} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,o4=C`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${f2(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${d2}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${d2} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,s4=C`<path d="M-26 -8 L-25 -33 L-9 -24 H9 L25 -33 L26 -8 Z" fill="#7a5aa8"></path>
  <ellipse cy="1" rx="28" ry="27" fill="#9b7bd0"></ellipse>
  <path d="M-14 12 Q0 34 14 12 Q0 5 -14 12 Z" fill="#e9defb"></path>
  <circle cx="-11.5" cy="-6" r="12" fill="#fff"></circle><circle cx="11.5" cy="-6" r="12" fill="#fff"></circle>
  <circle cx="-11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>
  <circle cx="11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>${f2(0,-6,10,5.4)}
  <path d="M-4.5 1 H4.5 L0 10 Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="2" stroke-linejoin="round"></path>`,c4=C`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${d2} stroke-width="3.5" stroke-linecap="round"></path>`,l4=C`${P(90,62,.95,o4,7)}${P(40,58,1.12,a4,-5)}
  ${P(93,19,.62,c4,16)}`,u4=(e,t,n,r,i=`#fff`)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,d4=(e,t,n)=>C`${p2(-13,-20,14,t,n)}<g fill=${t}>${P(-13,-5,.28,g1[e]?.forma??C``)}</g>`,f4=C`${u4(34,56,-20,d4(3,d2,`J`))}
  ${u4(54,49,-5,d4(0,`#e02f3a`,`Q`))}
  ${u4(80,53,13,C`${p2(-12,-20,15,d2,`A`)}
      <g fill=${d2}>${P(-15,-15,.34,g1[1].forma)}</g>`)}`,p4=(e,t,n,r,i,a)=>C`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,m4=C`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,h4=C`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${p4(38,36,.8,`#3b3350`,`#1d172c`,C``)}${p4(79,60,1.05,`#fffaf0`,`#d9bf8f`,m4)}`,g4=C`${u4(30,54,-14,C`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${P(0,0,.24,m2)}</g>`,`#7447d6`)}${u4(90,54,14,P(0,0,.42,g2))}${u4(60,47,0,P(0,0,.42,g2))}
  ${h2(60,8,.1)}${h2(106,12,.08,20)}${h2(14,14,.08,-14)}`,_4=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,v4=C`<g fill="none" stroke-linecap="round">
    <path d=${_4} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${_4} stroke="#22a355" stroke-width="18"></path>
    <path d=${_4} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${d2}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${d2}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,y4=C`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${P(60,45,1.02,r2)}${P(60,80,1.05,a2)}`,b4=C`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:C`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,x4=C`${P(97,26,.34,nm,20)}
  ${h2(18,22,.13,-14)}${h2(108,60,.09,12)}
  ${P(54,37,.66,tm(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`,S4=(e,t,n)=>P(t,n,.26,xh[e]??C``),C4=C`<rect x="8" y="8" width="84" height="84" rx="8" fill="#7a3115"></rect>
  <rect x="64" y="12" width="25" height="51" rx="4" fill="#ffe9d6"></rect>
  ${S4(0,24,24)}${S4(1,50,24)}${S4(3,24,50)}${S4(4,50,50)}
  ${S4(2,24,76)}${S4(0,50,76)}${S4(1,76,76)}
  <g transform="translate(97 37) rotate(14)">
    <rect x="-14" y="-24" width="30" height="55" rx="6" fill="#000" opacity="0.22"></rect>
    ${P(0,-13.5,.28,xh[5]??C``)}${P(0,13.5,.28,xh[5]??C``)}
  </g>`,w4=C`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.75">
    <path d="M6 58 q5 -5 10 0 t10 0"></path><path d="M84 88 q5 -5 10 0 t10 0"></path>
    <path d="M52 12 q5 -5 10 0 t10 0"></path>
  </g>
  ${P(31,24,.72,il(1,2),-14)}${P(98,34,.62,il(3,3),-78)}
  ${P(22,84,.95,ol)}${P(58,60,1.18,rl,-14)}`,T4=(e,t,n,r,i)=>C`<g transform=${`translate(${e} ${t}) rotate(${n}) scale(0.78)`}>
    <rect x="-46" y="-24" width="102" height="48" rx="9" fill="#1b2a86" opacity="0.55"></rect>${hd([r,i])}
  </g>`,E4=C`${T4(28,54,78,5,3)}${T4(92,54,102,4,2)}${T4(60,48,90,6,6)}`,e3=(e,t,n,r=.21)=>P(t,n,r,cl[e]??C``),t3=C`${e3(0,18,14)}${e3(1,39,14)}${e3(1,81,14)}${e3(3,102,14)}
  ${e3(2,28.5,32)}${e3(4,91.5,32)}${e3(0,13,48,.12)}${e3(3,107,52,.12)}
  <path d="M60 31 V8" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 8"></path>
  ${P(60,68,.72,ll)}${e3(1,60,42,.2)}`,n3=C`<g transform="rotate(-6 56 50)">
    <rect x="17" y="13" width="78" height="78" rx="12" fill="#5e1259"></rect>
    <rect x="17" y="9" width="78" height="78" rx="12" fill="#fff"></rect>
    ${(_d.find(e=>e.nome===`um pato`)?.linhas??[]).flatMap((e,t)=>[...e].map((e,n)=>{let r=n+t>9,i=e===`.`?`#f1e3f3`:r?`#9c2a8f`:gd[e];return C`<rect x=${22+n*8.6} y=${14+t*8.6} width="7.8" height="7.8" rx="1.8" fill=${i}></rect>`}))}
  </g>
  ${P(98,60,.95,_2,24)}`,r3=C`<g transform="rotate(-5 60 50)">
    ${F(5,19,26,`#6470ad`,`#fff`,`P`)}${F(33,19,26,`#ffc62b`,`#3d2c00`,`A`)}
    ${F(61,19,26,`#1b8044`,`#fff`,`T`)}${F(89,19,26,`#1b8044`,`#fff`,`O`)}
    ${F(5,48,26,`#1b8044`,`#fff`,`G`)}${F(33,48,26,`#1b8044`,`#fff`,`A`)}
    ${F(61,48,26,`#1b8044`,`#fff`,`T`)}${F(89,48,26,`#1b8044`,`#fff`,`O`)}
  </g>
  ${h2(100,14,.18,14)}${h2(16,88,.12,-10)}`,i3=(e,t,n)=>C`<ellipse cx=${e} cy=${t} rx="16" ry="9.5" fill="#6b3410"></ellipse>
    ${n.map((n,r)=>{let[i,a]=[[-6,-1],[6,-2],[0,3],[-1,-5]][r%4];return P(e+i,t+a,1.05,Th(n))})}`,a3=C`${P(60,36,.86,Ch)}
  <g transform="rotate(-4 60 76)">
    <rect x="4" y="56" width="112" height="42" rx="19" fill="#7a3f14"></rect>
    <rect x="4" y="52" width="112" height="42" rx="19" fill="#d98a42"></rect>
    ${i3(25,64,[0,1])}${i3(60,64,[2,3,4])}${i3(95,64,[5])}
    ${i3(25,83,[3,5,0,1])}${i3(60,83,[1])}${i3(95,83,[4,2,3])}
  </g>`,o3=C`<path d="M2 72 Q30 50 62 56 T118 60 V84 Q60 104 2 86 Z" fill="#2a8a47"></path>
  <path d="M2 66 Q30 44 62 50 T118 54 V78 Q60 98 2 80 Z" fill="#8be05f"></path>
  <path d="M30 62 Q56 56 82 60 M22 76 Q56 68 96 74" stroke="#74cb4a" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <ellipse cx="82" cy="66" rx="13" ry="5.5" fill="#fff" opacity="0.7"></ellipse><ellipse cx="82" cy="66" rx="10.5" ry="4.2" fill="#1d1430"></ellipse>
  <path d="M82 66 V10" stroke="#fff" stroke-width="4" stroke-linecap="round"></path>
  <path d="M84 10 Q96 4 104 12 T118 14 L116 33 Q108 36 101 30 T84 32 Z" fill="#f5333f"></path>
  <path d="M41 74 L60 71" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0.1 7"></path>
  <ellipse cx="29" cy="84" rx="12" ry="4" fill="#1d5a30" opacity="0.5"></ellipse>
  <circle cx="28" cy="73" r="11.5" fill="#fff"></circle><g fill="#c5d0ea"><circle cx="31" cy="75" r="1.5"></circle><circle cx="26" cy="79" r="1.5"></circle>
  <circle cx="34" cy="70" r="1.5"></circle><circle cx="29" cy="69" r="1.5"></circle><circle cx="33" cy="80" r="1.5"></circle></g>
  ${P(14,48,2.1,l1)}`,s3=C`<circle cx="94" cy="24" r="14" fill="#fff3b0"></circle>
  <path d="M2 100 V52 H12 V40 L22 32 L32 40 V58 H46 V46 H60 V62 H78 V50 L88 42 L98 50 V60 H120 V100 H2 Z" fill="#7a3a8a" opacity="0.45"></path>
  <svg x="2" y="70" width="54" height="30" viewBox="0 90 54 30">${fy({numero:0,x:0,fim:50,y:93,coisas:[]})}</svg>
  <svg x="70" y="62" width="50" height="38" viewBox="-2 82 50 38">${fy({numero:1,x:0,fim:60,y:85,coisas:[]})}</svg>
  ${P(54,56,2.5,Ty(0,!0),-12)}${P(92,47,1.7,gy,-14)}${P(18,50,1.4,gy,12)}`,c3=(e,t,n,r,i=``)=>P(e,t,n,C`${E1}<g transform=${i===``?`translate(0 5) scale(1.25)`:`translate(10 -6)`}>${T1(r)}</g>
      ${i===``?``:C`<circle r="10" fill="#fff"></circle>${p2(0,0,16,d2,i)}`}`),l3={sudoku:v2,minas:y2,frutas:x2,cacapalavras:S2,tintas:w2,caixas:T2,feira:e4,kobijong:i4,bicharada:l4,paciencia:f4,damas:h4,memoria:g4,cobrinha:v4,toupeiras:y4,blocos:b4,fliperama:x4,ladrilhos:C4,barquinhos:w4,domino:E4,bolhas:t3,escondido:n3,palpite:r3,mancala:a3,minigolfe:o3,telhado:s3,pontes:C`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.7">
    <path d="M8 16 q5 -5 10 0 t10 0"></path><path d="M50 95 q5 -5 10 0 t10 0"></path><path d="M44 50 q4 -4 8 0 t8 0"></path>
  </g>
  <g transform="translate(26 66)">${t0(2,66)}</g>
  <g transform="translate(92 26) rotate(90)">${t0(1,42)}</g>
  <g transform="translate(26 32) rotate(90)">${t0(1,36)}</g>
  ${c3(26,30,1.05,1)}${c3(92,28,1.05,0)}${c3(26,70,1.15,3,`3`)}${c3(92,70,1.15,2,`3`)}`,jardim:C`<g transform="rotate(-5 60 52)">
    <rect x="17" y="10" width="86" height="86" rx="13" fill="#6b3a12"></rect>
    <rect x="17" y="6" width="86" height="86" rx="13" fill="#9a5a24"></rect>
    <rect x="21" y="10" width="78" height="78" rx="9" fill="#7fd055"></rect>
    <path d="M60 10 H90 A9 9 0 0 1 99 19 V49 H60 Z M21 49 H60 V88 H30 A9 9 0 0 1 21 79 Z" fill="#8fdc62"></path>
    <g data-molhada class="jd__casa">${P(40.5,68.5,.97,lh(3))}${P(40.5,29.5,.97,lh(4))}
      ${P(79.5,68.5,.97,lh(9))}${P(79.5,29.5,.97,lh(4))}</g>
    ${P(40.5,68.5,1,uh)}${P(40.5,29.5,1.12,_h(1))}${P(79.5,29.5,1.12,_h(4))}
  </g>
  ${P(104,84,.42,c4,-14)}`,vagalumes:C`<g transform="rotate(-6 60 50)">
    <rect x="17" y="9" width="86" height="86" rx="13" fill="#0c1736"></rect>
    <rect x="17" y="5" width="86" height="86" rx="13" fill="#2f4f96"></rect>
    <rect x="46" y="5" width="28" height="86" fill="#ffd94a"></rect><rect x="17" y="34" width="86" height="28" fill="#ffd94a"></rect>
    <rect x="46" y="34" width="28" height="28" fill="#ffe98f"></rect>
    ${P(31,20,.66,l2(-1))}${P(89,77,.66,l2(-1))}
  </g>
  ${P(61,47,1.55,c2())}${P(100,20,.62,c2(),16)}${h2(16,84,.09,10)}${h2(24,14,.07,-10)}`,quatro:C`<g transform="rotate(-5 58 58)">
    <rect x="14" y="22" width="84" height="74" rx="11" fill="#1748a8"></rect>
    <rect x="14" y="18" width="84" height="74" rx="11" fill="#3f83f5"></rect>
    ${[31,56,81].flatMap((e,t)=>[32,55,78].map((n,r)=>{let i=t+r===2?a0:r>2-t?o0:null;return i===null?C`<circle cx=${e} cy=${n} r="10" fill="#cdf0ff"></circle>`:P(e,n,.64,i)}))}
  </g>
  ${P(101,21,.95,a0,14)}`,bolo:C`<g transform="translate(6 1) scale(0.9)">${P(58,86,1.25,uu)}
  ${[{numero:1,meio:0,de:-23,ate:23},{numero:4,meio:1,de:-18,ate:19},{numero:3,meio:0,de:-14,ate:15}].map((e,t)=>P(58+e.meio,86-(t+1)*15.4,1.4,lu(e)))}
  <g transform="rotate(-6 66 27)">${P(66,29,1.05,C`${lu({numero:5,meio:0,de:-11,ate:11})}${pu(22,1,30)}`)}</g></g>`},u3=e=>S`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${l3[e]}
  </svg>`,d3=S`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${m2}</g>
</svg>`,f3=(e,t)=>C`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,p3=S`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${h2(24,26,.2,-14)}${h2(74,14,.11,10)}
  ${P(113,30,.5,c4,18)}
  ${b2(9,34,78,26,-12)}
  ${P(117,88,.92,a4,8)}
  ${C`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${f3(59,49)}${f3(89,49)}${f3(74,64)}${f3(59,79)}${f3(89,79)}
  </g>`}
  ${b2(4,59,106,12,10)}
</svg>`;function m3(e){return e instanceof DOMException&&e.name===`AbortError`}async function h3(e,t){if(typeof navigator.share==`function`)try{return await navigator.share(t===void 0?{text:e}:{title:t,text:e}),`compartilhado`}catch(e){if(m3(e))return`cancelado`}try{return await navigator.clipboard.writeText(e),`copiado`}catch{return`falhou`}}var g3=`https://jogos.luizcmarin.com.br/`;async function _3(e){let t=await h3(e,T.app.nome);t===`copiado`?bc(T.compartilhar.copiado):t===`falhou`&&bc(T.compartilhar.falhou,`warning`)}var v3=e=>void _3(`${T.compartilhar.app(e)} ${g3}`),y3=(e,t)=>void _3(`${T.compartilhar.jogo(t)} ${g3}#/${e}`),b3=({jogo:e,texto:t})=>void _3(`${T.compartilhar.resultado(t)} ${g3}#/${e}`),x3={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function S3(e,t,n,r){let[i,a]=x3[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var C3={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},w3=e=>C3[e.toLowerCase()]??null,T3=24;function E3(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<T3||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}async function e6(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var t6=800,n6=1e3/60,r6={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,i6))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,i6),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/t6*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/n6,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function i6(){r6.medir()}function a6(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}function o6(e={}){if(document.documentElement.classList.contains(`kk-a11y-movimento`)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:a6()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return r6.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var s6=600,c6=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function I(){o6()}var l6=e=>{o6({origem:e,quantidade:14,duracao:120,velocidade:.6})};function u6(...e){for(let t of e)t!==null&&(l6(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),s6))}function d6(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),s6)}}var f6=class extends ma{constructor(e){if(super(e),this.it=w,e.type!==fa.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===w||e==null)return this._t=void 0,this.it=e;if(e===xi)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};f6.directiveName=`unsafeHTML`,f6.resultType=1;var p6=pa(f6),m6=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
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
`,"../../../packages/kit/icones/outline/device-mobile.svg":`<!--
tags: [iphone, phone, smartphone, cellphone, device, mobile, hardware, technology, electronic, gadget]
category: Devices
version: "1.0"
unicode: "ea8a"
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
  <path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14" />
  <path d="M11 4h2" />
  <path d="M12 17v.01" />
</svg>
`,"../../../packages/kit/icones/outline/download.svg":`<!--
tags: [save, arrow, download, navigation, flow, movement, route, path]
category: Arrows
version: "1.0"
unicode: "ea96"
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
  <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
  <path d="M7 11l5 5l5 -5" />
  <path d="M12 4l0 12" />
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
`,"../../../packages/kit/icones/outline/share.svg":`<!--
category: System
tags: [network, link, connection, share, distribute, send, publish, broadcast, spread]
version: "1.0"
unicode: "eb21"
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
  <path d="M3 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
  <path d="M15 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
  <path d="M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
  <path d="M8.7 10.7l6.6 -3.4" />
  <path d="M8.7 13.3l6.6 3.4" />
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
`}),h6={anotar:`pencil`,apagar:`eraser`,apagarLetra:`backspace`,atalho:`device-mobile`,bandeira:`flag`,desfazer:`arrow-back-up`,dica:`bulb`,enviar:`send`,embaralhar:`arrows-shuffle`,instalar:`download`,passar:`player-skip-forward`,pausar:`player-pause`,compartilhar:`share`,continuar:`player-play`,recomecar:`refresh`,sacudir:`arrows-horizontal`,subir:`stack-push`,trocar:`switch-horizontal`,voltar:`chevron-left`,xis:`x`};function g6(e){let t=h6[e],n=Object.entries(m6).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?w:S`<span class="jg__icone" aria-hidden="true">${p6(n)}</span>`}var _6=(e,t)=>S`<a class="jg__voltar" href=${e}>${g6(`voltar`)}${t}</a>`;function L(e,t,n=w,r=w){return S`<header class="jg__topo">
    ${_6(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function R(e){return S`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${_6(`#/home`,`Jogos`)}
      <button
        type="button"
        class="jg__voltar jg__partilhar"
        data-acao="compartilhar"
        @click=${()=>y3(e.jogo,e.nome)}
      >
        ${g6(`compartilhar`)}${T.compartilhar.rotulo}
      </button>
      ${u3(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?S`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${g6(`continuar`)}${e.continuar.texto}</a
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
  </main>`}var v6=(e,t,n,r)=>S`<label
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
    ${g6(r.icone??e)}${t}
  </button>`}function B(e,t,n,r,i=null){return S`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
    ${i===null?w:z(`compartilhar`,T.compartilhar.rotulo,()=>b3(i))}
  </section>`}var y6=`jogos_barquinhos_partida`,b6=`jogos_barquinhos_tempos`,x6=()=>O(y6),S6=e=>k(y6,e),C6=4,w6={facil:{barcos:8,minimo:5,maximo:8},medio:{barcos:10,minimo:10,maximo:14},dificil:{barcos:13,minimo:16,maximo:40}},T6=e=>e.onde[0]===C6,E6=(e,t)=>e.deitado?e.trilho*6+t:t*6+e.trilho;function eb(e,t,n){n.fill(0);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<i.tamanho;e+=1)n[E6(i,t[r]+e)]=1}}function tb(e,t,n){let r=t,i=t;for(;r>0&&n[E6(e,r-1)]===0;)--r;for(;i+e.tamanho<6&&n[E6(e,i+e.tamanho)]===0;)i+=1;return[r,i]}function nb(e,t){let n=new Uint8Array(36);return eb(e.barcos,e.onde,n),tb(e.barcos[t],e.onde[t],n)}var rb=e=>{let t=0;for(let n=0;n<e.length;n+=1)t=t*5+e[n];return t};function ib(e,t){let n=e;for(let e=t.length-1;e>=0;--e)t[e]=n%5,n=Math.floor(n/5)}function ab(e){let t=new Uint8Array(e.length),n=new Uint8Array(36),r=e.map((t,n)=>5**(e.length-1-n)),i=e.map(e=>e.deitado?1:6),a=e.map(e=>E6(e,0));return(o,s)=>{ib(o,t),eb(e,t,n);for(let c=0;c<e.length;c+=1){let l=i[c],u=r[c],d=t[c],{tamanho:f}=e[c],p=a[c]+d*l;for(let e=1;e<=d&&n[p-e*l]===0;e+=1)s(o-e*u);let m=p+(f-1)*l;for(let e=1;d+f+e<=6&&n[m+e*l]===0;e+=1)s(o+e*u)}}}function ob(e,t=1/0){let n=ab(e.barcos),r=rb(e.onde),i=new Set([r]),a=[r],o=e=>{i.has(e)||(i.add(e),a.push(e))};for(let e=0;e<a.length;e+=1){if(a.length>t)return null;n(a[e],o)}let s=5**(e.barcos.length-1),c=a.filter(e=>Math.floor(e/s)===C6),l=new Map(c.map(e=>[e,0])),u=0,d=e=>{l.has(e)||(l.set(e,u),c.push(e))};for(let e=0;e<c.length;e+=1){let t=c[e];u=l.get(t)+1,n(t,d)}return l}function sb(e,t){let n=t.get(rb(e.onde));if(n===void 0||n===0)return null;for(let r=0;r<e.barcos.length;r+=1){let[i,a]=nb(e,r);for(let o=i;o<=a;o+=1){let i=e.onde.with(r,o);if(t.get(rb(i))===n-1)return[r,o]}}return null}function cb(e,t){let n=[{deitado:!0,tamanho:2,trilho:2}],r=[M(2,t)],i=new Uint8Array(36);for(let a=0;a<200&&n.length<e;a+=1){eb(n,r,i);let e=t()<.45,a=t()<.35?3:2,o=M(6,t);if(e&&o===2)continue;let s={deitado:e,tamanho:a,trilho:o},c=M(6-a+1,t);Array.from({length:a},(e,t)=>E6(s,c+t)).every(e=>i[e]===0)&&(n.push(s),r.push(c))}return n.length===e?{barcos:n,onde:r}:null}var lb=12e3;function ub(e,t){let{barcos:n,minimo:r,maximo:i}=w6[e];for(;;){let a=cb(n,t),o=a===null?null:ob(a,lb);if(a===null||o===null)continue;let s=0;for(let e of o.values())e<=i&&(s=Math.max(s,e));if(s<r)continue;let c=[...o].flatMap(([e,t])=>t===s?[e]:[]),l=new Uint8Array(n);ib(c[M(c.length,t)],l);let u=[...l];return{nivel:e,barcos:[...a.barcos],inicio:u,onde:[...u],feitas:[],minimo:s,segundos:0,dicas:0}}}function db(e,[t,n]){if(T6(e)||e.barcos[t]===void 0||e.onde[t]===n)return!1;let[r,i]=nb(e,t);return n<r||n>i?!1:(e.onde[t]=n,e.feitas.push([t,n]),!0)}function fb(e){e.onde=[...e.inicio],e.feitas=[]}function pb(e){let t=e.feitas.slice(0,-1);fb(e);for(let n of t)db(e,n)}var mb={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},hb=40,gb=6*hb,_b=gb+28,vb=.15,yb=null,bb=null,xb=null,Sb=``,Cb=!1;function wb(){xb=bb=yb=null,Sb=``,Cb=!1}var Tb=()=>document.querySelector(`.bq__barco[data-barco="0"]`);function Eb(e,t){for(let e of Tb()?.getAnimations()??[])e.cancel();S6(ub(e,Math.random)),wb(),y(`barquinhos/jogar`),t()}function e8(e,t){let n=(t+e.tamanho/2)*hb,r=(e.trilho+.5)*hb;return e.deitado?`translate(${n}px, ${r}px)`:`translate(${r}px, ${n}px) rotate(-90deg)`}function t8(e){if(c6())return;let t=e.barcos[0];requestAnimationFrame(()=>{Tb()?.animate([{transform:e8(t,e.onde[0])},{transform:e8(t,6.5)}],{duration:700,easing:`ease-in`,fill:`forwards`})})}function n8(e,t,n){let r=db(e,t);return n(),r?(bb=null,Sb=``,T6(e)&&(e.dicas===0&&(Cb=pm(b6,e.nivel,e.segundos)),t8(e),I()),S6(e),!0):!1}function r8(e,t,n){t(e),bb=null,Sb=``,S6(e),n()}function i8(e,t){let n=t.currentTarget.getBoundingClientRect(),r=_b/n.width/hb;return(e.deitado?t.clientX-n.left:t.clientY-n.top)*r}function a8(e,t){let n=t.target.closest(`[data-barco]`);if(n===null||T6(e)||t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let r=Number(n.dataset.barco),[i,a]=nb(e,r),o=e.onde[r];yb={i:r,origem:i8(e.barcos[r],t)-o,de:i,ate:a,onde:o,andou:!1}}function o8(e,t,n){if(yb===null||!t.isPrimary)return;let r=i8(e.barcos[yb.i],t)-yb.origem;Math.abs(r-e.onde[yb.i])>vb&&(yb.andou=!0),yb.onde=Math.min(Math.max(r,yb.de),yb.ate),n()}function s8(e,t){let n=yb;if(yb=null,n===null)return;let r=n.de===n.ate;!n.andou&&bb?.[0]===n.i?n8(e,bb,t):(r?Sb=`Este barco está preso: abra espaço para ele.`:n.andou||(Sb=`Arraste o barco para a frente ou para trás.`),n8(e,[n.i,Math.round(n.onde)],t))}function c8(e){let t=x6(),n=j(b6);return R({jogo:`barquinhos`,classe:`bq`,nome:`Barquinhos`,regra:`A marina lotou, e o barco amarelo quer sair para o mar. Arraste os outros para abrir caminho: cada um só anda para a frente e para trás. Toda marina tem saída.`,continuar:t!==null&&!T6(t)&&t.feitas.length>0?{href:`#/barquinhos/jogar`,texto:`Continuar: ${mb[t.nivel]}`}:null,escolhas:Object.keys(w6).map(t=>{let r=n[t];return{id:t,nome:mb[t],detalhe:r===void 0?`${w6[t].barcos} barcos`:A(r),escolher:()=>Eb(t,e)}})})}var l8=[[30,26],[142,14],[205,62],[66,98],[168,118],[22,172],[112,186],[212,206],[60,226]].map(([e,t])=>C`<path class="bq__onda" d=${`M${e} ${t} q5 -5 10 0 t10 0 t10 0`}></path>`),u8=C`<rect class="bq__deque" x=${-14} y=${-14} width=${_b} height=${_b} rx="16"></rect>
  ${Array.from({length:11},(e,t)=>{let n=-14+(t+1)*(_b/12);return C`<path class="bq__tabua" d=${`M${n} -14 V${_b} M-14 ${n} H${_b}`}></path>`})}
  <rect class="bq__agua" x="-2" y="-2" width=${gb+4} height=${gb+4} rx="8"></rect>
  <rect class="bq__agua" x=${gb-2} y=${2*hb+1} width=${18} height=${38}></rect>
  ${l8}
  <path class="bq__rumo" d=${`M${gb-26} ${2.5*hb} h22 m-9 -9 l9 9 l-9 9`}></path>
  <g transform=${`translate(${gb+6} ${2*hb-2})`}>${ol}</g>
  <g transform=${`translate(${gb+6} ${3*hb+2})`}>${ol}</g>`;function d8(e,t){let n=N(e.feitas.length,`jogada`,`jogadas`),r=T6(e);return S`<main class="jg bq" data-jogo="barquinhos">
    ${L(`#/barquinhos`,`Menu`,n,A(e.segundos))}
    <svg
      class="bq__marina jg__toque"
      viewBox="${-14} ${-14} ${_b} ${_b}"
      role="group"
      aria-label="A marina, de 6 filas por 6 colunas. A saída fica à direita da fila 3."
      @pointerdown=${t=>a8(e,t)}
      @pointermove=${n=>o8(e,n,t)}
      @pointerup=${()=>s8(e,t)}
      @pointercancel=${()=>{yb=null,t()}}
    >
      ${u8}
      ${bb===null?w:C`<g class="bq__sombra" style=${`transform:${e8(e.barcos[bb[0]],bb[1])}`}
              >${il(bb[0],e.barcos[bb[0]].tamanho)}</g>`}
      ${e.barcos.map((t,n)=>{let i=e.onde[n],a=yb?.i===n;return C`<g class="bq__barco" role="button" tabindex=${r?-1:0} aria-label=${function(e,t,n){let[r,i]=e.deitado?[`fila`,`colunas`]:[`coluna`,`filas`];return`Barco ${al(t)}, na ${r} ${e.trilho+1}, ${i} ${n+1} a ${n+e.tamanho}`}(t,n,i)}
          data-barco=${n} data-onde=${i} ?data-dica=${bb?.[0]===n} ?data-dedo=${a}
          style=${`transform:${e8(t,a&&yb!==null?yb.onde:i)}`}>
          <rect class="bq__foco" x=${-t.tamanho*20+1} y="-19" width=${t.tamanho*40-2} height="38" rx="9"></rect>
          ${il(n,t.tamanho)}</g>`})}
    </svg>
    ${r?B(`Para o mar!`,`Em ${A(e.segundos)}${Cb?`, o seu melhor tempo`:``}. Foram ${n}, e ${e.feitas.length<=e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>Eb(e.nivel,t),{jogo:`barquinhos`,texto:`Tirei o barco amarelo da marina no ${mb[e.nivel]}, com ${n}, em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${Sb}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>r8(e,pb,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){xb??=ob(e),bb=xb===null?null:sb(e,xb),Sb=`Toque no barco que pisca, e ele vai para onde está a sombra.`,e.dicas+=1,S6(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>r8(e,fb,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var f8={id:`barquinhos`,nome:`Barquinhos`,frase:`A marina lotou: abra caminho para o barco amarelo sair.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?x6():null;return n===null?c8(t):d8(n,t)},esquecer:wb,bater:()=>{let e=x6();return e===null||T6(e)||yb!==null?!1:(e.segundos+=1,S6(e),!0)},tecla:(e,t)=>{let n=x6(),r=document.activeElement?.closest(`[data-barco]`),i=w3(e);if(n===null||!r||i===null)return!1;let a=Number(r.dataset.barco),o=i===`direita`||i===`esquerda`;if(n.barcos[a]?.deitado!==o)return!0;let s=i===`direita`||i===`baixo`?1:-1;return n8(n,[a,n.onde[a]+s],t),!0}},p8=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),m8=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],h8=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],g8=m8.map(([e,t],n)=>({nome:t,cor:h8[n%h8.length]??h8[0],svg:Object.entries(p8).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),_8=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:g8.find(t=>t.nome===e)?.svg??``})),v8=`jogos_bicharada_partida`,y8=`jogos_bicharada_opcoes`,b8=`jogos_bicharada_recordes`,x8={jogadores:1,mostrarLugares:!1},S8=()=>O(v8),C8=e=>k(v8,e),w8=()=>({...x8,...O(y8)}),T8=e=>k(y8,e),E8=()=>O(b8)??{},ex={facil:6,medio:8,dificil:10};function tx(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var nx=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function rx(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of nx[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var ix=e=>e*(e+1)/2,ax=e=>e.monte.length===0;function ox(e){let t=e.monte[0];return t===void 0?null:tx(t,e.giro)}function sx(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(rx(e.mesa,t,tx(n,i))>0)return i}return null}var cx=e=>e.mesa.some((t,n)=>sx(e,n)!==null);function lx(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function ux(e,t){let n=e.monte[0],r=ox(e);if(n===void 0||r===null)return!1;let i=rx(e.mesa,t,r);if(i===0)return!1;let a=ix(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,lx(e),!0}function dx(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function fx(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=rx(e.mesa,r,tx(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function px(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function mx(e,t,n){let r=ex[e],i=px(r,n),a=Array.from({length:24},()=>px(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var hx=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],gx=e=>hx.find(([t])=>t===e)?.[1]??e,_x=e=>`Jogador ${e+1}`,vx=e=>N(e,`ponto`,`pontos`),yx=null,bx=!1;function xx(){yx=null,bx=!1}function Sx(e,t,n){C8(mx(e,t,Math.random)),xx(),y(`bicharada/jogar`),n()}function Cx(e,t,n){ax(e)||(yx=null,t(),ax(e)&&I(),ax(e)&&e.pontos.length===1&&e.ajudas===0&&(bx=function(e,t){let n=E8();return(n[e]??0)>=t?!1:(k(b8,{...n,[e]:t}),!0)}(e.nivel,e.pontos[0]??0)),C8(e),n())}var wx=[`em cima`,`à direita`,`embaixo`,`à esquerda`],Tx=e=>e.map((e,t)=>`${_8[e]?.nome??``} ${wx[t]??``}`).join(`, `);function Ex(e){let t=e.map(e=>_8[e]?.cor??``);return S`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>S`<i>${p6(_8[e]?.svg??``)}</i>`)}</span
  >`}function e5(e){let t=w8(),n=S8(),r=E8();return R({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!ax(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${gx(n.nivel)}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{T8({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:hx.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>Sx(n,t.jogadores,e)}}),extra:S`<div class="jg__opcoes jg__largura">
      ${v6(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{T8({...t,mostrarLugares:n}),e()})}
    </div>`})}function t5(e){let t=e.pontos.length===1;return S`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>S`<li aria-current=${!t&&!ax(e)&&r===e.vez?`true`:w}>
          ${t?w:S`<small>${_x(r)}</small>`}
          <strong>${t?vx(n):n}</strong>
        </li>`)}
  </ol>`}function n5(e,t,n){let r=e.historico.at(-1)?.casa;return S`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?sx(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return S`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:Tx(i)}`}
        data-i=${a}
        data-lugar=${s??w}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===yx}
        @click=${()=>{o!==null&&(o===e.giro?Cx(e,()=>ux(e,a),n):t&&Cx(e,()=>{e.giro=o},n))}}
      >
        ${i===null?w:Ex(i)}
      </button>`})}
  </div>`}function r5(e,t,n){return S`<div class="bc__mao jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>Cx(e,()=>dx(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${Tx(t)}`}
        @click=${()=>Cx(e,()=>function(e){e.giro=(e.giro+1)%4}(e),n)}
      >
        ${Ex(t)}
      </button>
      ${cx(e)?z(`dica`,`Dica`,()=>Cx(e,()=>{yx=fx(e)},n)):S`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>Cx(e,()=>function(e){let t=e.monte[0];return t===void 0||cx(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),lx(e),!0)}(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function i5(e){if(e.pontos.length===1)return`Você fez ${vx(e.pontos[0]??0)}${bx?`, o seu recorde`:``}.`;let t=function(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}(e),n=t.map(_x).join(` e `),r=vx(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function a5(e,t){let n=ox(e);return S`<main class="jg bc" data-jogo="bicharada">
    ${L(`#/bicharada`,`Menu`,gx(e.nivel),N(e.monte.length,`carta`,`cartas`))}
    ${t5(e)} ${n5(e,w8().mostrarLugares,t)}
    ${n===null?B(`Acabaram as cartas!`,i5(e),`Jogar outra`,()=>Sx(e.nivel,e.pontos.length,t),{jogo:`bicharada`,texto:e.pontos.length===1?`Fiz ${vx(e.pontos[0]??0)} na Bicharada, no ${gx(e.nivel)}.`:`Jogamos a Bicharada em ${e.pontos.length}. ${i5(e)}`}):r5(e,n,t)}
  </main>`}var o5=500;function s5(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>o5?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var c5=`jogos_blocos_recordes`,l5=1.8,u5=3.2,d5=12.5,f5=5.5,p5=8,m5=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],h5=e=>e.larga>0?30:19,g5=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),_5=e=>m5[e%m5.length].flatMap(e=>Array.from({length:p5},(t,n)=>Number(e[n])||0)),v5=e=>({x:e,y:126.2,vx:0,vy:0});function y5(e){e.bolas=[v5(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}var b5=e=>e.vidas<=0;function x5(e,t){let n=h5(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function S5(e,t){let n=e.bolas[0];if(!e.pronta||!n||b5(e))return;let r=(t()-.5)*.9;n.vx=g5(e)*Math.sin(r),n.vy=-g5(e)*Math.cos(r),e.pronta=!1}function C5(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%p5*d5,a=14+Math.floor(r/p5)*f5,o=t.x-Math.min(i+d5,Math.max(i,t.x)),s=t.y-Math.min(a+f5,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+d5/2,y:a})}return}}}function w5(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function T5(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=g5(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(l5,t.x)),t.y=Math.max(l5,t.y);let s=h5(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=g5(e)*Math.sin(n),t.vy=-g5(e)*Math.cos(n),t.y=126.2}C5(e,t,r)}function E5(e,t,n){for(let r=t;r>0&&!e.pronta&&!b5(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)T5(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-l5<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=h5(e)/2+3;return r&&w5(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=_5(e.fase),y5(e)):e.bolas.length===0&&(--e.vidas,y5(e))}}var e7={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},t7=null,n7=null;function r7(){n7?.parar(),t7=n7=null}function i7(e){n7?.parar(),t7={jogo:function(){let e={fase:0,blocos:_5(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return y5(e),e}(),parada:!1,recorde:!1},n7=s5(t=>{let n=t7;if(n===null||n.parada||n.jogo.pronta||b5(n.jogo))return;let{fase:r}=n.jogo;E5(n.jogo,t,Math.random),b5(n.jogo)&&(n.recorde=mm(c5,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&I(),e()},()=>{t7!==null&&(t7.parada=!0),e()}),e()}function a7(e,t){t7===null||t7.parada||(x5(t7.jogo,e),t())}function o7(e){t7!==null&&(t7.parada=!1,S5(t7.jogo,Math.random),e())}function s7(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var c7=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`];function l7(e){t7===null&&i7(e);let t=t7,n=t.jogo,r=h5(n)/2;return S`<main class="jg qb" data-jogo="blocos">
    ${L(`#/blocos`,`Menu`,`${n.pontos} pontos`,N(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>a7(s7(t),e)}
      @pointermove=${t=>a7(s7(t),e)}
      @pointerup=${()=>o7(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:C`<rect class="qb__bloco" data-toques=${e}
              fill=${c7[Math.floor(t/8)%c7.length]}
              x=${t%8*d5+.5}
              y=${14+Math.floor(t/8)*f5+.5}
              width=${d5-1} height=${f5-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>C`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${e7[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${u5}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>C`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${l5}></circle>`)}
    </svg>
    ${b5(n)?B(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>i7(e),{jogo:`blocos`,texto:`Fiz ${n.pontos} pontos no Quebra-blocos e cheguei à fase ${n.fase+1}.`}):S`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}var u7={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?l7(t):function(e){let t=j(c5).jogo;return R({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{r7(),y(`blocos/jogar`),e()}}]})}(t),esquecer:r7,tecla:(e,t)=>{if(e===` `)o7(t);else if(e===`ArrowLeft`&&t7)a7(t7.jogo.raquete-7,t);else if(e===`ArrowRight`&&t7)a7(t7.jogo.raquete+7,t);else return!1;return!0}},d7={},f7=pa(class extends ma{constructor(){super(...arguments),this.ot=d7}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return xi}else if(this.ot===t)return xi;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),p7=`jogos_bolhas_partida`,m7=`jogos_bolhas_sopros`,h7=()=>O(p7),g7=e=>k(p7,e),_7={facil:{cores:4,filas:6,folga:8},medio:{cores:5,filas:7,folga:7},dificil:{cores:6,filas:8,folga:6}},v7=5*Math.sqrt(3),y7=5+11*v7+5+.6,b7={x:50,y:y7+13},x7=1.36,S7=3,C7=e=>Math.floor(e/10),w7=(e,t)=>e>=0&&e<=12&&t>=0&&t<10-e%2;function T7(e,t){let n=C7(e);return[5+e%10*5*2+n%2*5,5+(n+t)*v7]}function E7(e){let t=C7(e),n=e%10,r=t%2==0?-1:0;return[[t,n-1],[t,n+1],[t-1,n+r],[t-1,n+r+1],[t+1,n+r],[t+1,n+r+1]].flatMap(([e,t])=>w7(e,t)?[e*10+t]:[])}function e9(e,t){let n=new Set(e.filter(t));for(let e of n)for(let r of E7(e))t(r)&&n.add(r);return n}var t9=.5,n9=8.4**2;function r9(e,t){let n=Math.min(Math.max(t,-1.36),x7),r=e.casas.flatMap((t,n)=>t===0?[]:[T7(n,e.desceu)]),i=5+e.desceu*v7,a=[[b7.x,b7.y]],{x:o,y:s}=b7,c=Math.sin(n)*t9,l=Math.cos(n)*t9;for(;s>i&&!r.some(([e,t])=>(e-o)**2+(t-s)**2<n9);)o+=c,s-=l,o>=5&&o<=95||(o=o<5?5:95,c=-c,a.push([o,s]));let u=0,d=1/0;for(let t=0;t<130;t+=1){if(!w7(C7(t),t%10)||(e.casas[t]??0)!==0||t>=10&&!E7(t).some(t=>(e.casas[t]??0)!==0))continue;let[n,r]=T7(t,e.desceu),i=(n-o)**2+(r-s)**2;i>=d||(d=i,u=t)}return{caminho:[...a,T7(u,e.desceu)],casa:u}}var i9=e=>[...new Set(e)].filter(e=>e!==0).sort((e,t)=>e-t);function a9(e,t){let n=i9(e);return n[M(n.length,t)]??1}function o9(e,t){let{cores:n,filas:r,folga:i}=_7[e],a=Array.from({length:130},()=>0);for(let e=0;e<r*10;e+=1){if(!w7(C7(e),e%10))continue;let r=E7(e).filter(e=>a[e]!==0);a[e]=r.length>0&&t()<.3?a[r[M(r.length,t)]]:1+M(n,t)}return{nivel:e,casas:a,desceu:0,folga:i,vez:a9(a,t),proxima:a9(a,t),sopradas:0,estado:`jogando`}}var s9=e=>e.casas.filter(e=>e!==0).length;function c9(e,t,n){if(e.estado!==`jogando`)return null;let r=r9(e,t),i=e.vez,a=[...e.casas];a[r.casa]=i;let o=[...e9([r.casa],e=>a[e]===i)],s=o.length>=S7?o:[];for(let e of s)a[e]=0;let c=function(e){let t=e9(Array.from({length:10},(e,t)=>t),t=>(e[t]??0)!==0);return e.flatMap((e,n)=>e!==0&&!t.has(n)?[n]:[])}(a);for(let e of c)a[e]=0;e.casas=a,e.sopradas+=1;let l=!1;s.length===0&&(--e.folga,e.folga===0&&(l=!0,e.desceu+=1,e.folga=_7[e.nivel].folga));let u=i9(a);return e.vez=u.includes(e.proxima)?e.proxima:a9(a,n),e.proxima=a9(a,n),u.length===0?e.estado=`ganhou`:a.some((t,n)=>t!==0&&C7(n)+e.desceu>=12)&&(e.estado=`perdeu`),{...r,cor:i,estouram:s,caem:c,teto:l}}var l9={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},u9=b7.y+21,d9={x:15,y:b7.y+9},f9=.24,p9=550,m9=.05,h9=null,g9=null,_9,v9=``,y9=!1;function b9(){g9=h9=null,clearTimeout(_9),v9=``,y9=!1}function x9(e,t){g7(o9(e,Math.random)),b9(),y(`bolhas/jogar`),t()}var S9=([e,t],[n,r])=>Math.hypot(n-e,r-t);function C9({caminho:e}){let t=e.map((t,n)=>n===0?0:S9(e[n-1],t)),n=t.reduce((e,t)=>e+t,0),r=0,i=e.map(([e,i],a)=>(r+=t[a],{transform:`translate(${e}px, ${i}px)`,offset:Math.min(r/n,1)})),a=n/f9;return requestAnimationFrame(()=>{document.querySelector(`.bh__voo`)?.animate(i,{duration:a,fill:`forwards`})}),a}function w9({caem:e,teto:t}){return e.length===1?`Mais uma caiu junto!`:e.length>1?`Caíram ${e.length} de uma vez!`:t?`O teto desceu.`:``}function T9(e,t,n){if(g9?.voando)return;let r=e.casas,{desceu:i}=e,a=c9(e,t,Math.random);if(a===null)return;h9=null,v9=``,e.estado===`ganhou`&&(y9=pm(m7,e.nivel,e.sopradas)),g7(e);let o=()=>{v9=w9(a),e.estado===`ganhou`&&I(),n()};if(clearTimeout(_9),c6()){g9=null,o();return}let s={sopro:a,antes:r,desceu:i,vez:e.sopradas,voando:!0};g9=s,n(),_9=setTimeout(()=>{s.voando=!1,o(),_9=setTimeout(()=>{g9=null,n()},p9)},C9(a))}function E9(e,t){e.estado!==`jogando`||g9?.voando||(function(e){[e.vez,e.proxima]=[e.proxima,e.vez]}(e),g7(e),t())}function eS(e){let t=e.currentTarget.getBoundingClientRect(),n=100/t.width,r=(e.clientX-t.left)*n-b7.x,i=b7.y-(e.clientY-t.top)*n;return i<5?null:Math.min(Math.max(Math.atan2(r,i),-x7),x7)}function tS(e,t,n){!t.isPrimary||e.estado!==`jogando`||t.pointerType!==`mouse`&&t.buttons===0||(h9=eS(t),n())}function nS(e,t,n){if(!t.isPrimary||t.button!==0)return;let r=eS(t);r===null?(h9=null,n()):T9(e,r,n)}function rS(e){let t=h7(),n=j(m7);return R({jogo:`bolhas`,classe:`bh`,nome:`Bolhas`,regra:`Mire com o dedo e solte: o polvo sopra a bolha, que pode bater nas paredes. Três ou mais iguais juntas estouram, e o que fica solto cai. Limpe tudo antes que as bolhas passem da linha.`,continuar:t!==null&&t.estado===`jogando`&&t.sopradas>0?{href:`#/bolhas/jogar`,texto:`Continuar: ${N(s9(t),`bolha`,`bolhas`)} no teto`}:null,escolhas:Object.keys(_7).map(t=>{let r=n[t];return{id:t,nome:l9[t],detalhe:r===void 0?`${_7[t].cores} cores`:`em ${N(r,`sopro`,`sopros`)}`,escolher:()=>x9(t,e)}})})}var iS=e=>C`<use href=${`#bh-${e}`} transform="scale(0.1)"></use>`,aS=(e,t)=>e.map((e,n)=>{if(e===0)return w;let[r,i]=T7(n,t);return C`<g class="bh__bolha" style=${`transform:translate(${r}px, ${i}px)`}>${iS(e)}</g>`});function oS({sopro:e,antes:t,desceu:n}){let r=(r,i)=>{let[a,o]=T7(r,n);return C`<g class=${i} transform=${`translate(${a} ${o})`}
      ><g>${iS(r===e.casa?e.cor:t[r])}</g></g>`};return C`${e.estouram.map(e=>r(e,`bh__estoura`))}
    ${e.caem.map(e=>r(e,`bh__cai`))}`}function sS(e,t){let n=g9?.voando??!1,r=n&&g9!==null?g9.antes:e.casas,i=n&&g9!==null?g9.desceu:e.desceu,a=r.filter(e=>e!==0).length,o=e.estado!==`jogando`&&!n;return S`<main class="jg bh" data-jogo="bolhas">
    ${L(`#/bolhas`,`Menu`,N(a,`bolha`,`bolhas`),N(e.sopradas,`sopro`,`sopros`))}
    <svg
      class="bh__mar jg__toque"
      style=${`--razao:${100/u9}`}
      viewBox="0 0 ${100} ${u9}"
      role="img"
      aria-label=${`Bolhas no teto: ${a}.`}
      data-bolhas=${a}
      data-sopradas=${e.sopradas}
      ?data-ocupado=${n}
      @pointerdown=${n=>tS(e,n,t)}
      @pointermove=${n=>tS(e,n,t)}
      @pointerup=${n=>nS(e,n,t)}
      @pointerleave=${()=>{h9=null,t()}}
    >
      <defs>${f7([],()=>cl.map((e,t)=>C`<g id=${`bh-${t+1}`}>${e}</g>`))}</defs>
      <rect class="bh__fundo" y=${y7} width=${100} height=${u9-y7}></rect>
      <rect class="bh__teto" y="-2" width=${100} height=${T7(0,i)[1]-5+2} rx="1.5"></rect>
      <line class="bh__linha" x1="0" x2=${100} y1=${y7} y2=${y7}></line>
      ${aS(r,i)}
      ${h9===null||n||o?w:function(e,t){let{caminho:n}=r9(e,t),r=e.nivel!==`dificil`,i=r?n:n.slice(0,2),[a,o]=n.at(-1);return C`<polyline class="bh__guia" points=${i.map(([e,t])=>`${e},${t}`).join(` `)}></polyline>
    ${r?C`<g class="bh__sombra" transform=${`translate(${a} ${o})`}>${iS(e.vez)}</g>`:w}`}(e,h9)}
      ${g9===null||n?w:wa(g9.vez,oS(g9))}
      <g transform=${`translate(${b7.x} ${b7.y+11.5}) scale(0.24)`}>${ll}</g>
      ${o?w:C`<g transform=${`translate(${b7.x} ${b7.y})`}>${iS(e.vez)}</g>
              <g class="bh__proxima" @pointerup=${n=>{n.stopPropagation(),E9(e,t)}}>
                <rect x=${d9.x-12} y=${d9.y-9} width="24" height="20" rx="5"></rect>
                <g transform=${`translate(${d9.x} ${d9.y-1.6}) scale(0.8)`}>${iS(e.proxima)}</g>
                <text x=${d9.x} y=${d9.y+8.4}>depois</text>
              </g>
              <g class="bh__folga">
                ${Array.from({length:_7[e.nivel].folga},(t,n)=>C`<circle cx=${77+n%4*5.4} cy=${d9.y-5+Math.floor(n/4)*5} r="1.9"
                      ?data-gasta=${n>=e.folga}></circle>`)}
                <text x="85.1" y=${d9.y+8.4}>até descer</text>
              </g>`}
      ${n&&g9!==null?C`<g class="bh__voo" style=${`transform:translate(${b7.x}px, ${b7.y}px)`}>${iS(g9.sopro.cor)}</g>`:w}
    </svg>
    ${o?B(e.estado===`ganhou`?`Tudo limpo!`:`As bolhas passaram da linha`,e.estado===`ganhou`?`Em ${N(e.sopradas,`sopro`,`sopros`)}${y9?`, o seu recorde`:``}.`:`Ainda havia ${N(a,`bolha`,`bolhas`)} no teto.`,`Jogar outra`,()=>x9(e.nivel,t),e.estado===`ganhou`?{jogo:`bolhas`,texto:`Limpei o teto das Bolhas no ${l9[e.nivel]}, com ${N(e.sopradas,`sopro`,`sopros`)}.`}:null):S`<p class="jg__aviso jg__largura" role="status">${v9}</p>
            <div class="jg__acoes jg__largura">
              ${z(`trocar`,`Trocar a bolha`,()=>E9(e,t))}
            </div>`}
  </main>`}var cS={id:`bolhas`,nome:`Bolhas`,frase:`Mire, sopre e estoure três iguais até limpar o teto.`,grupo:`Reflexo`,tela:(e,t)=>{let n=e===`jogar`?h7():null;return n===null?rS(t):sS(n,t)},esquecer:b9,tecla:(e,t)=>{let n=h7();if(n===null||n.estado!==`jogando`)return!1;if(e===`ArrowLeft`||e===`ArrowRight`)h9=Math.min(Math.max((h9??0)+(e===`ArrowLeft`?-.05:m9),-x7),x7),t();else if(e===`ArrowDown`)E9(n,t);else if(e===`ArrowUp`||e===` `&&!document.activeElement?.matches(`a, button`))T9(n,h9??0,t);else return!1;return!0}},lS=/[̀-ͯ]/g;function uS(e){return e.normalize(`NFD`).replace(lS,``)}var dS=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},fS=pa(class extends ma{constructor(e){if(super(e),e.type!==fa.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=Sa(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=ya(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=ya(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=ya(i[d],a[m]),va(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=ya(i[f],a[p]),va(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=dS(o,p,m),u=dS(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=va(e,i[d]);ya(t,a[p]),c[p]=t}else c[p]=ya(n,a[p]),va(e,i[d],n),i[t]=null;p++}else Ca(i[f]),f--}else Ca(i[d]),d++;for(;p<=m;){let t=va(e,c[m+1]);ya(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Ca(e)}return this.ut=o,xa(e,c),xi}}),pS=`jogos_bolo_recordes`,mS=112,hS=9,gS=130,_S=200,vS=1e3,yS=450,bS=900,xS=260,SS=700,CS=900,wS=`normal`,TS=null,ES=null;function eC(){ES?.parar(),TS=ES=null}var tC=e=>-(e+1)*11,nC=e=>e*e*(3-2*e);function rC(e,t){let n=TS;if(n===null||n.parada)return;let r=n.partida;if(r.acabou&&n.fim>1600)return;n.hora+=e,n.pousou+=e,tu(r,e),r.acabou&&(n.fim+=e),n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null),n.cheio!==null&&(n.cheio.idade+=e)>580&&(n.cheio=null),n.partindo!==null&&(n.partindo.idade+=e)>bS&&(n.partindo=null);for(let t of n.caindo)t.idade+=e;n.caindo=n.caindo.filter(e=>e.idade<1500);let i=1-Math.exp(-e/160);n.subiu+=(Math.max(0,-38-tC(Cl(r)))-n.subiu)*i,n.lado+=(xl(Sl(r))-n.lado)*i,t()}function iC(e){let t=TS;if(t===null)return;let n=t.partida,r=eu(n),{vai:i}=El(n),a=nu(n);if(a===null)return;let o=tC(r.numero);t.partindo={x:r.meio,y:o-hS,vai:i,idade:0},t.pousou=0,a.sobra!==null&&t.caindo.push({pedaco:a.sobra,y:o,para:Math.sign(r.meio-xl(Sl(n)))||1,idade:0});let s=Cl(n);if(a.tipo===`cheio`){t.cheio={idade:0,seguidos:n.seguidos};let e=n.seguidos>1?` ${n.seguidos} seguidos`:``;t.recado={texto:a.alargou?`O bolo cresceu!`:`Em cheio!${e}`,falta:vS}}else t.recado=s>0&&s%10==0?{texto:`${s} andares!`,falta:vS}:null;n.acabou&&(t.recado=null,t.recorde=n.pontos>0&&mm(`jogos_bolo_recordes`,n.ritmo,n.pontos),t.recorde&&I()),e()}function aC(e){eC(),TS={partida:Tl(wS,Math.random),parada:!0,comecou:!1,recorde:!1,hora:0,subiu:0,lado:0,pousou:1e4,cheio:null,recado:null,caindo:[],partindo:null,fim:0},ES=s5(t=>rC(t,e),()=>{TS!==null&&!TS.partida.acabou&&(TS.parada=!0),e()}),e()}function oC(e){TS===null||TS.partida.acabou||(TS.parada?(TS.parada=!1,TS.comecou=!0,e()):iC(e))}function sC(e){let t=j(pS);return R({jogo:`bolo`,classe:`bl`,nome:`Bolo de Andares`,regra:`O passarinho traz a camada, e o toque a solta em cima do bolo. O que ficar para fora cai. Em cheio vale mais, e 3 seguidos fazem o bolo crescer. Até onde ele chega?`,titulo:`Escolha o ritmo`,escolhas:Object.keys(fl).map(n=>{let r=t[n];return{id:n,nome:fl[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${is(r)}`,escolher:()=>function(e,t){eC(),wS=e,y(`bolo/jogar`),t()}(n,e)}})})}function cC(e,t){let{camadas:n}=e.partida,r=n.length-1,i=t?0:Math.max(0,Math.floor((e.subiu-130+mS)/11)-1);return fS(n.slice(i),e=>e.numero,t=>{let n=0,i=0;if(t.numero===r&&r>0&&!e.partida.acabou){n=-9*(1-Math.min(1,e.pousou/gS)**2);let t=(e.pousou-gS)/_S;t>0&&t<1&&!c6()&&(i=Math.sin(t*Math.PI)*.14)}let a=tC(t.numero)+11;return C`<g class="bl__camada" transform=${`translate(${t.meio.toFixed(2)} ${(a+n).toFixed(2)}) scale(1 ${(1-i).toFixed(3)}) translate(0 -11)`}
        >${f7([t],()=>lu(t))}</g>`})}var lC=e=>e.caindo.map(t=>{let n=e.partida.acabou&&t===e.caindo.at(-1),r=Math.max(0,t.idade-(n?0:gS))/1e3,i=n?-9:-9*(1-Math.min(1,t.idade/gS)**2),a=xl(t.pedaco),[o,s]=[a+t.para*r*16,t.y+i+xS*r*r/2];return C`<g transform=${`translate(${o.toFixed(2)} ${(s+5.5).toFixed(2)}) rotate(${(t.para*r*130).toFixed(1)}) translate(${(t.pedaco.meio-a).toFixed(2)} -5.5)`}
      >${f7([t.pedaco],()=>lu(t.pedaco))}</g>`});function uC(e){if(e.cheio===null||e.cheio.idade<gS)return w;let t=(e.cheio.idade-gS)/yS,n=Sl(e.partida),r=bl(n)/2,i=tC(n.numero),a=c6()?0:t*5;return C`<g transform=${`translate(${xl(n).toFixed(2)} ${i})`} opacity=${Math.max(0,1-t).toFixed(2)}>
    <rect x=${-r-1-a/2} y=${-1-a/2} width=${r*2+2+a} height=${13+a} rx="2.6" fill="none" stroke="#fff" stroke-width="1.5"></rect>
    ${[-1,1].flatMap(e=>[-3,4,11].map((t,n)=>C`<path d=${mu} fill=${n===1?`#fff`:`#ffe14d`}
          transform=${`translate(${e*(r+4+a*(n===1?2:1.3))} ${t}) scale(${n===1?1.1:.8})`}></path>`))}
  </g>`}function dC(e){let t=e.partida,n=t.acabou?null:eu(t),r=nC(Math.min(1,Math.max(0,(e.fim-SS)/CS))),i=(Cl(t)+1)*11+22,a=1+(Math.min(1,106/i)-1)*r,o=(Math.min(...t.camadas.map(e=>e.de))+Math.max(...t.camadas.map(e=>e.ate)))/2,s=e.lado+(o-e.lado)*r,c=mS+e.subiu*(1-r),l=Sl(t);return C`${od(e.subiu*(1-r*.5)/11)}
    <g transform=${`translate(55 ${c.toFixed(2)}) scale(${a.toFixed(4)}) translate(${(-s).toFixed(2)} 0)`}>
      ${e.subiu*(1-r)<40?f7([],()=>du):w}
      ${cC(e,t.acabou)}
      ${t.acabou&&r>0?C`<g transform=${`translate(${xl(l).toFixed(2)} ${(tC(l.numero)-(1-r)*30).toFixed(2)}) scale(${(1.1/a).toFixed(3)})`} opacity=${r.toFixed(2)}>${fu}</g>`:w}
      ${lC(e)} ${uC(e)}
      ${e.partindo===null?w:C`<g transform=${`translate(${(e.partindo.x+e.partindo.vai*e.partindo.idade*.05).toFixed(2)} ${(e.partindo.y-(e.partindo.idade/1e3)**2*120).toFixed(2)})`}
              opacity=${(1-e.partindo.idade/bS).toFixed(2)}>${pu(5,e.partindo.vai,e.hora)}</g>`}
      ${n===null?w:C`<g class="bl__vez" transform=${`translate(${n.meio.toFixed(2)} ${tC(n.numero)-hS})`}>
              ${f7([n.numero],()=>lu(n))}${pu(bl(n),El(t).vai,e.hora)}</g>`}
    </g>`}function fC(e){TS===null&&aC(e);let t=TS,n=t.partida,r=Cl(n),i=n.acabou?null:t.parada?t.comecou?`Pausado: toque para seguir`:`Toque para começar`:t.recado?.texto??null,a=n.acabou&&t.fim>1240;return S`<main class="jg bl" data-jogo="bolo">
    ${L(`#/bolo`,`Menu`,N(r,`andar`,`andares`),N(n.pontos,`ponto`,`pontos`))}
    <div
      class="bl__area jg__toque"
      @pointerdown=${t=>{t.button===0&&oC(e)}}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div class="bl__moldura">
        <svg
          class="bl__cena"
          viewBox="0 0 ${110} ${130}"
          role="img"
          aria-label=${`O bolo, com ${N(r,`andar`,`andares`)}`}
          data-andares=${r}
          ?data-parada=${t.parada}
        >
          ${dC(t)}
        </svg>
        <p class="bl__recado" role="status" ?data-vazio=${i===null}>${i??w}</p>
      </div>
      ${n.acabou?w:S`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Jogar`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${a?B(t.recorde?`Recorde!`:`Está servido!`,`Um bolo de ${N(r,`andar`,`andares`)}, com ${n.cheios} em cheio: ${N(n.pontos,`ponto`,`pontos`)} no ritmo ${fl[n.ritmo][0]}.`,`De novo`,()=>aC(e),{jogo:`bolo`,texto:`Fiz um bolo de ${N(r,`andar`,`andares`)} no Bolo de Andares, com ${N(n.pontos,`ponto`,`pontos`)}.`}):w}
  </main>`}var pC=new Set([` `,`ArrowDown`]),mC={id:`bolo`,nome:`Bolo de Andares`,frase:`Um toque solta a camada: empilhe até as estrelas.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?fC(t):sC(t),esquecer:eC,tecla:(e,t)=>TS===null||TS.partida.acabou||!pC.has(e)?!1:(oC(t),!0)},hC=`jogos_cacapalavras_partida`,gC=`jogos_cacapalavras_tempos`,_C=`jogos_cacapalavras_tema`,vC=()=>O(hC),yC=e=>k(hC,e),bC=()=>O(_C),xC=e=>k(_C,e),SC=[1,0],CC=[0,1],wC=[SC,CC,[1,1],[1,-1]],TC=[...wC,...wC.map(([e,t])=>[-e,-t])],EC={facil:{lado:8,palavras:6,passos:[SC,CC]},medio:{lado:10,palavras:9,passos:wC},dificil:{lado:12,palavras:12,passos:TC}},ew=e=>uS(e).toUpperCase();function tw(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function nw(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of TC)for(let n=1;n<r;n+=1){let c=tw(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}function rw(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of TC)tw(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function iw(e,t,n,r){for(let[i,a]of TC)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&tw(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var aw=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,ow=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function sw(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[M(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=tw(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[M(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function cw(e,t,n,r){let i=[];for(let a of hm(e.palavras,r)){if(i.length===t)break;let e=ew(a),r=i.map(ew).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}function lw(e,t,n){let{lado:r,palavras:i,passos:a}=EC[e];for(;;){let o=cw(t,i,r,n),s=o.map(ew),c=sw(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...ow];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=hm([...aw],n).find(t=>(l[e]=t,!d.some(t=>iw(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>rw(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}var uw=e=>e.palavras.every(e=>e.achada);function dw(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}var fw=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),pw=[fw(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),fw(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),fw(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),fw(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),fw(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),fw(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),fw(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),fw(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),fw(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),fw(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),fw(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),fw(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],mw={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},hw=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],gw=null,_w=null,vw=!1,yw=0;function bw(){_w=gw=null,vw=!1,yw=0}var xw=e=>pw.find(t=>t.id===e);function Sw(e,t){yC(lw(e,xw(bC())??pw[M(pw.length,Math.random)],Math.random)),bw(),y(`cacapalavras/jogar`),t()}function Cw(e,t,n){gw=null,dw(e,t,n)!==null&&(uw(e)&&(e.dicas===0&&(vw=pm(gC,e.nivel,e.segundos)),I()),yC(e))}function ww(e,t,n){n===null?gw={de:t,ate:t,dedo:!1}:n===t?gw=null:Cw(e,n,t)}function Tw(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function Ew(e,t,n){if(uw(e)||t.button!==0)return;let{lado:r}=EC[e.nivel],[i,a]=Tw(t,r);t.currentTarget.setPointerCapture(t.pointerId),_w=gw===null?null:gw.de;let o=a*r+i;yw=o,gw={de:o,ate:o,dedo:!0},n()}function eT(e,t,n){if(!gw?.dedo)return;let{lado:r}=EC[e.nivel],i=nw(gw.de,...Tw(t,r),r);i!==gw.ate&&(_w=null,gw.ate=i,n())}function tT(e,t){if(!gw?.dedo)return;let{de:n,ate:r}=gw;n===r?ww(e,n,_w):Cw(e,n,r),_w=null,t()}function nT(e){let t=vC(),n=j(gC),r=xw(bC())?.id??null;return R({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!uw(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${xw(t.tema)?.nome??``}, ${mw[t.nivel][0]}`}:null,escolhas:Object.keys(EC).map(t=>{let r=n[t];return{id:t,nome:mw[t][0],detalhe:r===void 0?mw[t][1]:A(r),escolher:()=>Sw(t,e)}}),extra:S`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...pw].map(t=>S`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{xC(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}function rT(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return C`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var iT=e=>[e.casas[0],e.casas.at(-1)];function aT(e,t){let{lado:n}=EC[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return S`<main class="jg cp" data-jogo="cacapalavras">
    ${L(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,A(e.segundos))}
    <h1 class="cp__tema">${xw(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>Ew(e,n,t)}
      @pointermove=${n=>eT(e,n,t)}
      @pointerup=${()=>tT(e,t)}
      @pointercancel=${()=>{gw=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?rT(...iT(e),n,hw[t%hw.length]):w)}
        ${gw===null?w:rT(gw.de,gw.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>S`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===yw?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||uw(e)||(ww(e,a,gw?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>S`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${hw[t%hw.length]}`}
          >
            ${e.nome}${e.achada?S`<span class="cp__oculto">, achada</span>`:w}
          </li>`)}
    </ul>
    ${uw(e)?B(`Achou todas!`,`Em ${A(e.segundos)}${vw?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>Sw(e.nivel,t),{jogo:`cacapalavras`,texto:`Achei as ${e.palavras.length} palavras do Caça-palavras em ${A(e.segundos)}, no ${mw[e.nivel][0]}.`}):S`<div class="jg__acoes jg__largura">
            ${z(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==gw?.de)??r[0];if(n===void 0)return;let i=n.casas[0];gw={de:i,ate:i,dedo:!1},yw=i,e.dicas+=1,yC(e),t()})}
          </div>`}
  </main>`}var oT={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?vC():null;return n===null?nT(t):aT(n,t)},esquecer:bw,bater:()=>{let e=vC();return e===null||uw(e)?!1:(e.segundos+=1,yC(e),!0)},tecla:(e,t)=>{let n=vC(),r=e.startsWith(`Arrow`)?w3(e):null;if(n===null||r===null)return!1;let{lado:i}=EC[n.nivel],a=S3(yw,r,i,i);return a!==null&&(yw=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},sT=`jogos_caixas_partida`,cT=`jogos_caixas_tempos`,lT=()=>O(sT),uT=e=>k(sT,e),dT={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},fT=[`cima`,`direita`,`baixo`,`esquerda`],pT=e=>(e+2)%4,mT=e=>e.caixas.every(t=>e.alvos.includes(t)),hT=(e,t)=>t!==null&&!e.paredes.includes(t);function gT(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of fT){let a=S3(i,t,e.largura,e.altura);!hT(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function _T(e,t){let n=gT(e,t);return n!==null&&(e.gente=t),n}function vT(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=S3(r,fT[pT(fT.indexOf(n))],e.largura,e.altura),a=S3(r,n,e.largura,e.altura);if(!hT(e,i)||!hT(e,a)||e.caixas.includes(a))return null;let o=gT(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function yT(e,t){let n=S3(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?vT(e,[r,t]):_T(e,n)}function bT(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function xT(e){let t=e.feitas.slice(0,-1);bT(e);for(let n of t)vT(e,n)}var ST=64;function CT(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>hT(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>fT.map(r=>n.get(S3(t,r,e.largura,e.altura)??-1)??-1))}}function wT({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var TT=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*ST+t,0)*ST+t;function ET(e,t){let n=[],r=Math.floor(e/ST);for(let e=0;e<t;e+=1)n.unshift(r%ST),r=Math.floor(r/ST);return{caixas:n,pedaco:e%ST}}var eE=(e,t,n)=>(e*ST+t)*4+n,tE=e=>Math.floor(e/256),nE=e=>Math.floor(e/4)%ST;function rE(e,t=1/0){let n=CT(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=TT(u,wT(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=tE(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=ET(e,r);i.fill(0);for(let e of d)i[e]=1;wT(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=TT(d.map(t=>t===e?r:t),wT(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,eE(u,r,pT(t))),l.push(p))}}return c}function iE(e,t){let n=CT(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(TT(i,wT(n,r,a,o,[])));return s===void 0||tE(s)===0?null:[i.indexOf(nE(s)),fT[s%4]]}function aE(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return wT(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}function oE(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=M(i,t);a.add(e);let o=S3(e,fT[M(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=CT(o);if(!aE(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[M(s.casas.length,t)]);return{...o,alvos:[...c]}}var sE=40,cE=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function lE(e,t){let n=0,r=null;for(let i=iE(e,t);i!==null;i=iE(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,vT(e,i);return bT(e),n}function uE(e,t){let n=dT[e];for(;;){let r=oE(n,t);if(r===null)continue;let{casas:i}=CT(r),a=rE(r,n.ate),o=[...a].filter(([,e])=>tE(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<sE&&o.length>0;l+=1){let[l,u]=o[M(o.length,t)],{caixas:d,pedaco:f}=ET(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=cE(e,r,p,tE(u)),ee=lE(m,a);ee<=c||(s=m,c=ee)}if(s!==null)return s}}var dE={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},fE=40,pE=12,mE=55,hE=.6,gE={direita:0,baixo:90,esquerda:180,cima:270},_E=null,vE=null,yE=null,bE=``,xE=!1;function SE(){yE=vE=_E=null,bE=``,xE=!1}function CE(e,t){uT(uE(e,Math.random)),SE(),y(`caixas/jogar`),t()}var wE=(e,t)=>`translate(${(t%e.largura+.5)*fE}px, ${(Math.floor(t/e.largura)+.5)*fE}px)`;function TE(e,t,n,r){if(c6()||n.length===0)return;let i=Math.min(n.length*mE,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:wE(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}function EE(e,t,n){if(mT(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(bE=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(vE=null),mT(e)&&(e.dicas===0&&(xE=pm(cT,e.nivel,e.segundos)),I()),uT(e),TE(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function eD(e,t,n){t(e),vE=null,bE=``,uT(e),n()}function tD(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*fE+24)/n.width;return[((t.clientX-n.left)*r-pE)/fE,((t.clientY-n.top)*r-pE)/fE]}var nD=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t);function rD(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=tD(e,t),i=nD(e,n,r);_E={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}function iD(e,t,n){if(_E===null||!t.isPrimary)return;let[r,i]=tD(e,t),a=r-_E.x,o=i-_E.y;if(Math.max(Math.abs(a),Math.abs(o))<hE)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=_E,u=Math.sign(s?a:o);_E={x:s?_E.x+u:r,y:s?i:_E.y+u,caixa:l,andou:!0},l<0?EE(e,e=>yT(e,c),n):!EE(e,e=>vT(e,[l,c]),n)&&!mT(e)&&(bE=`Não dá para empurrar esta caixa para esse lado.`)}function aD(e,t,n){let r=_E;if(_E=null,r===null||r.andou||mT(e))return;if(r.caixa>=0){let t=vE;t?.[0]===r.caixa?EE(e,e=>vT(e,t),n):(bE=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=nD(e,...tD(e,t));i===null||e.paredes.includes(i)||EE(e,e=>_T(e,i),n)||(bE=`O castor não chega lá: há caixa no caminho.`)}function oD(e){let t=lT(),n=j(cT);return R({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!mT(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${dE[t.nivel]}`}:null,escolhas:Object.keys(dT).map(t=>{let r=n[t];return{id:t,nome:dE[t],detalhe:r===void 0?`${dT[t].caixas} caixas`:A(r),escolher:()=>CE(t,e)}})})}function sD(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*fE,i=Math.floor(n/e.largura)*fE;return e.paredes.includes(n)?C`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:C`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}function cD(e,t){let n=e.largura*fE+24,r=e.altura*fE+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=N(e.feitas.length,`empurrão`,`empurrões`);return S`<main class="jg ec" data-jogo="caixas">
    ${L(`#/caixas`,`Menu`,a,A(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>rD(e,t)}
      @pointermove=${n=>iD(e,n,t)}
      @pointerup=${n=>aD(e,n,t)}
      @pointercancel=${()=>{_E=null}}
    >
      ${sD(e)}
      ${e.alvos.map(t=>C`<g style=${`transform:${wE(e,t)}`}>${ld}</g>`)}
      ${e.caixas.map((t,n)=>C`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${vE?.[0]===n}
            style=${`transform:${wE(e,t)}`}>${cd(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${wE(e,e.gente)}`}>${ud}</g>
      ${vE===null?w:C`<g class="ec__seta" style=${`transform:${wE(e,e.caixas[vE[0]])}`}>
              <g transform=${`rotate(${gE[vE[1]]}) translate(22 0)`}>${dd}</g></g>`}
    </svg>
    ${mT(e)?B(`Tudo no lugar!`,`Em ${A(e.segundos)}${xE?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>CE(e.nivel,t),{jogo:`caixas`,texto:`Arrumei o depósito do Empurra-caixa no ${dE[e.nivel]}, com ${a}, em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${bE}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>eD(e,xT,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){yE??=rE(e),vE=iE(e,yE),bE=vE===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,uT(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>eD(e,bT,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var lD={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?lT():null;return n===null?oD(t):cD(n,t)},esquecer:SE,bater:()=>{let e=lT();return e===null||mT(e)?!1:(e.segundos+=1,uT(e),!0)},tecla:(e,t)=>{let n=lT(),r=w3(e);return n===null||r===null?!1:(EE(n,e=>yT(e,r),t),!0)}},uD=`jogos_cobrinha_recordes`,dD={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function fD(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[M(n.length,t)]??-1}function pD(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=S3(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),i||e.estrela.passos<=0)&&(e.estrela=null),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=fD(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:fD(n,t),passos:40})}}var mD=(e,t)=>Math.max(e*.55,e-t*3),hD={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},gD=`normal`,_D=null,vD=null;function yD(){vD?.parar(),_D=vD=null}function bD(e){vD?.parar(),_D={jogo:function(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:fD(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}(Math.random),parada:!0,sobra:0,recorde:!1},vD=s5(t=>{let n=_D;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=mD(hD[gD][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,pD(n.jogo,Math.random),n.jogo.morta&&(n.recorde=mm(uD,gD,n.jogo.pontos)),n.recorde&&I(),e())},()=>{_D!==null&&(_D.parada=!0),e()}),e()}function xD(e,t){_D===null||_D.jogo.morta||(_D.parada=!1,function(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==dD[n]&&e.fila.push(t)}(_D.jogo,e),t())}function SD(e){let t=j(uD);return R({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(hD).map(n=>{let r=t[n];return{id:n,nome:hD[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>function(e,t){gD=e,yD(),y(`cobrinha/jogar`),t()}(n,e)}})})}var CD=e=>[e%15+.5,Math.floor(e/15)+.5],wD=(e,t)=>C`<g transform=${`translate(${CD(e).join(` `)})`}>${t}</g>`,TD=C`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,ED=C`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,eO={direita:0,baixo:90,esquerda:180,cima:270};function tO(e,t){return C`<polyline class="cb__corpo" points=${e.map(e=>CD(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:C`<circle class="cb__mancha" cx=${CD(e)[0]} cy=${CD(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${CD(e[0]).join(` `)}) rotate(${eO[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>C`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}function nO(e){_D===null&&bD(e);let t=_D,n=t.jogo,r=E3(t=>xD(t,e));return S`<main class="jg cb" data-jogo="cobrinha">
    ${L(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,hD[gD][0])}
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
      ${wD(n.comida,TD)} ${n.estrela===null?``:wD(n.estrela.casa,ED)}
      ${tO(n.corpo,n.direcao)}
    </svg>
    ${n.morta?B(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>bD(e),{jogo:`cobrinha`,texto:`Fiz ${n.pontos} pontos na Cobrinha, e ela chegou a ${N(n.corpo.length,`casa`,`casas`)}.`}):S`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var rO={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?nO(t):SD(t),esquecer:yD,tecla:(e,t)=>{let n=w3(e);return n!==null&&(xD(n,t),!0)}},iO=`jogos_damas_partida`,aO=`jogos_damas_vitorias`,oO=()=>O(iO),sO=e=>k(iO,e),cO=e=>(Math.floor(e/8)+e)%2==1,lO=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),uO=e=>Math.sign(e);function dO(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of lO[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&uO(e[d])===-uO(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];dO(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function fO(e,t){let n=[];for(let r=0;r<64;r+=1)uO(e[r])===t&&dO(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(uO(i)!==t)continue;let a=Math.abs(i)===2;lO[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function pO(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?uO(r)*2:r,n}var mO=e=>({modo:e,casas:Array.from({length:64},(e,t)=>cO(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),hO=`Pp.bB`,gO=e=>e.map(e=>hO[e+2]).join(``),_O=e=>[...e].map(e=>hO.indexOf(e)-2);function vO(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:gO(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=pO(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=gO(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;fO(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}function yO(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=_O(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}var bO=-1e5;function xO(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=uO(r)*(320+o);else{let e=r>0?7-i:i;n+=uO(r)*(100+e*3+o+(e===0?10:0))}}return n*t}var SO=e=>e===1?-1:1;function CO(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=fO(e,t);if(o.length===0)return bO-n;if(n<=0&&o[0]?.tomadas.length===0)return xO(e,t);let s=-1/0;for(let c of o){let o=-CO(pO(e,c),SO(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function wO(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-CO(pO(e,s),SO(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var TO=1/3,EO=25e3,ek=14;function tk(e,t,n,r){let i=fO(e,t);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<TO)return o[0]??null;let s={nos:0,teto:EO};if(n!==`dificil`)return wO(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=ek;n+=1){let r=wO(e,t,o,n,s);if(r===null)break;c=r}return c}var nk={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},rk=600,ik=[],ak;function ok(){ik=[],clearTimeout(ak),ak=void 0}function sk(e,t){sO(mO(e)),ok(),y(`damas/jogar`),t()}var ck=e=>e.modo!==`dupla`&&e.vez!==1;function lk(e,t,n){if(ik=[],d6(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),vO(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=j(aO);k(aO,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&I(),sO(e),n()}function uk(e,t){e.estado===`jogando`&&ck(e)&&ak===void 0&&(ak=setTimeout(()=>{if(ak=void 0,e.modo===`dupla`)return;let n=tk(e.casas,e.vez,e.modo,Math.random);n!==null&&lk(e,n,t)},rk))}var dk=e=>e.filter(e=>e.de===ik[0]&&ik.slice(1).every((t,n)=>e.caminho[n]===t));function fk(e,t,n){if(e.estado!==`jogando`||ck(e))return;let r=fO(e.casas,e.vez),i=ik.length-1,a=i<0?[]:dk(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===ik.length){lk(e,o,n);return}ik=[...ik,t]}else ik=r.some(e=>e.de===t)?ik.length===1&&ik[0]===t?[]:[t]:[];n()}function pk(e){let t=oO(),n=j(aO);return R({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${nk[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(nk).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:N(r,`vitória`,`vitórias`);return{id:t,nome:nk[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>sk(t,e)}})})}var mk=S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,hk=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,gk=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`;function _k(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return S`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?mk:w}</span
  >`}function vk(e,t){if(ck(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return ik.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}function yk(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${nk[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return B(n,r,`Jogar outra`,()=>sk(e.modo,t),e.estado===`brancas`&&e.modo!==`dupla`?{jogo:`damas`,texto:`Ganhei do aparelho nas Damas, no ${nk[e.modo]}.`}:null)}function bk(e,t){uk(e,t);let n=e.estado===`jogando`,r=n&&!ck(e)?fO(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(ik.length===0?[]:dk(r).map(e=>e.caminho[ik.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return S`<main class="jg dm" data-jogo="damas">
    ${L(`#/damas`,`Menu`,nk[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!cO(r))return S`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:hk(n);return S`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${gk(r)}: ${s}`}
          aria-pressed=${ik[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&ik.length===0}
          ?data-alvo=${o}
          ?data-trilha=${ik.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>fk(e,r,t)}
        >
          ${n===0?w:_k(e,r)}
        </button>`})}
    </div>
    ${n?S`<p class="jg__aviso jg__largura" role="status">
            ${vk(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:yk(e,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{ok(),yO(e),sO(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}var xk={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?oO():null;return n===null?pk(t):bk(n,t)},esquecer:ok},Sk=`jogos_domino_partida`,Ck=`jogos_domino_jogadores`,wk=`jogos_domino_vitorias`,Tk=()=>O(Sk),Ek=e=>k(Sk,e),eA=()=>O(Ck)===4?4:2,tA=e=>k(Ck,e),nA=7,rA={simples:1,carroça:2,"lá-e-lô":3,cruzada:4,trancada:1},iA=Array.from({length:7},(e,t)=>Array.from({length:7-t},(e,n)=>[t,t+n])).flat(),aA=e=>e%2,oA=(e,t)=>e[0]===t[0]&&e[1]===t[1]||e[0]===t[1]&&e[1]===t[0],sA=e=>e[0]===e[1],cA=e=>e.reduce((e,[t,n])=>e+t+n,0),lA=e=>{let t=e.mesa[0],n=e.mesa.at(-1);return t===void 0||n===void 0?null:[t[0],n[1]]};function uA(e,t=e.maos[e.vez]){if(e.fim!==null)return[];let n=lA(e);if(n===null){let{saida:n}=e;return(n===null?t:t.filter(e=>oA(e,n))).map(e=>({pedra:e,ponta:`direita`}))}let[r,i]=n,a=e.esquerda<e.mesa.length-1-e.esquerda?`esquerda`:`direita`;return t.flatMap(e=>{if(r===i)return e.includes(r)?[{pedra:e,ponta:a}]:[];let t=[];return e.includes(r)&&t.push({pedra:e,ponta:`esquerda`}),e.includes(i)&&t.push({pedra:e,ponta:`direita`}),t})}var dA=e=>{e.vez=(e.vez+1)%e.maos.length};function fA(e){let t=[0,0];e.maos.forEach((e,n)=>{t[aA(n)]=t[aA(n)]+cA(e)});let[n,r]=t;e.fim={batida:`trancada`,quem:null,lado:n===r?null:n<r?0:1}}function pA(e,{pedra:t,ponta:n}){let r=lA(e),i=e.maos[e.vez];i.splice(i.findIndex(e=>oA(e,t)),1);let[a,o]=t;r===null?e.mesa.push(t):n===`direita`?e.mesa.push(a===r[1]?t:[o,a]):(e.mesa.unshift(o===r[0]?t:[o,a]),e.esquerda+=1),e.lances.push({quem:e.vez,pedra:t,ponta:n}),i.length===0?e.fim={batida:function(e,t){let n=t!==null&&e.includes(t[0])&&e.includes(t[1]);return sA(e)?n?`cruzada`:`carroça`:n?`lá-e-lô`:`simples`}(t,r),quem:e.vez,lado:aA(e.vez)}:dA(e)}function mA(e){if(e.fim===null||e.fim.lado===null)return;let t=e.fim.lado;e.placar[t]+=rA[e.fim.batida]}var hA=e=>e.placar.some(e=>e>=6);function gA(e,t){return uA(e).some(e=>e.ponta===t.ponta&&oA(e.pedra,t.pedra))?(pA(e,t),mA(e),!0):!1}function _A(e){if(e.fim!==null||uA(e).length>0)return!1;let t=e.vez,n=e.maos[t],r=0;for(;e.monte.length>0&&uA(e).length===0;)n.push(e.monte.pop()),r+=1;if(r>0&&e.lances.push({quem:t,comprou:r}),uA(e).length>0)return!0;e.lances.push({quem:t,passou:!0}),dA(e);let i=e.lances.filter(e=>!(`comprou`in e)).slice(-e.maos.length);return i.length===e.maos.length&&i.every(e=>`passou`in e)&&fA(e),!0}function vA(e){return _A(e)?(mA(e),!0):!1}var yA=e=>(sA(e)?100:0)+e[0]+e[1]+e[1]/10;function bA(e,t,n){let r=hm(iA,n),i=Array.from({length:e},(e,t)=>r.slice(t*nA,(t+1)*nA)),a=i.flat().reduce((e,t)=>yA(t)>yA(e)?t:e);return{maos:i,monte:r.slice(e*nA),mesa:[],esquerda:0,vez:t??i.findIndex(e=>e.includes(a)),lances:[],saida:t===null?a:null,fim:null}}function xA(e){let t=e.maos.map(()=>new Set),n={pontas:null};for(let r of e.lances){if(`pedra`in r){let[e,t]=r.pedra;n.pontas===null?n.pontas=[e,t]:r.ponta===`direita`?n.pontas[1]=e===n.pontas[1]?t:e:n.pontas[0]=t===n.pontas[0]?e:t;continue}let e=t[r.quem];`comprou`in r&&e.clear();for(let t of n.pontas??[])e.add(t)}return t}function SA(e,t,{pedra:n,ponta:r}){let i=lA(e),[a,o]=n,s=i?.[r===`direita`?0:1],c=i?.[+(r===`direita`)],l=c===void 0||a===c?o:a,u=t.filter(e=>!oA(e,n)&&(e.includes(l)||s!==void 0&&e.includes(s))).length;return(sA(n)?4+a/3:0)+(a+o)/4+u*1.5}function CA(e,t,n){let r=e.maos[e.vez],i=t[0],a=-1/0;for(let o of t){let t=SA(e,r,o)+n();t<=a||(a=t,i=o)}return i}function wA(e,t,n){let r=e.vez,i=e.maos.map((e,t)=>t===r?0:e.length),a=e.maos.map((e,t)=>t===r?[...e]:[]),o=[],s=hm([...e.maos.flatMap((e,t)=>t===r?[]:e),...e.monte],n),c=e=>i.flatMap((n,r)=>n>0&&!e.some(e=>t[r]?.has(e))?[r]:[]),l=s.map(e=>({pedra:e,n:c(e).length})).sort((e,t)=>e.n-t.n),u=e.monte.length,d=[];for(let{pedra:e}of l){let t=c(e),r=t.reduce((e,t)=>e+i[t],0),s=M(r+u,n);if(r+u===0){d.push(e);continue}if(s>=r){o.push(e),--u;continue}let l=s,f=t.find(e=>(l-=i[e])<0);a[f].push(e),i[f]=i[f]-1}for(let e of d){let t=i.findIndex(e=>e>0);t<0?o.push(e):(a[t].push(e),i[t]=i[t]-1)}return{...e,maos:a,monte:o,mesa:[...e.mesa],lances:[...e.lances]}}var TA=e=>({...e,maos:e.maos.map(e=>[...e]),monte:[...e.monte],mesa:[...e.mesa],lances:[...e.lances]}),EA=60;function ej(e,t,n){let r=aA(e.vez),i=xA(e),a=t.map(()=>0);for(let o=0;o<EA;o+=1){let o=wA(e,i,n);t.forEach((e,t)=>{let i=TA(o);for(pA(i,e);i.fim===null;){let e=uA(i);e.length===0?_A(i):pA(i,CA(i,e,n))}let{lado:s,batida:c}=i.fim;s!==null&&(a[t]=a[t]+(s===r?1:-1)*rA[c])})}return t[a.indexOf(Math.max(...a))]}function tj(e,t,n){let r=uA(e);return r.length===0?null:r.length===1?r[0]:t===`facil`?r[M(r.length,n)]:t===`medio`?CA(e,r,n):ej(e,r,n)}var nj=6,rj=3;function ij(e,t){let n=t,r=0,i=1,a=0;return e.map(e=>{let t=sA(e)?1:2;if(a===0&&i*n+t<=nj){let a={pedra:e,x:n+i*t/2,y:r,giro:(i>0?0:180)+(sA(e)?90:0)};return n+=i*t,a}let o={pedra:e,x:n+i/2,y:r+.5+a*2,giro:90};return(a+=1)===2&&(a=0,r+=rj,i=-i),o})}function aj({mesa:e,esquerda:t}){let n=e[t];if(n===void 0)return[];let r=sA(n),i=r?.5:1;return[...ij(e.slice(0,t).reverse().map(([e,t])=>[t,e]),i).map(({pedra:[e,t],x:n,y:r,giro:i})=>({pedra:[t,e],x:-n,y:-r,giro:i})).reverse(),{pedra:n,x:0,y:0,giro:r?90:0},...ij(e.slice(t+1),i)]}function oj(e,t,n){let[r,i]=t;if(n===`direita`){let n=e.mesa.at(-1)?.[1]===r||e.mesa.length===0?t:[i,r];return aj({mesa:[...e.mesa,n],esquerda:e.esquerda}).at(-1)}return aj({mesa:[e.mesa[0]?.[0]===i?t:[i,r],...e.mesa],esquerda:e.esquerda+1})[0]}function sj({x:e,y:t,giro:n}){let[r,i]=n%180==0?[2,1]:[1,2];return[e-r/2,t-i/2,r,i]}function cj(e){let t=e.map(sj),n=.5,r=Math.min(-6,...t.map(([e])=>e))-n,i=Math.max(nj,...t.map(([e,,t])=>e+t))+n,a=Math.min(-3,...t.map(([,e])=>e))-n,o=Math.max(3,...t.map(([,e,,t])=>e+t))+n;return`${r} ${a} ${i-r} ${o-a}`}var lj={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},uj=[{nome:`Gato`,artigo:`O`,cara:a4},{nome:`Cachorro`,artigo:`O`,cara:o4},{nome:`Coruja`,artigo:`A`,cara:s4}],dj={simples:`Batida simples`,carroça:`Batida de carroça`,"lá-e-lô":`Batida lá-e-lô, com a pedra que servia nas duas pontas`,cruzada:`Batida cruzada, com a carroça que servia nas duas pontas`,trancada:`Ninguém mais tinha pedra que servisse`},fj=900,pj=null,mj;function hj(){pj=null,clearTimeout(mj),mj=void 0}function gj(e,t,n){Ek(function(e,t,n){return{...bA(t,null,n),nivel:e,jogadores:t,placar:[0,0]}}(e,t,Math.random)),hj(),y(`domino/jogar`),n()}var _j=e=>uj[e-1],vj=e=>`${_j(e).artigo} ${_j(e).nome}`,yj=([e,t])=>`${e} e ${t}`;function bj(e,t){if(pj=null,hA(e)&&e.fim?.lado===0){let t=j(wk),n=`${e.jogadores}-${e.nivel}`;k(wk,{...t,[n]:(t[n]??0)+1}),I()}Ek(e),t()}function xj(e,t){e.fim===null&&e.vez!==0&&mj===void 0&&(mj=setTimeout(()=>{mj=void 0;let n=tj(e,e.nivel,Math.random);n===null?vA(e):gA(e,n),bj(e,t)},fj))}function Sj(e,t,n){e.vez===0&&gA(e,t)&&bj(e,n)}function Cj(e,t,n){if(e.vez!==0)return;let r=uA(e).filter(e=>oA(e.pedra,t)),i=r[0];if(r.length===1&&i!==void 0){Sj(e,i,n);return}let a=pj!==null&&oA(pj,t);pj=r.length===0||a?null:t,n()}function wj(e){let t=Tk(),n=eA(),r=j(wk);return R({jogo:`domino`,classe:`do`,nome:`Dominó`,regra:`Encoste a pedra na ponta de número igual e acabe com as suas primeiro. Ganha quem chega a 6 pontos: a batida simples vale 1, a de carroça 2, a lá-e-lô 3 e a cruzada 4.`,continuar:t!==null&&!hA(t)&&t.lances.length>0?{href:`#/domino/jogar`,texto:`Continuar: ${lj[t.nivel]}, ${t.placar[0]} × ${t.placar[1]}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="do__quantos jg__largura">
        ${[{n:2,texto:`Dois`,detalhe:`contra o Gato`},{n:4,texto:`Quatro`,detalhe:`você e o Cachorro`}].map(({n:t,texto:r,detalhe:i})=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${t}
              aria-pressed=${n===t}
              @click=${()=>{tA(t),e()}}
            >
              ${r}<small>${i}</small>
            </button>`)}
      </div>`,escolhas:Object.keys(lj).map(t=>{let i=r[`${n}-${t}`]??0;return{id:t,nome:lj[t],detalhe:i===0?`nenhuma vitória`:N(i,`vitória`,`vitórias`),escolher:()=>gj(t,n,e)}})})}function Tj(e,t){if(e.fim!==null)return e.fim.quem===t?`Bati!`:``;let n=e.lances.findLast(e=>e.quem===t);if(n===void 0||e.vez===t)return``;if(`passou`in n)return`Passei`;let r=e.lances.at(e.lances.lastIndexOf(n)-1);return r!==void 0&&`comprou`in r&&r.quem===t?`Comprei ${r.comprou}`:``}function Ej(e,t){let{nome:n,cara:r}=_j(t),i=e.maos[t],a=Tj(e,t);return S`<li
    class="do__cadeira"
    data-quem=${t}
    data-pedras=${i.length}
    aria-current=${e.fim===null&&e.vez===t?`true`:w}
  >
    <svg viewBox="-42 -42 84 76" aria-hidden="true">${r}</svg>
    <span>
      <strong>${n}</strong>
      <small
        >${e.fim===null?N(i.length,`pedra`,`pedras`):N(cA(i),`ponto`,`pontos`)}${aA(t)===0?`, parceiro`:``}</small
      >
    </span>
    ${a===``?w:S`<em class="do__balao">${a}</em>`}
  </li>`}var eM=({x:e,y:t,giro:n})=>`translate(${e} ${t}) rotate(${n}) scale(0.02)`,tM=([e,t])=>`${Math.min(e,t)}-${Math.max(e,t)}`;function nM(e,t){let n=aj(e),r=e.lances.findLast(e=>`pedra`in e),i=pj===null||e.vez!==0?[]:uA(e).filter(e=>pj!==null&&oA(e.pedra,pj)).flatMap(t=>{let n=oj(e,t.pedra,t.ponta);return n===void 0?[]:[{jogada:t,lugar:n}]});return S`<svg
    class="do__mesa"
    viewBox=${cj([...n,...i.map(({lugar:e})=>e)])}
    role="group"
    aria-label=${e.mesa.length===0?`A mesa, vazia.`:`A mesa: ${N(e.mesa.length,`pedra`,`pedras`)}, com as pontas ${e.mesa[0]?.[0]} e ${e.mesa.at(-1)?.[1]}.`}
    data-pedras=${e.mesa.length}
  >
    ${fS(n,({pedra:e})=>tM(e),e=>C`<g class="do__posta"
        ?data-ultima=${r!==void 0&&`pedra`in r&&oA(r.pedra,e.pedra)}
        ><g transform=${eM(e)}>${hd(e.pedra)}</g></g>`)}
    ${i.map(({jogada:n,lugar:r})=>{let[i,a,o,s]=sj(r);return C`<g class="do__ponta" role="button" tabindex="0" data-ponta=${n.ponta}
        aria-label=${`Pôr na ponta da ${n.ponta}`}
        @click=${()=>Sj(e,n,t)}
        @keydown=${r=>{(r.key===`Enter`||r.key===` `)&&(r.preventDefault(),Sj(e,n,t))}}>
        <g transform=${eM(r)}>${hd(r.pedra)}</g>
        <rect x=${i-.12} y=${a-.12} width=${o+.24} height=${s+.24} rx="0.28"></rect></g>`})}
  </svg>`}function rM(e,t){let n=e.maos[0],r=e.vez===0?uA(e).map(e=>tM(e.pedra)):[];return S`<div class="do__mao jg__largura" style=${`--colunas:${n.length<=7?n.length:Math.ceil(n.length/2)}`} role="group" aria-label="A sua mão">
    ${n.map(n=>{let i=r.includes(tM(n));return S`<button
        type="button"
        class="do__pedra"
        data-pedra=${tM(n)}
        aria-label=${`Pedra ${yj(n)}${i?`, serve`:``}`}
        aria-pressed=${pj!==null&&oA(pj,n)}
        ?data-serve=${i}
        ?disabled=${!i}
        @click=${()=>Cj(e,n,t)}
      >
        <svg viewBox="-26 -51 52 102" aria-hidden="true">
          <g transform="rotate(90)">${hd(n)}</g>
        </svg>
      </button>`})}
  </div>`}function iM(e,t){return e.vez===0?pj===null?t?e.monte.length>0?`Nenhuma pedra sua serve: compre do monte.`:`Nenhuma pedra sua serve: passe a vez.`:e.mesa.length===0?e.saida===null?`Você sai, com a pedra que quiser.`:`Você sai, com a pedra ${yj(e.saida)}.`:`A sua vez.`:`Ela serve nas duas pontas: toque na que você quer.`:`${vj(e.vez)} está pensando…`}function aM(e,t){let{batida:n,quem:r,lado:i}=e.fim,a=e.jogadores===4,o=i===0,s=i===null?`As mãos empataram, e ninguém marcou.`:`${N(rA[n],`ponto`,`pontos`)} para ${o?a?`a sua dupla`:`você`:a?`a outra dupla`:`o Gato`}.`,c=r===null?`Mesa trancada`:r===0?`Você bateu`:`${vj(r)} bateu`;return hA(e)?B(o?a?`A sua dupla ganhou!`:`Você ganhou!`:a?`A outra dupla ganhou`:`O Gato ganhou`,`${c}: ${s} A partida ficou em ${e.placar[0]} a ${e.placar[1]}.`,`Jogar outra`,()=>gj(e.nivel,e.jogadores,t),o?{jogo:`domino`,texto:`Ganhei ${a?`em dupla com o Cachorro`:`do Gato`} no Dominó, no ${lj[e.nivel]}: ${e.placar[0]} a ${e.placar[1]}.`}:null):B(r===0?`${c}!`:c,`${dj[n]}. ${s}`,`Próxima rodada`,()=>{Ek(function(e,t){let n=e.fim?.quem??null;return{...bA(e.jogadores,n,t),nivel:e.nivel,jogadores:e.jogadores,placar:e.placar}}(e,Math.random)),t()})}function oM(e,t){xj(e,t);let n=e.fim===null&&e.vez===0&&uA(e).length===0,r=e.monte.length>0;return S`<main class="jg do" data-jogo="domino">
    ${L(`#/domino`,`Menu`,`${e.placar[0]} × ${e.placar[1]}`,`até 6`)}
    <ul class="do__cadeiras jg__largura">
      ${e.maos.slice(1).map((t,n)=>Ej(e,n+1))}
    </ul>
    ${nM(e,t)} ${rM(e,t)}
    ${e.fim===null?S`<p class="jg__aviso jg__largura" role="status">${iM(e,n)}</p>
            <div class="jg__acoes jg__largura">
              ${z(`comprar`,e.jogadores===4||!r?`Passar`:`Comprar (${e.monte.length} no monte)`,()=>{vA(e)&&bj(e,t)},{desligado:!n,icone:r?`subir`:`passar`})}
            </div>`:aM(e,t)}
  </main>`}var sM={id:`domino`,nome:`Dominó`,frase:`Contra o Gato, ou em dupla com o Cachorro.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?Tk():null;return n===null?wj(t):oM(n,t)},esquecer:hj},cM=`jogos_escondido_partida`,lM=`jogos_escondido_galeria`,uM=`jogos_escondido_tempos`,dM=()=>O(cM),fM=e=>k(cM,e),pM=()=>O(lM)??[],mM={facil:8,medio:10,dificil:12},hM=e=>_d.filter(t=>t.linhas.length===mM[e]);function gM(e,t=!1){return e.linhas.flatMap(e=>t?[...e].reverse():[...e])}var _M=e=>_d.find(t=>t.nome===e.figura)??hM(e.nivel)[0],vM=e=>gM(_M(e),e.virada).map(e=>e!==`.`);function yM(e){let t=Array.from({length:e},(e,t)=>t);return[...t.map(n=>t.map(t=>n*e+t)),...t.map(n=>t.map(t=>t*e+n))]}function bM(e){let t=[];return e.forEach((n,r)=>{n&&(r>0&&e[r-1]?t.push(t.pop()+1):t.push(1))}),t}var xM=(e,t)=>yM(t).map(t=>bM(t.map(t=>e[t]))),SM=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);function CM(e,t){return yM(mM[e.nivel]).map((n,r)=>SM(bM(n.map(t=>e.casas[t]===1)),t[r]))}var wM=e=>CM(e,xM(vM(e),mM[e.nivel])).every(Boolean);function TM(e,t){let n=t.length,[r,i]=[Array.from({length:n},()=>!1),Array.from({length:n},()=>!1)],a=new Map,o=(s,c)=>{let l=s*16+c,u=a.get(l);if(u!==void 0)return u;let d=!1;if(s>=n)d=c===e.length;else{t[s]!==1&&o(s+1,c)&&(d=!0,i[s]=!0);let a=e[c];if(a!==void 0&&s+a<=n&&t[s+a]!==1&&t.slice(s,s+a).every(e=>e!==2)&&o(Math.min(s+a+1,n),c+1)){d=!0;for(let e=s;e<s+a;e+=1)r[e]=!0;s+a<n&&(i[s+a]=!0)}}return a.set(l,d),d};return o(0,0)?t.map((e,t)=>r[t]&&i[t]?0:r[t]?1:2):[...t]}function EM(e){let t=mM[e.nivel],n=vM(e),r=e.casas.findIndex((e,t)=>n[t]?e===2:e===1);if(r>=0)return{casa:r,trilho:null};let i=xM(n,t),a=[...e.casas];for(;;){let e=null,n=!1;if(yM(t).forEach((t,r)=>{let o=TM(i[r],t.map(e=>a[e]));t.forEach((t,i)=>{a[t]===0&&o[i]!==0&&(o[i]===1?e??={casa:t,trilho:r}:(a[t]=2,n=!0))})}),e!==null||!n)return e}}function eN(e,t,n){let r=t.filter(t=>e.casas[t]!==n);if(r.length===0)return!1;e.historico.push(r.map(t=>[t,e.casas[t]]));for(let t of r)e.casas[t]=n;return!0}var tN={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},nN={facil:4,medio:5,dificil:4},rN=.58,iN=null,aN=!1,oN=null,sN=``,cN=!1,lN=!1;function uN(){iN=null,aN=!1,oN=null,sN=``,lN=cN=!1}function dN(e,t){fM(function(e,t,n){let r=hM(e),i=r.filter(e=>!t.includes(e.nome)),a=i.length>0?i:r;return{nivel:e,figura:a[M(a.length,n)].nome,virada:n()<.5,casas:Array.from({length:mM[e]**2},()=>0),historico:[],dicas:0,segundos:0}}(e,pM(),Math.random)),uN(),y(`escondido/jogar`),t()}function fN(e,t){wM(e)&&(e.casas=e.casas.map(e=>e===1?e:0),e.historico=[],lN=function(e){let t=pM();return!t.includes(e)&&(k(lM,[...t,e]),!0)}(e.figura),e.dicas===0&&(cN=pm(uM,e.nivel,e.segundos)),I()),fM(e),t()}var pN=(e,t,n)=>{let r=n?2:1;return e.casas[t]===r?0:r},mN=(e,t)=>{let n=document.elementFromPoint(e,t)?.closest(`.es__casa`);return n?Number(n.dataset.i):null};function hN(e,t,n){let r=mM[e.nivel],[i,a]=[t.de%r,Math.floor(t.de/r)],[o,s]=[n%r,Math.floor(n/r)],c=Math.abs(o-i)>=Math.abs(s-a),l=c?o-i:s-a;return Array.from({length:Math.abs(l)+1},(e,t)=>{let n=t*Math.sign(l);return c?a*r+i+n:(a+n)*r+i}).filter(n=>e.casas[n]===t.antes)}function gN(e,t,n){if(wM(e)||!t.isPrimary||t.button!==0&&t.button!==2)return;let r=mN(t.clientX,t.clientY);r!==null&&(t.currentTarget.setPointerCapture(t.pointerId),iN={de:r,valor:pN(e,r,aN||t.button===2),antes:e.casas[r],casas:[r]},oN=null,sN=``,n())}function _N(e,t,n){if(iN===null||!t.isPrimary)return;let r=mN(t.clientX,t.clientY);r!==null&&(iN.casas=hN(e,iN,r),n())}function vN(e,t){if((oN=EM(e))===null)return;let n=mM[e.nivel];(function(e,t){e.dicas+=1,eN(e,[t.casa],+!!vM(e)[t.casa])})(e,oN),sN=oN.trilho===null?`Aqui havia um engano, e ele foi desfeito.`:oN.trilho<n?`A linha ${oN.trilho+1} já entrega esta casa.`:`A coluna ${oN.trilho-n+1} já entrega esta casa.`,fN(e,t)}function yN(){let e=new Set(pM());return S`<h2 class="jg__largura">A sua galeria: ${e.size} de ${_d.length}</h2>
    <ul class="es__galeria jg__largura">
      ${_d.map(t=>S`<li ?data-achada=${e.has(t.nome)}>
            ${e.has(t.nome)?function(e){let t=e.linhas.length;return S`<svg viewBox="0 0 ${t} ${t}" role="img" aria-label=${e.nome}>
    ${gM(e).map((e,n)=>e===`.`?w:C`<rect x=${n%t} y=${Math.floor(n/t)} width="1.03" height="1.03" fill=${gd[e]}></rect>`)}
  </svg>`}(t):S`<span aria-label="ainda escondida">?</span>`}
          </li>`)}
    </ul>`}function bN(e){let t=dM(),n=j(uM);return R({jogo:`escondido`,classe:`es`,nome:`Desenho Escondido`,regra:`Os números dizem quantas casas seguidas se pintam em cada linha e em cada coluna, na ordem. Entre um trecho e outro sobra ao menos uma casa vazia. Pinte as certas, e o desenho aparece. Nunca é preciso chutar.`,continuar:t!==null&&!wM(t)&&t.casas.some(e=>e!==0)?{href:`#/escondido/jogar`,texto:`Continuar: ${tN[t.nivel]}`}:null,escolhas:Object.keys(mM).map(t=>{let r=n[t];return{id:t,nome:tN[t],detalhe:r===void 0?`${mM[t]} por ${mM[t]}`:A(r),escolher:()=>dN(t,e)}}),extra:f7([pM().length],yN)})}var xN=e=>e.length===0?`nenhuma`:e.join(` e `),SN={0:`em branco`,1:`pintada`,2:`com xis`};function CN(e,t){let n=mM[e.nivel],r=xM(vM(e),n),i=CM(e,r),a=i.every(Boolean),o=gM(_M(e),e.virada),s=new Set(iN?.casas),c=nN[e.nivel],l=e=>Math.max(1,...r.slice(e,e+n).map(e=>e.length))*rN+.2,[u,d]=[l(0),l(n)],f=e=>S`<span
      class="es__pista"
      ?data-coluna=${e>=n}
      ?data-bate=${i[e]&&!a}
      ?data-dica=${oN?.trilho===e}
      aria-label=${`${e<n?`Linha`:`Coluna`} ${e%n+1}: ${xN(r[e])}`}
      >${r[e].map(e=>S`<b>${e}</b>`)}</span
    >`;return S`<main class="jg es" data-jogo="escondido">
    ${L(`#/escondido`,`Menu`,tN[e.nivel],A(e.segundos))}
    <div
      class="es__folha jg__toque"
      style=${`--casas:${u+n};--razao:${(u+n)/(d+n)};grid-template:${d}fr repeat(${n}, 1fr) / ${u}fr repeat(${n}, 1fr)`}
      ?data-pronta=${a}
      @pointerdown=${n=>gN(e,n,t)}
      @pointermove=${n=>_N(e,n,t)}
      @pointerup=${()=>function(e,t){let n=iN;iN=null,n!==null&&(eN(e,n.casas,n.valor),fN(e,t))}(e,t)}
      @pointercancel=${()=>{iN=null,t()}}
      @contextmenu=${e=>e.preventDefault()}
    >
      <span></span>
      ${Array.from({length:n},(e,t)=>f(n+t))}
      ${Array.from({length:n},(t,r)=>[f(r),...Array.from({length:n},(t,i)=>{let l=r*n+i,u=s.has(l)&&iN!==null?iN.valor:e.casas[l];return S`<button
            type="button"
            class="es__casa"
            tabindex=${a?-1:0}
            aria-label=${`Linha ${r+1}, coluna ${i+1}: ${SN[u]}`}
            data-i=${l}
            data-tem=${u}
            ?data-divide-x=${i%c===0&&i>0}
            ?data-divide-y=${r%c===0&&r>0}
            ?data-dica=${oN?.casa===l&&!a}
            style=${a?`--cor:${gd[o[l]]??`transparent`};--espera:${(i+r)*45}ms`:w}
          ></button>`})])}
    </div>
    ${a?B(`É ${e.figura}!`,`Em ${A(e.segundos)}${cN?`, o seu melhor tempo`:``}.${lN?` Já está na galeria, com ${N(pM().length,`desenho`,`desenhos`)}.`:``}`,`Descobrir outro`,()=>dN(e.nivel,t),{jogo:`escondido`,texto:`Descobri um Desenho Escondido no ${tN[e.nivel]} em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${sN}</p>
            <div class="jg__acoes jg__largura">
              ${z(`xis`,`Marcar xis`,()=>{aN=!aN,sN=aN?`O xis lembra você de que ali não se pinta.`:``,t()},{ligado:aN})}
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){for(let[t,n]of e.historico.pop()??[])e.casas[t]=n})(e),oN=null,sN=``,fN(e,t)},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>vN(e,t))}
            </div>`}
  </main>`}var wN={id:`escondido`,nome:`Desenho Escondido`,frase:`Siga os números, pinte as casas e veja o que aparece.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?dM():null;return n===null?bN(t):CN(n,t)},esquecer:uN,bater:()=>{let e=dM();return e===null||iN!==null||wM(e)?!1:(e.segundos+=1,fM(e),!0)},tecla:(e,t)=>{let n=dM();if(n===null||wM(n))return!1;let r=document.activeElement?.closest(`.es__casa`),i=r?Number(r.dataset.i):null,a=w3(e);if(a!==null){let e=mM[n.nivel],t=i===null?0:S3(i,a,e,e)??i;return document.querySelector(`.es__casa[data-i="${t}"]`)?.focus(),!0}let o=e.toLowerCase()===`x`;return i===null||!(o||e===` `||e===`Enter`)?!1:(oN=null,sN=``,eN(n,[i],pN(n,i,o)),fN(n,t),!0)}},TN=`jogos_feira_partida`,EN=`jogos_feira_sobras`,eP=()=>O(TN),tP=e=>k(TN,e),nP=56,rP={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},iP=new Set,aP=e=>e.pedidos.map(e=>e.faltam),oP=-1,sP=e=>e.pedidos.every(e=>e.faltam===0),cP=e=>sP(e)||e.trocas===0,lP=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function uP(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===oP?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function dP(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function fP(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<nP;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function pP(e,t){let n=new Set,r=new Map,i=uP(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:oP,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return fP(e,n),{saem:n,nascem:r}}function mP(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=pP(e,[t,n]);return r.saem.size===0?null:r}return fP(e,a),{saem:a,nascem:new Map}}var hP=(e,t,n)=>lP(t,n)&&mP(dP(e,t,n),t,n)!==null;function gP(e){let t=[];for(let n=0;n<nP;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<nP&&hP(e,n,r)&&t.push([n,r]);return t}function _P(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:M(t,n)};while(vP(r));if(uP(r).length===0&&gP(r).length>0)return r}}function vP(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function yP(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<nP;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:M(rP[e.nivel].produtos,i)}:s[t-c]}return a}function bP(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=rP[e],o=Array.from({length:nP},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(M(n,t));return{nivel:e,banca:_P(o,n,t),proxima:nP,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}function xP(e,t,n,r){if(cP(e)||!lP(t,n))return null;let i=dP(e.banca,t,n),a=mP(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:aP(e)}),i=yP(e,i,a,r),a=pP(i,[])}return o.push({banca:i,somem:iP,faltam:aP(e)}),gP(i).length===0&&(i=_P(i,rP[e.nivel].produtos,r),o.push({banca:i,somem:iP,faltam:aP(e)})),e.banca=i,o}function SP(e){let t=null,n=-1;for(let[r,i]of gP(e.banca)){let a=dP(e.banca,r,i),{saem:o,nascem:s}=mP(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}var CP={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},wP=260,TP=200,EP=.45,eF=.5,tF=null,nF=null,rF=0,iF=null,aF=null,oF=null,sF=null,cF=``,lF=!1;function uF(){clearTimeout(rF),sF=oF=aF=iF=nF=tF=null,cF=``,lF=!1}function dF(e,t){tP(bP(e,Math.random)),uF(),y(`feira/jogar`),t()}var fF=e=>new Set(e.map(e=>e.id));function pF(e,t,n,r){let[i,...a]=e;i===void 0?(tF=null,n(),r()):(tF={banca:i.banca,somem:new Set,faltam:t},r(),rF=window.setTimeout(()=>{nF=fF(i.banca),i.somem.size===0?pF(a,i.faltam,n,r):(tF=i,r(),rF=window.setTimeout(()=>pF(a,i.faltam,n,r),TP))},wP))}function mF(e,t,n){if(c6())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}function hF(e,t,n,r){if(tF!==null||cP(e))return;let i=aP(e);nF=fF(e.banca);let a=xP(e,t,n,Math.random);if(aF=null,r(),a===null){cF=`Essa troca não junta três iguais.`,mF(e,t,n);return}sF=null,cF=``,tP(e),sP(e)&&e.dicas===0&&(lF=mm(EN,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{sP(e)?I():o&&!cP(e)&&(cF=`Não havia mais troca: a banca foi misturada.`)};c6()?s():pF(a,i,s,r)}function gF(e,t,n){aF!==null&&lP(aF,t)?hF(e,aF,t,n):(aF=aF===t?null:t,cF=``,n())}function _F(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}function vF(e,t){if(t.button!==0||!t.isPrimary||tF!==null||cP(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=_F(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));oF=null,iF={casa:a*7+i,x:n,y:r}}function yF(e,t,n){if(iF===null||!t.isPrimary)return;let[r,i]=_F(t),a=r-iF.x,o=i-iF.y;if(Math.max(Math.abs(a),Math.abs(o))<EP)return;let{casa:s}=iF;iF=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*eF,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||hF(e,s,f*7+d,n)}var bF=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${xd(e)}</svg>`;function xF(e){let t=eP(),n=j(EN);return R({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!cP(t)&&t.trocas<rP[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${CP[t.nivel]}`}:null,escolhas:Object.keys(rP).map(t=>{let r=n[t],{pedidos:i,trocas:a}=rP[t];return{id:t,nome:CP[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>dF(t,e)}}),extra:S`<ul class="fe__forcas jg__largura">
      <li>
        ${bF({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${bF({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}var SF=e=>e?.forca===`sacola`?`sacola`:`${vd[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`;function CF({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)nF===null||nF.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return fS(n,({peca:e})=>e.id,({peca:e,casa:n})=>S`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??w}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${aF===n}
        ?data-cursor=${oF===n}
        ?data-dica=${sF?.includes(n)??!1}
        style=${`--queda:${nF?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${f7([e.tipo,e.forca],()=>bF(e))}</i
      >`)}function wF(e,t){let n=tF??{banca:e.banca,somem:new Set,faltam:aP(e)},r=cP(e)&&tF===null,i=aF??oF;return S`<main class="jg fe" data-jogo="feira">
    ${L(`#/feira`,`Menu`,N(e.trocas,`troca`,`trocas`),CP[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return S`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${bF({tipo:e})}
          <span aria-label=${`${vd[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${SF(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${aF===null?``:`, escolhida`}`}`}
      ?data-ocupada=${tF!==null}
      @pointerdown=${t=>vF(e,t)}
      @pointermove=${n=>yF(e,n,t)}
      @pointerup=${()=>function(e,t){let n=iF;iF=null,n!==null&&gF(e,n.casa,t)}(e,t)}
      @pointercancel=${()=>{iF=null}}
    >
      ${CF(n)}
    </div>
    ${r?sP(e)?B(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${N(e.trocas,`troca`,`trocas`)} de sobra`}${lF?`, o seu recorde`:``}.`,`Outro pedido`,()=>dF(e.nivel,t),{jogo:`feira`,texto:`Atendi o pedido da Feira no ${CP[e.nivel]}, ${e.trocas===0?`na última troca`:`com ${N(e.trocas,`troca`,`trocas`)} de sobra`}.`}):B(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${vd[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>dF(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${cF}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,`Dica`,()=>function(e,t){tF===null&&(sF=SP(e),aF=null,cF=`Troque as duas que brilham.`,e.dicas+=1,tP(e),t())}(e,t),{desligado:tF!==null})}
            </div>`}
  </main>`}var TF={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?eP():null;return n===null?xF(t):wF(n,t)},esquecer:uF,tecla:(e,t)=>{let n=eP();if(n===null||tF!==null||cP(n))return!1;if(e===`Enter`||e===` `)return oF===null||document.activeElement?.matches(`a, button`)?!1:(gF(n,oF,t),!0);let r=w3(e);if(r===null)return!1;let i=oF??31,a=oF===null?i:S3(i,r,7,8);return a===null||(oF=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),aF!==null&&lP(aF,a)&&hF(n,aF,a,t),t()),!0}},EF=`jogos_fliperama_recordes`,eI=[`esquerda`,`direita`],tI=1800,nI=`normal`,V=null,rI=null,iI=new Map;function aI(){rI?.parar(),V=rI=null,iI.clear()}var oI=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function sI(e,t){if(V===null||V.parada||sp(V.partida))return;let n=V.partida;V.recado!==null&&(V.recado.falta-=e)<=0&&(V.recado=null);for(let t of Tp(n,e,Math.random))V.recado={texto:oI(t,n),falta:tI},t===`festa`&&I();sp(n)&&(V.recado=null,V.recorde=mm(EF,n.ritmo,n.pontos),V.recorde&&I()),t()}function cI(e){aI(),V={partida:op(nI),parada:!1,recorde:!1,recado:null},rI=s5(t=>sI(t,e),()=>{V!==null&&(V.parada=!0),iI.clear(),lI(),e()}),e()}function lI(){if(V===null)return;let e=new Set(iI.values());for(let t of eI)dp(V.partida,t,e.has(t))}function uI(e,t){V===null||V.parada||sp(V.partida)||(iI.set(e,t),lI(),function(e){e.pronta&&!sp(e)&&(e.puxada??=0)}(V.partida))}function dI(e){iI.delete(e)&&V!==null&&(lI(),V.parada||pp(V.partida))}function fI(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),uI(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}function pI(e){let t=j(EF);return R({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(mf).map(n=>{let r=t[n];return{id:n,nome:mf[n].nome,detalhe:`${mf[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${is(r)}`,escolher:()=>function(e,t){aI(),nI=e,y(`fliperama/jogar`),t()}(n,e)}}),extra:S`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${am}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${im(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}var mI=pf.map(e=>C`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),hI=e=>eI.map(t=>{let{eixo:n,ponta:r}=up(e,t);return C`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${ef.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),gI=(e,t)=>C`<circle class="fl__bola" cx=${e} cy=${t} r=${Sd}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`;function _I(e){let t=lp(e),n=Td.y+Sd+t*7;return C`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!sp(e)?gI(Td.x,n-Sd):``}`}var vI=e=>C`
  ${sf.map(([t,n],r)=>C`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${am}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${cf.map((t,n)=>C`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${lf.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${nm}
  </g>
  <g transform=${`translate(${uf.x} ${uf.y})`}>${im(e.acesa)}</g>
  ${af.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return C`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${of-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${tm(r,i)}</g>`})}`;function yI(e){V===null&&cI(e);let t=V,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!sp(n)?`Segure e solte para lançar`:null);return S`<main class="jg fl" data-jogo="fliperama">
    ${L(`#/fliperama`,`Menu`,`${is(n.pontos)} pontos`,`Bola ${cp(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${fI}
      @pointerup=${e=>dI(e.pointerId)}
      @pointercancel=${e=>dI(e.pointerId)}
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
          ${f7([],()=>om)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${f7([],()=>mI)} ${vI(n)} ${_I(n)} ${hI(n)}
          ${n.bolas.map(e=>gI(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${sp(n)?w:S`<div class="fl__botoes">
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
    ${sp(n)?B(`Acabaram as bolas`,`${is(n.pontos)} pontos na velocidade ${mf[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>cI(e),{jogo:`fliperama`,texto:`Fiz ${is(n.pontos)} pontos no Fliperama, na velocidade ${mf[n.ritmo].nome}.`}):w}
  </main>`}var bI={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},xI={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?yI(t):pI(t),esquecer:aI,tecla:e=>{let t=bI[e.toLowerCase()];return t!==void 0&&(iI.has(e.toLowerCase())||uI(e.toLowerCase(),t),!0)},teclaSolta:e=>dI(e.toLowerCase())},SI=`jogos_frutas_partida`,CI=`jogos_frutas_recordes`;function wI(){let e=O(SI);return e===null?null:{...e,sacode:e.sacode??0,recarga:e.recarga??0,socorreu:e.socorreu??!1}}var TI=e=>k(SI,e),EI=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],eL=EI.length-1,tL=5,nL=100,rL=-10,iL=5,aL=6,oL=28e-5,sL=.22,cL=.35,lL=160,uL=500,dL=3e3,fL=.5,pL=.008,mL=3,hL=1e3,gL=4,_L=7e-4,vL=3e-4,yL=600,bL=.0015,xL=e=>{let t=EI[e.tipo];return e.cresce<=0?t:t-(t-(EI[e.tipo-1]??t))*(e.cresce/lL)},SL=e=>e===eL?nL:(e+1)*(e+2)/2,CL=e=>({frutas:[],vez:0,proxima:M(tL,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,sacode:0,recarga:0,socorreu:!1,acabou:!1}),wL=(e,t,n)=>Math.min(n,Math.max(t,e));function TL(e,t){let n=EI[e.vez];e.mao=wL(t,n,100-n)}function EL(e){let t=EI[e.vez];return e.frutas.every(n=>n.vy>pL||Math.hypot(n.x-e.mao,n.y-11)>(t+xL(n))*.9)}function eR(e,t){if(e.acabou||e.espera>0||e.sacode>0||(TL(e,e.mao),!EL(e)))return!1;let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:wL(n,EI[e.vez],100-EI[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=M(tL,t),TL(e,e.mao),e.espera=uL,e.quieta=0,e.recarga=Math.max(0,e.recarga-1),!0}var tR=e=>!e.acabou&&e.sacode===0&&e.recarga===0&&e.frutas.length>0,nR=e=>e.sacode===0?0:Math.sin((1-e.sacode/hL)*Math.PI*2*gL),rR=e=>Math.max(0,...e.frutas.map(e=>e.acima));function iR(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=n,u=(e.f.x-e.x)*c+(e.f.y-e.y)*l-e.r*(e.f.a-e.a);t!==null&&(u-=(t.f.x-t.x)*c+(t.f.y-t.y)*l+t.r*(t.f.a-t.a));let d=cL*s,f=wL(u/(3*(a+o)),-d,d);e.f.x-=c*f*a,e.f.y-=l*f*a,e.f.a+=2*f*a/e.r,t!==null&&(t.f.x+=c*f*o,t.f.y+=l*f*o,t.f.a+=2*f*o/t.r)}function aR(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?iR(n,t,0,-1,o):iR(n,t,i/c,a/c,o-c)}n.f.x<n.r&&iR(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&iR(n,null,-1,0,n.f.x-(100-n.r)),n.f.y<n.r+rL&&iR(n,null,0,1,n.r+rL-n.f.y),n.f.y>140-n.r&&iR(n,null,0,-1,n.f.y-(140-n.r))}}function oR(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>xL(a)+xL(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=SL(a.tipo),a.tipo!==eL&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:lL,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}function sR(e){e.espera=Math.max(0,e.espera-iL);let t=nR(e),n=e.sacode===0?0:(1-t*t)*vL;e.sacode=Math.max(0,e.sacode-iL);let r=e.frutas.map(e=>{let r={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-iL),e.vx+=t*_L*iL,e.vy+=(oL-n)*iL,e.x+=e.vx*iL,e.y+=e.vy*iL,e.a+=e.va*iL;let i=xL(e);return{f:e,r:i,peso:i*i,...r}});for(let e=0;e<aL;e+=1)aR(r);let i=0;for(let{f:e,r:t,x:n,y:a,a:o}of r){e.x=wL(e.x,t,100-t),e.y=wL(e.y,t+rL,140-t),e.vx=(e.x-n)/iL,e.vy=(e.y-a)/iL,e.va=(e.a-o)/iL*.995;let r=Math.hypot(e.vx,e.vy);r>sL&&(e.vx*=sL/r,e.vy*=sL/r),i=Math.max(i,r)}let a=e.sacode===0&&i<pL&&r.every(({f:e})=>e.cresce===0);for(let{f:t,r:n}of r)t.y-n>=24?t.acima=0:e.sacode===0&&(t.acima+=a?iL:iL*fL);let o=oR(e),s=rR(e);if(e.sacode===0&&s===0)e.socorreu=!1;else if(o.length===0&&s>=3e3&&(a||s>=3e3*mL)){if(e.socorreu)e.acabou=!0;else{e.socorreu=!0,e.sacode=hL;for(let t of e.frutas)t.acima=0}}return e.quieta=o.length===0&&i<bL&&e.frutas.every(e=>e.acima===0)?e.quieta+iL:0,o}var cR=e=>!e.acabou&&(e.espera>0||e.sacode>0||e.frutas.length>0&&e.quieta<yL);function lR(e,t){let n=[];for(e.sobra+=t;e.sobra>=iL&&cR(e);)e.sobra-=iL,n.push(...sR(e));return cR(e)||(e.sobra=0),n}var uR=`caixote`,dR=4,fR=500,pR=null,mR=!1,hR=null;function gR(){hR?.parar(),pR=hR=null,mR=!1}function _R(e,t,n){if(!cR(e))return;let r=lR(e,t);e.acabou&&(mR=mm(CI,uR,e.pontos)),(r.length>0||e.acabou)&&TI(e),(mR||r.some(e=>e>=eL-1))&&I(),n()}function vR(e){gR(),TI(CL(Math.random)),y(`frutas/jogar`),e()}function yR(e,t){pR===null||pR.acabou||(TL(pR,e),t())}function bR(e){pR!==null&&eR(pR,Math.random)&&(TI(pR),e())}function xR(e){var t;pR!==null&&(t=pR,tR(t)&&(t.sacode=hL,t.recarga=12,t.quieta=0,1))&&(TI(pR),e())}function SR(e){if(e.acabou)return null;if(e.sacode>0)return e.socorreu?`Última chance: sacudindo!`:null;let t=rR(e);if(t<fR)return null;let n=Math.max(1,Math.ceil((dL-t)/1e3));return e.socorreu?`Ainda passa da linha: ${n}`:`Passou da linha: ${n}`}function CR(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var wR=()=>S`<div
    class="ft__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${dm.map(e=>e.nome).join(`, `)}.`}
  >
    ${f7([],()=>dm.map((e,t)=>fm(t)))}
  </div>`;function TR(e){let t=wI(),n=j(CI)[uR];return R({jogo:`frutas`,classe:`ft`,nome:`Frutas`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Sacuda o caixote para elas se ajeitarem. Se passarem da linha e não descerem nem sacudindo, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/frutas/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>vR(e)}],extra:wR()})}var ER=(e,t,n,r,i)=>C`<use
    href=${`#ft-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`;function ez(e){let t=pR??function(e){let t=wI()??CL(Math.random);return pR=t,hR=s5(n=>_R(t,n,e),e),t}(e),n=SR(t),r=EL(t),i=c6()?0:-nR(t);return S`<main class="jg ft" data-jogo="frutas">
    ${L(`#/frutas`,`Menu`,`${t.pontos} pontos`,S`<span class="ft__proxima" role="img" aria-label=${`Depois: ${dm[t.proxima]?.nome}`}
        >Depois ${fm(t.proxima)}</span
      >`)}
    <div class="ft__lugar" style=${`transform:translateX(${i}%) rotate(${i*.7}deg)`}>
    <svg
      class="ft__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${dm[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      ?data-sacudindo=${t.sacode>0}
      @pointerdown=${t=>yR(CR(t),e)}
      @pointermove=${t=>yR(CR(t),e)}
      @pointerup=${t=>{yR(CR(t),e),bR(e)}}
    >
      <defs>
        ${f7([],()=>dm.map((e,t)=>C`<g id=${`ft-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="ft__limite" ?data-perigo=${n!==null} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0||t.sacode>0?w:C`<line class="ft__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              <g opacity=${r?1:.4}>${ER(t.vez,t.mao,11,EI[t.vez],0)}</g>`}
      ${t.frutas.map(e=>ER(e.tipo,e.x,e.y,xL(e),e.a))}
    </svg>
    <p class="ft__recado" role="status" ?data-vazio=${n===null}>${n??w}</p>
    </div>
    ${t.acabou?B(`O caixote encheu`,`${t.pontos} pontos${mR?`, o seu recorde`:``}. A maior fruta: ${dm[t.maior]?.nome}.`,`De novo`,()=>vR(e),{jogo:`frutas`,texto:`Fiz ${t.pontos} pontos no Frutas. A maior fruta: ${dm[t.maior]?.nome}.`}):S`<div class="ft__pe jg__largura">
            ${wR()}
            ${z(`sacudir`,t.recarga===0?`Sacudir`:`Sacudir em ${t.recarga}`,()=>xR(e),{desligado:!tR(t)})}
          </div>`}
  </main>`}var tz={id:`frutas`,nome:`Frutas`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?ez(t):TR(t),esquecer:gR,tecla:(e,t)=>{if(pR===null||pR.acabou||e===` `&&document.activeElement?.matches(`a, button`))return!1;if(e===` `||e===`ArrowDown`)bR(t);else if(e.toLowerCase()===`s`)xR(t);else if(e===`ArrowLeft`)yR(pR.mao-dR,t);else if(e===`ArrowRight`)yR(pR.mao+dR,t);else return!1;return!0}},nz=`jogos_jardim_partida`,rz=`jogos_jardim_tempos`,iz=()=>O(nz),az=e=>k(nz,e),oz={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},sz=40,cz=400,lz=55,uz,dz=!1,fz=null,pz=``,mz=!1,hz=0;function gz(){clearTimeout(uz),dz=!1,fz=null,pz=``,mz=!1,hz=0}function _z(e,t){az(th(e,Math.random)),gz(),y(`jardim/jogar`),t()}function vz(e,t,n){let r=rh(e);fz=null,pz=``,t();let i=[...rh(e)].filter(([e])=>!r.has(e)).map(([,e])=>e);hz=i.length===0?0:Math.min(...i),ih(e)&&(e.dicas===0&&(mz=pm(rz,e.nivel,e.segundos)),I()),az(e),n()}function yz(e,t,n){ih(e)||vz(e,()=>{oh(e,t)||(pz=`Este está preso: segure de novo para soltar.`)},n)}function bz(e,t,n){ih(e)||(function(e,t){e.presos=e.presos.includes(t)?e.presos.filter(e=>e!==t):[...e.presos,t]}(e,t),pz=e.presos.includes(t)?`Preso: este não gira mais.`:`Solto.`,az(e),n())}function xz(e){let t=iz(),n=j(rz);return R({jogo:`jardim`,classe:`jd`,nome:`Jardim`,regra:`Toque nos canos para girar, e leve a água da fonte a todas as flores. Nenhum cano sobra nem vaza. Segure o dedo para prender o que já está certo.`,continuar:t!==null&&!ih(t)&&(t.historico.length>0||t.dicas>0)?{href:`#/jardim/jogar`,texto:`Continuar: ${oz[t.nivel]}`}:null,escolhas:Object.keys(gm).map(t=>{let r=n[t],{largura:i,altura:a}=gm[t];return{id:t,nome:oz[t],detalhe:r===void 0?`${i*a} canos`:A(r),escolher:()=>_z(t,e)}})})}var Sz=[`cima`,`direita`,`baixo`,`esquerda`];function Cz(e,t,n){let{largura:r}=gm[e.nivel],i=_m.flatMap((n,r)=>(nh(e,t)&n)===0?[]:[Sz[r]]),a=t===e.fonte?`Fonte`:ah(e,t)?`Flor`:`Cano`,o=e.presos.includes(t)?`, preso`:``;return`${a}, linha ${Math.floor(t/r)+1}, coluna ${t%r+1}: abre para ${i.join(` e `)}, ${n?`com água`:`sem água`}${o}`}var wz=C`${[-15,15].flatMap(e=>[-15,15].map(t=>C`<circle cx=${e} cy=${t} r="2.3" fill="#ffd83d" stroke="#8a5a00"></circle>`))}`;function Tz(e,t,n,r,i){let{largura:a}=gm[e.nivel],[o,s]=[t%a,Math.floor(t/a)],c=n!==void 0,l=c?Math.max(0,n-hz)*lz:0,u=e.presos.includes(t);return C`<g class="jd__casa" role="button" tabindex=${r?-1:0} data-casa=${t}
      data-giros=${e.giros[t]} ?data-par=${(o+s)%2==0} ?data-molhada=${c}
      ?data-preso=${u} ?data-dica=${fz===t}
      transform=${`translate(${(o+.5)*sz} ${(s+.5)*sz})`}
      style=${`--atraso:${l}ms`} aria-label=${Cz(e,t,c)}
      @click=${()=>{dz||yz(e,t,i),dz=!1}}
      @pointerdown=${n=>{dz=!1,clearTimeout(uz),n.button===0&&(uz=setTimeout(()=>{dz=!0,bz(e,t,i)},cz))}}
      @pointerup=${()=>clearTimeout(uz)}
      @pointerleave=${()=>clearTimeout(uz)}
      @pointercancel=${()=>clearTimeout(uz)}
      @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&bz(e,t,i)}}>
    <rect class="jd__terra" x="-20" y="-20" width="40" height="40"></rect>
    <g class="jd__cano" style=${`transform:rotate(${e.giros[t]*90}deg)`}>${lh(e.canos[t])}</g>
    ${u?wz:w}
    ${t===e.fonte?uh:ah(e,t)?C`<g class="jd__botao">${vh(t)}</g><g class="jd__flor">${_h(t)}</g>`:w}
  </g>`}function Ez(e,t){let{largura:n,altura:r}=gm[e.nivel],i=rh(e),a=ih(e),o=e.canos.flatMap((t,n)=>ah(e,n)?[n]:[]);return S`<main class="jg jd" data-jogo="jardim">
    ${L(`#/jardim`,`Menu`,`${o.filter(e=>i.has(e)).length} de ${o.length} flores`,A(e.segundos))}
    <svg
      class="jd__canteiro"
      style=${`--proporcao:${n/r}`}
      viewBox="0 0 ${n*sz} ${r*sz}"
      role="group"
      aria-label=${`O canteiro, de ${r} linhas por ${n} colunas`}
      ?data-pronto=${a}
    >
      ${e.canos.map((n,r)=>Tz(e,r,i.get(r),a,t))}
    </svg>
    ${a?B(`O jardim floriu!`,`Em ${A(e.segundos)}${mz?`, o seu melhor tempo`:``}.`,`Regar outro`,()=>_z(e.nivel,t),{jogo:`jardim`,texto:`Fiz as ${o.length} flores do Jardim abrirem no ${oz[e.nivel]} em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${pz}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>vz(e,()=>function(e){let t=e.historico.pop();t!==void 0&&(e.giros[t]=e.giros[t]-1)}(e),t),{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=null;vz(e,()=>{n=sh(e)},t),fz=n,pz=`Este ficou no lugar certo, e preso.`}(e,t))}
            </div>`}
  </main>`}var eB={id:`jardim`,nome:`Jardim`,frase:`Gire os canos e leve a água até todas as flores abrirem.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?iz():null;return n===null?xz(t):Ez(n,t)},esquecer:gz,bater:()=>{let e=iz();return e===null||ih(e)?!1:(e.segundos+=1,az(e),!0)},tecla:(e,t)=>{let n=iz(),r=document.activeElement?.closest(`[data-casa]`);if(n===null||!r)return!1;let i=Number(r.dataset.casa);if(e===`Enter`||e===` `)yz(n,i,t);else if(e.toLowerCase()===`p`)bz(n,i,t);else return!1;return!0}},tB=`jogos_kobijong_partida`,nB=`jogos_kobijong_opcoes`,rB=`jogos_kobijong_tempos`,iB={relogio:!0,marcarPresas:!0,fundo:`musgo`},aB=()=>O(tB),oB=e=>k(tB,e),sB=()=>({...iB,...O(nB)}),cB=e=>k(nB,e);function lB(e){return new Set(e.fora.flat())}function uB(e){return e.faces.length-e.fora.length*2}function dB(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function fB(e,t){return e.flatMap((n,r)=>dB(e,t,r)?[r]:[])}function pB(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function mB(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=fB(e,r);if(t.length<2)break;let a=[pB(t,n),pB(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function hB(e,t){let n=mB(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(pB(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function gB(e,t){let n=new Map;for(let r of fB(e,lB(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function _B(e,t,n){let r=lB(t),i=mB(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=pB(a,n);t.faces[e]=i,t.faces[r]=i}return i}function vB(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var yB=vB([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),bB=vB([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),xB=vB([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),SB=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:yB},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:bB},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:xB}];function CB(e){let t=SB.find(t=>t.id===e)??SB[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var wB=.65,TB=null,EB=[],eV=``,tV=!1;function nV(){TB=null,EB=[],eV=``,tV=!1}function rV(e,t){let{mesa:n}=hB(CB(e).posicoes,Math.random);oB({tabuleiro:e,mesa:n,segundos:0}),nV(),y(`kobijong/jogar`),t()}var iV=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],aV=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function oV(e){let t=sB(),n=aB(),r=j(rB),i=n=>{cB({...t,...n}),e()};return R({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&uB(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${CB(n.tabuleiro).nome}, ${uB(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:SB.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${A(n)}`,escolher:()=>rV(t.id,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${aV.map(([e,n])=>v6(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${iV.map(([e,n])=>S`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}function sV(e,t){let{posicoes:n}=CB(e.tabuleiro);EB=[],eV=``,dB(n,lB(e.mesa),t)?TB===t?TB=null:TB===null||!function(e,t,n,r){return function(e,t,n,r){let i=lB(t);return n!==r&&t.faces[n]===t.faces[r]&&dB(e,i,n)&&dB(e,i,r)}(e,t,n,r)?(t.fora.push([n,r]),!0):!1}(n,e.mesa,TB,t)?TB=t:(d6(...[TB,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),TB=null,uB(e.mesa)===0&&(tV=pm(rB,e.tabuleiro,e.segundos),I())):eV=`Essa peça está presa.`}function cV(e,t,n){let{posicoes:r}=CB(e.tabuleiro),i=lB(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*wB,s=(Math.max(...r.map(e=>e.y))+2)*2+a*wB,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return S`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=g8[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return w;let f=dB(r,i,u),p=(a-l.z)*wB;return S`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${TB===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${EB.includes(u)}
        @click=${()=>{sV(e,u),oB(e),n()}}
      >
        ${p6(d.svg)}
      </button>`})}
  </div>`}function lV(e,t){let n=sB(),r=CB(e.tabuleiro),i=uB(e.mesa),a=i>0&&gB(r.posicoes,e.mesa)===null,o=n=>()=>{TB=null,EB=[],eV=``,n(),oB(e),t()};return S`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${L(`#/kobijong`,`Menu`,r.nome,S`<span data-restam=${i}>${N(i,`peça`,`peças`)}</span>${n.relogio?S`<br />${A(e.segundos)}`:w}`)}
    ${i===0?B(`Mesa limpa!`,`Em ${A(e.segundos)}${tV?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>rV(e.tabuleiro,t),{jogo:`kobijong`,texto:`Limpei a mesa do Kobijong em ${A(e.segundos)}.`}):S`${cV(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:eV}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,o(()=>(e.mesa.fora.pop(),void 0)),{desligado:e.mesa.fora.length===0})}
              ${z(`dica`,`Dica`,o(()=>{EB=gB(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${z(`embaralhar`,`Embaralhar`,o(()=>{_B(r.posicoes,e.mesa,Math.random)===null&&(eV=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}var uV=`jogos_ladrilhos_partida`,dV=`jogos_ladrilhos_recordes`,fV=()=>O(uV),pV=e=>k(uV,e),mV=[[`#`,[3,1,1]],[`##`,[6,3,2]],[`###`,[6,5,4]],[`##/#.`,[6,5,3]],[`##/##`,[5,5,4]],[`####`,[3,5,5]],[`###/#..`,[3,4,5]],[`###/..#`,[3,4,5]],[`###/.#.`,[2,4,5]],[`##./.##`,[1,3,4]],[`.##/##.`,[1,3,4]],[`#####`,[0,3,5]],[`###/###`,[0,3,5]],[`###/#../#..`,[0,3,5]],[`###/###/###`,[0,2,4]],[`###/.#./.#.`,[0,0,2]],[`.#./###/.#.`,[0,0,2]]],hV=e=>Array.from({length:e[0]?.length??0},(t,n)=>e.map(e=>e[n]).reverse().join(``));function gV(e){let t=new Set,n=e.split(`/`);for(let e=0;e<4;e+=1)t.add(n.join(`/`)),n=hV(n);return[...t]}function _V(e){let t=e.split(`/`),n=t.flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[t*8+n]:[]));return{largura:t[0]?.length??0,altura:t.length,casas:n}}var vV=mV.map(([e])=>gV(e).map(_V)),yV=vV.flat(),bV=0,xV=e=>yV[e];function SV(e,t,n){let{largura:r,altura:i,casas:a}=xV(t);return n%8+r>8||Math.floor(n/8)+i>8?!1:a.every(t=>e[n+t]===0)}function CV(e,t){let n=[];for(let r=0;r<64;r+=1)SV(e,t,r)&&n.push(r);return n}function wV(e){let t=new Set,n=0;for(let r=0;r<8;r+=1){let i=Array.from({length:8},(e,t)=>r*8+t),a=Array.from({length:8},(e,t)=>t*8+r);for(let r of[i,a])if(!r.some(t=>e[t]===0)){n+=1;for(let e of r)t.add(e)}}return{casas:[...t],fileiras:n}}function TV(e,t,n,r){let i=[...e];for(let e of xV(t).casas)i[n+e]=r;return i}function EV(e){let{casas:t,fileiras:n}=wV(e);for(let n of t)e[n]=0;return n}var eH=1500;function tH(e,t){let n=0,r=(e,t)=>{if(t.length===0)return!0;for(let[i,a]of t.entries()){if(t.indexOf(a)<i)continue;let o=t.filter((e,t)=>t!==i);for(let t of CV(e,a)){if(o.length===0)return!0;if((n+=1)>eH)return!1;let i=TV(e,a,t,1);if(EV(i),r(i,o))return!0}}return!1};return r(e,t)}function nH(e,t){let n={facil:0,medio:1,dificil:2}[e],r=mV.map(([,e])=>e[n]),i=M(r.reduce((e,t)=>e+t,0),t)+1,a=vV[r.findIndex(e=>(i-=e)<=0)];return yV.indexOf(a[M(a.length,t)])}var rH=12;function iH(e,t,n){for(let r=0;;r+=1){let i=Math.floor(r/rH),a=Array.from({length:3},(e,r)=>r<i?bV:nH(t,n));if(!(i<3&&!tH(e,a)))return a.map(e=>({forma:e,cor:1+M(6,n)}))}}function aH(e,{i:t,casa:n},r){let i=e.mao[t];if(e.acabou||!i||!SV(e.parede,i.forma,n))return null;let a=TV(e.parede,i.forma,n,i.cor),{casas:o,fileiras:s}=wV(a),c=o.map(e=>({casa:e,cor:a[e]}));for(let e of o)a[e]=0;let l=s>0&&a.every(e=>e===0);e.sequencia=s>0?Math.min(e.sequencia+1,5):0;let u=xV(i.forma).casas.length+5*s*(s+1)*e.sequencia+(l?100:0);return e.pontos+=u,e.parede=a,e.mao[t]=null,e.mao.every(e=>e===null)&&(e.mao=iH(a,e.nivel,r)),e.acabou=!e.mao.some(e=>e!==null&&CV(a,e.forma).length>0),{saem:c,fileiras:s,pontos:u,limpou:l}}function oH(e){let t=0;for(let n=0;n<64;n+=1){let r=e[n]===0;n%8<7&&r!==(e[n+1]===0)&&(t+=1),n<56&&r!==(e[n+8]===0)&&(t+=1)}return t}function sH(e){let t=e.mao.flatMap((t,n)=>t===null?[]:CV(e.parede,t.forma).map(r=>{let i=TV(e.parede,t.forma,r,1),a=EV(i),o=i.filter(e=>e!==0).length;return{i:n,casa:r,parede:i,nota:a*6-oH(i)-o/2}}));t.sort((e,t)=>t.nota-e.nota);let n=t.find(({i:t,parede:n})=>tH(n,e.mao.flatMap((e,n)=>e===null||n===t?[]:[e.forma])))??t[0];return n===void 0?null:{i:n.i,casa:n.casa}}var cH={facil:{nome:`Fácil`,detalhe:`peças pequenas`},medio:{nome:`Médio`,detalhe:`de todo tamanho`},dificil:{nome:`Difícil`,detalhe:`peças grandes`}},H=12,lH=8*H,uH=4,dH=lH+22,fH=lH/3,pH=lH+8,mH=dH+20+uH,hH=({largura:e,altura:t})=>Math.min(.72,(fH-3)/(Math.max(e,t)*H)),gH=12,_H=3,vH=1.1,yH=700,bH=null,xH=null,SH=null,CH=null,wH=null,TH,EH=``,eU=!1;function tU(){wH=CH=SH=xH=bH=null,clearTimeout(TH),EH=``,eU=!1}function nU(e,t){pV(function(e,t){let n=Array.from({length:64},()=>0);return{nivel:e,parede:n,mao:iH(n,e,t),pontos:0,sequencia:0,dicas:3,acabou:!1}}(e,Math.random)),tU(),y(`ladrilhos/jogar`),t()}var rU=e=>yV[e.forma];function iU(e,t){if(e.limpou)return`Parede limpa! Mais ${e.pontos} pontos.`;if(e.fileiras===0)return``;let n=t.sequencia>1?` Sequência de ${t.sequencia}!`:``;return`${N(e.fileiras,`fileira`,`fileiras`)}: mais ${e.pontos} pontos.${n}`}function aU(e,t,n){let r=aH(e,t,Math.random);if(r===null)return;let i=(wH?.vez??0)+1;CH=SH=xH=null,EH=iU(r,e),wH={...r,vez:i},clearTimeout(TH),TH=setTimeout(()=>{wH=null,n()},yH),e.acabou&&(eU=mm(dV,e.nivel,e.pontos)),(eU||r.limpou)&&I(),pV(e),n()}function oU(e,t,n,r){let i=e.mao[t];if(!i)return null;let{largura:a,altura:o}=rU(i),s=n/H-a/2,c=r/H-o/2,l=null,u=vH;for(let n of CV(e.parede,i.forma)){let e=Math.hypot(n%8-s,Math.floor(n/8)-c);e>=u||(u=e,l={i:t,casa:n})}return l}function sU(e){let t=e.currentTarget.getBoundingClientRect(),n=pH/t.width;return[(e.clientX-t.left)*n-uH,(e.clientY-t.top)*n-uH]}var cU=(e,t,n)=>n.pointerType===`mouse`?t:t-gH-rU(e).altura*H/2;function lU(e,t,n){if(e.acabou||t.button!==0||!t.isPrimary)return;let[r,i]=sU(t);if(i>lH+uH){let n=Math.min(Math.max(Math.floor(r/fH),0),2);if(!e.mao[n])return;t.currentTarget.setPointerCapture(t.pointerId),bH={i:n,x0:r,y0:i,x:r,y:i,andou:!1};return}if(xH===null){EH=`Arraste uma peça do balcão até a parede.`,n();return}let a=uU(e,r,i)??oU(e,xH,r,i);a===null?(EH=`Aí esta peça não cabe.`,n()):aU(e,a,n)}function uU(e,t,n){let r=CH===null?null:e.mao[CH.i];if(CH===null||!r||CH.i!==xH)return null;let{largura:i,altura:a}=rU(r),o=Math.floor(t/H)-CH.casa%8,s=Math.floor(n/H)-Math.floor(CH.casa/8);return o>=0&&s>=0&&o<i&&s<a?CH:null}function dU(e,t,n){let r=bH===null?null:e.mao[bH.i];if(bH===null||!r||!t.isPrimary)return;let[i,a]=sU(t),o=bH.andou||Math.hypot(i-bH.x0,a-bH.y0)>_H;o&&(CH=SH=xH=null,EH=``),bH={...bH,andou:o,x:i,y:cU(r,a,t)},n()}function fU(e,t){let n=bH;if(bH=null,n!==null){if(!n.andou)xH=xH===n.i?null:n.i,CH=SH=null,EH=xH===null?``:`Agora toque na parede, ou arraste a peça até lá.`;else{let r=oU(e,n.i,n.x,n.y);if(r!==null){aU(e,r,t);return}}t()}}function pU(e){let t=fV(),n=j(dV);return R({jogo:`ladrilhos`,classe:`lj`,nome:`Ladrilhos`,regra:`Arraste as peças para a parede. A fileira cheia sai, deitada ou em pé, e abre espaço. Complete várias de uma vez, ou em jogadas seguidas, para valer mais. As peças não viram, e acaba quando nenhuma cabe.`,continuar:t!==null&&!t.acabou&&t.pontos>0?{href:`#/ladrilhos/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:Object.keys(cH).map(t=>{let r=n[t];return{id:t,nome:cH[t].nome,detalhe:r===void 0?cH[t].detalhe:`recorde: ${r}`,escolher:()=>nU(t,e)}})})}var mU=(e,t,n)=>C`<use href=${`#lj-${e}`} transform=${`translate(${t} ${n}) scale(${H/100})`}></use>`,hU=(e,t)=>mU(e,(t%8+.5)*H,(Math.floor(t/8)+.5)*H);function gU(e){let{largura:t,altura:n,casas:r}=rU(e);return C`<g transform=${`translate(${-t*H/2} ${-n*H/2})`}>
    ${r.map(t=>hU(e.cor,t))}</g>`}function _U(e,t,n){if(t===null||!n)return w;let{largura:r,altura:i,casas:a}=rU(n),o=t.casa%8*H,s=Math.floor(t.casa/8)*H,c=SV(e.parede,n.forma,t.casa);return C`${(c?wV(TV(e.parede,n.forma,t.casa,n.cor)).casas:[]).map(e=>C`<rect class="lj__cheia" x=${e%8*H} y=${Math.floor(e/8)*H}
      width=${H} height=${H}></rect>`)}
  <g class="lj__sombra" data-casa=${t.casa} ?data-dica=${t===CH} ?data-nao=${!c}
    transform=${`translate(${o} ${s})`}>
    <rect class="lj__alvo" width=${r*H} height=${i*H}></rect>
    ${a.map(e=>hU(n.cor,e))}
  </g>`}var vU=e=>C`${e.saem.map(({casa:e,cor:t})=>C`<g class="lj__sai" style=${`--espera:${(e%8+Math.floor(e/8))*18}ms`}
        >${hU(t,e)}</g>`)}${e.fileiras===0?w:C`<text class="lj__ganho" x=${lH/2} y=${lH/2}>+${e.pontos}</text>`}`,yU=Array.from({length:64},(e,t)=>C`<rect class="lj__vazia" x=${t%8*H+.4}
    y=${Math.floor(t/8)*H+.4} width=${11.2} height=${11.2} rx="1.8"></rect>`);function bU(e,t){let n=bH?.andou?bH:null,r=n===null?null:e.mao[n.i],i=n===null?xH===null||SH===null?CH:{i:xH,casa:SH}:oU(e,n.i,n.x,n.y),a=e.parede.filter(e=>e!==0).length;return S`<main class="jg lj" data-jogo="ladrilhos">
    ${L(`#/ladrilhos`,`Menu`,`${e.pontos} pontos`,e.sequencia>1?S`<span class="lj__sequencia">×${e.sequencia}</span>`:w)}
    <svg
      class="lj__quadro jg__toque"
      style=${`--razao:${pH/mH}`}
      viewBox="${-4} ${-4} ${pH} ${mH}"
      role="img"
      aria-label=${`A parede: ${a} de 64 casas com ladrilho.`}
      data-ocupadas=${a}
      @pointerdown=${n=>lU(e,n,t)}
      @pointermove=${n=>dU(e,n,t)}
      @pointerup=${()=>fU(e,t)}
      @pointercancel=${()=>{bH=null,t()}}
    >
      <defs>${f7([],()=>xh.map((e,t)=>C`<g id=${`lj-${t+1}`}>${e}</g>`))}</defs>
      <rect class="lj__moldura" x="-3" y="-3" width=${lH+6} height=${lH+6} rx="4"></rect>
      ${yU}${e.parede.map((e,t)=>e===0?w:hU(e,t))}
      ${_U(e,i,i===null?null:e.mao[i.i])}
      ${wH===null||c6()?w:wa(wH.vez,vU(wH))}
      <rect class="lj__balcao" x="-3" y=${lH+5} width=${lH+6} height="35" rx="4"></rect>
      ${e.mao.map((t,r)=>{if(t===null||n!==null&&n.i===r)return w;let i=(r+.5)*fH;return C`<g class="lj__peca" data-i=${r} ?data-escolhida=${xH===r}
          ?data-presa=${CV(e.parede,t.forma).length===0}>
          <rect class="lj__vaga" x=${i-fH/2+1} y=${dH-15.5} width=${fH-2} height="32" rx="4"></rect>
          <g transform=${`translate(${i} ${dH+.5}) scale(${hH(rU(t))})`}>${gU(t)}</g></g>`})}
      ${n===null||!r?w:C`<g class="lj__levada" transform=${`translate(${n.x} ${n.y})`}>${gU(r)}</g>`}
    </svg>
    ${e.acabou?B(`Não cabe mais nenhuma`,`${e.pontos} pontos${eU?`, o seu recorde`:``}.`,`De novo`,()=>nU(e.nivel,t),{jogo:`ladrilhos`,texto:`Fiz ${e.pontos} pontos nos Ladrilhos, no ${cH[e.nivel].nome}.`}):S`<p class="jg__aviso jg__largura" role="status">${EH}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dicas===0?`As dicas acabaram`:`Dica (${e.dicas})`,()=>function(e,t){(CH=sH(e))!==null&&(xH=CH.i,SH=null,--e.dicas,EH=`Toque na sombra, e a peça vai para lá.`,pV(e),t())}(e,t),{desligado:e.dicas===0})}
            </div>`}
  </main>`}var xU={id:`ladrilhos`,nome:`Ladrilhos`,frase:`Encaixe as peças na parede e feche fileiras inteiras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?fV():null;return n===null?pU(t):bU(n,t)},esquecer:tU,tecla:function(e,t){let n=fV();if(n===null||n.acabou)return!1;let r=Number(e)-1;if(e!==` `&&Number.isInteger(r)&&n.mao[r])return xH=r,CH=null,SH=CV(n.parede,n.mao[r].forma)[0]??0,t(),!0;let i=xH===null?null:n.mao[xH];if(xH===null||!i)return!1;let a=SH??CH?.casa??0,o=w3(e);if(o!==null){let{largura:e,altura:n}=rU(i),r=S3(a,o,8,8)??a;return SH=r%8+e<=8&&Math.floor(r/8)+n<=8?r:a,CH=null,t(),!0}return e!==`Enter`&&e!==` `||document.activeElement?.matches(`a, button`)?!1:(SV(n.parede,i.forma,a)?aU(n,{i:xH,casa:a},t):(EH=`Aí esta peça não cabe.`,t()),!0)}},SU=`jogos_mancala_partida`,CU=`jogos_mancala_vitorias`,wU=()=>O(SU),TU=e=>k(SU,e),EU=14,U=e=>e===0?6:13,eW=e=>Array.from({length:6},(t,n)=>n+(e===0?0:7)),tW=e=>+(e===0),nW=e=>12-e,rW=e=>({modo:e,lugares:Array.from({length:EU},(e,t)=>t===U(0)||t===U(1)?[]:Array.from({length:4},(e,n)=>(t-+(t>6))*4+n)),vez:0,acabou:!1,ultima:null,historico:[]}),iW=(e,t)=>(e.lugares[U(t)]??[]).length,aW=(e,t)=>!e.acabou&&eW(e.vez).includes(t)&&(e.lugares[t]??[]).length>0;function oW(e,t,n){let r=U(tW(n)),i=[];for(let n=e;i.length<t;)(n=(n+1)%EU)!==r&&i.push(n);return i}function sW(e,t){if(!aW(e,t))return null;let n=e.vez;e.historico.push({lugares:e.lugares,vez:n});let r=e.lugares.map(e=>[...e]),i=r[t];r[t]=[];let a=oW(t,i.length,n);i.forEach((e,t)=>r[a[t]]?.push(e));let o=a.at(-1),s=r[U(n)],c=nW(o),l=null;if(eW(n).includes(o)&&r[o]?.length===1&&(r[c]??[]).length>0){l=[o,c];for(let e of l)s.push(...r[e]),r[e]=[]}let u=[0,1].some(e=>eW(e).every(e=>r[e]?.length===0));if(u)for(let e of[0,1])for(let t of eW(e))r[U(e)]?.push(...r[t]),r[t]=[];let d=!u&&o===U(n);return e.lugares=r,e.acabou=u,e.ultima=t,d||(e.vez=tW(n)),{cova:t,caminho:a,repete:d,tomou:l,varreu:u}}function cW(e){let t=iW(e,0)-iW(e,1);return t===0?null:t>0?0:1}function lW(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.lugares=t.lugares,e.vez=t.vez,e.acabou=!1,e.ultima=null,e.modo===`dupla`||e.vez===0))return}}var uW=e=>e.lugares.map(e=>e.length);function dW(e,t,n){let r=[...e],i=U(tW(n)),a=r[t],o=t;for(r[t]=0;a>0;)(o=(o+1)%EU)!==i&&(r[o]=r[o]+1,--a);let s=n===0?0:7,c=U(n);if(o>=s&&o<s+6&&r[o]===1){let e=nW(o);r[e]>0&&(r[c]=r[c]+1+r[e],r[o]=0,r[e]=0)}let l=0,u=0;for(let e=0;e<6;e+=1)l+=r[e],u+=r[e+6+1];if(l>0&&u>0)return{contas:r,vez:o===c?n:tW(n)};r[6]+=l,r[13]+=u;for(let e=0;e<6;e+=1)r[e]=0,r[e+6+1]=0;return{contas:r,vez:null}}function fW(e,t,n,r,i,a){a.nos+=1;let o=e[6]-e[13];if(t===null)return o*100;if(n<=0||a.nos>a.teto)return o;let s=t===0?0:7,c=t===0?-1/0:1/0,[l,u]=[r,i];for(let r=5;r>=0;--r){let i=s+r;if(e[i]===0)continue;let o=dW(e,i,t),d=fW(o.contas,o.vez,n-1,l,u,a);if(t===0?(c=Math.max(c,d),l=Math.max(l,c)):(c=Math.min(c,d),u=Math.min(u,c)),l>=u)break}return c}var pW=.5,mW={facil:1,medio:3},hW=6e4,gW=16;function _W(e,t,n,r,i){let a=t===0?1:-1,o=null,s=-1/0;for(let c of n){let n=dW(e,c,t),l=a*fW(n.contas,n.vez,r-1,-1/0,1/0,i);if(i.nos>i.teto)return null;l>s&&([o,s]=[c,l])}return o}function vW(e,t,n,r){let i=eW(t).filter(t=>e[t]!==0);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<pW)return o[0]??null;let s={nos:0,teto:hW};if(n!==`dificil`)return _W(e,t,o,mW[n],s);let c=o[0]??null;for(let n=2;n<=gW;n+=1){let r=_W(e,t,o,n,s);if(r===null)break;c=r}return c}var yW={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},bW=220,xW=44,SW=74,CW=SW+xW*6+66,wW=62,TW=158,EW=230,eG=650,tG=null,nG,rG,iG=null,aG=``;function oG(){clearTimeout(nG),clearTimeout(rG),rG=void 0,iG=tG=null,aG=``}function sG(e,t){TU(rW(e)),oG(),y(`mancala/jogar`),t()}var cG=e=>e.modo!==`dupla`&&e.vez===1,lG=e=>{if(e===U(0))return[bW/2,CW-33];if(e===U(1))return[bW/2,33];let[t,n]=e<6?[wW,e]:[TW,12-e];return[t,SW+xW*(n+.5)]};function uG(e,t,n){let r=e.map(e=>[...e]),i=r[t.cova];r[t.cova]=[];let a=e=>({lugares:r.map(e=>[...e]),mao:[...i],sobre:e}),o=[a(t.cova)];for(let e of t.caminho)r[e]?.push(i.shift()),o.push(a(e));if(t.tomou!==null){for(let e of t.tomou)r[U(n)]?.push(...r[e]),r[e]=[];o.push(a(U(n)),a(U(n)))}return o}var dG=(e,t)=>e.modo===`dupla`?t===0?`O lado esquerdo`:`O lado direito`:`O Elefante`;function fG(e,t,n,r){let i=n===0&&e.modo!==`dupla`;if(t.tomou!==null){let t=N(r,`semente`,`sementes`);return i?`Você levou ${t}!`:`${dG(e,n)} levou ${t}.`}return t.repete?i?`Caiu no seu pote: jogue de novo!`:`${dG(e,n)} joga de novo.`:``}function pG(e,t,n){let r=e.vez,i=e.lugares,a=sW(e,t);if(a===null)return;iG=null,aG=``;let o=e.acabou&&cW(e)===0&&e.modo!==`dupla`;if(o){let t=j(CU);k(CU,{...t,[e.modo]:(t[e.modo]??0)+1})}TU(e);let s=uG(i,a,r),c=a.tomou===null?0:(s.at(-1)?.lugares[U(r)]??[]).length-(s.at(-3)?.lugares[U(r)]??[]).length,l=()=>{tG=null,aG=fG(e,a,r,c),(o||e.acabou&&e.modo===`dupla`&&cW(e)!==null)&&I(),n()};if(c6()){l();return}let u=e=>{(tG=s[e]??null)===null?l():(n(),nG=setTimeout(()=>u(e+1),EW))};u(0)}function mG(e,t){!e.acabou&&cG(e)&&tG===null&&rG===void 0&&(rG=setTimeout(()=>{if(rG=void 0,e.modo===`dupla`)return;let n=vW(uW(e),e.vez,e.modo,Math.random);n!==null&&pG(e,n,t)},eG))}function hG(e,t,n){e.acabou||tG!==null||cG(e)||(aW(e,t)?pG(e,t,n):(aG=eW(e.vez).includes(t)?`Esta cova está vazia.`:`As suas covas são as da ${e.vez===0?`esquerda`:`direita`}.`,n()))}function gG(e){let t=wU(),n=j(CU);return R({jogo:`mancala`,classe:`mc`,nome:`Mancala`,regra:`Toque numa cova sua: as sementes dela caem uma a uma nas seguintes e no seu pote. Se a última cair no pote, você joga de novo. Se cair numa cova sua que estava vazia, leva essa e as da cova em frente. Ganha quem juntar mais.`,continuar:t!==null&&!t.acabou&&t.historico.length>0?{href:`#/mancala/jogar`,texto:`Continuar: ${yW[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(yW).map(t=>{let r=n[t]??0,i=r===0?`o Elefante`:N(r,`vitória`,`vitórias`);return{id:t,nome:yW[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>sG(t,e)}})})}function _G(e,t){let[n,r,i]=e===U(0)||e===U(1)?[26,52,15]:[11,23,10.5],a=t%n,o=Math.sqrt((a+.4)/n),s=a*2.4+e,c=Math.floor(t/n);return[Math.cos(s)*o*r+c*1.5,Math.sin(s)*o*i-c*2.5]}var vG=C`<rect x="2" y="6" width=${216} height=${CW-6} rx="34" fill="#7a3f14"></rect>
  <rect x="2" y="1" width=${216} height=${CW-8} rx="34" fill="#c97a35"></rect>
  <path d="M12 60 V300 M20 44 V330 M200 44 V330 M208 70 V290 M104 90 V320 M116 100 V300" stroke="#b56a29"
    stroke-width="2.5" stroke-linecap="round" fill="none"></path>
  <path class="mc__rumo" d="M110 176 v60 m-8 -9 l8 9 l8 -9"></path>`;function yG(e){let t=new Map;if((tG?.lugares??e.lugares).forEach((e,n)=>{let[r,i]=lG(n);e.forEach((e,a)=>{let[o,s]=_G(n,a);t.set(e,[r+o,i+s,!1])})}),tG!==null){let[e,n]=lG(tG.sobre);tG.mao.forEach((r,i)=>{let a=i*2.4,o=3.6*Math.sqrt(i);t.set(r,[e+Math.cos(a)*o,n-15+Math.sin(a)*o,!0])})}return[...t.keys()].sort((e,t)=>e-t).map(e=>{let[n,r,i]=t.get(e);return C`<g class="mc__semente" ?data-mao=${i}
        style=${`transform:translate(${n.toFixed(1)}px,${r.toFixed(1)}px)`}>${Th(e)}</g>`})}function bG(e,t,n){let[r,i]=lG(t),a=t<6,o=tG===null&&!cG(e)&&aW(e,t),s=a?`da esquerda`:`da direita`,c=a?t+1:12-t+1;return C`<g class="mc__cova" role="button" tabindex=${o?0:-1} data-cova=${t} data-lado=${+!a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${iG===t}
      ?data-ultima=${e.ultima===t&&tG===null}
      aria-label=${`Cova ${c} ${s}: ${N(n,`semente`,`sementes`)}`}>
    <ellipse class="mc__beira" cx=${r} cy=${i} rx="36" ry="19.5"></ellipse>
    <ellipse class="mc__fundo" cx=${r} cy=${i+1} rx="32" ry="16.5"></ellipse>
    <text class="mc__conta" x=${a?15:205} y=${i+5}>${n}</text>
  </g>`}function xG(e,t){let[n,r]=lG(U(e));return C`<g data-pote=${e} data-quantas=${t}>
    <rect class="mc__beira" data-lado=${e} x=${n-74} y=${r-25} width="148" height="50" rx="25"></rect>
    <rect class="mc__fundo" x=${n-70} y=${r-20} width="140" height="42" rx="21"></rect>
  </g>`}function SG(e,t){let[n,r]=[iW(e,0),iW(e,1)],i=cW(e),a=`${Math.max(n,r)} sementes a ${Math.min(n,r)}.`,[o,s]=i===null?[`Empate`,`Vinte e quatro sementes para cada lado.`]:e.modo===`dupla`?[`${dG(e,i)} ganhou!`,a]:i===0?[`Você ganhou!`,a]:[`O Elefante ganhou`,`${a} Desfazer volta a última jogada, para tentar outro caminho.`];return B(o,s,`Jogar outra`,()=>sG(e.modo,t),i===0&&e.modo!==`dupla`?{jogo:`mancala`,texto:`Ganhei do Elefante na Mancala, no ${yW[e.modo]}: ${n} sementes a ${r}.`}:null)}function CG(e){return tG===null?cG(e)?aG===``?`O Elefante está pensando…`:aG:aG===``?e.modo===`dupla`?`A vez é do lado ${e.vez===0?`esquerdo`:`direito`}.`:`A sua vez: as suas covas são as da esquerda.`:aG:``}function wG(e,t){mG(e,t);let n=tG?.lugares??e.lugares,r=e=>(n[e]??[]).length,i=e.acabou&&tG===null,a=tG===null&&!cG(e);return S`<main class="jg mc" data-jogo="mancala">
    ${L(`#/mancala`,`Menu`,yW[e.modo],`${r(U(0))} × ${r(U(1))}`)}
    <svg
      class="mc__tabuleiro"
      viewBox="0 0 ${bW} ${CW}"
      role="group"
      aria-label="O tabuleiro. As covas da esquerda descem para o pote de baixo, e as da direita sobem para o de cima."
      data-vez=${e.vez}
      ?data-ocupado=${tG!==null}
      @click=${n=>{let r=n.target.closest(`[data-cova]`);r!==null&&hG(e,Number(r.dataset.cova),t)}}
    >
      ${f7([],()=>vG)} ${xG(1,r(U(1)))} ${xG(0,r(U(0)))}
      ${n.map((t,n)=>n===U(0)||n===U(1)?w:bG(e,n,r(n)))}
      ${yG(e)}
      <g class="mc__placa" transform=${`translate(196 33)`}>
        <text class="mc__conta" y="5">${r(U(1))}</text>
      </g>
      <g class="mc__placa" transform=${`translate(24 ${CW-33})`}>
        <text class="mc__conta" y="5">${r(U(0))}</text>
      </g>
      ${e.modo===`dupla`?w:C`<g class="mc__elefante" ?data-pensa=${cG(e)&&!e.acabou} transform="translate(25 27) scale(0.44)"
              >${Ch}</g>`}
    </svg>
    ${i?SG(e,t):S`<p class="jg__aviso jg__largura" role="status">${CG(e)}</p>`}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{oG(),lW(e),TU(e),t()},{desligado:e.historico.length===0||e.acabou&&cW(e)===0})}
      ${z(`dica`,`Dica`,()=>{iG=vW(uW(e),e.vez,`dificil`,Math.random),aG=`Experimente a cova acesa.`,t()},{desligado:e.acabou||!a})}
    </div>
  </main>`}var TG={id:`mancala`,nome:`Mancala`,frase:`Semeie cova a cova e encha o pote antes do Elefante.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?wU():null;return n===null?gG(t):wG(n,t)},esquecer:oG,tecla:(e,t)=>{let n=wU();if(n===null)return!1;let r=Number(e);if(e!==` `&&Number.isInteger(r)&&r>=1&&r<=6)return hG(n,n.vez===0?r-1:12-r+1,t),!0;let i=document.activeElement?.closest(`[data-cova]`);return!i||e!==`Enter`&&e!==` `?!1:(hG(n,Number(i.dataset.cova),t),!0)}},EG=`jogos_memoria_partida`,eK=`jogos_memoria_recordes`,tK=()=>O(EG),nK=e=>k(EG,e),rK={12:3,16:4,24:4},iK=e=>e.achadas.length===e.cartas.length;function aK(e){e.viradas.length===2&&(e.viradas=[])}function oK(e,t){if(aK(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var sK=1200,cK=!1,lK;function uK(){cK=!1,clearTimeout(lK)}function dK(e,t){nK(function(e,t,n){let r=hm(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:hm([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}(e,g8.length,Math.random)),uK(),y(`memoria/jogar`),t()}function fK(e,t,n){if(iK(e))return;clearTimeout(lK);let r=e.achadas.length;oK(e,t),iK(e)&&(cK=pm(eK,e.tamanho,e.jogadas)),nK(e),e.viradas.length===2&&(lK=setTimeout(()=>{aK(e),nK(e),n()},sK)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{u6(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),iK(e)&&I()})}function pK(e){let t=tK(),n=j(eK);return R({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!iK(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(rK).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${N(r,`jogada`,`jogadas`)}`,escolher:()=>dK(t,e)}})})}function mK(e,t){let n=rK[e.tamanho],r=e.cartas.length/n;return S`<main class="jg mm" data-jogo="memoria">
    ${L(`#/memoria`,`Menu`,N(e.jogadas,`jogada`,`jogadas`),A(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=g8[n];return S`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>fK(e,r,t)}
        >
          ${a?p6(o?.svg??``):d3}
        </button>`})}
    </div>
    ${iK(e)?B(`Todos os pares!`,`Em ${N(e.jogadas,`jogada`,`jogadas`)} e ${A(e.segundos)}${cK?`, o seu recorde`:``}.`,`Jogar outro`,()=>dK(e.tamanho,t),{jogo:`memoria`,texto:`Achei todos os pares da Memória em ${N(e.jogadas,`jogada`,`jogadas`)}, com ${e.cartas.length} cartas.`}):w}
  </main>`}var hK={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?tK():null;return n===null?pK(t):mK(n,t)},esquecer:uK,bater:()=>{let e=tK();return e===null||iK(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,nK(e),!0)}},gK=`jogos_minas_partida`,_K=`jogos_minas_tempos`,vK=()=>O(gK),yK=e=>k(gK,e),bK={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},xK=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function SK(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var CK=e=>{let{largura:t,altura:n}=bK[e];return Array.from({length:t*n},(e,r)=>SK(r,t,n))};function wK(e,t){let{largura:n,altura:r}=bK[e.nivel],i=new Set(e.minas);return SK(t,n,r).filter(e=>i.has(e)).length}function TK(e,t,n){let{largura:r,altura:i}=bK[e],a=r*i,o=CK(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function EK(e,t,n){let{largura:r,altura:i,minas:a}=bK[e],o=new Set([t,...SK(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=hm(s,n).slice(0,a);if(TK(e,new Set(r),t))return r}}var eq=e=>e.estado===`ganhou`||e.estado===`perdeu`;function tq(e,t){let{largura:n,altura:r,minas:i}=bK[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=SK(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function nq(e,t,n){if(eq(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=EK(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){tq(e,[t]);return}let{largura:r,altura:i}=bK[e.nivel],a=SK(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===wK(e,t)&&tq(e,a)}var rq={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},iq=400,aq=!1,oq=!1,sq,cq=!1;function lq(){clearTimeout(sq)}function uq(){oq=aq=!1,lq()}function dq(e,t){yK(xK(e)),uq(),y(`minas/jogar`),t()}function fq(e,t,n,r){eq(e)||(n?function(e,t){eq(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}(e,t):nq(e,t,Math.random),e.estado===`ganhou`&&(oq=pm(_K,e.nivel,e.segundos),I()),yK(e),r())}function pq(e){let t=vK(),n=j(_K);return R({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${rq[t.nivel]}`}:null,escolhas:Object.keys(bK).map(t=>{let r=n[t];return{id:t,nome:rq[t],detalhe:r===void 0?`${bK[t].minas} minas`:A(r),escolher:()=>dq(t,e)}})})}var mq=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,hq=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`;function gq(e,t){let{largura:n,altura:r,minas:i}=bK[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return S`<main class="jg cm" data-jogo="minas">
    ${L(`#/minas`,`Menu`,`${i-o.size} minas`,A(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?wK(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return S`<button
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
          @pointerdown=${n=>{cq=!1,lq(),n.pointerType!==`mouse`&&(sq=setTimeout(()=>{cq=!0,fq(e,i,!0,t)},iq))}}
          @pointerup=${lq}
          @pointerleave=${lq}
          @pointercancel=${lq}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&fq(e,i,!0,t)}}
          @click=${()=>{cq||fq(e,i,aq&&!c,t),cq=!1}}
        >
          ${d?hq:u?mq:c&&l>0?l:w}
        </button>`})}
    </div>
    ${eq(e)?B(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${A(e.segundos)}${oq?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>dq(e.nivel,t),e.estado===`ganhou`?{jogo:`minas`,texto:`Limpei o Campo Minado no ${rq[e.nivel]} em ${A(e.segundos)}.`}:null):S`<div class="jg__acoes jg__largura">
            ${z(`bandeira`,`Pôr bandeiras`,()=>{aq=!aq,t()},{ligado:aq})}
          </div>`}
  </main>`}var _q={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?vK():null;return n===null?pq(t):gq(n,t)},esquecer:uq,bater:()=>{let e=vK();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,yK(e),!0)}},vq=`jogos_minigolfe_partida`,yq=`jogos_minigolfe_recordes`,bq=e=>e!==null&&ig[e.campo]?.buracos[e.qual]!==void 0&&Array.isArray(e.tacadas)&&e.tacadas.length===e.qual+1&&Number.isFinite(e.bola?.x+e.bola?.y);function xq(){let e=O(vq);return bq(e)?e:null}function Sq(e){let t=e.bola.vx===0&&e.bola.vy===0,[n,r]=t?[e.bola.x,e.bola.y]:e.de,i=!t&&(e.tacadas[e.qual]??0)>=10;k(vq,{...e,bola:{x:n,y:r,vx:0,vy:0},feito:i?`teto`:e.feito,rola:0,sobra:0})}var Cq=4,wq=3,Tq=.05,Eq=160,eJ=null,tJ=null,nJ=null,rJ=null,iJ=``,aJ=!1,oJ=null;function sJ(){tJ?.parar(),rJ=nJ=eJ=tJ=null,iJ=``,aJ=!1,oJ=null}function cJ(e,t){var n;sJ(),Sq((n=ig[e].buracos[0],{campo:e,qual:0,tacadas:[0],bola:Sg(n),de:n.saida,feito:null,tempo:0,rola:0,sobra:0})),y(`minigolfe/jogar`),t()}var lJ={agua:`Caiu na água: mais uma tacada.`,toca:`Entrou na toca!`,cogumelo:`Boing!`,parou:``};function uJ(e,t){iJ=lJ[t]??iJ,t===`cogumelo`?oJ={qual:(xg(e).cogumelos??[]).findIndex(([t,n])=>Math.hypot(e.bola.x-t,e.bola.y-n)<5+ag+1),falta:Eq}:t!==`toca`&&(Tg(e)&&(aJ=pm(yq,e.campo,Eg(e))),(aJ||t===`caiu`&&e.tacadas[e.qual]===1)&&I(),Sq(e))}function dJ(e,t){if(!(eJ===null||!v_(eJ)&&oJ===null)){oJ!==null&&(oJ.falta-=e)<=0&&(oJ=null);for(let t of __(eJ,e))uJ(eJ,t);t()}}function fJ(e,t,n){nJ=null,iJ=``,p_(e,t.rumo,t.forca)&&Sq(e),n()}var pJ=e=>e.feito===null&&!Cg(e);function mJ(e,t){if(rJ?.id!==e.pointerId)return;let n=e.currentTarget.querySelector(`.mg__campo`);if(n===null)return;let r=100/n.getBoundingClientRect().width,[i,a]=[(rJ.x-e.clientX)*r,(rJ.y-e.clientY)*r],o=Math.hypot(i,a);nJ=o<Cq?null:{rumo:Math.atan2(a,i),forca:Math.min(1,(o-Cq)/42)},t()}function hJ(e,t,n,r){rJ?.id===t.pointerId&&(rJ=null,n&&nJ!==null?fJ(e,nJ,r):(nJ=null,r()))}function gJ(e){let t=xq(),n=j(yq);return R({jogo:`minigolfe`,classe:`mg`,nome:`Minigolfe`,regra:`Puxe para trás, em qualquer lugar da tela, e solte: quanto mais longe, mais forte. Leve a bola ao buraco da bandeira com o mínimo de tacadas. São seis buracos por campo.`,continuar:t!==null&&!Tg(t)&&Eg(t)>0?{href:`#/minigolfe/jogar`,texto:`Continuar: ${ig[t.campo].nome}, buraco ${t.qual+1}`}:null,titulo:`Escolha o campo`,escolhas:Object.keys(ig).map(t=>{let r=n[t];return{id:t,nome:ig[t].nome,detalhe:r===void 0?`meta: ${e_(t)}`:`recorde: ${r}`,escolher:()=>cJ(t,e)}})})}function _J(e,t){let n=`hsl(${Math.round(52-t.forca*52)} 100% ${Math.round(62-t.forca*8)}%)`,r=m_(e,t.rumo,t.forca,18+t.forca*42);return C`${r.map(([e,t],i)=>C`<circle class="mg__ponto" cx=${e} cy=${t} r=${1.5-i/r.length*.7} fill=${n}></circle>`)}
    <g transform=${`translate(${e.bola.x} ${e.bola.y}) rotate(${t.rumo*180/Math.PI})`}>${h1(t.forca)}</g>`}var vJ=e=>(xg(e).moveis??[]).map(t=>{if(t.tipo===`catavento`){let n=c_(t,e.tempo)*180/Math.PI;return C`<g transform=${`translate(${t.x} ${t.y}) rotate(${n})`}>${f7([t],()=>d1(t.r))}</g>`}let[n,r]=s_(t,e.tempo);return C`<g transform=${`translate(${n} ${r}) rotate(${Math.sin(e.tempo/90)*6})`}>${u1}</g>`}),yJ=e=>(xg(e).cogumelos??[]).map(([e,t],n)=>C`<g transform=${`translate(${e} ${t}) scale(${oJ?.qual===n?1.18:1})`}>${l1}</g>`);function bJ(e){return S`<ol class="mg__cartao jg__largura" aria-label="As tacadas em cada buraco">
    ${bg(e).map((t,n)=>{let r=e.tacadas[n],i=n<e.qual||n===e.qual&&e.feito!==null;return S`<li
        ?data-agora=${n===e.qual}
        ?data-bom=${i&&(r??0)<=t.meta}
        aria-label=${`Buraco ${n+1}, meta ${t.meta}: ${r===void 0?`por jogar`:N(r,`tacada`,`tacadas`)}`}
      >
        <small>meta ${t.meta}</small><b>${r??`·`}</b>
      </li>`})}
  </ol>`}function xJ(e,t){let n=e.tacadas[e.qual]??0,{meta:r}=xg(e);if(Tg(e)){let n=Eg(e);return B(aJ?`Recorde do campo!`:`Campo completo!`,`${N(n,`tacada`,`tacadas`)} nos seis buracos. A meta era ${e_(e.campo)}.`,`Jogar de novo`,()=>cJ(e.campo,t),{jogo:`minigolfe`,texto:`Fiz os seis buracos do Minigolfe com ${N(n,`tacada`,`tacadas`)}. A meta era ${e_(e.campo)}.`})}return B(e.feito===`teto`?`Este fica para a próxima`:n===1?`De primeira!`:n<r?`Melhor que a meta!`:n===r?`Na meta!`:`Entrou!`,e.feito===`teto`?`Foram 10 tacadas, o máximo por buraco.`:`${N(n,`tacada`,`tacadas`)}. A meta era ${r}.`,`Próximo buraco`,()=>{t_(e),iJ=``,Sq(e),t()})}function SJ(e,t){tJ??=s5(e=>dJ(e,t),t);let n=xg(e),r=Math.hypot(e.bola.x-n.buraco[0],e.bola.y-n.buraco[1])<14,i=iJ!==``||!pJ(e)||(e.tacadas[e.qual]??0)>0||e.qual>0?iJ:`Puxe para trás e solte.`;return S`<main class="jg mg" data-jogo="minigolfe">
    ${L(`#/minigolfe`,`Menu`,n.nome,S`<span aria-label=${`Buraco ${e.qual+1} de ${bg(e).length}`}
        >${e.qual+1} de ${bg(e).length}</span
      >`)}
    <div
      class="mg__area jg__toque"
      @pointerdown=${t=>function(e,t){pJ(e)&&rJ===null&&t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),rJ={id:t.pointerId,x:t.clientX,y:t.clientY})}(e,t)}
      @pointermove=${e=>mJ(e,t)}
      @pointerup=${n=>hJ(e,n,!0,t)}
      @pointercancel=${n=>hJ(e,n,!1,t)}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div
        class="mg__campo"
        role="img"
        aria-label=${`${n.nome}: ${Cg(e)?`a bola está rolando`:`a bola está parada`}`}
        data-qual=${e.qual}
        data-tacadas=${e.tacadas[e.qual]??0}
        data-feito=${e.feito??w}
        ?data-rola=${Cg(e)}
        ?data-mira=${nJ!==null}
      >
        ${f7([e.campo,e.qual],()=>S`<svg viewBox="0 0 ${100} ${150}">${f1(n,e.campo)}</svg>`)}
        <svg viewBox="0 0 ${100} ${150}">
          ${yJ(e)} ${vJ(e)} ${nJ===null?w:_J(e,nJ)}
          ${e.feito===`caiu`?w:C`<g transform=${`translate(${e.bola.x} ${e.bola.y})`}>${m1}</g>`}
          <g class="mg__bandeira" ?data-perto=${r} transform=${`translate(${n.buraco[0]} ${n.buraco[1]})`}>
            ${p1}
          </g>
        </svg>
      </div>
    </div>
    ${bJ(e)}
    ${e.feito===null?S`<p class="jg__aviso mg__aviso jg__largura" role="status">${i}</p>`:xJ(e,t)}
  </main>`}var CJ={id:`minigolfe`,nome:`Minigolfe`,frase:`Puxe, mire e solte: três campos, com água, ladeira e catavento.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?(eJ??=xq())===null?gJ(t):SJ(eJ,t):gJ(t),esquecer:sJ,tecla:(e,t)=>{if(eJ===null||!pJ(eJ))return!1;let n={ArrowLeft:-3,ArrowRight:wq}[e],r={ArrowUp:Tq,ArrowDown:-.05}[e],[i,a]=xg(eJ).buraco,o=nJ??{rumo:Math.atan2(a-eJ.bola.y,i-eJ.bola.x),forca:.4};if(e===` `||e===`Enter`){if(nJ===null)nJ=o;else return fJ(eJ,nJ,t),!0}else if(n!==void 0)nJ={...o,rumo:o.rumo+n*Math.PI/180};else if(r!==void 0)nJ={...o,forca:Math.min(1,Math.max(0,o.forca+r))};else return!1;return t(),!0}},wJ=`jogos_paciencia_partida`,TJ=`jogos_paciencia_tempos`,EJ=()=>O(wJ),eY=e=>k(wJ,e),tY=[8,7,0],nY=e=>Math.floor(e/13),rY=e=>e%13,iY=e=>nY(e)%2==0,aY=12;function oY(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var sY=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function cY(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function lY(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&nY(r)===i&&e.bases[i]===rY(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?rY(r)===aY:iY(a)!==iY(r)&&rY(a)===rY(r)+1}function uY(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=cY(e,t,r);return i!==null&&lY(e,n,i)}function dY(e,t,n){if(!uY(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=cY(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var fY=e=>e.bases.every(e=>e===13);function pY(e,t,n){let r=cY(e,t,n);if(r===null)return null;let i=9+nY(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>uY(e,[t,r,n]));return u===void 0?null:[t,u,n]}function mY(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+nY(n),1];if(uY(e,r))return r}return null}function hY(e,t){let n=rY(t),r=iY(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function gY(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function _Y(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&rY(e.abertas[0])===aY);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+nY(s),1];if(uY(e,c)){if(hY(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!uY(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):rY(a[0])!==aY&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[nY(i)]===rY(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];uY(e,s)&&n.push({jogadas:[s,[t,9+nY(i),1]],peso:35})}}}for(let{carta:i,toques:a}of gY(e,t)){let o=Array.from({length:a},()=>tY),s=9+nY(i);if(lY(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&hY(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!lY(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var vY=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function yY(e,t,n){let r=new Set,i=[],a=e=>{if(fY(e))return!0;let o=vY(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of _Y(e,t)){let r=sY(e);for(let e of n)dY(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var bY=400,xY=5e3;function SY(e,t){for(;;){let n=hm(Array.from({length:52},(e,t)=>t),t),r=oY(n);if(yY(r,e,bY)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}var CY=e=>JSON.stringify(e);function wY(e){let t=yY(e.mesa,e.compra,xY);if(t===null)return null;let n=new Map,r=sY(e.mesa);for(let i of t)n.set(CY(r),i),dY(r,e.compra,i);return n}var TY=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],EY=90,eX=8,tX=``,nX=null,rX=null,iX=!1,aX;function oX(){tX=``,rX=nX=null,iX=!1,clearTimeout(aX),aX=void 0,mX()}function sX(e,t){eY(SY(e,Math.random)),oX(),y(`paciencia/jogar`),t()}function cX(e,t,n){fY(e.mesa)||(nX=null,tX=``,t===null||!function(e,t){return dY(e.mesa,e.compra,t)?(e.feitas.push(t),!0):!1}(e,t)?tX=`Esta carta ainda não tem para onde ir.`:fY(e.mesa)&&(e.dicas===0&&(iX=pm(TJ,String(e.compra),e.segundos)),I()),eY(e),n())}function lX(e){let t=EJ(),n=t===null?null:mY(t.mesa);t===null||n===null?(aX=void 0,e()):(aX=setTimeout(()=>lX(e),EY),cX(t,n,e))}function uX(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${y1(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${y1(i)}: leve para a coluna vazia.`:`${y1(i)}: ponha sobre ${y1(a)}.`}function dX(e,t){let n=CY(e.mesa);rX?.has(n)||(rX=wY(e)),nX=rX?.get(n)??null,e.dicas+=1,tX=nX===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:uX(e,nX),eY(e),t()}var fX=null,pX=!1;function mX(){for(let e of fX?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);fX=null}var hX=e=>e?.closest(`[data-pilha]`)??null;function gX(e){if(fX?.andou)return;mX(),pX=!1;let t=e.target.closest(`[data-quantas]`),n=hX(t);if(t===null||n===null||e.button!==0||aX!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];fX={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function _X(e){if(fX===null)return;let t=e.clientX-fX.x,n=e.clientY-fX.y;if(!fX.andou){if(Math.hypot(t,n)<eX)return;fX.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of fX.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of fX.cartas)e.style.translate=`${t}px ${n}px`}function vX(e,t,n){if(fX===null)return;let{de:r,quantas:i,andou:a,cartas:o}=fX,s=o[0]?.getBoundingClientRect();if(mX(),!a||s===void 0)return;pX=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=hX(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(uY(t.mesa,s)){cX(t,s,n);return}}}var yX=e=>S`<b>${_1[rY(e)]}${b1(nY(e))}</b>${b1(nY(e))}`,bX=(e,t=0)=>S`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${iY(e)}
    >${yX(e)}</span
  >`,xX=.14,SX=.3,CX=3.9;function wX(e){let t=EJ(),n=j(TJ);return R({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!fY(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${TY.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:TY.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:A(a),escolher:()=>sX(t,e)}})})}function TX(e,t){let n=aX!==void 0;return S`<p class="jg__aviso jg__largura" role="status">${tX}</p>
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{(function(e){e.feitas.pop(),e.mesa=oY(e.baralho);for(let t of e.feitas)dY(e.mesa,e.compra,t)})(e),nX=null,tX=``,eY(e),t()},{desligado:e.feitas.length===0||n})}
      ${z(`dica`,`Dica`,()=>dX(e,t),{desligado:n})}
      ${mY(e.mesa)===null?w:z(`subir`,`Subir todas`,()=>lX(t),{desligado:n})}
    </div>`}function EX(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=nX?.[0],s=nX?.[1],c=(n,r,i,a=0)=>S`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${y1(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${iY(n)}
      ?data-dica=${o===r&&i<=(nX?.[2]??0)}
      @click=${()=>{pX?pX=!1:aX===void 0&&cX(e,pY(e.mesa,r,i),t)}}
    >
      ${yX(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return S`<main class="jg pc" data-jogo="paciencia">
    ${L(`#/paciencia`,`Menu`,N(e.feitas.length,`jogada`,`jogadas`),A(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${gX}
      @pointermove=${_X}
      @pointerup=${n=>vX(n,e,t)}
      @pointercancel=${mX}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return S`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${g1[t]?.nome}: ${N(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${b1(t)} ${e>1?bX(r-1):w}
            ${e>0?c(r,n,1):w}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>bX(e,(t+1-l.length)*u))}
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
          @click=${()=>cX(e,tY,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*xX+Math.max(0,t.length-1)*SX,i=Math.min(1,CX/Math.max(r,1));return S`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${N(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>S`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*xX*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*xX+a*SX)*i))}
          </div>`})}
      </div>
    </div>
    ${fY(e.mesa)?B(`Todas no lugar!`,`Em ${N(e.feitas.length,`jogada`,`jogadas`)} e ${A(e.segundos)}${iX?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>sX(e.compra,t),{jogo:`paciencia`,texto:`Subi todas as cartas da Paciência em ${A(e.segundos)}.`}):TX(e,t)}
  </main>`}var eZ={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?EJ():null;return n===null?wX(t):EX(n,t)},esquecer:oX,bater:()=>{let e=EJ();return e===null||e.feitas.length===0||fY(e.mesa)?!1:(e.segundos+=1,eY(e),!0)}},tZ=e=>e.split(` `),nZ={facil:tZ(`gato pato sapo vaca foca galo lobo urso leão tatu boca dedo mesa sofá cama copo faca bule pote bolo pipa bola dado roda moto trem casa muro rede lago lama lixo lupa luva meia mala saia neve vela vaso flor rosa pera coco caju figo café suco sopa sino selo sala piso rolo rato rabo onda ilha mapa foto fogo fita gelo gota grão hora jogo lata mato moça mola olho pano pele pena poço raio ramo remo seda seta tela teto tubo vale vila alho arca arco anel aula aipo alvo amor beco bico bife boia bota cabo cano capa cera chão cola copa cuia dama doce duna eixo gado gema gola goma guia irmã isca jaca jipe juba lava leme loja maçã mico nave onça osso ouro pavê pião pino raia riso roça saco soja sono taça teia time toca vara viga xale zero ioiô robô bebê judô vovó`),medio:tZ(`metrô amigo anzol areia arroz avião balão balde banco barco barro beijo bicho bloco blusa bolha bolso botão braço brisa burro cabra caixa calça calor caldo campo canal canoa canto carro carta cauda cerca cesta chave chuva cinto circo cobra coala colar conta coral corda coroa corpo couve cravo creme dança dente disco farol feira festa ficha filme fogão folha forno fruta funil gaita galho ganso garfo golfe gorro grade grama grilo grupo hotel jarra jaula lagoa lápis leite lenço letra limão linha livro lousa louça manga mamão manto metal milho moeda moita molho morro mundo museu navio ninho nuvem palco palha panda papel pasta pedal pedra peixe pente piano pilha pinha pista placa poeta pomar pomba ponte porco porta praia prato prego prima pulga pulso rádio rampa régua reino renda ritmo rocha ronco roupa sabão salsa salto samba selva sinal sítio sonho surfe tampa tango tarde tecla tênis terra tigre tinta torre torta touro trigo troca trono turma urubu vagem vagão vapor varal vento verão vidro viola zebra aluno bacia banho barba batom berço brejo buquê chalé chefe clube dupla fenda flora fonte garoa haste jegue lebre lince malha marca melão morsa nariz pavão pudim quati salão senha telha texto trave valsa vespa gruta potro túnel`),dificil:tZ(`tromba abelha açúcar agenda agulha alface âncora árvore azeite baleia banana batata boneca botina brinco cabana cabelo cabide caneca caneta canela carona casaco castor cavalo cebola cereja chapéu cidade cinema coelho colete colher coluna concha cometa coruja dragão escada escola escova esfera espiga estojo estufa fábula faísca farofa feijão figura flauta gaveta geleia girafa goiaba gorila hélice jacaré janela jardim jiboia joelho jornal lancha leitão macaco maleta médico melado menino moinho muleta música novelo óculos orelha ovelha palito panela paçoca parede parque pastel patins pepino pérola peteca picolé pijama pintor pipoca pirata planta pomada queijo quadro raposa riacho sacola salada sapato semana sirene tambor tapete teatro tecido tijolo tomada tomate toalha trança tucano tulipa veludo viagem violão vulcão xadrez xícara cocada bigode bolero bombom broche bronze careta desejo diário enxada fivela folião garoto guache jaleco laptop oceano pincel rabeca rabada regata safira salsão soneca tabela tigela trator treino varejo vitral zangão`)},rZ=`jogos_palpite_partida`,iZ=`jogos_palpite_placar`,aZ=`jogos_palpite_recentes`,oZ=()=>O(rZ),sZ=e=>k(rZ,e),cZ=e=>O(iZ)?.[e]??{vitorias:0,seguidas:0},lZ=(e,t)=>k(iZ,{...O(iZ),[e]:t}),uZ=e=>O(aZ)?.[e]??[],dZ={facil:{letras:4,palpites:7},medio:{letras:5,palpites:6},dificil:{letras:6,palpites:6}},fZ=e=>uS(e).toUpperCase();function pZ(e,t){let n=[...t].filter((t,n)=>t!==e[n]);return[...e].map((e,r)=>{if(e===t[r])return`certa`;let i=n.indexOf(e);return i<0?`fora`:(n.splice(i,1),`noutra`)})}var mZ=e=>e.palpites.at(-1)===fZ(e.palavra),hZ=e=>mZ(e)||e.palpites.length>=dZ[e.nivel].palpites;function gZ(e){let t=fZ(e.palavra),n=new Map;for(let r of e.palpites)pZ(r,t).forEach((e,t)=>{let i=r[t],a=n.get(i);(a===void 0||e===`certa`||e===`noutra`&&a===`fora`)&&n.set(i,e)});return n}function _Z(e){if(e.dica!==null||hZ(e))return!1;let t=[...fZ(e.palavra)].findIndex((t,n)=>!e.palpites.some(e=>e[n]===t));return t<0?!1:(e.dica=t,!0)}var vZ={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},yZ={certa:`no lugar certo`,noutra:`em outro lugar`,fora:`não tem`},bZ=[`De primeira!`,`Que pontaria!`,`Muito bem!`,`Boa!`,`Na conta!`,`Ufa!`,`No último!`],xZ=[`QWERTYUIOP`,`ASDFGHJKL`,`ZXCVBNM`],SZ=400,CZ=170,wZ=``,TZ=null,EZ,eQ=0;function tQ(){wZ=``,TZ=null,eQ=0,clearTimeout(EZ)}function nQ(e,t){let n=function(e,t,n){let r=nZ[e],i=r.filter(e=>!t.includes(e)),a=i.length>0?i:r;return{nivel:e,palavra:a[M(a.length,n)],palpites:[],rascunho:``,dica:null}}(e,uZ(e),Math.random);(function(e,t){let n=Math.floor(nZ[e].length*2/3),r=[...uZ(e),t].slice(-n);k(aZ,{...O(aZ),[e]:r})})(e,n.palavra),sZ(n),tQ(),y(`palpite/jogar`),t()}function rQ(e,t){var n=e;let r=n.rascunho.length<dZ[n.nivel].letras?`curto`:n.palpites.includes(n.rascunho)?`repetido`:(n.palpites.push(n.rascunho),n.rascunho=``,`valeu`);if(r!==`valeu`){eQ+=1,wZ=r===`curto`?`Faltam letras.`:`Este palpite você já deu.`,t();return}wZ=``,hZ(e)&&lZ(e.nivel,function(e,t){return mZ(t)?{vitorias:e.vitorias+1,seguidas:e.seguidas+ +(t.dica===null)}:{...e,seguidas:0}}(cZ(e.nivel),e)),sZ(e);let i=()=>{TZ=null,mZ(e)&&I(),t()};clearTimeout(EZ),c6()?i():(TZ=e.palpites.length-1,EZ=setTimeout(i,SZ+CZ*dZ[e.nivel].letras),t())}function iQ(e,t,n){if(hZ(e))return!1;if(t===`Enter`)return rQ(e,n),!0;if(t===`Backspace`){let t=e;t.rascunho=t.rascunho.slice(0,-1)}else if(!function(e,t){let n=fZ(t);return hZ(e)||!/^[A-Z]$/.test(n)||e.rascunho.length>=dZ[e.nivel].letras?!1:(e.rascunho+=n,!0)}(e,t))return!1;return wZ=``,sZ(e),n(),!0}var aQ=(e,t,n)=>S`<span class="pl__letra" data-marca=${t??w} aria-label=${n}>${e}</span>`,oQ=(e,t,n)=>S`<li>${aQ(e,t,`${e}, ${yZ[t]}`)} ${n}</li>`;function sQ(e){let t=oZ();return R({jogo:`palpite`,classe:`pl`,nome:`Palpite`,regra:`Há uma palavra secreta, sempre uma coisa do dia a dia. Dê um palpite do mesmo tamanho, e as cores contam o que você acertou. Não precisa pôr acento, e o cê vale por cê-cedilha.`,continuar:t!==null&&!hZ(t)&&t.palpites.length>0?{href:`#/palpite/jogar`,texto:`Continuar: ${vZ[t.nivel]}`}:null,escolhas:Object.keys(dZ).map(t=>{let{vitorias:n,seguidas:r}=cZ(t);return{id:t,nome:vZ[t],detalhe:`${dZ[t].letras} letras`,recorde:n===0?void 0:r>1?`${r} seguidas`:N(n,`vitória`,`vitórias`),escolher:()=>nQ(t,e)}}),extra:S`<ul class="pl__legenda jg__largura">
      ${oQ(`G`,`certa`,`A letra está no lugar certo.`)}
      ${oQ(`A`,`noutra`,`A palavra tem a letra, mas em outro lugar.`)}
      ${oQ(`T`,`fora`,`A palavra não tem a letra, ou não a tem outra vez.`)}
    </ul>`})}function cQ(e,t){let{letras:n}=dZ[e.nivel],r=fZ(e.palavra),i=e.palpites[t];if(i!==void 0){let e=pZ(i,r);return S`<div class="pl__linha" ?data-virando=${TZ===t}>
      ${e.map((e,t)=>aQ(i[t],e,`${i[t]}, ${yZ[e]}`))}
    </div>`}let a=t===e.palpites.length&&!hZ(e);return S`<div class="pl__linha" ?data-vez=${a} data-recusa=${a&&eQ>0?eQ%2:w}>
    ${Array.from({length:n},(t,n)=>{let i=a?e.rascunho[n]??``:``,o=a&&i===``&&e.dica===n;return S`<span
        class="pl__letra"
        ?data-cheia=${i!==``}
        ?data-dada=${o}
        aria-label=${i===``?o?`a dica: ${r[n]}`:`vazia`:i}
        >${o?r[n]:i}</span
      >`})}
  </div>`}function lQ(e,t){let n=gZ(e),r=(n,r,i,a)=>S`<button
      type="button"
      class="pl__tecla"
      data-tecla=${n}
      data-marca=${a??w}
      aria-label=${a===void 0?r:`${r}, ${yZ[a]}`}
      @pointerdown=${e=>e.preventDefault()}
      @click=${()=>iQ(e,n,t)}
    >
      ${i}
    </button>`;return S`<div class="pl__teclado" role="group" aria-label="O teclado">
    ${xZ.map((e,t)=>S`<div class="pl__fila">
          ${t===2?r(`Backspace`,`Apagar`,g6(`apagarLetra`)):w}
          ${[...e].map(e=>r(e,e,e,n.get(e)))}
          ${t===2?r(`Enter`,`Dar o palpite`,g6(`enviar`)):w}
        </div>`)}
  </div>`}function uQ(e,t){let{seguidas:n}=cZ(e.nivel),r=e.palavra.toUpperCase();return mZ(e)?B(bZ[e.palpites.length-1]??`Boa!`,`A palavra era ${r}, em ${N(e.palpites.length,`palpite`,`palpites`)}.${n>1?` São ${n} seguidas!`:``}`,`Outra palavra`,()=>nQ(e.nivel,t),{jogo:`palpite`,texto:`Descobri a palavra do Palpite em ${N(e.palpites.length,`palpite`,`palpites`)}, no ${vZ[e.nivel]}.`}):B(`Era ${r}`,`A próxima você pega.`,`Outra palavra`,()=>nQ(e.nivel,t))}function dQ(e,t){let{letras:n,palpites:r}=dZ[e.nivel],i=hZ(e)&&TZ===null;return S`<main class="jg pl" data-jogo="palpite">
    ${L(`#/palpite`,`Menu`,vZ[e.nivel],`${Math.min(e.palpites.length+1,r)} de ${r}`)}
    <div
      class="pl__palpites"
      style=${`--letras:${n};--linhas:${r}`}
      data-palpites=${e.palpites.length}
    >
      ${Array.from({length:r},(t,n)=>cQ(e,n))}
    </div>
    ${i?uQ(e,t):S`<p class="jg__aviso pl__aviso jg__largura" role="status">${wZ}</p>
            ${lQ(e,t)}
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dica===null?`Dica: mostrar uma letra`:`A dica já foi`,()=>{_Z(e)&&(wZ=`Esta letra é do lugar dela.`),sZ(e),t()},{desligado:e.dica!==null||hZ(e)})}
            </div>`}
  </main>`}var fQ={id:`palpite`,nome:`Palpite`,frase:`Descubra a palavra secreta pelas cores das letras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?oZ():null;return n===null?sQ(t):dQ(n,t)},esquecer:tQ,tecla:(e,t)=>{let n=oZ();return n===null||e===`Enter`&&document.activeElement?.matches(`a, button:not(.pl__tecla)`)?!1:iQ(n,e,t)}},pQ=`jogos_pontes_partida`,mQ=`jogos_pontes_tempos`,hQ=()=>O(pQ),gQ=e=>k(pQ,e),_Q={facil:{largura:6,altura:7,ilhas:9,sorteios:1},medio:{largura:7,altura:9,ilhas:14,sorteios:30},dificil:{largura:8,altura:11,ilhas:20,sorteios:45}},vQ=2;function yQ({largura:e,altura:t,ilhas:n},r){let i=e*t,a=new Set([M(i,r)]),o=new Set,s=new Map,c=(t,n)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([r,i])=>{let o=t+r;return o>=0&&o<e&&a.has((n+i)*e+o)});for(let i=0;i<600&&a.size<n;i+=1){let n=[...a][M(a.size,r)],[i,l]=[[1,0],[-1,0],[0,1],[0,-1]][M(4,r)],u=2+Math.min(M(4,r),M(4,r)),d=[],[f,p]=[n%e,Math.floor(n/e)];for(let m=1;m<=u&&(f+=i,p+=l,!(f<0||p<0||f>=e||p>=t));m+=1){let t=p*e+f;if(o.has(t))break;if(a.has(t)||m===u&&!c(f,p)){let e=[Math.min(n,t),Math.max(n,t)].join();if(m>1&&!s.has(e)){a.add(t);for(let e of d)o.add(e);s.set(e,1+M(2,r))}break}d.push(t)}}return a.size<n?null:s}function bQ(e,t,n){let r=new Map;for(let[e,t]of n)for(let n of e.split(`,`).map(Number))r.set(n,(r.get(n)??0)+t);let i=[...r].sort(([e],[t])=>e-t).map(([e,t])=>({casa:e,pede:t})),a=new Map(i.map((e,t)=>[e.casa,t])),o=[];i.forEach(({casa:n},r)=>{for(let i of[!0,!1]){let s=i?1:e,c=i?(Math.floor(n/e)+1)*e:e*t,l=[];for(let e=n+s;e<c;e+=s){let t=a.get(e);if(t!==void 0){l.length>0&&o.push({de:r,para:t,deitado:i,casas:l});break}l.push(e)}}});let s=o.map(e=>({...e,cruza:o.flatMap((t,n)=>t.deitado!==e.deitado&&t.casas.some(t=>e.casas.includes(t))?[n]:[])}));return{ilhas:i,trechos:s,certas:s.map(e=>n.get([i[e.de]?.casa,i[e.para]?.casa].join())??0)}}var xQ=({ilhas:e,trechos:t})=>e.map((e,n)=>t.flatMap((e,t)=>e.de===n||e.para===n?[t]:[]));function SQ({ilhas:e,trechos:t},n,r){let i=new Uint8Array(e.length);i[0]=1;let a=[0];for(let e=0;e<a.length;e+=1){let o=a[e];for(let e of n[o]){if(r[e]===0)continue;let n=t[e],s=n.de===o?n.para:n.de;i[s]!==1&&(i[s]=1,a.push(s))}}return a.length===e.length}function CQ(e,t,{min:n,max:r}){let i=!0;for(;i;){i=!1;for(let[a,o]of t.entries()){let t=e.ilhas[a]?.pede,s=0,c=0;for(let e of o)s+=n[e],c+=r[e];if(s>t||c<t)return!1;for(let e of o){let[a,o]=[n[e],r[e]],l=Math.min(o,t-s+a),u=Math.max(a,t-c+o);if(u!==a||l!==o){if(u>l)return!1;n[e]=u,r[e]=l,s+=u-a,c+=l-o,i=!0}}}for(let[t,{cruza:a}]of e.trechos.entries())if(n[t]!==0)for(let e of a){if(n[e]>0)return!1;r[e]>0&&(r[e]=0,i=!0)}}return SQ(e,t,r)}function wQ(e,t){let n=xQ(e),r=e.trechos.length,i={min:Array.from({length:r},()=>0),max:Array.from({length:r},()=>2)},a=[],o=()=>{for(let e=0;e<r;e+=1)i.min[e]>0&&i.min[e]===i.max[e]&&!a.includes(e)&&a.push(e)},s=(t,r)=>{let a={min:[...i.min],max:[...i.max]};return a.min[t]=r,a.max[t]=r,!CQ(e,n,a)};if(!CQ(e,n,i))return null;o();let c=0;for(;;){let l=e=>i.min[e]!==i.max[e];if(!e.trechos.some((e,t)=>l(t)))return{pontes:i.min,ordem:a,suposicoes:c};if(c>=t)return null;let u=!1;for(let e=0;e<r&&!u;e+=1)l(e)&&(s(e,i.max[e])?(i.max[e]=i.max[e]-1,u=!0):s(e,i.min[e])&&(i.min[e]=i.min[e]+1,u=!0));if(!u||(c+=1,!CQ(e,n,i)))return null;o()}}function TQ(e,t){let n=_Q[e],r=e===`facil`?0:1/0,i=null;for(let a=1;;a+=1){let o=yQ(n,t);if(o!==null){let e=bQ(n.largura,n.altura,o),t=wQ(e,r);t!==null&&t.suposicoes>=(i?.deducao.suposicoes??0)&&(i={...e,deducao:t})}if(i===null||a<n.sorteios&&i.deducao.suposicoes<vQ)continue;let{ilhas:s,trechos:c,certas:l,deducao:u}=i;return{nivel:e,ilhas:s,trechos:c,pontes:c.map(()=>0),certas:l,ordem:u.ordem,historico:[],segundos:0,dicas:0}}}function EQ(e){let t=e.ilhas.map(()=>0);return e.trechos.forEach((n,r)=>{let i=e.pontes[r];t[n.de]=t[n.de]+i,t[n.para]=t[n.para]+i}),t}function e$(e){let t=EQ(e);return e.ilhas.every((e,n)=>t[n]===e.pede)&&SQ(e,xQ(e),e.pontes)}var t$=(e,t)=>(e.trechos[t]?.cruza??[]).some(t=>e.pontes[t]>0);function n$(e,t,n){e.historico.push([t,e.pontes[t]]),e.pontes[t]=n}function r$(e){let t=t=>e.certas[t],n=e.pontes.findIndex((e,n)=>e>t(n)),r=n>=0?n:e.ordem.find(n=>e.pontes[n]<t(n));return r===void 0?null:(n$(e,r,t(r)),e.dicas+=1,{trecho:r,tipo:n>=0?`sobra`:`falta`})}var i$={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},a$=40,o$=5,s$=14,c$=null,l$=null,u$=``,d$=!1;function f$(){l$=c$=null,u$=``,d$=!1}function p$(e,t){gQ(TQ(e,Math.random)),f$(),y(`pontes/jogar`),t()}var m$=(e,t)=>{let{largura:n}=_Q[e.nivel];return{x:t%n*a$+a$/2,y:Math.floor(t/n)*a$+a$/2}};function h$(e,t){e$(e)?(e.dicas===0&&(d$=pm(mQ,e.nivel,e.segundos)),I()):function(e){let t=EQ(e);return e.ilhas.every((e,n)=>t[n]===e.pede)&&!SQ(e,xQ(e),e.pontes)}(e)&&(u$=`As contas batem, mas há um grupo sozinho: todas têm de se ligar.`),gQ(e),t()}function g$(e,t,n){e$(e)||(l$=null,u$=``,function(e,t){return e.trechos[t]===void 0||t$(e,t)?!1:(n$(e,t,(e.pontes[t]+1)%3),!0)}(e,t)?h$(e,n):(u$=`Uma ponte não passa por cima da outra.`,n()))}function _$(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(_Q[e.nivel].largura*a$+10)/n.width;return{x:(t.clientX-n.left)*r-o$,y:(t.clientY-n.top)*r-o$}}function v$(e,t,n,r){let i=Math.abs(n)>Math.abs(r),a=i?n>0:r>0,o=e.trechos.findIndex(e=>e.deitado===i&&(a?e.de:e.para)===t);return o<0?null:o}function y$(e,{x:t,y:n}){let r=Math.floor(n/a$)*_Q[e.nivel].largura+Math.floor(t/a$),i=e.trechos.flatMap((e,t)=>e.casas.includes(r)?[t]:[]),a=m$(e,r),o=Math.abs(n-a.y)<=Math.abs(t-a.x);return i.find(t=>e.pontes[t]>0)??i.find(t=>e.trechos[t]?.deitado===o)??i[0]??null}function b$(e,t,n){if(e$(e)||t.button!==0||!t.isPrimary)return;let r=_$(e,t),i=e.ilhas.findIndex(({casa:t})=>{let n=m$(e,t);return Math.hypot(r.x-n.x,r.y-n.y)<a$/2});if(i>=0){t.currentTarget.setPointerCapture(t.pointerId),c$={ilha:i,de:r,trecho:null},n();return}let a=y$(e,r);a!==null&&g$(e,a,n)}function x$(e,t,n){if(c$===null||!t.isPrimary)return;let{x:r,y:i}=_$(e,t),[a,o]=[r-c$.de.x,i-c$.de.y],s=Math.hypot(a,o)<s$?null:v$(e,c$.ilha,a,o);s!==c$.trecho&&(c$.trecho=s,n())}function S$(e){let t=hQ(),n=j(mQ);return R({jogo:`pontes`,classe:`pn`,nome:`Pontes`,regra:`Cada ilha diz quantas pontes quer. Arraste de uma ilha à vizinha para construir: até duas por par, sem cruzar outra. No fim, dá para passear por todas. Todo mar sai só pela lógica.`,continuar:t!==null&&!e$(t)&&t.historico.length>0?{href:`#/pontes/jogar`,texto:`Continuar: ${i$[t.nivel]}`}:null,escolhas:Object.keys(_Q).map(t=>{let r=n[t];return{id:t,nome:i$[t],detalhe:r===void 0?`${_Q[t].ilhas} ilhas`:A(r),escolher:()=>p$(t,e)}})})}function C$(e,t){return Array.from({length:Math.round(e*t/4)},(n,r)=>C`<path class="pn__onda" d=${`M${(r*61+17)%(e*a$-24)} ${(r*97+23)%(t*a$-12)+8} q5 -5 10 0 t10 0`}></path>`)}var w$=(e,t)=>{let n=e.ilhas[t],{largura:r}=_Q[e.nivel];return`ilha de ${n.pede} (linha ${Math.floor(n.casa/r)+1}, coluna ${n.casa%r+1})`};function T$(e,t,n,r){let i=m$(e,e.ilhas[t.de].casa),a=(t.casas.length+1)*a$,o=e.pontes[n],s=c$!==null&&(t.de===c$.ilha||t.para===c$.ilha),c=o===0?`sem ponte`:N(o,`ponte`,`pontes`);return C`<g class="pn__vao" role="button" tabindex=${r?-1:0} data-trecho=${n} data-pontes=${o}
      ?data-dica=${l$===n} ?data-mira=${c$?.trecho===n} ?data-pode=${s&&!t$(e,n)}
      transform=${`translate(${i.x} ${i.y})${t.deitado?``:` rotate(90)`}`}
      aria-label=${`Da ${w$(e,t.de)} à ${w$(e,t.para)}: ${c}`}>
    <rect class="pn__foco" x="17" y="-11" width=${a-34} height="22" rx="8"></rect>
    <path class="pn__rumo" d=${`M20 0 H${a-20}`}></path>
    ${o===0?w:C`<g class="pn__ponte" transform="translate(13 0)">${t0(o,a-26)}</g>`}
  </g>`}function E$(e,t){let{largura:n,altura:r}=_Q[e.nivel],[i,a]=[n*a$,r*a$],o=EQ(e),s=e$(e);return S`<main class="jg pn" data-jogo="pontes">
    ${L(`#/pontes`,`Menu`,`${e.ilhas.filter((e,t)=>o[t]===e.pede).length} de ${e.ilhas.length}`,A(e.segundos))}
    <svg
      class="pn__mar jg__toque"
      style=${`--proporcao:${(i+10)/(a+10)}`}
      viewBox="${-5} ${-5} ${i+10} ${a+10}"
      role="group"
      aria-label=${`O mar, com ${e.ilhas.length} ilhas`}
      ?data-pronto=${s}
      @pointerdown=${n=>b$(e,n,t)}
      @pointermove=${n=>x$(e,n,t)}
      @pointerup=${()=>function(e,t){let n=c$;c$=null,n!==null&&(n.trecho===null?(u$=`Arraste até a ilha vizinha, ou toque na água entre as duas.`,t()):g$(e,n.trecho,t))}(e,t)}
      @pointercancel=${()=>{c$=null,t()}}
    >
      <rect class="pn__agua" x=${-5} y=${-5} width=${i+10} height=${a+10} rx="22"></rect>
      ${C$(n,r)}
      <g transform=${`translate(${i*.64} ${a*.47})`}>${n0}</g>
      <g transform=${`translate(${i*.2} ${a*.9}) scale(-1 1)`}>${n0}</g>
      ${e.trechos.map((t,n)=>T$(e,t,n,s))}
      ${e.ilhas.map(({casa:t,pede:n},r)=>{let{x:i,y:a}=m$(e,t),s=o[r];return C`<g class="pn__ilha" data-ilha=${r} data-estado=${s===n?`pronta`:s>n?`demais`:`falta`} ?data-dedo=${c$?.ilha===r}
          transform=${`translate(${i} ${a})`}>
          ${E1}
          <g class="pn__enfeite" transform="translate(9.5 -5)">${T1(t)}</g>
          <circle class="pn__placa" r="9.6"></circle>
          <text class="pn__numero" y="5.4">${n}</text>
        </g>`})}
    </svg>
    ${s?B(`Todas ligadas!`,`Em ${A(e.segundos)}${d$?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>p$(e.nivel,t),{jogo:`pontes`,texto:`Liguei as ${e.ilhas.length} ilhas das Pontes no ${i$[e.nivel]} em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${u$}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){let t=e.historico.pop();t!==void 0&&(e.pontes[t[0]]=t[1])})(e),l$=null,u$=``,gQ(e),t()},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=r$(e);n!==null&&(l$=n.trecho,u$=n.tipo===`sobra`?`Aqui havia ponte demais.`:`Aqui a ponte é certa.`,h$(e,t))}(e,t))}
            </div>`}
  </main>`}var De={id:`pontes`,nome:`Pontes`,frase:`Ligue as ilhas até dar para passear por todas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?hQ():null;return n===null?S$(t):E$(n,t)},esquecer:f$,bater:()=>{let e=hQ();return e===null||e$(e)||c$!==null?!1:(e.segundos+=1,gQ(e),!0)},tecla:(e,t)=>{let n=hQ(),r=document.activeElement?.closest(`[data-trecho]`);return n===null||!r||e!==`Enter`&&e!==` `?!1:(g$(n,Number(r.dataset.trecho),t),!0)}},Oe=`jogos_quatro_partida`,ke=`jogos_quatro_vitorias`,Ae=()=>O(Oe),je=e=>k(Oe,e),Me=42,Ne=Array.from({length:Me},(e,t)=>t).flatMap(e=>{let[t,n]=[e%7,Math.floor(e/7)];return[[1,0],[0,1],[1,1],[-1,1]].flatMap(([r,i])=>{let a=t+r*3,o=n+i*3;return a<0||a>=7||o>=6?[]:[[0,1,2,3].map(t=>e+t*(i*7+r))]})}),Pe=Array.from({length:Me},(e,t)=>Ne.flatMap((e,n)=>e.includes(t)?[n]:[])),Fe=e=>e.jogadas.length%2==0?e.saiu:-e.saiu;function Ie(e,t){for(let n=5;n>=0;--n){let r=n*7+t;if(e[r]===0)return r}return null}function Le(e){let t=Array.from({length:Me},()=>0),n=e.saiu,r=null;for(let i of e.jogadas)(r=Ie(t,i))!==null&&(t[r]=n),n=-n;let i=Ne.filter(e=>{let n=t[e[0]];return n!==0&&e.every(e=>t[e]===n)}),a=[...new Set(i.flat())],o=a[0]===void 0?0:t[a[0]],s=o===1?`joaninhas`:o===-1?`abelhas`:e.jogadas.length===Me?`empate`:`jogando`;return{casas:t,ultima:r,estado:s,alinhadas:a}}var Re=(e,t)=>({modo:e,saiu:t,jogadas:[]});function ze(e){if(e.modo===`dupla`)return Math.min(1,e.jogadas.length);let t=Fe(e)===1?2:1;return e.jogadas.length>=t?t:0}var Be=e=>{e.jogadas.length-=ze(e)},Ve=6e4,He=3,Ue=.65,We=1e4,Ge=[0,1,4,9,0],Ke=[3,2,4,1,5,0,6],qe=65521,Je=0,Ye=1,Xe=2;function Ze(e,t){let n=new Int8Array(7),r=new Int8Array(Ne.length),i=new Int8Array(Ne.length),a=e=>e===1?r:i,o=0,s=0,c=0,l=0,u=new Float64Array(qe).fill(-1),d=new Int16Array(qe),f=new Int8Array(qe),p=new Int8Array(qe),m=new Int8Array(qe),ee=e=>{let[t,n]=[r[e],i[e]];return t>0&&n>0?0:Ge[t]-Ge[n]},te=e=>(5-n[e])*7+e,h=(e,t,n)=>{let r=a(t);for(let t of Pe[e])o-=ee(t),r[t]=r[t]+n,o+=ee(t);c+=n},g=(e,t)=>{let r=n[e];h(te(e),t,1),n[e]=r+1,l+=2**(e*7+r+ +(t===1))},_=(e,t)=>{let r=n[e]-1;n[e]=r,h(te(e),t,-1),l-=2**(e*7+r+ +(t===1))},ne=e=>n[e]<6,re=(e,t)=>{let n=a(t);for(let t of Pe[te(e)])if(n[t]===3)return!0;return!1};e.forEach((e,t)=>{e!==0&&h(t,e,1)});for(let t=0;t<7;t+=1)for(let r=5;r>=0&&e[r*7+t]!==0;--r)n[t]=n[t]+1;let ie=()=>Ke.filter(ne),v=(e,t,n,r,i)=>{if(s+=1,c===Me)return 0;for(let n of Ke)if(ne(n)&&re(n,e))return We+t;let a=-1;for(let n of Ke)if(ne(n)&&re(n,-e)){if(a>=0)return-(We+t-1);a=n}if(t<=0||s>i)return o*e;let ee=l%qe,te=u[ee]===l;if(te&&f[ee]===t){let e=d[ee],t=p[ee];if(t===Je||t===Ye&&e>=r||t===Xe&&e<=n)return e}let h=a>=0?a:te?m[ee]:-1,ie=l,ae=-1/0,oe=0,se=n;for(let n=-1;n<(a>=0?0:7);n+=1){let a=n<0?h:Ke[n];if(a<0||n>=0&&a===h||!ne(a))continue;g(a,e);let o=-v(-e,t-1,-r,-se,i);if(_(a,e),o>ae&&(ae=o,oe=a),o>se&&(se=o),se>=r)break}return s<=i&&(u[ee]=ie,d[ee]=ae,f[ee]=t,p[ee]=ae>=r?Ye:ae<=n?Xe:Je,m[ee]=oe),ae};return{abertas:ie,fecha:e=>ie().find(t=>re(t,e))??null,melhor:(e,n)=>{let r=ie();for(let i=1;i<=e;i+=1){let e=-1/0,a=new Map;for(let o of r){g(o,t);let r=-v(-t,i-1,-1/0,-e,n);_(o,t),a.set(o,r),r>e&&(e=r)}if(s>n||(r=[...r].sort((e,t)=>a.get(t)-a.get(e)),Math.abs(e)>=9958||i+c>=Me))break}return r[0]??null}}}function Qe(e,t,n){let{casas:r,estado:i}=Le(e);if(i!==`jogando`)return null;let a=Fe(e),o=Ze(r,a),s=o.fecha(a);if(s!==null)return s;let c=o.fecha(-a);if(t===`dificil`)return c??o.melhor(Me,Ve);if(t===`medio`)return c??o.melhor(He,1/0);if(c!==null&&n()<Ue)return c;let l=o.abertas();return l[Math.min(M(l.length,n),M(l.length,n))]??null}var $e={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},Dt=40,Ot=42,kt=16.5,At=750,jt,Mt=null,Nt=``;function Pt(){clearTimeout(jt),jt=void 0,Mt=null,Nt=``}function Ft(e,t,n){je(Re(e,t)),Pt(),y(`quatro/jogar`),n()}var It=e=>e.modo!==`dupla`&&Fe(e)===-1;function Lt(e,t,n){if(Mt=null,Nt=``,function(e,t){let n=Le(e);return n.estado!==`jogando`||t<0||t>=7||Ie(n.casas,t)===null?!1:(e.jogadas.push(t),!0)}(e,t)){let{estado:t}=Le(e);if(t===`joaninhas`&&e.modo!==`dupla`){let t=j(ke);k(ke,{...t,[e.modo]:(t[e.modo]??0)+1})}(t===`joaninhas`||t===`abelhas`&&e.modo===`dupla`)&&I(),je(e)}else Nt=`Esta coluna já encheu.`;n()}function Rt(e,t,n){Le(e).estado!==`jogando`||It(e)||Lt(e,t,n)}function zt(e,t){It(e)&&jt===void 0&&Le(e).estado===`jogando`&&(jt=setTimeout(()=>{if(jt=void 0,e.modo===`dupla`)return;let n=Qe(e,e.modo,Math.random);n!==null&&Lt(e,n,t)},At))}function Bt(e){let t=Ae(),n=j(ke);return R({jogo:`quatro`,classe:`ql`,nome:`Quatro em Linha`,regra:`Toque numa coluna, e a joaninha cai até a primeira casa livre. Ganha quem alinhar quatro primeiro: deitadas, em pé ou na diagonal. Olho nas abelhas!`,continuar:t!==null&&t.jogadas.length>0&&Le(t).estado===`jogando`?{href:`#/quatro/jogar`,texto:`Continuar: ${$e[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys($e).map(t=>{let r=n[t]??0,i=r===0?`as abelhas`:N(r,`vitória`,`vitórias`);return{id:t,nome:$e[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>Ft(t,1,e)}})})}var Vt=e=>(e+.5)*Dt,Ht=(()=>{let[e,t]=[7*Dt,6*Dt],n=Array.from({length:42},(e,t)=>{let[n,r]=[Vt(t%7),(Math.floor(t/7)+.5)*Dt];return{x:n,y:r,d:`M${n-kt} ${r} a${kt} ${kt} 0 1 0 ${kt*2} 0 a${kt} ${kt} 0 1 0 -33 0 Z`}});return C`<path fill="#1d57c4" fill-rule="evenodd"
      d=${`M-8 4 a12 12 0 0 1 12 -12 H${e-4} a12 12 0 0 1 12 12 V${t} a12 12 0 0 1 -12 12 H4 a12 12 0 0 1 -12 -12 Z ${n.map(e=>e.d).join(` `)}`}></path>
    <path fill="#3f83f5" fill-rule="evenodd"
      d=${`M-8 4 a12 12 0 0 1 12 -12 H${e-4} a12 12 0 0 1 12 12 V${t-4} a12 12 0 0 1 -12 12 H4 a12 12 0 0 1 -12 -12 Z ${n.map(e=>e.d).join(` `)}`}></path>
    ${n.map(e=>C`<circle cx=${e.x} cy=${e.y} r=${kt} fill="none" stroke="#1d57c4" stroke-width="2.4"></circle>`)}`})();function Ut(e,t,n,r){let i=Ie(t.casas,n),a=Array.from({length:6},(e,r)=>t.casas[r*7+n]).filter(e=>e!==0).length,o=r&&i!==null;return C`<g class="ql__coluna" role="button" tabindex=${o?0:-1} data-coluna=${n} data-pecas=${a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${Mt===n}
      aria-label=${`Coluna ${n+1}: ${i===null?`cheia`:N(a,`peça`,`peças`)}`}>
    <rect class="ql__trilho" x=${n*Dt+1} y=${-41} width=${38} height=${Ot+6*Dt+4} rx="12"></rect>
    ${o?C`<g class="ql__espera" transform=${`translate(${Vt(n)} -24)`}>${s0(Fe(e))}</g>`:w}
  </g>`}var Wt=e=>Fe(e)===1?`joaninhas`:`abelhas`;function Gt(e,{estado:t},n){let r=Math.ceil(e.jogadas.length/2),[i,a]=t===`empate`?[`Empate`,`A mesa encheu, e ninguém alinhou quatro.`]:e.modo===`dupla`?[`As ${t} ganharam!`,`Com ${N(r,`peça`,`peças`)}.`]:t===`joaninhas`?[`Você ganhou!`,`No ${$e[e.modo]}, com ${N(r,`joaninha`,`joaninhas`)}.`]:[`As abelhas ganharam`,`Desfazer volta a última jogada, para tentar outro caminho.`];return B(i,a,`Jogar outra`,()=>Ft(e.modo,-e.saiu,n),t===`joaninhas`&&e.modo!==`dupla`?{jogo:`quatro`,texto:`Alinhei quatro joaninhas e ganhei das abelhas no Quatro em Linha, no ${$e[e.modo]}.`}:null)}function Kt(e,t){zt(e,t);let n=Le(e),r=n.estado===`jogando`,i=r&&!It(e),a=e=>n.casas.filter(t=>t===e).length,[o,s]=[7*Dt,6*Dt];return S`<main class="jg ql" data-jogo="quatro">
    ${L(`#/quatro`,`Menu`,$e[e.modo],`${a(1)} × ${a(-1)}`)}
    <svg
      class="ql__mesa"
      viewBox="${-8} ${-42} ${o+16} ${s+Ot+14}"
      role="group"
      aria-label=${`A mesa, de 7 colunas por 6 linhas`}
      data-vez=${r?Wt(e):w}
      @click=${n=>{let r=n.target.closest(`[data-coluna]`);r!==null&&Rt(e,Number(r.dataset.coluna),t)}}
    >
      <rect class="ql__fundo" x="-4" y="-4" width=${o+8} height=${s+10} rx="10"></rect>
      ${n.casas.map((e,t)=>e===0?w:C`<g transform=${`translate(${Vt(t%7)} ${(Math.floor(t/7)+.5)*Dt})`}>
              <g class="ql__peca" data-casa=${t} data-lado=${e} ?data-chegou=${n.ultima===t}
                ?data-alinhada=${n.alinhadas.includes(t)} ?data-apagada=${n.alinhadas.length>0&&!n.alinhadas.includes(t)}
                style=${`--queda:${-(Math.floor(t/7)+1.4)*Dt}px;--tempo:${.24+Math.floor(t/7)*.055}s`}
                >${s0(e)}</g></g>`)}
      ${Ht}
      ${n.alinhadas.map((e,t)=>C`<circle class="ql__anel" style=${`--n:${t}`} cx=${Vt(e%7)}
            cy=${(Math.floor(e/7)+.5)*Dt} r=${17}></circle>`)}
      ${Array.from({length:7},(t,r)=>Ut(e,n,r,i))}
    </svg>
    ${r?S`<p class="jg__aviso jg__largura" role="status">${It(e)?`As abelhas estão pensando…`:Nt===``?e.modo===`dupla`?`A vez é das ${Wt(e)}.`:`A sua vez: escolha uma coluna.`:Nt}</p>`:Gt(e,n,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{Pt(),Be(e),je(e),t()},{desligado:ze(e)===0||n.estado===`joaninhas`&&e.modo!==`dupla`})}
      ${r?z(`dica`,`Dica`,()=>function(e,t){Mt=Qe(e,`dificil`,Math.random),Nt=Mt===null?``:`Experimente a coluna ${Mt+1}.`,t()}(e,t),{desligado:!i}):w}
    </div>
  </main>`}var qt={id:`quatro`,nome:`Quatro em Linha`,frase:`Joaninhas contra abelhas: alinhe quatro antes delas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?Ae():null;return n===null?Bt(t):Kt(n,t)},esquecer:Pt,tecla:(e,t)=>{let n=Ae();if(n===null)return!1;let r=document.activeElement?.closest(`[data-coluna]`),i=e===`Enter`||e===` `?Number(r?.dataset.coluna??NaN):Number(e)-1;return!Number.isInteger(i)||i<0||i>=7?!1:(Rt(n,i,t),!0)}},Jt=`jogos_sudoku_partida`,Yt=`jogos_sudoku_opcoes`,Xt=`jogos_sudoku_tempos`,Zt={relogio:!0,marcarRepetidos:!0,conferir:!1},Qt=()=>O(Jt),$t=e=>k(Jt,e),Dn=()=>({...Zt,...O(Yt)}),On=e=>k(Yt,e),kn=[1,2,3,4,5,6,7,8,9],An=Array.from({length:81},(e,t)=>t),jn=[0,1,2,3,4,5,6,7,8].flatMap(e=>[An.filter(t=>Math.floor(t/9)===e),An.filter(t=>t%9===e),An.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),Mn=An.map(e=>[...new Set(jn.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]),Nn=1022;function Pn(e,t){let n=0;for(let r of Mn[t]??[])n|=1<<(e[r]??0);return Nn&~n}function Fn(e){let t=0;for(let n=e;n!==0;n&=n-1)t+=1;return t}var In=e=>kn.filter(t=>!!(e&1<<t)),Ln=e=>31-Math.clz32(e&-e);function Rn(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function zn(e){let t=-1,n=0,r=10;for(let i of An){if(e[i]!==0)continue;let a=Pn(e,i),o=Fn(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:In(n)}}function Bn(e,t=2){let n=[...e],r=0,i=()=>{let e=zn(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function Vn(e){let t=An.map(()=>0),n=()=>{let r=zn(t);if(r===null)return!0;for(let i of Rn(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function Hn(e){let t=An.map(t=>e[t]===0?Pn(e,t):0);for(let e of An){let n=t[e]??0;if(n!==0&&!(n&n-1))return[e,Ln(n)]}for(let e of jn){let n=0,r=0;for(let i of e){let e=t[i]??0;r|=n&e,n|=e}let i=n&~r;if(i===0)continue;let a=Ln(i),o=e.find(e=>!!((t[e]??0)&1<<a));if(o!==void 0)return[o,a]}return null}function Un(e){let t=[...e];for(let e=Hn(t);e!==null;e=Hn(t))t[e[0]]=e[1];return!t.includes(0)}var Wn={facil:40,medio:31,dificil:24};function Gn(e,t,n){let r=[...e],i=81;for(let e of Rn(An,n)){if(i<=Wn[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?Bn(r)===1:Un(r))?--i:r[e]=n}return r}function Kn(e,t){let n=Vn(t),r=Gn(n,e,t);for(let i=0;i<20&&e===`dificil`&&Un(r);i++)n=Vn(t),r=Gn(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:An.map(()=>0),historico:[],segundos:0,dicas:0}}function qn(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function Jn(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){qn(e,[[t,0,0]]);return}let r=(Mn[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});qn(e,[[t,n,0],...r])}function Yn(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||qn(e,[[t,0,0]])}function Xn(e){return e.valores.every((t,n)=>t===e.solucao[n])}var Zn=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],Qn=e=>Zn.find(([t])=>t===e)?.[1]??e,$n=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],Dr=null,Or=!1,kr=!1;function Ar(){Dr=null,kr=Or=!1}function jr(e,t){$t(Kn(e,Math.random)),Ar(),y(`sudoku/jogar`),t()}function Mr(e,t,n){Xn(e)||(t(),Xn(e)&&I(),Xn(e)&&e.dicas===0&&(kr=pm(Xt,e.nivel,e.segundos)),$t(e),n())}function Nr(e,t){Dr!==null&&(Or?function(e,t,n){e.dados[t]===0&&e.valores[t]===0&&qn(e,[[t,0,(e.notas[t]??0)^1<<n]])}(e,Dr,t):Jn(e,Dr,t))}var Pr={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function Fr(e){let t=Dn(),n=Qt(),r=j(Xt);return R({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.`,continuar:n!==null&&!Xn(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${Qn(n.nivel)}`}:null,escolhas:Zn.map(([t,n])=>{let i=r[t];return{id:t,nome:n,detalhe:i===void 0?`sem tempo ainda`:`melhor: ${A(i)}`,escolher:()=>jr(t,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${$n.map(([n,r])=>v6(n,r,t[n],r=>{On({...t,[n]:r}),e()}))}
      </div>`})}function Ir(e,t,n){let r=t.marcarRepetidos?function(e){return new Set(An.filter(t=>e[t]!==0&&Mn[t]?.some(n=>e[n]===e[t])))}(e.valores):new Set,i=new Set(Dr===null?[]:Mn[Dr]),a=Dr===null?0:e.valores[Dr];return S`<div class="sd__grade">
    ${e.valores.map((o,s)=>{let c=e.dados[s]!==0,l=r.has(s)||t.conferir&&o!==0&&o!==e.solucao[s],u=e.notas[s]??0;return S`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${o===0?`vazia`:o}`}
        aria-pressed=${Dr===s}
        data-i=${s}
        ?data-quadro=${(Math.floor(s/27)+Math.floor(s%9/3))%2==1}
        data-valor=${o}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${o!==0&&o===a}
        ?data-errada=${l}
        @click=${()=>{Dr=s,n()}}
      >
        ${o===0?u===0?w:S`<span class="sd__notas"
                >${kn.map(e=>S`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function Lr(e,t){let n=Dn(),r=n=>()=>Mr(e,n,t),i=e.dicas>0?`, com ${N(e.dicas,`dica`,`dicas`)}`:``;return S`<main class="jg sd" data-jogo="sudoku">
    ${L(`#/sudoku`,`Menu`,Qn(e.nivel),n.relogio?A(e.segundos):w)}
    ${Ir(e,n,t)}
    ${Xn(e)?B(`Resolvido!`,`Em ${A(e.segundos)}${kr?`, o seu melhor tempo`:``}${i}.`,`Jogar outro`,()=>jr(e.nivel,t),{jogo:`sudoku`,texto:`Resolvi um Sudoku no ${Qn(e.nivel)} em ${A(e.segundos)}${i}.`}):S`<div class="sd__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,r(()=>function(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}(e)),{desligado:e.historico.length===0})}
              ${z(`apagar`,`Apagar`,r(()=>Dr!==null&&Yn(e,Dr)))}
              ${z(`anotar`,`Anotar`,()=>{Or=!Or,t()},{ligado:Or})}
              ${z(`dica`,`Dica`,r(()=>{Dr=function(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:An.find(n);return r===void 0?null:(Jn(e,r,e.solucao[r]??0),e.dicas+=1,r)}(e,Dr)}))}
            </div>
            <div class="sd__numeros jg__largura">
              ${kn.map(t=>S`<button
                    type="button"
                    class="jg__botao"
                    data-numero=${t}
                    ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                    @click=${r(()=>Nr(e,t))}
                  >
                    ${t}
                  </button>`)}
            </div>`}
  </main>`}var Rr=`jogos_telhado_recordes`,zr=1500,Br=320,Vr=380,Hr=`normal`,Ur=null,Wr=null;function Gr(){Wr?.parar(),Ur=Wr=null}var Kr={susto:`Ai!`,queda:`Lá vem o balão!`,vida:`Uma vida de volta!`,pombo:`Que pulo!`};function qr(e,t){let n=Ur;if(n===null||n.parada||av(n.partida))return;let r=n.partida;n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null);for(let t of n.brilhos)t.idade+=e;n.brilhos=n.brilhos.filter(e=>e.idade<Br);for(let t of yv(r,e,Math.random)){let e=Kr[t];e!==void 0&&(n.recado={texto:e,falta:zr}),(t===`peixe`||t===`dourado`)&&n.brilhos.push({x:r.x+5,y:r.y-6,dourado:t===`dourado`,idade:0})}av(r)&&(n.recado=null,n.recorde=mm(Rr,r.ritmo,sv(r)),n.recorde&&I()),t()}function Jr(e){Gr(),Ur={partida:function(e,t){let n={ritmo:e,x:0,y:92,vy:0,chao:!0,noAr:0,segura:null,pedido:0,cambalhota:!0,gira:null,vidas:7,peixes:0,dourados:0,balao:!1,susto:0,telhados:[{numero:0,x:-110,fim:110*1.1,y:92,coisas:[]}],noCeu:[],feitos:0,sobra:0};return uv(n,t),n}(Hr,Math.random),parada:!0,comecou:!1,recorde:!1,recado:null,brilhos:[]},Wr=s5(t=>qr(t,e),()=>{Ur!==null&&(Ur.parada=!0,dv(Ur.partida)),e()}),e()}function Yr(e){Ur===null||av(Ur.partida)||(Ur.parada?(Ur.parada=!1,Ur.comecou=!0,e()):function(e){av(e)||e.segura!==null||(e.segura=0,e.pedido=x0)}(Ur.partida))}var Xr=()=>{Ur!==null&&dv(Ur.partida)};function Zr(e){let t=j(Rr);return R({jogo:`telhado`,classe:`gt`,nome:`Gato no Telhado`,regra:`O gato corre sozinho, e o toque pula. Segure para ir mais alto, e toque de novo no ar para dar a cambalhota. Pesque os peixes: a cada 50, uma das sete vidas volta.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(c0).map(n=>{let r=t[n];return{id:n,nome:c0[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${is(r)}`,escolher:()=>function(e,t){Gr(),Hr=e,y(`telhado/jogar`),t()}(n,e)}})})}function Qr(e){let t=e.gira===null||c6()?0:Math.min(1,e.gira/Vr)*360,n=e.chao||e.balao?0:Math.max(-18,Math.min(18,e.vy/7));return C`<g class="gt__gato" opacity=${e.susto>0&&!e.balao&&!av(e)&&Math.floor(e.susto/110)%2==1?.35:1} transform=${`translate(26 ${e.y.toFixed(2)})`}>
    ${e.balao?Ey:w}
    <g transform=${`rotate(${(t+n).toFixed(1)} 0 -6)`}>${Ty(e.x/3.2,!e.chao)}</g>
  </g>`}var $r=e=>C`<g role="img" aria-label=${N(e,`vida`,`vidas`)}>${Array.from({length:7},(t,n)=>C`<path class="gt__vida" ?data-foi=${n>=e} d=${e2}
      transform=${`translate(${7+n*7.6} 8) scale(1.05)`}></path>`)}</g>`;function Di(e,t){let n=e.x-26,r=e.telhados.filter(e=>e.x<n+110+4&&e.fim>n-4);return C`${f7([],()=>Ev)} ${function(e){let t=Math.floor(e/wv),n=Math.max(0,(e/wv-t-.65)/Tv);return C`${ey[t%Cv.length]}
    ${n>0?C`<g opacity=${n.toFixed(2)}>${ey[(t+1)%Cv.length]}</g>`:``}`}(e.x)}
    ${oy.map(({anda:t,volta:n,desenho:r})=>C`<g transform=${`translate(${(-(e.x*t%n)).toFixed(2)} 0)`}>${r}</g>`)}
    <g transform=${`translate(${(-n).toFixed(2)} 0)`}>
      ${fS(r,e=>e.numero,t=>C`<g transform=${`translate(${t.x.toFixed(2)} 0)`}>${f7([t],()=>fy(t))}</g>
          ${t.coisas.filter(e=>e.tipo===`pombo`).map(n=>function(e,t,n){let r=e.usada?Math.max(0,n-e.x):0,i=e.usada&&Math.floor(r/5)%2==0;return C`<g transform=${`translate(${e.x+r*1.3} ${t-r*1.1})`}>${e.usada?C`<g transform=${i?`scale(1 0.8)`:``}>${my}</g>`:py}</g>`}(n,t.y,e.x))}`)}
      ${fS(e.noCeu.filter(e=>e.x<n+110+6&&e.x>n-6),e=>e.numero,e=>C`<g transform=${`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`}>${e.dourado?_y:gy}</g>`)}
      ${t.map(e=>{let t=e.idade/Br;return C`<path d=${t2} fill=${e.dourado?`#ffd83d`:`#fff`} opacity=${(1-t).toFixed(2)}
          transform=${`translate(${e.x+t*6} ${e.y-t*9}) scale(${.7+t*(e.dourado?1.8:1)})`}></path>`})}
    </g>
    ${Qr(e)} ${$r(e.vidas)}`}function Oi(e){Ur===null&&Jr(e);let t=Ur,n=t.partida,r=av(n)?null:t.parada?t.comecou?`Pausado: toque para correr`:`Toque para correr`:t.recado?.texto??null;return S`<main class="jg gt" data-jogo="telhado">
    ${L(`#/telhado`,`Menu`,`${is(sv(n))} pontos`,`${is(ov(n))} m`)}
    <div
      class="gt__area jg__toque"
      @pointerdown=${t=>{t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),Yr(e))}}
      @pointerup=${Xr}
      @pointercancel=${Xr}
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
          ${Di(n,t.brilhos)}
        </svg>
        <p class="gt__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${av(n)?w:S`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Correr`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${av(n)?B(t.recorde?`Recorde!`:`Foram-se as sete vidas`,`${is(ov(n))} metros e ${N(n.peixes,`peixe`,`peixes`)}: ${is(sv(n))} pontos no ritmo ${c0[n.ritmo][0]}.`,`De novo`,()=>Jr(e),{jogo:`telhado`,texto:`O meu gato correu ${is(ov(n))} metros no Gato no Telhado e fez ${is(sv(n))} pontos.`}):w}
  </main>`}var ki=new Set([` `,`ArrowUp`,`w`,`W`]),Ai={id:`telhado`,nome:`Gato no Telhado`,frase:`Um toque pula: corra pelos telhados e pesque os peixes.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?Oi(t):Zr(t),esquecer:Gr,tecla:(e,t)=>Ur===null||av(Ur.partida)||!ki.has(e)?!1:(Yr(t),!0),teclaSolta:e=>{ki.has(e)&&Xr()}},ji=`jogos_tintas_partida`,Mi=`jogos_tintas_jogadas`,Ni=()=>O(ji),Pi=e=>k(ji,e),Fi={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},Ii=2,Li=e=>e.map(e=>[...e]);function Ri(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var zi=e=>e.length===4&&Ri(e)===4,Bi=e=>e.every(e=>e.length===0||zi(e));function Vi(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(Ri(r),4-i.length)}function Hi(e,t){let n=Vi(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function Ui(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||zi(r))return;let a=Ri(r);e.forEach((o,s)=>{let c=[i,s],l=Vi(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function Wi(e,t){let n=new Set,r=[],i=e=>{if(Bi(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of Ui(e)){let n=Li(e);if(Hi(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(Li(e))?r:null}var Gi=3e3,Ki=2e4;function qi(e,t){let{cores:n}=Fi[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=hm(r,t),a=Array.from({length:n+Ii},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(zi)||Wi(a,Gi)===null))return{nivel:e,inicio:a,frascos:Li(a),feitas:[],dicas:0}}}function Ji(e){e.feitas.pop(),e.frascos=Li(e.inicio);for(let t of e.feitas)Hi(e.frascos,t)}function Yi(e){e.frascos=Li(e.inicio),e.feitas=[]}var Xi=e=>JSON.stringify(e);function Zi(e){let t=Wi(e.frascos,Ki);if(t===null)return null;let n=new Map,r=Li(e.frascos);for(let e of t)n.set(Xi(r),e),Hi(r,e);return n}var Qi={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},$i=[{nome:`vermelho`,cor:`#d93a35`,forma:C`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:C`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:C`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:C`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:C`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:C`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:C`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:C`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:C`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:C`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],Da=null,Oa=null,ka=null,Aa=``,ja=!1;function Ma(){ka=Oa=Da=null,Aa=``,ja=!1}function Na(e,t){Pi(qi(e,Math.random)),Ma(),y(`tintas/jogar`),t()}function Pa(e,t,n){t(e),Oa=Da=null,Aa=``,Pi(e),n()}function Fa(e,t,n){if(Bi(e.frascos))return;let r=e.frascos[t]??[];if(Aa=``,Da===t)Da=null;else if(Da!==null&&Vi(e.frascos,[Da,t])>0){let r=[Da,t];Pa(e,e=>function(e,t){return Hi(e.frascos,t)?(e.feitas.push(t),!0):!1}(e,r),n),Bi(e.frascos)?(e.dicas===0&&(ja=pm(Mi,e.nivel,e.feitas.length)),I()):zi(e.frascos[t]??[])&&requestAnimationFrame(()=>u6(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!zi(r)?Da=t:(Da=null,Aa=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}function Ia(e,t){let n=Xi(e.frascos);ka?.has(n)||(ka=Zi(e)),Oa=ka?.get(n)??null,Da=Oa?.[0]??null,Aa=Oa===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${Oa[0]+1} para o ${Oa[1]+1}.`,e.dicas+=1,Pi(e),t()}function La(e){let t=Ni(),n=j(Mi);return R({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!Bi(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${Qi[t.nivel]}`}:null,escolhas:Object.keys(Fi).map(t=>{let r=n[t];return{id:t,nome:Qi[t],detalhe:r===void 0?`${Fi[t].cores} cores`:`em ${N(r,`despejo`,`despejos`)}`,escolher:()=>Na(t,e)}})})}var Ra=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>$i[e]?.nome??``).join(`, `)}`,za=e=>S`<i class="tt__camada" style=${`--cor:${$i[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${$i[e]?.forma}</svg></i
  >`;function Ba(e,t){let{colunas:n}=Fi[e.nivel],r=Math.ceil(e.frascos.length/n),i=Bi(e.frascos);return S`<main class="jg tt" data-jogo="tintas">
    ${L(`#/tintas`,`Menu`,N(e.feitas.length,`despejo`,`despejos`),Qi[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>S`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${Ra(n)}`}
            aria-pressed=${Da===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${zi(n)}
            ?data-recebe=${Da!==null&&Vi(e.frascos,[Da,r])>0}
            ?data-dica=${Oa?.[1]===r}
            @click=${()=>Fa(e,r,t)}
          >
            ${n.map(za)}
          </button>`)}
    </div>
    ${i?B(`Tudo separado!`,`Em ${N(e.feitas.length,`despejo`,`despejos`)}${ja?`, o seu recorde`:``}.`,`Jogar outro`,()=>Na(e.nivel,t),{jogo:`tintas`,texto:`Separei as cores das Tintas no ${Qi[e.nivel]} com ${N(e.feitas.length,`despejo`,`despejos`)}.`}):S`<p class="jg__aviso jg__largura" role="status">${Aa}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>Pa(e,Ji,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>Ia(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>Pa(e,Yi,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var Va={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?Ni():null;return n===null?La(t):Ba(n,t)},esquecer:Ma},Ha=`jogos_toupeiras_recordes`,Ua=6e4,Wa=3e3,Ga=()=>({resta:Ua,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),Ka=e=>Math.min(5,1+Math.floor(e.seguidas/5)),qa=e=>1-e.resta/Ua;function Ja(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*qa(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[M(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*qa(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function Ya(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-Wa),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*Ka(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var Xa={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},Za=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],Qa=null,$a=null;function Do(){$a?.parar(),Qa=$a=null}function Oo(e){$a?.parar(),Qa={rodada:Ga(),parada:!1,recorde:!1},$a=s5(t=>{let n=Qa;n===null||n.parada||n.rodada.resta<=0||(Ja(n.rodada,t,Math.random),ko(),e())},()=>{Qa!==null&&(Qa.parada=!0),e()}),e()}function ko(){Qa===null||Qa.rodada.resta>0||mm(`jogos_toupeiras_recordes`,`minuto`,Qa.rodada.pontos)&&(Qa.recorde=!0,I())}function Ao(e,t){Qa===null||Qa.parada||(Ya(Qa.rodada,e),ko(),t())}function jo(e){Qa===null&&Oo(e);let t=Qa,n=t.rodada;return S`<main class="jg tp" data-jogo="toupeiras">
    ${L(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${Ka(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return S`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${Za[r]}: ${i?Xa[i.tipo]:`vazia`}`}
          @pointerdown=${()=>Ao(r,e)}
          @click=${t=>{t.detail===0&&Ao(r,e)}}
        >
          ${i?s2(i.tipo):w}
        </button>`})}
    </div>
    ${n.resta<=0?B(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>Oo(e),{jogo:`toupeiras`,texto:`Fiz ${n.pontos} pontos nas Toupeiras em um minuto.`}):S`<div class="jg__acoes jg__largura">
            ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}var Mo={id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?jo(t):function(e){let t=j(Ha).minuto;return R({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{Do(),y(`toupeiras/jogar`),e()}}]})}(t),esquecer:Do,tecla:(e,t)=>{let n=Za.indexOf(e);return n<0?!1:(Ao(n,t),!0)}},No=`jogos_vagalumes_partida`,Po=`jogos_vagalumes_tempos`,Fo=()=>O(No),Io=e=>k(No,e),Lo={facil:{largura:6,altura:7,pares:5,numeros:.7,suposicoes:0},medio:{largura:7,altura:9,pares:8,numeros:.5,suposicoes:4},dificil:{largura:8,altura:11,pares:11,numeros:0,suposicoes:12}};function Ro(e,t){let n=e.length,r=[],i=[];for(let a=0;a<n;a+=1){let o=[],s=[];for(let r of[1,-1,t,-t])for(let i=a+r;i>=0&&i<n&&!(Math.abs(r)===1&&Math.floor(i/t)!==Math.floor(a/t)||e[i]!==-2);i+=r)i===a+r&&s.push(i),o.push(i);r.push(o),i.push(s)}return{casas:e,ve:r,encosta:i}}var zo=1,Bo=2;function Vo({casas:e,ve:t,encosta:n},r,i){let a=!0,o=(e,t)=>{r[e]=t,a=!0,t===zo&&i?.push(e)};for(;a;){a=!1;for(let i=0;i<e.length;i+=1){let a=e[i];if(a===-1)continue;let s=a===-2?t[i]:n[i],c=0,l=0,u=-1;for(let e of s)r[e]===zo?c+=1:r[e]===0&&(l+=1,u=e);if(a>=0){if(c>a||c+l<a)return!1;if(l===0)continue;if(c===a||c+l===a){let e=c===a?Bo:zo;for(let t of s)r[t]===0&&o(t,e)}}else if(r[i]===zo){if(c>0)return!1;if(l>0)for(let e of s)r[e]===0&&o(e,Bo)}else if(c>0)r[i]===0&&o(i,Bo);else{let e=+(r[i]===0);if(l+e===0)return!1;l+e===1&&o(e===1?i:u,zo)}}}return!0}function Ho(e,t){let{casas:n}=e,r=new Uint8Array(n.length),i=[];if(!Vo(e,r,i))return null;for(let a=0;;a+=1){let o=e=>n[e]===-2&&r[e]===0;if(!n.some((e,t)=>o(t)))return i;if(a>=t)return null;let s=!1;for(let t=0;t<n.length&&!s;t+=1)if(o(t))for(let n of[zo,Bo]){let a=r.slice();if(a[t]=n,!Vo(e,a,null)){r[t]=n===zo?Bo:zo,r[t]===zo&&i.push(t),s=!0;break}}if(!s||!Vo(e,r,i))return null}}function Uo({largura:e,altura:t,pares:n},r){let i=e*t,a=Array.from({length:i},()=>-2);for(let e=0;e<n;e+=1){let e=M(i,r);a[e]=-1,a[i-1-e]=-1}return a}function Wo(e,t){let n=Lo[e];for(;;){let r=Uo(n,t),i=Ro(r,n.largura);if(r.some((e,t)=>e===-2&&i.encosta[t]?.length===0))continue;let a=new Set,o=new Set;for(let e of hm([...r.keys()],t))if(!(r[e]!==-2||o.has(e))){a.add(e),o.add(e);for(let t of i.ve[e]??[])o.add(t)}let s=hm([...r.keys()].filter(e=>r[e]===-1),t);for(let e of s)r[e]=(i.encosta[e]??[]).filter(e=>a.has(e)).length;let c=Ho(i,n.suposicoes);if(c===null)continue;let l=s.length;for(let e of s){if(l<=s.length*n.numeros)break;let t=r[e];r[e]=-1;let a=Ho(i,n.suposicoes);a===null?r[e]=t:(c=a,--l)}return{nivel:e,casas:r,marcas:r.map(()=>0),certos:c,historico:[],segundos:0,dicas:0}}}function Go(e){let{largura:t}=Lo[e.nivel],n=Ro(e.casas,t),r=t=>e.marcas[t]===1,i=e.casas.map(()=>null),a=new Set;return e.marcas.forEach((e,o)=>{if(e===1){i[o]=0;for(let e of n.ve[o]??[]){let n=Math.abs(e%t-o%t)+Math.abs(Math.floor(e/t)-Math.floor(o/t));i[e]=Math.min(i[e]??n,n),r(e)&&a.add(o)}}}),{luz:i,brigam:a,encostam:n.encosta.map(e=>e.filter(r).length)}}function Ko(e,{luz:t,brigam:n,encostam:r}=Go(e)){return n.size===0&&e.casas.every((e,n)=>e===-2?t[n]!==null:e===-1||e===r[n])}function qo(e,t,n){e.historico.push([t,e.marcas[t]]),e.marcas[t]=n}var Jo={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Yo=40,Xo=null,Zo=``,Qo=!1;function $o(){Xo=null,Zo=``,Qo=!1}function Ds(e,t){Io(Wo(e,Math.random)),$o(),y(`vagalumes/jogar`),t()}function Os(e,t){Ko(e)&&(e.dicas===0&&(Qo=pm(Po,e.nivel,e.segundos)),I()),Io(e),t()}function ks(e,t,n){if(!Ko(e)){if(Xo=null,Zo=``,function(e,t){return e.casas[t]===-2&&(qo(e,t,(e.marcas[t]+1)%3),!0)}(e,t))Os(e,n);else{let r=e.casas[t];Zo=r<0?`A moita só para a luz.`:`${N(r,`vaga-lume encosta`,`vaga-lumes encostam`)} nesta moita.`,n()}}}function As(e,t){let n=function(e){let t=e.marcas.findIndex((t,n)=>t===1&&!e.certos.includes(n)),n=t>=0?t:e.certos.find(t=>e.marcas[t]!==1);return n===void 0?null:(qo(e,n,t>=0?2:1),e.dicas+=1,{casa:n,tipo:t>=0?`sobra`:`falta`})}(e);n!==null&&(Xo=n.casa,Zo=n.tipo===`sobra`?`Aqui não mora vaga-lume.`:`Aqui mora um, pelo que já se sabe.`,Os(e,t))}function js(e){let t=Fo(),n=j(Po);return R({jogo:`vagalumes`,classe:`vl`,nome:`Vaga-lumes`,regra:`Clareie o jardim inteiro. Cada vaga-lume ilumina a linha e a coluna até a moita, e dois não podem se ver. O número diz quantos encostam na moita. Toque de novo para marcar um xis.`,continuar:t!==null&&!Ko(t)&&t.historico.length>0?{href:`#/vagalumes/jogar`,texto:`Continuar: ${Jo[t.nivel]}`}:null,escolhas:Object.keys(Lo).map(t=>{let r=n[t],{largura:i,altura:a}=Lo[t];return{id:t,nome:Jo[t],detalhe:r===void 0?`${i} por ${a}`:A(r),escolher:()=>Ds(t,e)}})})}function Ms(e,t,n){let{largura:r}=Lo[e.nivel],i=`Linha ${Math.floor(t/r)+1}, coluna ${t%r+1}`,a=e.casas[t];return a===-2?e.marcas[t]===1?`${i}: vaga-lume${n.brigam.has(t)?`, que vê outro`:``}`:`${i}: ${n.luz[t]===null?`escuro`:`claro`}${e.marcas[t]===2?`, com xis`:``}`:a<0?`${i}: moita`:`${i}: moita de ${a}, com ${n.encostam[t]}`}function Ns(e,t,n,r,i){let{largura:a}=Lo[e.nivel],[o,s]=[t%a,Math.floor(t/a)],c=e.casas[t],l=n.luz[t]??null,u=e.marcas[t],d=n.encostam[t],f=c<0?w:d===c?`certa`:d>c?`demais`:`falta`;return C`<g class="vl__casa" role="button" tabindex=${r?-1:0} data-casa=${t}
      ?data-par=${(o+s)%2==0} ?data-moita=${c!==-2} data-conta=${f}
      ?data-clara=${l!==null} ?data-luz=${u===1} ?data-xis=${u===2}
      ?data-dica=${Xo===t} transform=${`translate(${(o+.5)*Yo} ${(s+.5)*Yo})`}
      style=${`--longe:${l??0}`} aria-label=${Ms(e,t,n)}
      @click=${()=>ks(e,t,i)}>
    <rect class="vl__chao" x="-20" y="-20" width="40" height="40"></rect>
    <rect class="vl__clarao" x="-20" y="-20" width="40" height="40"></rect>
    ${c===-2?w:l2(c)}
    ${u===1?C`<g class="vl__bicho">${c2(n.brigam.has(t))}</g>`:w}
    ${u===2&&!r?u2:w}
    <rect class="vl__foco" x="-18" y="-18" width="36" height="36" rx="7"></rect>
  </g>`}function Ps(e,t){let{largura:n,altura:r}=Lo[e.nivel],i=Go(e),a=Ko(e,i),o=e.casas.filter((e,t)=>e===-2&&i.luz[t]===null).length,s=Zo===``?i.brigam.size>0?`Dois vaga-lumes estão se vendo.`:``:Zo;return S`<main class="jg vl" data-jogo="vagalumes">
    ${L(`#/vagalumes`,`Menu`,o===0?`Tudo claro`:`${o} no escuro`,A(e.segundos))}
    <svg
      class="vl__jardim"
      style=${`--proporcao:${n/r}`}
      viewBox="0 0 ${n*Yo} ${r*Yo}"
      role="group"
      aria-label=${`O jardim, de ${r} linhas por ${n} colunas`}
      ?data-pronto=${a}
    >
      ${e.casas.map((n,r)=>Ns(e,r,i,a,t))}
    </svg>
    ${a?B(`Noite clara!`,`Em ${A(e.segundos)}${Qo?`, o seu melhor tempo`:``}.`,`Outra noite`,()=>Ds(e.nivel,t),{jogo:`vagalumes`,texto:`Clareei o jardim dos Vaga-lumes no ${Jo[e.nivel]} em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${s}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){let t=e.historico.pop();t!==void 0&&(e.marcas[t[0]]=t[1])})(e),Xo=null,Zo=``,Io(e),t()},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>As(e,t))}
            </div>`}
  </main>`}var Fs=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,tela:function(e,t){let n=e===`jogar`?Qt():null;return n===null?Fr(t):Lr(n,t)},esquecer:Ar,bater:function(){let e=Qt();return e===null||Xn(e)?!1:(e.segundos+=1,$t(e),Dn().relogio)},tecla:function(e,t){let n=Qt();if(n===null)return!1;let r=Pr[e];if(r!==void 0)Dr=Dr===null?0:(Dr+r+81)%81,t();else if(/^[1-9]$/.test(e))Mr(n,()=>Nr(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)Mr(n,()=>Dr!==null&&Yn(n,Dr),t);else if(e.toLowerCase()===`n`)Or=!Or,t();else return!1;return!0}},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?aB():null;return n===null?oV(t):lV(n,t)},esquecer:nV,bater:function(){let e=aB();return e===null||uB(e.mesa)===0?!1:(e.segundos+=1,oB(e),sB().relogio)}},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?S8():null;return n===null?e5(t):a5(n,t)},esquecer:xx},De,xU,wN,eB,_q,tz,f8,{id:`vagalumes`,nome:`Vaga-lumes`,frase:`Clareie a noite inteira, sem um vaga-lume ver o outro.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?Fo():null;return n===null?js(t):Ps(n,t)},esquecer:$o,bater:()=>{let e=Fo();return e===null||Ko(e)?!1:(e.segundos+=1,Io(e),!0)},tecla:(e,t)=>{let n=Fo(),r=document.activeElement?.closest(`[data-casa]`);return n===null||!r||e!==`Enter`&&e!==` `?!1:(ks(n,Number(r.dataset.casa),t),!0)}},fQ,oT,Va,lD,TF,sM,qt,eZ,xk,TG,hK,Ai,mC,CJ,rO,cS,Mo,u7,xI],Is=`./instalar.html`,Ls=`${Is}#criar-atalho`,Rs=!1,zs=()=>matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,Bs=()=>zs()?null:Rs&&!tr()?`atalho`:`instalar`;function Vs(){tr()?nr():location.assign(Is)}function Hs(e){let t=()=>{Rs=!0,e()};addEventListener(`appinstalled`,()=>{t(),bc(T.instalacao.instalou)}),navigator.getInstalledRelatedApps?.().then(e=>{e.length>0&&t()}).catch(()=>void 0)}var Us=function({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return b`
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
      <a class="pular" href="#conteudo" @click=${Cc}>${l.acoes.pularParaConteudo}</a>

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
    `}}({frases:()=>T,marca:e.displayName,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:{projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2027-01-01T19:21:52.942Z`},admin:{versao:`2.0.34`,build:`2027-01-01T19:21:52.942Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.59`,build:`2027-01-01T19:14:27.442Z`},dev:{versao:`2.0.73`,build:`2027-01-01T17:06:53.701Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.23`,build:`2027-01-01T00:42:28.118Z`},desafio:{versao:`0.1.2`,build:`2027-01-01T19:16:43.763Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-24T21:04:50.445Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.34`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`@kobi/desafio`,versao:`0.1.2`,caminho:`apps/desafio`},{nome:`kobi-dev`,versao:`2.0.73`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.23`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.59`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150752,testes:60},admin:{arquivos:68,linhas:19218,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14677,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:173,linhas:26813,testes:30},desafio:{arquivos:69,linhas:10661,testes:9},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:50,linhas:15696,testes:21},ui:{arquivos:458,linhas:71406,testes:124},bioma:{arquivos:181,linhas:56308,testes:80}},atividade:{loja:[0,0,0,66,78,67,91,1,27,6,2,1],admin:[15,19,14,18,11,10,33,4,28,13,18,3],note:[24,8,4,9,6,4,42,2,30,3,2,1],org:[9,2,2,8,7,4,48,1,33,4,2,4],corretor:[0,0,0,0,0,17,45,0,33,4,2,4],gota:[0,0,0,0,0,0,13,1,42,6,2,3],vendas:[0,0,4,12,8,7,21,1,17,5,2,0],jogos:[0,0,0,0,0,0,0,0,40,5,10,15],desafio:[0,0,0,0,0,0,0,0,0,0,0,7],habits:[0,0,0,0,0,0,0,0,0,5,2,2],dev:[12,21,27,35,13,30,45,1,33,30,19,21],ui:[13,6,5,14,19,13,54,2,31,9,2,3],bioma:[13,25,22,33,26,45,93,2,82,26,28,33]}}.projetos.jogos?.build.slice(0,4)??``,tema:{temaAtual:pc,alternarTema:hc},faixa:()=>document.documentElement.dataset.modulo===`home`?S`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${T.home.chamada}</h2>
        <p>${T.home.resumo}</p>
        <div class="festa__acoes">
          ${Gs()}
          <button
            type="button"
            class="festa__botao"
            data-acao="compartilhar"
            @click=${()=>v3(Fs.length)}
          >
            ${g6(`compartilhar`)}${T.compartilhar.rotulo}
          </button>
        </div>
      </div>
      ${p3}
    </div>
  </section>`:w}),Ws=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function Gs(){switch(Bs()){case`instalar`:return S`<button
        type="button"
        class="festa__botao festa__botao--forte"
        data-acao="instalar"
        @click=${Vs}
      >
        ${g6(`instalar`)}${T.instalacao.convite}
      </button>`;case`atalho`:return S`<a class="festa__botao" data-acao="atalho" href=${Ls}
        >${g6(`atalho`)}${T.instalacao.atalho}</a
      >`;default:return w}}function Ks(e){return S`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${u3(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function qs(e,t,n){return S`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function Js(){return S`
    ${Ws.map(e=>{let t=Fs.filter(t=>t.grupo===e);return t.length===0?w:S`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(Ks)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${qs(`ajustes`,`accessible`,T.modulos.ajustes)}
      ${qs(`sobre`,`info-circle`,T.modulos.sobre)}
    </div>
  `}var Ys={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`};function Xs(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Zs(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Xs(t)}T${n}:${r}`}function Qs(e=new Date){return Xs(e).slice(0,7)}function $s(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Xs(new Date(n,r-1,i+t))}function Dc(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var Oc=1;function kc(e,t){let n=Xs(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return $s(e,-((Dc(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>$s(n,t))}(n,Oc);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Qs(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Ac=[`pt-BR`,`en`,`es-ES`,`ko`];function jc(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function Mc(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=Ac.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=jc(e);return Ac.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var Nc={decimal:`,`,milhar:`.`};function Pc(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var Fc=[`B`,`KB`,`MB`,`GB`,`TB`];function Ic(e,t=Nc){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),Fc.length-1),r=n===0?0:1;return`${Pc(e/1024**n,r,r,t)} ${Fc[n]}`}var Lc=`\xA0`;function Rc(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var zc=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Bc=(e,t)=>`${e}:${t}`,Vc=e=>e%12||12,Hc=(e,t)=>(n,r)=>`${Vc(n)}:${r}${Lc}${n<12?e:t}`,Uc=(e,t)=>(n,r)=>`${n<12?e:t}${Lc}${Vc(n)}:${r}`,Wc=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,Gc=Array.from({length:12},(e,t)=>`${t+1}월`),Kc={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:zc,entreDataEHora:`, `,hora12:Hc(`AM`,`PM`),hora24:zc,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Wc(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Rc},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Hc(`AM`,`PM`),entreDataEHora:`, `,hora12:Hc(`AM`,`PM`),hora24:zc,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Wc(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${Lc}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${Lc}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Bc,entreDataEHora:`, `,hora12:Hc(`a.${Lc}m.`,`p.${Lc}m.`),hora24:Bc,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Wc(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:Rc(e,t)},data:(e,t,n)=>`${n}.${Lc}${Number(t)}.${Lc}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${Lc}${Number(e)}.`,hora:Uc(`오전`,`오후`),entreDataEHora:` `,hora12:Uc(`오전`,`오후`),hora24:zc,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:Gc,mesesCurtos:Gc,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${Wc(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function qc(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function Jc(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var Yc=e=>e===void 0||e===0||Number.isNaN(e),Xc=e=>(Dc(e)+6)%7,Zc=class{constructor(e){this.c=e}c;decimal(e,t,n){return Pc(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Pc(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Ic(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Pc(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(Xc(e)+1)}inicialDe(e){return this.inicial(Xc(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=Jc(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return Yc(e)?``:this.dataDeISO(Xs(e))}diaMes(e){if(e===void 0||e===``)return``;let t=Jc(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(Yc(e))return``;let t=Zs(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=qc(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=qc(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=qc(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return Yc(e)?``:this.comMes(Xs(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=qc(e),[a,o,s]=qc(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Xs(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=kc(`semana`,t);return this.faixa(e,n)}let[n,r]=qc(Xs(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Qc=new Map;function $c(e){let t=Mc(e),n=Qc.get(t);return n===void 0&&(n=new Zc(Kc[t]),Qc.set(t,n)),n}$c(`pt-BR`);var Dl={pt:()=>ac(()=>import(`./pt-BR.LXFIPOXP-Bvte3nuc.js`),[],import.meta.url),en:()=>ac(()=>import(`./en.2BCZ6F3S-2iTX0T5e.js`),[],import.meta.url),es:()=>ac(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url),ko:()=>ac(()=>import(`./ko.AEKVBLIU-CzM-QQdD.js`),[],import.meta.url)},Ol=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,kl=(()=>{let e=new Map;return Ol.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Ol.split(`|`).indexOf(`|`)),e})(),W={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},Al=2097152,jl={es:{ñ:[`n`,1]}},Ml={ko:[W.Hangul,W.Ideograma]},Nl={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Pl={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},Fl=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Il=`ءأؤإئا`,Ll=`αβγδεζηθικλμνξοπρστυφχψω`,Rl=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),zl=`ぁぃぅぇぉっゃゅょゎゕゖ`,Bl=`あいうえおつやゆよわかけ`,Vl=e=>e!==e.toLowerCase();function Hl(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Ul=e=>/\p{M}/u.test(e);function Wl(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=jl[t]??{},s=Ml[t]??[],c=(e,t)=>{let n=s.indexOf(e);return(n<0?e:W.Digito+1+n)*Al+t},l=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},u=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},d=[...e.normalize(`NFC`)];for(let e=0;e<d.length;e++){let t=d[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Vl(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){l(c(W.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){l(c(W.Digito,65536+Hl(r)));continue}let t=``;for(;e<d.length&&/\p{Nd}/u.test(d[e]??``);)t+=String(Hl(d[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);l(c(W.Digito,i.length),0,t.length-i.length);for(let e of i)l(c(W.Digito,65536+Number(e)));continue}let s=o[i];if(s!==void 0){l(c(W.Latina,(s[0].charCodeAt(0)-97)*4+s[1]),0,a);continue}if(r>=44032&&r<=55203){l(c(W.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){l(c(W.Ideograma,65536+r));continue}let f=Fl.indexOf(i);if(f>=0){l(c(W.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Il.indexOf(t);t===`آ`?(l(c(W.Arabe,1575),0),l(c(W.Arabe,1575),Il.indexOf(`ا`))):e>=0?l(c(W.Arabe,1575),e):l(c(W.Arabe,r));continue}let p=kl.get(t);if(p!==void 0){l(c(W.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(Ul).map(e=>e.codePointAt(0)??0),h=m.filter(e=>!Ul(e)),g=te.reduce((e,t)=>e*1024+(t&1023),0);if(h.length===0)for(let e of te)u(e);else h.forEach((t,n)=>{let r=n===0?g:0,i=a+ee,s=Gl(t,c,o,d[e-1]),u=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?u:0;for(let[e,t]of s.entries())l(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function Gl(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(W.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(W.Digito,65536+Hl(i))];let a=n[e];if(a!==void 0)return[t(W.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Nl[e];if(o!==void 0)return[t(W.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Pl[e];if(s!==void 0)return[...s].map(e=>t(W.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(W.Latina,4096+i)];let c=Ll.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(W.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(W.Grega,4096+i)];let l=Fl.indexOf(e);if(l>=0)return[t(W.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(W.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(W.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(W.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Rl.get(i);if(a===void 0)return[t(W.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=zl.indexOf(n);return i>=0&&(n=Bl[i]??n),[t(W.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(W.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(W.Simbolo,i)]:[t(W.Outra,i)]}var Kl=new Map;function ql(e,t){let n=`${t.lingua} ${+!!t.numerico} ${e}`,r=Kl.get(n);return r===void 0&&(Kl.size>2e4&&Kl.clear(),r=Wl(e,t),Kl.set(n,r)),r}function Jl(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Yl(e,t,n,r={}){let{lingua:i}=jc(Mc(e)),a={lingua:i,numerico:r.numerico===!0},o=ql(t,a),s=ql(n,a);return Jl(o.primario,s.primario)||Jl(o.secundario,s.secundario)||Jl(o.terciario,s.terciario)||function(e,t){return e<t?-1:+(e>t)}(t,n)}var Xl=new Set,Zl=new Map,Ql,$l=new Map,Du=`ltr`,Ou=`en`,ku=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;ku&&(Du=document.documentElement.dir||`ltr`,Ou=document.documentElement.lang||navigator.language,ju(Ou),new MutationObserver(()=>{let e=Mu(document.documentElement.lang||navigator.language);e===void 0?Nu():e.then(Nu)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function Au(...e){for(let t of e){let e=t.$code.toLowerCase(),n=Zl.get(e);Zl.set(e,n?{...n,...t}:t),Ql??=t}Nu()}function ju(e){Mu(e)}function Mu(e){let t=jc(e).lingua.toLowerCase();if(Zl.has(t))return;let n=Dl[t];if(n===void 0)return;let r=$l.get(t);return r===void 0&&(r=n().then(e=>Au(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),$l.set(t,r)),r}function Nu(){ku&&(Du=document.documentElement.dir||`ltr`,Ou=document.documentElement.lang||navigator.language,ju(Ou));for(let e of Xl)e.requestUpdate()}function Pu(e){let t=jc(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?Zl.get(`${n}-${r}`):void 0,idioma:Zl.get(n)}}var Fu=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){Xl.add(this.host),this.host.lang&&ju(this.host.lang)}hostDisconnected(){Xl.delete(this.host)}dir(){return`${this.host.dir||Du}`.toLowerCase()}lang(){return`${this.host.lang||Ou}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=Pu(r);return!!(i?.[e]??a?.[e]??(n?Ql?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=Pu(this.lang()),i=n?.[e]??r?.[e]??Ql?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return $c(this.lang())}comparar(e,t,n){return Yl(this.lang(),e,t,n)}};Au(Ys);var Iu={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};Au(Iu);var Lu=Iu,Ru,zu=({a:class extends Fu{static#e=Ru=()=>(Au(Lu),this)}}.a,Ru()),Bu=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},Vu=me`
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
`,Hu=me`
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
`,Uu={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Wu=e=>(...t)=>({_$litDirective$:e,values:t}),Gu=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},Ku=Wu(class extends Gu{constructor(e){if(super(e),e.type!==Uu.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return Et}}),qu=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function Ju(e){return typeof e==`string`&&qu.includes(e)}function Yu(e,t){if(Ju(e))return e;if(Ju(t))return t}var Xu=me`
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
`,Zu={attribute:!0,type:String,converter:tt,reflect:!1,hasChanged:nt},Qu=(e=Zu,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function G(e){return(t,n)=>typeof n==`object`?Qu(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function $u(e){return G({...e,state:!0,attribute:!1})}var Dd=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Od(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Dd(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return Dd(n,r,{get(){return a(this)}})}}var kd=new WeakMap,Ad=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=kd.get(this);r?r.push(t):kd.set(this,[t])})};function jd(e,t,n){let r=kd.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||tt,c=(typeof s==`function`?s:s?.fromAttribute??tt.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var Md=new WeakMap;function Nd(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=Md.get(this);i?i.push(t):Md.set(this,[t])})}}function Pd(e,t){let n=Md.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var Fd=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function Id(e){return{...Object.fromEntries(Fd.map(t=>[t,e[t]===!0])),valid:!Fd.some(t=>e[t])}}var Ld=class{states=void 0;#e;#t=Id({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=Id(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function Rd(e){return typeof e.attachInternals==`function`?e.attachInternals():new Ld(e)}var zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd=class extends (Vd=_n,Bd=[G()],zd=[G()],Vd){constructor(){super(),_(this,`_internals`),v(this,Ud,h(Hd,8,this)),h(Hd,11,this),v(this,Wd,h(Hd,12,this)),h(Hd,15,this),v(this,Gd,!1),_(this,`initialReflectedProperties`,new Map),this._internals=Rd(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ie(this,Gd)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ae(this,Gd,!0)),jd(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){Pd(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Hd=f(Vd),Ud=new WeakMap,Wd=new WeakMap,Gd=new WeakMap,g(Hd,4,`dir`,Bd,Kd,Ud),g(Hd,4,`lang`,zd,Kd,Wd),te(Hd,Kd),_(Kd,`version`,`0.0.0`),_(Kd,`dependencies`,{});var qd,Jd,Yd,Xd,Zd,Qd,$d,Df,Of,kf,Af=class extends (Zd=Kd,Xd=[G({reflect:!0})],Yd=[G({reflect:!0})],Jd=[G({type:Boolean,reflect:!0})],qd=[G({type:Boolean,reflect:!0})],Zd){constructor(){super(...arguments),v(this,$d,h(Qd,8,this,``)),h(Qd,11,this),v(this,Df,h(Qd,12,this,`primary`)),h(Qd,15,this),v(this,Of,h(Qd,16,this,!1)),h(Qd,19,this),v(this,kf,h(Qd,20,this,!1)),h(Qd,23,this)}render(){return b`
      <span
        part="base"
        class=${Ku({badge:!0,[`tema--${Yu(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};Qd=f(Zd),$d=new WeakMap,Df=new WeakMap,Of=new WeakMap,kf=new WeakMap,g(Qd,4,`tema`,Xd,Af,$d),g(Qd,4,`variant`,Yd,Af,Df),g(Qd,4,`pill`,Jd,Af,Of),g(Qd,4,`pulse`,qd,Af,kf),te(Qd,Af),_(Af,`styles`,[Xu,Hu,Vu]);var{I:jf}=mn,Mf=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Nf=e=>e.strings===void 0,Pf={},Ff=(e,t=Pf)=>e._$AH=t,If=me`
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
`,Lf={name:`default`,resolver:(e,t)=>i(`assets/icons/${t}/${e}.svg`)},Rf=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>i(`assets/${e}/${t}.svg`)})),zf={caret:`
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
  `},Bf=[Lf,{name:`system`,resolver:e=>e in zf?`data:image/svg+xml,${encodeURIComponent(zf[e])}`:``},...Rf],Vf=[];function Hf(e){Vf.push(e)}function Uf(e){Vf=Vf.filter(t=>t!==e)}function Wf(e){return Bf.find(t=>t.name===e)}var Gf=Symbol(),Kf=Symbol(),qf,Jf=new Map,Yf,Xf,Zf,Qf,$f,Dp,Op,kp,Ap,K,jp,Mp,Np,Pp,Fp,Ip,Lp=class extends (Ap=Kd,kp=[$u()],Op=[G({reflect:!0})],Dp=[G()],$f=[G()],Qf=[G({reflect:!0})],Zf=[G({reflect:!0})],Xf=[Nd(`label`)],Yf=[Nd([`name`,`src`,`library`,`variant`])],Ap){constructor(){super(...arguments),h(K,5,this),_(this,`initialRender`,!1),v(this,jp,h(K,8,this,null)),h(K,11,this),v(this,Mp,h(K,12,this)),h(K,15,this),v(this,Np,h(K,16,this)),h(K,19,this),v(this,Pp,h(K,20,this,``)),h(K,23,this),v(this,Fp,h(K,24,this,`default`)),h(K,27,this),v(this,Ip,h(K,28,this,`outline`)),h(K,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?Gf:Kf}catch{return Kf}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return Gf;qf||=new DOMParser;let r=qf.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):Gf}catch{return Gf}}connectedCallback(){super.connectedCallback(),Hf(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Uf(this)}getIconSource(){let e=Wf(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?Wf(this.library):void 0;if(!e){this.svg=null;return}let r=Jf.get(e);if(r||(r=this.resolveIcon(e,n),Jf.set(e,r)),!this.initialRender)return;let i=await r;if(i===Kf&&Jf.delete(e),e===this.getIconSource().url){if(Mf(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case Kf:case Gf:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};K=f(Ap),jp=new WeakMap,Mp=new WeakMap,Np=new WeakMap,Pp=new WeakMap,Fp=new WeakMap,Ip=new WeakMap,g(K,4,`svg`,kp,Lp,jp),g(K,4,`name`,Op,Lp,Mp),g(K,4,`src`,Dp,Lp,Np),g(K,4,`label`,$f,Lp,Pp),g(K,4,`library`,Qf,Lp,Fp),g(K,4,`variant`,Zf,Lp,Ip),g(K,1,`handleLabelChange`,Xf,Lp),g(K,1,`setIcon`,Yf,Lp),te(K,Lp),_(Lp,`styles`,[Xu,If]);var Rp=me`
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
`,zp,Bp,Vp,Hp,Up,Wp,Gp,Kp,qp,Jp,Yp,Xp,Zp,Qp,$p,Dm,q,Om,km,Am,jm,Mm,Nm,Pm,Fm,Im,Lm,Rm,zm,Bm,Vm,Hm,Um=class extends (Dm=Kd,$p=[G()],Qp=[G()],Zp=[G()],Xp=[G()],Yp=[G()],Jp=[G()],qp=[G()],Kp=[G()],Gp=[G({attribute:`features-label`})],Wp=[G({attribute:!1})],Up=[G({attribute:!1})],Hp=[G({attribute:!1})],Vp=[G({attribute:!1})],Bp=[G({attribute:!1})],zp=[G({attribute:!1})],Dm){constructor(){super(...arguments),_(this,`localize`,new zu(this)),_(this,`hasSlotController`,new Bu(this,`logo`,`name`)),v(this,Om,h(q,8,this,``)),h(q,11,this),v(this,km,h(q,12,this,``)),h(q,15,this),v(this,Am,h(q,16,this,``)),h(q,19,this),v(this,jm,h(q,20,this,``)),h(q,23,this),v(this,Mm,h(q,24,this,``)),h(q,27,this),v(this,Nm,h(q,28,this,``)),h(q,31,this),v(this,Pm,h(q,32,this,``)),h(q,35,this),v(this,Fm,h(q,36,this,``)),h(q,39,this),v(this,Im,h(q,40,this,``)),h(q,43,this),v(this,Lm,h(q,44,this,[])),h(q,47,this),v(this,Rm,h(q,48,this,[])),h(q,51,this),v(this,zm,h(q,52,this,[])),h(q,55,this),v(this,Bm,h(q,56,this,[])),h(q,59,this),v(this,Vm,h(q,60,this,[])),h(q,63,this),v(this,Hm,h(q,64,this,null)),h(q,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return b`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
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
    `:this.renderDocumento(this.document)}};q=f(Dm),Om=new WeakMap,km=new WeakMap,Am=new WeakMap,jm=new WeakMap,Mm=new WeakMap,Nm=new WeakMap,Pm=new WeakMap,Fm=new WeakMap,Im=new WeakMap,Lm=new WeakMap,Rm=new WeakMap,zm=new WeakMap,Bm=new WeakMap,Vm=new WeakMap,Hm=new WeakMap,g(q,4,`name`,$p,Um,Om),g(q,4,`version`,Qp,Um,km),g(q,4,`tagline`,Zp,Um,Am),g(q,4,`logo`,Xp,Um,jm),g(q,4,`author`,Yp,Um,Mm),g(q,4,`year`,Jp,Um,Nm),g(q,4,`license`,qp,Um,Pm),g(q,4,`email`,Kp,Um,Fm),g(q,4,`featuresLabel`,Gp,Um,Im),g(q,4,`badges`,Wp,Um,Lm),g(q,4,`features`,Up,Um,Rm),g(q,4,`notices`,Hp,Um,zm),g(q,4,`actions`,Vp,Um,Bm),g(q,4,`documents`,Bp,Um,Vm),g(q,4,`document`,zp,Um,Hm),te(q,Um),_(Um,`styles`,[Xu,Rp]),_(Um,`dependencies`,{"kk-badge":Af,"kk-icon":Lp}),Um.define(`kk-about`);var Wm=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function Gm(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var Km=me`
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
`,qm=Symbol.for(``),Jm=e=>{if(e?.r===qm)return e?._$litStatic$},Ym=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:qm}),Xm=new Map,Zm=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Jm(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=Xm.get(e))===void 0&&(o.raw=o,Xm.set(e,t=o)),n=s}return e(t,...n)})(b),Qm={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},$m=new WeakMap,Dh=new WeakMap,Oh=new WeakMap,kh=new WeakSet,Ah=new WeakMap,jh=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),Ah.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Ah.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,$m.has(this.form)?$m.get(this.form).add(this.host):$m.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),Dh.has(this.form)||(Dh.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Oh.has(this.form)||(Oh.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=$m.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),Dh.has(this.form)&&(this.form.reportValidity=Dh.get(this.form),Dh.delete(this.form)),Oh.has(this.form)&&(this.form.checkValidity=Oh.get(this.form),Oh.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&$m.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Ah.set(this.host,[])};handleInteraction=e=>{let t=Ah.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?kh.add(e):kh.delete(e),e.requestUpdate()}doAction(e,t){this.form&&Nh(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!kh.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},Mh=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function Nh(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var Ph,Fh,Ih,Lh,Rh,zh,Bh,Vh,Hh,Uh,Wh,Gh,Kh,qh,J,Jh,Yh,Xh,Zh,Qh,$h,Dg,Og,kg,Ag,jg,Mg,Ng,Pg=class extends (qh=Kd,Kh=[Od(`.icon-button`)],Gh=[$u()],Wh=[G()],Uh=[G()],Hh=[G()],Vh=[G()],Bh=[G()],zh=[G()],Rh=[G()],Lh=[G()],Ih=[G({type:Boolean,reflect:!0})],Fh=[G()],Ph=[G({reflect:!0})],qh){constructor(){super(...arguments),v(this,Jh,h(J,8,this)),h(J,11,this),v(this,Yh,h(J,12,this,!1)),h(J,15,this),v(this,Xh,h(J,16,this)),h(J,19,this),v(this,Zh,h(J,20,this)),h(J,23,this),v(this,Qh,h(J,24,this,`outline`)),h(J,27,this),v(this,$h,h(J,28,this)),h(J,31,this),v(this,Dg,h(J,32,this)),h(J,35,this),v(this,Og,h(J,36,this)),h(J,39,this),v(this,kg,h(J,40,this)),h(J,43,this),v(this,Ag,h(J,44,this,``)),h(J,47,this),v(this,jg,h(J,48,this,!1)),h(J,51,this),v(this,Mg,h(J,52,this,`button`)),h(J,55,this),v(this,Ng,h(J,56,this)),h(J,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&Nh(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?Ym`a`:Ym`button`;return Zm`
      <${t}
        part="base"
        class=${Ku({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};J=f(qh),Jh=new WeakMap,Yh=new WeakMap,Xh=new WeakMap,Zh=new WeakMap,Qh=new WeakMap,$h=new WeakMap,Dg=new WeakMap,Og=new WeakMap,kg=new WeakMap,Ag=new WeakMap,jg=new WeakMap,Mg=new WeakMap,Ng=new WeakMap,g(J,4,`button`,Kh,Pg,Jh),g(J,4,`hasFocus`,Gh,Pg,Yh),g(J,4,`name`,Wh,Pg,Xh),g(J,4,`library`,Uh,Pg,Zh),g(J,4,`variant`,Hh,Pg,Qh),g(J,4,`src`,Vh,Pg,$h),g(J,4,`href`,Bh,Pg,Dg),g(J,4,`target`,zh,Pg,Og),g(J,4,`download`,Rh,Pg,kg),g(J,4,`label`,Lh,Pg,Ag),g(J,4,`disabled`,Ih,Pg,jg),g(J,4,`type`,Fh,Pg,Mg),g(J,4,`form`,Ph,Pg,Ng),te(J,Pg),_(Pg,`styles`,[Xu,Km]),_(Pg,`dependencies`,{"kk-icon":Lp});var Fg=me`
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
`,Ig,Lg,Rg,zg,Bg,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg,Yg,Y,Xg,Zg,Qg,$g,D_,O_,k_,A_,j_,M_,N_,P_=class e extends (Yg=Kd,Jg=[Od(`[part~="base"]`)],qg=[Od(`.alert__countdown-elapsed`)],Kg=[G({type:Boolean,reflect:!0})],Gg=[G()],Wg=[G({type:Boolean,reflect:!0})],Ug=[G({reflect:!0})],Hg=[G({reflect:!0})],Vg=[G({type:Number})],Bg=[G({type:String,reflect:!0})],zg=[$u()],Rg=[$u()],Lg=[Nd(`open`,{waitUntilFirstUpdate:!0})],Ig=[Nd(`duration`)],Yg){constructor(){super(...arguments),h(Y,5,this),_(this,`autoHideTimeout`),_(this,`remainingTimeInterval`),_(this,`countdownAnimation`),_(this,`hasSlotController`,new Bu(this,`icon`,`heading`,`action`)),_(this,`localize`,new zu(this)),_(this,`origemDoFoco`),v(this,Xg,h(Y,8,this)),h(Y,11,this),v(this,Zg,h(Y,12,this)),h(Y,15,this),v(this,Qg,h(Y,16,this,!1)),h(Y,19,this),v(this,$g,h(Y,20,this,``)),h(Y,23,this),v(this,D_,h(Y,24,this,!1)),h(Y,27,this),v(this,O_,h(Y,28,this,``)),h(Y,31,this),v(this,k_,h(Y,32,this,`primary`)),h(Y,35,this),v(this,A_,h(Y,36,this,1/0)),h(Y,39,this),v(this,j_,h(Y,40,this)),h(Y,43,this),v(this,M_,h(Y,44,this,this.duration)),h(Y,47,this),v(this,N_,h(Y,48,this,!1)),h(Y,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await e6(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);Wm(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await e6(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,Gm(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,Gm(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return b`
      <div
        part="base"
        class=${Ku({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${Yu(this.tema,this.variant)??`primary`}`]:!0})}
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
                class=${Ku({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};Y=f(Yg),Xg=new WeakMap,Zg=new WeakMap,Qg=new WeakMap,$g=new WeakMap,D_=new WeakMap,O_=new WeakMap,k_=new WeakMap,A_=new WeakMap,j_=new WeakMap,M_=new WeakMap,N_=new WeakMap,g(Y,4,`base`,Jg,P_,Xg),g(Y,4,`countdownElement`,qg,P_,Zg),g(Y,4,`open`,Kg,P_,Qg),g(Y,4,`heading`,Gg,P_,$g),g(Y,4,`closable`,Wg,P_,D_),g(Y,4,`tema`,Ug,P_,O_),g(Y,4,`variant`,Hg,P_,k_),g(Y,4,`duration`,Vg,P_,A_),g(Y,4,`countdown`,Bg,P_,j_),g(Y,4,`remainingTime`,zg,P_,M_),g(Y,4,`transicao`,Rg,P_,N_),g(Y,1,`handleOpenChange`,Lg,P_),g(Y,1,`handleDurationChange`,Ig,P_),te(Y,P_),_(P_,`styles`,[Xu,Hu,Fg]),_(P_,`dependencies`,{"kk-icon-button":Pg}),_(P_,`currentToastStack`),P_.define(`kk-alert`),Af.define(`kk-badge`);function F_(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function I_(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var L_=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),I_(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,F_(t),t)}},R_=me`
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
`,z_=class extends Kd{static styles=[Xu,R_];localize=new zu(this);render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}},B_=me`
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
`,V_,H_,U_,W_,G_,K_,q_,J_,Y_,X_,Z_,Q_,$_,D1,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,z1,B1,V1,H1,U1,W1,X,G1,K1,q1,J1,Y1,X1,Z1,Q1,$1,D0,O0,k0,A0,j0,M0,N0,P0,F0,I0,L0,R0,z0,B0,V0,H0,U0,W0,G0,Z=class extends (W1=Kd,U1=[Od(`.button`)],H1=[$u()],V1=[$u()],B1=[G()],z1=[G({reflect:!0})],R1=[G({reflect:!0})],L1=[G({reflect:!0})],I1=[G({type:Boolean,reflect:!0})],F1=[G({type:Boolean,reflect:!0})],P1=[G({type:Boolean,reflect:!0})],N1=[G({type:Boolean,reflect:!0})],M1=[G({type:Boolean,reflect:!0})],j1=[G({type:Boolean,reflect:!0})],A1=[G({type:Boolean,reflect:!0})],k1=[G({type:Boolean,reflect:!0})],O1=[G()],D1=[G()],$_=[G()],Q_=[G()],Z_=[G()],X_=[G()],Y_=[G()],J_=[G()],q_=[G({attribute:`formaction`})],K_=[G({attribute:`formenctype`})],G_=[G({attribute:`formmethod`})],W_=[G({attribute:`formnovalidate`,type:Boolean})],U_=[G({attribute:`formtarget`})],H_=[Nd(`disabled`,{waitUntilFirstUpdate:!0})],V_=[Nd(`loading`,{waitUntilFirstUpdate:!0})],W1){constructor(){super(...arguments),h(X,5,this),_(this,`formControlController`,new jh(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new Bu(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new zu(this)),v(this,G1,h(X,8,this)),h(X,11,this),v(this,K1,h(X,12,this,!1)),h(X,15,this),v(this,q1,h(X,16,this,!1)),h(X,19,this),v(this,J1,h(X,20,this,``)),h(X,23,this),v(this,Y1,h(X,24,this,``)),h(X,27,this),v(this,X1,h(X,28,this,`default`)),h(X,31,this),v(this,Z1,h(X,32,this,`medium`)),h(X,35,this),v(this,Q1,h(X,36,this,!1)),h(X,39,this),v(this,$1,h(X,40,this,!1)),h(X,43,this),v(this,D0,h(X,44,this,!1)),h(X,47,this),v(this,O0,h(X,48,this,!1)),h(X,51,this),v(this,k0,h(X,52,this,!1)),h(X,55,this),v(this,A0,h(X,56,this,!1)),h(X,59,this),v(this,j0,h(X,60,this,!1)),h(X,63,this),v(this,M0,h(X,64,this,!1)),h(X,67,this),v(this,N0,h(X,68,this,`button`)),h(X,71,this),v(this,P0,h(X,72,this,``)),h(X,75,this),v(this,F0,h(X,76,this,``)),h(X,79,this),v(this,I0,h(X,80,this,``)),h(X,83,this),v(this,L0,h(X,84,this)),h(X,87,this),v(this,R0,h(X,88,this,`noreferrer noopener`)),h(X,91,this),v(this,z0,h(X,92,this)),h(X,95,this),v(this,B0,h(X,96,this)),h(X,99,this),v(this,V0,h(X,100,this)),h(X,103,this),v(this,H0,h(X,104,this)),h(X,107,this),v(this,U0,h(X,108,this)),h(X,111,this),v(this,W0,h(X,112,this)),h(X,115,this),v(this,G0,h(X,116,this)),h(X,119,this)}get validity(){return this.isButton()?this.button.validity:Mh}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),I_(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=Yu(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?Ym`a`:Ym`button`;return Zm`
      <${r}
        part="base"
        class=${Ku({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?Zm`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?Zm`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:Zm`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?Zm` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?Zm`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};X=f(W1),G1=new WeakMap,K1=new WeakMap,q1=new WeakMap,J1=new WeakMap,Y1=new WeakMap,X1=new WeakMap,Z1=new WeakMap,Q1=new WeakMap,$1=new WeakMap,D0=new WeakMap,O0=new WeakMap,k0=new WeakMap,A0=new WeakMap,j0=new WeakMap,M0=new WeakMap,N0=new WeakMap,P0=new WeakMap,F0=new WeakMap,I0=new WeakMap,L0=new WeakMap,R0=new WeakMap,z0=new WeakMap,B0=new WeakMap,V0=new WeakMap,H0=new WeakMap,U0=new WeakMap,W0=new WeakMap,G0=new WeakMap,g(X,4,`button`,U1,Z,G1),g(X,4,`hasFocus`,H1,Z,K1),g(X,4,`invalid`,V1,Z,q1),g(X,4,`title`,B1,Z,J1),g(X,4,`tema`,z1,Z,Y1),g(X,4,`variant`,R1,Z,X1),g(X,4,`size`,L1,Z,Z1),g(X,4,`caret`,I1,Z,Q1),g(X,4,`disabled`,F1,Z,$1),g(X,4,`loading`,P1,Z,D0),g(X,4,`outline`,N1,Z,O0),g(X,4,`pill`,M1,Z,k0),g(X,4,`circle`,j1,Z,A0),g(X,4,`swipe`,A1,Z,j0),g(X,4,`expand`,k1,Z,M0),g(X,4,`type`,O1,Z,N0),g(X,4,`name`,D1,Z,P0),g(X,4,`value`,$_,Z,F0),g(X,4,`href`,Q_,Z,I0),g(X,4,`target`,Z_,Z,L0),g(X,4,`rel`,X_,Z,R0),g(X,4,`download`,Y_,Z,z0),g(X,4,`form`,J_,Z,B0),g(X,4,`formAction`,q_,Z,V0),g(X,4,`formEnctype`,K_,Z,H0),g(X,4,`formMethod`,G_,Z,U0),g(X,4,`formNoValidate`,W_,Z,W0),g(X,4,`formTarget`,U_,Z,G0),g(X,1,`handleDisabledChange`,H_,Z),g(X,1,`handleLoadingChange`,V_,Z),te(X,Z),_(Z,`styles`,[Xu,Hu,B_]),_(Z,`dependencies`,{"kk-icon":Lp,"kk-spinner":z_}),Z.define(`kk-button`);var K0=me`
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
`,q0,J0,Y0,X0,Z0,Q0,$0,Dv,Ov,kv,Av,jv,Mv,Nv=class extends ($0=Kd,Q0=[Od(`.dialog`)],Z0=[G({type:Boolean,reflect:!0})],X0=[G({reflect:!0})],Y0=[G({attribute:`no-header`,type:Boolean,reflect:!0})],J0=[G({attribute:`has-form`,type:Boolean,reflect:!0})],q0=[Nd(`open`,{waitUntilFirstUpdate:!0})],$0){constructor(){super(...arguments),h(Dv,5,this),_(this,`hasSlotController`,new Bu(this,`footer`)),_(this,`localize`,new zu(this)),v(this,Ov,h(Dv,8,this)),h(Dv,11,this),v(this,kv,h(Dv,12,this,!1)),h(Dv,15,this),v(this,Av,h(Dv,16,this,``)),h(Dv,19,this),v(this,jv,h(Dv,20,this,!1)),h(Dv,23,this),v(this,Mv,h(Dv,24,this,!1)),h(Dv,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return b`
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
    `}};Dv=f($0),Ov=new WeakMap,kv=new WeakMap,Av=new WeakMap,jv=new WeakMap,Mv=new WeakMap,g(Dv,4,`dialog`,Q0,Nv,Ov),g(Dv,4,`open`,Z0,Nv,kv),g(Dv,4,`label`,X0,Nv,Av),g(Dv,4,`noHeader`,Y0,Nv,jv),g(Dv,4,`hasForm`,J0,Nv,Mv),g(Dv,1,`handleOpenChange`,q0,Nv),te(Dv,Nv),_(Nv,`styles`,[Xu,K0]),_(Nv,`dependencies`,{"kk-icon-button":Pg}),Nv.define(`kk-dialog`),Lp.define(`kk-icon`),Pg.define(`kk-icon-button`);var Pv=me`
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
`;(class extends Kd{static styles=[Xu,Pv];static dependencies={"kk-icon":Lp};localize=new zu(this);render(){return b`
      <div
        part="base"
        class=${Ku({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),z_.define(`kk-spinner`);var Fv=me`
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
`,Iv=Wu(class extends Gu{constructor(e){if(super(e),e.type!==Uu.PROPERTY&&e.type!==Uu.ATTRIBUTE&&e.type!==Uu.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Nf(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Et||t===x)return t;let n=e.element,r=e.name;if(e.type===Uu.PROPERTY){if(t===n[r])return Et}else if(e.type===Uu.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return Et}else if(e.type===Uu.ATTRIBUTE&&n.getAttribute(r)===t+``)return Et;return Ff(e),t}}),Lv=me`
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
`,Rv,zv,Bv,Vv,Hv,Uv,Wv,Gv,Kv,qv,Jv,Yv,Xv,Zv,Qv,Q,$v,Dy,Oy,ky,Ay,jy,My,Ny,Py,Fy,Iy,Ly=class extends (Qv=Kd,Zv=[Od(`input[type="checkbox"]`)],Xv=[$u()],Yv=[G()],Jv=[G()],qv=[G()],Kv=[G({reflect:!0})],Gv=[G({type:Boolean,reflect:!0})],Wv=[G({type:Boolean,reflect:!0})],Uv=[Ad(`checked`)],Hv=[G({reflect:!0,converter:Qm})],Vv=[G({type:Boolean,reflect:!0})],Bv=[G({attribute:`help-text`})],zv=[Nd([`checked`,`value`],{waitUntilFirstUpdate:!0})],Rv=[Nd(`disabled`,{waitUntilFirstUpdate:!0})],Qv){constructor(){super(...arguments),h(Q,5,this),_(this,`validade`,new L_(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new Bu(this,`help-text`)),v(this,$v,h(Q,8,this)),h(Q,11,this),v(this,Dy,h(Q,12,this,!1)),h(Q,15,this),v(this,Oy,h(Q,16,this,``)),h(Q,19,this),v(this,ky,h(Q,20,this,``)),h(Q,23,this),v(this,Ay,h(Q,24,this)),h(Q,27,this),v(this,jy,h(Q,28,this,`medium`)),h(Q,31,this),v(this,My,h(Q,32,this,!1)),h(Q,35,this),v(this,Ny,h(Q,36,this,!1)),h(Q,39,this),_(this,`defaultChecked`,h(Q,52,this,!1)),h(Q,55,this),v(this,Py,h(Q,40,this,``)),h(Q,43,this),v(this,Fy,h(Q,44,this,!1)),h(Q,47,this),v(this,Iy,h(Q,48,this,``)),h(Q,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return b`
      <div
        class=${Ku({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${Ku({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${E(this.value)}
            .checked=${Iv(this.checked)}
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
    `}};Q=f(Qv),$v=new WeakMap,Dy=new WeakMap,Oy=new WeakMap,ky=new WeakMap,Ay=new WeakMap,jy=new WeakMap,My=new WeakMap,Ny=new WeakMap,Py=new WeakMap,Fy=new WeakMap,Iy=new WeakMap,g(Q,4,`input`,Zv,Ly,$v),g(Q,4,`hasFocus`,Xv,Ly,Dy),g(Q,4,`title`,Yv,Ly,Oy),g(Q,4,`name`,Jv,Ly,ky),g(Q,4,`value`,qv,Ly,Ay),g(Q,4,`size`,Kv,Ly,jy),g(Q,4,`disabled`,Gv,Ly,My),g(Q,4,`checked`,Wv,Ly,Ny),g(Q,4,`form`,Hv,Ly,Py),g(Q,4,`required`,Vv,Ly,Fy),g(Q,4,`helpText`,Bv,Ly,Iy),g(Q,1,`handleStateChange`,zv,Ly),g(Q,1,`handleDisabledChange`,Rv,Ly),g(Q,5,`defaultChecked`,Uv,Ly),te(Q,Ly),_(Ly,`styles`,[Xu,Lv,Fv]),_(Ly,`formAssociated`,!0),Ly.define(`kk-switch`);async function Ry(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{hn(n(a,i,o),i)};return o(),i.ask(t)}function zy(e,t){return Ry(t.titulo,!1,n=>b`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}var By=`instalar-ios`,Vy=`instalar`;function Hy(e,t){return e===Vy?(nr(),!0):e===By&&(Ry(t.instalarIos,void 0,e=>b`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}var Uy=e=>({type:`paragraph`,parts:[{text:e}]}),Wy=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),$=e=>({type:`heading`,text:e}),Gy=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),Ky=`Última atualização: dezembro de 2026`,qy=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:Ky,blocks:[$(`1. Aceitação dos termos`),Uy(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),$(`2. O que é o aplicativo`),Uy(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),$(`3. As partidas`),Uy(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),$(`4. Uso permitido`),Uy(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),Gy(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),$(`5. Limitação de responsabilidade`),Wy(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),$(`6. Alterações nos termos`),Uy(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),$(`7. Lei aplicável`),Uy(`Estes termos seguem a legislação brasileira.`),$(`8. Contato`),Uy(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:Ky,blocks:[$(`1. Nada sai do aparelho`),Wy(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),$(`2. O que fica guardado`),Uy(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),Gy(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),Uy(`Nenhum desses dados diz quem você é, e o aplicativo não os envia a lugar algum.`),$(`3. Conexão com a internet`),Uy(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),$(`4. Compartilhar`),Uy(`O botão Compartilhar abre a folha do próprio aparelho com um texto curto: o nome do jogo, o resultado (quando é o do fim da partida) e o endereço do aplicativo. Ele só sai se você escolher para quem mandar, e o Kobi Jogos não fica sabendo de nada.`),$(`5. Como apagar`),Uy(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),$(`6. Lei Geral de Proteção de Dados`),Uy(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),$(`7. Alterações nesta política`),Uy(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:Ky,blocks:[Uy(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),$(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},Uy(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),$(`2. Ícones e fontes`),Wy(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[Wy(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),$(`1. Uso permitido`),Wy(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),$(`2. Restrições`),Uy(`Sem autorização por escrito do titular, não é permitido:`),Gy(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),$(`3. Materiais de terceiros`),Uy(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),$(`4. Isenção de garantias`),Wy(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],Jy=new Map(qy.map(e=>[e.id,e])),Yy={projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2027-01-01T19:21:52.942Z`},admin:{versao:`2.0.34`,build:`2027-01-01T19:21:52.942Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.59`,build:`2027-01-01T19:14:27.442Z`},dev:{versao:`2.0.73`,build:`2027-01-01T17:06:53.701Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.23`,build:`2027-01-01T00:42:28.118Z`},desafio:{versao:`0.1.2`,build:`2027-01-01T19:16:43.763Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-24T21:04:50.445Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.34`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`@kobi/desafio`,versao:`0.1.2`,caminho:`apps/desafio`},{nome:`kobi-dev`,versao:`2.0.73`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.23`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.59`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150752,testes:60},admin:{arquivos:68,linhas:19218,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14677,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:173,linhas:26813,testes:30},desafio:{arquivos:69,linhas:10661,testes:9},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:50,linhas:15696,testes:21},ui:{arquivos:458,linhas:71406,testes:124},bioma:{arquivos:181,linhas:56308,testes:80}},atividade:{loja:[0,0,0,66,78,67,91,1,27,6,2,1],admin:[15,19,14,18,11,10,33,4,28,13,18,3],note:[24,8,4,9,6,4,42,2,30,3,2,1],org:[9,2,2,8,7,4,48,1,33,4,2,4],corretor:[0,0,0,0,0,17,45,0,33,4,2,4],gota:[0,0,0,0,0,0,13,1,42,6,2,3],vendas:[0,0,4,12,8,7,21,1,17,5,2,0],jogos:[0,0,0,0,0,0,0,0,40,5,10,15],desafio:[0,0,0,0,0,0,0,0,0,0,0,7],habits:[0,0,0,0,0,0,0,0,0,5,2,2],dev:[12,21,27,35,13,30,45,1,33,30,19,21],ui:[13,6,5,14,19,13,54,2,31,9,2,3],bioma:[13,25,22,33,26,45,93,2,82,26,28,33]}}.projetos.jogos?.versao??``,Xy=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function Zy(){if(!await zy(T.acoes,{titulo:T.sobre.apagarTitulo,texto:T.sobre.apagarTexto,rotuloConfirmar:T.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!Xy.has(t)&&localStorage.removeItem(t);bc(T.sobre.apagado),xn()}function Qy(){return[{icon:`puzzle`,color:`#1458a8`,title:T.sobre.recRaciocinio,text:T.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:T.sobre.recPecas,text:T.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:T.sobre.recReflexo,text:T.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:T.sobre.recPartida,text:T.sobre.recPartidaTexto}]}function $y(e){let{kind:t,id:n}=e.detail;t===`action`&&Hy(n,{...T.instalacao,fechar:T.acoes.fechar})||(t===`document`?y(`sobre/${n}`):t===`notice`?y(`ajustes`):n===`atalho`?location.assign(Ls):n===`apagar`&&Zy())}function D2(){var e;let t=[...(e=T.instalacao,[...er()?[{id:By,icon:`brand-apple`,label:e.instalarIos}]:[],...tr()?[{id:Vy,icon:`download`,label:e.instalar}]:[]]),...zs()?[{id:`atalho`,icon:`device-mobile`,label:T.instalacao.atalho}]:[],{id:`apagar`,icon:`trash`,label:T.sobre.apagarPartidas,danger:!0}];return S`<kk-about
    name=${T.app.nome}
    version=${Yy}
    tagline=${T.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${T.sobre.email}
    features-label=${T.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:T.sobre.seloOffline},{icon:`ad-off`,label:T.sobre.seloSemAnuncio},{icon:`eye-off`,label:T.sobre.seloSemRastreio},{icon:`accessible`,label:T.sobre.seloAcessivel}]}
    .features=${Qy()}
    .notices=${[{icon:`shield-lock`,title:T.sobre.privacidadeTitulo,text:T.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:T.sobre.acessibilidadeTitulo,text:T.sobre.acessibilidadeTexto}]}
    .actions=${t}
    .documents=${qy}
    @kk-about-select=${$y}
  ></kk-about>`}function O2(e){let t=e===void 0?void 0:function(e){return Jy.get(e)}(e);return t===void 0?{cabecalho:{titulo:T.modulos.sobre,voltarPara:`home`},conteudo:D2()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:function(e){return S`<kk-about .document=${e} .documents=${qy} @kk-about-select=${$y}></kk-about>`}(t)}}r(`./ui`);var k2=document.querySelector(`#app`),A2={modulo:`home`,args:[],query:new URLSearchParams},j2=()=>Fs.find(e=>e.id===A2.modulo);function M2(){switch(A2.modulo){case`home`:return{cabecalho:{titulo:T.app.nome},conteudo:Js()};case`sobre`:return O2(A2.args[0]);case`ajustes`:return{cabecalho:{titulo:T.modulos.ajustes,voltarPara:`home`},conteudo:xc()};default:return{cabecalho:{titulo:T.erro.naoEncontrado,voltarPara:`home`},conteudo:Sn()}}}function N2(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function P2(){if(k2===null)return;let t=j2();if(document.documentElement.dataset.modulo=t===void 0?A2.modulo:`jogo`,t!==void 0){document.title=`${t.nome} — ${e.displayName}`,la(S`${wa(`${A2.modulo}/${A2.args[0]??``}`,t.tela(A2.args[0],I2))}`,k2);return}let{cabecalho:n,conteudo:r}=M2();document.title=A2.modulo===`home`?e.displayName:`${n.titulo} — ${e.displayName}`,la(S`${wa(A2.modulo,Us(n,r,I2))}`,k2),N2()}var F2=!1;function I2(){F2||(F2=!0,requestAnimationFrame(()=>{F2=!1,P2()}))}function L2(){cc(oc,uc),k2!==null&&(k2.removeAttribute(`aria-busy`),function(e){bn=e}(P2),Cn(e=>{A2=e;for(let e of Fs)e.esquecer();P2(),N2()}),document.addEventListener(`keydown`,e=>{A2.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&j2()?.tecla?.(e.key,I2)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>j2()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||A2.args[0]!==`jogar`||j2()?.bater?.()&&I2()},1e3),function(e){return Tn.add(e),()=>Tn.delete(e)}(I2),Hs(I2),function(){let e=Sc({onNeedRefresh(){yc(T.atualizacao,()=>{e(!0)})}})}(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&y(`home`);try{L2()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{Ys as n,Iu as t};