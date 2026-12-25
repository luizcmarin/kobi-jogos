(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`gota`,displayName:`Kobi Gota`,apiEndpoint:``,themeColor:`#3d7a5f`,targets:[`pwa`],features:{hoje:!0,linha:!0,evolucao:!0,relatorio:!0,remedios:!0,pessoas:!0,contatos:!0,lembretes:!0,orientacoes:!0,glossario:!0,ajustes:!0,tutorial:!0,sobre:!0}}),n=e({name:`vendas`,displayName:`Kobi Vendas`,apiEndpoint:``,themeColor:`#179e54`,targets:[`pwa`],features:{produtos:!0,parceiro:!0,sobre:!0}}),r=e({name:`jogos`,displayName:`Kobi Jogos`,apiEndpoint:``,themeColor:`#b3201f`,targets:[`pwa`],features:{kobijong:!0,sudoku:!0,bicharada:!0,blocos:!0,fliperama:!0,toupeiras:!0,cobrinha:!0,memoria:!0,minas:!0,frutas:!0,cacapalavras:!0,tintas:!0,caixas:!0,feira:!0,paciencia:!0,damas:!0,ladrilhos:!0,barquinhos:!0,domino:!0,bolhas:!0,escondido:!0,palpite:!0,mancala:!0,minigolfe:!0,telhado:!0,sobre:!0}});({...t.features}),{...n.features};var i=Symbol.for(`kobi.basePath`),a=globalThis;function o(e){a[i]=e}function s(e=``){if(!a[i]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));o(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(a[i]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var c=Object.create,l=Object.defineProperty,u=Object.getOwnPropertyDescriptor,d=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),f=e=>{throw TypeError(e)},p=(e,t,n)=>t in e?l(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,m=(e,t)=>l(e,`name`,{value:t,configurable:!0}),h=e=>[,,,c(e?.[d(`metadata`)]??null)],ee=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],te=e=>e!==void 0&&typeof e!=`function`?f(`Function expected`):e,ne=(e,t,n,r,i)=>({kind:ee[e],name:t,metadata:r,addInitializer:e=>n._?f(`Already initialized`):i.push(te(e||null))}),re=(e,t)=>p(t,d(`metadata`),e[3]),g=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},_=(e,t,n,r,i,a)=>{var o,s,c,d,p,h=t&7,g=!!(t&8),_=!!(t&16),v=h>3?e.length+1:h?g?1:2:0,ie=ee[h+5],y=h>3&&(e[v-1]=[]),le=e[v]||(e[v]=[]),b=h&&(!_&&!g&&(i=i.prototype),h<5&&(h>3||!_)&&u(h<4?i:{get[n](){return oe(this,a)},set[n](e){return se(this,a,e)}},n));h?_&&h<4&&m(a,(h>2?`set `:h>1?`get `:``)+n):m(i,n);for(var ue=r.length-1;ue>=0;ue--)d=ne(h,n,c={},e[3],le),h&&(d.static=g,d.private=_,p=d.access={has:_?e=>ae(i,e):e=>n in e},h^3&&(p.get=_?e=>(h^1?oe:ce)(e,i,h^4?a:b.get):e=>e[n]),h>2&&(p.set=_?(e,t)=>se(e,i,t,h^4?a:b.set):(e,t)=>e[n]=t)),s=(0,r[ue])(h?h<4?_?a:b[ie]:h>4?void 0:{get:b.get,set:b.set}:i,d),c._=1,h^4||s===void 0?te(s)&&(h>4?y.unshift(s):h?_?a=s:b[ie]=s:i=s):typeof s!=`object`||!s?f(`Object expected`):(te(o=s.get)&&(b.get=o),te(o=s.set)&&(b.set=o),te(o=s.init)&&y.unshift(o));return h||re(e,i),b&&l(i,n,b),_?h^4?a:b:i},v=(e,t,n)=>p(e,typeof t==`symbol`?t:t+``,n),ie=(e,t,n)=>t.has(e)||f(`Cannot `+n),ae=(e,t)=>Object(t)===t?e.has(t):f(`Cannot use the "in" operator on this value`),oe=(e,t,n)=>(ie(e,t,`read from private field`),n?n.call(e):t.get(e)),y=(e,t,n)=>t.has(e)?f(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),se=(e,t,n,r)=>(ie(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ce=(e,t,n)=>(ie(e,t,`access private method`),n);function le(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function b(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}var ue=globalThis,de=ue.ShadowRoot&&(ue.ShadyCSS===void 0||ue.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,fe=Symbol(),pe=new WeakMap,me=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==fe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(de&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=pe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&pe.set(t,e))}return e}toString(){return this.cssText}},he=e=>new me(typeof e==`string`?e:e+``,void 0,fe),ge=(e,...t)=>new me(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,fe),_e=(e,t)=>{if(de)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ue.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ve=de?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return he(t)})(e):e,{is:ye,defineProperty:be,getOwnPropertyDescriptor:xe,getOwnPropertyNames:Se,getOwnPropertySymbols:Ce,getPrototypeOf:we}=Object,Te=globalThis,Ee=Te.trustedTypes,et=Ee?Ee.emptyScript:``,tt=Te.reactiveElementPolyfillSupport,nt=(e,t)=>e,rt={toAttribute(e,t){switch(t){case Boolean:e=e?et:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},it=(e,t)=>!ye(e,t),at={attribute:!0,type:String,converter:rt,reflect:!1,useDefault:!1,hasChanged:it};Symbol.metadata??=Symbol(`metadata`),Te.litPropertyMetadata??=new WeakMap;var ot=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=at){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&be(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=xe(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??at}static _$Ei(){if(this.hasOwnProperty(nt(`elementProperties`)))return;let e=we(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(nt(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(nt(`properties`))){let e=this.properties,t=[...Se(e),...Ce(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ve(e))}else e!==void 0&&t.push(ve(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _e(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?rt:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?rt:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??it)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};ot.elementStyles=[],ot.shadowRootOptions={mode:`open`},ot[nt(`elementProperties`)]=new Map,ot[nt(`finalized`)]=new Map,tt?.({ReactiveElement:ot}),(Te.reactiveElementVersions??=[]).push(`2.1.2`);var st=globalThis,ct=e=>e,lt=st.trustedTypes,ut=lt?lt.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,dt=`$lit$`,ft=`lit$${Math.random().toFixed(9).slice(2)}$`,pt=`?`+ft,mt=`<${pt}>`,ht=document,gt=()=>ht.createComment(``),_t=e=>e===null||typeof e!=`object`&&typeof e!=`function`,vt=Array.isArray,yt=e=>vt(e)||typeof e?.[Symbol.iterator]==`function`,bt=`[ 	
\f\r]`,xt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,St=/-->/g,Ct=/>/g,wt=RegExp(`>|${bt}(?:([^\\s"'>=/]+)(${bt}*=${bt}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),Tt=/'/g,Et=/"/g,en=/^(?:script|style|textarea|title)$/i,x=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),tn=Symbol.for(`lit-noChange`),S=Symbol.for(`lit-nothing`),nn=new WeakMap,rn=ht.createTreeWalker(ht,129);function an(e,t){if(!vt(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ut===void 0?t:ut.createHTML(t)}var on=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=xt;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===xt?c[1]===`!--`?o=St:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=wt):(en.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=wt):o=Ct:o===wt?c[0]===`>`?(o=i??xt,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?wt:c[3]===`"`?Et:Tt):o===Et||o===Tt?o=wt:o===St||o===Ct?o=xt:(o=wt,i=void 0);let d=o===wt&&e[t+1].startsWith(`/>`)?` `:``;a+=o===xt?n+mt:l>=0?(r.push(s),n.slice(0,l)+dt+n.slice(l)+ft+d):n+ft+(l===-2?t:d)}return[an(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},sn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=on(t,n);if(this.el=e.createElement(l,r),rn.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=rn.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(dt)){let t=u[o++],n=i.getAttribute(e).split(ft),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?fn:r[1]===`?`?pn:r[1]===`@`?mn:dn}),i.removeAttribute(e)}else e.startsWith(ft)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(en.test(i.tagName)){let e=i.textContent.split(ft),t=e.length-1;if(t>0){i.textContent=lt?lt.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],gt()),rn.nextNode(),c.push({type:2,index:++a});i.append(e[t],gt())}}}else if(i.nodeType===8){if(i.data===pt)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(ft,e+1))!==-1;)c.push({type:7,index:a}),e+=ft.length-1}}a++}}static createElement(e,t){let n=ht.createElement(`template`);return n.innerHTML=e,n}};function cn(e,t,n=e,r){if(t===tn)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=_t(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=cn(e,i._$AS(e,t.values),i,r)),t}var ln=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??ht).importNode(t,!0);rn.currentNode=r;let i=rn.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new un(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new hn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=rn.nextNode(),a++)}return rn.currentNode=ht,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},un=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=cn(this,e,t),_t(e)?e===S||e==null||e===``?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==tn&&this._(e):e._$litType$===void 0?e.nodeType===void 0?yt(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==S&&_t(this._$AH)?this._$AA.nextSibling.data=e:this.T(ht.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=sn.createElement(an(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ln(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=nn.get(e.strings);return t===void 0&&nn.set(e.strings,t=new sn(e)),t}k(t){vt(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(gt()),this.O(gt()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ct(e).nextSibling;ct(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},dn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=S}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=cn(this,e,t,0),(a=!_t(e)||e!==this._$AH&&e!==tn)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=cn(this,r[n+o],t,o))===tn&&(s=this._$AH[o]),a||=!_t(s)||s!==this._$AH[o],s===S?e=S:e!==S&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},fn=class extends dn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}},pn=class extends dn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==S)}},mn=class extends dn{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=cn(this,e,t,0)??S)===tn)return;let n=this._$AH,r=e===S&&n!==S||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==S&&(n===S||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},hn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){cn(this,e)}},gn={M:dt,P:ft,A:pt,C:1,L:on,R:ln,D:yt,V:cn,I:un,H:dn,N:pn,U:mn,B:fn,F:hn};(0,st.litHtmlPolyfillSupport)?.(sn,un),(st.litHtmlVersions??=[]).push(`3.3.3`);var _n=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new un(t.insertBefore(gt(),e),e,void 0,n??{})}return i._$AI(e),i},vn=globalThis,yn=class extends ot{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=_n(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return tn}};yn._$litElement$=!0,yn.finalized=!0,vn.litElementHydrateSupport?.({LitElement:yn}),(0,vn.litElementPolyfillSupport)?.({LitElement:yn}),(vn.litElementVersions??=[]).push(`4.2.2`);var bn;function xn(){if(bn===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return bn()}var Sn=()=>{};function Cn(){Sn()}function wn(){return x`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${xn().erro.naoEncontrado}</h2>
      <p>${xn().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>b(`home`)}>
        ${xn().emBreve.voltar}
      </kk-button>
    </div>
  `}function Tn(e,t){let n=!0;(function(e){addEventListener(`hashchange`,()=>e(le())),e(le())})(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}var En=null,er=new Set;function tr(){for(let e of[...er])e()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,function(e){e.preventDefault(),En=e,tr()}),window.addEventListener(`appinstalled`,()=>{En=null,tr()}));function nr(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}async function rr(){let e=En;if(e===null)return!1;En=null,tr();let{outcome:t}=await e.prompt();return t===`accepted`}var ir=globalThis,ar=ir.ShadowRoot&&(ir.ShadyCSS===void 0||ir.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,or=Symbol(),sr=new WeakMap,cr=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==or)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ar&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=sr.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&sr.set(t,e))}return e}toString(){return this.cssText}},lr=e=>new cr(typeof e==`string`?e:e+``,void 0,or),ur=(e,t)=>{if(ar)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=ir.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},dr=ar?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return lr(t)})(e):e,{is:fr,defineProperty:pr,getOwnPropertyDescriptor:mr,getOwnPropertyNames:hr,getOwnPropertySymbols:gr,getPrototypeOf:_r}=Object,vr=globalThis,yr=vr.trustedTypes,br=yr?yr.emptyScript:``,xr=vr.reactiveElementPolyfillSupport,Sr=(e,t)=>e,Cr={toAttribute(e,t){switch(t){case Boolean:e=e?br:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},wr=(e,t)=>!fr(e,t),Tr={attribute:!0,type:String,converter:Cr,reflect:!1,useDefault:!1,hasChanged:wr};Symbol.metadata??=Symbol(`metadata`),vr.litPropertyMetadata??=new WeakMap;var Er=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Tr){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&pr(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=mr(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Tr}static _$Ei(){if(this.hasOwnProperty(Sr(`elementProperties`)))return;let e=_r(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Sr(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Sr(`properties`))){let e=this.properties,t=[...hr(e),...gr(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(dr(e))}else e!==void 0&&t.push(dr(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ur(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?Cr:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Cr:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??wr)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Er.elementStyles=[],Er.shadowRootOptions={mode:`open`},Er[Sr(`elementProperties`)]=new Map,Er[Sr(`finalized`)]=new Map,xr?.({ReactiveElement:Er}),(vr.reactiveElementVersions??=[]).push(`2.1.2`);var ei=globalThis,ti=e=>e,ni=ei.trustedTypes,ri=ni?ni.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ii=`$lit$`,ai=`lit$${Math.random().toFixed(9).slice(2)}$`,oi=`?`+ai,si=`<${oi}>`,ci=document,li=()=>ci.createComment(``),ui=e=>e===null||typeof e!=`object`&&typeof e!=`function`,di=Array.isArray,fi=e=>di(e)||typeof e?.[Symbol.iterator]==`function`,pi=`[ 	
\f\r]`,mi=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,hi=/-->/g,gi=/>/g,_i=RegExp(`>|${pi}(?:([^\\s"'>=/]+)(${pi}*=${pi}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),vi=/'/g,yi=/"/g,bi=/^(?:script|style|textarea|title)$/i,xi=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),C=xi(1),w=xi(2),Si=Symbol.for(`lit-noChange`),T=Symbol.for(`lit-nothing`),Ci=new WeakMap,wi=ci.createTreeWalker(ci,129);function Ti(e,t){if(!di(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ri===void 0?t:ri.createHTML(t)}var Ei=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=mi;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===mi?c[1]===`!--`?o=hi:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=_i):(bi.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=_i):o=gi:o===_i?c[0]===`>`?(o=i??mi,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?_i:c[3]===`"`?yi:vi):o===yi||o===vi?o=_i:o===hi||o===gi?o=mi:(o=_i,i=void 0);let d=o===_i&&e[t+1].startsWith(`/>`)?` `:``;a+=o===mi?n+si:l>=0?(r.push(s),n.slice(0,l)+ii+n.slice(l)+ai+d):n+ai+(l===-2?t:d)}return[Ti(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},ea=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Ei(t,n);if(this.el=e.createElement(l,r),wi.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=wi.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ii)){let t=u[o++],n=i.getAttribute(e).split(ai),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?aa:r[1]===`?`?oa:r[1]===`@`?sa:ia}),i.removeAttribute(e)}else e.startsWith(ai)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(bi.test(i.tagName)){let e=i.textContent.split(ai),t=e.length-1;if(t>0){i.textContent=ni?ni.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],li()),wi.nextNode(),c.push({type:2,index:++a});i.append(e[t],li())}}}else if(i.nodeType===8){if(i.data===oi)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(ai,e+1))!==-1;)c.push({type:7,index:a}),e+=ai.length-1}}a++}}static createElement(e,t){let n=ci.createElement(`template`);return n.innerHTML=e,n}};function ta(e,t,n=e,r){if(t===Si)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=ui(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=ta(e,i._$AS(e,t.values),i,r)),t}var na=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??ci).importNode(t,!0);wi.currentNode=r;let i=wi.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new ra(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ca(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=wi.nextNode(),a++)}return wi.currentNode=ci,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},ra=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=T,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ta(this,e,t),ui(e)?e===T||e==null||e===``?(this._$AH!==T&&this._$AR(),this._$AH=T):e!==this._$AH&&e!==Si&&this._(e):e._$litType$===void 0?e.nodeType===void 0?fi(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==T&&ui(this._$AH)?this._$AA.nextSibling.data=e:this.T(ci.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=ea.createElement(Ti(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new na(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Ci.get(e.strings);return t===void 0&&Ci.set(e.strings,t=new ea(e)),t}k(t){di(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(li()),this.O(li()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ti(e).nextSibling;ti(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ia=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=T,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=T}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=ta(this,e,t,0),(a=!ui(e)||e!==this._$AH&&e!==Si)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=ta(this,r[n+o],t,o))===Si&&(s=this._$AH[o]),a||=!ui(s)||s!==this._$AH[o],s===T?e=T:e!==T&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===T?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},aa=class extends ia{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===T?void 0:e}},oa=class extends ia{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==T)}},sa=class extends ia{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=ta(this,e,t,0)??T)===Si)return;let n=this._$AH,r=e===T&&n!==T||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==T&&(n===T||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ca=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ta(this,e)}},la={M:ii,P:ai,A:oi,C:1,L:Ei,R:na,D:fi,V:ta,I:ra,H:ia,N:oa,U:sa,B:aa,F:ca};(0,ei.litHtmlPolyfillSupport)?.(ea,ra),(ei.litHtmlVersions??=[]).push(`3.3.3`);var ua=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new ra(t.insertBefore(li(),e),e,void 0,n??{})}return i._$AI(e),i},da=globalThis,fa=class extends Er{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ua(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Si}};fa._$litElement$=!0,fa.finalized=!0,da.litElementHydrateSupport?.({LitElement:fa}),(0,da.litElementPolyfillSupport)?.({LitElement:fa}),(da.litElementVersions??=[]).push(`4.2.2`);var pa={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ma=e=>(...t)=>({_$litDirective$:e,values:t}),ha=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:ga}=la,_a=e=>e,va=()=>document.createComment(``),ya=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new ga(r.insertBefore(va(),i),r.insertBefore(va(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=_a(e).nextSibling;_a(r).insertBefore(e,i),e=t}}}return n},ba=(e,t,n=e)=>(e._$AI(t,n),e),xa={},Sa=(e,t=xa)=>e._$AH=t,Ca=e=>e._$AH,wa=e=>{e._$AR(),e._$AA.remove()},Ta=ma(class extends ha{constructor(){super(...arguments),this.key=T}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(Sa(e),this.key=t),n}}),Ea=[100,115,130,150],eo={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},to=`kk-a11y-`;function no(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${to}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function ro(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&Ea.includes(t)&&(i[e]=t)}return i}function io(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...no(e))}var ao={...eo,vibrar:!1};function oo(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function so({acessibilidade:e,tema:t,notificar:n,frases:r}){let{lerAcessibilidade:i,mudarAcessibilidade:a}=e;function o(e){a(e),Cn()}function s(e,t,n){return x`
      <kk-switch
        class="kk-acessibilidade__opcao"
        name=${e}
        help-text=${n}
        ?checked=${i()[e]}
        @kk-change=${t=>{o({[e]:t.target.checked})}}
      >
        ${t}
      </kk-switch>
    `}function c(e,t,n){return x`
      <div class="kk-acessibilidade__sistema">
        <kk-icon name=${e}></kk-icon>
        <div>
          <strong>${t}</strong>
          <p>${n}</p>
        </div>
      </div>
    `}let l=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return x`
    <div class="kk-acessibilidade">
      <p class="kk-acessibilidade__intro">${r.intro}</p>

      <h3 class="secao"><kk-icon name="eye"></kk-icon>${r.visao}</h3>
      ${function(){let e=i().texto;return x`
      <div class="kk-acessibilidade__opcao">
        <span class="kk-acessibilidade__rotulo" id="a11y-texto">${r.texto}</span>
        <div class="kk-acessibilidade__graus" role="radiogroup" aria-labelledby="a11y-texto">
          ${Ea.map(t=>x`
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
    `}()} ${x`
      <kk-switch
        class="kk-acessibilidade__opcao"
        help-text=${r.temaAjuda}
        ?checked=${t.temaAtual()===`escuro`}
        @kk-change=${e=>{t.aplicarTema(e.target.checked?`escuro`:`claro`),Cn()}}
      >
        ${r.tema}
      </kk-switch>
    `}
      ${s(`contraste`,r.contraste,r.contrasteAjuda)}
      ${s(`sublinhar`,r.sublinhar,r.sublinharAjuda)}
      ${s(`espacamento`,r.espacamento,r.espacamentoAjuda)}

      <h3 class="secao"><kk-icon name="player-pause"></kk-icon>${r.movimentoSecao}</h3>
      ${s(`movimento`,r.movimento,r.movimentoAjuda)}
      ${l?x`<p class="kk-acessibilidade__nota">${r.movimentoSistema}</p>`:S}

      <h3 class="secao"><kk-icon name="hand-finger"></kk-icon>${r.toqueSecao}</h3>
      ${s(`alvos`,r.alvos,r.alvosAjuda)} ${s(`foco`,r.foco,r.focoAjuda)}

      <h3 class="secao"><kk-icon name="ear"></kk-icon>${r.avisosSecao}</h3>
      ${oo()?s(`vibrar`,r.vibrar,r.vibrarAjuda):x`<p class="kk-acessibilidade__nota">${r.semVibracao}</p>`}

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
        @click=${()=>{o(ao),n(r.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${r.restaurar}
      </kk-button>
    </div>
  `}var co=function(e){let t=()=>ro(e,ao);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>io(e),mudarAcessibilidade:n=>{let r={...t(),...n};return function(e,t){io(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}(e,r),r},vibrar:e=>{!oo()||!t().vibrar||navigator.vibrate(e)}}}(`jogos_acessibilidade`),{vibrar:lo}=co,uo=[`pt-BR`,`en`,`es-ES`,`ko`];function fo(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function po(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=uo.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=fo(e);return uo.find(e=>e.split(`-`)[0]===r)??`en`}var mo=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),ho=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var go=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,_o={pt:e=>e.i===0||e.i===1?`one`:go(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:go(e)?`many`:`other`,ko:()=>`other`};function vo(e,t,n){let r=_o[fo(e).lingua]??_o[fo(po(e)).lingua];return r===void 0?`other`:r(function(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}(t,n))}var yo=`pt-BR`;function bo(e){yo=e}function xo(e,t){return e===0?t.zero??t.other:t[vo(yo,e)]??t.other}var So={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>xo(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${xo(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${xo(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function Co(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function wo(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Co(t)}T${n}:${r}`}function To(e=new Date){return Co(e).slice(0,7)}function Eo(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Co(new Date(n,r-1,i+t))}function es(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var ts=1;function ns(e,t){let n=Co(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return Eo(e,-((es(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>Eo(n,t))}(n,ts);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=To(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var rs={decimal:`,`,milhar:`.`};function is(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function as(e){return function(e,t,n){return is(e,t,n,rs)}(e,0,3)}var os=[`B`,`KB`,`MB`,`GB`,`TB`];function ss(e,t=rs){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),os.length-1),r=n===0?0:1;return`${is(e/1024**n,r,r,t)} ${os[n]}`}var cs=`\xA0`;function ls(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var us=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,ds=(e,t)=>`${e}:${t}`,fs=e=>e%12||12,ps=(e,t)=>(n,r)=>`${fs(n)}:${r}${cs}${n<12?e:t}`,ms=(e,t)=>(n,r)=>`${n<12?e:t}${cs}${fs(n)}:${r}`,hs=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,gs=Array.from({length:12},(e,t)=>`${t+1}월`),_s={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:us,entreDataEHora:`, `,hora12:ps(`AM`,`PM`),hora24:us,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${hs(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:ls},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:ps(`AM`,`PM`),entreDataEHora:`, `,hora12:ps(`AM`,`PM`),hora24:us,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${hs(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${cs}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${cs}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ds,entreDataEHora:`, `,hora12:ps(`a.${cs}m.`,`p.${cs}m.`),hora24:ds,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${hs(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:ls(e,t)},data:(e,t,n)=>`${n}.${cs}${Number(t)}.${cs}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${cs}${Number(e)}.`,hora:ms(`오전`,`오후`),entreDataEHora:` `,hora12:ms(`오전`,`오후`),hora24:us,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:gs,mesesCurtos:gs,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${hs(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function vs(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function ys(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var bs=e=>e===void 0||e===0||Number.isNaN(e),xs=e=>(es(e)+6)%7,Ss=class{c;constructor(e){this.c=e}decimal(e,t,n){return is(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return is(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return ss(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=is(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(xs(e)+1)}inicialDe(e){return this.inicial(xs(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=ys(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return bs(e)?``:this.dataDeISO(Co(e))}diaMes(e){if(e===void 0||e===``)return``;let t=ys(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(bs(e))return``;let t=wo(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=vs(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=vs(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=vs(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return bs(e)?``:this.comMes(Co(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=vs(e),[a,o,s]=vs(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Co(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=ns(`semana`,t);return this.faixa(e,n)}let[n,r]=vs(Co(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Cs=new Map;function ws(e){let t=po(e),n=Cs.get(t);return n===void 0&&(n=new Ss(_s[t]),Cs.set(t,n)),n}ws(`pt-BR`);var Ts=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;{let e=new Map;Ts.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Ts.split(`|`).indexOf(`|`))}var Es={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18};Es.Hangul,Es.Ideograma,(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();var ec=`modulepreload`,tc=function(e,t){return new URL(e,t).href},nc={},rc={},ic=function(e){return e.pathname.endsWith(`.css`)},ac=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},oc=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=tc(e,n);let t=i(e),r=ic(t);return ac(nc,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?rc[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:ec,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete rc[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(rc[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},sc=`pt-BR`;function cc(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function lc(e,t){(function(e){bo(e),function(e){ws(e)}(e)})(e),document.documentElement.dir=function(e){let{lingua:t,escrita:n}=fo(e);return n===``?mo.has(t)?`rtl`:`ltr`:ho.has(n)?`rtl`:`ltr`}(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var uc={app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`,chamada:`Vamos jogar?`,resumo:`Tudo da casa: sem conta, sem anúncio e sem internet.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (o Gato no Telhado, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama), o Frutas, os Ladrilhos, o Empurra-caixa e a Feira pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, os Ladrilhos, o Desenho Escondido, o Campo Minado, o Frutas, os Barquinhos, o Palpite, o Caça-palavras, as Tintas, o Empurra-caixa e a Feira`,recPecas:`Cartas e peças`,recPecasTexto:`O Dominó, a Paciência, as Damas, a Mancala, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`O Gato no Telhado, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}},dc=`jogos_idioma`,E=function(e,t){return cc(e,t)}(So,uc);(function(e){bn=e})(()=>E);var fc=`#ffffff`,pc=`#0f1115`,{temaAtual:mc,aplicarTema:hc,alternarTema:gc}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?pc:fc);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`jogos_tema`),_c={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function vc(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,_c[e]),n.append(r,...t),document.body.append(n),n}function yc(e,t=`success`,n){let r=vc(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function bc(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),vc(`primary`,n,` ${e.texto} `,r).toast()}function xc(e,t=`success`){yc(e,t,lo)}function Sc(){return so({acessibilidade:co,tema:{temaAtual:mc,aplicarTema:hc},notificar:xc,frases:E.acessibilidade})}function Cc(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await oc(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var D=e=>e??S;function wc(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}var Tc=[{nome:`vermelho`,cor:`#f2503f`,sombra:`#a82a1d`},{nome:`verde`,cor:`#35b36a`,sombra:`#1d7a43`},{nome:`roxo`,cor:`#8a55dd`,sombra:`#5b2fa3`},{nome:`rosa`,cor:`#ff86b5`,sombra:`#c24a7c`},{nome:`laranja`,cor:`#ff9630`,sombra:`#b95f0a`},{nome:`branco`,cor:`#fdf6e6`,sombra:`#c2ae86`}],Ec={nome:`amarelo`,cor:`#ffd22e`,sombra:`#b98500`};function el(e,{cor:t,sombra:n}){let r=`M${-e+7} -15 H${e-20} Q${e-6} -13 ${e-2} 0
    Q${e-6} 13 ${e-20} 15 H${-e+7} Q${-e+2} 15 ${-e+2} 9 V-9
    Q${-e+2} -15 ${-e+7} -15 Z`;return w`<path d=${r} fill="#05384f" opacity="0.35" transform="translate(0 3.5)"></path>
    <path d=${r} fill=${t} stroke=${n} stroke-width="2"></path>
    <path d=${`M${-e+9} -10.5 H${e-22}`} stroke="#fff" stroke-width="3" stroke-linecap="round"
      opacity="0.6"></path>`}var tl=e=>w`${el(40,e)}
  <rect x="-27" y="-7.5" width="36" height="17" rx="6" fill=${e.sombra} opacity="0.45"></rect>
  <rect x="-22" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <rect x="-9" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <path d="M9 -10 Q18 0 9 10" stroke="#8be0ff" stroke-width="5" fill="none" stroke-linecap="round"></path>`,nl=e=>w`${el(60,e)}
  <rect x="-46" y="-6.5" width="26" height="15" rx="5" fill=${e.sombra} opacity="0.45"></rect>
  <path d="M-14 -12 Q26 -10 34 1 Q26 12 -14 14 Q-4 1 -14 -12 Z" fill="#fff"></path>
  <path d="M-9 -4 Q12 -3 22 1" stroke=${e.cor===`#fdf6e6`?`#2f7de1`:e.cor} stroke-width="4" fill="none"
    stroke-linecap="round"></path>
  <circle cx="-14" cy="1" r="4" fill="#8a4a14"></circle>`,rl=e=>w`${el(60,e)}
  ${[-39,-16,7].map(e=>w`<rect x=${e-9} y="-8" width="19" height="18" rx="3" fill="#8a4a14"></rect>
      <rect x=${e-9} y="-9" width="19" height="16" rx="3" fill="#e2a052"></rect>
      <path d=${`M${e-5} -5 L${e+6} 3 M${e+6} -5 L${e-5} 3`} stroke="#8a4a14" stroke-width="2.4"></path>`)}
  <circle cx="34" cy="0" r="6" fill="#8be0ff" stroke="#fff" stroke-width="2.5"></circle>`,il=w`${el(40,Ec)}
  <circle cx="-19" cy="1" r="10.5" fill="#fff" stroke="#f2503f" stroke-width="5" stroke-dasharray="8.2 8.2"></circle>
  <circle cx="12" cy="-6" r="6.2" fill="#fff"></circle><circle cx="12" cy="7" r="6.2" fill="#fff"></circle>
  <circle cx="14" cy="-6" r="3.4" fill="#231a33"></circle><circle cx="14" cy="7" r="3.4" fill="#231a33"></circle>
  <circle cx="15" cy="-7.4" r="1.2" fill="#fff"></circle><circle cx="15" cy="5.6" r="1.2" fill="#fff"></circle>
  <path d="M25 -3 Q29 0.5 25 4" stroke="#231a33" stroke-width="2.4" fill="none" stroke-linecap="round"></path>`;function al(e,t){if(e===0)return il;let n=Tc[(e-1)%Tc.length];return t===2?tl(n):e%2==0?nl(n):rl(n)}var ol=e=>e===0?Ec.nome:Tc[(e-1)%Tc.length].nome,sl=w`<ellipse cy="4" rx="8" ry="4" fill="#05384f" opacity="0.35"></ellipse>
  <circle r="7.5" fill="#f2503f"></circle><path d="M-7.2 -2 H7.2 V2.5 H-7.2 Z" fill="#fff"></path>
  <circle cx="-2.5" cy="-4" r="1.6" fill="#fff" opacity="0.8"></circle>`,cl=(e,t,n)=>w`<circle r="48" fill=${t}></circle><circle cy="-3" r="44" fill=${e}></circle>
    ${n}
    <path d="M-31 -16 A34 34 0 0 1 -8 -36" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"
      opacity="0.85"></path>`,ll=[cl(`#ff5a4a`,`#b32c1f`,w`<path d="M0 25 C-34 2 -24 -20 -9 -18 Q-2 -17 0 -9 Q2 -17 9 -18 C24 -20 34 2 0 25 Z" fill="#fff"></path>`),cl(`#ffc62b`,`#c98a00`,w`<path d="M0 -23 L7 -6 L25 -5 L11 6 L16 24 L0 14 L-16 24 L-11 6 L-25 -5 L-7 -6 Z" fill="#fff"
      stroke="#fff" stroke-width="4" stroke-linejoin="round"></path>`),cl(`#35b36a`,`#1b7340`,w`<path d="M-20 20 C-26 -10 0 -22 23 -19 C25 6 10 25 -20 20 Z" fill="#fff"></path>
      <path d="M-18 18 L9 -7" stroke="#35b36a" stroke-width="5" stroke-linecap="round"></path>`),cl(`#2f86ee`,`#1a529c`,w`<path d="M0 -25 C15 -4 20 4 20 11 A20 17 0 0 1 -20 11 C-20 4 -15 -4 0 -25 Z" fill="#fff"></path>`),cl(`#9159e6`,`#5b2fa3`,w`<path d="M8 -23 A24 24 0 1 0 23 13 A20 20 0 0 1 8 -23 Z" fill="#fff"></path>`),cl(`#fff3d9`,`#cdb588`,w`<path d="M-24 1 Q-4 -19 14 0 L26 -12 V14 L14 3 Q-4 22 -24 1 Z" fill="#f2672e"></path>
      <circle cx="-11" cy="-1" r="3.6" fill="#231a33"></circle>`)],ul=w`<g fill="none" stroke="#e0559b" stroke-width="8" stroke-linecap="round">
    <path d="M-20 14 C-36 12 -34 30 -48 24"></path><path d="M20 14 C36 12 34 30 48 24"></path>
    <path d="M-12 20 C-18 34 -28 26 -30 36"></path><path d="M12 20 C18 34 28 26 30 36"></path>
  </g>
  <path d="M-27 6 C-30 -26 30 -26 27 6 C27 26 -27 26 -27 6 Z" fill="#ff7fbd"></path>
  <ellipse cx="-14" cy="-9" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-24 -14 -9)"></ellipse>
  <circle cx="-10" cy="2" r="6.5" fill="#fff"></circle><circle cx="10" cy="2" r="6.5" fill="#fff"></circle>
  <circle cx="-10" cy="0.4" r="3.6" fill="#231a33"></circle><circle cx="10" cy="0.4" r="3.6" fill="#231a33"></circle>
  <circle cx="-18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <circle cx="18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <ellipse cy="13" rx="4.4" ry="3.4" fill="#a82a6b"></ellipse>`,dl=`#231a33`,fl=e=>{let[t,n,r]=e?[`#1c7a39`,`#4cc46c`,`#2c9a4b`]:[`#8a4a14`,`#f0a040`,`#c97421`];return w`<rect x="-17" y="-13" width="34" height="31" rx="6" fill=${t}></rect>
    <rect x="-17" y="-17" width="34" height="31" rx="6" fill=${n}></rect>
    <path d="M-17 -8.5 H17 M-17 5.5 H17" stroke=${r} stroke-width="2.5"></path>
    <path d="M-12 -13.5 H-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"></path>
    ${e?w`<path d="M-8 -2 L-2 4 L9 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"
            stroke-linejoin="round"></path>`:w`<path d="M-12.5 5 L12.5 -8" stroke=${r} stroke-width="4" stroke-linecap="round"></path>`}`},pl=w`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd83d" opacity="0.45"></rect>
  <rect x="-13" y="-13" width="26" height="26" rx="6" fill="none" stroke="#d97a00" stroke-width="3"
    stroke-dasharray="7 5.5"></rect>
  <circle r="4" fill="#d97a00"></circle>`,ml=w`<ellipse cy="15" rx="13" ry="3.5" fill="#000" opacity="0.18"></ellipse>
  <circle cx="-11.5" cy="-5" r="4.5" fill="#7a431c"></circle><circle cx="11.5" cy="-5" r="4.5" fill="#7a431c"></circle>
  <ellipse cy="3" rx="14.5" ry="13.5" fill="#a8622c"></ellipse>
  <path d="M-14 -4 A14 14 0 0 1 14 -4 Z" fill="#ff4d3d"></path>
  <rect x="-17" y="-6" width="34" height="4.5" rx="2.2" fill="#d1281c"></rect>
  <path d="M-8 -11 Q-5 -15 0 -15.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.7"></path>
  <circle cx="-6" cy="2" r="2.6" fill=${dl}></circle><circle cx="6" cy="2" r="2.6" fill=${dl}></circle>
  <circle cx="-5.2" cy="1.2" r="0.9" fill="#fff"></circle><circle cx="6.8" cy="1.2" r="0.9" fill="#fff"></circle>
  <ellipse cy="8.5" rx="7.5" ry="5" fill="#f3d3ac"></ellipse>
  <ellipse cy="5.8" rx="3" ry="2.1" fill=${dl}></ellipse>
  <rect x="-2.8" y="9.5" width="5.6" height="4.6" rx="1.2" fill="#fff"></rect>
  <path d="M0 9.5 V14" stroke="#d9c3a5" stroke-width="0.9"></path>`,hl=w`<path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke=${dl} stroke-width="8.5"
    stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke="#ffd83d" stroke-width="4.5" stroke-linecap="round"
    stroke-linejoin="round"></path>`,gl=[``,`#e02f3a`,`#2f7de1`,`#1f9a4d`,`#8a3fd0`,`#e0720a`,`#0b8a92`],_l=[[],[[0,0]],[[-11,-11],[11,11]],[[-12,-12],[0,0],[12,12]],[[-11,-11],[11,-11],[-11,11],[11,11]],[[-12,-12],[12,-12],[0,0],[-12,12],[12,12]],[[-12,-11],[0,-11],[12,-11],[-12,11],[0,11],[12,11]]],vl=(e,t)=>w`${(_l[e]??[]).map(([n,r])=>w`<circle cx=${t+n} cy=${r} r="5.4" fill=${gl[e]}></circle>`)}`,yl=([e,t])=>w`<rect x="-49" y="-24" width="98" height="48" rx="9" fill="#fffaf0" stroke="#c9ad78" stroke-width="2"></rect>
    <path d="M0 -17 V17" stroke="#c9ad78" stroke-width="2.4" stroke-linecap="round"></path>
    <circle r="3.2" fill="#c9953a"></circle>${vl(e,-24.5)}${vl(t,24.5)}`,bl={k:`#2b2140`,w:`#ffffff`,r:`#ef3e36`,o:`#ff9a1f`,y:`#ffd02e`,g:`#3dbb6c`,d:`#1d7a43`,b:`#2f7de1`,c:`#5ecdf2`,p:`#ff86b5`,v:`#8a55dd`,n:`#8f5226`,t:`#f2c791`,s:`#a9b6cf`},O=(e,t)=>({nome:e,linhas:t.trim().split(/\s+/)}),xl=[O(`um coração`,`.rr..rr.
     rwrrrrrr
     rwrrrrrr
     rrrrrrrr
     rrrrrrrr
     .rrrrrr.
     ..rrrr..
     ...rr...`),O(`um gato`,`oo....oo
     oo....oo
     oooooooo
     okooooko
     oooooooo
     owwppwwo
     oowkkwoo
     ..oooo..`),O(`um peixe`,`...oo...
     ..oooo.y
     .oyooyyy
     okooyoyy
     ooooyoyy
     .oyooyyy
     ..oooo.y
     ...oo...`),O(`uma casa`,`...rr.n.
     ..rrrrn.
     .rrrrrr.
     rrrrrrrr
     .yyyyyy.
     .ybbyny.
     .ybbyny.
     .yyyyny.`),O(`um barco a vela`,`...n....
     ..rnw...
     .rrnww..
     rrrnwww.
     ...n....
     vvvvvvvv
     .vvvvvv.
     cccccccc`),O(`um cogumelo`,`..rrrr..
     .rwrrrr.
     rrrrrwwr
     rwwrrwwr
     rwwrrrrr
     ..tttt..
     ..tttt..
     .ggttgg.`),O(`uma flor`,`..pppp..
     .pppppp.
     .ppyypp.
     .ppyypp.
     ..pppp..
     g..gg..g
     ggggggg.
     ...gg...`),O(`uma árvore`,`..gggg..
     .ggrggg.
     gggggggg
     grgggrgg
     .gggggg.
     ...nn...
     ...nn...
     ..nnnn..`),O(`uma xícara`,`..s..s..
     ...s..s.
     bbbbbb..
     bwbbbbbb
     bwbbbb.b
     bbbbbbbb
     .bbbb...
     ssssss..`),O(`um sorvete`,`..pppp..
     .pwpppp.
     .pppppp.
     vvvvvvvv
     .tntntt.
     ..tntn..
     ..ntnt..
     ...tn...`),O(`um pato`,`..yyy...
     .yyky...
     ooyyy...
     ..yyy..y
     .yyyyyyy
     .yyoooyy
     .yyyyyy.
     ..yyyy..`),O(`um foguete`,`...rr...
     ..rrrr..
     ..sccs..
     ..sccs..
     ..ssss..
     .rssssr.
     rrssssrr
     rr.oo.rr`),O(`uma borboleta`,`vv......vv
     vvvk..kvvv
     vpvvkkvvpv
     vppvkkvppv
     vvvvkkvvvv
     .vvvkkvvv.
     ..oooooo..
     .oyokkoyo.
     .ooo..ooo.
     ..o....o..`),O(`uma coruja`,`nn......nn
     nnnnnnnnnn
     nnnnnnnnnn
     nwwwnnwwwn
     nwkwnnwkwn
     nwwwyywwwn
     nnnnyynnnn
     nttttttttn
     .nttttttn.
     ..oo..oo..`),O(`um carro`,`..........
     ...rrrr...
     ..rccrccr.
     .rcccrcccr
     rrrrrrrrrr
     yrrrrrrrrr
     rrkkrrkkrr
     .kwwk.kwwk
     .kwwk.kwwk
     ..kk...kk.`),O(`uma maçã`,`.....n.gg.
     ....n.ggg.
     .rrrnrrr..
     rrrrrrrrrr
     rwrrrrrrrr
     rwrrrrrrrr
     rwrrrrrrrr
     .rrrrrrrr.
     .rrrrrrrr.
     ..rrr.rr..`),O(`um abacaxi`,`..g.gg.g..
     .gg.gg.gg.
     ..gggggg..
     ...gggg...
     ..yyoyyo..
     .yoyyoyyo.
     .oyyoyyoy.
     .yyoyyoyy.
     .yoyyoyyo.
     ..yyoyyo..`),O(`um pinguim`,`...kkkk...
     ..kkkkkk..
     ..kwkkwk..
     ..wwoowww.
     .kkwwwwkk.
     kkwwwwwwkk
     k.wwwwww.k
     ..wwwwww..
     ..kwwwwk..
     .ooo..ooo.`),O(`um coelho`,`..ss..ss..
     .sps..sps.
     .sps..sps.
     .sps..sps.
     .ssssssss.
     ssksssskss
     ssssppssss
     swwwwwwwws
     .sswwwwss.
     ..ssssss..`),O(`uma baleia`,`..cc.cc...
     .c..c..c..
     ....c.....
     ..bbbbb..b
     .bbbbbbb.b
     bbkbbbbbbb
     bbbbbbbbbb
     bbbbbbbbb.
     wwwwwwbb..
     .wwwwww...`),O(`um cacto`,`....pp....
     ...gggg...
     g..gggg...
     g..ggdg..g
     gg.gggg..g
     ggggdgg.gg
     .ggggggggg
     ...gdggg..
     ..rrrrrr..
     ...rrrr...`),O(`um bule`,`....yy....
     ...rrrr...
     .rrrrrrr..
     rrwrrrrrrr
     r.rwrrrr.r
     rrrrrrrr.r
     .rrrrrrrrr
     ..rrrrrr..
     ..rrrrrr..
     .rrrrrrrr.`),O(`um guarda-chuva`,`....rr....
     ..rryyrr..
     rrryyyyrrr
     rrryyyyrrr
     rrryyyyrrr
     r...yy...r
     ....nn....
     ....nn....
     .n..nn....
     .nnnn.....`),O(`uma joaninha`,`..k....k..
     ...kkkk...
     ..kwkkwk..
     .rrrkkrrr.
     rrkrkkrkrr
     rrrrkkrrrr
     rkkrkkrkkr
     rkkrkkrkkr
     .rrrkkrrr.
     ..rrkkrr..`),O(`um elefante`,`............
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
     ....www.www.`),O(`um dinossauro`,`.......ggggg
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
     ...ggg.gg...`),O(`um castelo`,`.rr..rr..rr.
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
     gggggggggggg`),O(`um caranguejo`,`rr........rr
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
     r..r....r..r`),O(`um trem`,`............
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
     .kkk.kkk.kkk`),O(`um balão`,`...rryyrr...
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
     ....nnnn....`),O(`um robô`,`.....rr.....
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
     .s.bbbbbb.s.`),O(`uma tartaruga`,`....dddd....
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
     ............`),O(`uma girafa`,`...o.o......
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
     ....nn..nn..`),O(`um farol`,`....rrrr....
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
     cccccccccccc`),O(`uma abelha`,`...cc..cc...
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
     ..k..k..k...`),O(`um cachorro`,`............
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
     ....tttt....`)],Sl=[{nome:`tomate`,forma:w`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
      <path d="M-24 24 Q0 42 24 24 Q12 40 0 40 Q-12 40 -24 24 Z" fill="#b81d22"></path>
      <path d="M0 -24 L-22 -30 L-11 -17 L-17 -5 L0 -14 L17 -5 L11 -17 L22 -30 Z" fill="#2c9a4b" stroke="#2c9a4b"
        stroke-width="4" stroke-linejoin="round"></path>
      <path d="M0 -24 V-38" stroke="#1c7a39" stroke-width="6" stroke-linecap="round"></path>
      <ellipse cx="-21" cy="2" rx="5" ry="10" fill="#fff" opacity="0.55" transform="rotate(25 -21 2)"></ellipse>`},{nome:`banana`,forma:w`<path d="M-30 -34 C-38 10 -8 42 36 30 C42 28 42 20 36 18 C10 16 -10 -4 -16 -36 C-18 -42 -29 -42 -30 -34 Z"
        fill="#ffd21f"></path>
      <path d="M-31 -14 C-27 18 2 40 37 29 C10 48 -34 30 -31 -14 Z" fill="#e6a300"></path>
      <path d="M-30 -34 C-29 -42 -18 -42 -16 -36 L-17 -29 H-30 Z" fill="#7a4a12"></path>
      <path d="M-18 -14 C-12 2 0 14 14 19" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"
        opacity="0.6"></path>`},{nome:`uva`,forma:w`<path d="M0 -26 V-42" stroke="#7a4a12" stroke-width="6" stroke-linecap="round"></path>
      <path d="M2 -32 q20 -14 30 2 q-16 14 -30 -2 Z" fill="#37b35a"></path>
      ${[[-24,-12],[0,-14],[24,-12],[-12,6],[12,6],[0,25]].map(([e,t])=>w`<circle cx=${e} cy=${t} r="14.5" fill="#8a3fd1" stroke="#5c2199" stroke-width="3"></circle>
          <circle cx=${e-4} cy=${t-5} r="3.6" fill="#fff" opacity="0.6"></circle>`)}`},{nome:`cenoura`,forma:w`<g transform="rotate(38)">
      <path d="M-4 -22 Q-20 -34 -15 -46 Q-4 -42 0 -26 Q0 -44 8 -49 Q15 -38 5 -22 Z" fill="#2fae52"></path>
      <path d="M-17 -18 Q0 -30 17 -18 Q15 14 0 44 Q-15 14 -17 -18 Z" fill="#ff7f1f" stroke="#ff7f1f" stroke-width="5"
        stroke-linejoin="round"></path>
      <path d="M-17 -6 H-5 M17 4 H6 M-11 16 H-2" stroke="#c9540a" stroke-width="4.5" stroke-linecap="round"></path>
      <path d="M8 -17 Q10 -13 9 -6" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.6"></path>
    </g>`},{nome:`brócolis`,forma:w`<path d="M-11 4 H11 L14 36 Q0 44 -14 36 Z" fill="#a9d86b"></path>
      <path d="M-4 12 V32 M5 14 V28" stroke="#7cb342" stroke-width="4" stroke-linecap="round"></path>
      <g fill="#2a8f3f"><circle cx="-23" cy="-4" r="17"></circle><circle cx="23" cy="-4" r="17"></circle>
        <circle cx="0" cy="3" r="15"></circle><circle cx="-12" cy="-21" r="18"></circle>
        <circle cx="12" cy="-21" r="18"></circle></g>
      <g fill="#5cc46c"><circle cx="-17" cy="-25" r="6"></circle><circle cx="8" cy="-27" r="6"></circle>
        <circle cx="-27" cy="-7" r="4.5"></circle><circle cx="23" cy="-9" r="4.5"></circle>
        <circle cx="0" cy="-8" r="4.5"></circle></g>`},{nome:`peixe`,forma:w`<path d="M20 0 L43 -21 Q36 0 43 21 Z" fill="#1673c9" stroke="#1673c9" stroke-width="5"
        stroke-linejoin="round"></path>
      <path d="M-8 -20 Q6 -38 18 -20 Z" fill="#1673c9"></path>
      <path d="M-42 2 Q-16 -32 26 0 Q-16 36 -42 2 Z" fill="#35aef2" stroke="#35aef2" stroke-width="4"
        stroke-linejoin="round"></path>
      <path d="M-34 8 Q-10 30 18 6 Q-10 18 -34 8 Z" fill="#d6f1ff"></path>
      <path d="M-13 -13 Q-5 0 -13 13" stroke="#1673c9" stroke-width="4" fill="none" stroke-linecap="round"></path>
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],Cl=w`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,wl=w`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`;function Tl(e){if(e.forca===`sacola`)return wl;let t=Sl[e.tipo]?.forma??w``;return e.forca===`caixote`?w`${Cl}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}var El=2.4,eu={x:50,y:50,raio:47},tu={x:89.5,y:52},nu={x:93.6,y:146},ru=46,iu={y:140,comprimento:15.6,raio:1.9},au=.5,ou=-.52,su=.014,cu=[[32,50],[58,50],[45,71]],lu=6.5,uu=[[34,28],[46,28],[58,28]],du=[69,78,87],fu=[10,50],pu={x:80.5,y:64,meia:6},mu=([e,t])=>[92-e,t],hu=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],gu=[...hu,...hu.map(e=>({...e,de:mu(e.de),ate:mu(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[tu.x,tu.y],ate:[tu.x,170],raio:.5},{de:[tu.x,tu.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],_u={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},vu={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},yu=2,bu=13e-5,xu=.27,Su=.45,Cu=.3,wu=.15,Tu=.14,Eu=.025,ed=900,td=.18,nd=9e3,rd=12e3,id=800,ad=700,od=5,sd=2500,cd=()=>({angulo:au,giro:0,apertada:!1}),ld=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:_u[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:cd(),direita:cd()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),ud=e=>e.restam<=0,dd=e=>{let t=_u[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},fd=e=>e.puxada===null?0:Math.min(1,e.puxada/ed);function pd(e,t){let{angulo:n}=e.palhetas[t],r=26.8,i=[r,iu.y],a=[r+iu.comprimento*Math.cos(n),iu.y+iu.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:i,ponta:a}:{eixo:mu(i),ponta:mu(a)}}function md(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||ud(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}var hd=(e,t)=>{e.bolas.push({...nu,vx:0,vy:-t,quieta:0,noCatavento:!1})};function gd(e){return!e.pronta||e.puxada===null||ud(e)?!1:(hd(e,td+.04500000000000001*fd(e)),e.pronta=!1,e.puxada=null,e.salva=nd,!0)}var _d=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function vd(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function yd(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=El+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function bd(e,t,n){if(t.y<eu.y){let e=eu.x-t.x,n=eu.y-t.y,r=Math.hypot(e,n),i=r-(eu.raio-El);i>0&&vd(t,e/r,n/r,i,Su);return}if(t.x>94.6&&vd(t,-1,0,t.x-94.6,Su),t.x>=5.4)return;let r=vd(t,1,0,5.4-t.x,Su),i=du.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<Eu||(_d(e,vu.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function xd(e,t){for(let n of gu){let r=yd(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=vd(t,r.nx,r.ny,r.fundo,Su);!n.elastico||i<Eu||(t.vx+=r.nx*Tu,t.vy+=r.ny*Tu,e.elasticos[t.x<ru?`esquerda`:`direita`]=180,_d(e,vu.elastico))}for(let[n,[r,i]]of cu.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;vd(t,s,c,o,0),t.vx+=s*wu,t.vy+=c*wu,e.palhacos[n]=180,_d(e,vu.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=pd(e,n),a=yd(t,r,i,iu.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);vd(t,a.nx,a.ny,a.fundo,Cu,-o*(a.y-r[1]),o*(a.x-r[0]))}}function Sd(e,t,n){for(let[r,[i,a]]of uu.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,_d(e,vu.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<od&&(e.vezes+=1,n.push(`vezes`)),e.vezes===od&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-fu[0])<7&&Math.abs(t.y-fu[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-pu.x)<pu.meia&&t.y>pu.y+1&&t.y<pu.y+9)||e.naCartola>0?!1:(e.naCartola=id,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=ad,e.salva=rd,_d(e,vu.festa),n.push(`festa`)):(_d(e,vu.cartola),n.push(`cartola`)),!0)}function Cd(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!ud(e)?ou:au,r=Math.min(su*yu,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/yu}}function wd(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.x-t.x,a=n.y-t.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=El-o/2;n.x+=s*l,n.y+=c*l,t.x-=s*l,t.y-=c*l;let u=(n.vx-t.vx)*s+(n.vy-t.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,t.vx+=u*s,t.vy+=u*c)}}}function Td(e,t,n){t.vy+=bu*yu;let r=Math.hypot(t.vx,t.vy);r>xu&&(t.vx*=xu/r,t.vy*=xu/r),t.x+=t.vx*yu,t.y+=t.vy*yu;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+yu:0,t.quieta<sd||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function Ed(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,ad),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!ud(e),t.push(`perdeu`))}function ef(e,t,n){if(e.puxada!==null&&(e.puxada+=yu),Cd(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-yu)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-yu),e.elasticos.direita=Math.max(0,e.elasticos.direita-yu),e.pronta||(e.salva=Math.max(0,e.salva-yu)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*yu,e.embalo*=1-.0022*yu,Math.floor(e.catavento/Math.PI)!==t&&_d(e,vu.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-yu),e.naCartola===0&&e.bolas.push({x:pu.x-1,y:pu.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=yu,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=ad,hd(e,td+.04500000000000001*t())));for(let n of e.bolas)Td(e,n,t);wd(e.bolas);for(let t of e.bolas)xd(e,t),bd(e,t,n),t.x>tu.x&&t.y>nu.y&&t.vy>0&&(t.y=nu.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!Sd(e,t,n)),Ed(e,n)}function tf(e,t,n){let r=[];for(e.sobra+=t*_u[e.ritmo].pressa;e.sobra>=yu&&!ud(e);)e.sobra-=yu,ef(e,n,r);return r}var nf=`#231a33`,rf=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],af=(e,t)=>w`
  <g fill=${rf[e%rf.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?w`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${nf} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:w`${[-17,17].map(e=>w`<circle cx=${e} cy="-8" r="7" fill=${nf}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,of=w`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>w`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,sf=w`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${nf}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${nf}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,cf=e=>w`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?sf:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,lf=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,uf=w`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>w`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return w`<circle cx=${eu.x+47.7*Math.cos(t)} cy=${eu.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${lf} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,df=e=>w`<circle r="50" fill=${e}></circle>`,ff=w`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,pf=e=>w`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${e}></path>`,mf=(e,t)=>Array.from({length:e},(n,r)=>w`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),hf=[{nome:`jabuticaba`,forma:w`${df(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${ff}`},{nome:`acerola`,forma:w`${df(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${ff}`},{nome:`limão`,forma:w`${df(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${mf(8,w`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:w`${df(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${mf(7,w`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:w`${df(`#f5821f`)}
      ${mf(9,w`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${mf(5,w`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${pf(`#3f8a34`)}${ff}`},{nome:`goiaba`,forma:w`${df(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${mf(9,w`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${mf(4,w`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:w`${df(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${mf(8,w`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${mf(11,w`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${mf(6,w`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:w`${df(`#6b4326`)}
      ${mf(16,w`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:w`${df(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${ff}`},{nome:`melancia`,forma:w`${df(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${mf(10,w`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${mf(5,w`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],gf=e=>C`<svg viewBox="-50 -50 100 100" aria-hidden="true">${hf[e]?.forma}</svg>`,_f=[0,90,180,270],vf=(e,t,n)=>w`<rect x="-48" y="-48" width="96" height="96" rx="15" fill=${t}></rect>
    <rect x="-48" y="-48" width="96" height="88" rx="15" fill=${e}></rect>
    <g transform="translate(0 -4)">${n}</g>
    <path d="M-34 -39 H14" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.55"></path>`,yf=[vf(`#2f7de1`,`#1c549f`,w`${_f.map(e=>w`<g transform=${`rotate(${e})`}>
        <path d="M-36 -36 H-6 A30 30 0 0 1 -36 -6 Z" fill="#fff"></path>
        <path d="M-36 -36 H-22 A14 14 0 0 1 -36 -22 Z" fill="#ffd83d"></path></g>`)}<circle r="7" fill="#fff"></circle>`),vf(`#ffc62b`,`#c98a00`,w`<path d="M0 -36 L36 0 L0 36 L-36 0 Z" fill="#fff"></path>
      <path d="M0 -20 L20 0 L0 20 L-20 0 Z" fill="#f2672e"></path>`),vf(`#ff6554`,`#bf3426`,w`${_f.map(e=>w`<path d="M0 -4 C-20 -14 -16 -36 0 -36 C16 -36 20 -14 0 -4 Z" fill="#fff"
          transform=${`rotate(${e})`}></path>`)}<circle r="9" fill="#ffd83d"></circle>`),vf(`#35b36a`,`#1d7a43`,w`${_f.map(e=>w`<path d="M-4 -4 C-28 -6 -36 -20 -34 -34 C-20 -36 -6 -28 -4 -4 Z" fill="#e4ffd9"
          transform=${`rotate(${e})`}></path>`)}`),vf(`#8a55dd`,`#5b2fa3`,w`<circle r="29" fill="none" stroke="#fff" stroke-width="9"></circle>
      <circle r="11" fill="#7fe3f5"></circle>`),vf(`#25bcc4`,`#127d84`,w`<path d="M0 -38 L9 -9 L38 0 L9 9 L0 38 L-9 9 L-38 0 L-9 -9 Z" fill="#fff"></path>
      <circle r="6" fill="#ff6554"></circle>`)],bf=`#231a33`,xf=w`${[-1,1].map(e=>w`<g transform=${`scale(${e} 1)`}>
    <path d="M-20 -26 C-48 -40 -54 -8 -44 10 C-38 22 -24 18 -20 6 Z" fill="#6f8fd0"></path>
    <path d="M-24 -18 C-42 -26 -45 -6 -38 5 C-34 12 -26 9 -24 2 Z" fill="#ffb3cd"></path>
  </g>`)}
  <path d="M-27 -8 C-27 -40 27 -40 27 -8 C27 12 14 20 0 20 C-14 20 -27 12 -27 -8 Z" fill="#8fadea"></path>
  <path d="M0 8 C-1 26 -4 38 8 40 C16 41 19 35 17 30" fill="none" stroke="#8fadea" stroke-width="14"
    stroke-linecap="round"></path>
  <path d="M-6 22 H5 M-6 30 H5" stroke="#6f8fd0" stroke-width="2.4" stroke-linecap="round"></path>
  <path d="M-12 15 C-15 22 -20 25 -25 24 C-23 19 -21 16 -20 11 Z M12 15 C15 22 20 25 25 24 C23 19 21 16 20 11 Z"
    fill="#fff"></path>
  <circle cx="-12" cy="-7" r="5" fill=${bf}></circle><circle cx="12" cy="-7" r="5" fill=${bf}></circle>
  <circle cx="-10.3" cy="-8.8" r="1.8" fill="#fff"></circle><circle cx="13.7" cy="-8.8" r="1.8" fill="#fff"></circle>
  <circle cx="-19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <circle cx="19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <path d="M-7 -29 Q0 -40 7 -29" stroke="#6f8fd0" stroke-width="3.5" fill="none" stroke-linecap="round"></path>`,Sf=[[`#ef3e36`,`#a51f1a`],[`#ffd02e`,`#c58f00`],[`#3dbb6c`,`#1d7a43`],[`#4aa8f5`,`#1f64ac`],[`#ff8fc0`,`#c04a83`],[`#fff3dc`,`#cdb58a`]],Cf=e=>{let[t,n]=Sf[e%Sf.length];return w`<ellipse cy="0.8" rx="5" ry="4.4" fill=${n}></ellipse>
    <ellipse rx="4.8" ry="4" fill=${t}></ellipse>
    <ellipse cx="-1.6" cy="-1.5" rx="1.5" ry="0.9" fill="#fff" opacity="0.75"></ellipse>`},wf=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],Tf=(e,t,n,r)=>Array.from({length:28},(i,a)=>{let o=a/28*Math.PI*2;return[e+Math.cos(o)*n,t+Math.sin(o)*r]}),Ef=[{nome:`O passeio`,meta:2,saida:[50,124],buraco:[50,32],cerca:wf(32,14,68,136)},{nome:`O cotovelo`,meta:2,saida:[27,124],buraco:[76,34],cerca:[[11,136],[11,40],[33,18],[89,18],[89,50],[43,50],[43,136]]},{nome:`O canteiro`,meta:2,saida:[50,124],buraco:[50,30],cerca:wf(18,14,82,136),canteiros:[{x:50,y:76,r:15}]},{nome:`Os cogumelos`,meta:3,saida:[50,126],buraco:[50,28],cerca:wf(14,12,86,138),cogumelos:[[32,52],[68,52],[50,72],[28,88],[72,88]]},{nome:`O tanque de areia`,meta:3,saida:[68,124],buraco:[32,28],cerca:wf(16,12,84,138),areia:[{x:38,y:80,rx:21,ry:15},{x:66,y:40,rx:14,ry:12}]},{nome:`O ziguezague`,meta:3,saida:[28,124],buraco:[74,26],cerca:wf(12,12,88,138),blocos:[wf(12,92,60,97),wf(40,48,88,53)]}],ep=[{nome:`A poça`,meta:2,saida:[50,126],buraco:[50,28],cerca:wf(14,12,86,138),agua:[{x:50,y:78,rx:20,ry:17}]},{nome:`A ponte`,meta:2,saida:[32,126],buraco:[66,28],cerca:wf(14,12,86,138),agua:[{x:27,y:74,rx:13,ry:14,reta:!0},{x:73,y:74,rx:13,ry:14,reta:!0}]},{nome:`O caranguejo`,meta:2,saida:[50,126],buraco:[50,28],cerca:wf(26,12,74,138),moveis:[{tipo:`caranguejo`,de:[35,86],ate:[65,86],volta:3600},{tipo:`caranguejo`,de:[65,56],ate:[35,56],volta:2800}]},{nome:`A enseada`,meta:3,saida:[25,126],buraco:[76,122],cerca:[[12,138],[12,34],[32,14],[68,14],[88,34],[88,138],[62,138],[62,46],[38,46],[38,138]],areia:[{x:81,y:84,rx:7,ry:13}]},{nome:`O canal`,meta:3,saida:[28,126],buraco:[72,28],cerca:wf(12,12,88,138),agua:[{x:30,y:52,rx:18,ry:12,reta:!0},{x:70,y:98,rx:18,ry:12,reta:!0}],areia:[{x:50,y:75,rx:12,ry:7}]},{nome:`O farol`,meta:3,saida:[50,126],buraco:[50,26],cerca:Tf(50,75,40,64),canteiros:[{x:50,y:58,r:9}],agua:[{x:22,y:74,rx:9,ry:16},{x:78,y:74,rx:9,ry:16}],moveis:[{tipo:`caranguejo`,de:[38,90],ate:[62,90],volta:3e3}]}],tp=[{nome:`O catavento`,meta:2,saida:[50,126],buraco:[50,28],cerca:[[30,138],[30,104],[22,76],[30,48],[30,12],[70,12],[70,48],[78,76],[70,104],[70,138]],moveis:[{tipo:`catavento`,x:50,y:76,r:18,volta:5200}]},{nome:`A toca`,meta:2,saida:[28,124],buraco:[70,26],cerca:wf(12,12,88,138),blocos:[wf(12,73,88,78)],tocas:[{entra:[70,94],sai:[28,58],rumo:-52}],cogumelos:[[48,108]]},{nome:`A ladeira`,meta:2,saida:[50,128],buraco:[50,28],cerca:wf(24,12,76,140),ladeiras:[{x:50,y:78,rx:26,ry:22,reta:!0,fx:0,fy:46}]},{nome:`O atalho`,meta:3,saida:[26,126],buraco:[26,28],cerca:wf(12,12,88,138),blocos:[wf(12,94,64,99),wf(36,52,88,57)],tocas:[{entra:[78,127],sai:[76,32],rumo:168}],cogumelos:[[54,122]],areia:[{x:24,y:74,rx:10,ry:12}]},{nome:`As duas ladeiras`,meta:3,saida:[26,126],buraco:[74,28],cerca:wf(12,12,88,138),blocos:[wf(47,44,53,138)],ladeiras:[{x:29.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40},{x:70.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40}],cogumelos:[[50,28]]},{nome:`O carrossel`,meta:3,saida:[38,126],buraco:[50,74],cerca:Tf(50,75,42,66),canteiros:[{x:50,y:34,r:8},{x:26,y:60,r:6},{x:74,y:60,r:6}],moveis:[{tipo:`catavento`,x:50,y:104,r:15,volta:-4600}],areia:[{x:50,y:56,rx:11,ry:6}]}],np={jardim:{nome:`Jardim`,buracos:Ef},praia:{nome:`Praia`,buracos:ep},parque:{nome:`Parque`,buracos:tp}},rp=2.2,ip=3.7,ap=1.5,op=1.2,sp=4,cp=sp/1e3,lp=14,up=[14,.9],dp=[70,4],fp=85,pp={a:1.6,v:45,puxa:90},mp=.76,hp=1.2,gp=[55,150],_p=25e3,vp=e=>np[e.campo].buracos,yp=e=>vp(e)[e.qual],bp=e=>({x:e.saida[0],y:e.saida[1],vx:0,vy:0}),xp=e=>e.bola.vx!==0||e.bola.vy!==0,Sp=e=>e.qual===vp(e).length-1,Cp=e=>e.feito!==null&&Sp(e),wp=e=>e.tacadas.reduce((e,t)=>e+t,0),Tp=e=>np[e].buracos.reduce((e,t)=>e+t.meta,0);function Ep(e){return e.feito===null||Sp(e)?!1:(e.qual+=1,e.tacadas.push(0),e.feito=null,e.bola=bp(yp(e)),e.de=yp(e).saida,e.rola=0,!0)}var em=(e,t,n)=>{let[r,i]=[(t-e.x)/e.rx,(n-e.y)/e.ry];return e.reta?Math.abs(r)<=1&&Math.abs(i)<=1:r*r+i*i<=1},tm=new WeakMap;function nm(e){let t=tm.get(e);return t===void 0&&(t=[e.cerca,...e.blocos??[]].flatMap(e=>e.map((t,n)=>[t,e[(n+1)%e.length]])),tm.set(e,t)),t}function rm(e,t,[n,r],[i,a]){let[o,s]=[i-n,a-r],c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s)));return[n+o*c,r+s*c]}function im(e,t,n,r,i,a=0,o=0){let[s,c]=[e.x-t,e.y-n],l=Math.hypot(s,c);if(l>=r||l===0)return!1;let[u,d]=[s/l,c/l];e.x=t+u*r,e.y=n+d*r;let f=(e.vx-a)*u+(e.vy-o)*d;return f<0&&(e.vx-=(1+i)*f*u,e.vy-=(1+i)*f*d),!0}function am(e,t){let n=(t+(e.atraso??0))/e.volta*Math.PI*2,r=(1-Math.cos(n))/2,i=Math.sin(n)/2*(Math.PI*2e3/e.volta),[a,o]=[e.ate[0]-e.de[0],e.ate[1]-e.de[1]];return[e.de[0]+a*r,e.de[1]+o*r,a*i,o*i]}var om=(e,t)=>t/e.volta*Math.PI*2;function sm(e,t,n){if(t.tipo===`caranguejo`){let[r,i,a,o]=am(t,n);im(e,r,i,6.8,mp,a,o);return}if(Math.hypot(e.x-t.x,e.y-t.y)>t.r+2.2+1.2)return;let r=Math.PI*2e3/t.volta;for(let i of[0,1]){let a=om(t,n)+i*Math.PI/2,[o,s]=[Math.cos(a)*t.r,Math.sin(a)*t.r],[c,l]=rm(e.x,e.y,[t.x-o,t.y-s],[t.x+o,t.y+s]);im(e,c,l,3.4000000000000004,mp,-(l-t.y)*r,(c-t.x)*r)}}var cm=(e,t,n)=>e.ladeiras?.find(e=>em(e,t,n));function lm(e,t,n){for(let r of t.moveis??[])sm(e,r,n);if(e.vx===0&&e.vy===0)return null;let r=cm(t,e.x,e.y);r!==void 0&&(e.vx+=r.fx*cp,e.vy+=r.fy*cp);let[i,a]=[t.buraco[0]-e.x,t.buraco[1]-e.y],o=Math.hypot(i,a),s=Math.hypot(e.vx,e.vy);if(o<3.7&&s<fp)return`caiu`;o<3.7+pp.a&&s<pp.v&&(e.vx+=i/o*pp.puxa*cp,e.vy+=a/o*pp.puxa*cp);let[c,l]=t.areia?.some(t=>em(t,e.x,e.y))?dp:up,u=Math.hypot(e.vx,e.vy),d=Math.max(0,u-(c+l*u)*cp)/u;e.vx*=d,e.vy*=d,e.x+=e.vx*cp,e.y+=e.vy*cp;let f=null;for(let[n,r]of t.cogumelos??[]){if(!im(e,n,r,7.2,hp))continue;f=`cogumelo`;let t=Math.hypot(e.vx,e.vy);if(t===0)continue;let i=Math.min(gp[1],Math.max(gp[0],t))/t;e.vx*=i,e.vy*=i}for(let n=0;n<2;n+=1){for(let n of t.canteiros??[])im(e,n.x,n.y,rp+n.r,mp);for(let[n,r]of nm(t)){let[t,i]=rm(e.x,e.y,n,r);im(e,t,i,3.7,mp)}}if(t.agua?.some(t=>em(t,e.x,e.y)))return`agua`;for(let{entra:n,sai:r,rumo:i}of t.tocas??[]){if(Math.hypot(e.x-n[0],e.y-n[1])>4)continue;let t=i*Math.PI/180,a=Math.min(gp[1],Math.max(gp[0],Math.hypot(e.vx,e.vy)));return Object.assign(e,{x:r[0],y:r[1],vx:Math.cos(t)*a,vy:Math.sin(t)*a}),`toca`}return f}function um(e,t){let n=lp+161*Math.min(1,Math.max(0,t))**1.35;return[Math.cos(e)*n,Math.sin(e)*n]}function dm(e,t,n){return xp(e)||e.feito!==null?!1:(e.tacadas[e.qual]=(e.tacadas[e.qual]??0)+1,e.de=[e.bola.x,e.bola.y],[e.bola.vx,e.bola.vy]=um(t,n),e.rola=0,!0)}function fm(e,t,n,r){let i=yp(e),[a,o]=um(t,n),s={x:e.bola.x,y:e.bola.y,vx:a,vy:o},c={...i,moveis:[]},l=[],u=0;for(let e=0;u<r&&e<1500;e+=1){let[e,t]=[s.x,s.y];if(lm(s,c,0)!==null||s.vx===0&&s.vy===0)break;(u+=Math.hypot(s.x-e,s.y-t))>=(l.length+1)*5&&l.push([s.x,s.y])}return l}var pm=(e,t,n)=>{e.bola={x:t,y:n,vx:0,vy:0},e.rola=0};function mm(e,t){let n=e.tacadas[e.qual]??0;if(t===`caiu`)return pm(e,...yp(e).buraco),e.feito=`caiu`,[`caiu`];if(t===`agua`)e.tacadas[e.qual]=Math.min(10,n+1),pm(e,...e.de);else if(xp(e)&&e.rola<_p)return t===null?[]:[t];else pm(e,e.bola.x,e.bola.y);let r=[t===`agua`?`agua`:`parou`];return(e.tacadas[e.qual]??0)>=10&&(e.feito=`teto`,r.push(`teto`)),r}function hm(e,t){let n=[];for(e.sobra+=t;e.sobra>=sp;){if(e.sobra-=sp,e.tempo+=sp,e.feito!==null)continue;let t=xp(e),r=lm(e.bola,yp(e),e.tempo);(t||xp(e))&&(e.rola+=sp,n.push(...mm(e,r)))}return n}var gm=e=>e.feito===null&&(xp(e)||(yp(e).moveis??[]).length>0),_m=`#231a33`,vm={jardim:{fora:`#2f9150`,cerca:`#b5642a`,brilho:`#e79a55`,sombra:`#1f6b39`,grama:`#86dd5c`,listra:`#77d04f`},praia:{fora:`#ffd98a`,cerca:`#2273d1`,brilho:`#8ec5ff`,sombra:`#e0ae52`,grama:`#6fdc9a`,listra:`#5fd08c`},parque:{fora:`#6b46c4`,cerca:`#ff4f7b`,brilho:`#ffb0c4`,sombra:`#4a2c94`,grama:`#a5e34f`,listra:`#96d642`}},ym=e=>w`${[0,72,144,216,288].map(t=>w`<circle r="1.35" cy="-1.7" transform=${`rotate(${t})`} fill=${e}></circle>`)}<circle r="1.1" fill="#ffd83d"></circle>`,bm={jardim:[ym(`#ff7aa8`),ym(`#ffffff`),ym(`#c79bff`),w`<path d="M-2 1.5 Q-2.4 -1.5 -3 -2.5 M0 1.5 V-3.4 M2 1.5 Q2.4 -1.5 3 -2.5" stroke="#6fd07a"
      stroke-width="0.9" fill="none" stroke-linecap="round"></path>`],praia:[w`<path d="M0 -3.4 L1 -1 L3.5 -1 L1.5 0.6 L2.3 3.2 L0 1.7 L-2.3 3.2 L-1.5 0.6 L-3.5 -1 L-1 -1 Z" fill="#ff7d4d"
      stroke="#ff7d4d" stroke-width="0.8" stroke-linejoin="round"></path>`,w`<path d="M-3 0 A3 3 0 0 1 3 0 L0.8 2.6 H-0.8 Z" fill="#ff9ec0"></path>
      <path d="M0 2 V-2.4 M0 2 L-1.7 -1.6 M0 2 L1.7 -1.6" stroke="#fff" stroke-width="0.5"></path>`,w`<g fill="#e8b04e"><circle r="0.6"></circle><circle cx="2" cy="1" r="0.5"></circle>
      <circle cx="-1.6" cy="1.6" r="0.5"></circle></g>`,w`<circle r="2.8" fill="#fff"></circle><path d="M0 -2.8 A2.8 2.8 0 0 1 2.42 1.4 L0 0 Z" fill="#f5333f"></path>
      <path d="M0 0 L2.42 1.4 A2.8 2.8 0 0 1 -2.42 1.4 Z" fill="#ffd83d"></path>
      <path d="M0 0 L-2.42 1.4 A2.8 2.8 0 0 1 0 -2.8 Z" fill="#3fa9f5"></path>`],parque:[w`<path d="M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z" fill="#ffd83d"></path>`,w`<path d="M0 2.4 Q1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#ff5d8f"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,w`<path d="M0 2.4 Q-1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#3fc1f0"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,w`<g><rect x="-2" y="-1" width="1.6" height="1.6" fill="#7dffb0" transform="rotate(20)"></rect>
      <rect x="1" y="1" width="1.5" height="1.5" fill="#ffb347" transform="rotate(-24)"></rect></g>`]},xm=e=>`M${e.map(([e,t])=>`${e} ${t}`).join(`L`)}Z`;function Sm(e,t,n){let r=!1;return e.cerca.forEach(([i,a],o)=>{let[s,c]=e.cerca[(o+1)%e.cerca.length];a>n!=c>n&&t<(s-i)*(n-a)/(c-a)+i&&(r=!r)}),r}var Cm=(e,t,n)=>nm(e).every(([[e,r],[i,a]])=>{let[o,s]=[i-e,a-r],c=Math.max(0,Math.min(1,((t-e)*o+(n-r)*s)/(o*o+s*s)));return Math.hypot(t-e-o*c,n-r-s*c)>ap+4}),wm=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)};function Tm(e,t){let n=bm[t],r=[];for(let t=0;t<204;t+=1){let i=3+t%12*8.6+(wm(t+1)-.5)*5,a=4+Math.floor(t/12)*8.8+(wm(t+400)-.5)*5;if(wm(t+900)<.3||Sm(e,i,a)||!Cm(e,i,a))continue;let o=n[Math.floor(wm(t+77)*n.length)];r.push(w`<g transform=${`translate(${i.toFixed(1)} ${a.toFixed(1)}) rotate(${Math.round(wm(t+5)*50-25)})`}>${o}</g>`)}return r}var Em=(e,t,n=0)=>e.reta?w`<rect x=${e.x-e.rx-n} y=${e.y-e.ry-n} width=${(e.rx+n)*2}
        height=${(e.ry+n)*2} rx="2" fill=${t}></rect>`:w`<ellipse cx=${e.x} cy=${e.y} rx=${e.rx+n} ry=${e.ry+n} fill=${t}></ellipse>`;function eh(e,t,n){let r=[],i={...e,rx:e.rx-n,ry:e.ry-n};for(let n=e.y-e.ry;n<=e.y+e.ry;n+=t)for(let a=e.x-e.rx;a<=e.x+e.rx;a+=t){let e=a+(wm(a*7+n)-.5)*t,o=n+(wm(a+n*13)-.5)*t;em(i,e,o)&&r.push([e,o])}return r}var th=e=>w`${Em(e,`#e8b95c`,.8)}${Em(e,`#ffe2a0`)}
  ${eh(e,5,1.5).map(([e,t])=>w`<circle cx=${e.toFixed(1)} cy=${t.toFixed(1)} r="0.5" fill="#dba648"></circle>`)}`,nh=e=>w`${Em(e,`#eafaff`,1)}${Em(e,`#36b3f2`)}
  ${eh(e,8,3.5).map(([e,t])=>w`<path class="mg__onda" d=${`M${(e-2).toFixed(1)} ${t.toFixed(1)}q1 -1.3 2 0t2 0`}></path>`)}`;function rh(e){let t=Math.atan2(e.fy,e.fx)*180/Math.PI,n=[];for(let r=e.y-e.ry+7;r<=e.y+e.ry-4;r+=10)for(let i=e.x-e.rx+8;i<=e.x+e.rx-6;i+=9.5)n.push(w`<path class="mg__seta" transform=${`translate(${i} ${r}) rotate(${t})`} d="M-1.4 -2.4 L1.4 0 L-1.4 2.4"></path>`);return w`${Em(e,`#ffffff66`)}${n}`}function ih(e,t){if(e===`praia`)return w`<circle r=${t} fill="#f5333f"></circle><circle r=${t*.76} fill="#fff"></circle>
      <circle r=${t*.52} fill="#f5333f"></circle><circle r=${t*.3} fill="#ffe14d"></circle>
      <path d=${`M0 0 L${t*2.2} ${-t*.7} A${t*2.3} ${t*2.3} 0 0 1 ${t*2.2} ${t*.7} Z`} class="mg__facho"></path>`;if(e===`parque`)return w`${Array.from({length:8},(e,n)=>{let[r,i]=[n*Math.PI/4,(n+1)*Math.PI/4];return w`<path d=${`M0 0 L${Math.cos(r)*t} ${Math.sin(r)*t} A${t} ${t} 0 0 1 ${Math.cos(i)*t} ${Math.sin(i)*t} Z`}
        fill=${n%2==0?`#ff5d8f`:`#fff`}></path>`})}<circle r=${t*.24} fill="#ffd83d"></circle>`;let n=t>10?9:5;return w`<circle r=${t} fill="#b5642a"></circle><circle r=${t-1.4} fill="#2f9150"></circle>
    ${Array.from({length:n},(e,r)=>{let i=r/n*Math.PI*2,a=[`#ff7aa8`,`#ffffff`,`#ffb347`][r%3];return w`<g transform=${`translate(${Math.cos(i)*t*.62} ${Math.sin(i)*t*.62})`}>${ym(a)}</g>`})}<g transform="scale(1.3)">${ym(`#c79bff`)}</g>`}var ah=w`<circle r="6" fill="#a5642f"></circle><circle r="4.6" fill="#7c451c"></circle>
  <circle r="3.8" fill="#2a1408"></circle>`,oh=w`<circle r="6" fill="#a5642f"></circle>
  <circle r="4.3" fill="#7a5a86"></circle><ellipse cy="1.7" rx="2.3" ry="1.7" fill="#f7d9e6"></ellipse>
  <circle cx="-1.6" cy="-0.9" r="0.75" fill=${_m}></circle><circle cx="1.6" cy="-0.9" r="0.75" fill=${_m}></circle>
  <ellipse cy="0.9" rx="1" ry="0.75" fill="#ff6f9c"></ellipse>`,sh=w`<circle cy="0.8" r="5" fill="#8f1420"></circle><circle r="5" fill="#f5333f"></circle>
  <g fill="#fff"><circle r="1.5"></circle><circle cx="-2.8" cy="-1.6" r="0.95"></circle><circle cx="2.6" cy="-2.2" r="0.85"></circle>
  <circle cx="2.7" cy="1.9" r="1"></circle><circle cx="-1.9" cy="2.7" r="0.85"></circle></g>`,ch=w`<g stroke="#d5381f" stroke-width="0.9" stroke-linecap="round">
    <path d="M-3 1.6 L-5.4 3 M-3.2 0.4 L-5.8 0.8 M3 1.6 L5.4 3 M3.2 0.4 L5.8 0.8"></path></g>
  <circle cx="-4" cy="-3" r="1.7" fill="#ff6a3d"></circle><circle cx="4" cy="-3" r="1.7" fill="#ff6a3d"></circle>
  <path d="M-4 -3 L-4.6 -5 M4 -3 L4.6 -5" stroke="#ffd9a0" stroke-width="0.8"></path>
  <ellipse cy="0.6" rx="4.3" ry="3.4" fill="#ff6a3d"></ellipse>
  <circle cx="-1.5" cy="-1.5" r="1.25" fill="#fff"></circle><circle cx="1.5" cy="-1.5" r="1.25" fill="#fff"></circle>
  <circle cx="-1.4" cy="-1.7" r="0.6" fill=${_m}></circle><circle cx="1.6" cy="-1.7" r="0.6" fill=${_m}></circle>
  <path d="M-1.4 1.4 Q0 2.6 1.4 1.4" stroke="#8f1420" stroke-width="0.6" fill="none" stroke-linecap="round"></path>`,lh=e=>w`${[`#ff4f7b`,`#ffd83d`,`#3fa9f5`,`#ff9f1c`].map((t,n)=>w`<g transform=${`rotate(${n*90})`}><path d=${`M0 0 L${e*.45} 5 L${e} ${op} Z`} fill=${t} opacity="0.45"></path>
      <line x2=${e} stroke=${t} stroke-width=${op*2} stroke-linecap="round"></line></g>`)}<circle r="2.6" fill="#fff"></circle><circle r="1.2" fill="#ff4f7b"></circle>`;function uh(e,t){let n=vm[t],r=xm(e.cerca),i=`mg-listras-${t}`;return w`
    <defs>
      <pattern id=${i} width="100" height="16" patternUnits="userSpaceOnUse">
        <rect width="100" height="16" fill=${n.grama}></rect><rect width="100" height="8" fill=${n.listra}></rect>
      </pattern>
      <clipPath id="mg-gramado"><path d=${r}></path></clipPath>
    </defs>
    <rect width=${100} height=${150} fill=${n.fora}></rect>
    ${Tm(e,t)}
    <path d=${r} transform="translate(0 2.4)" fill=${n.sombra} stroke=${n.sombra} stroke-width=${ap*2}
      stroke-linejoin="round"></path>
    <path d=${r} fill=${`url(#${i})`}></path>
    <g clip-path="url(#mg-gramado)">
      ${(e.ladeiras??[]).map(rh)}${(e.areia??[]).map(th)}${(e.agua??[]).map(nh)}
    </g>
    <circle cx=${e.saida[0]} cy=${e.saida[1]} r="4.4" fill="#fff" opacity="0.45"></circle>
    ${(e.tocas??[]).map(({entra:e,sai:t})=>w`<g transform=${`translate(${e[0]} ${e[1]})`}>${ah}</g>
        <g transform=${`translate(${t[0]} ${t[1]})`}>${oh}</g>`)}
    ${(e.blocos??[]).map(e=>{let t=xm(e);return w`<path d=${t} transform="translate(0 2)" fill="#00000033" stroke="#00000033" stroke-width=${ap*2}
          stroke-linejoin="round"></path>
        <path d=${t} fill=${n.brilho} stroke=${n.cerca} stroke-width=${ap*2} stroke-linejoin="round"></path>`})}
    ${(e.canteiros??[]).map(e=>w`<circle cx=${e.x} cy=${e.y+2} r=${e.r} fill="#00000033"></circle>
        <g transform=${`translate(${e.x} ${e.y})`}>${ih(t,e.r)}</g>`)}
    <path d=${r} fill="none" stroke=${n.cerca} stroke-width=${ap*2} stroke-linejoin="round"></path>
    <path d=${r} fill="none" stroke=${n.brilho} stroke-width="0.9" stroke-linejoin="round" transform="translate(0 -0.5)"></path>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${ip+.7} fill="#ffffffaa"></circle>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${ip} fill="#1d1430"></circle>`}var dh=w`<path d="M0 0 V-17" stroke="#fff" stroke-width="1.1" stroke-linecap="round"></path>
  <path class="mg__pano" d="M0.4 -17 Q4 -18.6 6.5 -16.4 T12 -15.4 L11.4 -9.6 Q8.4 -9.2 6 -10.6 T0.4 -10.4 Z" fill="#f5333f"></path>`,fh=w`<ellipse cx="0.6" cy="1.3" rx="2.3" ry="1.9" fill="#00000040"></ellipse>
  <circle r="2.2" fill="#fff"></circle><circle r="2" fill="none" stroke="#b9c6e6" stroke-width="0.4"></circle>
  <g fill="#c5d0ea"><circle cx="0.5" cy="0.6" r="0.28"></circle><circle cx="-0.6" cy="0.9" r="0.28"></circle>
  <circle cx="1.1" cy="-0.4" r="0.28"></circle><circle cx="-0.2" cy="-0.3" r="0.28"></circle></g>
  <circle cx="-0.8" cy="-0.9" r="0.55" fill="#fff"></circle>`,ph=e=>{let t=-5-e*13;return w`<rect x=${t-2.6} y="-5" width="3" height="10" rx="1.2" fill="#2d3a66"></rect>
    <rect x=${t-.6} y="-5" width="1" height="10" rx="0.5" fill="#dfe8ff"></rect>
    <path d=${`M${t-1.6} -4 L${t-9} -19`} stroke="#ff9f1c" stroke-width="1.7" stroke-linecap="round"></path>`},mh=[{nome:`copas`,forma:w`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:w`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:w`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:w`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],hh=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],gh={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},_h=e=>{let t=hh[e%13]??``;return`${gh[t]??t} de ${mh[Math.floor(e/13)]?.nome}`},vh=e=>C`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${mh[e]?.forma}</svg>`;function k(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function A(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function j(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var M=e=>k(e)??{};function yh(e,t,n){let r=M(e),i=r[t];return i!==void 0&&i<=n?!1:(A(e,{...r,[t]:n}),!0)}function bh(e,t,n){let r=M(e);return n<=(r[t]??0)?!1:(A(e,{...r,[t]:n}),!0)}var N=(e,t)=>Math.floor(t()*e);function xh(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=N(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var P=(e,t,n)=>`${e} ${e===1?t:n}`,Sh={calma:[`Calma`,44,.4],normal:[`Normal`,56,.7],ligeira:[`Ligeira`,68,1]},Ch=10,wh=5,Th=4,Eh=Th/1e3,eg=.6,tg=4e3,ng=330,rg=96,ig=.45,ag=280,og=84,sg=112,cg=110,lg=90,ug=4.5,dg=2.5,fg=3.4,pg=8.5,mg=1500,hg=50,gg=70,_g={chamine:{largura:8,altura:9},antena:{largura:2.4,altura:14},pombo:{largura:6,altura:5.5}},vg=(e,t=e.x)=>Sh[e.ritmo][1]*(1+eg*(1-Math.exp(-t/tg))),yg=e=>e.vidas<=0,bg=e=>Math.floor(e.x/Ch),xg=e=>bg(e)+(e.peixes+e.dourados*4)*wh,Sg=(e,t,n)=>e+(t-e)*n();function Cg(e,t){let n=e.telhados.at(-1),r=vg(e,n.fim),i=Sh[e.ritmo][2]*(1-Math.exp(-n.fim/tg)),a=r*Sg(.2,.32+.2*i,t),o=n.fim+a,s=Math.min(106,Math.max(74,n.y+Sg(-13,15,t))),c=N(2+Math.round(i*2),t),l=[],u=o+r*Sg(.75,1.1,t);for(let e=0;e<c;e+=1){let e=t(),n=e<.28?`pombo`:e<.28+.3*i?`antena`:`chamine`;l.push({tipo:n,x:u,usada:!1}),u+=r*Sg(1.05,1.5,t)}let d=Math.max(o+r*1.3,u-r*Sg(.3,.6,t));e.feitos+=1,e.telhados.push({numero:e.feitos,x:o,fim:d,y:s,coisas:l});let f=(t,n,r=!1)=>{e.noCeu.push({numero:e.feitos*100+e.noCeu.length,x:t,y:n,dourado:r})},p=Math.max(9.5,r*.14),m=(e,t,n,r)=>{for(let i=0;i<r;i+=1){let a=i-(r-1)/2;f(e+a*p,t-n+a*a*(22/(r*r))*2)}};t()<.65&&m((n.fim+o)/2,Math.min(n.y,s),21,5);for(let e of l){let n=_g[e.tipo].altura;e.tipo===`pombo`?t()<.6&&f(e.x+r*.3,s-38,!0):t()<.6&&m(e.x,s,n+13,3)}if(l.length===0){let e=3+N(3,t);for(let t=0;t<e;t+=1)f(o+r*.4+t*p,s-5);t()<.3&&f(o+r*.75,s-44,!0)}}function wg(e,t){for(;e.telhados.at(-1).fim<e.x+220;)Cg(e,t);for(;e.telhados[0].fim<e.x-110;)e.telhados.shift();(e.noCeu[0]?.x??e.x)<e.x-110&&(e.noCeu=e.noCeu.filter(t=>t.x>e.x-26))}function Tg(e){e.segura=null}function Eg(e,t){e.vy=-t,e.chao=!1,e.noAr=lg,e.pedido=0}function e_(e){let t=e.telhados.find(t=>e.x+dg>t.x&&e.x-dg<t.fim);if(t===void 0)return null;let n=t.coisas.find(t=>t.tipo===`chamine`&&Math.abs(t.x-e.x)<_g.chamine.largura/2+dg-1),r=t.y-_g.chamine.altura;return n!==void 0&&e.y<=r+2.5?r:t.y}function t_(e,t){return--e.vidas,e.susto=mg,t===`queda`&&!yg(e)&&(e.balao=!0,e.vy=-95,e.gira=null),yg(e)?[t,`fim`]:[t]}function n_(e){let t=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);e.vy=e.vy>0||e.y<=51&&function(e){let t=vg(e),n=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);return n!==void 0&&e.x+t*((n.y-e.y)/gg+.35)<n.fim}(e)?gg:e.y>hg?-95:0,e.y+=e.vy*Eh,t===void 0||e.vy<=0||e.y<t.y||(e.y=t.y,e.vy=0,e.balao=!1,e.chao=!0,e.cambalhota=!0,e.susto=mg)}function r_(e){let t=[];if(e.pedido>0){if(e.pedido-=Th,e.chao||e.noAr<lg)Eg(e,rg),e.cambalhota=!0,t.push(`pulo`);else if(e.cambalhota&&e.pedido>=106){let n=e_(e);(n===null||e.vy<0||n-e.y>7)&&(Eg(e,og),e.cambalhota=!1,e.gira=0,t.push(`cambalhota`))}}let n=e.segura!==null&&e.segura<ag&&e.vy<0,r=e.y;e.vy+=ng*(n?ig:1)*Eh,e.y+=e.vy*Eh;let i=e_(e);return i!==null&&e.vy>=0&&e.y>=i&&r<=i+ug?(e.y=i,e.vy=0,e.chao=!0,e.noAr=0,e.gira=null,t):(e.chao=!1,e.noAr+=Th,e.y>(i??130)+ug&&t.push(...t_(e,`queda`)),t)}function i_(e){let t=[];for(let n of e.telhados){if(n.x>e.x+110)break;for(let r of n.coisas){let{largura:i,altura:a}=_g[r.tipo];if(r.usada||Math.abs(r.x-e.x)>i/2+fg)continue;let o=n.y-a;if(!(e.y<=o+.01||e.y-pg>n.y)){if(r.tipo===`pombo`){if(r.usada=!0,e.vy<=0)continue;Eg(e,sg),e.cambalhota=!0,t.push(`pombo`)}else e.susto<=0&&e.y>o+2.5&&(r.usada=!0,t.push(...t_(e,`susto`)))}}}return t}function a_(e){let t=[],n=e.noCeu.filter(t=>Math.abs(t.x-e.x)<6.8&&t.y>e.y-pg-4&&t.y<e.y+3);if(n.length===0)return t;e.noCeu=e.noCeu.filter(e=>!n.includes(e));for(let r of n)e.peixes+=1,r.dourado&&(e.dourados+=1),t.push(r.dourado?`dourado`:`peixe`),e.peixes%50==0&&e.vidas<7&&(e.vidas+=1,t.push(`vida`));return t}function o_(e,t,n){let r=[];for(e.sobra+=t;e.sobra>=Th&&!yg(e);)e.sobra-=Th,e.x+=vg(e)*Eh,e.segura!==null&&(e.segura+=Th),e.gira!==null&&(e.gira+=Th),e.susto>0&&(e.susto-=Th),e.balao?n_(e):(r.push(...r_(e)),!e.balao&&!yg(e)&&r.push(...i_(e))),yg(e)||r.push(...a_(e)),wg(e,n);return r}var s_=`#231a33`,c_=w`<g fill="#fff">${[[9,18,.7],[24,34,.5],[38,12,.6],[52,26,.8],[66,9,.5],[74,38,.6],[97,44,.7],[104,14,.5],[14,52,.5],[46,48,.5]].map(([e,t,n])=>w`<circle cx=${e} cy=${t} r=${n}></circle>`)}</g>`,l_=(e,t,n,r)=>w`<path transform=${`translate(${e} ${t}) scale(${n})`} fill=${r}
    d="M-12 4 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>`,u_=[{cores:[`#ff6f61`,`#ffa45e`,`#ffe3a1`],astro:w`<circle cx="80" cy="50" r="15" fill="#ffd34d" opacity="0.4"></circle><circle cx="80" cy="50" r="11" fill="#fff0a8"></circle>
      ${l_(28,32,1,`#ffd0b0`)}${l_(92,26,.7,`#ffc09c`)}`},{cores:[`#4d389f`,`#c4569f`,`#ffac84`],astro:w`${l_(30,40,1.1,`#e08bbd`)}${l_(86,30,.8,`#a85fb8`)}<g opacity="0.6">${c_}</g>`},{cores:[`#10174a`,`#2a3288`,`#6553b0`],astro:w`${c_}<circle cx="82" cy="28" r="10" fill="#fff6d0"></circle><circle cx="79" cy="25" r="2" fill="#e9dcae"></circle>
      <circle cx="85" cy="31" r="1.5" fill="#e9dcae"></circle>${l_(30,40,1,`#3f4aa3`)}`},{cores:[`#59a8f5`,`#a9d8ff`,`#fff0c9`],astro:w`${l_(26,30,1.1,`#ffffff`)}${l_(84,44,.9,`#ffffff`)}${l_(66,18,.6,`#eaf7ff`)}`}],d_=3200,f_=.35,p_=w`<defs>${u_.map(({cores:e},t)=>w`<linearGradient id=${`gt-ceu-${t}`} x2="0" y2="1">
    ${e.map((e,t)=>w`<stop offset=${t/2} stop-color=${e}></stop>`)}</linearGradient>`)}</defs>`,m_=u_.map(({astro:e},t)=>w`<rect width=${110} height=${130} fill=${`url(#gt-ceu-${t})`}></rect>${e}`),h_=180,g_=(e,t)=>{let n=h_/e.length;return`M0 130${e.map((e,r)=>{let[i,a]=[r*n,t-e];return r%3==1?`L${i} ${a}L${i+n/2} ${a-7}L${i+n} ${a}`:`L${i} ${a}H${i+n}`}).join(``)}V130Z`},__=g_([14,26,18,34,22,12,30,20,38,16,24,28],84),v_=g_([10,22,30,14,26,18,8,28,20],100),y_=(e,t)=>w`${[0,h_].map(n=>w`<path d=${e} transform=${`translate(${n} 0)`} fill=${t}></path>`)}`,b_=[{anda:.1,volta:h_,desenho:y_(__,`#2c1c5c38`)},{anda:.26,volta:h_,desenho:y_(v_,`#2c1c5c52`)}],x_=[{telha:`#e8463c`,funda:`#a92a2c`,parede:`#ffdca8`,sombra:`#eebf83`},{telha:`#3f7be0`,funda:`#2653a6`,parede:`#fff0d2`,sombra:`#ecd3a4`},{telha:`#26a56c`,funda:`#157348`,parede:`#ffd0dc`,sombra:`#efafc0`},{telha:`#8f57e3`,funda:`#6234ad`,parede:`#d3ecff`,sombra:`#aacfee`}],S_=(e,t,n)=>w`<g transform=${`translate(${e} ${t})`}><rect x="-4" y="-5" width="8" height="10" rx="1.4" fill="#fff"></rect>
    <rect x="-3" y="-4" width="6" height="8" rx="0.7" fill="#ffc93c"></rect><path d="M0 -4 V4 M-3 0 H3" stroke="#fff" stroke-width="0.9"></path>
    ${n?w`<rect x="-4.4" y="4.6" width="8.8" height="2.4" rx="0.8" fill="#b5642a"></rect><g fill="#ff5d8f">
            <circle cx="-2.6" cy="4" r="1.3"></circle><circle cx="0" cy="3.6" r="1.3"></circle><circle cx="2.6" cy="4" r="1.3"></circle></g>`:``}</g>`,C_=w`<rect x="-4" y="-9" width="8" height="10" fill="#c4523a"></rect>
  <path d="M-4 -5.6 H4 M-4 -2.4 H4 M-1 -5.6 V-2.4 M1.8 -8 V-5.6 M1.8 -2.4 V0" stroke="#f09a7c" stroke-width="0.6"></path>
  <rect x="-5" y="-9" width="10" height="2.4" rx="0.8" fill="#7d2b20"></rect>`,w_=w`<g stroke-linecap="round"><path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke=${s_} stroke-width="2.6"></path>
  <path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke="#eef1ff" stroke-width="1.3"></path></g>
  <circle cy="-13.2" r="1.5" fill="#ff3d4f"></circle>`,T_=e=>w`<path d="M-4.4 -3.4 L-7 -1.6 L-3.4 -1.2 Z" fill="#8ea6e8"></path>
  <ellipse cx="-0.6" cy="-2.6" rx="4" ry="2.5" fill="#fff"></ellipse><circle cx="2.6" cy="-4.7" r="1.8" fill="#fff"></circle>
  <path d="M4.1 -5 L6 -4.4 L4.1 -3.9 Z" fill="#ff9f1c"></path><circle cx="3" cy="-5" r="0.45" fill=${s_}></circle>
  <path d=${e?`M-2.6 -3.4 L-5 -9 L1.4 -4 Z`:`M-3.6 -3.4 Q-0.6 -5 1.2 -2.4 Q-1.4 -0.6 -3.6 -3.4 Z`} fill="#8ea6e8"></path>
  ${e?``:w`<path d="M-1 -0.4 V0.4 M0.8 -0.4 V0.4" stroke="#ff9f1c" stroke-width="0.7"></path>`}`;function E_(e){let t=x_[e.numero%x_.length],n=e.fim-e.x,r=Math.max(3,Math.round((n+2)/5)),i=(n+2)/r,a=Math.floor((n-4)/17),o=(n-a*17)/2+8.5;return w`<rect y=${e.y+3} width=${n} height=${130-e.y} fill=${t.parede}></rect>
    <rect y=${e.y+5} width=${n} height="4.5" fill=${t.sombra}></rect>
    ${Array.from({length:a},(t,n)=>[18,36].map((t,r)=>S_(o+n*17,e.y+t,(n+r+e.numero)%3==0)))}
    <rect x="-1" y=${e.y} width=${n+2} height="5" fill=${t.telha}></rect>
    ${Array.from({length:r},(n,r)=>w`<path d=${`M${-1+r*i} ${e.y+4.6} a${i/2} 2.8 0 0 0 ${i} 0 Z`} fill=${r%2==0?t.telha:t.funda}></path>`)}
    <rect x="-1.6" y=${e.y-.6} width=${n+3.2} height="2.2" rx="1.1" fill=${t.funda}></rect>
    ${e.coisas.filter(e=>e.tipo!==`pombo`).map(t=>w`<g transform=${`translate(${t.x-e.x} ${e.y})`}>${t.tipo===`antena`?w_:C_}</g>`)}`}var e1=T_(!1),t1=T_(!0),n1=(e,t,n)=>w`<path d="M-2.4 0 L-5 -2.2 V2.2 Z" fill=${n}></path><ellipse rx="3.6" ry="2" fill=${e}></ellipse>
    <path d="M-3.2 0.7 Q0 2.6 3.2 0.7 Q0 1.4 -3.2 0.7 Z" fill=${t}></path>
    <circle cx="2" cy="-0.5" r="0.7" fill="#fff"></circle><circle cx="2.15" cy="-0.5" r="0.38" fill=${s_}></circle>
    <path d="M0.4 -1.3 Q-0.3 0 0.4 1.3" stroke="#ffffffb0" stroke-width="0.45" fill="none"></path>`,r1=n1(`#1f9fe8`,`#c9f0ff`,`#1277bd`),i1=w`<g transform="scale(1.45)">${n1(`#ffd02e`,`#fff6c2`,`#f09a00`)}</g>`,a1=`#ff9a1f`,o1=`#d86a08`,s1=(e,t)=>(t?[[-4.6,-3,-8,-1.6],[-3.4,-3,-6.4,-.4],[3,-3,6.8,-1.8],[2,-3,5.4,-.4]]:[[-4.6,0],[-3.2,Math.PI],[2.8,Math.PI*.6],[1.6,Math.PI*1.6]].map(([t,n])=>{let r=e+n;return[t,-3,t+Math.cos(r)*2.6,-Math.max(0,Math.sin(r))*1.8]})).map(([e,t,n,r])=>`M${e} ${t}L${n?.toFixed(2)} ${r?.toFixed(2)}`).join(``),c1=`M-6 -5.4 Q-10.5 -5.5 -10 -10.5`,l1=w`<path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"
    fill=${a1}></path><path d="M3.3 -12 V-13.8 L4.8 -12.6 Z M9.2 -12 V-13.8 L7.8 -12.6 Z" fill="#ffd1dc"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7" fill=${a1}></ellipse>
  <path d="M5.6 -13 V-11.6 M7 -13 V-11.6" stroke=${o1} stroke-width="0.7" stroke-linecap="round"></path>
  <ellipse cx="7.4" cy="-7.8" rx="2.3" ry="1.6" fill="#fff1dc"></ellipse>
  <circle cx="5.4" cy="-9.8" r="0.8" fill=${s_}></circle><circle cx="8.8" cy="-9.8" r="0.8" fill=${s_}></circle>
  <circle cx="5.7" cy="-10.1" r="0.28" fill="#fff"></circle><circle cx="9.1" cy="-10.1" r="0.28" fill="#fff"></circle>
  <path d="M6.9 -8.8 H8.1 L7.5 -8 Z" fill="#e8476f"></path>`,u1=w`<g fill="#fff" stroke="#fff" stroke-width="1.8" stroke-linejoin="round">
  <path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7"></ellipse><ellipse cx="-1" cy="-5" rx="6" ry="3.2"></ellipse></g>`,d1=w`<ellipse cx="-1" cy="-5" rx="6" ry="3.2" fill=${a1}></ellipse>
  <path d="M-3.6 -7.8 V-5.4 M-1.4 -8.1 V-5.8 M0.8 -7.9 V-5.6" stroke=${o1} stroke-width="0.9" stroke-linecap="round"></path>`;function f1(e,t){let n=s1(e,t);return w`<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3.4"><path d=${c1}></path><path d=${n}></path></g>
    ${u1}
    <g fill="none" stroke-linecap="round"><path d=${c1} stroke=${o1} stroke-width="1.9"></path>
    <path d=${n} stroke="#e8820f" stroke-width="1.8"></path></g>${d1}${l1}`}var p1=w`<path d="M0 -9 Q2 -14 0 -18" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M-1.4 -16.6 H1.4 L0 -19 Z" fill="#b3201f"></path><ellipse cy="-26.5" rx="7.4" ry="8.6" fill="#f5333f"></ellipse>
  <ellipse cx="-2.8" cy="-29.4" rx="1.7" ry="2.7" fill="#fff" opacity="0.7" transform="rotate(20 -2.8 -29.4)"></ellipse>`,m1=`M0 2.6 C-4.4 -0.4 -3 -3.4 -1.1 -3.1 C-0.4 -3 0 -2.4 0 -2 C0 -2.4 0.4 -3 1.1 -3.1 C3 -3.4 4.4 -0.4 0 2.6 Z`,h1=`M0 -4 L0.9 -0.9 L4 0 L0.9 0.9 L0 4 L-0.9 0.9 L-4 0 L-0.9 -0.9 Z`,g1=(e,t,n)=>w`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>w`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,_1=g1(`#9a6240`,`#c98f66`,`#ff8f9c`),v1=w`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,y1=w`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,b1={toupeira:_1,dourada:g1(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:v1},x1=e=>C`<svg viewBox="-32 -32 64 64" aria-hidden="true">${b1[e]}</svg>`,S1=`#231a33`,F=(e,t,n,r,i=0)=>w`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,C1=(e,t,n,r)=>w`${[e-n,e+n].map(e=>w`<circle cx=${e} cy=${t} r=${r} fill=${S1}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,w1=(e,t,n,r,i)=>w`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,I=(e,t,n,r,i,a)=>w`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${w1(e+n/2,t+n/2,n*.7,i,a)}`,T1=w`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,E1=(e,t,n,r=0)=>w`<g fill="#ffd83d" stroke="#ffd83d">${F(e,t,n,T1,r)}</g>`,e0=w`${[0,60,120,180,240,300].map(e=>w`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,t0=w`<rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${S1}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>`,n0=w`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${I(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${I(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${I(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${I(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${I(48,39,20,`#ff6f61`,`#fff`,`9`)}${I(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${I(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${I(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${I(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  ${F(94,62,1,t0,26)}`,r0=w`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${F(97,16,.22,T1,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${F(97,16,.1,T1,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${C1(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,i0=(e,t,n,r,i=0)=>F(t,n,r/50,hf[e]?.forma??w``,i),a0=w`${i0(5,24,70,15,10)}${i0(4,93,63,22,12)}${i0(9,57,55,33,-10)}
  ${i0(2,94,27,12,20)}${i0(1,25,41,9)}${i0(0,76,84,8)}`,o0=w`<g transform="rotate(-7 60 50)">
    ${I(6,16,25,`#fff`,`#3d2c00`,`S`)}${I(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${I(62,16,25,`#fff`,`#3d2c00`,`L`)}${I(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${I(6,44,25,`#fff`,`#b98b00`,`R`)}${I(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${I(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${w1(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,s0=(e,t,n,r)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?w`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:w`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,c0=w`${s0(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${s0(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${s0(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,l0=w`${F(20,78,.7,pl)}${F(95,25,.75,fl(!0),6)}
  ${F(87,64,1.45,fl(!1))}${F(45,58,1.75,ml,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,u0=(e,t,n,r,i=0)=>F(t,n,r,Sl[e]?.forma??w``,i),d0=w`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${u0(4,34,56,.4,-8)}${u0(5,86,57,.4,8)}${u0(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>w`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,f0=(e,t,n,r)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,p0=w`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,m0=w`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>w`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,h0=w`${f0(28,56,-10,p0)}${f0(92,56,10,m0)}
  ${f0(60,44,0,F(0,0,.38,e0))}`,g0=w`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${C1(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${S1} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,_0=w`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${C1(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${S1}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${S1} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,v0=w`<path d="M-26 -8 L-25 -33 L-9 -24 H9 L25 -33 L26 -8 Z" fill="#7a5aa8"></path>
  <ellipse cy="1" rx="28" ry="27" fill="#9b7bd0"></ellipse>
  <path d="M-14 12 Q0 34 14 12 Q0 5 -14 12 Z" fill="#e9defb"></path>
  <circle cx="-11.5" cy="-6" r="12" fill="#fff"></circle><circle cx="11.5" cy="-6" r="12" fill="#fff"></circle>
  <circle cx="-11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>
  <circle cx="11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>${C1(0,-6,10,5.4)}
  <path d="M-4.5 1 H4.5 L0 10 Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="2" stroke-linejoin="round"></path>`,y0=w`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${S1} stroke-width="3.5" stroke-linecap="round"></path>`,b0=w`${F(90,62,.95,_0,7)}${F(40,58,1.12,g0,-5)}
  ${F(93,19,.62,y0,16)}`,x0=(e,t,n,r,i=`#fff`)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,S0=(e,t,n)=>w`${w1(-13,-20,14,t,n)}<g fill=${t}>${F(-13,-5,.28,mh[e]?.forma??w``)}</g>`,C0=w`${x0(34,56,-20,S0(3,S1,`J`))}
  ${x0(54,49,-5,S0(0,`#e02f3a`,`Q`))}
  ${x0(80,53,13,w`${w1(-12,-20,15,S1,`A`)}
      <g fill=${S1}>${F(-15,-15,.34,mh[1].forma)}</g>`)}`,w0=(e,t,n,r,i,a)=>w`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,T0=w`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,E0=w`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${w0(38,36,.8,`#3b3350`,`#1d172c`,w``)}${w0(79,60,1.05,`#fffaf0`,`#d9bf8f`,T0)}`,ev=w`${x0(30,54,-14,w`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${F(0,0,.24,T1)}</g>`,`#7447d6`)}${x0(90,54,14,F(0,0,.42,e0))}${x0(60,47,0,F(0,0,.42,e0))}
  ${E1(60,8,.1)}${E1(106,12,.08,20)}${E1(14,14,.08,-14)}`,tv=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,nv=w`<g fill="none" stroke-linecap="round">
    <path d=${tv} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${tv} stroke="#22a355" stroke-width="18"></path>
    <path d=${tv} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${S1}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${S1}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,rv=w`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${F(60,45,1.02,_1)}${F(60,80,1.05,y1)}`,iv=w`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:w`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,av=w`${F(97,26,.34,of,20)}
  ${E1(18,22,.13,-14)}${E1(108,60,.09,12)}
  ${F(54,37,.66,af(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`,ov=(e,t,n)=>F(t,n,.26,yf[e]??w``),sv=w`<rect x="8" y="8" width="84" height="84" rx="8" fill="#7a3115"></rect>
  <rect x="64" y="12" width="25" height="51" rx="4" fill="#ffe9d6"></rect>
  ${ov(0,24,24)}${ov(1,50,24)}${ov(3,24,50)}${ov(4,50,50)}
  ${ov(2,24,76)}${ov(0,50,76)}${ov(1,76,76)}
  <g transform="translate(97 37) rotate(14)">
    <rect x="-14" y="-24" width="30" height="55" rx="6" fill="#000" opacity="0.22"></rect>
    ${F(0,-13.5,.28,yf[5]??w``)}${F(0,13.5,.28,yf[5]??w``)}
  </g>`,cv=w`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.75">
    <path d="M6 58 q5 -5 10 0 t10 0"></path><path d="M84 88 q5 -5 10 0 t10 0"></path>
    <path d="M52 12 q5 -5 10 0 t10 0"></path>
  </g>
  ${F(31,24,.72,al(1,2),-14)}${F(98,34,.62,al(3,3),-78)}
  ${F(22,84,.95,sl)}${F(58,60,1.18,il,-14)}`,lv=(e,t,n,r,i)=>w`<g transform=${`translate(${e} ${t}) rotate(${n}) scale(0.78)`}>
    <rect x="-46" y="-24" width="102" height="48" rx="9" fill="#1b2a86" opacity="0.55"></rect>${yl([r,i])}
  </g>`,uv=w`${lv(28,54,78,5,3)}${lv(92,54,102,4,2)}${lv(60,48,90,6,6)}`,dv=(e,t,n,r=.21)=>F(t,n,r,ll[e]??w``),fv=w`${dv(0,18,14)}${dv(1,39,14)}${dv(1,81,14)}${dv(3,102,14)}
  ${dv(2,28.5,32)}${dv(4,91.5,32)}${dv(0,13,48,.12)}${dv(3,107,52,.12)}
  <path d="M60 31 V8" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 8"></path>
  ${F(60,68,.72,ul)}${dv(1,60,42,.2)}`,pv=w`<g transform="rotate(-6 56 50)">
    <rect x="17" y="13" width="78" height="78" rx="12" fill="#5e1259"></rect>
    <rect x="17" y="9" width="78" height="78" rx="12" fill="#fff"></rect>
    ${(xl.find(e=>e.nome===`um pato`)?.linhas??[]).flatMap((e,t)=>[...e].map((e,n)=>{let r=n+t>9,i=e===`.`?`#f1e3f3`:r?`#9c2a8f`:bl[e];return w`<rect x=${22+n*8.6} y=${14+t*8.6} width="7.8" height="7.8" rx="1.8" fill=${i}></rect>`}))}
  </g>
  ${F(98,60,.95,t0,24)}`,mv=w`<g transform="rotate(-5 60 50)">
    ${I(5,19,26,`#6470ad`,`#fff`,`P`)}${I(33,19,26,`#ffc62b`,`#3d2c00`,`A`)}
    ${I(61,19,26,`#1b8044`,`#fff`,`T`)}${I(89,19,26,`#1b8044`,`#fff`,`O`)}
    ${I(5,48,26,`#1b8044`,`#fff`,`G`)}${I(33,48,26,`#1b8044`,`#fff`,`A`)}
    ${I(61,48,26,`#1b8044`,`#fff`,`T`)}${I(89,48,26,`#1b8044`,`#fff`,`O`)}
  </g>
  ${E1(100,14,.18,14)}${E1(16,88,.12,-10)}`,hv=(e,t,n)=>w`<ellipse cx=${e} cy=${t} rx="16" ry="9.5" fill="#6b3410"></ellipse>
    ${n.map((n,r)=>{let[i,a]=[[-6,-1],[6,-2],[0,3],[-1,-5]][r%4];return F(e+i,t+a,1.05,Cf(n))})}`,gv={sudoku:n0,minas:r0,frutas:a0,cacapalavras:o0,tintas:c0,caixas:l0,feira:d0,kobijong:h0,bicharada:b0,paciencia:C0,damas:E0,memoria:ev,cobrinha:nv,toupeiras:rv,blocos:iv,fliperama:av,ladrilhos:sv,barquinhos:cv,domino:uv,bolhas:fv,escondido:pv,palpite:mv,mancala:w`${F(60,36,.86,xf)}
  <g transform="rotate(-4 60 76)">
    <rect x="4" y="56" width="112" height="42" rx="19" fill="#7a3f14"></rect>
    <rect x="4" y="52" width="112" height="42" rx="19" fill="#d98a42"></rect>
    ${hv(25,64,[0,1])}${hv(60,64,[2,3,4])}${hv(95,64,[5])}
    ${hv(25,83,[3,5,0,1])}${hv(60,83,[1])}${hv(95,83,[4,2,3])}
  </g>`,minigolfe:w`<path d="M2 72 Q30 50 62 56 T118 60 V84 Q60 104 2 86 Z" fill="#2a8a47"></path>
  <path d="M2 66 Q30 44 62 50 T118 54 V78 Q60 98 2 80 Z" fill="#8be05f"></path>
  <path d="M30 62 Q56 56 82 60 M22 76 Q56 68 96 74" stroke="#74cb4a" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <ellipse cx="82" cy="66" rx="13" ry="5.5" fill="#fff" opacity="0.7"></ellipse><ellipse cx="82" cy="66" rx="10.5" ry="4.2" fill="#1d1430"></ellipse>
  <path d="M82 66 V10" stroke="#fff" stroke-width="4" stroke-linecap="round"></path>
  <path d="M84 10 Q96 4 104 12 T118 14 L116 33 Q108 36 101 30 T84 32 Z" fill="#f5333f"></path>
  <path d="M41 74 L60 71" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0.1 7"></path>
  <ellipse cx="29" cy="84" rx="12" ry="4" fill="#1d5a30" opacity="0.5"></ellipse>
  <circle cx="28" cy="73" r="11.5" fill="#fff"></circle><g fill="#c5d0ea"><circle cx="31" cy="75" r="1.5"></circle><circle cx="26" cy="79" r="1.5"></circle>
  <circle cx="34" cy="70" r="1.5"></circle><circle cx="29" cy="69" r="1.5"></circle><circle cx="33" cy="80" r="1.5"></circle></g>
  ${F(14,48,2.1,sh)}`,telhado:w`<circle cx="94" cy="24" r="14" fill="#fff3b0"></circle>
  <path d="M2 100 V52 H12 V40 L22 32 L32 40 V58 H46 V46 H60 V62 H78 V50 L88 42 L98 50 V60 H120 V100 H2 Z" fill="#7a3a8a" opacity="0.45"></path>
  <svg x="2" y="70" width="54" height="30" viewBox="0 90 54 30">${E_({numero:0,x:0,fim:50,y:93,coisas:[]})}</svg>
  <svg x="70" y="62" width="50" height="38" viewBox="-2 82 50 38">${E_({numero:1,x:0,fim:60,y:85,coisas:[]})}</svg>
  ${F(54,56,2.5,f1(0,!0),-12)}${F(92,47,1.7,r1,-14)}${F(18,50,1.4,r1,12)}`},_v=e=>C`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${gv[e]}
  </svg>`,vv=C`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${T1}</g>
</svg>`,yv=(e,t)=>w`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,bv=C`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${E1(24,26,.2,-14)}${E1(74,14,.11,10)}
  ${F(113,30,.5,y0,18)}
  ${i0(9,34,78,26,-12)}
  ${F(117,88,.92,g0,8)}
  ${w`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${yv(59,49)}${yv(89,49)}${yv(74,64)}${yv(59,79)}${yv(89,79)}
  </g>`}
  ${i0(4,59,106,12,10)}
</svg>`,xv={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function Sv(e,t,n,r){let[i,a]=xv[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var Cv={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},wv=e=>Cv[e.toLowerCase()]??null,Tv=24;function Ev(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<Tv||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}async function ey(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var ty=800,ny=1e3/60,ry={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,iy))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,iy),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/ty*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/ny,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function iy(){ry.medir()}function ay(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}function oy(e={}){if(document.documentElement.classList.contains(`kk-a11y-movimento`)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:ay()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return ry.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var sy=600,cy=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function L(){oy()}var ly=e=>{oy({origem:e,quantidade:14,duracao:120,velocidade:.6})};function uy(...e){for(let t of e)t!==null&&(ly(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),sy))}function dy(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),sy)}}var fy=class extends ha{constructor(e){if(super(e),this.it=T,e.type!==pa.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===T||e==null)return this._t=void 0,this.it=e;if(e===Si)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};fy.directiveName=`unsafeHTML`,fy.resultType=1;var py=ma(fy),my=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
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
`}),hy={anotar:`pencil`,apagar:`eraser`,apagarLetra:`backspace`,bandeira:`flag`,desfazer:`arrow-back-up`,dica:`bulb`,enviar:`send`,embaralhar:`arrows-shuffle`,passar:`player-skip-forward`,pausar:`player-pause`,continuar:`player-play`,recomecar:`refresh`,sacudir:`arrows-horizontal`,subir:`stack-push`,trocar:`switch-horizontal`,voltar:`chevron-left`,xis:`x`};function gy(e){let t=hy[e],n=Object.entries(my).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?T:C`<span class="jg__icone" aria-hidden="true">${py(n)}</span>`}var _y=(e,t)=>C`<a class="jg__voltar" href=${e}>${gy(`voltar`)}${t}</a>`;function R(e,t,n=T,r=T){return C`<header class="jg__topo">
    ${_y(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function z(e){return C`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${_y(`#/home`,`Jogos`)} ${_v(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?C`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${gy(`continuar`)}${e.continuar.texto}</a
        >`:T}
    ${e.antes??T}
    <h2 class="jg__largura">${e.titulo??`Jogo novo`}</h2>
    <div class="jg__escolhas jg__largura">
      ${e.escolhas.map(e=>C`<button type="button" class="jg__botao" data-nivel=${e.id} @click=${e.escolher}>
            <strong>${e.nome}</strong>
            <small>${e.detalhe}</small>
            ${e.recorde===void 0?T:C`<small>${e.recorde}</small>`}
          </button>`)}
    </div>
    ${e.extra??T}
  </main>`}var vy=(e,t,n,r)=>C`<label
    ><input
      type="checkbox"
      name=${e}
      .checked=${n}
      @change=${e=>r(e.target.checked)}
    />
    ${t}</label
  >`;function B(e,t,n,r={}){return C`<button
    type="button"
    class="jg__botao"
    data-acao=${e}
    ?disabled=${r.desligado??!1}
    aria-pressed=${r.ligado??T}
    @click=${n}
  >
    ${gy(r.icone??e)}${t}
  </button>`}function V(e,t,n,r){return C`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
  </section>`}var yy=`jogos_barquinhos_partida`,by=`jogos_barquinhos_tempos`,xy=()=>k(yy),Sy=e=>A(yy,e),Cy=4,wy={facil:{barcos:8,minimo:5,maximo:8},medio:{barcos:10,minimo:10,maximo:14},dificil:{barcos:13,minimo:16,maximo:40}},Ty=e=>e.onde[0]===Cy,Ey=(e,t)=>e.deitado?e.trilho*6+t:t*6+e.trilho;function e2(e,t,n){n.fill(0);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<i.tamanho;e+=1)n[Ey(i,t[r]+e)]=1}}function t2(e,t,n){let r=t,i=t;for(;r>0&&n[Ey(e,r-1)]===0;)--r;for(;i+e.tamanho<6&&n[Ey(e,i+e.tamanho)]===0;)i+=1;return[r,i]}function n2(e,t){let n=new Uint8Array(36);return e2(e.barcos,e.onde,n),t2(e.barcos[t],e.onde[t],n)}var r2=e=>{let t=0;for(let n=0;n<e.length;n+=1)t=t*5+e[n];return t};function i2(e,t){let n=e;for(let e=t.length-1;e>=0;--e)t[e]=n%5,n=Math.floor(n/5)}function a2(e){let t=new Uint8Array(e.length),n=new Uint8Array(36),r=e.map((t,n)=>5**(e.length-1-n)),i=e.map(e=>e.deitado?1:6),a=e.map(e=>Ey(e,0));return(o,s)=>{i2(o,t),e2(e,t,n);for(let c=0;c<e.length;c+=1){let l=i[c],u=r[c],d=t[c],{tamanho:f}=e[c],p=a[c]+d*l;for(let e=1;e<=d&&n[p-e*l]===0;e+=1)s(o-e*u);let m=p+(f-1)*l;for(let e=1;d+f+e<=6&&n[m+e*l]===0;e+=1)s(o+e*u)}}}function o2(e,t=1/0){let n=a2(e.barcos),r=r2(e.onde),i=new Set([r]),a=[r],o=e=>{i.has(e)||(i.add(e),a.push(e))};for(let e=0;e<a.length;e+=1){if(a.length>t)return null;n(a[e],o)}let s=5**(e.barcos.length-1),c=a.filter(e=>Math.floor(e/s)===Cy),l=new Map(c.map(e=>[e,0])),u=0,d=e=>{l.has(e)||(l.set(e,u),c.push(e))};for(let e=0;e<c.length;e+=1){let t=c[e];u=l.get(t)+1,n(t,d)}return l}function s2(e,t){let n=t.get(r2(e.onde));if(n===void 0||n===0)return null;for(let r=0;r<e.barcos.length;r+=1){let[i,a]=n2(e,r);for(let o=i;o<=a;o+=1){let i=e.onde.with(r,o);if(t.get(r2(i))===n-1)return[r,o]}}return null}function c2(e,t){let n=[{deitado:!0,tamanho:2,trilho:2}],r=[N(2,t)],i=new Uint8Array(36);for(let a=0;a<200&&n.length<e;a+=1){e2(n,r,i);let e=t()<.45,a=t()<.35?3:2,o=N(6,t);if(e&&o===2)continue;let s={deitado:e,tamanho:a,trilho:o},c=N(6-a+1,t);Array.from({length:a},(e,t)=>Ey(s,c+t)).every(e=>i[e]===0)&&(n.push(s),r.push(c))}return n.length===e?{barcos:n,onde:r}:null}var l2=12e3;function u2(e,t){let{barcos:n,minimo:r,maximo:i}=wy[e];for(;;){let a=c2(n,t),o=a===null?null:o2(a,l2);if(a===null||o===null)continue;let s=0;for(let e of o.values())e<=i&&(s=Math.max(s,e));if(s<r)continue;let c=[...o].flatMap(([e,t])=>t===s?[e]:[]),l=new Uint8Array(n);i2(c[N(c.length,t)],l);let u=[...l];return{nivel:e,barcos:[...a.barcos],inicio:u,onde:[...u],feitas:[],minimo:s,segundos:0,dicas:0}}}function d2(e,[t,n]){if(Ty(e)||e.barcos[t]===void 0||e.onde[t]===n)return!1;let[r,i]=n2(e,t);return n<r||n>i?!1:(e.onde[t]=n,e.feitas.push([t,n]),!0)}function f2(e){e.onde=[...e.inicio],e.feitas=[]}function p2(e){let t=e.feitas.slice(0,-1);f2(e);for(let n of t)d2(e,n)}var m2={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},h2=40,g2=6*h2,_2=g2+28,v2=.15,y2=null,b2=null,x2=null,S2=``,C2=!1;function w2(){x2=b2=y2=null,S2=``,C2=!1}var T2=()=>document.querySelector(`.bq__barco[data-barco="0"]`);function E2(e,t){for(let e of T2()?.getAnimations()??[])e.cancel();Sy(u2(e,Math.random)),w2(),b(`barquinhos/jogar`),t()}function e4(e,t){let n=(t+e.tamanho/2)*h2,r=(e.trilho+.5)*h2;return e.deitado?`translate(${n}px, ${r}px)`:`translate(${r}px, ${n}px) rotate(-90deg)`}function t4(e){if(cy())return;let t=e.barcos[0];requestAnimationFrame(()=>{T2()?.animate([{transform:e4(t,e.onde[0])},{transform:e4(t,6.5)}],{duration:700,easing:`ease-in`,fill:`forwards`})})}function n4(e,t,n){let r=d2(e,t);return n(),r?(b2=null,S2=``,Ty(e)&&(e.dicas===0&&(C2=yh(by,e.nivel,e.segundos)),t4(e),L()),Sy(e),!0):!1}function r4(e,t,n){t(e),b2=null,S2=``,Sy(e),n()}function i4(e,t){let n=t.currentTarget.getBoundingClientRect(),r=_2/n.width/h2;return(e.deitado?t.clientX-n.left:t.clientY-n.top)*r}function a4(e,t){let n=t.target.closest(`[data-barco]`);if(n===null||Ty(e)||t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let r=Number(n.dataset.barco),[i,a]=n2(e,r),o=e.onde[r];y2={i:r,origem:i4(e.barcos[r],t)-o,de:i,ate:a,onde:o,andou:!1}}function o4(e,t,n){if(y2===null||!t.isPrimary)return;let r=i4(e.barcos[y2.i],t)-y2.origem;Math.abs(r-e.onde[y2.i])>v2&&(y2.andou=!0),y2.onde=Math.min(Math.max(r,y2.de),y2.ate),n()}function s4(e,t){let n=y2;if(y2=null,n===null)return;let r=n.de===n.ate;!n.andou&&b2?.[0]===n.i?n4(e,b2,t):(r?S2=`Este barco está preso: abra espaço para ele.`:n.andou||(S2=`Arraste o barco para a frente ou para trás.`),n4(e,[n.i,Math.round(n.onde)],t))}function c4(e){let t=xy(),n=M(by);return z({jogo:`barquinhos`,classe:`bq`,nome:`Barquinhos`,regra:`A marina lotou, e o barco amarelo quer sair para o mar. Arraste os outros para abrir caminho: cada um só anda para a frente e para trás. Toda marina tem saída.`,continuar:t!==null&&!Ty(t)&&t.feitas.length>0?{href:`#/barquinhos/jogar`,texto:`Continuar: ${m2[t.nivel]}`}:null,escolhas:Object.keys(wy).map(t=>{let r=n[t];return{id:t,nome:m2[t],detalhe:r===void 0?`${wy[t].barcos} barcos`:j(r),escolher:()=>E2(t,e)}})})}var l4=[[30,26],[142,14],[205,62],[66,98],[168,118],[22,172],[112,186],[212,206],[60,226]].map(([e,t])=>w`<path class="bq__onda" d=${`M${e} ${t} q5 -5 10 0 t10 0 t10 0`}></path>`),u4=w`<rect class="bq__deque" x=${-14} y=${-14} width=${_2} height=${_2} rx="16"></rect>
  ${Array.from({length:11},(e,t)=>{let n=-14+(t+1)*(_2/12);return w`<path class="bq__tabua" d=${`M${n} -14 V${_2} M-14 ${n} H${_2}`}></path>`})}
  <rect class="bq__agua" x="-2" y="-2" width=${g2+4} height=${g2+4} rx="8"></rect>
  <rect class="bq__agua" x=${g2-2} y=${2*h2+1} width=${18} height=${38}></rect>
  ${l4}
  <path class="bq__rumo" d=${`M${g2-26} ${2.5*h2} h22 m-9 -9 l9 9 l-9 9`}></path>
  <g transform=${`translate(${g2+6} ${2*h2-2})`}>${sl}</g>
  <g transform=${`translate(${g2+6} ${3*h2+2})`}>${sl}</g>`;function d4(e,t){let n=P(e.feitas.length,`jogada`,`jogadas`),r=Ty(e);return C`<main class="jg bq" data-jogo="barquinhos">
    ${R(`#/barquinhos`,`Menu`,n,j(e.segundos))}
    <svg
      class="bq__marina jg__toque"
      viewBox="${-14} ${-14} ${_2} ${_2}"
      role="group"
      aria-label="A marina, de 6 filas por 6 colunas. A saída fica à direita da fila 3."
      @pointerdown=${t=>a4(e,t)}
      @pointermove=${n=>o4(e,n,t)}
      @pointerup=${()=>s4(e,t)}
      @pointercancel=${()=>{y2=null,t()}}
    >
      ${u4}
      ${b2===null?T:w`<g class="bq__sombra" style=${`transform:${e4(e.barcos[b2[0]],b2[1])}`}
              >${al(b2[0],e.barcos[b2[0]].tamanho)}</g>`}
      ${e.barcos.map((t,n)=>{let i=e.onde[n],a=y2?.i===n;return w`<g class="bq__barco" role="button" tabindex=${r?-1:0} aria-label=${function(e,t,n){let[r,i]=e.deitado?[`fila`,`colunas`]:[`coluna`,`filas`];return`Barco ${ol(t)}, na ${r} ${e.trilho+1}, ${i} ${n+1} a ${n+e.tamanho}`}(t,n,i)}
          data-barco=${n} data-onde=${i} ?data-dica=${b2?.[0]===n} ?data-dedo=${a}
          style=${`transform:${e4(t,a&&y2!==null?y2.onde:i)}`}>
          <rect class="bq__foco" x=${-t.tamanho*20+1} y="-19" width=${t.tamanho*40-2} height="38" rx="9"></rect>
          ${al(n,t.tamanho)}</g>`})}
    </svg>
    ${r?V(`Para o mar!`,`Em ${j(e.segundos)}${C2?`, o seu melhor tempo`:``}. Foram ${n}, e ${e.feitas.length<=e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>E2(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${S2}</p>
            <div class="jg__acoes jg__largura">
              ${B(`desfazer`,`Desfazer`,()=>r4(e,p2,t),{desligado:e.feitas.length===0})}
              ${B(`dica`,`Dica`,()=>function(e,t){x2??=o2(e),b2=x2===null?null:s2(e,x2),S2=`Toque no barco que pisca, e ele vai para onde está a sombra.`,e.dicas+=1,Sy(e),t()}(e,t))}
              ${B(`recomecar`,`Recomeçar`,()=>r4(e,f2,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var f4={id:`barquinhos`,nome:`Barquinhos`,frase:`A marina lotou: abra caminho para o barco amarelo sair.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?xy():null;return n===null?c4(t):d4(n,t)},esquecer:w2,bater:()=>{let e=xy();return e===null||Ty(e)||y2!==null?!1:(e.segundos+=1,Sy(e),!0)},tecla:(e,t)=>{let n=xy(),r=document.activeElement?.closest(`[data-barco]`),i=wv(e);if(n===null||!r||i===null)return!1;let a=Number(r.dataset.barco),o=i===`direita`||i===`esquerda`;if(n.barcos[a]?.deitado!==o)return!0;let s=i===`direita`||i===`baixo`?1:-1;return n4(n,[a,n.onde[a]+s],t),!0}},p4=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),m4=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],h4=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],g4=m4.map(([e,t],n)=>({nome:t,cor:h4[n%h4.length]??h4[0],svg:Object.entries(p4).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),_4=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:g4.find(t=>t.nome===e)?.svg??``})),v4=`jogos_bicharada_partida`,y4=`jogos_bicharada_opcoes`,b4=`jogos_bicharada_recordes`,x4={jogadores:1,mostrarLugares:!1},S4=()=>k(v4),C4=e=>A(v4,e),w4=()=>({...x4,...k(y4)}),T4=e=>A(y4,e),E4=()=>k(b4)??{},e3={facil:6,medio:8,dificil:10};function t3(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var n3=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function r3(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of n3[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var i3=e=>e*(e+1)/2,a3=e=>e.monte.length===0;function o3(e){let t=e.monte[0];return t===void 0?null:t3(t,e.giro)}function s3(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(r3(e.mesa,t,t3(n,i))>0)return i}return null}var c3=e=>e.mesa.some((t,n)=>s3(e,n)!==null);function l3(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function u3(e,t){let n=e.monte[0],r=o3(e);if(n===void 0||r===null)return!1;let i=r3(e.mesa,t,r);if(i===0)return!1;let a=i3(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,l3(e),!0}function d3(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function f3(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=r3(e.mesa,r,t3(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function p3(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function m3(e,t,n){let r=e3[e],i=p3(r,n),a=Array.from({length:24},()=>p3(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var h3=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],g3=e=>h3.find(([t])=>t===e)?.[1]??e,_3=e=>`Jogador ${e+1}`,v3=e=>P(e,`ponto`,`pontos`),y3=null,b3=!1;function x3(){y3=null,b3=!1}function S3(e,t,n){C4(m3(e,t,Math.random)),x3(),b(`bicharada/jogar`),n()}function C3(e,t,n){a3(e)||(y3=null,t(),a3(e)&&L(),a3(e)&&e.pontos.length===1&&e.ajudas===0&&(b3=function(e,t){let n=E4();return(n[e]??0)>=t?!1:(A(b4,{...n,[e]:t}),!0)}(e.nivel,e.pontos[0]??0)),C4(e),n())}var w3=[`em cima`,`à direita`,`embaixo`,`à esquerda`],T3=e=>e.map((e,t)=>`${_4[e]?.nome??``} ${w3[t]??``}`).join(`, `);function E3(e){let t=e.map(e=>_4[e]?.cor??``);return C`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>C`<i>${py(_4[e]?.svg??``)}</i>`)}</span
  >`}function e6(e){let t=w4(),n=S4(),r=E4();return z({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!a3(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${g3(n.nivel)}`}:null,antes:C`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>C`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{T4({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:h3.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>S3(n,t.jogadores,e)}}),extra:C`<div class="jg__opcoes jg__largura">
      ${vy(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{T4({...t,mostrarLugares:n}),e()})}
    </div>`})}function t6(e){let t=e.pontos.length===1;return C`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>C`<li aria-current=${!t&&!a3(e)&&r===e.vez?`true`:T}>
          ${t?T:C`<small>${_3(r)}</small>`}
          <strong>${t?v3(n):n}</strong>
        </li>`)}
  </ol>`}function n6(e,t,n){let r=e.historico.at(-1)?.casa;return C`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?s3(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return C`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:T3(i)}`}
        data-i=${a}
        data-lugar=${s??T}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===y3}
        @click=${()=>{o!==null&&(o===e.giro?C3(e,()=>u3(e,a),n):t&&C3(e,()=>{e.giro=o},n))}}
      >
        ${i===null?T:E3(i)}
      </button>`})}
  </div>`}function r6(e,t,n){return C`<div class="bc__mao jg__largura">
      ${B(`desfazer`,`Desfazer`,()=>C3(e,()=>d3(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${T3(t)}`}
        @click=${()=>C3(e,()=>function(e){e.giro=(e.giro+1)%4}(e),n)}
      >
        ${E3(t)}
      </button>
      ${c3(e)?B(`dica`,`Dica`,()=>C3(e,()=>{y3=f3(e)},n)):C`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>C3(e,()=>function(e){let t=e.monte[0];return t===void 0||c3(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),l3(e),!0)}(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function i6(e){if(e.pontos.length===1)return`Você fez ${v3(e.pontos[0]??0)}${b3?`, o seu recorde`:``}.`;let t=function(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}(e),n=t.map(_3).join(` e `),r=v3(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function a6(e,t){let n=o3(e);return C`<main class="jg bc" data-jogo="bicharada">
    ${R(`#/bicharada`,`Menu`,g3(e.nivel),P(e.monte.length,`carta`,`cartas`))}
    ${t6(e)} ${n6(e,w4().mostrarLugares,t)}
    ${n===null?V(`Acabaram as cartas!`,i6(e),`Jogar outra`,()=>S3(e.nivel,e.pontos.length,t)):r6(e,n,t)}
  </main>`}var o6=500;function s6(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>o6?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var c6=`jogos_blocos_recordes`,l6=1.8,u6=3.2,d6=12.5,f6=5.5,p6=8,m6=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],h6=e=>e.larga>0?30:19,g6=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),_6=e=>m6[e%m6.length].flatMap(e=>Array.from({length:p6},(t,n)=>Number(e[n])||0)),v6=e=>({x:e,y:126.2,vx:0,vy:0});function y6(e){e.bolas=[v6(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}var b6=e=>e.vidas<=0;function x6(e,t){let n=h6(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function S6(e,t){let n=e.bolas[0];if(!e.pronta||!n||b6(e))return;let r=(t()-.5)*.9;n.vx=g6(e)*Math.sin(r),n.vy=-g6(e)*Math.cos(r),e.pronta=!1}function C6(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%p6*d6,a=14+Math.floor(r/p6)*f6,o=t.x-Math.min(i+d6,Math.max(i,t.x)),s=t.y-Math.min(a+f6,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+d6/2,y:a})}return}}}function w6(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function T6(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=g6(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(l6,t.x)),t.y=Math.max(l6,t.y);let s=h6(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=g6(e)*Math.sin(n),t.vy=-g6(e)*Math.cos(n),t.y=126.2}C6(e,t,r)}function E6(e,t,n){for(let r=t;r>0&&!e.pronta&&!b6(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)T6(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-l6<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=h6(e)/2+3;return r&&w6(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=_6(e.fase),y6(e)):e.bolas.length===0&&(--e.vidas,y6(e))}}var eb={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},tb=null,nb=null;function rb(){nb?.parar(),tb=nb=null}function ib(e){nb?.parar(),tb={jogo:function(){let e={fase:0,blocos:_6(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return y6(e),e}(),parada:!1,recorde:!1},nb=s6(t=>{let n=tb;if(n===null||n.parada||n.jogo.pronta||b6(n.jogo))return;let{fase:r}=n.jogo;E6(n.jogo,t,Math.random),b6(n.jogo)&&(n.recorde=bh(c6,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&L(),e()},()=>{tb!==null&&(tb.parada=!0),e()}),e()}function ab(e,t){tb===null||tb.parada||(x6(tb.jogo,e),t())}function ob(e){tb!==null&&(tb.parada=!1,S6(tb.jogo,Math.random),e())}function sb(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var cb=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`];function lb(e){tb===null&&ib(e);let t=tb,n=t.jogo,r=h6(n)/2;return C`<main class="jg qb" data-jogo="blocos">
    ${R(`#/blocos`,`Menu`,`${n.pontos} pontos`,P(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>ab(sb(t),e)}
      @pointermove=${t=>ab(sb(t),e)}
      @pointerup=${()=>ob(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:w`<rect class="qb__bloco" data-toques=${e}
              fill=${cb[Math.floor(t/8)%cb.length]}
              x=${t%8*d6+.5}
              y=${14+Math.floor(t/8)*f6+.5}
              width=${d6-1} height=${f6-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>w`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${eb[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${u6}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>w`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${l6}></circle>`)}
    </svg>
    ${b6(n)?V(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>ib(e)):C`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${B(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}var ub={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?lb(t):function(e){let t=M(c6).jogo;return z({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{rb(),b(`blocos/jogar`),e()}}]})}(t),esquecer:rb,tecla:(e,t)=>{if(e===` `)ob(t);else if(e===`ArrowLeft`&&tb)ab(tb.jogo.raquete-7,t);else if(e===`ArrowRight`&&tb)ab(tb.jogo.raquete+7,t);else return!1;return!0}},db={},fb=ma(class extends ha{constructor(){super(...arguments),this.ot=db}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return Si}else if(this.ot===t)return Si;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),pb=`jogos_bolhas_partida`,mb=`jogos_bolhas_sopros`,hb=()=>k(pb),gb=e=>A(pb,e),_b={facil:{cores:4,filas:6,folga:8},medio:{cores:5,filas:7,folga:7},dificil:{cores:6,filas:8,folga:6}},vb=5*Math.sqrt(3),yb=5+11*vb+5+.6,bb={x:50,y:yb+13},xb=1.36,Sb=3,Cb=e=>Math.floor(e/10),wb=(e,t)=>e>=0&&e<=12&&t>=0&&t<10-e%2;function Tb(e,t){let n=Cb(e);return[5+e%10*5*2+n%2*5,5+(n+t)*vb]}function Eb(e){let t=Cb(e),n=e%10,r=t%2==0?-1:0;return[[t,n-1],[t,n+1],[t-1,n+r],[t-1,n+r+1],[t+1,n+r],[t+1,n+r+1]].flatMap(([e,t])=>wb(e,t)?[e*10+t]:[])}function e8(e,t){let n=new Set(e.filter(t));for(let e of n)for(let r of Eb(e))t(r)&&n.add(r);return n}var t8=.5,n8=8.4**2;function r8(e,t){let n=Math.min(Math.max(t,-1.36),xb),r=e.casas.flatMap((t,n)=>t===0?[]:[Tb(n,e.desceu)]),i=5+e.desceu*vb,a=[[bb.x,bb.y]],{x:o,y:s}=bb,c=Math.sin(n)*t8,l=Math.cos(n)*t8;for(;s>i&&!r.some(([e,t])=>(e-o)**2+(t-s)**2<n8);)o+=c,s-=l,o>=5&&o<=95||(o=o<5?5:95,c=-c,a.push([o,s]));let u=0,d=1/0;for(let t=0;t<130;t+=1){if(!wb(Cb(t),t%10)||(e.casas[t]??0)!==0||t>=10&&!Eb(t).some(t=>(e.casas[t]??0)!==0))continue;let[n,r]=Tb(t,e.desceu),i=(n-o)**2+(r-s)**2;i>=d||(d=i,u=t)}return{caminho:[...a,Tb(u,e.desceu)],casa:u}}var i8=e=>[...new Set(e)].filter(e=>e!==0).sort((e,t)=>e-t);function a8(e,t){let n=i8(e);return n[N(n.length,t)]??1}function o8(e,t){let{cores:n,filas:r,folga:i}=_b[e],a=Array.from({length:130},()=>0);for(let e=0;e<r*10;e+=1){if(!wb(Cb(e),e%10))continue;let r=Eb(e).filter(e=>a[e]!==0);a[e]=r.length>0&&t()<.3?a[r[N(r.length,t)]]:1+N(n,t)}return{nivel:e,casas:a,desceu:0,folga:i,vez:a8(a,t),proxima:a8(a,t),sopradas:0,estado:`jogando`}}var s8=e=>e.casas.filter(e=>e!==0).length;function c8(e,t,n){if(e.estado!==`jogando`)return null;let r=r8(e,t),i=e.vez,a=[...e.casas];a[r.casa]=i;let o=[...e8([r.casa],e=>a[e]===i)],s=o.length>=Sb?o:[];for(let e of s)a[e]=0;let c=function(e){let t=e8(Array.from({length:10},(e,t)=>t),t=>(e[t]??0)!==0);return e.flatMap((e,n)=>e!==0&&!t.has(n)?[n]:[])}(a);for(let e of c)a[e]=0;e.casas=a,e.sopradas+=1;let l=!1;s.length===0&&(--e.folga,e.folga===0&&(l=!0,e.desceu+=1,e.folga=_b[e.nivel].folga));let u=i8(a);return e.vez=u.includes(e.proxima)?e.proxima:a8(a,n),e.proxima=a8(a,n),u.length===0?e.estado=`ganhou`:a.some((t,n)=>t!==0&&Cb(n)+e.desceu>=12)&&(e.estado=`perdeu`),{...r,cor:i,estouram:s,caem:c,teto:l}}var l8={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},u8=bb.y+21,d8={x:15,y:bb.y+9},f8=.24,p8=550,m8=.05,h8=null,g8=null,_8,v8=``,y8=!1;function b8(){g8=h8=null,clearTimeout(_8),v8=``,y8=!1}function x8(e,t){gb(o8(e,Math.random)),b8(),b(`bolhas/jogar`),t()}var S8=([e,t],[n,r])=>Math.hypot(n-e,r-t);function C8({caminho:e}){let t=e.map((t,n)=>n===0?0:S8(e[n-1],t)),n=t.reduce((e,t)=>e+t,0),r=0,i=e.map(([e,i],a)=>(r+=t[a],{transform:`translate(${e}px, ${i}px)`,offset:Math.min(r/n,1)})),a=n/f8;return requestAnimationFrame(()=>{document.querySelector(`.bh__voo`)?.animate(i,{duration:a,fill:`forwards`})}),a}function w8({caem:e,teto:t}){return e.length===1?`Mais uma caiu junto!`:e.length>1?`Caíram ${e.length} de uma vez!`:t?`O teto desceu.`:``}function T8(e,t,n){if(g8?.voando)return;let r=e.casas,{desceu:i}=e,a=c8(e,t,Math.random);if(a===null)return;h8=null,v8=``,e.estado===`ganhou`&&(y8=yh(mb,e.nivel,e.sopradas)),gb(e);let o=()=>{v8=w8(a),e.estado===`ganhou`&&L(),n()};if(clearTimeout(_8),cy()){g8=null,o();return}let s={sopro:a,antes:r,desceu:i,vez:e.sopradas,voando:!0};g8=s,n(),_8=setTimeout(()=>{s.voando=!1,o(),_8=setTimeout(()=>{g8=null,n()},p8)},C8(a))}function E8(e,t){e.estado!==`jogando`||g8?.voando||(function(e){[e.vez,e.proxima]=[e.proxima,e.vez]}(e),gb(e),t())}function ex(e){let t=e.currentTarget.getBoundingClientRect(),n=100/t.width,r=(e.clientX-t.left)*n-bb.x,i=bb.y-(e.clientY-t.top)*n;return i<5?null:Math.min(Math.max(Math.atan2(r,i),-xb),xb)}function tx(e,t,n){!t.isPrimary||e.estado!==`jogando`||t.pointerType!==`mouse`&&t.buttons===0||(h8=ex(t),n())}function nx(e,t,n){if(!t.isPrimary||t.button!==0)return;let r=ex(t);r===null?(h8=null,n()):T8(e,r,n)}function rx(e){let t=hb(),n=M(mb);return z({jogo:`bolhas`,classe:`bh`,nome:`Bolhas`,regra:`Mire com o dedo e solte: o polvo sopra a bolha, que pode bater nas paredes. Três ou mais iguais juntas estouram, e o que fica solto cai. Limpe tudo antes que as bolhas passem da linha.`,continuar:t!==null&&t.estado===`jogando`&&t.sopradas>0?{href:`#/bolhas/jogar`,texto:`Continuar: ${P(s8(t),`bolha`,`bolhas`)} no teto`}:null,escolhas:Object.keys(_b).map(t=>{let r=n[t];return{id:t,nome:l8[t],detalhe:r===void 0?`${_b[t].cores} cores`:`em ${P(r,`sopro`,`sopros`)}`,escolher:()=>x8(t,e)}})})}var ix=e=>w`<use href=${`#bh-${e}`} transform="scale(0.1)"></use>`,ax=(e,t)=>e.map((e,n)=>{if(e===0)return T;let[r,i]=Tb(n,t);return w`<g class="bh__bolha" style=${`transform:translate(${r}px, ${i}px)`}>${ix(e)}</g>`});function ox({sopro:e,antes:t,desceu:n}){let r=(r,i)=>{let[a,o]=Tb(r,n);return w`<g class=${i} transform=${`translate(${a} ${o})`}
      ><g>${ix(r===e.casa?e.cor:t[r])}</g></g>`};return w`${e.estouram.map(e=>r(e,`bh__estoura`))}
    ${e.caem.map(e=>r(e,`bh__cai`))}`}function sx(e,t){let n=g8?.voando??!1,r=n&&g8!==null?g8.antes:e.casas,i=n&&g8!==null?g8.desceu:e.desceu,a=r.filter(e=>e!==0).length,o=e.estado!==`jogando`&&!n;return C`<main class="jg bh" data-jogo="bolhas">
    ${R(`#/bolhas`,`Menu`,P(a,`bolha`,`bolhas`),P(e.sopradas,`sopro`,`sopros`))}
    <svg
      class="bh__mar jg__toque"
      style=${`--razao:${100/u8}`}
      viewBox="0 0 ${100} ${u8}"
      role="img"
      aria-label=${`Bolhas no teto: ${a}.`}
      data-bolhas=${a}
      data-sopradas=${e.sopradas}
      ?data-ocupado=${n}
      @pointerdown=${n=>tx(e,n,t)}
      @pointermove=${n=>tx(e,n,t)}
      @pointerup=${n=>nx(e,n,t)}
      @pointerleave=${()=>{h8=null,t()}}
    >
      <defs>${fb([],()=>ll.map((e,t)=>w`<g id=${`bh-${t+1}`}>${e}</g>`))}</defs>
      <rect class="bh__fundo" y=${yb} width=${100} height=${u8-yb}></rect>
      <rect class="bh__teto" y="-2" width=${100} height=${Tb(0,i)[1]-5+2} rx="1.5"></rect>
      <line class="bh__linha" x1="0" x2=${100} y1=${yb} y2=${yb}></line>
      ${ax(r,i)}
      ${h8===null||n||o?T:function(e,t){let{caminho:n}=r8(e,t),r=e.nivel!==`dificil`,i=r?n:n.slice(0,2),[a,o]=n.at(-1);return w`<polyline class="bh__guia" points=${i.map(([e,t])=>`${e},${t}`).join(` `)}></polyline>
    ${r?w`<g class="bh__sombra" transform=${`translate(${a} ${o})`}>${ix(e.vez)}</g>`:T}`}(e,h8)}
      ${g8===null||n?T:Ta(g8.vez,ox(g8))}
      <g transform=${`translate(${bb.x} ${bb.y+11.5}) scale(0.24)`}>${ul}</g>
      ${o?T:w`<g transform=${`translate(${bb.x} ${bb.y})`}>${ix(e.vez)}</g>
              <g class="bh__proxima" @pointerup=${n=>{n.stopPropagation(),E8(e,t)}}>
                <rect x=${d8.x-12} y=${d8.y-9} width="24" height="20" rx="5"></rect>
                <g transform=${`translate(${d8.x} ${d8.y-1.6}) scale(0.8)`}>${ix(e.proxima)}</g>
                <text x=${d8.x} y=${d8.y+8.4}>depois</text>
              </g>
              <g class="bh__folga">
                ${Array.from({length:_b[e.nivel].folga},(t,n)=>w`<circle cx=${77+n%4*5.4} cy=${d8.y-5+Math.floor(n/4)*5} r="1.9"
                      ?data-gasta=${n>=e.folga}></circle>`)}
                <text x="85.1" y=${d8.y+8.4}>até descer</text>
              </g>`}
      ${n&&g8!==null?w`<g class="bh__voo" style=${`transform:translate(${bb.x}px, ${bb.y}px)`}>${ix(g8.sopro.cor)}</g>`:T}
    </svg>
    ${o?V(e.estado===`ganhou`?`Tudo limpo!`:`As bolhas passaram da linha`,e.estado===`ganhou`?`Em ${P(e.sopradas,`sopro`,`sopros`)}${y8?`, o seu recorde`:``}.`:`Ainda havia ${P(a,`bolha`,`bolhas`)} no teto.`,`Jogar outra`,()=>x8(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${v8}</p>
            <div class="jg__acoes jg__largura">
              ${B(`trocar`,`Trocar a bolha`,()=>E8(e,t))}
            </div>`}
  </main>`}var cx={id:`bolhas`,nome:`Bolhas`,frase:`Mire, sopre e estoure três iguais até limpar o teto.`,grupo:`Reflexo`,tela:(e,t)=>{let n=e===`jogar`?hb():null;return n===null?rx(t):sx(n,t)},esquecer:b8,tecla:(e,t)=>{let n=hb();if(n===null||n.estado!==`jogando`)return!1;if(e===`ArrowLeft`||e===`ArrowRight`)h8=Math.min(Math.max((h8??0)+(e===`ArrowLeft`?-.05:m8),-xb),xb),t();else if(e===`ArrowDown`)E8(n,t);else if(e===`ArrowUp`||e===` `&&!document.activeElement?.matches(`a, button`))T8(n,h8??0,t);else return!1;return!0}},lx=`jogos_cacapalavras_partida`,ux=`jogos_cacapalavras_tempos`,dx=`jogos_cacapalavras_tema`,fx=()=>k(lx),px=e=>A(lx,e),mx=()=>k(dx),hx=e=>A(dx,e),gx=/[̀-ͯ]/g;function _x(e){return e.normalize(`NFD`).replace(gx,``)}var vx=[1,0],yx=[0,1],bx=[vx,yx,[1,1],[1,-1]],xx=[...bx,...bx.map(([e,t])=>[-e,-t])],Sx={facil:{lado:8,palavras:6,passos:[vx,yx]},medio:{lado:10,palavras:9,passos:bx},dificil:{lado:12,palavras:12,passos:xx}},Cx=e=>_x(e).toUpperCase();function wx(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function Tx(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of xx)for(let n=1;n<r;n+=1){let c=wx(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}function Ex(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of xx)wx(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function e5(e,t,n,r){for(let[i,a]of xx)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&wx(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var t5=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,n5=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function r5(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[N(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=wx(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[N(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function i5(e,t,n,r){let i=[];for(let a of xh(e.palavras,r)){if(i.length===t)break;let e=Cx(a),r=i.map(Cx).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}function a5(e,t,n){let{lado:r,palavras:i,passos:a}=Sx[e];for(;;){let o=i5(t,i,r,n),s=o.map(Cx),c=r5(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...n5];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=xh([...t5],n).find(t=>(l[e]=t,!d.some(t=>e5(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>Ex(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}var o5=e=>e.palavras.every(e=>e.achada);function s5(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}var c5=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),l5=[c5(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),c5(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),c5(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),c5(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),c5(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),c5(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),c5(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),c5(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),c5(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),c5(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),c5(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),c5(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],u5={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},d5=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],f5=null,p5=null,m5=!1,h5=0;function g5(){p5=f5=null,m5=!1,h5=0}var _5=e=>l5.find(t=>t.id===e);function v5(e,t){px(a5(e,_5(mx())??l5[N(l5.length,Math.random)],Math.random)),g5(),b(`cacapalavras/jogar`),t()}function y5(e,t,n){f5=null,s5(e,t,n)!==null&&(o5(e)&&(e.dicas===0&&(m5=yh(ux,e.nivel,e.segundos)),L()),px(e))}function b5(e,t,n){n===null?f5={de:t,ate:t,dedo:!1}:n===t?f5=null:y5(e,n,t)}function x5(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function S5(e,t,n){if(o5(e)||t.button!==0)return;let{lado:r}=Sx[e.nivel],[i,a]=x5(t,r);t.currentTarget.setPointerCapture(t.pointerId),p5=f5===null?null:f5.de;let o=a*r+i;h5=o,f5={de:o,ate:o,dedo:!0},n()}function C5(e,t,n){if(!f5?.dedo)return;let{lado:r}=Sx[e.nivel],i=Tx(f5.de,...x5(t,r),r);i!==f5.ate&&(p5=null,f5.ate=i,n())}function w5(e,t){if(!f5?.dedo)return;let{de:n,ate:r}=f5;n===r?b5(e,n,p5):y5(e,n,r),p5=null,t()}function T5(e){let t=fx(),n=M(ux),r=_5(mx())?.id??null;return z({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!o5(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${_5(t.tema)?.nome??``}, ${u5[t.nivel][0]}`}:null,escolhas:Object.keys(Sx).map(t=>{let r=n[t];return{id:t,nome:u5[t][0],detalhe:r===void 0?u5[t][1]:j(r),escolher:()=>v5(t,e)}}),extra:C`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...l5].map(t=>C`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{hx(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}function E5(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return w`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var e7=e=>[e.casas[0],e.casas.at(-1)];function t7(e,t){let{lado:n}=Sx[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return C`<main class="jg cp" data-jogo="cacapalavras">
    ${R(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,j(e.segundos))}
    <h1 class="cp__tema">${_5(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>S5(e,n,t)}
      @pointermove=${n=>C5(e,n,t)}
      @pointerup=${()=>w5(e,t)}
      @pointercancel=${()=>{f5=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?E5(...e7(e),n,d5[t%d5.length]):T)}
        ${f5===null?T:E5(f5.de,f5.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>C`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===h5?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||o5(e)||(b5(e,a,f5?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>C`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${d5[t%d5.length]}`}
          >
            ${e.nome}${e.achada?C`<span class="cp__oculto">, achada</span>`:T}
          </li>`)}
    </ul>
    ${o5(e)?V(`Achou todas!`,`Em ${j(e.segundos)}${m5?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>v5(e.nivel,t)):C`<div class="jg__acoes jg__largura">
            ${B(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==f5?.de)??r[0];if(n===void 0)return;let i=n.casas[0];f5={de:i,ate:i,dedo:!1},h5=i,e.dicas+=1,px(e),t()})}
          </div>`}
  </main>`}var n7={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?fx():null;return n===null?T5(t):t7(n,t)},esquecer:g5,bater:()=>{let e=fx();return e===null||o5(e)?!1:(e.segundos+=1,px(e),!0)},tecla:(e,t)=>{let n=fx(),r=e.startsWith(`Arrow`)?wv(e):null;if(n===null||r===null)return!1;let{lado:i}=Sx[n.nivel],a=Sv(h5,r,i,i);return a!==null&&(h5=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},r7=`jogos_caixas_partida`,i7=`jogos_caixas_tempos`,a7=()=>k(r7),o7=e=>A(r7,e),s7={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},c7=[`cima`,`direita`,`baixo`,`esquerda`],l7=e=>(e+2)%4,u7=e=>e.caixas.every(t=>e.alvos.includes(t)),d7=(e,t)=>t!==null&&!e.paredes.includes(t);function f7(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of c7){let a=Sv(i,t,e.largura,e.altura);!d7(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function p7(e,t){let n=f7(e,t);return n!==null&&(e.gente=t),n}function m7(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=Sv(r,c7[l7(c7.indexOf(n))],e.largura,e.altura),a=Sv(r,n,e.largura,e.altura);if(!d7(e,i)||!d7(e,a)||e.caixas.includes(a))return null;let o=f7(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function h7(e,t){let n=Sv(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?m7(e,[r,t]):p7(e,n)}function g7(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function _7(e){let t=e.feitas.slice(0,-1);g7(e);for(let n of t)m7(e,n)}var v7=64;function y7(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>d7(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>c7.map(r=>n.get(Sv(t,r,e.largura,e.altura)??-1)??-1))}}function b7({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var x7=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*v7+t,0)*v7+t;function S7(e,t){let n=[],r=Math.floor(e/v7);for(let e=0;e<t;e+=1)n.unshift(r%v7),r=Math.floor(r/v7);return{caixas:n,pedaco:e%v7}}var C7=(e,t,n)=>(e*v7+t)*4+n,w7=e=>Math.floor(e/256),T7=e=>Math.floor(e/4)%v7;function E7(e,t=1/0){let n=y7(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=x7(u,b7(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=w7(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=S7(e,r);i.fill(0);for(let e of d)i[e]=1;b7(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=x7(d.map(t=>t===e?r:t),b7(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,C7(u,r,l7(t))),l.push(p))}}return c}function e9(e,t){let n=y7(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(x7(i,b7(n,r,a,o,[])));return s===void 0||w7(s)===0?null:[i.indexOf(T7(s)),c7[s%4]]}function t9(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return b7(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}function n9(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=N(i,t);a.add(e);let o=Sv(e,c7[N(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=y7(o);if(!t9(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[N(s.casas.length,t)]);return{...o,alvos:[...c]}}var r9=40,i9=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function a9(e,t){let n=0,r=null;for(let i=e9(e,t);i!==null;i=e9(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,m7(e,i);return g7(e),n}function o9(e,t){let n=s7[e];for(;;){let r=n9(n,t);if(r===null)continue;let{casas:i}=y7(r),a=E7(r,n.ate),o=[...a].filter(([,e])=>w7(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<r9&&o.length>0;l+=1){let[l,u]=o[N(o.length,t)],{caixas:d,pedaco:f}=S7(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=i9(e,r,p,w7(u)),h=a9(m,a);h<=c||(s=m,c=h)}if(s!==null)return s}}var s9={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},c9=40,l9=12,u9=55,d9=.6,f9={direita:0,baixo:90,esquerda:180,cima:270},p9=null,m9=null,h9=null,g9=``,_9=!1;function v9(){h9=m9=p9=null,g9=``,_9=!1}function y9(e,t){o7(o9(e,Math.random)),v9(),b(`caixas/jogar`),t()}var b9=(e,t)=>`translate(${(t%e.largura+.5)*c9}px, ${(Math.floor(t/e.largura)+.5)*c9}px)`;function x9(e,t,n,r){if(cy()||n.length===0)return;let i=Math.min(n.length*u9,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:b9(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}function S9(e,t,n){if(u7(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(g9=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(m9=null),u7(e)&&(e.dicas===0&&(_9=yh(i7,e.nivel,e.segundos)),L()),o7(e),x9(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function C9(e,t,n){t(e),m9=null,g9=``,o7(e),n()}function w9(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*c9+24)/n.width;return[((t.clientX-n.left)*r-l9)/c9,((t.clientY-n.top)*r-l9)/c9]}var T9=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t);function E9(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=w9(e,t),i=T9(e,n,r);p9={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}function eS(e,t,n){if(p9===null||!t.isPrimary)return;let[r,i]=w9(e,t),a=r-p9.x,o=i-p9.y;if(Math.max(Math.abs(a),Math.abs(o))<d9)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=p9,u=Math.sign(s?a:o);p9={x:s?p9.x+u:r,y:s?i:p9.y+u,caixa:l,andou:!0},l<0?S9(e,e=>h7(e,c),n):!S9(e,e=>m7(e,[l,c]),n)&&!u7(e)&&(g9=`Não dá para empurrar esta caixa para esse lado.`)}function tS(e,t,n){let r=p9;if(p9=null,r===null||r.andou||u7(e))return;if(r.caixa>=0){let t=m9;t?.[0]===r.caixa?S9(e,e=>m7(e,t),n):(g9=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=T9(e,...w9(e,t));i===null||e.paredes.includes(i)||S9(e,e=>p7(e,i),n)||(g9=`O castor não chega lá: há caixa no caminho.`)}function nS(e){let t=a7(),n=M(i7);return z({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!u7(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${s9[t.nivel]}`}:null,escolhas:Object.keys(s7).map(t=>{let r=n[t];return{id:t,nome:s9[t],detalhe:r===void 0?`${s7[t].caixas} caixas`:j(r),escolher:()=>y9(t,e)}})})}function rS(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*c9,i=Math.floor(n/e.largura)*c9;return e.paredes.includes(n)?w`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:w`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}function iS(e,t){let n=e.largura*c9+24,r=e.altura*c9+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=P(e.feitas.length,`empurrão`,`empurrões`);return C`<main class="jg ec" data-jogo="caixas">
    ${R(`#/caixas`,`Menu`,a,j(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>E9(e,t)}
      @pointermove=${n=>eS(e,n,t)}
      @pointerup=${n=>tS(e,n,t)}
      @pointercancel=${()=>{p9=null}}
    >
      ${rS(e)}
      ${e.alvos.map(t=>w`<g style=${`transform:${b9(e,t)}`}>${pl}</g>`)}
      ${e.caixas.map((t,n)=>w`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${m9?.[0]===n}
            style=${`transform:${b9(e,t)}`}>${fl(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${b9(e,e.gente)}`}>${ml}</g>
      ${m9===null?T:w`<g class="ec__seta" style=${`transform:${b9(e,e.caixas[m9[0]])}`}>
              <g transform=${`rotate(${f9[m9[1]]}) translate(22 0)`}>${hl}</g></g>`}
    </svg>
    ${u7(e)?V(`Tudo no lugar!`,`Em ${j(e.segundos)}${_9?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>y9(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${g9}</p>
            <div class="jg__acoes jg__largura">
              ${B(`desfazer`,`Desfazer`,()=>C9(e,_7,t),{desligado:e.feitas.length===0})}
              ${B(`dica`,`Dica`,()=>function(e,t){h9??=E7(e),m9=e9(e,h9),g9=m9===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,o7(e),t()}(e,t))}
              ${B(`recomecar`,`Recomeçar`,()=>C9(e,g7,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var aS={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?a7():null;return n===null?nS(t):iS(n,t)},esquecer:v9,bater:()=>{let e=a7();return e===null||u7(e)?!1:(e.segundos+=1,o7(e),!0)},tecla:(e,t)=>{let n=a7(),r=wv(e);return n===null||r===null?!1:(S9(n,e=>h7(e,r),t),!0)}},oS=`jogos_cobrinha_recordes`,sS={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function cS(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[N(n.length,t)]??-1}function lS(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=Sv(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),i||e.estrela.passos<=0)&&(e.estrela=null),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=cS(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:cS(n,t),passos:40})}}var uS=(e,t)=>Math.max(e*.55,e-t*3),dS={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},fS=`normal`,pS=null,mS=null;function hS(){mS?.parar(),pS=mS=null}function gS(e){mS?.parar(),pS={jogo:function(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:cS(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}(Math.random),parada:!0,sobra:0,recorde:!1},mS=s6(t=>{let n=pS;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=uS(dS[fS][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,lS(n.jogo,Math.random),n.jogo.morta&&(n.recorde=bh(oS,fS,n.jogo.pontos)),n.recorde&&L(),e())},()=>{pS!==null&&(pS.parada=!0),e()}),e()}function _S(e,t){pS===null||pS.jogo.morta||(pS.parada=!1,function(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==sS[n]&&e.fila.push(t)}(pS.jogo,e),t())}function vS(e){let t=M(oS);return z({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(dS).map(n=>{let r=t[n];return{id:n,nome:dS[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>function(e,t){fS=e,hS(),b(`cobrinha/jogar`),t()}(n,e)}})})}var yS=e=>[e%15+.5,Math.floor(e/15)+.5],bS=(e,t)=>w`<g transform=${`translate(${yS(e).join(` `)})`}>${t}</g>`,xS=w`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,SS=w`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,CS={direita:0,baixo:90,esquerda:180,cima:270};function wS(e,t){return w`<polyline class="cb__corpo" points=${e.map(e=>yS(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:w`<circle class="cb__mancha" cx=${yS(e)[0]} cy=${yS(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${yS(e[0]).join(` `)}) rotate(${CS[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>w`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}function TS(e){pS===null&&gS(e);let t=pS,n=t.jogo,r=Ev(t=>_S(t,e));return C`<main class="jg cb" data-jogo="cobrinha">
    ${R(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,dS[fS][0])}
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
      ${bS(n.comida,xS)} ${n.estrela===null?``:bS(n.estrela.casa,SS)}
      ${wS(n.corpo,n.direcao)}
    </svg>
    ${n.morta?V(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>gS(e)):C`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${B(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var ES={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?TS(t):vS(t),esquecer:hS,tecla:(e,t)=>{let n=wv(e);return n!==null&&(_S(n,t),!0)}},eC=`jogos_damas_partida`,tC=`jogos_damas_vitorias`,nC=()=>k(eC),rC=e=>A(eC,e),iC=e=>(Math.floor(e/8)+e)%2==1,aC=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),oC=e=>Math.sign(e);function sC(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of aC[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&oC(e[d])===-oC(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];sC(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function cC(e,t){let n=[];for(let r=0;r<64;r+=1)oC(e[r])===t&&sC(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(oC(i)!==t)continue;let a=Math.abs(i)===2;aC[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function lC(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?oC(r)*2:r,n}var uC=e=>({modo:e,casas:Array.from({length:64},(e,t)=>iC(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),dC=`Pp.bB`,fC=e=>e.map(e=>dC[e+2]).join(``),pC=e=>[...e].map(e=>dC.indexOf(e)-2);function mC(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:fC(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=lC(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=fC(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;cC(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}function hC(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=pC(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}var gC=-1e5;function _C(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=oC(r)*(320+o);else{let e=r>0?7-i:i;n+=oC(r)*(100+e*3+o+(e===0?10:0))}}return n*t}var vC=e=>e===1?-1:1;function yC(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=cC(e,t);if(o.length===0)return gC-n;if(n<=0&&o[0]?.tomadas.length===0)return _C(e,t);let s=-1/0;for(let c of o){let o=-yC(lC(e,c),vC(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function bC(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-yC(lC(e,s),vC(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var xC=1/3,SC=25e3,CC=14;function wC(e,t,n,r){let i=cC(e,t);if(i.length<2)return i[0]??null;let a=N(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<xC)return o[0]??null;let s={nos:0,teto:SC};if(n!==`dificil`)return bC(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=CC;n+=1){let r=bC(e,t,o,n,s);if(r===null)break;c=r}return c}var TC={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},EC=600,ew=[],tw;function nw(){ew=[],clearTimeout(tw),tw=void 0}function rw(e,t){rC(uC(e)),nw(),b(`damas/jogar`),t()}var iw=e=>e.modo!==`dupla`&&e.vez!==1;function aw(e,t,n){if(ew=[],dy(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),mC(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=M(tC);A(tC,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&L(),rC(e),n()}function ow(e,t){e.estado===`jogando`&&iw(e)&&tw===void 0&&(tw=setTimeout(()=>{if(tw=void 0,e.modo===`dupla`)return;let n=wC(e.casas,e.vez,e.modo,Math.random);n!==null&&aw(e,n,t)},EC))}var sw=e=>e.filter(e=>e.de===ew[0]&&ew.slice(1).every((t,n)=>e.caminho[n]===t));function cw(e,t,n){if(e.estado!==`jogando`||iw(e))return;let r=cC(e.casas,e.vez),i=ew.length-1,a=i<0?[]:sw(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===ew.length){aw(e,o,n);return}ew=[...ew,t]}else ew=r.some(e=>e.de===t)?ew.length===1&&ew[0]===t?[]:[t]:[];n()}function lw(e){let t=nC(),n=M(tC);return z({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${TC[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(TC).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:P(r,`vitória`,`vitórias`);return{id:t,nome:TC[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>rw(t,e)}})})}var uw=C`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,dw=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,fw=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`;function pw(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return C`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?uw:T}</span
  >`}function mw(e,t){if(iw(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return ew.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}function hw(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${TC[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return V(n,r,`Jogar outra`,()=>rw(e.modo,t))}function gw(e,t){ow(e,t);let n=e.estado===`jogando`,r=n&&!iw(e)?cC(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(ew.length===0?[]:sw(r).map(e=>e.caminho[ew.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return C`<main class="jg dm" data-jogo="damas">
    ${R(`#/damas`,`Menu`,TC[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!iC(r))return C`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:dw(n);return C`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${fw(r)}: ${s}`}
          aria-pressed=${ew[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&ew.length===0}
          ?data-alvo=${o}
          ?data-trilha=${ew.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>cw(e,r,t)}
        >
          ${n===0?T:pw(e,r)}
        </button>`})}
    </div>
    ${n?C`<p class="jg__aviso jg__largura" role="status">
            ${mw(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:hw(e,t)}
    <div class="jg__acoes jg__largura">
      ${B(`desfazer`,`Desfazer`,()=>{nw(),hC(e),rC(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}var _w={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?nC():null;return n===null?lw(t):gw(n,t)},esquecer:nw},vw=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},yw=ma(class extends ha{constructor(e){if(super(e),e.type!==pa.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=Ca(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=ba(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=ba(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=ba(i[d],a[m]),ya(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=ba(i[f],a[p]),ya(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=vw(o,p,m),u=vw(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=ya(e,i[d]);ba(t,a[p]),c[p]=t}else c[p]=ba(n,a[p]),ya(e,i[d],n),i[t]=null;p++}else wa(i[f]),f--}else wa(i[d]),d++;for(;p<=m;){let t=ya(e,c[m+1]);ba(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&wa(e)}return this.ut=o,Sa(e,c),Si}}),bw=`jogos_domino_partida`,xw=`jogos_domino_jogadores`,Sw=`jogos_domino_vitorias`,Cw=()=>k(bw),ww=e=>A(bw,e),Tw=()=>k(xw)===4?4:2,Ew=e=>A(xw,e),eT=7,tT={simples:1,carroça:2,"lá-e-lô":3,cruzada:4,trancada:1},nT=Array.from({length:7},(e,t)=>Array.from({length:7-t},(e,n)=>[t,t+n])).flat(),rT=e=>e%2,iT=(e,t)=>e[0]===t[0]&&e[1]===t[1]||e[0]===t[1]&&e[1]===t[0],aT=e=>e[0]===e[1],oT=e=>e.reduce((e,[t,n])=>e+t+n,0),sT=e=>{let t=e.mesa[0],n=e.mesa.at(-1);return t===void 0||n===void 0?null:[t[0],n[1]]};function cT(e,t=e.maos[e.vez]){if(e.fim!==null)return[];let n=sT(e);if(n===null){let{saida:n}=e;return(n===null?t:t.filter(e=>iT(e,n))).map(e=>({pedra:e,ponta:`direita`}))}let[r,i]=n,a=e.esquerda<e.mesa.length-1-e.esquerda?`esquerda`:`direita`;return t.flatMap(e=>{if(r===i)return e.includes(r)?[{pedra:e,ponta:a}]:[];let t=[];return e.includes(r)&&t.push({pedra:e,ponta:`esquerda`}),e.includes(i)&&t.push({pedra:e,ponta:`direita`}),t})}var lT=e=>{e.vez=(e.vez+1)%e.maos.length};function uT(e){let t=[0,0];e.maos.forEach((e,n)=>{t[rT(n)]=t[rT(n)]+oT(e)});let[n,r]=t;e.fim={batida:`trancada`,quem:null,lado:n===r?null:n<r?0:1}}function dT(e,{pedra:t,ponta:n}){let r=sT(e),i=e.maos[e.vez];i.splice(i.findIndex(e=>iT(e,t)),1);let[a,o]=t;r===null?e.mesa.push(t):n===`direita`?e.mesa.push(a===r[1]?t:[o,a]):(e.mesa.unshift(o===r[0]?t:[o,a]),e.esquerda+=1),e.lances.push({quem:e.vez,pedra:t,ponta:n}),i.length===0?e.fim={batida:function(e,t){let n=t!==null&&e.includes(t[0])&&e.includes(t[1]);return aT(e)?n?`cruzada`:`carroça`:n?`lá-e-lô`:`simples`}(t,r),quem:e.vez,lado:rT(e.vez)}:lT(e)}function fT(e){if(e.fim===null||e.fim.lado===null)return;let t=e.fim.lado;e.placar[t]+=tT[e.fim.batida]}var pT=e=>e.placar.some(e=>e>=6);function mT(e,t){return cT(e).some(e=>e.ponta===t.ponta&&iT(e.pedra,t.pedra))?(dT(e,t),fT(e),!0):!1}function hT(e){if(e.fim!==null||cT(e).length>0)return!1;let t=e.vez,n=e.maos[t],r=0;for(;e.monte.length>0&&cT(e).length===0;)n.push(e.monte.pop()),r+=1;if(r>0&&e.lances.push({quem:t,comprou:r}),cT(e).length>0)return!0;e.lances.push({quem:t,passou:!0}),lT(e);let i=e.lances.filter(e=>!(`comprou`in e)).slice(-e.maos.length);return i.length===e.maos.length&&i.every(e=>`passou`in e)&&uT(e),!0}function gT(e){return hT(e)?(fT(e),!0):!1}var _T=e=>(aT(e)?100:0)+e[0]+e[1]+e[1]/10;function vT(e,t,n){let r=xh(nT,n),i=Array.from({length:e},(e,t)=>r.slice(t*eT,(t+1)*eT)),a=i.flat().reduce((e,t)=>_T(t)>_T(e)?t:e);return{maos:i,monte:r.slice(e*eT),mesa:[],esquerda:0,vez:t??i.findIndex(e=>e.includes(a)),lances:[],saida:t===null?a:null,fim:null}}function yT(e){let t=e.maos.map(()=>new Set),n={pontas:null};for(let r of e.lances){if(`pedra`in r){let[e,t]=r.pedra;n.pontas===null?n.pontas=[e,t]:r.ponta===`direita`?n.pontas[1]=e===n.pontas[1]?t:e:n.pontas[0]=t===n.pontas[0]?e:t;continue}let e=t[r.quem];`comprou`in r&&e.clear();for(let t of n.pontas??[])e.add(t)}return t}function bT(e,t,{pedra:n,ponta:r}){let i=sT(e),[a,o]=n,s=i?.[r===`direita`?0:1],c=i?.[+(r===`direita`)],l=c===void 0||a===c?o:a,u=t.filter(e=>!iT(e,n)&&(e.includes(l)||s!==void 0&&e.includes(s))).length;return(aT(n)?4+a/3:0)+(a+o)/4+u*1.5}function xT(e,t,n){let r=e.maos[e.vez],i=t[0],a=-1/0;for(let o of t){let t=bT(e,r,o)+n();t<=a||(a=t,i=o)}return i}function ST(e,t,n){let r=e.vez,i=e.maos.map((e,t)=>t===r?0:e.length),a=e.maos.map((e,t)=>t===r?[...e]:[]),o=[],s=xh([...e.maos.flatMap((e,t)=>t===r?[]:e),...e.monte],n),c=e=>i.flatMap((n,r)=>n>0&&!e.some(e=>t[r]?.has(e))?[r]:[]),l=s.map(e=>({pedra:e,n:c(e).length})).sort((e,t)=>e.n-t.n),u=e.monte.length,d=[];for(let{pedra:e}of l){let t=c(e),r=t.reduce((e,t)=>e+i[t],0),s=N(r+u,n);if(r+u===0){d.push(e);continue}if(s>=r){o.push(e),--u;continue}let l=s,f=t.find(e=>(l-=i[e])<0);a[f].push(e),i[f]=i[f]-1}for(let e of d){let t=i.findIndex(e=>e>0);t<0?o.push(e):(a[t].push(e),i[t]=i[t]-1)}return{...e,maos:a,monte:o,mesa:[...e.mesa],lances:[...e.lances]}}var CT=e=>({...e,maos:e.maos.map(e=>[...e]),monte:[...e.monte],mesa:[...e.mesa],lances:[...e.lances]}),wT=60;function TT(e,t,n){let r=rT(e.vez),i=yT(e),a=t.map(()=>0);for(let o=0;o<wT;o+=1){let o=ST(e,i,n);t.forEach((e,t)=>{let i=CT(o);for(dT(i,e);i.fim===null;){let e=cT(i);e.length===0?hT(i):dT(i,xT(i,e,n))}let{lado:s,batida:c}=i.fim;s!==null&&(a[t]=a[t]+(s===r?1:-1)*tT[c])})}return t[a.indexOf(Math.max(...a))]}function ET(e,t,n){let r=cT(e);return r.length===0?null:r.length===1?r[0]:t===`facil`?r[N(r.length,n)]:t===`medio`?xT(e,r,n):TT(e,r,n)}var eE=6,tE=3;function nE(e,t){let n=t,r=0,i=1,a=0;return e.map(e=>{let t=aT(e)?1:2;if(a===0&&i*n+t<=eE){let a={pedra:e,x:n+i*t/2,y:r,giro:(i>0?0:180)+(aT(e)?90:0)};return n+=i*t,a}let o={pedra:e,x:n+i/2,y:r+.5+a*2,giro:90};return(a+=1)===2&&(a=0,r+=tE,i=-i),o})}function rE({mesa:e,esquerda:t}){let n=e[t];if(n===void 0)return[];let r=aT(n),i=r?.5:1;return[...nE(e.slice(0,t).reverse().map(([e,t])=>[t,e]),i).map(({pedra:[e,t],x:n,y:r,giro:i})=>({pedra:[t,e],x:-n,y:-r,giro:i})).reverse(),{pedra:n,x:0,y:0,giro:r?90:0},...nE(e.slice(t+1),i)]}function iE(e,t,n){let[r,i]=t;if(n===`direita`){let n=e.mesa.at(-1)?.[1]===r||e.mesa.length===0?t:[i,r];return rE({mesa:[...e.mesa,n],esquerda:e.esquerda}).at(-1)}return rE({mesa:[e.mesa[0]?.[0]===i?t:[i,r],...e.mesa],esquerda:e.esquerda+1})[0]}function aE({x:e,y:t,giro:n}){let[r,i]=n%180==0?[2,1]:[1,2];return[e-r/2,t-i/2,r,i]}function oE(e){let t=e.map(aE),n=.5,r=Math.min(-6,...t.map(([e])=>e))-n,i=Math.max(eE,...t.map(([e,,t])=>e+t))+n,a=Math.min(-3,...t.map(([,e])=>e))-n,o=Math.max(3,...t.map(([,e,,t])=>e+t))+n;return`${r} ${a} ${i-r} ${o-a}`}var sE={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},cE=[{nome:`Gato`,artigo:`O`,cara:g0},{nome:`Cachorro`,artigo:`O`,cara:_0},{nome:`Coruja`,artigo:`A`,cara:v0}],lE={simples:`Batida simples`,carroça:`Batida de carroça`,"lá-e-lô":`Batida lá-e-lô, com a pedra que servia nas duas pontas`,cruzada:`Batida cruzada, com a carroça que servia nas duas pontas`,trancada:`Ninguém mais tinha pedra que servisse`},uE=900,dE=null,fE;function pE(){dE=null,clearTimeout(fE),fE=void 0}function mE(e,t,n){ww(function(e,t,n){return{...vT(t,null,n),nivel:e,jogadores:t,placar:[0,0]}}(e,t,Math.random)),pE(),b(`domino/jogar`),n()}var hE=e=>cE[e-1],gE=e=>`${hE(e).artigo} ${hE(e).nome}`,_E=([e,t])=>`${e} e ${t}`;function vE(e,t){if(dE=null,pT(e)&&e.fim?.lado===0){let t=M(Sw),n=`${e.jogadores}-${e.nivel}`;A(Sw,{...t,[n]:(t[n]??0)+1}),L()}ww(e),t()}function yE(e,t){e.fim===null&&e.vez!==0&&fE===void 0&&(fE=setTimeout(()=>{fE=void 0;let n=ET(e,e.nivel,Math.random);n===null?gT(e):mT(e,n),vE(e,t)},uE))}function bE(e,t,n){e.vez===0&&mT(e,t)&&vE(e,n)}function xE(e,t,n){if(e.vez!==0)return;let r=cT(e).filter(e=>iT(e.pedra,t)),i=r[0];if(r.length===1&&i!==void 0){bE(e,i,n);return}let a=dE!==null&&iT(dE,t);dE=r.length===0||a?null:t,n()}function SE(e){let t=Cw(),n=Tw(),r=M(Sw);return z({jogo:`domino`,classe:`do`,nome:`Dominó`,regra:`Encoste a pedra na ponta de número igual e acabe com as suas primeiro. Ganha quem chega a 6 pontos: a batida simples vale 1, a de carroça 2, a lá-e-lô 3 e a cruzada 4.`,continuar:t!==null&&!pT(t)&&t.lances.length>0?{href:`#/domino/jogar`,texto:`Continuar: ${sE[t.nivel]}, ${t.placar[0]} × ${t.placar[1]}`}:null,antes:C`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="do__quantos jg__largura">
        ${[{n:2,texto:`Dois`,detalhe:`contra o Gato`},{n:4,texto:`Quatro`,detalhe:`você e o Cachorro`}].map(({n:t,texto:r,detalhe:i})=>C`<button
              type="button"
              class="jg__botao"
              data-jogadores=${t}
              aria-pressed=${n===t}
              @click=${()=>{Ew(t),e()}}
            >
              ${r}<small>${i}</small>
            </button>`)}
      </div>`,escolhas:Object.keys(sE).map(t=>{let i=r[`${n}-${t}`]??0;return{id:t,nome:sE[t],detalhe:i===0?`nenhuma vitória`:P(i,`vitória`,`vitórias`),escolher:()=>mE(t,n,e)}})})}function CE(e,t){if(e.fim!==null)return e.fim.quem===t?`Bati!`:``;let n=e.lances.findLast(e=>e.quem===t);if(n===void 0||e.vez===t)return``;if(`passou`in n)return`Passei`;let r=e.lances.at(e.lances.lastIndexOf(n)-1);return r!==void 0&&`comprou`in r&&r.quem===t?`Comprei ${r.comprou}`:``}function wE(e,t){let{nome:n,cara:r}=hE(t),i=e.maos[t],a=CE(e,t);return C`<li
    class="do__cadeira"
    data-quem=${t}
    data-pedras=${i.length}
    aria-current=${e.fim===null&&e.vez===t?`true`:T}
  >
    <svg viewBox="-42 -42 84 76" aria-hidden="true">${r}</svg>
    <span>
      <strong>${n}</strong>
      <small
        >${e.fim===null?P(i.length,`pedra`,`pedras`):P(oT(i),`ponto`,`pontos`)}${rT(t)===0?`, parceiro`:``}</small
      >
    </span>
    ${a===``?T:C`<em class="do__balao">${a}</em>`}
  </li>`}var TE=({x:e,y:t,giro:n})=>`translate(${e} ${t}) rotate(${n}) scale(0.02)`,EE=([e,t])=>`${Math.min(e,t)}-${Math.max(e,t)}`;function eD(e,t){let n=rE(e),r=e.lances.findLast(e=>`pedra`in e),i=dE===null||e.vez!==0?[]:cT(e).filter(e=>dE!==null&&iT(e.pedra,dE)).flatMap(t=>{let n=iE(e,t.pedra,t.ponta);return n===void 0?[]:[{jogada:t,lugar:n}]});return C`<svg
    class="do__mesa"
    viewBox=${oE([...n,...i.map(({lugar:e})=>e)])}
    role="group"
    aria-label=${e.mesa.length===0?`A mesa, vazia.`:`A mesa: ${P(e.mesa.length,`pedra`,`pedras`)}, com as pontas ${e.mesa[0]?.[0]} e ${e.mesa.at(-1)?.[1]}.`}
    data-pedras=${e.mesa.length}
  >
    ${yw(n,({pedra:e})=>EE(e),e=>w`<g class="do__posta"
        ?data-ultima=${r!==void 0&&`pedra`in r&&iT(r.pedra,e.pedra)}
        ><g transform=${TE(e)}>${yl(e.pedra)}</g></g>`)}
    ${i.map(({jogada:n,lugar:r})=>{let[i,a,o,s]=aE(r);return w`<g class="do__ponta" role="button" tabindex="0" data-ponta=${n.ponta}
        aria-label=${`Pôr na ponta da ${n.ponta}`}
        @click=${()=>bE(e,n,t)}
        @keydown=${r=>{(r.key===`Enter`||r.key===` `)&&(r.preventDefault(),bE(e,n,t))}}>
        <g transform=${TE(r)}>${yl(r.pedra)}</g>
        <rect x=${i-.12} y=${a-.12} width=${o+.24} height=${s+.24} rx="0.28"></rect></g>`})}
  </svg>`}function tD(e,t){let n=e.maos[0],r=e.vez===0?cT(e).map(e=>EE(e.pedra)):[];return C`<div class="do__mao jg__largura" style=${`--colunas:${n.length<=7?n.length:Math.ceil(n.length/2)}`} role="group" aria-label="A sua mão">
    ${n.map(n=>{let i=r.includes(EE(n));return C`<button
        type="button"
        class="do__pedra"
        data-pedra=${EE(n)}
        aria-label=${`Pedra ${_E(n)}${i?`, serve`:``}`}
        aria-pressed=${dE!==null&&iT(dE,n)}
        ?data-serve=${i}
        ?disabled=${!i}
        @click=${()=>xE(e,n,t)}
      >
        <svg viewBox="-26 -51 52 102" aria-hidden="true">
          <g transform="rotate(90)">${yl(n)}</g>
        </svg>
      </button>`})}
  </div>`}function nD(e,t){return e.vez===0?dE===null?t?e.monte.length>0?`Nenhuma pedra sua serve: compre do monte.`:`Nenhuma pedra sua serve: passe a vez.`:e.mesa.length===0?e.saida===null?`Você sai, com a pedra que quiser.`:`Você sai, com a pedra ${_E(e.saida)}.`:`A sua vez.`:`Ela serve nas duas pontas: toque na que você quer.`:`${gE(e.vez)} está pensando…`}function rD(e,t){let{batida:n,quem:r,lado:i}=e.fim,a=e.jogadores===4,o=i===0,s=i===null?`As mãos empataram, e ninguém marcou.`:`${P(tT[n],`ponto`,`pontos`)} para ${o?a?`a sua dupla`:`você`:a?`a outra dupla`:`o Gato`}.`,c=r===null?`Mesa trancada`:r===0?`Você bateu`:`${gE(r)} bateu`;return pT(e)?V(o?a?`A sua dupla ganhou!`:`Você ganhou!`:a?`A outra dupla ganhou`:`O Gato ganhou`,`${c}: ${s} A partida ficou em ${e.placar[0]} a ${e.placar[1]}.`,`Jogar outra`,()=>mE(e.nivel,e.jogadores,t)):V(r===0?`${c}!`:c,`${lE[n]}. ${s}`,`Próxima rodada`,()=>{ww(function(e,t){let n=e.fim?.quem??null;return{...vT(e.jogadores,n,t),nivel:e.nivel,jogadores:e.jogadores,placar:e.placar}}(e,Math.random)),t()})}function iD(e,t){yE(e,t);let n=e.fim===null&&e.vez===0&&cT(e).length===0,r=e.monte.length>0;return C`<main class="jg do" data-jogo="domino">
    ${R(`#/domino`,`Menu`,`${e.placar[0]} × ${e.placar[1]}`,`até 6`)}
    <ul class="do__cadeiras jg__largura">
      ${e.maos.slice(1).map((t,n)=>wE(e,n+1))}
    </ul>
    ${eD(e,t)} ${tD(e,t)}
    ${e.fim===null?C`<p class="jg__aviso jg__largura" role="status">${nD(e,n)}</p>
            <div class="jg__acoes jg__largura">
              ${B(`comprar`,e.jogadores===4||!r?`Passar`:`Comprar (${e.monte.length} no monte)`,()=>{gT(e)&&vE(e,t)},{desligado:!n,icone:r?`subir`:`passar`})}
            </div>`:rD(e,t)}
  </main>`}var aD={id:`domino`,nome:`Dominó`,frase:`Contra o Gato, ou em dupla com o Cachorro.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?Cw():null;return n===null?SE(t):iD(n,t)},esquecer:pE},oD=`jogos_escondido_partida`,sD=`jogos_escondido_galeria`,cD=`jogos_escondido_tempos`,lD=()=>k(oD),uD=e=>A(oD,e),dD=()=>k(sD)??[],fD={facil:8,medio:10,dificil:12},pD=e=>xl.filter(t=>t.linhas.length===fD[e]);function mD(e,t=!1){return e.linhas.flatMap(e=>t?[...e].reverse():[...e])}var hD=e=>xl.find(t=>t.nome===e.figura)??pD(e.nivel)[0],gD=e=>mD(hD(e),e.virada).map(e=>e!==`.`);function _D(e){let t=Array.from({length:e},(e,t)=>t);return[...t.map(n=>t.map(t=>n*e+t)),...t.map(n=>t.map(t=>t*e+n))]}function vD(e){let t=[];return e.forEach((n,r)=>{n&&(r>0&&e[r-1]?t.push(t.pop()+1):t.push(1))}),t}var yD=(e,t)=>_D(t).map(t=>vD(t.map(t=>e[t]))),bD=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);function xD(e,t){return _D(fD[e.nivel]).map((n,r)=>bD(vD(n.map(t=>e.casas[t]===1)),t[r]))}var SD=e=>xD(e,yD(gD(e),fD[e.nivel])).every(Boolean);function CD(e,t){let n=t.length,[r,i]=[Array.from({length:n},()=>!1),Array.from({length:n},()=>!1)],a=new Map,o=(s,c)=>{let l=s*16+c,u=a.get(l);if(u!==void 0)return u;let d=!1;if(s>=n)d=c===e.length;else{t[s]!==1&&o(s+1,c)&&(d=!0,i[s]=!0);let a=e[c];if(a!==void 0&&s+a<=n&&t[s+a]!==1&&t.slice(s,s+a).every(e=>e!==2)&&o(Math.min(s+a+1,n),c+1)){d=!0;for(let e=s;e<s+a;e+=1)r[e]=!0;s+a<n&&(i[s+a]=!0)}}return a.set(l,d),d};return o(0,0)?t.map((e,t)=>r[t]&&i[t]?0:r[t]?1:2):[...t]}function wD(e){let t=fD[e.nivel],n=gD(e),r=e.casas.findIndex((e,t)=>n[t]?e===2:e===1);if(r>=0)return{casa:r,trilho:null};let i=yD(n,t),a=[...e.casas];for(;;){let e=null,n=!1;if(_D(t).forEach((t,r)=>{let o=CD(i[r],t.map(e=>a[e]));t.forEach((t,i)=>{a[t]===0&&o[i]!==0&&(o[i]===1?e??={casa:t,trilho:r}:(a[t]=2,n=!0))})}),e!==null||!n)return e}}function TD(e,t,n){let r=t.filter(t=>e.casas[t]!==n);if(r.length===0)return!1;e.historico.push(r.map(t=>[t,e.casas[t]]));for(let t of r)e.casas[t]=n;return!0}var ED={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},eO={facil:4,medio:5,dificil:4},tO=.58,nO=null,rO=!1,iO=null,aO=``,oO=!1,sO=!1;function cO(){nO=null,rO=!1,iO=null,aO=``,sO=oO=!1}function lO(e,t){uD(function(e,t,n){let r=pD(e),i=r.filter(e=>!t.includes(e.nome)),a=i.length>0?i:r;return{nivel:e,figura:a[N(a.length,n)].nome,virada:n()<.5,casas:Array.from({length:fD[e]**2},()=>0),historico:[],dicas:0,segundos:0}}(e,dD(),Math.random)),cO(),b(`escondido/jogar`),t()}function uO(e,t){SD(e)&&(e.casas=e.casas.map(e=>e===1?e:0),e.historico=[],sO=function(e){let t=dD();return!t.includes(e)&&(A(sD,[...t,e]),!0)}(e.figura),e.dicas===0&&(oO=yh(cD,e.nivel,e.segundos)),L()),uD(e),t()}var dO=(e,t,n)=>{let r=n?2:1;return e.casas[t]===r?0:r},fO=(e,t)=>{let n=document.elementFromPoint(e,t)?.closest(`.es__casa`);return n?Number(n.dataset.i):null};function pO(e,t,n){let r=fD[e.nivel],[i,a]=[t.de%r,Math.floor(t.de/r)],[o,s]=[n%r,Math.floor(n/r)],c=Math.abs(o-i)>=Math.abs(s-a),l=c?o-i:s-a;return Array.from({length:Math.abs(l)+1},(e,t)=>{let n=t*Math.sign(l);return c?a*r+i+n:(a+n)*r+i}).filter(n=>e.casas[n]===t.antes)}function mO(e,t,n){if(SD(e)||!t.isPrimary||t.button!==0&&t.button!==2)return;let r=fO(t.clientX,t.clientY);r!==null&&(t.currentTarget.setPointerCapture(t.pointerId),nO={de:r,valor:dO(e,r,rO||t.button===2),antes:e.casas[r],casas:[r]},iO=null,aO=``,n())}function hO(e,t,n){if(nO===null||!t.isPrimary)return;let r=fO(t.clientX,t.clientY);r!==null&&(nO.casas=pO(e,nO,r),n())}function gO(e,t){if((iO=wD(e))===null)return;let n=fD[e.nivel];(function(e,t){e.dicas+=1,TD(e,[t.casa],+!!gD(e)[t.casa])})(e,iO),aO=iO.trilho===null?`Aqui havia um engano, e ele foi desfeito.`:iO.trilho<n?`A linha ${iO.trilho+1} já entrega esta casa.`:`A coluna ${iO.trilho-n+1} já entrega esta casa.`,uO(e,t)}function _O(){let e=new Set(dD());return C`<h2 class="jg__largura">A sua galeria: ${e.size} de ${xl.length}</h2>
    <ul class="es__galeria jg__largura">
      ${xl.map(t=>C`<li ?data-achada=${e.has(t.nome)}>
            ${e.has(t.nome)?function(e){let t=e.linhas.length;return C`<svg viewBox="0 0 ${t} ${t}" role="img" aria-label=${e.nome}>
    ${mD(e).map((e,n)=>e===`.`?T:w`<rect x=${n%t} y=${Math.floor(n/t)} width="1.03" height="1.03" fill=${bl[e]}></rect>`)}
  </svg>`}(t):C`<span aria-label="ainda escondida">?</span>`}
          </li>`)}
    </ul>`}function vO(e){let t=lD(),n=M(cD);return z({jogo:`escondido`,classe:`es`,nome:`Desenho Escondido`,regra:`Os números dizem quantas casas seguidas se pintam em cada linha e em cada coluna, na ordem. Entre um trecho e outro sobra ao menos uma casa vazia. Pinte as certas, e o desenho aparece. Nunca é preciso chutar.`,continuar:t!==null&&!SD(t)&&t.casas.some(e=>e!==0)?{href:`#/escondido/jogar`,texto:`Continuar: ${ED[t.nivel]}`}:null,escolhas:Object.keys(fD).map(t=>{let r=n[t];return{id:t,nome:ED[t],detalhe:r===void 0?`${fD[t]} por ${fD[t]}`:j(r),escolher:()=>lO(t,e)}}),extra:fb([dD().length],_O)})}var yO=e=>e.length===0?`nenhuma`:e.join(` e `),bO={0:`em branco`,1:`pintada`,2:`com xis`};function xO(e,t){let n=fD[e.nivel],r=yD(gD(e),n),i=xD(e,r),a=i.every(Boolean),o=mD(hD(e),e.virada),s=new Set(nO?.casas),c=eO[e.nivel],l=e=>Math.max(1,...r.slice(e,e+n).map(e=>e.length))*tO+.2,[u,d]=[l(0),l(n)],f=e=>C`<span
      class="es__pista"
      ?data-coluna=${e>=n}
      ?data-bate=${i[e]&&!a}
      ?data-dica=${iO?.trilho===e}
      aria-label=${`${e<n?`Linha`:`Coluna`} ${e%n+1}: ${yO(r[e])}`}
      >${r[e].map(e=>C`<b>${e}</b>`)}</span
    >`;return C`<main class="jg es" data-jogo="escondido">
    ${R(`#/escondido`,`Menu`,ED[e.nivel],j(e.segundos))}
    <div
      class="es__folha jg__toque"
      style=${`--casas:${u+n};--razao:${(u+n)/(d+n)};grid-template:${d}fr repeat(${n}, 1fr) / ${u}fr repeat(${n}, 1fr)`}
      ?data-pronta=${a}
      @pointerdown=${n=>mO(e,n,t)}
      @pointermove=${n=>hO(e,n,t)}
      @pointerup=${()=>function(e,t){let n=nO;nO=null,n!==null&&(TD(e,n.casas,n.valor),uO(e,t))}(e,t)}
      @pointercancel=${()=>{nO=null,t()}}
      @contextmenu=${e=>e.preventDefault()}
    >
      <span></span>
      ${Array.from({length:n},(e,t)=>f(n+t))}
      ${Array.from({length:n},(t,r)=>[f(r),...Array.from({length:n},(t,i)=>{let l=r*n+i,u=s.has(l)&&nO!==null?nO.valor:e.casas[l];return C`<button
            type="button"
            class="es__casa"
            tabindex=${a?-1:0}
            aria-label=${`Linha ${r+1}, coluna ${i+1}: ${bO[u]}`}
            data-i=${l}
            data-tem=${u}
            ?data-divide-x=${i%c===0&&i>0}
            ?data-divide-y=${r%c===0&&r>0}
            ?data-dica=${iO?.casa===l&&!a}
            style=${a?`--cor:${bl[o[l]]??`transparent`};--espera:${(i+r)*45}ms`:T}
          ></button>`})])}
    </div>
    ${a?V(`É ${e.figura}!`,`Em ${j(e.segundos)}${oO?`, o seu melhor tempo`:``}.${sO?` Já está na galeria, com ${P(dD().length,`desenho`,`desenhos`)}.`:``}`,`Descobrir outro`,()=>lO(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${aO}</p>
            <div class="jg__acoes jg__largura">
              ${B(`xis`,`Marcar xis`,()=>{rO=!rO,aO=rO?`O xis lembra você de que ali não se pinta.`:``,t()},{ligado:rO})}
              ${B(`desfazer`,`Desfazer`,()=>{(function(e){for(let[t,n]of e.historico.pop()??[])e.casas[t]=n})(e),iO=null,aO=``,uO(e,t)},{desligado:e.historico.length===0})}
              ${B(`dica`,`Dica`,()=>gO(e,t))}
            </div>`}
  </main>`}var SO={id:`escondido`,nome:`Desenho Escondido`,frase:`Siga os números, pinte as casas e veja o que aparece.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?lD():null;return n===null?vO(t):xO(n,t)},esquecer:cO,bater:()=>{let e=lD();return e===null||nO!==null||SD(e)?!1:(e.segundos+=1,uD(e),!0)},tecla:(e,t)=>{let n=lD();if(n===null||SD(n))return!1;let r=document.activeElement?.closest(`.es__casa`),i=r?Number(r.dataset.i):null,a=wv(e);if(a!==null){let e=fD[n.nivel],t=i===null?0:Sv(i,a,e,e)??i;return document.querySelector(`.es__casa[data-i="${t}"]`)?.focus(),!0}let o=e.toLowerCase()===`x`;return i===null||!(o||e===` `||e===`Enter`)?!1:(iO=null,aO=``,TD(n,[i],dO(n,i,o)),uO(n,t),!0)}},CO=`jogos_feira_partida`,wO=`jogos_feira_sobras`,TO=()=>k(CO),EO=e=>A(CO,e),ek=56,tk={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},nk=new Set,rk=e=>e.pedidos.map(e=>e.faltam),ik=-1,ak=e=>e.pedidos.every(e=>e.faltam===0),ok=e=>ak(e)||e.trocas===0,sk=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function ck(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===ik?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function lk(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function uk(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<ek;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function dk(e,t){let n=new Set,r=new Map,i=ck(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:ik,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return uk(e,n),{saem:n,nascem:r}}function fk(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=dk(e,[t,n]);return r.saem.size===0?null:r}return uk(e,a),{saem:a,nascem:new Map}}var pk=(e,t,n)=>sk(t,n)&&fk(lk(e,t,n),t,n)!==null;function mk(e){let t=[];for(let n=0;n<ek;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<ek&&pk(e,n,r)&&t.push([n,r]);return t}function hk(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:N(t,n)};while(gk(r));if(ck(r).length===0&&mk(r).length>0)return r}}function gk(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function _k(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<ek;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:N(tk[e.nivel].produtos,i)}:s[t-c]}return a}function vk(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=tk[e],o=Array.from({length:ek},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(N(n,t));return{nivel:e,banca:hk(o,n,t),proxima:ek,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}function yk(e,t,n,r){if(ok(e)||!sk(t,n))return null;let i=lk(e.banca,t,n),a=fk(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:rk(e)}),i=_k(e,i,a,r),a=dk(i,[])}return o.push({banca:i,somem:nk,faltam:rk(e)}),mk(i).length===0&&(i=hk(i,tk[e.nivel].produtos,r),o.push({banca:i,somem:nk,faltam:rk(e)})),e.banca=i,o}function bk(e){let t=null,n=-1;for(let[r,i]of mk(e.banca)){let a=lk(e.banca,r,i),{saem:o,nascem:s}=fk(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}var xk={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Sk=260,Ck=200,wk=.45,Tk=.5,Ek=null,eA=null,tA=0,nA=null,rA=null,iA=null,aA=null,oA=``,sA=!1;function cA(){clearTimeout(tA),aA=iA=rA=nA=eA=Ek=null,oA=``,sA=!1}function lA(e,t){EO(vk(e,Math.random)),cA(),b(`feira/jogar`),t()}var uA=e=>new Set(e.map(e=>e.id));function dA(e,t,n,r){let[i,...a]=e;i===void 0?(Ek=null,n(),r()):(Ek={banca:i.banca,somem:new Set,faltam:t},r(),tA=window.setTimeout(()=>{eA=uA(i.banca),i.somem.size===0?dA(a,i.faltam,n,r):(Ek=i,r(),tA=window.setTimeout(()=>dA(a,i.faltam,n,r),Ck))},Sk))}function fA(e,t,n){if(cy())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}function pA(e,t,n,r){if(Ek!==null||ok(e))return;let i=rk(e);eA=uA(e.banca);let a=yk(e,t,n,Math.random);if(rA=null,r(),a===null){oA=`Essa troca não junta três iguais.`,fA(e,t,n);return}aA=null,oA=``,EO(e),ak(e)&&e.dicas===0&&(sA=bh(wO,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{ak(e)?L():o&&!ok(e)&&(oA=`Não havia mais troca: a banca foi misturada.`)};cy()?s():dA(a,i,s,r)}function mA(e,t,n){rA!==null&&sk(rA,t)?pA(e,rA,t,n):(rA=rA===t?null:t,oA=``,n())}function hA(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}function gA(e,t){if(t.button!==0||!t.isPrimary||Ek!==null||ok(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=hA(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));iA=null,nA={casa:a*7+i,x:n,y:r}}function _A(e,t,n){if(nA===null||!t.isPrimary)return;let[r,i]=hA(t),a=r-nA.x,o=i-nA.y;if(Math.max(Math.abs(a),Math.abs(o))<wk)return;let{casa:s}=nA;nA=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*Tk,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||pA(e,s,f*7+d,n)}var vA=e=>C`<svg viewBox="-50 -50 100 100" aria-hidden="true">${Tl(e)}</svg>`;function yA(e){let t=TO(),n=M(wO);return z({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!ok(t)&&t.trocas<tk[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${xk[t.nivel]}`}:null,escolhas:Object.keys(tk).map(t=>{let r=n[t],{pedidos:i,trocas:a}=tk[t];return{id:t,nome:xk[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>lA(t,e)}}),extra:C`<ul class="fe__forcas jg__largura">
      <li>
        ${vA({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${vA({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}var bA=e=>e?.forca===`sacola`?`sacola`:`${Sl[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`;function xA({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)eA===null||eA.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return yw(n,({peca:e})=>e.id,({peca:e,casa:n})=>C`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??T}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${rA===n}
        ?data-cursor=${iA===n}
        ?data-dica=${aA?.includes(n)??!1}
        style=${`--queda:${eA?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${fb([e.tipo,e.forca],()=>vA(e))}</i
      >`)}function SA(e,t){let n=Ek??{banca:e.banca,somem:new Set,faltam:rk(e)},r=ok(e)&&Ek===null,i=rA??iA;return C`<main class="jg fe" data-jogo="feira">
    ${R(`#/feira`,`Menu`,P(e.trocas,`troca`,`trocas`),xk[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return C`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${vA({tipo:e})}
          <span aria-label=${`${Sl[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${bA(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${rA===null?``:`, escolhida`}`}`}
      ?data-ocupada=${Ek!==null}
      @pointerdown=${t=>gA(e,t)}
      @pointermove=${n=>_A(e,n,t)}
      @pointerup=${()=>function(e,t){let n=nA;nA=null,n!==null&&mA(e,n.casa,t)}(e,t)}
      @pointercancel=${()=>{nA=null}}
    >
      ${xA(n)}
    </div>
    ${r?ak(e)?V(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${P(e.trocas,`troca`,`trocas`)} de sobra`}${sA?`, o seu recorde`:``}.`,`Outro pedido`,()=>lA(e.nivel,t)):V(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${Sl[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>lA(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${oA}</p>
            <div class="jg__acoes jg__largura">
              ${B(`dica`,`Dica`,()=>function(e,t){Ek===null&&(aA=bk(e),rA=null,oA=`Troque as duas que brilham.`,e.dicas+=1,EO(e),t())}(e,t),{desligado:Ek!==null})}
            </div>`}
  </main>`}var CA={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?TO():null;return n===null?yA(t):SA(n,t)},esquecer:cA,tecla:(e,t)=>{let n=TO();if(n===null||Ek!==null||ok(n))return!1;if(e===`Enter`||e===` `)return iA===null||document.activeElement?.matches(`a, button`)?!1:(mA(n,iA,t),!0);let r=wv(e);if(r===null)return!1;let i=iA??31,a=iA===null?i:Sv(i,r,7,8);return a===null||(iA=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),rA!==null&&sk(rA,a)&&pA(n,rA,a,t),t()),!0}},wA=`jogos_fliperama_recordes`,TA=[`esquerda`,`direita`],EA=1800,ej=`normal`,H=null,tj=null,nj=new Map;function rj(){tj?.parar(),H=tj=null,nj.clear()}var ij=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function aj(e,t){if(H===null||H.parada||ud(H.partida))return;let n=H.partida;H.recado!==null&&(H.recado.falta-=e)<=0&&(H.recado=null);for(let t of tf(n,e,Math.random))H.recado={texto:ij(t,n),falta:EA},t===`festa`&&L();ud(n)&&(H.recado=null,H.recorde=bh(wA,n.ritmo,n.pontos),H.recorde&&L()),t()}function oj(e){rj(),H={partida:ld(ej),parada:!1,recorde:!1,recado:null},tj=s6(t=>aj(t,e),()=>{H!==null&&(H.parada=!0),nj.clear(),sj(),e()}),e()}function sj(){if(H===null)return;let e=new Set(nj.values());for(let t of TA)md(H.partida,t,e.has(t))}function cj(e,t){H===null||H.parada||ud(H.partida)||(nj.set(e,t),sj(),function(e){e.pronta&&!ud(e)&&(e.puxada??=0)}(H.partida))}function lj(e){nj.delete(e)&&H!==null&&(sj(),H.parada||gd(H.partida))}function uj(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),cj(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}function dj(e){let t=M(wA);return z({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(_u).map(n=>{let r=t[n];return{id:n,nome:_u[n].nome,detalhe:`${_u[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${as(r)}`,escolher:()=>function(e,t){rj(),ej=e,b(`fliperama/jogar`),t()}(n,e)}}),extra:C`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${lf}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${cf(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}var fj=gu.map(e=>w`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),pj=e=>TA.map(t=>{let{eixo:n,ponta:r}=pd(e,t);return w`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${iu.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),mj=(e,t)=>w`<circle class="fl__bola" cx=${e} cy=${t} r=${El}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`;function hj(e){let t=fd(e),n=nu.y+El+t*7;return w`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!ud(e)?mj(nu.x,n-El):``}`}var gj=e=>w`
  ${uu.map(([t,n],r)=>w`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${lf}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${du.map((t,n)=>w`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${fu.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${of}
  </g>
  <g transform=${`translate(${pu.x} ${pu.y})`}>${cf(e.acesa)}</g>
  ${cu.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return w`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${lu-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${af(r,i)}</g>`})}`;function _j(e){H===null&&oj(e);let t=H,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!ud(n)?`Segure e solte para lançar`:null);return C`<main class="jg fl" data-jogo="fliperama">
    ${R(`#/fliperama`,`Menu`,`${as(n.pontos)} pontos`,`Bola ${dd(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${uj}
      @pointerup=${e=>lj(e.pointerId)}
      @pointercancel=${e=>lj(e.pointerId)}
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
          ${fb([],()=>uf)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${fb([],()=>fj)} ${gj(n)} ${hj(n)} ${pj(n)}
          ${n.bolas.map(e=>mj(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??T}</p>
      </div>
      ${ud(n)?T:C`<div class="fl__botoes">
              <span class="fl__botao" ?data-apertado=${n.palhetas.esquerda.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M15 5 L7 12 L15 19 Z"></path></svg
              ></span>
              <span @pointerdown=${e=>e.stopPropagation()}>
                ${B(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
              </span>
              <span class="fl__botao" ?data-apertado=${n.palhetas.direita.apertada} aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M9 5 L17 12 L9 19 Z"></path></svg
              ></span>
            </div>`}
    </div>
    ${ud(n)?V(`Acabaram as bolas`,`${as(n.pontos)} pontos na velocidade ${_u[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>oj(e)):T}
  </main>`}var vj={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},yj={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?_j(t):dj(t),esquecer:rj,tecla:e=>{let t=vj[e.toLowerCase()];return t!==void 0&&(nj.has(e.toLowerCase())||cj(e.toLowerCase(),t),!0)},teclaSolta:e=>lj(e.toLowerCase())},bj=`jogos_frutas_partida`,xj=`jogos_frutas_recordes`;function Sj(){let e=k(bj);return e===null?null:{...e,sacode:e.sacode??0,recarga:e.recarga??0,socorreu:e.socorreu??!1}}var Cj=e=>A(bj,e),wj=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],Tj=wj.length-1,Ej=5,eM=100,tM=-10,nM=5,rM=6,iM=28e-5,aM=.22,oM=.35,sM=160,cM=500,lM=3e3,uM=.5,dM=.008,fM=3,pM=1e3,mM=4,hM=7e-4,gM=3e-4,_M=600,vM=.0015,yM=e=>{let t=wj[e.tipo];return e.cresce<=0?t:t-(t-(wj[e.tipo-1]??t))*(e.cresce/sM)},bM=e=>e===Tj?eM:(e+1)*(e+2)/2,xM=e=>({frutas:[],vez:0,proxima:N(Ej,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,sacode:0,recarga:0,socorreu:!1,acabou:!1}),SM=(e,t,n)=>Math.min(n,Math.max(t,e));function CM(e,t){let n=wj[e.vez];e.mao=SM(t,n,100-n)}function wM(e){let t=wj[e.vez];return e.frutas.every(n=>n.vy>dM||Math.hypot(n.x-e.mao,n.y-11)>(t+yM(n))*.9)}function TM(e,t){if(e.acabou||e.espera>0||e.sacode>0||(CM(e,e.mao),!wM(e)))return!1;let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:SM(n,wj[e.vez],100-wj[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=N(Ej,t),CM(e,e.mao),e.espera=cM,e.quieta=0,e.recarga=Math.max(0,e.recarga-1),!0}var EM=e=>!e.acabou&&e.sacode===0&&e.recarga===0&&e.frutas.length>0,eN=e=>e.sacode===0?0:Math.sin((1-e.sacode/pM)*Math.PI*2*mM),tN=e=>Math.max(0,...e.frutas.map(e=>e.acima));function nN(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=n,u=(e.f.x-e.x)*c+(e.f.y-e.y)*l-e.r*(e.f.a-e.a);t!==null&&(u-=(t.f.x-t.x)*c+(t.f.y-t.y)*l+t.r*(t.f.a-t.a));let d=oM*s,f=SM(u/(3*(a+o)),-d,d);e.f.x-=c*f*a,e.f.y-=l*f*a,e.f.a+=2*f*a/e.r,t!==null&&(t.f.x+=c*f*o,t.f.y+=l*f*o,t.f.a+=2*f*o/t.r)}function rN(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?nN(n,t,0,-1,o):nN(n,t,i/c,a/c,o-c)}n.f.x<n.r&&nN(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&nN(n,null,-1,0,n.f.x-(100-n.r)),n.f.y<n.r+tM&&nN(n,null,0,1,n.r+tM-n.f.y),n.f.y>140-n.r&&nN(n,null,0,-1,n.f.y-(140-n.r))}}function iN(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>yM(a)+yM(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=bM(a.tipo),a.tipo!==Tj&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:sM,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}function aN(e){e.espera=Math.max(0,e.espera-nM);let t=eN(e),n=e.sacode===0?0:(1-t*t)*gM;e.sacode=Math.max(0,e.sacode-nM);let r=e.frutas.map(e=>{let r={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-nM),e.vx+=t*hM*nM,e.vy+=(iM-n)*nM,e.x+=e.vx*nM,e.y+=e.vy*nM,e.a+=e.va*nM;let i=yM(e);return{f:e,r:i,peso:i*i,...r}});for(let e=0;e<rM;e+=1)rN(r);let i=0;for(let{f:e,r:t,x:n,y:a,a:o}of r){e.x=SM(e.x,t,100-t),e.y=SM(e.y,t+tM,140-t),e.vx=(e.x-n)/nM,e.vy=(e.y-a)/nM,e.va=(e.a-o)/nM*.995;let r=Math.hypot(e.vx,e.vy);r>aM&&(e.vx*=aM/r,e.vy*=aM/r),i=Math.max(i,r)}let a=e.sacode===0&&i<dM&&r.every(({f:e})=>e.cresce===0);for(let{f:t,r:n}of r)t.y-n>=24?t.acima=0:e.sacode===0&&(t.acima+=a?nM:nM*uM);let o=iN(e),s=tN(e);if(e.sacode===0&&s===0)e.socorreu=!1;else if(o.length===0&&s>=3e3&&(a||s>=3e3*fM)){if(e.socorreu)e.acabou=!0;else{e.socorreu=!0,e.sacode=pM;for(let t of e.frutas)t.acima=0}}return e.quieta=o.length===0&&i<vM&&e.frutas.every(e=>e.acima===0)?e.quieta+nM:0,o}var oN=e=>!e.acabou&&(e.espera>0||e.sacode>0||e.frutas.length>0&&e.quieta<_M);function sN(e,t){let n=[];for(e.sobra+=t;e.sobra>=nM&&oN(e);)e.sobra-=nM,n.push(...aN(e));return oN(e)||(e.sobra=0),n}var cN=`caixote`,lN=4,uN=500,dN=null,fN=!1,pN=null;function mN(){pN?.parar(),dN=pN=null,fN=!1}function hN(e,t,n){if(!oN(e))return;let r=sN(e,t);e.acabou&&(fN=bh(xj,cN,e.pontos)),(r.length>0||e.acabou)&&Cj(e),(fN||r.some(e=>e>=Tj-1))&&L(),n()}function gN(e){mN(),Cj(xM(Math.random)),b(`frutas/jogar`),e()}function _N(e,t){dN===null||dN.acabou||(CM(dN,e),t())}function vN(e){dN!==null&&TM(dN,Math.random)&&(Cj(dN),e())}function yN(e){var t;dN!==null&&(t=dN,EM(t)&&(t.sacode=pM,t.recarga=12,t.quieta=0,1))&&(Cj(dN),e())}function bN(e){if(e.acabou)return null;if(e.sacode>0)return e.socorreu?`Última chance: sacudindo!`:null;let t=tN(e);if(t<uN)return null;let n=Math.max(1,Math.ceil((lM-t)/1e3));return e.socorreu?`Ainda passa da linha: ${n}`:`Passou da linha: ${n}`}function xN(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var SN=()=>C`<div
    class="ft__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${hf.map(e=>e.nome).join(`, `)}.`}
  >
    ${fb([],()=>hf.map((e,t)=>gf(t)))}
  </div>`;function CN(e){let t=Sj(),n=M(xj)[cN];return z({jogo:`frutas`,classe:`ft`,nome:`Frutas`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Sacuda o caixote para elas se ajeitarem. Se passarem da linha e não descerem nem sacudindo, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/frutas/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>gN(e)}],extra:SN()})}var wN=(e,t,n,r,i)=>w`<use
    href=${`#ft-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`;function TN(e){let t=dN??function(e){let t=Sj()??xM(Math.random);return dN=t,pN=s6(n=>hN(t,n,e),e),t}(e),n=bN(t),r=wM(t),i=cy()?0:-eN(t);return C`<main class="jg ft" data-jogo="frutas">
    ${R(`#/frutas`,`Menu`,`${t.pontos} pontos`,C`<span class="ft__proxima" role="img" aria-label=${`Depois: ${hf[t.proxima]?.nome}`}
        >Depois ${gf(t.proxima)}</span
      >`)}
    <div class="ft__lugar" style=${`transform:translateX(${i}%) rotate(${i*.7}deg)`}>
    <svg
      class="ft__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${hf[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      ?data-sacudindo=${t.sacode>0}
      @pointerdown=${t=>_N(xN(t),e)}
      @pointermove=${t=>_N(xN(t),e)}
      @pointerup=${t=>{_N(xN(t),e),vN(e)}}
    >
      <defs>
        ${fb([],()=>hf.map((e,t)=>w`<g id=${`ft-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="ft__limite" ?data-perigo=${n!==null} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0||t.sacode>0?T:w`<line class="ft__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              <g opacity=${r?1:.4}>${wN(t.vez,t.mao,11,wj[t.vez],0)}</g>`}
      ${t.frutas.map(e=>wN(e.tipo,e.x,e.y,yM(e),e.a))}
    </svg>
    <p class="ft__recado" role="status" ?data-vazio=${n===null}>${n??T}</p>
    </div>
    ${t.acabou?V(`O caixote encheu`,`${t.pontos} pontos${fN?`, o seu recorde`:``}. A maior fruta: ${hf[t.maior]?.nome}.`,`De novo`,()=>gN(e)):C`<div class="ft__pe jg__largura">
            ${SN()}
            ${B(`sacudir`,t.recarga===0?`Sacudir`:`Sacudir em ${t.recarga}`,()=>yN(e),{desligado:!EM(t)})}
          </div>`}
  </main>`}var EN={id:`frutas`,nome:`Frutas`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?TN(t):CN(t),esquecer:mN,tecla:(e,t)=>{if(dN===null||dN.acabou||e===` `&&document.activeElement?.matches(`a, button`))return!1;if(e===` `||e===`ArrowDown`)vN(t);else if(e.toLowerCase()===`s`)yN(t);else if(e===`ArrowLeft`)_N(dN.mao-lN,t);else if(e===`ArrowRight`)_N(dN.mao+lN,t);else return!1;return!0}},eP=`jogos_kobijong_partida`,tP=`jogos_kobijong_opcoes`,nP=`jogos_kobijong_tempos`,rP={relogio:!0,marcarPresas:!0,fundo:`musgo`},iP=()=>k(eP),aP=e=>A(eP,e),oP=()=>({...rP,...k(tP)}),sP=e=>A(tP,e);function cP(e){return new Set(e.fora.flat())}function lP(e){return e.faces.length-e.fora.length*2}function uP(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function dP(e,t){return e.flatMap((n,r)=>uP(e,t,r)?[r]:[])}function fP(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function pP(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=dP(e,r);if(t.length<2)break;let a=[fP(t,n),fP(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function mP(e,t){let n=pP(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(fP(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function hP(e,t){let n=new Map;for(let r of dP(e,cP(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function gP(e,t,n){let r=cP(t),i=pP(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=fP(a,n);t.faces[e]=i,t.faces[r]=i}return i}function _P(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var vP=_P([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),yP=_P([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),bP=_P([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),xP=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:vP},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:yP},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:bP}];function SP(e){let t=xP.find(t=>t.id===e)??xP[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var CP=.65,wP=null,TP=[],EP=``,eF=!1;function tF(){wP=null,TP=[],EP=``,eF=!1}function nF(e,t){let{mesa:n}=mP(SP(e).posicoes,Math.random);aP({tabuleiro:e,mesa:n,segundos:0}),tF(),b(`kobijong/jogar`),t()}var rF=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],iF=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function aF(e){let t=oP(),n=iP(),r=M(nP),i=n=>{sP({...t,...n}),e()};return z({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&lP(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${SP(n.tabuleiro).nome}, ${lP(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:xP.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${j(n)}`,escolher:()=>nF(t.id,e)}}),extra:C`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${iF.map(([e,n])=>vy(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${rF.map(([e,n])=>C`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}function oF(e,t){let{posicoes:n}=SP(e.tabuleiro);TP=[],EP=``,uP(n,cP(e.mesa),t)?wP===t?wP=null:wP===null||!function(e,t,n,r){return function(e,t,n,r){let i=cP(t);return n!==r&&t.faces[n]===t.faces[r]&&uP(e,i,n)&&uP(e,i,r)}(e,t,n,r)?(t.fora.push([n,r]),!0):!1}(n,e.mesa,wP,t)?wP=t:(dy(...[wP,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),wP=null,lP(e.mesa)===0&&(eF=yh(nP,e.tabuleiro,e.segundos),L())):EP=`Essa peça está presa.`}function sF(e,t,n){let{posicoes:r}=SP(e.tabuleiro),i=cP(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*CP,s=(Math.max(...r.map(e=>e.y))+2)*2+a*CP,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return C`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=g4[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return T;let f=uP(r,i,u),p=(a-l.z)*CP;return C`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${wP===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${TP.includes(u)}
        @click=${()=>{oF(e,u),aP(e),n()}}
      >
        ${py(d.svg)}
      </button>`})}
  </div>`}function cF(e,t){let n=oP(),r=SP(e.tabuleiro),i=lP(e.mesa),a=i>0&&hP(r.posicoes,e.mesa)===null,o=n=>()=>{wP=null,TP=[],EP=``,n(),aP(e),t()};return C`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${R(`#/kobijong`,`Menu`,r.nome,C`<span data-restam=${i}>${P(i,`peça`,`peças`)}</span>${n.relogio?C`<br />${j(e.segundos)}`:T}`)}
    ${i===0?V(`Mesa limpa!`,`Em ${j(e.segundos)}${eF?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>nF(e.tabuleiro,t)):C`${sF(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:EP}
            </p>
            <div class="jg__acoes jg__largura">
              ${B(`desfazer`,`Desfazer`,o(()=>(e.mesa.fora.pop(),void 0)),{desligado:e.mesa.fora.length===0})}
              ${B(`dica`,`Dica`,o(()=>{TP=hP(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${B(`embaralhar`,`Embaralhar`,o(()=>{gP(r.posicoes,e.mesa,Math.random)===null&&(EP=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}var lF=`jogos_ladrilhos_partida`,uF=`jogos_ladrilhos_recordes`,dF=()=>k(lF),fF=e=>A(lF,e),pF=[[`#`,[3,1,1]],[`##`,[6,3,2]],[`###`,[6,5,4]],[`##/#.`,[6,5,3]],[`##/##`,[5,5,4]],[`####`,[3,5,5]],[`###/#..`,[3,4,5]],[`###/..#`,[3,4,5]],[`###/.#.`,[2,4,5]],[`##./.##`,[1,3,4]],[`.##/##.`,[1,3,4]],[`#####`,[0,3,5]],[`###/###`,[0,3,5]],[`###/#../#..`,[0,3,5]],[`###/###/###`,[0,2,4]],[`###/.#./.#.`,[0,0,2]],[`.#./###/.#.`,[0,0,2]]],mF=e=>Array.from({length:e[0]?.length??0},(t,n)=>e.map(e=>e[n]).reverse().join(``));function hF(e){let t=new Set,n=e.split(`/`);for(let e=0;e<4;e+=1)t.add(n.join(`/`)),n=mF(n);return[...t]}function gF(e){let t=e.split(`/`),n=t.flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[t*8+n]:[]));return{largura:t[0]?.length??0,altura:t.length,casas:n}}var _F=pF.map(([e])=>hF(e).map(gF)),vF=_F.flat(),yF=0,bF=e=>vF[e];function xF(e,t,n){let{largura:r,altura:i,casas:a}=bF(t);return n%8+r>8||Math.floor(n/8)+i>8?!1:a.every(t=>e[n+t]===0)}function SF(e,t){let n=[];for(let r=0;r<64;r+=1)xF(e,t,r)&&n.push(r);return n}function CF(e){let t=new Set,n=0;for(let r=0;r<8;r+=1){let i=Array.from({length:8},(e,t)=>r*8+t),a=Array.from({length:8},(e,t)=>t*8+r);for(let r of[i,a])if(!r.some(t=>e[t]===0)){n+=1;for(let e of r)t.add(e)}}return{casas:[...t],fileiras:n}}function wF(e,t,n,r){let i=[...e];for(let e of bF(t).casas)i[n+e]=r;return i}function TF(e){let{casas:t,fileiras:n}=CF(e);for(let n of t)e[n]=0;return n}var EF=1500;function eI(e,t){let n=0,r=(e,t)=>{if(t.length===0)return!0;for(let[i,a]of t.entries()){if(t.indexOf(a)<i)continue;let o=t.filter((e,t)=>t!==i);for(let t of SF(e,a)){if(o.length===0)return!0;if((n+=1)>EF)return!1;let i=wF(e,a,t,1);if(TF(i),r(i,o))return!0}}return!1};return r(e,t)}function tI(e,t){let n={facil:0,medio:1,dificil:2}[e],r=pF.map(([,e])=>e[n]),i=N(r.reduce((e,t)=>e+t,0),t)+1,a=_F[r.findIndex(e=>(i-=e)<=0)];return vF.indexOf(a[N(a.length,t)])}var nI=12;function rI(e,t,n){for(let r=0;;r+=1){let i=Math.floor(r/nI),a=Array.from({length:3},(e,r)=>r<i?yF:tI(t,n));if(!(i<3&&!eI(e,a)))return a.map(e=>({forma:e,cor:1+N(6,n)}))}}function iI(e,{i:t,casa:n},r){let i=e.mao[t];if(e.acabou||!i||!xF(e.parede,i.forma,n))return null;let a=wF(e.parede,i.forma,n,i.cor),{casas:o,fileiras:s}=CF(a),c=o.map(e=>({casa:e,cor:a[e]}));for(let e of o)a[e]=0;let l=s>0&&a.every(e=>e===0);e.sequencia=s>0?Math.min(e.sequencia+1,5):0;let u=bF(i.forma).casas.length+5*s*(s+1)*e.sequencia+(l?100:0);return e.pontos+=u,e.parede=a,e.mao[t]=null,e.mao.every(e=>e===null)&&(e.mao=rI(a,e.nivel,r)),e.acabou=!e.mao.some(e=>e!==null&&SF(a,e.forma).length>0),{saem:c,fileiras:s,pontos:u,limpou:l}}function aI(e){let t=0;for(let n=0;n<64;n+=1){let r=e[n]===0;n%8<7&&r!==(e[n+1]===0)&&(t+=1),n<56&&r!==(e[n+8]===0)&&(t+=1)}return t}function oI(e){let t=e.mao.flatMap((t,n)=>t===null?[]:SF(e.parede,t.forma).map(r=>{let i=wF(e.parede,t.forma,r,1),a=TF(i),o=i.filter(e=>e!==0).length;return{i:n,casa:r,parede:i,nota:a*6-aI(i)-o/2}}));t.sort((e,t)=>t.nota-e.nota);let n=t.find(({i:t,parede:n})=>eI(n,e.mao.flatMap((e,n)=>e===null||n===t?[]:[e.forma])))??t[0];return n===void 0?null:{i:n.i,casa:n.casa}}var sI={facil:{nome:`Fácil`,detalhe:`peças pequenas`},medio:{nome:`Médio`,detalhe:`de todo tamanho`},dificil:{nome:`Difícil`,detalhe:`peças grandes`}},U=12,cI=8*U,lI=4,uI=cI+22,dI=cI/3,fI=cI+8,pI=uI+20+lI,mI=({largura:e,altura:t})=>Math.min(.72,(dI-3)/(Math.max(e,t)*U)),hI=12,gI=3,_I=1.1,vI=700,yI=null,bI=null,xI=null,SI=null,CI=null,wI,TI=``,EI=!1;function eL(){CI=SI=xI=bI=yI=null,clearTimeout(wI),TI=``,EI=!1}function tL(e,t){fF(function(e,t){let n=Array.from({length:64},()=>0);return{nivel:e,parede:n,mao:rI(n,e,t),pontos:0,sequencia:0,dicas:3,acabou:!1}}(e,Math.random)),eL(),b(`ladrilhos/jogar`),t()}var nL=e=>vF[e.forma];function rL(e,t){if(e.limpou)return`Parede limpa! Mais ${e.pontos} pontos.`;if(e.fileiras===0)return``;let n=t.sequencia>1?` Sequência de ${t.sequencia}!`:``;return`${P(e.fileiras,`fileira`,`fileiras`)}: mais ${e.pontos} pontos.${n}`}function iL(e,t,n){let r=iI(e,t,Math.random);if(r===null)return;let i=(CI?.vez??0)+1;SI=xI=bI=null,TI=rL(r,e),CI={...r,vez:i},clearTimeout(wI),wI=setTimeout(()=>{CI=null,n()},vI),e.acabou&&(EI=bh(uF,e.nivel,e.pontos)),(EI||r.limpou)&&L(),fF(e),n()}function aL(e,t,n,r){let i=e.mao[t];if(!i)return null;let{largura:a,altura:o}=nL(i),s=n/U-a/2,c=r/U-o/2,l=null,u=_I;for(let n of SF(e.parede,i.forma)){let e=Math.hypot(n%8-s,Math.floor(n/8)-c);e>=u||(u=e,l={i:t,casa:n})}return l}function oL(e){let t=e.currentTarget.getBoundingClientRect(),n=fI/t.width;return[(e.clientX-t.left)*n-lI,(e.clientY-t.top)*n-lI]}var sL=(e,t,n)=>n.pointerType===`mouse`?t:t-hI-nL(e).altura*U/2;function cL(e,t,n){if(e.acabou||t.button!==0||!t.isPrimary)return;let[r,i]=oL(t);if(i>cI+lI){let n=Math.min(Math.max(Math.floor(r/dI),0),2);if(!e.mao[n])return;t.currentTarget.setPointerCapture(t.pointerId),yI={i:n,x0:r,y0:i,x:r,y:i,andou:!1};return}if(bI===null){TI=`Arraste uma peça do balcão até a parede.`,n();return}let a=lL(e,r,i)??aL(e,bI,r,i);a===null?(TI=`Aí esta peça não cabe.`,n()):iL(e,a,n)}function lL(e,t,n){let r=SI===null?null:e.mao[SI.i];if(SI===null||!r||SI.i!==bI)return null;let{largura:i,altura:a}=nL(r),o=Math.floor(t/U)-SI.casa%8,s=Math.floor(n/U)-Math.floor(SI.casa/8);return o>=0&&s>=0&&o<i&&s<a?SI:null}function uL(e,t,n){let r=yI===null?null:e.mao[yI.i];if(yI===null||!r||!t.isPrimary)return;let[i,a]=oL(t),o=yI.andou||Math.hypot(i-yI.x0,a-yI.y0)>gI;o&&(SI=xI=bI=null,TI=``),yI={...yI,andou:o,x:i,y:sL(r,a,t)},n()}function dL(e,t){let n=yI;if(yI=null,n!==null){if(!n.andou)bI=bI===n.i?null:n.i,SI=xI=null,TI=bI===null?``:`Agora toque na parede, ou arraste a peça até lá.`;else{let r=aL(e,n.i,n.x,n.y);if(r!==null){iL(e,r,t);return}}t()}}function fL(e){let t=dF(),n=M(uF);return z({jogo:`ladrilhos`,classe:`lj`,nome:`Ladrilhos`,regra:`Arraste as peças para a parede. A fileira cheia sai, deitada ou em pé, e abre espaço. Complete várias de uma vez, ou em jogadas seguidas, para valer mais. As peças não viram, e acaba quando nenhuma cabe.`,continuar:t!==null&&!t.acabou&&t.pontos>0?{href:`#/ladrilhos/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:Object.keys(sI).map(t=>{let r=n[t];return{id:t,nome:sI[t].nome,detalhe:r===void 0?sI[t].detalhe:`recorde: ${r}`,escolher:()=>tL(t,e)}})})}var pL=(e,t,n)=>w`<use href=${`#lj-${e}`} transform=${`translate(${t} ${n}) scale(${U/100})`}></use>`,mL=(e,t)=>pL(e,(t%8+.5)*U,(Math.floor(t/8)+.5)*U);function hL(e){let{largura:t,altura:n,casas:r}=nL(e);return w`<g transform=${`translate(${-t*U/2} ${-n*U/2})`}>
    ${r.map(t=>mL(e.cor,t))}</g>`}function gL(e,t,n){if(t===null||!n)return T;let{largura:r,altura:i,casas:a}=nL(n),o=t.casa%8*U,s=Math.floor(t.casa/8)*U,c=xF(e.parede,n.forma,t.casa);return w`${(c?CF(wF(e.parede,n.forma,t.casa,n.cor)).casas:[]).map(e=>w`<rect class="lj__cheia" x=${e%8*U} y=${Math.floor(e/8)*U}
      width=${U} height=${U}></rect>`)}
  <g class="lj__sombra" data-casa=${t.casa} ?data-dica=${t===SI} ?data-nao=${!c}
    transform=${`translate(${o} ${s})`}>
    <rect class="lj__alvo" width=${r*U} height=${i*U}></rect>
    ${a.map(e=>mL(n.cor,e))}
  </g>`}var _L=e=>w`${e.saem.map(({casa:e,cor:t})=>w`<g class="lj__sai" style=${`--espera:${(e%8+Math.floor(e/8))*18}ms`}
        >${mL(t,e)}</g>`)}${e.fileiras===0?T:w`<text class="lj__ganho" x=${cI/2} y=${cI/2}>+${e.pontos}</text>`}`,vL=Array.from({length:64},(e,t)=>w`<rect class="lj__vazia" x=${t%8*U+.4}
    y=${Math.floor(t/8)*U+.4} width=${11.2} height=${11.2} rx="1.8"></rect>`);function yL(e,t){let n=yI?.andou?yI:null,r=n===null?null:e.mao[n.i],i=n===null?bI===null||xI===null?SI:{i:bI,casa:xI}:aL(e,n.i,n.x,n.y),a=e.parede.filter(e=>e!==0).length;return C`<main class="jg lj" data-jogo="ladrilhos">
    ${R(`#/ladrilhos`,`Menu`,`${e.pontos} pontos`,e.sequencia>1?C`<span class="lj__sequencia">×${e.sequencia}</span>`:T)}
    <svg
      class="lj__quadro jg__toque"
      style=${`--razao:${fI/pI}`}
      viewBox="${-4} ${-4} ${fI} ${pI}"
      role="img"
      aria-label=${`A parede: ${a} de 64 casas com ladrilho.`}
      data-ocupadas=${a}
      @pointerdown=${n=>cL(e,n,t)}
      @pointermove=${n=>uL(e,n,t)}
      @pointerup=${()=>dL(e,t)}
      @pointercancel=${()=>{yI=null,t()}}
    >
      <defs>${fb([],()=>yf.map((e,t)=>w`<g id=${`lj-${t+1}`}>${e}</g>`))}</defs>
      <rect class="lj__moldura" x="-3" y="-3" width=${cI+6} height=${cI+6} rx="4"></rect>
      ${vL}${e.parede.map((e,t)=>e===0?T:mL(e,t))}
      ${gL(e,i,i===null?null:e.mao[i.i])}
      ${CI===null||cy()?T:Ta(CI.vez,_L(CI))}
      <rect class="lj__balcao" x="-3" y=${cI+5} width=${cI+6} height="35" rx="4"></rect>
      ${e.mao.map((t,r)=>{if(t===null||n!==null&&n.i===r)return T;let i=(r+.5)*dI;return w`<g class="lj__peca" data-i=${r} ?data-escolhida=${bI===r}
          ?data-presa=${SF(e.parede,t.forma).length===0}>
          <rect class="lj__vaga" x=${i-dI/2+1} y=${uI-15.5} width=${dI-2} height="32" rx="4"></rect>
          <g transform=${`translate(${i} ${uI+.5}) scale(${mI(nL(t))})`}>${hL(t)}</g></g>`})}
      ${n===null||!r?T:w`<g class="lj__levada" transform=${`translate(${n.x} ${n.y})`}>${hL(r)}</g>`}
    </svg>
    ${e.acabou?V(`Não cabe mais nenhuma`,`${e.pontos} pontos${EI?`, o seu recorde`:``}.`,`De novo`,()=>tL(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${TI}</p>
            <div class="jg__acoes jg__largura">
              ${B(`dica`,e.dicas===0?`As dicas acabaram`:`Dica (${e.dicas})`,()=>function(e,t){(SI=oI(e))!==null&&(bI=SI.i,xI=null,--e.dicas,TI=`Toque na sombra, e a peça vai para lá.`,fF(e),t())}(e,t),{desligado:e.dicas===0})}
            </div>`}
  </main>`}var bL={id:`ladrilhos`,nome:`Ladrilhos`,frase:`Encaixe as peças na parede e feche fileiras inteiras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?dF():null;return n===null?fL(t):yL(n,t)},esquecer:eL,tecla:function(e,t){let n=dF();if(n===null||n.acabou)return!1;let r=Number(e)-1;if(e!==` `&&Number.isInteger(r)&&n.mao[r])return bI=r,SI=null,xI=SF(n.parede,n.mao[r].forma)[0]??0,t(),!0;let i=bI===null?null:n.mao[bI];if(bI===null||!i)return!1;let a=xI??SI?.casa??0,o=wv(e);if(o!==null){let{largura:e,altura:n}=nL(i),r=Sv(a,o,8,8)??a;return xI=r%8+e<=8&&Math.floor(r/8)+n<=8?r:a,SI=null,t(),!0}return e!==`Enter`&&e!==` `||document.activeElement?.matches(`a, button`)?!1:(xF(n.parede,i.forma,a)?iL(n,{i:bI,casa:a},t):(TI=`Aí esta peça não cabe.`,t()),!0)}},xL=`jogos_mancala_partida`,SL=`jogos_mancala_vitorias`,CL=()=>k(xL),wL=e=>A(xL,e),TL=14,W=e=>e===0?6:13,EL=e=>Array.from({length:6},(t,n)=>n+(e===0?0:7)),eR=e=>+(e===0),tR=e=>12-e,nR=e=>({modo:e,lugares:Array.from({length:TL},(e,t)=>t===W(0)||t===W(1)?[]:Array.from({length:4},(e,n)=>(t-+(t>6))*4+n)),vez:0,acabou:!1,ultima:null,historico:[]}),rR=(e,t)=>(e.lugares[W(t)]??[]).length,iR=(e,t)=>!e.acabou&&EL(e.vez).includes(t)&&(e.lugares[t]??[]).length>0;function aR(e,t,n){let r=W(eR(n)),i=[];for(let n=e;i.length<t;)(n=(n+1)%TL)!==r&&i.push(n);return i}function oR(e,t){if(!iR(e,t))return null;let n=e.vez;e.historico.push({lugares:e.lugares,vez:n});let r=e.lugares.map(e=>[...e]),i=r[t];r[t]=[];let a=aR(t,i.length,n);i.forEach((e,t)=>r[a[t]]?.push(e));let o=a.at(-1),s=r[W(n)],c=tR(o),l=null;if(EL(n).includes(o)&&r[o]?.length===1&&(r[c]??[]).length>0){l=[o,c];for(let e of l)s.push(...r[e]),r[e]=[]}let u=[0,1].some(e=>EL(e).every(e=>r[e]?.length===0));if(u)for(let e of[0,1])for(let t of EL(e))r[W(e)]?.push(...r[t]),r[t]=[];let d=!u&&o===W(n);return e.lugares=r,e.acabou=u,e.ultima=t,d||(e.vez=eR(n)),{cova:t,caminho:a,repete:d,tomou:l,varreu:u}}function sR(e){let t=rR(e,0)-rR(e,1);return t===0?null:t>0?0:1}function cR(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.lugares=t.lugares,e.vez=t.vez,e.acabou=!1,e.ultima=null,e.modo===`dupla`||e.vez===0))return}}var lR=e=>e.lugares.map(e=>e.length);function uR(e,t,n){let r=[...e],i=W(eR(n)),a=r[t],o=t;for(r[t]=0;a>0;)(o=(o+1)%TL)!==i&&(r[o]=r[o]+1,--a);let s=n===0?0:7,c=W(n);if(o>=s&&o<s+6&&r[o]===1){let e=tR(o);r[e]>0&&(r[c]=r[c]+1+r[e],r[o]=0,r[e]=0)}let l=0,u=0;for(let e=0;e<6;e+=1)l+=r[e],u+=r[e+6+1];if(l>0&&u>0)return{contas:r,vez:o===c?n:eR(n)};r[6]+=l,r[13]+=u;for(let e=0;e<6;e+=1)r[e]=0,r[e+6+1]=0;return{contas:r,vez:null}}function dR(e,t,n,r,i,a){a.nos+=1;let o=e[6]-e[13];if(t===null)return o*100;if(n<=0||a.nos>a.teto)return o;let s=t===0?0:7,c=t===0?-1/0:1/0,[l,u]=[r,i];for(let r=5;r>=0;--r){let i=s+r;if(e[i]===0)continue;let o=uR(e,i,t),d=dR(o.contas,o.vez,n-1,l,u,a);if(t===0?(c=Math.max(c,d),l=Math.max(l,c)):(c=Math.min(c,d),u=Math.min(u,c)),l>=u)break}return c}var fR=.5,pR={facil:1,medio:3},mR=6e4,hR=16;function gR(e,t,n,r,i){let a=t===0?1:-1,o=null,s=-1/0;for(let c of n){let n=uR(e,c,t),l=a*dR(n.contas,n.vez,r-1,-1/0,1/0,i);if(i.nos>i.teto)return null;l>s&&([o,s]=[c,l])}return o}function _R(e,t,n,r){let i=EL(t).filter(t=>e[t]!==0);if(i.length<2)return i[0]??null;let a=N(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<fR)return o[0]??null;let s={nos:0,teto:mR};if(n!==`dificil`)return gR(e,t,o,pR[n],s);let c=o[0]??null;for(let n=2;n<=hR;n+=1){let r=gR(e,t,o,n,s);if(r===null)break;c=r}return c}var vR={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},yR=220,bR=44,xR=74,SR=xR+bR*6+66,CR=62,wR=158,TR=230,ER=650,ez=null,tz,nz,rz=null,iz=``;function az(){clearTimeout(tz),clearTimeout(nz),nz=void 0,rz=ez=null,iz=``}function oz(e,t){wL(nR(e)),az(),b(`mancala/jogar`),t()}var sz=e=>e.modo!==`dupla`&&e.vez===1,cz=e=>{if(e===W(0))return[yR/2,SR-33];if(e===W(1))return[yR/2,33];let[t,n]=e<6?[CR,e]:[wR,12-e];return[t,xR+bR*(n+.5)]};function lz(e,t,n){let r=e.map(e=>[...e]),i=r[t.cova];r[t.cova]=[];let a=e=>({lugares:r.map(e=>[...e]),mao:[...i],sobre:e}),o=[a(t.cova)];for(let e of t.caminho)r[e]?.push(i.shift()),o.push(a(e));if(t.tomou!==null){for(let e of t.tomou)r[W(n)]?.push(...r[e]),r[e]=[];o.push(a(W(n)),a(W(n)))}return o}var uz=(e,t)=>e.modo===`dupla`?t===0?`O lado esquerdo`:`O lado direito`:`O Elefante`;function dz(e,t,n,r){let i=n===0&&e.modo!==`dupla`;if(t.tomou!==null){let t=P(r,`semente`,`sementes`);return i?`Você levou ${t}!`:`${uz(e,n)} levou ${t}.`}return t.repete?i?`Caiu no seu pote: jogue de novo!`:`${uz(e,n)} joga de novo.`:``}function fz(e,t,n){let r=e.vez,i=e.lugares,a=oR(e,t);if(a===null)return;rz=null,iz=``;let o=e.acabou&&sR(e)===0&&e.modo!==`dupla`;if(o){let t=M(SL);A(SL,{...t,[e.modo]:(t[e.modo]??0)+1})}wL(e);let s=lz(i,a,r),c=a.tomou===null?0:(s.at(-1)?.lugares[W(r)]??[]).length-(s.at(-3)?.lugares[W(r)]??[]).length,l=()=>{ez=null,iz=dz(e,a,r,c),(o||e.acabou&&e.modo===`dupla`&&sR(e)!==null)&&L(),n()};if(cy()){l();return}let u=e=>{(ez=s[e]??null)===null?l():(n(),tz=setTimeout(()=>u(e+1),TR))};u(0)}function pz(e,t){!e.acabou&&sz(e)&&ez===null&&nz===void 0&&(nz=setTimeout(()=>{if(nz=void 0,e.modo===`dupla`)return;let n=_R(lR(e),e.vez,e.modo,Math.random);n!==null&&fz(e,n,t)},ER))}function mz(e,t,n){e.acabou||ez!==null||sz(e)||(iR(e,t)?fz(e,t,n):(iz=EL(e.vez).includes(t)?`Esta cova está vazia.`:`As suas covas são as da ${e.vez===0?`esquerda`:`direita`}.`,n()))}function hz(e){let t=CL(),n=M(SL);return z({jogo:`mancala`,classe:`mc`,nome:`Mancala`,regra:`Toque numa cova sua: as sementes dela caem uma a uma nas seguintes e no seu pote. Se a última cair no pote, você joga de novo. Se cair numa cova sua que estava vazia, leva essa e as da cova em frente. Ganha quem juntar mais.`,continuar:t!==null&&!t.acabou&&t.historico.length>0?{href:`#/mancala/jogar`,texto:`Continuar: ${vR[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(vR).map(t=>{let r=n[t]??0,i=r===0?`o Elefante`:P(r,`vitória`,`vitórias`);return{id:t,nome:vR[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>oz(t,e)}})})}function gz(e,t){let[n,r,i]=e===W(0)||e===W(1)?[26,52,15]:[11,23,10.5],a=t%n,o=Math.sqrt((a+.4)/n),s=a*2.4+e,c=Math.floor(t/n);return[Math.cos(s)*o*r+c*1.5,Math.sin(s)*o*i-c*2.5]}var _z=w`<rect x="2" y="6" width=${216} height=${SR-6} rx="34" fill="#7a3f14"></rect>
  <rect x="2" y="1" width=${216} height=${SR-8} rx="34" fill="#c97a35"></rect>
  <path d="M12 60 V300 M20 44 V330 M200 44 V330 M208 70 V290 M104 90 V320 M116 100 V300" stroke="#b56a29"
    stroke-width="2.5" stroke-linecap="round" fill="none"></path>
  <path class="mc__rumo" d="M110 176 v60 m-8 -9 l8 9 l8 -9"></path>`;function vz(e){let t=new Map;if((ez?.lugares??e.lugares).forEach((e,n)=>{let[r,i]=cz(n);e.forEach((e,a)=>{let[o,s]=gz(n,a);t.set(e,[r+o,i+s,!1])})}),ez!==null){let[e,n]=cz(ez.sobre);ez.mao.forEach((r,i)=>{let a=i*2.4,o=3.6*Math.sqrt(i);t.set(r,[e+Math.cos(a)*o,n-15+Math.sin(a)*o,!0])})}return[...t.keys()].sort((e,t)=>e-t).map(e=>{let[n,r,i]=t.get(e);return w`<g class="mc__semente" ?data-mao=${i}
        style=${`transform:translate(${n.toFixed(1)}px,${r.toFixed(1)}px)`}>${Cf(e)}</g>`})}function yz(e,t,n){let[r,i]=cz(t),a=t<6,o=ez===null&&!sz(e)&&iR(e,t),s=a?`da esquerda`:`da direita`,c=a?t+1:12-t+1;return w`<g class="mc__cova" role="button" tabindex=${o?0:-1} data-cova=${t} data-lado=${+!a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${rz===t}
      ?data-ultima=${e.ultima===t&&ez===null}
      aria-label=${`Cova ${c} ${s}: ${P(n,`semente`,`sementes`)}`}>
    <ellipse class="mc__beira" cx=${r} cy=${i} rx="36" ry="19.5"></ellipse>
    <ellipse class="mc__fundo" cx=${r} cy=${i+1} rx="32" ry="16.5"></ellipse>
    <text class="mc__conta" x=${a?15:205} y=${i+5}>${n}</text>
  </g>`}function bz(e,t){let[n,r]=cz(W(e));return w`<g data-pote=${e} data-quantas=${t}>
    <rect class="mc__beira" data-lado=${e} x=${n-74} y=${r-25} width="148" height="50" rx="25"></rect>
    <rect class="mc__fundo" x=${n-70} y=${r-20} width="140" height="42" rx="21"></rect>
  </g>`}function xz(e,t){let[n,r]=[rR(e,0),rR(e,1)],i=sR(e),a=`${Math.max(n,r)} sementes a ${Math.min(n,r)}.`,[o,s]=i===null?[`Empate`,`Vinte e quatro sementes para cada lado.`]:e.modo===`dupla`?[`${uz(e,i)} ganhou!`,a]:i===0?[`Você ganhou!`,a]:[`O Elefante ganhou`,`${a} Desfazer volta a última jogada, para tentar outro caminho.`];return V(o,s,`Jogar outra`,()=>oz(e.modo,t))}function Sz(e){return ez===null?sz(e)?iz===``?`O Elefante está pensando…`:iz:iz===``?e.modo===`dupla`?`A vez é do lado ${e.vez===0?`esquerdo`:`direito`}.`:`A sua vez: as suas covas são as da esquerda.`:iz:``}function Cz(e,t){pz(e,t);let n=ez?.lugares??e.lugares,r=e=>(n[e]??[]).length,i=e.acabou&&ez===null,a=ez===null&&!sz(e);return C`<main class="jg mc" data-jogo="mancala">
    ${R(`#/mancala`,`Menu`,vR[e.modo],`${r(W(0))} × ${r(W(1))}`)}
    <svg
      class="mc__tabuleiro"
      viewBox="0 0 ${yR} ${SR}"
      role="group"
      aria-label="O tabuleiro. As covas da esquerda descem para o pote de baixo, e as da direita sobem para o de cima."
      data-vez=${e.vez}
      ?data-ocupado=${ez!==null}
      @click=${n=>{let r=n.target.closest(`[data-cova]`);r!==null&&mz(e,Number(r.dataset.cova),t)}}
    >
      ${fb([],()=>_z)} ${bz(1,r(W(1)))} ${bz(0,r(W(0)))}
      ${n.map((t,n)=>n===W(0)||n===W(1)?T:yz(e,n,r(n)))}
      ${vz(e)}
      <g class="mc__placa" transform=${`translate(196 33)`}>
        <text class="mc__conta" y="5">${r(W(1))}</text>
      </g>
      <g class="mc__placa" transform=${`translate(24 ${SR-33})`}>
        <text class="mc__conta" y="5">${r(W(0))}</text>
      </g>
      ${e.modo===`dupla`?T:w`<g class="mc__elefante" ?data-pensa=${sz(e)&&!e.acabou} transform="translate(25 27) scale(0.44)"
              >${xf}</g>`}
    </svg>
    ${i?xz(e,t):C`<p class="jg__aviso jg__largura" role="status">${Sz(e)}</p>`}
    <div class="jg__acoes jg__largura">
      ${B(`desfazer`,`Desfazer`,()=>{az(),cR(e),wL(e),t()},{desligado:e.historico.length===0||e.acabou&&sR(e)===0})}
      ${B(`dica`,`Dica`,()=>{rz=_R(lR(e),e.vez,`dificil`,Math.random),iz=`Experimente a cova acesa.`,t()},{desligado:e.acabou||!a})}
    </div>
  </main>`}var wz={id:`mancala`,nome:`Mancala`,frase:`Semeie cova a cova e encha o pote antes do Elefante.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?CL():null;return n===null?hz(t):Cz(n,t)},esquecer:az,tecla:(e,t)=>{let n=CL();if(n===null)return!1;let r=Number(e);if(e!==` `&&Number.isInteger(r)&&r>=1&&r<=6)return mz(n,n.vez===0?r-1:12-r+1,t),!0;let i=document.activeElement?.closest(`[data-cova]`);return!i||e!==`Enter`&&e!==` `?!1:(mz(n,Number(i.dataset.cova),t),!0)}},Tz=`jogos_memoria_partida`,Ez=`jogos_memoria_recordes`,eB=()=>k(Tz),tB=e=>A(Tz,e),nB={12:3,16:4,24:4},rB=e=>e.achadas.length===e.cartas.length;function iB(e){e.viradas.length===2&&(e.viradas=[])}function aB(e,t){if(iB(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var oB=1200,sB=!1,cB;function lB(){sB=!1,clearTimeout(cB)}function uB(e,t){tB(function(e,t,n){let r=xh(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:xh([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}(e,g4.length,Math.random)),lB(),b(`memoria/jogar`),t()}function dB(e,t,n){if(rB(e))return;clearTimeout(cB);let r=e.achadas.length;aB(e,t),rB(e)&&(sB=yh(Ez,e.tamanho,e.jogadas)),tB(e),e.viradas.length===2&&(cB=setTimeout(()=>{iB(e),tB(e),n()},oB)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{uy(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),rB(e)&&L()})}function fB(e){let t=eB(),n=M(Ez);return z({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!rB(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(nB).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${P(r,`jogada`,`jogadas`)}`,escolher:()=>uB(t,e)}})})}function pB(e,t){let n=nB[e.tamanho],r=e.cartas.length/n;return C`<main class="jg mm" data-jogo="memoria">
    ${R(`#/memoria`,`Menu`,P(e.jogadas,`jogada`,`jogadas`),j(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=g4[n];return C`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>dB(e,r,t)}
        >
          ${a?py(o?.svg??``):vv}
        </button>`})}
    </div>
    ${rB(e)?V(`Todos os pares!`,`Em ${P(e.jogadas,`jogada`,`jogadas`)} e ${j(e.segundos)}${sB?`, o seu recorde`:``}.`,`Jogar outro`,()=>uB(e.tamanho,t)):T}
  </main>`}var mB={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?eB():null;return n===null?fB(t):pB(n,t)},esquecer:lB,bater:()=>{let e=eB();return e===null||rB(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,tB(e),!0)}},hB=`jogos_minas_partida`,gB=`jogos_minas_tempos`,_B=()=>k(hB),vB=e=>A(hB,e),yB={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},bB=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function xB(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var SB=e=>{let{largura:t,altura:n}=yB[e];return Array.from({length:t*n},(e,r)=>xB(r,t,n))};function CB(e,t){let{largura:n,altura:r}=yB[e.nivel],i=new Set(e.minas);return xB(t,n,r).filter(e=>i.has(e)).length}function wB(e,t,n){let{largura:r,altura:i}=yB[e],a=r*i,o=SB(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function TB(e,t,n){let{largura:r,altura:i,minas:a}=yB[e],o=new Set([t,...xB(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=xh(s,n).slice(0,a);if(wB(e,new Set(r),t))return r}}var EB=e=>e.estado===`ganhou`||e.estado===`perdeu`;function eV(e,t){let{largura:n,altura:r,minas:i}=yB[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=xB(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function tV(e,t,n){if(EB(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=TB(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){eV(e,[t]);return}let{largura:r,altura:i}=yB[e.nivel],a=xB(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===CB(e,t)&&eV(e,a)}var nV={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},rV=400,iV=!1,aV=!1,oV,sV=!1;function cV(){clearTimeout(oV)}function lV(){aV=iV=!1,cV()}function uV(e,t){vB(bB(e)),lV(),b(`minas/jogar`),t()}function dV(e,t,n,r){EB(e)||(n?function(e,t){EB(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}(e,t):tV(e,t,Math.random),e.estado===`ganhou`&&(aV=yh(gB,e.nivel,e.segundos),L()),vB(e),r())}function fV(e){let t=_B(),n=M(gB);return z({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${nV[t.nivel]}`}:null,escolhas:Object.keys(yB).map(t=>{let r=n[t];return{id:t,nome:nV[t],detalhe:r===void 0?`${yB[t].minas} minas`:j(r),escolher:()=>uV(t,e)}})})}var pV=C`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,mV=C`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`;function hV(e,t){let{largura:n,altura:r,minas:i}=yB[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return C`<main class="jg cm" data-jogo="minas">
    ${R(`#/minas`,`Menu`,`${i-o.size} minas`,j(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?CB(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return C`<button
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
          @pointerdown=${n=>{sV=!1,cV(),n.pointerType!==`mouse`&&(oV=setTimeout(()=>{sV=!0,dV(e,i,!0,t)},rV))}}
          @pointerup=${cV}
          @pointerleave=${cV}
          @pointercancel=${cV}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&dV(e,i,!0,t)}}
          @click=${()=>{sV||dV(e,i,iV&&!c,t),sV=!1}}
        >
          ${d?mV:u?pV:c&&l>0?l:T}
        </button>`})}
    </div>
    ${EB(e)?V(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${j(e.segundos)}${aV?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>uV(e.nivel,t)):C`<div class="jg__acoes jg__largura">
            ${B(`bandeira`,`Pôr bandeiras`,()=>{iV=!iV,t()},{ligado:iV})}
          </div>`}
  </main>`}var gV={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?_B():null;return n===null?fV(t):hV(n,t)},esquecer:lV,bater:()=>{let e=_B();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,vB(e),!0)}},_V=`jogos_minigolfe_partida`,vV=`jogos_minigolfe_recordes`,yV=e=>e!==null&&np[e.campo]?.buracos[e.qual]!==void 0&&Array.isArray(e.tacadas)&&e.tacadas.length===e.qual+1&&Number.isFinite(e.bola?.x+e.bola?.y);function bV(){let e=k(_V);return yV(e)?e:null}function xV(e){let t=e.bola.vx===0&&e.bola.vy===0,[n,r]=t?[e.bola.x,e.bola.y]:e.de,i=!t&&(e.tacadas[e.qual]??0)>=10;A(_V,{...e,bola:{x:n,y:r,vx:0,vy:0},feito:i?`teto`:e.feito,rola:0,sobra:0})}var SV=4,CV=3,wV=.05,TV=160,EV=null,eH=null,tH=null,nH=null,rH=``,iH=!1,aH=null;function oH(){eH?.parar(),nH=tH=EV=eH=null,rH=``,iH=!1,aH=null}function sH(e,t){var n;oH(),xV((n=np[e].buracos[0],{campo:e,qual:0,tacadas:[0],bola:bp(n),de:n.saida,feito:null,tempo:0,rola:0,sobra:0})),b(`minigolfe/jogar`),t()}var cH={agua:`Caiu na água: mais uma tacada.`,toca:`Entrou na toca!`,cogumelo:`Boing!`,parou:``};function lH(e,t){rH=cH[t]??rH,t===`cogumelo`?aH={qual:(yp(e).cogumelos??[]).findIndex(([t,n])=>Math.hypot(e.bola.x-t,e.bola.y-n)<5+rp+1),falta:TV}:t!==`toca`&&(Cp(e)&&(iH=yh(vV,e.campo,wp(e))),(iH||t===`caiu`&&e.tacadas[e.qual]===1)&&L(),xV(e))}function uH(e,t){if(!(EV===null||!gm(EV)&&aH===null)){aH!==null&&(aH.falta-=e)<=0&&(aH=null);for(let t of hm(EV,e))lH(EV,t);t()}}function dH(e,t,n){tH=null,rH=``,dm(e,t.rumo,t.forca)&&xV(e),n()}var fH=e=>e.feito===null&&!xp(e);function pH(e,t){if(nH?.id!==e.pointerId)return;let n=e.currentTarget.querySelector(`.mg__campo`);if(n===null)return;let r=100/n.getBoundingClientRect().width,[i,a]=[(nH.x-e.clientX)*r,(nH.y-e.clientY)*r],o=Math.hypot(i,a);tH=o<SV?null:{rumo:Math.atan2(a,i),forca:Math.min(1,(o-SV)/42)},t()}function mH(e,t,n,r){nH?.id===t.pointerId&&(nH=null,n&&tH!==null?dH(e,tH,r):(tH=null,r()))}function hH(e){let t=bV(),n=M(vV);return z({jogo:`minigolfe`,classe:`mg`,nome:`Minigolfe`,regra:`Puxe para trás, em qualquer lugar da tela, e solte: quanto mais longe, mais forte. Leve a bola ao buraco da bandeira com o mínimo de tacadas. São seis buracos por campo.`,continuar:t!==null&&!Cp(t)&&wp(t)>0?{href:`#/minigolfe/jogar`,texto:`Continuar: ${np[t.campo].nome}, buraco ${t.qual+1}`}:null,titulo:`Escolha o campo`,escolhas:Object.keys(np).map(t=>{let r=n[t];return{id:t,nome:np[t].nome,detalhe:r===void 0?`meta: ${Tp(t)}`:`recorde: ${r}`,escolher:()=>sH(t,e)}})})}function gH(e,t){let n=`hsl(${Math.round(52-t.forca*52)} 100% ${Math.round(62-t.forca*8)}%)`,r=fm(e,t.rumo,t.forca,18+t.forca*42);return w`${r.map(([e,t],i)=>w`<circle class="mg__ponto" cx=${e} cy=${t} r=${1.5-i/r.length*.7} fill=${n}></circle>`)}
    <g transform=${`translate(${e.bola.x} ${e.bola.y}) rotate(${t.rumo*180/Math.PI})`}>${ph(t.forca)}</g>`}var _H=e=>(yp(e).moveis??[]).map(t=>{if(t.tipo===`catavento`){let n=om(t,e.tempo)*180/Math.PI;return w`<g transform=${`translate(${t.x} ${t.y}) rotate(${n})`}>${fb([t],()=>lh(t.r))}</g>`}let[n,r]=am(t,e.tempo);return w`<g transform=${`translate(${n} ${r}) rotate(${Math.sin(e.tempo/90)*6})`}>${ch}</g>`}),vH=e=>(yp(e).cogumelos??[]).map(([e,t],n)=>w`<g transform=${`translate(${e} ${t}) scale(${aH?.qual===n?1.18:1})`}>${sh}</g>`);function yH(e){return C`<ol class="mg__cartao jg__largura" aria-label="As tacadas em cada buraco">
    ${vp(e).map((t,n)=>{let r=e.tacadas[n],i=n<e.qual||n===e.qual&&e.feito!==null;return C`<li
        ?data-agora=${n===e.qual}
        ?data-bom=${i&&(r??0)<=t.meta}
        aria-label=${`Buraco ${n+1}, meta ${t.meta}: ${r===void 0?`por jogar`:P(r,`tacada`,`tacadas`)}`}
      >
        <small>meta ${t.meta}</small><b>${r??`·`}</b>
      </li>`})}
  </ol>`}function bH(e,t){let n=e.tacadas[e.qual]??0,{meta:r}=yp(e);if(Cp(e)){let n=wp(e);return V(iH?`Recorde do campo!`:`Campo completo!`,`${P(n,`tacada`,`tacadas`)} nos seis buracos. A meta era ${Tp(e.campo)}.`,`Jogar de novo`,()=>sH(e.campo,t))}return V(e.feito===`teto`?`Este fica para a próxima`:n===1?`De primeira!`:n<r?`Melhor que a meta!`:n===r?`Na meta!`:`Entrou!`,e.feito===`teto`?`Foram 10 tacadas, o máximo por buraco.`:`${P(n,`tacada`,`tacadas`)}. A meta era ${r}.`,`Próximo buraco`,()=>{Ep(e),rH=``,xV(e),t()})}function xH(e,t){eH??=s6(e=>uH(e,t),t);let n=yp(e),r=Math.hypot(e.bola.x-n.buraco[0],e.bola.y-n.buraco[1])<14,i=rH!==``||!fH(e)||(e.tacadas[e.qual]??0)>0||e.qual>0?rH:`Puxe para trás e solte.`;return C`<main class="jg mg" data-jogo="minigolfe">
    ${R(`#/minigolfe`,`Menu`,n.nome,C`<span aria-label=${`Buraco ${e.qual+1} de ${vp(e).length}`}
        >${e.qual+1} de ${vp(e).length}</span
      >`)}
    <div
      class="mg__area jg__toque"
      @pointerdown=${t=>function(e,t){fH(e)&&nH===null&&t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),nH={id:t.pointerId,x:t.clientX,y:t.clientY})}(e,t)}
      @pointermove=${e=>pH(e,t)}
      @pointerup=${n=>mH(e,n,!0,t)}
      @pointercancel=${n=>mH(e,n,!1,t)}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div
        class="mg__campo"
        role="img"
        aria-label=${`${n.nome}: ${xp(e)?`a bola está rolando`:`a bola está parada`}`}
        data-qual=${e.qual}
        data-tacadas=${e.tacadas[e.qual]??0}
        data-feito=${e.feito??T}
        ?data-rola=${xp(e)}
        ?data-mira=${tH!==null}
      >
        ${fb([e.campo,e.qual],()=>C`<svg viewBox="0 0 ${100} ${150}">${uh(n,e.campo)}</svg>`)}
        <svg viewBox="0 0 ${100} ${150}">
          ${vH(e)} ${_H(e)} ${tH===null?T:gH(e,tH)}
          ${e.feito===`caiu`?T:w`<g transform=${`translate(${e.bola.x} ${e.bola.y})`}>${fh}</g>`}
          <g class="mg__bandeira" ?data-perto=${r} transform=${`translate(${n.buraco[0]} ${n.buraco[1]})`}>
            ${dh}
          </g>
        </svg>
      </div>
    </div>
    ${yH(e)}
    ${e.feito===null?C`<p class="jg__aviso mg__aviso jg__largura" role="status">${i}</p>`:bH(e,t)}
  </main>`}var SH={id:`minigolfe`,nome:`Minigolfe`,frase:`Puxe, mire e solte: três campos, com água, ladeira e catavento.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?(EV??=bV())===null?hH(t):xH(EV,t):hH(t),esquecer:oH,tecla:(e,t)=>{if(EV===null||!fH(EV))return!1;let n={ArrowLeft:-3,ArrowRight:CV}[e],r={ArrowUp:wV,ArrowDown:-.05}[e],[i,a]=yp(EV).buraco,o=tH??{rumo:Math.atan2(a-EV.bola.y,i-EV.bola.x),forca:.4};if(e===` `||e===`Enter`){if(tH===null)tH=o;else return dH(EV,tH,t),!0}else if(n!==void 0)tH={...o,rumo:o.rumo+n*Math.PI/180};else if(r!==void 0)tH={...o,forca:Math.min(1,Math.max(0,o.forca+r))};else return!1;return t(),!0}},CH=`jogos_paciencia_partida`,wH=`jogos_paciencia_tempos`,TH=()=>k(CH),EH=e=>A(CH,e),eU=[8,7,0],tU=e=>Math.floor(e/13),nU=e=>e%13,rU=e=>tU(e)%2==0,iU=12;function aU(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var oU=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function sU(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function cU(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&tU(r)===i&&e.bases[i]===nU(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?nU(r)===iU:rU(a)!==rU(r)&&nU(a)===nU(r)+1}function lU(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=sU(e,t,r);return i!==null&&cU(e,n,i)}function uU(e,t,n){if(!lU(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=sU(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var dU=e=>e.bases.every(e=>e===13);function fU(e,t,n){let r=sU(e,t,n);if(r===null)return null;let i=9+tU(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>lU(e,[t,r,n]));return u===void 0?null:[t,u,n]}function pU(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+tU(n),1];if(lU(e,r))return r}return null}function mU(e,t){let n=nU(t),r=rU(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function hU(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function gU(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&nU(e.abertas[0])===iU);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+tU(s),1];if(lU(e,c)){if(mU(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!lU(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):nU(a[0])!==iU&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[tU(i)]===nU(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];lU(e,s)&&n.push({jogadas:[s,[t,9+tU(i),1]],peso:35})}}}for(let{carta:i,toques:a}of hU(e,t)){let o=Array.from({length:a},()=>eU),s=9+tU(i);if(cU(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&mU(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!cU(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var _U=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function vU(e,t,n){let r=new Set,i=[],a=e=>{if(dU(e))return!0;let o=_U(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of gU(e,t)){let r=oU(e);for(let e of n)uU(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var yU=400,bU=5e3;function xU(e,t){for(;;){let n=xh(Array.from({length:52},(e,t)=>t),t),r=aU(n);if(vU(r,e,yU)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}var SU=e=>JSON.stringify(e);function CU(e){let t=vU(e.mesa,e.compra,bU);if(t===null)return null;let n=new Map,r=oU(e.mesa);for(let i of t)n.set(SU(r),i),uU(r,e.compra,i);return n}var wU=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],TU=90,EU=8,eW=``,tW=null,nW=null,rW=!1,iW;function aW(){eW=``,nW=tW=null,rW=!1,clearTimeout(iW),iW=void 0,pW()}function oW(e,t){EH(xU(e,Math.random)),aW(),b(`paciencia/jogar`),t()}function sW(e,t,n){dU(e.mesa)||(tW=null,eW=``,t===null||!function(e,t){return uU(e.mesa,e.compra,t)?(e.feitas.push(t),!0):!1}(e,t)?eW=`Esta carta ainda não tem para onde ir.`:dU(e.mesa)&&(e.dicas===0&&(rW=yh(wH,String(e.compra),e.segundos)),L()),EH(e),n())}function cW(e){let t=TH(),n=t===null?null:pU(t.mesa);t===null||n===null?(iW=void 0,e()):(iW=setTimeout(()=>cW(e),TU),sW(t,n,e))}function lW(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${_h(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${_h(i)}: leve para a coluna vazia.`:`${_h(i)}: ponha sobre ${_h(a)}.`}function uW(e,t){let n=SU(e.mesa);nW?.has(n)||(nW=CU(e)),tW=nW?.get(n)??null,e.dicas+=1,eW=tW===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:lW(e,tW),EH(e),t()}var dW=null,fW=!1;function pW(){for(let e of dW?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);dW=null}var mW=e=>e?.closest(`[data-pilha]`)??null;function hW(e){if(dW?.andou)return;pW(),fW=!1;let t=e.target.closest(`[data-quantas]`),n=mW(t);if(t===null||n===null||e.button!==0||iW!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];dW={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function gW(e){if(dW===null)return;let t=e.clientX-dW.x,n=e.clientY-dW.y;if(!dW.andou){if(Math.hypot(t,n)<EU)return;dW.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of dW.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of dW.cartas)e.style.translate=`${t}px ${n}px`}function _W(e,t,n){if(dW===null)return;let{de:r,quantas:i,andou:a,cartas:o}=dW,s=o[0]?.getBoundingClientRect();if(pW(),!a||s===void 0)return;fW=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=mW(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(lU(t.mesa,s)){sW(t,s,n);return}}}var vW=e=>C`<b>${hh[nU(e)]}${vh(tU(e))}</b>${vh(tU(e))}`,yW=(e,t=0)=>C`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${rU(e)}
    >${vW(e)}</span
  >`,bW=.14,xW=.3,SW=3.9;function CW(e){let t=TH(),n=M(wH);return z({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!dU(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${wU.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:wU.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:j(a),escolher:()=>oW(t,e)}})})}function wW(e,t){let n=iW!==void 0;return C`<p class="jg__aviso jg__largura" role="status">${eW}</p>
    <div class="jg__acoes jg__largura">
      ${B(`desfazer`,`Desfazer`,()=>{(function(e){e.feitas.pop(),e.mesa=aU(e.baralho);for(let t of e.feitas)uU(e.mesa,e.compra,t)})(e),tW=null,eW=``,EH(e),t()},{desligado:e.feitas.length===0||n})}
      ${B(`dica`,`Dica`,()=>uW(e,t),{desligado:n})}
      ${pU(e.mesa)===null?T:B(`subir`,`Subir todas`,()=>cW(t),{desligado:n})}
    </div>`}function TW(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=tW?.[0],s=tW?.[1],c=(n,r,i,a=0)=>C`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${_h(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${rU(n)}
      ?data-dica=${o===r&&i<=(tW?.[2]??0)}
      @click=${()=>{fW?fW=!1:iW===void 0&&sW(e,fU(e.mesa,r,i),t)}}
    >
      ${vW(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return C`<main class="jg pc" data-jogo="paciencia">
    ${R(`#/paciencia`,`Menu`,P(e.feitas.length,`jogada`,`jogadas`),j(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${hW}
      @pointermove=${gW}
      @pointerup=${n=>_W(n,e,t)}
      @pointercancel=${pW}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return C`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${mh[t]?.nome}: ${P(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${vh(t)} ${e>1?yW(r-1):T}
            ${e>0?c(r,n,1):T}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>yW(e,(t+1-l.length)*u))}
          ${l.slice(-1).map(e=>c(e,7,1))}
        </div>
        <button
          type="button"
          class="pc__pilha pc__monte"
          data-acao="monte"
          aria-label=${r.length>0?`Virar o monte: ${P(r.length,`carta`,`cartas`)}`:`Dar a volta no monte`}
          ?data-cheio=${r.length>0}
          ?data-dica=${o===8}
          ?disabled=${r.length+i.length===0}
          @click=${()=>sW(e,eU,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*bW+Math.max(0,t.length-1)*xW,i=Math.min(1,SW/Math.max(r,1));return C`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${P(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>C`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*bW*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*bW+a*xW)*i))}
          </div>`})}
      </div>
    </div>
    ${dU(e.mesa)?V(`Todas no lugar!`,`Em ${P(e.feitas.length,`jogada`,`jogadas`)} e ${j(e.segundos)}${rW?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>oW(e.compra,t)):wW(e,t)}
  </main>`}var EW={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?TH():null;return n===null?CW(t):TW(n,t)},esquecer:aW,bater:()=>{let e=TH();return e===null||e.feitas.length===0||dU(e.mesa)?!1:(e.segundos+=1,EH(e),!0)}},eG=e=>e.split(` `),tG={facil:eG(`gato pato sapo vaca foca galo lobo urso leão tatu boca dedo mesa sofá cama copo faca bule pote bolo pipa bola dado roda moto trem casa muro rede lago lama lixo lupa luva meia mala saia neve vela vaso flor rosa pera coco caju figo café suco sopa sino selo sala piso rolo rato rabo onda ilha mapa foto fogo fita gelo gota grão hora jogo lata mato moça mola olho pano pele pena poço raio ramo remo seda seta tela teto tubo vale vila alho arca arco anel aula aipo alvo amor beco bico bife boia bota cabo cano capa cera chão cola copa cuia dama doce duna eixo gado gema gola goma guia irmã isca jaca jipe juba lava leme loja maçã mico nave onça osso ouro pavê pião pino raia riso roça saco soja sono taça teia time toca vara viga xale zero ioiô robô bebê judô vovó`),medio:eG(`metrô amigo anzol areia arroz avião balão balde banco barco barro beijo bicho bloco blusa bolha bolso botão braço brisa burro cabra caixa calça calor caldo campo canal canoa canto carro carta cauda cerca cesta chave chuva cinto circo cobra coala colar conta coral corda coroa corpo couve cravo creme dança dente disco farol feira festa ficha filme fogão folha forno fruta funil gaita galho ganso garfo golfe gorro grade grama grilo grupo hotel jarra jaula lagoa lápis leite lenço letra limão linha livro lousa louça manga mamão manto metal milho moeda moita molho morro mundo museu navio ninho nuvem palco palha panda papel pasta pedal pedra peixe pente piano pilha pinha pista placa poeta pomar pomba ponte porco porta praia prato prego prima pulga pulso rádio rampa régua reino renda ritmo rocha ronco roupa sabão salsa salto samba selva sinal sítio sonho surfe tampa tango tarde tecla tênis terra tigre tinta torre torta touro trigo troca trono turma urubu vagem vagão vapor varal vento verão vidro viola zebra aluno bacia banho barba batom berço brejo buquê chalé chefe clube dupla fenda flora fonte garoa haste jegue lebre lince malha marca melão morsa nariz pavão pudim quati salão senha telha texto trave valsa vespa gruta potro túnel`),dificil:eG(`tromba abelha açúcar agenda agulha alface âncora árvore azeite baleia banana batata boneca botina brinco cabana cabelo cabide caneca caneta canela carona casaco castor cavalo cebola cereja chapéu cidade cinema coelho colete colher coluna concha cometa coruja dragão escada escola escova esfera espiga estojo estufa fábula faísca farofa feijão figura flauta gaveta geleia girafa goiaba gorila hélice jacaré janela jardim jiboia joelho jornal lancha leitão macaco maleta médico melado menino moinho muleta música novelo óculos orelha ovelha palito panela paçoca parede parque pastel patins pepino pérola peteca picolé pijama pintor pipoca pirata planta pomada queijo quadro raposa riacho sacola salada sapato semana sirene tambor tapete teatro tecido tijolo tomada tomate toalha trança tucano tulipa veludo viagem violão vulcão xadrez xícara cocada bigode bolero bombom broche bronze careta desejo diário enxada fivela folião garoto guache jaleco laptop oceano pincel rabeca rabada regata safira salsão soneca tabela tigela trator treino varejo vitral zangão`)},nG=`jogos_palpite_partida`,rG=`jogos_palpite_placar`,iG=`jogos_palpite_recentes`,aG=()=>k(nG),oG=e=>A(nG,e),sG=e=>k(rG)?.[e]??{vitorias:0,seguidas:0},cG=(e,t)=>A(rG,{...k(rG),[e]:t}),lG=e=>k(iG)?.[e]??[],uG={facil:{letras:4,palpites:7},medio:{letras:5,palpites:6},dificil:{letras:6,palpites:6}},dG=e=>_x(e).toUpperCase();function fG(e,t){let n=[...t].filter((t,n)=>t!==e[n]);return[...e].map((e,r)=>{if(e===t[r])return`certa`;let i=n.indexOf(e);return i<0?`fora`:(n.splice(i,1),`noutra`)})}var pG=e=>e.palpites.at(-1)===dG(e.palavra),mG=e=>pG(e)||e.palpites.length>=uG[e.nivel].palpites;function hG(e){let t=dG(e.palavra),n=new Map;for(let r of e.palpites)fG(r,t).forEach((e,t)=>{let i=r[t],a=n.get(i);(a===void 0||e===`certa`||e===`noutra`&&a===`fora`)&&n.set(i,e)});return n}function gG(e){if(e.dica!==null||mG(e))return!1;let t=[...dG(e.palavra)].findIndex((t,n)=>!e.palpites.some(e=>e[n]===t));return t<0?!1:(e.dica=t,!0)}var _G={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},vG={certa:`no lugar certo`,noutra:`em outro lugar`,fora:`não tem`},yG=[`De primeira!`,`Que pontaria!`,`Muito bem!`,`Boa!`,`Na conta!`,`Ufa!`,`No último!`],bG=[`QWERTYUIOP`,`ASDFGHJKL`,`ZXCVBNM`],xG=400,SG=170,CG=``,wG=null,TG,EG=0;function eK(){CG=``,wG=null,EG=0,clearTimeout(TG)}function tK(e,t){let n=function(e,t,n){let r=tG[e],i=r.filter(e=>!t.includes(e)),a=i.length>0?i:r;return{nivel:e,palavra:a[N(a.length,n)],palpites:[],rascunho:``,dica:null}}(e,lG(e),Math.random);(function(e,t){let n=Math.floor(tG[e].length*2/3),r=[...lG(e),t].slice(-n);A(iG,{...k(iG),[e]:r})})(e,n.palavra),oG(n),eK(),b(`palpite/jogar`),t()}function nK(e,t){var n=e;let r=n.rascunho.length<uG[n.nivel].letras?`curto`:n.palpites.includes(n.rascunho)?`repetido`:(n.palpites.push(n.rascunho),n.rascunho=``,`valeu`);if(r!==`valeu`){EG+=1,CG=r===`curto`?`Faltam letras.`:`Este palpite você já deu.`,t();return}CG=``,mG(e)&&cG(e.nivel,function(e,t){return pG(t)?{vitorias:e.vitorias+1,seguidas:e.seguidas+ +(t.dica===null)}:{...e,seguidas:0}}(sG(e.nivel),e)),oG(e);let i=()=>{wG=null,pG(e)&&L(),t()};clearTimeout(TG),cy()?i():(wG=e.palpites.length-1,TG=setTimeout(i,xG+SG*uG[e.nivel].letras),t())}function rK(e,t,n){if(mG(e))return!1;if(t===`Enter`)return nK(e,n),!0;if(t===`Backspace`){let t=e;t.rascunho=t.rascunho.slice(0,-1)}else if(!function(e,t){let n=dG(t);return mG(e)||!/^[A-Z]$/.test(n)||e.rascunho.length>=uG[e.nivel].letras?!1:(e.rascunho+=n,!0)}(e,t))return!1;return CG=``,oG(e),n(),!0}var iK=(e,t,n)=>C`<span class="pl__letra" data-marca=${t??T} aria-label=${n}>${e}</span>`,aK=(e,t,n)=>C`<li>${iK(e,t,`${e}, ${vG[t]}`)} ${n}</li>`;function oK(e){let t=aG();return z({jogo:`palpite`,classe:`pl`,nome:`Palpite`,regra:`Há uma palavra secreta, sempre uma coisa do dia a dia. Dê um palpite do mesmo tamanho, e as cores contam o que você acertou. Não precisa pôr acento, e o cê vale por cê-cedilha.`,continuar:t!==null&&!mG(t)&&t.palpites.length>0?{href:`#/palpite/jogar`,texto:`Continuar: ${_G[t.nivel]}`}:null,escolhas:Object.keys(uG).map(t=>{let{vitorias:n,seguidas:r}=sG(t);return{id:t,nome:_G[t],detalhe:`${uG[t].letras} letras`,recorde:n===0?void 0:r>1?`${r} seguidas`:P(n,`vitória`,`vitórias`),escolher:()=>tK(t,e)}}),extra:C`<ul class="pl__legenda jg__largura">
      ${aK(`G`,`certa`,`A letra está no lugar certo.`)}
      ${aK(`A`,`noutra`,`A palavra tem a letra, mas em outro lugar.`)}
      ${aK(`T`,`fora`,`A palavra não tem a letra, ou não a tem outra vez.`)}
    </ul>`})}function sK(e,t){let{letras:n}=uG[e.nivel],r=dG(e.palavra),i=e.palpites[t];if(i!==void 0){let e=fG(i,r);return C`<div class="pl__linha" ?data-virando=${wG===t}>
      ${e.map((e,t)=>iK(i[t],e,`${i[t]}, ${vG[e]}`))}
    </div>`}let a=t===e.palpites.length&&!mG(e);return C`<div class="pl__linha" ?data-vez=${a} data-recusa=${a&&EG>0?EG%2:T}>
    ${Array.from({length:n},(t,n)=>{let i=a?e.rascunho[n]??``:``,o=a&&i===``&&e.dica===n;return C`<span
        class="pl__letra"
        ?data-cheia=${i!==``}
        ?data-dada=${o}
        aria-label=${i===``?o?`a dica: ${r[n]}`:`vazia`:i}
        >${o?r[n]:i}</span
      >`})}
  </div>`}function cK(e,t){let n=hG(e),r=(n,r,i,a)=>C`<button
      type="button"
      class="pl__tecla"
      data-tecla=${n}
      data-marca=${a??T}
      aria-label=${a===void 0?r:`${r}, ${vG[a]}`}
      @pointerdown=${e=>e.preventDefault()}
      @click=${()=>rK(e,n,t)}
    >
      ${i}
    </button>`;return C`<div class="pl__teclado" role="group" aria-label="O teclado">
    ${bG.map((e,t)=>C`<div class="pl__fila">
          ${t===2?r(`Backspace`,`Apagar`,gy(`apagarLetra`)):T}
          ${[...e].map(e=>r(e,e,e,n.get(e)))}
          ${t===2?r(`Enter`,`Dar o palpite`,gy(`enviar`)):T}
        </div>`)}
  </div>`}function lK(e,t){let{seguidas:n}=sG(e.nivel),r=e.palavra.toUpperCase();return pG(e)?V(yG[e.palpites.length-1]??`Boa!`,`A palavra era ${r}, em ${P(e.palpites.length,`palpite`,`palpites`)}.${n>1?` São ${n} seguidas!`:``}`,`Outra palavra`,()=>tK(e.nivel,t)):V(`Era ${r}`,`A próxima você pega.`,`Outra palavra`,()=>tK(e.nivel,t))}function uK(e,t){let{letras:n,palpites:r}=uG[e.nivel],i=mG(e)&&wG===null;return C`<main class="jg pl" data-jogo="palpite">
    ${R(`#/palpite`,`Menu`,_G[e.nivel],`${Math.min(e.palpites.length+1,r)} de ${r}`)}
    <div
      class="pl__palpites"
      style=${`--letras:${n};--linhas:${r}`}
      data-palpites=${e.palpites.length}
    >
      ${Array.from({length:r},(t,n)=>sK(e,n))}
    </div>
    ${i?lK(e,t):C`<p class="jg__aviso pl__aviso jg__largura" role="status">${CG}</p>
            ${cK(e,t)}
            <div class="jg__acoes jg__largura">
              ${B(`dica`,e.dica===null?`Dica: mostrar uma letra`:`A dica já foi`,()=>{gG(e)&&(CG=`Esta letra é do lugar dela.`),oG(e),t()},{desligado:e.dica!==null||mG(e)})}
            </div>`}
  </main>`}var dK={id:`palpite`,nome:`Palpite`,frase:`Descubra a palavra secreta pelas cores das letras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?aG():null;return n===null?oK(t):uK(n,t)},esquecer:eK,tecla:(e,t)=>{let n=aG();return n===null||e===`Enter`&&document.activeElement?.matches(`a, button:not(.pl__tecla)`)?!1:rK(n,e,t)}},fK=`jogos_sudoku_partida`,pK=`jogos_sudoku_opcoes`,mK=`jogos_sudoku_tempos`,hK={relogio:!0,marcarRepetidos:!0,conferir:!1},gK=()=>k(fK),_K=e=>A(fK,e),vK=()=>({...hK,...k(pK)}),yK=e=>A(pK,e),bK=[1,2,3,4,5,6,7,8,9],xK=Array.from({length:81},(e,t)=>t),SK=[0,1,2,3,4,5,6,7,8].flatMap(e=>[xK.filter(t=>Math.floor(t/9)===e),xK.filter(t=>t%9===e),xK.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),CK=xK.map(e=>[...new Set(SK.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]),wK=1022;function TK(e,t){let n=0;for(let r of CK[t]??[])n|=1<<(e[r]??0);return wK&~n}function EK(e){let t=0;for(let n=e;n!==0;n&=n-1)t+=1;return t}var eq=e=>bK.filter(t=>!!(e&1<<t)),tq=e=>31-Math.clz32(e&-e);function nq(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function rq(e){let t=-1,n=0,r=10;for(let i of xK){if(e[i]!==0)continue;let a=TK(e,i),o=EK(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:eq(n)}}function iq(e,t=2){let n=[...e],r=0,i=()=>{let e=rq(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function aq(e){let t=xK.map(()=>0),n=()=>{let r=rq(t);if(r===null)return!0;for(let i of nq(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function oq(e){let t=xK.map(t=>e[t]===0?TK(e,t):0);for(let e of xK){let n=t[e]??0;if(n!==0&&!(n&n-1))return[e,tq(n)]}for(let e of SK){let n=0,r=0;for(let i of e){let e=t[i]??0;r|=n&e,n|=e}let i=n&~r;if(i===0)continue;let a=tq(i),o=e.find(e=>!!((t[e]??0)&1<<a));if(o!==void 0)return[o,a]}return null}function sq(e){let t=[...e];for(let e=oq(t);e!==null;e=oq(t))t[e[0]]=e[1];return!t.includes(0)}var cq={facil:40,medio:31,dificil:24};function lq(e,t,n){let r=[...e],i=81;for(let e of nq(xK,n)){if(i<=cq[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?iq(r)===1:sq(r))?--i:r[e]=n}return r}function uq(e,t){let n=aq(t),r=lq(n,e,t);for(let i=0;i<20&&e===`dificil`&&sq(r);i++)n=aq(t),r=lq(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:xK.map(()=>0),historico:[],segundos:0,dicas:0}}function dq(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function fq(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){dq(e,[[t,0,0]]);return}let r=(CK[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});dq(e,[[t,n,0],...r])}function pq(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||dq(e,[[t,0,0]])}function mq(e){return e.valores.every((t,n)=>t===e.solucao[n])}var hq=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],gq=e=>hq.find(([t])=>t===e)?.[1]??e,_q=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],vq=null,yq=!1,bq=!1;function xq(){vq=null,bq=yq=!1}function Sq(e,t){_K(uq(e,Math.random)),xq(),b(`sudoku/jogar`),t()}function Cq(e,t,n){mq(e)||(t(),mq(e)&&L(),mq(e)&&e.dicas===0&&(bq=yh(mK,e.nivel,e.segundos)),_K(e),n())}function wq(e,t){vq!==null&&(yq?function(e,t,n){e.dados[t]===0&&e.valores[t]===0&&dq(e,[[t,0,(e.notas[t]??0)^1<<n]])}(e,vq,t):fq(e,vq,t))}var Tq={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function Eq(e){let t=vK(),n=gK(),r=M(mK);return z({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.`,continuar:n!==null&&!mq(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${gq(n.nivel)}`}:null,escolhas:hq.map(([t,n])=>{let i=r[t];return{id:t,nome:n,detalhe:i===void 0?`sem tempo ainda`:`melhor: ${j(i)}`,escolher:()=>Sq(t,e)}}),extra:C`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${_q.map(([n,r])=>vy(n,r,t[n],r=>{yK({...t,[n]:r}),e()}))}
      </div>`})}function eJ(e,t,n){let r=t.marcarRepetidos?function(e){return new Set(xK.filter(t=>e[t]!==0&&CK[t]?.some(n=>e[n]===e[t])))}(e.valores):new Set,i=new Set(vq===null?[]:CK[vq]),a=vq===null?0:e.valores[vq];return C`<div class="sd__grade">
    ${e.valores.map((o,s)=>{let c=e.dados[s]!==0,l=r.has(s)||t.conferir&&o!==0&&o!==e.solucao[s],u=e.notas[s]??0;return C`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${o===0?`vazia`:o}`}
        aria-pressed=${vq===s}
        data-i=${s}
        ?data-quadro=${(Math.floor(s/27)+Math.floor(s%9/3))%2==1}
        data-valor=${o}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${o!==0&&o===a}
        ?data-errada=${l}
        @click=${()=>{vq=s,n()}}
      >
        ${o===0?u===0?T:C`<span class="sd__notas"
                >${bK.map(e=>C`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function tJ(e,t){let n=vK(),r=n=>()=>Cq(e,n,t),i=e.dicas>0?`, com ${P(e.dicas,`dica`,`dicas`)}`:``;return C`<main class="jg sd" data-jogo="sudoku">
    ${R(`#/sudoku`,`Menu`,gq(e.nivel),n.relogio?j(e.segundos):T)}
    ${eJ(e,n,t)}
    ${mq(e)?V(`Resolvido!`,`Em ${j(e.segundos)}${bq?`, o seu melhor tempo`:``}${i}.`,`Jogar outro`,()=>Sq(e.nivel,t)):C`<div class="sd__acoes jg__largura">
              ${B(`desfazer`,`Desfazer`,r(()=>function(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}(e)),{desligado:e.historico.length===0})}
              ${B(`apagar`,`Apagar`,r(()=>vq!==null&&pq(e,vq)))}
              ${B(`anotar`,`Anotar`,()=>{yq=!yq,t()},{ligado:yq})}
              ${B(`dica`,`Dica`,r(()=>{vq=function(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:xK.find(n);return r===void 0?null:(fq(e,r,e.solucao[r]??0),e.dicas+=1,r)}(e,vq)}))}
            </div>
            <div class="sd__numeros jg__largura">
              ${bK.map(t=>C`<button
                    type="button"
                    class="jg__botao"
                    data-numero=${t}
                    ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                    @click=${r(()=>wq(e,t))}
                  >
                    ${t}
                  </button>`)}
            </div>`}
  </main>`}var nJ=`jogos_telhado_recordes`,rJ=1500,iJ=320,aJ=380,oJ=`normal`,sJ=null,cJ=null;function lJ(){cJ?.parar(),sJ=cJ=null}var uJ={susto:`Ai!`,queda:`Lá vem o balão!`,vida:`Uma vida de volta!`,pombo:`Que pulo!`};function dJ(e,t){let n=sJ;if(n===null||n.parada||yg(n.partida))return;let r=n.partida;n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null);for(let t of n.brilhos)t.idade+=e;n.brilhos=n.brilhos.filter(e=>e.idade<iJ);for(let t of o_(r,e,Math.random)){let e=uJ[t];e!==void 0&&(n.recado={texto:e,falta:rJ}),(t===`peixe`||t===`dourado`)&&n.brilhos.push({x:r.x+5,y:r.y-6,dourado:t===`dourado`,idade:0})}yg(r)&&(n.recado=null,n.recorde=bh(nJ,r.ritmo,xg(r)),n.recorde&&L()),t()}function fJ(e){lJ(),sJ={partida:function(e,t){let n={ritmo:e,x:0,y:92,vy:0,chao:!0,noAr:0,segura:null,pedido:0,cambalhota:!0,gira:null,vidas:7,peixes:0,dourados:0,balao:!1,susto:0,telhados:[{numero:0,x:-110,fim:110*1.1,y:92,coisas:[]}],noCeu:[],feitos:0,sobra:0};return wg(n,t),n}(oJ,Math.random),parada:!0,comecou:!1,recorde:!1,recado:null,brilhos:[]},cJ=s6(t=>dJ(t,e),()=>{sJ!==null&&(sJ.parada=!0,Tg(sJ.partida)),e()}),e()}function pJ(e){sJ===null||yg(sJ.partida)||(sJ.parada?(sJ.parada=!1,sJ.comecou=!0,e()):function(e){yg(e)||e.segura!==null||(e.segura=0,e.pedido=cg)}(sJ.partida))}var mJ=()=>{sJ!==null&&Tg(sJ.partida)};function hJ(e){let t=M(nJ);return z({jogo:`telhado`,classe:`gt`,nome:`Gato no Telhado`,regra:`O gato corre sozinho, e o toque pula. Segure para ir mais alto, e toque de novo no ar para dar a cambalhota. Pesque os peixes: a cada 50, uma das sete vidas volta.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(Sh).map(n=>{let r=t[n];return{id:n,nome:Sh[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${as(r)}`,escolher:()=>function(e,t){lJ(),oJ=e,b(`telhado/jogar`),t()}(n,e)}})})}function gJ(e){let t=e.gira===null||cy()?0:Math.min(1,e.gira/aJ)*360,n=e.chao||e.balao?0:Math.max(-18,Math.min(18,e.vy/7));return w`<g class="gt__gato" opacity=${e.susto>0&&!e.balao&&!yg(e)&&Math.floor(e.susto/110)%2==1?.35:1} transform=${`translate(26 ${e.y.toFixed(2)})`}>
    ${e.balao?p1:T}
    <g transform=${`rotate(${(t+n).toFixed(1)} 0 -6)`}>${f1(e.x/3.2,!e.chao)}</g>
  </g>`}var _J=e=>w`<g role="img" aria-label=${P(e,`vida`,`vidas`)}>${Array.from({length:7},(t,n)=>w`<path class="gt__vida" ?data-foi=${n>=e} d=${m1}
      transform=${`translate(${7+n*7.6} 8) scale(1.05)`}></path>`)}</g>`;function vJ(e,t){let n=e.x-26,r=e.telhados.filter(e=>e.x<n+110+4&&e.fim>n-4);return w`${fb([],()=>p_)} ${function(e){let t=Math.floor(e/d_),n=Math.max(0,(e/d_-t-.65)/f_);return w`${m_[t%u_.length]}
    ${n>0?w`<g opacity=${n.toFixed(2)}>${m_[(t+1)%u_.length]}</g>`:``}`}(e.x)}
    ${b_.map(({anda:t,volta:n,desenho:r})=>w`<g transform=${`translate(${(-(e.x*t%n)).toFixed(2)} 0)`}>${r}</g>`)}
    <g transform=${`translate(${(-n).toFixed(2)} 0)`}>
      ${yw(r,e=>e.numero,t=>w`<g transform=${`translate(${t.x.toFixed(2)} 0)`}>${fb([t],()=>E_(t))}</g>
          ${t.coisas.filter(e=>e.tipo===`pombo`).map(n=>function(e,t,n){let r=e.usada?Math.max(0,n-e.x):0,i=e.usada&&Math.floor(r/5)%2==0;return w`<g transform=${`translate(${e.x+r*1.3} ${t-r*1.1})`}>${e.usada?w`<g transform=${i?`scale(1 0.8)`:``}>${t1}</g>`:e1}</g>`}(n,t.y,e.x))}`)}
      ${yw(e.noCeu.filter(e=>e.x<n+110+6&&e.x>n-6),e=>e.numero,e=>w`<g transform=${`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`}>${e.dourado?i1:r1}</g>`)}
      ${t.map(e=>{let t=e.idade/iJ;return w`<path d=${h1} fill=${e.dourado?`#ffd83d`:`#fff`} opacity=${(1-t).toFixed(2)}
          transform=${`translate(${e.x+t*6} ${e.y-t*9}) scale(${.7+t*(e.dourado?1.8:1)})`}></path>`})}
    </g>
    ${gJ(e)} ${_J(e.vidas)}`}function yJ(e){sJ===null&&fJ(e);let t=sJ,n=t.partida,r=yg(n)?null:t.parada?t.comecou?`Pausado: toque para correr`:`Toque para correr`:t.recado?.texto??null;return C`<main class="jg gt" data-jogo="telhado">
    ${R(`#/telhado`,`Menu`,`${as(xg(n))} pontos`,`${as(bg(n))} m`)}
    <div
      class="gt__area jg__toque"
      @pointerdown=${t=>{t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),pJ(e))}}
      @pointerup=${mJ}
      @pointercancel=${mJ}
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
          ${vJ(n,t.brilhos)}
        </svg>
        <p class="gt__recado" role="status" ?data-vazio=${r===null}>${r??T}</p>
      </div>
      ${yg(n)?T:C`<span @pointerdown=${e=>e.stopPropagation()}>
              ${B(`pausar`,t.parada?`Correr`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${yg(n)?V(t.recorde?`Recorde!`:`Foram-se as sete vidas`,`${as(bg(n))} metros e ${P(n.peixes,`peixe`,`peixes`)}: ${as(xg(n))} pontos no ritmo ${Sh[n.ritmo][0]}.`,`De novo`,()=>fJ(e)):T}
  </main>`}var bJ=new Set([` `,`ArrowUp`,`w`,`W`]),xJ={id:`telhado`,nome:`Gato no Telhado`,frase:`Um toque pula: corra pelos telhados e pesque os peixes.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?yJ(t):hJ(t),esquecer:lJ,tecla:(e,t)=>sJ===null||yg(sJ.partida)||!bJ.has(e)?!1:(pJ(t),!0),teclaSolta:e=>{bJ.has(e)&&mJ()}},SJ=`jogos_tintas_partida`,CJ=`jogos_tintas_jogadas`,wJ=()=>k(SJ),TJ=e=>A(SJ,e),EJ={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},eY=2,tY=e=>e.map(e=>[...e]);function nY(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var rY=e=>e.length===4&&nY(e)===4,iY=e=>e.every(e=>e.length===0||rY(e));function aY(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(nY(r),4-i.length)}function oY(e,t){let n=aY(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function sY(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||rY(r))return;let a=nY(r);e.forEach((o,s)=>{let c=[i,s],l=aY(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function cY(e,t){let n=new Set,r=[],i=e=>{if(iY(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of sY(e)){let n=tY(e);if(oY(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(tY(e))?r:null}var lY=3e3,uY=2e4;function dY(e,t){let{cores:n}=EJ[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=xh(r,t),a=Array.from({length:n+eY},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(rY)||cY(a,lY)===null))return{nivel:e,inicio:a,frascos:tY(a),feitas:[],dicas:0}}}function fY(e){e.feitas.pop(),e.frascos=tY(e.inicio);for(let t of e.feitas)oY(e.frascos,t)}function pY(e){e.frascos=tY(e.inicio),e.feitas=[]}var mY=e=>JSON.stringify(e);function hY(e){let t=cY(e.frascos,uY);if(t===null)return null;let n=new Map,r=tY(e.frascos);for(let e of t)n.set(mY(r),e),oY(r,e);return n}var gY={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},_Y=[{nome:`vermelho`,cor:`#d93a35`,forma:w`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:w`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:w`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:w`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:w`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:w`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:w`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:w`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:w`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:w`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],vY=null,yY=null,bY=null,xY=``,SY=!1;function CY(){bY=yY=vY=null,xY=``,SY=!1}function wY(e,t){TJ(dY(e,Math.random)),CY(),b(`tintas/jogar`),t()}function TY(e,t,n){t(e),yY=vY=null,xY=``,TJ(e),n()}function EY(e,t,n){if(iY(e.frascos))return;let r=e.frascos[t]??[];if(xY=``,vY===t)vY=null;else if(vY!==null&&aY(e.frascos,[vY,t])>0){let r=[vY,t];TY(e,e=>function(e,t){return oY(e.frascos,t)?(e.feitas.push(t),!0):!1}(e,r),n),iY(e.frascos)?(e.dicas===0&&(SY=yh(CJ,e.nivel,e.feitas.length)),L()):rY(e.frascos[t]??[])&&requestAnimationFrame(()=>uy(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!rY(r)?vY=t:(vY=null,xY=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}function eX(e,t){let n=mY(e.frascos);bY?.has(n)||(bY=hY(e)),yY=bY?.get(n)??null,vY=yY?.[0]??null,xY=yY===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${yY[0]+1} para o ${yY[1]+1}.`,e.dicas+=1,TJ(e),t()}function tX(e){let t=wJ(),n=M(CJ);return z({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!iY(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${gY[t.nivel]}`}:null,escolhas:Object.keys(EJ).map(t=>{let r=n[t];return{id:t,nome:gY[t],detalhe:r===void 0?`${EJ[t].cores} cores`:`em ${P(r,`despejo`,`despejos`)}`,escolher:()=>wY(t,e)}})})}var nX=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>_Y[e]?.nome??``).join(`, `)}`,rX=e=>C`<i class="tt__camada" style=${`--cor:${_Y[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${_Y[e]?.forma}</svg></i
  >`;function iX(e,t){let{colunas:n}=EJ[e.nivel],r=Math.ceil(e.frascos.length/n),i=iY(e.frascos);return C`<main class="jg tt" data-jogo="tintas">
    ${R(`#/tintas`,`Menu`,P(e.feitas.length,`despejo`,`despejos`),gY[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>C`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${nX(n)}`}
            aria-pressed=${vY===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${rY(n)}
            ?data-recebe=${vY!==null&&aY(e.frascos,[vY,r])>0}
            ?data-dica=${yY?.[1]===r}
            @click=${()=>EY(e,r,t)}
          >
            ${n.map(rX)}
          </button>`)}
    </div>
    ${i?V(`Tudo separado!`,`Em ${P(e.feitas.length,`despejo`,`despejos`)}${SY?`, o seu recorde`:``}.`,`Jogar outro`,()=>wY(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${xY}</p>
            <div class="jg__acoes jg__largura">
              ${B(`desfazer`,`Desfazer`,()=>TY(e,fY,t),{desligado:e.feitas.length===0})}
              ${B(`dica`,`Dica`,()=>eX(e,t))}
              ${B(`recomecar`,`Recomeçar`,()=>TY(e,pY,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}var aX={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?wJ():null;return n===null?tX(t):iX(n,t)},esquecer:CY},oX=`jogos_toupeiras_recordes`,sX=6e4,cX=3e3,lX=()=>({resta:sX,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),uX=e=>Math.min(5,1+Math.floor(e.seguidas/5)),dX=e=>1-e.resta/sX;function fX(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*dX(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[N(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*dX(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function pX(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-cX),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*uX(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var mX={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},hX=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],gX=null,_X=null;function vX(){_X?.parar(),gX=_X=null}function yX(e){_X?.parar(),gX={rodada:lX(),parada:!1,recorde:!1},_X=s6(t=>{let n=gX;n===null||n.parada||n.rodada.resta<=0||(fX(n.rodada,t,Math.random),bX(),e())},()=>{gX!==null&&(gX.parada=!0),e()}),e()}function bX(){gX===null||gX.rodada.resta>0||bh(`jogos_toupeiras_recordes`,`minuto`,gX.rodada.pontos)&&(gX.recorde=!0,L())}function xX(e,t){gX===null||gX.parada||(pX(gX.rodada,e),bX(),t())}function SX(e){gX===null&&yX(e);let t=gX,n=t.rodada;return C`<main class="jg tp" data-jogo="toupeiras">
    ${R(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${uX(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return C`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${hX[r]}: ${i?mX[i.tipo]:`vazia`}`}
          @pointerdown=${()=>xX(r,e)}
          @click=${t=>{t.detail===0&&xX(r,e)}}
        >
          ${i?x1(i.tipo):T}
        </button>`})}
    </div>
    ${n.resta<=0?V(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>yX(e)):C`<div class="jg__acoes jg__largura">
            ${B(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}var CX=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,tela:function(e,t){let n=e===`jogar`?gK():null;return n===null?Eq(t):tJ(n,t)},esquecer:xq,bater:function(){let e=gK();return e===null||mq(e)?!1:(e.segundos+=1,_K(e),vK().relogio)},tecla:function(e,t){let n=gK();if(n===null)return!1;let r=Tq[e];if(r!==void 0)vq=vq===null?0:(vq+r+81)%81,t();else if(/^[1-9]$/.test(e))Cq(n,()=>wq(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)Cq(n,()=>vq!==null&&pq(n,vq),t);else if(e.toLowerCase()===`n`)yq=!yq,t();else return!1;return!0}},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?iP():null;return n===null?aF(t):cF(n,t)},esquecer:tF,bater:function(){let e=iP();return e===null||lP(e.mesa)===0?!1:(e.segundos+=1,aP(e),oP().relogio)}},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?S4():null;return n===null?e6(t):a6(n,t)},esquecer:x3},bL,SO,gV,EN,f4,dK,n7,aX,aS,CA,aD,EW,_w,wz,mB,xJ,SH,ES,cx,{id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?SX(t):function(e){let t=M(oX).minuto;return z({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{vX(),b(`toupeiras/jogar`),e()}}]})}(t),esquecer:vX,tecla:(e,t)=>{let n=hX.indexOf(e);return n<0?!1:(xX(n,t),!0)}},ub,yj],wX=function({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return x`
      <footer class="rodape">
        <kk-signature>
          <nav class="rodape__links">
            <button class="rodape__link" @click=${()=>b(`sobre/termos`)}>${n.rodape.termos}</button>
            <button class="rodape__link" @click=${()=>b(`sobre/privacidade`)}>
              ${n.rodape.privacidade}
            </button>
            <a class="rodape__link" href=${`mailto:${n.sobre.email}?subject=${encodeURIComponent(t)}`}>
              ${n.rodape.contato}
            </a>
          </nav>
          ${r===``?S:x`<span>${n.rodape.direitos(r)}</span>`}
        </kk-signature>
      </footer>
    `}return(t,r,c)=>{let l=e(),u=i.temaAtual()===`escuro`,d=n();return x`
      <a class="pular" href="#conteudo" @click=${wc}>${l.acoes.pularParaConteudo}</a>

      <header class="barra">
        ${t.voltarPara===void 0?x`<img class="barra__logo" src=${d.src} alt="" width="30" height=${D(d.altura)} />`:x`
              <kk-icon-button
                name="arrow-left"
                label=${l.acoes.voltar}
                @click=${()=>{t.aoVoltar?.()!==!0&&b(t.voltarPara??`home`)}}
              ></kk-icon-button>
            `}

        <h1 class="barra__titulo">${l.app.nome}</h1>

        <div class="barra__acoes">
          ${t.acoes??S}
          ${a?.()??S}
          <kk-icon-button
            name=${u?`sun`:`moon`}
            label=${l.acoes.tema}
            @click=${()=>{i.alternarTema(),c()}}
          ></kk-icon-button>
        </div>
      </header>

      ${o?.()??S}

      <main class="conteudo" id="conteudo" tabindex="-1">
        ${t.capaPropria===!0||t.titulo===l.app.nome?S:x`<h2 class="conteudo__titulo">${t.titulo}</h2>`}
        ${r}
      </main>

      ${s()}
    `}}({frases:()=>E,marca:r.displayName,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:{projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-25T22:18:22.116Z`},admin:{versao:`2.0.34`,build:`2026-12-25T22:18:22.116Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.56`,build:`2026-12-25T22:15:12.409Z`},dev:{versao:`2.0.62`,build:`2026-12-25T00:05:52.094Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.21`,build:`2026-12-25T01:17:15.312Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-24T21:04:50.445Z`},gotaKo:{versao:`0.1.0`,build:`2026-12-25T21:19:50.951Z`},vendasKo:{versao:`0.1.0`,build:`2026-12-25T20:54:25.399Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.34`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.62`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.21`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.56`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`},{nome:`@kobi/gota-ko`,versao:`0.1.0`,caminho:`hmje/pwas/gota`},{nome:`@kobi/vendas-ko`,versao:`0.1.0`,caminho:`hmje/pwas/vendas`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150752,testes:60},admin:{arquivos:108,linhas:34311,testes:15},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},gotaKo:{arquivos:73,linhas:12897,testes:11},vendasKo:{arquivos:18,linhas:1819,testes:2},jogos:{arquivos:146,linhas:22306,testes:25},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13315,testes:20},ui:{arquivos:458,linhas:71406,testes:124},bioma:{arquivos:180,linhas:56281,testes:83}},atividade:{loja:[0,0,0,0,67,77,67,91,2,27,5,2],admin:[28,13,20,13,18,11,10,33,9,24,12,18],note:[54,21,8,4,9,6,4,42,9,24,2,2],org:[74,7,2,2,8,7,4,48,5,30,3,3],corretor:[0,0,0,0,0,0,17,45,4,30,3,2],gota:[0,0,0,0,0,0,0,13,5,40,4,2],vendas:[0,0,0,4,12,8,7,21,5,14,4,2],gotaKo:[0,0,0,0,0,0,0,0,0,0,0,2],vendasKo:[0,0,0,0,0,0,0,0,0,0,0,2],jogos:[0,0,0,0,0,0,0,0,0,42,3,11],habits:[0,0,0,0,0,0,0,0,0,0,5,2],dev:[19,11,24,24,35,13,30,45,8,27,29,20],ui:[38,10,7,4,14,19,13,54,3,34,5,3],bioma:[53,13,28,19,35,25,44,93,13,71,26,30]}}.projetos.jogos?.build.slice(0,4)??``,tema:{temaAtual:mc,alternarTema:gc},faixa:()=>document.documentElement.dataset.modulo===`home`?C`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${E.home.chamada}</h2>
        <p>${E.home.resumo}</p>
      </div>
      ${bv}
    </div>
  </section>`:T}),TX=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function EX(e){return C`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${_v(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function eZ(e,t,n){return C`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function tZ(){return C`
    ${TX.map(e=>{let t=CX.filter(t=>t.grupo===e);return t.length===0?T:C`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(EX)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${eZ(`ajustes`,`accessible`,E.modulos.ajustes)}
      ${eZ(`sobre`,`info-circle`,E.modulos.sobre)}
    </div>
  `}var nZ={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`};function rZ(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function iZ(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${rZ(t)}T${n}:${r}`}function aZ(e=new Date){return rZ(e).slice(0,7)}function oZ(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return rZ(new Date(n,r-1,i+t))}function sZ(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var cZ=1;function lZ(e,t){let n=rZ(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=function(e,t){let n=function(e,t){return oZ(e,-((sZ(e)-t+7)%7))}(e,t);return Array.from({length:7},(e,t)=>oZ(n,t))}(n,cZ);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=aZ(t);return{de:`${e}-01`,ate:function(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(31,function(e,t){return new Date(e,t,0).getDate()}(n,r));return`${e}-${String(i).padStart(2,`0`)}`}(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var uZ=[`pt-BR`,`en`,`es-ES`,`ko`];function dZ(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function fZ(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=uZ.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=dZ(e);return uZ.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var pZ={decimal:`,`,milhar:`.`};function mZ(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var hZ=[`B`,`KB`,`MB`,`GB`,`TB`];function gZ(e,t=pZ){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),hZ.length-1),r=n===0?0:1;return`${mZ(e/1024**n,r,r,t)} ${hZ[n]}`}var _Z=`\xA0`;function vZ(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var yZ=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,bZ=(e,t)=>`${e}:${t}`,xZ=e=>e%12||12,SZ=(e,t)=>(n,r)=>`${xZ(n)}:${r}${_Z}${n<12?e:t}`,CZ=(e,t)=>(n,r)=>`${n<12?e:t}${_Z}${xZ(n)}:${r}`,wZ=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,TZ=Array.from({length:12},(e,t)=>`${t+1}월`),EZ={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:yZ,entreDataEHora:`, `,hora12:SZ(`AM`,`PM`),hora24:yZ,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${wZ(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:vZ},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:SZ(`AM`,`PM`),entreDataEHora:`, `,hora12:SZ(`AM`,`PM`),hora24:yZ,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${wZ(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${_Z}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${_Z}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:bZ,entreDataEHora:`, `,hora12:SZ(`a.${_Z}m.`,`p.${_Z}m.`),hora24:bZ,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${wZ(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:vZ(e,t)},data:(e,t,n)=>`${n}.${_Z}${Number(t)}.${_Z}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${_Z}${Number(e)}.`,hora:CZ(`오전`,`오후`),entreDataEHora:` `,hora12:CZ(`오전`,`오후`),hora24:yZ,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:TZ,mesesCurtos:TZ,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${wZ(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function eQ(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function tQ(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var nQ=e=>e===void 0||e===0||Number.isNaN(e),rQ=e=>(sZ(e)+6)%7,iQ=class{constructor(e){this.c=e}c;decimal(e,t,n){return mZ(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return mZ(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return gZ(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=mZ(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(rQ(e)+1)}inicialDe(e){return this.inicial(rQ(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=tQ(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return nQ(e)?``:this.dataDeISO(rZ(e))}diaMes(e){if(e===void 0||e===``)return``;let t=tQ(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(nQ(e))return``;let t=iZ(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=eQ(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=eQ(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=eQ(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return nQ(e)?``:this.comMes(rZ(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=eQ(e),[a,o,s]=eQ(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(rZ(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=lZ(`semana`,t);return this.faixa(e,n)}let[n,r]=eQ(rZ(t));return e===`mes`?this.mesEAno(n,r):String(n)}},aQ=new Map;function oQ(e){let t=fZ(e),n=aQ.get(t);return n===void 0&&(n=new iQ(EZ[t]),aQ.set(t,n)),n}oQ(`pt-BR`);var sQ={pt:()=>oc(()=>import(`./pt-BR.LXFIPOXP-CDSej7Q_.js`),[],import.meta.url),en:()=>oc(()=>import(`./en.2BCZ6F3S-BbJ9MlPz.js`),[],import.meta.url),es:()=>oc(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url),ko:()=>oc(()=>import(`./ko.AEKVBLIU-CzM-QQdD.js`),[],import.meta.url)},cQ=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,lQ=(()=>{let e=new Map;return cQ.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,cQ.split(`|`).indexOf(`|`)),e})(),G={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},uQ=2097152,dQ={es:{ñ:[`n`,1]}},fQ={ko:[G.Hangul,G.Ideograma]},pQ={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},mQ={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},hQ=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,gQ=`ءأؤإئا`,_Q=`αβγδεζηθικλμνξοπρστυφχψω`,vQ=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),yQ=`ぁぃぅぇぉっゃゅょゎゕゖ`,bQ=`あいうえおつやゆよわかけ`,xQ=e=>e!==e.toLowerCase();function SQ(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var CQ=e=>/\p{M}/u.test(e);function wQ(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=dQ[t]??{},s=fQ[t]??[],c=(e,t)=>{let n=s.indexOf(e);return(n<0?e:G.Digito+1+n)*uQ+t},l=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},u=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},d=[...e.normalize(`NFC`)];for(let e=0;e<d.length;e++){let t=d[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!xQ(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){l(c(G.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){l(c(G.Digito,65536+SQ(r)));continue}let t=``;for(;e<d.length&&/\p{Nd}/u.test(d[e]??``);)t+=String(SQ(d[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);l(c(G.Digito,i.length),0,t.length-i.length);for(let e of i)l(c(G.Digito,65536+Number(e)));continue}let s=o[i];if(s!==void 0){l(c(G.Latina,(s[0].charCodeAt(0)-97)*4+s[1]),0,a);continue}if(r>=44032&&r<=55203){l(c(G.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){l(c(G.Ideograma,65536+r));continue}let f=hQ.indexOf(i);if(f>=0){l(c(G.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=gQ.indexOf(t);t===`آ`?(l(c(G.Arabe,1575),0),l(c(G.Arabe,1575),gQ.indexOf(`ا`))):e>=0?l(c(G.Arabe,1575),e):l(c(G.Arabe,r));continue}let p=lQ.get(t);if(p!==void 0){l(c(G.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],h=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,ee=m.filter(CQ).map(e=>e.codePointAt(0)??0),te=m.filter(e=>!CQ(e)),ne=ee.reduce((e,t)=>e*1024+(t&1023),0);if(te.length===0)for(let e of ee)u(e);else te.forEach((t,n)=>{let r=n===0?ne:0,i=a+h,s=TQ(t,c,o,d[e-1]),u=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?u:0;for(let[e,t]of s.entries())l(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function TQ(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(G.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(G.Digito,65536+SQ(i))];let a=n[e];if(a!==void 0)return[t(G.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=pQ[e];if(o!==void 0)return[t(G.Latina,(o.charCodeAt(0)-97)*4)+3];let s=mQ[e];if(s!==void 0)return[...s].map(e=>t(G.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(G.Latina,4096+i)];let c=_Q.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(G.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(G.Grega,4096+i)];let l=hQ.indexOf(e);if(l>=0)return[t(G.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(G.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(G.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(G.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=vQ.get(i);if(a===void 0)return[t(G.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=yQ.indexOf(n);return i>=0&&(n=bQ[i]??n),[t(G.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(G.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(G.Simbolo,i)]:[t(G.Outra,i)]}var EQ=new Map;function e$(e,t){let n=`${t.lingua} ${+!!t.numerico} ${e}`,r=EQ.get(n);return r===void 0&&(EQ.size>2e4&&EQ.clear(),r=wQ(e,t),EQ.set(n,r)),r}function t$(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function n$(e,t,n,r={}){let{lingua:i}=dZ(fZ(e)),a={lingua:i,numerico:r.numerico===!0},o=e$(t,a),s=e$(n,a);return t$(o.primario,s.primario)||t$(o.secundario,s.secundario)||t$(o.terciario,s.terciario)||function(e,t){return e<t?-1:+(e>t)}(t,n)}var r$=new Set,i$=new Map,a$,o$=new Map,s$=`ltr`,c$=`en`,l$=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;l$&&(s$=document.documentElement.dir||`ltr`,c$=document.documentElement.lang||navigator.language,d$(c$),new MutationObserver(()=>{let e=f$(document.documentElement.lang||navigator.language);e===void 0?p$():e.then(p$)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function u$(...e){for(let t of e){let e=t.$code.toLowerCase(),n=i$.get(e);i$.set(e,n?{...n,...t}:t),a$??=t}p$()}function d$(e){f$(e)}function f$(e){let t=dZ(e).lingua.toLowerCase();if(i$.has(t))return;let n=sQ[t];if(n===void 0)return;let r=o$.get(t);return r===void 0&&(r=n().then(e=>u$(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),o$.set(t,r)),r}function p$(){l$&&(s$=document.documentElement.dir||`ltr`,c$=document.documentElement.lang||navigator.language,d$(c$));for(let e of r$)e.requestUpdate()}function m$(e){let t=dZ(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?i$.get(`${n}-${r}`):void 0,idioma:i$.get(n)}}var h$=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){r$.add(this.host),this.host.lang&&d$(this.host.lang)}hostDisconnected(){r$.delete(this.host)}dir(){return`${this.host.dir||s$}`.toLowerCase()}lang(){return`${this.host.lang||c$}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=m$(r);return!!(i?.[e]??a?.[e]??(n?a$?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=m$(this.lang()),i=n?.[e]??r?.[e]??a$?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return oQ(this.lang())}comparar(e,t,n){return n$(this.lang(),e,t,n)}};u$(nZ);var g$={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};u$(g$);var _$=g$,v$,y$=({a:class extends h${static#e=v$=()=>(u$(_$),this)}}.a,v$()),b$=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},x$=ge`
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
`,S$=ge`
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
`,C$={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},w$=e=>(...t)=>({_$litDirective$:e,values:t}),T$=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},E$=w$(class extends T${constructor(e){if(super(e),e.type!==C$.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return tn}}),De=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function Oe(e){return typeof e==`string`&&De.includes(e)}function ke(e,t){if(Oe(e))return e;if(Oe(t))return t}var Ae=ge`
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
`,je={attribute:!0,type:String,converter:rt,reflect:!1,hasChanged:it},Me=(e=je,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function K(e){return(t,n)=>typeof n==`object`?Me(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function Ne(e){return K({...e,state:!0,attribute:!1})}var Pe=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Fe(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Pe(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return Pe(n,r,{get(){return a(this)}})}}var Ie=new WeakMap,Le=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=Ie.get(this);r?r.push(t):Ie.set(this,[t])})};function Re(e,t,n){let r=Ie.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||rt,c=(typeof s==`function`?s:s?.fromAttribute??rt.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var ze=new WeakMap;function Be(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=ze.get(this);i?i.push(t):ze.set(this,[t])})}}function Ve(e,t){let n=ze.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var He=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function Ue(e){return{...Object.fromEntries(He.map(t=>[t,e[t]===!0])),valid:!He.some(t=>e[t])}}var We=class{states=void 0;#e;#t=Ue({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=Ue(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function Ge(e){return typeof e.attachInternals==`function`?e.attachInternals():new We(e)}var Ke,qe,Je,Ye,Xe,Ze,Qe,$e=class extends (Je=yn,qe=[K()],Ke=[K()],Je){constructor(){super(),v(this,`_internals`),y(this,Xe,g(Ye,8,this)),g(Ye,11,this),y(this,Ze,g(Ye,12,this)),g(Ye,15,this),y(this,Qe,!1),v(this,`initialReflectedProperties`,new Map),this._internals=Ge(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){oe(this,Qe)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),se(this,Qe,!0)),Re(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){Ve(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Ye=h(Je),Xe=new WeakMap,Ze=new WeakMap,Qe=new WeakMap,_(Ye,4,`dir`,qe,$e,Xe),_(Ye,4,`lang`,Ke,$e,Ze),re(Ye,$e),v($e,`version`,`0.0.0`),v($e,`dependencies`,{});var Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt=class extends (jt=$e,At=[K({reflect:!0})],kt=[K({reflect:!0})],Ot=[K({type:Boolean,reflect:!0})],Dt=[K({type:Boolean,reflect:!0})],jt){constructor(){super(...arguments),y(this,Nt,g(Mt,8,this,``)),g(Mt,11,this),y(this,Pt,g(Mt,12,this,`primary`)),g(Mt,15,this),y(this,Ft,g(Mt,16,this,!1)),g(Mt,19,this),y(this,It,g(Mt,20,this,!1)),g(Mt,23,this)}render(){return x`
      <span
        part="base"
        class=${E$({badge:!0,[`tema--${ke(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};Mt=h(jt),Nt=new WeakMap,Pt=new WeakMap,Ft=new WeakMap,It=new WeakMap,_(Mt,4,`tema`,At,Lt,Nt),_(Mt,4,`variant`,kt,Lt,Pt),_(Mt,4,`pill`,Ot,Lt,Ft),_(Mt,4,`pulse`,Dt,Lt,It),re(Mt,Lt),v(Lt,`styles`,[Ae,S$,x$]);var{I:Rt}=gn,zt=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Bt=e=>e.strings===void 0,Vt={},Ht=(e,t=Vt)=>e._$AH=t,Ut=ge`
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
`,Wt={name:`default`,resolver:(e,t)=>s(`assets/icons/${t}/${e}.svg`)},Gt=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>s(`assets/${e}/${t}.svg`)})),Kt={caret:`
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
  `},qt=[Wt,{name:`system`,resolver:e=>e in Kt?`data:image/svg+xml,${encodeURIComponent(Kt[e])}`:``},...Gt],Jt=[];function Yt(e){Jt.push(e)}function Xt(e){Jt=Jt.filter(t=>t!==e)}function Zt(e){return qt.find(t=>t.name===e)}var Qt=Symbol(),$t=Symbol(),Dn,On=new Map,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,q,Rn,zn,Bn,Vn,Hn,Un,Wn=class extends (Ln=$e,In=[Ne()],Fn=[K({reflect:!0})],Pn=[K()],Nn=[K()],Mn=[K({reflect:!0})],jn=[K({reflect:!0})],An=[Be(`label`)],kn=[Be([`name`,`src`,`library`,`variant`])],Ln){constructor(){super(...arguments),g(q,5,this),v(this,`initialRender`,!1),y(this,Rn,g(q,8,this,null)),g(q,11,this),y(this,zn,g(q,12,this)),g(q,15,this),y(this,Bn,g(q,16,this)),g(q,19,this),y(this,Vn,g(q,20,this,``)),g(q,23,this),y(this,Hn,g(q,24,this,`default`)),g(q,27,this),y(this,Un,g(q,28,this,`outline`)),g(q,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=x`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?Qt:$t}catch{return $t}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return Qt;Dn||=new DOMParser;let r=Dn.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):Qt}catch{return Qt}}connectedCallback(){super.connectedCallback(),Yt(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Xt(this)}getIconSource(){let e=Zt(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?Zt(this.library):void 0;if(!e){this.svg=null;return}let r=On.get(e);if(r||(r=this.resolveIcon(e,n),On.set(e,r)),!this.initialRender)return;let i=await r;if(i===$t&&On.delete(e),e===this.getIconSource().url){if(zt(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case $t:case Qt:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};q=h(Ln),Rn=new WeakMap,zn=new WeakMap,Bn=new WeakMap,Vn=new WeakMap,Hn=new WeakMap,Un=new WeakMap,_(q,4,`svg`,In,Wn,Rn),_(q,4,`name`,Fn,Wn,zn),_(q,4,`src`,Pn,Wn,Bn),_(q,4,`label`,Nn,Wn,Vn),_(q,4,`library`,Mn,Wn,Hn),_(q,4,`variant`,jn,Wn,Un),_(q,1,`handleLabelChange`,An,Wn),_(q,1,`setIcon`,kn,Wn),re(q,Wn),v(Wn,`styles`,[Ae,Ut]);var Gn=ge`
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
`,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,J,Fr,Ir,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr=class extends (Pr=$e,Nr=[K()],Mr=[K()],jr=[K()],Ar=[K()],kr=[K()],Or=[K()],Dr=[K()],$n=[K()],Qn=[K({attribute:`features-label`})],Zn=[K({attribute:!1})],Xn=[K({attribute:!1})],Yn=[K({attribute:!1})],Jn=[K({attribute:!1})],qn=[K({attribute:!1})],Kn=[K({attribute:!1})],Pr){constructor(){super(...arguments),v(this,`localize`,new y$(this)),v(this,`hasSlotController`,new b$(this,`logo`,`name`)),y(this,Fr,g(J,8,this,``)),g(J,11,this),y(this,Ir,g(J,12,this,``)),g(J,15,this),y(this,Lr,g(J,16,this,``)),g(J,19,this),y(this,Rr,g(J,20,this,``)),g(J,23,this),y(this,zr,g(J,24,this,``)),g(J,27,this),y(this,Br,g(J,28,this,``)),g(J,31,this),y(this,Vr,g(J,32,this,``)),g(J,35,this),y(this,Hr,g(J,36,this,``)),g(J,39,this),y(this,Ur,g(J,40,this,``)),g(J,43,this),y(this,Wr,g(J,44,this,[])),g(J,47,this),y(this,Gr,g(J,48,this,[])),g(J,51,this),y(this,Kr,g(J,52,this,[])),g(J,55,this),y(this,qr,g(J,56,this,[])),g(J,59,this),y(this,Jr,g(J,60,this,[])),g(J,63,this),y(this,Yr,g(J,64,this,null)),g(J,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return x`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
      library="system"></kk-icon>`}linhaDeDocumento(e){return x`<button class="row" type="button" data-document=${e.id} @click=${()=>this.escolher(`document`,e.id)}>
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.title}</span>
      ${this.seta()}
    </button>`}trechos(e){return x`${e.map(e=>e.strong===!0?x`<strong>${e.text}</strong>`:e.text)}`}bloco(e){switch(e.type){case`heading`:return x`<h2 class="doc__heading">${e.text}</h2>`;case`paragraph`:return x`<p>${this.trechos(e.parts)}</p>`;case`list`:return x`<ul class="doc__list">${e.items.map(e=>x`<li>${this.trechos(e)}</li>`)}</ul>`;case`definitions`:return x`<dl class="doc__definitions">
          ${e.items.map(e=>x`<div class="doc__definition">
              <dt>${e.term}</dt>
              <dd>${e.text}</dd>
            </div>`)}
        </dl>`;case`table`:return x`<div class="doc__scroll">
          <table class="doc__table">
            <thead>
              <tr>${e.columns.map(e=>x`<th>${e}</th>`)}</tr>
            </thead>
            <tbody>
              ${e.rows.map(e=>x`<tr>${e.map(e=>x`<td>${e}</td>`)}</tr>`)}
            </tbody>
          </table>
        </div>`;case`code`:return x`<pre class="doc__code">${e.text}</pre>`;case`see`:{let t=e.documents.map(e=>this.documents.find(t=>t.id===e)).filter(e=>e!==void 0);return t.length===0?S:x`<nav class="doc__see" aria-label=${this.localize.term(`aboutSeeAlso`)}>
          <h2 class="doc__heading">${this.localize.term(`aboutSeeAlso`)}</h2>
          <div class="rows">${t.map(e=>this.linhaDeDocumento(e))}</div>
        </nav>`}}}renderDocumento(e){return x`<article part="document" class="doc">
      ${e.subtitle===``?S:x`<p class="doc__subtitle">${e.subtitle}</p>`}
      ${e.blocks.map(e=>this.bloco(e))}
    </article>`}renderCapa(){return x`<section part="cover" class="cover">
      ${this.logo!==``||this.hasSlotController.test(`logo`)?x`<slot name="logo"><img class="cover__logo" src=${this.logo} alt="" /></slot>`:S}
      <h2 class="cover__name"><slot name="name">${this.name}</slot></h2>
      ${this.version===``?S:x`<kk-badge class="cover__version" variant="primary" pill>${this.localize.term(`aboutVersion`,this.version)}</kk-badge>`}
      ${this.tagline===``?S:x`<p class="cover__tagline">${this.tagline}</p>`}
    </section>`}renderAviso(e){let t=x`<kk-icon class="notice__icon" name=${e.icon}></kk-icon>
      <div class="notice__body">
        <strong>${e.title}</strong>
        <p>${e.text}</p>
      </div>`,n=e.id;return n===void 0?x`<div class="notice">${t}</div>`:x`<button class="notice notice--button" type="button" data-notice=${n} @click=${()=>this.escolher(`notice`,n)}>
          ${t} ${this.seta()}
        </button>`}renderAcao(e){return x`<button
      class=${e.danger===!0?`row row--danger`:`row`}
      type="button"
      data-action=${e.id}
      @click=${()=>this.escolher(`action`,e.id)}
    >
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.label}</span>
      ${e.badge===void 0?S:x`<kk-badge variant=${e.badge.variant} pill>${e.badge.label}</kk-badge>`}
      ${this.seta()}
    </button>`}renderLegal(){return this.author===``?S:x`<p part="legal" class="legal">© ${[this.year,this.author].filter(e=>e!==``).join(` `)}. ${this.license===``?this.localize.term(`aboutAllRightsReserved`):this.license}</p>`}render(){return this.document===null?x`
      ${this.renderCapa()}
      ${this.badges.length===0?S:x`<div part="badges" class="badges">
            ${this.badges.map(e=>x`<span class="badge"><kk-icon name=${e.icon}></kk-icon>${e.label}</span>`)}
          </div>`}
      ${this.features.length===0?S:x`${this.featuresLabel===``?S:x`<h2 class="section">${this.featuresLabel}</h2>`}
            <div part="features" class="features">
              ${this.features.map(e=>x`<div class="feature" style="--kk-about-feature-color: ${e.color}">
                  <kk-icon class="feature__icon" name=${e.icon}></kk-icon>
                  <span class="feature__title">${e.title}</span>
                  <span class="feature__text">${e.text}</span>
                </div>`)}
            </div>`}
      ${this.notices.map(e=>this.renderAviso(e))}
      <slot></slot>
      ${this.actions.length===0?S:x`<div part="actions" class="rows actions">${this.actions.map(e=>this.renderAcao(e))}</div>`}
      ${this.documents.length===0?S:x`<h2 class="section">${this.localize.term(`aboutDocuments`)}</h2>
            <div part="documents" class="rows">${this.documents.map(e=>this.linhaDeDocumento(e))}</div>`}
      ${this.renderLegal()}
      ${this.email===``?S:x`<p class="contact">
            <kk-icon name="mail"></kk-icon>
            ${this.localize.term(`aboutContact`)}
            <a href=${`mailto:${this.email}`}>${this.email}</a>
          </p>`}
      <slot name="footer"></slot>
    `:this.renderDocumento(this.document)}};J=h(Pr),Fr=new WeakMap,Ir=new WeakMap,Lr=new WeakMap,Rr=new WeakMap,zr=new WeakMap,Br=new WeakMap,Vr=new WeakMap,Hr=new WeakMap,Ur=new WeakMap,Wr=new WeakMap,Gr=new WeakMap,Kr=new WeakMap,qr=new WeakMap,Jr=new WeakMap,Yr=new WeakMap,_(J,4,`name`,Nr,Xr,Fr),_(J,4,`version`,Mr,Xr,Ir),_(J,4,`tagline`,jr,Xr,Lr),_(J,4,`logo`,Ar,Xr,Rr),_(J,4,`author`,kr,Xr,zr),_(J,4,`year`,Or,Xr,Br),_(J,4,`license`,Dr,Xr,Vr),_(J,4,`email`,$n,Xr,Hr),_(J,4,`featuresLabel`,Qn,Xr,Ur),_(J,4,`badges`,Zn,Xr,Wr),_(J,4,`features`,Xn,Xr,Gr),_(J,4,`notices`,Yn,Xr,Kr),_(J,4,`actions`,Jn,Xr,qr),_(J,4,`documents`,qn,Xr,Jr),_(J,4,`document`,Kn,Xr,Yr),re(J,Xr),v(Xr,`styles`,[Ae,Gn]),v(Xr,`dependencies`,{"kk-badge":Lt,"kk-icon":Wn}),Xr.define(`kk-about`);var Zr=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function Qr(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var $r=ge`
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
`,Di=Symbol.for(``),Oi=e=>{if(e?.r===Di)return e?._$litStatic$},ki=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Di}),Ai=new Map,ji=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Oi(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=Ai.get(e))===void 0&&(o.raw=o,Ai.set(e,t=o)),n=s}return e(t,...n)})(x),Mi={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},Ni=new WeakMap,Pi=new WeakMap,Fi=new WeakMap,Ii=new WeakSet,Li=new WeakMap,Ri=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),Li.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Li.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,Ni.has(this.form)?Ni.get(this.form).add(this.host):Ni.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),Pi.has(this.form)||(Pi.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Fi.has(this.form)||(Fi.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=Ni.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),Pi.has(this.form)&&(this.form.reportValidity=Pi.get(this.form),Pi.delete(this.form)),Fi.has(this.form)&&(this.form.checkValidity=Fi.get(this.form),Fi.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&Ni.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Li.set(this.host,[])};handleInteraction=e=>{let t=Li.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?Ii.add(e):Ii.delete(e),e.requestUpdate()}doAction(e,t){this.form&&Bi(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!Ii.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},zi=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function Bi(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,Da,Y,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va=class extends (Da=$e,$i=[Fe(`.icon-button`)],Qi=[Ne()],Zi=[K()],Xi=[K()],Yi=[K()],Ji=[K()],qi=[K()],Ki=[K()],Gi=[K()],Wi=[K()],Ui=[K({type:Boolean,reflect:!0})],Hi=[K()],Vi=[K({reflect:!0})],Da){constructor(){super(...arguments),y(this,Oa,g(Y,8,this)),g(Y,11,this),y(this,ka,g(Y,12,this,!1)),g(Y,15,this),y(this,Aa,g(Y,16,this)),g(Y,19,this),y(this,ja,g(Y,20,this)),g(Y,23,this),y(this,Ma,g(Y,24,this,`outline`)),g(Y,27,this),y(this,Na,g(Y,28,this)),g(Y,31,this),y(this,Pa,g(Y,32,this)),g(Y,35,this),y(this,Fa,g(Y,36,this)),g(Y,39,this),y(this,Ia,g(Y,40,this)),g(Y,43,this),y(this,La,g(Y,44,this,``)),g(Y,47,this),y(this,Ra,g(Y,48,this,!1)),g(Y,51,this),y(this,za,g(Y,52,this,`button`)),g(Y,55,this),y(this,Ba,g(Y,56,this)),g(Y,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&Bi(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?ki`a`:ki`button`;return ji`
      <${t}
        part="base"
        class=${E$({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};Y=h(Da),Oa=new WeakMap,ka=new WeakMap,Aa=new WeakMap,ja=new WeakMap,Ma=new WeakMap,Na=new WeakMap,Pa=new WeakMap,Fa=new WeakMap,Ia=new WeakMap,La=new WeakMap,Ra=new WeakMap,za=new WeakMap,Ba=new WeakMap,_(Y,4,`button`,$i,Va,Oa),_(Y,4,`hasFocus`,Qi,Va,ka),_(Y,4,`name`,Zi,Va,Aa),_(Y,4,`library`,Xi,Va,ja),_(Y,4,`variant`,Yi,Va,Ma),_(Y,4,`src`,Ji,Va,Na),_(Y,4,`href`,qi,Va,Pa),_(Y,4,`target`,Ki,Va,Fa),_(Y,4,`download`,Gi,Va,Ia),_(Y,4,`label`,Wi,Va,La),_(Y,4,`disabled`,Ui,Va,Ra),_(Y,4,`type`,Hi,Va,za),_(Y,4,`form`,Vi,Va,Ba),re(Y,Va),v(Va,`styles`,[Ae,$r]),v(Va,`dependencies`,{"kk-icon":Wn});var Ha=ge`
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
`,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,Do,Oo,ko,X,Ao,jo,Mo,No,Po,Fo,Io,Lo,Ro,zo,Bo,Vo=class e extends (ko=$e,Oo=[Fe(`[part~="base"]`)],Do=[Fe(`.alert__countdown-elapsed`)],$a=[K({type:Boolean,reflect:!0})],Qa=[K()],Za=[K({type:Boolean,reflect:!0})],Xa=[K({reflect:!0})],Ya=[K({reflect:!0})],Ja=[K({type:Number})],qa=[K({type:String,reflect:!0})],Ka=[Ne()],Ga=[Ne()],Wa=[Be(`open`,{waitUntilFirstUpdate:!0})],Ua=[Be(`duration`)],ko){constructor(){super(...arguments),g(X,5,this),v(this,`autoHideTimeout`),v(this,`remainingTimeInterval`),v(this,`countdownAnimation`),v(this,`hasSlotController`,new b$(this,`icon`,`heading`,`action`)),v(this,`localize`,new y$(this)),v(this,`origemDoFoco`),y(this,Ao,g(X,8,this)),g(X,11,this),y(this,jo,g(X,12,this)),g(X,15,this),y(this,Mo,g(X,16,this,!1)),g(X,19,this),y(this,No,g(X,20,this,``)),g(X,23,this),y(this,Po,g(X,24,this,!1)),g(X,27,this),y(this,Fo,g(X,28,this,``)),g(X,31,this),y(this,Io,g(X,32,this,`primary`)),g(X,35,this),y(this,Lo,g(X,36,this,1/0)),g(X,39,this),y(this,Ro,g(X,40,this)),g(X,43,this),y(this,zo,g(X,44,this,this.duration)),g(X,47,this),y(this,Bo,g(X,48,this,!1)),g(X,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await ey(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);Zr(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await ey(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,Qr(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,Qr(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return x`
      <div
        part="base"
        class=${E$({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${ke(this.tema,this.variant)??`primary`}`]:!0})}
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
          ${this.heading||this.hasSlotController.test(`heading`)?x`<div part="heading" class="alert__heading"><slot name="heading">${this.heading}</slot></div>`:S}
          <slot></slot>
          <div part="action" class="alert__action" ?hidden=${!this.hasSlotController.test(`action`)}>
            <slot name="action"></slot>
          </div>
        </div>

        ${this.closable?x`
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

        ${this.countdown?x`
              <div
                class=${E$({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};X=h(ko),Ao=new WeakMap,jo=new WeakMap,Mo=new WeakMap,No=new WeakMap,Po=new WeakMap,Fo=new WeakMap,Io=new WeakMap,Lo=new WeakMap,Ro=new WeakMap,zo=new WeakMap,Bo=new WeakMap,_(X,4,`base`,Oo,Vo,Ao),_(X,4,`countdownElement`,Do,Vo,jo),_(X,4,`open`,$a,Vo,Mo),_(X,4,`heading`,Qa,Vo,No),_(X,4,`closable`,Za,Vo,Po),_(X,4,`tema`,Xa,Vo,Fo),_(X,4,`variant`,Ya,Vo,Io),_(X,4,`duration`,Ja,Vo,Lo),_(X,4,`countdown`,qa,Vo,Ro),_(X,4,`remainingTime`,Ka,Vo,zo),_(X,4,`transicao`,Ga,Vo,Bo),_(X,1,`handleOpenChange`,Wa,Vo),_(X,1,`handleDurationChange`,Ua,Vo),re(X,Vo),v(Vo,`styles`,[Ae,S$,Ha]),v(Vo,`dependencies`,{"kk-icon-button":Va}),v(Vo,`currentToastStack`),Vo.define(`kk-alert`),Lt.define(`kk-badge`);function Ho(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function Uo(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var Wo=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),Uo(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,Ho(t),t)}},Go=ge`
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
`,Ko=class extends $e{static styles=[Ae,Go];localize=new y$(this);render(){return x`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}},qo=ge`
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
`,Jo,Yo,Xo,Zo,Qo,$o,Ds,Os,ks,As,js,Ms,Ns,Ps,Fs,Is,Ls,Rs,zs,Bs,Vs,Hs,Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs,Z,Qs,$s,Dc,Oc,kc,Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc,Q=class extends (Zs=$e,Xs=[Fe(`.button`)],Ys=[Ne()],Js=[Ne()],qs=[K()],Ks=[K({reflect:!0})],Gs=[K({reflect:!0})],Ws=[K({reflect:!0})],Us=[K({type:Boolean,reflect:!0})],Hs=[K({type:Boolean,reflect:!0})],Vs=[K({type:Boolean,reflect:!0})],Bs=[K({type:Boolean,reflect:!0})],zs=[K({type:Boolean,reflect:!0})],Rs=[K({type:Boolean,reflect:!0})],Ls=[K({type:Boolean,reflect:!0})],Is=[K({type:Boolean,reflect:!0})],Fs=[K()],Ps=[K()],Ns=[K()],Ms=[K()],js=[K()],As=[K()],ks=[K()],Os=[K()],Ds=[K({attribute:`formaction`})],$o=[K({attribute:`formenctype`})],Qo=[K({attribute:`formmethod`})],Zo=[K({attribute:`formnovalidate`,type:Boolean})],Xo=[K({attribute:`formtarget`})],Yo=[Be(`disabled`,{waitUntilFirstUpdate:!0})],Jo=[Be(`loading`,{waitUntilFirstUpdate:!0})],Zs){constructor(){super(...arguments),g(Z,5,this),v(this,`formControlController`,new Ri(this,{assumeInteractionOn:[`click`]})),v(this,`hasSlotController`,new b$(this,`[default]`,`prefix`,`suffix`)),v(this,`localize`,new y$(this)),y(this,Qs,g(Z,8,this)),g(Z,11,this),y(this,$s,g(Z,12,this,!1)),g(Z,15,this),y(this,Dc,g(Z,16,this,!1)),g(Z,19,this),y(this,Oc,g(Z,20,this,``)),g(Z,23,this),y(this,kc,g(Z,24,this,``)),g(Z,27,this),y(this,Ac,g(Z,28,this,`default`)),g(Z,31,this),y(this,jc,g(Z,32,this,`medium`)),g(Z,35,this),y(this,Mc,g(Z,36,this,!1)),g(Z,39,this),y(this,Nc,g(Z,40,this,!1)),g(Z,43,this),y(this,Pc,g(Z,44,this,!1)),g(Z,47,this),y(this,Fc,g(Z,48,this,!1)),g(Z,51,this),y(this,Ic,g(Z,52,this,!1)),g(Z,55,this),y(this,Lc,g(Z,56,this,!1)),g(Z,59,this),y(this,Rc,g(Z,60,this,!1)),g(Z,63,this),y(this,zc,g(Z,64,this,!1)),g(Z,67,this),y(this,Bc,g(Z,68,this,`button`)),g(Z,71,this),y(this,Vc,g(Z,72,this,``)),g(Z,75,this),y(this,Hc,g(Z,76,this,``)),g(Z,79,this),y(this,Uc,g(Z,80,this,``)),g(Z,83,this),y(this,Wc,g(Z,84,this)),g(Z,87,this),y(this,Gc,g(Z,88,this,`noreferrer noopener`)),g(Z,91,this),y(this,Kc,g(Z,92,this)),g(Z,95,this),y(this,qc,g(Z,96,this)),g(Z,99,this),y(this,Jc,g(Z,100,this)),g(Z,103,this),y(this,Yc,g(Z,104,this)),g(Z,107,this),y(this,Xc,g(Z,108,this)),g(Z,111,this),y(this,Zc,g(Z,112,this)),g(Z,115,this),y(this,Qc,g(Z,116,this)),g(Z,119,this)}get validity(){return this.isButton()?this.button.validity:zi}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),Uo(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=ke(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?ki`a`:ki`button`;return ji`
      <${r}
        part="base"
        class=${E$({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?ji`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?ji`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:ji`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?ji` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?ji`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};Z=h(Zs),Qs=new WeakMap,$s=new WeakMap,Dc=new WeakMap,Oc=new WeakMap,kc=new WeakMap,Ac=new WeakMap,jc=new WeakMap,Mc=new WeakMap,Nc=new WeakMap,Pc=new WeakMap,Fc=new WeakMap,Ic=new WeakMap,Lc=new WeakMap,Rc=new WeakMap,zc=new WeakMap,Bc=new WeakMap,Vc=new WeakMap,Hc=new WeakMap,Uc=new WeakMap,Wc=new WeakMap,Gc=new WeakMap,Kc=new WeakMap,qc=new WeakMap,Jc=new WeakMap,Yc=new WeakMap,Xc=new WeakMap,Zc=new WeakMap,Qc=new WeakMap,_(Z,4,`button`,Xs,Q,Qs),_(Z,4,`hasFocus`,Ys,Q,$s),_(Z,4,`invalid`,Js,Q,Dc),_(Z,4,`title`,qs,Q,Oc),_(Z,4,`tema`,Ks,Q,kc),_(Z,4,`variant`,Gs,Q,Ac),_(Z,4,`size`,Ws,Q,jc),_(Z,4,`caret`,Us,Q,Mc),_(Z,4,`disabled`,Hs,Q,Nc),_(Z,4,`loading`,Vs,Q,Pc),_(Z,4,`outline`,Bs,Q,Fc),_(Z,4,`pill`,zs,Q,Ic),_(Z,4,`circle`,Rs,Q,Lc),_(Z,4,`swipe`,Ls,Q,Rc),_(Z,4,`expand`,Is,Q,zc),_(Z,4,`type`,Fs,Q,Bc),_(Z,4,`name`,Ps,Q,Vc),_(Z,4,`value`,Ns,Q,Hc),_(Z,4,`href`,Ms,Q,Uc),_(Z,4,`target`,js,Q,Wc),_(Z,4,`rel`,As,Q,Gc),_(Z,4,`download`,ks,Q,Kc),_(Z,4,`form`,Os,Q,qc),_(Z,4,`formAction`,Ds,Q,Jc),_(Z,4,`formEnctype`,$o,Q,Yc),_(Z,4,`formMethod`,Qo,Q,Xc),_(Z,4,`formNoValidate`,Zo,Q,Zc),_(Z,4,`formTarget`,Xo,Q,Qc),_(Z,1,`handleDisabledChange`,Yo,Q),_(Z,1,`handleLoadingChange`,Jo,Q),re(Z,Q),v(Q,`styles`,[Ae,S$,qo]),v(Q,`dependencies`,{"kk-icon":Wn,"kk-spinner":Ko}),Q.define(`kk-button`);var $c=ge`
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
`,Dl,Ol,kl,Al,jl,Ml,Nl,Pl,Fl,Il,Ll,Rl,zl,Bl=class extends (Nl=$e,Ml=[Fe(`.dialog`)],jl=[K({type:Boolean,reflect:!0})],Al=[K({reflect:!0})],kl=[K({attribute:`no-header`,type:Boolean,reflect:!0})],Ol=[K({attribute:`has-form`,type:Boolean,reflect:!0})],Dl=[Be(`open`,{waitUntilFirstUpdate:!0})],Nl){constructor(){super(...arguments),g(Pl,5,this),v(this,`hasSlotController`,new b$(this,`footer`)),v(this,`localize`,new y$(this)),y(this,Fl,g(Pl,8,this)),g(Pl,11,this),y(this,Il,g(Pl,12,this,!1)),g(Pl,15,this),y(this,Ll,g(Pl,16,this,``)),g(Pl,19,this),y(this,Rl,g(Pl,20,this,!1)),g(Pl,23,this),y(this,zl,g(Pl,24,this,!1)),g(Pl,27,this),v(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return x`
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
          ${this.noHeader?``:x`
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

          ${this.hasSlotController.test(`footer`)?x`
                <footer part="footer" class="dialog__footer">
                  <slot name="footer"></slot>
                </footer>
              `:``}
        </div>
      </dialog>
    `}};Pl=h(Nl),Fl=new WeakMap,Il=new WeakMap,Ll=new WeakMap,Rl=new WeakMap,zl=new WeakMap,_(Pl,4,`dialog`,Ml,Bl,Fl),_(Pl,4,`open`,jl,Bl,Il),_(Pl,4,`label`,Al,Bl,Ll),_(Pl,4,`noHeader`,kl,Bl,Rl),_(Pl,4,`hasForm`,Ol,Bl,zl),_(Pl,1,`handleOpenChange`,Dl,Bl),re(Pl,Bl),v(Bl,`styles`,[Ae,$c]),v(Bl,`dependencies`,{"kk-icon-button":Va}),Bl.define(`kk-dialog`),Wn.define(`kk-icon`),Va.define(`kk-icon-button`);var Vl=ge`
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
`;(class extends $e{static styles=[Ae,Vl];static dependencies={"kk-icon":Wn};localize=new y$(this);render(){return x`
      <div
        part="base"
        class=${E$({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),Ko.define(`kk-spinner`);var Hl=ge`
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
`,Ul=w$(class extends T${constructor(e){if(super(e),e.type!==C$.PROPERTY&&e.type!==C$.ATTRIBUTE&&e.type!==C$.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Bt(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===tn||t===S)return t;let n=e.element,r=e.name;if(e.type===C$.PROPERTY){if(t===n[r])return tn}else if(e.type===C$.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return tn}else if(e.type===C$.ATTRIBUTE&&n.getAttribute(r)===t+``)return tn;return Ht(e),t}}),Wl=ge`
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
`,Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql,$l,Du,Ou,ku,Au,ju,Mu,$,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu=class extends (Mu=$e,ju=[Fe(`input[type="checkbox"]`)],Au=[Ne()],ku=[K()],Ou=[K()],Du=[K()],$l=[K({reflect:!0})],Ql=[K({type:Boolean,reflect:!0})],Zl=[K({type:Boolean,reflect:!0})],Xl=[Le(`checked`)],Yl=[K({reflect:!0,converter:Mi})],Jl=[K({type:Boolean,reflect:!0})],ql=[K({attribute:`help-text`})],Kl=[Be([`checked`,`value`],{waitUntilFirstUpdate:!0})],Gl=[Be(`disabled`,{waitUntilFirstUpdate:!0})],Mu){constructor(){super(...arguments),g($,5,this),v(this,`validade`,new Wo(this,{interacaoEm:[`kk-input`]})),v(this,`hasSlotController`,new b$(this,`help-text`)),y(this,Nu,g($,8,this)),g($,11,this),y(this,Pu,g($,12,this,!1)),g($,15,this),y(this,Fu,g($,16,this,``)),g($,19,this),y(this,Iu,g($,20,this,``)),g($,23,this),y(this,Lu,g($,24,this)),g($,27,this),y(this,Ru,g($,28,this,`medium`)),g($,31,this),y(this,zu,g($,32,this,!1)),g($,35,this),y(this,Bu,g($,36,this,!1)),g($,39,this),v(this,`defaultChecked`,g($,52,this,!1)),g($,55,this),y(this,Vu,g($,40,this,``)),g($,43,this),y(this,Hu,g($,44,this,!1)),g($,47,this),y(this,Uu,g($,48,this,``)),g($,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return x`
      <div
        class=${E$({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${E$({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${D(this.value)}
            .checked=${Ul(this.checked)}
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
    `}};$=h(Mu),Nu=new WeakMap,Pu=new WeakMap,Fu=new WeakMap,Iu=new WeakMap,Lu=new WeakMap,Ru=new WeakMap,zu=new WeakMap,Bu=new WeakMap,Vu=new WeakMap,Hu=new WeakMap,Uu=new WeakMap,_($,4,`input`,ju,Wu,Nu),_($,4,`hasFocus`,Au,Wu,Pu),_($,4,`title`,ku,Wu,Fu),_($,4,`name`,Ou,Wu,Iu),_($,4,`value`,Du,Wu,Lu),_($,4,`size`,$l,Wu,Ru),_($,4,`disabled`,Ql,Wu,zu),_($,4,`checked`,Zl,Wu,Bu),_($,4,`form`,Yl,Wu,Vu),_($,4,`required`,Jl,Wu,Hu),_($,4,`helpText`,ql,Wu,Uu),_($,1,`handleStateChange`,Kl,Wu),_($,1,`handleDisabledChange`,Gl,Wu),_($,5,`defaultChecked`,Xl,Wu),re($,Wu),v(Wu,`styles`,[Ae,Wl,Hl]),v(Wu,`formAssociated`,!0),Wu.define(`kk-switch`);async function Gu(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{_n(n(a,i,o),i)};return o(),i.ask(t)}function Ku(e,t){return Gu(t.titulo,!1,n=>x`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}var qu=`instalar-ios`,Ju=`instalar`;function Yu(e,t){return e===Ju?(rr(),!0):e===qu&&(Gu(t.instalarIos,void 0,e=>x`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}var Xu=e=>({type:`paragraph`,parts:[{text:e}]}),Zu=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),Qu=e=>({type:`heading`,text:e}),$u=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),Dd=`Última atualização: dezembro de 2026`,Od=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:Dd,blocks:[Qu(`1. Aceitação dos termos`),Xu(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),Qu(`2. O que é o aplicativo`),Xu(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),Qu(`3. As partidas`),Xu(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),Qu(`4. Uso permitido`),Xu(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),$u(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),Qu(`5. Limitação de responsabilidade`),Zu(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),Qu(`6. Alterações nos termos`),Xu(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),Qu(`7. Lei aplicável`),Xu(`Estes termos seguem a legislação brasileira.`),Qu(`8. Contato`),Xu(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:Dd,blocks:[Qu(`1. Nada sai do aparelho`),Zu(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),Qu(`2. O que fica guardado`),Xu(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),$u(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),Xu(`Nenhum desses dados diz quem você é, e nenhum é enviado a lugar algum.`),Qu(`3. Conexão com a internet`),Xu(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),Qu(`4. Como apagar`),Xu(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),Qu(`5. Lei Geral de Proteção de Dados`),Xu(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),Qu(`6. Alterações nesta política`),Xu(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:Dd,blocks:[Xu(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),Qu(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},Xu(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),Qu(`2. Ícones e fontes`),Zu(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[Zu(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),Qu(`1. Uso permitido`),Zu(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),Qu(`2. Restrições`),Xu(`Sem autorização por escrito do titular, não é permitido:`),$u(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),Qu(`3. Materiais de terceiros`),Xu(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),Qu(`4. Isenção de garantias`),Zu(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],kd=new Map(Od.map(e=>[e.id,e])),Ad={projetos:{loja:{versao:`2.0.20`,build:`2026-12-19T19:29:19.944Z`},bioma:{versao:`2.0.0`,build:`2026-12-25T22:18:22.116Z`},admin:{versao:`2.0.34`,build:`2026-12-25T22:18:22.116Z`},note:{versao:`2.0.14`,build:`2026-12-19T20:56:51.828Z`},ui:{versao:`2.0.56`,build:`2026-12-25T22:15:12.409Z`},dev:{versao:`2.0.62`,build:`2026-12-25T00:05:52.094Z`},corretor:{versao:`2.0.15`,build:`2026-12-19T21:00:40.897Z`},gota:{versao:`0.1.12`,build:`2026-12-19T21:00:58.420Z`},jogos:{versao:`2.0.21`,build:`2026-12-25T01:17:15.312Z`},habits:{versao:`0.1.4`,build:`2026-12-19T21:01:54.622Z`},org:{versao:`2.0.13`,build:`2026-12-19T21:00:14.449Z`},vendas:{versao:`2.0.18`,build:`2026-12-24T21:04:50.445Z`},gotaKo:{versao:`0.1.0`,build:`2026-12-25T21:19:50.951Z`},vendasKo:{versao:`0.1.0`,build:`2026-12-25T20:54:25.399Z`},sql:{versao:`3.54.1`,build:`2026-12-17T19:55:44.182Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.34`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.15`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.62`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.12`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.4`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.21`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.20`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.14`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.13`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.18`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.56`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`},{nome:`@kobi/gota-ko`,versao:`0.1.0`,caminho:`hmje/pwas/gota`},{nome:`@kobi/vendas-ko`,versao:`0.1.0`,caminho:`hmje/pwas/vendas`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150752,testes:60},admin:{arquivos:108,linhas:34311,testes:15},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},gotaKo:{arquivos:73,linhas:12897,testes:11},vendasKo:{arquivos:18,linhas:1819,testes:2},jogos:{arquivos:146,linhas:22306,testes:25},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13315,testes:20},ui:{arquivos:458,linhas:71406,testes:124},bioma:{arquivos:180,linhas:56281,testes:83}},atividade:{loja:[0,0,0,0,67,77,67,91,2,27,5,2],admin:[28,13,20,13,18,11,10,33,9,24,12,18],note:[54,21,8,4,9,6,4,42,9,24,2,2],org:[74,7,2,2,8,7,4,48,5,30,3,3],corretor:[0,0,0,0,0,0,17,45,4,30,3,2],gota:[0,0,0,0,0,0,0,13,5,40,4,2],vendas:[0,0,0,4,12,8,7,21,5,14,4,2],gotaKo:[0,0,0,0,0,0,0,0,0,0,0,2],vendasKo:[0,0,0,0,0,0,0,0,0,0,0,2],jogos:[0,0,0,0,0,0,0,0,0,42,3,11],habits:[0,0,0,0,0,0,0,0,0,0,5,2],dev:[19,11,24,24,35,13,30,45,8,27,29,20],ui:[38,10,7,4,14,19,13,54,3,34,5,3],bioma:[53,13,28,19,35,25,44,93,13,71,26,30]}}.projetos.jogos?.versao??``,jd=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function Md(){if(!await Ku(E.acoes,{titulo:E.sobre.apagarTitulo,texto:E.sobre.apagarTexto,rotuloConfirmar:E.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!jd.has(t)&&localStorage.removeItem(t);xc(E.sobre.apagado),Cn()}function Nd(){return[{icon:`puzzle`,color:`#1458a8`,title:E.sobre.recRaciocinio,text:E.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:E.sobre.recPecas,text:E.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:E.sobre.recReflexo,text:E.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:E.sobre.recPartida,text:E.sobre.recPartidaTexto}]}function Pd(e){let{kind:t,id:n}=e.detail;t===`action`&&Yu(n,{...E.instalacao,fechar:E.acoes.fechar})||(t===`document`?b(`sobre/${n}`):t===`notice`?b(`ajustes`):n===`apagar`&&Md())}function Fd(){var e;let t=[...(e=E.instalacao,[...nr()?[{id:qu,icon:`brand-apple`,label:e.instalarIos}]:[],...En===null?[]:[{id:Ju,icon:`download`,label:e.instalar}]]),{id:`apagar`,icon:`trash`,label:E.sobre.apagarPartidas,danger:!0}];return C`<kk-about
    name=${E.app.nome}
    version=${Ad}
    tagline=${E.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${E.sobre.email}
    features-label=${E.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:E.sobre.seloOffline},{icon:`ad-off`,label:E.sobre.seloSemAnuncio},{icon:`eye-off`,label:E.sobre.seloSemRastreio},{icon:`accessible`,label:E.sobre.seloAcessivel}]}
    .features=${Nd()}
    .notices=${[{icon:`shield-lock`,title:E.sobre.privacidadeTitulo,text:E.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:E.sobre.acessibilidadeTitulo,text:E.sobre.acessibilidadeTexto}]}
    .actions=${t}
    .documents=${Od}
    @kk-about-select=${Pd}
  ></kk-about>`}function Id(e){let t=e===void 0?void 0:function(e){return kd.get(e)}(e);return t===void 0?{cabecalho:{titulo:E.modulos.sobre,voltarPara:`home`},conteudo:Fd()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:function(e){return C`<kk-about .document=${e} .documents=${Od} @kk-about-select=${Pd}></kk-about>`}(t)}}o(`./ui`);var Ld=document.querySelector(`#app`),Rd={modulo:`home`,args:[],query:new URLSearchParams},zd=()=>CX.find(e=>e.id===Rd.modulo);function Bd(){switch(Rd.modulo){case`home`:return{cabecalho:{titulo:E.app.nome},conteudo:tZ()};case`sobre`:return Id(Rd.args[0]);case`ajustes`:return{cabecalho:{titulo:E.modulos.ajustes,voltarPara:`home`},conteudo:Sc()};default:return{cabecalho:{titulo:E.erro.naoEncontrado,voltarPara:`home`},conteudo:wn()}}}function Vd(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function Hd(){if(Ld===null)return;let e=zd();if(document.documentElement.dataset.modulo=e===void 0?Rd.modulo:`jogo`,e!==void 0){document.title=`${e.nome} — ${r.displayName}`,ua(C`${Ta(`${Rd.modulo}/${Rd.args[0]??``}`,e.tela(Rd.args[0],Wd))}`,Ld);return}let{cabecalho:t,conteudo:n}=Bd();document.title=Rd.modulo===`home`?r.displayName:`${t.titulo} — ${r.displayName}`,ua(C`${Ta(Rd.modulo,wX(t,n,Wd))}`,Ld),Vd()}var Ud=!1;function Wd(){Ud||(Ud=!0,requestAnimationFrame(()=>{Ud=!1,Hd()}))}function Gd(){lc(sc,dc),Ld!==null&&(Ld.removeAttribute(`aria-busy`),function(e){Sn=e}(Hd),Tn(e=>{Rd=e;for(let e of CX)e.esquecer();Hd(),Vd()}),document.addEventListener(`keydown`,e=>{Rd.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&zd()?.tecla?.(e.key,Wd)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>zd()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||Rd.args[0]!==`jogar`||zd()?.bater?.()&&Wd()},1e3),function(e){return er.add(e),()=>er.delete(e)}(Wd),function(){let e=Cc({onNeedRefresh(){bc(E.atualizacao,()=>{e(!0)})}})}(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&b(`home`);try{Gd()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{nZ as n,g$ as t};