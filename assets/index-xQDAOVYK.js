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
  `}var oo=function(e){let t=()=>to(e,ro);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>no(e),mudarAcessibilidade:n=>{let r={...t(),...n};return function(e,t){no(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}(e,r),r},vibrar:e=>{!io()||!t().vibrar||navigator.vibrate(e)}}}(`jogos_acessibilidade`),{vibrar:so}=oo,co=[`pt-BR`,`en`,`es-ES`,`ko`];function lo(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function uo(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=co.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=lo(e);return co.find(e=>e.split(`-`)[0]===r)??`en`}var fo=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),po=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var mo=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,ho={pt:e=>e.i===0||e.i===1?`one`:mo(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:mo(e)?`many`:`other`,ko:()=>`other`};function go(e,t,n){let r=ho[lo(e).lingua]??ho[lo(uo(e)).lingua];return r===void 0?`other`:r(function(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}(t,n))}var _o=`pt-BR`;function vo(e){_o=e}function yo(e,t){return e===0?t.zero??t.other:t[go(_o,e)]??t.other}var bo={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>yo(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${yo(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${yo(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function xo(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function So(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${xo(t)}T${n}:${r}`}function Co(e=new Date){return xo(e).slice(0,7)}function wo(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return xo(new Date(n,r-1,i+t))}function To(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var Eo=1;function es(e,t){let n=xo(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return wo(e,-((To(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>wo(n,t))}(n,Eo);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Co(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var ts={decimal:`,`,milhar:`.`};function ns(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function rs(e){return function(e,t,n){return ns(e,t,n,ts)}(e,0,3)}var is=[`B`,`KB`,`MB`,`GB`,`TB`];function as(e,t=ts){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),is.length-1),r=n===0?0:1;return`${ns(e/1024**n,r,r,t)} ${is[n]}`}var os=`\xA0`;function ss(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var cs=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,ls=(e,t)=>`${e}:${t}`,us=e=>e%12||12,ds=(e,t)=>(n,r)=>`${us(n)}:${r}${os}${n<12?e:t}`,fs=(e,t)=>(n,r)=>`${n<12?e:t}${os}${us(n)}:${r}`,ps=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,ms=Array.from({length:12},(e,t)=>`${t+1}월`),hs={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:cs,entreDataEHora:`, `,hora12:ds(`AM`,`PM`),hora24:cs,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ps(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:ss},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:ds(`AM`,`PM`),entreDataEHora:`, `,hora12:ds(`AM`,`PM`),hora24:cs,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ps(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${os}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${os}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ls,entreDataEHora:`, `,hora12:ds(`a.${os}m.`,`p.${os}m.`),hora24:ls,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ps(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:ss(e,t)},data:(e,t,n)=>`${n}.${os}${Number(t)}.${os}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${os}${Number(e)}.`,hora:fs(`오전`,`오후`),entreDataEHora:` `,hora12:fs(`오전`,`오후`),hora24:cs,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:ms,mesesCurtos:ms,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${ps(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function gs(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function _s(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var vs=e=>e===void 0||e===0||Number.isNaN(e),ys=e=>(To(e)+6)%7,bs=class{c;constructor(e){this.c=e}decimal(e,t,n){return ns(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return ns(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return as(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=ns(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(ys(e)+1)}inicialDe(e){return this.inicial(ys(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=_s(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return vs(e)?``:this.dataDeISO(xo(e))}diaMes(e){if(e===void 0||e===``)return``;let t=_s(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(vs(e))return``;let t=So(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=gs(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=gs(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=gs(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return vs(e)?``:this.comMes(xo(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=gs(e),[a,o,s]=gs(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(xo(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=es(`semana`,t);return this.faixa(e,n)}let[n,r]=gs(xo(t));return e===`mes`?this.mesEAno(n,r):String(n)}},xs=new Map;function Ss(e){let t=uo(e),n=xs.get(t);return n===void 0&&(n=new bs(hs[t]),xs.set(t,n)),n}Ss(`pt-BR`);var Cs=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;{let e=new Map;Cs.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Cs.split(`|`).indexOf(`|`))}var ws={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18};ws.Hangul,ws.Ideograma,(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();var Ts=`modulepreload`,Es=function(e,t){return new URL(e,t).href},ec={},tc={},nc=function(e){return e.pathname.endsWith(`.css`)},rc=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ic=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=Es(e,n);let t=i(e),r=nc(t);return rc(ec,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?tc[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Ts,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete tc[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(tc[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ac=`pt-BR`;function oc(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function sc(e,t){(function(e){vo(e),function(e){Ss(e)}(e)})(e),document.documentElement.dir=function(e){let{lingua:t,escrita:n}=lo(e);return n===``?fo.has(t)?`rtl`:`ltr`:po.has(n)?`rtl`:`ltr`}(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var cc={app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`,chamada:`Vamos jogar?`,resumo:`Tudo da casa: sem conta, sem anúncio e sem internet.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},compartilhar:{rotulo:`Compartilhar`,app:e=>`Conhece o Kobi Jogos? São ${e} jogos num aplicativo só, grátis, sem anúncio e sem internet:`,jogo:e=>`Conhece o jogo ${e}? É do Kobi Jogos, grátis, sem anúncio e sem internet:`,resultado:e=>`${e} E você?

Kobi Jogos, grátis e sem anúncio:`,copiado:`Texto copiado: é só colar na conversa.`,falhou:`Este aparelho não deixou compartilhar nem copiar.`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (o Gato no Telhado, o Bolo de Andares, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama), o Frutas, os Ladrilhos, o Empurra-caixa e a Feira pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, as Pontes, os Ladrilhos, o Desenho Escondido, o Campo Minado, o Jardim, o Frutas, os Barquinhos, os Vaga-lumes, o Palpite, o Caça-palavras, as Tintas, o Empurra-caixa e a Feira`,recPecas:`Cartas e peças`,recPecasTexto:`O Dominó, o Quatro em Linha, a Paciência, as Damas, a Mancala, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`O Gato no Telhado, o Bolo de Andares, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui. O Compartilhar manda só o texto que você vê, para quem você escolher.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}},lc=`jogos_idioma`,T=function(e,t){return oc(e,t)}(bo,cc);(function(e){vn=e})(()=>T);var uc=`#ffffff`,dc=`#0f1115`,{temaAtual:fc,aplicarTema:pc,alternarTema:mc}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?dc:uc);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`jogos_tema`),hc={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function gc(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,hc[e]),n.append(r,...t),document.body.append(n),n}function _c(e,t=`success`,n){let r=gc(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function vc(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),gc(`primary`,n,` ${e.texto} `,r).toast()}function yc(e,t=`success`){_c(e,t,so)}function bc(){return ao({acessibilidade:oo,tema:{temaAtual:fc,aplicarTema:pc},notificar:yc,frases:T.acessibilidade})}function xc(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await ic(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var E=e=>e??x;function Sc(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}var Cc=[{nome:`vermelho`,cor:`#f2503f`,sombra:`#a82a1d`},{nome:`verde`,cor:`#35b36a`,sombra:`#1d7a43`},{nome:`roxo`,cor:`#8a55dd`,sombra:`#5b2fa3`},{nome:`rosa`,cor:`#ff86b5`,sombra:`#c24a7c`},{nome:`laranja`,cor:`#ff9630`,sombra:`#b95f0a`},{nome:`branco`,cor:`#fdf6e6`,sombra:`#c2ae86`}],wc={nome:`amarelo`,cor:`#ffd22e`,sombra:`#b98500`};function Tc(e,{cor:t,sombra:n}){let r=`M${-e+7} -15 H${e-20} Q${e-6} -13 ${e-2} 0
    Q${e-6} 13 ${e-20} 15 H${-e+7} Q${-e+2} 15 ${-e+2} 9 V-9
    Q${-e+2} -15 ${-e+7} -15 Z`;return C`<path d=${r} fill="#05384f" opacity="0.35" transform="translate(0 3.5)"></path>
    <path d=${r} fill=${t} stroke=${n} stroke-width="2"></path>
    <path d=${`M${-e+9} -10.5 H${e-22}`} stroke="#fff" stroke-width="3" stroke-linecap="round"
      opacity="0.6"></path>`}var Ec=e=>C`${Tc(40,e)}
  <rect x="-27" y="-7.5" width="36" height="17" rx="6" fill=${e.sombra} opacity="0.45"></rect>
  <rect x="-22" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <rect x="-9" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <path d="M9 -10 Q18 0 9 10" stroke="#8be0ff" stroke-width="5" fill="none" stroke-linecap="round"></path>`,el=e=>C`${Tc(60,e)}
  <rect x="-46" y="-6.5" width="26" height="15" rx="5" fill=${e.sombra} opacity="0.45"></rect>
  <path d="M-14 -12 Q26 -10 34 1 Q26 12 -14 14 Q-4 1 -14 -12 Z" fill="#fff"></path>
  <path d="M-9 -4 Q12 -3 22 1" stroke=${e.cor===`#fdf6e6`?`#2f7de1`:e.cor} stroke-width="4" fill="none"
    stroke-linecap="round"></path>
  <circle cx="-14" cy="1" r="4" fill="#8a4a14"></circle>`,tl=e=>C`${Tc(60,e)}
  ${[-39,-16,7].map(e=>C`<rect x=${e-9} y="-8" width="19" height="18" rx="3" fill="#8a4a14"></rect>
      <rect x=${e-9} y="-9" width="19" height="16" rx="3" fill="#e2a052"></rect>
      <path d=${`M${e-5} -5 L${e+6} 3 M${e+6} -5 L${e-5} 3`} stroke="#8a4a14" stroke-width="2.4"></path>`)}
  <circle cx="34" cy="0" r="6" fill="#8be0ff" stroke="#fff" stroke-width="2.5"></circle>`,nl=C`${Tc(40,wc)}
  <circle cx="-19" cy="1" r="10.5" fill="#fff" stroke="#f2503f" stroke-width="5" stroke-dasharray="8.2 8.2"></circle>
  <circle cx="12" cy="-6" r="6.2" fill="#fff"></circle><circle cx="12" cy="7" r="6.2" fill="#fff"></circle>
  <circle cx="14" cy="-6" r="3.4" fill="#231a33"></circle><circle cx="14" cy="7" r="3.4" fill="#231a33"></circle>
  <circle cx="15" cy="-7.4" r="1.2" fill="#fff"></circle><circle cx="15" cy="5.6" r="1.2" fill="#fff"></circle>
  <path d="M25 -3 Q29 0.5 25 4" stroke="#231a33" stroke-width="2.4" fill="none" stroke-linecap="round"></path>`;function rl(e,t){if(e===0)return nl;let n=Cc[(e-1)%Cc.length];return t===2?Ec(n):e%2==0?el(n):tl(n)}var il=e=>e===0?wc.nome:Cc[(e-1)%Cc.length].nome,al=C`<ellipse cy="4" rx="8" ry="4" fill="#05384f" opacity="0.35"></ellipse>
  <circle r="7.5" fill="#f2503f"></circle><path d="M-7.2 -2 H7.2 V2.5 H-7.2 Z" fill="#fff"></path>
  <circle cx="-2.5" cy="-4" r="1.6" fill="#fff" opacity="0.8"></circle>`,ol=(e,t,n)=>C`<circle r="48" fill=${t}></circle><circle cy="-3" r="44" fill=${e}></circle>
    ${n}
    <path d="M-31 -16 A34 34 0 0 1 -8 -36" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"
      opacity="0.85"></path>`,sl=[ol(`#ff5a4a`,`#b32c1f`,C`<path d="M0 25 C-34 2 -24 -20 -9 -18 Q-2 -17 0 -9 Q2 -17 9 -18 C24 -20 34 2 0 25 Z" fill="#fff"></path>`),ol(`#ffc62b`,`#c98a00`,C`<path d="M0 -23 L7 -6 L25 -5 L11 6 L16 24 L0 14 L-16 24 L-11 6 L-25 -5 L-7 -6 Z" fill="#fff"
      stroke="#fff" stroke-width="4" stroke-linejoin="round"></path>`),ol(`#35b36a`,`#1b7340`,C`<path d="M-20 20 C-26 -10 0 -22 23 -19 C25 6 10 25 -20 20 Z" fill="#fff"></path>
      <path d="M-18 18 L9 -7" stroke="#35b36a" stroke-width="5" stroke-linecap="round"></path>`),ol(`#2f86ee`,`#1a529c`,C`<path d="M0 -25 C15 -4 20 4 20 11 A20 17 0 0 1 -20 11 C-20 4 -15 -4 0 -25 Z" fill="#fff"></path>`),ol(`#9159e6`,`#5b2fa3`,C`<path d="M8 -23 A24 24 0 1 0 23 13 A20 20 0 0 1 8 -23 Z" fill="#fff"></path>`),ol(`#fff3d9`,`#cdb588`,C`<path d="M-24 1 Q-4 -19 14 0 L26 -12 V14 L14 3 Q-4 22 -24 1 Z" fill="#f2672e"></path>
      <circle cx="-11" cy="-1" r="3.6" fill="#231a33"></circle>`)],cl=C`<g fill="none" stroke="#e0559b" stroke-width="8" stroke-linecap="round">
    <path d="M-20 14 C-36 12 -34 30 -48 24"></path><path d="M20 14 C36 12 34 30 48 24"></path>
    <path d="M-12 20 C-18 34 -28 26 -30 36"></path><path d="M12 20 C18 34 28 26 30 36"></path>
  </g>
  <path d="M-27 6 C-30 -26 30 -26 27 6 C27 26 -27 26 -27 6 Z" fill="#ff7fbd"></path>
  <ellipse cx="-14" cy="-9" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-24 -14 -9)"></ellipse>
  <circle cx="-10" cy="2" r="6.5" fill="#fff"></circle><circle cx="10" cy="2" r="6.5" fill="#fff"></circle>
  <circle cx="-10" cy="0.4" r="3.6" fill="#231a33"></circle><circle cx="10" cy="0.4" r="3.6" fill="#231a33"></circle>
  <circle cx="-18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <circle cx="18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <ellipse cy="13" rx="4.4" ry="3.4" fill="#a82a6b"></ellipse>`,ll=46,ul=58,dl={calma:[`Calma`,34],normal:[`Normal`,46],ligeira:[`Ligeira`,62]},fl=.35,pl=12,ml=3,hl=5,gl=1,_l=5,vl=.6,yl=e=>e.ate-e.de,bl=e=>(e.de+e.ate)/2,xl=e=>e.camadas.at(-1),Sl=e=>e.camadas.length-1,Cl=e=>dl[e.ritmo][1]*(1+fl*Math.log1p(Sl(e)/pl)),wl=(e,t)=>({ritmo:e,camadas:[{numero:0,meio:0,de:-23,ate:23}],lado:t()<.5?-1:1,tempo:0,seguidos:0,cheios:0,pontos:0,acabou:!1});function Tl(e){let t=ul+yl(xl(e))/2,n=-e.lado,r=e.tempo/1e3*Cl(e),i=(t-ll)/ml;if(r<i)return{fora:e.lado*(t-r*ml),vai:n};let a=(r-i)%184;return a<92?{fora:e.lado*(ll-a),vai:n}:{fora:e.lado*(a-138),vai:e.lado}}function El(e){let t=xl(e),n=bl(t)+Tl(e).fora,r=yl(t)/2;return{numero:e.camadas.length,meio:n,de:n-r,ate:n+r}}var eu=(e,t)=>{e.acabou||(e.tempo+=t)};function tu(e){if(e.acabou)return null;let t=xl(e),n=El(e),r=n.meio-bl(t);if(Math.abs(r)<=1.6){e.seguidos+=1,e.cheios+=1;let r=e.seguidos%3==0&&yl(t)<46,i=Math.min(46,yl(t)+(r?hl:0))/2,a=bl(t),o=gl+Math.min(_l,e.seguidos);return e.camadas.push({numero:n.numero,meio:a,de:a-i,ate:a+i}),nu(e,{tipo:`cheio`,sobra:null,alargou:r,pontos:o})}e.seguidos=0;let i=Math.max(n.de,t.de),a=Math.min(n.ate,t.ate);return a-i<vl?(e.acabou=!0,{tipo:`errou`,sobra:n,alargou:!1,pontos:0}):(e.camadas.push({...n,de:i,ate:a}),nu(e,{tipo:`cortou`,sobra:r>0?{...n,de:a}:{...n,ate:i},alargou:!1,pontos:gl}))}function nu(e,t){return e.pontos+=t.pontos,e.lado=-e.lado,e.tempo=0,t}var ru=`#231a33`,iu=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},au=[{massa:`#ffb13d`,sombra:`#ee8f14`,recheio:`#fff3d6`,cobertura:`#ff5f9e`,brilho:`#ffb3d1`},{massa:`#8a4b2a`,sombra:`#6b3519`,recheio:`#ffcf70`,cobertura:`#fff1dc`,brilho:`#ffffff`},{massa:`#ff8fb8`,sombra:`#ec6a9b`,recheio:`#ffffff`,cobertura:`#a8326e`,brilho:`#e071a6`},{massa:`#5cc97a`,sombra:`#37a858`,recheio:`#fff6c4`,cobertura:`#5a2d18`,brilho:`#9a5a38`},{massa:`#ffe06b`,sombra:`#f2be2e`,recheio:`#ff7a59`,cobertura:`#37b6e6`,brilho:`#a6e6ff`},{massa:`#9b6be8`,sombra:`#7a48cc`,recheio:`#ffe3f4`,cobertura:`#ffd43b`,brilho:`#fff3b0`},{massa:`#ff7355`,sombra:`#e0512f`,recheio:`#fff0d9`,cobertura:`#7ddf92`,brilho:`#d2ffdc`},{massa:`#4ea7f2`,sombra:`#2a82d4`,recheio:`#ffffff`,cobertura:`#ff8a3c`,brilho:`#ffcfa6`}],ou=[`#ffffff`,`#ffe14d`,`#3fd0ff`,`#7df06b`,`#ff5f9e`],su=5;function cu(e){let t=au[e.numero%au.length],[n,r]=[e.de-e.meio,e.ate-e.meio],i=yl(e),a=Math.min(1.6,i/2),o=`M${n} ${1.4+a}V${a} Q${n} 0 ${n+a} 0 H${r-a} Q${r} 0 ${r} ${a}V2.6`;for(let t=Math.ceil(r/su);t*su>n-su;--t){let[i,a]=[Math.min(r,t*su),Math.max(n,(t-1)*su)];if(i-a<.3)continue;let s=3.4+iu(e.numero,t)*3.6;o+=` L${i} 2.6 C${i} ${s} ${a} ${s} ${a} 2.6`}let s=[];for(let t=Math.ceil(n/4);t*4<r-.8;t+=1){let i=t*4+iu(t,e.numero)*2.4;i>n+.8&&i<r-.8&&s.push(C`<path d=${`M${(i-.5).toFixed(2)} ${(.9+iu(e.numero+9,t)*1.1).toFixed(2)} l1 ${(iu(t,5)-.5).toFixed(2)}`}
        stroke=${ou[Math.floor(iu(t+3,e.numero)*ou.length)]}></path>`)}return C`<rect x=${n} y="0.6" width=${i} height=${10.4} rx=${Math.min(1.4,i/2)} fill=${t.massa}></rect>
    <rect x=${n} y=${8.6} width=${i} height="2.4" rx=${Math.min(1.2,i/2)} fill=${t.sombra}></rect>
    <rect x=${n} y="6.6" width=${i} height="1.5" fill=${t.recheio}></rect>
    <path d=${`${o} Z`} fill=${t.cobertura}></path>
    ${i>5?C`<path d=${`M${n+2} 0.9 H${n+Math.min(i*.4,9)}`} stroke=${t.brilho} stroke-width="0.8" stroke-linecap="round"></path>`:``}
    <g stroke-width="0.8" stroke-linecap="round">${s}</g>`}var lu=C`<path d="M-6 2 Q-2.5 10 -10 15.5 Q-12 18 0 18 Q12 18 10 15.5 Q2.5 10 6 2 Z" fill="#d9f1ff"></path>
  <path d="M-30 0 H30 Q29 5.6 20 5.6 H-20 Q-29 5.6 -30 0 Z" fill="#f4fbff"></path>
  <path d="M-30 0 H30 Q29.8 1.8 28.6 2.8 H-28.6 Q-29.8 1.8 -30 0 Z" fill="#a9dcfa"></path>
  ${[-24,-16,-8,0,8,16,24].map(e=>C`<circle cx=${e} cy="4.2" r="0.9" fill="#ff8fb8"></circle>`)}`,uu=C`<rect x="-400" y="17" width="800" height="120" fill="#ff5d73"></rect>
  <path d="M-400 17 H400" stroke="#fff" stroke-width="2.4"></path>
  ${Array.from({length:41},(e,t)=>C`<rect x=${(t-20)*20} y="18.2" width="10" height="120" fill="#fff" opacity="0.3"></rect>`)}
  ${[24,36,48,60,72].map(e=>C`<rect x="-400" y=${e} width="800" height="6" fill="#fff" opacity="0.3"></rect>`)}
  <ellipse cx="0" cy="18" rx="19" ry="2.6" fill="#a81e45" opacity="0.45"></ellipse>
  ${lu}`,du=C`<path d="M0.4 -5 Q1 -11 5.6 -12.6" stroke="#3a8f3f" stroke-width="1" fill="none" stroke-linecap="round"></path>
  <path d="M5.6 -12.6 q4.6 -2 6 1 q-3.6 2.4 -6 -1 Z" fill="#55c35b"></path>
  <circle cy="-3" r="4" fill="#d3122f"></circle><circle cx="-0.4" cy="-3.5" r="3.3" fill="#f5333f"></circle>
  <circle cx="-1.6" cy="-4.8" r="1" fill="#fff" opacity="0.85"></circle>`;function fu(e,t,n){let r=Math.sin(n/55)*26,i=e/2;return C`<path d=${`M${-i+.6} 1 L0 -13 L${i-.6} 1`} fill="none" stroke="#ff3d7f" stroke-width="0.9" stroke-linejoin="round"></path>
    <g transform=${`translate(0 -16) scale(${t} 1)`}>
      <path d="M-5 0 L-10.5 -2.4 L-9.6 0.6 L-11 2.8 L-5 2.6 Z" fill="#1d7fd1"></path>
      <ellipse cx="0" cy="0.6" rx="6.4" ry="4.8" fill="#41aef5"></ellipse>
      <ellipse cx="1.4" cy="2.4" rx="4" ry="2.6" fill="#ffffff"></ellipse>
      <circle cx="4.6" cy="-2.6" r="3.7" fill="#41aef5"></circle>
      <path d="M7.8 -3.4 L12 -2 L7.8 -0.8 Z" fill="#ffb300"></path>
      <circle cx="5.6" cy="-3.2" r="1.3" fill="#fff"></circle><circle cx="6" cy="-3.1" r="0.75" fill=${ru}></circle>
      <circle cx="4" cy="-0.8" r="0.9" fill="#ff8fb8" opacity="0.9"></circle>
      <path d="M1.6 -1 Q-3 -10 -7.4 -8.4 Q-7 -2 -1.6 1 Z" fill="#1d7fd1" transform=${`rotate(${r.toFixed(0)} 0 0)`}></path>
      <path d="M0.4 4.8 L0 3.6 M2 4.8 L2 3.6" stroke="#ffb300" stroke-width="0.9" stroke-linecap="round"></path>
    </g>`}var pu=`M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z`,mu=[[0,`#5db8f8`,`#d9f5ff`],[8,`#58a5fb`,`#ffd6ee`],[13,`#a884f5`,`#ffc4cf`],[18,`#ff6f91`,`#ffd27a`],[28,`#7440c4`,`#ff8fb0`],[40,`#1a1f63`,`#6a51c0`],[60,`#0d0f3a`,`#2f2a86`],[95,`#12082e`,`#5a1f86`]],hu=(e,t)=>Number.parseInt(e.slice(1+t*2,3+t*2),16),gu=(e,t,n)=>`rgb(${[0,1,2].map(r=>Math.round(hu(e,r)+(hu(t,r)-hu(e,r))*n)).join(` `)})`;function _u(e){let t=mu.findLastIndex(([t])=>t<=e),n=mu[Math.max(0,t)],r=mu[t+1];if(r===void 0)return[n[1],n[2]];let i=Math.max(0,(e-n[0])/(r[0]-n[0]));return[gu(n[1],r[1],i),gu(n[2],r[2],i)]}var vu=(e,t)=>C`<path fill=${t}
    d="M-12 5 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>
  <path fill=${e} d="M-12 3.6 a4.5 4.5 0 0 1 1 -8.4 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.1 Z"></path>`,yu=vu(`#ffffff`,`#d3ecfb`),bu=vu(`#ffe3d3`,`#ffb9a6`),xu=(e,t)=>C`<path d="M-3 9 L-1.8 15 M3 9 L1.8 15" stroke="#8a4b2a" stroke-width="0.6"></path>
  <path d="M0 -11 A10 10 0 0 1 10 -1 Q9.4 5 3 9.6 H-3 Q-9.4 5 -10 -1 A10 10 0 0 1 0 -11 Z" fill=${e}></path>
  <path d="M0 -11 Q5.6 -6 4.6 1 Q3.8 6 1.4 9.6 H-1.4 Q-3.8 6 -4.6 1 Q-5.6 -6 0 -11 Z" fill=${t}></path>
  <rect x="-2.4" y="14.6" width="4.8" height="3.6" rx="0.9" fill="#b9692f"></rect>`,Su=C`<path d="M0 7 q3 4 -1 8 q-4 4 0 8" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M0 -8 L6 0 L0 8 L-6 0 Z" fill="#ffd43b"></path><path d="M0 -8 L6 0 H0 Z M0 8 L-6 0 H0 Z" fill="#ff5f9e"></path>
  <path d="M-2.4 14 l3 1.4 m-5 3 l3.4 0.6" stroke="#37b6e6" stroke-width="1.4" stroke-linecap="round"></path>`,Cu=C`<path d="M-34 0.6 H-14" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.7"></path>
  <path d="M-11 -6 L-7 -1 H-12 Z" fill="#ff5f9e"></path><path d="M-12 -1.6 H7 Q12 -1 12 1 Q12 3 7 3 H-9 Q-12 2 -12 -1.6 Z" fill="#fff"></path>
  <path d="M-3 1 L-9 8 H-5.6 L3 1 Z" fill="#37b6e6"></path>
  ${[-5,-1.6,1.8,5.2].map(e=>C`<circle cx=${e} cy="0" r="0.8" fill="#2a82d4"></circle>`)}`,wu=C`<circle r="14" fill="#fff6d0" opacity="0.25"></circle><circle r="10.5" fill="#fff2b8"></circle>
  <circle cx="-3.4" cy="-3" r="2.1" fill="#f0dc8c"></circle><circle cx="3.6" cy="1" r="1.5" fill="#f0dc8c"></circle>
  <circle cx="-1" cy="5" r="1.3" fill="#f0dc8c"></circle>`,Tu=C`<circle r="8" fill="#ff9d5c"></circle><path d="M-7.6 -2.4 Q0 0.6 7.6 -2.4 M-7.8 2 Q0 5 7.8 2" stroke="#ffc48f" stroke-width="1.6" fill="none"></path>
  <ellipse rx="14" ry="3.6" fill="none" stroke="#ffe08a" stroke-width="1.7" transform="rotate(-16)" stroke-dasharray="30 15.4" stroke-dashoffset="-1"></ellipse>`,Eu=C`<circle r="6.4" fill="#37d0c4"></circle><circle cx="-2" cy="-2" r="1.7" fill="#8ff2e4"></circle><circle cx="2.4" cy="1.6" r="1.1" fill="#1ba99e"></circle>`,ed=C`<path d="M-5 -1 A5 5.6 0 0 1 5 -1 Z" fill="#c9fbff"></path><circle cx="0" cy="-2.6" r="1.7" fill="#6fe06a"></circle>
  <circle cx="-0.6" cy="-3" r="0.4" fill=${ru}></circle><circle cx="0.7" cy="-3" r="0.4" fill=${ru}></circle>
  <ellipse cy="0.6" rx="10" ry="2.9" fill="#ff5f9e"></ellipse>${[-6,-2,2,6].map(e=>C`<circle cx=${e} cy="1" r="0.9" fill="#ffe14d"></circle>`)}`,td=C`<path d="M-2.4 8 Q0 15 2.4 8 Z" fill="#ffb300"></path><path d="M-3.4 3 L-6.6 8.6 L-2.6 7 Z M3.4 3 L6.6 8.6 L2.6 7 Z" fill="#f5333f"></path>
  <path d="M0 -11 Q5.4 -4 3 8 H-3 Q-5.4 -4 0 -11 Z" fill="#fff"></path><path d="M0 -11 Q2.7 -7.6 3.5 -4.4 H-3.5 Q-2.7 -7.6 0 -11 Z" fill="#f5333f"></path>
  <circle cy="0" r="1.9" fill="#37b6e6"></circle>`,nd=[[0,20,1,yu],[2.5,92,.8,yu],[5,16,1,Su],[7,84,1.1,yu],[10,95,.85,xu(`#ff5f9e`,`#ffe06b`)],[12,22,1.1,yu],[14.5,14,.65,xu(`#37b6e6`,`#ffffff`)],[17,90,1,bu],[20,26,1,Cu],[23,92,1.2,bu],[25,18,.9,bu],[32,88,1.1,wu],[44,18,.9,td],[52,92,1,Tu],[60,18,1,Eu],[68,90,.95,ed],[78,20,1.2,Tu],[90,92,1,td],[102,18,1,ed],[116,92,1.3,Eu]],rd=9,id=C`${Array.from({length:46},(e,t)=>{let n=.35+iu(t,3)*.55;return C`<circle cx=${(iu(t,1)*110).toFixed(1)} cy=${(iu(t,2)*130).toFixed(1)} r=${n.toFixed(2)}></circle>`})}`;function ad(e){let[t,n]=_u(e),r=Math.min(1,Math.max(0,(e-24)/14));return C`<defs><linearGradient id="bl-ceu" x2="0" y2="1"><stop stop-color=${t}></stop><stop offset="1" stop-color=${n}></stop></linearGradient></defs>
    <rect width=${110} height=${130} fill="url(#bl-ceu)"></rect>
    ${r>0?C`<g fill="#fff" opacity=${r.toFixed(2)}>${id}</g>`:``}
    ${nd.map(([t,n,r,i])=>{let a=40+(e-t)*rd;return a<-25||a>155?``:C`<g transform=${`translate(${n} ${a.toFixed(2)}) scale(${r})`}>${i}</g>`})}`}var od=`#231a33`,sd=e=>{let[t,n,r]=e?[`#1c7a39`,`#4cc46c`,`#2c9a4b`]:[`#8a4a14`,`#f0a040`,`#c97421`];return C`<rect x="-17" y="-13" width="34" height="31" rx="6" fill=${t}></rect>
    <rect x="-17" y="-17" width="34" height="31" rx="6" fill=${n}></rect>
    <path d="M-17 -8.5 H17 M-17 5.5 H17" stroke=${r} stroke-width="2.5"></path>
    <path d="M-12 -13.5 H-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"></path>
    ${e?C`<path d="M-8 -2 L-2 4 L9 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"
            stroke-linejoin="round"></path>`:C`<path d="M-12.5 5 L12.5 -8" stroke=${r} stroke-width="4" stroke-linecap="round"></path>`}`},cd=C`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd83d" opacity="0.45"></rect>
  <rect x="-13" y="-13" width="26" height="26" rx="6" fill="none" stroke="#d97a00" stroke-width="3"
    stroke-dasharray="7 5.5"></rect>
  <circle r="4" fill="#d97a00"></circle>`,ld=C`<ellipse cy="15" rx="13" ry="3.5" fill="#000" opacity="0.18"></ellipse>
  <circle cx="-11.5" cy="-5" r="4.5" fill="#7a431c"></circle><circle cx="11.5" cy="-5" r="4.5" fill="#7a431c"></circle>
  <ellipse cy="3" rx="14.5" ry="13.5" fill="#a8622c"></ellipse>
  <path d="M-14 -4 A14 14 0 0 1 14 -4 Z" fill="#ff4d3d"></path>
  <rect x="-17" y="-6" width="34" height="4.5" rx="2.2" fill="#d1281c"></rect>
  <path d="M-8 -11 Q-5 -15 0 -15.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.7"></path>
  <circle cx="-6" cy="2" r="2.6" fill=${od}></circle><circle cx="6" cy="2" r="2.6" fill=${od}></circle>
  <circle cx="-5.2" cy="1.2" r="0.9" fill="#fff"></circle><circle cx="6.8" cy="1.2" r="0.9" fill="#fff"></circle>
  <ellipse cy="8.5" rx="7.5" ry="5" fill="#f3d3ac"></ellipse>
  <ellipse cy="5.8" rx="3" ry="2.1" fill=${od}></ellipse>
  <rect x="-2.8" y="9.5" width="5.6" height="4.6" rx="1.2" fill="#fff"></rect>
  <path d="M0 9.5 V14" stroke="#d9c3a5" stroke-width="0.9"></path>`,ud=C`<path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke=${od} stroke-width="8.5"
    stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke="#ffd83d" stroke-width="4.5" stroke-linecap="round"
    stroke-linejoin="round"></path>`,dd=[``,`#e02f3a`,`#2f7de1`,`#1f9a4d`,`#8a3fd0`,`#e0720a`,`#0b8a92`],fd=[[],[[0,0]],[[-11,-11],[11,11]],[[-12,-12],[0,0],[12,12]],[[-11,-11],[11,-11],[-11,11],[11,11]],[[-12,-12],[12,-12],[0,0],[-12,12],[12,12]],[[-12,-11],[0,-11],[12,-11],[-12,11],[0,11],[12,11]]],pd=(e,t)=>C`${(fd[e]??[]).map(([n,r])=>C`<circle cx=${t+n} cy=${r} r="5.4" fill=${dd[e]}></circle>`)}`,md=([e,t])=>C`<rect x="-49" y="-24" width="98" height="48" rx="9" fill="#fffaf0" stroke="#c9ad78" stroke-width="2"></rect>
    <path d="M0 -17 V17" stroke="#c9ad78" stroke-width="2.4" stroke-linecap="round"></path>
    <circle r="3.2" fill="#c9953a"></circle>${pd(e,-24.5)}${pd(t,24.5)}`,hd={k:`#2b2140`,w:`#ffffff`,r:`#ef3e36`,o:`#ff9a1f`,y:`#ffd02e`,g:`#3dbb6c`,d:`#1d7a43`,b:`#2f7de1`,c:`#5ecdf2`,p:`#ff86b5`,v:`#8a55dd`,n:`#8f5226`,t:`#f2c791`,s:`#a9b6cf`},D=(e,t)=>({nome:e,linhas:t.trim().split(/\s+/)}),gd=[D(`um coração`,`.rr..rr.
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
     ....tttt....`)],_d=[{nome:`tomate`,forma:C`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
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
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],vd=C`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,yd=C`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`;function bd(e){if(e.forca===`sacola`)return yd;let t=_d[e.tipo]?.forma??C``;return e.forca===`caixote`?C`${vd}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}var xd=2.4,Sd={x:50,y:50,raio:47},Cd={x:89.5,y:52},wd={x:93.6,y:146},Td=46,Ed={y:140,comprimento:15.6,raio:1.9},ef=.5,tf=-.52,nf=.014,rf=[[32,50],[58,50],[45,71]],af=6.5,of=[[34,28],[46,28],[58,28]],sf=[69,78,87],cf=[10,50],lf={x:80.5,y:64,meia:6},uf=([e,t])=>[92-e,t],df=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],ff=[...df,...df.map(e=>({...e,de:uf(e.de),ate:uf(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[Cd.x,Cd.y],ate:[Cd.x,170],raio:.5},{de:[Cd.x,Cd.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],pf={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},mf={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},hf=2,gf=13e-5,_f=.27,vf=.45,yf=.3,bf=.15,xf=.14,Sf=.025,Cf=900,wf=.18,Tf=9e3,Ef=12e3,ep=800,tp=700,np=5,rp=2500,ip=()=>({angulo:ef,giro:0,apertada:!1}),ap=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:pf[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:ip(),direita:ip()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),op=e=>e.restam<=0,sp=e=>{let t=pf[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},cp=e=>e.puxada===null?0:Math.min(1,e.puxada/Cf);function lp(e,t){let{angulo:n}=e.palhetas[t],r=26.8,i=[r,Ed.y],a=[r+Ed.comprimento*Math.cos(n),Ed.y+Ed.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:i,ponta:a}:{eixo:uf(i),ponta:uf(a)}}function up(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||op(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}var dp=(e,t)=>{e.bolas.push({...wd,vx:0,vy:-t,quieta:0,noCatavento:!1})};function fp(e){return!e.pronta||e.puxada===null||op(e)?!1:(dp(e,wf+.04500000000000001*cp(e)),e.pronta=!1,e.puxada=null,e.salva=Tf,!0)}var pp=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function mp(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function hp(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=xd+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function gp(e,t,n){if(t.y<Sd.y){let e=Sd.x-t.x,n=Sd.y-t.y,r=Math.hypot(e,n),i=r-(Sd.raio-xd);i>0&&mp(t,e/r,n/r,i,vf);return}if(t.x>94.6&&mp(t,-1,0,t.x-94.6,vf),t.x>=5.4)return;let r=mp(t,1,0,5.4-t.x,vf),i=sf.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<Sf||(pp(e,mf.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function _p(e,t){for(let n of ff){let r=hp(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=mp(t,r.nx,r.ny,r.fundo,vf);!n.elastico||i<Sf||(t.vx+=r.nx*xf,t.vy+=r.ny*xf,e.elasticos[t.x<Td?`esquerda`:`direita`]=180,pp(e,mf.elastico))}for(let[n,[r,i]]of rf.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;mp(t,s,c,o,0),t.vx+=s*bf,t.vy+=c*bf,e.palhacos[n]=180,pp(e,mf.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=lp(e,n),a=hp(t,r,i,Ed.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);mp(t,a.nx,a.ny,a.fundo,yf,-o*(a.y-r[1]),o*(a.x-r[0]))}}function vp(e,t,n){for(let[r,[i,a]]of of.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,pp(e,mf.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<np&&(e.vezes+=1,n.push(`vezes`)),e.vezes===np&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-cf[0])<7&&Math.abs(t.y-cf[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-lf.x)<lf.meia&&t.y>lf.y+1&&t.y<lf.y+9)||e.naCartola>0?!1:(e.naCartola=ep,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=tp,e.salva=Ef,pp(e,mf.festa),n.push(`festa`)):(pp(e,mf.cartola),n.push(`cartola`)),!0)}function yp(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!op(e)?tf:ef,r=Math.min(nf*hf,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/hf}}function bp(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.x-t.x,a=n.y-t.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=xd-o/2;n.x+=s*l,n.y+=c*l,t.x-=s*l,t.y-=c*l;let u=(n.vx-t.vx)*s+(n.vy-t.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,t.vx+=u*s,t.vy+=u*c)}}}function xp(e,t,n){t.vy+=gf*hf;let r=Math.hypot(t.vx,t.vy);r>_f&&(t.vx*=_f/r,t.vy*=_f/r),t.x+=t.vx*hf,t.y+=t.vy*hf;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+hf:0,t.quieta<rp||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function Sp(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,tp),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!op(e),t.push(`perdeu`))}function Cp(e,t,n){if(e.puxada!==null&&(e.puxada+=hf),yp(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-hf)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-hf),e.elasticos.direita=Math.max(0,e.elasticos.direita-hf),e.pronta||(e.salva=Math.max(0,e.salva-hf)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*hf,e.embalo*=1-.0022*hf,Math.floor(e.catavento/Math.PI)!==t&&pp(e,mf.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-hf),e.naCartola===0&&e.bolas.push({x:lf.x-1,y:lf.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=hf,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=tp,dp(e,wf+.04500000000000001*t())));for(let n of e.bolas)xp(e,n,t);bp(e.bolas);for(let t of e.bolas)_p(e,t),gp(e,t,n),t.x>Cd.x&&t.y>wd.y&&t.vy>0&&(t.y=wd.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!vp(e,t,n)),Sp(e,n)}function wp(e,t,n){let r=[];for(e.sobra+=t*pf[e.ritmo].pressa;e.sobra>=hf&&!op(e);)e.sobra-=hf,Cp(e,n,r);return r}var Tp=`#231a33`,Ep=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],em=(e,t)=>C`
  <g fill=${Ep[e%Ep.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?C`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${Tp} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:C`${[-17,17].map(e=>C`<circle cx=${e} cy="-8" r="7" fill=${Tp}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,tm=C`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>C`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,nm=C`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${Tp}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${Tp}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,rm=e=>C`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?nm:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,im=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,am=C`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>C`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return C`<circle cx=${Sd.x+47.7*Math.cos(t)} cy=${Sd.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${im} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,om=e=>C`<circle r="50" fill=${e}></circle>`,sm=C`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,cm=e=>C`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${e}></path>`,lm=(e,t)=>Array.from({length:e},(n,r)=>C`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),um=[{nome:`jabuticaba`,forma:C`${om(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${sm}`},{nome:`acerola`,forma:C`${om(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${sm}`},{nome:`limão`,forma:C`${om(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${lm(8,C`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:C`${om(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${lm(7,C`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:C`${om(`#f5821f`)}
      ${lm(9,C`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${lm(5,C`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${cm(`#3f8a34`)}${sm}`},{nome:`goiaba`,forma:C`${om(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${lm(9,C`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${lm(4,C`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:C`${om(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${lm(8,C`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${lm(11,C`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${lm(6,C`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:C`${om(`#6b4326`)}
      ${lm(16,C`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:C`${om(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${sm}`},{nome:`melancia`,forma:C`${om(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${lm(10,C`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${lm(5,C`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],dm=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${um[e]?.forma}</svg>`;function O(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function k(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function A(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var j=e=>O(e)??{};function fm(e,t,n){let r=j(e),i=r[t];return i!==void 0&&i<=n?!1:(k(e,{...r,[t]:n}),!0)}function pm(e,t,n){let r=j(e);return n<=(r[t]??0)?!1:(k(e,{...r,[t]:n}),!0)}var M=(e,t)=>Math.floor(t()*e);function mm(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=M(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var N=(e,t,n)=>`${e} ${e===1?t:n}`,hm={facil:{largura:5,altura:6,suposicoes:4},medio:{largura:6,altura:8,suposicoes:40},dificil:{largura:7,altura:10,suposicoes:200}},gm=[1,2,4,8],_m=e=>e<<1&15|e>>3,vm=e=>_m(_m(e));function ym(e,t){let n=e;for(let e=0;e<t%4;e+=1)n=_m(n);return n}function bm(e,t){return Array.from({length:e*t},(n,r)=>{let i=r%e,a=Math.floor(r/e),o=[];return a>0&&o.push([1,r-e]),i<e-1&&o.push([2,r+1]),a<t-1&&o.push([4,r+e]),i>0&&o.push([8,r-1]),o})}var xm={facil:bm(hm.facil.largura,hm.facil.altura),medio:bm(hm.medio.largura,hm.medio.altura),dificil:bm(hm.dificil.largura,hm.dificil.altura)},Sm=e=>gm.filter(t=>(e&t)!==0).length;function Cm(e,t){let n=t.length,r=Array.from({length:n},(e,t)=>t),i=new Uint8Array(n).fill(1);for(;r.length>0;){let n=r.pop();i[n]=0;let a=15,o=0;for(let e of t[n])a&=e,o|=e;for(let[s,c]of e[n]){let e=vm(s),n=(a&s)!==0;if(!n&&(o&s)!==0)continue;let l=t[c],u=l.filter(t=>(t&e)!==0===n);if(u.length!==l.length){if(u.length===0)return!1;t[c]=u,i[c]===0&&(i[c]=1,r.push(c))}}}return wm(e,t)}function wm(e,t){let n=t.length,r=t.map(e=>e.reduce((e,t)=>e&t,15)),i=t.map(e=>e.reduce((e,t)=>e|t,0)),a=new Uint8Array(n);a[0]=1;let o=[0];for(let t=0;t<o.length;t+=1){let n=o[t];for(let[t,r]of e[n])a[r]!==1&&(i[n]&t)!==0&&(a[r]=1,o.push(r))}if(o.length<n)return!1;let s=Array.from({length:n},(e,t)=>t),c=e=>{let t=e;for(;s[t]!==t;)t=s[t];return t};for(let t=0;t<n;t+=1)for(let[n,i]of e[t]){if(i<t||(r[t]&n)===0)continue;let[e,a]=[c(t),c(i)];if(e===a)return!1;s[e]=a}return!0}function Tm(e,t,n){let r=xm[e],i=t.map((e,t)=>function(e,t,n){let r=e[n].reduce((e,[t])=>e|t,0);return[...new Set([0,1,2,3].map(e=>ym(t,e)))].filter(e=>(e&~r)===0)}(r,e,t)),a=[],o=new Uint8Array(t.length),s=()=>{i.forEach((e,t)=>{e.length>1||o[t]===1||(o[t]=1,a.push(t))})};if(!Cm(r,i))return null;s();let c=0;for(;a.length<t.length;){let e=!1;for(let n=0;n<t.length&&!e;n+=1){let t=i[n];if(!(t.length<2))for(let a of t){let o=[...i];if(o[n]=[a],!Cm(r,o)){i[n]=t.filter(e=>e!==a),e=!0;break}}}if(c+=1,!e||c>n||!Cm(r,i))return null;s()}return a}function Em(e,t,n){let r=e.map(()=>0),i=new Set([t]);for(;i.size<e.length;){let a=[...i].filter(t=>Sm(r[t])<3&&e[t].some(([,e])=>!i.has(e)));if(a.length===0)return Em(e,t,n);let o=a[M(a.length,n)],s=e[o].filter(([,e])=>!i.has(e)),[c,l]=s[M(s.length,n)];r[o]=r[o]|c,r[l]=vm(c),i.add(l)}return r}function eh(e,t){let{largura:n,altura:r,suposicoes:i}=hm[e],a=xm[e],o=Math.floor(r/2)*n+Math.floor(n/2);for(;;){let n=Em(a,o,t),r=Tm(e,n,i);if(r===null)continue;let s={nivel:e,fonte:o,canos:n,giros:n.map(()=>M(4,t)),presos:[],ordem:r,historico:[],segundos:0,dicas:0};if(!rh(s))return s}}var th=(e,t)=>ym(e.canos[t],e.giros[t]);function nh(e){let t=xm[e.nivel],n=new Map([[e.fonte,0]]);for(let[r,i]of n){let a=th(e,r);for(let[o,s]of t[r])n.has(s)||(a&o)===0||(th(e,s)&vm(o))===0||n.set(s,i+1)}return n}var rh=e=>nh(e).size===e.canos.length,ih=(e,t)=>t!==e.fonte&&Sm(e.canos[t])===1;function ah(e,t){return e.canos[t]===void 0||e.presos.includes(t)?!1:(e.giros[t]=e.giros[t]+1,e.historico.push(t),!0)}function oh(e){let t=e.ordem.find(t=>th(e,t)!==e.canos[t]);if(t===void 0)return null;for(;th(e,t)!==e.canos[t];)e.giros[t]=e.giros[t]+1;return e.presos.includes(t)||e.presos.push(t),e.historico=e.historico.filter(e=>e!==t),e.dicas+=1,t}var sh={1:`V-20`,2:`H20`,4:`V20`,8:`H-20`};function ch(e){let t=gm.filter(t=>(e&t)!==0).map(e=>`M0 0 ${sh[e]}`).join(` `);return C`<path class="jd__barro" d=${t}></path><path class="jd__agua" d=${t}></path>
    <path class="jd__brilho" d=${t}></path>`}var lh=C`<circle cy="2" r="17" fill="#8a4a14"></circle><circle r="17" fill="#f0a850"></circle>
  <circle r="13" fill="#1f86cf"></circle><circle r="13" fill="#5cc8ff" cy="-1"></circle>
  <path d="M0 2 C-3 -6 -9 -9 -11 -4 M0 2 C3 -6 9 -9 11 -4 M0 2 V-11" stroke="#fff" stroke-width="2.8" fill="none"
    stroke-linecap="round"></path>
  <circle cy="3" r="4.2" fill="#fff"></circle><circle cx="-7" cy="5" r="1.5" fill="#fff"></circle>
  <circle cx="7" cy="5" r="1.5" fill="#fff"></circle>`,uh=(e,t,n,r,i)=>C`${Array.from({length:e},(a,o)=>C`<ellipse cy=${-t} rx=${n} ry=${r} fill=${i} transform=${`rotate(${o*360/e})`}></ellipse>`)}`,dh=C`${uh(9,9,3.6,6.6,`#fff`)}<circle r="5.4" fill="#ffc21c"></circle>
  <circle cx="-1.4" cy="-1.6" r="1.6" fill="#ffe27a"></circle>`,fh=C`${uh(12,9.6,3,6.4,`#ffb81c`)}${uh(6,7.6,2.8,5.4,`#ffd83d`)}
  <circle r="6.2" fill="#7a3e12"></circle><circle cx="-1.6" cy="-1.8" r="1.8" fill="#a8622a"></circle>`,ph=[dh,C`${uh(6,7.4,6,6.6,`#ff5d8f`)}${uh(5,4,4.6,4.6,`#ff8fb3`)}
  <circle r="3.4" fill="#ffd83d"></circle>`,fh,C`${uh(5,8,5.6,7.2,`#8f5cf0`)}${uh(5,4,2.4,4,`#c9adff`)}
  <circle r="3.6" fill="#ffd83d"></circle>`,C`${uh(4,6.6,8,7.6,`#f5433f`)}${uh(4,4,3,4,`#b3201f`)}
  <circle r="3.6" fill="#231a33"></circle><circle cx="-1" cy="-1.2" r="1.1" fill="#fff"></circle>`],mh=[`#fff`,`#ff5d8f`,`#ffb81c`,`#8f5cf0`,`#f5433f`],hh=e=>(e*7+3)%ph.length,gh=e=>ph[hh(e)],_h=e=>C`<circle r="9" fill="#2a7d2f"></circle>
    <path d="M0 -8 C6 -4 6 4 0 7 C-6 4 -6 -4 0 -8 Z" fill=${mh[hh(e)]}></path>
    <path d="M-7 1 C-5 8 5 8 7 1 C4 4 2 3 0 0 C-2 3 -4 4 -7 1 Z" fill="#57c04f"></path>`,vh=[0,90,180,270],yh=(e,t,n)=>C`<rect x="-48" y="-48" width="96" height="96" rx="15" fill=${t}></rect>
    <rect x="-48" y="-48" width="96" height="88" rx="15" fill=${e}></rect>
    <g transform="translate(0 -4)">${n}</g>
    <path d="M-34 -39 H14" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.55"></path>`,bh=[yh(`#2f7de1`,`#1c549f`,C`${vh.map(e=>C`<g transform=${`rotate(${e})`}>
        <path d="M-36 -36 H-6 A30 30 0 0 1 -36 -6 Z" fill="#fff"></path>
        <path d="M-36 -36 H-22 A14 14 0 0 1 -36 -22 Z" fill="#ffd83d"></path></g>`)}<circle r="7" fill="#fff"></circle>`),yh(`#ffc62b`,`#c98a00`,C`<path d="M0 -36 L36 0 L0 36 L-36 0 Z" fill="#fff"></path>
      <path d="M0 -20 L20 0 L0 20 L-20 0 Z" fill="#f2672e"></path>`),yh(`#ff6554`,`#bf3426`,C`${vh.map(e=>C`<path d="M0 -4 C-20 -14 -16 -36 0 -36 C16 -36 20 -14 0 -4 Z" fill="#fff"
          transform=${`rotate(${e})`}></path>`)}<circle r="9" fill="#ffd83d"></circle>`),yh(`#35b36a`,`#1d7a43`,C`${vh.map(e=>C`<path d="M-4 -4 C-28 -6 -36 -20 -34 -34 C-20 -36 -6 -28 -4 -4 Z" fill="#e4ffd9"
          transform=${`rotate(${e})`}></path>`)}`),yh(`#8a55dd`,`#5b2fa3`,C`<circle r="29" fill="none" stroke="#fff" stroke-width="9"></circle>
      <circle r="11" fill="#7fe3f5"></circle>`),yh(`#25bcc4`,`#127d84`,C`<path d="M0 -38 L9 -9 L38 0 L9 9 L0 38 L-9 9 L-38 0 L-9 -9 Z" fill="#fff"></path>
      <circle r="6" fill="#ff6554"></circle>`)],xh=`#231a33`,Sh=C`${[-1,1].map(e=>C`<g transform=${`scale(${e} 1)`}>
    <path d="M-20 -26 C-48 -40 -54 -8 -44 10 C-38 22 -24 18 -20 6 Z" fill="#6f8fd0"></path>
    <path d="M-24 -18 C-42 -26 -45 -6 -38 5 C-34 12 -26 9 -24 2 Z" fill="#ffb3cd"></path>
  </g>`)}
  <path d="M-27 -8 C-27 -40 27 -40 27 -8 C27 12 14 20 0 20 C-14 20 -27 12 -27 -8 Z" fill="#8fadea"></path>
  <path d="M0 8 C-1 26 -4 38 8 40 C16 41 19 35 17 30" fill="none" stroke="#8fadea" stroke-width="14"
    stroke-linecap="round"></path>
  <path d="M-6 22 H5 M-6 30 H5" stroke="#6f8fd0" stroke-width="2.4" stroke-linecap="round"></path>
  <path d="M-12 15 C-15 22 -20 25 -25 24 C-23 19 -21 16 -20 11 Z M12 15 C15 22 20 25 25 24 C23 19 21 16 20 11 Z"
    fill="#fff"></path>
  <circle cx="-12" cy="-7" r="5" fill=${xh}></circle><circle cx="12" cy="-7" r="5" fill=${xh}></circle>
  <circle cx="-10.3" cy="-8.8" r="1.8" fill="#fff"></circle><circle cx="13.7" cy="-8.8" r="1.8" fill="#fff"></circle>
  <circle cx="-19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <circle cx="19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <path d="M-7 -29 Q0 -40 7 -29" stroke="#6f8fd0" stroke-width="3.5" fill="none" stroke-linecap="round"></path>`,Ch=[[`#ef3e36`,`#a51f1a`],[`#ffd02e`,`#c58f00`],[`#3dbb6c`,`#1d7a43`],[`#4aa8f5`,`#1f64ac`],[`#ff8fc0`,`#c04a83`],[`#fff3dc`,`#cdb58a`]],wh=e=>{let[t,n]=Ch[e%Ch.length];return C`<ellipse cy="0.8" rx="5" ry="4.4" fill=${n}></ellipse>
    <ellipse rx="4.8" ry="4" fill=${t}></ellipse>
    <ellipse cx="-1.6" cy="-1.5" rx="1.5" ry="0.9" fill="#fff" opacity="0.75"></ellipse>`},Th=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],Eh=(e,t,n,r)=>Array.from({length:28},(i,a)=>{let o=a/28*Math.PI*2;return[e+Math.cos(o)*n,t+Math.sin(o)*r]}),eg=[{nome:`O passeio`,meta:2,saida:[50,124],buraco:[50,32],cerca:Th(32,14,68,136)},{nome:`O cotovelo`,meta:2,saida:[27,124],buraco:[76,34],cerca:[[11,136],[11,40],[33,18],[89,18],[89,50],[43,50],[43,136]]},{nome:`O canteiro`,meta:2,saida:[50,124],buraco:[50,30],cerca:Th(18,14,82,136),canteiros:[{x:50,y:76,r:15}]},{nome:`Os cogumelos`,meta:3,saida:[50,126],buraco:[50,28],cerca:Th(14,12,86,138),cogumelos:[[32,52],[68,52],[50,72],[28,88],[72,88]]},{nome:`O tanque de areia`,meta:3,saida:[68,124],buraco:[32,28],cerca:Th(16,12,84,138),areia:[{x:38,y:80,rx:21,ry:15},{x:66,y:40,rx:14,ry:12}]},{nome:`O ziguezague`,meta:3,saida:[28,124],buraco:[74,26],cerca:Th(12,12,88,138),blocos:[Th(12,92,60,97),Th(40,48,88,53)]}],tg=[{nome:`A poça`,meta:2,saida:[50,126],buraco:[50,28],cerca:Th(14,12,86,138),agua:[{x:50,y:78,rx:20,ry:17}]},{nome:`A ponte`,meta:2,saida:[32,126],buraco:[66,28],cerca:Th(14,12,86,138),agua:[{x:27,y:74,rx:13,ry:14,reta:!0},{x:73,y:74,rx:13,ry:14,reta:!0}]},{nome:`O caranguejo`,meta:2,saida:[50,126],buraco:[50,28],cerca:Th(26,12,74,138),moveis:[{tipo:`caranguejo`,de:[35,86],ate:[65,86],volta:3600},{tipo:`caranguejo`,de:[65,56],ate:[35,56],volta:2800}]},{nome:`A enseada`,meta:3,saida:[25,126],buraco:[76,122],cerca:[[12,138],[12,34],[32,14],[68,14],[88,34],[88,138],[62,138],[62,46],[38,46],[38,138]],areia:[{x:81,y:84,rx:7,ry:13}]},{nome:`O canal`,meta:3,saida:[28,126],buraco:[72,28],cerca:Th(12,12,88,138),agua:[{x:30,y:52,rx:18,ry:12,reta:!0},{x:70,y:98,rx:18,ry:12,reta:!0}],areia:[{x:50,y:75,rx:12,ry:7}]},{nome:`O farol`,meta:3,saida:[50,126],buraco:[50,26],cerca:Eh(50,75,40,64),canteiros:[{x:50,y:58,r:9}],agua:[{x:22,y:74,rx:9,ry:16},{x:78,y:74,rx:9,ry:16}],moveis:[{tipo:`caranguejo`,de:[38,90],ate:[62,90],volta:3e3}]}],ng=[{nome:`O catavento`,meta:2,saida:[50,126],buraco:[50,28],cerca:[[30,138],[30,104],[22,76],[30,48],[30,12],[70,12],[70,48],[78,76],[70,104],[70,138]],moveis:[{tipo:`catavento`,x:50,y:76,r:18,volta:5200}]},{nome:`A toca`,meta:2,saida:[28,124],buraco:[70,26],cerca:Th(12,12,88,138),blocos:[Th(12,73,88,78)],tocas:[{entra:[70,94],sai:[28,58],rumo:-52}],cogumelos:[[48,108]]},{nome:`A ladeira`,meta:2,saida:[50,128],buraco:[50,28],cerca:Th(24,12,76,140),ladeiras:[{x:50,y:78,rx:26,ry:22,reta:!0,fx:0,fy:46}]},{nome:`O atalho`,meta:3,saida:[26,126],buraco:[26,28],cerca:Th(12,12,88,138),blocos:[Th(12,94,64,99),Th(36,52,88,57)],tocas:[{entra:[78,127],sai:[76,32],rumo:168}],cogumelos:[[54,122]],areia:[{x:24,y:74,rx:10,ry:12}]},{nome:`As duas ladeiras`,meta:3,saida:[26,126],buraco:[74,28],cerca:Th(12,12,88,138),blocos:[Th(47,44,53,138)],ladeiras:[{x:29.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40},{x:70.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40}],cogumelos:[[50,28]]},{nome:`O carrossel`,meta:3,saida:[38,126],buraco:[50,74],cerca:Eh(50,75,42,66),canteiros:[{x:50,y:34,r:8},{x:26,y:60,r:6},{x:74,y:60,r:6}],moveis:[{tipo:`catavento`,x:50,y:104,r:15,volta:-4600}],areia:[{x:50,y:56,rx:11,ry:6}]}],rg={jardim:{nome:`Jardim`,buracos:eg},praia:{nome:`Praia`,buracos:tg},parque:{nome:`Parque`,buracos:ng}},ig=2.2,ag=3.7,og=1.5,sg=1.2,cg=4,lg=cg/1e3,ug=14,dg=[14,.9],fg=[70,4],pg=85,mg={a:1.6,v:45,puxa:90},hg=.76,gg=1.2,_g=[55,150],vg=25e3,yg=e=>rg[e.campo].buracos,bg=e=>yg(e)[e.qual],xg=e=>({x:e.saida[0],y:e.saida[1],vx:0,vy:0}),Sg=e=>e.bola.vx!==0||e.bola.vy!==0,Cg=e=>e.qual===yg(e).length-1,wg=e=>e.feito!==null&&Cg(e),Tg=e=>e.tacadas.reduce((e,t)=>e+t,0),Eg=e=>rg[e].buracos.reduce((e,t)=>e+t.meta,0);function e_(e){return e.feito===null||Cg(e)?!1:(e.qual+=1,e.tacadas.push(0),e.feito=null,e.bola=xg(bg(e)),e.de=bg(e).saida,e.rola=0,!0)}var t_=(e,t,n)=>{let[r,i]=[(t-e.x)/e.rx,(n-e.y)/e.ry];return e.reta?Math.abs(r)<=1&&Math.abs(i)<=1:r*r+i*i<=1},n_=new WeakMap;function r_(e){let t=n_.get(e);return t===void 0&&(t=[e.cerca,...e.blocos??[]].flatMap(e=>e.map((t,n)=>[t,e[(n+1)%e.length]])),n_.set(e,t)),t}function i_(e,t,[n,r],[i,a]){let[o,s]=[i-n,a-r],c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s)));return[n+o*c,r+s*c]}function a_(e,t,n,r,i,a=0,o=0){let[s,c]=[e.x-t,e.y-n],l=Math.hypot(s,c);if(l>=r||l===0)return!1;let[u,d]=[s/l,c/l];e.x=t+u*r,e.y=n+d*r;let f=(e.vx-a)*u+(e.vy-o)*d;return f<0&&(e.vx-=(1+i)*f*u,e.vy-=(1+i)*f*d),!0}function o_(e,t){let n=(t+(e.atraso??0))/e.volta*Math.PI*2,r=(1-Math.cos(n))/2,i=Math.sin(n)/2*(Math.PI*2e3/e.volta),[a,o]=[e.ate[0]-e.de[0],e.ate[1]-e.de[1]];return[e.de[0]+a*r,e.de[1]+o*r,a*i,o*i]}var s_=(e,t)=>t/e.volta*Math.PI*2;function c_(e,t,n){if(t.tipo===`caranguejo`){let[r,i,a,o]=o_(t,n);a_(e,r,i,6.8,hg,a,o);return}if(Math.hypot(e.x-t.x,e.y-t.y)>t.r+2.2+1.2)return;let r=Math.PI*2e3/t.volta;for(let i of[0,1]){let a=s_(t,n)+i*Math.PI/2,[o,s]=[Math.cos(a)*t.r,Math.sin(a)*t.r],[c,l]=i_(e.x,e.y,[t.x-o,t.y-s],[t.x+o,t.y+s]);a_(e,c,l,3.4000000000000004,hg,-(l-t.y)*r,(c-t.x)*r)}}var l_=(e,t,n)=>e.ladeiras?.find(e=>t_(e,t,n));function u_(e,t,n){for(let r of t.moveis??[])c_(e,r,n);if(e.vx===0&&e.vy===0)return null;let r=l_(t,e.x,e.y);r!==void 0&&(e.vx+=r.fx*lg,e.vy+=r.fy*lg);let[i,a]=[t.buraco[0]-e.x,t.buraco[1]-e.y],o=Math.hypot(i,a),s=Math.hypot(e.vx,e.vy);if(o<3.7&&s<pg)return`caiu`;o<3.7+mg.a&&s<mg.v&&(e.vx+=i/o*mg.puxa*lg,e.vy+=a/o*mg.puxa*lg);let[c,l]=t.areia?.some(t=>t_(t,e.x,e.y))?fg:dg,u=Math.hypot(e.vx,e.vy),d=Math.max(0,u-(c+l*u)*lg)/u;e.vx*=d,e.vy*=d,e.x+=e.vx*lg,e.y+=e.vy*lg;let f=null;for(let[n,r]of t.cogumelos??[]){if(!a_(e,n,r,7.2,gg))continue;f=`cogumelo`;let t=Math.hypot(e.vx,e.vy);if(t===0)continue;let i=Math.min(_g[1],Math.max(_g[0],t))/t;e.vx*=i,e.vy*=i}for(let n=0;n<2;n+=1){for(let n of t.canteiros??[])a_(e,n.x,n.y,ig+n.r,hg);for(let[n,r]of r_(t)){let[t,i]=i_(e.x,e.y,n,r);a_(e,t,i,3.7,hg)}}if(t.agua?.some(t=>t_(t,e.x,e.y)))return`agua`;for(let{entra:n,sai:r,rumo:i}of t.tocas??[]){if(Math.hypot(e.x-n[0],e.y-n[1])>4)continue;let t=i*Math.PI/180,a=Math.min(_g[1],Math.max(_g[0],Math.hypot(e.vx,e.vy)));return Object.assign(e,{x:r[0],y:r[1],vx:Math.cos(t)*a,vy:Math.sin(t)*a}),`toca`}return f}function d_(e,t){let n=ug+161*Math.min(1,Math.max(0,t))**1.35;return[Math.cos(e)*n,Math.sin(e)*n]}function f_(e,t,n){return Sg(e)||e.feito!==null?!1:(e.tacadas[e.qual]=(e.tacadas[e.qual]??0)+1,e.de=[e.bola.x,e.bola.y],[e.bola.vx,e.bola.vy]=d_(t,n),e.rola=0,!0)}function p_(e,t,n,r){let i=bg(e),[a,o]=d_(t,n),s={x:e.bola.x,y:e.bola.y,vx:a,vy:o},c={...i,moveis:[]},l=[],u=0;for(let e=0;u<r&&e<1500;e+=1){let[e,t]=[s.x,s.y];if(u_(s,c,0)!==null||s.vx===0&&s.vy===0)break;(u+=Math.hypot(s.x-e,s.y-t))>=(l.length+1)*5&&l.push([s.x,s.y])}return l}var m_=(e,t,n)=>{e.bola={x:t,y:n,vx:0,vy:0},e.rola=0};function h_(e,t){let n=e.tacadas[e.qual]??0;if(t===`caiu`)return m_(e,...bg(e).buraco),e.feito=`caiu`,[`caiu`];if(t===`agua`)e.tacadas[e.qual]=Math.min(10,n+1),m_(e,...e.de);else if(Sg(e)&&e.rola<vg)return t===null?[]:[t];else m_(e,e.bola.x,e.bola.y);let r=[t===`agua`?`agua`:`parou`];return(e.tacadas[e.qual]??0)>=10&&(e.feito=`teto`,r.push(`teto`)),r}function g_(e,t){let n=[];for(e.sobra+=t;e.sobra>=cg;){if(e.sobra-=cg,e.tempo+=cg,e.feito!==null)continue;let t=Sg(e),r=u_(e.bola,bg(e),e.tempo);(t||Sg(e))&&(e.rola+=cg,n.push(...h_(e,r)))}return n}var __=e=>e.feito===null&&(Sg(e)||(bg(e).moveis??[]).length>0),v_=`#231a33`,y_={jardim:{fora:`#2f9150`,cerca:`#b5642a`,brilho:`#e79a55`,sombra:`#1f6b39`,grama:`#86dd5c`,listra:`#77d04f`},praia:{fora:`#ffd98a`,cerca:`#2273d1`,brilho:`#8ec5ff`,sombra:`#e0ae52`,grama:`#6fdc9a`,listra:`#5fd08c`},parque:{fora:`#6b46c4`,cerca:`#ff4f7b`,brilho:`#ffb0c4`,sombra:`#4a2c94`,grama:`#a5e34f`,listra:`#96d642`}},b_=e=>C`${[0,72,144,216,288].map(t=>C`<circle r="1.35" cy="-1.7" transform=${`rotate(${t})`} fill=${e}></circle>`)}<circle r="1.1" fill="#ffd83d"></circle>`,x_={jardim:[b_(`#ff7aa8`),b_(`#ffffff`),b_(`#c79bff`),C`<path d="M-2 1.5 Q-2.4 -1.5 -3 -2.5 M0 1.5 V-3.4 M2 1.5 Q2.4 -1.5 3 -2.5" stroke="#6fd07a"
      stroke-width="0.9" fill="none" stroke-linecap="round"></path>`],praia:[C`<path d="M0 -3.4 L1 -1 L3.5 -1 L1.5 0.6 L2.3 3.2 L0 1.7 L-2.3 3.2 L-1.5 0.6 L-3.5 -1 L-1 -1 Z" fill="#ff7d4d"
      stroke="#ff7d4d" stroke-width="0.8" stroke-linejoin="round"></path>`,C`<path d="M-3 0 A3 3 0 0 1 3 0 L0.8 2.6 H-0.8 Z" fill="#ff9ec0"></path>
      <path d="M0 2 V-2.4 M0 2 L-1.7 -1.6 M0 2 L1.7 -1.6" stroke="#fff" stroke-width="0.5"></path>`,C`<g fill="#e8b04e"><circle r="0.6"></circle><circle cx="2" cy="1" r="0.5"></circle>
      <circle cx="-1.6" cy="1.6" r="0.5"></circle></g>`,C`<circle r="2.8" fill="#fff"></circle><path d="M0 -2.8 A2.8 2.8 0 0 1 2.42 1.4 L0 0 Z" fill="#f5333f"></path>
      <path d="M0 0 L2.42 1.4 A2.8 2.8 0 0 1 -2.42 1.4 Z" fill="#ffd83d"></path>
      <path d="M0 0 L-2.42 1.4 A2.8 2.8 0 0 1 0 -2.8 Z" fill="#3fa9f5"></path>`],parque:[C`<path d="M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z" fill="#ffd83d"></path>`,C`<path d="M0 2.4 Q1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#ff5d8f"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,C`<path d="M0 2.4 Q-1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#3fc1f0"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,C`<g><rect x="-2" y="-1" width="1.6" height="1.6" fill="#7dffb0" transform="rotate(20)"></rect>
      <rect x="1" y="1" width="1.5" height="1.5" fill="#ffb347" transform="rotate(-24)"></rect></g>`]},S_=e=>`M${e.map(([e,t])=>`${e} ${t}`).join(`L`)}Z`;function C_(e,t,n){let r=!1;return e.cerca.forEach(([i,a],o)=>{let[s,c]=e.cerca[(o+1)%e.cerca.length];a>n!=c>n&&t<(s-i)*(n-a)/(c-a)+i&&(r=!r)}),r}var w_=(e,t,n)=>r_(e).every(([[e,r],[i,a]])=>{let[o,s]=[i-e,a-r],c=Math.max(0,Math.min(1,((t-e)*o+(n-r)*s)/(o*o+s*s)));return Math.hypot(t-e-o*c,n-r-s*c)>og+4}),T_=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)};function E_(e,t){let n=x_[t],r=[];for(let t=0;t<204;t+=1){let i=3+t%12*8.6+(T_(t+1)-.5)*5,a=4+Math.floor(t/12)*8.8+(T_(t+400)-.5)*5;if(T_(t+900)<.3||C_(e,i,a)||!w_(e,i,a))continue;let o=n[Math.floor(T_(t+77)*n.length)];r.push(C`<g transform=${`translate(${i.toFixed(1)} ${a.toFixed(1)}) rotate(${Math.round(T_(t+5)*50-25)})`}>${o}</g>`)}return r}var e1=(e,t,n=0)=>e.reta?C`<rect x=${e.x-e.rx-n} y=${e.y-e.ry-n} width=${(e.rx+n)*2}
        height=${(e.ry+n)*2} rx="2" fill=${t}></rect>`:C`<ellipse cx=${e.x} cy=${e.y} rx=${e.rx+n} ry=${e.ry+n} fill=${t}></ellipse>`;function t1(e,t,n){let r=[],i={...e,rx:e.rx-n,ry:e.ry-n};for(let n=e.y-e.ry;n<=e.y+e.ry;n+=t)for(let a=e.x-e.rx;a<=e.x+e.rx;a+=t){let e=a+(T_(a*7+n)-.5)*t,o=n+(T_(a+n*13)-.5)*t;t_(i,e,o)&&r.push([e,o])}return r}var n1=e=>C`${e1(e,`#e8b95c`,.8)}${e1(e,`#ffe2a0`)}
  ${t1(e,5,1.5).map(([e,t])=>C`<circle cx=${e.toFixed(1)} cy=${t.toFixed(1)} r="0.5" fill="#dba648"></circle>`)}`,r1=e=>C`${e1(e,`#eafaff`,1)}${e1(e,`#36b3f2`)}
  ${t1(e,8,3.5).map(([e,t])=>C`<path class="mg__onda" d=${`M${(e-2).toFixed(1)} ${t.toFixed(1)}q1 -1.3 2 0t2 0`}></path>`)}`;function i1(e){let t=Math.atan2(e.fy,e.fx)*180/Math.PI,n=[];for(let r=e.y-e.ry+7;r<=e.y+e.ry-4;r+=10)for(let i=e.x-e.rx+8;i<=e.x+e.rx-6;i+=9.5)n.push(C`<path class="mg__seta" transform=${`translate(${i} ${r}) rotate(${t})`} d="M-1.4 -2.4 L1.4 0 L-1.4 2.4"></path>`);return C`${e1(e,`#ffffff66`)}${n}`}function a1(e,t){if(e===`praia`)return C`<circle r=${t} fill="#f5333f"></circle><circle r=${t*.76} fill="#fff"></circle>
      <circle r=${t*.52} fill="#f5333f"></circle><circle r=${t*.3} fill="#ffe14d"></circle>
      <path d=${`M0 0 L${t*2.2} ${-t*.7} A${t*2.3} ${t*2.3} 0 0 1 ${t*2.2} ${t*.7} Z`} class="mg__facho"></path>`;if(e===`parque`)return C`${Array.from({length:8},(e,n)=>{let[r,i]=[n*Math.PI/4,(n+1)*Math.PI/4];return C`<path d=${`M0 0 L${Math.cos(r)*t} ${Math.sin(r)*t} A${t} ${t} 0 0 1 ${Math.cos(i)*t} ${Math.sin(i)*t} Z`}
        fill=${n%2==0?`#ff5d8f`:`#fff`}></path>`})}<circle r=${t*.24} fill="#ffd83d"></circle>`;let n=t>10?9:5;return C`<circle r=${t} fill="#b5642a"></circle><circle r=${t-1.4} fill="#2f9150"></circle>
    ${Array.from({length:n},(e,r)=>{let i=r/n*Math.PI*2,a=[`#ff7aa8`,`#ffffff`,`#ffb347`][r%3];return C`<g transform=${`translate(${Math.cos(i)*t*.62} ${Math.sin(i)*t*.62})`}>${b_(a)}</g>`})}<g transform="scale(1.3)">${b_(`#c79bff`)}</g>`}var o1=C`<circle r="6" fill="#a5642f"></circle><circle r="4.6" fill="#7c451c"></circle>
  <circle r="3.8" fill="#2a1408"></circle>`,s1=C`<circle r="6" fill="#a5642f"></circle>
  <circle r="4.3" fill="#7a5a86"></circle><ellipse cy="1.7" rx="2.3" ry="1.7" fill="#f7d9e6"></ellipse>
  <circle cx="-1.6" cy="-0.9" r="0.75" fill=${v_}></circle><circle cx="1.6" cy="-0.9" r="0.75" fill=${v_}></circle>
  <ellipse cy="0.9" rx="1" ry="0.75" fill="#ff6f9c"></ellipse>`,c1=C`<circle cy="0.8" r="5" fill="#8f1420"></circle><circle r="5" fill="#f5333f"></circle>
  <g fill="#fff"><circle r="1.5"></circle><circle cx="-2.8" cy="-1.6" r="0.95"></circle><circle cx="2.6" cy="-2.2" r="0.85"></circle>
  <circle cx="2.7" cy="1.9" r="1"></circle><circle cx="-1.9" cy="2.7" r="0.85"></circle></g>`,l1=C`<g stroke="#d5381f" stroke-width="0.9" stroke-linecap="round">
    <path d="M-3 1.6 L-5.4 3 M-3.2 0.4 L-5.8 0.8 M3 1.6 L5.4 3 M3.2 0.4 L5.8 0.8"></path></g>
  <circle cx="-4" cy="-3" r="1.7" fill="#ff6a3d"></circle><circle cx="4" cy="-3" r="1.7" fill="#ff6a3d"></circle>
  <path d="M-4 -3 L-4.6 -5 M4 -3 L4.6 -5" stroke="#ffd9a0" stroke-width="0.8"></path>
  <ellipse cy="0.6" rx="4.3" ry="3.4" fill="#ff6a3d"></ellipse>
  <circle cx="-1.5" cy="-1.5" r="1.25" fill="#fff"></circle><circle cx="1.5" cy="-1.5" r="1.25" fill="#fff"></circle>
  <circle cx="-1.4" cy="-1.7" r="0.6" fill=${v_}></circle><circle cx="1.6" cy="-1.7" r="0.6" fill=${v_}></circle>
  <path d="M-1.4 1.4 Q0 2.6 1.4 1.4" stroke="#8f1420" stroke-width="0.6" fill="none" stroke-linecap="round"></path>`,u1=e=>C`${[`#ff4f7b`,`#ffd83d`,`#3fa9f5`,`#ff9f1c`].map((t,n)=>C`<g transform=${`rotate(${n*90})`}><path d=${`M0 0 L${e*.45} 5 L${e} ${sg} Z`} fill=${t} opacity="0.45"></path>
      <line x2=${e} stroke=${t} stroke-width=${sg*2} stroke-linecap="round"></line></g>`)}<circle r="2.6" fill="#fff"></circle><circle r="1.2" fill="#ff4f7b"></circle>`;function d1(e,t){let n=y_[t],r=S_(e.cerca),i=`mg-listras-${t}`;return C`
    <defs>
      <pattern id=${i} width="100" height="16" patternUnits="userSpaceOnUse">
        <rect width="100" height="16" fill=${n.grama}></rect><rect width="100" height="8" fill=${n.listra}></rect>
      </pattern>
      <clipPath id="mg-gramado"><path d=${r}></path></clipPath>
    </defs>
    <rect width=${100} height=${150} fill=${n.fora}></rect>
    ${E_(e,t)}
    <path d=${r} transform="translate(0 2.4)" fill=${n.sombra} stroke=${n.sombra} stroke-width=${og*2}
      stroke-linejoin="round"></path>
    <path d=${r} fill=${`url(#${i})`}></path>
    <g clip-path="url(#mg-gramado)">
      ${(e.ladeiras??[]).map(i1)}${(e.areia??[]).map(n1)}${(e.agua??[]).map(r1)}
    </g>
    <circle cx=${e.saida[0]} cy=${e.saida[1]} r="4.4" fill="#fff" opacity="0.45"></circle>
    ${(e.tocas??[]).map(({entra:e,sai:t})=>C`<g transform=${`translate(${e[0]} ${e[1]})`}>${o1}</g>
        <g transform=${`translate(${t[0]} ${t[1]})`}>${s1}</g>`)}
    ${(e.blocos??[]).map(e=>{let t=S_(e);return C`<path d=${t} transform="translate(0 2)" fill="#00000033" stroke="#00000033" stroke-width=${og*2}
          stroke-linejoin="round"></path>
        <path d=${t} fill=${n.brilho} stroke=${n.cerca} stroke-width=${og*2} stroke-linejoin="round"></path>`})}
    ${(e.canteiros??[]).map(e=>C`<circle cx=${e.x} cy=${e.y+2} r=${e.r} fill="#00000033"></circle>
        <g transform=${`translate(${e.x} ${e.y})`}>${a1(t,e.r)}</g>`)}
    <path d=${r} fill="none" stroke=${n.cerca} stroke-width=${og*2} stroke-linejoin="round"></path>
    <path d=${r} fill="none" stroke=${n.brilho} stroke-width="0.9" stroke-linejoin="round" transform="translate(0 -0.5)"></path>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${ag+.7} fill="#ffffffaa"></circle>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${ag} fill="#1d1430"></circle>`}var f1=C`<path d="M0 0 V-17" stroke="#fff" stroke-width="1.1" stroke-linecap="round"></path>
  <path class="mg__pano" d="M0.4 -17 Q4 -18.6 6.5 -16.4 T12 -15.4 L11.4 -9.6 Q8.4 -9.2 6 -10.6 T0.4 -10.4 Z" fill="#f5333f"></path>`,p1=C`<ellipse cx="0.6" cy="1.3" rx="2.3" ry="1.9" fill="#00000040"></ellipse>
  <circle r="2.2" fill="#fff"></circle><circle r="2" fill="none" stroke="#b9c6e6" stroke-width="0.4"></circle>
  <g fill="#c5d0ea"><circle cx="0.5" cy="0.6" r="0.28"></circle><circle cx="-0.6" cy="0.9" r="0.28"></circle>
  <circle cx="1.1" cy="-0.4" r="0.28"></circle><circle cx="-0.2" cy="-0.3" r="0.28"></circle></g>
  <circle cx="-0.8" cy="-0.9" r="0.55" fill="#fff"></circle>`,m1=e=>{let t=-5-e*13;return C`<rect x=${t-2.6} y="-5" width="3" height="10" rx="1.2" fill="#2d3a66"></rect>
    <rect x=${t-.6} y="-5" width="1" height="10" rx="0.5" fill="#dfe8ff"></rect>
    <path d=${`M${t-1.6} -4 L${t-9} -19`} stroke="#ff9f1c" stroke-width="1.7" stroke-linecap="round"></path>`},h1=[{nome:`copas`,forma:C`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:C`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:C`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:C`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],g1=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],_1={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},v1=e=>{let t=g1[e%13]??``;return`${_1[t]??t} de ${h1[Math.floor(e/13)]?.nome}`},y1=e=>S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${h1[e]?.forma}</svg>`,b1=C`<path d="M0 0 Q-2 -8 2 -15" stroke="#8a5a2c" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M2 -15 Q-7 -20 -11 -13 M2 -15 Q-3 -24 -9 -22 M2 -15 Q8 -24 13 -19 M2 -15 Q11 -17 13 -10" stroke="#1f8f43"
    stroke-width="3.4" fill="none" stroke-linecap="round"></path>
  <circle cx="1" cy="-13" r="1.7" fill="#7a3e12"></circle><circle cx="4.4" cy="-13.6" r="1.7" fill="#7a3e12"></circle>`,x1=C`<rect x="-6" y="-9" width="12" height="9" rx="1" fill="#fff6e0"></rect>
  <path d="M-8.5 -8.5 L0 -16.5 L8.5 -8.5 Z" fill="#e5423a" stroke="#e5423a" stroke-width="1.6" stroke-linejoin="round"></path>
  <rect x="-1.8" y="-6" width="3.8" height="6" rx="0.8" fill="#2b66d9"></rect>`,S1=C`<path d="M-4.4 0 L-3 -13 H3 L4.4 0 Z" fill="#fff"></path>
  <path d="M-3.9 -4.5 L-3.4 -9 H3.4 L3.9 -4.5 Z" fill="#e5423a"></path>
  <rect x="-3.6" y="-16.5" width="7.2" height="4" rx="1" fill="#ffd83d"></rect>
  <path d="M-4.4 -16 L0 -20 L4.4 -16 Z" fill="#e5423a"></path>`,C1=[b1,x1,C`<path d="M0 0 V-13" stroke="#fff" stroke-width="2" stroke-linecap="round"></path>
  <path d="M-10 -9 A10 9 0 0 1 10 -9 Z" fill="#ff5d8f"></path>
  <path d="M-4 -9 A5 9 0 0 1 4 -9 Z" fill="#fff"></path>`,S1],w1=e=>C1[e*7%C1.length],T1=C`<circle r="19.4" fill="#fff" opacity="0.38"></circle>
  <circle cy="2" r="17" fill="#d99f3f"></circle><circle r="17" fill="#ffdf94"></circle>
  <path class="pn__grama" d="M-13 -2 Q-14 -13 -2 -13.4 Q12 -14 13.4 -2 Q14 11 2 13.4 Q-12 13 -13 -2 Z"></path>`,E1=(e,t)=>C`<g transform=${`translate(0 ${t})`}>
    <path d=${`M0 1.6 H${e}`} stroke="#6b3410" stroke-width="7.4"></path>
    <path d=${`M0 0 H${e}`} stroke="#f0a850" stroke-width="6.4"></path>
    <path d=${`M2 0 H${e}`} stroke="#b8702a" stroke-width="6.4" stroke-dasharray="1.1 4.2"></path>
    <path d=${`M0 -3.2 H${e}`} stroke="#ffd08a" stroke-width="1.2"></path>
  </g>`,e0=(e,t)=>e===1?E1(t,0):C`${E1(t,-5)}${E1(t,5)}`,t0=C`<path d="M-6 0 Q0 -5 6 0 Q0 5 -6 0 Z M-5 0 L-10 -3.4 V3.4 Z" fill="#ff9f1c"></path>
  <circle cx="3" cy="-0.8" r="0.9" fill="#231a33"></circle>`,n0=`#231a33`,r0=C`<circle cx="-4.6" cy="-6" r="3.4" fill="#fff"></circle><circle cx="4.6" cy="-6" r="3.4" fill="#fff"></circle>
  <circle cx="-4" cy="-5.6" r="1.8" fill=${n0}></circle><circle cx="4" cy="-5.6" r="1.8" fill=${n0}></circle>
  <circle cx="-3.4" cy="-6.2" r="0.6" fill="#fff"></circle><circle cx="4.6" cy="-6.2" r="0.6" fill="#fff"></circle>`,i0=C`<circle r="16" fill="#a81218"></circle><circle r="16" cy="-1" fill="#f23b3b"></circle>
  <path d="M-14.6 -6.5 A16 16 0 0 1 14.6 -6.5 Q0 2.5 -14.6 -6.5 Z" fill=${n0}></path>
  <path d="M0 -2 V14.6" stroke="#a81218" stroke-width="1.8"></path>
  <circle cx="-7.6" cy="3" r="3" fill=${n0}></circle><circle cx="7.6" cy="3" r="3" fill=${n0}></circle>
  <circle cx="-5" cy="10" r="2.2" fill=${n0}></circle><circle cx="5" cy="10" r="2.2" fill=${n0}></circle>
  ${r0}`,a0=C`<circle r="16" fill="#c77f00"></circle><circle r="16" cy="-1" fill="#ffc81f"></circle>
  <path d="M-15.2 3.4 H15.2 L14.2 7.6 H-14.2 Z M-11.6 11 H11.6 L7.6 14 H-7.6 Z" fill=${n0}></path>
  <ellipse cx="-9" cy="-12" rx="6.4" ry="3.8" fill="#e4f6ff" transform="rotate(32 -9 -12)"></ellipse>
  <ellipse cx="9" cy="-12" rx="6.4" ry="3.8" fill="#e4f6ff" transform="rotate(-32 9 -12)"></ellipse>
  ${r0}
  <path d="M-2.6 -1.2 Q0 1.4 2.6 -1.2" stroke=${n0} stroke-width="1.5" fill="none" stroke-linecap="round"></path>`,o0=e=>e>0?i0:a0,s0={calma:[`Calma`,44,.4],normal:[`Normal`,56,.7],ligeira:[`Ligeira`,68,1]},c0=10,l0=5,u0=4,d0=u0/1e3,f0=.6,p0=4e3,m0=330,h0=96,g0=.45,_0=280,v0=84,y0=112,b0=110,x0=90,S0=4.5,C0=2.5,w0=3.4,T0=8.5,E0=1500,ev=50,tv=70,nv={chamine:{largura:8,altura:9},antena:{largura:2.4,altura:14},pombo:{largura:6,altura:5.5}},rv=(e,t=e.x)=>s0[e.ritmo][1]*(1+f0*(1-Math.exp(-t/p0))),iv=e=>e.vidas<=0,av=e=>Math.floor(e.x/c0),ov=e=>av(e)+(e.peixes+e.dourados*4)*l0,sv=(e,t,n)=>e+(t-e)*n();function cv(e,t){let n=e.telhados.at(-1),r=rv(e,n.fim),i=s0[e.ritmo][2]*(1-Math.exp(-n.fim/p0)),a=r*sv(.2,.32+.2*i,t),o=n.fim+a,s=Math.min(106,Math.max(74,n.y+sv(-13,15,t))),c=M(2+Math.round(i*2),t),l=[],u=o+r*sv(.75,1.1,t);for(let e=0;e<c;e+=1){let e=t(),n=e<.28?`pombo`:e<.28+.3*i?`antena`:`chamine`;l.push({tipo:n,x:u,usada:!1}),u+=r*sv(1.05,1.5,t)}let d=Math.max(o+r*1.3,u-r*sv(.3,.6,t));e.feitos+=1,e.telhados.push({numero:e.feitos,x:o,fim:d,y:s,coisas:l});let f=(t,n,r=!1)=>{e.noCeu.push({numero:e.feitos*100+e.noCeu.length,x:t,y:n,dourado:r})},p=Math.max(9.5,r*.14),m=(e,t,n,r)=>{for(let i=0;i<r;i+=1){let a=i-(r-1)/2;f(e+a*p,t-n+a*a*(22/(r*r))*2)}};t()<.65&&m((n.fim+o)/2,Math.min(n.y,s),21,5);for(let e of l){let n=nv[e.tipo].altura;e.tipo===`pombo`?t()<.6&&f(e.x+r*.3,s-38,!0):t()<.6&&m(e.x,s,n+13,3)}if(l.length===0){let e=3+M(3,t);for(let t=0;t<e;t+=1)f(o+r*.4+t*p,s-5);t()<.3&&f(o+r*.75,s-44,!0)}}function lv(e,t){for(;e.telhados.at(-1).fim<e.x+220;)cv(e,t);for(;e.telhados[0].fim<e.x-110;)e.telhados.shift();(e.noCeu[0]?.x??e.x)<e.x-110&&(e.noCeu=e.noCeu.filter(t=>t.x>e.x-26))}function uv(e){e.segura=null}function dv(e,t){e.vy=-t,e.chao=!1,e.noAr=x0,e.pedido=0}function fv(e){let t=e.telhados.find(t=>e.x+C0>t.x&&e.x-C0<t.fim);if(t===void 0)return null;let n=t.coisas.find(t=>t.tipo===`chamine`&&Math.abs(t.x-e.x)<nv.chamine.largura/2+C0-1),r=t.y-nv.chamine.altura;return n!==void 0&&e.y<=r+2.5?r:t.y}function pv(e,t){return--e.vidas,e.susto=E0,t===`queda`&&!iv(e)&&(e.balao=!0,e.vy=-95,e.gira=null),iv(e)?[t,`fim`]:[t]}function mv(e){let t=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);e.vy=e.vy>0||e.y<=51&&function(e){let t=rv(e),n=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);return n!==void 0&&e.x+t*((n.y-e.y)/tv+.35)<n.fim}(e)?tv:e.y>ev?-95:0,e.y+=e.vy*d0,t===void 0||e.vy<=0||e.y<t.y||(e.y=t.y,e.vy=0,e.balao=!1,e.chao=!0,e.cambalhota=!0,e.susto=E0)}function hv(e){let t=[];if(e.pedido>0){if(e.pedido-=u0,e.chao||e.noAr<x0)dv(e,h0),e.cambalhota=!0,t.push(`pulo`);else if(e.cambalhota&&e.pedido>=106){let n=fv(e);(n===null||e.vy<0||n-e.y>7)&&(dv(e,v0),e.cambalhota=!1,e.gira=0,t.push(`cambalhota`))}}let n=e.segura!==null&&e.segura<_0&&e.vy<0,r=e.y;e.vy+=m0*(n?g0:1)*d0,e.y+=e.vy*d0;let i=fv(e);return i!==null&&e.vy>=0&&e.y>=i&&r<=i+S0?(e.y=i,e.vy=0,e.chao=!0,e.noAr=0,e.gira=null,t):(e.chao=!1,e.noAr+=u0,e.y>(i??130)+S0&&t.push(...pv(e,`queda`)),t)}function gv(e){let t=[];for(let n of e.telhados){if(n.x>e.x+110)break;for(let r of n.coisas){let{largura:i,altura:a}=nv[r.tipo];if(r.usada||Math.abs(r.x-e.x)>i/2+w0)continue;let o=n.y-a;if(!(e.y<=o+.01||e.y-T0>n.y)){if(r.tipo===`pombo`){if(r.usada=!0,e.vy<=0)continue;dv(e,y0),e.cambalhota=!0,t.push(`pombo`)}else e.susto<=0&&e.y>o+2.5&&(r.usada=!0,t.push(...pv(e,`susto`)))}}}return t}function _v(e){let t=[],n=e.noCeu.filter(t=>Math.abs(t.x-e.x)<6.8&&t.y>e.y-T0-4&&t.y<e.y+3);if(n.length===0)return t;e.noCeu=e.noCeu.filter(e=>!n.includes(e));for(let r of n)e.peixes+=1,r.dourado&&(e.dourados+=1),t.push(r.dourado?`dourado`:`peixe`),e.peixes%50==0&&e.vidas<7&&(e.vidas+=1,t.push(`vida`));return t}function vv(e,t,n){let r=[];for(e.sobra+=t;e.sobra>=u0&&!iv(e);)e.sobra-=u0,e.x+=rv(e)*d0,e.segura!==null&&(e.segura+=u0),e.gira!==null&&(e.gira+=u0),e.susto>0&&(e.susto-=u0),e.balao?mv(e):(r.push(...hv(e)),!e.balao&&!iv(e)&&r.push(...gv(e))),iv(e)||r.push(..._v(e)),lv(e,n);return r}var yv=`#231a33`,bv=C`<g fill="#fff">${[[9,18,.7],[24,34,.5],[38,12,.6],[52,26,.8],[66,9,.5],[74,38,.6],[97,44,.7],[104,14,.5],[14,52,.5],[46,48,.5]].map(([e,t,n])=>C`<circle cx=${e} cy=${t} r=${n}></circle>`)}</g>`,xv=(e,t,n,r)=>C`<path transform=${`translate(${e} ${t}) scale(${n})`} fill=${r}
    d="M-12 4 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>`,Sv=[{cores:[`#ff6f61`,`#ffa45e`,`#ffe3a1`],astro:C`<circle cx="80" cy="50" r="15" fill="#ffd34d" opacity="0.4"></circle><circle cx="80" cy="50" r="11" fill="#fff0a8"></circle>
      ${xv(28,32,1,`#ffd0b0`)}${xv(92,26,.7,`#ffc09c`)}`},{cores:[`#4d389f`,`#c4569f`,`#ffac84`],astro:C`${xv(30,40,1.1,`#e08bbd`)}${xv(86,30,.8,`#a85fb8`)}<g opacity="0.6">${bv}</g>`},{cores:[`#10174a`,`#2a3288`,`#6553b0`],astro:C`${bv}<circle cx="82" cy="28" r="10" fill="#fff6d0"></circle><circle cx="79" cy="25" r="2" fill="#e9dcae"></circle>
      <circle cx="85" cy="31" r="1.5" fill="#e9dcae"></circle>${xv(30,40,1,`#3f4aa3`)}`},{cores:[`#59a8f5`,`#a9d8ff`,`#fff0c9`],astro:C`${xv(26,30,1.1,`#ffffff`)}${xv(84,44,.9,`#ffffff`)}${xv(66,18,.6,`#eaf7ff`)}`}],Cv=3200,wv=.35,Tv=C`<defs>${Sv.map(({cores:e},t)=>C`<linearGradient id=${`gt-ceu-${t}`} x2="0" y2="1">
    ${e.map((e,t)=>C`<stop offset=${t/2} stop-color=${e}></stop>`)}</linearGradient>`)}</defs>`,Ev=Sv.map(({astro:e},t)=>C`<rect width=${110} height=${130} fill=${`url(#gt-ceu-${t})`}></rect>${e}`),ey=180,ty=(e,t)=>{let n=ey/e.length;return`M0 130${e.map((e,r)=>{let[i,a]=[r*n,t-e];return r%3==1?`L${i} ${a}L${i+n/2} ${a-7}L${i+n} ${a}`:`L${i} ${a}H${i+n}`}).join(``)}V130Z`},ny=ty([14,26,18,34,22,12,30,20,38,16,24,28],84),ry=ty([10,22,30,14,26,18,8,28,20],100),iy=(e,t)=>C`${[0,ey].map(n=>C`<path d=${e} transform=${`translate(${n} 0)`} fill=${t}></path>`)}`,ay=[{anda:.1,volta:ey,desenho:iy(ny,`#2c1c5c38`)},{anda:.26,volta:ey,desenho:iy(ry,`#2c1c5c52`)}],oy=[{telha:`#e8463c`,funda:`#a92a2c`,parede:`#ffdca8`,sombra:`#eebf83`},{telha:`#3f7be0`,funda:`#2653a6`,parede:`#fff0d2`,sombra:`#ecd3a4`},{telha:`#26a56c`,funda:`#157348`,parede:`#ffd0dc`,sombra:`#efafc0`},{telha:`#8f57e3`,funda:`#6234ad`,parede:`#d3ecff`,sombra:`#aacfee`}],sy=(e,t,n)=>C`<g transform=${`translate(${e} ${t})`}><rect x="-4" y="-5" width="8" height="10" rx="1.4" fill="#fff"></rect>
    <rect x="-3" y="-4" width="6" height="8" rx="0.7" fill="#ffc93c"></rect><path d="M0 -4 V4 M-3 0 H3" stroke="#fff" stroke-width="0.9"></path>
    ${n?C`<rect x="-4.4" y="4.6" width="8.8" height="2.4" rx="0.8" fill="#b5642a"></rect><g fill="#ff5d8f">
            <circle cx="-2.6" cy="4" r="1.3"></circle><circle cx="0" cy="3.6" r="1.3"></circle><circle cx="2.6" cy="4" r="1.3"></circle></g>`:``}</g>`,cy=C`<rect x="-4" y="-9" width="8" height="10" fill="#c4523a"></rect>
  <path d="M-4 -5.6 H4 M-4 -2.4 H4 M-1 -5.6 V-2.4 M1.8 -8 V-5.6 M1.8 -2.4 V0" stroke="#f09a7c" stroke-width="0.6"></path>
  <rect x="-5" y="-9" width="10" height="2.4" rx="0.8" fill="#7d2b20"></rect>`,ly=C`<g stroke-linecap="round"><path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke=${yv} stroke-width="2.6"></path>
  <path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke="#eef1ff" stroke-width="1.3"></path></g>
  <circle cy="-13.2" r="1.5" fill="#ff3d4f"></circle>`,uy=e=>C`<path d="M-4.4 -3.4 L-7 -1.6 L-3.4 -1.2 Z" fill="#8ea6e8"></path>
  <ellipse cx="-0.6" cy="-2.6" rx="4" ry="2.5" fill="#fff"></ellipse><circle cx="2.6" cy="-4.7" r="1.8" fill="#fff"></circle>
  <path d="M4.1 -5 L6 -4.4 L4.1 -3.9 Z" fill="#ff9f1c"></path><circle cx="3" cy="-5" r="0.45" fill=${yv}></circle>
  <path d=${e?`M-2.6 -3.4 L-5 -9 L1.4 -4 Z`:`M-3.6 -3.4 Q-0.6 -5 1.2 -2.4 Q-1.4 -0.6 -3.6 -3.4 Z`} fill="#8ea6e8"></path>
  ${e?``:C`<path d="M-1 -0.4 V0.4 M0.8 -0.4 V0.4" stroke="#ff9f1c" stroke-width="0.7"></path>`}`;function dy(e){let t=oy[e.numero%oy.length],n=e.fim-e.x,r=Math.max(3,Math.round((n+2)/5)),i=(n+2)/r,a=Math.floor((n-4)/17),o=(n-a*17)/2+8.5;return C`<rect y=${e.y+3} width=${n} height=${130-e.y} fill=${t.parede}></rect>
    <rect y=${e.y+5} width=${n} height="4.5" fill=${t.sombra}></rect>
    ${Array.from({length:a},(t,n)=>[18,36].map((t,r)=>sy(o+n*17,e.y+t,(n+r+e.numero)%3==0)))}
    <rect x="-1" y=${e.y} width=${n+2} height="5" fill=${t.telha}></rect>
    ${Array.from({length:r},(n,r)=>C`<path d=${`M${-1+r*i} ${e.y+4.6} a${i/2} 2.8 0 0 0 ${i} 0 Z`} fill=${r%2==0?t.telha:t.funda}></path>`)}
    <rect x="-1.6" y=${e.y-.6} width=${n+3.2} height="2.2" rx="1.1" fill=${t.funda}></rect>
    ${e.coisas.filter(e=>e.tipo!==`pombo`).map(t=>C`<g transform=${`translate(${t.x-e.x} ${e.y})`}>${t.tipo===`antena`?ly:cy}</g>`)}`}var fy=uy(!1),py=uy(!0),my=(e,t,n)=>C`<path d="M-2.4 0 L-5 -2.2 V2.2 Z" fill=${n}></path><ellipse rx="3.6" ry="2" fill=${e}></ellipse>
    <path d="M-3.2 0.7 Q0 2.6 3.2 0.7 Q0 1.4 -3.2 0.7 Z" fill=${t}></path>
    <circle cx="2" cy="-0.5" r="0.7" fill="#fff"></circle><circle cx="2.15" cy="-0.5" r="0.38" fill=${yv}></circle>
    <path d="M0.4 -1.3 Q-0.3 0 0.4 1.3" stroke="#ffffffb0" stroke-width="0.45" fill="none"></path>`,hy=my(`#1f9fe8`,`#c9f0ff`,`#1277bd`),gy=C`<g transform="scale(1.45)">${my(`#ffd02e`,`#fff6c2`,`#f09a00`)}</g>`,_y=`#ff9a1f`,vy=`#d86a08`,yy=(e,t)=>(t?[[-4.6,-3,-8,-1.6],[-3.4,-3,-6.4,-.4],[3,-3,6.8,-1.8],[2,-3,5.4,-.4]]:[[-4.6,0],[-3.2,Math.PI],[2.8,Math.PI*.6],[1.6,Math.PI*1.6]].map(([t,n])=>{let r=e+n;return[t,-3,t+Math.cos(r)*2.6,-Math.max(0,Math.sin(r))*1.8]})).map(([e,t,n,r])=>`M${e} ${t}L${n?.toFixed(2)} ${r?.toFixed(2)}`).join(``),by=`M-6 -5.4 Q-10.5 -5.5 -10 -10.5`,xy=C`<path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"
    fill=${_y}></path><path d="M3.3 -12 V-13.8 L4.8 -12.6 Z M9.2 -12 V-13.8 L7.8 -12.6 Z" fill="#ffd1dc"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7" fill=${_y}></ellipse>
  <path d="M5.6 -13 V-11.6 M7 -13 V-11.6" stroke=${vy} stroke-width="0.7" stroke-linecap="round"></path>
  <ellipse cx="7.4" cy="-7.8" rx="2.3" ry="1.6" fill="#fff1dc"></ellipse>
  <circle cx="5.4" cy="-9.8" r="0.8" fill=${yv}></circle><circle cx="8.8" cy="-9.8" r="0.8" fill=${yv}></circle>
  <circle cx="5.7" cy="-10.1" r="0.28" fill="#fff"></circle><circle cx="9.1" cy="-10.1" r="0.28" fill="#fff"></circle>
  <path d="M6.9 -8.8 H8.1 L7.5 -8 Z" fill="#e8476f"></path>`,Sy=C`<g fill="#fff" stroke="#fff" stroke-width="1.8" stroke-linejoin="round">
  <path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7"></ellipse><ellipse cx="-1" cy="-5" rx="6" ry="3.2"></ellipse></g>`,Cy=C`<ellipse cx="-1" cy="-5" rx="6" ry="3.2" fill=${_y}></ellipse>
  <path d="M-3.6 -7.8 V-5.4 M-1.4 -8.1 V-5.8 M0.8 -7.9 V-5.6" stroke=${vy} stroke-width="0.9" stroke-linecap="round"></path>`;function wy(e,t){let n=yy(e,t);return C`<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3.4"><path d=${by}></path><path d=${n}></path></g>
    ${Sy}
    <g fill="none" stroke-linecap="round"><path d=${by} stroke=${vy} stroke-width="1.9"></path>
    <path d=${n} stroke="#e8820f" stroke-width="1.8"></path></g>${Cy}${xy}`}var Ty=C`<path d="M0 -9 Q2 -14 0 -18" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M-1.4 -16.6 H1.4 L0 -19 Z" fill="#b3201f"></path><ellipse cy="-26.5" rx="7.4" ry="8.6" fill="#f5333f"></ellipse>
  <ellipse cx="-2.8" cy="-29.4" rx="1.7" ry="2.7" fill="#fff" opacity="0.7" transform="rotate(20 -2.8 -29.4)"></ellipse>`,Ey=`M0 2.6 C-4.4 -0.4 -3 -3.4 -1.1 -3.1 C-0.4 -3 0 -2.4 0 -2 C0 -2.4 0.4 -3 1.1 -3.1 C3 -3.4 4.4 -0.4 0 2.6 Z`,e2=`M0 -4 L0.9 -0.9 L4 0 L0.9 0.9 L0 4 L-0.9 0.9 L-4 0 L-0.9 -0.9 Z`,t2=(e,t,n)=>C`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>C`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,n2=t2(`#9a6240`,`#c98f66`,`#ff8f9c`),r2=C`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,i2=C`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,a2={toupeira:n2,dourada:t2(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:r2},o2=e=>S`<svg viewBox="-32 -32 64 64" aria-hidden="true">${a2[e]}</svg>`,s2=(e=!1)=>C`<circle class="vl__halo" r="18" fill="#fff6b8" opacity="0.55"></circle>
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
          fill="none" stroke-linecap="round"></path>`:C`<path d="M-2 -1.6 Q0 0.4 2 -1.6" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"></path>`}`,c2=e=>C`<ellipse cy="14" rx="16" ry="4" fill="#0c1736" opacity="0.5"></ellipse>
    <path class="vl__folhas" d="M-14 13 A8 8 0 0 1 -16 -1 A9 9 0 0 1 -8 -13 A10 10 0 0 1 9 -13 A9 9 0 0 1 16 0
      A8 8 0 0 1 14 13 Q0 17 -14 13 Z"></path>
    <path d="M-11 -4 A7 7 0 0 1 -5 -10 M3 -12 A7 7 0 0 1 9 -8" stroke="#fff" stroke-width="2" opacity="0.4" fill="none"
      stroke-linecap="round"></path>
    ${e<0?C`<circle cx="-6" cy="3" r="2.8" fill="#ff5d8f"></circle><circle cx="5" cy="-2" r="2.8" fill="#ff5d8f"></circle>
            <circle cx="4" cy="8" r="2.8" fill="#ff5d8f"></circle>`:C`<circle class="vl__placa" cy="1" r="9.4"></circle><text class="vl__numero" y="6.4">${e}</text>`}`,l2=C`<path class="vl__xis" d="M-5 -5 L5 5 M5 -5 L-5 5"></path>`,u2=`#231a33`,P=(e,t,n,r,i=0)=>C`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,d2=(e,t,n,r)=>C`${[e-n,e+n].map(e=>C`<circle cx=${e} cy=${t} r=${r} fill=${u2}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,f2=(e,t,n,r,i)=>C`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,F=(e,t,n,r,i,a)=>C`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${f2(e+n/2,t+n/2,n*.7,i,a)}`,p2=C`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,m2=(e,t,n,r=0)=>C`<g fill="#ffd83d" stroke="#ffd83d">${P(e,t,n,p2,r)}</g>`,h2=C`${[0,60,120,180,240,300].map(e=>C`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,g2=C`<rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${u2}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>`,_2=C`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${F(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${F(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${F(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${F(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${F(48,39,20,`#ff6f61`,`#fff`,`9`)}${F(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${F(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${F(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${F(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  ${P(94,62,1,g2,26)}`,v2=C`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${P(97,16,.22,p2,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${P(97,16,.1,p2,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${d2(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,y2=(e,t,n,r,i=0)=>P(t,n,r/50,um[e]?.forma??C``,i),b2=C`${y2(5,24,70,15,10)}${y2(4,93,63,22,12)}${y2(9,57,55,33,-10)}
  ${y2(2,94,27,12,20)}${y2(1,25,41,9)}${y2(0,76,84,8)}`,x2=C`<g transform="rotate(-7 60 50)">
    ${F(6,16,25,`#fff`,`#3d2c00`,`S`)}${F(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${F(62,16,25,`#fff`,`#3d2c00`,`L`)}${F(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${F(6,44,25,`#fff`,`#b98b00`,`R`)}${F(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${F(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${f2(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,S2=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?C`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:C`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,C2=C`${S2(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${S2(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${S2(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,w2=C`${P(20,78,.7,cd)}${P(95,25,.75,sd(!0),6)}
  ${P(87,64,1.45,sd(!1))}${P(45,58,1.75,ld,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,T2=(e,t,n,r,i=0)=>P(t,n,r,_d[e]?.forma??C``,i),E2=C`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${T2(4,34,56,.4,-8)}${T2(5,86,57,.4,8)}${T2(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>C`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,e4=(e,t,n,r)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,t4=C`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,n4=C`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>C`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,r4=C`${e4(28,56,-10,t4)}${e4(92,56,10,n4)}
  ${e4(60,44,0,P(0,0,.38,h2))}`,i4=C`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${d2(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${u2} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,a4=C`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${d2(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${u2}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${u2} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,o4=C`<path d="M-26 -8 L-25 -33 L-9 -24 H9 L25 -33 L26 -8 Z" fill="#7a5aa8"></path>
  <ellipse cy="1" rx="28" ry="27" fill="#9b7bd0"></ellipse>
  <path d="M-14 12 Q0 34 14 12 Q0 5 -14 12 Z" fill="#e9defb"></path>
  <circle cx="-11.5" cy="-6" r="12" fill="#fff"></circle><circle cx="11.5" cy="-6" r="12" fill="#fff"></circle>
  <circle cx="-11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>
  <circle cx="11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>${d2(0,-6,10,5.4)}
  <path d="M-4.5 1 H4.5 L0 10 Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="2" stroke-linejoin="round"></path>`,s4=C`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${u2} stroke-width="3.5" stroke-linecap="round"></path>`,c4=C`${P(90,62,.95,a4,7)}${P(40,58,1.12,i4,-5)}
  ${P(93,19,.62,s4,16)}`,l4=(e,t,n,r,i=`#fff`)=>C`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,u4=(e,t,n)=>C`${f2(-13,-20,14,t,n)}<g fill=${t}>${P(-13,-5,.28,h1[e]?.forma??C``)}</g>`,d4=C`${l4(34,56,-20,u4(3,u2,`J`))}
  ${l4(54,49,-5,u4(0,`#e02f3a`,`Q`))}
  ${l4(80,53,13,C`${f2(-12,-20,15,u2,`A`)}
      <g fill=${u2}>${P(-15,-15,.34,h1[1].forma)}</g>`)}`,f4=(e,t,n,r,i,a)=>C`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,p4=C`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,m4=C`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${f4(38,36,.8,`#3b3350`,`#1d172c`,C``)}${f4(79,60,1.05,`#fffaf0`,`#d9bf8f`,p4)}`,h4=C`${l4(30,54,-14,C`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${P(0,0,.24,p2)}</g>`,`#7447d6`)}${l4(90,54,14,P(0,0,.42,h2))}${l4(60,47,0,P(0,0,.42,h2))}
  ${m2(60,8,.1)}${m2(106,12,.08,20)}${m2(14,14,.08,-14)}`,g4=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,_4=C`<g fill="none" stroke-linecap="round">
    <path d=${g4} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${g4} stroke="#22a355" stroke-width="18"></path>
    <path d=${g4} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${u2}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${u2}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,v4=C`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${P(60,45,1.02,n2)}${P(60,80,1.05,i2)}`,y4=C`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:C`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,b4=C`${P(97,26,.34,tm,20)}
  ${m2(18,22,.13,-14)}${m2(108,60,.09,12)}
  ${P(54,37,.66,em(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`,x4=(e,t,n)=>P(t,n,.26,bh[e]??C``),S4=C`<rect x="8" y="8" width="84" height="84" rx="8" fill="#7a3115"></rect>
  <rect x="64" y="12" width="25" height="51" rx="4" fill="#ffe9d6"></rect>
  ${x4(0,24,24)}${x4(1,50,24)}${x4(3,24,50)}${x4(4,50,50)}
  ${x4(2,24,76)}${x4(0,50,76)}${x4(1,76,76)}
  <g transform="translate(97 37) rotate(14)">
    <rect x="-14" y="-24" width="30" height="55" rx="6" fill="#000" opacity="0.22"></rect>
    ${P(0,-13.5,.28,bh[5]??C``)}${P(0,13.5,.28,bh[5]??C``)}
  </g>`,C4=C`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.75">
    <path d="M6 58 q5 -5 10 0 t10 0"></path><path d="M84 88 q5 -5 10 0 t10 0"></path>
    <path d="M52 12 q5 -5 10 0 t10 0"></path>
  </g>
  ${P(31,24,.72,rl(1,2),-14)}${P(98,34,.62,rl(3,3),-78)}
  ${P(22,84,.95,al)}${P(58,60,1.18,nl,-14)}`,w4=(e,t,n,r,i)=>C`<g transform=${`translate(${e} ${t}) rotate(${n}) scale(0.78)`}>
    <rect x="-46" y="-24" width="102" height="48" rx="9" fill="#1b2a86" opacity="0.55"></rect>${md([r,i])}
  </g>`,T4=C`${w4(28,54,78,5,3)}${w4(92,54,102,4,2)}${w4(60,48,90,6,6)}`,E4=(e,t,n,r=.21)=>P(t,n,r,sl[e]??C``),e3=C`${E4(0,18,14)}${E4(1,39,14)}${E4(1,81,14)}${E4(3,102,14)}
  ${E4(2,28.5,32)}${E4(4,91.5,32)}${E4(0,13,48,.12)}${E4(3,107,52,.12)}
  <path d="M60 31 V8" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 8"></path>
  ${P(60,68,.72,cl)}${E4(1,60,42,.2)}`,t3=C`<g transform="rotate(-6 56 50)">
    <rect x="17" y="13" width="78" height="78" rx="12" fill="#5e1259"></rect>
    <rect x="17" y="9" width="78" height="78" rx="12" fill="#fff"></rect>
    ${(gd.find(e=>e.nome===`um pato`)?.linhas??[]).flatMap((e,t)=>[...e].map((e,n)=>{let r=n+t>9,i=e===`.`?`#f1e3f3`:r?`#9c2a8f`:hd[e];return C`<rect x=${22+n*8.6} y=${14+t*8.6} width="7.8" height="7.8" rx="1.8" fill=${i}></rect>`}))}
  </g>
  ${P(98,60,.95,g2,24)}`,n3=C`<g transform="rotate(-5 60 50)">
    ${F(5,19,26,`#6470ad`,`#fff`,`P`)}${F(33,19,26,`#ffc62b`,`#3d2c00`,`A`)}
    ${F(61,19,26,`#1b8044`,`#fff`,`T`)}${F(89,19,26,`#1b8044`,`#fff`,`O`)}
    ${F(5,48,26,`#1b8044`,`#fff`,`G`)}${F(33,48,26,`#1b8044`,`#fff`,`A`)}
    ${F(61,48,26,`#1b8044`,`#fff`,`T`)}${F(89,48,26,`#1b8044`,`#fff`,`O`)}
  </g>
  ${m2(100,14,.18,14)}${m2(16,88,.12,-10)}`,r3=(e,t,n)=>C`<ellipse cx=${e} cy=${t} rx="16" ry="9.5" fill="#6b3410"></ellipse>
    ${n.map((n,r)=>{let[i,a]=[[-6,-1],[6,-2],[0,3],[-1,-5]][r%4];return P(e+i,t+a,1.05,wh(n))})}`,i3=C`${P(60,36,.86,Sh)}
  <g transform="rotate(-4 60 76)">
    <rect x="4" y="56" width="112" height="42" rx="19" fill="#7a3f14"></rect>
    <rect x="4" y="52" width="112" height="42" rx="19" fill="#d98a42"></rect>
    ${r3(25,64,[0,1])}${r3(60,64,[2,3,4])}${r3(95,64,[5])}
    ${r3(25,83,[3,5,0,1])}${r3(60,83,[1])}${r3(95,83,[4,2,3])}
  </g>`,a3=C`<path d="M2 72 Q30 50 62 56 T118 60 V84 Q60 104 2 86 Z" fill="#2a8a47"></path>
  <path d="M2 66 Q30 44 62 50 T118 54 V78 Q60 98 2 80 Z" fill="#8be05f"></path>
  <path d="M30 62 Q56 56 82 60 M22 76 Q56 68 96 74" stroke="#74cb4a" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <ellipse cx="82" cy="66" rx="13" ry="5.5" fill="#fff" opacity="0.7"></ellipse><ellipse cx="82" cy="66" rx="10.5" ry="4.2" fill="#1d1430"></ellipse>
  <path d="M82 66 V10" stroke="#fff" stroke-width="4" stroke-linecap="round"></path>
  <path d="M84 10 Q96 4 104 12 T118 14 L116 33 Q108 36 101 30 T84 32 Z" fill="#f5333f"></path>
  <path d="M41 74 L60 71" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0.1 7"></path>
  <ellipse cx="29" cy="84" rx="12" ry="4" fill="#1d5a30" opacity="0.5"></ellipse>
  <circle cx="28" cy="73" r="11.5" fill="#fff"></circle><g fill="#c5d0ea"><circle cx="31" cy="75" r="1.5"></circle><circle cx="26" cy="79" r="1.5"></circle>
  <circle cx="34" cy="70" r="1.5"></circle><circle cx="29" cy="69" r="1.5"></circle><circle cx="33" cy="80" r="1.5"></circle></g>
  ${P(14,48,2.1,c1)}`,o3=C`<circle cx="94" cy="24" r="14" fill="#fff3b0"></circle>
  <path d="M2 100 V52 H12 V40 L22 32 L32 40 V58 H46 V46 H60 V62 H78 V50 L88 42 L98 50 V60 H120 V100 H2 Z" fill="#7a3a8a" opacity="0.45"></path>
  <svg x="2" y="70" width="54" height="30" viewBox="0 90 54 30">${dy({numero:0,x:0,fim:50,y:93,coisas:[]})}</svg>
  <svg x="70" y="62" width="50" height="38" viewBox="-2 82 50 38">${dy({numero:1,x:0,fim:60,y:85,coisas:[]})}</svg>
  ${P(54,56,2.5,wy(0,!0),-12)}${P(92,47,1.7,hy,-14)}${P(18,50,1.4,hy,12)}`,s3=(e,t,n,r,i=``)=>P(e,t,n,C`${T1}<g transform=${i===``?`translate(0 5) scale(1.25)`:`translate(10 -6)`}>${w1(r)}</g>
      ${i===``?``:C`<circle r="10" fill="#fff"></circle>${f2(0,0,16,u2,i)}`}`),c3={sudoku:_2,minas:v2,frutas:b2,cacapalavras:x2,tintas:C2,caixas:w2,feira:E2,kobijong:r4,bicharada:c4,paciencia:d4,damas:m4,memoria:h4,cobrinha:_4,toupeiras:v4,blocos:y4,fliperama:b4,ladrilhos:S4,barquinhos:C4,domino:T4,bolhas:e3,escondido:t3,palpite:n3,mancala:i3,minigolfe:a3,telhado:o3,pontes:C`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.7">
    <path d="M8 16 q5 -5 10 0 t10 0"></path><path d="M50 95 q5 -5 10 0 t10 0"></path><path d="M44 50 q4 -4 8 0 t8 0"></path>
  </g>
  <g transform="translate(26 66)">${e0(2,66)}</g>
  <g transform="translate(92 26) rotate(90)">${e0(1,42)}</g>
  <g transform="translate(26 32) rotate(90)">${e0(1,36)}</g>
  ${s3(26,30,1.05,1)}${s3(92,28,1.05,0)}${s3(26,70,1.15,3,`3`)}${s3(92,70,1.15,2,`3`)}`,jardim:C`<g transform="rotate(-5 60 52)">
    <rect x="17" y="10" width="86" height="86" rx="13" fill="#6b3a12"></rect>
    <rect x="17" y="6" width="86" height="86" rx="13" fill="#9a5a24"></rect>
    <rect x="21" y="10" width="78" height="78" rx="9" fill="#7fd055"></rect>
    <path d="M60 10 H90 A9 9 0 0 1 99 19 V49 H60 Z M21 49 H60 V88 H30 A9 9 0 0 1 21 79 Z" fill="#8fdc62"></path>
    <g data-molhada class="jd__casa">${P(40.5,68.5,.97,ch(3))}${P(40.5,29.5,.97,ch(4))}
      ${P(79.5,68.5,.97,ch(9))}${P(79.5,29.5,.97,ch(4))}</g>
    ${P(40.5,68.5,1,lh)}${P(40.5,29.5,1.12,gh(1))}${P(79.5,29.5,1.12,gh(4))}
  </g>
  ${P(104,84,.42,s4,-14)}`,vagalumes:C`<g transform="rotate(-6 60 50)">
    <rect x="17" y="9" width="86" height="86" rx="13" fill="#0c1736"></rect>
    <rect x="17" y="5" width="86" height="86" rx="13" fill="#2f4f96"></rect>
    <rect x="46" y="5" width="28" height="86" fill="#ffd94a"></rect><rect x="17" y="34" width="86" height="28" fill="#ffd94a"></rect>
    <rect x="46" y="34" width="28" height="28" fill="#ffe98f"></rect>
    ${P(31,20,.66,c2(-1))}${P(89,77,.66,c2(-1))}
  </g>
  ${P(61,47,1.55,s2())}${P(100,20,.62,s2(),16)}${m2(16,84,.09,10)}${m2(24,14,.07,-10)}`,quatro:C`<g transform="rotate(-5 58 58)">
    <rect x="14" y="22" width="84" height="74" rx="11" fill="#1748a8"></rect>
    <rect x="14" y="18" width="84" height="74" rx="11" fill="#3f83f5"></rect>
    ${[31,56,81].flatMap((e,t)=>[32,55,78].map((n,r)=>{let i=t+r===2?i0:r>2-t?a0:null;return i===null?C`<circle cx=${e} cy=${n} r="10" fill="#cdf0ff"></circle>`:P(e,n,.64,i)}))}
  </g>
  ${P(101,21,.95,i0,14)}`,bolo:C`<g transform="translate(6 1) scale(0.9)">${P(58,86,1.25,lu)}
  ${[{numero:1,meio:0,de:-23,ate:23},{numero:4,meio:1,de:-18,ate:19},{numero:3,meio:0,de:-14,ate:15}].map((e,t)=>P(58+e.meio,86-(t+1)*15.4,1.4,cu(e)))}
  <g transform="rotate(-6 66 27)">${P(66,29,1.05,C`${cu({numero:5,meio:0,de:-11,ate:11})}${fu(22,1,30)}`)}</g></g>`},l3=e=>S`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${c3[e]}
  </svg>`,u3=S`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${p2}</g>
</svg>`,d3=(e,t)=>C`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,f3=S`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${m2(24,26,.2,-14)}${m2(74,14,.11,10)}
  ${P(113,30,.5,s4,18)}
  ${y2(9,34,78,26,-12)}
  ${P(117,88,.92,i4,8)}
  ${C`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${d3(59,49)}${d3(89,49)}${d3(74,64)}${d3(59,79)}${d3(89,79)}
  </g>`}
  ${y2(4,59,106,12,10)}
</svg>`;function p3(e){return e instanceof DOMException&&e.name===`AbortError`}async function m3(e,t){if(typeof navigator.share==`function`)try{return await navigator.share(t===void 0?{text:e}:{title:t,text:e}),`compartilhado`}catch(e){if(p3(e))return`cancelado`}try{return await navigator.clipboard.writeText(e),`copiado`}catch{return`falhou`}}var h3=`https://jogos.luizcmarin.com.br/`;async function g3(e){let t=await m3(e,T.app.nome);t===`copiado`?yc(T.compartilhar.copiado):t===`falhou`&&yc(T.compartilhar.falhou,`warning`)}var _3=e=>void g3(`${T.compartilhar.app(e)} ${h3}`),v3=(e,t)=>void g3(`${T.compartilhar.jogo(t)} ${h3}#/${e}`),y3=({jogo:e,texto:t})=>void g3(`${T.compartilhar.resultado(t)} ${h3}#/${e}`),b3={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function x3(e,t,n,r){let[i,a]=b3[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var S3={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},C3=e=>S3[e.toLowerCase()]??null,w3=24;function T3(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<w3||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}async function E3(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var e6=800,t6=1e3/60,n6={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,r6))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,r6),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/e6*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/t6,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function r6(){n6.medir()}function i6(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}function a6(e={}){if(document.documentElement.classList.contains(`kk-a11y-movimento`)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:i6()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return n6.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var o6=600,s6=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function I(){a6()}var c6=e=>{a6({origem:e,quantidade:14,duracao:120,velocidade:.6})};function l6(...e){for(let t of e)t!==null&&(c6(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),o6))}function u6(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),o6)}}var d6=class extends pa{constructor(e){if(super(e),this.it=w,e.type!==da.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===w||e==null)return this._t=void 0,this.it=e;if(e===bi)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};d6.directiveName=`unsafeHTML`,d6.resultType=1;var f6=fa(d6),p6=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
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
`}),m6={anotar:`pencil`,apagar:`eraser`,apagarLetra:`backspace`,bandeira:`flag`,desfazer:`arrow-back-up`,dica:`bulb`,enviar:`send`,embaralhar:`arrows-shuffle`,passar:`player-skip-forward`,pausar:`player-pause`,compartilhar:`share`,continuar:`player-play`,recomecar:`refresh`,sacudir:`arrows-horizontal`,subir:`stack-push`,trocar:`switch-horizontal`,voltar:`chevron-left`,xis:`x`};function h6(e){let t=m6[e],n=Object.entries(p6).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?w:S`<span class="jg__icone" aria-hidden="true">${f6(n)}</span>`}var g6=(e,t)=>S`<a class="jg__voltar" href=${e}>${h6(`voltar`)}${t}</a>`;function L(e,t,n=w,r=w){return S`<header class="jg__topo">
    ${g6(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function R(e){return S`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${g6(`#/home`,`Jogos`)}
      <button
        type="button"
        class="jg__voltar jg__partilhar"
        data-acao="compartilhar"
        @click=${()=>v3(e.jogo,e.nome)}
      >
        ${h6(`compartilhar`)}${T.compartilhar.rotulo}
      </button>
      ${l3(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?S`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${h6(`continuar`)}${e.continuar.texto}</a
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
  </main>`}var _6=(e,t,n,r)=>S`<label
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
    ${h6(r.icone??e)}${t}
  </button>`}function B(e,t,n,r,i=null){return S`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
    ${i===null?w:z(`compartilhar`,T.compartilhar.rotulo,()=>y3(i))}
  </section>`}var v6=`jogos_barquinhos_partida`,y6=`jogos_barquinhos_tempos`,b6=()=>O(v6),x6=e=>k(v6,e),S6=4,C6={facil:{barcos:8,minimo:5,maximo:8},medio:{barcos:10,minimo:10,maximo:14},dificil:{barcos:13,minimo:16,maximo:40}},w6=e=>e.onde[0]===S6,T6=(e,t)=>e.deitado?e.trilho*6+t:t*6+e.trilho;function E6(e,t,n){n.fill(0);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<i.tamanho;e+=1)n[T6(i,t[r]+e)]=1}}function eb(e,t,n){let r=t,i=t;for(;r>0&&n[T6(e,r-1)]===0;)--r;for(;i+e.tamanho<6&&n[T6(e,i+e.tamanho)]===0;)i+=1;return[r,i]}function tb(e,t){let n=new Uint8Array(36);return E6(e.barcos,e.onde,n),eb(e.barcos[t],e.onde[t],n)}var nb=e=>{let t=0;for(let n=0;n<e.length;n+=1)t=t*5+e[n];return t};function rb(e,t){let n=e;for(let e=t.length-1;e>=0;--e)t[e]=n%5,n=Math.floor(n/5)}function ib(e){let t=new Uint8Array(e.length),n=new Uint8Array(36),r=e.map((t,n)=>5**(e.length-1-n)),i=e.map(e=>e.deitado?1:6),a=e.map(e=>T6(e,0));return(o,s)=>{rb(o,t),E6(e,t,n);for(let c=0;c<e.length;c+=1){let l=i[c],u=r[c],d=t[c],{tamanho:f}=e[c],p=a[c]+d*l;for(let e=1;e<=d&&n[p-e*l]===0;e+=1)s(o-e*u);let m=p+(f-1)*l;for(let e=1;d+f+e<=6&&n[m+e*l]===0;e+=1)s(o+e*u)}}}function ab(e,t=1/0){let n=ib(e.barcos),r=nb(e.onde),i=new Set([r]),a=[r],o=e=>{i.has(e)||(i.add(e),a.push(e))};for(let e=0;e<a.length;e+=1){if(a.length>t)return null;n(a[e],o)}let s=5**(e.barcos.length-1),c=a.filter(e=>Math.floor(e/s)===S6),l=new Map(c.map(e=>[e,0])),u=0,d=e=>{l.has(e)||(l.set(e,u),c.push(e))};for(let e=0;e<c.length;e+=1){let t=c[e];u=l.get(t)+1,n(t,d)}return l}function ob(e,t){let n=t.get(nb(e.onde));if(n===void 0||n===0)return null;for(let r=0;r<e.barcos.length;r+=1){let[i,a]=tb(e,r);for(let o=i;o<=a;o+=1){let i=e.onde.with(r,o);if(t.get(nb(i))===n-1)return[r,o]}}return null}function sb(e,t){let n=[{deitado:!0,tamanho:2,trilho:2}],r=[M(2,t)],i=new Uint8Array(36);for(let a=0;a<200&&n.length<e;a+=1){E6(n,r,i);let e=t()<.45,a=t()<.35?3:2,o=M(6,t);if(e&&o===2)continue;let s={deitado:e,tamanho:a,trilho:o},c=M(6-a+1,t);Array.from({length:a},(e,t)=>T6(s,c+t)).every(e=>i[e]===0)&&(n.push(s),r.push(c))}return n.length===e?{barcos:n,onde:r}:null}var cb=12e3;function lb(e,t){let{barcos:n,minimo:r,maximo:i}=C6[e];for(;;){let a=sb(n,t),o=a===null?null:ab(a,cb);if(a===null||o===null)continue;let s=0;for(let e of o.values())e<=i&&(s=Math.max(s,e));if(s<r)continue;let c=[...o].flatMap(([e,t])=>t===s?[e]:[]),l=new Uint8Array(n);rb(c[M(c.length,t)],l);let u=[...l];return{nivel:e,barcos:[...a.barcos],inicio:u,onde:[...u],feitas:[],minimo:s,segundos:0,dicas:0}}}function ub(e,[t,n]){if(w6(e)||e.barcos[t]===void 0||e.onde[t]===n)return!1;let[r,i]=tb(e,t);return n<r||n>i?!1:(e.onde[t]=n,e.feitas.push([t,n]),!0)}function db(e){e.onde=[...e.inicio],e.feitas=[]}function fb(e){let t=e.feitas.slice(0,-1);db(e);for(let n of t)ub(e,n)}var pb={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},mb=40,hb=6*mb,gb=hb+28,_b=.15,vb=null,yb=null,bb=null,xb=``,Sb=!1;function Cb(){bb=yb=vb=null,xb=``,Sb=!1}var wb=()=>document.querySelector(`.bq__barco[data-barco="0"]`);function Tb(e,t){for(let e of wb()?.getAnimations()??[])e.cancel();x6(lb(e,Math.random)),Cb(),y(`barquinhos/jogar`),t()}function Eb(e,t){let n=(t+e.tamanho/2)*mb,r=(e.trilho+.5)*mb;return e.deitado?`translate(${n}px, ${r}px)`:`translate(${r}px, ${n}px) rotate(-90deg)`}function e8(e){if(s6())return;let t=e.barcos[0];requestAnimationFrame(()=>{wb()?.animate([{transform:Eb(t,e.onde[0])},{transform:Eb(t,6.5)}],{duration:700,easing:`ease-in`,fill:`forwards`})})}function t8(e,t,n){let r=ub(e,t);return n(),r?(yb=null,xb=``,w6(e)&&(e.dicas===0&&(Sb=fm(y6,e.nivel,e.segundos)),e8(e),I()),x6(e),!0):!1}function n8(e,t,n){t(e),yb=null,xb=``,x6(e),n()}function r8(e,t){let n=t.currentTarget.getBoundingClientRect(),r=gb/n.width/mb;return(e.deitado?t.clientX-n.left:t.clientY-n.top)*r}function i8(e,t){let n=t.target.closest(`[data-barco]`);if(n===null||w6(e)||t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let r=Number(n.dataset.barco),[i,a]=tb(e,r),o=e.onde[r];vb={i:r,origem:r8(e.barcos[r],t)-o,de:i,ate:a,onde:o,andou:!1}}function a8(e,t,n){if(vb===null||!t.isPrimary)return;let r=r8(e.barcos[vb.i],t)-vb.origem;Math.abs(r-e.onde[vb.i])>_b&&(vb.andou=!0),vb.onde=Math.min(Math.max(r,vb.de),vb.ate),n()}function o8(e,t){let n=vb;if(vb=null,n===null)return;let r=n.de===n.ate;!n.andou&&yb?.[0]===n.i?t8(e,yb,t):(r?xb=`Este barco está preso: abra espaço para ele.`:n.andou||(xb=`Arraste o barco para a frente ou para trás.`),t8(e,[n.i,Math.round(n.onde)],t))}function s8(e){let t=b6(),n=j(y6);return R({jogo:`barquinhos`,classe:`bq`,nome:`Barquinhos`,regra:`A marina lotou, e o barco amarelo quer sair para o mar. Arraste os outros para abrir caminho: cada um só anda para a frente e para trás. Toda marina tem saída.`,continuar:t!==null&&!w6(t)&&t.feitas.length>0?{href:`#/barquinhos/jogar`,texto:`Continuar: ${pb[t.nivel]}`}:null,escolhas:Object.keys(C6).map(t=>{let r=n[t];return{id:t,nome:pb[t],detalhe:r===void 0?`${C6[t].barcos} barcos`:A(r),escolher:()=>Tb(t,e)}})})}var c8=[[30,26],[142,14],[205,62],[66,98],[168,118],[22,172],[112,186],[212,206],[60,226]].map(([e,t])=>C`<path class="bq__onda" d=${`M${e} ${t} q5 -5 10 0 t10 0 t10 0`}></path>`),l8=C`<rect class="bq__deque" x=${-14} y=${-14} width=${gb} height=${gb} rx="16"></rect>
  ${Array.from({length:11},(e,t)=>{let n=-14+(t+1)*(gb/12);return C`<path class="bq__tabua" d=${`M${n} -14 V${gb} M-14 ${n} H${gb}`}></path>`})}
  <rect class="bq__agua" x="-2" y="-2" width=${hb+4} height=${hb+4} rx="8"></rect>
  <rect class="bq__agua" x=${hb-2} y=${2*mb+1} width=${18} height=${38}></rect>
  ${c8}
  <path class="bq__rumo" d=${`M${hb-26} ${2.5*mb} h22 m-9 -9 l9 9 l-9 9`}></path>
  <g transform=${`translate(${hb+6} ${2*mb-2})`}>${al}</g>
  <g transform=${`translate(${hb+6} ${3*mb+2})`}>${al}</g>`;function u8(e,t){let n=N(e.feitas.length,`jogada`,`jogadas`),r=w6(e);return S`<main class="jg bq" data-jogo="barquinhos">
    ${L(`#/barquinhos`,`Menu`,n,A(e.segundos))}
    <svg
      class="bq__marina jg__toque"
      viewBox="${-14} ${-14} ${gb} ${gb}"
      role="group"
      aria-label="A marina, de 6 filas por 6 colunas. A saída fica à direita da fila 3."
      @pointerdown=${t=>i8(e,t)}
      @pointermove=${n=>a8(e,n,t)}
      @pointerup=${()=>o8(e,t)}
      @pointercancel=${()=>{vb=null,t()}}
    >
      ${l8}
      ${yb===null?w:C`<g class="bq__sombra" style=${`transform:${Eb(e.barcos[yb[0]],yb[1])}`}
              >${rl(yb[0],e.barcos[yb[0]].tamanho)}</g>`}
      ${e.barcos.map((t,n)=>{let i=e.onde[n],a=vb?.i===n;return C`<g class="bq__barco" role="button" tabindex=${r?-1:0} aria-label=${function(e,t,n){let[r,i]=e.deitado?[`fila`,`colunas`]:[`coluna`,`filas`];return`Barco ${il(t)}, na ${r} ${e.trilho+1}, ${i} ${n+1} a ${n+e.tamanho}`}(t,n,i)}
          data-barco=${n} data-onde=${i} ?data-dica=${yb?.[0]===n} ?data-dedo=${a}
          style=${`transform:${Eb(t,a&&vb!==null?vb.onde:i)}`}>
          <rect class="bq__foco" x=${-t.tamanho*20+1} y="-19" width=${t.tamanho*40-2} height="38" rx="9"></rect>
          ${rl(n,t.tamanho)}</g>`})}
    </svg>
    ${r?B(`Para o mar!`,`Em ${A(e.segundos)}${Sb?`, o seu melhor tempo`:``}. Foram ${n}, e ${e.feitas.length<=e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>Tb(e.nivel,t),{jogo:`barquinhos`,texto:`Tirei o barco amarelo da marina no ${pb[e.nivel]}, com ${n}, em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${xb}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>n8(e,fb,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){bb??=ab(e),yb=bb===null?null:ob(e,bb),xb=`Toque no barco que pisca, e ele vai para onde está a sombra.`,e.dicas+=1,x6(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>n8(e,db,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var d8={id:`barquinhos`,nome:`Barquinhos`,frase:`A marina lotou: abra caminho para o barco amarelo sair.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?b6():null;return n===null?s8(t):u8(n,t)},esquecer:Cb,bater:()=>{let e=b6();return e===null||w6(e)||vb!==null?!1:(e.segundos+=1,x6(e),!0)},tecla:(e,t)=>{let n=b6(),r=document.activeElement?.closest(`[data-barco]`),i=C3(e);if(n===null||!r||i===null)return!1;let a=Number(r.dataset.barco),o=i===`direita`||i===`esquerda`;if(n.barcos[a]?.deitado!==o)return!0;let s=i===`direita`||i===`baixo`?1:-1;return t8(n,[a,n.onde[a]+s],t),!0}},f8=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),p8=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],m8=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],h8=p8.map(([e,t],n)=>({nome:t,cor:m8[n%m8.length]??m8[0],svg:Object.entries(f8).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),g8=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:h8.find(t=>t.nome===e)?.svg??``})),_8=`jogos_bicharada_partida`,v8=`jogos_bicharada_opcoes`,y8=`jogos_bicharada_recordes`,b8={jogadores:1,mostrarLugares:!1},x8=()=>O(_8),S8=e=>k(_8,e),C8=()=>({...b8,...O(v8)}),w8=e=>k(v8,e),T8=()=>O(y8)??{},E8={facil:6,medio:8,dificil:10};function ex(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var tx=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function nx(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of tx[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var rx=e=>e*(e+1)/2,ix=e=>e.monte.length===0;function ax(e){let t=e.monte[0];return t===void 0?null:ex(t,e.giro)}function ox(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(nx(e.mesa,t,ex(n,i))>0)return i}return null}var sx=e=>e.mesa.some((t,n)=>ox(e,n)!==null);function cx(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function lx(e,t){let n=e.monte[0],r=ax(e);if(n===void 0||r===null)return!1;let i=nx(e.mesa,t,r);if(i===0)return!1;let a=rx(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,cx(e),!0}function ux(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function dx(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=nx(e.mesa,r,ex(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function fx(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function px(e,t,n){let r=E8[e],i=fx(r,n),a=Array.from({length:24},()=>fx(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var mx=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],hx=e=>mx.find(([t])=>t===e)?.[1]??e,gx=e=>`Jogador ${e+1}`,_x=e=>N(e,`ponto`,`pontos`),vx=null,yx=!1;function bx(){vx=null,yx=!1}function xx(e,t,n){S8(px(e,t,Math.random)),bx(),y(`bicharada/jogar`),n()}function Sx(e,t,n){ix(e)||(vx=null,t(),ix(e)&&I(),ix(e)&&e.pontos.length===1&&e.ajudas===0&&(yx=function(e,t){let n=T8();return(n[e]??0)>=t?!1:(k(y8,{...n,[e]:t}),!0)}(e.nivel,e.pontos[0]??0)),S8(e),n())}var Cx=[`em cima`,`à direita`,`embaixo`,`à esquerda`],wx=e=>e.map((e,t)=>`${g8[e]?.nome??``} ${Cx[t]??``}`).join(`, `);function Tx(e){let t=e.map(e=>g8[e]?.cor??``);return S`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>S`<i>${f6(g8[e]?.svg??``)}</i>`)}</span
  >`}function Ex(e){let t=C8(),n=x8(),r=T8();return R({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!ix(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${hx(n.nivel)}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{w8({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:mx.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>xx(n,t.jogadores,e)}}),extra:S`<div class="jg__opcoes jg__largura">
      ${_6(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{w8({...t,mostrarLugares:n}),e()})}
    </div>`})}function e5(e){let t=e.pontos.length===1;return S`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>S`<li aria-current=${!t&&!ix(e)&&r===e.vez?`true`:w}>
          ${t?w:S`<small>${gx(r)}</small>`}
          <strong>${t?_x(n):n}</strong>
        </li>`)}
  </ol>`}function t5(e,t,n){let r=e.historico.at(-1)?.casa;return S`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?ox(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return S`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:wx(i)}`}
        data-i=${a}
        data-lugar=${s??w}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===vx}
        @click=${()=>{o!==null&&(o===e.giro?Sx(e,()=>lx(e,a),n):t&&Sx(e,()=>{e.giro=o},n))}}
      >
        ${i===null?w:Tx(i)}
      </button>`})}
  </div>`}function n5(e,t,n){return S`<div class="bc__mao jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>Sx(e,()=>ux(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${wx(t)}`}
        @click=${()=>Sx(e,()=>function(e){e.giro=(e.giro+1)%4}(e),n)}
      >
        ${Tx(t)}
      </button>
      ${sx(e)?z(`dica`,`Dica`,()=>Sx(e,()=>{vx=dx(e)},n)):S`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>Sx(e,()=>function(e){let t=e.monte[0];return t===void 0||sx(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),cx(e),!0)}(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function r5(e){if(e.pontos.length===1)return`Você fez ${_x(e.pontos[0]??0)}${yx?`, o seu recorde`:``}.`;let t=function(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}(e),n=t.map(gx).join(` e `),r=_x(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function i5(e,t){let n=ax(e);return S`<main class="jg bc" data-jogo="bicharada">
    ${L(`#/bicharada`,`Menu`,hx(e.nivel),N(e.monte.length,`carta`,`cartas`))}
    ${e5(e)} ${t5(e,C8().mostrarLugares,t)}
    ${n===null?B(`Acabaram as cartas!`,r5(e),`Jogar outra`,()=>xx(e.nivel,e.pontos.length,t),{jogo:`bicharada`,texto:e.pontos.length===1?`Fiz ${_x(e.pontos[0]??0)} na Bicharada, no ${hx(e.nivel)}.`:`Jogamos a Bicharada em ${e.pontos.length}. ${r5(e)}`}):n5(e,n,t)}
  </main>`}var a5=500;function o5(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>a5?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var s5=`jogos_blocos_recordes`,c5=1.8,l5=3.2,u5=12.5,d5=5.5,f5=8,p5=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],m5=e=>e.larga>0?30:19,h5=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),g5=e=>p5[e%p5.length].flatMap(e=>Array.from({length:f5},(t,n)=>Number(e[n])||0)),_5=e=>({x:e,y:126.2,vx:0,vy:0});function v5(e){e.bolas=[_5(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}var y5=e=>e.vidas<=0;function b5(e,t){let n=m5(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function x5(e,t){let n=e.bolas[0];if(!e.pronta||!n||y5(e))return;let r=(t()-.5)*.9;n.vx=h5(e)*Math.sin(r),n.vy=-h5(e)*Math.cos(r),e.pronta=!1}function S5(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%f5*u5,a=14+Math.floor(r/f5)*d5,o=t.x-Math.min(i+u5,Math.max(i,t.x)),s=t.y-Math.min(a+d5,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+u5/2,y:a})}return}}}function C5(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function w5(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=h5(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(c5,t.x)),t.y=Math.max(c5,t.y);let s=m5(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=h5(e)*Math.sin(n),t.vy=-h5(e)*Math.cos(n),t.y=126.2}S5(e,t,r)}function T5(e,t,n){for(let r=t;r>0&&!e.pronta&&!y5(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)w5(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-c5<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=m5(e)/2+3;return r&&C5(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=g5(e.fase),v5(e)):e.bolas.length===0&&(--e.vidas,v5(e))}}var E5={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},e7=null,t7=null;function n7(){t7?.parar(),e7=t7=null}function r7(e){t7?.parar(),e7={jogo:function(){let e={fase:0,blocos:g5(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return v5(e),e}(),parada:!1,recorde:!1},t7=o5(t=>{let n=e7;if(n===null||n.parada||n.jogo.pronta||y5(n.jogo))return;let{fase:r}=n.jogo;T5(n.jogo,t,Math.random),y5(n.jogo)&&(n.recorde=pm(s5,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&I(),e()},()=>{e7!==null&&(e7.parada=!0),e()}),e()}function i7(e,t){e7===null||e7.parada||(b5(e7.jogo,e),t())}function a7(e){e7!==null&&(e7.parada=!1,x5(e7.jogo,Math.random),e())}function o7(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var s7=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`];function c7(e){e7===null&&r7(e);let t=e7,n=t.jogo,r=m5(n)/2;return S`<main class="jg qb" data-jogo="blocos">
    ${L(`#/blocos`,`Menu`,`${n.pontos} pontos`,N(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>i7(o7(t),e)}
      @pointermove=${t=>i7(o7(t),e)}
      @pointerup=${()=>a7(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:C`<rect class="qb__bloco" data-toques=${e}
              fill=${s7[Math.floor(t/8)%s7.length]}
              x=${t%8*u5+.5}
              y=${14+Math.floor(t/8)*d5+.5}
              width=${u5-1} height=${d5-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>C`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${E5[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${l5}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>C`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${c5}></circle>`)}
    </svg>
    ${y5(n)?B(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>r7(e),{jogo:`blocos`,texto:`Fiz ${n.pontos} pontos no Quebra-blocos e cheguei à fase ${n.fase+1}.`}):S`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}var l7={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?c7(t):function(e){let t=j(s5).jogo;return R({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{n7(),y(`blocos/jogar`),e()}}]})}(t),esquecer:n7,tecla:(e,t)=>{if(e===` `)a7(t);else if(e===`ArrowLeft`&&e7)i7(e7.jogo.raquete-7,t);else if(e===`ArrowRight`&&e7)i7(e7.jogo.raquete+7,t);else return!1;return!0}},u7={},d7=fa(class extends pa{constructor(){super(...arguments),this.ot=u7}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return bi}else if(this.ot===t)return bi;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),f7=`jogos_bolhas_partida`,p7=`jogos_bolhas_sopros`,m7=()=>O(f7),h7=e=>k(f7,e),g7={facil:{cores:4,filas:6,folga:8},medio:{cores:5,filas:7,folga:7},dificil:{cores:6,filas:8,folga:6}},_7=5*Math.sqrt(3),v7=5+11*_7+5+.6,y7={x:50,y:v7+13},b7=1.36,x7=3,S7=e=>Math.floor(e/10),C7=(e,t)=>e>=0&&e<=12&&t>=0&&t<10-e%2;function w7(e,t){let n=S7(e);return[5+e%10*5*2+n%2*5,5+(n+t)*_7]}function T7(e){let t=S7(e),n=e%10,r=t%2==0?-1:0;return[[t,n-1],[t,n+1],[t-1,n+r],[t-1,n+r+1],[t+1,n+r],[t+1,n+r+1]].flatMap(([e,t])=>C7(e,t)?[e*10+t]:[])}function E7(e,t){let n=new Set(e.filter(t));for(let e of n)for(let r of T7(e))t(r)&&n.add(r);return n}var e9=.5,t9=8.4**2;function n9(e,t){let n=Math.min(Math.max(t,-1.36),b7),r=e.casas.flatMap((t,n)=>t===0?[]:[w7(n,e.desceu)]),i=5+e.desceu*_7,a=[[y7.x,y7.y]],{x:o,y:s}=y7,c=Math.sin(n)*e9,l=Math.cos(n)*e9;for(;s>i&&!r.some(([e,t])=>(e-o)**2+(t-s)**2<t9);)o+=c,s-=l,o>=5&&o<=95||(o=o<5?5:95,c=-c,a.push([o,s]));let u=0,d=1/0;for(let t=0;t<130;t+=1){if(!C7(S7(t),t%10)||(e.casas[t]??0)!==0||t>=10&&!T7(t).some(t=>(e.casas[t]??0)!==0))continue;let[n,r]=w7(t,e.desceu),i=(n-o)**2+(r-s)**2;i>=d||(d=i,u=t)}return{caminho:[...a,w7(u,e.desceu)],casa:u}}var r9=e=>[...new Set(e)].filter(e=>e!==0).sort((e,t)=>e-t);function i9(e,t){let n=r9(e);return n[M(n.length,t)]??1}function a9(e,t){let{cores:n,filas:r,folga:i}=g7[e],a=Array.from({length:130},()=>0);for(let e=0;e<r*10;e+=1){if(!C7(S7(e),e%10))continue;let r=T7(e).filter(e=>a[e]!==0);a[e]=r.length>0&&t()<.3?a[r[M(r.length,t)]]:1+M(n,t)}return{nivel:e,casas:a,desceu:0,folga:i,vez:i9(a,t),proxima:i9(a,t),sopradas:0,estado:`jogando`}}var o9=e=>e.casas.filter(e=>e!==0).length;function s9(e,t,n){if(e.estado!==`jogando`)return null;let r=n9(e,t),i=e.vez,a=[...e.casas];a[r.casa]=i;let o=[...E7([r.casa],e=>a[e]===i)],s=o.length>=x7?o:[];for(let e of s)a[e]=0;let c=function(e){let t=E7(Array.from({length:10},(e,t)=>t),t=>(e[t]??0)!==0);return e.flatMap((e,n)=>e!==0&&!t.has(n)?[n]:[])}(a);for(let e of c)a[e]=0;e.casas=a,e.sopradas+=1;let l=!1;s.length===0&&(--e.folga,e.folga===0&&(l=!0,e.desceu+=1,e.folga=g7[e.nivel].folga));let u=r9(a);return e.vez=u.includes(e.proxima)?e.proxima:i9(a,n),e.proxima=i9(a,n),u.length===0?e.estado=`ganhou`:a.some((t,n)=>t!==0&&S7(n)+e.desceu>=12)&&(e.estado=`perdeu`),{...r,cor:i,estouram:s,caem:c,teto:l}}var c9={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},l9=y7.y+21,u9={x:15,y:y7.y+9},d9=.24,f9=550,p9=.05,m9=null,h9=null,g9,_9=``,v9=!1;function y9(){h9=m9=null,clearTimeout(g9),_9=``,v9=!1}function b9(e,t){h7(a9(e,Math.random)),y9(),y(`bolhas/jogar`),t()}var x9=([e,t],[n,r])=>Math.hypot(n-e,r-t);function S9({caminho:e}){let t=e.map((t,n)=>n===0?0:x9(e[n-1],t)),n=t.reduce((e,t)=>e+t,0),r=0,i=e.map(([e,i],a)=>(r+=t[a],{transform:`translate(${e}px, ${i}px)`,offset:Math.min(r/n,1)})),a=n/d9;return requestAnimationFrame(()=>{document.querySelector(`.bh__voo`)?.animate(i,{duration:a,fill:`forwards`})}),a}function C9({caem:e,teto:t}){return e.length===1?`Mais uma caiu junto!`:e.length>1?`Caíram ${e.length} de uma vez!`:t?`O teto desceu.`:``}function w9(e,t,n){if(h9?.voando)return;let r=e.casas,{desceu:i}=e,a=s9(e,t,Math.random);if(a===null)return;m9=null,_9=``,e.estado===`ganhou`&&(v9=fm(p7,e.nivel,e.sopradas)),h7(e);let o=()=>{_9=C9(a),e.estado===`ganhou`&&I(),n()};if(clearTimeout(g9),s6()){h9=null,o();return}let s={sopro:a,antes:r,desceu:i,vez:e.sopradas,voando:!0};h9=s,n(),g9=setTimeout(()=>{s.voando=!1,o(),g9=setTimeout(()=>{h9=null,n()},f9)},S9(a))}function T9(e,t){e.estado!==`jogando`||h9?.voando||(function(e){[e.vez,e.proxima]=[e.proxima,e.vez]}(e),h7(e),t())}function E9(e){let t=e.currentTarget.getBoundingClientRect(),n=100/t.width,r=(e.clientX-t.left)*n-y7.x,i=y7.y-(e.clientY-t.top)*n;return i<5?null:Math.min(Math.max(Math.atan2(r,i),-b7),b7)}function eS(e,t,n){!t.isPrimary||e.estado!==`jogando`||t.pointerType!==`mouse`&&t.buttons===0||(m9=E9(t),n())}function tS(e,t,n){if(!t.isPrimary||t.button!==0)return;let r=E9(t);r===null?(m9=null,n()):w9(e,r,n)}function nS(e){let t=m7(),n=j(p7);return R({jogo:`bolhas`,classe:`bh`,nome:`Bolhas`,regra:`Mire com o dedo e solte: o polvo sopra a bolha, que pode bater nas paredes. Três ou mais iguais juntas estouram, e o que fica solto cai. Limpe tudo antes que as bolhas passem da linha.`,continuar:t!==null&&t.estado===`jogando`&&t.sopradas>0?{href:`#/bolhas/jogar`,texto:`Continuar: ${N(o9(t),`bolha`,`bolhas`)} no teto`}:null,escolhas:Object.keys(g7).map(t=>{let r=n[t];return{id:t,nome:c9[t],detalhe:r===void 0?`${g7[t].cores} cores`:`em ${N(r,`sopro`,`sopros`)}`,escolher:()=>b9(t,e)}})})}var rS=e=>C`<use href=${`#bh-${e}`} transform="scale(0.1)"></use>`,iS=(e,t)=>e.map((e,n)=>{if(e===0)return w;let[r,i]=w7(n,t);return C`<g class="bh__bolha" style=${`transform:translate(${r}px, ${i}px)`}>${rS(e)}</g>`});function aS({sopro:e,antes:t,desceu:n}){let r=(r,i)=>{let[a,o]=w7(r,n);return C`<g class=${i} transform=${`translate(${a} ${o})`}
      ><g>${rS(r===e.casa?e.cor:t[r])}</g></g>`};return C`${e.estouram.map(e=>r(e,`bh__estoura`))}
    ${e.caem.map(e=>r(e,`bh__cai`))}`}function oS(e,t){let n=h9?.voando??!1,r=n&&h9!==null?h9.antes:e.casas,i=n&&h9!==null?h9.desceu:e.desceu,a=r.filter(e=>e!==0).length,o=e.estado!==`jogando`&&!n;return S`<main class="jg bh" data-jogo="bolhas">
    ${L(`#/bolhas`,`Menu`,N(a,`bolha`,`bolhas`),N(e.sopradas,`sopro`,`sopros`))}
    <svg
      class="bh__mar jg__toque"
      style=${`--razao:${100/l9}`}
      viewBox="0 0 ${100} ${l9}"
      role="img"
      aria-label=${`Bolhas no teto: ${a}.`}
      data-bolhas=${a}
      data-sopradas=${e.sopradas}
      ?data-ocupado=${n}
      @pointerdown=${n=>eS(e,n,t)}
      @pointermove=${n=>eS(e,n,t)}
      @pointerup=${n=>tS(e,n,t)}
      @pointerleave=${()=>{m9=null,t()}}
    >
      <defs>${d7([],()=>sl.map((e,t)=>C`<g id=${`bh-${t+1}`}>${e}</g>`))}</defs>
      <rect class="bh__fundo" y=${v7} width=${100} height=${l9-v7}></rect>
      <rect class="bh__teto" y="-2" width=${100} height=${w7(0,i)[1]-5+2} rx="1.5"></rect>
      <line class="bh__linha" x1="0" x2=${100} y1=${v7} y2=${v7}></line>
      ${iS(r,i)}
      ${m9===null||n||o?w:function(e,t){let{caminho:n}=n9(e,t),r=e.nivel!==`dificil`,i=r?n:n.slice(0,2),[a,o]=n.at(-1);return C`<polyline class="bh__guia" points=${i.map(([e,t])=>`${e},${t}`).join(` `)}></polyline>
    ${r?C`<g class="bh__sombra" transform=${`translate(${a} ${o})`}>${rS(e.vez)}</g>`:w}`}(e,m9)}
      ${h9===null||n?w:Ca(h9.vez,aS(h9))}
      <g transform=${`translate(${y7.x} ${y7.y+11.5}) scale(0.24)`}>${cl}</g>
      ${o?w:C`<g transform=${`translate(${y7.x} ${y7.y})`}>${rS(e.vez)}</g>
              <g class="bh__proxima" @pointerup=${n=>{n.stopPropagation(),T9(e,t)}}>
                <rect x=${u9.x-12} y=${u9.y-9} width="24" height="20" rx="5"></rect>
                <g transform=${`translate(${u9.x} ${u9.y-1.6}) scale(0.8)`}>${rS(e.proxima)}</g>
                <text x=${u9.x} y=${u9.y+8.4}>depois</text>
              </g>
              <g class="bh__folga">
                ${Array.from({length:g7[e.nivel].folga},(t,n)=>C`<circle cx=${77+n%4*5.4} cy=${u9.y-5+Math.floor(n/4)*5} r="1.9"
                      ?data-gasta=${n>=e.folga}></circle>`)}
                <text x="85.1" y=${u9.y+8.4}>até descer</text>
              </g>`}
      ${n&&h9!==null?C`<g class="bh__voo" style=${`transform:translate(${y7.x}px, ${y7.y}px)`}>${rS(h9.sopro.cor)}</g>`:w}
    </svg>
    ${o?B(e.estado===`ganhou`?`Tudo limpo!`:`As bolhas passaram da linha`,e.estado===`ganhou`?`Em ${N(e.sopradas,`sopro`,`sopros`)}${v9?`, o seu recorde`:``}.`:`Ainda havia ${N(a,`bolha`,`bolhas`)} no teto.`,`Jogar outra`,()=>b9(e.nivel,t),e.estado===`ganhou`?{jogo:`bolhas`,texto:`Limpei o teto das Bolhas no ${c9[e.nivel]}, com ${N(e.sopradas,`sopro`,`sopros`)}.`}:null):S`<p class="jg__aviso jg__largura" role="status">${_9}</p>
            <div class="jg__acoes jg__largura">
              ${z(`trocar`,`Trocar a bolha`,()=>T9(e,t))}
            </div>`}
  </main>`}var sS={id:`bolhas`,nome:`Bolhas`,frase:`Mire, sopre e estoure três iguais até limpar o teto.`,grupo:`Reflexo`,tela:(e,t)=>{let n=e===`jogar`?m7():null;return n===null?nS(t):oS(n,t)},esquecer:y9,tecla:(e,t)=>{let n=m7();if(n===null||n.estado!==`jogando`)return!1;if(e===`ArrowLeft`||e===`ArrowRight`)m9=Math.min(Math.max((m9??0)+(e===`ArrowLeft`?-.05:p9),-b7),b7),t();else if(e===`ArrowDown`)T9(n,t);else if(e===`ArrowUp`||e===` `&&!document.activeElement?.matches(`a, button`))w9(n,m9??0,t);else return!1;return!0}},cS=/[̀-ͯ]/g;function lS(e){return e.normalize(`NFD`).replace(cS,``)}var uS=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},dS=fa(class extends pa{constructor(e){if(super(e),e.type!==da.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=xa(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=va(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=va(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=va(i[d],a[m]),_a(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=va(i[f],a[p]),_a(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=uS(o,p,m),u=uS(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=_a(e,i[d]);va(t,a[p]),c[p]=t}else c[p]=va(n,a[p]),_a(e,i[d],n),i[t]=null;p++}else Sa(i[f]),f--}else Sa(i[d]),d++;for(;p<=m;){let t=_a(e,c[m+1]);va(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Sa(e)}return this.ut=o,ba(e,c),bi}}),fS=`jogos_bolo_recordes`,pS=112,mS=9,hS=130,gS=200,_S=1e3,vS=450,yS=900,bS=260,xS=700,SS=900,CS=`normal`,wS=null,TS=null;function ES(){TS?.parar(),wS=TS=null}var eC=e=>-(e+1)*11,tC=e=>e*e*(3-2*e);function nC(e,t){let n=wS;if(n===null||n.parada)return;let r=n.partida;if(r.acabou&&n.fim>1600)return;n.hora+=e,n.pousou+=e,eu(r,e),r.acabou&&(n.fim+=e),n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null),n.cheio!==null&&(n.cheio.idade+=e)>580&&(n.cheio=null),n.partindo!==null&&(n.partindo.idade+=e)>yS&&(n.partindo=null);for(let t of n.caindo)t.idade+=e;n.caindo=n.caindo.filter(e=>e.idade<1500);let i=1-Math.exp(-e/160);n.subiu+=(Math.max(0,-38-eC(Sl(r)))-n.subiu)*i,n.lado+=(bl(xl(r))-n.lado)*i,t()}function rC(e){let t=wS;if(t===null)return;let n=t.partida,r=El(n),{vai:i}=Tl(n),a=tu(n);if(a===null)return;let o=eC(r.numero);t.partindo={x:r.meio,y:o-mS,vai:i,idade:0},t.pousou=0,a.sobra!==null&&t.caindo.push({pedaco:a.sobra,y:o,para:Math.sign(r.meio-bl(xl(n)))||1,idade:0});let s=Sl(n);if(a.tipo===`cheio`){t.cheio={idade:0,seguidos:n.seguidos};let e=n.seguidos>1?` ${n.seguidos} seguidos`:``;t.recado={texto:a.alargou?`O bolo cresceu!`:`Em cheio!${e}`,falta:_S}}else t.recado=s>0&&s%10==0?{texto:`${s} andares!`,falta:_S}:null;n.acabou&&(t.recado=null,t.recorde=n.pontos>0&&pm(`jogos_bolo_recordes`,n.ritmo,n.pontos),t.recorde&&I()),e()}function iC(e){ES(),wS={partida:wl(CS,Math.random),parada:!0,comecou:!1,recorde:!1,hora:0,subiu:0,lado:0,pousou:1e4,cheio:null,recado:null,caindo:[],partindo:null,fim:0},TS=o5(t=>nC(t,e),()=>{wS!==null&&!wS.partida.acabou&&(wS.parada=!0),e()}),e()}function aC(e){wS===null||wS.partida.acabou||(wS.parada?(wS.parada=!1,wS.comecou=!0,e()):rC(e))}function oC(e){let t=j(fS);return R({jogo:`bolo`,classe:`bl`,nome:`Bolo de Andares`,regra:`O passarinho traz a camada, e o toque a solta em cima do bolo. O que ficar para fora cai. Em cheio vale mais, e 3 seguidos fazem o bolo crescer. Até onde ele chega?`,titulo:`Escolha o ritmo`,escolhas:Object.keys(dl).map(n=>{let r=t[n];return{id:n,nome:dl[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${rs(r)}`,escolher:()=>function(e,t){ES(),CS=e,y(`bolo/jogar`),t()}(n,e)}})})}function sC(e,t){let{camadas:n}=e.partida,r=n.length-1,i=t?0:Math.max(0,Math.floor((e.subiu-130+pS)/11)-1);return dS(n.slice(i),e=>e.numero,t=>{let n=0,i=0;if(t.numero===r&&r>0&&!e.partida.acabou){n=-9*(1-Math.min(1,e.pousou/hS)**2);let t=(e.pousou-hS)/gS;t>0&&t<1&&!s6()&&(i=Math.sin(t*Math.PI)*.14)}let a=eC(t.numero)+11;return C`<g class="bl__camada" transform=${`translate(${t.meio.toFixed(2)} ${(a+n).toFixed(2)}) scale(1 ${(1-i).toFixed(3)}) translate(0 -11)`}
        >${d7([t],()=>cu(t))}</g>`})}var cC=e=>e.caindo.map(t=>{let n=e.partida.acabou&&t===e.caindo.at(-1),r=Math.max(0,t.idade-(n?0:hS))/1e3,i=n?-9:-9*(1-Math.min(1,t.idade/hS)**2),a=bl(t.pedaco),[o,s]=[a+t.para*r*16,t.y+i+bS*r*r/2];return C`<g transform=${`translate(${o.toFixed(2)} ${(s+5.5).toFixed(2)}) rotate(${(t.para*r*130).toFixed(1)}) translate(${(t.pedaco.meio-a).toFixed(2)} -5.5)`}
      >${d7([t.pedaco],()=>cu(t.pedaco))}</g>`});function lC(e){if(e.cheio===null||e.cheio.idade<hS)return w;let t=(e.cheio.idade-hS)/vS,n=xl(e.partida),r=yl(n)/2,i=eC(n.numero),a=s6()?0:t*5;return C`<g transform=${`translate(${bl(n).toFixed(2)} ${i})`} opacity=${Math.max(0,1-t).toFixed(2)}>
    <rect x=${-r-1-a/2} y=${-1-a/2} width=${r*2+2+a} height=${13+a} rx="2.6" fill="none" stroke="#fff" stroke-width="1.5"></rect>
    ${[-1,1].flatMap(e=>[-3,4,11].map((t,n)=>C`<path d=${pu} fill=${n===1?`#fff`:`#ffe14d`}
          transform=${`translate(${e*(r+4+a*(n===1?2:1.3))} ${t}) scale(${n===1?1.1:.8})`}></path>`))}
  </g>`}function uC(e){let t=e.partida,n=t.acabou?null:El(t),r=tC(Math.min(1,Math.max(0,(e.fim-xS)/SS))),i=(Sl(t)+1)*11+22,a=1+(Math.min(1,106/i)-1)*r,o=(Math.min(...t.camadas.map(e=>e.de))+Math.max(...t.camadas.map(e=>e.ate)))/2,s=e.lado+(o-e.lado)*r,c=pS+e.subiu*(1-r),l=xl(t);return C`${ad(e.subiu*(1-r*.5)/11)}
    <g transform=${`translate(55 ${c.toFixed(2)}) scale(${a.toFixed(4)}) translate(${(-s).toFixed(2)} 0)`}>
      ${e.subiu*(1-r)<40?d7([],()=>uu):w}
      ${sC(e,t.acabou)}
      ${t.acabou&&r>0?C`<g transform=${`translate(${bl(l).toFixed(2)} ${(eC(l.numero)-(1-r)*30).toFixed(2)}) scale(${(1.1/a).toFixed(3)})`} opacity=${r.toFixed(2)}>${du}</g>`:w}
      ${cC(e)} ${lC(e)}
      ${e.partindo===null?w:C`<g transform=${`translate(${(e.partindo.x+e.partindo.vai*e.partindo.idade*.05).toFixed(2)} ${(e.partindo.y-(e.partindo.idade/1e3)**2*120).toFixed(2)})`}
              opacity=${(1-e.partindo.idade/yS).toFixed(2)}>${fu(5,e.partindo.vai,e.hora)}</g>`}
      ${n===null?w:C`<g class="bl__vez" transform=${`translate(${n.meio.toFixed(2)} ${eC(n.numero)-mS})`}>
              ${d7([n.numero],()=>cu(n))}${fu(yl(n),Tl(t).vai,e.hora)}</g>`}
    </g>`}function dC(e){wS===null&&iC(e);let t=wS,n=t.partida,r=Sl(n),i=n.acabou?null:t.parada?t.comecou?`Pausado: toque para seguir`:`Toque para começar`:t.recado?.texto??null,a=n.acabou&&t.fim>1240;return S`<main class="jg bl" data-jogo="bolo">
    ${L(`#/bolo`,`Menu`,N(r,`andar`,`andares`),N(n.pontos,`ponto`,`pontos`))}
    <div
      class="bl__area jg__toque"
      @pointerdown=${t=>{t.button===0&&aC(e)}}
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
          ${uC(t)}
        </svg>
        <p class="bl__recado" role="status" ?data-vazio=${i===null}>${i??w}</p>
      </div>
      ${n.acabou?w:S`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Jogar`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${a?B(t.recorde?`Recorde!`:`Está servido!`,`Um bolo de ${N(r,`andar`,`andares`)}, com ${n.cheios} em cheio: ${N(n.pontos,`ponto`,`pontos`)} no ritmo ${dl[n.ritmo][0]}.`,`De novo`,()=>iC(e),{jogo:`bolo`,texto:`Fiz um bolo de ${N(r,`andar`,`andares`)} no Bolo de Andares, com ${N(n.pontos,`ponto`,`pontos`)}.`}):w}
  </main>`}var fC=new Set([` `,`ArrowDown`]),pC={id:`bolo`,nome:`Bolo de Andares`,frase:`Um toque solta a camada: empilhe até as estrelas.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?dC(t):oC(t),esquecer:ES,tecla:(e,t)=>wS===null||wS.partida.acabou||!fC.has(e)?!1:(aC(t),!0)},mC=`jogos_cacapalavras_partida`,hC=`jogos_cacapalavras_tempos`,gC=`jogos_cacapalavras_tema`,_C=()=>O(mC),vC=e=>k(mC,e),yC=()=>O(gC),bC=e=>k(gC,e),xC=[1,0],SC=[0,1],CC=[xC,SC,[1,1],[1,-1]],wC=[...CC,...CC.map(([e,t])=>[-e,-t])],TC={facil:{lado:8,palavras:6,passos:[xC,SC]},medio:{lado:10,palavras:9,passos:CC},dificil:{lado:12,palavras:12,passos:wC}},EC=e=>lS(e).toUpperCase();function ew(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function tw(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of wC)for(let n=1;n<r;n+=1){let c=ew(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}function nw(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of wC)ew(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function rw(e,t,n,r){for(let[i,a]of wC)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&ew(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var iw=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,aw=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function ow(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[M(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=ew(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[M(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function sw(e,t,n,r){let i=[];for(let a of mm(e.palavras,r)){if(i.length===t)break;let e=EC(a),r=i.map(EC).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}function cw(e,t,n){let{lado:r,palavras:i,passos:a}=TC[e];for(;;){let o=sw(t,i,r,n),s=o.map(EC),c=ow(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...aw];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=mm([...iw],n).find(t=>(l[e]=t,!d.some(t=>rw(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>nw(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}var lw=e=>e.palavras.every(e=>e.achada);function uw(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}var dw=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),fw=[dw(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),dw(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),dw(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),dw(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),dw(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),dw(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),dw(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),dw(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),dw(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),dw(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),dw(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),dw(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],pw={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},mw=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],hw=null,gw=null,_w=!1,vw=0;function yw(){gw=hw=null,_w=!1,vw=0}var bw=e=>fw.find(t=>t.id===e);function xw(e,t){vC(cw(e,bw(yC())??fw[M(fw.length,Math.random)],Math.random)),yw(),y(`cacapalavras/jogar`),t()}function Sw(e,t,n){hw=null,uw(e,t,n)!==null&&(lw(e)&&(e.dicas===0&&(_w=fm(hC,e.nivel,e.segundos)),I()),vC(e))}function Cw(e,t,n){n===null?hw={de:t,ate:t,dedo:!1}:n===t?hw=null:Sw(e,n,t)}function ww(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function Tw(e,t,n){if(lw(e)||t.button!==0)return;let{lado:r}=TC[e.nivel],[i,a]=ww(t,r);t.currentTarget.setPointerCapture(t.pointerId),gw=hw===null?null:hw.de;let o=a*r+i;vw=o,hw={de:o,ate:o,dedo:!0},n()}function Ew(e,t,n){if(!hw?.dedo)return;let{lado:r}=TC[e.nivel],i=tw(hw.de,...ww(t,r),r);i!==hw.ate&&(gw=null,hw.ate=i,n())}function eT(e,t){if(!hw?.dedo)return;let{de:n,ate:r}=hw;n===r?Cw(e,n,gw):Sw(e,n,r),gw=null,t()}function tT(e){let t=_C(),n=j(hC),r=bw(yC())?.id??null;return R({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!lw(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${bw(t.tema)?.nome??``}, ${pw[t.nivel][0]}`}:null,escolhas:Object.keys(TC).map(t=>{let r=n[t];return{id:t,nome:pw[t][0],detalhe:r===void 0?pw[t][1]:A(r),escolher:()=>xw(t,e)}}),extra:S`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...fw].map(t=>S`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{bC(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}function nT(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return C`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var rT=e=>[e.casas[0],e.casas.at(-1)];function iT(e,t){let{lado:n}=TC[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return S`<main class="jg cp" data-jogo="cacapalavras">
    ${L(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,A(e.segundos))}
    <h1 class="cp__tema">${bw(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>Tw(e,n,t)}
      @pointermove=${n=>Ew(e,n,t)}
      @pointerup=${()=>eT(e,t)}
      @pointercancel=${()=>{hw=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?nT(...rT(e),n,mw[t%mw.length]):w)}
        ${hw===null?w:nT(hw.de,hw.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>S`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===vw?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||lw(e)||(Cw(e,a,hw?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>S`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${mw[t%mw.length]}`}
          >
            ${e.nome}${e.achada?S`<span class="cp__oculto">, achada</span>`:w}
          </li>`)}
    </ul>
    ${lw(e)?B(`Achou todas!`,`Em ${A(e.segundos)}${_w?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>xw(e.nivel,t),{jogo:`cacapalavras`,texto:`Achei as ${e.palavras.length} palavras do Caça-palavras em ${A(e.segundos)}, no ${pw[e.nivel][0]}.`}):S`<div class="jg__acoes jg__largura">
            ${z(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==hw?.de)??r[0];if(n===void 0)return;let i=n.casas[0];hw={de:i,ate:i,dedo:!1},vw=i,e.dicas+=1,vC(e),t()})}
          </div>`}
  </main>`}var aT={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?_C():null;return n===null?tT(t):iT(n,t)},esquecer:yw,bater:()=>{let e=_C();return e===null||lw(e)?!1:(e.segundos+=1,vC(e),!0)},tecla:(e,t)=>{let n=_C(),r=e.startsWith(`Arrow`)?C3(e):null;if(n===null||r===null)return!1;let{lado:i}=TC[n.nivel],a=x3(vw,r,i,i);return a!==null&&(vw=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},oT=`jogos_caixas_partida`,sT=`jogos_caixas_tempos`,cT=()=>O(oT),lT=e=>k(oT,e),uT={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},dT=[`cima`,`direita`,`baixo`,`esquerda`],fT=e=>(e+2)%4,pT=e=>e.caixas.every(t=>e.alvos.includes(t)),mT=(e,t)=>t!==null&&!e.paredes.includes(t);function hT(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of dT){let a=x3(i,t,e.largura,e.altura);!mT(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function gT(e,t){let n=hT(e,t);return n!==null&&(e.gente=t),n}function _T(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=x3(r,dT[fT(dT.indexOf(n))],e.largura,e.altura),a=x3(r,n,e.largura,e.altura);if(!mT(e,i)||!mT(e,a)||e.caixas.includes(a))return null;let o=hT(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function vT(e,t){let n=x3(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?_T(e,[r,t]):gT(e,n)}function yT(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function bT(e){let t=e.feitas.slice(0,-1);yT(e);for(let n of t)_T(e,n)}var xT=64;function ST(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>mT(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>dT.map(r=>n.get(x3(t,r,e.largura,e.altura)??-1)??-1))}}function CT({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var wT=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*xT+t,0)*xT+t;function TT(e,t){let n=[],r=Math.floor(e/xT);for(let e=0;e<t;e+=1)n.unshift(r%xT),r=Math.floor(r/xT);return{caixas:n,pedaco:e%xT}}var ET=(e,t,n)=>(e*xT+t)*4+n,eE=e=>Math.floor(e/256),tE=e=>Math.floor(e/4)%xT;function nE(e,t=1/0){let n=ST(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=wT(u,CT(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=eE(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=TT(e,r);i.fill(0);for(let e of d)i[e]=1;CT(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=wT(d.map(t=>t===e?r:t),CT(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,ET(u,r,fT(t))),l.push(p))}}return c}function rE(e,t){let n=ST(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(wT(i,CT(n,r,a,o,[])));return s===void 0||eE(s)===0?null:[i.indexOf(tE(s)),dT[s%4]]}function iE(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return CT(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}function aE(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=M(i,t);a.add(e);let o=x3(e,dT[M(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=ST(o);if(!iE(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[M(s.casas.length,t)]);return{...o,alvos:[...c]}}var oE=40,sE=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function cE(e,t){let n=0,r=null;for(let i=rE(e,t);i!==null;i=rE(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,_T(e,i);return yT(e),n}function lE(e,t){let n=uT[e];for(;;){let r=aE(n,t);if(r===null)continue;let{casas:i}=ST(r),a=nE(r,n.ate),o=[...a].filter(([,e])=>eE(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<oE&&o.length>0;l+=1){let[l,u]=o[M(o.length,t)],{caixas:d,pedaco:f}=TT(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=sE(e,r,p,eE(u)),ee=cE(m,a);ee<=c||(s=m,c=ee)}if(s!==null)return s}}var uE={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},dE=40,fE=12,pE=55,mE=.6,hE={direita:0,baixo:90,esquerda:180,cima:270},gE=null,_E=null,vE=null,yE=``,bE=!1;function xE(){vE=_E=gE=null,yE=``,bE=!1}function SE(e,t){lT(lE(e,Math.random)),xE(),y(`caixas/jogar`),t()}var CE=(e,t)=>`translate(${(t%e.largura+.5)*dE}px, ${(Math.floor(t/e.largura)+.5)*dE}px)`;function wE(e,t,n,r){if(s6()||n.length===0)return;let i=Math.min(n.length*pE,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:CE(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}function TE(e,t,n){if(pT(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(yE=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(_E=null),pT(e)&&(e.dicas===0&&(bE=fm(sT,e.nivel,e.segundos)),I()),lT(e),wE(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function EE(e,t,n){t(e),_E=null,yE=``,lT(e),n()}function eD(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*dE+24)/n.width;return[((t.clientX-n.left)*r-fE)/dE,((t.clientY-n.top)*r-fE)/dE]}var tD=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t);function nD(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=eD(e,t),i=tD(e,n,r);gE={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}function rD(e,t,n){if(gE===null||!t.isPrimary)return;let[r,i]=eD(e,t),a=r-gE.x,o=i-gE.y;if(Math.max(Math.abs(a),Math.abs(o))<mE)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=gE,u=Math.sign(s?a:o);gE={x:s?gE.x+u:r,y:s?i:gE.y+u,caixa:l,andou:!0},l<0?TE(e,e=>vT(e,c),n):!TE(e,e=>_T(e,[l,c]),n)&&!pT(e)&&(yE=`Não dá para empurrar esta caixa para esse lado.`)}function iD(e,t,n){let r=gE;if(gE=null,r===null||r.andou||pT(e))return;if(r.caixa>=0){let t=_E;t?.[0]===r.caixa?TE(e,e=>_T(e,t),n):(yE=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=tD(e,...eD(e,t));i===null||e.paredes.includes(i)||TE(e,e=>gT(e,i),n)||(yE=`O castor não chega lá: há caixa no caminho.`)}function aD(e){let t=cT(),n=j(sT);return R({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!pT(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${uE[t.nivel]}`}:null,escolhas:Object.keys(uT).map(t=>{let r=n[t];return{id:t,nome:uE[t],detalhe:r===void 0?`${uT[t].caixas} caixas`:A(r),escolher:()=>SE(t,e)}})})}function oD(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*dE,i=Math.floor(n/e.largura)*dE;return e.paredes.includes(n)?C`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:C`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}function sD(e,t){let n=e.largura*dE+24,r=e.altura*dE+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=N(e.feitas.length,`empurrão`,`empurrões`);return S`<main class="jg ec" data-jogo="caixas">
    ${L(`#/caixas`,`Menu`,a,A(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>nD(e,t)}
      @pointermove=${n=>rD(e,n,t)}
      @pointerup=${n=>iD(e,n,t)}
      @pointercancel=${()=>{gE=null}}
    >
      ${oD(e)}
      ${e.alvos.map(t=>C`<g style=${`transform:${CE(e,t)}`}>${cd}</g>`)}
      ${e.caixas.map((t,n)=>C`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${_E?.[0]===n}
            style=${`transform:${CE(e,t)}`}>${sd(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${CE(e,e.gente)}`}>${ld}</g>
      ${_E===null?w:C`<g class="ec__seta" style=${`transform:${CE(e,e.caixas[_E[0]])}`}>
              <g transform=${`rotate(${hE[_E[1]]}) translate(22 0)`}>${ud}</g></g>`}
    </svg>
    ${pT(e)?B(`Tudo no lugar!`,`Em ${A(e.segundos)}${bE?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>SE(e.nivel,t),{jogo:`caixas`,texto:`Arrumei o depósito do Empurra-caixa no ${uE[e.nivel]}, com ${a}, em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${yE}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>EE(e,bT,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){vE??=nE(e),_E=rE(e,vE),yE=_E===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,lT(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>EE(e,yT,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var cD={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?cT():null;return n===null?aD(t):sD(n,t)},esquecer:xE,bater:()=>{let e=cT();return e===null||pT(e)?!1:(e.segundos+=1,lT(e),!0)},tecla:(e,t)=>{let n=cT(),r=C3(e);return n===null||r===null?!1:(TE(n,e=>vT(e,r),t),!0)}},lD=`jogos_cobrinha_recordes`,uD={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function dD(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[M(n.length,t)]??-1}function fD(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=x3(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),i||e.estrela.passos<=0)&&(e.estrela=null),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=dD(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:dD(n,t),passos:40})}}var pD=(e,t)=>Math.max(e*.55,e-t*3),mD={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},hD=`normal`,gD=null,_D=null;function vD(){_D?.parar(),gD=_D=null}function yD(e){_D?.parar(),gD={jogo:function(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:dD(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}(Math.random),parada:!0,sobra:0,recorde:!1},_D=o5(t=>{let n=gD;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=pD(mD[hD][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,fD(n.jogo,Math.random),n.jogo.morta&&(n.recorde=pm(lD,hD,n.jogo.pontos)),n.recorde&&I(),e())},()=>{gD!==null&&(gD.parada=!0),e()}),e()}function bD(e,t){gD===null||gD.jogo.morta||(gD.parada=!1,function(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==uD[n]&&e.fila.push(t)}(gD.jogo,e),t())}function xD(e){let t=j(lD);return R({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(mD).map(n=>{let r=t[n];return{id:n,nome:mD[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>function(e,t){hD=e,vD(),y(`cobrinha/jogar`),t()}(n,e)}})})}var SD=e=>[e%15+.5,Math.floor(e/15)+.5],CD=(e,t)=>C`<g transform=${`translate(${SD(e).join(` `)})`}>${t}</g>`,wD=C`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,TD=C`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,ED={direita:0,baixo:90,esquerda:180,cima:270};function eO(e,t){return C`<polyline class="cb__corpo" points=${e.map(e=>SD(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:C`<circle class="cb__mancha" cx=${SD(e)[0]} cy=${SD(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${SD(e[0]).join(` `)}) rotate(${ED[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>C`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}function tO(e){gD===null&&yD(e);let t=gD,n=t.jogo,r=T3(t=>bD(t,e));return S`<main class="jg cb" data-jogo="cobrinha">
    ${L(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,mD[hD][0])}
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
      ${CD(n.comida,wD)} ${n.estrela===null?``:CD(n.estrela.casa,TD)}
      ${eO(n.corpo,n.direcao)}
    </svg>
    ${n.morta?B(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>yD(e),{jogo:`cobrinha`,texto:`Fiz ${n.pontos} pontos na Cobrinha, e ela chegou a ${N(n.corpo.length,`casa`,`casas`)}.`}):S`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var nO={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?tO(t):xD(t),esquecer:vD,tecla:(e,t)=>{let n=C3(e);return n!==null&&(bD(n,t),!0)}},rO=`jogos_damas_partida`,iO=`jogos_damas_vitorias`,aO=()=>O(rO),oO=e=>k(rO,e),sO=e=>(Math.floor(e/8)+e)%2==1,cO=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),lO=e=>Math.sign(e);function uO(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of cO[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&lO(e[d])===-lO(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];uO(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function dO(e,t){let n=[];for(let r=0;r<64;r+=1)lO(e[r])===t&&uO(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(lO(i)!==t)continue;let a=Math.abs(i)===2;cO[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function fO(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?lO(r)*2:r,n}var pO=e=>({modo:e,casas:Array.from({length:64},(e,t)=>sO(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),mO=`Pp.bB`,hO=e=>e.map(e=>mO[e+2]).join(``),gO=e=>[...e].map(e=>mO.indexOf(e)-2);function _O(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:hO(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=fO(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=hO(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;dO(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}function vO(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=gO(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}var yO=-1e5;function bO(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=lO(r)*(320+o);else{let e=r>0?7-i:i;n+=lO(r)*(100+e*3+o+(e===0?10:0))}}return n*t}var xO=e=>e===1?-1:1;function SO(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=dO(e,t);if(o.length===0)return yO-n;if(n<=0&&o[0]?.tomadas.length===0)return bO(e,t);let s=-1/0;for(let c of o){let o=-SO(fO(e,c),xO(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function CO(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-SO(fO(e,s),xO(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var wO=1/3,TO=25e3,EO=14;function ek(e,t,n,r){let i=dO(e,t);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<wO)return o[0]??null;let s={nos:0,teto:TO};if(n!==`dificil`)return CO(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=EO;n+=1){let r=CO(e,t,o,n,s);if(r===null)break;c=r}return c}var tk={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},nk=600,rk=[],ik;function ak(){rk=[],clearTimeout(ik),ik=void 0}function ok(e,t){oO(pO(e)),ak(),y(`damas/jogar`),t()}var sk=e=>e.modo!==`dupla`&&e.vez!==1;function ck(e,t,n){if(rk=[],u6(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),_O(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=j(iO);k(iO,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&I(),oO(e),n()}function lk(e,t){e.estado===`jogando`&&sk(e)&&ik===void 0&&(ik=setTimeout(()=>{if(ik=void 0,e.modo===`dupla`)return;let n=ek(e.casas,e.vez,e.modo,Math.random);n!==null&&ck(e,n,t)},nk))}var uk=e=>e.filter(e=>e.de===rk[0]&&rk.slice(1).every((t,n)=>e.caminho[n]===t));function dk(e,t,n){if(e.estado!==`jogando`||sk(e))return;let r=dO(e.casas,e.vez),i=rk.length-1,a=i<0?[]:uk(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===rk.length){ck(e,o,n);return}rk=[...rk,t]}else rk=r.some(e=>e.de===t)?rk.length===1&&rk[0]===t?[]:[t]:[];n()}function fk(e){let t=aO(),n=j(iO);return R({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${tk[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(tk).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:N(r,`vitória`,`vitórias`);return{id:t,nome:tk[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>ok(t,e)}})})}var pk=S`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,mk=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,hk=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`;function gk(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return S`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?pk:w}</span
  >`}function _k(e,t){if(sk(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return rk.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}function vk(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${tk[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return B(n,r,`Jogar outra`,()=>ok(e.modo,t),e.estado===`brancas`&&e.modo!==`dupla`?{jogo:`damas`,texto:`Ganhei do aparelho nas Damas, no ${tk[e.modo]}.`}:null)}function yk(e,t){lk(e,t);let n=e.estado===`jogando`,r=n&&!sk(e)?dO(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(rk.length===0?[]:uk(r).map(e=>e.caminho[rk.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return S`<main class="jg dm" data-jogo="damas">
    ${L(`#/damas`,`Menu`,tk[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!sO(r))return S`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:mk(n);return S`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${hk(r)}: ${s}`}
          aria-pressed=${rk[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&rk.length===0}
          ?data-alvo=${o}
          ?data-trilha=${rk.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>dk(e,r,t)}
        >
          ${n===0?w:gk(e,r)}
        </button>`})}
    </div>
    ${n?S`<p class="jg__aviso jg__largura" role="status">
            ${_k(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:vk(e,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{ak(),vO(e),oO(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}var bk={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?aO():null;return n===null?fk(t):yk(n,t)},esquecer:ak},xk=`jogos_domino_partida`,Sk=`jogos_domino_jogadores`,Ck=`jogos_domino_vitorias`,wk=()=>O(xk),Tk=e=>k(xk,e),Ek=()=>O(Sk)===4?4:2,eA=e=>k(Sk,e),tA=7,nA={simples:1,carroça:2,"lá-e-lô":3,cruzada:4,trancada:1},rA=Array.from({length:7},(e,t)=>Array.from({length:7-t},(e,n)=>[t,t+n])).flat(),iA=e=>e%2,aA=(e,t)=>e[0]===t[0]&&e[1]===t[1]||e[0]===t[1]&&e[1]===t[0],oA=e=>e[0]===e[1],sA=e=>e.reduce((e,[t,n])=>e+t+n,0),cA=e=>{let t=e.mesa[0],n=e.mesa.at(-1);return t===void 0||n===void 0?null:[t[0],n[1]]};function lA(e,t=e.maos[e.vez]){if(e.fim!==null)return[];let n=cA(e);if(n===null){let{saida:n}=e;return(n===null?t:t.filter(e=>aA(e,n))).map(e=>({pedra:e,ponta:`direita`}))}let[r,i]=n,a=e.esquerda<e.mesa.length-1-e.esquerda?`esquerda`:`direita`;return t.flatMap(e=>{if(r===i)return e.includes(r)?[{pedra:e,ponta:a}]:[];let t=[];return e.includes(r)&&t.push({pedra:e,ponta:`esquerda`}),e.includes(i)&&t.push({pedra:e,ponta:`direita`}),t})}var uA=e=>{e.vez=(e.vez+1)%e.maos.length};function dA(e){let t=[0,0];e.maos.forEach((e,n)=>{t[iA(n)]=t[iA(n)]+sA(e)});let[n,r]=t;e.fim={batida:`trancada`,quem:null,lado:n===r?null:n<r?0:1}}function fA(e,{pedra:t,ponta:n}){let r=cA(e),i=e.maos[e.vez];i.splice(i.findIndex(e=>aA(e,t)),1);let[a,o]=t;r===null?e.mesa.push(t):n===`direita`?e.mesa.push(a===r[1]?t:[o,a]):(e.mesa.unshift(o===r[0]?t:[o,a]),e.esquerda+=1),e.lances.push({quem:e.vez,pedra:t,ponta:n}),i.length===0?e.fim={batida:function(e,t){let n=t!==null&&e.includes(t[0])&&e.includes(t[1]);return oA(e)?n?`cruzada`:`carroça`:n?`lá-e-lô`:`simples`}(t,r),quem:e.vez,lado:iA(e.vez)}:uA(e)}function pA(e){if(e.fim===null||e.fim.lado===null)return;let t=e.fim.lado;e.placar[t]+=nA[e.fim.batida]}var mA=e=>e.placar.some(e=>e>=6);function hA(e,t){return lA(e).some(e=>e.ponta===t.ponta&&aA(e.pedra,t.pedra))?(fA(e,t),pA(e),!0):!1}function gA(e){if(e.fim!==null||lA(e).length>0)return!1;let t=e.vez,n=e.maos[t],r=0;for(;e.monte.length>0&&lA(e).length===0;)n.push(e.monte.pop()),r+=1;if(r>0&&e.lances.push({quem:t,comprou:r}),lA(e).length>0)return!0;e.lances.push({quem:t,passou:!0}),uA(e);let i=e.lances.filter(e=>!(`comprou`in e)).slice(-e.maos.length);return i.length===e.maos.length&&i.every(e=>`passou`in e)&&dA(e),!0}function _A(e){return gA(e)?(pA(e),!0):!1}var vA=e=>(oA(e)?100:0)+e[0]+e[1]+e[1]/10;function yA(e,t,n){let r=mm(rA,n),i=Array.from({length:e},(e,t)=>r.slice(t*tA,(t+1)*tA)),a=i.flat().reduce((e,t)=>vA(t)>vA(e)?t:e);return{maos:i,monte:r.slice(e*tA),mesa:[],esquerda:0,vez:t??i.findIndex(e=>e.includes(a)),lances:[],saida:t===null?a:null,fim:null}}function bA(e){let t=e.maos.map(()=>new Set),n={pontas:null};for(let r of e.lances){if(`pedra`in r){let[e,t]=r.pedra;n.pontas===null?n.pontas=[e,t]:r.ponta===`direita`?n.pontas[1]=e===n.pontas[1]?t:e:n.pontas[0]=t===n.pontas[0]?e:t;continue}let e=t[r.quem];`comprou`in r&&e.clear();for(let t of n.pontas??[])e.add(t)}return t}function xA(e,t,{pedra:n,ponta:r}){let i=cA(e),[a,o]=n,s=i?.[r===`direita`?0:1],c=i?.[+(r===`direita`)],l=c===void 0||a===c?o:a,u=t.filter(e=>!aA(e,n)&&(e.includes(l)||s!==void 0&&e.includes(s))).length;return(oA(n)?4+a/3:0)+(a+o)/4+u*1.5}function SA(e,t,n){let r=e.maos[e.vez],i=t[0],a=-1/0;for(let o of t){let t=xA(e,r,o)+n();t<=a||(a=t,i=o)}return i}function CA(e,t,n){let r=e.vez,i=e.maos.map((e,t)=>t===r?0:e.length),a=e.maos.map((e,t)=>t===r?[...e]:[]),o=[],s=mm([...e.maos.flatMap((e,t)=>t===r?[]:e),...e.monte],n),c=e=>i.flatMap((n,r)=>n>0&&!e.some(e=>t[r]?.has(e))?[r]:[]),l=s.map(e=>({pedra:e,n:c(e).length})).sort((e,t)=>e.n-t.n),u=e.monte.length,d=[];for(let{pedra:e}of l){let t=c(e),r=t.reduce((e,t)=>e+i[t],0),s=M(r+u,n);if(r+u===0){d.push(e);continue}if(s>=r){o.push(e),--u;continue}let l=s,f=t.find(e=>(l-=i[e])<0);a[f].push(e),i[f]=i[f]-1}for(let e of d){let t=i.findIndex(e=>e>0);t<0?o.push(e):(a[t].push(e),i[t]=i[t]-1)}return{...e,maos:a,monte:o,mesa:[...e.mesa],lances:[...e.lances]}}var wA=e=>({...e,maos:e.maos.map(e=>[...e]),monte:[...e.monte],mesa:[...e.mesa],lances:[...e.lances]}),TA=60;function EA(e,t,n){let r=iA(e.vez),i=bA(e),a=t.map(()=>0);for(let o=0;o<TA;o+=1){let o=CA(e,i,n);t.forEach((e,t)=>{let i=wA(o);for(fA(i,e);i.fim===null;){let e=lA(i);e.length===0?gA(i):fA(i,SA(i,e,n))}let{lado:s,batida:c}=i.fim;s!==null&&(a[t]=a[t]+(s===r?1:-1)*nA[c])})}return t[a.indexOf(Math.max(...a))]}function ej(e,t,n){let r=lA(e);return r.length===0?null:r.length===1?r[0]:t===`facil`?r[M(r.length,n)]:t===`medio`?SA(e,r,n):EA(e,r,n)}var tj=6,nj=3;function rj(e,t){let n=t,r=0,i=1,a=0;return e.map(e=>{let t=oA(e)?1:2;if(a===0&&i*n+t<=tj){let a={pedra:e,x:n+i*t/2,y:r,giro:(i>0?0:180)+(oA(e)?90:0)};return n+=i*t,a}let o={pedra:e,x:n+i/2,y:r+.5+a*2,giro:90};return(a+=1)===2&&(a=0,r+=nj,i=-i),o})}function ij({mesa:e,esquerda:t}){let n=e[t];if(n===void 0)return[];let r=oA(n),i=r?.5:1;return[...rj(e.slice(0,t).reverse().map(([e,t])=>[t,e]),i).map(({pedra:[e,t],x:n,y:r,giro:i})=>({pedra:[t,e],x:-n,y:-r,giro:i})).reverse(),{pedra:n,x:0,y:0,giro:r?90:0},...rj(e.slice(t+1),i)]}function aj(e,t,n){let[r,i]=t;if(n===`direita`){let n=e.mesa.at(-1)?.[1]===r||e.mesa.length===0?t:[i,r];return ij({mesa:[...e.mesa,n],esquerda:e.esquerda}).at(-1)}return ij({mesa:[e.mesa[0]?.[0]===i?t:[i,r],...e.mesa],esquerda:e.esquerda+1})[0]}function oj({x:e,y:t,giro:n}){let[r,i]=n%180==0?[2,1]:[1,2];return[e-r/2,t-i/2,r,i]}function sj(e){let t=e.map(oj),n=.5,r=Math.min(-6,...t.map(([e])=>e))-n,i=Math.max(tj,...t.map(([e,,t])=>e+t))+n,a=Math.min(-3,...t.map(([,e])=>e))-n,o=Math.max(3,...t.map(([,e,,t])=>e+t))+n;return`${r} ${a} ${i-r} ${o-a}`}var cj={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},lj=[{nome:`Gato`,artigo:`O`,cara:i4},{nome:`Cachorro`,artigo:`O`,cara:a4},{nome:`Coruja`,artigo:`A`,cara:o4}],uj={simples:`Batida simples`,carroça:`Batida de carroça`,"lá-e-lô":`Batida lá-e-lô, com a pedra que servia nas duas pontas`,cruzada:`Batida cruzada, com a carroça que servia nas duas pontas`,trancada:`Ninguém mais tinha pedra que servisse`},dj=900,fj=null,pj;function mj(){fj=null,clearTimeout(pj),pj=void 0}function hj(e,t,n){Tk(function(e,t,n){return{...yA(t,null,n),nivel:e,jogadores:t,placar:[0,0]}}(e,t,Math.random)),mj(),y(`domino/jogar`),n()}var gj=e=>lj[e-1],_j=e=>`${gj(e).artigo} ${gj(e).nome}`,vj=([e,t])=>`${e} e ${t}`;function yj(e,t){if(fj=null,mA(e)&&e.fim?.lado===0){let t=j(Ck),n=`${e.jogadores}-${e.nivel}`;k(Ck,{...t,[n]:(t[n]??0)+1}),I()}Tk(e),t()}function bj(e,t){e.fim===null&&e.vez!==0&&pj===void 0&&(pj=setTimeout(()=>{pj=void 0;let n=ej(e,e.nivel,Math.random);n===null?_A(e):hA(e,n),yj(e,t)},dj))}function xj(e,t,n){e.vez===0&&hA(e,t)&&yj(e,n)}function Sj(e,t,n){if(e.vez!==0)return;let r=lA(e).filter(e=>aA(e.pedra,t)),i=r[0];if(r.length===1&&i!==void 0){xj(e,i,n);return}let a=fj!==null&&aA(fj,t);fj=r.length===0||a?null:t,n()}function Cj(e){let t=wk(),n=Ek(),r=j(Ck);return R({jogo:`domino`,classe:`do`,nome:`Dominó`,regra:`Encoste a pedra na ponta de número igual e acabe com as suas primeiro. Ganha quem chega a 6 pontos: a batida simples vale 1, a de carroça 2, a lá-e-lô 3 e a cruzada 4.`,continuar:t!==null&&!mA(t)&&t.lances.length>0?{href:`#/domino/jogar`,texto:`Continuar: ${cj[t.nivel]}, ${t.placar[0]} × ${t.placar[1]}`}:null,antes:S`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="do__quantos jg__largura">
        ${[{n:2,texto:`Dois`,detalhe:`contra o Gato`},{n:4,texto:`Quatro`,detalhe:`você e o Cachorro`}].map(({n:t,texto:r,detalhe:i})=>S`<button
              type="button"
              class="jg__botao"
              data-jogadores=${t}
              aria-pressed=${n===t}
              @click=${()=>{eA(t),e()}}
            >
              ${r}<small>${i}</small>
            </button>`)}
      </div>`,escolhas:Object.keys(cj).map(t=>{let i=r[`${n}-${t}`]??0;return{id:t,nome:cj[t],detalhe:i===0?`nenhuma vitória`:N(i,`vitória`,`vitórias`),escolher:()=>hj(t,n,e)}})})}function wj(e,t){if(e.fim!==null)return e.fim.quem===t?`Bati!`:``;let n=e.lances.findLast(e=>e.quem===t);if(n===void 0||e.vez===t)return``;if(`passou`in n)return`Passei`;let r=e.lances.at(e.lances.lastIndexOf(n)-1);return r!==void 0&&`comprou`in r&&r.quem===t?`Comprei ${r.comprou}`:``}function Tj(e,t){let{nome:n,cara:r}=gj(t),i=e.maos[t],a=wj(e,t);return S`<li
    class="do__cadeira"
    data-quem=${t}
    data-pedras=${i.length}
    aria-current=${e.fim===null&&e.vez===t?`true`:w}
  >
    <svg viewBox="-42 -42 84 76" aria-hidden="true">${r}</svg>
    <span>
      <strong>${n}</strong>
      <small
        >${e.fim===null?N(i.length,`pedra`,`pedras`):N(sA(i),`ponto`,`pontos`)}${iA(t)===0?`, parceiro`:``}</small
      >
    </span>
    ${a===``?w:S`<em class="do__balao">${a}</em>`}
  </li>`}var Ej=({x:e,y:t,giro:n})=>`translate(${e} ${t}) rotate(${n}) scale(0.02)`,eM=([e,t])=>`${Math.min(e,t)}-${Math.max(e,t)}`;function tM(e,t){let n=ij(e),r=e.lances.findLast(e=>`pedra`in e),i=fj===null||e.vez!==0?[]:lA(e).filter(e=>fj!==null&&aA(e.pedra,fj)).flatMap(t=>{let n=aj(e,t.pedra,t.ponta);return n===void 0?[]:[{jogada:t,lugar:n}]});return S`<svg
    class="do__mesa"
    viewBox=${sj([...n,...i.map(({lugar:e})=>e)])}
    role="group"
    aria-label=${e.mesa.length===0?`A mesa, vazia.`:`A mesa: ${N(e.mesa.length,`pedra`,`pedras`)}, com as pontas ${e.mesa[0]?.[0]} e ${e.mesa.at(-1)?.[1]}.`}
    data-pedras=${e.mesa.length}
  >
    ${dS(n,({pedra:e})=>eM(e),e=>C`<g class="do__posta"
        ?data-ultima=${r!==void 0&&`pedra`in r&&aA(r.pedra,e.pedra)}
        ><g transform=${Ej(e)}>${md(e.pedra)}</g></g>`)}
    ${i.map(({jogada:n,lugar:r})=>{let[i,a,o,s]=oj(r);return C`<g class="do__ponta" role="button" tabindex="0" data-ponta=${n.ponta}
        aria-label=${`Pôr na ponta da ${n.ponta}`}
        @click=${()=>xj(e,n,t)}
        @keydown=${r=>{(r.key===`Enter`||r.key===` `)&&(r.preventDefault(),xj(e,n,t))}}>
        <g transform=${Ej(r)}>${md(r.pedra)}</g>
        <rect x=${i-.12} y=${a-.12} width=${o+.24} height=${s+.24} rx="0.28"></rect></g>`})}
  </svg>`}function nM(e,t){let n=e.maos[0],r=e.vez===0?lA(e).map(e=>eM(e.pedra)):[];return S`<div class="do__mao jg__largura" style=${`--colunas:${n.length<=7?n.length:Math.ceil(n.length/2)}`} role="group" aria-label="A sua mão">
    ${n.map(n=>{let i=r.includes(eM(n));return S`<button
        type="button"
        class="do__pedra"
        data-pedra=${eM(n)}
        aria-label=${`Pedra ${vj(n)}${i?`, serve`:``}`}
        aria-pressed=${fj!==null&&aA(fj,n)}
        ?data-serve=${i}
        ?disabled=${!i}
        @click=${()=>Sj(e,n,t)}
      >
        <svg viewBox="-26 -51 52 102" aria-hidden="true">
          <g transform="rotate(90)">${md(n)}</g>
        </svg>
      </button>`})}
  </div>`}function rM(e,t){return e.vez===0?fj===null?t?e.monte.length>0?`Nenhuma pedra sua serve: compre do monte.`:`Nenhuma pedra sua serve: passe a vez.`:e.mesa.length===0?e.saida===null?`Você sai, com a pedra que quiser.`:`Você sai, com a pedra ${vj(e.saida)}.`:`A sua vez.`:`Ela serve nas duas pontas: toque na que você quer.`:`${_j(e.vez)} está pensando…`}function iM(e,t){let{batida:n,quem:r,lado:i}=e.fim,a=e.jogadores===4,o=i===0,s=i===null?`As mãos empataram, e ninguém marcou.`:`${N(nA[n],`ponto`,`pontos`)} para ${o?a?`a sua dupla`:`você`:a?`a outra dupla`:`o Gato`}.`,c=r===null?`Mesa trancada`:r===0?`Você bateu`:`${_j(r)} bateu`;return mA(e)?B(o?a?`A sua dupla ganhou!`:`Você ganhou!`:a?`A outra dupla ganhou`:`O Gato ganhou`,`${c}: ${s} A partida ficou em ${e.placar[0]} a ${e.placar[1]}.`,`Jogar outra`,()=>hj(e.nivel,e.jogadores,t),o?{jogo:`domino`,texto:`Ganhei ${a?`em dupla com o Cachorro`:`do Gato`} no Dominó, no ${cj[e.nivel]}: ${e.placar[0]} a ${e.placar[1]}.`}:null):B(r===0?`${c}!`:c,`${uj[n]}. ${s}`,`Próxima rodada`,()=>{Tk(function(e,t){let n=e.fim?.quem??null;return{...yA(e.jogadores,n,t),nivel:e.nivel,jogadores:e.jogadores,placar:e.placar}}(e,Math.random)),t()})}function aM(e,t){bj(e,t);let n=e.fim===null&&e.vez===0&&lA(e).length===0,r=e.monte.length>0;return S`<main class="jg do" data-jogo="domino">
    ${L(`#/domino`,`Menu`,`${e.placar[0]} × ${e.placar[1]}`,`até 6`)}
    <ul class="do__cadeiras jg__largura">
      ${e.maos.slice(1).map((t,n)=>Tj(e,n+1))}
    </ul>
    ${tM(e,t)} ${nM(e,t)}
    ${e.fim===null?S`<p class="jg__aviso jg__largura" role="status">${rM(e,n)}</p>
            <div class="jg__acoes jg__largura">
              ${z(`comprar`,e.jogadores===4||!r?`Passar`:`Comprar (${e.monte.length} no monte)`,()=>{_A(e)&&yj(e,t)},{desligado:!n,icone:r?`subir`:`passar`})}
            </div>`:iM(e,t)}
  </main>`}var oM={id:`domino`,nome:`Dominó`,frase:`Contra o Gato, ou em dupla com o Cachorro.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?wk():null;return n===null?Cj(t):aM(n,t)},esquecer:mj},sM=`jogos_escondido_partida`,cM=`jogos_escondido_galeria`,lM=`jogos_escondido_tempos`,uM=()=>O(sM),dM=e=>k(sM,e),fM=()=>O(cM)??[],pM={facil:8,medio:10,dificil:12},mM=e=>gd.filter(t=>t.linhas.length===pM[e]);function hM(e,t=!1){return e.linhas.flatMap(e=>t?[...e].reverse():[...e])}var gM=e=>gd.find(t=>t.nome===e.figura)??mM(e.nivel)[0],_M=e=>hM(gM(e),e.virada).map(e=>e!==`.`);function vM(e){let t=Array.from({length:e},(e,t)=>t);return[...t.map(n=>t.map(t=>n*e+t)),...t.map(n=>t.map(t=>t*e+n))]}function yM(e){let t=[];return e.forEach((n,r)=>{n&&(r>0&&e[r-1]?t.push(t.pop()+1):t.push(1))}),t}var bM=(e,t)=>vM(t).map(t=>yM(t.map(t=>e[t]))),xM=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);function SM(e,t){return vM(pM[e.nivel]).map((n,r)=>xM(yM(n.map(t=>e.casas[t]===1)),t[r]))}var CM=e=>SM(e,bM(_M(e),pM[e.nivel])).every(Boolean);function wM(e,t){let n=t.length,[r,i]=[Array.from({length:n},()=>!1),Array.from({length:n},()=>!1)],a=new Map,o=(s,c)=>{let l=s*16+c,u=a.get(l);if(u!==void 0)return u;let d=!1;if(s>=n)d=c===e.length;else{t[s]!==1&&o(s+1,c)&&(d=!0,i[s]=!0);let a=e[c];if(a!==void 0&&s+a<=n&&t[s+a]!==1&&t.slice(s,s+a).every(e=>e!==2)&&o(Math.min(s+a+1,n),c+1)){d=!0;for(let e=s;e<s+a;e+=1)r[e]=!0;s+a<n&&(i[s+a]=!0)}}return a.set(l,d),d};return o(0,0)?t.map((e,t)=>r[t]&&i[t]?0:r[t]?1:2):[...t]}function TM(e){let t=pM[e.nivel],n=_M(e),r=e.casas.findIndex((e,t)=>n[t]?e===2:e===1);if(r>=0)return{casa:r,trilho:null};let i=bM(n,t),a=[...e.casas];for(;;){let e=null,n=!1;if(vM(t).forEach((t,r)=>{let o=wM(i[r],t.map(e=>a[e]));t.forEach((t,i)=>{a[t]===0&&o[i]!==0&&(o[i]===1?e??={casa:t,trilho:r}:(a[t]=2,n=!0))})}),e!==null||!n)return e}}function EM(e,t,n){let r=t.filter(t=>e.casas[t]!==n);if(r.length===0)return!1;e.historico.push(r.map(t=>[t,e.casas[t]]));for(let t of r)e.casas[t]=n;return!0}var eN={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},tN={facil:4,medio:5,dificil:4},nN=.58,rN=null,iN=!1,aN=null,oN=``,sN=!1,cN=!1;function lN(){rN=null,iN=!1,aN=null,oN=``,cN=sN=!1}function uN(e,t){dM(function(e,t,n){let r=mM(e),i=r.filter(e=>!t.includes(e.nome)),a=i.length>0?i:r;return{nivel:e,figura:a[M(a.length,n)].nome,virada:n()<.5,casas:Array.from({length:pM[e]**2},()=>0),historico:[],dicas:0,segundos:0}}(e,fM(),Math.random)),lN(),y(`escondido/jogar`),t()}function dN(e,t){CM(e)&&(e.casas=e.casas.map(e=>e===1?e:0),e.historico=[],cN=function(e){let t=fM();return!t.includes(e)&&(k(cM,[...t,e]),!0)}(e.figura),e.dicas===0&&(sN=fm(lM,e.nivel,e.segundos)),I()),dM(e),t()}var fN=(e,t,n)=>{let r=n?2:1;return e.casas[t]===r?0:r},pN=(e,t)=>{let n=document.elementFromPoint(e,t)?.closest(`.es__casa`);return n?Number(n.dataset.i):null};function mN(e,t,n){let r=pM[e.nivel],[i,a]=[t.de%r,Math.floor(t.de/r)],[o,s]=[n%r,Math.floor(n/r)],c=Math.abs(o-i)>=Math.abs(s-a),l=c?o-i:s-a;return Array.from({length:Math.abs(l)+1},(e,t)=>{let n=t*Math.sign(l);return c?a*r+i+n:(a+n)*r+i}).filter(n=>e.casas[n]===t.antes)}function hN(e,t,n){if(CM(e)||!t.isPrimary||t.button!==0&&t.button!==2)return;let r=pN(t.clientX,t.clientY);r!==null&&(t.currentTarget.setPointerCapture(t.pointerId),rN={de:r,valor:fN(e,r,iN||t.button===2),antes:e.casas[r],casas:[r]},aN=null,oN=``,n())}function gN(e,t,n){if(rN===null||!t.isPrimary)return;let r=pN(t.clientX,t.clientY);r!==null&&(rN.casas=mN(e,rN,r),n())}function _N(e,t){if((aN=TM(e))===null)return;let n=pM[e.nivel];(function(e,t){e.dicas+=1,EM(e,[t.casa],+!!_M(e)[t.casa])})(e,aN),oN=aN.trilho===null?`Aqui havia um engano, e ele foi desfeito.`:aN.trilho<n?`A linha ${aN.trilho+1} já entrega esta casa.`:`A coluna ${aN.trilho-n+1} já entrega esta casa.`,dN(e,t)}function vN(){let e=new Set(fM());return S`<h2 class="jg__largura">A sua galeria: ${e.size} de ${gd.length}</h2>
    <ul class="es__galeria jg__largura">
      ${gd.map(t=>S`<li ?data-achada=${e.has(t.nome)}>
            ${e.has(t.nome)?function(e){let t=e.linhas.length;return S`<svg viewBox="0 0 ${t} ${t}" role="img" aria-label=${e.nome}>
    ${hM(e).map((e,n)=>e===`.`?w:C`<rect x=${n%t} y=${Math.floor(n/t)} width="1.03" height="1.03" fill=${hd[e]}></rect>`)}
  </svg>`}(t):S`<span aria-label="ainda escondida">?</span>`}
          </li>`)}
    </ul>`}function yN(e){let t=uM(),n=j(lM);return R({jogo:`escondido`,classe:`es`,nome:`Desenho Escondido`,regra:`Os números dizem quantas casas seguidas se pintam em cada linha e em cada coluna, na ordem. Entre um trecho e outro sobra ao menos uma casa vazia. Pinte as certas, e o desenho aparece. Nunca é preciso chutar.`,continuar:t!==null&&!CM(t)&&t.casas.some(e=>e!==0)?{href:`#/escondido/jogar`,texto:`Continuar: ${eN[t.nivel]}`}:null,escolhas:Object.keys(pM).map(t=>{let r=n[t];return{id:t,nome:eN[t],detalhe:r===void 0?`${pM[t]} por ${pM[t]}`:A(r),escolher:()=>uN(t,e)}}),extra:d7([fM().length],vN)})}var bN=e=>e.length===0?`nenhuma`:e.join(` e `),xN={0:`em branco`,1:`pintada`,2:`com xis`};function SN(e,t){let n=pM[e.nivel],r=bM(_M(e),n),i=SM(e,r),a=i.every(Boolean),o=hM(gM(e),e.virada),s=new Set(rN?.casas),c=tN[e.nivel],l=e=>Math.max(1,...r.slice(e,e+n).map(e=>e.length))*nN+.2,[u,d]=[l(0),l(n)],f=e=>S`<span
      class="es__pista"
      ?data-coluna=${e>=n}
      ?data-bate=${i[e]&&!a}
      ?data-dica=${aN?.trilho===e}
      aria-label=${`${e<n?`Linha`:`Coluna`} ${e%n+1}: ${bN(r[e])}`}
      >${r[e].map(e=>S`<b>${e}</b>`)}</span
    >`;return S`<main class="jg es" data-jogo="escondido">
    ${L(`#/escondido`,`Menu`,eN[e.nivel],A(e.segundos))}
    <div
      class="es__folha jg__toque"
      style=${`--casas:${u+n};--razao:${(u+n)/(d+n)};grid-template:${d}fr repeat(${n}, 1fr) / ${u}fr repeat(${n}, 1fr)`}
      ?data-pronta=${a}
      @pointerdown=${n=>hN(e,n,t)}
      @pointermove=${n=>gN(e,n,t)}
      @pointerup=${()=>function(e,t){let n=rN;rN=null,n!==null&&(EM(e,n.casas,n.valor),dN(e,t))}(e,t)}
      @pointercancel=${()=>{rN=null,t()}}
      @contextmenu=${e=>e.preventDefault()}
    >
      <span></span>
      ${Array.from({length:n},(e,t)=>f(n+t))}
      ${Array.from({length:n},(t,r)=>[f(r),...Array.from({length:n},(t,i)=>{let l=r*n+i,u=s.has(l)&&rN!==null?rN.valor:e.casas[l];return S`<button
            type="button"
            class="es__casa"
            tabindex=${a?-1:0}
            aria-label=${`Linha ${r+1}, coluna ${i+1}: ${xN[u]}`}
            data-i=${l}
            data-tem=${u}
            ?data-divide-x=${i%c===0&&i>0}
            ?data-divide-y=${r%c===0&&r>0}
            ?data-dica=${aN?.casa===l&&!a}
            style=${a?`--cor:${hd[o[l]]??`transparent`};--espera:${(i+r)*45}ms`:w}
          ></button>`})])}
    </div>
    ${a?B(`É ${e.figura}!`,`Em ${A(e.segundos)}${sN?`, o seu melhor tempo`:``}.${cN?` Já está na galeria, com ${N(fM().length,`desenho`,`desenhos`)}.`:``}`,`Descobrir outro`,()=>uN(e.nivel,t),{jogo:`escondido`,texto:`Descobri um Desenho Escondido no ${eN[e.nivel]} em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${oN}</p>
            <div class="jg__acoes jg__largura">
              ${z(`xis`,`Marcar xis`,()=>{iN=!iN,oN=iN?`O xis lembra você de que ali não se pinta.`:``,t()},{ligado:iN})}
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){for(let[t,n]of e.historico.pop()??[])e.casas[t]=n})(e),aN=null,oN=``,dN(e,t)},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>_N(e,t))}
            </div>`}
  </main>`}var CN={id:`escondido`,nome:`Desenho Escondido`,frase:`Siga os números, pinte as casas e veja o que aparece.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?uM():null;return n===null?yN(t):SN(n,t)},esquecer:lN,bater:()=>{let e=uM();return e===null||rN!==null||CM(e)?!1:(e.segundos+=1,dM(e),!0)},tecla:(e,t)=>{let n=uM();if(n===null||CM(n))return!1;let r=document.activeElement?.closest(`.es__casa`),i=r?Number(r.dataset.i):null,a=C3(e);if(a!==null){let e=pM[n.nivel],t=i===null?0:x3(i,a,e,e)??i;return document.querySelector(`.es__casa[data-i="${t}"]`)?.focus(),!0}let o=e.toLowerCase()===`x`;return i===null||!(o||e===` `||e===`Enter`)?!1:(aN=null,oN=``,EM(n,[i],fN(n,i,o)),dN(n,t),!0)}},wN=`jogos_feira_partida`,TN=`jogos_feira_sobras`,EN=()=>O(wN),eP=e=>k(wN,e),tP=56,nP={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},rP=new Set,iP=e=>e.pedidos.map(e=>e.faltam),aP=-1,oP=e=>e.pedidos.every(e=>e.faltam===0),sP=e=>oP(e)||e.trocas===0,cP=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function lP(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===aP?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function uP(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function dP(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<tP;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function fP(e,t){let n=new Set,r=new Map,i=lP(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:aP,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return dP(e,n),{saem:n,nascem:r}}function pP(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=fP(e,[t,n]);return r.saem.size===0?null:r}return dP(e,a),{saem:a,nascem:new Map}}var mP=(e,t,n)=>cP(t,n)&&pP(uP(e,t,n),t,n)!==null;function hP(e){let t=[];for(let n=0;n<tP;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<tP&&mP(e,n,r)&&t.push([n,r]);return t}function gP(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:M(t,n)};while(_P(r));if(lP(r).length===0&&hP(r).length>0)return r}}function _P(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function vP(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<tP;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:M(nP[e.nivel].produtos,i)}:s[t-c]}return a}function yP(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=nP[e],o=Array.from({length:tP},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(M(n,t));return{nivel:e,banca:gP(o,n,t),proxima:tP,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}function bP(e,t,n,r){if(sP(e)||!cP(t,n))return null;let i=uP(e.banca,t,n),a=pP(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:iP(e)}),i=vP(e,i,a,r),a=fP(i,[])}return o.push({banca:i,somem:rP,faltam:iP(e)}),hP(i).length===0&&(i=gP(i,nP[e.nivel].produtos,r),o.push({banca:i,somem:rP,faltam:iP(e)})),e.banca=i,o}function xP(e){let t=null,n=-1;for(let[r,i]of hP(e.banca)){let a=uP(e.banca,r,i),{saem:o,nascem:s}=pP(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}var SP={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},CP=260,wP=200,TP=.45,EP=.5,eF=null,tF=null,nF=0,rF=null,iF=null,aF=null,oF=null,sF=``,cF=!1;function lF(){clearTimeout(nF),oF=aF=iF=rF=tF=eF=null,sF=``,cF=!1}function uF(e,t){eP(yP(e,Math.random)),lF(),y(`feira/jogar`),t()}var dF=e=>new Set(e.map(e=>e.id));function fF(e,t,n,r){let[i,...a]=e;i===void 0?(eF=null,n(),r()):(eF={banca:i.banca,somem:new Set,faltam:t},r(),nF=window.setTimeout(()=>{tF=dF(i.banca),i.somem.size===0?fF(a,i.faltam,n,r):(eF=i,r(),nF=window.setTimeout(()=>fF(a,i.faltam,n,r),wP))},CP))}function pF(e,t,n){if(s6())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}function mF(e,t,n,r){if(eF!==null||sP(e))return;let i=iP(e);tF=dF(e.banca);let a=bP(e,t,n,Math.random);if(iF=null,r(),a===null){sF=`Essa troca não junta três iguais.`,pF(e,t,n);return}oF=null,sF=``,eP(e),oP(e)&&e.dicas===0&&(cF=pm(TN,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{oP(e)?I():o&&!sP(e)&&(sF=`Não havia mais troca: a banca foi misturada.`)};s6()?s():fF(a,i,s,r)}function hF(e,t,n){iF!==null&&cP(iF,t)?mF(e,iF,t,n):(iF=iF===t?null:t,sF=``,n())}function gF(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}function _F(e,t){if(t.button!==0||!t.isPrimary||eF!==null||sP(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=gF(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));aF=null,rF={casa:a*7+i,x:n,y:r}}function vF(e,t,n){if(rF===null||!t.isPrimary)return;let[r,i]=gF(t),a=r-rF.x,o=i-rF.y;if(Math.max(Math.abs(a),Math.abs(o))<TP)return;let{casa:s}=rF;rF=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*EP,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||mF(e,s,f*7+d,n)}var yF=e=>S`<svg viewBox="-50 -50 100 100" aria-hidden="true">${bd(e)}</svg>`;function bF(e){let t=EN(),n=j(TN);return R({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!sP(t)&&t.trocas<nP[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${SP[t.nivel]}`}:null,escolhas:Object.keys(nP).map(t=>{let r=n[t],{pedidos:i,trocas:a}=nP[t];return{id:t,nome:SP[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>uF(t,e)}}),extra:S`<ul class="fe__forcas jg__largura">
      <li>
        ${yF({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${yF({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}var xF=e=>e?.forca===`sacola`?`sacola`:`${_d[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`;function SF({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)tF===null||tF.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return dS(n,({peca:e})=>e.id,({peca:e,casa:n})=>S`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??w}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${iF===n}
        ?data-cursor=${aF===n}
        ?data-dica=${oF?.includes(n)??!1}
        style=${`--queda:${tF?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${d7([e.tipo,e.forca],()=>yF(e))}</i
      >`)}function CF(e,t){let n=eF??{banca:e.banca,somem:new Set,faltam:iP(e)},r=sP(e)&&eF===null,i=iF??aF;return S`<main class="jg fe" data-jogo="feira">
    ${L(`#/feira`,`Menu`,N(e.trocas,`troca`,`trocas`),SP[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return S`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${yF({tipo:e})}
          <span aria-label=${`${_d[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${xF(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${iF===null?``:`, escolhida`}`}`}
      ?data-ocupada=${eF!==null}
      @pointerdown=${t=>_F(e,t)}
      @pointermove=${n=>vF(e,n,t)}
      @pointerup=${()=>function(e,t){let n=rF;rF=null,n!==null&&hF(e,n.casa,t)}(e,t)}
      @pointercancel=${()=>{rF=null}}
    >
      ${SF(n)}
    </div>
    ${r?oP(e)?B(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${N(e.trocas,`troca`,`trocas`)} de sobra`}${cF?`, o seu recorde`:``}.`,`Outro pedido`,()=>uF(e.nivel,t),{jogo:`feira`,texto:`Atendi o pedido da Feira no ${SP[e.nivel]}, ${e.trocas===0?`na última troca`:`com ${N(e.trocas,`troca`,`trocas`)} de sobra`}.`}):B(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${_d[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>uF(e.nivel,t)):S`<p class="jg__aviso jg__largura" role="status">${sF}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,`Dica`,()=>function(e,t){eF===null&&(oF=xP(e),iF=null,sF=`Troque as duas que brilham.`,e.dicas+=1,eP(e),t())}(e,t),{desligado:eF!==null})}
            </div>`}
  </main>`}var wF={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?EN():null;return n===null?bF(t):CF(n,t)},esquecer:lF,tecla:(e,t)=>{let n=EN();if(n===null||eF!==null||sP(n))return!1;if(e===`Enter`||e===` `)return aF===null||document.activeElement?.matches(`a, button`)?!1:(hF(n,aF,t),!0);let r=C3(e);if(r===null)return!1;let i=aF??31,a=aF===null?i:x3(i,r,7,8);return a===null||(aF=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),iF!==null&&cP(iF,a)&&mF(n,iF,a,t),t()),!0}},TF=`jogos_fliperama_recordes`,EF=[`esquerda`,`direita`],eI=1800,tI=`normal`,V=null,nI=null,rI=new Map;function iI(){nI?.parar(),V=nI=null,rI.clear()}var aI=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function oI(e,t){if(V===null||V.parada||op(V.partida))return;let n=V.partida;V.recado!==null&&(V.recado.falta-=e)<=0&&(V.recado=null);for(let t of wp(n,e,Math.random))V.recado={texto:aI(t,n),falta:eI},t===`festa`&&I();op(n)&&(V.recado=null,V.recorde=pm(TF,n.ritmo,n.pontos),V.recorde&&I()),t()}function sI(e){iI(),V={partida:ap(tI),parada:!1,recorde:!1,recado:null},nI=o5(t=>oI(t,e),()=>{V!==null&&(V.parada=!0),rI.clear(),cI(),e()}),e()}function cI(){if(V===null)return;let e=new Set(rI.values());for(let t of EF)up(V.partida,t,e.has(t))}function lI(e,t){V===null||V.parada||op(V.partida)||(rI.set(e,t),cI(),function(e){e.pronta&&!op(e)&&(e.puxada??=0)}(V.partida))}function uI(e){rI.delete(e)&&V!==null&&(cI(),V.parada||fp(V.partida))}function dI(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),lI(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}function fI(e){let t=j(TF);return R({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(pf).map(n=>{let r=t[n];return{id:n,nome:pf[n].nome,detalhe:`${pf[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${rs(r)}`,escolher:()=>function(e,t){iI(),tI=e,y(`fliperama/jogar`),t()}(n,e)}}),extra:S`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${im}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${rm(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}var pI=ff.map(e=>C`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),mI=e=>EF.map(t=>{let{eixo:n,ponta:r}=lp(e,t);return C`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${Ed.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),hI=(e,t)=>C`<circle class="fl__bola" cx=${e} cy=${t} r=${xd}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`;function gI(e){let t=cp(e),n=wd.y+xd+t*7;return C`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!op(e)?hI(wd.x,n-xd):``}`}var _I=e=>C`
  ${of.map(([t,n],r)=>C`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${im}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${sf.map((t,n)=>C`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${cf.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${tm}
  </g>
  <g transform=${`translate(${lf.x} ${lf.y})`}>${rm(e.acesa)}</g>
  ${rf.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return C`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${af-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${em(r,i)}</g>`})}`;function vI(e){V===null&&sI(e);let t=V,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!op(n)?`Segure e solte para lançar`:null);return S`<main class="jg fl" data-jogo="fliperama">
    ${L(`#/fliperama`,`Menu`,`${rs(n.pontos)} pontos`,`Bola ${sp(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${dI}
      @pointerup=${e=>uI(e.pointerId)}
      @pointercancel=${e=>uI(e.pointerId)}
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
          ${d7([],()=>am)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${d7([],()=>pI)} ${_I(n)} ${gI(n)} ${mI(n)}
          ${n.bolas.map(e=>hI(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${op(n)?w:S`<div class="fl__botoes">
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
    ${op(n)?B(`Acabaram as bolas`,`${rs(n.pontos)} pontos na velocidade ${pf[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>sI(e),{jogo:`fliperama`,texto:`Fiz ${rs(n.pontos)} pontos no Fliperama, na velocidade ${pf[n.ritmo].nome}.`}):w}
  </main>`}var yI={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},bI={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?vI(t):fI(t),esquecer:iI,tecla:e=>{let t=yI[e.toLowerCase()];return t!==void 0&&(rI.has(e.toLowerCase())||lI(e.toLowerCase(),t),!0)},teclaSolta:e=>uI(e.toLowerCase())},xI=`jogos_frutas_partida`,SI=`jogos_frutas_recordes`;function CI(){let e=O(xI);return e===null?null:{...e,sacode:e.sacode??0,recarga:e.recarga??0,socorreu:e.socorreu??!1}}var wI=e=>k(xI,e),TI=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],EI=TI.length-1,eL=5,tL=100,nL=-10,rL=5,iL=6,aL=28e-5,oL=.22,sL=.35,cL=160,lL=500,uL=3e3,dL=.5,fL=.008,pL=3,mL=1e3,hL=4,gL=7e-4,_L=3e-4,vL=600,yL=.0015,bL=e=>{let t=TI[e.tipo];return e.cresce<=0?t:t-(t-(TI[e.tipo-1]??t))*(e.cresce/cL)},xL=e=>e===EI?tL:(e+1)*(e+2)/2,SL=e=>({frutas:[],vez:0,proxima:M(eL,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,sacode:0,recarga:0,socorreu:!1,acabou:!1}),CL=(e,t,n)=>Math.min(n,Math.max(t,e));function wL(e,t){let n=TI[e.vez];e.mao=CL(t,n,100-n)}function TL(e){let t=TI[e.vez];return e.frutas.every(n=>n.vy>fL||Math.hypot(n.x-e.mao,n.y-11)>(t+bL(n))*.9)}function EL(e,t){if(e.acabou||e.espera>0||e.sacode>0||(wL(e,e.mao),!TL(e)))return!1;let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:CL(n,TI[e.vez],100-TI[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=M(eL,t),wL(e,e.mao),e.espera=lL,e.quieta=0,e.recarga=Math.max(0,e.recarga-1),!0}var eR=e=>!e.acabou&&e.sacode===0&&e.recarga===0&&e.frutas.length>0,tR=e=>e.sacode===0?0:Math.sin((1-e.sacode/mL)*Math.PI*2*hL),nR=e=>Math.max(0,...e.frutas.map(e=>e.acima));function rR(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=n,u=(e.f.x-e.x)*c+(e.f.y-e.y)*l-e.r*(e.f.a-e.a);t!==null&&(u-=(t.f.x-t.x)*c+(t.f.y-t.y)*l+t.r*(t.f.a-t.a));let d=sL*s,f=CL(u/(3*(a+o)),-d,d);e.f.x-=c*f*a,e.f.y-=l*f*a,e.f.a+=2*f*a/e.r,t!==null&&(t.f.x+=c*f*o,t.f.y+=l*f*o,t.f.a+=2*f*o/t.r)}function iR(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?rR(n,t,0,-1,o):rR(n,t,i/c,a/c,o-c)}n.f.x<n.r&&rR(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&rR(n,null,-1,0,n.f.x-(100-n.r)),n.f.y<n.r+nL&&rR(n,null,0,1,n.r+nL-n.f.y),n.f.y>140-n.r&&rR(n,null,0,-1,n.f.y-(140-n.r))}}function aR(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>bL(a)+bL(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=xL(a.tipo),a.tipo!==EI&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:cL,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}function oR(e){e.espera=Math.max(0,e.espera-rL);let t=tR(e),n=e.sacode===0?0:(1-t*t)*_L;e.sacode=Math.max(0,e.sacode-rL);let r=e.frutas.map(e=>{let r={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-rL),e.vx+=t*gL*rL,e.vy+=(aL-n)*rL,e.x+=e.vx*rL,e.y+=e.vy*rL,e.a+=e.va*rL;let i=bL(e);return{f:e,r:i,peso:i*i,...r}});for(let e=0;e<iL;e+=1)iR(r);let i=0;for(let{f:e,r:t,x:n,y:a,a:o}of r){e.x=CL(e.x,t,100-t),e.y=CL(e.y,t+nL,140-t),e.vx=(e.x-n)/rL,e.vy=(e.y-a)/rL,e.va=(e.a-o)/rL*.995;let r=Math.hypot(e.vx,e.vy);r>oL&&(e.vx*=oL/r,e.vy*=oL/r),i=Math.max(i,r)}let a=e.sacode===0&&i<fL&&r.every(({f:e})=>e.cresce===0);for(let{f:t,r:n}of r)t.y-n>=24?t.acima=0:e.sacode===0&&(t.acima+=a?rL:rL*dL);let o=aR(e),s=nR(e);if(e.sacode===0&&s===0)e.socorreu=!1;else if(o.length===0&&s>=3e3&&(a||s>=3e3*pL)){if(e.socorreu)e.acabou=!0;else{e.socorreu=!0,e.sacode=mL;for(let t of e.frutas)t.acima=0}}return e.quieta=o.length===0&&i<yL&&e.frutas.every(e=>e.acima===0)?e.quieta+rL:0,o}var sR=e=>!e.acabou&&(e.espera>0||e.sacode>0||e.frutas.length>0&&e.quieta<vL);function cR(e,t){let n=[];for(e.sobra+=t;e.sobra>=rL&&sR(e);)e.sobra-=rL,n.push(...oR(e));return sR(e)||(e.sobra=0),n}var lR=`caixote`,uR=4,dR=500,fR=null,pR=!1,mR=null;function hR(){mR?.parar(),fR=mR=null,pR=!1}function gR(e,t,n){if(!sR(e))return;let r=cR(e,t);e.acabou&&(pR=pm(SI,lR,e.pontos)),(r.length>0||e.acabou)&&wI(e),(pR||r.some(e=>e>=EI-1))&&I(),n()}function _R(e){hR(),wI(SL(Math.random)),y(`frutas/jogar`),e()}function vR(e,t){fR===null||fR.acabou||(wL(fR,e),t())}function yR(e){fR!==null&&EL(fR,Math.random)&&(wI(fR),e())}function bR(e){var t;fR!==null&&(t=fR,eR(t)&&(t.sacode=mL,t.recarga=12,t.quieta=0,1))&&(wI(fR),e())}function xR(e){if(e.acabou)return null;if(e.sacode>0)return e.socorreu?`Última chance: sacudindo!`:null;let t=nR(e);if(t<dR)return null;let n=Math.max(1,Math.ceil((uL-t)/1e3));return e.socorreu?`Ainda passa da linha: ${n}`:`Passou da linha: ${n}`}function SR(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var CR=()=>S`<div
    class="ft__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${um.map(e=>e.nome).join(`, `)}.`}
  >
    ${d7([],()=>um.map((e,t)=>dm(t)))}
  </div>`;function wR(e){let t=CI(),n=j(SI)[lR];return R({jogo:`frutas`,classe:`ft`,nome:`Frutas`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Sacuda o caixote para elas se ajeitarem. Se passarem da linha e não descerem nem sacudindo, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/frutas/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>_R(e)}],extra:CR()})}var TR=(e,t,n,r,i)=>C`<use
    href=${`#ft-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`;function ER(e){let t=fR??function(e){let t=CI()??SL(Math.random);return fR=t,mR=o5(n=>gR(t,n,e),e),t}(e),n=xR(t),r=TL(t),i=s6()?0:-tR(t);return S`<main class="jg ft" data-jogo="frutas">
    ${L(`#/frutas`,`Menu`,`${t.pontos} pontos`,S`<span class="ft__proxima" role="img" aria-label=${`Depois: ${um[t.proxima]?.nome}`}
        >Depois ${dm(t.proxima)}</span
      >`)}
    <div class="ft__lugar" style=${`transform:translateX(${i}%) rotate(${i*.7}deg)`}>
    <svg
      class="ft__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${um[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      ?data-sacudindo=${t.sacode>0}
      @pointerdown=${t=>vR(SR(t),e)}
      @pointermove=${t=>vR(SR(t),e)}
      @pointerup=${t=>{vR(SR(t),e),yR(e)}}
    >
      <defs>
        ${d7([],()=>um.map((e,t)=>C`<g id=${`ft-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="ft__limite" ?data-perigo=${n!==null} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0||t.sacode>0?w:C`<line class="ft__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              <g opacity=${r?1:.4}>${TR(t.vez,t.mao,11,TI[t.vez],0)}</g>`}
      ${t.frutas.map(e=>TR(e.tipo,e.x,e.y,bL(e),e.a))}
    </svg>
    <p class="ft__recado" role="status" ?data-vazio=${n===null}>${n??w}</p>
    </div>
    ${t.acabou?B(`O caixote encheu`,`${t.pontos} pontos${pR?`, o seu recorde`:``}. A maior fruta: ${um[t.maior]?.nome}.`,`De novo`,()=>_R(e),{jogo:`frutas`,texto:`Fiz ${t.pontos} pontos no Frutas. A maior fruta: ${um[t.maior]?.nome}.`}):S`<div class="ft__pe jg__largura">
            ${CR()}
            ${z(`sacudir`,t.recarga===0?`Sacudir`:`Sacudir em ${t.recarga}`,()=>bR(e),{desligado:!eR(t)})}
          </div>`}
  </main>`}var ez={id:`frutas`,nome:`Frutas`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?ER(t):wR(t),esquecer:hR,tecla:(e,t)=>{if(fR===null||fR.acabou||e===` `&&document.activeElement?.matches(`a, button`))return!1;if(e===` `||e===`ArrowDown`)yR(t);else if(e.toLowerCase()===`s`)bR(t);else if(e===`ArrowLeft`)vR(fR.mao-uR,t);else if(e===`ArrowRight`)vR(fR.mao+uR,t);else return!1;return!0}},tz=`jogos_jardim_partida`,nz=`jogos_jardim_tempos`,rz=()=>O(tz),iz=e=>k(tz,e),az={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},oz=40,sz=400,cz=55,lz,uz=!1,dz=null,fz=``,pz=!1,mz=0;function hz(){clearTimeout(lz),uz=!1,dz=null,fz=``,pz=!1,mz=0}function gz(e,t){iz(eh(e,Math.random)),hz(),y(`jardim/jogar`),t()}function _z(e,t,n){let r=nh(e);dz=null,fz=``,t();let i=[...nh(e)].filter(([e])=>!r.has(e)).map(([,e])=>e);mz=i.length===0?0:Math.min(...i),rh(e)&&(e.dicas===0&&(pz=fm(nz,e.nivel,e.segundos)),I()),iz(e),n()}function vz(e,t,n){rh(e)||_z(e,()=>{ah(e,t)||(fz=`Este está preso: segure de novo para soltar.`)},n)}function yz(e,t,n){rh(e)||(function(e,t){e.presos=e.presos.includes(t)?e.presos.filter(e=>e!==t):[...e.presos,t]}(e,t),fz=e.presos.includes(t)?`Preso: este não gira mais.`:`Solto.`,iz(e),n())}function bz(e){let t=rz(),n=j(nz);return R({jogo:`jardim`,classe:`jd`,nome:`Jardim`,regra:`Toque nos canos para girar, e leve a água da fonte a todas as flores. Nenhum cano sobra nem vaza. Segure o dedo para prender o que já está certo.`,continuar:t!==null&&!rh(t)&&(t.historico.length>0||t.dicas>0)?{href:`#/jardim/jogar`,texto:`Continuar: ${az[t.nivel]}`}:null,escolhas:Object.keys(hm).map(t=>{let r=n[t],{largura:i,altura:a}=hm[t];return{id:t,nome:az[t],detalhe:r===void 0?`${i*a} canos`:A(r),escolher:()=>gz(t,e)}})})}var xz=[`cima`,`direita`,`baixo`,`esquerda`];function Sz(e,t,n){let{largura:r}=hm[e.nivel],i=gm.flatMap((n,r)=>(th(e,t)&n)===0?[]:[xz[r]]),a=t===e.fonte?`Fonte`:ih(e,t)?`Flor`:`Cano`,o=e.presos.includes(t)?`, preso`:``;return`${a}, linha ${Math.floor(t/r)+1}, coluna ${t%r+1}: abre para ${i.join(` e `)}, ${n?`com água`:`sem água`}${o}`}var Cz=C`${[-15,15].flatMap(e=>[-15,15].map(t=>C`<circle cx=${e} cy=${t} r="2.3" fill="#ffd83d" stroke="#8a5a00"></circle>`))}`;function wz(e,t,n,r,i){let{largura:a}=hm[e.nivel],[o,s]=[t%a,Math.floor(t/a)],c=n!==void 0,l=c?Math.max(0,n-mz)*cz:0,u=e.presos.includes(t);return C`<g class="jd__casa" role="button" tabindex=${r?-1:0} data-casa=${t}
      data-giros=${e.giros[t]} ?data-par=${(o+s)%2==0} ?data-molhada=${c}
      ?data-preso=${u} ?data-dica=${dz===t}
      transform=${`translate(${(o+.5)*oz} ${(s+.5)*oz})`}
      style=${`--atraso:${l}ms`} aria-label=${Sz(e,t,c)}
      @click=${()=>{uz||vz(e,t,i),uz=!1}}
      @pointerdown=${n=>{uz=!1,clearTimeout(lz),n.button===0&&(lz=setTimeout(()=>{uz=!0,yz(e,t,i)},sz))}}
      @pointerup=${()=>clearTimeout(lz)}
      @pointerleave=${()=>clearTimeout(lz)}
      @pointercancel=${()=>clearTimeout(lz)}
      @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&yz(e,t,i)}}>
    <rect class="jd__terra" x="-20" y="-20" width="40" height="40"></rect>
    <g class="jd__cano" style=${`transform:rotate(${e.giros[t]*90}deg)`}>${ch(e.canos[t])}</g>
    ${u?Cz:w}
    ${t===e.fonte?lh:ih(e,t)?C`<g class="jd__botao">${_h(t)}</g><g class="jd__flor">${gh(t)}</g>`:w}
  </g>`}function Tz(e,t){let{largura:n,altura:r}=hm[e.nivel],i=nh(e),a=rh(e),o=e.canos.flatMap((t,n)=>ih(e,n)?[n]:[]);return S`<main class="jg jd" data-jogo="jardim">
    ${L(`#/jardim`,`Menu`,`${o.filter(e=>i.has(e)).length} de ${o.length} flores`,A(e.segundos))}
    <svg
      class="jd__canteiro"
      style=${`--proporcao:${n/r}`}
      viewBox="0 0 ${n*oz} ${r*oz}"
      role="group"
      aria-label=${`O canteiro, de ${r} linhas por ${n} colunas`}
      ?data-pronto=${a}
    >
      ${e.canos.map((n,r)=>wz(e,r,i.get(r),a,t))}
    </svg>
    ${a?B(`O jardim floriu!`,`Em ${A(e.segundos)}${pz?`, o seu melhor tempo`:``}.`,`Regar outro`,()=>gz(e.nivel,t),{jogo:`jardim`,texto:`Fiz as ${o.length} flores do Jardim abrirem no ${az[e.nivel]} em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${fz}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>_z(e,()=>function(e){let t=e.historico.pop();t!==void 0&&(e.giros[t]=e.giros[t]-1)}(e),t),{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=null;_z(e,()=>{n=oh(e)},t),dz=n,fz=`Este ficou no lugar certo, e preso.`}(e,t))}
            </div>`}
  </main>`}var Ez={id:`jardim`,nome:`Jardim`,frase:`Gire os canos e leve a água até todas as flores abrirem.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?rz():null;return n===null?bz(t):Tz(n,t)},esquecer:hz,bater:()=>{let e=rz();return e===null||rh(e)?!1:(e.segundos+=1,iz(e),!0)},tecla:(e,t)=>{let n=rz(),r=document.activeElement?.closest(`[data-casa]`);if(n===null||!r)return!1;let i=Number(r.dataset.casa);if(e===`Enter`||e===` `)vz(n,i,t);else if(e.toLowerCase()===`p`)yz(n,i,t);else return!1;return!0}},eB=`jogos_kobijong_partida`,tB=`jogos_kobijong_opcoes`,nB=`jogos_kobijong_tempos`,rB={relogio:!0,marcarPresas:!0,fundo:`musgo`},iB=()=>O(eB),aB=e=>k(eB,e),oB=()=>({...rB,...O(tB)}),sB=e=>k(tB,e);function cB(e){return new Set(e.fora.flat())}function lB(e){return e.faces.length-e.fora.length*2}function uB(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function dB(e,t){return e.flatMap((n,r)=>uB(e,t,r)?[r]:[])}function fB(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function pB(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=dB(e,r);if(t.length<2)break;let a=[fB(t,n),fB(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function mB(e,t){let n=pB(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(fB(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function hB(e,t){let n=new Map;for(let r of dB(e,cB(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function gB(e,t,n){let r=cB(t),i=pB(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=fB(a,n);t.faces[e]=i,t.faces[r]=i}return i}function _B(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var vB=_B([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),yB=_B([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),bB=_B([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),xB=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:vB},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:yB},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:bB}];function SB(e){let t=xB.find(t=>t.id===e)??xB[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var CB=.65,wB=null,TB=[],EB=``,eV=!1;function tV(){wB=null,TB=[],EB=``,eV=!1}function nV(e,t){let{mesa:n}=mB(SB(e).posicoes,Math.random);aB({tabuleiro:e,mesa:n,segundos:0}),tV(),y(`kobijong/jogar`),t()}var rV=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],iV=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function aV(e){let t=oB(),n=iB(),r=j(nB),i=n=>{sB({...t,...n}),e()};return R({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&lB(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${SB(n.tabuleiro).nome}, ${lB(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:xB.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${A(n)}`,escolher:()=>nV(t.id,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${iV.map(([e,n])=>_6(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${rV.map(([e,n])=>S`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}function oV(e,t){let{posicoes:n}=SB(e.tabuleiro);TB=[],EB=``,uB(n,cB(e.mesa),t)?wB===t?wB=null:wB===null||!function(e,t,n,r){return function(e,t,n,r){let i=cB(t);return n!==r&&t.faces[n]===t.faces[r]&&uB(e,i,n)&&uB(e,i,r)}(e,t,n,r)?(t.fora.push([n,r]),!0):!1}(n,e.mesa,wB,t)?wB=t:(u6(...[wB,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),wB=null,lB(e.mesa)===0&&(eV=fm(nB,e.tabuleiro,e.segundos),I())):EB=`Essa peça está presa.`}function sV(e,t,n){let{posicoes:r}=SB(e.tabuleiro),i=cB(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*CB,s=(Math.max(...r.map(e=>e.y))+2)*2+a*CB,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return S`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=h8[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return w;let f=uB(r,i,u),p=(a-l.z)*CB;return S`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${wB===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${TB.includes(u)}
        @click=${()=>{oV(e,u),aB(e),n()}}
      >
        ${f6(d.svg)}
      </button>`})}
  </div>`}function cV(e,t){let n=oB(),r=SB(e.tabuleiro),i=lB(e.mesa),a=i>0&&hB(r.posicoes,e.mesa)===null,o=n=>()=>{wB=null,TB=[],EB=``,n(),aB(e),t()};return S`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${L(`#/kobijong`,`Menu`,r.nome,S`<span data-restam=${i}>${N(i,`peça`,`peças`)}</span>${n.relogio?S`<br />${A(e.segundos)}`:w}`)}
    ${i===0?B(`Mesa limpa!`,`Em ${A(e.segundos)}${eV?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>nV(e.tabuleiro,t),{jogo:`kobijong`,texto:`Limpei a mesa do Kobijong em ${A(e.segundos)}.`}):S`${sV(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:EB}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,o(()=>(e.mesa.fora.pop(),void 0)),{desligado:e.mesa.fora.length===0})}
              ${z(`dica`,`Dica`,o(()=>{TB=hB(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${z(`embaralhar`,`Embaralhar`,o(()=>{gB(r.posicoes,e.mesa,Math.random)===null&&(EB=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}var lV=`jogos_ladrilhos_partida`,uV=`jogos_ladrilhos_recordes`,dV=()=>O(lV),fV=e=>k(lV,e),pV=[[`#`,[3,1,1]],[`##`,[6,3,2]],[`###`,[6,5,4]],[`##/#.`,[6,5,3]],[`##/##`,[5,5,4]],[`####`,[3,5,5]],[`###/#..`,[3,4,5]],[`###/..#`,[3,4,5]],[`###/.#.`,[2,4,5]],[`##./.##`,[1,3,4]],[`.##/##.`,[1,3,4]],[`#####`,[0,3,5]],[`###/###`,[0,3,5]],[`###/#../#..`,[0,3,5]],[`###/###/###`,[0,2,4]],[`###/.#./.#.`,[0,0,2]],[`.#./###/.#.`,[0,0,2]]],mV=e=>Array.from({length:e[0]?.length??0},(t,n)=>e.map(e=>e[n]).reverse().join(``));function hV(e){let t=new Set,n=e.split(`/`);for(let e=0;e<4;e+=1)t.add(n.join(`/`)),n=mV(n);return[...t]}function gV(e){let t=e.split(`/`),n=t.flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[t*8+n]:[]));return{largura:t[0]?.length??0,altura:t.length,casas:n}}var _V=pV.map(([e])=>hV(e).map(gV)),vV=_V.flat(),yV=0,bV=e=>vV[e];function xV(e,t,n){let{largura:r,altura:i,casas:a}=bV(t);return n%8+r>8||Math.floor(n/8)+i>8?!1:a.every(t=>e[n+t]===0)}function SV(e,t){let n=[];for(let r=0;r<64;r+=1)xV(e,t,r)&&n.push(r);return n}function CV(e){let t=new Set,n=0;for(let r=0;r<8;r+=1){let i=Array.from({length:8},(e,t)=>r*8+t),a=Array.from({length:8},(e,t)=>t*8+r);for(let r of[i,a])if(!r.some(t=>e[t]===0)){n+=1;for(let e of r)t.add(e)}}return{casas:[...t],fileiras:n}}function wV(e,t,n,r){let i=[...e];for(let e of bV(t).casas)i[n+e]=r;return i}function TV(e){let{casas:t,fileiras:n}=CV(e);for(let n of t)e[n]=0;return n}var EV=1500;function eH(e,t){let n=0,r=(e,t)=>{if(t.length===0)return!0;for(let[i,a]of t.entries()){if(t.indexOf(a)<i)continue;let o=t.filter((e,t)=>t!==i);for(let t of SV(e,a)){if(o.length===0)return!0;if((n+=1)>EV)return!1;let i=wV(e,a,t,1);if(TV(i),r(i,o))return!0}}return!1};return r(e,t)}function tH(e,t){let n={facil:0,medio:1,dificil:2}[e],r=pV.map(([,e])=>e[n]),i=M(r.reduce((e,t)=>e+t,0),t)+1,a=_V[r.findIndex(e=>(i-=e)<=0)];return vV.indexOf(a[M(a.length,t)])}var nH=12;function rH(e,t,n){for(let r=0;;r+=1){let i=Math.floor(r/nH),a=Array.from({length:3},(e,r)=>r<i?yV:tH(t,n));if(!(i<3&&!eH(e,a)))return a.map(e=>({forma:e,cor:1+M(6,n)}))}}function iH(e,{i:t,casa:n},r){let i=e.mao[t];if(e.acabou||!i||!xV(e.parede,i.forma,n))return null;let a=wV(e.parede,i.forma,n,i.cor),{casas:o,fileiras:s}=CV(a),c=o.map(e=>({casa:e,cor:a[e]}));for(let e of o)a[e]=0;let l=s>0&&a.every(e=>e===0);e.sequencia=s>0?Math.min(e.sequencia+1,5):0;let u=bV(i.forma).casas.length+5*s*(s+1)*e.sequencia+(l?100:0);return e.pontos+=u,e.parede=a,e.mao[t]=null,e.mao.every(e=>e===null)&&(e.mao=rH(a,e.nivel,r)),e.acabou=!e.mao.some(e=>e!==null&&SV(a,e.forma).length>0),{saem:c,fileiras:s,pontos:u,limpou:l}}function aH(e){let t=0;for(let n=0;n<64;n+=1){let r=e[n]===0;n%8<7&&r!==(e[n+1]===0)&&(t+=1),n<56&&r!==(e[n+8]===0)&&(t+=1)}return t}function oH(e){let t=e.mao.flatMap((t,n)=>t===null?[]:SV(e.parede,t.forma).map(r=>{let i=wV(e.parede,t.forma,r,1),a=TV(i),o=i.filter(e=>e!==0).length;return{i:n,casa:r,parede:i,nota:a*6-aH(i)-o/2}}));t.sort((e,t)=>t.nota-e.nota);let n=t.find(({i:t,parede:n})=>eH(n,e.mao.flatMap((e,n)=>e===null||n===t?[]:[e.forma])))??t[0];return n===void 0?null:{i:n.i,casa:n.casa}}var sH={facil:{nome:`Fácil`,detalhe:`peças pequenas`},medio:{nome:`Médio`,detalhe:`de todo tamanho`},dificil:{nome:`Difícil`,detalhe:`peças grandes`}},H=12,cH=8*H,lH=4,uH=cH+22,dH=cH/3,fH=cH+8,pH=uH+20+lH,mH=({largura:e,altura:t})=>Math.min(.72,(dH-3)/(Math.max(e,t)*H)),hH=12,gH=3,_H=1.1,vH=700,yH=null,bH=null,xH=null,SH=null,CH=null,wH,TH=``,EH=!1;function eU(){CH=SH=xH=bH=yH=null,clearTimeout(wH),TH=``,EH=!1}function tU(e,t){fV(function(e,t){let n=Array.from({length:64},()=>0);return{nivel:e,parede:n,mao:rH(n,e,t),pontos:0,sequencia:0,dicas:3,acabou:!1}}(e,Math.random)),eU(),y(`ladrilhos/jogar`),t()}var nU=e=>vV[e.forma];function rU(e,t){if(e.limpou)return`Parede limpa! Mais ${e.pontos} pontos.`;if(e.fileiras===0)return``;let n=t.sequencia>1?` Sequência de ${t.sequencia}!`:``;return`${N(e.fileiras,`fileira`,`fileiras`)}: mais ${e.pontos} pontos.${n}`}function iU(e,t,n){let r=iH(e,t,Math.random);if(r===null)return;let i=(CH?.vez??0)+1;SH=xH=bH=null,TH=rU(r,e),CH={...r,vez:i},clearTimeout(wH),wH=setTimeout(()=>{CH=null,n()},vH),e.acabou&&(EH=pm(uV,e.nivel,e.pontos)),(EH||r.limpou)&&I(),fV(e),n()}function aU(e,t,n,r){let i=e.mao[t];if(!i)return null;let{largura:a,altura:o}=nU(i),s=n/H-a/2,c=r/H-o/2,l=null,u=_H;for(let n of SV(e.parede,i.forma)){let e=Math.hypot(n%8-s,Math.floor(n/8)-c);e>=u||(u=e,l={i:t,casa:n})}return l}function oU(e){let t=e.currentTarget.getBoundingClientRect(),n=fH/t.width;return[(e.clientX-t.left)*n-lH,(e.clientY-t.top)*n-lH]}var sU=(e,t,n)=>n.pointerType===`mouse`?t:t-hH-nU(e).altura*H/2;function cU(e,t,n){if(e.acabou||t.button!==0||!t.isPrimary)return;let[r,i]=oU(t);if(i>cH+lH){let n=Math.min(Math.max(Math.floor(r/dH),0),2);if(!e.mao[n])return;t.currentTarget.setPointerCapture(t.pointerId),yH={i:n,x0:r,y0:i,x:r,y:i,andou:!1};return}if(bH===null){TH=`Arraste uma peça do balcão até a parede.`,n();return}let a=lU(e,r,i)??aU(e,bH,r,i);a===null?(TH=`Aí esta peça não cabe.`,n()):iU(e,a,n)}function lU(e,t,n){let r=SH===null?null:e.mao[SH.i];if(SH===null||!r||SH.i!==bH)return null;let{largura:i,altura:a}=nU(r),o=Math.floor(t/H)-SH.casa%8,s=Math.floor(n/H)-Math.floor(SH.casa/8);return o>=0&&s>=0&&o<i&&s<a?SH:null}function uU(e,t,n){let r=yH===null?null:e.mao[yH.i];if(yH===null||!r||!t.isPrimary)return;let[i,a]=oU(t),o=yH.andou||Math.hypot(i-yH.x0,a-yH.y0)>gH;o&&(SH=xH=bH=null,TH=``),yH={...yH,andou:o,x:i,y:sU(r,a,t)},n()}function dU(e,t){let n=yH;if(yH=null,n!==null){if(!n.andou)bH=bH===n.i?null:n.i,SH=xH=null,TH=bH===null?``:`Agora toque na parede, ou arraste a peça até lá.`;else{let r=aU(e,n.i,n.x,n.y);if(r!==null){iU(e,r,t);return}}t()}}function fU(e){let t=dV(),n=j(uV);return R({jogo:`ladrilhos`,classe:`lj`,nome:`Ladrilhos`,regra:`Arraste as peças para a parede. A fileira cheia sai, deitada ou em pé, e abre espaço. Complete várias de uma vez, ou em jogadas seguidas, para valer mais. As peças não viram, e acaba quando nenhuma cabe.`,continuar:t!==null&&!t.acabou&&t.pontos>0?{href:`#/ladrilhos/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:Object.keys(sH).map(t=>{let r=n[t];return{id:t,nome:sH[t].nome,detalhe:r===void 0?sH[t].detalhe:`recorde: ${r}`,escolher:()=>tU(t,e)}})})}var pU=(e,t,n)=>C`<use href=${`#lj-${e}`} transform=${`translate(${t} ${n}) scale(${H/100})`}></use>`,mU=(e,t)=>pU(e,(t%8+.5)*H,(Math.floor(t/8)+.5)*H);function hU(e){let{largura:t,altura:n,casas:r}=nU(e);return C`<g transform=${`translate(${-t*H/2} ${-n*H/2})`}>
    ${r.map(t=>mU(e.cor,t))}</g>`}function gU(e,t,n){if(t===null||!n)return w;let{largura:r,altura:i,casas:a}=nU(n),o=t.casa%8*H,s=Math.floor(t.casa/8)*H,c=xV(e.parede,n.forma,t.casa);return C`${(c?CV(wV(e.parede,n.forma,t.casa,n.cor)).casas:[]).map(e=>C`<rect class="lj__cheia" x=${e%8*H} y=${Math.floor(e/8)*H}
      width=${H} height=${H}></rect>`)}
  <g class="lj__sombra" data-casa=${t.casa} ?data-dica=${t===SH} ?data-nao=${!c}
    transform=${`translate(${o} ${s})`}>
    <rect class="lj__alvo" width=${r*H} height=${i*H}></rect>
    ${a.map(e=>mU(n.cor,e))}
  </g>`}var _U=e=>C`${e.saem.map(({casa:e,cor:t})=>C`<g class="lj__sai" style=${`--espera:${(e%8+Math.floor(e/8))*18}ms`}
        >${mU(t,e)}</g>`)}${e.fileiras===0?w:C`<text class="lj__ganho" x=${cH/2} y=${cH/2}>+${e.pontos}</text>`}`,vU=Array.from({length:64},(e,t)=>C`<rect class="lj__vazia" x=${t%8*H+.4}
    y=${Math.floor(t/8)*H+.4} width=${11.2} height=${11.2} rx="1.8"></rect>`);function yU(e,t){let n=yH?.andou?yH:null,r=n===null?null:e.mao[n.i],i=n===null?bH===null||xH===null?SH:{i:bH,casa:xH}:aU(e,n.i,n.x,n.y),a=e.parede.filter(e=>e!==0).length;return S`<main class="jg lj" data-jogo="ladrilhos">
    ${L(`#/ladrilhos`,`Menu`,`${e.pontos} pontos`,e.sequencia>1?S`<span class="lj__sequencia">×${e.sequencia}</span>`:w)}
    <svg
      class="lj__quadro jg__toque"
      style=${`--razao:${fH/pH}`}
      viewBox="${-4} ${-4} ${fH} ${pH}"
      role="img"
      aria-label=${`A parede: ${a} de 64 casas com ladrilho.`}
      data-ocupadas=${a}
      @pointerdown=${n=>cU(e,n,t)}
      @pointermove=${n=>uU(e,n,t)}
      @pointerup=${()=>dU(e,t)}
      @pointercancel=${()=>{yH=null,t()}}
    >
      <defs>${d7([],()=>bh.map((e,t)=>C`<g id=${`lj-${t+1}`}>${e}</g>`))}</defs>
      <rect class="lj__moldura" x="-3" y="-3" width=${cH+6} height=${cH+6} rx="4"></rect>
      ${vU}${e.parede.map((e,t)=>e===0?w:mU(e,t))}
      ${gU(e,i,i===null?null:e.mao[i.i])}
      ${CH===null||s6()?w:Ca(CH.vez,_U(CH))}
      <rect class="lj__balcao" x="-3" y=${cH+5} width=${cH+6} height="35" rx="4"></rect>
      ${e.mao.map((t,r)=>{if(t===null||n!==null&&n.i===r)return w;let i=(r+.5)*dH;return C`<g class="lj__peca" data-i=${r} ?data-escolhida=${bH===r}
          ?data-presa=${SV(e.parede,t.forma).length===0}>
          <rect class="lj__vaga" x=${i-dH/2+1} y=${uH-15.5} width=${dH-2} height="32" rx="4"></rect>
          <g transform=${`translate(${i} ${uH+.5}) scale(${mH(nU(t))})`}>${hU(t)}</g></g>`})}
      ${n===null||!r?w:C`<g class="lj__levada" transform=${`translate(${n.x} ${n.y})`}>${hU(r)}</g>`}
    </svg>
    ${e.acabou?B(`Não cabe mais nenhuma`,`${e.pontos} pontos${EH?`, o seu recorde`:``}.`,`De novo`,()=>tU(e.nivel,t),{jogo:`ladrilhos`,texto:`Fiz ${e.pontos} pontos nos Ladrilhos, no ${sH[e.nivel].nome}.`}):S`<p class="jg__aviso jg__largura" role="status">${TH}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dicas===0?`As dicas acabaram`:`Dica (${e.dicas})`,()=>function(e,t){(SH=oH(e))!==null&&(bH=SH.i,xH=null,--e.dicas,TH=`Toque na sombra, e a peça vai para lá.`,fV(e),t())}(e,t),{desligado:e.dicas===0})}
            </div>`}
  </main>`}var bU={id:`ladrilhos`,nome:`Ladrilhos`,frase:`Encaixe as peças na parede e feche fileiras inteiras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?dV():null;return n===null?fU(t):yU(n,t)},esquecer:eU,tecla:function(e,t){let n=dV();if(n===null||n.acabou)return!1;let r=Number(e)-1;if(e!==` `&&Number.isInteger(r)&&n.mao[r])return bH=r,SH=null,xH=SV(n.parede,n.mao[r].forma)[0]??0,t(),!0;let i=bH===null?null:n.mao[bH];if(bH===null||!i)return!1;let a=xH??SH?.casa??0,o=C3(e);if(o!==null){let{largura:e,altura:n}=nU(i),r=x3(a,o,8,8)??a;return xH=r%8+e<=8&&Math.floor(r/8)+n<=8?r:a,SH=null,t(),!0}return e!==`Enter`&&e!==` `||document.activeElement?.matches(`a, button`)?!1:(xV(n.parede,i.forma,a)?iU(n,{i:bH,casa:a},t):(TH=`Aí esta peça não cabe.`,t()),!0)}},xU=`jogos_mancala_partida`,SU=`jogos_mancala_vitorias`,CU=()=>O(xU),wU=e=>k(xU,e),TU=14,U=e=>e===0?6:13,EU=e=>Array.from({length:6},(t,n)=>n+(e===0?0:7)),eW=e=>+(e===0),tW=e=>12-e,nW=e=>({modo:e,lugares:Array.from({length:TU},(e,t)=>t===U(0)||t===U(1)?[]:Array.from({length:4},(e,n)=>(t-+(t>6))*4+n)),vez:0,acabou:!1,ultima:null,historico:[]}),rW=(e,t)=>(e.lugares[U(t)]??[]).length,iW=(e,t)=>!e.acabou&&EU(e.vez).includes(t)&&(e.lugares[t]??[]).length>0;function aW(e,t,n){let r=U(eW(n)),i=[];for(let n=e;i.length<t;)(n=(n+1)%TU)!==r&&i.push(n);return i}function oW(e,t){if(!iW(e,t))return null;let n=e.vez;e.historico.push({lugares:e.lugares,vez:n});let r=e.lugares.map(e=>[...e]),i=r[t];r[t]=[];let a=aW(t,i.length,n);i.forEach((e,t)=>r[a[t]]?.push(e));let o=a.at(-1),s=r[U(n)],c=tW(o),l=null;if(EU(n).includes(o)&&r[o]?.length===1&&(r[c]??[]).length>0){l=[o,c];for(let e of l)s.push(...r[e]),r[e]=[]}let u=[0,1].some(e=>EU(e).every(e=>r[e]?.length===0));if(u)for(let e of[0,1])for(let t of EU(e))r[U(e)]?.push(...r[t]),r[t]=[];let d=!u&&o===U(n);return e.lugares=r,e.acabou=u,e.ultima=t,d||(e.vez=eW(n)),{cova:t,caminho:a,repete:d,tomou:l,varreu:u}}function sW(e){let t=rW(e,0)-rW(e,1);return t===0?null:t>0?0:1}function cW(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.lugares=t.lugares,e.vez=t.vez,e.acabou=!1,e.ultima=null,e.modo===`dupla`||e.vez===0))return}}var lW=e=>e.lugares.map(e=>e.length);function uW(e,t,n){let r=[...e],i=U(eW(n)),a=r[t],o=t;for(r[t]=0;a>0;)(o=(o+1)%TU)!==i&&(r[o]=r[o]+1,--a);let s=n===0?0:7,c=U(n);if(o>=s&&o<s+6&&r[o]===1){let e=tW(o);r[e]>0&&(r[c]=r[c]+1+r[e],r[o]=0,r[e]=0)}let l=0,u=0;for(let e=0;e<6;e+=1)l+=r[e],u+=r[e+6+1];if(l>0&&u>0)return{contas:r,vez:o===c?n:eW(n)};r[6]+=l,r[13]+=u;for(let e=0;e<6;e+=1)r[e]=0,r[e+6+1]=0;return{contas:r,vez:null}}function dW(e,t,n,r,i,a){a.nos+=1;let o=e[6]-e[13];if(t===null)return o*100;if(n<=0||a.nos>a.teto)return o;let s=t===0?0:7,c=t===0?-1/0:1/0,[l,u]=[r,i];for(let r=5;r>=0;--r){let i=s+r;if(e[i]===0)continue;let o=uW(e,i,t),d=dW(o.contas,o.vez,n-1,l,u,a);if(t===0?(c=Math.max(c,d),l=Math.max(l,c)):(c=Math.min(c,d),u=Math.min(u,c)),l>=u)break}return c}var fW=.5,pW={facil:1,medio:3},mW=6e4,hW=16;function gW(e,t,n,r,i){let a=t===0?1:-1,o=null,s=-1/0;for(let c of n){let n=uW(e,c,t),l=a*dW(n.contas,n.vez,r-1,-1/0,1/0,i);if(i.nos>i.teto)return null;l>s&&([o,s]=[c,l])}return o}function _W(e,t,n,r){let i=EU(t).filter(t=>e[t]!==0);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<fW)return o[0]??null;let s={nos:0,teto:mW};if(n!==`dificil`)return gW(e,t,o,pW[n],s);let c=o[0]??null;for(let n=2;n<=hW;n+=1){let r=gW(e,t,o,n,s);if(r===null)break;c=r}return c}var vW={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},yW=220,bW=44,xW=74,SW=xW+bW*6+66,CW=62,wW=158,TW=230,EW=650,eG=null,tG,nG,rG=null,iG=``;function aG(){clearTimeout(tG),clearTimeout(nG),nG=void 0,rG=eG=null,iG=``}function oG(e,t){wU(nW(e)),aG(),y(`mancala/jogar`),t()}var sG=e=>e.modo!==`dupla`&&e.vez===1,cG=e=>{if(e===U(0))return[yW/2,SW-33];if(e===U(1))return[yW/2,33];let[t,n]=e<6?[CW,e]:[wW,12-e];return[t,xW+bW*(n+.5)]};function lG(e,t,n){let r=e.map(e=>[...e]),i=r[t.cova];r[t.cova]=[];let a=e=>({lugares:r.map(e=>[...e]),mao:[...i],sobre:e}),o=[a(t.cova)];for(let e of t.caminho)r[e]?.push(i.shift()),o.push(a(e));if(t.tomou!==null){for(let e of t.tomou)r[U(n)]?.push(...r[e]),r[e]=[];o.push(a(U(n)),a(U(n)))}return o}var uG=(e,t)=>e.modo===`dupla`?t===0?`O lado esquerdo`:`O lado direito`:`O Elefante`;function dG(e,t,n,r){let i=n===0&&e.modo!==`dupla`;if(t.tomou!==null){let t=N(r,`semente`,`sementes`);return i?`Você levou ${t}!`:`${uG(e,n)} levou ${t}.`}return t.repete?i?`Caiu no seu pote: jogue de novo!`:`${uG(e,n)} joga de novo.`:``}function fG(e,t,n){let r=e.vez,i=e.lugares,a=oW(e,t);if(a===null)return;rG=null,iG=``;let o=e.acabou&&sW(e)===0&&e.modo!==`dupla`;if(o){let t=j(SU);k(SU,{...t,[e.modo]:(t[e.modo]??0)+1})}wU(e);let s=lG(i,a,r),c=a.tomou===null?0:(s.at(-1)?.lugares[U(r)]??[]).length-(s.at(-3)?.lugares[U(r)]??[]).length,l=()=>{eG=null,iG=dG(e,a,r,c),(o||e.acabou&&e.modo===`dupla`&&sW(e)!==null)&&I(),n()};if(s6()){l();return}let u=e=>{(eG=s[e]??null)===null?l():(n(),tG=setTimeout(()=>u(e+1),TW))};u(0)}function pG(e,t){!e.acabou&&sG(e)&&eG===null&&nG===void 0&&(nG=setTimeout(()=>{if(nG=void 0,e.modo===`dupla`)return;let n=_W(lW(e),e.vez,e.modo,Math.random);n!==null&&fG(e,n,t)},EW))}function mG(e,t,n){e.acabou||eG!==null||sG(e)||(iW(e,t)?fG(e,t,n):(iG=EU(e.vez).includes(t)?`Esta cova está vazia.`:`As suas covas são as da ${e.vez===0?`esquerda`:`direita`}.`,n()))}function hG(e){let t=CU(),n=j(SU);return R({jogo:`mancala`,classe:`mc`,nome:`Mancala`,regra:`Toque numa cova sua: as sementes dela caem uma a uma nas seguintes e no seu pote. Se a última cair no pote, você joga de novo. Se cair numa cova sua que estava vazia, leva essa e as da cova em frente. Ganha quem juntar mais.`,continuar:t!==null&&!t.acabou&&t.historico.length>0?{href:`#/mancala/jogar`,texto:`Continuar: ${vW[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(vW).map(t=>{let r=n[t]??0,i=r===0?`o Elefante`:N(r,`vitória`,`vitórias`);return{id:t,nome:vW[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>oG(t,e)}})})}function gG(e,t){let[n,r,i]=e===U(0)||e===U(1)?[26,52,15]:[11,23,10.5],a=t%n,o=Math.sqrt((a+.4)/n),s=a*2.4+e,c=Math.floor(t/n);return[Math.cos(s)*o*r+c*1.5,Math.sin(s)*o*i-c*2.5]}var _G=C`<rect x="2" y="6" width=${216} height=${SW-6} rx="34" fill="#7a3f14"></rect>
  <rect x="2" y="1" width=${216} height=${SW-8} rx="34" fill="#c97a35"></rect>
  <path d="M12 60 V300 M20 44 V330 M200 44 V330 M208 70 V290 M104 90 V320 M116 100 V300" stroke="#b56a29"
    stroke-width="2.5" stroke-linecap="round" fill="none"></path>
  <path class="mc__rumo" d="M110 176 v60 m-8 -9 l8 9 l8 -9"></path>`;function vG(e){let t=new Map;if((eG?.lugares??e.lugares).forEach((e,n)=>{let[r,i]=cG(n);e.forEach((e,a)=>{let[o,s]=gG(n,a);t.set(e,[r+o,i+s,!1])})}),eG!==null){let[e,n]=cG(eG.sobre);eG.mao.forEach((r,i)=>{let a=i*2.4,o=3.6*Math.sqrt(i);t.set(r,[e+Math.cos(a)*o,n-15+Math.sin(a)*o,!0])})}return[...t.keys()].sort((e,t)=>e-t).map(e=>{let[n,r,i]=t.get(e);return C`<g class="mc__semente" ?data-mao=${i}
        style=${`transform:translate(${n.toFixed(1)}px,${r.toFixed(1)}px)`}>${wh(e)}</g>`})}function yG(e,t,n){let[r,i]=cG(t),a=t<6,o=eG===null&&!sG(e)&&iW(e,t),s=a?`da esquerda`:`da direita`,c=a?t+1:12-t+1;return C`<g class="mc__cova" role="button" tabindex=${o?0:-1} data-cova=${t} data-lado=${+!a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${rG===t}
      ?data-ultima=${e.ultima===t&&eG===null}
      aria-label=${`Cova ${c} ${s}: ${N(n,`semente`,`sementes`)}`}>
    <ellipse class="mc__beira" cx=${r} cy=${i} rx="36" ry="19.5"></ellipse>
    <ellipse class="mc__fundo" cx=${r} cy=${i+1} rx="32" ry="16.5"></ellipse>
    <text class="mc__conta" x=${a?15:205} y=${i+5}>${n}</text>
  </g>`}function bG(e,t){let[n,r]=cG(U(e));return C`<g data-pote=${e} data-quantas=${t}>
    <rect class="mc__beira" data-lado=${e} x=${n-74} y=${r-25} width="148" height="50" rx="25"></rect>
    <rect class="mc__fundo" x=${n-70} y=${r-20} width="140" height="42" rx="21"></rect>
  </g>`}function xG(e,t){let[n,r]=[rW(e,0),rW(e,1)],i=sW(e),a=`${Math.max(n,r)} sementes a ${Math.min(n,r)}.`,[o,s]=i===null?[`Empate`,`Vinte e quatro sementes para cada lado.`]:e.modo===`dupla`?[`${uG(e,i)} ganhou!`,a]:i===0?[`Você ganhou!`,a]:[`O Elefante ganhou`,`${a} Desfazer volta a última jogada, para tentar outro caminho.`];return B(o,s,`Jogar outra`,()=>oG(e.modo,t),i===0&&e.modo!==`dupla`?{jogo:`mancala`,texto:`Ganhei do Elefante na Mancala, no ${vW[e.modo]}: ${n} sementes a ${r}.`}:null)}function SG(e){return eG===null?sG(e)?iG===``?`O Elefante está pensando…`:iG:iG===``?e.modo===`dupla`?`A vez é do lado ${e.vez===0?`esquerdo`:`direito`}.`:`A sua vez: as suas covas são as da esquerda.`:iG:``}function CG(e,t){pG(e,t);let n=eG?.lugares??e.lugares,r=e=>(n[e]??[]).length,i=e.acabou&&eG===null,a=eG===null&&!sG(e);return S`<main class="jg mc" data-jogo="mancala">
    ${L(`#/mancala`,`Menu`,vW[e.modo],`${r(U(0))} × ${r(U(1))}`)}
    <svg
      class="mc__tabuleiro"
      viewBox="0 0 ${yW} ${SW}"
      role="group"
      aria-label="O tabuleiro. As covas da esquerda descem para o pote de baixo, e as da direita sobem para o de cima."
      data-vez=${e.vez}
      ?data-ocupado=${eG!==null}
      @click=${n=>{let r=n.target.closest(`[data-cova]`);r!==null&&mG(e,Number(r.dataset.cova),t)}}
    >
      ${d7([],()=>_G)} ${bG(1,r(U(1)))} ${bG(0,r(U(0)))}
      ${n.map((t,n)=>n===U(0)||n===U(1)?w:yG(e,n,r(n)))}
      ${vG(e)}
      <g class="mc__placa" transform=${`translate(196 33)`}>
        <text class="mc__conta" y="5">${r(U(1))}</text>
      </g>
      <g class="mc__placa" transform=${`translate(24 ${SW-33})`}>
        <text class="mc__conta" y="5">${r(U(0))}</text>
      </g>
      ${e.modo===`dupla`?w:C`<g class="mc__elefante" ?data-pensa=${sG(e)&&!e.acabou} transform="translate(25 27) scale(0.44)"
              >${Sh}</g>`}
    </svg>
    ${i?xG(e,t):S`<p class="jg__aviso jg__largura" role="status">${SG(e)}</p>`}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{aG(),cW(e),wU(e),t()},{desligado:e.historico.length===0||e.acabou&&sW(e)===0})}
      ${z(`dica`,`Dica`,()=>{rG=_W(lW(e),e.vez,`dificil`,Math.random),iG=`Experimente a cova acesa.`,t()},{desligado:e.acabou||!a})}
    </div>
  </main>`}var wG={id:`mancala`,nome:`Mancala`,frase:`Semeie cova a cova e encha o pote antes do Elefante.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?CU():null;return n===null?hG(t):CG(n,t)},esquecer:aG,tecla:(e,t)=>{let n=CU();if(n===null)return!1;let r=Number(e);if(e!==` `&&Number.isInteger(r)&&r>=1&&r<=6)return mG(n,n.vez===0?r-1:12-r+1,t),!0;let i=document.activeElement?.closest(`[data-cova]`);return!i||e!==`Enter`&&e!==` `?!1:(mG(n,Number(i.dataset.cova),t),!0)}},TG=`jogos_memoria_partida`,EG=`jogos_memoria_recordes`,eK=()=>O(TG),tK=e=>k(TG,e),nK={12:3,16:4,24:4},rK=e=>e.achadas.length===e.cartas.length;function iK(e){e.viradas.length===2&&(e.viradas=[])}function aK(e,t){if(iK(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var oK=1200,sK=!1,cK;function lK(){sK=!1,clearTimeout(cK)}function uK(e,t){tK(function(e,t,n){let r=mm(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:mm([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}(e,h8.length,Math.random)),lK(),y(`memoria/jogar`),t()}function dK(e,t,n){if(rK(e))return;clearTimeout(cK);let r=e.achadas.length;aK(e,t),rK(e)&&(sK=fm(EG,e.tamanho,e.jogadas)),tK(e),e.viradas.length===2&&(cK=setTimeout(()=>{iK(e),tK(e),n()},oK)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{l6(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),rK(e)&&I()})}function fK(e){let t=eK(),n=j(EG);return R({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!rK(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(nK).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${N(r,`jogada`,`jogadas`)}`,escolher:()=>uK(t,e)}})})}function pK(e,t){let n=nK[e.tamanho],r=e.cartas.length/n;return S`<main class="jg mm" data-jogo="memoria">
    ${L(`#/memoria`,`Menu`,N(e.jogadas,`jogada`,`jogadas`),A(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=h8[n];return S`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>dK(e,r,t)}
        >
          ${a?f6(o?.svg??``):u3}
        </button>`})}
    </div>
    ${rK(e)?B(`Todos os pares!`,`Em ${N(e.jogadas,`jogada`,`jogadas`)} e ${A(e.segundos)}${sK?`, o seu recorde`:``}.`,`Jogar outro`,()=>uK(e.tamanho,t),{jogo:`memoria`,texto:`Achei todos os pares da Memória em ${N(e.jogadas,`jogada`,`jogadas`)}, com ${e.cartas.length} cartas.`}):w}
  </main>`}var mK={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?eK():null;return n===null?fK(t):pK(n,t)},esquecer:lK,bater:()=>{let e=eK();return e===null||rK(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,tK(e),!0)}},hK=`jogos_minas_partida`,gK=`jogos_minas_tempos`,_K=()=>O(hK),vK=e=>k(hK,e),yK={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},bK=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function xK(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var SK=e=>{let{largura:t,altura:n}=yK[e];return Array.from({length:t*n},(e,r)=>xK(r,t,n))};function CK(e,t){let{largura:n,altura:r}=yK[e.nivel],i=new Set(e.minas);return xK(t,n,r).filter(e=>i.has(e)).length}function wK(e,t,n){let{largura:r,altura:i}=yK[e],a=r*i,o=SK(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function TK(e,t,n){let{largura:r,altura:i,minas:a}=yK[e],o=new Set([t,...xK(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=mm(s,n).slice(0,a);if(wK(e,new Set(r),t))return r}}var EK=e=>e.estado===`ganhou`||e.estado===`perdeu`;function eq(e,t){let{largura:n,altura:r,minas:i}=yK[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=xK(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function tq(e,t,n){if(EK(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=TK(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){eq(e,[t]);return}let{largura:r,altura:i}=yK[e.nivel],a=xK(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===CK(e,t)&&eq(e,a)}var nq={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},rq=400,iq=!1,aq=!1,oq,sq=!1;function cq(){clearTimeout(oq)}function lq(){aq=iq=!1,cq()}function uq(e,t){vK(bK(e)),lq(),y(`minas/jogar`),t()}function dq(e,t,n,r){EK(e)||(n?function(e,t){EK(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}(e,t):tq(e,t,Math.random),e.estado===`ganhou`&&(aq=fm(gK,e.nivel,e.segundos),I()),vK(e),r())}function fq(e){let t=_K(),n=j(gK);return R({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${nq[t.nivel]}`}:null,escolhas:Object.keys(yK).map(t=>{let r=n[t];return{id:t,nome:nq[t],detalhe:r===void 0?`${yK[t].minas} minas`:A(r),escolher:()=>uq(t,e)}})})}var pq=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,mq=S`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`;function hq(e,t){let{largura:n,altura:r,minas:i}=yK[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return S`<main class="jg cm" data-jogo="minas">
    ${L(`#/minas`,`Menu`,`${i-o.size} minas`,A(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?CK(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return S`<button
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
          @pointerdown=${n=>{sq=!1,cq(),n.pointerType!==`mouse`&&(oq=setTimeout(()=>{sq=!0,dq(e,i,!0,t)},rq))}}
          @pointerup=${cq}
          @pointerleave=${cq}
          @pointercancel=${cq}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&dq(e,i,!0,t)}}
          @click=${()=>{sq||dq(e,i,iq&&!c,t),sq=!1}}
        >
          ${d?mq:u?pq:c&&l>0?l:w}
        </button>`})}
    </div>
    ${EK(e)?B(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${A(e.segundos)}${aq?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>uq(e.nivel,t),e.estado===`ganhou`?{jogo:`minas`,texto:`Limpei o Campo Minado no ${nq[e.nivel]} em ${A(e.segundos)}.`}:null):S`<div class="jg__acoes jg__largura">
            ${z(`bandeira`,`Pôr bandeiras`,()=>{iq=!iq,t()},{ligado:iq})}
          </div>`}
  </main>`}var gq={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?_K():null;return n===null?fq(t):hq(n,t)},esquecer:lq,bater:()=>{let e=_K();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,vK(e),!0)}},_q=`jogos_minigolfe_partida`,vq=`jogos_minigolfe_recordes`,yq=e=>e!==null&&rg[e.campo]?.buracos[e.qual]!==void 0&&Array.isArray(e.tacadas)&&e.tacadas.length===e.qual+1&&Number.isFinite(e.bola?.x+e.bola?.y);function bq(){let e=O(_q);return yq(e)?e:null}function xq(e){let t=e.bola.vx===0&&e.bola.vy===0,[n,r]=t?[e.bola.x,e.bola.y]:e.de,i=!t&&(e.tacadas[e.qual]??0)>=10;k(_q,{...e,bola:{x:n,y:r,vx:0,vy:0},feito:i?`teto`:e.feito,rola:0,sobra:0})}var Sq=4,Cq=3,wq=.05,Tq=160,Eq=null,eJ=null,tJ=null,nJ=null,rJ=``,iJ=!1,aJ=null;function oJ(){eJ?.parar(),nJ=tJ=Eq=eJ=null,rJ=``,iJ=!1,aJ=null}function sJ(e,t){var n;oJ(),xq((n=rg[e].buracos[0],{campo:e,qual:0,tacadas:[0],bola:xg(n),de:n.saida,feito:null,tempo:0,rola:0,sobra:0})),y(`minigolfe/jogar`),t()}var cJ={agua:`Caiu na água: mais uma tacada.`,toca:`Entrou na toca!`,cogumelo:`Boing!`,parou:``};function lJ(e,t){rJ=cJ[t]??rJ,t===`cogumelo`?aJ={qual:(bg(e).cogumelos??[]).findIndex(([t,n])=>Math.hypot(e.bola.x-t,e.bola.y-n)<5+ig+1),falta:Tq}:t!==`toca`&&(wg(e)&&(iJ=fm(vq,e.campo,Tg(e))),(iJ||t===`caiu`&&e.tacadas[e.qual]===1)&&I(),xq(e))}function uJ(e,t){if(!(Eq===null||!__(Eq)&&aJ===null)){aJ!==null&&(aJ.falta-=e)<=0&&(aJ=null);for(let t of g_(Eq,e))lJ(Eq,t);t()}}function dJ(e,t,n){tJ=null,rJ=``,f_(e,t.rumo,t.forca)&&xq(e),n()}var fJ=e=>e.feito===null&&!Sg(e);function pJ(e,t){if(nJ?.id!==e.pointerId)return;let n=e.currentTarget.querySelector(`.mg__campo`);if(n===null)return;let r=100/n.getBoundingClientRect().width,[i,a]=[(nJ.x-e.clientX)*r,(nJ.y-e.clientY)*r],o=Math.hypot(i,a);tJ=o<Sq?null:{rumo:Math.atan2(a,i),forca:Math.min(1,(o-Sq)/42)},t()}function mJ(e,t,n,r){nJ?.id===t.pointerId&&(nJ=null,n&&tJ!==null?dJ(e,tJ,r):(tJ=null,r()))}function hJ(e){let t=bq(),n=j(vq);return R({jogo:`minigolfe`,classe:`mg`,nome:`Minigolfe`,regra:`Puxe para trás, em qualquer lugar da tela, e solte: quanto mais longe, mais forte. Leve a bola ao buraco da bandeira com o mínimo de tacadas. São seis buracos por campo.`,continuar:t!==null&&!wg(t)&&Tg(t)>0?{href:`#/minigolfe/jogar`,texto:`Continuar: ${rg[t.campo].nome}, buraco ${t.qual+1}`}:null,titulo:`Escolha o campo`,escolhas:Object.keys(rg).map(t=>{let r=n[t];return{id:t,nome:rg[t].nome,detalhe:r===void 0?`meta: ${Eg(t)}`:`recorde: ${r}`,escolher:()=>sJ(t,e)}})})}function gJ(e,t){let n=`hsl(${Math.round(52-t.forca*52)} 100% ${Math.round(62-t.forca*8)}%)`,r=p_(e,t.rumo,t.forca,18+t.forca*42);return C`${r.map(([e,t],i)=>C`<circle class="mg__ponto" cx=${e} cy=${t} r=${1.5-i/r.length*.7} fill=${n}></circle>`)}
    <g transform=${`translate(${e.bola.x} ${e.bola.y}) rotate(${t.rumo*180/Math.PI})`}>${m1(t.forca)}</g>`}var _J=e=>(bg(e).moveis??[]).map(t=>{if(t.tipo===`catavento`){let n=s_(t,e.tempo)*180/Math.PI;return C`<g transform=${`translate(${t.x} ${t.y}) rotate(${n})`}>${d7([t],()=>u1(t.r))}</g>`}let[n,r]=o_(t,e.tempo);return C`<g transform=${`translate(${n} ${r}) rotate(${Math.sin(e.tempo/90)*6})`}>${l1}</g>`}),vJ=e=>(bg(e).cogumelos??[]).map(([e,t],n)=>C`<g transform=${`translate(${e} ${t}) scale(${aJ?.qual===n?1.18:1})`}>${c1}</g>`);function yJ(e){return S`<ol class="mg__cartao jg__largura" aria-label="As tacadas em cada buraco">
    ${yg(e).map((t,n)=>{let r=e.tacadas[n],i=n<e.qual||n===e.qual&&e.feito!==null;return S`<li
        ?data-agora=${n===e.qual}
        ?data-bom=${i&&(r??0)<=t.meta}
        aria-label=${`Buraco ${n+1}, meta ${t.meta}: ${r===void 0?`por jogar`:N(r,`tacada`,`tacadas`)}`}
      >
        <small>meta ${t.meta}</small><b>${r??`·`}</b>
      </li>`})}
  </ol>`}function bJ(e,t){let n=e.tacadas[e.qual]??0,{meta:r}=bg(e);if(wg(e)){let n=Tg(e);return B(iJ?`Recorde do campo!`:`Campo completo!`,`${N(n,`tacada`,`tacadas`)} nos seis buracos. A meta era ${Eg(e.campo)}.`,`Jogar de novo`,()=>sJ(e.campo,t),{jogo:`minigolfe`,texto:`Fiz os seis buracos do Minigolfe com ${N(n,`tacada`,`tacadas`)}. A meta era ${Eg(e.campo)}.`})}return B(e.feito===`teto`?`Este fica para a próxima`:n===1?`De primeira!`:n<r?`Melhor que a meta!`:n===r?`Na meta!`:`Entrou!`,e.feito===`teto`?`Foram 10 tacadas, o máximo por buraco.`:`${N(n,`tacada`,`tacadas`)}. A meta era ${r}.`,`Próximo buraco`,()=>{e_(e),rJ=``,xq(e),t()})}function xJ(e,t){eJ??=o5(e=>uJ(e,t),t);let n=bg(e),r=Math.hypot(e.bola.x-n.buraco[0],e.bola.y-n.buraco[1])<14,i=rJ!==``||!fJ(e)||(e.tacadas[e.qual]??0)>0||e.qual>0?rJ:`Puxe para trás e solte.`;return S`<main class="jg mg" data-jogo="minigolfe">
    ${L(`#/minigolfe`,`Menu`,n.nome,S`<span aria-label=${`Buraco ${e.qual+1} de ${yg(e).length}`}
        >${e.qual+1} de ${yg(e).length}</span
      >`)}
    <div
      class="mg__area jg__toque"
      @pointerdown=${t=>function(e,t){fJ(e)&&nJ===null&&t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),nJ={id:t.pointerId,x:t.clientX,y:t.clientY})}(e,t)}
      @pointermove=${e=>pJ(e,t)}
      @pointerup=${n=>mJ(e,n,!0,t)}
      @pointercancel=${n=>mJ(e,n,!1,t)}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div
        class="mg__campo"
        role="img"
        aria-label=${`${n.nome}: ${Sg(e)?`a bola está rolando`:`a bola está parada`}`}
        data-qual=${e.qual}
        data-tacadas=${e.tacadas[e.qual]??0}
        data-feito=${e.feito??w}
        ?data-rola=${Sg(e)}
        ?data-mira=${tJ!==null}
      >
        ${d7([e.campo,e.qual],()=>S`<svg viewBox="0 0 ${100} ${150}">${d1(n,e.campo)}</svg>`)}
        <svg viewBox="0 0 ${100} ${150}">
          ${vJ(e)} ${_J(e)} ${tJ===null?w:gJ(e,tJ)}
          ${e.feito===`caiu`?w:C`<g transform=${`translate(${e.bola.x} ${e.bola.y})`}>${p1}</g>`}
          <g class="mg__bandeira" ?data-perto=${r} transform=${`translate(${n.buraco[0]} ${n.buraco[1]})`}>
            ${f1}
          </g>
        </svg>
      </div>
    </div>
    ${yJ(e)}
    ${e.feito===null?S`<p class="jg__aviso mg__aviso jg__largura" role="status">${i}</p>`:bJ(e,t)}
  </main>`}var SJ={id:`minigolfe`,nome:`Minigolfe`,frase:`Puxe, mire e solte: três campos, com água, ladeira e catavento.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?(Eq??=bq())===null?hJ(t):xJ(Eq,t):hJ(t),esquecer:oJ,tecla:(e,t)=>{if(Eq===null||!fJ(Eq))return!1;let n={ArrowLeft:-3,ArrowRight:Cq}[e],r={ArrowUp:wq,ArrowDown:-.05}[e],[i,a]=bg(Eq).buraco,o=tJ??{rumo:Math.atan2(a-Eq.bola.y,i-Eq.bola.x),forca:.4};if(e===` `||e===`Enter`){if(tJ===null)tJ=o;else return dJ(Eq,tJ,t),!0}else if(n!==void 0)tJ={...o,rumo:o.rumo+n*Math.PI/180};else if(r!==void 0)tJ={...o,forca:Math.min(1,Math.max(0,o.forca+r))};else return!1;return t(),!0}},CJ=`jogos_paciencia_partida`,wJ=`jogos_paciencia_tempos`,TJ=()=>O(CJ),EJ=e=>k(CJ,e),eY=[8,7,0],tY=e=>Math.floor(e/13),nY=e=>e%13,rY=e=>tY(e)%2==0,iY=12;function aY(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var oY=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function sY(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function cY(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&tY(r)===i&&e.bases[i]===nY(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?nY(r)===iY:rY(a)!==rY(r)&&nY(a)===nY(r)+1}function lY(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=sY(e,t,r);return i!==null&&cY(e,n,i)}function uY(e,t,n){if(!lY(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=sY(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var dY=e=>e.bases.every(e=>e===13);function fY(e,t,n){let r=sY(e,t,n);if(r===null)return null;let i=9+tY(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>lY(e,[t,r,n]));return u===void 0?null:[t,u,n]}function pY(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+tY(n),1];if(lY(e,r))return r}return null}function mY(e,t){let n=nY(t),r=rY(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function hY(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function gY(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&nY(e.abertas[0])===iY);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+tY(s),1];if(lY(e,c)){if(mY(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!lY(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):nY(a[0])!==iY&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[tY(i)]===nY(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];lY(e,s)&&n.push({jogadas:[s,[t,9+tY(i),1]],peso:35})}}}for(let{carta:i,toques:a}of hY(e,t)){let o=Array.from({length:a},()=>eY),s=9+tY(i);if(cY(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&mY(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!cY(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var _Y=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function vY(e,t,n){let r=new Set,i=[],a=e=>{if(dY(e))return!0;let o=_Y(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of gY(e,t)){let r=oY(e);for(let e of n)uY(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var yY=400,bY=5e3;function xY(e,t){for(;;){let n=mm(Array.from({length:52},(e,t)=>t),t),r=aY(n);if(vY(r,e,yY)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}var SY=e=>JSON.stringify(e);function CY(e){let t=vY(e.mesa,e.compra,bY);if(t===null)return null;let n=new Map,r=oY(e.mesa);for(let i of t)n.set(SY(r),i),uY(r,e.compra,i);return n}var wY=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],TY=90,EY=8,eX=``,tX=null,nX=null,rX=!1,iX;function aX(){eX=``,nX=tX=null,rX=!1,clearTimeout(iX),iX=void 0,pX()}function oX(e,t){EJ(xY(e,Math.random)),aX(),y(`paciencia/jogar`),t()}function sX(e,t,n){dY(e.mesa)||(tX=null,eX=``,t===null||!function(e,t){return uY(e.mesa,e.compra,t)?(e.feitas.push(t),!0):!1}(e,t)?eX=`Esta carta ainda não tem para onde ir.`:dY(e.mesa)&&(e.dicas===0&&(rX=fm(wJ,String(e.compra),e.segundos)),I()),EJ(e),n())}function cX(e){let t=TJ(),n=t===null?null:pY(t.mesa);t===null||n===null?(iX=void 0,e()):(iX=setTimeout(()=>cX(e),TY),sX(t,n,e))}function lX(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${v1(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${v1(i)}: leve para a coluna vazia.`:`${v1(i)}: ponha sobre ${v1(a)}.`}function uX(e,t){let n=SY(e.mesa);nX?.has(n)||(nX=CY(e)),tX=nX?.get(n)??null,e.dicas+=1,eX=tX===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:lX(e,tX),EJ(e),t()}var dX=null,fX=!1;function pX(){for(let e of dX?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);dX=null}var mX=e=>e?.closest(`[data-pilha]`)??null;function hX(e){if(dX?.andou)return;pX(),fX=!1;let t=e.target.closest(`[data-quantas]`),n=mX(t);if(t===null||n===null||e.button!==0||iX!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];dX={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function gX(e){if(dX===null)return;let t=e.clientX-dX.x,n=e.clientY-dX.y;if(!dX.andou){if(Math.hypot(t,n)<EY)return;dX.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of dX.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of dX.cartas)e.style.translate=`${t}px ${n}px`}function _X(e,t,n){if(dX===null)return;let{de:r,quantas:i,andou:a,cartas:o}=dX,s=o[0]?.getBoundingClientRect();if(pX(),!a||s===void 0)return;fX=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=mX(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(lY(t.mesa,s)){sX(t,s,n);return}}}var vX=e=>S`<b>${g1[nY(e)]}${y1(tY(e))}</b>${y1(tY(e))}`,yX=(e,t=0)=>S`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${rY(e)}
    >${vX(e)}</span
  >`,bX=.14,xX=.3,SX=3.9;function CX(e){let t=TJ(),n=j(wJ);return R({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!dY(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${wY.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:wY.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:A(a),escolher:()=>oX(t,e)}})})}function wX(e,t){let n=iX!==void 0;return S`<p class="jg__aviso jg__largura" role="status">${eX}</p>
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{(function(e){e.feitas.pop(),e.mesa=aY(e.baralho);for(let t of e.feitas)uY(e.mesa,e.compra,t)})(e),tX=null,eX=``,EJ(e),t()},{desligado:e.feitas.length===0||n})}
      ${z(`dica`,`Dica`,()=>uX(e,t),{desligado:n})}
      ${pY(e.mesa)===null?w:z(`subir`,`Subir todas`,()=>cX(t),{desligado:n})}
    </div>`}function TX(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=tX?.[0],s=tX?.[1],c=(n,r,i,a=0)=>S`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${v1(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${rY(n)}
      ?data-dica=${o===r&&i<=(tX?.[2]??0)}
      @click=${()=>{fX?fX=!1:iX===void 0&&sX(e,fY(e.mesa,r,i),t)}}
    >
      ${vX(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return S`<main class="jg pc" data-jogo="paciencia">
    ${L(`#/paciencia`,`Menu`,N(e.feitas.length,`jogada`,`jogadas`),A(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${hX}
      @pointermove=${gX}
      @pointerup=${n=>_X(n,e,t)}
      @pointercancel=${pX}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return S`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${h1[t]?.nome}: ${N(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${y1(t)} ${e>1?yX(r-1):w}
            ${e>0?c(r,n,1):w}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>yX(e,(t+1-l.length)*u))}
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
          @click=${()=>sX(e,eY,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*bX+Math.max(0,t.length-1)*xX,i=Math.min(1,SX/Math.max(r,1));return S`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${N(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>S`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*bX*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*bX+a*xX)*i))}
          </div>`})}
      </div>
    </div>
    ${dY(e.mesa)?B(`Todas no lugar!`,`Em ${N(e.feitas.length,`jogada`,`jogadas`)} e ${A(e.segundos)}${rX?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>oX(e.compra,t),{jogo:`paciencia`,texto:`Subi todas as cartas da Paciência em ${A(e.segundos)}.`}):wX(e,t)}
  </main>`}var EX={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?TJ():null;return n===null?CX(t):TX(n,t)},esquecer:aX,bater:()=>{let e=TJ();return e===null||e.feitas.length===0||dY(e.mesa)?!1:(e.segundos+=1,EJ(e),!0)}},eZ=e=>e.split(` `),tZ={facil:eZ(`gato pato sapo vaca foca galo lobo urso leão tatu boca dedo mesa sofá cama copo faca bule pote bolo pipa bola dado roda moto trem casa muro rede lago lama lixo lupa luva meia mala saia neve vela vaso flor rosa pera coco caju figo café suco sopa sino selo sala piso rolo rato rabo onda ilha mapa foto fogo fita gelo gota grão hora jogo lata mato moça mola olho pano pele pena poço raio ramo remo seda seta tela teto tubo vale vila alho arca arco anel aula aipo alvo amor beco bico bife boia bota cabo cano capa cera chão cola copa cuia dama doce duna eixo gado gema gola goma guia irmã isca jaca jipe juba lava leme loja maçã mico nave onça osso ouro pavê pião pino raia riso roça saco soja sono taça teia time toca vara viga xale zero ioiô robô bebê judô vovó`),medio:eZ(`metrô amigo anzol areia arroz avião balão balde banco barco barro beijo bicho bloco blusa bolha bolso botão braço brisa burro cabra caixa calça calor caldo campo canal canoa canto carro carta cauda cerca cesta chave chuva cinto circo cobra coala colar conta coral corda coroa corpo couve cravo creme dança dente disco farol feira festa ficha filme fogão folha forno fruta funil gaita galho ganso garfo golfe gorro grade grama grilo grupo hotel jarra jaula lagoa lápis leite lenço letra limão linha livro lousa louça manga mamão manto metal milho moeda moita molho morro mundo museu navio ninho nuvem palco palha panda papel pasta pedal pedra peixe pente piano pilha pinha pista placa poeta pomar pomba ponte porco porta praia prato prego prima pulga pulso rádio rampa régua reino renda ritmo rocha ronco roupa sabão salsa salto samba selva sinal sítio sonho surfe tampa tango tarde tecla tênis terra tigre tinta torre torta touro trigo troca trono turma urubu vagem vagão vapor varal vento verão vidro viola zebra aluno bacia banho barba batom berço brejo buquê chalé chefe clube dupla fenda flora fonte garoa haste jegue lebre lince malha marca melão morsa nariz pavão pudim quati salão senha telha texto trave valsa vespa gruta potro túnel`),dificil:eZ(`tromba abelha açúcar agenda agulha alface âncora árvore azeite baleia banana batata boneca botina brinco cabana cabelo cabide caneca caneta canela carona casaco castor cavalo cebola cereja chapéu cidade cinema coelho colete colher coluna concha cometa coruja dragão escada escola escova esfera espiga estojo estufa fábula faísca farofa feijão figura flauta gaveta geleia girafa goiaba gorila hélice jacaré janela jardim jiboia joelho jornal lancha leitão macaco maleta médico melado menino moinho muleta música novelo óculos orelha ovelha palito panela paçoca parede parque pastel patins pepino pérola peteca picolé pijama pintor pipoca pirata planta pomada queijo quadro raposa riacho sacola salada sapato semana sirene tambor tapete teatro tecido tijolo tomada tomate toalha trança tucano tulipa veludo viagem violão vulcão xadrez xícara cocada bigode bolero bombom broche bronze careta desejo diário enxada fivela folião garoto guache jaleco laptop oceano pincel rabeca rabada regata safira salsão soneca tabela tigela trator treino varejo vitral zangão`)},nZ=`jogos_palpite_partida`,rZ=`jogos_palpite_placar`,iZ=`jogos_palpite_recentes`,aZ=()=>O(nZ),oZ=e=>k(nZ,e),sZ=e=>O(rZ)?.[e]??{vitorias:0,seguidas:0},cZ=(e,t)=>k(rZ,{...O(rZ),[e]:t}),lZ=e=>O(iZ)?.[e]??[],uZ={facil:{letras:4,palpites:7},medio:{letras:5,palpites:6},dificil:{letras:6,palpites:6}},dZ=e=>lS(e).toUpperCase();function fZ(e,t){let n=[...t].filter((t,n)=>t!==e[n]);return[...e].map((e,r)=>{if(e===t[r])return`certa`;let i=n.indexOf(e);return i<0?`fora`:(n.splice(i,1),`noutra`)})}var pZ=e=>e.palpites.at(-1)===dZ(e.palavra),mZ=e=>pZ(e)||e.palpites.length>=uZ[e.nivel].palpites;function hZ(e){let t=dZ(e.palavra),n=new Map;for(let r of e.palpites)fZ(r,t).forEach((e,t)=>{let i=r[t],a=n.get(i);(a===void 0||e===`certa`||e===`noutra`&&a===`fora`)&&n.set(i,e)});return n}function gZ(e){if(e.dica!==null||mZ(e))return!1;let t=[...dZ(e.palavra)].findIndex((t,n)=>!e.palpites.some(e=>e[n]===t));return t<0?!1:(e.dica=t,!0)}var _Z={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},vZ={certa:`no lugar certo`,noutra:`em outro lugar`,fora:`não tem`},yZ=[`De primeira!`,`Que pontaria!`,`Muito bem!`,`Boa!`,`Na conta!`,`Ufa!`,`No último!`],bZ=[`QWERTYUIOP`,`ASDFGHJKL`,`ZXCVBNM`],xZ=400,SZ=170,CZ=``,wZ=null,TZ,EZ=0;function eQ(){CZ=``,wZ=null,EZ=0,clearTimeout(TZ)}function tQ(e,t){let n=function(e,t,n){let r=tZ[e],i=r.filter(e=>!t.includes(e)),a=i.length>0?i:r;return{nivel:e,palavra:a[M(a.length,n)],palpites:[],rascunho:``,dica:null}}(e,lZ(e),Math.random);(function(e,t){let n=Math.floor(tZ[e].length*2/3),r=[...lZ(e),t].slice(-n);k(iZ,{...O(iZ),[e]:r})})(e,n.palavra),oZ(n),eQ(),y(`palpite/jogar`),t()}function nQ(e,t){var n=e;let r=n.rascunho.length<uZ[n.nivel].letras?`curto`:n.palpites.includes(n.rascunho)?`repetido`:(n.palpites.push(n.rascunho),n.rascunho=``,`valeu`);if(r!==`valeu`){EZ+=1,CZ=r===`curto`?`Faltam letras.`:`Este palpite você já deu.`,t();return}CZ=``,mZ(e)&&cZ(e.nivel,function(e,t){return pZ(t)?{vitorias:e.vitorias+1,seguidas:e.seguidas+ +(t.dica===null)}:{...e,seguidas:0}}(sZ(e.nivel),e)),oZ(e);let i=()=>{wZ=null,pZ(e)&&I(),t()};clearTimeout(TZ),s6()?i():(wZ=e.palpites.length-1,TZ=setTimeout(i,xZ+SZ*uZ[e.nivel].letras),t())}function rQ(e,t,n){if(mZ(e))return!1;if(t===`Enter`)return nQ(e,n),!0;if(t===`Backspace`){let t=e;t.rascunho=t.rascunho.slice(0,-1)}else if(!function(e,t){let n=dZ(t);return mZ(e)||!/^[A-Z]$/.test(n)||e.rascunho.length>=uZ[e.nivel].letras?!1:(e.rascunho+=n,!0)}(e,t))return!1;return CZ=``,oZ(e),n(),!0}var iQ=(e,t,n)=>S`<span class="pl__letra" data-marca=${t??w} aria-label=${n}>${e}</span>`,aQ=(e,t,n)=>S`<li>${iQ(e,t,`${e}, ${vZ[t]}`)} ${n}</li>`;function oQ(e){let t=aZ();return R({jogo:`palpite`,classe:`pl`,nome:`Palpite`,regra:`Há uma palavra secreta, sempre uma coisa do dia a dia. Dê um palpite do mesmo tamanho, e as cores contam o que você acertou. Não precisa pôr acento, e o cê vale por cê-cedilha.`,continuar:t!==null&&!mZ(t)&&t.palpites.length>0?{href:`#/palpite/jogar`,texto:`Continuar: ${_Z[t.nivel]}`}:null,escolhas:Object.keys(uZ).map(t=>{let{vitorias:n,seguidas:r}=sZ(t);return{id:t,nome:_Z[t],detalhe:`${uZ[t].letras} letras`,recorde:n===0?void 0:r>1?`${r} seguidas`:N(n,`vitória`,`vitórias`),escolher:()=>tQ(t,e)}}),extra:S`<ul class="pl__legenda jg__largura">
      ${aQ(`G`,`certa`,`A letra está no lugar certo.`)}
      ${aQ(`A`,`noutra`,`A palavra tem a letra, mas em outro lugar.`)}
      ${aQ(`T`,`fora`,`A palavra não tem a letra, ou não a tem outra vez.`)}
    </ul>`})}function sQ(e,t){let{letras:n}=uZ[e.nivel],r=dZ(e.palavra),i=e.palpites[t];if(i!==void 0){let e=fZ(i,r);return S`<div class="pl__linha" ?data-virando=${wZ===t}>
      ${e.map((e,t)=>iQ(i[t],e,`${i[t]}, ${vZ[e]}`))}
    </div>`}let a=t===e.palpites.length&&!mZ(e);return S`<div class="pl__linha" ?data-vez=${a} data-recusa=${a&&EZ>0?EZ%2:w}>
    ${Array.from({length:n},(t,n)=>{let i=a?e.rascunho[n]??``:``,o=a&&i===``&&e.dica===n;return S`<span
        class="pl__letra"
        ?data-cheia=${i!==``}
        ?data-dada=${o}
        aria-label=${i===``?o?`a dica: ${r[n]}`:`vazia`:i}
        >${o?r[n]:i}</span
      >`})}
  </div>`}function cQ(e,t){let n=hZ(e),r=(n,r,i,a)=>S`<button
      type="button"
      class="pl__tecla"
      data-tecla=${n}
      data-marca=${a??w}
      aria-label=${a===void 0?r:`${r}, ${vZ[a]}`}
      @pointerdown=${e=>e.preventDefault()}
      @click=${()=>rQ(e,n,t)}
    >
      ${i}
    </button>`;return S`<div class="pl__teclado" role="group" aria-label="O teclado">
    ${bZ.map((e,t)=>S`<div class="pl__fila">
          ${t===2?r(`Backspace`,`Apagar`,h6(`apagarLetra`)):w}
          ${[...e].map(e=>r(e,e,e,n.get(e)))}
          ${t===2?r(`Enter`,`Dar o palpite`,h6(`enviar`)):w}
        </div>`)}
  </div>`}function lQ(e,t){let{seguidas:n}=sZ(e.nivel),r=e.palavra.toUpperCase();return pZ(e)?B(yZ[e.palpites.length-1]??`Boa!`,`A palavra era ${r}, em ${N(e.palpites.length,`palpite`,`palpites`)}.${n>1?` São ${n} seguidas!`:``}`,`Outra palavra`,()=>tQ(e.nivel,t),{jogo:`palpite`,texto:`Descobri a palavra do Palpite em ${N(e.palpites.length,`palpite`,`palpites`)}, no ${_Z[e.nivel]}.`}):B(`Era ${r}`,`A próxima você pega.`,`Outra palavra`,()=>tQ(e.nivel,t))}function uQ(e,t){let{letras:n,palpites:r}=uZ[e.nivel],i=mZ(e)&&wZ===null;return S`<main class="jg pl" data-jogo="palpite">
    ${L(`#/palpite`,`Menu`,_Z[e.nivel],`${Math.min(e.palpites.length+1,r)} de ${r}`)}
    <div
      class="pl__palpites"
      style=${`--letras:${n};--linhas:${r}`}
      data-palpites=${e.palpites.length}
    >
      ${Array.from({length:r},(t,n)=>sQ(e,n))}
    </div>
    ${i?lQ(e,t):S`<p class="jg__aviso pl__aviso jg__largura" role="status">${CZ}</p>
            ${cQ(e,t)}
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dica===null?`Dica: mostrar uma letra`:`A dica já foi`,()=>{gZ(e)&&(CZ=`Esta letra é do lugar dela.`),oZ(e),t()},{desligado:e.dica!==null||mZ(e)})}
            </div>`}
  </main>`}var dQ={id:`palpite`,nome:`Palpite`,frase:`Descubra a palavra secreta pelas cores das letras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?aZ():null;return n===null?oQ(t):uQ(n,t)},esquecer:eQ,tecla:(e,t)=>{let n=aZ();return n===null||e===`Enter`&&document.activeElement?.matches(`a, button:not(.pl__tecla)`)?!1:rQ(n,e,t)}},fQ=`jogos_pontes_partida`,pQ=`jogos_pontes_tempos`,mQ=()=>O(fQ),hQ=e=>k(fQ,e),gQ={facil:{largura:6,altura:7,ilhas:9,sorteios:1},medio:{largura:7,altura:9,ilhas:14,sorteios:30},dificil:{largura:8,altura:11,ilhas:20,sorteios:45}},_Q=2;function vQ({largura:e,altura:t,ilhas:n},r){let i=e*t,a=new Set([M(i,r)]),o=new Set,s=new Map,c=(t,n)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([r,i])=>{let o=t+r;return o>=0&&o<e&&a.has((n+i)*e+o)});for(let i=0;i<600&&a.size<n;i+=1){let n=[...a][M(a.size,r)],[i,l]=[[1,0],[-1,0],[0,1],[0,-1]][M(4,r)],u=2+Math.min(M(4,r),M(4,r)),d=[],[f,p]=[n%e,Math.floor(n/e)];for(let m=1;m<=u&&(f+=i,p+=l,!(f<0||p<0||f>=e||p>=t));m+=1){let t=p*e+f;if(o.has(t))break;if(a.has(t)||m===u&&!c(f,p)){let e=[Math.min(n,t),Math.max(n,t)].join();if(m>1&&!s.has(e)){a.add(t);for(let e of d)o.add(e);s.set(e,1+M(2,r))}break}d.push(t)}}return a.size<n?null:s}function yQ(e,t,n){let r=new Map;for(let[e,t]of n)for(let n of e.split(`,`).map(Number))r.set(n,(r.get(n)??0)+t);let i=[...r].sort(([e],[t])=>e-t).map(([e,t])=>({casa:e,pede:t})),a=new Map(i.map((e,t)=>[e.casa,t])),o=[];i.forEach(({casa:n},r)=>{for(let i of[!0,!1]){let s=i?1:e,c=i?(Math.floor(n/e)+1)*e:e*t,l=[];for(let e=n+s;e<c;e+=s){let t=a.get(e);if(t!==void 0){l.length>0&&o.push({de:r,para:t,deitado:i,casas:l});break}l.push(e)}}});let s=o.map(e=>({...e,cruza:o.flatMap((t,n)=>t.deitado!==e.deitado&&t.casas.some(t=>e.casas.includes(t))?[n]:[])}));return{ilhas:i,trechos:s,certas:s.map(e=>n.get([i[e.de]?.casa,i[e.para]?.casa].join())??0)}}var bQ=({ilhas:e,trechos:t})=>e.map((e,n)=>t.flatMap((e,t)=>e.de===n||e.para===n?[t]:[]));function xQ({ilhas:e,trechos:t},n,r){let i=new Uint8Array(e.length);i[0]=1;let a=[0];for(let e=0;e<a.length;e+=1){let o=a[e];for(let e of n[o]){if(r[e]===0)continue;let n=t[e],s=n.de===o?n.para:n.de;i[s]!==1&&(i[s]=1,a.push(s))}}return a.length===e.length}function SQ(e,t,{min:n,max:r}){let i=!0;for(;i;){i=!1;for(let[a,o]of t.entries()){let t=e.ilhas[a]?.pede,s=0,c=0;for(let e of o)s+=n[e],c+=r[e];if(s>t||c<t)return!1;for(let e of o){let[a,o]=[n[e],r[e]],l=Math.min(o,t-s+a),u=Math.max(a,t-c+o);if(u!==a||l!==o){if(u>l)return!1;n[e]=u,r[e]=l,s+=u-a,c+=l-o,i=!0}}}for(let[t,{cruza:a}]of e.trechos.entries())if(n[t]!==0)for(let e of a){if(n[e]>0)return!1;r[e]>0&&(r[e]=0,i=!0)}}return xQ(e,t,r)}function CQ(e,t){let n=bQ(e),r=e.trechos.length,i={min:Array.from({length:r},()=>0),max:Array.from({length:r},()=>2)},a=[],o=()=>{for(let e=0;e<r;e+=1)i.min[e]>0&&i.min[e]===i.max[e]&&!a.includes(e)&&a.push(e)},s=(t,r)=>{let a={min:[...i.min],max:[...i.max]};return a.min[t]=r,a.max[t]=r,!SQ(e,n,a)};if(!SQ(e,n,i))return null;o();let c=0;for(;;){let l=e=>i.min[e]!==i.max[e];if(!e.trechos.some((e,t)=>l(t)))return{pontes:i.min,ordem:a,suposicoes:c};if(c>=t)return null;let u=!1;for(let e=0;e<r&&!u;e+=1)l(e)&&(s(e,i.max[e])?(i.max[e]=i.max[e]-1,u=!0):s(e,i.min[e])&&(i.min[e]=i.min[e]+1,u=!0));if(!u||(c+=1,!SQ(e,n,i)))return null;o()}}function wQ(e,t){let n=gQ[e],r=e===`facil`?0:1/0,i=null;for(let a=1;;a+=1){let o=vQ(n,t);if(o!==null){let e=yQ(n.largura,n.altura,o),t=CQ(e,r);t!==null&&t.suposicoes>=(i?.deducao.suposicoes??0)&&(i={...e,deducao:t})}if(i===null||a<n.sorteios&&i.deducao.suposicoes<_Q)continue;let{ilhas:s,trechos:c,certas:l,deducao:u}=i;return{nivel:e,ilhas:s,trechos:c,pontes:c.map(()=>0),certas:l,ordem:u.ordem,historico:[],segundos:0,dicas:0}}}function TQ(e){let t=e.ilhas.map(()=>0);return e.trechos.forEach((n,r)=>{let i=e.pontes[r];t[n.de]=t[n.de]+i,t[n.para]=t[n.para]+i}),t}function EQ(e){let t=TQ(e);return e.ilhas.every((e,n)=>t[n]===e.pede)&&xQ(e,bQ(e),e.pontes)}var e$=(e,t)=>(e.trechos[t]?.cruza??[]).some(t=>e.pontes[t]>0);function t$(e,t,n){e.historico.push([t,e.pontes[t]]),e.pontes[t]=n}function n$(e){let t=t=>e.certas[t],n=e.pontes.findIndex((e,n)=>e>t(n)),r=n>=0?n:e.ordem.find(n=>e.pontes[n]<t(n));return r===void 0?null:(t$(e,r,t(r)),e.dicas+=1,{trecho:r,tipo:n>=0?`sobra`:`falta`})}var r$={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},i$=40,a$=5,o$=14,s$=null,c$=null,l$=``,u$=!1;function d$(){c$=s$=null,l$=``,u$=!1}function f$(e,t){hQ(wQ(e,Math.random)),d$(),y(`pontes/jogar`),t()}var p$=(e,t)=>{let{largura:n}=gQ[e.nivel];return{x:t%n*i$+i$/2,y:Math.floor(t/n)*i$+i$/2}};function m$(e,t){EQ(e)?(e.dicas===0&&(u$=fm(pQ,e.nivel,e.segundos)),I()):function(e){let t=TQ(e);return e.ilhas.every((e,n)=>t[n]===e.pede)&&!xQ(e,bQ(e),e.pontes)}(e)&&(l$=`As contas batem, mas há um grupo sozinho: todas têm de se ligar.`),hQ(e),t()}function h$(e,t,n){EQ(e)||(c$=null,l$=``,function(e,t){return e.trechos[t]===void 0||e$(e,t)?!1:(t$(e,t,(e.pontes[t]+1)%3),!0)}(e,t)?m$(e,n):(l$=`Uma ponte não passa por cima da outra.`,n()))}function g$(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(gQ[e.nivel].largura*i$+10)/n.width;return{x:(t.clientX-n.left)*r-a$,y:(t.clientY-n.top)*r-a$}}function _$(e,t,n,r){let i=Math.abs(n)>Math.abs(r),a=i?n>0:r>0,o=e.trechos.findIndex(e=>e.deitado===i&&(a?e.de:e.para)===t);return o<0?null:o}function v$(e,{x:t,y:n}){let r=Math.floor(n/i$)*gQ[e.nivel].largura+Math.floor(t/i$),i=e.trechos.flatMap((e,t)=>e.casas.includes(r)?[t]:[]),a=p$(e,r),o=Math.abs(n-a.y)<=Math.abs(t-a.x);return i.find(t=>e.pontes[t]>0)??i.find(t=>e.trechos[t]?.deitado===o)??i[0]??null}function y$(e,t,n){if(EQ(e)||t.button!==0||!t.isPrimary)return;let r=g$(e,t),i=e.ilhas.findIndex(({casa:t})=>{let n=p$(e,t);return Math.hypot(r.x-n.x,r.y-n.y)<i$/2});if(i>=0){t.currentTarget.setPointerCapture(t.pointerId),s$={ilha:i,de:r,trecho:null},n();return}let a=v$(e,r);a!==null&&h$(e,a,n)}function b$(e,t,n){if(s$===null||!t.isPrimary)return;let{x:r,y:i}=g$(e,t),[a,o]=[r-s$.de.x,i-s$.de.y],s=Math.hypot(a,o)<o$?null:_$(e,s$.ilha,a,o);s!==s$.trecho&&(s$.trecho=s,n())}function x$(e){let t=mQ(),n=j(pQ);return R({jogo:`pontes`,classe:`pn`,nome:`Pontes`,regra:`Cada ilha diz quantas pontes quer. Arraste de uma ilha à vizinha para construir: até duas por par, sem cruzar outra. No fim, dá para passear por todas. Todo mar sai só pela lógica.`,continuar:t!==null&&!EQ(t)&&t.historico.length>0?{href:`#/pontes/jogar`,texto:`Continuar: ${r$[t.nivel]}`}:null,escolhas:Object.keys(gQ).map(t=>{let r=n[t];return{id:t,nome:r$[t],detalhe:r===void 0?`${gQ[t].ilhas} ilhas`:A(r),escolher:()=>f$(t,e)}})})}function S$(e,t){return Array.from({length:Math.round(e*t/4)},(n,r)=>C`<path class="pn__onda" d=${`M${(r*61+17)%(e*i$-24)} ${(r*97+23)%(t*i$-12)+8} q5 -5 10 0 t10 0`}></path>`)}var C$=(e,t)=>{let n=e.ilhas[t],{largura:r}=gQ[e.nivel];return`ilha de ${n.pede} (linha ${Math.floor(n.casa/r)+1}, coluna ${n.casa%r+1})`};function w$(e,t,n,r){let i=p$(e,e.ilhas[t.de].casa),a=(t.casas.length+1)*i$,o=e.pontes[n],s=s$!==null&&(t.de===s$.ilha||t.para===s$.ilha),c=o===0?`sem ponte`:N(o,`ponte`,`pontes`);return C`<g class="pn__vao" role="button" tabindex=${r?-1:0} data-trecho=${n} data-pontes=${o}
      ?data-dica=${c$===n} ?data-mira=${s$?.trecho===n} ?data-pode=${s&&!e$(e,n)}
      transform=${`translate(${i.x} ${i.y})${t.deitado?``:` rotate(90)`}`}
      aria-label=${`Da ${C$(e,t.de)} à ${C$(e,t.para)}: ${c}`}>
    <rect class="pn__foco" x="17" y="-11" width=${a-34} height="22" rx="8"></rect>
    <path class="pn__rumo" d=${`M20 0 H${a-20}`}></path>
    ${o===0?w:C`<g class="pn__ponte" transform="translate(13 0)">${e0(o,a-26)}</g>`}
  </g>`}function T$(e,t){let{largura:n,altura:r}=gQ[e.nivel],[i,a]=[n*i$,r*i$],o=TQ(e),s=EQ(e);return S`<main class="jg pn" data-jogo="pontes">
    ${L(`#/pontes`,`Menu`,`${e.ilhas.filter((e,t)=>o[t]===e.pede).length} de ${e.ilhas.length}`,A(e.segundos))}
    <svg
      class="pn__mar jg__toque"
      style=${`--proporcao:${(i+10)/(a+10)}`}
      viewBox="${-5} ${-5} ${i+10} ${a+10}"
      role="group"
      aria-label=${`O mar, com ${e.ilhas.length} ilhas`}
      ?data-pronto=${s}
      @pointerdown=${n=>y$(e,n,t)}
      @pointermove=${n=>b$(e,n,t)}
      @pointerup=${()=>function(e,t){let n=s$;s$=null,n!==null&&(n.trecho===null?(l$=`Arraste até a ilha vizinha, ou toque na água entre as duas.`,t()):h$(e,n.trecho,t))}(e,t)}
      @pointercancel=${()=>{s$=null,t()}}
    >
      <rect class="pn__agua" x=${-5} y=${-5} width=${i+10} height=${a+10} rx="22"></rect>
      ${S$(n,r)}
      <g transform=${`translate(${i*.64} ${a*.47})`}>${t0}</g>
      <g transform=${`translate(${i*.2} ${a*.9}) scale(-1 1)`}>${t0}</g>
      ${e.trechos.map((t,n)=>w$(e,t,n,s))}
      ${e.ilhas.map(({casa:t,pede:n},r)=>{let{x:i,y:a}=p$(e,t),s=o[r];return C`<g class="pn__ilha" data-ilha=${r} data-estado=${s===n?`pronta`:s>n?`demais`:`falta`} ?data-dedo=${s$?.ilha===r}
          transform=${`translate(${i} ${a})`}>
          ${T1}
          <g class="pn__enfeite" transform="translate(9.5 -5)">${w1(t)}</g>
          <circle class="pn__placa" r="9.6"></circle>
          <text class="pn__numero" y="5.4">${n}</text>
        </g>`})}
    </svg>
    ${s?B(`Todas ligadas!`,`Em ${A(e.segundos)}${u$?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>f$(e.nivel,t),{jogo:`pontes`,texto:`Liguei as ${e.ilhas.length} ilhas das Pontes no ${r$[e.nivel]} em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${l$}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){let t=e.historico.pop();t!==void 0&&(e.pontes[t[0]]=t[1])})(e),c$=null,l$=``,hQ(e),t()},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=n$(e);n!==null&&(c$=n.trecho,l$=n.tipo===`sobra`?`Aqui havia ponte demais.`:`Aqui a ponte é certa.`,m$(e,t))}(e,t))}
            </div>`}
  </main>`}var E$={id:`pontes`,nome:`Pontes`,frase:`Ligue as ilhas até dar para passear por todas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?mQ():null;return n===null?x$(t):T$(n,t)},esquecer:d$,bater:()=>{let e=mQ();return e===null||EQ(e)||s$!==null?!1:(e.segundos+=1,hQ(e),!0)},tecla:(e,t)=>{let n=mQ(),r=document.activeElement?.closest(`[data-trecho]`);return n===null||!r||e!==`Enter`&&e!==` `?!1:(h$(n,Number(r.dataset.trecho),t),!0)}},De=`jogos_quatro_partida`,Oe=`jogos_quatro_vitorias`,ke=()=>O(De),Ae=e=>k(De,e),je=42,Me=Array.from({length:je},(e,t)=>t).flatMap(e=>{let[t,n]=[e%7,Math.floor(e/7)];return[[1,0],[0,1],[1,1],[-1,1]].flatMap(([r,i])=>{let a=t+r*3,o=n+i*3;return a<0||a>=7||o>=6?[]:[[0,1,2,3].map(t=>e+t*(i*7+r))]})}),Ne=Array.from({length:je},(e,t)=>Me.flatMap((e,n)=>e.includes(t)?[n]:[])),Pe=e=>e.jogadas.length%2==0?e.saiu:-e.saiu;function Fe(e,t){for(let n=5;n>=0;--n){let r=n*7+t;if(e[r]===0)return r}return null}function Ie(e){let t=Array.from({length:je},()=>0),n=e.saiu,r=null;for(let i of e.jogadas)(r=Fe(t,i))!==null&&(t[r]=n),n=-n;let i=Me.filter(e=>{let n=t[e[0]];return n!==0&&e.every(e=>t[e]===n)}),a=[...new Set(i.flat())],o=a[0]===void 0?0:t[a[0]],s=o===1?`joaninhas`:o===-1?`abelhas`:e.jogadas.length===je?`empate`:`jogando`;return{casas:t,ultima:r,estado:s,alinhadas:a}}var Le=(e,t)=>({modo:e,saiu:t,jogadas:[]});function Re(e){if(e.modo===`dupla`)return Math.min(1,e.jogadas.length);let t=Pe(e)===1?2:1;return e.jogadas.length>=t?t:0}var ze=e=>{e.jogadas.length-=Re(e)},Be=6e4,Ve=3,He=.65,Ue=1e4,We=[0,1,4,9,0],Ge=[3,2,4,1,5,0,6],Ke=65521,qe=0,Je=1,Ye=2;function Xe(e,t){let n=new Int8Array(7),r=new Int8Array(Me.length),i=new Int8Array(Me.length),a=e=>e===1?r:i,o=0,s=0,c=0,l=0,u=new Float64Array(Ke).fill(-1),d=new Int16Array(Ke),f=new Int8Array(Ke),p=new Int8Array(Ke),m=new Int8Array(Ke),ee=e=>{let[t,n]=[r[e],i[e]];return t>0&&n>0?0:We[t]-We[n]},te=e=>(5-n[e])*7+e,h=(e,t,n)=>{let r=a(t);for(let t of Ne[e])o-=ee(t),r[t]=r[t]+n,o+=ee(t);c+=n},g=(e,t)=>{let r=n[e];h(te(e),t,1),n[e]=r+1,l+=2**(e*7+r+ +(t===1))},_=(e,t)=>{let r=n[e]-1;n[e]=r,h(te(e),t,-1),l-=2**(e*7+r+ +(t===1))},ne=e=>n[e]<6,re=(e,t)=>{let n=a(t);for(let t of Ne[te(e)])if(n[t]===3)return!0;return!1};e.forEach((e,t)=>{e!==0&&h(t,e,1)});for(let t=0;t<7;t+=1)for(let r=5;r>=0&&e[r*7+t]!==0;--r)n[t]=n[t]+1;let ie=()=>Ge.filter(ne),v=(e,t,n,r,i)=>{if(s+=1,c===je)return 0;for(let n of Ge)if(ne(n)&&re(n,e))return Ue+t;let a=-1;for(let n of Ge)if(ne(n)&&re(n,-e)){if(a>=0)return-(Ue+t-1);a=n}if(t<=0||s>i)return o*e;let ee=l%Ke,te=u[ee]===l;if(te&&f[ee]===t){let e=d[ee],t=p[ee];if(t===qe||t===Je&&e>=r||t===Ye&&e<=n)return e}let h=a>=0?a:te?m[ee]:-1,ie=l,ae=-1/0,oe=0,se=n;for(let n=-1;n<(a>=0?0:7);n+=1){let a=n<0?h:Ge[n];if(a<0||n>=0&&a===h||!ne(a))continue;g(a,e);let o=-v(-e,t-1,-r,-se,i);if(_(a,e),o>ae&&(ae=o,oe=a),o>se&&(se=o),se>=r)break}return s<=i&&(u[ee]=ie,d[ee]=ae,f[ee]=t,p[ee]=ae>=r?Je:ae<=n?Ye:qe,m[ee]=oe),ae};return{abertas:ie,fecha:e=>ie().find(t=>re(t,e))??null,melhor:(e,n)=>{let r=ie();for(let i=1;i<=e;i+=1){let e=-1/0,a=new Map;for(let o of r){g(o,t);let r=-v(-t,i-1,-1/0,-e,n);_(o,t),a.set(o,r),r>e&&(e=r)}if(s>n||(r=[...r].sort((e,t)=>a.get(t)-a.get(e)),Math.abs(e)>=9958||i+c>=je))break}return r[0]??null}}}function Ze(e,t,n){let{casas:r,estado:i}=Ie(e);if(i!==`jogando`)return null;let a=Pe(e),o=Xe(r,a),s=o.fecha(a);if(s!==null)return s;let c=o.fecha(-a);if(t===`dificil`)return c??o.melhor(je,Be);if(t===`medio`)return c??o.melhor(Ve,1/0);if(c!==null&&n()<He)return c;let l=o.abertas();return l[Math.min(M(l.length,n),M(l.length,n))]??null}var Qe={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},$e=40,Dt=42,Ot=16.5,kt=750,At,jt=null,Mt=``;function Nt(){clearTimeout(At),At=void 0,jt=null,Mt=``}function Pt(e,t,n){Ae(Le(e,t)),Nt(),y(`quatro/jogar`),n()}var Ft=e=>e.modo!==`dupla`&&Pe(e)===-1;function It(e,t,n){if(jt=null,Mt=``,function(e,t){let n=Ie(e);return n.estado!==`jogando`||t<0||t>=7||Fe(n.casas,t)===null?!1:(e.jogadas.push(t),!0)}(e,t)){let{estado:t}=Ie(e);if(t===`joaninhas`&&e.modo!==`dupla`){let t=j(Oe);k(Oe,{...t,[e.modo]:(t[e.modo]??0)+1})}(t===`joaninhas`||t===`abelhas`&&e.modo===`dupla`)&&I(),Ae(e)}else Mt=`Esta coluna já encheu.`;n()}function Lt(e,t,n){Ie(e).estado!==`jogando`||Ft(e)||It(e,t,n)}function Rt(e,t){Ft(e)&&At===void 0&&Ie(e).estado===`jogando`&&(At=setTimeout(()=>{if(At=void 0,e.modo===`dupla`)return;let n=Ze(e,e.modo,Math.random);n!==null&&It(e,n,t)},kt))}function zt(e){let t=ke(),n=j(Oe);return R({jogo:`quatro`,classe:`ql`,nome:`Quatro em Linha`,regra:`Toque numa coluna, e a joaninha cai até a primeira casa livre. Ganha quem alinhar quatro primeiro: deitadas, em pé ou na diagonal. Olho nas abelhas!`,continuar:t!==null&&t.jogadas.length>0&&Ie(t).estado===`jogando`?{href:`#/quatro/jogar`,texto:`Continuar: ${Qe[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(Qe).map(t=>{let r=n[t]??0,i=r===0?`as abelhas`:N(r,`vitória`,`vitórias`);return{id:t,nome:Qe[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>Pt(t,1,e)}})})}var Bt=e=>(e+.5)*$e,Vt=(()=>{let[e,t]=[7*$e,6*$e],n=Array.from({length:42},(e,t)=>{let[n,r]=[Bt(t%7),(Math.floor(t/7)+.5)*$e];return{x:n,y:r,d:`M${n-Ot} ${r} a${Ot} ${Ot} 0 1 0 ${Ot*2} 0 a${Ot} ${Ot} 0 1 0 -33 0 Z`}});return C`<path fill="#1d57c4" fill-rule="evenodd"
      d=${`M-8 4 a12 12 0 0 1 12 -12 H${e-4} a12 12 0 0 1 12 12 V${t} a12 12 0 0 1 -12 12 H4 a12 12 0 0 1 -12 -12 Z ${n.map(e=>e.d).join(` `)}`}></path>
    <path fill="#3f83f5" fill-rule="evenodd"
      d=${`M-8 4 a12 12 0 0 1 12 -12 H${e-4} a12 12 0 0 1 12 12 V${t-4} a12 12 0 0 1 -12 12 H4 a12 12 0 0 1 -12 -12 Z ${n.map(e=>e.d).join(` `)}`}></path>
    ${n.map(e=>C`<circle cx=${e.x} cy=${e.y} r=${Ot} fill="none" stroke="#1d57c4" stroke-width="2.4"></circle>`)}`})();function Ht(e,t,n,r){let i=Fe(t.casas,n),a=Array.from({length:6},(e,r)=>t.casas[r*7+n]).filter(e=>e!==0).length,o=r&&i!==null;return C`<g class="ql__coluna" role="button" tabindex=${o?0:-1} data-coluna=${n} data-pecas=${a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${jt===n}
      aria-label=${`Coluna ${n+1}: ${i===null?`cheia`:N(a,`peça`,`peças`)}`}>
    <rect class="ql__trilho" x=${n*$e+1} y=${-41} width=${38} height=${Dt+6*$e+4} rx="12"></rect>
    ${o?C`<g class="ql__espera" transform=${`translate(${Bt(n)} -24)`}>${o0(Pe(e))}</g>`:w}
  </g>`}var Ut=e=>Pe(e)===1?`joaninhas`:`abelhas`;function Wt(e,{estado:t},n){let r=Math.ceil(e.jogadas.length/2),[i,a]=t===`empate`?[`Empate`,`A mesa encheu, e ninguém alinhou quatro.`]:e.modo===`dupla`?[`As ${t} ganharam!`,`Com ${N(r,`peça`,`peças`)}.`]:t===`joaninhas`?[`Você ganhou!`,`No ${Qe[e.modo]}, com ${N(r,`joaninha`,`joaninhas`)}.`]:[`As abelhas ganharam`,`Desfazer volta a última jogada, para tentar outro caminho.`];return B(i,a,`Jogar outra`,()=>Pt(e.modo,-e.saiu,n),t===`joaninhas`&&e.modo!==`dupla`?{jogo:`quatro`,texto:`Alinhei quatro joaninhas e ganhei das abelhas no Quatro em Linha, no ${Qe[e.modo]}.`}:null)}function Gt(e,t){Rt(e,t);let n=Ie(e),r=n.estado===`jogando`,i=r&&!Ft(e),a=e=>n.casas.filter(t=>t===e).length,[o,s]=[7*$e,6*$e];return S`<main class="jg ql" data-jogo="quatro">
    ${L(`#/quatro`,`Menu`,Qe[e.modo],`${a(1)} × ${a(-1)}`)}
    <svg
      class="ql__mesa"
      viewBox="${-8} ${-42} ${o+16} ${s+Dt+14}"
      role="group"
      aria-label=${`A mesa, de 7 colunas por 6 linhas`}
      data-vez=${r?Ut(e):w}
      @click=${n=>{let r=n.target.closest(`[data-coluna]`);r!==null&&Lt(e,Number(r.dataset.coluna),t)}}
    >
      <rect class="ql__fundo" x="-4" y="-4" width=${o+8} height=${s+10} rx="10"></rect>
      ${n.casas.map((e,t)=>e===0?w:C`<g transform=${`translate(${Bt(t%7)} ${(Math.floor(t/7)+.5)*$e})`}>
              <g class="ql__peca" data-casa=${t} data-lado=${e} ?data-chegou=${n.ultima===t}
                ?data-alinhada=${n.alinhadas.includes(t)} ?data-apagada=${n.alinhadas.length>0&&!n.alinhadas.includes(t)}
                style=${`--queda:${-(Math.floor(t/7)+1.4)*$e}px;--tempo:${.24+Math.floor(t/7)*.055}s`}
                >${o0(e)}</g></g>`)}
      ${Vt}
      ${n.alinhadas.map((e,t)=>C`<circle class="ql__anel" style=${`--n:${t}`} cx=${Bt(e%7)}
            cy=${(Math.floor(e/7)+.5)*$e} r=${17}></circle>`)}
      ${Array.from({length:7},(t,r)=>Ht(e,n,r,i))}
    </svg>
    ${r?S`<p class="jg__aviso jg__largura" role="status">${Ft(e)?`As abelhas estão pensando…`:Mt===``?e.modo===`dupla`?`A vez é das ${Ut(e)}.`:`A sua vez: escolha uma coluna.`:Mt}</p>`:Wt(e,n,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{Nt(),ze(e),Ae(e),t()},{desligado:Re(e)===0||n.estado===`joaninhas`&&e.modo!==`dupla`})}
      ${r?z(`dica`,`Dica`,()=>function(e,t){jt=Ze(e,`dificil`,Math.random),Mt=jt===null?``:`Experimente a coluna ${jt+1}.`,t()}(e,t),{desligado:!i}):w}
    </div>
  </main>`}var Kt={id:`quatro`,nome:`Quatro em Linha`,frase:`Joaninhas contra abelhas: alinhe quatro antes delas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?ke():null;return n===null?zt(t):Gt(n,t)},esquecer:Nt,tecla:(e,t)=>{let n=ke();if(n===null)return!1;let r=document.activeElement?.closest(`[data-coluna]`),i=e===`Enter`||e===` `?Number(r?.dataset.coluna??NaN):Number(e)-1;return!Number.isInteger(i)||i<0||i>=7?!1:(Lt(n,i,t),!0)}},qt=`jogos_sudoku_partida`,Jt=`jogos_sudoku_opcoes`,Yt=`jogos_sudoku_tempos`,Xt={relogio:!0,marcarRepetidos:!0,conferir:!1},Zt=()=>O(qt),Qt=e=>k(qt,e),$t=()=>({...Xt,...O(Jt)}),Dn=e=>k(Jt,e),On=[1,2,3,4,5,6,7,8,9],kn=Array.from({length:81},(e,t)=>t),An=[0,1,2,3,4,5,6,7,8].flatMap(e=>[kn.filter(t=>Math.floor(t/9)===e),kn.filter(t=>t%9===e),kn.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),jn=kn.map(e=>[...new Set(An.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]),Mn=1022;function Nn(e,t){let n=0;for(let r of jn[t]??[])n|=1<<(e[r]??0);return Mn&~n}function Pn(e){let t=0;for(let n=e;n!==0;n&=n-1)t+=1;return t}var Fn=e=>On.filter(t=>!!(e&1<<t)),In=e=>31-Math.clz32(e&-e);function Ln(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function Rn(e){let t=-1,n=0,r=10;for(let i of kn){if(e[i]!==0)continue;let a=Nn(e,i),o=Pn(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:Fn(n)}}function zn(e,t=2){let n=[...e],r=0,i=()=>{let e=Rn(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function Bn(e){let t=kn.map(()=>0),n=()=>{let r=Rn(t);if(r===null)return!0;for(let i of Ln(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function Vn(e){let t=kn.map(t=>e[t]===0?Nn(e,t):0);for(let e of kn){let n=t[e]??0;if(n!==0&&!(n&n-1))return[e,In(n)]}for(let e of An){let n=0,r=0;for(let i of e){let e=t[i]??0;r|=n&e,n|=e}let i=n&~r;if(i===0)continue;let a=In(i),o=e.find(e=>!!((t[e]??0)&1<<a));if(o!==void 0)return[o,a]}return null}function Hn(e){let t=[...e];for(let e=Vn(t);e!==null;e=Vn(t))t[e[0]]=e[1];return!t.includes(0)}var Un={facil:40,medio:31,dificil:24};function Wn(e,t,n){let r=[...e],i=81;for(let e of Ln(kn,n)){if(i<=Un[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?zn(r)===1:Hn(r))?--i:r[e]=n}return r}function Gn(e,t){let n=Bn(t),r=Wn(n,e,t);for(let i=0;i<20&&e===`dificil`&&Hn(r);i++)n=Bn(t),r=Wn(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:kn.map(()=>0),historico:[],segundos:0,dicas:0}}function Kn(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function qn(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){Kn(e,[[t,0,0]]);return}let r=(jn[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});Kn(e,[[t,n,0],...r])}function Jn(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||Kn(e,[[t,0,0]])}function Yn(e){return e.valores.every((t,n)=>t===e.solucao[n])}var Xn=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],Zn=e=>Xn.find(([t])=>t===e)?.[1]??e,Qn=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],$n=null,Dr=!1,Or=!1;function kr(){$n=null,Or=Dr=!1}function Ar(e,t){Qt(Gn(e,Math.random)),kr(),y(`sudoku/jogar`),t()}function jr(e,t,n){Yn(e)||(t(),Yn(e)&&I(),Yn(e)&&e.dicas===0&&(Or=fm(Yt,e.nivel,e.segundos)),Qt(e),n())}function Mr(e,t){$n!==null&&(Dr?function(e,t,n){e.dados[t]===0&&e.valores[t]===0&&Kn(e,[[t,0,(e.notas[t]??0)^1<<n]])}(e,$n,t):qn(e,$n,t))}var Nr={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function Pr(e){let t=$t(),n=Zt(),r=j(Yt);return R({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.`,continuar:n!==null&&!Yn(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${Zn(n.nivel)}`}:null,escolhas:Xn.map(([t,n])=>{let i=r[t];return{id:t,nome:n,detalhe:i===void 0?`sem tempo ainda`:`melhor: ${A(i)}`,escolher:()=>Ar(t,e)}}),extra:S`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${Qn.map(([n,r])=>_6(n,r,t[n],r=>{Dn({...t,[n]:r}),e()}))}
      </div>`})}function Fr(e,t,n){let r=t.marcarRepetidos?function(e){return new Set(kn.filter(t=>e[t]!==0&&jn[t]?.some(n=>e[n]===e[t])))}(e.valores):new Set,i=new Set($n===null?[]:jn[$n]),a=$n===null?0:e.valores[$n];return S`<div class="sd__grade">
    ${e.valores.map((o,s)=>{let c=e.dados[s]!==0,l=r.has(s)||t.conferir&&o!==0&&o!==e.solucao[s],u=e.notas[s]??0;return S`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${o===0?`vazia`:o}`}
        aria-pressed=${$n===s}
        data-i=${s}
        ?data-quadro=${(Math.floor(s/27)+Math.floor(s%9/3))%2==1}
        data-valor=${o}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${o!==0&&o===a}
        ?data-errada=${l}
        @click=${()=>{$n=s,n()}}
      >
        ${o===0?u===0?w:S`<span class="sd__notas"
                >${On.map(e=>S`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function Ir(e,t){let n=$t(),r=n=>()=>jr(e,n,t),i=e.dicas>0?`, com ${N(e.dicas,`dica`,`dicas`)}`:``;return S`<main class="jg sd" data-jogo="sudoku">
    ${L(`#/sudoku`,`Menu`,Zn(e.nivel),n.relogio?A(e.segundos):w)}
    ${Fr(e,n,t)}
    ${Yn(e)?B(`Resolvido!`,`Em ${A(e.segundos)}${Or?`, o seu melhor tempo`:``}${i}.`,`Jogar outro`,()=>Ar(e.nivel,t),{jogo:`sudoku`,texto:`Resolvi um Sudoku no ${Zn(e.nivel)} em ${A(e.segundos)}${i}.`}):S`<div class="sd__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,r(()=>function(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}(e)),{desligado:e.historico.length===0})}
              ${z(`apagar`,`Apagar`,r(()=>$n!==null&&Jn(e,$n)))}
              ${z(`anotar`,`Anotar`,()=>{Dr=!Dr,t()},{ligado:Dr})}
              ${z(`dica`,`Dica`,r(()=>{$n=function(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:kn.find(n);return r===void 0?null:(qn(e,r,e.solucao[r]??0),e.dicas+=1,r)}(e,$n)}))}
            </div>
            <div class="sd__numeros jg__largura">
              ${On.map(t=>S`<button
                    type="button"
                    class="jg__botao"
                    data-numero=${t}
                    ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                    @click=${r(()=>Mr(e,t))}
                  >
                    ${t}
                  </button>`)}
            </div>`}
  </main>`}var Lr=`jogos_telhado_recordes`,Rr=1500,zr=320,Br=380,Vr=`normal`,Hr=null,Ur=null;function Wr(){Ur?.parar(),Hr=Ur=null}var Gr={susto:`Ai!`,queda:`Lá vem o balão!`,vida:`Uma vida de volta!`,pombo:`Que pulo!`};function Kr(e,t){let n=Hr;if(n===null||n.parada||iv(n.partida))return;let r=n.partida;n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null);for(let t of n.brilhos)t.idade+=e;n.brilhos=n.brilhos.filter(e=>e.idade<zr);for(let t of vv(r,e,Math.random)){let e=Gr[t];e!==void 0&&(n.recado={texto:e,falta:Rr}),(t===`peixe`||t===`dourado`)&&n.brilhos.push({x:r.x+5,y:r.y-6,dourado:t===`dourado`,idade:0})}iv(r)&&(n.recado=null,n.recorde=pm(Lr,r.ritmo,ov(r)),n.recorde&&I()),t()}function qr(e){Wr(),Hr={partida:function(e,t){let n={ritmo:e,x:0,y:92,vy:0,chao:!0,noAr:0,segura:null,pedido:0,cambalhota:!0,gira:null,vidas:7,peixes:0,dourados:0,balao:!1,susto:0,telhados:[{numero:0,x:-110,fim:110*1.1,y:92,coisas:[]}],noCeu:[],feitos:0,sobra:0};return lv(n,t),n}(Vr,Math.random),parada:!0,comecou:!1,recorde:!1,recado:null,brilhos:[]},Ur=o5(t=>Kr(t,e),()=>{Hr!==null&&(Hr.parada=!0,uv(Hr.partida)),e()}),e()}function Jr(e){Hr===null||iv(Hr.partida)||(Hr.parada?(Hr.parada=!1,Hr.comecou=!0,e()):function(e){iv(e)||e.segura!==null||(e.segura=0,e.pedido=b0)}(Hr.partida))}var Yr=()=>{Hr!==null&&uv(Hr.partida)};function Xr(e){let t=j(Lr);return R({jogo:`telhado`,classe:`gt`,nome:`Gato no Telhado`,regra:`O gato corre sozinho, e o toque pula. Segure para ir mais alto, e toque de novo no ar para dar a cambalhota. Pesque os peixes: a cada 50, uma das sete vidas volta.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(s0).map(n=>{let r=t[n];return{id:n,nome:s0[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${rs(r)}`,escolher:()=>function(e,t){Wr(),Vr=e,y(`telhado/jogar`),t()}(n,e)}})})}function Zr(e){let t=e.gira===null||s6()?0:Math.min(1,e.gira/Br)*360,n=e.chao||e.balao?0:Math.max(-18,Math.min(18,e.vy/7));return C`<g class="gt__gato" opacity=${e.susto>0&&!e.balao&&!iv(e)&&Math.floor(e.susto/110)%2==1?.35:1} transform=${`translate(26 ${e.y.toFixed(2)})`}>
    ${e.balao?Ty:w}
    <g transform=${`rotate(${(t+n).toFixed(1)} 0 -6)`}>${wy(e.x/3.2,!e.chao)}</g>
  </g>`}var Qr=e=>C`<g role="img" aria-label=${N(e,`vida`,`vidas`)}>${Array.from({length:7},(t,n)=>C`<path class="gt__vida" ?data-foi=${n>=e} d=${Ey}
      transform=${`translate(${7+n*7.6} 8) scale(1.05)`}></path>`)}</g>`;function $r(e,t){let n=e.x-26,r=e.telhados.filter(e=>e.x<n+110+4&&e.fim>n-4);return C`${d7([],()=>Tv)} ${function(e){let t=Math.floor(e/Cv),n=Math.max(0,(e/Cv-t-.65)/wv);return C`${Ev[t%Sv.length]}
    ${n>0?C`<g opacity=${n.toFixed(2)}>${Ev[(t+1)%Sv.length]}</g>`:``}`}(e.x)}
    ${ay.map(({anda:t,volta:n,desenho:r})=>C`<g transform=${`translate(${(-(e.x*t%n)).toFixed(2)} 0)`}>${r}</g>`)}
    <g transform=${`translate(${(-n).toFixed(2)} 0)`}>
      ${dS(r,e=>e.numero,t=>C`<g transform=${`translate(${t.x.toFixed(2)} 0)`}>${d7([t],()=>dy(t))}</g>
          ${t.coisas.filter(e=>e.tipo===`pombo`).map(n=>function(e,t,n){let r=e.usada?Math.max(0,n-e.x):0,i=e.usada&&Math.floor(r/5)%2==0;return C`<g transform=${`translate(${e.x+r*1.3} ${t-r*1.1})`}>${e.usada?C`<g transform=${i?`scale(1 0.8)`:``}>${py}</g>`:fy}</g>`}(n,t.y,e.x))}`)}
      ${dS(e.noCeu.filter(e=>e.x<n+110+6&&e.x>n-6),e=>e.numero,e=>C`<g transform=${`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`}>${e.dourado?gy:hy}</g>`)}
      ${t.map(e=>{let t=e.idade/zr;return C`<path d=${e2} fill=${e.dourado?`#ffd83d`:`#fff`} opacity=${(1-t).toFixed(2)}
          transform=${`translate(${e.x+t*6} ${e.y-t*9}) scale(${.7+t*(e.dourado?1.8:1)})`}></path>`})}
    </g>
    ${Zr(e)} ${Qr(e.vidas)}`}function Di(e){Hr===null&&qr(e);let t=Hr,n=t.partida,r=iv(n)?null:t.parada?t.comecou?`Pausado: toque para correr`:`Toque para correr`:t.recado?.texto??null;return S`<main class="jg gt" data-jogo="telhado">
    ${L(`#/telhado`,`Menu`,`${rs(ov(n))} pontos`,`${rs(av(n))} m`)}
    <div
      class="gt__area jg__toque"
      @pointerdown=${t=>{t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),Jr(e))}}
      @pointerup=${Yr}
      @pointercancel=${Yr}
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
          ${$r(n,t.brilhos)}
        </svg>
        <p class="gt__recado" role="status" ?data-vazio=${r===null}>${r??w}</p>
      </div>
      ${iv(n)?w:S`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Correr`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${iv(n)?B(t.recorde?`Recorde!`:`Foram-se as sete vidas`,`${rs(av(n))} metros e ${N(n.peixes,`peixe`,`peixes`)}: ${rs(ov(n))} pontos no ritmo ${s0[n.ritmo][0]}.`,`De novo`,()=>qr(e),{jogo:`telhado`,texto:`O meu gato correu ${rs(av(n))} metros no Gato no Telhado e fez ${rs(ov(n))} pontos.`}):w}
  </main>`}var Oi=new Set([` `,`ArrowUp`,`w`,`W`]),ki={id:`telhado`,nome:`Gato no Telhado`,frase:`Um toque pula: corra pelos telhados e pesque os peixes.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?Di(t):Xr(t),esquecer:Wr,tecla:(e,t)=>Hr===null||iv(Hr.partida)||!Oi.has(e)?!1:(Jr(t),!0),teclaSolta:e=>{Oi.has(e)&&Yr()}},Ai=`jogos_tintas_partida`,ji=`jogos_tintas_jogadas`,Mi=()=>O(Ai),Ni=e=>k(Ai,e),Pi={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},Fi=2,Ii=e=>e.map(e=>[...e]);function Li(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var Ri=e=>e.length===4&&Li(e)===4,zi=e=>e.every(e=>e.length===0||Ri(e));function Bi(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(Li(r),4-i.length)}function Vi(e,t){let n=Bi(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function Hi(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||Ri(r))return;let a=Li(r);e.forEach((o,s)=>{let c=[i,s],l=Bi(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function Ui(e,t){let n=new Set,r=[],i=e=>{if(zi(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of Hi(e)){let n=Ii(e);if(Vi(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(Ii(e))?r:null}var Wi=3e3,Gi=2e4;function Ki(e,t){let{cores:n}=Pi[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=mm(r,t),a=Array.from({length:n+Fi},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(Ri)||Ui(a,Wi)===null))return{nivel:e,inicio:a,frascos:Ii(a),feitas:[],dicas:0}}}function qi(e){e.feitas.pop(),e.frascos=Ii(e.inicio);for(let t of e.feitas)Vi(e.frascos,t)}function Ji(e){e.frascos=Ii(e.inicio),e.feitas=[]}var Yi=e=>JSON.stringify(e);function Xi(e){let t=Ui(e.frascos,Gi);if(t===null)return null;let n=new Map,r=Ii(e.frascos);for(let e of t)n.set(Yi(r),e),Vi(r,e);return n}var Zi={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Qi=[{nome:`vermelho`,cor:`#d93a35`,forma:C`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:C`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:C`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:C`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:C`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:C`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:C`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:C`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:C`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:C`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],$i=null,Da=null,Oa=null,ka=``,Aa=!1;function ja(){Oa=Da=$i=null,ka=``,Aa=!1}function Ma(e,t){Ni(Ki(e,Math.random)),ja(),y(`tintas/jogar`),t()}function Na(e,t,n){t(e),Da=$i=null,ka=``,Ni(e),n()}function Pa(e,t,n){if(zi(e.frascos))return;let r=e.frascos[t]??[];if(ka=``,$i===t)$i=null;else if($i!==null&&Bi(e.frascos,[$i,t])>0){let r=[$i,t];Na(e,e=>function(e,t){return Vi(e.frascos,t)?(e.feitas.push(t),!0):!1}(e,r),n),zi(e.frascos)?(e.dicas===0&&(Aa=fm(ji,e.nivel,e.feitas.length)),I()):Ri(e.frascos[t]??[])&&requestAnimationFrame(()=>l6(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!Ri(r)?$i=t:($i=null,ka=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}function Fa(e,t){let n=Yi(e.frascos);Oa?.has(n)||(Oa=Xi(e)),Da=Oa?.get(n)??null,$i=Da?.[0]??null,ka=Da===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${Da[0]+1} para o ${Da[1]+1}.`,e.dicas+=1,Ni(e),t()}function Ia(e){let t=Mi(),n=j(ji);return R({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!zi(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${Zi[t.nivel]}`}:null,escolhas:Object.keys(Pi).map(t=>{let r=n[t];return{id:t,nome:Zi[t],detalhe:r===void 0?`${Pi[t].cores} cores`:`em ${N(r,`despejo`,`despejos`)}`,escolher:()=>Ma(t,e)}})})}var La=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>Qi[e]?.nome??``).join(`, `)}`,Ra=e=>S`<i class="tt__camada" style=${`--cor:${Qi[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${Qi[e]?.forma}</svg></i
  >`;function za(e,t){let{colunas:n}=Pi[e.nivel],r=Math.ceil(e.frascos.length/n),i=zi(e.frascos);return S`<main class="jg tt" data-jogo="tintas">
    ${L(`#/tintas`,`Menu`,N(e.feitas.length,`despejo`,`despejos`),Zi[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>S`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${La(n)}`}
            aria-pressed=${$i===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${Ri(n)}
            ?data-recebe=${$i!==null&&Bi(e.frascos,[$i,r])>0}
            ?data-dica=${Da?.[1]===r}
            @click=${()=>Pa(e,r,t)}
          >
            ${n.map(Ra)}
          </button>`)}
    </div>
    ${i?B(`Tudo separado!`,`Em ${N(e.feitas.length,`despejo`,`despejos`)}${Aa?`, o seu recorde`:``}.`,`Jogar outro`,()=>Ma(e.nivel,t),{jogo:`tintas`,texto:`Separei as cores das Tintas no ${Zi[e.nivel]} com ${N(e.feitas.length,`despejo`,`despejos`)}.`}):S`<p class="jg__aviso jg__largura" role="status">${ka}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>Na(e,qi,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>Fa(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>Na(e,Ji,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var Ba={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?Mi():null;return n===null?Ia(t):za(n,t)},esquecer:ja},Va=`jogos_toupeiras_recordes`,Ha=6e4,Ua=3e3,Wa=()=>({resta:Ha,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),Ga=e=>Math.min(5,1+Math.floor(e.seguidas/5)),Ka=e=>1-e.resta/Ha;function qa(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*Ka(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[M(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*Ka(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function Ja(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-Ua),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*Ga(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var Ya={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},Xa=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],Za=null,Qa=null;function $a(){Qa?.parar(),Za=Qa=null}function Do(e){Qa?.parar(),Za={rodada:Wa(),parada:!1,recorde:!1},Qa=o5(t=>{let n=Za;n===null||n.parada||n.rodada.resta<=0||(qa(n.rodada,t,Math.random),Oo(),e())},()=>{Za!==null&&(Za.parada=!0),e()}),e()}function Oo(){Za===null||Za.rodada.resta>0||pm(`jogos_toupeiras_recordes`,`minuto`,Za.rodada.pontos)&&(Za.recorde=!0,I())}function ko(e,t){Za===null||Za.parada||(Ja(Za.rodada,e),Oo(),t())}function Ao(e){Za===null&&Do(e);let t=Za,n=t.rodada;return S`<main class="jg tp" data-jogo="toupeiras">
    ${L(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${Ga(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return S`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${Xa[r]}: ${i?Ya[i.tipo]:`vazia`}`}
          @pointerdown=${()=>ko(r,e)}
          @click=${t=>{t.detail===0&&ko(r,e)}}
        >
          ${i?o2(i.tipo):w}
        </button>`})}
    </div>
    ${n.resta<=0?B(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>Do(e),{jogo:`toupeiras`,texto:`Fiz ${n.pontos} pontos nas Toupeiras em um minuto.`}):S`<div class="jg__acoes jg__largura">
            ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}var jo={id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?Ao(t):function(e){let t=j(Va).minuto;return R({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{$a(),y(`toupeiras/jogar`),e()}}]})}(t),esquecer:$a,tecla:(e,t)=>{let n=Xa.indexOf(e);return n<0?!1:(ko(n,t),!0)}},Mo=`jogos_vagalumes_partida`,No=`jogos_vagalumes_tempos`,Po=()=>O(Mo),Fo=e=>k(Mo,e),Io={facil:{largura:6,altura:7,pares:5,numeros:.7,suposicoes:0},medio:{largura:7,altura:9,pares:8,numeros:.5,suposicoes:4},dificil:{largura:8,altura:11,pares:11,numeros:0,suposicoes:12}};function Lo(e,t){let n=e.length,r=[],i=[];for(let a=0;a<n;a+=1){let o=[],s=[];for(let r of[1,-1,t,-t])for(let i=a+r;i>=0&&i<n&&!(Math.abs(r)===1&&Math.floor(i/t)!==Math.floor(a/t)||e[i]!==-2);i+=r)i===a+r&&s.push(i),o.push(i);r.push(o),i.push(s)}return{casas:e,ve:r,encosta:i}}var Ro=1,zo=2;function Bo({casas:e,ve:t,encosta:n},r,i){let a=!0,o=(e,t)=>{r[e]=t,a=!0,t===Ro&&i?.push(e)};for(;a;){a=!1;for(let i=0;i<e.length;i+=1){let a=e[i];if(a===-1)continue;let s=a===-2?t[i]:n[i],c=0,l=0,u=-1;for(let e of s)r[e]===Ro?c+=1:r[e]===0&&(l+=1,u=e);if(a>=0){if(c>a||c+l<a)return!1;if(l===0)continue;if(c===a||c+l===a){let e=c===a?zo:Ro;for(let t of s)r[t]===0&&o(t,e)}}else if(r[i]===Ro){if(c>0)return!1;if(l>0)for(let e of s)r[e]===0&&o(e,zo)}else if(c>0)r[i]===0&&o(i,zo);else{let e=+(r[i]===0);if(l+e===0)return!1;l+e===1&&o(e===1?i:u,Ro)}}}return!0}function Vo(e,t){let{casas:n}=e,r=new Uint8Array(n.length),i=[];if(!Bo(e,r,i))return null;for(let a=0;;a+=1){let o=e=>n[e]===-2&&r[e]===0;if(!n.some((e,t)=>o(t)))return i;if(a>=t)return null;let s=!1;for(let t=0;t<n.length&&!s;t+=1)if(o(t))for(let n of[Ro,zo]){let a=r.slice();if(a[t]=n,!Bo(e,a,null)){r[t]=n===Ro?zo:Ro,r[t]===Ro&&i.push(t),s=!0;break}}if(!s||!Bo(e,r,i))return null}}function Ho({largura:e,altura:t,pares:n},r){let i=e*t,a=Array.from({length:i},()=>-2);for(let e=0;e<n;e+=1){let e=M(i,r);a[e]=-1,a[i-1-e]=-1}return a}function Uo(e,t){let n=Io[e];for(;;){let r=Ho(n,t),i=Lo(r,n.largura);if(r.some((e,t)=>e===-2&&i.encosta[t]?.length===0))continue;let a=new Set,o=new Set;for(let e of mm([...r.keys()],t))if(!(r[e]!==-2||o.has(e))){a.add(e),o.add(e);for(let t of i.ve[e]??[])o.add(t)}let s=mm([...r.keys()].filter(e=>r[e]===-1),t);for(let e of s)r[e]=(i.encosta[e]??[]).filter(e=>a.has(e)).length;let c=Vo(i,n.suposicoes);if(c===null)continue;let l=s.length;for(let e of s){if(l<=s.length*n.numeros)break;let t=r[e];r[e]=-1;let a=Vo(i,n.suposicoes);a===null?r[e]=t:(c=a,--l)}return{nivel:e,casas:r,marcas:r.map(()=>0),certos:c,historico:[],segundos:0,dicas:0}}}function Wo(e){let{largura:t}=Io[e.nivel],n=Lo(e.casas,t),r=t=>e.marcas[t]===1,i=e.casas.map(()=>null),a=new Set;return e.marcas.forEach((e,o)=>{if(e===1){i[o]=0;for(let e of n.ve[o]??[]){let n=Math.abs(e%t-o%t)+Math.abs(Math.floor(e/t)-Math.floor(o/t));i[e]=Math.min(i[e]??n,n),r(e)&&a.add(o)}}}),{luz:i,brigam:a,encostam:n.encosta.map(e=>e.filter(r).length)}}function Go(e,{luz:t,brigam:n,encostam:r}=Wo(e)){return n.size===0&&e.casas.every((e,n)=>e===-2?t[n]!==null:e===-1||e===r[n])}function Ko(e,t,n){e.historico.push([t,e.marcas[t]]),e.marcas[t]=n}var qo={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Jo=40,Yo=null,Xo=``,Zo=!1;function Qo(){Yo=null,Xo=``,Zo=!1}function $o(e,t){Fo(Uo(e,Math.random)),Qo(),y(`vagalumes/jogar`),t()}function Ds(e,t){Go(e)&&(e.dicas===0&&(Zo=fm(No,e.nivel,e.segundos)),I()),Fo(e),t()}function Os(e,t,n){if(!Go(e)){if(Yo=null,Xo=``,function(e,t){return e.casas[t]===-2&&(Ko(e,t,(e.marcas[t]+1)%3),!0)}(e,t))Ds(e,n);else{let r=e.casas[t];Xo=r<0?`A moita só para a luz.`:`${N(r,`vaga-lume encosta`,`vaga-lumes encostam`)} nesta moita.`,n()}}}function ks(e,t){let n=function(e){let t=e.marcas.findIndex((t,n)=>t===1&&!e.certos.includes(n)),n=t>=0?t:e.certos.find(t=>e.marcas[t]!==1);return n===void 0?null:(Ko(e,n,t>=0?2:1),e.dicas+=1,{casa:n,tipo:t>=0?`sobra`:`falta`})}(e);n!==null&&(Yo=n.casa,Xo=n.tipo===`sobra`?`Aqui não mora vaga-lume.`:`Aqui mora um, pelo que já se sabe.`,Ds(e,t))}function As(e){let t=Po(),n=j(No);return R({jogo:`vagalumes`,classe:`vl`,nome:`Vaga-lumes`,regra:`Clareie o jardim inteiro. Cada vaga-lume ilumina a linha e a coluna até a moita, e dois não podem se ver. O número diz quantos encostam na moita. Toque de novo para marcar um xis.`,continuar:t!==null&&!Go(t)&&t.historico.length>0?{href:`#/vagalumes/jogar`,texto:`Continuar: ${qo[t.nivel]}`}:null,escolhas:Object.keys(Io).map(t=>{let r=n[t],{largura:i,altura:a}=Io[t];return{id:t,nome:qo[t],detalhe:r===void 0?`${i} por ${a}`:A(r),escolher:()=>$o(t,e)}})})}function js(e,t,n){let{largura:r}=Io[e.nivel],i=`Linha ${Math.floor(t/r)+1}, coluna ${t%r+1}`,a=e.casas[t];return a===-2?e.marcas[t]===1?`${i}: vaga-lume${n.brigam.has(t)?`, que vê outro`:``}`:`${i}: ${n.luz[t]===null?`escuro`:`claro`}${e.marcas[t]===2?`, com xis`:``}`:a<0?`${i}: moita`:`${i}: moita de ${a}, com ${n.encostam[t]}`}function Ms(e,t,n,r,i){let{largura:a}=Io[e.nivel],[o,s]=[t%a,Math.floor(t/a)],c=e.casas[t],l=n.luz[t]??null,u=e.marcas[t],d=n.encostam[t],f=c<0?w:d===c?`certa`:d>c?`demais`:`falta`;return C`<g class="vl__casa" role="button" tabindex=${r?-1:0} data-casa=${t}
      ?data-par=${(o+s)%2==0} ?data-moita=${c!==-2} data-conta=${f}
      ?data-clara=${l!==null} ?data-luz=${u===1} ?data-xis=${u===2}
      ?data-dica=${Yo===t} transform=${`translate(${(o+.5)*Jo} ${(s+.5)*Jo})`}
      style=${`--longe:${l??0}`} aria-label=${js(e,t,n)}
      @click=${()=>Os(e,t,i)}>
    <rect class="vl__chao" x="-20" y="-20" width="40" height="40"></rect>
    <rect class="vl__clarao" x="-20" y="-20" width="40" height="40"></rect>
    ${c===-2?w:c2(c)}
    ${u===1?C`<g class="vl__bicho">${s2(n.brigam.has(t))}</g>`:w}
    ${u===2&&!r?l2:w}
    <rect class="vl__foco" x="-18" y="-18" width="36" height="36" rx="7"></rect>
  </g>`}function Ns(e,t){let{largura:n,altura:r}=Io[e.nivel],i=Wo(e),a=Go(e,i),o=e.casas.filter((e,t)=>e===-2&&i.luz[t]===null).length,s=Xo===``?i.brigam.size>0?`Dois vaga-lumes estão se vendo.`:``:Xo;return S`<main class="jg vl" data-jogo="vagalumes">
    ${L(`#/vagalumes`,`Menu`,o===0?`Tudo claro`:`${o} no escuro`,A(e.segundos))}
    <svg
      class="vl__jardim"
      style=${`--proporcao:${n/r}`}
      viewBox="0 0 ${n*Jo} ${r*Jo}"
      role="group"
      aria-label=${`O jardim, de ${r} linhas por ${n} colunas`}
      ?data-pronto=${a}
    >
      ${e.casas.map((n,r)=>Ms(e,r,i,a,t))}
    </svg>
    ${a?B(`Noite clara!`,`Em ${A(e.segundos)}${Zo?`, o seu melhor tempo`:``}.`,`Outra noite`,()=>$o(e.nivel,t),{jogo:`vagalumes`,texto:`Clareei o jardim dos Vaga-lumes no ${qo[e.nivel]} em ${A(e.segundos)}.`}):S`<p class="jg__aviso jg__largura" role="status">${s}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){let t=e.historico.pop();t!==void 0&&(e.marcas[t[0]]=t[1])})(e),Yo=null,Xo=``,Fo(e),t()},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>ks(e,t))}
            </div>`}
  </main>`}var Ps=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,tela:function(e,t){let n=e===`jogar`?Zt():null;return n===null?Pr(t):Ir(n,t)},esquecer:kr,bater:function(){let e=Zt();return e===null||Yn(e)?!1:(e.segundos+=1,Qt(e),$t().relogio)},tecla:function(e,t){let n=Zt();if(n===null)return!1;let r=Nr[e];if(r!==void 0)$n=$n===null?0:($n+r+81)%81,t();else if(/^[1-9]$/.test(e))jr(n,()=>Mr(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)jr(n,()=>$n!==null&&Jn(n,$n),t);else if(e.toLowerCase()===`n`)Dr=!Dr,t();else return!1;return!0}},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?iB():null;return n===null?aV(t):cV(n,t)},esquecer:tV,bater:function(){let e=iB();return e===null||lB(e.mesa)===0?!1:(e.segundos+=1,aB(e),oB().relogio)}},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?x8():null;return n===null?Ex(t):i5(n,t)},esquecer:bx},E$,bU,CN,Ez,gq,ez,d8,{id:`vagalumes`,nome:`Vaga-lumes`,frase:`Clareie a noite inteira, sem um vaga-lume ver o outro.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?Po():null;return n===null?As(t):Ns(n,t)},esquecer:Qo,bater:()=>{let e=Po();return e===null||Go(e)?!1:(e.segundos+=1,Fo(e),!0)},tecla:(e,t)=>{let n=Po(),r=document.activeElement?.closest(`[data-casa]`);return n===null||!r||e!==`Enter`&&e!==` `?!1:(Os(n,Number(r.dataset.casa),t),!0)}},dQ,aT,Ba,cD,wF,oM,Kt,EX,bk,wG,mK,ki,pC,SJ,nO,sS,jo,l7,bI],Fs=function({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return b`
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
      <a class="pular" href="#conteudo" @click=${Sc}>${l.acoes.pularParaConteudo}</a>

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
    `}}({frases:()=>T,marca:e.displayName,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:{projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2027-01-01T00:42:22.854Z`},admin:{versao:`2.0.34`,build:`2027-01-01T00:42:22.854Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.57`,build:`2027-01-01T00:27:45.832Z`},dev:{versao:`2.0.72`,build:`2026-12-31T22:16:10.293Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.22`,build:`2026-12-25T22:18:27.343Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-24T21:04:50.445Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.34`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.72`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.22`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.57`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150752,testes:60},admin:{arquivos:68,linhas:19184,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14677,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:172,linhas:26709,testes:30},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:50,linhas:15678,testes:21},ui:{arquivos:458,linhas:71406,testes:124},bioma:{arquivos:181,linhas:56226,testes:80}},atividade:{loja:[0,0,0,62,81,65,89,6,16,17,2,0],admin:[17,19,13,16,13,10,29,9,26,15,16,4],note:[29,8,4,6,8,3,38,8,18,15,2,1],org:[12,2,2,5,9,3,42,9,19,18,2,3],corretor:[0,0,0,0,0,12,41,9,17,20,2,3],gota:[0,0,0,0,0,0,0,14,33,15,2,2],vendas:[0,0,2,12,9,7,18,5,14,8,2,0],jogos:[0,0,0,0,0,0,0,0,39,6,6,14],habits:[0,0,0,0,0,0,0,0,0,5,2,1],dev:[12,20,27,32,15,31,36,11,32,30,20,16],ui:[14,6,5,11,21,11,48,11,14,26,2,2],bioma:[14,24,21,31,28,44,79,19,72,36,22,33]}}.projetos.jogos?.build.slice(0,4)??``,tema:{temaAtual:fc,alternarTema:mc},faixa:()=>document.documentElement.dataset.modulo===`home`?S`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${T.home.chamada}</h2>
        <p>${T.home.resumo}</p>
        <button
          type="button"
          class="festa__partilhar"
          data-acao="compartilhar"
          @click=${()=>_3(Ps.length)}
        >
          ${h6(`compartilhar`)}${T.compartilhar.rotulo}
        </button>
      </div>
      ${f3}
    </div>
  </section>`:w}),Is=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function Ls(e){return S`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${l3(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function Rs(e,t,n){return S`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function zs(){return S`
    ${Is.map(e=>{let t=Ps.filter(t=>t.grupo===e);return t.length===0?w:S`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(Ls)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${Rs(`ajustes`,`accessible`,T.modulos.ajustes)}
      ${Rs(`sobre`,`info-circle`,T.modulos.sobre)}
    </div>
  `}var Bs={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`};function Vs(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Hs(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Vs(t)}T${n}:${r}`}function Us(e=new Date){return Vs(e).slice(0,7)}function Ws(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Vs(new Date(n,r-1,i+t))}function Gs(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var Ks=1;function qs(e,t){let n=Vs(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return Ws(e,-((Gs(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>Ws(n,t))}(n,Ks);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Us(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Js=[`pt-BR`,`en`,`es-ES`,`ko`];function Ys(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function Xs(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=Js.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=Ys(e);return Js.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var Zs={decimal:`,`,milhar:`.`};function Qs(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var $s=[`B`,`KB`,`MB`,`GB`,`TB`];function Dc(e,t=Zs){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),$s.length-1),r=n===0?0:1;return`${Qs(e/1024**n,r,r,t)} ${$s[n]}`}var Oc=`\xA0`;function kc(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var Ac=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,jc=(e,t)=>`${e}:${t}`,Mc=e=>e%12||12,Nc=(e,t)=>(n,r)=>`${Mc(n)}:${r}${Oc}${n<12?e:t}`,Pc=(e,t)=>(n,r)=>`${n<12?e:t}${Oc}${Mc(n)}:${r}`,Fc=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,Ic=Array.from({length:12},(e,t)=>`${t+1}월`),Lc={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Ac,entreDataEHora:`, `,hora12:Nc(`AM`,`PM`),hora24:Ac,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Fc(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:kc},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Nc(`AM`,`PM`),entreDataEHora:`, `,hora12:Nc(`AM`,`PM`),hora24:Ac,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Fc(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${Oc}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${Oc}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:jc,entreDataEHora:`, `,hora12:Nc(`a.${Oc}m.`,`p.${Oc}m.`),hora24:jc,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Fc(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:kc(e,t)},data:(e,t,n)=>`${n}.${Oc}${Number(t)}.${Oc}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${Oc}${Number(e)}.`,hora:Pc(`오전`,`오후`),entreDataEHora:` `,hora12:Pc(`오전`,`오후`),hora24:Ac,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:Ic,mesesCurtos:Ic,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${Fc(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function Rc(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function zc(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var Bc=e=>e===void 0||e===0||Number.isNaN(e),Vc=e=>(Gs(e)+6)%7,Hc=class{constructor(e){this.c=e}c;decimal(e,t,n){return Qs(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Qs(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Dc(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Qs(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(Vc(e)+1)}inicialDe(e){return this.inicial(Vc(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=zc(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return Bc(e)?``:this.dataDeISO(Vs(e))}diaMes(e){if(e===void 0||e===``)return``;let t=zc(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(Bc(e))return``;let t=Hs(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=Rc(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=Rc(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=Rc(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return Bc(e)?``:this.comMes(Vs(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=Rc(e),[a,o,s]=Rc(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Vs(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=qs(`semana`,t);return this.faixa(e,n)}let[n,r]=Rc(Vs(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Uc=new Map;function Wc(e){let t=Xs(e),n=Uc.get(t);return n===void 0&&(n=new Hc(Lc[t]),Uc.set(t,n)),n}Wc(`pt-BR`);var Gc={pt:()=>ic(()=>import(`./pt-BR.LXFIPOXP-Bk0YokoQ.js`),[],import.meta.url),en:()=>ic(()=>import(`./en.2BCZ6F3S-D1kR9m3y.js`),[],import.meta.url),es:()=>ic(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url),ko:()=>ic(()=>import(`./ko.AEKVBLIU-CzM-QQdD.js`),[],import.meta.url)},Kc=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,qc=(()=>{let e=new Map;return Kc.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Kc.split(`|`).indexOf(`|`)),e})(),W={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},Jc=2097152,Yc={es:{ñ:[`n`,1]}},Xc={ko:[W.Hangul,W.Ideograma]},Zc={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Qc={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},$c=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Dl=`ءأؤإئا`,Ol=`αβγδεζηθικλμνξοπρστυφχψω`,kl=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Al=`ぁぃぅぇぉっゃゅょゎゕゖ`,jl=`あいうえおつやゆよわかけ`,Ml=e=>e!==e.toLowerCase();function Nl(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Pl=e=>/\p{M}/u.test(e);function Fl(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=Yc[t]??{},s=Xc[t]??[],c=(e,t)=>{let n=s.indexOf(e);return(n<0?e:W.Digito+1+n)*Jc+t},l=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},u=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},d=[...e.normalize(`NFC`)];for(let e=0;e<d.length;e++){let t=d[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Ml(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){l(c(W.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){l(c(W.Digito,65536+Nl(r)));continue}let t=``;for(;e<d.length&&/\p{Nd}/u.test(d[e]??``);)t+=String(Nl(d[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);l(c(W.Digito,i.length),0,t.length-i.length);for(let e of i)l(c(W.Digito,65536+Number(e)));continue}let s=o[i];if(s!==void 0){l(c(W.Latina,(s[0].charCodeAt(0)-97)*4+s[1]),0,a);continue}if(r>=44032&&r<=55203){l(c(W.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){l(c(W.Ideograma,65536+r));continue}let f=$c.indexOf(i);if(f>=0){l(c(W.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Dl.indexOf(t);t===`آ`?(l(c(W.Arabe,1575),0),l(c(W.Arabe,1575),Dl.indexOf(`ا`))):e>=0?l(c(W.Arabe,1575),e):l(c(W.Arabe,r));continue}let p=qc.get(t);if(p!==void 0){l(c(W.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(Pl).map(e=>e.codePointAt(0)??0),h=m.filter(e=>!Pl(e)),g=te.reduce((e,t)=>e*1024+(t&1023),0);if(h.length===0)for(let e of te)u(e);else h.forEach((t,n)=>{let r=n===0?g:0,i=a+ee,s=Il(t,c,o,d[e-1]),u=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?u:0;for(let[e,t]of s.entries())l(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function Il(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(W.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(W.Digito,65536+Nl(i))];let a=n[e];if(a!==void 0)return[t(W.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Zc[e];if(o!==void 0)return[t(W.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Qc[e];if(s!==void 0)return[...s].map(e=>t(W.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(W.Latina,4096+i)];let c=Ol.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(W.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(W.Grega,4096+i)];let l=$c.indexOf(e);if(l>=0)return[t(W.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(W.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(W.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(W.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=kl.get(i);if(a===void 0)return[t(W.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Al.indexOf(n);return i>=0&&(n=jl[i]??n),[t(W.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(W.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(W.Simbolo,i)]:[t(W.Outra,i)]}var Ll=new Map;function Rl(e,t){let n=`${t.lingua} ${+!!t.numerico} ${e}`,r=Ll.get(n);return r===void 0&&(Ll.size>2e4&&Ll.clear(),r=Fl(e,t),Ll.set(n,r)),r}function zl(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Bl(e,t,n,r={}){let{lingua:i}=Ys(Xs(e)),a={lingua:i,numerico:r.numerico===!0},o=Rl(t,a),s=Rl(n,a);return zl(o.primario,s.primario)||zl(o.secundario,s.secundario)||zl(o.terciario,s.terciario)||function(e,t){return e<t?-1:+(e>t)}(t,n)}var Vl=new Set,Hl=new Map,Ul,Wl=new Map,Gl=`ltr`,Kl=`en`,ql=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;ql&&(Gl=document.documentElement.dir||`ltr`,Kl=document.documentElement.lang||navigator.language,Yl(Kl),new MutationObserver(()=>{let e=Xl(document.documentElement.lang||navigator.language);e===void 0?Zl():e.then(Zl)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function Jl(...e){for(let t of e){let e=t.$code.toLowerCase(),n=Hl.get(e);Hl.set(e,n?{...n,...t}:t),Ul??=t}Zl()}function Yl(e){Xl(e)}function Xl(e){let t=Ys(e).lingua.toLowerCase();if(Hl.has(t))return;let n=Gc[t];if(n===void 0)return;let r=Wl.get(t);return r===void 0&&(r=n().then(e=>Jl(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),Wl.set(t,r)),r}function Zl(){ql&&(Gl=document.documentElement.dir||`ltr`,Kl=document.documentElement.lang||navigator.language,Yl(Kl));for(let e of Vl)e.requestUpdate()}function Ql(e){let t=Ys(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?Hl.get(`${n}-${r}`):void 0,idioma:Hl.get(n)}}var $l=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){Vl.add(this.host),this.host.lang&&Yl(this.host.lang)}hostDisconnected(){Vl.delete(this.host)}dir(){return`${this.host.dir||Gl}`.toLowerCase()}lang(){return`${this.host.lang||Kl}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=Ql(r);return!!(i?.[e]??a?.[e]??(n?Ul?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=Ql(this.lang()),i=n?.[e]??r?.[e]??Ul?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return Wc(this.lang())}comparar(e,t,n){return Bl(this.lang(),e,t,n)}};Jl(Bs);var Du={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};Jl(Du);var Ou=Du,ku,Au=({a:class extends $l{static#e=ku=()=>(Jl(Ou),this)}}.a,ku()),ju=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},Mu=me`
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
`,Nu=me`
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
`,Pu={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Fu=e=>(...t)=>({_$litDirective$:e,values:t}),Iu=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},Lu=Fu(class extends Iu{constructor(e){if(super(e),e.type!==Pu.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return Et}}),Ru=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function zu(e){return typeof e==`string`&&Ru.includes(e)}function Bu(e,t){if(zu(e))return e;if(zu(t))return t}var Vu=me`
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
`,Hu={attribute:!0,type:String,converter:tt,reflect:!1,hasChanged:nt},Uu=(e=Hu,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function G(e){return(t,n)=>typeof n==`object`?Uu(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function Wu(e){return G({...e,state:!0,attribute:!1})}var Gu=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Ku(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Gu(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return Gu(n,r,{get(){return a(this)}})}}var qu=new WeakMap,Ju=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=qu.get(this);r?r.push(t):qu.set(this,[t])})};function Yu(e,t,n){let r=qu.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||tt,c=(typeof s==`function`?s:s?.fromAttribute??tt.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var Xu=new WeakMap;function Zu(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=Xu.get(this);i?i.push(t):Xu.set(this,[t])})}}function Qu(e,t){let n=Xu.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var $u=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function Dd(e){return{...Object.fromEntries($u.map(t=>[t,e[t]===!0])),valid:!$u.some(t=>e[t])}}var Od=class{states=void 0;#e;#t=Dd({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=Dd(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function kd(e){return typeof e.attachInternals==`function`?e.attachInternals():new Od(e)}var Ad,jd,Md,Nd,Pd,Fd,Id,Ld=class extends (Md=_n,jd=[G()],Ad=[G()],Md){constructor(){super(),_(this,`_internals`),v(this,Pd,h(Nd,8,this)),h(Nd,11,this),v(this,Fd,h(Nd,12,this)),h(Nd,15,this),v(this,Id,!1),_(this,`initialReflectedProperties`,new Map),this._internals=kd(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ie(this,Id)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ae(this,Id,!0)),Yu(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){Qu(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Nd=f(Md),Pd=new WeakMap,Fd=new WeakMap,Id=new WeakMap,g(Nd,4,`dir`,jd,Ld,Pd),g(Nd,4,`lang`,Ad,Ld,Fd),te(Nd,Ld),_(Ld,`version`,`0.0.0`),_(Ld,`dependencies`,{});var Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd=class extends (Hd=Ld,Vd=[G({reflect:!0})],Bd=[G({reflect:!0})],zd=[G({type:Boolean,reflect:!0})],Rd=[G({type:Boolean,reflect:!0})],Hd){constructor(){super(...arguments),v(this,Wd,h(Ud,8,this,``)),h(Ud,11,this),v(this,Gd,h(Ud,12,this,`primary`)),h(Ud,15,this),v(this,Kd,h(Ud,16,this,!1)),h(Ud,19,this),v(this,qd,h(Ud,20,this,!1)),h(Ud,23,this)}render(){return b`
      <span
        part="base"
        class=${Lu({badge:!0,[`tema--${Bu(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};Ud=f(Hd),Wd=new WeakMap,Gd=new WeakMap,Kd=new WeakMap,qd=new WeakMap,g(Ud,4,`tema`,Vd,Jd,Wd),g(Ud,4,`variant`,Bd,Jd,Gd),g(Ud,4,`pill`,zd,Jd,Kd),g(Ud,4,`pulse`,Rd,Jd,qd),te(Ud,Jd),_(Jd,`styles`,[Vu,Nu,Mu]);var{I:Yd}=mn,Xd=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Zd=e=>e.strings===void 0,Qd={},$d=(e,t=Qd)=>e._$AH=t,Df=me`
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
`,Of={name:`default`,resolver:(e,t)=>i(`assets/icons/${t}/${e}.svg`)},kf=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>i(`assets/${e}/${t}.svg`)})),Af={caret:`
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
  `},jf=[Of,{name:`system`,resolver:e=>e in Af?`data:image/svg+xml,${encodeURIComponent(Af[e])}`:``},...kf],Mf=[];function Nf(e){Mf.push(e)}function Pf(e){Mf=Mf.filter(t=>t!==e)}function Ff(e){return jf.find(t=>t.name===e)}var If=Symbol(),Lf=Symbol(),Rf,zf=new Map,Bf,Vf,Hf,Uf,Wf,Gf,Kf,qf,Jf,K,Yf,Xf,Zf,Qf,$f,Dp,Op=class extends (Jf=Ld,qf=[Wu()],Kf=[G({reflect:!0})],Gf=[G()],Wf=[G()],Uf=[G({reflect:!0})],Hf=[G({reflect:!0})],Vf=[Zu(`label`)],Bf=[Zu([`name`,`src`,`library`,`variant`])],Jf){constructor(){super(...arguments),h(K,5,this),_(this,`initialRender`,!1),v(this,Yf,h(K,8,this,null)),h(K,11,this),v(this,Xf,h(K,12,this)),h(K,15,this),v(this,Zf,h(K,16,this)),h(K,19,this),v(this,Qf,h(K,20,this,``)),h(K,23,this),v(this,$f,h(K,24,this,`default`)),h(K,27,this),v(this,Dp,h(K,28,this,`outline`)),h(K,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?If:Lf}catch{return Lf}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return If;Rf||=new DOMParser;let r=Rf.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):If}catch{return If}}connectedCallback(){super.connectedCallback(),Nf(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Pf(this)}getIconSource(){let e=Ff(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?Ff(this.library):void 0;if(!e){this.svg=null;return}let r=zf.get(e);if(r||(r=this.resolveIcon(e,n),zf.set(e,r)),!this.initialRender)return;let i=await r;if(i===Lf&&zf.delete(e),e===this.getIconSource().url){if(Xd(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case Lf:case If:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};K=f(Jf),Yf=new WeakMap,Xf=new WeakMap,Zf=new WeakMap,Qf=new WeakMap,$f=new WeakMap,Dp=new WeakMap,g(K,4,`svg`,qf,Op,Yf),g(K,4,`name`,Kf,Op,Xf),g(K,4,`src`,Gf,Op,Zf),g(K,4,`label`,Wf,Op,Qf),g(K,4,`library`,Uf,Op,$f),g(K,4,`variant`,Hf,Op,Dp),g(K,1,`handleLabelChange`,Vf,Op),g(K,1,`setIcon`,Bf,Op),te(K,Op),_(Op,`styles`,[Vu,Df]);var kp=me`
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
`,Ap,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp,zp,Bp,Vp,Hp,Up,Wp,Gp,q,Kp,qp,Jp,Yp,Xp,Zp,Qp,$p,Dm,Om,km,Am,jm,Mm,Nm,Pm=class extends (Gp=Ld,Wp=[G()],Up=[G()],Hp=[G()],Vp=[G()],Bp=[G()],zp=[G()],Rp=[G()],Lp=[G()],Ip=[G({attribute:`features-label`})],Fp=[G({attribute:!1})],Pp=[G({attribute:!1})],Np=[G({attribute:!1})],Mp=[G({attribute:!1})],jp=[G({attribute:!1})],Ap=[G({attribute:!1})],Gp){constructor(){super(...arguments),_(this,`localize`,new Au(this)),_(this,`hasSlotController`,new ju(this,`logo`,`name`)),v(this,Kp,h(q,8,this,``)),h(q,11,this),v(this,qp,h(q,12,this,``)),h(q,15,this),v(this,Jp,h(q,16,this,``)),h(q,19,this),v(this,Yp,h(q,20,this,``)),h(q,23,this),v(this,Xp,h(q,24,this,``)),h(q,27,this),v(this,Zp,h(q,28,this,``)),h(q,31,this),v(this,Qp,h(q,32,this,``)),h(q,35,this),v(this,$p,h(q,36,this,``)),h(q,39,this),v(this,Dm,h(q,40,this,``)),h(q,43,this),v(this,Om,h(q,44,this,[])),h(q,47,this),v(this,km,h(q,48,this,[])),h(q,51,this),v(this,Am,h(q,52,this,[])),h(q,55,this),v(this,jm,h(q,56,this,[])),h(q,59,this),v(this,Mm,h(q,60,this,[])),h(q,63,this),v(this,Nm,h(q,64,this,null)),h(q,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return b`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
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
    `:this.renderDocumento(this.document)}};q=f(Gp),Kp=new WeakMap,qp=new WeakMap,Jp=new WeakMap,Yp=new WeakMap,Xp=new WeakMap,Zp=new WeakMap,Qp=new WeakMap,$p=new WeakMap,Dm=new WeakMap,Om=new WeakMap,km=new WeakMap,Am=new WeakMap,jm=new WeakMap,Mm=new WeakMap,Nm=new WeakMap,g(q,4,`name`,Wp,Pm,Kp),g(q,4,`version`,Up,Pm,qp),g(q,4,`tagline`,Hp,Pm,Jp),g(q,4,`logo`,Vp,Pm,Yp),g(q,4,`author`,Bp,Pm,Xp),g(q,4,`year`,zp,Pm,Zp),g(q,4,`license`,Rp,Pm,Qp),g(q,4,`email`,Lp,Pm,$p),g(q,4,`featuresLabel`,Ip,Pm,Dm),g(q,4,`badges`,Fp,Pm,Om),g(q,4,`features`,Pp,Pm,km),g(q,4,`notices`,Np,Pm,Am),g(q,4,`actions`,Mp,Pm,jm),g(q,4,`documents`,jp,Pm,Mm),g(q,4,`document`,Ap,Pm,Nm),te(q,Pm),_(Pm,`styles`,[Vu,kp]),_(Pm,`dependencies`,{"kk-badge":Jd,"kk-icon":Op}),Pm.define(`kk-about`);var Fm=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function Im(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var Lm=me`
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
`,Rm=Symbol.for(``),zm=e=>{if(e?.r===Rm)return e?._$litStatic$},Bm=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Rm}),Vm=new Map,Hm=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=zm(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=Vm.get(e))===void 0&&(o.raw=o,Vm.set(e,t=o)),n=s}return e(t,...n)})(b),Um={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},Wm=new WeakMap,Gm=new WeakMap,Km=new WeakMap,qm=new WeakSet,Jm=new WeakMap,Ym=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),Jm.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Jm.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,Wm.has(this.form)?Wm.get(this.form).add(this.host):Wm.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),Gm.has(this.form)||(Gm.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Km.has(this.form)||(Km.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=Wm.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),Gm.has(this.form)&&(this.form.reportValidity=Gm.get(this.form),Gm.delete(this.form)),Km.has(this.form)&&(this.form.checkValidity=Km.get(this.form),Km.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&Wm.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Jm.set(this.host,[])};handleInteraction=e=>{let t=Jm.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?qm.add(e):qm.delete(e),e.requestUpdate()}doAction(e,t){this.form&&Zm(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!qm.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},Xm=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function Zm(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var Qm,$m,Dh,Oh,kh,Ah,jh,Mh,Nh,Ph,Fh,Ih,Lh,Rh,J,zh,Bh,Vh,Hh,Uh,Wh,Gh,Kh,qh,Jh,Yh,Xh,Zh,Qh=class extends (Rh=Ld,Lh=[Ku(`.icon-button`)],Ih=[Wu()],Fh=[G()],Ph=[G()],Nh=[G()],Mh=[G()],jh=[G()],Ah=[G()],kh=[G()],Oh=[G()],Dh=[G({type:Boolean,reflect:!0})],$m=[G()],Qm=[G({reflect:!0})],Rh){constructor(){super(...arguments),v(this,zh,h(J,8,this)),h(J,11,this),v(this,Bh,h(J,12,this,!1)),h(J,15,this),v(this,Vh,h(J,16,this)),h(J,19,this),v(this,Hh,h(J,20,this)),h(J,23,this),v(this,Uh,h(J,24,this,`outline`)),h(J,27,this),v(this,Wh,h(J,28,this)),h(J,31,this),v(this,Gh,h(J,32,this)),h(J,35,this),v(this,Kh,h(J,36,this)),h(J,39,this),v(this,qh,h(J,40,this)),h(J,43,this),v(this,Jh,h(J,44,this,``)),h(J,47,this),v(this,Yh,h(J,48,this,!1)),h(J,51,this),v(this,Xh,h(J,52,this,`button`)),h(J,55,this),v(this,Zh,h(J,56,this)),h(J,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&Zm(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?Bm`a`:Bm`button`;return Hm`
      <${t}
        part="base"
        class=${Lu({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};J=f(Rh),zh=new WeakMap,Bh=new WeakMap,Vh=new WeakMap,Hh=new WeakMap,Uh=new WeakMap,Wh=new WeakMap,Gh=new WeakMap,Kh=new WeakMap,qh=new WeakMap,Jh=new WeakMap,Yh=new WeakMap,Xh=new WeakMap,Zh=new WeakMap,g(J,4,`button`,Lh,Qh,zh),g(J,4,`hasFocus`,Ih,Qh,Bh),g(J,4,`name`,Fh,Qh,Vh),g(J,4,`library`,Ph,Qh,Hh),g(J,4,`variant`,Nh,Qh,Uh),g(J,4,`src`,Mh,Qh,Wh),g(J,4,`href`,jh,Qh,Gh),g(J,4,`target`,Ah,Qh,Kh),g(J,4,`download`,kh,Qh,qh),g(J,4,`label`,Oh,Qh,Jh),g(J,4,`disabled`,Dh,Qh,Yh),g(J,4,`type`,$m,Qh,Xh),g(J,4,`form`,Qm,Qh,Zh),te(J,Qh),_(Qh,`styles`,[Vu,Lm]),_(Qh,`dependencies`,{"kk-icon":Op});var $h=me`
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
`,Dg,Og,kg,Ag,jg,Mg,Ng,Pg,Fg,Ig,Lg,Rg,zg,Bg,Y,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg,Yg,Xg,Zg,Qg=class e extends (Bg=Ld,zg=[Ku(`[part~="base"]`)],Rg=[Ku(`.alert__countdown-elapsed`)],Lg=[G({type:Boolean,reflect:!0})],Ig=[G()],Fg=[G({type:Boolean,reflect:!0})],Pg=[G({reflect:!0})],Ng=[G({reflect:!0})],Mg=[G({type:Number})],jg=[G({type:String,reflect:!0})],Ag=[Wu()],kg=[Wu()],Og=[Zu(`open`,{waitUntilFirstUpdate:!0})],Dg=[Zu(`duration`)],Bg){constructor(){super(...arguments),h(Y,5,this),_(this,`autoHideTimeout`),_(this,`remainingTimeInterval`),_(this,`countdownAnimation`),_(this,`hasSlotController`,new ju(this,`icon`,`heading`,`action`)),_(this,`localize`,new Au(this)),_(this,`origemDoFoco`),v(this,Vg,h(Y,8,this)),h(Y,11,this),v(this,Hg,h(Y,12,this)),h(Y,15,this),v(this,Ug,h(Y,16,this,!1)),h(Y,19,this),v(this,Wg,h(Y,20,this,``)),h(Y,23,this),v(this,Gg,h(Y,24,this,!1)),h(Y,27,this),v(this,Kg,h(Y,28,this,``)),h(Y,31,this),v(this,qg,h(Y,32,this,`primary`)),h(Y,35,this),v(this,Jg,h(Y,36,this,1/0)),h(Y,39,this),v(this,Yg,h(Y,40,this)),h(Y,43,this),v(this,Xg,h(Y,44,this,this.duration)),h(Y,47,this),v(this,Zg,h(Y,48,this,!1)),h(Y,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await E3(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);Fm(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await E3(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,Im(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,Im(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return b`
      <div
        part="base"
        class=${Lu({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${Bu(this.tema,this.variant)??`primary`}`]:!0})}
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
                class=${Lu({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};Y=f(Bg),Vg=new WeakMap,Hg=new WeakMap,Ug=new WeakMap,Wg=new WeakMap,Gg=new WeakMap,Kg=new WeakMap,qg=new WeakMap,Jg=new WeakMap,Yg=new WeakMap,Xg=new WeakMap,Zg=new WeakMap,g(Y,4,`base`,zg,Qg,Vg),g(Y,4,`countdownElement`,Rg,Qg,Hg),g(Y,4,`open`,Lg,Qg,Ug),g(Y,4,`heading`,Ig,Qg,Wg),g(Y,4,`closable`,Fg,Qg,Gg),g(Y,4,`tema`,Pg,Qg,Kg),g(Y,4,`variant`,Ng,Qg,qg),g(Y,4,`duration`,Mg,Qg,Jg),g(Y,4,`countdown`,jg,Qg,Yg),g(Y,4,`remainingTime`,Ag,Qg,Xg),g(Y,4,`transicao`,kg,Qg,Zg),g(Y,1,`handleOpenChange`,Og,Qg),g(Y,1,`handleDurationChange`,Dg,Qg),te(Y,Qg),_(Qg,`styles`,[Vu,Nu,$h]),_(Qg,`dependencies`,{"kk-icon-button":Qh}),_(Qg,`currentToastStack`),Qg.define(`kk-alert`),Jd.define(`kk-badge`);function $g(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function D_(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var O_=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),D_(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,$g(t),t)}},k_=me`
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
`,A_=class extends Ld{static styles=[Vu,k_];localize=new Au(this);render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}},j_=me`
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
`,M_,N_,P_,F_,I_,L_,R_,z_,B_,V_,H_,U_,W_,G_,K_,q_,J_,Y_,X_,Z_,Q_,$_,D1,O1,k1,A1,j1,M1,N1,P1,F1,X,I1,L1,R1,z1,B1,V1,H1,U1,W1,G1,K1,q1,J1,Y1,X1,Z1,Q1,$1,D0,O0,k0,A0,j0,M0,N0,P0,F0,I0,Z=class extends (F1=Ld,P1=[Ku(`.button`)],N1=[Wu()],M1=[Wu()],j1=[G()],A1=[G({reflect:!0})],k1=[G({reflect:!0})],O1=[G({reflect:!0})],D1=[G({type:Boolean,reflect:!0})],$_=[G({type:Boolean,reflect:!0})],Q_=[G({type:Boolean,reflect:!0})],Z_=[G({type:Boolean,reflect:!0})],X_=[G({type:Boolean,reflect:!0})],Y_=[G({type:Boolean,reflect:!0})],J_=[G({type:Boolean,reflect:!0})],q_=[G({type:Boolean,reflect:!0})],K_=[G()],G_=[G()],W_=[G()],U_=[G()],H_=[G()],V_=[G()],B_=[G()],z_=[G()],R_=[G({attribute:`formaction`})],L_=[G({attribute:`formenctype`})],I_=[G({attribute:`formmethod`})],F_=[G({attribute:`formnovalidate`,type:Boolean})],P_=[G({attribute:`formtarget`})],N_=[Zu(`disabled`,{waitUntilFirstUpdate:!0})],M_=[Zu(`loading`,{waitUntilFirstUpdate:!0})],F1){constructor(){super(...arguments),h(X,5,this),_(this,`formControlController`,new Ym(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new ju(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new Au(this)),v(this,I1,h(X,8,this)),h(X,11,this),v(this,L1,h(X,12,this,!1)),h(X,15,this),v(this,R1,h(X,16,this,!1)),h(X,19,this),v(this,z1,h(X,20,this,``)),h(X,23,this),v(this,B1,h(X,24,this,``)),h(X,27,this),v(this,V1,h(X,28,this,`default`)),h(X,31,this),v(this,H1,h(X,32,this,`medium`)),h(X,35,this),v(this,U1,h(X,36,this,!1)),h(X,39,this),v(this,W1,h(X,40,this,!1)),h(X,43,this),v(this,G1,h(X,44,this,!1)),h(X,47,this),v(this,K1,h(X,48,this,!1)),h(X,51,this),v(this,q1,h(X,52,this,!1)),h(X,55,this),v(this,J1,h(X,56,this,!1)),h(X,59,this),v(this,Y1,h(X,60,this,!1)),h(X,63,this),v(this,X1,h(X,64,this,!1)),h(X,67,this),v(this,Z1,h(X,68,this,`button`)),h(X,71,this),v(this,Q1,h(X,72,this,``)),h(X,75,this),v(this,$1,h(X,76,this,``)),h(X,79,this),v(this,D0,h(X,80,this,``)),h(X,83,this),v(this,O0,h(X,84,this)),h(X,87,this),v(this,k0,h(X,88,this,`noreferrer noopener`)),h(X,91,this),v(this,A0,h(X,92,this)),h(X,95,this),v(this,j0,h(X,96,this)),h(X,99,this),v(this,M0,h(X,100,this)),h(X,103,this),v(this,N0,h(X,104,this)),h(X,107,this),v(this,P0,h(X,108,this)),h(X,111,this),v(this,F0,h(X,112,this)),h(X,115,this),v(this,I0,h(X,116,this)),h(X,119,this)}get validity(){return this.isButton()?this.button.validity:Xm}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),D_(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=Bu(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?Bm`a`:Bm`button`;return Hm`
      <${r}
        part="base"
        class=${Lu({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?Hm`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?Hm`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:Hm`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?Hm` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?Hm`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};X=f(F1),I1=new WeakMap,L1=new WeakMap,R1=new WeakMap,z1=new WeakMap,B1=new WeakMap,V1=new WeakMap,H1=new WeakMap,U1=new WeakMap,W1=new WeakMap,G1=new WeakMap,K1=new WeakMap,q1=new WeakMap,J1=new WeakMap,Y1=new WeakMap,X1=new WeakMap,Z1=new WeakMap,Q1=new WeakMap,$1=new WeakMap,D0=new WeakMap,O0=new WeakMap,k0=new WeakMap,A0=new WeakMap,j0=new WeakMap,M0=new WeakMap,N0=new WeakMap,P0=new WeakMap,F0=new WeakMap,I0=new WeakMap,g(X,4,`button`,P1,Z,I1),g(X,4,`hasFocus`,N1,Z,L1),g(X,4,`invalid`,M1,Z,R1),g(X,4,`title`,j1,Z,z1),g(X,4,`tema`,A1,Z,B1),g(X,4,`variant`,k1,Z,V1),g(X,4,`size`,O1,Z,H1),g(X,4,`caret`,D1,Z,U1),g(X,4,`disabled`,$_,Z,W1),g(X,4,`loading`,Q_,Z,G1),g(X,4,`outline`,Z_,Z,K1),g(X,4,`pill`,X_,Z,q1),g(X,4,`circle`,Y_,Z,J1),g(X,4,`swipe`,J_,Z,Y1),g(X,4,`expand`,q_,Z,X1),g(X,4,`type`,K_,Z,Z1),g(X,4,`name`,G_,Z,Q1),g(X,4,`value`,W_,Z,$1),g(X,4,`href`,U_,Z,D0),g(X,4,`target`,H_,Z,O0),g(X,4,`rel`,V_,Z,k0),g(X,4,`download`,B_,Z,A0),g(X,4,`form`,z_,Z,j0),g(X,4,`formAction`,R_,Z,M0),g(X,4,`formEnctype`,L_,Z,N0),g(X,4,`formMethod`,I_,Z,P0),g(X,4,`formNoValidate`,F_,Z,F0),g(X,4,`formTarget`,P_,Z,I0),g(X,1,`handleDisabledChange`,N_,Z),g(X,1,`handleLoadingChange`,M_,Z),te(X,Z),_(Z,`styles`,[Vu,Nu,j_]),_(Z,`dependencies`,{"kk-icon":Op,"kk-spinner":A_}),Z.define(`kk-button`);var L0=me`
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
`,R0,z0,B0,V0,H0,U0,W0,G0,K0,q0,J0,Y0,X0,Z0=class extends (W0=Ld,U0=[Ku(`.dialog`)],H0=[G({type:Boolean,reflect:!0})],V0=[G({reflect:!0})],B0=[G({attribute:`no-header`,type:Boolean,reflect:!0})],z0=[G({attribute:`has-form`,type:Boolean,reflect:!0})],R0=[Zu(`open`,{waitUntilFirstUpdate:!0})],W0){constructor(){super(...arguments),h(G0,5,this),_(this,`hasSlotController`,new ju(this,`footer`)),_(this,`localize`,new Au(this)),v(this,K0,h(G0,8,this)),h(G0,11,this),v(this,q0,h(G0,12,this,!1)),h(G0,15,this),v(this,J0,h(G0,16,this,``)),h(G0,19,this),v(this,Y0,h(G0,20,this,!1)),h(G0,23,this),v(this,X0,h(G0,24,this,!1)),h(G0,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return b`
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
    `}};G0=f(W0),K0=new WeakMap,q0=new WeakMap,J0=new WeakMap,Y0=new WeakMap,X0=new WeakMap,g(G0,4,`dialog`,U0,Z0,K0),g(G0,4,`open`,H0,Z0,q0),g(G0,4,`label`,V0,Z0,J0),g(G0,4,`noHeader`,B0,Z0,Y0),g(G0,4,`hasForm`,z0,Z0,X0),g(G0,1,`handleOpenChange`,R0,Z0),te(G0,Z0),_(Z0,`styles`,[Vu,L0]),_(Z0,`dependencies`,{"kk-icon-button":Qh}),Z0.define(`kk-dialog`),Op.define(`kk-icon`),Qh.define(`kk-icon-button`);var Q0=me`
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
`;(class extends Ld{static styles=[Vu,Q0];static dependencies={"kk-icon":Op};localize=new Au(this);render(){return b`
      <div
        part="base"
        class=${Lu({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),A_.define(`kk-spinner`);var $0=me`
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
`,Dv=Fu(class extends Iu{constructor(e){if(super(e),e.type!==Pu.PROPERTY&&e.type!==Pu.ATTRIBUTE&&e.type!==Pu.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Zd(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Et||t===x)return t;let n=e.element,r=e.name;if(e.type===Pu.PROPERTY){if(t===n[r])return Et}else if(e.type===Pu.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return Et}else if(e.type===Pu.ATTRIBUTE&&n.getAttribute(r)===t+``)return Et;return $d(e),t}}),Ov=me`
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
`,kv,Av,jv,Mv,Nv,Pv,Fv,Iv,Lv,Rv,zv,Bv,Vv,Hv,Uv,Q,Wv,Gv,Kv,qv,Jv,Yv,Xv,Zv,Qv,$v,Dy,Oy=class extends (Uv=Ld,Hv=[Ku(`input[type="checkbox"]`)],Vv=[Wu()],Bv=[G()],zv=[G()],Rv=[G()],Lv=[G({reflect:!0})],Iv=[G({type:Boolean,reflect:!0})],Fv=[G({type:Boolean,reflect:!0})],Pv=[Ju(`checked`)],Nv=[G({reflect:!0,converter:Um})],Mv=[G({type:Boolean,reflect:!0})],jv=[G({attribute:`help-text`})],Av=[Zu([`checked`,`value`],{waitUntilFirstUpdate:!0})],kv=[Zu(`disabled`,{waitUntilFirstUpdate:!0})],Uv){constructor(){super(...arguments),h(Q,5,this),_(this,`validade`,new O_(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new ju(this,`help-text`)),v(this,Wv,h(Q,8,this)),h(Q,11,this),v(this,Gv,h(Q,12,this,!1)),h(Q,15,this),v(this,Kv,h(Q,16,this,``)),h(Q,19,this),v(this,qv,h(Q,20,this,``)),h(Q,23,this),v(this,Jv,h(Q,24,this)),h(Q,27,this),v(this,Yv,h(Q,28,this,`medium`)),h(Q,31,this),v(this,Xv,h(Q,32,this,!1)),h(Q,35,this),v(this,Zv,h(Q,36,this,!1)),h(Q,39,this),_(this,`defaultChecked`,h(Q,52,this,!1)),h(Q,55,this),v(this,Qv,h(Q,40,this,``)),h(Q,43,this),v(this,$v,h(Q,44,this,!1)),h(Q,47,this),v(this,Dy,h(Q,48,this,``)),h(Q,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return b`
      <div
        class=${Lu({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${Lu({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${E(this.value)}
            .checked=${Dv(this.checked)}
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
    `}};Q=f(Uv),Wv=new WeakMap,Gv=new WeakMap,Kv=new WeakMap,qv=new WeakMap,Jv=new WeakMap,Yv=new WeakMap,Xv=new WeakMap,Zv=new WeakMap,Qv=new WeakMap,$v=new WeakMap,Dy=new WeakMap,g(Q,4,`input`,Hv,Oy,Wv),g(Q,4,`hasFocus`,Vv,Oy,Gv),g(Q,4,`title`,Bv,Oy,Kv),g(Q,4,`name`,zv,Oy,qv),g(Q,4,`value`,Rv,Oy,Jv),g(Q,4,`size`,Lv,Oy,Yv),g(Q,4,`disabled`,Iv,Oy,Xv),g(Q,4,`checked`,Fv,Oy,Zv),g(Q,4,`form`,Nv,Oy,Qv),g(Q,4,`required`,Mv,Oy,$v),g(Q,4,`helpText`,jv,Oy,Dy),g(Q,1,`handleStateChange`,Av,Oy),g(Q,1,`handleDisabledChange`,kv,Oy),g(Q,5,`defaultChecked`,Pv,Oy),te(Q,Oy),_(Oy,`styles`,[Vu,Ov,$0]),_(Oy,`formAssociated`,!0),Oy.define(`kk-switch`);async function ky(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{hn(n(a,i,o),i)};return o(),i.ask(t)}function Ay(e,t){return ky(t.titulo,!1,n=>b`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}var jy=`instalar-ios`,My=`instalar`;function Ny(e,t){return e===My?(tr(),!0):e===jy&&(ky(t.instalarIos,void 0,e=>b`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}var Py=e=>({type:`paragraph`,parts:[{text:e}]}),Fy=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),$=e=>({type:`heading`,text:e}),Iy=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),Ly=`Última atualização: dezembro de 2026`,Ry=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:Ly,blocks:[$(`1. Aceitação dos termos`),Py(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),$(`2. O que é o aplicativo`),Py(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),$(`3. As partidas`),Py(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),$(`4. Uso permitido`),Py(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),Iy(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),$(`5. Limitação de responsabilidade`),Fy(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),$(`6. Alterações nos termos`),Py(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),$(`7. Lei aplicável`),Py(`Estes termos seguem a legislação brasileira.`),$(`8. Contato`),Py(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:Ly,blocks:[$(`1. Nada sai do aparelho`),Fy(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),$(`2. O que fica guardado`),Py(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),Iy(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),Py(`Nenhum desses dados diz quem você é, e o aplicativo não os envia a lugar algum.`),$(`3. Conexão com a internet`),Py(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),$(`4. Compartilhar`),Py(`O botão Compartilhar abre a folha do próprio aparelho com um texto curto: o nome do jogo, o resultado (quando é o do fim da partida) e o endereço do aplicativo. Ele só sai se você escolher para quem mandar, e o Kobi Jogos não fica sabendo de nada.`),$(`5. Como apagar`),Py(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),$(`6. Lei Geral de Proteção de Dados`),Py(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),$(`7. Alterações nesta política`),Py(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:Ly,blocks:[Py(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),$(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},Py(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),$(`2. Ícones e fontes`),Fy(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[Fy(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),$(`1. Uso permitido`),Fy(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),$(`2. Restrições`),Py(`Sem autorização por escrito do titular, não é permitido:`),Iy(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),$(`3. Materiais de terceiros`),Py(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),$(`4. Isenção de garantias`),Fy(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],zy=new Map(Ry.map(e=>[e.id,e])),By={projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2027-01-01T00:42:22.854Z`},admin:{versao:`2.0.34`,build:`2027-01-01T00:42:22.854Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.57`,build:`2027-01-01T00:27:45.832Z`},dev:{versao:`2.0.72`,build:`2026-12-31T22:16:10.293Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.22`,build:`2026-12-25T22:18:27.343Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-24T21:04:50.445Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.34`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.72`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.22`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.57`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150752,testes:60},admin:{arquivos:68,linhas:19184,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14677,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:172,linhas:26709,testes:30},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:50,linhas:15678,testes:21},ui:{arquivos:458,linhas:71406,testes:124},bioma:{arquivos:181,linhas:56226,testes:80}},atividade:{loja:[0,0,0,62,81,65,89,6,16,17,2,0],admin:[17,19,13,16,13,10,29,9,26,15,16,4],note:[29,8,4,6,8,3,38,8,18,15,2,1],org:[12,2,2,5,9,3,42,9,19,18,2,3],corretor:[0,0,0,0,0,12,41,9,17,20,2,3],gota:[0,0,0,0,0,0,0,14,33,15,2,2],vendas:[0,0,2,12,9,7,18,5,14,8,2,0],jogos:[0,0,0,0,0,0,0,0,39,6,6,14],habits:[0,0,0,0,0,0,0,0,0,5,2,1],dev:[12,20,27,32,15,31,36,11,32,30,20,16],ui:[14,6,5,11,21,11,48,11,14,26,2,2],bioma:[14,24,21,31,28,44,79,19,72,36,22,33]}}.projetos.jogos?.versao??``,Vy=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function Hy(){if(!await Ay(T.acoes,{titulo:T.sobre.apagarTitulo,texto:T.sobre.apagarTexto,rotuloConfirmar:T.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!Vy.has(t)&&localStorage.removeItem(t);yc(T.sobre.apagado),xn()}function Uy(){return[{icon:`puzzle`,color:`#1458a8`,title:T.sobre.recRaciocinio,text:T.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:T.sobre.recPecas,text:T.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:T.sobre.recReflexo,text:T.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:T.sobre.recPartida,text:T.sobre.recPartidaTexto}]}function Wy(e){let{kind:t,id:n}=e.detail;t===`action`&&Ny(n,{...T.instalacao,fechar:T.acoes.fechar})||(t===`document`?y(`sobre/${n}`):t===`notice`?y(`ajustes`):n===`apagar`&&Hy())}function Gy(){var e;let t=[...(e=T.instalacao,[...er()?[{id:jy,icon:`brand-apple`,label:e.instalarIos}]:[],...wn===null?[]:[{id:My,icon:`download`,label:e.instalar}]]),{id:`apagar`,icon:`trash`,label:T.sobre.apagarPartidas,danger:!0}];return S`<kk-about
    name=${T.app.nome}
    version=${By}
    tagline=${T.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${T.sobre.email}
    features-label=${T.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:T.sobre.seloOffline},{icon:`ad-off`,label:T.sobre.seloSemAnuncio},{icon:`eye-off`,label:T.sobre.seloSemRastreio},{icon:`accessible`,label:T.sobre.seloAcessivel}]}
    .features=${Uy()}
    .notices=${[{icon:`shield-lock`,title:T.sobre.privacidadeTitulo,text:T.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:T.sobre.acessibilidadeTitulo,text:T.sobre.acessibilidadeTexto}]}
    .actions=${t}
    .documents=${Ry}
    @kk-about-select=${Wy}
  ></kk-about>`}function Ky(e){let t=e===void 0?void 0:function(e){return zy.get(e)}(e);return t===void 0?{cabecalho:{titulo:T.modulos.sobre,voltarPara:`home`},conteudo:Gy()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:function(e){return S`<kk-about .document=${e} .documents=${Ry} @kk-about-select=${Wy}></kk-about>`}(t)}}r(`./ui`);var qy=document.querySelector(`#app`),Jy={modulo:`home`,args:[],query:new URLSearchParams},Yy=()=>Ps.find(e=>e.id===Jy.modulo);function Xy(){switch(Jy.modulo){case`home`:return{cabecalho:{titulo:T.app.nome},conteudo:zs()};case`sobre`:return Ky(Jy.args[0]);case`ajustes`:return{cabecalho:{titulo:T.modulos.ajustes,voltarPara:`home`},conteudo:bc()};default:return{cabecalho:{titulo:T.erro.naoEncontrado,voltarPara:`home`},conteudo:Sn()}}}function Zy(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function Qy(){if(qy===null)return;let t=Yy();if(document.documentElement.dataset.modulo=t===void 0?Jy.modulo:`jogo`,t!==void 0){document.title=`${t.nome} — ${e.displayName}`,ca(S`${Ca(`${Jy.modulo}/${Jy.args[0]??``}`,t.tela(Jy.args[0],D2))}`,qy);return}let{cabecalho:n,conteudo:r}=Xy();document.title=Jy.modulo===`home`?e.displayName:`${n.titulo} — ${e.displayName}`,ca(S`${Ca(Jy.modulo,Fs(n,r,D2))}`,qy),Zy()}var $y=!1;function D2(){$y||($y=!0,requestAnimationFrame(()=>{$y=!1,Qy()}))}function O2(){sc(ac,lc),qy!==null&&(qy.removeAttribute(`aria-busy`),function(e){bn=e}(Qy),Cn(e=>{Jy=e;for(let e of Ps)e.esquecer();Qy(),Zy()}),document.addEventListener(`keydown`,e=>{Jy.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&Yy()?.tecla?.(e.key,D2)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>Yy()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||Jy.args[0]!==`jogar`||Yy()?.bater?.()&&D2()},1e3),function(e){return Tn.add(e),()=>Tn.delete(e)}(D2),function(){let e=xc({onNeedRefresh(){vc(T.atualizacao,()=>{e(!0)})}})}(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&y(`home`);try{O2()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{Bs as n,Du as t};