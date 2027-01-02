(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var d=Symbol.for(`kobi.basePath`),ee=globalThis;function fe(e){ee[d]=e}function xe(e=``){if(!ee[d]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));fe(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(ee[d]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var i=Object.create,a=Object.defineProperty,o=Object.getOwnPropertyDescriptor,s=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),c=e=>{throw TypeError(e)},l=(e,t,n)=>t in e?a(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,u=(e,t)=>a(e,`name`,{value:t,configurable:!0}),e=e=>[,,,i(e?.[s(`metadata`)]??null)],f=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],p=e=>e!==void 0&&typeof e!=`function`?c(`Function expected`):e,m=(e,t,n,r,i)=>({kind:f[e],name:t,metadata:r,addInitializer:e=>n._?c(`Already initialized`):i.push(p(e||null))}),h=(e,t)=>l(t,s(`metadata`),e[3]),g=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},t=(e,t,n,r,i,s)=>{var l,d,g,ee,_,v=t&7,y=!!(t&8),ae=!!(t&16),b=v>3?e.length+1:v?y?1:2:0,oe=f[v+5],se=v>3&&(e[b-1]=[]),ce=e[b]||(e[b]=[]),le=v&&(!ae&&!y&&(i=i.prototype),v<5&&(v>3||!ae)&&o(v<4?i:{get[n](){return ne(this,s)},set[n](e){return re(this,s,e)}},n));v?ae&&v<4&&u(s,(v>2?`set `:v>1?`get `:``)+n):u(i,n);for(var ue=r.length-1;ue>=0;ue--)ee=m(v,n,g={},e[3],ce),v&&(ee.static=y,ee.private=ae,_=ee.access={has:ae?e=>te(i,e):e=>n in e},v^3&&(_.get=ae?e=>(v^1?ne:ie)(e,i,v^4?s:le.get):e=>e[n]),v>2&&(_.set=ae?(e,t)=>re(e,i,t,v^4?s:le.set):(e,t)=>e[n]=t)),d=(0,r[ue])(v?v<4?ae?s:le[oe]:v>4?void 0:{get:le.get,set:le.set}:i,ee),g._=1,v^4||d===void 0?p(d)&&(v>4?se.unshift(d):v?ae?s=d:le[oe]=d:i=d):typeof d!=`object`||!d?c(`Object expected`):(p(l=d.get)&&(le.get=l),p(l=d.set)&&(le.set=l),p(l=d.init)&&se.unshift(l));return v||h(e,i),le&&a(i,n,le),ae?v^4?s:le:i},_=(e,t,n)=>l(e,typeof t==`symbol`?t:t+``,n),v=(e,t,n)=>t.has(e)||c(`Cannot `+n),te=(e,t)=>Object(t)===t?e.has(t):c(`Cannot use the "in" operator on this value`),ne=(e,t,n)=>(v(e,t,`read from private field`),n?n.call(e):t.get(e)),y=(e,t,n)=>t.has(e)?c(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),re=(e,t,n,r)=>(v(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ie=(e,t,n)=>(v(e,t,`access private method`),n);function ae(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function b(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}var oe=globalThis,se=oe.ShadowRoot&&(oe.ShadyCSS===void 0||oe.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,ce=Symbol(),le=new WeakMap,ue=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==ce)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(se&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=le.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&le.set(t,e))}return e}toString(){return this.cssText}},de=e=>new ue(typeof e==`string`?e:e+``,void 0,ce),n=(e,...t)=>new ue(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,ce),pe=(e,t)=>{if(se)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=oe.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},me=se?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return de(t)})(e):e,{is:he,defineProperty:ge,getOwnPropertyDescriptor:_e,getOwnPropertyNames:ve,getOwnPropertySymbols:ye,getPrototypeOf:be}=Object,r=globalThis,Se=r.trustedTypes,Ce=Se?Se.emptyScript:``,we=r.reactiveElementPolyfillSupport,Te=(e,t)=>e,Ee={toAttribute(e,t){switch(t){case Boolean:e=e?Ce:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},De=(e,t)=>!he(e,t),Oe={attribute:!0,type:String,converter:Ee,reflect:!1,useDefault:!1,hasChanged:De};Symbol.metadata??=Symbol(`metadata`),r.litPropertyMetadata??=new WeakMap;var ke=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Oe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ge(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=_e(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Oe}static _$Ei(){if(this.hasOwnProperty(Te(`elementProperties`)))return;let e=be(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Te(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Te(`properties`))){let e=this.properties,t=[...ve(e),...ye(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(me(e))}else e!==void 0&&t.push(me(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return pe(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?Ee:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Ee:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??De)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};ke.elementStyles=[],ke.shadowRootOptions={mode:`open`},ke[Te(`elementProperties`)]=new Map,ke[Te(`finalized`)]=new Map,we?.({ReactiveElement:ke}),(r.reactiveElementVersions??=[]).push(`2.1.2`);var Ae=globalThis,je=e=>e,Me=Ae.trustedTypes,Ne=Me?Me.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Pe=`$lit$`,Fe=`lit$${Math.random().toFixed(9).slice(2)}$`,Ie=`?`+Fe,Le=`<${Ie}>`,Re=document,ze=()=>Re.createComment(``),et=e=>e===null||typeof e!=`object`&&typeof e!=`function`,tt=Array.isArray,nt=e=>tt(e)||typeof e?.[Symbol.iterator]==`function`,rt=`[ 	
\f\r]`,it=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,at=/-->/g,ot=/>/g,st=RegExp(`>|${rt}(?:([^\\s"'>=/]+)(${rt}*=${rt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),ct=/'/g,lt=/"/g,ut=/^(?:script|style|textarea|title)$/i,x=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),dt=Symbol.for(`lit-noChange`),S=Symbol.for(`lit-nothing`),ft=new WeakMap,pt=Re.createTreeWalker(Re,129);function mt(e,t){if(!tt(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Ne===void 0?t:Ne.createHTML(t)}var ht=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=it;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===it?c[1]===`!--`?o=at:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=st):(ut.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=st):o=ot:o===st?c[0]===`>`?(o=i??it,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?st:c[3]===`"`?lt:ct):o===lt||o===ct?o=st:o===at||o===ot?o=it:(o=st,i=void 0);let d=o===st&&e[t+1].startsWith(`/>`)?` `:``;a+=o===it?n+Le:l>=0?(r.push(s),n.slice(0,l)+Pe+n.slice(l)+Fe+d):n+Fe+(l===-2?t:d)}return[mt(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},gt=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ht(t,n);if(this.el=e.createElement(l,r),pt.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=pt.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Pe)){let t=u[o++],n=i.getAttribute(e).split(Fe),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?xt:r[1]===`?`?St:r[1]===`@`?Ct:bt}),i.removeAttribute(e)}else e.startsWith(Fe)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ut.test(i.tagName)){let e=i.textContent.split(Fe),t=e.length-1;if(t>0){i.textContent=Me?Me.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],ze()),pt.nextNode(),c.push({type:2,index:++a});i.append(e[t],ze())}}}else if(i.nodeType===8){if(i.data===Ie)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Fe,e+1))!==-1;)c.push({type:7,index:a}),e+=Fe.length-1}}a++}}static createElement(e,t){let n=Re.createElement(`template`);return n.innerHTML=e,n}};function _t(e,t,n=e,r){if(t===dt)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=et(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=_t(e,i._$AS(e,t.values),i,r)),t}var vt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Re).importNode(t,!0);pt.currentNode=r;let i=pt.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new yt(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new wt(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=pt.nextNode(),a++)}return pt.currentNode=Re,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},yt=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=_t(this,e,t),et(e)?e===S||e==null||e===``?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==dt&&this._(e):e._$litType$===void 0?e.nodeType===void 0?nt(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==S&&et(this._$AH)?this._$AA.nextSibling.data=e:this.T(Re.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=gt.createElement(mt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new vt(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ft.get(e.strings);return t===void 0&&ft.set(e.strings,t=new gt(e)),t}k(t){tt(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(ze()),this.O(ze()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=je(e).nextSibling;je(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},bt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=S}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=_t(this,e,t,0),(a=!et(e)||e!==this._$AH&&e!==dt)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=_t(this,r[n+o],t,o))===dt&&(s=this._$AH[o]),a||=!et(s)||s!==this._$AH[o],s===S?e=S:e!==S&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},xt=class extends bt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}},St=class extends bt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==S)}},Ct=class extends bt{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=_t(this,e,t,0)??S)===dt)return;let n=this._$AH,r=e===S&&n!==S||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==S&&(n===S||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},wt=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){_t(this,e)}},Tt={M:Pe,P:Fe,A:Ie,C:1,L:ht,R:vt,D:nt,V:_t,I:yt,H:bt,N:St,U:Ct,B:xt,F:wt};(0,Ae.litHtmlPolyfillSupport)?.(gt,yt),(Ae.litHtmlVersions??=[]).push(`3.3.3`);var Et=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new yt(t.insertBefore(ze(),e),e,void 0,n??{})}return i._$AI(e),i},Dt=globalThis,Ot=class extends ke{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Et(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return dt}};Ot._$litElement$=!0,Ot.finalized=!0,Dt.litElementHydrateSupport?.({LitElement:Ot}),(0,Dt.litElementPolyfillSupport)?.({LitElement:Ot}),(Dt.litElementVersions??=[]).push(`4.2.2`);var kt;function At(){if(kt===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return kt()}var jt=()=>{};function Mt(){jt()}function Nt(){return x`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${At().erro.naoEncontrado}</h2>
      <p>${At().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>b(`home`)}>
        ${At().emBreve.voltar}
      </kk-button>
    </div>
  `}var Pt=null,Ft=new Set;function It(){for(let e of[...Ft])e()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,function(e){e.preventDefault(),Pt=e,It()}),window.addEventListener(`appinstalled`,()=>{Pt=null,It()}));function Lt(){return Pt!==null}async function Rt(){let e=Pt;if(e===null)return!1;Pt=null,It();let{outcome:t}=await e.prompt();return t===`accepted`}var zt=globalThis,en=zt.ShadowRoot&&(zt.ShadyCSS===void 0||zt.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,tn=Symbol(),nn=new WeakMap,rn=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==tn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(en&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=nn.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&nn.set(t,e))}return e}toString(){return this.cssText}},an=e=>new rn(typeof e==`string`?e:e+``,void 0,tn),on=(e,t)=>{if(en)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=zt.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},sn=en?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return an(t)})(e):e,{is:cn,defineProperty:ln,getOwnPropertyDescriptor:un,getOwnPropertyNames:dn,getOwnPropertySymbols:fn,getPrototypeOf:pn}=Object,mn=globalThis,hn=mn.trustedTypes,gn=hn?hn.emptyScript:``,_n=mn.reactiveElementPolyfillSupport,vn=(e,t)=>e,yn={toAttribute(e,t){switch(t){case Boolean:e=e?gn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},bn=(e,t)=>!cn(e,t),xn={attribute:!0,type:String,converter:yn,reflect:!1,useDefault:!1,hasChanged:bn};Symbol.metadata??=Symbol(`metadata`),mn.litPropertyMetadata??=new WeakMap;var Sn=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=xn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ln(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=un(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??xn}static _$Ei(){if(this.hasOwnProperty(vn(`elementProperties`)))return;let e=pn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(vn(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(vn(`properties`))){let e=this.properties,t=[...dn(e),...fn(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(sn(e))}else e!==void 0&&t.push(sn(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return on(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?yn:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?yn:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??bn)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Sn.elementStyles=[],Sn.shadowRootOptions={mode:`open`},Sn[vn(`elementProperties`)]=new Map,Sn[vn(`finalized`)]=new Map,_n?.({ReactiveElement:Sn}),(mn.reactiveElementVersions??=[]).push(`2.1.2`);var Cn=globalThis,wn=e=>e,Tn=Cn.trustedTypes,En=Tn?Tn.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Dn=`$lit$`,On=`lit$${Math.random().toFixed(9).slice(2)}$`,kn=`?`+On,An=`<${kn}>`,jn=document,Mn=()=>jn.createComment(``),Nn=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Pn=Array.isArray,Fn=e=>Pn(e)||typeof e?.[Symbol.iterator]==`function`,In=`[ 	
\f\r]`,Ln=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Rn=/-->/g,zn=/>/g,er=RegExp(`>|${In}(?:([^\\s"'>=/]+)(${In}*=${In}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),tr=/'/g,nr=/"/g,rr=/^(?:script|style|textarea|title)$/i,ir=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),C=ir(1),w=ir(2),ar=Symbol.for(`lit-noChange`),T=Symbol.for(`lit-nothing`),or=new WeakMap,sr=jn.createTreeWalker(jn,129);function cr(e,t){if(!Pn(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return En===void 0?t:En.createHTML(t)}var lr=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ln;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===Ln?c[1]===`!--`?o=Rn:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=er):(rr.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=er):o=zn:o===er?c[0]===`>`?(o=i??Ln,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?er:c[3]===`"`?nr:tr):o===nr||o===tr?o=er:o===Rn||o===zn?o=Ln:(o=er,i=void 0);let d=o===er&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ln?n+An:l>=0?(r.push(s),n.slice(0,l)+Dn+n.slice(l)+On+d):n+On+(l===-2?t:d)}return[cr(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},ur=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=lr(t,n);if(this.el=e.createElement(l,r),sr.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=sr.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Dn)){let t=u[o++],n=i.getAttribute(e).split(On),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?hr:r[1]===`?`?gr:r[1]===`@`?_r:mr}),i.removeAttribute(e)}else e.startsWith(On)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(rr.test(i.tagName)){let e=i.textContent.split(On),t=e.length-1;if(t>0){i.textContent=Tn?Tn.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Mn()),sr.nextNode(),c.push({type:2,index:++a});i.append(e[t],Mn())}}}else if(i.nodeType===8){if(i.data===kn)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(On,e+1))!==-1;)c.push({type:7,index:a}),e+=On.length-1}}a++}}static createElement(e,t){let n=jn.createElement(`template`);return n.innerHTML=e,n}};function dr(e,t,n=e,r){if(t===ar)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Nn(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=dr(e,i._$AS(e,t.values),i,r)),t}var fr=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??jn).importNode(t,!0);sr.currentNode=r;let i=sr.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new pr(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new vr(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=sr.nextNode(),a++)}return sr.currentNode=jn,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},pr=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=T,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=dr(this,e,t),Nn(e)?e===T||e==null||e===``?(this._$AH!==T&&this._$AR(),this._$AH=T):e!==this._$AH&&e!==ar&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Fn(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==T&&Nn(this._$AH)?this._$AA.nextSibling.data=e:this.T(jn.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=ur.createElement(cr(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new fr(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=or.get(e.strings);return t===void 0&&or.set(e.strings,t=new ur(e)),t}k(t){Pn(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Mn()),this.O(Mn()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=wn(e).nextSibling;wn(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},mr=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=T,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=T}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=dr(this,e,t,0),(a=!Nn(e)||e!==this._$AH&&e!==ar)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=dr(this,r[n+o],t,o))===ar&&(s=this._$AH[o]),a||=!Nn(s)||s!==this._$AH[o],s===T?e=T:e!==T&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===T?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},hr=class extends mr{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===T?void 0:e}},gr=class extends mr{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==T)}},_r=class extends mr{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=dr(this,e,t,0)??T)===ar)return;let n=this._$AH,r=e===T&&n!==T||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==T&&(n===T||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},vr=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){dr(this,e)}},yr={M:Dn,P:On,A:kn,C:1,L:lr,R:fr,D:Fn,V:dr,I:pr,H:mr,N:gr,U:_r,B:hr,F:vr};(0,Cn.litHtmlPolyfillSupport)?.(ur,pr),(Cn.litHtmlVersions??=[]).push(`3.3.3`);var br=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new pr(t.insertBefore(Mn(),e),e,void 0,n??{})}return i._$AI(e),i},xr=globalThis,Sr=class extends Sn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=br(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ar}};Sr._$litElement$=!0,Sr.finalized=!0,xr.litElementHydrateSupport?.({LitElement:Sr}),(0,xr.litElementPolyfillSupport)?.({LitElement:Sr}),(xr.litElementVersions??=[]).push(`4.2.2`);var Cr={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},wr=e=>(...t)=>({_$litDirective$:e,values:t}),Tr=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Er}=yr,Dr=e=>e,Or=()=>document.createComment(``),kr=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new Er(r.insertBefore(Or(),i),r.insertBefore(Or(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=Dr(e).nextSibling;Dr(r).insertBefore(e,i),e=t}}}return n},Ar=(e,t,n=e)=>(e._$AI(t,n),e),jr={},Mr=(e,t=jr)=>e._$AH=t,Nr=e=>{e._$AR(),e._$AA.remove()},Pr=wr(class extends Tr{constructor(){super(...arguments),this.key=T}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(Mr(e),this.key=t),n}}),Fr=[100,115,130,150];function Ir(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...function(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`kk-a11y-${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}(e))}var Lr={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1,vibrar:!1};function Rr(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function zr({acessibilidade:e,tema:t,notificar:n,frases:r}){let{lerAcessibilidade:i,mudarAcessibilidade:a}=e;function o(e){a(e),Mt()}function s(e,t,n){return x`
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
          ${Fr.map(t=>x`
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
        @kk-change=${e=>{t.aplicarTema(e.target.checked?`escuro`:`claro`),Mt()}}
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
      ${Rr()?s(`vibrar`,r.vibrar,r.vibrarAjuda):x`<p class="kk-acessibilidade__nota">${r.semVibracao}</p>`}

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
        @click=${()=>{o(Lr),n(r.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${r.restaurar}
      </kk-button>
    </div>
  `}var ei=function(e){let t=()=>function(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&Fr.includes(t)&&(i[e]=t)}return i}(e,Lr);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>Ir(e),mudarAcessibilidade:n=>{let r={...t(),...n};return function(e,t){Ir(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}(e,r),r},vibrar:e=>{!Rr()||!t().vibrar||navigator.vibrate(e)}}}(`jogos_acessibilidade`),{vibrar:ti}=ei,ni=[`pt-BR`,`en`,`es-ES`,`ko`];function ri(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function ii(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=ni.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=ri(e);return ni.find(e=>e.split(`-`)[0]===r)??`en`}var ai=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),oi=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var si=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,ci={pt:e=>e.i===0||e.i===1?`one`:si(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:si(e)?`many`:`other`,ko:()=>`other`},li=`pt-BR`;function ui(e){li=e}function di(e,t){return e===0?t.zero??t.other:t[function(e,t,n){let r=ci[ri(e).lingua]??ci[ri(ii(e)).lingua];return r===void 0?`other`:r(function(e,t){let n=String(Math.abs(e)),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}(t,n))}(li,e)]??t.other}var fi={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>di(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${di(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${di(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}};function pi(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function mi(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${pi(t)}T${n}:${r}`}function hi(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return pi(new Date(n,r-1,i+t))}function gi(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var _i=1,vi={decimal:`,`,milhar:`.`};function yi(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function bi(e){return yi(e,0,3,vi)}var xi=[`B`,`KB`,`MB`,`GB`,`TB`];function Si(e,t=vi){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),xi.length-1),r=n===0?0:1;return`${yi(e/1024**n,r,r,t)} ${xi[n]}`}var Ci=`\xA0`;function wi(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var Ti=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Ei=(e,t)=>`${e}:${t}`,Di=e=>e%12||12,Oi=(e,t)=>(n,r)=>`${Di(n)}:${r}${Ci}${n<12?e:t}`,ki=(e,t)=>(n,r)=>`${n<12?e:t}${Ci}${Di(n)}:${r}`,Ai=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,ji=Array.from({length:12},(e,t)=>`${t+1}월`),Mi={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Ti,entreDataEHora:`, `,hora12:Oi(`AM`,`PM`),hora24:Ti,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Ai(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:wi},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Oi(`AM`,`PM`),entreDataEHora:`, `,hora12:Oi(`AM`,`PM`),hora24:Ti,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Ai(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${Ci}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${Ci}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Ei,entreDataEHora:`, `,hora12:Oi(`a.${Ci}m.`,`p.${Ci}m.`),hora24:Ei,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Ai(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:wi(e,t)},data:(e,t,n)=>`${n}.${Ci}${Number(t)}.${Ci}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${Ci}${Number(e)}.`,hora:ki(`오전`,`오후`),entreDataEHora:` `,hora12:ki(`오전`,`오후`),hora24:Ti,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:ji,mesesCurtos:ji,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${Ai(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function Ni(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function Pi(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var Fi=e=>e===void 0||e===0||Number.isNaN(e),Ii=e=>(gi(e)+6)%7,Li=class{c;constructor(e){this.c=e}decimal(e,t,n){return yi(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return yi(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Si(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=yi(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(Ii(e)+1)}inicialDe(e){return this.inicial(Ii(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=Pi(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return Fi(e)?``:this.dataDeISO(pi(e))}diaMes(e){if(e===void 0||e===``)return``;let t=Pi(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(Fi(e))return``;let t=mi(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=Ni(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=Ni(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=Ni(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return Fi(e)?``:this.comMes(pi(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=Ni(e),[a,o,s]=Ni(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(pi(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=function(e,t){let n=pi(t);{let e=function(e,t){let n=hi(e,-((gi(e)-t+7)%7));return Array.from({length:7},(e,t)=>hi(n,t))}(n,_i);return{de:e[0]??n,ate:e[6]??n}}}(`semana`,t);return this.faixa(e,n)}let[n,r]=Ni(pi(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Ri=new Map;function zi(e){let t=ii(e),n=Ri.get(t);return n===void 0&&(n=new Li(Mi[t]),Ri.set(t,n)),n}zi(`pt-BR`);var ea=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;{let e=new Map;ea.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,ea.split(`|`).indexOf(`|`))}{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n)}var ta=`modulepreload`,na={},ra={},ia=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},aa=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=function(e,t){return new URL(e,t).href}(e,n);let t=i(e),r=t.pathname.endsWith(`.css`);return ia(na,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?ra[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:ta,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete ra[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(ra[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function oa(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}var E=function(e,t){return oa(e,t)}(fi,{app:{nome:`Kobi Jogos`},home:{titulo:`Os jogos`,sub:`Jogos para o celular e o computador, todos da casa: sem conta, sem anúncio e sem som. A partida fica no seu aparelho, e tudo funciona sem internet depois da primeira abertura.`,chamada:`Vamos jogar?`,resumo:`Tudo da casa: sem conta, sem anúncio e sem internet.`},modulos:{ajustes:`Ajustes`},acoes:{tema:`Alternar tema claro/escuro`},compartilhar:{rotulo:`Compartilhar`,app:e=>`Conhece o Kobi Jogos? São ${e} jogos num aplicativo só, grátis, sem anúncio e sem internet:`,jogo:e=>`Conhece o jogo ${e}? É do Kobi Jogos, grátis, sem anúncio e sem internet:`,resultado:e=>`${e} E você?

Kobi Jogos, grátis e sem anúncio:`,copiado:`Texto copiado: é só colar na conversa.`,falhou:`Este aparelho não deixou compartilhar nem copiar.`},instalacao:{convite:`Instalar`,atalho:`Criar atalho`,instalou:`O Kobi Jogos foi instalado. Abra pelo ícone dele.`,textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (o Gato no Telhado, o Bolo de Andares, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama), o Frutas, os Ladrilhos, o Empurra-caixa e a Feira pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, as Pontes, os Ladrilhos, o Campo Minado, o Jardim, o Frutas, os Barquinhos, o Palpite, o Caça-palavras, as Tintas, o Empurra-caixa e a Feira`,recPecas:`Cartas e peças`,recPecasTexto:`O Dominó, o Quatro em Linha, a Paciência, as Damas, a Mancala, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`O Gato no Telhado, o Bolo de Andares, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui. O Compartilhar manda só o texto que você vê, para quem você escolher.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}});(function(e){kt=e})(()=>E);var{temaAtual:sa,aplicarTema:ca,alternarTema:la}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?`#0f1115`:`#ffffff`);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`jogos_tema`),ua={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function da(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,ua[e]),n.append(r,...t),document.body.append(n),n}function fa(e,t=`success`,n){let r=da(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function pa(e,t=`success`){fa(e,t,ti)}function ma(){return zr({acessibilidade:ei,tema:{temaAtual:sa,aplicarTema:ca},notificar:pa,frases:E.acessibilidade})}function ha(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await aa(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-XocebZZQ.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var D=e=>e??S;function ga(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}var _a=[{nome:`vermelho`,cor:`#f2503f`,sombra:`#a82a1d`},{nome:`verde`,cor:`#35b36a`,sombra:`#1d7a43`},{nome:`roxo`,cor:`#8a55dd`,sombra:`#5b2fa3`},{nome:`rosa`,cor:`#ff86b5`,sombra:`#c24a7c`},{nome:`laranja`,cor:`#ff9630`,sombra:`#b95f0a`},{nome:`branco`,cor:`#fdf6e6`,sombra:`#c2ae86`}],va={nome:`amarelo`,cor:`#ffd22e`,sombra:`#b98500`};function ya(e,{cor:t,sombra:n}){let r=`M${-e+7} -15 H${e-20} Q${e-6} -13 ${e-2} 0
    Q${e-6} 13 ${e-20} 15 H${-e+7} Q${-e+2} 15 ${-e+2} 9 V-9
    Q${-e+2} -15 ${-e+7} -15 Z`;return w`<path d=${r} fill="#05384f" opacity="0.35" transform="translate(0 3.5)"></path>
    <path d=${r} fill=${t} stroke=${n} stroke-width="2"></path>
    <path d=${`M${-e+9} -10.5 H${e-22}`} stroke="#fff" stroke-width="3" stroke-linecap="round"
      opacity="0.6"></path>`}var ba=e=>w`${ya(40,e)}
  <rect x="-27" y="-7.5" width="36" height="17" rx="6" fill=${e.sombra} opacity="0.45"></rect>
  <rect x="-22" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <rect x="-9" y="-5" width="9" height="12" rx="3" fill="#fff"></rect>
  <path d="M9 -10 Q18 0 9 10" stroke="#8be0ff" stroke-width="5" fill="none" stroke-linecap="round"></path>`,xa=e=>w`${ya(60,e)}
  <rect x="-46" y="-6.5" width="26" height="15" rx="5" fill=${e.sombra} opacity="0.45"></rect>
  <path d="M-14 -12 Q26 -10 34 1 Q26 12 -14 14 Q-4 1 -14 -12 Z" fill="#fff"></path>
  <path d="M-9 -4 Q12 -3 22 1" stroke=${e.cor===`#fdf6e6`?`#2f7de1`:e.cor} stroke-width="4" fill="none"
    stroke-linecap="round"></path>
  <circle cx="-14" cy="1" r="4" fill="#8a4a14"></circle>`,Sa=e=>w`${ya(60,e)}
  ${[-39,-16,7].map(e=>w`<rect x=${e-9} y="-8" width="19" height="18" rx="3" fill="#8a4a14"></rect>
      <rect x=${e-9} y="-9" width="19" height="16" rx="3" fill="#e2a052"></rect>
      <path d=${`M${e-5} -5 L${e+6} 3 M${e+6} -5 L${e-5} 3`} stroke="#8a4a14" stroke-width="2.4"></path>`)}
  <circle cx="34" cy="0" r="6" fill="#8be0ff" stroke="#fff" stroke-width="2.5"></circle>`,Ca=w`${ya(40,va)}
  <circle cx="-19" cy="1" r="10.5" fill="#fff" stroke="#f2503f" stroke-width="5" stroke-dasharray="8.2 8.2"></circle>
  <circle cx="12" cy="-6" r="6.2" fill="#fff"></circle><circle cx="12" cy="7" r="6.2" fill="#fff"></circle>
  <circle cx="14" cy="-6" r="3.4" fill="#231a33"></circle><circle cx="14" cy="7" r="3.4" fill="#231a33"></circle>
  <circle cx="15" cy="-7.4" r="1.2" fill="#fff"></circle><circle cx="15" cy="5.6" r="1.2" fill="#fff"></circle>
  <path d="M25 -3 Q29 0.5 25 4" stroke="#231a33" stroke-width="2.4" fill="none" stroke-linecap="round"></path>`;function wa(e,t){if(e===0)return Ca;let n=_a[(e-1)%_a.length];return t===2?ba(n):e%2==0?xa(n):Sa(n)}var Ta=w`<ellipse cy="4" rx="8" ry="4" fill="#05384f" opacity="0.35"></ellipse>
  <circle r="7.5" fill="#f2503f"></circle><path d="M-7.2 -2 H7.2 V2.5 H-7.2 Z" fill="#fff"></path>
  <circle cx="-2.5" cy="-4" r="1.6" fill="#fff" opacity="0.8"></circle>`,Ea=(e,t,n)=>w`<circle r="48" fill=${t}></circle><circle cy="-3" r="44" fill=${e}></circle>
    ${n}
    <path d="M-31 -16 A34 34 0 0 1 -8 -36" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"
      opacity="0.85"></path>`,Da=[Ea(`#ff5a4a`,`#b32c1f`,w`<path d="M0 25 C-34 2 -24 -20 -9 -18 Q-2 -17 0 -9 Q2 -17 9 -18 C24 -20 34 2 0 25 Z" fill="#fff"></path>`),Ea(`#ffc62b`,`#c98a00`,w`<path d="M0 -23 L7 -6 L25 -5 L11 6 L16 24 L0 14 L-16 24 L-11 6 L-25 -5 L-7 -6 Z" fill="#fff"
      stroke="#fff" stroke-width="4" stroke-linejoin="round"></path>`),Ea(`#35b36a`,`#1b7340`,w`<path d="M-20 20 C-26 -10 0 -22 23 -19 C25 6 10 25 -20 20 Z" fill="#fff"></path>
      <path d="M-18 18 L9 -7" stroke="#35b36a" stroke-width="5" stroke-linecap="round"></path>`),Ea(`#2f86ee`,`#1a529c`,w`<path d="M0 -25 C15 -4 20 4 20 11 A20 17 0 0 1 -20 11 C-20 4 -15 -4 0 -25 Z" fill="#fff"></path>`),Ea(`#9159e6`,`#5b2fa3`,w`<path d="M8 -23 A24 24 0 1 0 23 13 A20 20 0 0 1 8 -23 Z" fill="#fff"></path>`),Ea(`#fff3d9`,`#cdb588`,w`<path d="M-24 1 Q-4 -19 14 0 L26 -12 V14 L14 3 Q-4 22 -24 1 Z" fill="#f2672e"></path>
      <circle cx="-11" cy="-1" r="3.6" fill="#231a33"></circle>`)],Oa=w`<g fill="none" stroke="#e0559b" stroke-width="8" stroke-linecap="round">
    <path d="M-20 14 C-36 12 -34 30 -48 24"></path><path d="M20 14 C36 12 34 30 48 24"></path>
    <path d="M-12 20 C-18 34 -28 26 -30 36"></path><path d="M12 20 C18 34 28 26 30 36"></path>
  </g>
  <path d="M-27 6 C-30 -26 30 -26 27 6 C27 26 -27 26 -27 6 Z" fill="#ff7fbd"></path>
  <ellipse cx="-14" cy="-9" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-24 -14 -9)"></ellipse>
  <circle cx="-10" cy="2" r="6.5" fill="#fff"></circle><circle cx="10" cy="2" r="6.5" fill="#fff"></circle>
  <circle cx="-10" cy="0.4" r="3.6" fill="#231a33"></circle><circle cx="10" cy="0.4" r="3.6" fill="#231a33"></circle>
  <circle cx="-18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <circle cx="18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <ellipse cy="13" rx="4.4" ry="3.4" fill="#a82a6b"></ellipse>`,ka=46,Aa=58,ja={calma:[`Calma`,34],normal:[`Normal`,46],ligeira:[`Ligeira`,62]},Ma=.35,Na=12,Pa=3,Fa=5,Ia=1,La=5,Ra=.6,za=e=>e.ate-e.de,eo=e=>(e.de+e.ate)/2,to=e=>e.camadas.at(-1),no=e=>e.camadas.length-1,ro=e=>ja[e.ritmo][1]*(1+Ma*Math.log1p(no(e)/Na)),io=(e,t)=>({ritmo:e,camadas:[{numero:0,meio:0,de:-23,ate:23}],lado:t()<.5?-1:1,tempo:0,seguidos:0,cheios:0,pontos:0,acabou:!1});function ao(e){let t=Aa+za(to(e))/2,n=-e.lado,r=e.tempo/1e3*ro(e),i=(t-ka)/Pa;if(r<i)return{fora:e.lado*(t-r*Pa),vai:n};let a=(r-i)%184;return a<92?{fora:e.lado*(ka-a),vai:n}:{fora:e.lado*(a-138),vai:e.lado}}function oo(e){let t=to(e),n=eo(t)+ao(e).fora,r=za(t)/2;return{numero:e.camadas.length,meio:n,de:n-r,ate:n+r}}var so=(e,t)=>{e.acabou||(e.tempo+=t)};function co(e,t){return e.pontos+=t.pontos,e.lado=-e.lado,e.tempo=0,t}var lo=`#231a33`,uo=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},fo=[{massa:`#ffb13d`,sombra:`#ee8f14`,recheio:`#fff3d6`,cobertura:`#ff5f9e`,brilho:`#ffb3d1`},{massa:`#8a4b2a`,sombra:`#6b3519`,recheio:`#ffcf70`,cobertura:`#fff1dc`,brilho:`#ffffff`},{massa:`#ff8fb8`,sombra:`#ec6a9b`,recheio:`#ffffff`,cobertura:`#a8326e`,brilho:`#e071a6`},{massa:`#5cc97a`,sombra:`#37a858`,recheio:`#fff6c4`,cobertura:`#5a2d18`,brilho:`#9a5a38`},{massa:`#ffe06b`,sombra:`#f2be2e`,recheio:`#ff7a59`,cobertura:`#37b6e6`,brilho:`#a6e6ff`},{massa:`#9b6be8`,sombra:`#7a48cc`,recheio:`#ffe3f4`,cobertura:`#ffd43b`,brilho:`#fff3b0`},{massa:`#ff7355`,sombra:`#e0512f`,recheio:`#fff0d9`,cobertura:`#7ddf92`,brilho:`#d2ffdc`},{massa:`#4ea7f2`,sombra:`#2a82d4`,recheio:`#ffffff`,cobertura:`#ff8a3c`,brilho:`#ffcfa6`}],po=[`#ffffff`,`#ffe14d`,`#3fd0ff`,`#7df06b`,`#ff5f9e`],mo=5;function ho(e){let t=fo[e.numero%fo.length],[n,r]=[e.de-e.meio,e.ate-e.meio],i=za(e),a=Math.min(1.6,i/2),o=`M${n} ${1.4+a}V${a} Q${n} 0 ${n+a} 0 H${r-a} Q${r} 0 ${r} ${a}V2.6`;for(let t=Math.ceil(r/mo);t*mo>n-mo;--t){let[i,a]=[Math.min(r,t*mo),Math.max(n,(t-1)*mo)];if(i-a<.3)continue;let s=3.4+uo(e.numero,t)*3.6;o+=` L${i} 2.6 C${i} ${s} ${a} ${s} ${a} 2.6`}let s=[];for(let t=Math.ceil(n/4);t*4<r-.8;t+=1){let i=t*4+uo(t,e.numero)*2.4;i>n+.8&&i<r-.8&&s.push(w`<path d=${`M${(i-.5).toFixed(2)} ${(.9+uo(e.numero+9,t)*1.1).toFixed(2)} l1 ${(uo(t,5)-.5).toFixed(2)}`}
        stroke=${po[Math.floor(uo(t+3,e.numero)*po.length)]}></path>`)}return w`<rect x=${n} y="0.6" width=${i} height=${10.4} rx=${Math.min(1.4,i/2)} fill=${t.massa}></rect>
    <rect x=${n} y=${8.6} width=${i} height="2.4" rx=${Math.min(1.2,i/2)} fill=${t.sombra}></rect>
    <rect x=${n} y="6.6" width=${i} height="1.5" fill=${t.recheio}></rect>
    <path d=${`${o} Z`} fill=${t.cobertura}></path>
    ${i>5?w`<path d=${`M${n+2} 0.9 H${n+Math.min(i*.4,9)}`} stroke=${t.brilho} stroke-width="0.8" stroke-linecap="round"></path>`:``}
    <g stroke-width="0.8" stroke-linecap="round">${s}</g>`}var go=w`<path d="M-6 2 Q-2.5 10 -10 15.5 Q-12 18 0 18 Q12 18 10 15.5 Q2.5 10 6 2 Z" fill="#d9f1ff"></path>
  <path d="M-30 0 H30 Q29 5.6 20 5.6 H-20 Q-29 5.6 -30 0 Z" fill="#f4fbff"></path>
  <path d="M-30 0 H30 Q29.8 1.8 28.6 2.8 H-28.6 Q-29.8 1.8 -30 0 Z" fill="#a9dcfa"></path>
  ${[-24,-16,-8,0,8,16,24].map(e=>w`<circle cx=${e} cy="4.2" r="0.9" fill="#ff8fb8"></circle>`)}`,_o=w`<rect x="-400" y="17" width="800" height="120" fill="#ff5d73"></rect>
  <path d="M-400 17 H400" stroke="#fff" stroke-width="2.4"></path>
  ${Array.from({length:41},(e,t)=>w`<rect x=${(t-20)*20} y="18.2" width="10" height="120" fill="#fff" opacity="0.3"></rect>`)}
  ${[24,36,48,60,72].map(e=>w`<rect x="-400" y=${e} width="800" height="6" fill="#fff" opacity="0.3"></rect>`)}
  <ellipse cx="0" cy="18" rx="19" ry="2.6" fill="#a81e45" opacity="0.45"></ellipse>
  ${go}`,vo=w`<path d="M0.4 -5 Q1 -11 5.6 -12.6" stroke="#3a8f3f" stroke-width="1" fill="none" stroke-linecap="round"></path>
  <path d="M5.6 -12.6 q4.6 -2 6 1 q-3.6 2.4 -6 -1 Z" fill="#55c35b"></path>
  <circle cy="-3" r="4" fill="#d3122f"></circle><circle cx="-0.4" cy="-3.5" r="3.3" fill="#f5333f"></circle>
  <circle cx="-1.6" cy="-4.8" r="1" fill="#fff" opacity="0.85"></circle>`;function yo(e,t,n){let r=Math.sin(n/55)*26,i=e/2;return w`<path d=${`M${-i+.6} 1 L0 -13 L${i-.6} 1`} fill="none" stroke="#ff3d7f" stroke-width="0.9" stroke-linejoin="round"></path>
    <g transform=${`translate(0 -16) scale(${t} 1)`}>
      <path d="M-5 0 L-10.5 -2.4 L-9.6 0.6 L-11 2.8 L-5 2.6 Z" fill="#1d7fd1"></path>
      <ellipse cx="0" cy="0.6" rx="6.4" ry="4.8" fill="#41aef5"></ellipse>
      <ellipse cx="1.4" cy="2.4" rx="4" ry="2.6" fill="#ffffff"></ellipse>
      <circle cx="4.6" cy="-2.6" r="3.7" fill="#41aef5"></circle>
      <path d="M7.8 -3.4 L12 -2 L7.8 -0.8 Z" fill="#ffb300"></path>
      <circle cx="5.6" cy="-3.2" r="1.3" fill="#fff"></circle><circle cx="6" cy="-3.1" r="0.75" fill=${lo}></circle>
      <circle cx="4" cy="-0.8" r="0.9" fill="#ff8fb8" opacity="0.9"></circle>
      <path d="M1.6 -1 Q-3 -10 -7.4 -8.4 Q-7 -2 -1.6 1 Z" fill="#1d7fd1" transform=${`rotate(${r.toFixed(0)} 0 0)`}></path>
      <path d="M0.4 4.8 L0 3.6 M2 4.8 L2 3.6" stroke="#ffb300" stroke-width="0.9" stroke-linecap="round"></path>
    </g>`}var bo=`M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z`,xo=[[0,`#5db8f8`,`#d9f5ff`],[8,`#58a5fb`,`#ffd6ee`],[13,`#a884f5`,`#ffc4cf`],[18,`#ff6f91`,`#ffd27a`],[28,`#7440c4`,`#ff8fb0`],[40,`#1a1f63`,`#6a51c0`],[60,`#0d0f3a`,`#2f2a86`],[95,`#12082e`,`#5a1f86`]],So=(e,t)=>Number.parseInt(e.slice(1+t*2,3+t*2),16),Co=(e,t,n)=>`rgb(${[0,1,2].map(r=>Math.round(So(e,r)+(So(t,r)-So(e,r))*n)).join(` `)})`,wo=(e,t)=>w`<path fill=${t}
    d="M-12 5 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>
  <path fill=${e} d="M-12 3.6 a4.5 4.5 0 0 1 1 -8.4 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.1 Z"></path>`,To=wo(`#ffffff`,`#d3ecfb`),Eo=wo(`#ffe3d3`,`#ffb9a6`),Do=(e,t)=>w`<path d="M-3 9 L-1.8 15 M3 9 L1.8 15" stroke="#8a4b2a" stroke-width="0.6"></path>
  <path d="M0 -11 A10 10 0 0 1 10 -1 Q9.4 5 3 9.6 H-3 Q-9.4 5 -10 -1 A10 10 0 0 1 0 -11 Z" fill=${e}></path>
  <path d="M0 -11 Q5.6 -6 4.6 1 Q3.8 6 1.4 9.6 H-1.4 Q-3.8 6 -4.6 1 Q-5.6 -6 0 -11 Z" fill=${t}></path>
  <rect x="-2.4" y="14.6" width="4.8" height="3.6" rx="0.9" fill="#b9692f"></rect>`,Oo=w`<path d="M0 7 q3 4 -1 8 q-4 4 0 8" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M0 -8 L6 0 L0 8 L-6 0 Z" fill="#ffd43b"></path><path d="M0 -8 L6 0 H0 Z M0 8 L-6 0 H0 Z" fill="#ff5f9e"></path>
  <path d="M-2.4 14 l3 1.4 m-5 3 l3.4 0.6" stroke="#37b6e6" stroke-width="1.4" stroke-linecap="round"></path>`,ko=w`<path d="M-34 0.6 H-14" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.7"></path>
  <path d="M-11 -6 L-7 -1 H-12 Z" fill="#ff5f9e"></path><path d="M-12 -1.6 H7 Q12 -1 12 1 Q12 3 7 3 H-9 Q-12 2 -12 -1.6 Z" fill="#fff"></path>
  <path d="M-3 1 L-9 8 H-5.6 L3 1 Z" fill="#37b6e6"></path>
  ${[-5,-1.6,1.8,5.2].map(e=>w`<circle cx=${e} cy="0" r="0.8" fill="#2a82d4"></circle>`)}`,Ao=w`<circle r="14" fill="#fff6d0" opacity="0.25"></circle><circle r="10.5" fill="#fff2b8"></circle>
  <circle cx="-3.4" cy="-3" r="2.1" fill="#f0dc8c"></circle><circle cx="3.6" cy="1" r="1.5" fill="#f0dc8c"></circle>
  <circle cx="-1" cy="5" r="1.3" fill="#f0dc8c"></circle>`,jo=w`<circle r="8" fill="#ff9d5c"></circle><path d="M-7.6 -2.4 Q0 0.6 7.6 -2.4 M-7.8 2 Q0 5 7.8 2" stroke="#ffc48f" stroke-width="1.6" fill="none"></path>
  <ellipse rx="14" ry="3.6" fill="none" stroke="#ffe08a" stroke-width="1.7" transform="rotate(-16)" stroke-dasharray="30 15.4" stroke-dashoffset="-1"></ellipse>`,Mo=w`<circle r="6.4" fill="#37d0c4"></circle><circle cx="-2" cy="-2" r="1.7" fill="#8ff2e4"></circle><circle cx="2.4" cy="1.6" r="1.1" fill="#1ba99e"></circle>`,No=w`<path d="M-5 -1 A5 5.6 0 0 1 5 -1 Z" fill="#c9fbff"></path><circle cx="0" cy="-2.6" r="1.7" fill="#6fe06a"></circle>
  <circle cx="-0.6" cy="-3" r="0.4" fill=${lo}></circle><circle cx="0.7" cy="-3" r="0.4" fill=${lo}></circle>
  <ellipse cy="0.6" rx="10" ry="2.9" fill="#ff5f9e"></ellipse>${[-6,-2,2,6].map(e=>w`<circle cx=${e} cy="1" r="0.9" fill="#ffe14d"></circle>`)}`,Po=w`<path d="M-2.4 8 Q0 15 2.4 8 Z" fill="#ffb300"></path><path d="M-3.4 3 L-6.6 8.6 L-2.6 7 Z M3.4 3 L6.6 8.6 L2.6 7 Z" fill="#f5333f"></path>
  <path d="M0 -11 Q5.4 -4 3 8 H-3 Q-5.4 -4 0 -11 Z" fill="#fff"></path><path d="M0 -11 Q2.7 -7.6 3.5 -4.4 H-3.5 Q-2.7 -7.6 0 -11 Z" fill="#f5333f"></path>
  <circle cy="0" r="1.9" fill="#37b6e6"></circle>`,Fo=[[0,20,1,To],[2.5,92,.8,To],[5,16,1,Oo],[7,84,1.1,To],[10,95,.85,Do(`#ff5f9e`,`#ffe06b`)],[12,22,1.1,To],[14.5,14,.65,Do(`#37b6e6`,`#ffffff`)],[17,90,1,Eo],[20,26,1,ko],[23,92,1.2,Eo],[25,18,.9,Eo],[32,88,1.1,Ao],[44,18,.9,Po],[52,92,1,jo],[60,18,1,Mo],[68,90,.95,No],[78,20,1.2,jo],[90,92,1,Po],[102,18,1,No],[116,92,1.3,Mo]],Io=9,Lo=w`${Array.from({length:46},(e,t)=>{let n=.35+uo(t,3)*.55;return w`<circle cx=${(uo(t,1)*110).toFixed(1)} cy=${(uo(t,2)*130).toFixed(1)} r=${n.toFixed(2)}></circle>`})}`,Ro=`#231a33`,zo=e=>{let[t,n,r]=e?[`#1c7a39`,`#4cc46c`,`#2c9a4b`]:[`#8a4a14`,`#f0a040`,`#c97421`];return w`<rect x="-17" y="-13" width="34" height="31" rx="6" fill=${t}></rect>
    <rect x="-17" y="-17" width="34" height="31" rx="6" fill=${n}></rect>
    <path d="M-17 -8.5 H17 M-17 5.5 H17" stroke=${r} stroke-width="2.5"></path>
    <path d="M-12 -13.5 H-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"></path>
    ${e?w`<path d="M-8 -2 L-2 4 L9 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"
            stroke-linejoin="round"></path>`:w`<path d="M-12.5 5 L12.5 -8" stroke=${r} stroke-width="4" stroke-linecap="round"></path>`}`},es=w`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd83d" opacity="0.45"></rect>
  <rect x="-13" y="-13" width="26" height="26" rx="6" fill="none" stroke="#d97a00" stroke-width="3"
    stroke-dasharray="7 5.5"></rect>
  <circle r="4" fill="#d97a00"></circle>`,ts=w`<ellipse cy="15" rx="13" ry="3.5" fill="#000" opacity="0.18"></ellipse>
  <circle cx="-11.5" cy="-5" r="4.5" fill="#7a431c"></circle><circle cx="11.5" cy="-5" r="4.5" fill="#7a431c"></circle>
  <ellipse cy="3" rx="14.5" ry="13.5" fill="#a8622c"></ellipse>
  <path d="M-14 -4 A14 14 0 0 1 14 -4 Z" fill="#ff4d3d"></path>
  <rect x="-17" y="-6" width="34" height="4.5" rx="2.2" fill="#d1281c"></rect>
  <path d="M-8 -11 Q-5 -15 0 -15.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.7"></path>
  <circle cx="-6" cy="2" r="2.6" fill=${Ro}></circle><circle cx="6" cy="2" r="2.6" fill=${Ro}></circle>
  <circle cx="-5.2" cy="1.2" r="0.9" fill="#fff"></circle><circle cx="6.8" cy="1.2" r="0.9" fill="#fff"></circle>
  <ellipse cy="8.5" rx="7.5" ry="5" fill="#f3d3ac"></ellipse>
  <ellipse cy="5.8" rx="3" ry="2.1" fill=${Ro}></ellipse>
  <rect x="-2.8" y="9.5" width="5.6" height="4.6" rx="1.2" fill="#fff"></rect>
  <path d="M0 9.5 V14" stroke="#d9c3a5" stroke-width="0.9"></path>`,ns=w`<path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke=${Ro} stroke-width="8.5"
    stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke="#ffd83d" stroke-width="4.5" stroke-linecap="round"
    stroke-linejoin="round"></path>`,rs=[``,`#e02f3a`,`#2f7de1`,`#1f9a4d`,`#8a3fd0`,`#e0720a`,`#0b8a92`],is=[[],[[0,0]],[[-11,-11],[11,11]],[[-12,-12],[0,0],[12,12]],[[-11,-11],[11,-11],[-11,11],[11,11]],[[-12,-12],[12,-12],[0,0],[-12,12],[12,12]],[[-12,-11],[0,-11],[12,-11],[-12,11],[0,11],[12,11]]],as=(e,t)=>w`${(is[e]??[]).map(([n,r])=>w`<circle cx=${t+n} cy=${r} r="5.4" fill=${rs[e]}></circle>`)}`,os=([e,t])=>w`<rect x="-49" y="-24" width="98" height="48" rx="9" fill="#fffaf0" stroke="#c9ad78" stroke-width="2"></rect>
    <path d="M0 -17 V17" stroke="#c9ad78" stroke-width="2.4" stroke-linecap="round"></path>
    <circle r="3.2" fill="#c9953a"></circle>${as(e,-24.5)}${as(t,24.5)}`,ss=[{nome:`tomate`,forma:w`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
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
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],cs=w`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,ls=w`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`,us=2.4,ds={x:50,y:50,raio:47},fs={x:89.5,y:52},ps={x:93.6,y:146},ms=46,hs={y:140,comprimento:15.6,raio:1.9},gs=.5,_s=-.52,vs=.014,ys=[[32,50],[58,50],[45,71]],bs=6.5,xs=[[34,28],[46,28],[58,28]],Ss=[69,78,87],Cs=[10,50],ws={x:80.5,y:64,meia:6},Ts=([e,t])=>[92-e,t],Es=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],Ds=[...Es,...Es.map(e=>({...e,de:Ts(e.de),ate:Ts(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[fs.x,fs.y],ate:[fs.x,170],raio:.5},{de:[fs.x,fs.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],Os={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},ks={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},As=2,js=13e-5,Ms=.27,Ns=.45,Ps=.3,Fs=.15,Is=.14,Ls=.025,Rs=900,zs=.18,ec=9e3,tc=12e3,nc=800,rc=700,ic=5,ac=2500,oc=()=>({angulo:gs,giro:0,apertada:!1}),sc=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:Os[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:oc(),direita:oc()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),cc=e=>e.restam<=0,lc=e=>{let t=Os[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},uc=e=>e.puxada===null?0:Math.min(1,e.puxada/Rs);function dc(e,t){let{angulo:n}=e.palhetas[t],r=[26.8,hs.y],i=[26.8+hs.comprimento*Math.cos(n),hs.y+hs.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:r,ponta:i}:{eixo:Ts(r),ponta:Ts(i)}}function fc(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||cc(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}var pc=(e,t)=>{e.bolas.push({...ps,vx:0,vy:-t,quieta:0,noCatavento:!1})},mc=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function hc(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function gc(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=us+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function _c(e,t,n){if(t.y<ds.y){let e=ds.x-t.x,n=ds.y-t.y,r=Math.hypot(e,n),i=r-(ds.raio-us);i>0&&hc(t,e/r,n/r,i,Ns);return}if(t.x>94.6&&hc(t,-1,0,t.x-94.6,Ns),t.x>=5.4)return;let r=hc(t,1,0,5.4-t.x,Ns),i=Ss.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<Ls||(mc(e,ks.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function vc(e,t){for(let n of Ds){let r=gc(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=hc(t,r.nx,r.ny,r.fundo,Ns);!n.elastico||i<Ls||(t.vx+=r.nx*Is,t.vy+=r.ny*Is,e.elasticos[t.x<ms?`esquerda`:`direita`]=180,mc(e,ks.elastico))}for(let[n,[r,i]]of ys.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;hc(t,s,c,o,0),t.vx+=s*Fs,t.vy+=c*Fs,e.palhacos[n]=180,mc(e,ks.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=dc(e,n),a=gc(t,r,i,hs.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);hc(t,a.nx,a.ny,a.fundo,Ps,-o*(a.y-r[1]),o*(a.x-r[0]))}}function yc(e,t,n){t.vy+=js*As;let r=Math.hypot(t.vx,t.vy);r>Ms&&(t.vx*=Ms/r,t.vy*=Ms/r),t.x+=t.vx*As,t.y+=t.vy*As;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+As:0,t.quieta<ac||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function bc(e,t,n){if(e.puxada!==null&&(e.puxada+=As),function(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!cc(e)?_s:gs,r=Math.min(vs*As,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/As}}(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-As)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-As),e.elasticos.direita=Math.max(0,e.elasticos.direita-As),e.pronta||(e.salva=Math.max(0,e.salva-As)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*As,e.embalo*=1-.0022*As,Math.floor(e.catavento/Math.PI)!==t&&mc(e,ks.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-As),e.naCartola===0&&e.bolas.push({x:ws.x-1,y:ws.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=As,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=rc,pc(e,zs+.04500000000000001*t())));for(let n of e.bolas)yc(e,n,t);{let t=e.bolas;for(let e=0;e<t.length;e+=1){let n=t[e];for(let r=e+1;r<t.length;r+=1){let e=t[r],i=n.x-e.x,a=n.y-e.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=us-o/2;n.x+=s*l,n.y+=c*l,e.x-=s*l,e.y-=c*l;let u=(n.vx-e.vx)*s+(n.vy-e.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,e.vx+=u*s,e.vy+=u*c)}}}for(let t of e.bolas)vc(e,t),_c(e,t,n),t.x>fs.x&&t.y>ps.y&&t.vy>0&&(t.y=ps.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!function(e,t,n){for(let[r,[i,a]]of xs.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,mc(e,ks.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<ic&&(e.vezes+=1,n.push(`vezes`)),e.vezes===ic&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-Cs[0])<7&&Math.abs(t.y-Cs[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-ws.x)<ws.meia&&t.y>ws.y+1&&t.y<ws.y+9)||e.naCartola>0?!1:(e.naCartola=nc,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=rc,e.salva=tc,mc(e,ks.festa),n.push(`festa`)):(mc(e,ks.cartola),n.push(`cartola`)),!0)}(e,t,n)),function(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,rc),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!cc(e),t.push(`perdeu`))}(e,n)}function xc(e,t,n){let r=[];for(e.sobra+=t*Os[e.ritmo].pressa;e.sobra>=As&&!cc(e);)e.sobra-=As,bc(e,n,r);return r}var Sc=`#231a33`,Cc=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],wc=(e,t)=>w`
  <g fill=${Cc[e%Cc.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?w`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${Sc} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:w`${[-17,17].map(e=>w`<circle cx=${e} cy="-8" r="7" fill=${Sc}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,Tc=w`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>w`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,Ec=w`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${Sc}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${Sc}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,Dc=e=>w`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?Ec:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,Oc=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,kc=w`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>w`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return w`<circle cx=${ds.x+47.7*Math.cos(t)} cy=${ds.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${Oc} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,Ac=e=>w`<circle r="50" fill=${e}></circle>`,jc=w`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,Mc=(e,t)=>Array.from({length:e},(n,r)=>w`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),Nc=[{nome:`jabuticaba`,forma:w`${Ac(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${jc}`},{nome:`acerola`,forma:w`${Ac(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${jc}`},{nome:`limão`,forma:w`${Ac(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${Mc(8,w`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:w`${Ac(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${Mc(7,w`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:w`${Ac(`#f5821f`)}
      ${Mc(9,w`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${Mc(5,w`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${w`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${`#3f8a34`}></path>`}${jc}`},{nome:`goiaba`,forma:w`${Ac(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${Mc(9,w`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${Mc(4,w`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:w`${Ac(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${Mc(8,w`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${Mc(11,w`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${Mc(6,w`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:w`${Ac(`#6b4326`)}
      ${Mc(16,w`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:w`${Ac(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${jc}`},{nome:`melancia`,forma:w`${Ac(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${Mc(10,w`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${Mc(5,w`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],Pc=e=>C`<svg viewBox="-50 -50 100 100" aria-hidden="true">${Nc[e]?.forma}</svg>`;function O(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function k(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function A(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var j=e=>O(e)??{};function Fc(e,t,n){let r=j(e),i=r[t];return i!==void 0&&i<=n?!1:(k(e,{...r,[t]:n}),!0)}function Ic(e,t,n){let r=j(e);return n<=(r[t]??0)?!1:(k(e,{...r,[t]:n}),!0)}var M=(e,t)=>Math.floor(t()*e);function Lc(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=M(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var N=(e,t,n)=>`${e} ${e===1?t:n}`,Rc={facil:{largura:5,altura:6,suposicoes:4},medio:{largura:6,altura:8,suposicoes:40},dificil:{largura:7,altura:10,suposicoes:200}},zc=[1,2,4,8],el=e=>e<<1&15|e>>3,tl=e=>el(el(e));function nl(e,t){let n=e;for(let e=0;e<t%4;e+=1)n=el(n);return n}function rl(e,t){return Array.from({length:e*t},(n,r)=>{let i=r%e,a=Math.floor(r/e),o=[];return a>0&&o.push([1,r-e]),i<e-1&&o.push([2,r+1]),a<t-1&&o.push([4,r+e]),i>0&&o.push([8,r-1]),o})}var il={facil:rl(Rc.facil.largura,Rc.facil.altura),medio:rl(Rc.medio.largura,Rc.medio.altura),dificil:rl(Rc.dificil.largura,Rc.dificil.altura)},al=e=>zc.filter(t=>(e&t)!==0).length;function ol(e,t){let n=t.length,r=Array.from({length:n},(e,t)=>t),i=new Uint8Array(n).fill(1);for(;r.length>0;){let n=r.pop();i[n]=0;let a=15,o=0;for(let e of t[n])a&=e,o|=e;for(let[s,c]of e[n]){let e=tl(s),n=(a&s)!==0;if(!n&&(o&s)!==0)continue;let l=t[c],u=l.filter(t=>(t&e)!==0===n);if(u.length!==l.length){if(u.length===0)return!1;t[c]=u,i[c]===0&&(i[c]=1,r.push(c))}}}return function(e,t){let n=t.length,r=t.map(e=>e.reduce((e,t)=>e&t,15)),i=t.map(e=>e.reduce((e,t)=>e|t,0)),a=new Uint8Array(n);a[0]=1;let o=[0];for(let t=0;t<o.length;t+=1){let n=o[t];for(let[t,r]of e[n])a[r]!==1&&(i[n]&t)!==0&&(a[r]=1,o.push(r))}if(o.length<n)return!1;let s=Array.from({length:n},(e,t)=>t),c=e=>{let t=e;for(;s[t]!==t;)t=s[t];return t};for(let t=0;t<n;t+=1)for(let[n,i]of e[t]){if(i<t||(r[t]&n)===0)continue;let[e,a]=[c(t),c(i)];if(e===a)return!1;s[e]=a}return!0}(e,t)}function sl(e,t,n){let r=il[e],i=t.map((e,t)=>function(e,t,n){let r=e[n].reduce((e,[t])=>e|t,0);return[...new Set([0,1,2,3].map(e=>nl(t,e)))].filter(e=>(e&~r)===0)}(r,e,t)),a=[],o=new Uint8Array(t.length),s=()=>{i.forEach((e,t)=>{e.length>1||o[t]===1||(o[t]=1,a.push(t))})};if(!ol(r,i))return null;s();let c=0;for(;a.length<t.length;){let e=!1;for(let n=0;n<t.length&&!e;n+=1){let t=i[n];if(!(t.length<2))for(let a of t){let o=[...i];if(o[n]=[a],!ol(r,o)){i[n]=t.filter(e=>e!==a),e=!0;break}}}if(c+=1,!e||c>n||!ol(r,i))return null;s()}return a}function cl(e,t,n){let r=e.map(()=>0),i=new Set([t]);for(;i.size<e.length;){let a=[...i].filter(t=>al(r[t])<3&&e[t].some(([,e])=>!i.has(e)));if(a.length===0)return cl(e,t,n);let o=a[M(a.length,n)],s=e[o].filter(([,e])=>!i.has(e)),[c,l]=s[M(s.length,n)];r[o]=r[o]|c,r[l]=tl(c),i.add(l)}return r}var ll=(e,t)=>nl(e.canos[t],e.giros[t]);function ul(e){let t=il[e.nivel],n=new Map([[e.fonte,0]]);for(let[r,i]of n){let a=ll(e,r);for(let[o,s]of t[r])n.has(s)||(a&o)===0||(ll(e,s)&tl(o))===0||n.set(s,i+1)}return n}var dl=e=>ul(e).size===e.canos.length,fl=(e,t)=>t!==e.fonte&&al(e.canos[t])===1,pl={1:`V-20`,2:`H20`,4:`V20`,8:`H-20`};function ml(e){let t=zc.filter(t=>(e&t)!==0).map(e=>`M0 0 ${pl[e]}`).join(` `);return w`<path class="jd__barro" d=${t}></path><path class="jd__agua" d=${t}></path>
    <path class="jd__brilho" d=${t}></path>`}var hl=w`<circle cy="2" r="17" fill="#8a4a14"></circle><circle r="17" fill="#f0a850"></circle>
  <circle r="13" fill="#1f86cf"></circle><circle r="13" fill="#5cc8ff" cy="-1"></circle>
  <path d="M0 2 C-3 -6 -9 -9 -11 -4 M0 2 C3 -6 9 -9 11 -4 M0 2 V-11" stroke="#fff" stroke-width="2.8" fill="none"
    stroke-linecap="round"></path>
  <circle cy="3" r="4.2" fill="#fff"></circle><circle cx="-7" cy="5" r="1.5" fill="#fff"></circle>
  <circle cx="7" cy="5" r="1.5" fill="#fff"></circle>`,gl=(e,t,n,r,i)=>w`${Array.from({length:e},(a,o)=>w`<ellipse cy=${-t} rx=${n} ry=${r} fill=${i} transform=${`rotate(${o*360/e})`}></ellipse>`)}`,_l=w`${gl(9,9,3.6,6.6,`#fff`)}<circle r="5.4" fill="#ffc21c"></circle>
  <circle cx="-1.4" cy="-1.6" r="1.6" fill="#ffe27a"></circle>`,vl=w`${gl(12,9.6,3,6.4,`#ffb81c`)}${gl(6,7.6,2.8,5.4,`#ffd83d`)}
  <circle r="6.2" fill="#7a3e12"></circle><circle cx="-1.6" cy="-1.8" r="1.8" fill="#a8622a"></circle>`,yl=[_l,w`${gl(6,7.4,6,6.6,`#ff5d8f`)}${gl(5,4,4.6,4.6,`#ff8fb3`)}
  <circle r="3.4" fill="#ffd83d"></circle>`,vl,w`${gl(5,8,5.6,7.2,`#8f5cf0`)}${gl(5,4,2.4,4,`#c9adff`)}
  <circle r="3.6" fill="#ffd83d"></circle>`,w`${gl(4,6.6,8,7.6,`#f5433f`)}${gl(4,4,3,4,`#b3201f`)}
  <circle r="3.6" fill="#231a33"></circle><circle cx="-1" cy="-1.2" r="1.1" fill="#fff"></circle>`],bl=[`#fff`,`#ff5d8f`,`#ffb81c`,`#8f5cf0`,`#f5433f`],xl=e=>(e*7+3)%yl.length,Sl=e=>yl[xl(e)],Cl=[0,90,180,270],wl=(e,t,n)=>w`<rect x="-48" y="-48" width="96" height="96" rx="15" fill=${t}></rect>
    <rect x="-48" y="-48" width="96" height="88" rx="15" fill=${e}></rect>
    <g transform="translate(0 -4)">${n}</g>
    <path d="M-34 -39 H14" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.55"></path>`,Tl=[wl(`#2f7de1`,`#1c549f`,w`${Cl.map(e=>w`<g transform=${`rotate(${e})`}>
        <path d="M-36 -36 H-6 A30 30 0 0 1 -36 -6 Z" fill="#fff"></path>
        <path d="M-36 -36 H-22 A14 14 0 0 1 -36 -22 Z" fill="#ffd83d"></path></g>`)}<circle r="7" fill="#fff"></circle>`),wl(`#ffc62b`,`#c98a00`,w`<path d="M0 -36 L36 0 L0 36 L-36 0 Z" fill="#fff"></path>
      <path d="M0 -20 L20 0 L0 20 L-20 0 Z" fill="#f2672e"></path>`),wl(`#ff6554`,`#bf3426`,w`${Cl.map(e=>w`<path d="M0 -4 C-20 -14 -16 -36 0 -36 C16 -36 20 -14 0 -4 Z" fill="#fff"
          transform=${`rotate(${e})`}></path>`)}<circle r="9" fill="#ffd83d"></circle>`),wl(`#35b36a`,`#1d7a43`,w`${Cl.map(e=>w`<path d="M-4 -4 C-28 -6 -36 -20 -34 -34 C-20 -36 -6 -28 -4 -4 Z" fill="#e4ffd9"
          transform=${`rotate(${e})`}></path>`)}`),wl(`#8a55dd`,`#5b2fa3`,w`<circle r="29" fill="none" stroke="#fff" stroke-width="9"></circle>
      <circle r="11" fill="#7fe3f5"></circle>`),wl(`#25bcc4`,`#127d84`,w`<path d="M0 -38 L9 -9 L38 0 L9 9 L0 38 L-9 9 L-38 0 L-9 -9 Z" fill="#fff"></path>
      <circle r="6" fill="#ff6554"></circle>`)],El=`#231a33`,Dl=w`${[-1,1].map(e=>w`<g transform=${`scale(${e} 1)`}>
    <path d="M-20 -26 C-48 -40 -54 -8 -44 10 C-38 22 -24 18 -20 6 Z" fill="#6f8fd0"></path>
    <path d="M-24 -18 C-42 -26 -45 -6 -38 5 C-34 12 -26 9 -24 2 Z" fill="#ffb3cd"></path>
  </g>`)}
  <path d="M-27 -8 C-27 -40 27 -40 27 -8 C27 12 14 20 0 20 C-14 20 -27 12 -27 -8 Z" fill="#8fadea"></path>
  <path d="M0 8 C-1 26 -4 38 8 40 C16 41 19 35 17 30" fill="none" stroke="#8fadea" stroke-width="14"
    stroke-linecap="round"></path>
  <path d="M-6 22 H5 M-6 30 H5" stroke="#6f8fd0" stroke-width="2.4" stroke-linecap="round"></path>
  <path d="M-12 15 C-15 22 -20 25 -25 24 C-23 19 -21 16 -20 11 Z M12 15 C15 22 20 25 25 24 C23 19 21 16 20 11 Z"
    fill="#fff"></path>
  <circle cx="-12" cy="-7" r="5" fill=${El}></circle><circle cx="12" cy="-7" r="5" fill=${El}></circle>
  <circle cx="-10.3" cy="-8.8" r="1.8" fill="#fff"></circle><circle cx="13.7" cy="-8.8" r="1.8" fill="#fff"></circle>
  <circle cx="-19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <circle cx="19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <path d="M-7 -29 Q0 -40 7 -29" stroke="#6f8fd0" stroke-width="3.5" fill="none" stroke-linecap="round"></path>`,Ol=[[`#ef3e36`,`#a51f1a`],[`#ffd02e`,`#c58f00`],[`#3dbb6c`,`#1d7a43`],[`#4aa8f5`,`#1f64ac`],[`#ff8fc0`,`#c04a83`],[`#fff3dc`,`#cdb58a`]],kl=e=>{let[t,n]=Ol[e%Ol.length];return w`<ellipse cy="0.8" rx="5" ry="4.4" fill=${n}></ellipse>
    <ellipse rx="4.8" ry="4" fill=${t}></ellipse>
    <ellipse cx="-1.6" cy="-1.5" rx="1.5" ry="0.9" fill="#fff" opacity="0.75"></ellipse>`},Al=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],jl=(e,t,n,r)=>Array.from({length:28},(i,a)=>{let o=a/28*Math.PI*2;return[e+Math.cos(o)*n,t+Math.sin(o)*r]}),Ml=[{nome:`O passeio`,meta:2,saida:[50,124],buraco:[50,32],cerca:Al(32,14,68,136)},{nome:`O cotovelo`,meta:2,saida:[27,124],buraco:[76,34],cerca:[[11,136],[11,40],[33,18],[89,18],[89,50],[43,50],[43,136]]},{nome:`O canteiro`,meta:2,saida:[50,124],buraco:[50,30],cerca:Al(18,14,82,136),canteiros:[{x:50,y:76,r:15}]},{nome:`Os cogumelos`,meta:3,saida:[50,126],buraco:[50,28],cerca:Al(14,12,86,138),cogumelos:[[32,52],[68,52],[50,72],[28,88],[72,88]]},{nome:`O tanque de areia`,meta:3,saida:[68,124],buraco:[32,28],cerca:Al(16,12,84,138),areia:[{x:38,y:80,rx:21,ry:15},{x:66,y:40,rx:14,ry:12}]},{nome:`O ziguezague`,meta:3,saida:[28,124],buraco:[74,26],cerca:Al(12,12,88,138),blocos:[Al(12,92,60,97),Al(40,48,88,53)]}],Nl=[{nome:`A poça`,meta:2,saida:[50,126],buraco:[50,28],cerca:Al(14,12,86,138),agua:[{x:50,y:78,rx:20,ry:17}]},{nome:`A ponte`,meta:2,saida:[32,126],buraco:[66,28],cerca:Al(14,12,86,138),agua:[{x:27,y:74,rx:13,ry:14,reta:!0},{x:73,y:74,rx:13,ry:14,reta:!0}]},{nome:`O caranguejo`,meta:2,saida:[50,126],buraco:[50,28],cerca:Al(26,12,74,138),moveis:[{tipo:`caranguejo`,de:[35,86],ate:[65,86],volta:3600},{tipo:`caranguejo`,de:[65,56],ate:[35,56],volta:2800}]},{nome:`A enseada`,meta:3,saida:[25,126],buraco:[76,122],cerca:[[12,138],[12,34],[32,14],[68,14],[88,34],[88,138],[62,138],[62,46],[38,46],[38,138]],areia:[{x:81,y:84,rx:7,ry:13}]},{nome:`O canal`,meta:3,saida:[28,126],buraco:[72,28],cerca:Al(12,12,88,138),agua:[{x:30,y:52,rx:18,ry:12,reta:!0},{x:70,y:98,rx:18,ry:12,reta:!0}],areia:[{x:50,y:75,rx:12,ry:7}]},{nome:`O farol`,meta:3,saida:[50,126],buraco:[50,26],cerca:jl(50,75,40,64),canteiros:[{x:50,y:58,r:9}],agua:[{x:22,y:74,rx:9,ry:16},{x:78,y:74,rx:9,ry:16}],moveis:[{tipo:`caranguejo`,de:[38,90],ate:[62,90],volta:3e3}]}],Pl=[{nome:`O catavento`,meta:2,saida:[50,126],buraco:[50,28],cerca:[[30,138],[30,104],[22,76],[30,48],[30,12],[70,12],[70,48],[78,76],[70,104],[70,138]],moveis:[{tipo:`catavento`,x:50,y:76,r:18,volta:5200}]},{nome:`A toca`,meta:2,saida:[28,124],buraco:[70,26],cerca:Al(12,12,88,138),blocos:[Al(12,73,88,78)],tocas:[{entra:[70,94],sai:[28,58],rumo:-52}],cogumelos:[[48,108]]},{nome:`A ladeira`,meta:2,saida:[50,128],buraco:[50,28],cerca:Al(24,12,76,140),ladeiras:[{x:50,y:78,rx:26,ry:22,reta:!0,fx:0,fy:46}]},{nome:`O atalho`,meta:3,saida:[26,126],buraco:[26,28],cerca:Al(12,12,88,138),blocos:[Al(12,94,64,99),Al(36,52,88,57)],tocas:[{entra:[78,127],sai:[76,32],rumo:168}],cogumelos:[[54,122]],areia:[{x:24,y:74,rx:10,ry:12}]},{nome:`As duas ladeiras`,meta:3,saida:[26,126],buraco:[74,28],cerca:Al(12,12,88,138),blocos:[Al(47,44,53,138)],ladeiras:[{x:29.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40},{x:70.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40}],cogumelos:[[50,28]]},{nome:`O carrossel`,meta:3,saida:[38,126],buraco:[50,74],cerca:jl(50,75,42,66),canteiros:[{x:50,y:34,r:8},{x:26,y:60,r:6},{x:74,y:60,r:6}],moveis:[{tipo:`catavento`,x:50,y:104,r:15,volta:-4600}],areia:[{x:50,y:56,rx:11,ry:6}]}],Fl={jardim:{nome:`Jardim`,buracos:Ml},praia:{nome:`Praia`,buracos:Nl},parque:{nome:`Parque`,buracos:Pl}},Il=2.2,Ll=3.7,Rl=1.5,zl=1.2,eu=4,tu=eu/1e3,nu=14,ru=[14,.9],iu=[70,4],au=85,ou={a:1.6,v:45,puxa:90},su=.76,cu=1.2,lu=[55,150],uu=25e3,du=e=>Fl[e.campo].buracos,fu=e=>du(e)[e.qual],pu=e=>({x:e.saida[0],y:e.saida[1],vx:0,vy:0}),mu=e=>e.bola.vx!==0||e.bola.vy!==0,hu=e=>e.qual===du(e).length-1,gu=e=>e.feito!==null&&hu(e),_u=e=>e.tacadas.reduce((e,t)=>e+t,0),vu=e=>Fl[e].buracos.reduce((e,t)=>e+t.meta,0),yu=(e,t,n)=>{let[r,i]=[(t-e.x)/e.rx,(n-e.y)/e.ry];return e.reta?Math.abs(r)<=1&&Math.abs(i)<=1:r*r+i*i<=1},bu=new WeakMap;function xu(e){let t=bu.get(e);return t===void 0&&(t=[e.cerca,...e.blocos??[]].flatMap(e=>e.map((t,n)=>[t,e[(n+1)%e.length]])),bu.set(e,t)),t}function Su(e,t,[n,r],[i,a]){let[o,s]=[i-n,a-r],c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s)));return[n+o*c,r+s*c]}function Cu(e,t,n,r,i,a=0,o=0){let[s,c]=[e.x-t,e.y-n],l=Math.hypot(s,c);if(l>=r||l===0)return!1;let[u,d]=[s/l,c/l];e.x=t+u*r,e.y=n+d*r;let f=(e.vx-a)*u+(e.vy-o)*d;return f<0&&(e.vx-=(1+i)*f*u,e.vy-=(1+i)*f*d),!0}function wu(e,t){let n=(t+(e.atraso??0))/e.volta*Math.PI*2,r=(1-Math.cos(n))/2,i=Math.sin(n)/2*(Math.PI*2e3/e.volta),[a,o]=[e.ate[0]-e.de[0],e.ate[1]-e.de[1]];return[e.de[0]+a*r,e.de[1]+o*r,a*i,o*i]}var Tu=(e,t)=>t/e.volta*Math.PI*2;function Eu(e,t,n){if(t.tipo===`caranguejo`){let[r,i,a,o]=wu(t,n);Cu(e,r,i,6.8,su,a,o);return}if(Math.hypot(e.x-t.x,e.y-t.y)>t.r+2.2+1.2)return;let r=Math.PI*2e3/t.volta;for(let i of[0,1]){let a=Tu(t,n)+i*Math.PI/2,[o,s]=[Math.cos(a)*t.r,Math.sin(a)*t.r],[c,l]=Su(e.x,e.y,[t.x-o,t.y-s],[t.x+o,t.y+s]);Cu(e,c,l,3.4000000000000004,su,-(l-t.y)*r,(c-t.x)*r)}}var Du=(e,t,n)=>e.ladeiras?.find(e=>yu(e,t,n));function Ou(e,t,n){for(let r of t.moveis??[])Eu(e,r,n);if(e.vx===0&&e.vy===0)return null;let r=Du(t,e.x,e.y);r!==void 0&&(e.vx+=r.fx*tu,e.vy+=r.fy*tu);let[i,a]=[t.buraco[0]-e.x,t.buraco[1]-e.y],o=Math.hypot(i,a),s=Math.hypot(e.vx,e.vy);if(o<3.7&&s<au)return`caiu`;o<3.7+ou.a&&s<ou.v&&(e.vx+=i/o*ou.puxa*tu,e.vy+=a/o*ou.puxa*tu);let[c,l]=t.areia?.some(t=>yu(t,e.x,e.y))?iu:ru,u=Math.hypot(e.vx,e.vy),d=Math.max(0,u-(c+l*u)*tu)/u;e.vx*=d,e.vy*=d,e.x+=e.vx*tu,e.y+=e.vy*tu;let f=null;for(let[n,r]of t.cogumelos??[]){if(!Cu(e,n,r,7.2,cu))continue;f=`cogumelo`;let t=Math.hypot(e.vx,e.vy);if(t===0)continue;let i=Math.min(lu[1],Math.max(lu[0],t))/t;e.vx*=i,e.vy*=i}for(let n=0;n<2;n+=1){for(let n of t.canteiros??[])Cu(e,n.x,n.y,Il+n.r,su);for(let[n,r]of xu(t)){let[t,i]=Su(e.x,e.y,n,r);Cu(e,t,i,3.7,su)}}if(t.agua?.some(t=>yu(t,e.x,e.y)))return`agua`;for(let{entra:n,sai:r,rumo:i}of t.tocas??[]){if(Math.hypot(e.x-n[0],e.y-n[1])>4)continue;let t=i*Math.PI/180,a=Math.min(lu[1],Math.max(lu[0],Math.hypot(e.vx,e.vy)));return Object.assign(e,{x:r[0],y:r[1],vx:Math.cos(t)*a,vy:Math.sin(t)*a}),`toca`}return f}function ku(e,t){let n=nu+161*Math.min(1,Math.max(0,t))**1.35;return[Math.cos(e)*n,Math.sin(e)*n]}var Au=(e,t,n)=>{e.bola={x:t,y:n,vx:0,vy:0},e.rola=0};function ju(e,t){let n=e.tacadas[e.qual]??0;if(t===`caiu`)return Au(e,...fu(e).buraco),e.feito=`caiu`,[`caiu`];if(t===`agua`)e.tacadas[e.qual]=Math.min(10,n+1),Au(e,...e.de);else if(mu(e)&&e.rola<uu)return t===null?[]:[t];else Au(e,e.bola.x,e.bola.y);let r=[t===`agua`?`agua`:`parou`];return(e.tacadas[e.qual]??0)>=10&&(e.feito=`teto`,r.push(`teto`)),r}function Mu(e,t){let n=[];for(e.sobra+=t;e.sobra>=eu;){if(e.sobra-=eu,e.tempo+=eu,e.feito!==null)continue;let t=mu(e),r=Ou(e.bola,fu(e),e.tempo);(t||mu(e))&&(e.rola+=eu,n.push(...ju(e,r)))}return n}var Nu=`#231a33`,Pu={jardim:{fora:`#2f9150`,cerca:`#b5642a`,brilho:`#e79a55`,sombra:`#1f6b39`,grama:`#86dd5c`,listra:`#77d04f`},praia:{fora:`#ffd98a`,cerca:`#2273d1`,brilho:`#8ec5ff`,sombra:`#e0ae52`,grama:`#6fdc9a`,listra:`#5fd08c`},parque:{fora:`#6b46c4`,cerca:`#ff4f7b`,brilho:`#ffb0c4`,sombra:`#4a2c94`,grama:`#a5e34f`,listra:`#96d642`}},Fu=e=>w`${[0,72,144,216,288].map(t=>w`<circle r="1.35" cy="-1.7" transform=${`rotate(${t})`} fill=${e}></circle>`)}<circle r="1.1" fill="#ffd83d"></circle>`,Iu={jardim:[Fu(`#ff7aa8`),Fu(`#ffffff`),Fu(`#c79bff`),w`<path d="M-2 1.5 Q-2.4 -1.5 -3 -2.5 M0 1.5 V-3.4 M2 1.5 Q2.4 -1.5 3 -2.5" stroke="#6fd07a"
      stroke-width="0.9" fill="none" stroke-linecap="round"></path>`],praia:[w`<path d="M0 -3.4 L1 -1 L3.5 -1 L1.5 0.6 L2.3 3.2 L0 1.7 L-2.3 3.2 L-1.5 0.6 L-3.5 -1 L-1 -1 Z" fill="#ff7d4d"
      stroke="#ff7d4d" stroke-width="0.8" stroke-linejoin="round"></path>`,w`<path d="M-3 0 A3 3 0 0 1 3 0 L0.8 2.6 H-0.8 Z" fill="#ff9ec0"></path>
      <path d="M0 2 V-2.4 M0 2 L-1.7 -1.6 M0 2 L1.7 -1.6" stroke="#fff" stroke-width="0.5"></path>`,w`<g fill="#e8b04e"><circle r="0.6"></circle><circle cx="2" cy="1" r="0.5"></circle>
      <circle cx="-1.6" cy="1.6" r="0.5"></circle></g>`,w`<circle r="2.8" fill="#fff"></circle><path d="M0 -2.8 A2.8 2.8 0 0 1 2.42 1.4 L0 0 Z" fill="#f5333f"></path>
      <path d="M0 0 L2.42 1.4 A2.8 2.8 0 0 1 -2.42 1.4 Z" fill="#ffd83d"></path>
      <path d="M0 0 L-2.42 1.4 A2.8 2.8 0 0 1 0 -2.8 Z" fill="#3fa9f5"></path>`],parque:[w`<path d="M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z" fill="#ffd83d"></path>`,w`<path d="M0 2.4 Q1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#ff5d8f"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,w`<path d="M0 2.4 Q-1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#3fc1f0"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,w`<g><rect x="-2" y="-1" width="1.6" height="1.6" fill="#7dffb0" transform="rotate(20)"></rect>
      <rect x="1" y="1" width="1.5" height="1.5" fill="#ffb347" transform="rotate(-24)"></rect></g>`]},Lu=e=>`M${e.map(([e,t])=>`${e} ${t}`).join(`L`)}Z`;function Ru(e,t,n){let r=!1;return e.cerca.forEach(([i,a],o)=>{let[s,c]=e.cerca[(o+1)%e.cerca.length];a>n!=c>n&&t<(s-i)*(n-a)/(c-a)+i&&(r=!r)}),r}var zu=(e,t,n)=>xu(e).every(([[e,r],[i,a]])=>{let[o,s]=[i-e,a-r],c=Math.max(0,Math.min(1,((t-e)*o+(n-r)*s)/(o*o+s*s)));return Math.hypot(t-e-o*c,n-r-s*c)>Rl+4}),ed=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},td=(e,t,n=0)=>e.reta?w`<rect x=${e.x-e.rx-n} y=${e.y-e.ry-n} width=${(e.rx+n)*2}
        height=${(e.ry+n)*2} rx="2" fill=${t}></rect>`:w`<ellipse cx=${e.x} cy=${e.y} rx=${e.rx+n} ry=${e.ry+n} fill=${t}></ellipse>`;function nd(e,t,n){let r=[],i={...e,rx:e.rx-n,ry:e.ry-n};for(let n=e.y-e.ry;n<=e.y+e.ry;n+=t)for(let a=e.x-e.rx;a<=e.x+e.rx;a+=t){let e=a+(ed(a*7+n)-.5)*t,o=n+(ed(a+n*13)-.5)*t;yu(i,e,o)&&r.push([e,o])}return r}var rd=e=>w`${td(e,`#e8b95c`,.8)}${td(e,`#ffe2a0`)}
  ${nd(e,5,1.5).map(([e,t])=>w`<circle cx=${e.toFixed(1)} cy=${t.toFixed(1)} r="0.5" fill="#dba648"></circle>`)}`,id=e=>w`${td(e,`#eafaff`,1)}${td(e,`#36b3f2`)}
  ${nd(e,8,3.5).map(([e,t])=>w`<path class="mg__onda" d=${`M${(e-2).toFixed(1)} ${t.toFixed(1)}q1 -1.3 2 0t2 0`}></path>`)}`;function ad(e){let t=Math.atan2(e.fy,e.fx)*180/Math.PI,n=[];for(let r=e.y-e.ry+7;r<=e.y+e.ry-4;r+=10)for(let i=e.x-e.rx+8;i<=e.x+e.rx-6;i+=9.5)n.push(w`<path class="mg__seta" transform=${`translate(${i} ${r}) rotate(${t})`} d="M-1.4 -2.4 L1.4 0 L-1.4 2.4"></path>`);return w`${td(e,`#ffffff66`)}${n}`}var od=w`<circle r="6" fill="#a5642f"></circle><circle r="4.6" fill="#7c451c"></circle>
  <circle r="3.8" fill="#2a1408"></circle>`,sd=w`<circle r="6" fill="#a5642f"></circle>
  <circle r="4.3" fill="#7a5a86"></circle><ellipse cy="1.7" rx="2.3" ry="1.7" fill="#f7d9e6"></ellipse>
  <circle cx="-1.6" cy="-0.9" r="0.75" fill=${Nu}></circle><circle cx="1.6" cy="-0.9" r="0.75" fill=${Nu}></circle>
  <ellipse cy="0.9" rx="1" ry="0.75" fill="#ff6f9c"></ellipse>`,cd=w`<circle cy="0.8" r="5" fill="#8f1420"></circle><circle r="5" fill="#f5333f"></circle>
  <g fill="#fff"><circle r="1.5"></circle><circle cx="-2.8" cy="-1.6" r="0.95"></circle><circle cx="2.6" cy="-2.2" r="0.85"></circle>
  <circle cx="2.7" cy="1.9" r="1"></circle><circle cx="-1.9" cy="2.7" r="0.85"></circle></g>`,ld=w`<g stroke="#d5381f" stroke-width="0.9" stroke-linecap="round">
    <path d="M-3 1.6 L-5.4 3 M-3.2 0.4 L-5.8 0.8 M3 1.6 L5.4 3 M3.2 0.4 L5.8 0.8"></path></g>
  <circle cx="-4" cy="-3" r="1.7" fill="#ff6a3d"></circle><circle cx="4" cy="-3" r="1.7" fill="#ff6a3d"></circle>
  <path d="M-4 -3 L-4.6 -5 M4 -3 L4.6 -5" stroke="#ffd9a0" stroke-width="0.8"></path>
  <ellipse cy="0.6" rx="4.3" ry="3.4" fill="#ff6a3d"></ellipse>
  <circle cx="-1.5" cy="-1.5" r="1.25" fill="#fff"></circle><circle cx="1.5" cy="-1.5" r="1.25" fill="#fff"></circle>
  <circle cx="-1.4" cy="-1.7" r="0.6" fill=${Nu}></circle><circle cx="1.6" cy="-1.7" r="0.6" fill=${Nu}></circle>
  <path d="M-1.4 1.4 Q0 2.6 1.4 1.4" stroke="#8f1420" stroke-width="0.6" fill="none" stroke-linecap="round"></path>`,ud=w`<path d="M0 0 V-17" stroke="#fff" stroke-width="1.1" stroke-linecap="round"></path>
  <path class="mg__pano" d="M0.4 -17 Q4 -18.6 6.5 -16.4 T12 -15.4 L11.4 -9.6 Q8.4 -9.2 6 -10.6 T0.4 -10.4 Z" fill="#f5333f"></path>`,dd=w`<ellipse cx="0.6" cy="1.3" rx="2.3" ry="1.9" fill="#00000040"></ellipse>
  <circle r="2.2" fill="#fff"></circle><circle r="2" fill="none" stroke="#b9c6e6" stroke-width="0.4"></circle>
  <g fill="#c5d0ea"><circle cx="0.5" cy="0.6" r="0.28"></circle><circle cx="-0.6" cy="0.9" r="0.28"></circle>
  <circle cx="1.1" cy="-0.4" r="0.28"></circle><circle cx="-0.2" cy="-0.3" r="0.28"></circle></g>
  <circle cx="-0.8" cy="-0.9" r="0.55" fill="#fff"></circle>`,fd=e=>{let t=-5-e*13;return w`<rect x=${t-2.6} y="-5" width="3" height="10" rx="1.2" fill="#2d3a66"></rect>
    <rect x=${t-.6} y="-5" width="1" height="10" rx="0.5" fill="#dfe8ff"></rect>
    <path d=${`M${t-1.6} -4 L${t-9} -19`} stroke="#ff9f1c" stroke-width="1.7" stroke-linecap="round"></path>`},pd=[{nome:`copas`,forma:w`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:w`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:w`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:w`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],md=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],hd={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},gd=e=>{let t=md[e%13]??``;return`${hd[t]??t} de ${pd[Math.floor(e/13)]?.nome}`},_d=e=>C`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${pd[e]?.forma}</svg>`,vd=w`<path d="M0 0 Q-2 -8 2 -15" stroke="#8a5a2c" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M2 -15 Q-7 -20 -11 -13 M2 -15 Q-3 -24 -9 -22 M2 -15 Q8 -24 13 -19 M2 -15 Q11 -17 13 -10" stroke="#1f8f43"
    stroke-width="3.4" fill="none" stroke-linecap="round"></path>
  <circle cx="1" cy="-13" r="1.7" fill="#7a3e12"></circle><circle cx="4.4" cy="-13.6" r="1.7" fill="#7a3e12"></circle>`,yd=w`<rect x="-6" y="-9" width="12" height="9" rx="1" fill="#fff6e0"></rect>
  <path d="M-8.5 -8.5 L0 -16.5 L8.5 -8.5 Z" fill="#e5423a" stroke="#e5423a" stroke-width="1.6" stroke-linejoin="round"></path>
  <rect x="-1.8" y="-6" width="3.8" height="6" rx="0.8" fill="#2b66d9"></rect>`,bd=w`<path d="M-4.4 0 L-3 -13 H3 L4.4 0 Z" fill="#fff"></path>
  <path d="M-3.9 -4.5 L-3.4 -9 H3.4 L3.9 -4.5 Z" fill="#e5423a"></path>
  <rect x="-3.6" y="-16.5" width="7.2" height="4" rx="1" fill="#ffd83d"></rect>
  <path d="M-4.4 -16 L0 -20 L4.4 -16 Z" fill="#e5423a"></path>`,xd=[vd,yd,w`<path d="M0 0 V-13" stroke="#fff" stroke-width="2" stroke-linecap="round"></path>
  <path d="M-10 -9 A10 9 0 0 1 10 -9 Z" fill="#ff5d8f"></path>
  <path d="M-4 -9 A5 9 0 0 1 4 -9 Z" fill="#fff"></path>`,bd],Sd=e=>xd[e*7%xd.length],Cd=w`<circle r="19.4" fill="#fff" opacity="0.38"></circle>
  <circle cy="2" r="17" fill="#d99f3f"></circle><circle r="17" fill="#ffdf94"></circle>
  <path class="pn__grama" d="M-13 -2 Q-14 -13 -2 -13.4 Q12 -14 13.4 -2 Q14 11 2 13.4 Q-12 13 -13 -2 Z"></path>`,wd=(e,t)=>w`<g transform=${`translate(0 ${t})`}>
    <path d=${`M0 1.6 H${e}`} stroke="#6b3410" stroke-width="7.4"></path>
    <path d=${`M0 0 H${e}`} stroke="#f0a850" stroke-width="6.4"></path>
    <path d=${`M2 0 H${e}`} stroke="#b8702a" stroke-width="6.4" stroke-dasharray="1.1 4.2"></path>
    <path d=${`M0 -3.2 H${e}`} stroke="#ffd08a" stroke-width="1.2"></path>
  </g>`,Td=(e,t)=>e===1?wd(t,0):w`${wd(t,-5)}${wd(t,5)}`,Ed=w`<path d="M-6 0 Q0 -5 6 0 Q0 5 -6 0 Z M-5 0 L-10 -3.4 V3.4 Z" fill="#ff9f1c"></path>
  <circle cx="3" cy="-0.8" r="0.9" fill="#231a33"></circle>`,Dd=`#231a33`,Od=w`<circle cx="-4.6" cy="-6" r="3.4" fill="#fff"></circle><circle cx="4.6" cy="-6" r="3.4" fill="#fff"></circle>
  <circle cx="-4" cy="-5.6" r="1.8" fill=${Dd}></circle><circle cx="4" cy="-5.6" r="1.8" fill=${Dd}></circle>
  <circle cx="-3.4" cy="-6.2" r="0.6" fill="#fff"></circle><circle cx="4.6" cy="-6.2" r="0.6" fill="#fff"></circle>`,kd=w`<circle r="16" fill="#a81218"></circle><circle r="16" cy="-1" fill="#f23b3b"></circle>
  <path d="M-14.6 -6.5 A16 16 0 0 1 14.6 -6.5 Q0 2.5 -14.6 -6.5 Z" fill=${Dd}></path>
  <path d="M0 -2 V14.6" stroke="#a81218" stroke-width="1.8"></path>
  <circle cx="-7.6" cy="3" r="3" fill=${Dd}></circle><circle cx="7.6" cy="3" r="3" fill=${Dd}></circle>
  <circle cx="-5" cy="10" r="2.2" fill=${Dd}></circle><circle cx="5" cy="10" r="2.2" fill=${Dd}></circle>
  ${Od}`,Ad=w`<circle r="16" fill="#c77f00"></circle><circle r="16" cy="-1" fill="#ffc81f"></circle>
  <path d="M-15.2 3.4 H15.2 L14.2 7.6 H-14.2 Z M-11.6 11 H11.6 L7.6 14 H-7.6 Z" fill=${Dd}></path>
  <ellipse cx="-9" cy="-12" rx="6.4" ry="3.8" fill="#e4f6ff" transform="rotate(32 -9 -12)"></ellipse>
  <ellipse cx="9" cy="-12" rx="6.4" ry="3.8" fill="#e4f6ff" transform="rotate(-32 9 -12)"></ellipse>
  ${Od}
  <path d="M-2.6 -1.2 Q0 1.4 2.6 -1.2" stroke=${Dd} stroke-width="1.5" fill="none" stroke-linecap="round"></path>`,jd=e=>e>0?kd:Ad,Md={calma:[`Calma`,44,.4],normal:[`Normal`,56,.7],ligeira:[`Ligeira`,68,1]},Nd=10,Pd=5,Fd=4,Id=Fd/1e3,Ld=.6,Rd=4e3,zd=330,ef=96,tf=.45,nf=280,rf=84,af=112,of=110,sf=90,cf=4.5,lf=2.5,uf=3.4,df=8.5,ff=1500,pf=50,mf=70,hf={chamine:{largura:8,altura:9},antena:{largura:2.4,altura:14},pombo:{largura:6,altura:5.5}},gf=(e,t=e.x)=>Md[e.ritmo][1]*(1+Ld*(1-Math.exp(-t/Rd))),_f=e=>e.vidas<=0,vf=e=>Math.floor(e.x/Nd),yf=e=>vf(e)+(e.peixes+e.dourados*4)*Pd,bf=(e,t,n)=>e+(t-e)*n();function xf(e,t){let n=e.telhados.at(-1),r=gf(e,n.fim),i=Md[e.ritmo][2]*(1-Math.exp(-n.fim/Rd)),a=r*bf(.2,.32+.2*i,t),o=n.fim+a,s=Math.min(106,Math.max(74,n.y+bf(-13,15,t))),c=M(2+Math.round(i*2),t),l=[],u=o+r*bf(.75,1.1,t);for(let e=0;e<c;e+=1){let e=t(),n=e<.28?`pombo`:e<.28+.3*i?`antena`:`chamine`;l.push({tipo:n,x:u,usada:!1}),u+=r*bf(1.05,1.5,t)}let d=Math.max(o+r*1.3,u-r*bf(.3,.6,t));e.feitos+=1,e.telhados.push({numero:e.feitos,x:o,fim:d,y:s,coisas:l});let f=(t,n,r=!1)=>{e.noCeu.push({numero:e.feitos*100+e.noCeu.length,x:t,y:n,dourado:r})},p=Math.max(9.5,r*.14),m=(e,t,n,r)=>{for(let i=0;i<r;i+=1){let a=i-(r-1)/2;f(e+a*p,t-n+a*a*(22/(r*r))*2)}};t()<.65&&m((n.fim+o)/2,Math.min(n.y,s),21,5);for(let e of l){let n=hf[e.tipo].altura;e.tipo===`pombo`?t()<.6&&f(e.x+r*.3,s-38,!0):t()<.6&&m(e.x,s,n+13,3)}if(l.length===0){let e=3+M(3,t);for(let t=0;t<e;t+=1)f(o+r*.4+t*p,s-5);t()<.3&&f(o+r*.75,s-44,!0)}}function Sf(e,t){for(;e.telhados.at(-1).fim<e.x+220;)xf(e,t);for(;e.telhados[0].fim<e.x-110;)e.telhados.shift();(e.noCeu[0]?.x??e.x)<e.x-110&&(e.noCeu=e.noCeu.filter(t=>t.x>e.x-26))}function Cf(e){e.segura=null}function wf(e,t){e.vy=-t,e.chao=!1,e.noAr=sf,e.pedido=0}function Tf(e){let t=e.telhados.find(t=>e.x+lf>t.x&&e.x-lf<t.fim);if(t===void 0)return null;let n=t.coisas.find(t=>t.tipo===`chamine`&&Math.abs(t.x-e.x)<hf.chamine.largura/2+lf-1),r=t.y-hf.chamine.altura;return n!==void 0&&e.y<=r+2.5?r:t.y}function Ef(e,t){return--e.vidas,e.susto=ff,t===`queda`&&!_f(e)&&(e.balao=!0,e.vy=-95,e.gira=null),_f(e)?[t,`fim`]:[t]}function Df(e){let t=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);e.vy=e.vy>0||e.y<=51&&function(e){let t=gf(e),n=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);return n!==void 0&&e.x+t*((n.y-e.y)/mf+.35)<n.fim}(e)?mf:e.y>pf?-95:0,e.y+=e.vy*Id,t===void 0||e.vy<=0||e.y<t.y||(e.y=t.y,e.vy=0,e.balao=!1,e.chao=!0,e.cambalhota=!0,e.susto=ff)}function Of(e){let t=[];if(e.pedido>0){if(e.pedido-=Fd,e.chao||e.noAr<sf)wf(e,ef),e.cambalhota=!0,t.push(`pulo`);else if(e.cambalhota&&e.pedido>=106){let n=Tf(e);(n===null||e.vy<0||n-e.y>7)&&(wf(e,rf),e.cambalhota=!1,e.gira=0,t.push(`cambalhota`))}}let n=e.segura!==null&&e.segura<nf&&e.vy<0,r=e.y;e.vy+=zd*(n?tf:1)*Id,e.y+=e.vy*Id;let i=Tf(e);return i!==null&&e.vy>=0&&e.y>=i&&r<=i+cf?(e.y=i,e.vy=0,e.chao=!0,e.noAr=0,e.gira=null):(e.chao=!1,e.noAr+=Fd,e.y>(i??130)+cf&&t.push(...Ef(e,`queda`))),t}function kf(e){let t=[];for(let n of e.telhados){if(n.x>e.x+110)break;for(let r of n.coisas){let{largura:i,altura:a}=hf[r.tipo];if(r.usada||Math.abs(r.x-e.x)>i/2+uf)continue;let o=n.y-a;if(!(e.y<=o+.01||e.y-df>n.y)){if(r.tipo===`pombo`){if(r.usada=!0,e.vy<=0)continue;wf(e,af),e.cambalhota=!0,t.push(`pombo`)}else e.susto<=0&&e.y>o+2.5&&(r.usada=!0,t.push(...Ef(e,`susto`)))}}}return t}function Af(e){let t=[],n=e.noCeu.filter(t=>Math.abs(t.x-e.x)<6.8&&t.y>e.y-df-4&&t.y<e.y+3);if(n.length===0)return t;e.noCeu=e.noCeu.filter(e=>!n.includes(e));for(let r of n)e.peixes+=1,r.dourado&&(e.dourados+=1),t.push(r.dourado?`dourado`:`peixe`),e.peixes%50==0&&e.vidas<7&&(e.vidas+=1,t.push(`vida`));return t}function jf(e,t,n){let r=[];for(e.sobra+=t;e.sobra>=Fd&&!_f(e);)e.sobra-=Fd,e.x+=gf(e)*Id,e.segura!==null&&(e.segura+=Fd),e.gira!==null&&(e.gira+=Fd),e.susto>0&&(e.susto-=Fd),e.balao?Df(e):(r.push(...Of(e)),!e.balao&&!_f(e)&&r.push(...kf(e))),_f(e)||r.push(...Af(e)),Sf(e,n);return r}var Mf=`#231a33`,Nf=w`<g fill="#fff">${[[9,18,.7],[24,34,.5],[38,12,.6],[52,26,.8],[66,9,.5],[74,38,.6],[97,44,.7],[104,14,.5],[14,52,.5],[46,48,.5]].map(([e,t,n])=>w`<circle cx=${e} cy=${t} r=${n}></circle>`)}</g>`,Pf=(e,t,n,r)=>w`<path transform=${`translate(${e} ${t}) scale(${n})`} fill=${r}
    d="M-12 4 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>`,Ff=[{cores:[`#ff6f61`,`#ffa45e`,`#ffe3a1`],astro:w`<circle cx="80" cy="50" r="15" fill="#ffd34d" opacity="0.4"></circle><circle cx="80" cy="50" r="11" fill="#fff0a8"></circle>
      ${Pf(28,32,1,`#ffd0b0`)}${Pf(92,26,.7,`#ffc09c`)}`},{cores:[`#4d389f`,`#c4569f`,`#ffac84`],astro:w`${Pf(30,40,1.1,`#e08bbd`)}${Pf(86,30,.8,`#a85fb8`)}<g opacity="0.6">${Nf}</g>`},{cores:[`#10174a`,`#2a3288`,`#6553b0`],astro:w`${Nf}<circle cx="82" cy="28" r="10" fill="#fff6d0"></circle><circle cx="79" cy="25" r="2" fill="#e9dcae"></circle>
      <circle cx="85" cy="31" r="1.5" fill="#e9dcae"></circle>${Pf(30,40,1,`#3f4aa3`)}`},{cores:[`#59a8f5`,`#a9d8ff`,`#fff0c9`],astro:w`${Pf(26,30,1.1,`#ffffff`)}${Pf(84,44,.9,`#ffffff`)}${Pf(66,18,.6,`#eaf7ff`)}`}],If=3200,Lf=.35,Rf=w`<defs>${Ff.map(({cores:e},t)=>w`<linearGradient id=${`gt-ceu-${t}`} x2="0" y2="1">
    ${e.map((e,t)=>w`<stop offset=${t/2} stop-color=${e}></stop>`)}</linearGradient>`)}</defs>`,zf=Ff.map(({astro:e},t)=>w`<rect width=${110} height=${130} fill=${`url(#gt-ceu-${t})`}></rect>${e}`),ep=180,tp=(e,t)=>{let n=ep/e.length;return`M0 130${e.map((e,r)=>{let[i,a]=[r*n,t-e];return r%3==1?`L${i} ${a}L${i+n/2} ${a-7}L${i+n} ${a}`:`L${i} ${a}H${i+n}`}).join(``)}V130Z`},np=tp([14,26,18,34,22,12,30,20,38,16,24,28],84),rp=tp([10,22,30,14,26,18,8,28,20],100),ip=(e,t)=>w`${[0,ep].map(n=>w`<path d=${e} transform=${`translate(${n} 0)`} fill=${t}></path>`)}`,ap=[{anda:.1,volta:ep,desenho:ip(np,`#2c1c5c38`)},{anda:.26,volta:ep,desenho:ip(rp,`#2c1c5c52`)}],op=[{telha:`#e8463c`,funda:`#a92a2c`,parede:`#ffdca8`,sombra:`#eebf83`},{telha:`#3f7be0`,funda:`#2653a6`,parede:`#fff0d2`,sombra:`#ecd3a4`},{telha:`#26a56c`,funda:`#157348`,parede:`#ffd0dc`,sombra:`#efafc0`},{telha:`#8f57e3`,funda:`#6234ad`,parede:`#d3ecff`,sombra:`#aacfee`}],sp=(e,t,n)=>w`<g transform=${`translate(${e} ${t})`}><rect x="-4" y="-5" width="8" height="10" rx="1.4" fill="#fff"></rect>
    <rect x="-3" y="-4" width="6" height="8" rx="0.7" fill="#ffc93c"></rect><path d="M0 -4 V4 M-3 0 H3" stroke="#fff" stroke-width="0.9"></path>
    ${n?w`<rect x="-4.4" y="4.6" width="8.8" height="2.4" rx="0.8" fill="#b5642a"></rect><g fill="#ff5d8f">
            <circle cx="-2.6" cy="4" r="1.3"></circle><circle cx="0" cy="3.6" r="1.3"></circle><circle cx="2.6" cy="4" r="1.3"></circle></g>`:``}</g>`,cp=w`<rect x="-4" y="-9" width="8" height="10" fill="#c4523a"></rect>
  <path d="M-4 -5.6 H4 M-4 -2.4 H4 M-1 -5.6 V-2.4 M1.8 -8 V-5.6 M1.8 -2.4 V0" stroke="#f09a7c" stroke-width="0.6"></path>
  <rect x="-5" y="-9" width="10" height="2.4" rx="0.8" fill="#7d2b20"></rect>`,lp=w`<g stroke-linecap="round"><path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke=${Mf} stroke-width="2.6"></path>
  <path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke="#eef1ff" stroke-width="1.3"></path></g>
  <circle cy="-13.2" r="1.5" fill="#ff3d4f"></circle>`,up=e=>w`<path d="M-4.4 -3.4 L-7 -1.6 L-3.4 -1.2 Z" fill="#8ea6e8"></path>
  <ellipse cx="-0.6" cy="-2.6" rx="4" ry="2.5" fill="#fff"></ellipse><circle cx="2.6" cy="-4.7" r="1.8" fill="#fff"></circle>
  <path d="M4.1 -5 L6 -4.4 L4.1 -3.9 Z" fill="#ff9f1c"></path><circle cx="3" cy="-5" r="0.45" fill=${Mf}></circle>
  <path d=${e?`M-2.6 -3.4 L-5 -9 L1.4 -4 Z`:`M-3.6 -3.4 Q-0.6 -5 1.2 -2.4 Q-1.4 -0.6 -3.6 -3.4 Z`} fill="#8ea6e8"></path>
  ${e?``:w`<path d="M-1 -0.4 V0.4 M0.8 -0.4 V0.4" stroke="#ff9f1c" stroke-width="0.7"></path>`}`;function dp(e){let t=op[e.numero%op.length],n=e.fim-e.x,r=Math.max(3,Math.round((n+2)/5)),i=(n+2)/r,a=Math.floor((n-4)/17),o=(n-a*17)/2+8.5;return w`<rect y=${e.y+3} width=${n} height=${130-e.y} fill=${t.parede}></rect>
    <rect y=${e.y+5} width=${n} height="4.5" fill=${t.sombra}></rect>
    ${Array.from({length:a},(t,n)=>[18,36].map((t,r)=>sp(o+n*17,e.y+t,(n+r+e.numero)%3==0)))}
    <rect x="-1" y=${e.y} width=${n+2} height="5" fill=${t.telha}></rect>
    ${Array.from({length:r},(n,r)=>w`<path d=${`M${-1+r*i} ${e.y+4.6} a${i/2} 2.8 0 0 0 ${i} 0 Z`} fill=${r%2==0?t.telha:t.funda}></path>`)}
    <rect x="-1.6" y=${e.y-.6} width=${n+3.2} height="2.2" rx="1.1" fill=${t.funda}></rect>
    ${e.coisas.filter(e=>e.tipo!==`pombo`).map(t=>w`<g transform=${`translate(${t.x-e.x} ${e.y})`}>${t.tipo===`antena`?lp:cp}</g>`)}`}var fp=up(!1),pp=up(!0),mp=(e,t,n)=>w`<path d="M-2.4 0 L-5 -2.2 V2.2 Z" fill=${n}></path><ellipse rx="3.6" ry="2" fill=${e}></ellipse>
    <path d="M-3.2 0.7 Q0 2.6 3.2 0.7 Q0 1.4 -3.2 0.7 Z" fill=${t}></path>
    <circle cx="2" cy="-0.5" r="0.7" fill="#fff"></circle><circle cx="2.15" cy="-0.5" r="0.38" fill=${Mf}></circle>
    <path d="M0.4 -1.3 Q-0.3 0 0.4 1.3" stroke="#ffffffb0" stroke-width="0.45" fill="none"></path>`,hp=mp(`#1f9fe8`,`#c9f0ff`,`#1277bd`),gp=w`<g transform="scale(1.45)">${mp(`#ffd02e`,`#fff6c2`,`#f09a00`)}</g>`,_p=`#ff9a1f`,vp=`#d86a08`,yp=(e,t)=>(t?[[-4.6,-3,-8,-1.6],[-3.4,-3,-6.4,-.4],[3,-3,6.8,-1.8],[2,-3,5.4,-.4]]:[[-4.6,0],[-3.2,Math.PI],[2.8,Math.PI*.6],[1.6,Math.PI*1.6]].map(([t,n])=>{let r=e+n;return[t,-3,t+Math.cos(r)*2.6,-Math.max(0,Math.sin(r))*1.8]})).map(([e,t,n,r])=>`M${e} ${t}L${n?.toFixed(2)} ${r?.toFixed(2)}`).join(``),bp=`M-6 -5.4 Q-10.5 -5.5 -10 -10.5`,xp=w`<path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"
    fill=${_p}></path><path d="M3.3 -12 V-13.8 L4.8 -12.6 Z M9.2 -12 V-13.8 L7.8 -12.6 Z" fill="#ffd1dc"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7" fill=${_p}></ellipse>
  <path d="M5.6 -13 V-11.6 M7 -13 V-11.6" stroke=${vp} stroke-width="0.7" stroke-linecap="round"></path>
  <ellipse cx="7.4" cy="-7.8" rx="2.3" ry="1.6" fill="#fff1dc"></ellipse>
  <circle cx="5.4" cy="-9.8" r="0.8" fill=${Mf}></circle><circle cx="8.8" cy="-9.8" r="0.8" fill=${Mf}></circle>
  <circle cx="5.7" cy="-10.1" r="0.28" fill="#fff"></circle><circle cx="9.1" cy="-10.1" r="0.28" fill="#fff"></circle>
  <path d="M6.9 -8.8 H8.1 L7.5 -8 Z" fill="#e8476f"></path>`,Sp=w`<g fill="#fff" stroke="#fff" stroke-width="1.8" stroke-linejoin="round">
  <path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7"></ellipse><ellipse cx="-1" cy="-5" rx="6" ry="3.2"></ellipse></g>`,Cp=w`<ellipse cx="-1" cy="-5" rx="6" ry="3.2" fill=${_p}></ellipse>
  <path d="M-3.6 -7.8 V-5.4 M-1.4 -8.1 V-5.8 M0.8 -7.9 V-5.6" stroke=${vp} stroke-width="0.9" stroke-linecap="round"></path>`;function wp(e,t){let n=yp(e,t);return w`<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3.4"><path d=${bp}></path><path d=${n}></path></g>
    ${Sp}
    <g fill="none" stroke-linecap="round"><path d=${bp} stroke=${vp} stroke-width="1.9"></path>
    <path d=${n} stroke="#e8820f" stroke-width="1.8"></path></g>${Cp}${xp}`}var Tp=w`<path d="M0 -9 Q2 -14 0 -18" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M-1.4 -16.6 H1.4 L0 -19 Z" fill="#b3201f"></path><ellipse cy="-26.5" rx="7.4" ry="8.6" fill="#f5333f"></ellipse>
  <ellipse cx="-2.8" cy="-29.4" rx="1.7" ry="2.7" fill="#fff" opacity="0.7" transform="rotate(20 -2.8 -29.4)"></ellipse>`,Ep=`M0 2.6 C-4.4 -0.4 -3 -3.4 -1.1 -3.1 C-0.4 -3 0 -2.4 0 -2 C0 -2.4 0.4 -3 1.1 -3.1 C3 -3.4 4.4 -0.4 0 2.6 Z`,Dp=`M0 -4 L0.9 -0.9 L4 0 L0.9 0.9 L0 4 L-0.9 0.9 L-4 0 L-0.9 -0.9 Z`,Op=(e,t,n)=>w`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>w`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,kp=Op(`#9a6240`,`#c98f66`,`#ff8f9c`),Ap=w`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,jp=w`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,Mp={toupeira:kp,dourada:Op(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:Ap},Np=`#231a33`,P=(e,t,n,r,i=0)=>w`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,Pp=(e,t,n,r)=>w`${[e-n,e+n].map(e=>w`<circle cx=${e} cy=${t} r=${r} fill=${Np}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,Fp=(e,t,n,r,i)=>w`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,F=(e,t,n,r,i,a)=>w`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${Fp(e+n/2,t+n/2,n*.7,i,a)}`,Ip=w`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,Lp=(e,t,n,r=0)=>w`<g fill="#ffd83d" stroke="#ffd83d">${P(e,t,n,Ip,r)}</g>`,Rp=w`${[0,60,120,180,240,300].map(e=>w`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,zp=w`<rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${Np}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>`,em=w`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${F(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${F(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${F(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${F(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${F(48,39,20,`#ff6f61`,`#fff`,`9`)}${F(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${F(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${F(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${F(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  ${P(94,62,1,zp,26)}`,tm=w`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${P(97,16,.22,Ip,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${P(97,16,.1,Ip,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${Pp(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,nm=(e,t,n,r,i=0)=>P(t,n,r/50,Nc[e]?.forma??w``,i),rm=w`${nm(5,24,70,15,10)}${nm(4,93,63,22,12)}${nm(9,57,55,33,-10)}
  ${nm(2,94,27,12,20)}${nm(1,25,41,9)}${nm(0,76,84,8)}`,im=w`<g transform="rotate(-7 60 50)">
    ${F(6,16,25,`#fff`,`#3d2c00`,`S`)}${F(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${F(62,16,25,`#fff`,`#3d2c00`,`L`)}${F(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${F(6,44,25,`#fff`,`#b98b00`,`R`)}${F(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${F(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${Fp(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,am=(e,t,n,r)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?w`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:w`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,om=w`${am(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${am(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${am(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,sm=w`${P(20,78,.7,es)}${P(95,25,.75,zo(!0),6)}
  ${P(87,64,1.45,zo(!1))}${P(45,58,1.75,ts,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,cm=(e,t,n,r,i=0)=>P(t,n,r,ss[e]?.forma??w``,i),lm=w`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${cm(4,34,56,.4,-8)}${cm(5,86,57,.4,8)}${cm(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>w`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,um=(e,t,n,r)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,dm=w`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,fm=w`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>w`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,pm=w`${um(28,56,-10,dm)}${um(92,56,10,fm)}
  ${um(60,44,0,P(0,0,.38,Rp))}`,mm=w`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${Pp(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${Np} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,hm=w`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${Pp(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${Np}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${Np} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,gm=w`<path d="M-26 -8 L-25 -33 L-9 -24 H9 L25 -33 L26 -8 Z" fill="#7a5aa8"></path>
  <ellipse cy="1" rx="28" ry="27" fill="#9b7bd0"></ellipse>
  <path d="M-14 12 Q0 34 14 12 Q0 5 -14 12 Z" fill="#e9defb"></path>
  <circle cx="-11.5" cy="-6" r="12" fill="#fff"></circle><circle cx="11.5" cy="-6" r="12" fill="#fff"></circle>
  <circle cx="-11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>
  <circle cx="11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>${Pp(0,-6,10,5.4)}
  <path d="M-4.5 1 H4.5 L0 10 Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="2" stroke-linejoin="round"></path>`,_m=w`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${Np} stroke-width="3.5" stroke-linecap="round"></path>`,vm=w`${P(90,62,.95,hm,7)}${P(40,58,1.12,mm,-5)}
  ${P(93,19,.62,_m,16)}`,ym=(e,t,n,r,i=`#fff`)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,bm=(e,t,n)=>w`${Fp(-13,-20,14,t,n)}<g fill=${t}>${P(-13,-5,.28,pd[e]?.forma??w``)}</g>`,xm=w`${ym(34,56,-20,bm(3,Np,`J`))}
  ${ym(54,49,-5,bm(0,`#e02f3a`,`Q`))}
  ${ym(80,53,13,w`${Fp(-12,-20,15,Np,`A`)}
      <g fill=${Np}>${P(-15,-15,.34,pd[1].forma)}</g>`)}`,Sm=(e,t,n,r,i,a)=>w`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,Cm=w`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,wm=w`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${Sm(38,36,.8,`#3b3350`,`#1d172c`,w``)}${Sm(79,60,1.05,`#fffaf0`,`#d9bf8f`,Cm)}`,Tm=w`${ym(30,54,-14,w`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${P(0,0,.24,Ip)}</g>`,`#7447d6`)}${ym(90,54,14,P(0,0,.42,Rp))}${ym(60,47,0,P(0,0,.42,Rp))}
  ${Lp(60,8,.1)}${Lp(106,12,.08,20)}${Lp(14,14,.08,-14)}`,Em=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,Dm=w`<g fill="none" stroke-linecap="round">
    <path d=${Em} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${Em} stroke="#22a355" stroke-width="18"></path>
    <path d=${Em} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${Np}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${Np}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,Om=w`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${P(60,45,1.02,kp)}${P(60,80,1.05,jp)}`,km=w`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:w`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,Am=w`${P(97,26,.34,Tc,20)}
  ${Lp(18,22,.13,-14)}${Lp(108,60,.09,12)}
  ${P(54,37,.66,wc(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`,jm=(e,t,n)=>P(t,n,.26,Tl[e]??w``),Mm=w`<rect x="8" y="8" width="84" height="84" rx="8" fill="#7a3115"></rect>
  <rect x="64" y="12" width="25" height="51" rx="4" fill="#ffe9d6"></rect>
  ${jm(0,24,24)}${jm(1,50,24)}${jm(3,24,50)}${jm(4,50,50)}
  ${jm(2,24,76)}${jm(0,50,76)}${jm(1,76,76)}
  <g transform="translate(97 37) rotate(14)">
    <rect x="-14" y="-24" width="30" height="55" rx="6" fill="#000" opacity="0.22"></rect>
    ${P(0,-13.5,.28,Tl[5]??w``)}${P(0,13.5,.28,Tl[5]??w``)}
  </g>`,Nm=w`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.75">
    <path d="M6 58 q5 -5 10 0 t10 0"></path><path d="M84 88 q5 -5 10 0 t10 0"></path>
    <path d="M52 12 q5 -5 10 0 t10 0"></path>
  </g>
  ${P(31,24,.72,wa(1,2),-14)}${P(98,34,.62,wa(3,3),-78)}
  ${P(22,84,.95,Ta)}${P(58,60,1.18,Ca,-14)}`,Pm=(e,t,n,r,i)=>w`<g transform=${`translate(${e} ${t}) rotate(${n}) scale(0.78)`}>
    <rect x="-46" y="-24" width="102" height="48" rx="9" fill="#1b2a86" opacity="0.55"></rect>${os([r,i])}
  </g>`,Fm=w`${Pm(28,54,78,5,3)}${Pm(92,54,102,4,2)}${Pm(60,48,90,6,6)}`,Im=(e,t,n,r=.21)=>P(t,n,r,Da[e]??w``),Lm=w`${Im(0,18,14)}${Im(1,39,14)}${Im(1,81,14)}${Im(3,102,14)}
  ${Im(2,28.5,32)}${Im(4,91.5,32)}${Im(0,13,48,.12)}${Im(3,107,52,.12)}
  <path d="M60 31 V8" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 8"></path>
  ${P(60,68,.72,Oa)}${Im(1,60,42,.2)}`,Rm=w`<g transform="rotate(-5 60 50)">
    ${F(5,19,26,`#6470ad`,`#fff`,`P`)}${F(33,19,26,`#ffc62b`,`#3d2c00`,`A`)}
    ${F(61,19,26,`#1b8044`,`#fff`,`T`)}${F(89,19,26,`#1b8044`,`#fff`,`O`)}
    ${F(5,48,26,`#1b8044`,`#fff`,`G`)}${F(33,48,26,`#1b8044`,`#fff`,`A`)}
    ${F(61,48,26,`#1b8044`,`#fff`,`T`)}${F(89,48,26,`#1b8044`,`#fff`,`O`)}
  </g>
  ${Lp(100,14,.18,14)}${Lp(16,88,.12,-10)}`,zm=(e,t,n)=>w`<ellipse cx=${e} cy=${t} rx="16" ry="9.5" fill="#6b3410"></ellipse>
    ${n.map((n,r)=>{let[i,a]=[[-6,-1],[6,-2],[0,3],[-1,-5]][r%4];return P(e+i,t+a,1.05,kl(n))})}`,eh=w`${P(60,36,.86,Dl)}
  <g transform="rotate(-4 60 76)">
    <rect x="4" y="56" width="112" height="42" rx="19" fill="#7a3f14"></rect>
    <rect x="4" y="52" width="112" height="42" rx="19" fill="#d98a42"></rect>
    ${zm(25,64,[0,1])}${zm(60,64,[2,3,4])}${zm(95,64,[5])}
    ${zm(25,83,[3,5,0,1])}${zm(60,83,[1])}${zm(95,83,[4,2,3])}
  </g>`,th=w`<path d="M2 72 Q30 50 62 56 T118 60 V84 Q60 104 2 86 Z" fill="#2a8a47"></path>
  <path d="M2 66 Q30 44 62 50 T118 54 V78 Q60 98 2 80 Z" fill="#8be05f"></path>
  <path d="M30 62 Q56 56 82 60 M22 76 Q56 68 96 74" stroke="#74cb4a" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <ellipse cx="82" cy="66" rx="13" ry="5.5" fill="#fff" opacity="0.7"></ellipse><ellipse cx="82" cy="66" rx="10.5" ry="4.2" fill="#1d1430"></ellipse>
  <path d="M82 66 V10" stroke="#fff" stroke-width="4" stroke-linecap="round"></path>
  <path d="M84 10 Q96 4 104 12 T118 14 L116 33 Q108 36 101 30 T84 32 Z" fill="#f5333f"></path>
  <path d="M41 74 L60 71" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0.1 7"></path>
  <ellipse cx="29" cy="84" rx="12" ry="4" fill="#1d5a30" opacity="0.5"></ellipse>
  <circle cx="28" cy="73" r="11.5" fill="#fff"></circle><g fill="#c5d0ea"><circle cx="31" cy="75" r="1.5"></circle><circle cx="26" cy="79" r="1.5"></circle>
  <circle cx="34" cy="70" r="1.5"></circle><circle cx="29" cy="69" r="1.5"></circle><circle cx="33" cy="80" r="1.5"></circle></g>
  ${P(14,48,2.1,cd)}`,nh=w`<circle cx="94" cy="24" r="14" fill="#fff3b0"></circle>
  <path d="M2 100 V52 H12 V40 L22 32 L32 40 V58 H46 V46 H60 V62 H78 V50 L88 42 L98 50 V60 H120 V100 H2 Z" fill="#7a3a8a" opacity="0.45"></path>
  <svg x="2" y="70" width="54" height="30" viewBox="0 90 54 30">${dp({numero:0,x:0,fim:50,y:93,coisas:[]})}</svg>
  <svg x="70" y="62" width="50" height="38" viewBox="-2 82 50 38">${dp({numero:1,x:0,fim:60,y:85,coisas:[]})}</svg>
  ${P(54,56,2.5,wp(0,!0),-12)}${P(92,47,1.7,hp,-14)}${P(18,50,1.4,hp,12)}`,rh=(e,t,n,r,i=``)=>P(e,t,n,w`${Cd}<g transform=${i===``?`translate(0 5) scale(1.25)`:`translate(10 -6)`}>${Sd(r)}</g>
      ${i===``?``:w`<circle r="10" fill="#fff"></circle>${Fp(0,0,16,Np,i)}`}`),ih={sudoku:em,minas:tm,frutas:rm,cacapalavras:im,tintas:om,caixas:sm,feira:lm,kobijong:pm,bicharada:vm,paciencia:xm,damas:wm,memoria:Tm,cobrinha:Dm,toupeiras:Om,blocos:km,fliperama:Am,ladrilhos:Mm,barquinhos:Nm,domino:Fm,bolhas:Lm,palpite:Rm,mancala:eh,minigolfe:th,telhado:nh,pontes:w`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.7">
    <path d="M8 16 q5 -5 10 0 t10 0"></path><path d="M50 95 q5 -5 10 0 t10 0"></path><path d="M44 50 q4 -4 8 0 t8 0"></path>
  </g>
  <g transform="translate(26 66)">${Td(2,66)}</g>
  <g transform="translate(92 26) rotate(90)">${Td(1,42)}</g>
  <g transform="translate(26 32) rotate(90)">${Td(1,36)}</g>
  ${rh(26,30,1.05,1)}${rh(92,28,1.05,0)}${rh(26,70,1.15,3,`3`)}${rh(92,70,1.15,2,`3`)}`,jardim:w`<g transform="rotate(-5 60 52)">
    <rect x="17" y="10" width="86" height="86" rx="13" fill="#6b3a12"></rect>
    <rect x="17" y="6" width="86" height="86" rx="13" fill="#9a5a24"></rect>
    <rect x="21" y="10" width="78" height="78" rx="9" fill="#7fd055"></rect>
    <path d="M60 10 H90 A9 9 0 0 1 99 19 V49 H60 Z M21 49 H60 V88 H30 A9 9 0 0 1 21 79 Z" fill="#8fdc62"></path>
    <g data-molhada class="jd__casa">${P(40.5,68.5,.97,ml(3))}${P(40.5,29.5,.97,ml(4))}
      ${P(79.5,68.5,.97,ml(9))}${P(79.5,29.5,.97,ml(4))}</g>
    ${P(40.5,68.5,1,hl)}${P(40.5,29.5,1.12,Sl(1))}${P(79.5,29.5,1.12,Sl(4))}
  </g>
  ${P(104,84,.42,_m,-14)}`,quatro:w`<g transform="rotate(-5 58 58)">
    <rect x="14" y="22" width="84" height="74" rx="11" fill="#1748a8"></rect>
    <rect x="14" y="18" width="84" height="74" rx="11" fill="#3f83f5"></rect>
    ${[31,56,81].flatMap((e,t)=>[32,55,78].map((n,r)=>{let i=t+r===2?kd:r>2-t?Ad:null;return i===null?w`<circle cx=${e} cy=${n} r="10" fill="#cdf0ff"></circle>`:P(e,n,.64,i)}))}
  </g>
  ${P(101,21,.95,kd,14)}`,bolo:w`<g transform="translate(6 1) scale(0.9)">${P(58,86,1.25,go)}
  ${[{numero:1,meio:0,de:-23,ate:23},{numero:4,meio:1,de:-18,ate:19},{numero:3,meio:0,de:-14,ate:15}].map((e,t)=>P(58+e.meio,86-(t+1)*15.4,1.4,ho(e)))}
  <g transform="rotate(-6 66 27)">${P(66,29,1.05,w`${ho({numero:5,meio:0,de:-11,ate:11})}${yo(22,1,30)}`)}</g></g>`},ah=e=>C`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${ih[e]}
  </svg>`,oh=C`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${Ip}</g>
</svg>`,sh=(e,t)=>w`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,ch=C`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${Lp(24,26,.2,-14)}${Lp(74,14,.11,10)}
  ${P(113,30,.5,_m,18)}
  ${nm(9,34,78,26,-12)}
  ${P(117,88,.92,mm,8)}
  ${w`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${sh(59,49)}${sh(89,49)}${sh(74,64)}${sh(59,79)}${sh(89,79)}
  </g>`}
  ${nm(4,59,106,12,10)}
</svg>`;function lh(e){return e instanceof DOMException&&e.name===`AbortError`}async function uh(e,t){if(typeof navigator.share==`function`)try{return await navigator.share(t===void 0?{text:e}:{title:t,text:e}),`compartilhado`}catch(e){if(lh(e))return`cancelado`}try{return await navigator.clipboard.writeText(e),`copiado`}catch{return`falhou`}}var dh=`https://jogos.luizcmarin.com.br/`;async function fh(e){let t=await uh(e,E.app.nome);t===`copiado`?pa(E.compartilhar.copiado):t===`falhou`&&pa(E.compartilhar.falhou,`warning`)}var ph=(e,t)=>void fh(`${E.compartilhar.jogo(t)} ${dh}#/${e}`),mh=({jogo:e,texto:t})=>void fh(`${E.compartilhar.resultado(t)} ${dh}#/${e}`),hh={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function gh(e,t,n,r){let[i,a]=hh[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var _h={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},vh=e=>_h[e.toLowerCase()]??null,yh=24;async function bh(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var xh=800,Sh=1e3/60,Ch={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,wh))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,wh),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/xh*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/Sh,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function wh(){Ch.medir()}function Th(e={}){if(document.documentElement.classList.contains(`kk-a11y-movimento`)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:function(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return Ch.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var Eh=600,Dh=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function I(){Th()}var Oh=e=>{Th({origem:e,quantidade:14,duracao:120,velocidade:.6})};function kh(...e){for(let t of e)t!==null&&(Oh(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),Eh))}function Ah(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),Eh)}}var jh=class extends Tr{constructor(e){if(super(e),this.it=T,e.type!==Cr.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===T||e==null)return this._t=void 0,this.it=e;if(e===ar)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};jh.directiveName=`unsafeHTML`,jh.resultType=1;var Mh=wr(jh),Nh=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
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
`}),Ph={anotar:`pencil`,apagar:`eraser`,apagarLetra:`backspace`,atalho:`device-mobile`,bandeira:`flag`,desfazer:`arrow-back-up`,dica:`bulb`,enviar:`send`,embaralhar:`arrows-shuffle`,instalar:`download`,passar:`player-skip-forward`,pausar:`player-pause`,compartilhar:`share`,continuar:`player-play`,recomecar:`refresh`,sacudir:`arrows-horizontal`,subir:`stack-push`,trocar:`switch-horizontal`,voltar:`chevron-left`};function Fh(e){let t=Ph[e],n=Object.entries(Nh).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?T:C`<span class="jg__icone" aria-hidden="true">${Mh(n)}</span>`}var Ih=(e,t)=>C`<a class="jg__voltar" href=${e}>${Fh(`voltar`)}${t}</a>`;function L(e,t,n=T,r=T){return C`<header class="jg__topo">
    ${Ih(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function R(e){return C`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${Ih(`#/home`,`Jogos`)}
      <button
        type="button"
        class="jg__voltar jg__partilhar"
        data-acao="compartilhar"
        @click=${()=>ph(e.jogo,e.nome)}
      >
        ${Fh(`compartilhar`)}${E.compartilhar.rotulo}
      </button>
      ${ah(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?C`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${Fh(`continuar`)}${e.continuar.texto}</a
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
  </main>`}var Lh=(e,t,n,r)=>C`<label
    ><input
      type="checkbox"
      name=${e}
      .checked=${n}
      @change=${e=>r(e.target.checked)}
    />
    ${t}</label
  >`;function z(e,t,n,r={}){return C`<button
    type="button"
    class="jg__botao"
    data-acao=${e}
    ?disabled=${r.desligado??!1}
    aria-pressed=${r.ligado??T}
    @click=${n}
  >
    ${Fh(r.icone??e)}${t}
  </button>`}function B(e,t,n,r,i=null,a=T){return C`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
    ${i===null?T:z(`compartilhar`,E.compartilhar.rotulo,()=>mh(i))}
    ${a}
  </section>`}var Rh=`jogos_barquinhos_partida`,zh=`jogos_barquinhos_tempos`,eg=()=>O(Rh),tg=e=>k(Rh,e),ng=4,rg={facil:{barcos:8,minimo:5,maximo:8},medio:{barcos:10,minimo:10,maximo:14},dificil:{barcos:13,minimo:16,maximo:40}},ig=e=>e.onde[0]===ng,ag=(e,t)=>e.deitado?e.trilho*6+t:t*6+e.trilho;function og(e,t,n){n.fill(0);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<i.tamanho;e+=1)n[ag(i,t[r]+e)]=1}}function sg(e,t){let n=new Uint8Array(36);return og(e.barcos,e.onde,n),function(e,t,n){let r=t,i=t;for(;r>0&&n[ag(e,r-1)]===0;)--r;for(;i+e.tamanho<6&&n[ag(e,i+e.tamanho)]===0;)i+=1;return[r,i]}(e.barcos[t],e.onde[t],n)}var cg=e=>{let t=0;for(let n=0;n<e.length;n+=1)t=t*5+e[n];return t};function lg(e,t){let n=e;for(let e=t.length-1;e>=0;--e)t[e]=n%5,n=Math.floor(n/5)}function ug(e,t=1/0){let n=function(e){let t=new Uint8Array(e.length),n=new Uint8Array(36),r=e.map((t,n)=>5**(e.length-1-n)),i=e.map(e=>e.deitado?1:6),a=e.map(e=>ag(e,0));return(o,s)=>{lg(o,t),og(e,t,n);for(let c=0;c<e.length;c+=1){let l=i[c],u=r[c],d=t[c],{tamanho:f}=e[c],p=a[c]+d*l;for(let e=1;e<=d&&n[p-e*l]===0;e+=1)s(o-e*u);let m=p+(f-1)*l;for(let e=1;d+f+e<=6&&n[m+e*l]===0;e+=1)s(o+e*u)}}}(e.barcos),r=cg(e.onde),i=new Set([r]),a=[r],o=e=>{i.has(e)||(i.add(e),a.push(e))};for(let e=0;e<a.length;e+=1){if(a.length>t)return null;n(a[e],o)}let s=5**(e.barcos.length-1),c=a.filter(e=>Math.floor(e/s)===ng),l=new Map(c.map(e=>[e,0])),u=0,d=e=>{l.has(e)||(l.set(e,u),c.push(e))};for(let e=0;e<c.length;e+=1){let t=c[e];u=l.get(t)+1,n(t,d)}return l}function dg(e,t){let n=[{deitado:!0,tamanho:2,trilho:2}],r=[M(2,t)],i=new Uint8Array(36);for(let a=0;a<200&&n.length<e;a+=1){og(n,r,i);let e=t()<.45,a=t()<.35?3:2,o=M(6,t);if(e&&o===2)continue;let s={deitado:e,tamanho:a,trilho:o},c=M(6-a+1,t);Array.from({length:a},(e,t)=>ag(s,c+t)).every(e=>i[e]===0)&&(n.push(s),r.push(c))}return n.length===e?{barcos:n,onde:r}:null}var fg=12e3;function pg(e,[t,n]){if(ig(e)||e.barcos[t]===void 0||e.onde[t]===n)return!1;let[r,i]=sg(e,t);return n<r||n>i?!1:(e.onde[t]=n,e.feitas.push([t,n]),!0)}function mg(e){e.onde=[...e.inicio],e.feitas=[]}function hg(e){let t=e.feitas.slice(0,-1);mg(e);for(let n of t)pg(e,n)}var gg={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},_g=40,vg=6*_g,yg=vg+28,bg=.15,xg=null,Sg=null,Cg=null,wg=``,Tg=!1;function Eg(){Cg=Sg=xg=null,wg=``,Tg=!1}var Dg=()=>document.querySelector(`.bq__barco[data-barco="0"]`);function Og(e,t){for(let e of Dg()?.getAnimations()??[])e.cancel();tg(function(e,t){let{barcos:n,minimo:r,maximo:i}=rg[e];for(;;){let a=dg(n,t),o=a===null?null:ug(a,fg);if(a===null||o===null)continue;let s=0;for(let e of o.values())e<=i&&(s=Math.max(s,e));if(s<r)continue;let c=[...o].flatMap(([e,t])=>t===s?[e]:[]),l=new Uint8Array(n);lg(c[M(c.length,t)],l);let u=[...l];return{nivel:e,barcos:[...a.barcos],inicio:u,onde:[...u],feitas:[],minimo:s,segundos:0,dicas:0}}}(e,Math.random)),Eg(),b(`barquinhos/jogar`),t()}function kg(e,t){let n=(t+e.tamanho/2)*_g,r=(e.trilho+.5)*_g;return e.deitado?`translate(${n}px, ${r}px)`:`translate(${r}px, ${n}px) rotate(-90deg)`}function Ag(e,t,n){let r=pg(e,t);return n(),r?(Sg=null,wg=``,ig(e)&&(e.dicas===0&&(Tg=Fc(zh,e.nivel,e.segundos)),function(e){if(Dh())return;let t=e.barcos[0];requestAnimationFrame(()=>{Dg()?.animate([{transform:kg(t,e.onde[0])},{transform:kg(t,6.5)}],{duration:700,easing:`ease-in`,fill:`forwards`})})}(e),I()),tg(e),!0):!1}function jg(e,t,n){t(e),Sg=null,wg=``,tg(e),n()}function Mg(e,t){let n=t.currentTarget.getBoundingClientRect(),r=yg/n.width/_g;return(e.deitado?t.clientX-n.left:t.clientY-n.top)*r}var Ng=[[30,26],[142,14],[205,62],[66,98],[168,118],[22,172],[112,186],[212,206],[60,226]].map(([e,t])=>w`<path class="bq__onda" d=${`M${e} ${t} q5 -5 10 0 t10 0 t10 0`}></path>`),Pg=w`<rect class="bq__deque" x=${-14} y=${-14} width=${yg} height=${yg} rx="16"></rect>
  ${Array.from({length:11},(e,t)=>{let n=-14+(t+1)*(yg/12);return w`<path class="bq__tabua" d=${`M${n} -14 V${yg} M-14 ${n} H${yg}`}></path>`})}
  <rect class="bq__agua" x="-2" y="-2" width=${vg+4} height=${vg+4} rx="8"></rect>
  <rect class="bq__agua" x=${vg-2} y=${2*_g+1} width=${18} height=${38}></rect>
  ${Ng}
  <path class="bq__rumo" d=${`M${vg-26} ${2.5*_g} h22 m-9 -9 l9 9 l-9 9`}></path>
  <g transform=${`translate(${vg+6} ${2*_g-2})`}>${Ta}</g>
  <g transform=${`translate(${vg+6} ${3*_g+2})`}>${Ta}</g>`,Fg={id:`barquinhos`,nome:`Barquinhos`,frase:`A marina lotou: abra caminho para o barco amarelo sair.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?eg():null;return n===null?function(e){let t=eg(),n=j(zh);return R({jogo:`barquinhos`,classe:`bq`,nome:`Barquinhos`,regra:`A marina lotou, e o barco amarelo quer sair para o mar. Arraste os outros para abrir caminho: cada um só anda para a frente e para trás. Toda marina tem saída.`,continuar:t!==null&&!ig(t)&&t.feitas.length>0?{href:`#/barquinhos/jogar`,texto:`Continuar: ${gg[t.nivel]}`}:null,escolhas:Object.keys(rg).map(t=>{let r=n[t];return{id:t,nome:gg[t],detalhe:r===void 0?`${rg[t].barcos} barcos`:A(r),escolher:()=>Og(t,e)}})})}(t):function(e,t){let n=N(e.feitas.length,`jogada`,`jogadas`),r=ig(e);return C`<main class="jg bq" data-jogo="barquinhos">
    ${L(`#/barquinhos`,`Menu`,n,A(e.segundos))}
    <svg
      class="bq__marina jg__toque"
      viewBox="${-14} ${-14} ${yg} ${yg}"
      role="group"
      aria-label="A marina, de 6 filas por 6 colunas. A saída fica à direita da fila 3."
      @pointerdown=${t=>function(e,t){let n=t.target.closest(`[data-barco]`);if(n===null||ig(e)||t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let r=Number(n.dataset.barco),[i,a]=sg(e,r),o=e.onde[r];xg={i:r,origem:Mg(e.barcos[r],t)-o,de:i,ate:a,onde:o,andou:!1}}(e,t)}
      @pointermove=${n=>function(e,t,n){if(xg===null||!t.isPrimary)return;let r=Mg(e.barcos[xg.i],t)-xg.origem;Math.abs(r-e.onde[xg.i])>bg&&(xg.andou=!0),xg.onde=Math.min(Math.max(r,xg.de),xg.ate),n()}(e,n,t)}
      @pointerup=${()=>function(e,t){let n=xg;if(xg=null,n===null)return;let r=n.de===n.ate;!n.andou&&Sg?.[0]===n.i?Ag(e,Sg,t):(r?wg=`Este barco está preso: abra espaço para ele.`:n.andou||(wg=`Arraste o barco para a frente ou para trás.`),Ag(e,[n.i,Math.round(n.onde)],t))}(e,t)}
      @pointercancel=${()=>{xg=null,t()}}
    >
      ${Pg}
      ${Sg===null?T:w`<g class="bq__sombra" style=${`transform:${kg(e.barcos[Sg[0]],Sg[1])}`}
              >${wa(Sg[0],e.barcos[Sg[0]].tamanho)}</g>`}
      ${e.barcos.map((t,n)=>{let i=e.onde[n],a=xg?.i===n;return w`<g class="bq__barco" role="button" tabindex=${r?-1:0} aria-label=${function(e,t,n){let[r,i]=e.deitado?[`fila`,`colunas`]:[`coluna`,`filas`];return`Barco ${t===0?va.nome:_a[(t-1)%_a.length].nome}, na ${r} ${e.trilho+1}, ${i} ${n+1} a ${n+e.tamanho}`}(t,n,i)}
          data-barco=${n} data-onde=${i} ?data-dica=${Sg?.[0]===n} ?data-dedo=${a}
          style=${`transform:${kg(t,a&&xg!==null?xg.onde:i)}`}>
          <rect class="bq__foco" x=${-t.tamanho*20+1} y="-19" width=${t.tamanho*40-2} height="38" rx="9"></rect>
          ${wa(n,t.tamanho)}</g>`})}
    </svg>
    ${r?B(`Para o mar!`,`Em ${A(e.segundos)}${Tg?`, o seu melhor tempo`:``}. Foram ${n}, e ${e.feitas.length<=e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>Og(e.nivel,t),{jogo:`barquinhos`,texto:`Tirei o barco amarelo da marina no ${gg[e.nivel]}, com ${n}, em ${A(e.segundos)}.`}):C`<p class="jg__aviso jg__largura" role="status">${wg}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>jg(e,hg,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){Cg??=ug(e),Sg=Cg===null?null:function(e,t){let n=t.get(cg(e.onde));if(n===void 0||n===0)return null;for(let r=0;r<e.barcos.length;r+=1){let[i,a]=sg(e,r);for(let o=i;o<=a;o+=1){let i=e.onde.with(r,o);if(t.get(cg(i))===n-1)return[r,o]}}return null}(e,Cg),wg=`Toque no barco que pisca, e ele vai para onde está a sombra.`,e.dicas+=1,tg(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>jg(e,mg,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}(n,t)},esquecer:Eg,bater:()=>{let e=eg();return e===null||ig(e)||xg!==null?!1:(e.segundos+=1,tg(e),!0)},tecla:(e,t)=>{let n=eg(),r=document.activeElement?.closest(`[data-barco]`),i=vh(e);if(n===null||!r||i===null)return!1;let a=Number(r.dataset.barco),o=i===`direita`||i===`esquerda`;if(n.barcos[a]?.deitado!==o)return!0;let s=i===`direita`||i===`baixo`?1:-1;return Ag(n,[a,n.onde[a]+s],t),!0}},Ig=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),Lg=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],Rg=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],zg=Lg.map(([e,t],n)=>({nome:t,cor:Rg[n%Rg.length]??Rg[0],svg:Object.entries(Ig).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),e_=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:zg.find(t=>t.nome===e)?.svg??``})),t_=`jogos_bicharada_partida`,n_=`jogos_bicharada_opcoes`,r_=`jogos_bicharada_recordes`,i_={jogadores:1,mostrarLugares:!1},a_=()=>O(t_),o_=e=>k(t_,e),s_=()=>({...i_,...O(n_)}),c_=e=>k(n_,e),l_=()=>O(r_)??{},u_={facil:6,medio:8,dificil:10};function d_(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var f_=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function p_(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of f_[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var m_=e=>e*(e+1)/2,h_=e=>e.monte.length===0;function g_(e){let t=e.monte[0];return t===void 0?null:d_(t,e.giro)}function __(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(p_(e.mesa,t,d_(n,i))>0)return i}return null}var v_=e=>e.mesa.some((t,n)=>__(e,n)!==null);function y_(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function b_(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}var x_=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],S_=e=>x_.find(([t])=>t===e)?.[1]??e,C_=e=>`Jogador ${e+1}`,w_=e=>N(e,`ponto`,`pontos`),T_=null,E_=!1;function D_(){T_=null,E_=!1}function O_(e,t,n){o_(function(e,t,n){let r=u_[e],i=b_(r,n),a=Array.from({length:24},()=>b_(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}(e,t,Math.random)),D_(),b(`bicharada/jogar`),n()}function k_(e,t,n){h_(e)||(T_=null,t(),h_(e)&&I(),h_(e)&&e.pontos.length===1&&e.ajudas===0&&(E_=function(e,t){let n=l_();return(n[e]??0)>=t?!1:(k(r_,{...n,[e]:t}),!0)}(e.nivel,e.pontos[0]??0)),o_(e),n())}var A_=[`em cima`,`à direita`,`embaixo`,`à esquerda`],j_=e=>e.map((e,t)=>`${e_[e]?.nome??``} ${A_[t]??``}`).join(`, `);function M_(e){let t=e.map(e=>e_[e]?.cor??``);return C`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>C`<i>${Mh(e_[e]?.svg??``)}</i>`)}</span
  >`}function N_(e){if(e.pontos.length===1)return`Você fez ${w_(e.pontos[0]??0)}${E_?`, o seu recorde`:``}.`;let t=function(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}(e),n=t.map(C_).join(` e `),r=w_(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}var P_=500;function F_(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>P_?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var I_=`jogos_blocos_recordes`,L_=1.8,R_=3.2,z_=12.5,e1=5.5,t1=8,n1=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],r1=e=>e.larga>0?30:19,i1=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),a1=e=>n1[e%n1.length].flatMap(e=>Array.from({length:t1},(t,n)=>Number(e[n])||0)),o1=e=>({x:e,y:126.2,vx:0,vy:0});function s1(e){e.bolas=[o1(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}var c1=e=>e.vidas<=0;function l1(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function u1(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=i1(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(L_,t.x)),t.y=Math.max(L_,t.y);let s=r1(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=i1(e)*Math.sin(n),t.vy=-i1(e)*Math.cos(n),t.y=126.2}(function(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%t1*z_,a=14+Math.floor(r/t1)*e1,o=t.x-Math.min(i+z_,Math.max(i,t.x)),s=t.y-Math.min(a+e1,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+z_/2,y:a})}return}}})(e,t,r)}var d1={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},f1=null,p1=null;function m1(){p1?.parar(),f1=p1=null}function h1(e){p1?.parar(),f1={jogo:function(){let e={fase:0,blocos:a1(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return s1(e),e}(),parada:!1,recorde:!1},p1=F_(t=>{let n=f1;if(n===null||n.parada||n.jogo.pronta||c1(n.jogo))return;let{fase:r}=n.jogo;(function(e,t,n){for(let r=t;r>0&&!e.pronta&&!c1(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)u1(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-L_<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=r1(e)/2+3;return r&&l1(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=a1(e.fase),s1(e)):e.bolas.length===0&&(--e.vidas,s1(e))}})(n.jogo,t,Math.random),c1(n.jogo)&&(n.recorde=Ic(I_,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&I(),e()},()=>{f1!==null&&(f1.parada=!0),e()}),e()}function g1(e,t){f1===null||f1.parada||(function(e,t){let n=r1(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}(f1.jogo,e),t())}function _1(e){f1!==null&&(f1.parada=!1,function(e,t){let n=e.bolas[0];if(!e.pronta||!n||c1(e))return;let r=(t()-.5)*.9;n.vx=i1(e)*Math.sin(r),n.vy=-i1(e)*Math.cos(r),e.pronta=!1}(f1.jogo,Math.random),e())}function v1(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var y1=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`],b1={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){f1===null&&h1(e);let t=f1,n=t.jogo,r=r1(n)/2;return C`<main class="jg qb" data-jogo="blocos">
    ${L(`#/blocos`,`Menu`,`${n.pontos} pontos`,N(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>g1(v1(t),e)}
      @pointermove=${t=>g1(v1(t),e)}
      @pointerup=${()=>_1(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:w`<rect class="qb__bloco" data-toques=${e}
              fill=${y1[Math.floor(t/8)%y1.length]}
              x=${t%8*z_+.5}
              y=${14+Math.floor(t/8)*e1+.5}
              width=${z_-1} height=${e1-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>w`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${d1[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${R_}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>w`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${L_}></circle>`)}
    </svg>
    ${c1(n)?B(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>h1(e),{jogo:`blocos`,texto:`Fiz ${n.pontos} pontos no Quebra-blocos e cheguei à fase ${n.fase+1}.`}):C`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}(t):function(e){let t=j(I_).jogo;return R({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{m1(),b(`blocos/jogar`),e()}}]})}(t),esquecer:m1,tecla:(e,t)=>{if(e===` `)_1(t);else if(e===`ArrowLeft`&&f1)g1(f1.jogo.raquete-7,t);else if(e===`ArrowRight`&&f1)g1(f1.jogo.raquete+7,t);else return!1;return!0}},x1={},S1=wr(class extends Tr{constructor(){super(...arguments),this.ot=x1}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return ar}else if(this.ot===t)return ar;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),C1=`jogos_bolhas_partida`,w1=`jogos_bolhas_sopros`,T1=()=>O(C1),E1=e=>k(C1,e),D1={facil:{cores:4,filas:6,folga:8},medio:{cores:5,filas:7,folga:7},dificil:{cores:6,filas:8,folga:6}},O1=5*Math.sqrt(3),k1=5+11*O1+5+.6,A1={x:50,y:k1+13},j1=1.36,M1=3,N1=e=>Math.floor(e/10),P1=(e,t)=>e>=0&&e<=12&&t>=0&&t<10-e%2;function F1(e,t){let n=N1(e);return[5+e%10*5*2+n%2*5,5+(n+t)*O1]}function I1(e){let t=N1(e),n=e%10,r=t%2==0?-1:0;return[[t,n-1],[t,n+1],[t-1,n+r],[t-1,n+r+1],[t+1,n+r],[t+1,n+r+1]].flatMap(([e,t])=>P1(e,t)?[e*10+t]:[])}function L1(e,t){let n=new Set(e.filter(t));for(let e of n)for(let r of I1(e))t(r)&&n.add(r);return n}var R1=.5,z1=8.4**2;function e0(e,t){let n=Math.min(Math.max(t,-1.36),j1),r=e.casas.flatMap((t,n)=>t===0?[]:[F1(n,e.desceu)]),i=5+e.desceu*O1,a=[[A1.x,A1.y]],{x:o,y:s}=A1,c=Math.sin(n)*R1,l=Math.cos(n)*R1;for(;s>i&&!r.some(([e,t])=>(e-o)**2+(t-s)**2<z1);)o+=c,s-=l,o>=5&&o<=95||(o=o<5?5:95,c=-c,a.push([o,s]));let u=0,d=1/0;for(let t=0;t<130;t+=1){if(!P1(N1(t),t%10)||(e.casas[t]??0)!==0||t>=10&&!I1(t).some(t=>(e.casas[t]??0)!==0))continue;let[n,r]=F1(t,e.desceu),i=(n-o)**2+(r-s)**2;i>=d||(d=i,u=t)}return{caminho:[...a,F1(u,e.desceu)],casa:u}}var t0=e=>[...new Set(e)].filter(e=>e!==0).sort((e,t)=>e-t);function n0(e,t){let n=t0(e);return n[M(n.length,t)]??1}var r0={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},i0=A1.y+21,a0={x:15,y:A1.y+9},o0=.24,s0=550,c0=.05,l0=null,u0=null,d0,f0=``,p0=!1;function m0(){u0=l0=null,clearTimeout(d0),f0=``,p0=!1}function h0(e,t){E1(function(e,t){let{cores:n,filas:r,folga:i}=D1[e],a=Array.from({length:130},()=>0);for(let e=0;e<r*10;e+=1){if(!P1(N1(e),e%10))continue;let r=I1(e).filter(e=>a[e]!==0);a[e]=r.length>0&&t()<.3?a[r[M(r.length,t)]]:1+M(n,t)}return{nivel:e,casas:a,desceu:0,folga:i,vez:n0(a,t),proxima:n0(a,t),sopradas:0,estado:`jogando`}}(e,Math.random)),m0(),b(`bolhas/jogar`),t()}var g0=([e,t],[n,r])=>Math.hypot(n-e,r-t);function _0({caminho:e}){let t=e.map((t,n)=>n===0?0:g0(e[n-1],t)),n=t.reduce((e,t)=>e+t,0),r=0,i=e.map(([e,i],a)=>(r+=t[a],{transform:`translate(${e}px, ${i}px)`,offset:Math.min(r/n,1)})),a=n/o0;return requestAnimationFrame(()=>{document.querySelector(`.bh__voo`)?.animate(i,{duration:a,fill:`forwards`})}),a}function v0({caem:e,teto:t}){return e.length===1?`Mais uma caiu junto!`:e.length>1?`Caíram ${e.length} de uma vez!`:t?`O teto desceu.`:``}function y0(e,t,n){if(u0?.voando)return;let r=e.casas,{desceu:i}=e,a=function(e,t,n){if(e.estado!==`jogando`)return null;let r=e0(e,t),i=e.vez,a=[...e.casas];a[r.casa]=i;let o=[...L1([r.casa],e=>a[e]===i)],s=o.length>=M1?o:[];for(let e of s)a[e]=0;let c=function(e){let t=L1(Array.from({length:10},(e,t)=>t),t=>(e[t]??0)!==0);return e.flatMap((e,n)=>e!==0&&!t.has(n)?[n]:[])}(a);for(let e of c)a[e]=0;e.casas=a,e.sopradas+=1;let l=!1;s.length===0&&(--e.folga,e.folga===0&&(l=!0,e.desceu+=1,e.folga=D1[e.nivel].folga));let u=t0(a);return e.vez=u.includes(e.proxima)?e.proxima:n0(a,n),e.proxima=n0(a,n),u.length===0?e.estado=`ganhou`:a.some((t,n)=>t!==0&&N1(n)+e.desceu>=12)&&(e.estado=`perdeu`),{...r,cor:i,estouram:s,caem:c,teto:l}}(e,t,Math.random);if(a===null)return;l0=null,f0=``,e.estado===`ganhou`&&(p0=Fc(w1,e.nivel,e.sopradas)),E1(e);let o=()=>{f0=v0(a),e.estado===`ganhou`&&I(),n()};if(clearTimeout(d0),Dh()){u0=null,o();return}let s={sopro:a,antes:r,desceu:i,vez:e.sopradas,voando:!0};u0=s,n(),d0=setTimeout(()=>{s.voando=!1,o(),d0=setTimeout(()=>{u0=null,n()},s0)},_0(a))}function b0(e,t){e.estado!==`jogando`||u0?.voando||([e.vez,e.proxima]=[e.proxima,e.vez],E1(e),t())}function x0(e){let t=e.currentTarget.getBoundingClientRect(),n=100/t.width,r=(e.clientX-t.left)*n-A1.x,i=A1.y-(e.clientY-t.top)*n;return i<5?null:Math.min(Math.max(Math.atan2(r,i),-j1),j1)}function S0(e,t,n){!t.isPrimary||e.estado!==`jogando`||t.pointerType!==`mouse`&&t.buttons===0||(l0=x0(t),n())}var C0=e=>w`<use href=${`#bh-${e}`} transform="scale(0.1)"></use>`;function w0({sopro:e,antes:t,desceu:n}){let r=(r,i)=>{let[a,o]=F1(r,n);return w`<g class=${i} transform=${`translate(${a} ${o})`}
      ><g>${C0(r===e.casa?e.cor:t[r])}</g></g>`};return w`${e.estouram.map(e=>r(e,`bh__estoura`))}
    ${e.caem.map(e=>r(e,`bh__cai`))}`}var T0={id:`bolhas`,nome:`Bolhas`,frase:`Mire, sopre e estoure três iguais até limpar o teto.`,grupo:`Reflexo`,tela:(e,t)=>{let n=e===`jogar`?T1():null;return n===null?function(e){let t=T1(),n=j(w1);return R({jogo:`bolhas`,classe:`bh`,nome:`Bolhas`,regra:`Mire com o dedo e solte: o polvo sopra a bolha, que pode bater nas paredes. Três ou mais iguais juntas estouram, e o que fica solto cai. Limpe tudo antes que as bolhas passem da linha.`,continuar:t!==null&&t.estado===`jogando`&&t.sopradas>0?{href:`#/bolhas/jogar`,texto:`Continuar: ${N(t.casas.filter(e=>e!==0).length,`bolha`,`bolhas`)} no teto`}:null,escolhas:Object.keys(D1).map(t=>{let r=n[t];return{id:t,nome:r0[t],detalhe:r===void 0?`${D1[t].cores} cores`:`em ${N(r,`sopro`,`sopros`)}`,escolher:()=>h0(t,e)}})})}(t):function(e,t){let n=u0?.voando??!1,r=n&&u0!==null?u0.antes:e.casas,i=n&&u0!==null?u0.desceu:e.desceu,a=r.filter(e=>e!==0).length,o=e.estado!==`jogando`&&!n;return C`<main class="jg bh" data-jogo="bolhas">
    ${L(`#/bolhas`,`Menu`,N(a,`bolha`,`bolhas`),N(e.sopradas,`sopro`,`sopros`))}
    <svg
      class="bh__mar jg__toque"
      style=${`--razao:${100/i0}`}
      viewBox="0 0 ${100} ${i0}"
      role="img"
      aria-label=${`Bolhas no teto: ${a}.`}
      data-bolhas=${a}
      data-sopradas=${e.sopradas}
      ?data-ocupado=${n}
      @pointerdown=${n=>S0(e,n,t)}
      @pointermove=${n=>S0(e,n,t)}
      @pointerup=${n=>function(e,t,n){if(!t.isPrimary||t.button!==0)return;let r=x0(t);r===null?(l0=null,n()):y0(e,r,n)}(e,n,t)}
      @pointerleave=${()=>{l0=null,t()}}
    >
      <defs>${S1([],()=>Da.map((e,t)=>w`<g id=${`bh-${t+1}`}>${e}</g>`))}</defs>
      <rect class="bh__fundo" y=${k1} width=${100} height=${i0-k1}></rect>
      <rect class="bh__teto" y="-2" width=${100} height=${F1(0,i)[1]-5+2} rx="1.5"></rect>
      <line class="bh__linha" x1="0" x2=${100} y1=${k1} y2=${k1}></line>
      ${((e,t)=>e.map((e,n)=>{if(e===0)return T;let[r,i]=F1(n,t);return w`<g class="bh__bolha" style=${`transform:translate(${r}px, ${i}px)`}>${C0(e)}</g>`}))(r,i)}
      ${l0===null||n||o?T:function(e,t){let{caminho:n}=e0(e,t),r=e.nivel!==`dificil`,i=r?n:n.slice(0,2),[a,o]=n.at(-1);return w`<polyline class="bh__guia" points=${i.map(([e,t])=>`${e},${t}`).join(` `)}></polyline>
    ${r?w`<g class="bh__sombra" transform=${`translate(${a} ${o})`}>${C0(e.vez)}</g>`:T}`}(e,l0)}
      ${u0===null||n?T:Pr(u0.vez,w0(u0))}
      <g transform=${`translate(${A1.x} ${A1.y+11.5}) scale(0.24)`}>${Oa}</g>
      ${o?T:w`<g transform=${`translate(${A1.x} ${A1.y})`}>${C0(e.vez)}</g>
              <g class="bh__proxima" @pointerup=${n=>{n.stopPropagation(),b0(e,t)}}>
                <rect x=${a0.x-12} y=${a0.y-9} width="24" height="20" rx="5"></rect>
                <g transform=${`translate(${a0.x} ${a0.y-1.6}) scale(0.8)`}>${C0(e.proxima)}</g>
                <text x=${a0.x} y=${a0.y+8.4}>depois</text>
              </g>
              <g class="bh__folga">
                ${Array.from({length:D1[e.nivel].folga},(t,n)=>w`<circle cx=${77+n%4*5.4} cy=${a0.y-5+Math.floor(n/4)*5} r="1.9"
                      ?data-gasta=${n>=e.folga}></circle>`)}
                <text x="85.1" y=${a0.y+8.4}>até descer</text>
              </g>`}
      ${n&&u0!==null?w`<g class="bh__voo" style=${`transform:translate(${A1.x}px, ${A1.y}px)`}>${C0(u0.sopro.cor)}</g>`:T}
    </svg>
    ${o?B(e.estado===`ganhou`?`Tudo limpo!`:`As bolhas passaram da linha`,e.estado===`ganhou`?`Em ${N(e.sopradas,`sopro`,`sopros`)}${p0?`, o seu recorde`:``}.`:`Ainda havia ${N(a,`bolha`,`bolhas`)} no teto.`,`Jogar outra`,()=>h0(e.nivel,t),e.estado===`ganhou`?{jogo:`bolhas`,texto:`Limpei o teto das Bolhas no ${r0[e.nivel]}, com ${N(e.sopradas,`sopro`,`sopros`)}.`}:null):C`<p class="jg__aviso jg__largura" role="status">${f0}</p>
            <div class="jg__acoes jg__largura">
              ${z(`trocar`,`Trocar a bolha`,()=>b0(e,t))}
            </div>`}
  </main>`}(n,t)},esquecer:m0,tecla:(e,t)=>{let n=T1();if(n===null||n.estado!==`jogando`)return!1;if(e===`ArrowLeft`||e===`ArrowRight`)l0=Math.min(Math.max((l0??0)+(e===`ArrowLeft`?-.05:c0),-j1),j1),t();else if(e===`ArrowDown`)b0(n,t);else if(e===`ArrowUp`||e===` `&&!document.activeElement?.matches(`a, button`))y0(n,l0??0,t);else return!1;return!0}},E0=/[̀-ͯ]/g;function D0(e){return e.normalize(`NFD`).replace(E0,``)}var O0=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},k0=wr(class extends Tr{constructor(e){if(super(e),e.type!==Cr.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=e._$AH,{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=Ar(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=Ar(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=Ar(i[d],a[m]),kr(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=Ar(i[f],a[p]),kr(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=O0(o,p,m),u=O0(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=kr(e,i[d]);Ar(t,a[p]),c[p]=t}else c[p]=Ar(n,a[p]),kr(e,i[d],n),i[t]=null;p++}else Nr(i[f]),f--}else Nr(i[d]),d++;for(;p<=m;){let t=kr(e,c[m+1]);Ar(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Nr(e)}return this.ut=o,Mr(e,c),ar}}),A0=`jogos_bolo_recordes`,j0=112,M0=9,N0=130,P0=200,F0=1e3,I0=450,L0=900,R0=260,z0=700,ev=900,tv=`normal`,nv=null,rv=null;function iv(){rv?.parar(),nv=rv=null}var av=e=>-(e+1)*11;function ov(e){iv(),nv={partida:io(tv,Math.random),parada:!0,comecou:!1,recorde:!1,hora:0,subiu:0,lado:0,pousou:1e4,cheio:null,recado:null,caindo:[],partindo:null,fim:0},rv=F_(t=>function(e,t){let n=nv;if(n===null||n.parada)return;let r=n.partida;if(r.acabou&&n.fim>1600)return;n.hora+=e,n.pousou+=e,so(r,e),r.acabou&&(n.fim+=e),n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null),n.cheio!==null&&(n.cheio.idade+=e)>580&&(n.cheio=null),n.partindo!==null&&(n.partindo.idade+=e)>L0&&(n.partindo=null);for(let t of n.caindo)t.idade+=e;n.caindo=n.caindo.filter(e=>e.idade<1500);let i=1-Math.exp(-e/160);n.subiu+=(Math.max(0,-38-av(no(r)))-n.subiu)*i,n.lado+=(eo(to(r))-n.lado)*i,t()}(t,e),()=>{nv!==null&&!nv.partida.acabou&&(nv.parada=!0),e()}),e()}function sv(e){nv===null||nv.partida.acabou||(nv.parada?(nv.parada=!1,nv.comecou=!0,e()):function(e){let t=nv;if(t===null)return;let n=t.partida,r=oo(n),{vai:i}=ao(n),a=function(e){if(e.acabou)return null;let t=to(e),n=oo(e),r=n.meio-eo(t);if(Math.abs(r)<=1.6){e.seguidos+=1,e.cheios+=1;let r=e.seguidos%3==0&&za(t)<46,i=Math.min(46,za(t)+(r?Fa:0))/2,a=eo(t),o=Ia+Math.min(La,e.seguidos);return e.camadas.push({numero:n.numero,meio:a,de:a-i,ate:a+i}),co(e,{tipo:`cheio`,sobra:null,alargou:r,pontos:o})}e.seguidos=0;let i=Math.max(n.de,t.de),a=Math.min(n.ate,t.ate);return a-i<Ra?(e.acabou=!0,{tipo:`errou`,sobra:n,alargou:!1,pontos:0}):(e.camadas.push({...n,de:i,ate:a}),co(e,{tipo:`cortou`,sobra:r>0?{...n,de:a}:{...n,ate:i},alargou:!1,pontos:Ia}))}(n);if(a===null)return;let o=av(r.numero);t.partindo={x:r.meio,y:o-M0,vai:i,idade:0},t.pousou=0,a.sobra!==null&&t.caindo.push({pedaco:a.sobra,y:o,para:Math.sign(r.meio-eo(to(n)))||1,idade:0});let s=no(n);if(a.tipo===`cheio`){t.cheio={idade:0,seguidos:n.seguidos};let e=n.seguidos>1?` ${n.seguidos} seguidos`:``;t.recado={texto:a.alargou?`O bolo cresceu!`:`Em cheio!${e}`,falta:F0}}else t.recado=s>0&&s%10==0?{texto:`${s} andares!`,falta:F0}:null;n.acabou&&(t.recado=null,t.recorde=n.pontos>0&&Ic(`jogos_bolo_recordes`,n.ritmo,n.pontos),t.recorde&&I()),e()}(e))}var cv=e=>e.caindo.map(t=>{let n=e.partida.acabou&&t===e.caindo.at(-1),r=Math.max(0,t.idade-(n?0:N0))/1e3,i=n?-9:-9*(1-Math.min(1,t.idade/N0)**2),a=eo(t.pedaco),[o,s]=[a+t.para*r*16,t.y+i+R0*r*r/2];return w`<g transform=${`translate(${o.toFixed(2)} ${(s+5.5).toFixed(2)}) rotate(${(t.para*r*130).toFixed(1)}) translate(${(t.pedaco.meio-a).toFixed(2)} -5.5)`}
      >${S1([t.pedaco],()=>ho(t.pedaco))}</g>`}),lv=new Set([` `,`ArrowDown`]),uv={id:`bolo`,nome:`Bolo de Andares`,frase:`Um toque solta a camada: empilhe até as estrelas.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){nv===null&&ov(e);let t=nv,n=t.partida,r=no(n),i=n.acabou?null:t.parada?t.comecou?`Pausado: toque para seguir`:`Toque para começar`:t.recado?.texto??null,a=n.acabou&&t.fim>1240;return C`<main class="jg bl" data-jogo="bolo">
    ${L(`#/bolo`,`Menu`,N(r,`andar`,`andares`),N(n.pontos,`ponto`,`pontos`))}
    <div
      class="bl__area jg__toque"
      @pointerdown=${t=>{t.button===0&&sv(e)}}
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
          ${function(e){let t=e.partida,n=t.acabou?null:oo(t),r=(e=>e*e*(3-2*e))(Math.min(1,Math.max(0,(e.fim-z0)/ev))),i=(no(t)+1)*11+22,a=1+(Math.min(1,106/i)-1)*r,o=(Math.min(...t.camadas.map(e=>e.de))+Math.max(...t.camadas.map(e=>e.ate)))/2,s=e.lado+(o-e.lado)*r,c=j0+e.subiu*(1-r),l=to(t);return w`${function(e){let[t,n]=function(e){let t=xo.findLastIndex(([t])=>t<=e),n=xo[Math.max(0,t)],r=xo[t+1];if(r===void 0)return[n[1],n[2]];let i=Math.max(0,(e-n[0])/(r[0]-n[0]));return[Co(n[1],r[1],i),Co(n[2],r[2],i)]}(e),r=Math.min(1,Math.max(0,(e-24)/14));return w`<defs><linearGradient id="bl-ceu" x2="0" y2="1"><stop stop-color=${t}></stop><stop offset="1" stop-color=${n}></stop></linearGradient></defs>
    <rect width=${110} height=${130} fill="url(#bl-ceu)"></rect>
    ${r>0?w`<g fill="#fff" opacity=${r.toFixed(2)}>${Lo}</g>`:``}
    ${Fo.map(([t,n,r,i])=>{let a=40+(e-t)*Io;return a<-25||a>155?``:w`<g transform=${`translate(${n} ${a.toFixed(2)}) scale(${r})`}>${i}</g>`})}`}(e.subiu*(1-r*.5)/11)}
    <g transform=${`translate(55 ${c.toFixed(2)}) scale(${a.toFixed(4)}) translate(${(-s).toFixed(2)} 0)`}>
      ${e.subiu*(1-r)<40?S1([],()=>_o):T}
      ${function(e,t){let{camadas:n}=e.partida,r=n.length-1,i=t?0:Math.max(0,Math.floor((e.subiu-130+j0)/11)-1);return k0(n.slice(i),e=>e.numero,t=>{let n=0,i=0;if(t.numero===r&&r>0&&!e.partida.acabou){n=-9*(1-Math.min(1,e.pousou/N0)**2);let t=(e.pousou-N0)/P0;t>0&&t<1&&!Dh()&&(i=Math.sin(t*Math.PI)*.14)}let a=av(t.numero)+11;return w`<g class="bl__camada" transform=${`translate(${t.meio.toFixed(2)} ${(a+n).toFixed(2)}) scale(1 ${(1-i).toFixed(3)}) translate(0 -11)`}
        >${S1([t],()=>ho(t))}</g>`})}(e,t.acabou)}
      ${t.acabou&&r>0?w`<g transform=${`translate(${eo(l).toFixed(2)} ${(av(l.numero)-(1-r)*30).toFixed(2)}) scale(${(1.1/a).toFixed(3)})`} opacity=${r.toFixed(2)}>${vo}</g>`:T}
      ${cv(e)} ${function(e){if(e.cheio===null||e.cheio.idade<N0)return T;let t=(e.cheio.idade-N0)/I0,n=to(e.partida),r=za(n)/2,i=av(n.numero),a=Dh()?0:t*5;return w`<g transform=${`translate(${eo(n).toFixed(2)} ${i})`} opacity=${Math.max(0,1-t).toFixed(2)}>
    <rect x=${-r-1-a/2} y=${-1-a/2} width=${r*2+2+a} height=${13+a} rx="2.6" fill="none" stroke="#fff" stroke-width="1.5"></rect>
    ${[-1,1].flatMap(e=>[-3,4,11].map((t,n)=>w`<path d=${bo} fill=${n===1?`#fff`:`#ffe14d`}
          transform=${`translate(${e*(r+4+a*(n===1?2:1.3))} ${t}) scale(${n===1?1.1:.8})`}></path>`))}
  </g>`}(e)}
      ${e.partindo===null?T:w`<g transform=${`translate(${(e.partindo.x+e.partindo.vai*e.partindo.idade*.05).toFixed(2)} ${(e.partindo.y-(e.partindo.idade/1e3)**2*120).toFixed(2)})`}
              opacity=${(1-e.partindo.idade/L0).toFixed(2)}>${yo(5,e.partindo.vai,e.hora)}</g>`}
      ${n===null?T:w`<g class="bl__vez" transform=${`translate(${n.meio.toFixed(2)} ${av(n.numero)-M0})`}>
              ${S1([n.numero],()=>ho(n))}${yo(za(n),ao(t).vai,e.hora)}</g>`}
    </g>`}(t)}
        </svg>
        <p class="bl__recado" role="status" ?data-vazio=${i===null}>${i??T}</p>
      </div>
      ${n.acabou?T:C`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Jogar`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${a?B(t.recorde?`Recorde!`:`Está servido!`,`Um bolo de ${N(r,`andar`,`andares`)}, com ${n.cheios} em cheio: ${N(n.pontos,`ponto`,`pontos`)} no ritmo ${ja[n.ritmo][0]}.`,`De novo`,()=>ov(e),{jogo:`bolo`,texto:`Fiz um bolo de ${N(r,`andar`,`andares`)} no Bolo de Andares, com ${N(n.pontos,`ponto`,`pontos`)}.`}):T}
  </main>`}(t):function(e){let t=j(A0);return R({jogo:`bolo`,classe:`bl`,nome:`Bolo de Andares`,regra:`O passarinho traz a camada, e o toque a solta em cima do bolo. O que ficar para fora cai. Em cheio vale mais, e 3 seguidos fazem o bolo crescer. Até onde ele chega?`,titulo:`Escolha o ritmo`,escolhas:Object.keys(ja).map(n=>{let r=t[n];return{id:n,nome:ja[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${bi(r)}`,escolher:()=>function(e,t){iv(),tv=e,b(`bolo/jogar`),t()}(n,e)}})})}(t),esquecer:iv,tecla:(e,t)=>nv===null||nv.partida.acabou||!lv.has(e)?!1:(sv(t),!0)},dv=`jogos_cacapalavras_partida`,fv=`jogos_cacapalavras_tempos`,pv=`jogos_cacapalavras_tema`,mv=()=>O(dv),hv=e=>k(dv,e),gv=()=>O(pv),_v=[1,0],vv=[0,1],yv=[_v,vv,[1,1],[1,-1]],bv=[...yv,...yv.map(([e,t])=>[-e,-t])],xv={facil:{lado:8,palavras:6,passos:[_v,vv]},medio:{lado:10,palavras:9,passos:yv},dificil:{lado:12,palavras:12,passos:bv}},Sv=e=>D0(e).toUpperCase();function Cv(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function wv(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of bv)Cv(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function Tv(e,t,n,r){for(let[i,a]of bv)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&Cv(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var Ev=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,Dv=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function Ov(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[M(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=Cv(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[M(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function kv(e,t,n,r){let i=[];for(let a of Lc(e.palavras,r)){if(i.length===t)break;let e=Sv(a),r=i.map(Sv).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}var Av=e=>e.palavras.every(e=>e.achada),jv=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),Mv=[jv(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),jv(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),jv(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),jv(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),jv(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),jv(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),jv(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),jv(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),jv(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),jv(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),jv(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),jv(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],Nv={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},Pv=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],Fv=null,Iv=null,Lv=!1,Rv=0;function zv(){Iv=Fv=null,Lv=!1,Rv=0}var ey=e=>Mv.find(t=>t.id===e);function ty(e,t){hv(function(e,t,n){let{lado:r,palavras:i,passos:a}=xv[e];for(;;){let o=kv(t,i,r,n),s=o.map(Sv),c=Ov(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...Dv];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=Lc([...Ev],n).find(t=>(l[e]=t,!d.some(t=>Tv(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>wv(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}(e,ey(gv())??Mv[M(Mv.length,Math.random)],Math.random)),zv(),b(`cacapalavras/jogar`),t()}function ny(e,t,n){Fv=null,function(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}(e,t,n)!==null&&(Av(e)&&(e.dicas===0&&(Lv=Fc(fv,e.nivel,e.segundos)),I()),hv(e))}function ry(e,t,n){n===null?Fv={de:t,ate:t,dedo:!1}:n===t?Fv=null:ny(e,n,t)}function iy(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function ay(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return w`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var oy=e=>[e.casas[0],e.casas.at(-1)],sy={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?mv():null;return n===null?function(e){let t=mv(),n=j(fv),r=ey(gv())?.id??null;return R({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!Av(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${ey(t.tema)?.nome??``}, ${Nv[t.nivel][0]}`}:null,escolhas:Object.keys(xv).map(t=>{let r=n[t];return{id:t,nome:Nv[t][0],detalhe:r===void 0?Nv[t][1]:A(r),escolher:()=>ty(t,e)}}),extra:C`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...Mv].map(t=>C`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{(e=>k(pv,e))(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}(t):function(e,t){let{lado:n}=xv[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return C`<main class="jg cp" data-jogo="cacapalavras">
    ${L(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,A(e.segundos))}
    <h1 class="cp__tema">${ey(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>function(e,t,n){if(Av(e)||t.button!==0)return;let{lado:r}=xv[e.nivel],[i,a]=iy(t,r);t.currentTarget.setPointerCapture(t.pointerId),Iv=Fv===null?null:Fv.de;let o=a*r+i;Rv=o,Fv={de:o,ate:o,dedo:!0},n()}(e,n,t)}
      @pointermove=${n=>function(e,t,n){if(!Fv?.dedo)return;let{lado:r}=xv[e.nivel],i=function(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of bv)for(let n=1;n<r;n+=1){let c=Cv(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}(Fv.de,...iy(t,r),r);i!==Fv.ate&&(Iv=null,Fv.ate=i,n())}(e,n,t)}
      @pointerup=${()=>function(e,t){if(!Fv?.dedo)return;let{de:n,ate:r}=Fv;n===r?ry(e,n,Iv):ny(e,n,r),Iv=null,t()}(e,t)}
      @pointercancel=${()=>{Fv=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?ay(...oy(e),n,Pv[t%Pv.length]):T)}
        ${Fv===null?T:ay(Fv.de,Fv.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>C`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===Rv?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||Av(e)||(ry(e,a,Fv?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>C`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${Pv[t%Pv.length]}`}
          >
            ${e.nome}${e.achada?C`<span class="cp__oculto">, achada</span>`:T}
          </li>`)}
    </ul>
    ${Av(e)?B(`Achou todas!`,`Em ${A(e.segundos)}${Lv?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>ty(e.nivel,t),{jogo:`cacapalavras`,texto:`Achei as ${e.palavras.length} palavras do Caça-palavras em ${A(e.segundos)}, no ${Nv[e.nivel][0]}.`}):C`<div class="jg__acoes jg__largura">
            ${z(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==Fv?.de)??r[0];if(n===void 0)return;let i=n.casas[0];Fv={de:i,ate:i,dedo:!1},Rv=i,e.dicas+=1,hv(e),t()})}
          </div>`}
  </main>`}(n,t)},esquecer:zv,bater:()=>{let e=mv();return e===null||Av(e)?!1:(e.segundos+=1,hv(e),!0)},tecla:(e,t)=>{let n=mv(),r=e.startsWith(`Arrow`)?vh(e):null;if(n===null||r===null)return!1;let{lado:i}=xv[n.nivel],a=gh(Rv,r,i,i);return a!==null&&(Rv=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},cy=`jogos_caixas_partida`,ly=`jogos_caixas_tempos`,uy=()=>O(cy),dy=e=>k(cy,e),fy={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},py=[`cima`,`direita`,`baixo`,`esquerda`],my=e=>(e+2)%4,hy=e=>e.caixas.every(t=>e.alvos.includes(t)),gy=(e,t)=>t!==null&&!e.paredes.includes(t);function _y(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of py){let a=gh(i,t,e.largura,e.altura);!gy(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function vy(e,t){let n=_y(e,t);return n!==null&&(e.gente=t),n}function yy(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=gh(r,py[my(py.indexOf(n))],e.largura,e.altura),a=gh(r,n,e.largura,e.altura);if(!gy(e,i)||!gy(e,a)||e.caixas.includes(a))return null;let o=_y(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function by(e,t){let n=gh(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?yy(e,[r,t]):vy(e,n)}function xy(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function Sy(e){let t=e.feitas.slice(0,-1);xy(e);for(let n of t)yy(e,n)}var Cy=64;function wy(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>gy(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>py.map(r=>n.get(gh(t,r,e.largura,e.altura)??-1)??-1))}}function Ty({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var Ey=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*Cy+t,0)*Cy+t;function Dy(e,t){let n=[],r=Math.floor(e/Cy);for(let e=0;e<t;e+=1)n.unshift(r%Cy),r=Math.floor(r/Cy);return{caixas:n,pedaco:e%Cy}}var Oy=(e,t,n)=>(e*Cy+t)*4+n,ky=e=>Math.floor(e/256),Ay=e=>Math.floor(e/4)%Cy;function jy(e,t=1/0){let n=wy(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=Ey(u,Ty(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=ky(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=Dy(e,r);i.fill(0);for(let e of d)i[e]=1;Ty(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=Ey(d.map(t=>t===e?r:t),Ty(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,Oy(u,r,my(t))),l.push(p))}}return c}function My(e,t){let n=wy(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(Ey(i,Ty(n,r,a,o,[])));return s===void 0||ky(s)===0?null:[i.indexOf(Ay(s)),py[s%4]]}function Ny(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=M(i,t);a.add(e);let o=gh(e,py[M(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=wy(o);if(!function(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return Ty(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[M(s.casas.length,t)]);return{...o,alvos:[...c]}}var Py=40,Fy=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function Iy(e,t){let n=0,r=null;for(let i=My(e,t);i!==null;i=My(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,yy(e,i);return xy(e),n}var Ly={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Ry=40,zy=12,e2=55,t2=.6,n2={direita:0,baixo:90,esquerda:180,cima:270},r2=null,i2=null,a2=null,o2=``,s2=!1;function c2(){a2=i2=r2=null,o2=``,s2=!1}function l2(e,t){dy(function(e,t){let n=fy[e];for(;;){let r=Ny(n,t);if(r===null)continue;let{casas:i}=wy(r),a=jy(r,n.ate),o=[...a].filter(([,e])=>ky(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<Py&&o.length>0;l+=1){let[l,u]=o[M(o.length,t)],{caixas:d,pedaco:f}=Dy(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=Fy(e,r,p,ky(u)),h=Iy(m,a);h<=c||(s=m,c=h)}if(s!==null)return s}}(e,Math.random)),c2(),b(`caixas/jogar`),t()}var u2=(e,t)=>`translate(${(t%e.largura+.5)*Ry}px, ${(Math.floor(t/e.largura)+.5)*Ry}px)`;function d2(e,t,n){if(hy(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(o2=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(i2=null),hy(e)&&(e.dicas===0&&(s2=Fc(ly,e.nivel,e.segundos)),I()),dy(e),function(e,t,n,r){if(Dh()||n.length===0)return;let i=Math.min(n.length*e2,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:u2(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function f2(e,t,n){t(e),i2=null,o2=``,dy(e),n()}function p2(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*Ry+24)/n.width;return[((t.clientX-n.left)*r-zy)/Ry,((t.clientY-n.top)*r-zy)/Ry]}var m2=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t),h2={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?uy():null;return n===null?function(e){let t=uy(),n=j(ly);return R({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!hy(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${Ly[t.nivel]}`}:null,escolhas:Object.keys(fy).map(t=>{let r=n[t];return{id:t,nome:Ly[t],detalhe:r===void 0?`${fy[t].caixas} caixas`:A(r),escolher:()=>l2(t,e)}})})}(t):function(e,t){let n=e.largura*Ry+24,r=e.altura*Ry+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=N(e.feitas.length,`empurrão`,`empurrões`);return C`<main class="jg ec" data-jogo="caixas">
    ${L(`#/caixas`,`Menu`,a,A(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>function(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=p2(e,t),i=m2(e,n,r);r2={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}(e,t)}
      @pointermove=${n=>function(e,t,n){if(r2===null||!t.isPrimary)return;let[r,i]=p2(e,t),a=r-r2.x,o=i-r2.y;if(Math.max(Math.abs(a),Math.abs(o))<t2)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=r2,u=Math.sign(s?a:o);r2={x:s?r2.x+u:r,y:s?i:r2.y+u,caixa:l,andou:!0},l<0?d2(e,e=>by(e,c),n):!d2(e,e=>yy(e,[l,c]),n)&&!hy(e)&&(o2=`Não dá para empurrar esta caixa para esse lado.`)}(e,n,t)}
      @pointerup=${n=>function(e,t,n){let r=r2;if(r2=null,r===null||r.andou||hy(e))return;if(r.caixa>=0){let t=i2;t?.[0]===r.caixa?d2(e,e=>yy(e,t),n):(o2=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=m2(e,...p2(e,t));i===null||e.paredes.includes(i)||d2(e,e=>vy(e,i),n)||(o2=`O castor não chega lá: há caixa no caminho.`)}(e,n,t)}
      @pointercancel=${()=>{r2=null}}
    >
      ${function(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*Ry,i=Math.floor(n/e.largura)*Ry;return e.paredes.includes(n)?w`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:w`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}(e)}
      ${e.alvos.map(t=>w`<g style=${`transform:${u2(e,t)}`}>${es}</g>`)}
      ${e.caixas.map((t,n)=>w`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${i2?.[0]===n}
            style=${`transform:${u2(e,t)}`}>${zo(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${u2(e,e.gente)}`}>${ts}</g>
      ${i2===null?T:w`<g class="ec__seta" style=${`transform:${u2(e,e.caixas[i2[0]])}`}>
              <g transform=${`rotate(${n2[i2[1]]}) translate(22 0)`}>${ns}</g></g>`}
    </svg>
    ${hy(e)?B(`Tudo no lugar!`,`Em ${A(e.segundos)}${s2?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>l2(e.nivel,t),{jogo:`caixas`,texto:`Arrumei o depósito do Empurra-caixa no ${Ly[e.nivel]}, com ${a}, em ${A(e.segundos)}.`}):C`<p class="jg__aviso jg__largura" role="status">${o2}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>f2(e,Sy,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){a2??=jy(e),i2=My(e,a2),o2=i2===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,dy(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>f2(e,xy,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}(n,t)},esquecer:c2,bater:()=>{let e=uy();return e===null||hy(e)?!1:(e.segundos+=1,dy(e),!0)},tecla:(e,t)=>{let n=uy(),r=vh(e);return n===null||r===null?!1:(d2(n,e=>by(e,r),t),!0)}},g2=`jogos_cobrinha_recordes`,_2={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function v2(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[M(n.length,t)]??-1}var y2=(e,t)=>Math.max(e*.55,e-t*3),b2={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},x2=`normal`,S2=null,C2=null;function w2(){C2?.parar(),S2=C2=null}function T2(e){C2?.parar(),S2={jogo:function(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:v2(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}(Math.random),parada:!0,sobra:0,recorde:!1},C2=F_(t=>{let n=S2;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=y2(b2[x2][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,function(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=gh(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),i||e.estrela.passos<=0)&&(e.estrela=null),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=v2(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:v2(n,t),passos:40})}}(n.jogo,Math.random),n.jogo.morta&&(n.recorde=Ic(g2,x2,n.jogo.pontos)),n.recorde&&I(),e())},()=>{S2!==null&&(S2.parada=!0),e()}),e()}function E2(e,t){S2===null||S2.jogo.morta||(S2.parada=!1,function(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==_2[n]&&e.fila.push(t)}(S2.jogo,e),t())}var D2=e=>[e%15+.5,Math.floor(e/15)+.5],O2=(e,t)=>w`<g transform=${`translate(${D2(e).join(` `)})`}>${t}</g>`,k2=w`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,A2=w`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,j2={direita:0,baixo:90,esquerda:180,cima:270},M2={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){S2===null&&T2(e);let t=S2,n=t.jogo,r=function(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<yh||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}(t=>E2(t,e));return C`<main class="jg cb" data-jogo="cobrinha">
    ${L(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,b2[x2][0])}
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
      ${O2(n.comida,k2)} ${n.estrela===null?``:O2(n.estrela.casa,A2)}
      ${function(e,t){return w`<polyline class="cb__corpo" points=${e.map(e=>D2(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:w`<circle class="cb__mancha" cx=${D2(e)[0]} cy=${D2(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${D2(e[0]).join(` `)}) rotate(${j2[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>w`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}(n.corpo,n.direcao)}
    </svg>
    ${n.morta?B(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>T2(e),{jogo:`cobrinha`,texto:`Fiz ${n.pontos} pontos na Cobrinha, e ela chegou a ${N(n.corpo.length,`casa`,`casas`)}.`}):C`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}(t):function(e){let t=j(g2);return R({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(b2).map(n=>{let r=t[n];return{id:n,nome:b2[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>function(e,t){x2=e,w2(),b(`cobrinha/jogar`),t()}(n,e)}})})}(t),esquecer:w2,tecla:(e,t)=>{let n=vh(e);return n!==null&&(E2(n,t),!0)}},N2=`jogos_damas_partida`,P2=`jogos_damas_vitorias`,F2=()=>O(N2),I2=e=>k(N2,e),L2=e=>(Math.floor(e/8)+e)%2==1,R2=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),z2=e=>Math.sign(e);function e4(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of R2[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&z2(e[d])===-z2(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];e4(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function t4(e,t){let n=[];for(let r=0;r<64;r+=1)z2(e[r])===t&&e4(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(z2(i)!==t)continue;let a=Math.abs(i)===2;R2[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function n4(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?z2(r)*2:r,n}var r4=e=>({modo:e,casas:Array.from({length:64},(e,t)=>L2(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),i4=`Pp.bB`,a4=e=>e.map(e=>i4[e+2]).join(``),o4=e=>[...e].map(e=>i4.indexOf(e)-2),s4=-1e5,c4=e=>e===1?-1:1;function l4(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=t4(e,t);if(o.length===0)return s4-n;if(n<=0&&o[0]?.tomadas.length===0)return function(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=z2(r)*(320+o);else{let e=r>0?7-i:i;n+=z2(r)*(100+e*3+o+(e===0?10:0))}}return n*t}(e,t);let s=-1/0;for(let c of o){let o=-l4(n4(e,c),c4(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function u4(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-l4(n4(e,s),c4(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var d4=1/3,f4=25e3,p4=14,m4={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},h4=600,g4=[],_4;function v4(){g4=[],clearTimeout(_4),_4=void 0}function y4(e,t){I2(r4(e)),v4(),b(`damas/jogar`),t()}var b4=e=>e.modo!==`dupla`&&e.vez!==1;function x4(e,t,n){if(g4=[],Ah(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),function(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:a4(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=n4(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=a4(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;t4(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=j(P2);k(P2,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&I(),I2(e),n()}var S4=e=>e.filter(e=>e.de===g4[0]&&g4.slice(1).every((t,n)=>e.caminho[n]===t)),C4=C`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,w4=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,T4=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`,E4={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?F2():null;return n===null?function(e){let t=F2(),n=j(P2);return R({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${m4[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(m4).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:N(r,`vitória`,`vitórias`);return{id:t,nome:m4[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>y4(t,e)}})})}(t):function(e,t){{let n=e,r=t;n.estado===`jogando`&&b4(n)&&_4===void 0&&(_4=setTimeout(()=>{if(_4=void 0,n.modo===`dupla`)return;let e=function(e,t,n,r){let i=t4(e,t);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<d4)return o[0]??null;let s={nos:0,teto:f4};if(n!==`dificil`)return u4(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=p4;n+=1){let r=u4(e,t,o,n,s);if(r===null)break;c=r}return c}(n.casas,n.vez,n.modo,Math.random);e!==null&&x4(n,e,r)},h4))}let n=e.estado===`jogando`,r=n&&!b4(e)?t4(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(g4.length===0?[]:S4(r).map(e=>e.caminho[g4.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return C`<main class="jg dm" data-jogo="damas">
    ${L(`#/damas`,`Menu`,m4[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!L2(r))return C`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:w4(n);return C`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${T4(r)}: ${s}`}
          aria-pressed=${g4[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&g4.length===0}
          ?data-alvo=${o}
          ?data-trilha=${g4.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>function(e,t,n){if(e.estado!==`jogando`||b4(e))return;let r=t4(e.casas,e.vez),i=g4.length-1,a=i<0?[]:S4(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===g4.length){x4(e,o,n);return}g4=[...g4,t]}else g4=r.some(e=>e.de===t)?g4.length===1&&g4[0]===t?[]:[t]:[];n()}(e,r,t)}
        >
          ${n===0?T:function(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return C`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?C4:T}</span
  >`}(e,r)}
        </button>`})}
    </div>
    ${n?C`<p class="jg__aviso jg__largura" role="status">
            ${function(e,t){if(b4(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return g4.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:function(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${m4[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return B(n,r,`Jogar outra`,()=>y4(e.modo,t),e.estado===`brancas`&&e.modo!==`dupla`?{jogo:`damas`,texto:`Ganhei do aparelho nas Damas, no ${m4[e.modo]}.`}:null)}(e,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{v4(),function(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=o4(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}(e),I2(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}(n,t)},esquecer:v4},D4=`jogos_domino_partida`,O4=`jogos_domino_jogadores`,k4=`jogos_domino_vitorias`,A4=()=>O(D4),j4=e=>k(D4,e),M4=7,N4={simples:1,carroça:2,"lá-e-lô":3,cruzada:4,trancada:1},P4=Array.from({length:7},(e,t)=>Array.from({length:7-t},(e,n)=>[t,t+n])).flat(),F4=e=>e%2,I4=(e,t)=>e[0]===t[0]&&e[1]===t[1]||e[0]===t[1]&&e[1]===t[0],L4=e=>e[0]===e[1],R4=e=>e.reduce((e,[t,n])=>e+t+n,0),z4=e=>{let t=e.mesa[0],n=e.mesa.at(-1);return t===void 0||n===void 0?null:[t[0],n[1]]};function e3(e,t=e.maos[e.vez]){if(e.fim!==null)return[];let n=z4(e);if(n===null){let{saida:n}=e;return(n===null?t:t.filter(e=>I4(e,n))).map(e=>({pedra:e,ponta:`direita`}))}let[r,i]=n,a=e.esquerda<e.mesa.length-1-e.esquerda?`esquerda`:`direita`;return t.flatMap(e=>{if(r===i)return e.includes(r)?[{pedra:e,ponta:a}]:[];let t=[];return e.includes(r)&&t.push({pedra:e,ponta:`esquerda`}),e.includes(i)&&t.push({pedra:e,ponta:`direita`}),t})}var t3=e=>{e.vez=(e.vez+1)%e.maos.length};function n3(e,{pedra:t,ponta:n}){let r=z4(e),i=e.maos[e.vez];i.splice(i.findIndex(e=>I4(e,t)),1);let[a,o]=t;r===null?e.mesa.push(t):n===`direita`?e.mesa.push(a===r[1]?t:[o,a]):(e.mesa.unshift(o===r[0]?t:[o,a]),e.esquerda+=1),e.lances.push({quem:e.vez,pedra:t,ponta:n}),i.length===0?e.fim={batida:function(e,t){let n=t!==null&&e.includes(t[0])&&e.includes(t[1]);return L4(e)?n?`cruzada`:`carroça`:n?`lá-e-lô`:`simples`}(t,r),quem:e.vez,lado:F4(e.vez)}:t3(e)}function r3(e){if(e.fim===null||e.fim.lado===null)return;let t=e.fim.lado;e.placar[t]+=N4[e.fim.batida]}var i3=e=>e.placar.some(e=>e>=6);function a3(e,t){return e3(e).some(e=>e.ponta===t.ponta&&I4(e.pedra,t.pedra))?(n3(e,t),r3(e),!0):!1}function o3(e){if(e.fim!==null||e3(e).length>0)return!1;let t=e.vez,n=e.maos[t],r=0;for(;e.monte.length>0&&e3(e).length===0;)n.push(e.monte.pop()),r+=1;if(r>0&&e.lances.push({quem:t,comprou:r}),e3(e).length>0)return!0;e.lances.push({quem:t,passou:!0}),t3(e);let i=e.lances.filter(e=>!(`comprou`in e)).slice(-e.maos.length);return i.length===e.maos.length&&i.every(e=>`passou`in e)&&function(e){let t=[0,0];e.maos.forEach((e,n)=>{t[F4(n)]=t[F4(n)]+R4(e)});let[n,r]=t;e.fim={batida:`trancada`,quem:null,lado:n===r?null:n<r?0:1}}(e),!0}function s3(e){return o3(e)?(r3(e),!0):!1}var c3=e=>(L4(e)?100:0)+e[0]+e[1]+e[1]/10;function l3(e,t,n){let r=Lc(P4,n),i=Array.from({length:e},(e,t)=>r.slice(t*M4,(t+1)*M4)),a=i.flat().reduce((e,t)=>c3(t)>c3(e)?t:e);return{maos:i,monte:r.slice(e*M4),mesa:[],esquerda:0,vez:t??i.findIndex(e=>e.includes(a)),lances:[],saida:t===null?a:null,fim:null}}function u3(e,t,{pedra:n,ponta:r}){let i=z4(e),[a,o]=n,s=i?.[r===`direita`?0:1],c=i?.[+(r===`direita`)],l=c===void 0||a===c?o:a,u=t.filter(e=>!I4(e,n)&&(e.includes(l)||s!==void 0&&e.includes(s))).length;return(L4(n)?4+a/3:0)+(a+o)/4+u*1.5}function d3(e,t,n){let r=e.maos[e.vez],i=t[0],a=-1/0;for(let o of t){let t=u3(e,r,o)+n();t<=a||(a=t,i=o)}return i}function f3(e,t,n){let r=e.vez,i=e.maos.map((e,t)=>t===r?0:e.length),a=e.maos.map((e,t)=>t===r?[...e]:[]),o=[],s=Lc([...e.maos.flatMap((e,t)=>t===r?[]:e),...e.monte],n),c=e=>i.flatMap((n,r)=>n>0&&!e.some(e=>t[r]?.has(e))?[r]:[]),l=s.map(e=>({pedra:e,n:c(e).length})).sort((e,t)=>e.n-t.n),u=e.monte.length,d=[];for(let{pedra:e}of l){let t=c(e),r=t.reduce((e,t)=>e+i[t],0),s=M(r+u,n);if(r+u===0){d.push(e);continue}if(s>=r){o.push(e),--u;continue}let l=s,f=t.find(e=>(l-=i[e])<0);a[f].push(e),i[f]=i[f]-1}for(let e of d){let t=i.findIndex(e=>e>0);t<0?o.push(e):(a[t].push(e),i[t]=i[t]-1)}return{...e,maos:a,monte:o,mesa:[...e.mesa],lances:[...e.lances]}}var p3=e=>({...e,maos:e.maos.map(e=>[...e]),monte:[...e.monte],mesa:[...e.mesa],lances:[...e.lances]}),m3=60,h3=6,g3=3;function _3(e,t){let n=t,r=0,i=1,a=0;return e.map(e=>{let t=L4(e)?1:2;if(a===0&&i*n+t<=h3){let a={pedra:e,x:n+i*t/2,y:r,giro:(i>0?0:180)+(L4(e)?90:0)};return n+=i*t,a}let o={pedra:e,x:n+i/2,y:r+.5+a*2,giro:90};return(a+=1)===2&&(a=0,r+=g3,i=-i),o})}function v3({mesa:e,esquerda:t}){let n=e[t];if(n===void 0)return[];let r=L4(n),i=r?.5:1;return[..._3(e.slice(0,t).reverse().map(([e,t])=>[t,e]),i).map(({pedra:[e,t],x:n,y:r,giro:i})=>({pedra:[t,e],x:-n,y:-r,giro:i})).reverse(),{pedra:n,x:0,y:0,giro:r?90:0},..._3(e.slice(t+1),i)]}function y3({x:e,y:t,giro:n}){let[r,i]=n%180==0?[2,1]:[1,2];return[e-r/2,t-i/2,r,i]}var b3={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},x3=[{nome:`Gato`,artigo:`O`,cara:mm},{nome:`Cachorro`,artigo:`O`,cara:hm},{nome:`Coruja`,artigo:`A`,cara:gm}],S3={simples:`Batida simples`,carroça:`Batida de carroça`,"lá-e-lô":`Batida lá-e-lô, com a pedra que servia nas duas pontas`,cruzada:`Batida cruzada, com a carroça que servia nas duas pontas`,trancada:`Ninguém mais tinha pedra que servisse`},C3=900,w3=null,T3;function E3(){w3=null,clearTimeout(T3),T3=void 0}function D3(e,t,n){j4(function(e,t,n){return{...l3(t,null,n),nivel:e,jogadores:t,placar:[0,0]}}(e,t,Math.random)),E3(),b(`domino/jogar`),n()}var O3=e=>x3[e-1],k3=e=>`${O3(e).artigo} ${O3(e).nome}`,A3=([e,t])=>`${e} e ${t}`;function j3(e,t){if(w3=null,i3(e)&&e.fim?.lado===0){let t=j(k4),n=`${e.jogadores}-${e.nivel}`;k(k4,{...t,[n]:(t[n]??0)+1}),I()}j4(e),t()}function M3(e,t,n){e.vez===0&&a3(e,t)&&j3(e,n)}var N3=({x:e,y:t,giro:n})=>`translate(${e} ${t}) rotate(${n}) scale(0.02)`,P3=([e,t])=>`${Math.min(e,t)}-${Math.max(e,t)}`,F3={id:`domino`,nome:`Dominó`,frase:`Contra o Gato, ou em dupla com o Cachorro.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?A4():null;return n===null?function(e){let t=A4(),n=O(O4)===4?4:2,r=j(k4);return R({jogo:`domino`,classe:`do`,nome:`Dominó`,regra:`Encoste a pedra na ponta de número igual e acabe com as suas primeiro. Ganha quem chega a 6 pontos: a batida simples vale 1, a de carroça 2, a lá-e-lô 3 e a cruzada 4.`,continuar:t!==null&&!i3(t)&&t.lances.length>0?{href:`#/domino/jogar`,texto:`Continuar: ${b3[t.nivel]}, ${t.placar[0]} × ${t.placar[1]}`}:null,antes:C`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="do__quantos jg__largura">
        ${[{n:2,texto:`Dois`,detalhe:`contra o Gato`},{n:4,texto:`Quatro`,detalhe:`você e o Cachorro`}].map(({n:t,texto:r,detalhe:i})=>C`<button
              type="button"
              class="jg__botao"
              data-jogadores=${t}
              aria-pressed=${n===t}
              @click=${()=>{(e=>k(O4,e))(t),e()}}
            >
              ${r}<small>${i}</small>
            </button>`)}
      </div>`,escolhas:Object.keys(b3).map(t=>{let i=r[`${n}-${t}`]??0;return{id:t,nome:b3[t],detalhe:i===0?`nenhuma vitória`:N(i,`vitória`,`vitórias`),escolher:()=>D3(t,n,e)}})})}(t):function(e,t){{let n=e,r=t;n.fim===null&&n.vez!==0&&T3===void 0&&(T3=setTimeout(()=>{T3=void 0;let e=function(e,t,n){let r=e3(e);return r.length===0?null:r.length===1?r[0]:t===`facil`?r[M(r.length,n)]:t===`medio`?d3(e,r,n):function(e,t,n){let r=F4(e.vez),i=function(e){let t=e.maos.map(()=>new Set),n={pontas:null};for(let r of e.lances){if(`pedra`in r){let[e,t]=r.pedra;n.pontas===null?n.pontas=[e,t]:r.ponta===`direita`?n.pontas[1]=e===n.pontas[1]?t:e:n.pontas[0]=t===n.pontas[0]?e:t;continue}let e=t[r.quem];`comprou`in r&&e.clear();for(let t of n.pontas??[])e.add(t)}return t}(e),a=t.map(()=>0);for(let o=0;o<m3;o+=1){let o=f3(e,i,n);t.forEach((e,t)=>{let i=p3(o);for(n3(i,e);i.fim===null;){let e=e3(i);e.length===0?o3(i):n3(i,d3(i,e,n))}let{lado:s,batida:c}=i.fim;s!==null&&(a[t]=a[t]+(s===r?1:-1)*N4[c])})}return t[a.indexOf(Math.max(...a))]}(e,r,n)}(n,n.nivel,Math.random);e===null?s3(n):a3(n,e),j3(n,r)},C3))}let n=e.fim===null&&e.vez===0&&e3(e).length===0,r=e.monte.length>0;return C`<main class="jg do" data-jogo="domino">
    ${L(`#/domino`,`Menu`,`${e.placar[0]} × ${e.placar[1]}`,`até 6`)}
    <ul class="do__cadeiras jg__largura">
      ${e.maos.slice(1).map((t,n)=>function(e,t){let{nome:n,cara:r}=O3(t),i=e.maos[t],a=function(e,t){if(e.fim!==null)return e.fim.quem===t?`Bati!`:``;let n=e.lances.findLast(e=>e.quem===t);if(n===void 0||e.vez===t)return``;if(`passou`in n)return`Passei`;let r=e.lances.at(e.lances.lastIndexOf(n)-1);return r!==void 0&&`comprou`in r&&r.quem===t?`Comprei ${r.comprou}`:``}(e,t);return C`<li
    class="do__cadeira"
    data-quem=${t}
    data-pedras=${i.length}
    aria-current=${e.fim===null&&e.vez===t?`true`:T}
  >
    <svg viewBox="-42 -42 84 76" aria-hidden="true">${r}</svg>
    <span>
      <strong>${n}</strong>
      <small
        >${e.fim===null?N(i.length,`pedra`,`pedras`):N(R4(i),`ponto`,`pontos`)}${F4(t)===0?`, parceiro`:``}</small
      >
    </span>
    ${a===``?T:C`<em class="do__balao">${a}</em>`}
  </li>`}(e,n+1))}
    </ul>
    ${function(e,t){let n=v3(e),r=e.lances.findLast(e=>`pedra`in e),i=w3===null||e.vez!==0?[]:e3(e).filter(e=>w3!==null&&I4(e.pedra,w3)).flatMap(t=>{let n=function(e,t,n){let[r,i]=t;if(n===`direita`){let n=e.mesa.at(-1)?.[1]===r||e.mesa.length===0?t:[i,r];return v3({mesa:[...e.mesa,n],esquerda:e.esquerda}).at(-1)}return v3({mesa:[e.mesa[0]?.[0]===i?t:[i,r],...e.mesa],esquerda:e.esquerda+1})[0]}(e,t.pedra,t.ponta);return n===void 0?[]:[{jogada:t,lugar:n}]});return C`<svg
    class="do__mesa"
    viewBox=${function(e){let t=e.map(y3),n=Math.min(-6,...t.map(([e])=>e))-.5,r=Math.max(h3,...t.map(([e,,t])=>e+t))+.5,i=Math.min(-3,...t.map(([,e])=>e))-.5,a=Math.max(3,...t.map(([,e,,t])=>e+t))+.5;return`${n} ${i} ${r-n} ${a-i}`}([...n,...i.map(({lugar:e})=>e)])}
    role="group"
    aria-label=${e.mesa.length===0?`A mesa, vazia.`:`A mesa: ${N(e.mesa.length,`pedra`,`pedras`)}, com as pontas ${e.mesa[0]?.[0]} e ${e.mesa.at(-1)?.[1]}.`}
    data-pedras=${e.mesa.length}
  >
    ${k0(n,({pedra:e})=>P3(e),e=>w`<g class="do__posta"
        ?data-ultima=${r!==void 0&&`pedra`in r&&I4(r.pedra,e.pedra)}
        ><g transform=${N3(e)}>${os(e.pedra)}</g></g>`)}
    ${i.map(({jogada:n,lugar:r})=>{let[i,a,o,s]=y3(r);return w`<g class="do__ponta" role="button" tabindex="0" data-ponta=${n.ponta}
        aria-label=${`Pôr na ponta da ${n.ponta}`}
        @click=${()=>M3(e,n,t)}
        @keydown=${r=>{(r.key===`Enter`||r.key===` `)&&(r.preventDefault(),M3(e,n,t))}}>
        <g transform=${N3(r)}>${os(r.pedra)}</g>
        <rect x=${i-.12} y=${a-.12} width=${o+.24} height=${s+.24} rx="0.28"></rect></g>`})}
  </svg>`}(e,t)} ${function(e,t){let n=e.maos[0],r=e.vez===0?e3(e).map(e=>P3(e.pedra)):[];return C`<div class="do__mao jg__largura" style=${`--colunas:${n.length<=7?n.length:Math.ceil(n.length/2)}`} role="group" aria-label="A sua mão">
    ${n.map(n=>{let i=r.includes(P3(n));return C`<button
        type="button"
        class="do__pedra"
        data-pedra=${P3(n)}
        aria-label=${`Pedra ${A3(n)}${i?`, serve`:``}`}
        aria-pressed=${w3!==null&&I4(w3,n)}
        ?data-serve=${i}
        ?disabled=${!i}
        @click=${()=>function(e,t,n){if(e.vez!==0)return;let r=e3(e).filter(e=>I4(e.pedra,t)),i=r[0];if(r.length===1&&i!==void 0){M3(e,i,n);return}let a=w3!==null&&I4(w3,t);w3=r.length===0||a?null:t,n()}(e,n,t)}
      >
        <svg viewBox="-26 -51 52 102" aria-hidden="true">
          <g transform="rotate(90)">${os(n)}</g>
        </svg>
      </button>`})}
  </div>`}(e,t)}
    ${e.fim===null?C`<p class="jg__aviso jg__largura" role="status">${e.vez===0?w3===null?n?e.monte.length>0?`Nenhuma pedra sua serve: compre do monte.`:`Nenhuma pedra sua serve: passe a vez.`:e.mesa.length===0?e.saida===null?`Você sai, com a pedra que quiser.`:`Você sai, com a pedra ${A3(e.saida)}.`:`A sua vez.`:`Ela serve nas duas pontas: toque na que você quer.`:`${k3(e.vez)} está pensando…`}</p>
            <div class="jg__acoes jg__largura">
              ${z(`comprar`,e.jogadores===4||!r?`Passar`:`Comprar (${e.monte.length} no monte)`,()=>{s3(e)&&j3(e,t)},{desligado:!n,icone:r?`subir`:`passar`})}
            </div>`:function(e,t){let{batida:n,quem:r,lado:i}=e.fim,a=e.jogadores===4,o=i===0,s=i===null?`As mãos empataram, e ninguém marcou.`:`${N(N4[n],`ponto`,`pontos`)} para ${o?a?`a sua dupla`:`você`:a?`a outra dupla`:`o Gato`}.`,c=r===null?`Mesa trancada`:r===0?`Você bateu`:`${k3(r)} bateu`;return i3(e)?B(o?a?`A sua dupla ganhou!`:`Você ganhou!`:a?`A outra dupla ganhou`:`O Gato ganhou`,`${c}: ${s} A partida ficou em ${e.placar[0]} a ${e.placar[1]}.`,`Jogar outra`,()=>D3(e.nivel,e.jogadores,t),o?{jogo:`domino`,texto:`Ganhei ${a?`em dupla com o Cachorro`:`do Gato`} no Dominó, no ${b3[e.nivel]}: ${e.placar[0]} a ${e.placar[1]}.`}:null):B(r===0?`${c}!`:c,`${S3[n]}. ${s}`,`Próxima rodada`,()=>{j4(function(e,t){let n=e.fim?.quem??null;return{...l3(e.jogadores,n,t),nivel:e.nivel,jogadores:e.jogadores,placar:e.placar}}(e,Math.random)),t()})}(e,t)}
  </main>`}(n,t)},esquecer:E3},I3=`jogos_feira_partida`,L3=`jogos_feira_sobras`,R3=()=>O(I3),z3=e=>k(I3,e),e6=56,t6={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},n6=new Set,r6=e=>e.pedidos.map(e=>e.faltam),i6=-1,a6=e=>e.pedidos.every(e=>e.faltam===0),o6=e=>a6(e)||e.trocas===0,s6=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function c6(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===i6?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function l6(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function u6(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<e6;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function d6(e,t){let n=new Set,r=new Map,i=c6(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:i6,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return u6(e,n),{saem:n,nascem:r}}function f6(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=d6(e,[t,n]);return r.saem.size===0?null:r}return u6(e,a),{saem:a,nascem:new Map}}var p6=(e,t,n)=>s6(t,n)&&f6(l6(e,t,n),t,n)!==null;function m6(e){let t=[];for(let n=0;n<e6;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<e6&&p6(e,n,r)&&t.push([n,r]);return t}function h6(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:M(t,n)};while(g6(r));if(c6(r).length===0&&m6(r).length>0)return r}}function g6(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function _6(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<e6;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:M(t6[e.nivel].produtos,i)}:s[t-c]}return a}var v6={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},y6=260,b6=200,x6=.45,S6=.5,C6=null,w6=null,T6=0,E6=null,D6=null,O6=null,k6=null,A6=``,j6=!1;function M6(){clearTimeout(T6),k6=O6=D6=E6=w6=C6=null,A6=``,j6=!1}function N6(e,t){z3(function(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=t6[e],o=Array.from({length:e6},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(M(n,t));return{nivel:e,banca:h6(o,n,t),proxima:e6,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}(e,Math.random)),M6(),b(`feira/jogar`),t()}var P6=e=>new Set(e.map(e=>e.id));function F6(e,t,n,r){let[i,...a]=e;i===void 0?(C6=null,n(),r()):(C6={banca:i.banca,somem:new Set,faltam:t},r(),T6=window.setTimeout(()=>{w6=P6(i.banca),i.somem.size===0?F6(a,i.faltam,n,r):(C6=i,r(),T6=window.setTimeout(()=>F6(a,i.faltam,n,r),b6))},y6))}function I6(e,t,n,r){if(C6!==null||o6(e))return;let i=r6(e);w6=P6(e.banca);let a=function(e,t,n,r){if(o6(e)||!s6(t,n))return null;let i=l6(e.banca,t,n),a=f6(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:r6(e)}),i=_6(e,i,a,r),a=d6(i,[])}return o.push({banca:i,somem:n6,faltam:r6(e)}),m6(i).length===0&&(i=h6(i,t6[e.nivel].produtos,r),o.push({banca:i,somem:n6,faltam:r6(e)})),e.banca=i,o}(e,t,n,Math.random);if(D6=null,r(),a===null){A6=`Essa troca não junta três iguais.`,function(e,t,n){if(Dh())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}(e,t,n);return}k6=null,A6=``,z3(e),a6(e)&&e.dicas===0&&(j6=Ic(L3,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{a6(e)?I():o&&!o6(e)&&(A6=`Não havia mais troca: a banca foi misturada.`)};Dh()?s():F6(a,i,s,r)}function L6(e,t,n){D6!==null&&s6(D6,t)?I6(e,D6,t,n):(D6=D6===t?null:t,A6=``,n())}function R6(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}var z6=e=>C`<svg viewBox="-50 -50 100 100" aria-hidden="true">${function(e){if(e.forca===`sacola`)return ls;let t=ss[e.tipo]?.forma??w``;return e.forca===`caixote`?w`${cs}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}(e)}</svg>`;function eb({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)w6===null||w6.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return k0(n,({peca:e})=>e.id,({peca:e,casa:n})=>C`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??T}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${D6===n}
        ?data-cursor=${O6===n}
        ?data-dica=${k6?.includes(n)??!1}
        style=${`--queda:${w6?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${S1([e.tipo,e.forca],()=>z6(e))}</i
      >`)}var tb={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?R3():null;return n===null?function(e){let t=R3(),n=j(L3);return R({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!o6(t)&&t.trocas<t6[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${v6[t.nivel]}`}:null,escolhas:Object.keys(t6).map(t=>{let r=n[t],{pedidos:i,trocas:a}=t6[t];return{id:t,nome:v6[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>N6(t,e)}}),extra:C`<ul class="fe__forcas jg__largura">
      <li>
        ${z6({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${z6({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}(t):function(e,t){let n=C6??{banca:e.banca,somem:new Set,faltam:r6(e)},r=o6(e)&&C6===null,i=D6??O6;return C`<main class="jg fe" data-jogo="feira">
    ${L(`#/feira`,`Menu`,N(e.trocas,`troca`,`trocas`),v6[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return C`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${z6({tipo:e})}
          <span aria-label=${`${ss[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${(e=>e?.forca===`sacola`?`sacola`:`${ss[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`)(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${D6===null?``:`, escolhida`}`}`}
      ?data-ocupada=${C6!==null}
      @pointerdown=${t=>function(e,t){if(t.button!==0||!t.isPrimary||C6!==null||o6(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=R6(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));O6=null,E6={casa:a*7+i,x:n,y:r}}(e,t)}
      @pointermove=${n=>function(e,t,n){if(E6===null||!t.isPrimary)return;let[r,i]=R6(t),a=r-E6.x,o=i-E6.y;if(Math.max(Math.abs(a),Math.abs(o))<x6)return;let{casa:s}=E6;E6=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*S6,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||I6(e,s,f*7+d,n)}(e,n,t)}
      @pointerup=${()=>function(e,t){let n=E6;E6=null,n!==null&&L6(e,n.casa,t)}(e,t)}
      @pointercancel=${()=>{E6=null}}
    >
      ${eb(n)}
    </div>
    ${r?a6(e)?B(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${N(e.trocas,`troca`,`trocas`)} de sobra`}${j6?`, o seu recorde`:``}.`,`Outro pedido`,()=>N6(e.nivel,t),{jogo:`feira`,texto:`Atendi o pedido da Feira no ${v6[e.nivel]}, ${e.trocas===0?`na última troca`:`com ${N(e.trocas,`troca`,`trocas`)} de sobra`}.`}):B(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${ss[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>N6(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${A6}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,`Dica`,()=>function(e,t){C6===null&&(k6=function(e){let t=null,n=-1;for(let[r,i]of m6(e.banca)){let a=l6(e.banca,r,i),{saem:o,nascem:s}=f6(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}(e),D6=null,A6=`Troque as duas que brilham.`,e.dicas+=1,z3(e),t())}(e,t),{desligado:C6!==null})}
            </div>`}
  </main>`}(n,t)},esquecer:M6,tecla:(e,t)=>{let n=R3();if(n===null||C6!==null||o6(n))return!1;if(e===`Enter`||e===` `)return O6===null||document.activeElement?.matches(`a, button`)?!1:(L6(n,O6,t),!0);let r=vh(e);if(r===null)return!1;let i=O6??31,a=O6===null?i:gh(i,r,7,8);return a===null||(O6=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),D6!==null&&s6(D6,a)&&I6(n,D6,a,t),t()),!0}},nb=`jogos_fliperama_recordes`,rb=[`esquerda`,`direita`],ib=1800,ab=`normal`,V=null,ob=null,sb=new Map;function cb(){ob?.parar(),V=ob=null,sb.clear()}var lb=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function ub(e){cb(),V={partida:sc(ab),parada:!1,recorde:!1,recado:null},ob=F_(t=>function(e,t){if(V===null||V.parada||cc(V.partida))return;let n=V.partida;V.recado!==null&&(V.recado.falta-=e)<=0&&(V.recado=null);for(let t of xc(n,e,Math.random))V.recado={texto:lb(t,n),falta:ib},t===`festa`&&I();cc(n)&&(V.recado=null,V.recorde=Ic(nb,n.ritmo,n.pontos),V.recorde&&I()),t()}(t,e),()=>{V!==null&&(V.parada=!0),sb.clear(),db(),e()}),e()}function db(){if(V===null)return;let e=new Set(sb.values());for(let t of rb)fc(V.partida,t,e.has(t))}function fb(e,t){V===null||V.parada||cc(V.partida)||(sb.set(e,t),db(),function(e){e.pronta&&!cc(e)&&(e.puxada??=0)}(V.partida))}function pb(e){var t;sb.delete(e)&&V!==null&&(db(),V.parada||!(t=V.partida).pronta||t.puxada===null||cc(t)||(pc(t,zs+.04500000000000001*uc(t)),t.pronta=!1,t.puxada=null,t.salva=ec))}function mb(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),fb(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}var hb=Ds.map(e=>w`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),gb=e=>rb.map(t=>{let{eixo:n,ponta:r}=dc(e,t);return w`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${hs.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),_b=(e,t)=>w`<circle class="fl__bola" cx=${e} cy=${t} r=${us}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`,vb=e=>w`
  ${xs.map(([t,n],r)=>w`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${Oc}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${Ss.map((t,n)=>w`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${Cs.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${Tc}
  </g>
  <g transform=${`translate(${ws.x} ${ws.y})`}>${Dc(e.acesa)}</g>
  ${ys.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return w`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${bs-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${wc(r,i)}</g>`})}`,yb={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},bb={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){V===null&&ub(e);let t=V,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!cc(n)?`Segure e solte para lançar`:null);return C`<main class="jg fl" data-jogo="fliperama">
    ${L(`#/fliperama`,`Menu`,`${bi(n.pontos)} pontos`,`Bola ${lc(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${mb}
      @pointerup=${e=>pb(e.pointerId)}
      @pointercancel=${e=>pb(e.pointerId)}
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
          ${S1([],()=>kc)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${S1([],()=>hb)} ${vb(n)} ${function(e){let t=uc(e),n=ps.y+us+t*7;return w`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!cc(e)?_b(ps.x,n-us):``}`}(n)} ${gb(n)}
          ${n.bolas.map(e=>_b(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??T}</p>
      </div>
      ${cc(n)?T:C`<div class="fl__botoes">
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
    ${cc(n)?B(`Acabaram as bolas`,`${bi(n.pontos)} pontos na velocidade ${Os[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>ub(e),{jogo:`fliperama`,texto:`Fiz ${bi(n.pontos)} pontos no Fliperama, na velocidade ${Os[n.ritmo].nome}.`}):T}
  </main>`}(t):function(e){let t=j(nb);return R({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(Os).map(n=>{let r=t[n];return{id:n,nome:Os[n].nome,detalhe:`${Os[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${bi(r)}`,escolher:()=>function(e,t){cb(),ab=e,b(`fliperama/jogar`),t()}(n,e)}}),extra:C`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${Oc}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${Dc(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}(t),esquecer:cb,tecla:e=>{let t=yb[e.toLowerCase()];return t!==void 0&&(sb.has(e.toLowerCase())||fb(e.toLowerCase(),t),!0)},teclaSolta:e=>pb(e.toLowerCase())},xb=`jogos_frutas_partida`,Sb=`jogos_frutas_recordes`;function Cb(){let e=O(xb);return e===null?null:{...e,sacode:e.sacode??0,recarga:e.recarga??0,socorreu:e.socorreu??!1}}var wb=e=>k(xb,e),Tb=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],Eb=Tb.length-1,Db=5,Ob=100,kb=-10,Ab=5,jb=6,Mb=28e-5,Nb=.22,Pb=.35,Fb=160,Ib=500,Lb=3e3,Rb=.5,zb=.008,e8=3,t8=1e3,n8=4,r8=7e-4,i8=3e-4,a8=600,o8=.0015,s8=e=>{let t=Tb[e.tipo];return e.cresce<=0?t:t-(t-(Tb[e.tipo-1]??t))*(e.cresce/Fb)},c8=e=>e===Eb?Ob:(e+1)*(e+2)/2,l8=e=>({frutas:[],vez:0,proxima:M(Db,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,sacode:0,recarga:0,socorreu:!1,acabou:!1}),u8=(e,t,n)=>Math.min(n,Math.max(t,e));function d8(e,t){let n=Tb[e.vez];e.mao=u8(t,n,100-n)}function f8(e){let t=Tb[e.vez];return e.frutas.every(n=>n.vy>zb||Math.hypot(n.x-e.mao,n.y-11)>(t+s8(n))*.9)}var p8=e=>!e.acabou&&e.sacode===0&&e.recarga===0&&e.frutas.length>0,m8=e=>e.sacode===0?0:Math.sin((1-e.sacode/t8)*Math.PI*2*n8),h8=e=>Math.max(0,...e.frutas.map(e=>e.acima));function g8(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=(e.f.x-e.x)*c+(e.f.y-e.y)*n-e.r*(e.f.a-e.a);t!==null&&(l-=(t.f.x-t.x)*c+(t.f.y-t.y)*n+t.r*(t.f.a-t.a));let u=Pb*s,d=u8(l/(3*(a+o)),-u,u);e.f.x-=c*d*a,e.f.y-=n*d*a,e.f.a+=2*d*a/e.r,t!==null&&(t.f.x+=c*d*o,t.f.y+=n*d*o,t.f.a+=2*d*o/t.r)}function _8(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?g8(n,t,0,-1,o):g8(n,t,i/c,a/c,o-c)}n.f.x<n.r&&g8(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&g8(n,null,-1,0,n.f.x-(100-n.r)),n.f.y<n.r+kb&&g8(n,null,0,1,n.r+kb-n.f.y),n.f.y>140-n.r&&g8(n,null,0,-1,n.f.y-(140-n.r))}}function v8(e){e.espera=Math.max(0,e.espera-Ab);let t=m8(e),n=e.sacode===0?0:(1-t*t)*i8;e.sacode=Math.max(0,e.sacode-Ab);let r=e.frutas.map(e=>{let r={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-Ab),e.vx+=t*r8*Ab,e.vy+=(Mb-n)*Ab,e.x+=e.vx*Ab,e.y+=e.vy*Ab,e.a+=e.va*Ab;let i=s8(e);return{f:e,r:i,peso:i*i,...r}});for(let e=0;e<jb;e+=1)_8(r);let i=0;for(let{f:e,r:t,x:n,y:a,a:o}of r){e.x=u8(e.x,t,100-t),e.y=u8(e.y,t+kb,140-t),e.vx=(e.x-n)/Ab,e.vy=(e.y-a)/Ab,e.va=(e.a-o)/Ab*.995;let r=Math.hypot(e.vx,e.vy);r>Nb&&(e.vx*=Nb/r,e.vy*=Nb/r),i=Math.max(i,r)}let a=e.sacode===0&&i<zb&&r.every(({f:e})=>e.cresce===0);for(let{f:t,r:n}of r)t.y-n>=24?t.acima=0:e.sacode===0&&(t.acima+=a?Ab:Ab*Rb);let o=function(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>s8(a)+s8(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=c8(a.tipo),a.tipo!==Eb&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:Fb,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}(e),s=h8(e);if(e.sacode===0&&s===0)e.socorreu=!1;else if(o.length===0&&s>=3e3&&(a||s>=3e3*e8)){if(e.socorreu)e.acabou=!0;else{e.socorreu=!0,e.sacode=t8;for(let t of e.frutas)t.acima=0}}return e.quieta=o.length===0&&i<o8&&e.frutas.every(e=>e.acima===0)?e.quieta+Ab:0,o}var y8=e=>!e.acabou&&(e.espera>0||e.sacode>0||e.frutas.length>0&&e.quieta<a8),b8=`caixote`,x8=4,S8=500,C8=null,w8=!1,T8=null;function E8(){T8?.parar(),C8=T8=null,w8=!1}function D8(e){E8(),wb(l8(Math.random)),b(`frutas/jogar`),e()}function O8(e,t){C8===null||C8.acabou||(d8(C8,e),t())}function k8(e){C8!==null&&function(e,t){if(e.acabou||e.espera>0||e.sacode>0||(d8(e,e.mao),!f8(e)))return!1;let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:u8(n,Tb[e.vez],100-Tb[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=M(Db,t),d8(e,e.mao),e.espera=Ib,e.quieta=0,e.recarga=Math.max(0,e.recarga-1),!0}(C8,Math.random)&&(wb(C8),e())}function A8(e){var t;C8!==null&&(t=C8,p8(t)&&(t.sacode=t8,t.recarga=12,t.quieta=0,1))&&(wb(C8),e())}function j8(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var M8=()=>C`<div
    class="ft__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${Nc.map(e=>e.nome).join(`, `)}.`}
  >
    ${S1([],()=>Nc.map((e,t)=>Pc(t)))}
  </div>`,N8=(e,t,n,r,i)=>w`<use
    href=${`#ft-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`,P8={id:`frutas`,nome:`Frutas`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?function(e){let t=C8??function(e){let t=Cb()??l8(Math.random);return C8=t,T8=F_(n=>function(e,t,n){if(!y8(e))return;let r=function(e,t){let n=[];for(e.sobra+=t;e.sobra>=Ab&&y8(e);)e.sobra-=Ab,n.push(...v8(e));return y8(e)||(e.sobra=0),n}(e,t);e.acabou&&(w8=Ic(Sb,b8,e.pontos)),(r.length>0||e.acabou)&&wb(e),(w8||r.some(e=>e>=Eb-1))&&I(),n()}(t,n,e),e),t}(e),n=function(e){if(e.acabou)return null;if(e.sacode>0)return e.socorreu?`Última chance: sacudindo!`:null;let t=h8(e);if(t<S8)return null;let n=Math.max(1,Math.ceil((Lb-t)/1e3));return e.socorreu?`Ainda passa da linha: ${n}`:`Passou da linha: ${n}`}(t),r=f8(t),i=Dh()?0:-m8(t);return C`<main class="jg ft" data-jogo="frutas">
    ${L(`#/frutas`,`Menu`,`${t.pontos} pontos`,C`<span class="ft__proxima" role="img" aria-label=${`Depois: ${Nc[t.proxima]?.nome}`}
        >Depois ${Pc(t.proxima)}</span
      >`)}
    <div class="ft__lugar" style=${`transform:translateX(${i}%) rotate(${i*.7}deg)`}>
    <svg
      class="ft__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${Nc[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      ?data-sacudindo=${t.sacode>0}
      @pointerdown=${t=>O8(j8(t),e)}
      @pointermove=${t=>O8(j8(t),e)}
      @pointerup=${t=>{O8(j8(t),e),k8(e)}}
    >
      <defs>
        ${S1([],()=>Nc.map((e,t)=>w`<g id=${`ft-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="ft__limite" ?data-perigo=${n!==null} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0||t.sacode>0?T:w`<line class="ft__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              <g opacity=${r?1:.4}>${N8(t.vez,t.mao,11,Tb[t.vez],0)}</g>`}
      ${t.frutas.map(e=>N8(e.tipo,e.x,e.y,s8(e),e.a))}
    </svg>
    <p class="ft__recado" role="status" ?data-vazio=${n===null}>${n??T}</p>
    </div>
    ${t.acabou?B(`O caixote encheu`,`${t.pontos} pontos${w8?`, o seu recorde`:``}. A maior fruta: ${Nc[t.maior]?.nome}.`,`De novo`,()=>D8(e),{jogo:`frutas`,texto:`Fiz ${t.pontos} pontos no Frutas. A maior fruta: ${Nc[t.maior]?.nome}.`}):C`<div class="ft__pe jg__largura">
            ${M8()}
            ${z(`sacudir`,t.recarga===0?`Sacudir`:`Sacudir em ${t.recarga}`,()=>A8(e),{desligado:!p8(t)})}
          </div>`}
  </main>`}(t):function(e){let t=Cb(),n=j(Sb)[b8];return R({jogo:`frutas`,classe:`ft`,nome:`Frutas`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Sacuda o caixote para elas se ajeitarem. Se passarem da linha e não descerem nem sacudindo, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/frutas/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>D8(e)}],extra:M8()})}(t),esquecer:E8,tecla:(e,t)=>{if(C8===null||C8.acabou||e===` `&&document.activeElement?.matches(`a, button`))return!1;if(e===` `||e===`ArrowDown`)k8(t);else if(e.toLowerCase()===`s`)A8(t);else if(e===`ArrowLeft`)O8(C8.mao-x8,t);else if(e===`ArrowRight`)O8(C8.mao+x8,t);else return!1;return!0}},F8=`jogos_jardim_partida`,I8=`jogos_jardim_tempos`,L8=()=>O(F8),R8=e=>k(F8,e),z8={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},ex=40,tx=400,nx=55,rx,ix=!1,ax=null,ox=``,sx=!1,cx=0;function lx(){clearTimeout(rx),ix=!1,ax=null,ox=``,sx=!1,cx=0}function ux(e,t){R8(function(e,t){let{largura:n,altura:r,suposicoes:i}=Rc[e],a=il[e],o=Math.floor(r/2)*n+Math.floor(n/2);for(;;){let n=cl(a,o,t),r=sl(e,n,i);if(r===null)continue;let s={nivel:e,fonte:o,canos:n,giros:n.map(()=>M(4,t)),presos:[],ordem:r,historico:[],segundos:0,dicas:0};if(!dl(s))return s}}(e,Math.random)),lx(),b(`jardim/jogar`),t()}function dx(e,t,n){let r=ul(e);ax=null,ox=``,t();let i=[...ul(e)].filter(([e])=>!r.has(e)).map(([,e])=>e);cx=i.length===0?0:Math.min(...i),dl(e)&&(e.dicas===0&&(sx=Fc(I8,e.nivel,e.segundos)),I()),R8(e),n()}function fx(e,t,n){dl(e)||dx(e,()=>{(function(e,t){return e.canos[t]===void 0||e.presos.includes(t)?!1:(e.giros[t]=e.giros[t]+1,e.historico.push(t),!0)})(e,t)||(ox=`Este está preso: segure de novo para soltar.`)},n)}function px(e,t,n){dl(e)||(function(e,t){e.presos=e.presos.includes(t)?e.presos.filter(e=>e!==t):[...e.presos,t]}(e,t),ox=e.presos.includes(t)?`Preso: este não gira mais.`:`Solto.`,R8(e),n())}var mx=[`cima`,`direita`,`baixo`,`esquerda`],hx=w`${[-15,15].flatMap(e=>[-15,15].map(t=>w`<circle cx=${e} cy=${t} r="2.3" fill="#ffd83d" stroke="#8a5a00"></circle>`))}`,gx={id:`jardim`,nome:`Jardim`,frase:`Gire os canos e leve a água até todas as flores abrirem.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?L8():null;return n===null?function(e){let t=L8(),n=j(I8);return R({jogo:`jardim`,classe:`jd`,nome:`Jardim`,regra:`Toque nos canos para girar, e leve a água da fonte a todas as flores. Nenhum cano sobra nem vaza. Segure o dedo para prender o que já está certo.`,continuar:t!==null&&!dl(t)&&(t.historico.length>0||t.dicas>0)?{href:`#/jardim/jogar`,texto:`Continuar: ${z8[t.nivel]}`}:null,escolhas:Object.keys(Rc).map(t=>{let r=n[t],{largura:i,altura:a}=Rc[t];return{id:t,nome:z8[t],detalhe:r===void 0?`${i*a} canos`:A(r),escolher:()=>ux(t,e)}})})}(t):function(e,t){let{largura:n,altura:r}=Rc[e.nivel],i=ul(e),a=dl(e),o=e.canos.flatMap((t,n)=>fl(e,n)?[n]:[]);return C`<main class="jg jd" data-jogo="jardim">
    ${L(`#/jardim`,`Menu`,`${o.filter(e=>i.has(e)).length} de ${o.length} flores`,A(e.segundos))}
    <svg
      class="jd__canteiro"
      style=${`--proporcao:${n/r}`}
      viewBox="0 0 ${n*ex} ${r*ex}"
      role="group"
      aria-label=${`O canteiro, de ${r} linhas por ${n} colunas`}
      ?data-pronto=${a}
    >
      ${e.canos.map((n,r)=>function(e,t,n,r,i){let{largura:a}=Rc[e.nivel],[o,s]=[t%a,Math.floor(t/a)],c=n!==void 0,l=c?Math.max(0,n-cx)*nx:0,u=e.presos.includes(t);return w`<g class="jd__casa" role="button" tabindex=${r?-1:0} data-casa=${t}
      data-giros=${e.giros[t]} ?data-par=${(o+s)%2==0} ?data-molhada=${c}
      ?data-preso=${u} ?data-dica=${ax===t}
      transform=${`translate(${(o+.5)*ex} ${(s+.5)*ex})`}
      style=${`--atraso:${l}ms`} aria-label=${function(e,t,n){let{largura:r}=Rc[e.nivel],i=zc.flatMap((n,r)=>(ll(e,t)&n)===0?[]:[mx[r]]),a=t===e.fonte?`Fonte`:fl(e,t)?`Flor`:`Cano`,o=e.presos.includes(t)?`, preso`:``;return`${a}, linha ${Math.floor(t/r)+1}, coluna ${t%r+1}: abre para ${i.join(` e `)}, ${n?`com água`:`sem água`}${o}`}(e,t,c)}
      @click=${()=>{ix||fx(e,t,i),ix=!1}}
      @pointerdown=${n=>{ix=!1,clearTimeout(rx),n.button===0&&(rx=setTimeout(()=>{ix=!0,px(e,t,i)},tx))}}
      @pointerup=${()=>clearTimeout(rx)}
      @pointerleave=${()=>clearTimeout(rx)}
      @pointercancel=${()=>clearTimeout(rx)}
      @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&px(e,t,i)}}>
    <rect class="jd__terra" x="-20" y="-20" width="40" height="40"></rect>
    <g class="jd__cano" style=${`transform:rotate(${e.giros[t]*90}deg)`}>${ml(e.canos[t])}</g>
    ${u?hx:T}
    ${t===e.fonte?hl:fl(e,t)?w`<g class="jd__botao">${(e=>w`<circle r="9" fill="#2a7d2f"></circle>
    <path d="M0 -8 C6 -4 6 4 0 7 C-6 4 -6 -4 0 -8 Z" fill=${bl[xl(e)]}></path>
    <path d="M-7 1 C-5 8 5 8 7 1 C4 4 2 3 0 0 C-2 3 -4 4 -7 1 Z" fill="#57c04f"></path>`)(t)}</g><g class="jd__flor">${Sl(t)}</g>`:T}
  </g>`}(e,r,i.get(r),a,t))}
    </svg>
    ${a?B(`O jardim floriu!`,`Em ${A(e.segundos)}${sx?`, o seu melhor tempo`:``}.`,`Regar outro`,()=>ux(e.nivel,t),{jogo:`jardim`,texto:`Fiz as ${o.length} flores do Jardim abrirem no ${z8[e.nivel]} em ${A(e.segundos)}.`}):C`<p class="jg__aviso jg__largura" role="status">${ox}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>dx(e,()=>function(e){let t=e.historico.pop();t!==void 0&&(e.giros[t]=e.giros[t]-1)}(e),t),{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=null;dx(e,()=>{n=function(e){let t=e.ordem.find(t=>ll(e,t)!==e.canos[t]);if(t===void 0)return null;for(;ll(e,t)!==e.canos[t];)e.giros[t]=e.giros[t]+1;return e.presos.includes(t)||e.presos.push(t),e.historico=e.historico.filter(e=>e!==t),e.dicas+=1,t}(e)},t),ax=n,ox=`Este ficou no lugar certo, e preso.`}(e,t))}
            </div>`}
  </main>`}(n,t)},esquecer:lx,bater:()=>{let e=L8();return e===null||dl(e)?!1:(e.segundos+=1,R8(e),!0)},tecla:(e,t)=>{let n=L8(),r=document.activeElement?.closest(`[data-casa]`);if(n===null||!r)return!1;let i=Number(r.dataset.casa);if(e===`Enter`||e===` `)fx(n,i,t);else if(e.toLowerCase()===`p`)px(n,i,t);else return!1;return!0}},_x=`jogos_kobijong_partida`,vx=`jogos_kobijong_opcoes`,yx=`jogos_kobijong_tempos`,bx={relogio:!0,marcarPresas:!0,fundo:`musgo`},xx=()=>O(_x),Sx=e=>k(_x,e),Cx=()=>({...bx,...O(vx)});function wx(e){return new Set(e.fora.flat())}function Tx(e){return e.faces.length-e.fora.length*2}function Ex(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function Dx(e,t){return e.flatMap((n,r)=>Ex(e,t,r)?[r]:[])}function Ox(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function kx(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=Dx(e,r);if(t.length<2)break;let a=[Ox(t,n),Ox(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function Ax(e,t){let n=new Map;for(let r of Dx(e,wx(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function jx(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var Mx=jx([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),Nx=jx([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),Px=jx([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),Fx=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:Mx},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:Nx},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:Px}];function Ix(e){let t=Fx.find(t=>t.id===e)??Fx[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var Lx=null,Rx=[],zx=``,e5=!1;function t5(){Lx=null,Rx=[],zx=``,e5=!1}function n5(e,t){let{mesa:n}=function(e,t){let n=kx(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(Ox(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}(Ix(e).posicoes,Math.random);Sx({tabuleiro:e,mesa:n,segundos:0}),t5(),b(`kobijong/jogar`),t()}var r5=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],i5=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]],a5=`jogos_ladrilhos_partida`,o5=`jogos_ladrilhos_recordes`,s5=()=>O(a5),c5=e=>k(a5,e),l5=[[`#`,[3,1,1]],[`##`,[6,3,2]],[`###`,[6,5,4]],[`##/#.`,[6,5,3]],[`##/##`,[5,5,4]],[`####`,[3,5,5]],[`###/#..`,[3,4,5]],[`###/..#`,[3,4,5]],[`###/.#.`,[2,4,5]],[`##./.##`,[1,3,4]],[`.##/##.`,[1,3,4]],[`#####`,[0,3,5]],[`###/###`,[0,3,5]],[`###/#../#..`,[0,3,5]],[`###/###/###`,[0,2,4]],[`###/.#./.#.`,[0,0,2]],[`.#./###/.#.`,[0,0,2]]],u5=e=>Array.from({length:e[0]?.length??0},(t,n)=>e.map(e=>e[n]).reverse().join(``));function d5(e){let t=e.split(`/`),n=t.flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[t*8+n]:[]));return{largura:t[0]?.length??0,altura:t.length,casas:n}}var f5=l5.map(([e])=>function(e){let t=new Set,n=e.split(`/`);for(let e=0;e<4;e+=1)t.add(n.join(`/`)),n=u5(n);return[...t]}(e).map(d5)),p5=f5.flat(),m5=0,h5=e=>p5[e];function g5(e,t,n){let{largura:r,altura:i,casas:a}=h5(t);return n%8+r>8||Math.floor(n/8)+i>8?!1:a.every(t=>e[n+t]===0)}function _5(e,t){let n=[];for(let r=0;r<64;r+=1)g5(e,t,r)&&n.push(r);return n}function v5(e){let t=new Set,n=0;for(let r=0;r<8;r+=1){let i=Array.from({length:8},(e,t)=>r*8+t),a=Array.from({length:8},(e,t)=>t*8+r);for(let r of[i,a])if(!r.some(t=>e[t]===0)){n+=1;for(let e of r)t.add(e)}}return{casas:[...t],fileiras:n}}function y5(e,t,n,r){let i=[...e];for(let e of h5(t).casas)i[n+e]=r;return i}function b5(e){let{casas:t,fileiras:n}=v5(e);for(let n of t)e[n]=0;return n}var x5=1500;function S5(e,t){let n=0,r=(e,t)=>{if(t.length===0)return!0;for(let[i,a]of t.entries()){if(t.indexOf(a)<i)continue;let o=t.filter((e,t)=>t!==i);for(let t of _5(e,a)){if(o.length===0)return!0;if((n+=1)>x5)return!1;let i=y5(e,a,t,1);if(b5(i),r(i,o))return!0}}return!1};return r(e,t)}function C5(e,t){let n={facil:0,medio:1,dificil:2}[e],r=l5.map(([,e])=>e[n]),i=M(r.reduce((e,t)=>e+t,0),t)+1,a=f5[r.findIndex(e=>(i-=e)<=0)];return p5.indexOf(a[M(a.length,t)])}var w5=12;function T5(e,t,n){for(let r=0;;r+=1){let i=Math.floor(r/w5),a=Array.from({length:3},(e,r)=>r<i?m5:C5(t,n));if(!(i<3&&!S5(e,a)))return a.map(e=>({forma:e,cor:1+M(6,n)}))}}function E5(e,{i:t,casa:n},r){let i=e.mao[t];if(e.acabou||!i||!g5(e.parede,i.forma,n))return null;let a=y5(e.parede,i.forma,n,i.cor),{casas:o,fileiras:s}=v5(a),c=o.map(e=>({casa:e,cor:a[e]}));for(let e of o)a[e]=0;let l=s>0&&a.every(e=>e===0);e.sequencia=s>0?Math.min(e.sequencia+1,5):0;let u=h5(i.forma).casas.length+5*s*(s+1)*e.sequencia+(l?100:0);return e.pontos+=u,e.parede=a,e.mao[t]=null,e.mao.every(e=>e===null)&&(e.mao=T5(a,e.nivel,r)),e.acabou=!e.mao.some(e=>e!==null&&_5(a,e.forma).length>0),{saem:c,fileiras:s,pontos:u,limpou:l}}var D5={facil:{nome:`Fácil`,detalhe:`peças pequenas`},medio:{nome:`Médio`,detalhe:`de todo tamanho`},dificil:{nome:`Difícil`,detalhe:`peças grandes`}},H=12,O5=8*H,k5=4,A5=O5+22,j5=O5/3,M5=O5+8,N5=A5+20+k5,P5=({largura:e,altura:t})=>Math.min(.72,(j5-3)/(Math.max(e,t)*H)),F5=12,I5=3,L5=1.1,R5=700,z5=null,e7=null,t7=null,n7=null,r7=null,i7,a7=``,o7=!1;function s7(){r7=n7=t7=e7=z5=null,clearTimeout(i7),a7=``,o7=!1}function c7(e,t){c5(function(e,t){let n=Array.from({length:64},()=>0);return{nivel:e,parede:n,mao:T5(n,e,t),pontos:0,sequencia:0,dicas:3,acabou:!1}}(e,Math.random)),s7(),b(`ladrilhos/jogar`),t()}var l7=e=>p5[e.forma];function u7(e,t,n){let r=E5(e,t,Math.random);if(r===null)return;let i=(r7?.vez??0)+1;n7=t7=e7=null,a7=function(e,t){if(e.limpou)return`Parede limpa! Mais ${e.pontos} pontos.`;if(e.fileiras===0)return``;let n=t.sequencia>1?` Sequência de ${t.sequencia}!`:``;return`${N(e.fileiras,`fileira`,`fileiras`)}: mais ${e.pontos} pontos.${n}`}(r,e),r7={...r,vez:i},clearTimeout(i7),i7=setTimeout(()=>{r7=null,n()},R5),e.acabou&&(o7=Ic(o5,e.nivel,e.pontos)),(o7||r.limpou)&&I(),c5(e),n()}function d7(e,t,n,r){let i=e.mao[t];if(!i)return null;let{largura:a,altura:o}=l7(i),s=n/H-a/2,c=r/H-o/2,l=null,u=L5;for(let n of _5(e.parede,i.forma)){let e=Math.hypot(n%8-s,Math.floor(n/8)-c);e>=u||(u=e,l={i:t,casa:n})}return l}function f7(e){let t=e.currentTarget.getBoundingClientRect(),n=M5/t.width;return[(e.clientX-t.left)*n-k5,(e.clientY-t.top)*n-k5]}var p7=(e,t)=>((e,t,n)=>w`<use href=${`#lj-${e}`} transform=${`translate(${t} ${n}) scale(${H/100})`}></use>`)(e,(t%8+.5)*H,(Math.floor(t/8)+.5)*H);function m7(e){let{largura:t,altura:n,casas:r}=l7(e);return w`<g transform=${`translate(${-t*H/2} ${-n*H/2})`}>
    ${r.map(t=>p7(e.cor,t))}</g>`}var h7=e=>w`${e.saem.map(({casa:e,cor:t})=>w`<g class="lj__sai" style=${`--espera:${(e%8+Math.floor(e/8))*18}ms`}
        >${p7(t,e)}</g>`)}${e.fileiras===0?T:w`<text class="lj__ganho" x=${O5/2} y=${O5/2}>+${e.pontos}</text>`}`,g7=Array.from({length:64},(e,t)=>w`<rect class="lj__vazia" x=${t%8*H+.4}
    y=${Math.floor(t/8)*H+.4} width=${11.2} height=${11.2} rx="1.8"></rect>`),_7={id:`ladrilhos`,nome:`Ladrilhos`,frase:`Encaixe as peças na parede e feche fileiras inteiras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?s5():null;return n===null?function(e){let t=s5(),n=j(o5);return R({jogo:`ladrilhos`,classe:`lj`,nome:`Ladrilhos`,regra:`Arraste as peças para a parede. A fileira cheia sai, deitada ou em pé, e abre espaço. Complete várias de uma vez, ou em jogadas seguidas, para valer mais. As peças não viram, e acaba quando nenhuma cabe.`,continuar:t!==null&&!t.acabou&&t.pontos>0?{href:`#/ladrilhos/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:Object.keys(D5).map(t=>{let r=n[t];return{id:t,nome:D5[t].nome,detalhe:r===void 0?D5[t].detalhe:`recorde: ${r}`,escolher:()=>c7(t,e)}})})}(t):function(e,t){let n=z5?.andou?z5:null,r=n===null?null:e.mao[n.i],i=n===null?e7===null||t7===null?n7:{i:e7,casa:t7}:d7(e,n.i,n.x,n.y),a=e.parede.filter(e=>e!==0).length;return C`<main class="jg lj" data-jogo="ladrilhos">
    ${L(`#/ladrilhos`,`Menu`,`${e.pontos} pontos`,e.sequencia>1?C`<span class="lj__sequencia">×${e.sequencia}</span>`:T)}
    <svg
      class="lj__quadro jg__toque"
      style=${`--razao:${M5/N5}`}
      viewBox="${-4} ${-4} ${M5} ${N5}"
      role="img"
      aria-label=${`A parede: ${a} de 64 casas com ladrilho.`}
      data-ocupadas=${a}
      @pointerdown=${n=>function(e,t,n){if(e.acabou||t.button!==0||!t.isPrimary)return;let[r,i]=f7(t);if(i>O5+k5){let n=Math.min(Math.max(Math.floor(r/j5),0),2);if(!e.mao[n])return;t.currentTarget.setPointerCapture(t.pointerId),z5={i:n,x0:r,y0:i,x:r,y:i,andou:!1};return}if(e7===null){a7=`Arraste uma peça do balcão até a parede.`,n();return}let a=function(e,t,n){let r=n7===null?null:e.mao[n7.i];if(n7===null||!r||n7.i!==e7)return null;let{largura:i,altura:a}=l7(r),o=Math.floor(t/H)-n7.casa%8,s=Math.floor(n/H)-Math.floor(n7.casa/8);return o>=0&&s>=0&&o<i&&s<a?n7:null}(e,r,i)??d7(e,e7,r,i);a===null?(a7=`Aí esta peça não cabe.`,n()):u7(e,a,n)}(e,n,t)}
      @pointermove=${n=>function(e,t,n){let r=z5===null?null:e.mao[z5.i];if(z5===null||!r||!t.isPrimary)return;let[i,a]=f7(t),o=z5.andou||Math.hypot(i-z5.x0,a-z5.y0)>I5;o&&(n7=t7=e7=null,a7=``),z5={...z5,andou:o,x:i,y:((e,t,n)=>n.pointerType===`mouse`?t:t-F5-l7(e).altura*H/2)(r,a,t)},n()}(e,n,t)}
      @pointerup=${()=>function(e,t){let n=z5;if(z5=null,n!==null){if(!n.andou)e7=e7===n.i?null:n.i,n7=t7=null,a7=e7===null?``:`Agora toque na parede, ou arraste a peça até lá.`;else{let r=d7(e,n.i,n.x,n.y);if(r!==null){u7(e,r,t);return}}t()}}(e,t)}
      @pointercancel=${()=>{z5=null,t()}}
    >
      <defs>${S1([],()=>Tl.map((e,t)=>w`<g id=${`lj-${t+1}`}>${e}</g>`))}</defs>
      <rect class="lj__moldura" x="-3" y="-3" width=${O5+6} height=${O5+6} rx="4"></rect>
      ${g7}${e.parede.map((e,t)=>e===0?T:p7(e,t))}
      ${function(e,t,n){if(t===null||!n)return T;let{largura:r,altura:i,casas:a}=l7(n),o=t.casa%8*H,s=Math.floor(t.casa/8)*H,c=g5(e.parede,n.forma,t.casa);return w`${(c?v5(y5(e.parede,n.forma,t.casa,n.cor)).casas:[]).map(e=>w`<rect class="lj__cheia" x=${e%8*H} y=${Math.floor(e/8)*H}
      width=${H} height=${H}></rect>`)}
  <g class="lj__sombra" data-casa=${t.casa} ?data-dica=${t===n7} ?data-nao=${!c}
    transform=${`translate(${o} ${s})`}>
    <rect class="lj__alvo" width=${r*H} height=${i*H}></rect>
    ${a.map(e=>p7(n.cor,e))}
  </g>`}(e,i,i===null?null:e.mao[i.i])}
      ${r7===null||Dh()?T:Pr(r7.vez,h7(r7))}
      <rect class="lj__balcao" x="-3" y=${O5+5} width=${O5+6} height="35" rx="4"></rect>
      ${e.mao.map((t,r)=>{if(t===null||n!==null&&n.i===r)return T;let i=(r+.5)*j5;return w`<g class="lj__peca" data-i=${r} ?data-escolhida=${e7===r}
          ?data-presa=${_5(e.parede,t.forma).length===0}>
          <rect class="lj__vaga" x=${i-j5/2+1} y=${A5-15.5} width=${j5-2} height="32" rx="4"></rect>
          <g transform=${`translate(${i} ${A5+.5}) scale(${P5(l7(t))})`}>${m7(t)}</g></g>`})}
      ${n===null||!r?T:w`<g class="lj__levada" transform=${`translate(${n.x} ${n.y})`}>${m7(r)}</g>`}
    </svg>
    ${e.acabou?B(`Não cabe mais nenhuma`,`${e.pontos} pontos${o7?`, o seu recorde`:``}.`,`De novo`,()=>c7(e.nivel,t),{jogo:`ladrilhos`,texto:`Fiz ${e.pontos} pontos nos Ladrilhos, no ${D5[e.nivel].nome}.`}):C`<p class="jg__aviso jg__largura" role="status">${a7}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dicas===0?`As dicas acabaram`:`Dica (${e.dicas})`,()=>function(e,t){(n7=function(e){let t=e.mao.flatMap((t,n)=>t===null?[]:_5(e.parede,t.forma).map(r=>{let i=y5(e.parede,t.forma,r,1),a=b5(i),o=i.filter(e=>e!==0).length;return{i:n,casa:r,parede:i,nota:a*6-function(e){let t=0;for(let n=0;n<64;n+=1){let r=e[n]===0;n%8<7&&r!==(e[n+1]===0)&&(t+=1),n<56&&r!==(e[n+8]===0)&&(t+=1)}return t}(i)-o/2}}));t.sort((e,t)=>t.nota-e.nota);let n=t.find(({i:t,parede:n})=>S5(n,e.mao.flatMap((e,n)=>e===null||n===t?[]:[e.forma])))??t[0];return n===void 0?null:{i:n.i,casa:n.casa}}(e))!==null&&(e7=n7.i,t7=null,--e.dicas,a7=`Toque na sombra, e a peça vai para lá.`,c5(e),t())}(e,t),{desligado:e.dicas===0})}
            </div>`}
  </main>`}(n,t)},esquecer:s7,tecla:function(e,t){let n=s5();if(n===null||n.acabou)return!1;let r=Number(e)-1;if(e!==` `&&Number.isInteger(r)&&n.mao[r])return e7=r,n7=null,t7=_5(n.parede,n.mao[r].forma)[0]??0,t(),!0;let i=e7===null?null:n.mao[e7];if(e7===null||!i)return!1;let a=t7??n7?.casa??0,o=vh(e);if(o!==null){let{largura:e,altura:n}=l7(i),r=gh(a,o,8,8)??a;return t7=r%8+e<=8&&Math.floor(r/8)+n<=8?r:a,n7=null,t(),!0}return e!==`Enter`&&e!==` `||document.activeElement?.matches(`a, button`)?!1:(g5(n.parede,i.forma,a)?u7(n,{i:e7,casa:a},t):(a7=`Aí esta peça não cabe.`,t()),!0)}},v7=`jogos_mancala_partida`,y7=`jogos_mancala_vitorias`,b7=()=>O(v7),x7=e=>k(v7,e),S7=14,U=e=>e===0?6:13,C7=e=>Array.from({length:6},(t,n)=>n+(e===0?0:7)),w7=e=>+(e===0),T7=e=>12-e,E7=e=>({modo:e,lugares:Array.from({length:S7},(e,t)=>t===U(0)||t===U(1)?[]:Array.from({length:4},(e,n)=>(t-+(t>6))*4+n)),vez:0,acabou:!1,ultima:null,historico:[]}),D7=(e,t)=>(e.lugares[U(t)]??[]).length,O7=(e,t)=>!e.acabou&&C7(e.vez).includes(t)&&(e.lugares[t]??[]).length>0;function k7(e){let t=D7(e,0)-D7(e,1);return t===0?null:t>0?0:1}var A7=e=>e.lugares.map(e=>e.length);function j7(e,t,n){let r=[...e],i=U(w7(n)),a=r[t],o=t;for(r[t]=0;a>0;)(o=(o+1)%S7)!==i&&(r[o]=r[o]+1,--a);let s=n===0?0:7,c=U(n);if(o>=s&&o<s+6&&r[o]===1){let e=T7(o);r[e]>0&&(r[c]=r[c]+1+r[e],r[o]=0,r[e]=0)}let l=0,u=0;for(let e=0;e<6;e+=1)l+=r[e],u+=r[e+6+1];if(l>0&&u>0)return{contas:r,vez:o===c?n:w7(n)};r[6]+=l,r[13]+=u;for(let e=0;e<6;e+=1)r[e]=0,r[e+6+1]=0;return{contas:r,vez:null}}function M7(e,t,n,r,i,a){a.nos+=1;let o=e[6]-e[13];if(t===null)return o*100;if(n<=0||a.nos>a.teto)return o;let s=t===0?0:7,c=t===0?-1/0:1/0,[l,u]=[r,i];for(let r=5;r>=0;--r){let i=s+r;if(e[i]===0)continue;let o=j7(e,i,t),d=M7(o.contas,o.vez,n-1,l,u,a);if(t===0?(c=Math.max(c,d),l=Math.max(l,c)):(c=Math.min(c,d),u=Math.min(u,c)),l>=u)break}return c}var N7=.5,P7={facil:1,medio:3},F7=6e4,I7=16;function L7(e,t,n,r,i){let a=t===0?1:-1,o=null,s=-1/0;for(let c of n){let n=j7(e,c,t),l=a*M7(n.contas,n.vez,r-1,-1/0,1/0,i);if(i.nos>i.teto)return null;l>s&&([o,s]=[c,l])}return o}function R7(e,t,n,r){let i=C7(t).filter(t=>e[t]!==0);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<N7)return o[0]??null;let s={nos:0,teto:F7};if(n!==`dificil`)return L7(e,t,o,P7[n],s);let c=o[0]??null;for(let n=2;n<=I7;n+=1){let r=L7(e,t,o,n,s);if(r===null)break;c=r}return c}var z7={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},e9=220,t9=44,n9=74,r9=n9+t9*6+66,i9=62,a9=158,o9=230,s9=650,c9=null,l9,u9,d9=null,f9=``;function p9(){clearTimeout(l9),clearTimeout(u9),u9=void 0,d9=c9=null,f9=``}function m9(e,t){x7(E7(e)),p9(),b(`mancala/jogar`),t()}var h9=e=>e.modo!==`dupla`&&e.vez===1,g9=e=>{if(e===U(0))return[e9/2,r9-33];if(e===U(1))return[e9/2,33];let[t,n]=e<6?[i9,e]:[a9,12-e];return[t,n9+t9*(n+.5)]},_9=(e,t)=>e.modo===`dupla`?t===0?`O lado esquerdo`:`O lado direito`:`O Elefante`;function v9(e,t,n){let r=e.vez,i=e.lugares,a=function(e,t){if(!O7(e,t))return null;let n=e.vez;e.historico.push({lugares:e.lugares,vez:n});let r=e.lugares.map(e=>[...e]),i=r[t];r[t]=[];let a=function(e,t,n){let r=U(w7(n)),i=[];for(let n=e;i.length<t;)(n=(n+1)%S7)!==r&&i.push(n);return i}(t,i.length,n);i.forEach((e,t)=>r[a[t]]?.push(e));let o=a.at(-1),s=r[U(n)],c=T7(o),l=null;if(C7(n).includes(o)&&r[o]?.length===1&&(r[c]??[]).length>0){l=[o,c];for(let e of l)s.push(...r[e]),r[e]=[]}let u=[0,1].some(e=>C7(e).every(e=>r[e]?.length===0));if(u)for(let e of[0,1])for(let t of C7(e))r[U(e)]?.push(...r[t]),r[t]=[];let d=!u&&o===U(n);return e.lugares=r,e.acabou=u,e.ultima=t,d||(e.vez=w7(n)),{cova:t,caminho:a,repete:d,tomou:l,varreu:u}}(e,t);if(a===null)return;d9=null,f9=``;let o=e.acabou&&k7(e)===0&&e.modo!==`dupla`;if(o){let t=j(y7);k(y7,{...t,[e.modo]:(t[e.modo]??0)+1})}x7(e);let s=function(e,t,n){let r=e.map(e=>[...e]),i=r[t.cova];r[t.cova]=[];let a=e=>({lugares:r.map(e=>[...e]),mao:[...i],sobre:e}),o=[a(t.cova)];for(let e of t.caminho)r[e]?.push(i.shift()),o.push(a(e));if(t.tomou!==null){for(let e of t.tomou)r[U(n)]?.push(...r[e]),r[e]=[];o.push(a(U(n)),a(U(n)))}return o}(i,a,r),c=a.tomou===null?0:(s.at(-1)?.lugares[U(r)]??[]).length-(s.at(-3)?.lugares[U(r)]??[]).length,l=()=>{c9=null,f9=function(e,t,n,r){let i=n===0&&e.modo!==`dupla`;if(t.tomou!==null){let t=N(r,`semente`,`sementes`);return i?`Você levou ${t}!`:`${_9(e,n)} levou ${t}.`}return t.repete?i?`Caiu no seu pote: jogue de novo!`:`${_9(e,n)} joga de novo.`:``}(e,a,r,c),(o||e.acabou&&e.modo===`dupla`&&k7(e)!==null)&&I(),n()};if(Dh()){l();return}let u=e=>{(c9=s[e]??null)===null?l():(n(),l9=setTimeout(()=>u(e+1),o9))};u(0)}function y9(e,t,n){e.acabou||c9!==null||h9(e)||(O7(e,t)?v9(e,t,n):(f9=C7(e.vez).includes(t)?`Esta cova está vazia.`:`As suas covas são as da ${e.vez===0?`esquerda`:`direita`}.`,n()))}var b9=w`<rect x="2" y="6" width=${216} height=${r9-6} rx="34" fill="#7a3f14"></rect>
  <rect x="2" y="1" width=${216} height=${r9-8} rx="34" fill="#c97a35"></rect>
  <path d="M12 60 V300 M20 44 V330 M200 44 V330 M208 70 V290 M104 90 V320 M116 100 V300" stroke="#b56a29"
    stroke-width="2.5" stroke-linecap="round" fill="none"></path>
  <path class="mc__rumo" d="M110 176 v60 m-8 -9 l8 9 l8 -9"></path>`;function x9(e,t){let[n,r]=g9(U(e));return w`<g data-pote=${e} data-quantas=${t}>
    <rect class="mc__beira" data-lado=${e} x=${n-74} y=${r-25} width="148" height="50" rx="25"></rect>
    <rect class="mc__fundo" x=${n-70} y=${r-20} width="140" height="42" rx="21"></rect>
  </g>`}var S9={id:`mancala`,nome:`Mancala`,frase:`Semeie cova a cova e encha o pote antes do Elefante.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?b7():null;return n===null?function(e){let t=b7(),n=j(y7);return R({jogo:`mancala`,classe:`mc`,nome:`Mancala`,regra:`Toque numa cova sua: as sementes dela caem uma a uma nas seguintes e no seu pote. Se a última cair no pote, você joga de novo. Se cair numa cova sua que estava vazia, leva essa e as da cova em frente. Ganha quem juntar mais.`,continuar:t!==null&&!t.acabou&&t.historico.length>0?{href:`#/mancala/jogar`,texto:`Continuar: ${z7[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(z7).map(t=>{let r=n[t]??0,i=r===0?`o Elefante`:N(r,`vitória`,`vitórias`);return{id:t,nome:z7[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>m9(t,e)}})})}(t):function(e,t){{let n=e,r=t;!n.acabou&&h9(n)&&c9===null&&u9===void 0&&(u9=setTimeout(()=>{if(u9=void 0,n.modo===`dupla`)return;let e=R7(A7(n),n.vez,n.modo,Math.random);e!==null&&v9(n,e,r)},s9))}let n=c9?.lugares??e.lugares,r=e=>(n[e]??[]).length,i=e.acabou&&c9===null,a=c9===null&&!h9(e);return C`<main class="jg mc" data-jogo="mancala">
    ${L(`#/mancala`,`Menu`,z7[e.modo],`${r(U(0))} × ${r(U(1))}`)}
    <svg
      class="mc__tabuleiro"
      viewBox="0 0 ${e9} ${r9}"
      role="group"
      aria-label="O tabuleiro. As covas da esquerda descem para o pote de baixo, e as da direita sobem para o de cima."
      data-vez=${e.vez}
      ?data-ocupado=${c9!==null}
      @click=${n=>{let r=n.target.closest(`[data-cova]`);r!==null&&y9(e,Number(r.dataset.cova),t)}}
    >
      ${S1([],()=>b9)} ${x9(1,r(U(1)))} ${x9(0,r(U(0)))}
      ${n.map((t,n)=>n===U(0)||n===U(1)?T:function(e,t,n){let[r,i]=g9(t),a=t<6,o=c9===null&&!h9(e)&&O7(e,t),s=a?`da esquerda`:`da direita`,c=a?t+1:12-t+1;return w`<g class="mc__cova" role="button" tabindex=${o?0:-1} data-cova=${t} data-lado=${+!a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${d9===t}
      ?data-ultima=${e.ultima===t&&c9===null}
      aria-label=${`Cova ${c} ${s}: ${N(n,`semente`,`sementes`)}`}>
    <ellipse class="mc__beira" cx=${r} cy=${i} rx="36" ry="19.5"></ellipse>
    <ellipse class="mc__fundo" cx=${r} cy=${i+1} rx="32" ry="16.5"></ellipse>
    <text class="mc__conta" x=${a?15:205} y=${i+5}>${n}</text>
  </g>`}(e,n,r(n)))}
      ${function(e){let t=new Map;if((c9?.lugares??e.lugares).forEach((e,n)=>{let[r,i]=g9(n);e.forEach((e,a)=>{let[o,s]=function(e,t){let[n,r,i]=e===U(0)||e===U(1)?[26,52,15]:[11,23,10.5],a=t%n,o=Math.sqrt((a+.4)/n),s=a*2.4+e,c=Math.floor(t/n);return[Math.cos(s)*o*r+c*1.5,Math.sin(s)*o*i-c*2.5]}(n,a);t.set(e,[r+o,i+s,!1])})}),c9!==null){let[e,n]=g9(c9.sobre);c9.mao.forEach((r,i)=>{let a=i*2.4,o=3.6*Math.sqrt(i);t.set(r,[e+Math.cos(a)*o,n-15+Math.sin(a)*o,!0])})}return[...t.keys()].sort((e,t)=>e-t).map(e=>{let[n,r,i]=t.get(e);return w`<g class="mc__semente" ?data-mao=${i}
        style=${`transform:translate(${n.toFixed(1)}px,${r.toFixed(1)}px)`}>${kl(e)}</g>`})}(e)}
      <g class="mc__placa" transform=${`translate(196 33)`}>
        <text class="mc__conta" y="5">${r(U(1))}</text>
      </g>
      <g class="mc__placa" transform=${`translate(24 ${r9-33})`}>
        <text class="mc__conta" y="5">${r(U(0))}</text>
      </g>
      ${e.modo===`dupla`?T:w`<g class="mc__elefante" ?data-pensa=${h9(e)&&!e.acabou} transform="translate(25 27) scale(0.44)"
              >${Dl}</g>`}
    </svg>
    ${i?function(e,t){let[n,r]=[D7(e,0),D7(e,1)],i=k7(e),a=`${Math.max(n,r)} sementes a ${Math.min(n,r)}.`,[o,s]=i===null?[`Empate`,`Vinte e quatro sementes para cada lado.`]:e.modo===`dupla`?[`${_9(e,i)} ganhou!`,a]:i===0?[`Você ganhou!`,a]:[`O Elefante ganhou`,`${a} Desfazer volta a última jogada, para tentar outro caminho.`];return B(o,s,`Jogar outra`,()=>m9(e.modo,t),i===0&&e.modo!==`dupla`?{jogo:`mancala`,texto:`Ganhei do Elefante na Mancala, no ${z7[e.modo]}: ${n} sementes a ${r}.`}:null)}(e,t):C`<p class="jg__aviso jg__largura" role="status">${c9===null?h9(e)?f9===``?`O Elefante está pensando…`:f9:f9===``?e.modo===`dupla`?`A vez é do lado ${e.vez===0?`esquerdo`:`direito`}.`:`A sua vez: as suas covas são as da esquerda.`:f9:``}</p>`}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{p9(),function(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.lugares=t.lugares,e.vez=t.vez,e.acabou=!1,e.ultima=null,e.modo===`dupla`||e.vez===0))return}}(e),x7(e),t()},{desligado:e.historico.length===0||e.acabou&&k7(e)===0})}
      ${z(`dica`,`Dica`,()=>{d9=R7(A7(e),e.vez,`dificil`,Math.random),f9=`Experimente a cova acesa.`,t()},{desligado:e.acabou||!a})}
    </div>
  </main>`}(n,t)},esquecer:p9,tecla:(e,t)=>{let n=b7();if(n===null)return!1;let r=Number(e);if(e!==` `&&Number.isInteger(r)&&r>=1&&r<=6)return y9(n,n.vez===0?r-1:12-r+1,t),!0;let i=document.activeElement?.closest(`[data-cova]`);return!i||e!==`Enter`&&e!==` `?!1:(y9(n,Number(i.dataset.cova),t),!0)}},C9=`jogos_memoria_partida`,w9=`jogos_memoria_recordes`,T9=()=>O(C9),E9=e=>k(C9,e),D9={12:3,16:4,24:4},O9=e=>e.achadas.length===e.cartas.length;function k9(e){e.viradas.length===2&&(e.viradas=[])}var A9=1200,j9=!1,M9;function N9(){j9=!1,clearTimeout(M9)}function P9(e,t){E9(function(e,t,n){let r=Lc(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:Lc([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}(e,zg.length,Math.random)),N9(),b(`memoria/jogar`),t()}var F9={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?T9():null;return n===null?function(e){let t=T9(),n=j(w9);return R({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!O9(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(D9).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${N(r,`jogada`,`jogadas`)}`,escolher:()=>P9(t,e)}})})}(t):function(e,t){let n=D9[e.tamanho],r=e.cartas.length/n;return C`<main class="jg mm" data-jogo="memoria">
    ${L(`#/memoria`,`Menu`,N(e.jogadas,`jogada`,`jogadas`),A(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=zg[n];return C`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>function(e,t,n){if(O9(e))return;clearTimeout(M9);let r=e.achadas.length;(function(e,t){if(k9(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])})(e,t),O9(e)&&(j9=Fc(w9,e.tamanho,e.jogadas)),E9(e),e.viradas.length===2&&(M9=setTimeout(()=>{k9(e),E9(e),n()},A9)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{kh(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),O9(e)&&I()})}(e,r,t)}
        >
          ${a?Mh(o?.svg??``):oh}
        </button>`})}
    </div>
    ${O9(e)?B(`Todos os pares!`,`Em ${N(e.jogadas,`jogada`,`jogadas`)} e ${A(e.segundos)}${j9?`, o seu recorde`:``}.`,`Jogar outro`,()=>P9(e.tamanho,t),{jogo:`memoria`,texto:`Achei todos os pares da Memória em ${N(e.jogadas,`jogada`,`jogadas`)}, com ${e.cartas.length} cartas.`}):T}
  </main>`}(n,t)},esquecer:N9,bater:()=>{let e=T9();return e===null||O9(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,E9(e),!0)}},I9=`jogos_minas_partida`,L9=`jogos_minas_tempos`,R9=()=>O(I9),z9=e=>k(I9,e),eS={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},tS=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function nS(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var rS=e=>{let{largura:t,altura:n}=eS[e];return Array.from({length:t*n},(e,r)=>nS(r,t,n))};function iS(e,t){let{largura:n,altura:r}=eS[e.nivel],i=new Set(e.minas);return nS(t,n,r).filter(e=>i.has(e)).length}function aS(e,t,n){let{largura:r,altura:i}=eS[e],a=r*i,o=rS(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}var oS=e=>e.estado===`ganhou`||e.estado===`perdeu`;function sS(e,t){let{largura:n,altura:r,minas:i}=eS[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=nS(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}var cS={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},lS=400,uS=!1,dS=!1,fS,pS=!1;function mS(){clearTimeout(fS)}function hS(){dS=uS=!1,mS()}function gS(e,t){z9(tS(e)),hS(),b(`minas/jogar`),t()}function _S(e,t,n,r){oS(e)||(n?function(e,t){oS(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}(e,t):function(e,t,n){if(oS(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=function(e,t,n){let{largura:r,altura:i,minas:a}=eS[e],o=new Set([t,...nS(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=Lc(s,n).slice(0,a);if(aS(e,new Set(r),t))return r}}(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){sS(e,[t]);return}let{largura:r,altura:i}=eS[e.nivel],a=nS(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===iS(e,t)&&sS(e,a)}(e,t,Math.random),e.estado===`ganhou`&&(dS=Fc(L9,e.nivel,e.segundos),I()),z9(e),r())}var vS=C`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,yS=C`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`,bS={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?R9():null;return n===null?function(e){let t=R9(),n=j(L9);return R({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${cS[t.nivel]}`}:null,escolhas:Object.keys(eS).map(t=>{let r=n[t];return{id:t,nome:cS[t],detalhe:r===void 0?`${eS[t].minas} minas`:A(r),escolher:()=>gS(t,e)}})})}(t):function(e,t){let{largura:n,altura:r,minas:i}=eS[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return C`<main class="jg cm" data-jogo="minas">
    ${L(`#/minas`,`Menu`,`${i-o.size} minas`,A(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?iS(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return C`<button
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
          @pointerdown=${n=>{pS=!1,mS(),n.pointerType!==`mouse`&&(fS=setTimeout(()=>{pS=!0,_S(e,i,!0,t)},lS))}}
          @pointerup=${mS}
          @pointerleave=${mS}
          @pointercancel=${mS}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&_S(e,i,!0,t)}}
          @click=${()=>{pS||_S(e,i,uS&&!c,t),pS=!1}}
        >
          ${d?yS:u?vS:c&&l>0?l:T}
        </button>`})}
    </div>
    ${oS(e)?B(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${A(e.segundos)}${dS?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>gS(e.nivel,t),e.estado===`ganhou`?{jogo:`minas`,texto:`Limpei o Campo Minado no ${cS[e.nivel]} em ${A(e.segundos)}.`}:null):C`<div class="jg__acoes jg__largura">
            ${z(`bandeira`,`Pôr bandeiras`,()=>{uS=!uS,t()},{ligado:uS})}
          </div>`}
  </main>`}(n,t)},esquecer:hS,bater:()=>{let e=R9();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,z9(e),!0)}},xS=`jogos_minigolfe_partida`,SS=`jogos_minigolfe_recordes`,CS=e=>e!==null&&Fl[e.campo]?.buracos[e.qual]!==void 0&&Array.isArray(e.tacadas)&&e.tacadas.length===e.qual+1&&Number.isFinite(e.bola?.x+e.bola?.y);function wS(){let e=O(xS);return CS(e)?e:null}function TS(e){let t=e.bola.vx===0&&e.bola.vy===0,[n,r]=t?[e.bola.x,e.bola.y]:e.de,i=!t&&(e.tacadas[e.qual]??0)>=10;k(xS,{...e,bola:{x:n,y:r,vx:0,vy:0},feito:i?`teto`:e.feito,rola:0,sobra:0})}var ES=4,DS=3,OS=.05,kS=160,AS=null,jS=null,MS=null,NS=null,PS=``,FS=!1,IS=null;function LS(){jS?.parar(),NS=MS=AS=jS=null,PS=``,FS=!1,IS=null}function RS(e,t){var n;LS(),TS((n=Fl[e].buracos[0],{campo:e,qual:0,tacadas:[0],bola:pu(n),de:n.saida,feito:null,tempo:0,rola:0,sobra:0})),b(`minigolfe/jogar`),t()}var zS={agua:`Caiu na água: mais uma tacada.`,toca:`Entrou na toca!`,cogumelo:`Boing!`,parou:``};function eC(e,t){PS=zS[t]??PS,t===`cogumelo`?IS={qual:(fu(e).cogumelos??[]).findIndex(([t,n])=>Math.hypot(e.bola.x-t,e.bola.y-n)<5+Il+1),falta:kS}:t!==`toca`&&(gu(e)&&(FS=Fc(SS,e.campo,_u(e))),(FS||t===`caiu`&&e.tacadas[e.qual]===1)&&I(),TS(e))}function tC(e,t,n){MS=null,PS=``,function(e,t,n){return mu(e)||e.feito!==null?!1:(e.tacadas[e.qual]=(e.tacadas[e.qual]??0)+1,e.de=[e.bola.x,e.bola.y],[e.bola.vx,e.bola.vy]=ku(t,n),e.rola=0,!0)}(e,t.rumo,t.forca)&&TS(e),n()}var nC=e=>e.feito===null&&!mu(e);function rC(e,t,n,r){NS?.id===t.pointerId&&(NS=null,n&&MS!==null?tC(e,MS,r):(MS=null,r()))}function iC(e){let t=wS(),n=j(SS);return R({jogo:`minigolfe`,classe:`mg`,nome:`Minigolfe`,regra:`Puxe para trás, em qualquer lugar da tela, e solte: quanto mais longe, mais forte. Leve a bola ao buraco da bandeira com o mínimo de tacadas. São seis buracos por campo.`,continuar:t!==null&&!gu(t)&&_u(t)>0?{href:`#/minigolfe/jogar`,texto:`Continuar: ${Fl[t.campo].nome}, buraco ${t.qual+1}`}:null,titulo:`Escolha o campo`,escolhas:Object.keys(Fl).map(t=>{let r=n[t];return{id:t,nome:Fl[t].nome,detalhe:r===void 0?`meta: ${vu(t)}`:`recorde: ${r}`,escolher:()=>RS(t,e)}})})}var aC=e=>(fu(e).moveis??[]).map(t=>{if(t.tipo===`catavento`){let n=Tu(t,e.tempo)*180/Math.PI;return w`<g transform=${`translate(${t.x} ${t.y}) rotate(${n})`}>${S1([t],()=>(e=>w`${[`#ff4f7b`,`#ffd83d`,`#3fa9f5`,`#ff9f1c`].map((t,n)=>w`<g transform=${`rotate(${n*90})`}><path d=${`M0 0 L${e*.45} 5 L${e} ${zl} Z`} fill=${t} opacity="0.45"></path>
      <line x2=${e} stroke=${t} stroke-width=${zl*2} stroke-linecap="round"></line></g>`)}<circle r="2.6" fill="#fff"></circle><circle r="1.2" fill="#ff4f7b"></circle>`)(t.r))}</g>`}let[n,r]=wu(t,e.tempo);return w`<g transform=${`translate(${n} ${r}) rotate(${Math.sin(e.tempo/90)*6})`}>${ld}</g>`}),oC=e=>(fu(e).cogumelos??[]).map(([e,t],n)=>w`<g transform=${`translate(${e} ${t}) scale(${IS?.qual===n?1.18:1})`}>${cd}</g>`),sC={id:`minigolfe`,nome:`Minigolfe`,frase:`Puxe, mire e solte: três campos, com água, ladeira e catavento.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?(AS??=wS())===null?iC(t):function(e,t){jS??=F_(e=>function(e,t){if(!(AS===null||!(e=>e.feito===null&&(mu(e)||(fu(e).moveis??[]).length>0))(AS)&&IS===null)){IS!==null&&(IS.falta-=e)<=0&&(IS=null);for(let t of Mu(AS,e))eC(AS,t);t()}}(e,t),t);let n=fu(e),r=Math.hypot(e.bola.x-n.buraco[0],e.bola.y-n.buraco[1])<14,i=PS!==``||!nC(e)||(e.tacadas[e.qual]??0)>0||e.qual>0?PS:`Puxe para trás e solte.`;return C`<main class="jg mg" data-jogo="minigolfe">
    ${L(`#/minigolfe`,`Menu`,n.nome,C`<span aria-label=${`Buraco ${e.qual+1} de ${du(e).length}`}
        >${e.qual+1} de ${du(e).length}</span
      >`)}
    <div
      class="mg__area jg__toque"
      @pointerdown=${t=>function(e,t){nC(e)&&NS===null&&t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),NS={id:t.pointerId,x:t.clientX,y:t.clientY})}(e,t)}
      @pointermove=${e=>function(e,t){if(NS?.id!==e.pointerId)return;let n=e.currentTarget.querySelector(`.mg__campo`);if(n===null)return;let r=100/n.getBoundingClientRect().width,[i,a]=[(NS.x-e.clientX)*r,(NS.y-e.clientY)*r],o=Math.hypot(i,a);MS=o<ES?null:{rumo:Math.atan2(a,i),forca:Math.min(1,(o-ES)/42)},t()}(e,t)}
      @pointerup=${n=>rC(e,n,!0,t)}
      @pointercancel=${n=>rC(e,n,!1,t)}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div
        class="mg__campo"
        role="img"
        aria-label=${`${n.nome}: ${mu(e)?`a bola está rolando`:`a bola está parada`}`}
        data-qual=${e.qual}
        data-tacadas=${e.tacadas[e.qual]??0}
        data-feito=${e.feito??T}
        ?data-rola=${mu(e)}
        ?data-mira=${MS!==null}
      >
        ${S1([e.campo,e.qual],()=>C`<svg viewBox="0 0 ${100} ${150}">${function(e,t){let n=Pu[t],r=Lu(e.cerca),i=`mg-listras-${t}`;return w`
    <defs>
      <pattern id=${i} width="100" height="16" patternUnits="userSpaceOnUse">
        <rect width="100" height="16" fill=${n.grama}></rect><rect width="100" height="8" fill=${n.listra}></rect>
      </pattern>
      <clipPath id="mg-gramado"><path d=${r}></path></clipPath>
    </defs>
    <rect width=${100} height=${150} fill=${n.fora}></rect>
    ${function(e,t){let n=Iu[t],r=[];for(let t=0;t<204;t+=1){let i=3+t%12*8.6+(ed(t+1)-.5)*5,a=4+Math.floor(t/12)*8.8+(ed(t+400)-.5)*5;if(ed(t+900)<.3||Ru(e,i,a)||!zu(e,i,a))continue;let o=n[Math.floor(ed(t+77)*n.length)];r.push(w`<g transform=${`translate(${i.toFixed(1)} ${a.toFixed(1)}) rotate(${Math.round(ed(t+5)*50-25)})`}>${o}</g>`)}return r}(e,t)}
    <path d=${r} transform="translate(0 2.4)" fill=${n.sombra} stroke=${n.sombra} stroke-width=${Rl*2}
      stroke-linejoin="round"></path>
    <path d=${r} fill=${`url(#${i})`}></path>
    <g clip-path="url(#mg-gramado)">
      ${(e.ladeiras??[]).map(ad)}${(e.areia??[]).map(rd)}${(e.agua??[]).map(id)}
    </g>
    <circle cx=${e.saida[0]} cy=${e.saida[1]} r="4.4" fill="#fff" opacity="0.45"></circle>
    ${(e.tocas??[]).map(({entra:e,sai:t})=>w`<g transform=${`translate(${e[0]} ${e[1]})`}>${od}</g>
        <g transform=${`translate(${t[0]} ${t[1]})`}>${sd}</g>`)}
    ${(e.blocos??[]).map(e=>{let t=Lu(e);return w`<path d=${t} transform="translate(0 2)" fill="#00000033" stroke="#00000033" stroke-width=${Rl*2}
          stroke-linejoin="round"></path>
        <path d=${t} fill=${n.brilho} stroke=${n.cerca} stroke-width=${Rl*2} stroke-linejoin="round"></path>`})}
    ${(e.canteiros??[]).map(e=>w`<circle cx=${e.x} cy=${e.y+2} r=${e.r} fill="#00000033"></circle>
        <g transform=${`translate(${e.x} ${e.y})`}>${function(e,t){if(e===`praia`)return w`<circle r=${t} fill="#f5333f"></circle><circle r=${t*.76} fill="#fff"></circle>
      <circle r=${t*.52} fill="#f5333f"></circle><circle r=${t*.3} fill="#ffe14d"></circle>
      <path d=${`M0 0 L${t*2.2} ${-t*.7} A${t*2.3} ${t*2.3} 0 0 1 ${t*2.2} ${t*.7} Z`} class="mg__facho"></path>`;if(e===`parque`)return w`${Array.from({length:8},(e,n)=>{let[r,i]=[n*Math.PI/4,(n+1)*Math.PI/4];return w`<path d=${`M0 0 L${Math.cos(r)*t} ${Math.sin(r)*t} A${t} ${t} 0 0 1 ${Math.cos(i)*t} ${Math.sin(i)*t} Z`}
        fill=${n%2==0?`#ff5d8f`:`#fff`}></path>`})}<circle r=${t*.24} fill="#ffd83d"></circle>`;let n=t>10?9:5;return w`<circle r=${t} fill="#b5642a"></circle><circle r=${t-1.4} fill="#2f9150"></circle>
    ${Array.from({length:n},(e,r)=>{let i=r/n*Math.PI*2,a=[`#ff7aa8`,`#ffffff`,`#ffb347`][r%3];return w`<g transform=${`translate(${Math.cos(i)*t*.62} ${Math.sin(i)*t*.62})`}>${Fu(a)}</g>`})}<g transform="scale(1.3)">${Fu(`#c79bff`)}</g>`}(t,e.r)}</g>`)}
    <path d=${r} fill="none" stroke=${n.cerca} stroke-width=${Rl*2} stroke-linejoin="round"></path>
    <path d=${r} fill="none" stroke=${n.brilho} stroke-width="0.9" stroke-linejoin="round" transform="translate(0 -0.5)"></path>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${Ll+.7} fill="#ffffffaa"></circle>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${Ll} fill="#1d1430"></circle>`}(n,e.campo)}</svg>`)}
        <svg viewBox="0 0 ${100} ${150}">
          ${oC(e)} ${aC(e)} ${MS===null?T:function(e,t){let n=`hsl(${Math.round(52-t.forca*52)} 100% ${Math.round(62-t.forca*8)}%)`,r=function(e,t,n,r){let i=fu(e),[a,o]=ku(t,n),s={x:e.bola.x,y:e.bola.y,vx:a,vy:o},c={...i,moveis:[]},l=[],u=0;for(let e=0;u<r&&e<1500;e+=1){let[e,t]=[s.x,s.y];if(Ou(s,c,0)!==null||s.vx===0&&s.vy===0)break;(u+=Math.hypot(s.x-e,s.y-t))>=(l.length+1)*5&&l.push([s.x,s.y])}return l}(e,t.rumo,t.forca,18+t.forca*42);return w`${r.map(([e,t],i)=>w`<circle class="mg__ponto" cx=${e} cy=${t} r=${1.5-i/r.length*.7} fill=${n}></circle>`)}
    <g transform=${`translate(${e.bola.x} ${e.bola.y}) rotate(${t.rumo*180/Math.PI})`}>${fd(t.forca)}</g>`}(e,MS)}
          ${e.feito===`caiu`?T:w`<g transform=${`translate(${e.bola.x} ${e.bola.y})`}>${dd}</g>`}
          <g class="mg__bandeira" ?data-perto=${r} transform=${`translate(${n.buraco[0]} ${n.buraco[1]})`}>
            ${ud}
          </g>
        </svg>
      </div>
    </div>
    ${function(e){return C`<ol class="mg__cartao jg__largura" aria-label="As tacadas em cada buraco">
    ${du(e).map((t,n)=>{let r=e.tacadas[n],i=n<e.qual||n===e.qual&&e.feito!==null;return C`<li
        ?data-agora=${n===e.qual}
        ?data-bom=${i&&(r??0)<=t.meta}
        aria-label=${`Buraco ${n+1}, meta ${t.meta}: ${r===void 0?`por jogar`:N(r,`tacada`,`tacadas`)}`}
      >
        <small>meta ${t.meta}</small><b>${r??`·`}</b>
      </li>`})}
  </ol>`}(e)}
    ${e.feito===null?C`<p class="jg__aviso mg__aviso jg__largura" role="status">${i}</p>`:function(e,t){let n=e.tacadas[e.qual]??0,{meta:r}=fu(e);if(gu(e)){let n=_u(e);return B(FS?`Recorde do campo!`:`Campo completo!`,`${N(n,`tacada`,`tacadas`)} nos seis buracos. A meta era ${vu(e.campo)}.`,`Jogar de novo`,()=>RS(e.campo,t),{jogo:`minigolfe`,texto:`Fiz os seis buracos do Minigolfe com ${N(n,`tacada`,`tacadas`)}. A meta era ${vu(e.campo)}.`})}return B(e.feito===`teto`?`Este fica para a próxima`:n===1?`De primeira!`:n<r?`Melhor que a meta!`:n===r?`Na meta!`:`Entrou!`,e.feito===`teto`?`Foram 10 tacadas, o máximo por buraco.`:`${N(n,`tacada`,`tacadas`)}. A meta era ${r}.`,`Próximo buraco`,()=>{var n;(n=e).feito===null||hu(n)||(n.qual+=1,n.tacadas.push(0),n.feito=null,n.bola=pu(fu(n)),n.de=fu(n).saida,n.rola=0),PS=``,TS(e),t()})}(e,t)}
  </main>`}(AS,t):iC(t),esquecer:LS,tecla:(e,t)=>{if(AS===null||!nC(AS))return!1;let n={ArrowLeft:-3,ArrowRight:DS}[e],r={ArrowUp:OS,ArrowDown:-.05}[e],[i,a]=fu(AS).buraco,o=MS??{rumo:Math.atan2(a-AS.bola.y,i-AS.bola.x),forca:.4};if(e===` `||e===`Enter`){if(MS===null)MS=o;else return tC(AS,MS,t),!0}else if(n!==void 0)MS={...o,rumo:o.rumo+n*Math.PI/180};else if(r!==void 0)MS={...o,forca:Math.min(1,Math.max(0,o.forca+r))};else return!1;return t(),!0}},cC=`jogos_paciencia_partida`,lC=`jogos_paciencia_tempos`,uC=()=>O(cC),dC=e=>k(cC,e),fC=[8,7,0],pC=e=>Math.floor(e/13),mC=e=>e%13,hC=e=>pC(e)%2==0,gC=12;function _C(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var vC=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function yC(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function bC(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&pC(r)===i&&e.bases[i]===mC(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?mC(r)===gC:hC(a)!==hC(r)&&mC(a)===mC(r)+1}function xC(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=yC(e,t,r);return i!==null&&bC(e,n,i)}function SC(e,t,n){if(!xC(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=yC(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var CC=e=>e.bases.every(e=>e===13);function wC(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+pC(n),1];if(xC(e,r))return r}return null}function TC(e,t){let n=mC(t),r=hC(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function EC(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function DC(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&mC(e.abertas[0])===gC);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+pC(s),1];if(xC(e,c)){if(TC(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!xC(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):mC(a[0])!==gC&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[pC(i)]===mC(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];xC(e,s)&&n.push({jogadas:[s,[t,9+pC(i),1]],peso:35})}}}for(let{carta:i,toques:a}of EC(e,t)){let o=Array.from({length:a},()=>fC),s=9+pC(i);if(bC(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&TC(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!bC(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var OC=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function kC(e,t,n){let r=new Set,i=[],a=e=>{if(CC(e))return!0;let o=OC(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of DC(e,t)){let r=vC(e);for(let e of n)SC(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var AC=400,jC=5e3,MC=e=>JSON.stringify(e),NC=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],PC=90,FC=8,IC=``,LC=null,RC=null,zC=!1,ew;function tw(){IC=``,RC=LC=null,zC=!1,clearTimeout(ew),ew=void 0,cw()}function nw(e,t){dC(function(e,t){for(;;){let n=Lc(Array.from({length:52},(e,t)=>t),t),r=_C(n);if(kC(r,e,AC)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}(e,Math.random)),tw(),b(`paciencia/jogar`),t()}function rw(e,t,n){CC(e.mesa)||(LC=null,IC=``,t===null||!(SC(e.mesa,e.compra,t)&&(e.feitas.push(t),1))?IC=`Esta carta ainda não tem para onde ir.`:CC(e.mesa)&&(e.dicas===0&&(zC=Fc(lC,String(e.compra),e.segundos)),I()),dC(e),n())}function iw(e){let t=uC(),n=t===null?null:wC(t.mesa);t===null||n===null?(ew=void 0,e()):(ew=setTimeout(()=>iw(e),PC),rw(t,n,e))}function aw(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${gd(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${gd(i)}: leve para a coluna vazia.`:`${gd(i)}: ponha sobre ${gd(a)}.`}var ow=null,sw=!1;function cw(){for(let e of ow?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);ow=null}var lw=e=>e?.closest(`[data-pilha]`)??null;function uw(e){if(ow?.andou)return;cw(),sw=!1;let t=e.target.closest(`[data-quantas]`),n=lw(t);if(t===null||n===null||e.button!==0||ew!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];ow={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function dw(e){if(ow===null)return;let t=e.clientX-ow.x,n=e.clientY-ow.y;if(!ow.andou){if(Math.hypot(t,n)<FC)return;ow.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of ow.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of ow.cartas)e.style.translate=`${t}px ${n}px`}var fw=e=>C`<b>${md[mC(e)]}${_d(pC(e))}</b>${_d(pC(e))}`,pw=(e,t=0)=>C`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${hC(e)}
    >${fw(e)}</span
  >`,mw=.14,hw=.3,gw=3.9,_w={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?uC():null;return n===null?function(e){let t=uC(),n=j(lC);return R({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!CC(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${NC.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:NC.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:A(a),escolher:()=>nw(t,e)}})})}(t):function(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=LC?.[0],s=LC?.[1],c=(n,r,i,a=0)=>C`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${gd(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${hC(n)}
      ?data-dica=${o===r&&i<=(LC?.[2]??0)}
      @click=${()=>{sw?sw=!1:ew===void 0&&rw(e,function(e,t,n){let r=yC(e,t,n);if(r===null)return null;let i=9+pC(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>xC(e,[t,r,n]));return u===void 0?null:[t,u,n]}(e.mesa,r,i),t)}}
    >
      ${fw(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return C`<main class="jg pc" data-jogo="paciencia">
    ${L(`#/paciencia`,`Menu`,N(e.feitas.length,`jogada`,`jogadas`),A(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${uw}
      @pointermove=${dw}
      @pointerup=${n=>function(e,t,n){if(ow===null)return;let{de:r,quantas:i,andou:a,cartas:o}=ow,s=o[0]?.getBoundingClientRect();if(cw(),!a||s===void 0)return;sw=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=lw(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(xC(t.mesa,s)){rw(t,s,n);return}}}(n,e,t)}
      @pointercancel=${cw}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return C`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${pd[t]?.nome}: ${N(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${_d(t)} ${e>1?pw(r-1):T}
            ${e>0?c(r,n,1):T}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>pw(e,(t+1-l.length)*u))}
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
          @click=${()=>rw(e,fC,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*mw+Math.max(0,t.length-1)*hw,i=Math.min(1,gw/Math.max(r,1));return C`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${N(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>C`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*mw*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*mw+a*hw)*i))}
          </div>`})}
      </div>
    </div>
    ${CC(e.mesa)?B(`Todas no lugar!`,`Em ${N(e.feitas.length,`jogada`,`jogadas`)} e ${A(e.segundos)}${zC?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>nw(e.compra,t),{jogo:`paciencia`,texto:`Subi todas as cartas da Paciência em ${A(e.segundos)}.`}):function(e,t){let n=ew!==void 0;return C`<p class="jg__aviso jg__largura" role="status">${IC}</p>
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{(function(e){e.feitas.pop(),e.mesa=_C(e.baralho);for(let t of e.feitas)SC(e.mesa,e.compra,t)})(e),LC=null,IC=``,dC(e),t()},{desligado:e.feitas.length===0||n})}
      ${z(`dica`,`Dica`,()=>function(e,t){let n=MC(e.mesa);RC?.has(n)||(RC=function(e){let t=kC(e.mesa,e.compra,jC);if(t===null)return null;let n=new Map,r=vC(e.mesa);for(let i of t)n.set(MC(r),i),SC(r,e.compra,i);return n}(e)),LC=RC?.get(n)??null,e.dicas+=1,IC=LC===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:aw(e,LC),dC(e),t()}(e,t),{desligado:n})}
      ${wC(e.mesa)===null?T:z(`subir`,`Subir todas`,()=>iw(t),{desligado:n})}
    </div>`}(e,t)}
  </main>`}(n,t)},esquecer:tw,bater:()=>{let e=uC();return e===null||e.feitas.length===0||CC(e.mesa)?!1:(e.segundos+=1,dC(e),!0)}},vw=e=>e.split(` `),yw={facil:vw(`gato pato sapo vaca foca galo lobo urso leão tatu boca dedo mesa sofá cama copo faca bule pote bolo pipa bola dado roda moto trem casa muro rede lago lama lixo lupa luva meia mala saia neve vela vaso flor rosa pera coco caju figo café suco sopa sino selo sala piso rolo rato rabo onda ilha mapa foto fogo fita gelo gota grão hora jogo lata mato moça mola olho pano pele pena poço raio ramo remo seda seta tela teto tubo vale vila alho arca arco anel aula aipo alvo amor beco bico bife boia bota cabo cano capa cera chão cola copa cuia dama doce duna eixo gado gema gola goma guia irmã isca jaca jipe juba lava leme loja maçã mico nave onça osso ouro pavê pião pino raia riso roça saco soja sono taça teia time toca vara viga xale zero ioiô robô bebê judô vovó`),medio:vw(`metrô amigo anzol areia arroz avião balão balde banco barco barro beijo bicho bloco blusa bolha bolso botão braço brisa burro cabra caixa calça calor caldo campo canal canoa canto carro carta cauda cerca cesta chave chuva cinto circo cobra coala colar conta coral corda coroa corpo couve cravo creme dança dente disco farol feira festa ficha filme fogão folha forno fruta funil gaita galho ganso garfo golfe gorro grade grama grilo grupo hotel jarra jaula lagoa lápis leite lenço letra limão linha livro lousa louça manga mamão manto metal milho moeda moita molho morro mundo museu navio ninho nuvem palco palha panda papel pasta pedal pedra peixe pente piano pilha pinha pista placa poeta pomar pomba ponte porco porta praia prato prego prima pulga pulso rádio rampa régua reino renda ritmo rocha ronco roupa sabão salsa salto samba selva sinal sítio sonho surfe tampa tango tarde tecla tênis terra tigre tinta torre torta touro trigo troca trono turma urubu vagem vagão vapor varal vento verão vidro viola zebra aluno bacia banho barba batom berço brejo buquê chalé chefe clube dupla fenda flora fonte garoa haste jegue lebre lince malha marca melão morsa nariz pavão pudim quati salão senha telha texto trave valsa vespa gruta potro túnel`),dificil:vw(`tromba abelha açúcar agenda agulha alface âncora árvore azeite baleia banana batata boneca botina brinco cabana cabelo cabide caneca caneta canela carona casaco castor cavalo cebola cereja chapéu cidade cinema coelho colete colher coluna concha cometa coruja dragão escada escola escova esfera espiga estojo estufa fábula faísca farofa feijão figura flauta gaveta geleia girafa goiaba gorila hélice jacaré janela jardim jiboia joelho jornal lancha leitão macaco maleta médico melado menino moinho muleta música novelo óculos orelha ovelha palito panela paçoca parede parque pastel patins pepino pérola peteca picolé pijama pintor pipoca pirata planta pomada queijo quadro raposa riacho sacola salada sapato semana sirene tambor tapete teatro tecido tijolo tomada tomate toalha trança tucano tulipa veludo viagem violão vulcão xadrez xícara cocada bigode bolero bombom broche bronze careta desejo diário enxada fivela folião garoto guache jaleco laptop oceano pincel rabeca rabada regata safira salsão soneca tabela tigela trator treino varejo vitral zangão`)},bw=`jogos_palpite_partida`,xw=`jogos_palpite_placar`,Sw=`jogos_palpite_recentes`,Cw=()=>O(bw),ww=e=>k(bw,e),Tw=e=>O(xw)?.[e]??{vitorias:0,seguidas:0},Ew=(e,t)=>k(xw,{...O(xw),[e]:t}),Dw=e=>O(Sw)?.[e]??[],Ow={facil:{letras:4,palpites:7},medio:{letras:5,palpites:6},dificil:{letras:6,palpites:6}},kw=e=>D0(e).toUpperCase();function Aw(e,t){let n=[...t].filter((t,n)=>t!==e[n]);return[...e].map((e,r)=>{if(e===t[r])return`certa`;let i=n.indexOf(e);return i<0?`fora`:(n.splice(i,1),`noutra`)})}var jw=e=>e.palpites.at(-1)===kw(e.palavra),Mw=e=>jw(e)||e.palpites.length>=Ow[e.nivel].palpites,Nw={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Pw={certa:`no lugar certo`,noutra:`em outro lugar`,fora:`não tem`},Fw=[`De primeira!`,`Que pontaria!`,`Muito bem!`,`Boa!`,`Na conta!`,`Ufa!`,`No último!`],Iw=[`QWERTYUIOP`,`ASDFGHJKL`,`ZXCVBNM`],Lw=400,Rw=170,zw=``,eT=null,tT,nT=0;function rT(){zw=``,eT=null,nT=0,clearTimeout(tT)}function iT(e,t){let n=function(e,t,n){let r=yw[e],i=r.filter(e=>!t.includes(e)),a=i.length>0?i:r;return{nivel:e,palavra:a[M(a.length,n)],palpites:[],rascunho:``,dica:null}}(e,Dw(e),Math.random);(function(e,t){let n=Math.floor(yw[e].length*2/3),r=[...Dw(e),t].slice(-n);k(Sw,{...O(Sw),[e]:r})})(e,n.palavra),ww(n),rT(),b(`palpite/jogar`),t()}function aT(e,t,n){if(Mw(e))return!1;if(t===`Enter`)return function(e,t){let n=e.rascunho.length<Ow[e.nivel].letras?`curto`:e.palpites.includes(e.rascunho)?`repetido`:(e.palpites.push(e.rascunho),e.rascunho=``,`valeu`);if(n!==`valeu`){nT+=1,zw=n===`curto`?`Faltam letras.`:`Este palpite você já deu.`,t();return}zw=``,Mw(e)&&Ew(e.nivel,function(e,t){return jw(t)?{vitorias:e.vitorias+1,seguidas:e.seguidas+ +(t.dica===null)}:{...e,seguidas:0}}(Tw(e.nivel),e)),ww(e);let r=()=>{eT=null,jw(e)&&I(),t()};clearTimeout(tT),Dh()?r():(eT=e.palpites.length-1,tT=setTimeout(r,Lw+Rw*Ow[e.nivel].letras),t())}(e,n),!0;if(t===`Backspace`)e.rascunho=e.rascunho.slice(0,-1);else if(!function(e,t){let n=kw(t);return Mw(e)||!/^[A-Z]$/.test(n)||e.rascunho.length>=Ow[e.nivel].letras?!1:(e.rascunho+=n,!0)}(e,t))return!1;return zw=``,ww(e),n(),!0}var oT=(e,t,n)=>C`<span class="pl__letra" data-marca=${t??T} aria-label=${n}>${e}</span>`,sT=(e,t,n)=>C`<li>${oT(e,t,`${e}, ${Pw[t]}`)} ${n}</li>`,cT={id:`palpite`,nome:`Palpite`,frase:`Descubra a palavra secreta pelas cores das letras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?Cw():null;return n===null?function(e){let t=Cw();return R({jogo:`palpite`,classe:`pl`,nome:`Palpite`,regra:`Há uma palavra secreta, sempre uma coisa do dia a dia. Dê um palpite do mesmo tamanho, e as cores contam o que você acertou. Não precisa pôr acento, e o cê vale por cê-cedilha.`,continuar:t!==null&&!Mw(t)&&t.palpites.length>0?{href:`#/palpite/jogar`,texto:`Continuar: ${Nw[t.nivel]}`}:null,escolhas:Object.keys(Ow).map(t=>{let{vitorias:n,seguidas:r}=Tw(t);return{id:t,nome:Nw[t],detalhe:`${Ow[t].letras} letras`,recorde:n===0?void 0:r>1?`${r} seguidas`:N(n,`vitória`,`vitórias`),escolher:()=>iT(t,e)}}),extra:C`<ul class="pl__legenda jg__largura">
      ${sT(`G`,`certa`,`A letra está no lugar certo.`)}
      ${sT(`A`,`noutra`,`A palavra tem a letra, mas em outro lugar.`)}
      ${sT(`T`,`fora`,`A palavra não tem a letra, ou não a tem outra vez.`)}
    </ul>`})}(t):function(e,t){let{letras:n,palpites:r}=Ow[e.nivel],i=Mw(e)&&eT===null;return C`<main class="jg pl" data-jogo="palpite">
    ${L(`#/palpite`,`Menu`,Nw[e.nivel],`${Math.min(e.palpites.length+1,r)} de ${r}`)}
    <div
      class="pl__palpites"
      style=${`--letras:${n};--linhas:${r}`}
      data-palpites=${e.palpites.length}
    >
      ${Array.from({length:r},(t,n)=>function(e,t){let{letras:n}=Ow[e.nivel],r=kw(e.palavra),i=e.palpites[t];if(i!==void 0){let e=Aw(i,r);return C`<div class="pl__linha" ?data-virando=${eT===t}>
      ${e.map((e,t)=>oT(i[t],e,`${i[t]}, ${Pw[e]}`))}
    </div>`}let a=t===e.palpites.length&&!Mw(e);return C`<div class="pl__linha" ?data-vez=${a} data-recusa=${a&&nT>0?nT%2:T}>
    ${Array.from({length:n},(t,n)=>{let i=a?e.rascunho[n]??``:``,o=a&&i===``&&e.dica===n;return C`<span
        class="pl__letra"
        ?data-cheia=${i!==``}
        ?data-dada=${o}
        aria-label=${i===``?o?`a dica: ${r[n]}`:`vazia`:i}
        >${o?r[n]:i}</span
      >`})}
  </div>`}(e,n))}
    </div>
    ${i?function(e,t){let{seguidas:n}=Tw(e.nivel),r=e.palavra.toUpperCase();return jw(e)?B(Fw[e.palpites.length-1]??`Boa!`,`A palavra era ${r}, em ${N(e.palpites.length,`palpite`,`palpites`)}.${n>1?` São ${n} seguidas!`:``}`,`Outra palavra`,()=>iT(e.nivel,t),{jogo:`palpite`,texto:`Descobri a palavra do Palpite em ${N(e.palpites.length,`palpite`,`palpites`)}, no ${Nw[e.nivel]}.`}):B(`Era ${r}`,`A próxima você pega.`,`Outra palavra`,()=>iT(e.nivel,t))}(e,t):C`<p class="jg__aviso pl__aviso jg__largura" role="status">${zw}</p>
            ${function(e,t){let n=function(e){let t=kw(e.palavra),n=new Map;for(let r of e.palpites)Aw(r,t).forEach((e,t)=>{let i=r[t],a=n.get(i);(a===void 0||e===`certa`||e===`noutra`&&a===`fora`)&&n.set(i,e)});return n}(e),r=(n,r,i,a)=>C`<button
      type="button"
      class="pl__tecla"
      data-tecla=${n}
      data-marca=${a??T}
      aria-label=${a===void 0?r:`${r}, ${Pw[a]}`}
      @pointerdown=${e=>e.preventDefault()}
      @click=${()=>aT(e,n,t)}
    >
      ${i}
    </button>`;return C`<div class="pl__teclado" role="group" aria-label="O teclado">
    ${Iw.map((e,t)=>C`<div class="pl__fila">
          ${t===2?r(`Backspace`,`Apagar`,Fh(`apagarLetra`)):T}
          ${[...e].map(e=>r(e,e,e,n.get(e)))}
          ${t===2?r(`Enter`,`Dar o palpite`,Fh(`enviar`)):T}
        </div>`)}
  </div>`}(e,t)}
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dica===null?`Dica: mostrar uma letra`:`A dica já foi`,()=>{(function(e){if(e.dica!==null||Mw(e))return!1;let t=[...kw(e.palavra)].findIndex((t,n)=>!e.palpites.some(e=>e[n]===t));return t<0?!1:(e.dica=t,!0)})(e)&&(zw=`Esta letra é do lugar dela.`),ww(e),t()},{desligado:e.dica!==null||Mw(e)})}
            </div>`}
  </main>`}(n,t)},esquecer:rT,tecla:(e,t)=>{let n=Cw();return n===null||e===`Enter`&&document.activeElement?.matches(`a, button:not(.pl__tecla)`)?!1:aT(n,e,t)}},lT=`jogos_pontes_partida`,uT=`jogos_pontes_tempos`,dT=()=>O(lT),fT=e=>k(lT,e),pT={facil:{largura:6,altura:7,ilhas:9,sorteios:1},medio:{largura:7,altura:9,ilhas:14,sorteios:30},dificil:{largura:8,altura:11,ilhas:20,sorteios:45}},mT=2;function hT({largura:e,altura:t,ilhas:n},r){let i=e*t,a=new Set([M(i,r)]),o=new Set,s=new Map,c=(t,n)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([r,i])=>{let o=t+r;return o>=0&&o<e&&a.has((n+i)*e+o)});for(let i=0;i<600&&a.size<n;i+=1){let n=[...a][M(a.size,r)],[i,l]=[[1,0],[-1,0],[0,1],[0,-1]][M(4,r)],u=2+Math.min(M(4,r),M(4,r)),d=[],[f,p]=[n%e,Math.floor(n/e)];for(let m=1;m<=u&&(f+=i,p+=l,!(f<0||p<0||f>=e||p>=t));m+=1){let t=p*e+f;if(o.has(t))break;if(a.has(t)||m===u&&!c(f,p)){let e=[Math.min(n,t),Math.max(n,t)].join();if(m>1&&!s.has(e)){a.add(t);for(let e of d)o.add(e);s.set(e,1+M(2,r))}break}d.push(t)}}return a.size<n?null:s}function gT(e,t,n){let r=new Map;for(let[e,t]of n)for(let n of e.split(`,`).map(Number))r.set(n,(r.get(n)??0)+t);let i=[...r].sort(([e],[t])=>e-t).map(([e,t])=>({casa:e,pede:t})),a=new Map(i.map((e,t)=>[e.casa,t])),o=[];i.forEach(({casa:n},r)=>{for(let i of[!0,!1]){let s=i?1:e,c=i?(Math.floor(n/e)+1)*e:e*t,l=[];for(let e=n+s;e<c;e+=s){let t=a.get(e);if(t!==void 0){l.length>0&&o.push({de:r,para:t,deitado:i,casas:l});break}l.push(e)}}});let s=o.map(e=>({...e,cruza:o.flatMap((t,n)=>t.deitado!==e.deitado&&t.casas.some(t=>e.casas.includes(t))?[n]:[])}));return{ilhas:i,trechos:s,certas:s.map(e=>n.get([i[e.de]?.casa,i[e.para]?.casa].join())??0)}}var _T=({ilhas:e,trechos:t})=>e.map((e,n)=>t.flatMap((e,t)=>e.de===n||e.para===n?[t]:[]));function vT({ilhas:e,trechos:t},n,r){let i=new Uint8Array(e.length);i[0]=1;let a=[0];for(let e=0;e<a.length;e+=1){let o=a[e];for(let e of n[o]){if(r[e]===0)continue;let n=t[e],s=n.de===o?n.para:n.de;i[s]!==1&&(i[s]=1,a.push(s))}}return a.length===e.length}function yT(e,t,{min:n,max:r}){let i=!0;for(;i;){i=!1;for(let[a,o]of t.entries()){let t=e.ilhas[a]?.pede,s=0,c=0;for(let e of o)s+=n[e],c+=r[e];if(s>t||c<t)return!1;for(let e of o){let[a,o]=[n[e],r[e]],l=Math.min(o,t-s+a),u=Math.max(a,t-c+o);if(u!==a||l!==o){if(u>l)return!1;n[e]=u,r[e]=l,s+=u-a,c+=l-o,i=!0}}}for(let[t,{cruza:a}]of e.trechos.entries())if(n[t]!==0)for(let e of a){if(n[e]>0)return!1;r[e]>0&&(r[e]=0,i=!0)}}return vT(e,t,r)}function bT(e,t){let n=_T(e),r=e.trechos.length,i={min:Array.from({length:r},()=>0),max:Array.from({length:r},()=>2)},a=[],o=()=>{for(let e=0;e<r;e+=1)i.min[e]>0&&i.min[e]===i.max[e]&&!a.includes(e)&&a.push(e)},s=(t,r)=>{let a={min:[...i.min],max:[...i.max]};return a.min[t]=r,a.max[t]=r,!yT(e,n,a)};if(!yT(e,n,i))return null;o();let c=0;for(;;){let l=e=>i.min[e]!==i.max[e];if(!e.trechos.some((e,t)=>l(t)))return{pontes:i.min,ordem:a,suposicoes:c};if(c>=t)return null;let u=!1;for(let e=0;e<r&&!u;e+=1)l(e)&&(s(e,i.max[e])?(i.max[e]=i.max[e]-1,u=!0):s(e,i.min[e])&&(i.min[e]=i.min[e]+1,u=!0));if(!u||(c+=1,!yT(e,n,i)))return null;o()}}function xT(e){let t=e.ilhas.map(()=>0);return e.trechos.forEach((n,r)=>{let i=e.pontes[r];t[n.de]=t[n.de]+i,t[n.para]=t[n.para]+i}),t}function ST(e){let t=xT(e);return e.ilhas.every((e,n)=>t[n]===e.pede)&&vT(e,_T(e),e.pontes)}var CT=(e,t)=>(e.trechos[t]?.cruza??[]).some(t=>e.pontes[t]>0);function wT(e,t,n){e.historico.push([t,e.pontes[t]]),e.pontes[t]=n}var TT={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},ET=40,DT=5,OT=14,kT=null,AT=null,jT=``,MT=!1;function NT(){AT=kT=null,jT=``,MT=!1}function PT(e,t){fT(function(e,t){let n=pT[e],r=e===`facil`?0:1/0,i=null;for(let a=1;;a+=1){let o=hT(n,t);if(o!==null){let e=gT(n.largura,n.altura,o),t=bT(e,r);t!==null&&t.suposicoes>=(i?.deducao.suposicoes??0)&&(i={...e,deducao:t})}if(i===null||a<n.sorteios&&i.deducao.suposicoes<mT)continue;let{ilhas:s,trechos:c,certas:l,deducao:u}=i;return{nivel:e,ilhas:s,trechos:c,pontes:c.map(()=>0),certas:l,ordem:u.ordem,historico:[],segundos:0,dicas:0}}}(e,Math.random)),NT(),b(`pontes/jogar`),t()}var FT=(e,t)=>{let{largura:n}=pT[e.nivel];return{x:t%n*ET+ET/2,y:Math.floor(t/n)*ET+ET/2}};function IT(e,t){ST(e)?(e.dicas===0&&(MT=Fc(uT,e.nivel,e.segundos)),I()):function(e){let t=xT(e);return e.ilhas.every((e,n)=>t[n]===e.pede)&&!vT(e,_T(e),e.pontes)}(e)&&(jT=`As contas batem, mas há um grupo sozinho: todas têm de se ligar.`),fT(e),t()}function LT(e,t,n){ST(e)||(AT=null,jT=``,!(e.trechos[t]===void 0||CT(e,t))&&(wT(e,t,(e.pontes[t]+1)%3),1)?IT(e,n):(jT=`Uma ponte não passa por cima da outra.`,n()))}function RT(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(pT[e.nivel].largura*ET+10)/n.width;return{x:(t.clientX-n.left)*r-DT,y:(t.clientY-n.top)*r-DT}}function zT(e,{x:t,y:n}){let r=Math.floor(n/ET)*pT[e.nivel].largura+Math.floor(t/ET),i=e.trechos.flatMap((e,t)=>e.casas.includes(r)?[t]:[]),a=FT(e,r),o=Math.abs(n-a.y)<=Math.abs(t-a.x);return i.find(t=>e.pontes[t]>0)??i.find(t=>e.trechos[t]?.deitado===o)??i[0]??null}var eE=(e,t)=>{let n=e.ilhas[t],{largura:r}=pT[e.nivel];return`ilha de ${n.pede} (linha ${Math.floor(n.casa/r)+1}, coluna ${n.casa%r+1})`},tE={id:`pontes`,nome:`Pontes`,frase:`Ligue as ilhas até dar para passear por todas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?dT():null;return n===null?function(e){let t=dT(),n=j(uT);return R({jogo:`pontes`,classe:`pn`,nome:`Pontes`,regra:`Cada ilha diz quantas pontes quer. Arraste de uma ilha à vizinha para construir: até duas por par, sem cruzar outra. No fim, dá para passear por todas. Todo mar sai só pela lógica.`,continuar:t!==null&&!ST(t)&&t.historico.length>0?{href:`#/pontes/jogar`,texto:`Continuar: ${TT[t.nivel]}`}:null,escolhas:Object.keys(pT).map(t=>{let r=n[t];return{id:t,nome:TT[t],detalhe:r===void 0?`${pT[t].ilhas} ilhas`:A(r),escolher:()=>PT(t,e)}})})}(t):function(e,t){let{largura:n,altura:r}=pT[e.nivel],[i,a]=[n*ET,r*ET],o=xT(e),s=ST(e);return C`<main class="jg pn" data-jogo="pontes">
    ${L(`#/pontes`,`Menu`,`${e.ilhas.filter((e,t)=>o[t]===e.pede).length} de ${e.ilhas.length}`,A(e.segundos))}
    <svg
      class="pn__mar jg__toque"
      style=${`--proporcao:${(i+10)/(a+10)}`}
      viewBox="${-5} ${-5} ${i+10} ${a+10}"
      role="group"
      aria-label=${`O mar, com ${e.ilhas.length} ilhas`}
      ?data-pronto=${s}
      @pointerdown=${n=>function(e,t,n){if(ST(e)||t.button!==0||!t.isPrimary)return;let r=RT(e,t),i=e.ilhas.findIndex(({casa:t})=>{let n=FT(e,t);return Math.hypot(r.x-n.x,r.y-n.y)<ET/2});if(i>=0){t.currentTarget.setPointerCapture(t.pointerId),kT={ilha:i,de:r,trecho:null},n();return}let a=zT(e,r);a!==null&&LT(e,a,n)}(e,n,t)}
      @pointermove=${n=>function(e,t,n){if(kT===null||!t.isPrimary)return;let{x:r,y:i}=RT(e,t),[a,o]=[r-kT.de.x,i-kT.de.y],s=Math.hypot(a,o)<OT?null:function(e,t,n,r){let i=Math.abs(n)>Math.abs(r),a=i?n>0:r>0,o=e.trechos.findIndex(e=>e.deitado===i&&(a?e.de:e.para)===t);return o<0?null:o}(e,kT.ilha,a,o);s!==kT.trecho&&(kT.trecho=s,n())}(e,n,t)}
      @pointerup=${()=>function(e,t){let n=kT;kT=null,n!==null&&(n.trecho===null?(jT=`Arraste até a ilha vizinha, ou toque na água entre as duas.`,t()):LT(e,n.trecho,t))}(e,t)}
      @pointercancel=${()=>{kT=null,t()}}
    >
      <rect class="pn__agua" x=${-5} y=${-5} width=${i+10} height=${a+10} rx="22"></rect>
      ${function(e,t){return Array.from({length:Math.round(e*t/4)},(n,r)=>w`<path class="pn__onda" d=${`M${(r*61+17)%(e*ET-24)} ${(r*97+23)%(t*ET-12)+8} q5 -5 10 0 t10 0`}></path>`)}(n,r)}
      <g transform=${`translate(${i*.64} ${a*.47})`}>${Ed}</g>
      <g transform=${`translate(${i*.2} ${a*.9}) scale(-1 1)`}>${Ed}</g>
      ${e.trechos.map((t,n)=>function(e,t,n,r){let i=FT(e,e.ilhas[t.de].casa),a=(t.casas.length+1)*ET,o=e.pontes[n],s=kT!==null&&(t.de===kT.ilha||t.para===kT.ilha),c=o===0?`sem ponte`:N(o,`ponte`,`pontes`);return w`<g class="pn__vao" role="button" tabindex=${r?-1:0} data-trecho=${n} data-pontes=${o}
      ?data-dica=${AT===n} ?data-mira=${kT?.trecho===n} ?data-pode=${s&&!CT(e,n)}
      transform=${`translate(${i.x} ${i.y})${t.deitado?``:` rotate(90)`}`}
      aria-label=${`Da ${eE(e,t.de)} à ${eE(e,t.para)}: ${c}`}>
    <rect class="pn__foco" x="17" y="-11" width=${a-34} height="22" rx="8"></rect>
    <path class="pn__rumo" d=${`M20 0 H${a-20}`}></path>
    ${o===0?T:w`<g class="pn__ponte" transform="translate(13 0)">${Td(o,a-26)}</g>`}
  </g>`}(e,t,n,s))}
      ${e.ilhas.map(({casa:t,pede:n},r)=>{let{x:i,y:a}=FT(e,t),s=o[r];return w`<g class="pn__ilha" data-ilha=${r} data-estado=${s===n?`pronta`:s>n?`demais`:`falta`} ?data-dedo=${kT?.ilha===r}
          transform=${`translate(${i} ${a})`}>
          ${Cd}
          <g class="pn__enfeite" transform="translate(9.5 -5)">${Sd(t)}</g>
          <circle class="pn__placa" r="9.6"></circle>
          <text class="pn__numero" y="5.4">${n}</text>
        </g>`})}
    </svg>
    ${s?B(`Todas ligadas!`,`Em ${A(e.segundos)}${MT?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>PT(e.nivel,t),{jogo:`pontes`,texto:`Liguei as ${e.ilhas.length} ilhas das Pontes no ${TT[e.nivel]} em ${A(e.segundos)}.`}):C`<p class="jg__aviso jg__largura" role="status">${jT}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){let t=e.historico.pop();t!==void 0&&(e.pontes[t[0]]=t[1])})(e),AT=null,jT=``,fT(e),t()},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=function(e){let t=t=>e.certas[t],n=e.pontes.findIndex((e,n)=>e>t(n)),r=n>=0?n:e.ordem.find(n=>e.pontes[n]<t(n));return r===void 0?null:(wT(e,r,t(r)),e.dicas+=1,{trecho:r,tipo:n>=0?`sobra`:`falta`})}(e);n!==null&&(AT=n.trecho,jT=n.tipo===`sobra`?`Aqui havia ponte demais.`:`Aqui a ponte é certa.`,IT(e,t))}(e,t))}
            </div>`}
  </main>`}(n,t)},esquecer:NT,bater:()=>{let e=dT();return e===null||ST(e)||kT!==null?!1:(e.segundos+=1,fT(e),!0)},tecla:(e,t)=>{let n=dT(),r=document.activeElement?.closest(`[data-trecho]`);return n===null||!r||e!==`Enter`&&e!==` `?!1:(LT(n,Number(r.dataset.trecho),t),!0)}},nE=`jogos_quatro_partida`,rE=`jogos_quatro_vitorias`,iE=()=>O(nE),aE=e=>k(nE,e),oE=42,sE=Array.from({length:oE},(e,t)=>t).flatMap(e=>{let[t,n]=[e%7,Math.floor(e/7)];return[[1,0],[0,1],[1,1],[-1,1]].flatMap(([r,i])=>{let a=t+r*3,o=n+i*3;return a<0||a>=7||o>=6?[]:[[0,1,2,3].map(t=>e+t*(i*7+r))]})}),cE=Array.from({length:oE},(e,t)=>sE.flatMap((e,n)=>e.includes(t)?[n]:[])),lE=e=>e.jogadas.length%2==0?e.saiu:-e.saiu;function uE(e,t){for(let n=5;n>=0;--n){let r=n*7+t;if(e[r]===0)return r}return null}function dE(e){let t=Array.from({length:oE},()=>0),n=e.saiu,r=null;for(let i of e.jogadas)(r=uE(t,i))!==null&&(t[r]=n),n=-n;let i=sE.filter(e=>{let n=t[e[0]];return n!==0&&e.every(e=>t[e]===n)}),a=[...new Set(i.flat())],o=a[0]===void 0?0:t[a[0]],s=o===1?`joaninhas`:o===-1?`abelhas`:e.jogadas.length===oE?`empate`:`jogando`;return{casas:t,ultima:r,estado:s,alinhadas:a}}var fE=(e,t)=>({modo:e,saiu:t,jogadas:[]});function pE(e){if(e.modo===`dupla`)return Math.min(1,e.jogadas.length);let t=lE(e)===1?2:1;return e.jogadas.length>=t?t:0}var mE=e=>{e.jogadas.length-=pE(e)},hE=6e4,gE=3,_E=.65,vE=1e4,yE=[0,1,4,9,0],bE=[3,2,4,1,5,0,6],xE=65521,SE=0,CE=1,wE=2;function TE(e,t,n){let{casas:r,estado:i}=dE(e);if(i!==`jogando`)return null;let a=lE(e),o=function(e,t){let n=new Int8Array(7),r=new Int8Array(sE.length),i=new Int8Array(sE.length),a=e=>e===1?r:i,o=0,s=0,c=0,l=0,u=new Float64Array(xE).fill(-1),d=new Int16Array(xE),f=new Int8Array(xE),p=new Int8Array(xE),m=new Int8Array(xE),h=e=>{let[t,n]=[r[e],i[e]];return t>0&&n>0?0:yE[t]-yE[n]},g=e=>(5-n[e])*7+e,ee=(e,t,n)=>{let r=a(t);for(let t of cE[e])o-=h(t),r[t]=r[t]+n,o+=h(t);c+=n},_=(e,t)=>{let r=n[e];ee(g(e),t,1),n[e]=r+1,l+=2**(e*7+r+ +(t===1))},v=(e,t)=>{let r=n[e]-1;n[e]=r,ee(g(e),t,-1),l-=2**(e*7+r+ +(t===1))},te=e=>n[e]<6,ne=(e,t)=>{let n=a(t);for(let t of cE[g(e)])if(n[t]===3)return!0;return!1};e.forEach((e,t)=>{e!==0&&ee(t,e,1)});for(let t=0;t<7;t+=1)for(let r=5;r>=0&&e[r*7+t]!==0;--r)n[t]=n[t]+1;let y=()=>bE.filter(te),re=(e,t,n,r,i)=>{if(s+=1,c===oE)return 0;for(let n of bE)if(te(n)&&ne(n,e))return vE+t;let a=-1;for(let n of bE)if(te(n)&&ne(n,-e)){if(a>=0)return-(vE+t-1);a=n}if(t<=0||s>i)return o*e;let h=l%xE,g=u[h]===l;if(g&&f[h]===t){let e=d[h],t=p[h];if(t===SE||t===CE&&e>=r||t===wE&&e<=n)return e}let ee=a>=0?a:g?m[h]:-1,y=l,ie=-1/0,ae=0,b=n;for(let n=-1;n<(a>=0?0:7);n+=1){let a=n<0?ee:bE[n];if(a<0||n>=0&&a===ee||!te(a))continue;_(a,e);let o=-re(-e,t-1,-r,-b,i);if(v(a,e),o>ie&&(ie=o,ae=a),o>b&&(b=o),b>=r)break}return s<=i&&(u[h]=y,d[h]=ie,f[h]=t,p[h]=ie>=r?CE:ie<=n?wE:SE,m[h]=ae),ie};return{abertas:y,fecha:e=>y().find(t=>ne(t,e))??null,melhor:(e,n)=>{let r=y();for(let i=1;i<=e;i+=1){let e=-1/0,a=new Map;for(let o of r){_(o,t);let r=-re(-t,i-1,-1/0,-e,n);v(o,t),a.set(o,r),r>e&&(e=r)}if(s>n||(r=[...r].sort((e,t)=>a.get(t)-a.get(e)),Math.abs(e)>=9958||i+c>=oE))break}return r[0]??null}}}(r,a),s=o.fecha(a);if(s!==null)return s;let c=o.fecha(-a);if(t===`dificil`)return c??o.melhor(oE,hE);if(t===`medio`)return c??o.melhor(gE,1/0);if(c!==null&&n()<_E)return c;let l=o.abertas();return l[Math.min(M(l.length,n),M(l.length,n))]??null}var EE={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},DE=40,OE=42,kE=16.5,AE=750,jE,ME=null,NE=``;function PE(){clearTimeout(jE),jE=void 0,ME=null,NE=``}function FE(e,t,n){aE(fE(e,t)),PE(),b(`quatro/jogar`),n()}var IE=e=>e.modo!==`dupla`&&lE(e)===-1;function LE(e,t,n){if(ME=null,NE=``,function(e,t){let n=dE(e);return n.estado!==`jogando`||t<0||t>=7||uE(n.casas,t)===null?!1:(e.jogadas.push(t),!0)}(e,t)){let{estado:t}=dE(e);if(t===`joaninhas`&&e.modo!==`dupla`){let t=j(rE);k(rE,{...t,[e.modo]:(t[e.modo]??0)+1})}(t===`joaninhas`||t===`abelhas`&&e.modo===`dupla`)&&I(),aE(e)}else NE=`Esta coluna já encheu.`;n()}function RE(e,t,n){dE(e).estado!==`jogando`||IE(e)||LE(e,t,n)}var zE=e=>(e+.5)*DE,eD=(()=>{let[e,t]=[7*DE,6*DE],n=Array.from({length:42},(e,t)=>{let[n,r]=[zE(t%7),(Math.floor(t/7)+.5)*DE];return{x:n,y:r,d:`M${n-kE} ${r} a${kE} ${kE} 0 1 0 ${kE*2} 0 a${kE} ${kE} 0 1 0 -33 0 Z`}});return w`<path fill="#1d57c4" fill-rule="evenodd"
      d=${`M-8 4 a12 12 0 0 1 12 -12 H${e-4} a12 12 0 0 1 12 12 V${t} a12 12 0 0 1 -12 12 H4 a12 12 0 0 1 -12 -12 Z ${n.map(e=>e.d).join(` `)}`}></path>
    <path fill="#3f83f5" fill-rule="evenodd"
      d=${`M-8 4 a12 12 0 0 1 12 -12 H${e-4} a12 12 0 0 1 12 12 V${t-4} a12 12 0 0 1 -12 12 H4 a12 12 0 0 1 -12 -12 Z ${n.map(e=>e.d).join(` `)}`}></path>
    ${n.map(e=>w`<circle cx=${e.x} cy=${e.y} r=${kE} fill="none" stroke="#1d57c4" stroke-width="2.4"></circle>`)}`})(),tD=e=>lE(e)===1?`joaninhas`:`abelhas`;function nD(e,{estado:t},n){let r=Math.ceil(e.jogadas.length/2),[i,a]=t===`empate`?[`Empate`,`A mesa encheu, e ninguém alinhou quatro.`]:e.modo===`dupla`?[`As ${t} ganharam!`,`Com ${N(r,`peça`,`peças`)}.`]:t===`joaninhas`?[`Você ganhou!`,`No ${EE[e.modo]}, com ${N(r,`joaninha`,`joaninhas`)}.`]:[`As abelhas ganharam`,`Desfazer volta a última jogada, para tentar outro caminho.`];return B(i,a,`Jogar outra`,()=>FE(e.modo,-e.saiu,n),t===`joaninhas`&&e.modo!==`dupla`?{jogo:`quatro`,texto:`Alinhei quatro joaninhas e ganhei das abelhas no Quatro em Linha, no ${EE[e.modo]}.`}:null)}var rD={id:`quatro`,nome:`Quatro em Linha`,frase:`Joaninhas contra abelhas: alinhe quatro antes delas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?iE():null;return n===null?function(e){let t=iE(),n=j(rE);return R({jogo:`quatro`,classe:`ql`,nome:`Quatro em Linha`,regra:`Toque numa coluna, e a joaninha cai até a primeira casa livre. Ganha quem alinhar quatro primeiro: deitadas, em pé ou na diagonal. Olho nas abelhas!`,continuar:t!==null&&t.jogadas.length>0&&dE(t).estado===`jogando`?{href:`#/quatro/jogar`,texto:`Continuar: ${EE[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(EE).map(t=>{let r=n[t]??0,i=r===0?`as abelhas`:N(r,`vitória`,`vitórias`);return{id:t,nome:EE[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>FE(t,1,e)}})})}(t):function(e,t){{let n=e,r=t;IE(n)&&jE===void 0&&dE(n).estado===`jogando`&&(jE=setTimeout(()=>{if(jE=void 0,n.modo===`dupla`)return;let e=TE(n,n.modo,Math.random);e!==null&&LE(n,e,r)},AE))}let n=dE(e),r=n.estado===`jogando`,i=r&&!IE(e),a=e=>n.casas.filter(t=>t===e).length,[o,s]=[7*DE,6*DE];return C`<main class="jg ql" data-jogo="quatro">
    ${L(`#/quatro`,`Menu`,EE[e.modo],`${a(1)} × ${a(-1)}`)}
    <svg
      class="ql__mesa"
      viewBox="${-8} ${-42} ${o+16} ${s+OE+14}"
      role="group"
      aria-label=${`A mesa, de 7 colunas por 6 linhas`}
      data-vez=${r?tD(e):T}
      @click=${n=>{let r=n.target.closest(`[data-coluna]`);r!==null&&RE(e,Number(r.dataset.coluna),t)}}
    >
      <rect class="ql__fundo" x="-4" y="-4" width=${o+8} height=${s+10} rx="10"></rect>
      ${n.casas.map((e,t)=>e===0?T:w`<g transform=${`translate(${zE(t%7)} ${(Math.floor(t/7)+.5)*DE})`}>
              <g class="ql__peca" data-casa=${t} data-lado=${e} ?data-chegou=${n.ultima===t}
                ?data-alinhada=${n.alinhadas.includes(t)} ?data-apagada=${n.alinhadas.length>0&&!n.alinhadas.includes(t)}
                style=${`--queda:${-(Math.floor(t/7)+1.4)*DE}px;--tempo:${.24+Math.floor(t/7)*.055}s`}
                >${jd(e)}</g></g>`)}
      ${eD}
      ${n.alinhadas.map((e,t)=>w`<circle class="ql__anel" style=${`--n:${t}`} cx=${zE(e%7)}
            cy=${(Math.floor(e/7)+.5)*DE} r=${17}></circle>`)}
      ${Array.from({length:7},(t,r)=>function(e,t,n,r){let i=uE(t.casas,n),a=Array.from({length:6},(e,r)=>t.casas[r*7+n]).filter(e=>e!==0).length,o=r&&i!==null;return w`<g class="ql__coluna" role="button" tabindex=${o?0:-1} data-coluna=${n} data-pecas=${a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${ME===n}
      aria-label=${`Coluna ${n+1}: ${i===null?`cheia`:N(a,`peça`,`peças`)}`}>
    <rect class="ql__trilho" x=${n*DE+1} y=${-41} width=${38} height=${OE+6*DE+4} rx="12"></rect>
    ${o?w`<g class="ql__espera" transform=${`translate(${zE(n)} -24)`}>${jd(lE(e))}</g>`:T}
  </g>`}(e,n,r,i))}
    </svg>
    ${r?C`<p class="jg__aviso jg__largura" role="status">${IE(e)?`As abelhas estão pensando…`:NE===``?e.modo===`dupla`?`A vez é das ${tD(e)}.`:`A sua vez: escolha uma coluna.`:NE}</p>`:nD(e,n,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{PE(),mE(e),aE(e),t()},{desligado:pE(e)===0||n.estado===`joaninhas`&&e.modo!==`dupla`})}
      ${r?z(`dica`,`Dica`,()=>function(e,t){ME=TE(e,`dificil`,Math.random),NE=ME===null?``:`Experimente a coluna ${ME+1}.`,t()}(e,t),{desligado:!i}):T}
    </div>
  </main>`}(n,t)},esquecer:PE,tecla:(e,t)=>{let n=iE();if(n===null)return!1;let r=document.activeElement?.closest(`[data-coluna]`),i=e===`Enter`||e===` `?Number(r?.dataset.coluna??NaN):Number(e)-1;return!Number.isInteger(i)||i<0||i>=7?!1:(RE(n,i,t),!0)}},iD=`jogos_sudoku_partida`,aD=`jogos_sudoku_opcoes`,oD=`jogos_sudoku_tempos`,sD={relogio:!0,marcarRepetidos:!0,tresErros:!0,conferir:!1},cD=()=>O(iD),lD=e=>k(iD,e),uD=()=>({...sD,...O(aD)}),dD=[1,2,3,4,5,6,7,8,9],fD=[0,1,2,3,4,5,6,7,8],pD=Array.from({length:81},(e,t)=>t),mD=e=>Math.floor(e/9),hD=e=>e%9,gD=e=>Math.floor(e/27)*3+Math.floor(e%9/3),_D=[mD,hD,gD].flatMap(e=>fD.map(t=>pD.filter(n=>e(n)===t))),vD=(e,t)=>e!==t&&(mD(e)===mD(t)||hD(e)===hD(t)||gD(e)===gD(t)),yD=pD.map(e=>pD.filter(t=>vD(e,t))),bD=1022;function xD(e,t){let n=0;for(let r of yD[t]??[])n|=1<<(e[r]??0);return bD&~n}var SD=Uint8Array.from({length:1024},(e,t)=>{let n=0;for(let e=t;e!==0;e&=e-1)n+=1;return n}),CD=e=>SD[e],wD=e=>dD.filter(t=>!!(e&1<<t)),TD=e=>31-Math.clz32(e&-e),ED={casa:1,grupo:1,alinhados:2,juntos:2,escondidos:2,grelha:3,dobradica:3,corrente:3},DD=fD.flatMap(e=>fD.filter(t=>t>e).map(t=>[e,t])),OD=DD.flatMap(([e,t])=>fD.filter(e=>e>t).map(n=>[e,t,n])),kD=e=>e===2?DD:OD,AD=(e,t)=>_D[e].filter((e,n)=>!!(t&1<<n)),jD=(e,t,n)=>{let r=[];for(let i of t){let t=e[i]&n;t!==0&&r.push([i,t])}return r},MD=[...fD.map(e=>18+e),...fD,...fD.map(e=>9+e)],ND=(e,t)=>{for(let e of MD)for(let n=1;n<=9;n+=1){let r=t[e*10+n];if(r===0||r&r-1)continue;let i=_D[e][TD(r)];return{tecnica:`grupo`,casas:[i],numeros:1<<n,grupo:e,escreve:[i,n],corta:[]}}for(let t=0;t<81;t+=1){let n=e[t];if(!(n===0||n&n-1))return{tecnica:`casa`,casas:[t],numeros:n,grupo:null,escreve:[t,TD(n)],corta:[]}}return null},PD=[7,56,448],FD=[73,146,292],ID=(e,t)=>{for(let n=0;n<27;n+=1)for(let r=1;r<=9;r+=1){let i=t[n*10+r];if(!(CD(i)<2||CD(i)>3))for(let t of n<18?[PD]:[PD,FD]){if(!t.some(e=>(i&~e)===0))continue;let a=AD(n,i),[o]=a,s=jD(e,_D[n<18?18+gD(o):t===PD?mD(o):9+hD(o)],1<<r).filter(([e])=>!a.includes(e));if(s.length>0)return{tecnica:`alinhados`,casas:a,numeros:1<<r,grupo:n,corta:s}}}return null},LD=e=>t=>{for(let[n,r]of _D.entries())for(let i of kD(e)){let a=0,o=!0;for(let e of i){let n=t[r[e]];n===0&&(o=!1),a|=n}if(!o||CD(a)!==e)continue;let s=i.map(e=>r[e]),c=jD(t,r,a).filter(([e])=>!s.includes(e));if(c.length>0)return{tecnica:`juntos`,casas:s,numeros:a,grupo:n,corta:c}}return null},RD=e=>(t,n)=>{for(let r=0;r<27;r+=1)for(let i of kD(e)){let a=0,o=0,s=!0;for(let e of i){let t=n[r*10+e+1];t===0&&(s=!1),a|=t,o|=1<<e+1}if(!s||CD(a)!==e)continue;let c=AD(r,a),l=jD(t,c,bD&~o);if(l.length>0)return{tecnica:`escondidos`,casas:c,numeros:o,grupo:r,corta:l}}return null},zD=e=>(t,n)=>{for(let r=1;r<=9;r+=1)for(let[i,a]of[[0,9],[9,0]])for(let o of kD(e)){let s=0,c=!0;for(let e of o){let t=n[(i+e)*10+r];t===0&&(c=!1),s|=t}if(!c||CD(s)!==e)continue;let l=o.flatMap(e=>AD(i+e,n[(i+e)*10+r])),u=fD.filter(e=>!!(s&1<<e)).flatMap(e=>jD(t,_D[a+e],1<<r)).filter(([e])=>!l.includes(e));if(u.length>0)return{tecnica:`grelha`,casas:l,numeros:1<<r,grupo:null,corta:u}}return null},eO=[[1,ND],[2,ID],[2,LD(2)],[2,RD(2)],[2,LD(3)],[2,RD(3)],[3,zD(2)],[3,e=>{for(let t of pD){let n=e[t];if(CD(n)!==2)continue;let r=yD[t].filter(t=>{let r=e[t];return CD(r)===2&&CD(r&n)===1});for(let i of r)for(let a of r){let[r,o]=[e[i],e[a]],s=r&o&~n;if(a<=i||s===0||((r|o)&n)!==n)continue;let c=jD(e,yD[i],s).filter(([e])=>e!==t&&vD(e,a));if(c.length>0)return{tecnica:`dobradica`,casas:[t,i,a],numeros:s,grupo:null,corta:c}}}return null}],[3,(e,t)=>{for(let n=1;n<=9;n+=1){let r=1<<n,i=[];for(let e=0;e<27;e+=1){let r=t[e*10+n];CD(r)===2&&i.push(AD(e,r))}let a=new Map;for(let[t]of i){if(a.has(t))continue;let n=[t];a.set(t,!0);for(let e of n)for(let t of i){let r=t[0]===e?t[1]:t[1]===e?t[0]:null;r===null||a.has(r)||(a.set(r,!a.get(e)),n.push(r))}if(n.length<3)continue;let o=[!0,!1].map(e=>n.filter(t=>a.get(t)===e));for(let t of o)if(t.some(e=>t.some(t=>vD(e,t))))return{tecnica:`corrente`,casas:n,numeros:r,grupo:null,corta:jD(e,t,r)};let s=jD(e,pD,r).filter(([e])=>!n.includes(e)&&o.every(t=>t.some(t=>vD(t,e))));if(s.length>0)return{tecnica:`corrente`,casas:n,numeros:r,grupo:null,corta:s}}}return null}],[3,zD(3)]],tO=e=>pD.map(t=>e[t]===0?xD(e,t):0),nO=(e,t)=>{let n=function(e){let t=new Uint16Array(_D.length*10);for(let n=0;n<81;n+=1){let r=e[n];if(r===0)continue;let i=mD(n),a=hD(n),o=gD(n),s=i%3*3+a%3;for(let e=1;e<=9;e+=1)r&1<<e&&(t[i*10+e]=t[i*10+e]|1<<a,t[(9+a)*10+e]=t[(9+a)*10+e]|1<<i,t[(18+o)*10+e]=t[(18+o)*10+e]|1<<s)}return t}(e);for(let[r,i]of eO){if(r>t)return null;let a=i(e,n);if(a!==null)return a}return null};function rO(e,t,n){let r=[...e],i=tO(r);for(let e=nO(i,t);e!==null;e=nO(i,t)){if(e.escreve!==void 0){let[t,n]=e.escreve;r[t]=n,i[t]=0;for(let e of yD[t])i[e]=i[e]&~(1<<n)}for(let[t,n]of e.corta)i[t]=i[t]&~n;if(n(e))break}return r}function iO(e,t=3){let n=1;return rO(e,t,({tecnica:e})=>(ED[e]>n&&(n=ED[e]),!1)).includes(0)?null:n}var aO=[`do alto, à esquerda`,`do alto, no meio`,`do alto, à direita`,`da esquerda, no meio`,`do centro`,`da direita, no meio`,`de baixo, à esquerda`,`de baixo, no meio`,`de baixo, à direita`],oO=e=>e<9?`na linha ${e+1}`:e<18?`na coluna ${e-8}`:`no quadrado ${aO[e-18]}`,sO=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} e ${e.at(-1)}`;function cO({tecnica:e,casas:t,numeros:n,grupo:r}){let i=sO(wD(n)),a=r===null?``:oO(r),o=t.length===2?`duas`:`três`;switch(e){case`alinhados`:return`O ${i}, ${a}, só cabe em casas enfileiradas, e por isso sai do resto dessa fila.`;case`juntos`:return`${a.replace(/^n/,`N`)}, ${o} casas dividem entre si o ${i}, que saem das outras.`;case`escondidos`:return`${a.replace(/^n/,`N`)}, o ${i} só cabem nas mesmas ${o} casas, e mais nada cabe nelas.`;case`grelha`:{let e=new Set(t.map(mD)),n=new Set(t.map(hD));return`O ${i} só cabe nos cruzamentos das linhas ${sO([...e].sort().map(e=>e+1))} com as colunas ${sO([...n].sort().map(e=>e+1))}, e sai do resto delas.`}case`dobradica`:return`Três casas de dois números se amarram, e numa das pontas sempre fica o ${i}: ele sai de onde as duas pontas veem.`;case`corrente`:return`O ${i} se alterna por uma corrente de ${t.length} casas, e um dos lados dela não pode ser.`;default:return``}}var lO={dificil:`008000010050060004400002300020104057004005100900000000100230000000000206060000070.008051009060004000020308000080002160000000000000090030000000090405020000000046020.300654002020000000006000005100090000000502900009006730000000000560000048080007000.005600020690030000040001700080010007400007000001980400000700950030000100509008000.602000009070900052000000001000200870300090000006400500050001600000000000018050040.030201008590000600700500000900003000001060800000000902003700006000005010000000230.000000000800006000607120008000070000700830050004002090000004006403000500001000920.000106400008000001920005030080060004000500070500000000060970000000024005009000003.000009065007000000000506300009700002082000000600805070006000040400000008000301900.000640000800009750040000020000000003410200068000170000580000300300000615000007000.000000000015709000060040080040006000003000901200000070090003000027005006800090200.109000000004060000027000001071900020800007090000050040000341000008005073090000000.040900001001000000000800300090040800200000067008090020900103080050280000000000600.600000004900081300020000000050607009000000008000002403040500070003009000000000001.003800006010003050006094008500000100069450000000020700000940800020000009400000020.003000040009408001040000007050009080270000000006000200000050006000307800000004590.806900003500070000000010204000003000369000000400600008002700000000002580090000000.050000300700049000003000000900000080600208037000010004020105000030000140000000060.080000020400030700090000050030002070600801030000000010200064000000070005075008000.000000900540000000000000372001090200004210800005037000360100000000000090008604000.090000850000002000060500904006000000409060710007080009300010080010000000000040270.060009000908010052500000070700000000030000007000480010000900004050100000603004800.006307800037000004100500000070000100000059060900180020409000000000400003060010000.090000000008000072046500000015040000000900800000020040000070600500003080800000497.500300009000007000001940000040008020805020000000500010006090032000000091030780005.040000600080000040000130097000760300500400000004000005060090020009020003001000000.000000501000950406006080000000000004010060000008003020800700000023000040400500730.000094005000100030050030000000900080039007004000210063000000016002400000807000000.040086010000030007010090060300700508700000203050003000002000000000000000069402000.012060000000000002060050070000900401008020700290000005009001003300000090085004000.800700030000040900347008050600003090002010000000900045106000000000000000000536000.000900300300008020050000810000860070904700006000000000000000230500020000026001007.900000500010300040000002007040903820000060400008000910160000300090150002080700000.000002370000060000600000002010005080005800610000010000084000059051900003000080000.030080090000090016007000500500243000000000061000000000090006004000010200300405000.000004900039002080004070001000000602080900000006300070008000104500000000210060000.000030600020000000300004801090040005207800006000010000409000013070003000080007004.800900006054000008000704003000000500100000080000203070509010000000090002036000000.400000800002904000930020010060500030000009080500000100290000050000003006800002000.000000200005004906070009350000000001300200005000680000700000040090060000840930000.002184000000000040007000300800001060000702000000400970003600005400000710000003000.300074000702000000050100800000206030900000050000510060005001002070000083000680400.008060000200000000400800200002000060000350100000700054000090006010000970804000301.200004073000903005960000000000005030070060800000000096006180004000000000700002100.000500000043000021000006004002000400100350000080020700309000000000809200000030970.000030700100700609000420008002800093000970000008000000030000000006005000840000570.060200030050008070080000004001000900400065008000000000000040009706000300300020060.700400600200091008009002000000000500306000010010000000007900200900674001000200300.000045000001900008300076000700000465082600100000000000050000300029000017000018000.634000008002000000000001000200009500100040200040010006009605002360090000500000070`.split(`.`),mestre:`095100207130050000000000006000000803304002050700001000000600082850010000000000700.508004960900000100000000007605700000000002600003080045000300001001900580000050030.300010090079000104000500007000370002100006005800000040000038020090240000080001700.006089150000605000002000000000590030304200091000008007000802000108000040907000300.000900070560000020002000306000201000093800000004000005080000007100040600300780090.502600003043780000070000060007010000000960500006000304020079050000020800000000940.700000009005801030000000820010750008000000090506000000400900002107004050003000001.200007000000005004000800970009500600500000000000006140180000000004030002090420050.206310000050000000007000056090860205000500900003000000400609380030070090000002000.000005070008004690704090000000502016030670050000001000000000907400000520051000000.005004000010000000060800700006009403509010000000070209000500072903000608000000000.000607000050080100000030720003029060400010005000800000800000530690000004000050000.000090700010008406703400050000300001050000062000006000680000000501920000420000070.002000000070300009003590620000730860500100000000002070700000010008050000090008400.000010000000005009004209800300460000810000500200000083000500090005087200002904105.200370000000900160048000000007000000000060053900210080504027800800000000030000090.040300009000001062020060310400080000705000001031006000003904000000800600050020000.007034000900000068000002040002040081016700000009000000403009070000000500070800009.000700304904000000610000000000002600073600050400010800040090070765080000009020000.000100000050096030000004001006000000008030005073209000900020000007000098000007026.000500003003089007007600180204060009000002500580070000002041700000000000600000310.700004000000875040030060009090703010200910000001200000008000950600000030400000002.006007098000400003070050006090000000087036200000009087005020000000004000030100700.000020000040600050020005690001800000000002040408030000500084003000000009309100008.050800000000020007700015000490000065000002000025000080300000400008030570007609003.000008600000050000047900008100000237090000010082000000600790000003106080000003400.400000600001075000009600000010300000020090450600800090100008200000002000054000038.050000300300010068000600000002060100040070006030400090000008001070200009900030800.200010340603000000000400905080060010100090007000000004805000000060002800000050003.200900080030000004410000007002508000095600040000200500970000060000010400300000051.000040030700005001204000500090200000370050090800700002003000200500807000000600300.050007300920508010007000000600001000000073000000920080000000502015200003080000900.000030019078200340000006000602900000000000080900400070000000200043700001021600000.020000700690007405040500006005020000100034000000000061007005000000002007000600382.007000005200004300080000700042000090300007050700500210005700000020000000006080400.300061000720050000000000390018003000000020001000905402000000740050002000400030009.000000120800600007074000500050003600000000040200074001001500006003016090080030000.200039140000058000030000000000000907020000003400107000904005000180000026000000000.002000300700000090300000046000607009200004000004800003019200700000019500080006020.007000600000090058509000030006000000080609003020005100000000810000437006000006000.036700000700080043000000100020003000005100090000900400000020950084010000002050008.000000790006180500405000010050004000200000070000020080010400003009060000000500400.000100805000038000300002090010056008020000700500094000450000100007900080000005060.008074100000800000730002006002080000400006025500100030000000000000000840026001000.002000700080200049100300800003040000000860000070003018000005120006070000009608000.506000009000000480920103000030008040000009007000006300170300600000600000600000008.200000000000504010070100050000090000008000040300600280050002700000900500064070001.020480000000003758030010000001000027500700006000300000900000001400200060060000002.040003000000000902720600000800000030000500806900036500005000000000049300000010064.500270180000000000140800007000060004093000020000003670700500002000008060010000500`.split(`.`)};function uO(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}var dO={facil:1,medio:1,dificil:2,mestre:3},fO={facil:38,medio:28},pO=(e,t,n)=>xD(e,t)===1<<n||_D.some(r=>r.includes(t)&&r.every(r=>r===t||e[r]!==0||!(xD(e,r)&1<<n)));function mO(e,t,n,r=0){let i=[...e],a=i.filter(e=>e!==0).length;for(let e of t){if(a<=r)break;let t=i[e];t!==0&&(i[e]=0,pO(i,e,t)||iO(i,n)!==null?--a:i[e]=t)}return i}function hO(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function gO(e,t,n){if(e.dados[t]!==0)return null;if(e.valores[t]===n)return hO(e,[[t,0,0]]),null;let r=(yD[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});return hO(e,[[t,n,0],...r]),n===e.solucao[t]?`certo`:`errado`}function _O(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||hO(e,[[t,0,0]])}var vO=(e,t)=>new Set(_D.filter(n=>n.includes(t)&&n.every(t=>e.valores[t]===e.solucao[t])).flat());function yO(e){return e.valores.every((t,n)=>t===e.solucao[n])}var bO=[[`facil`,`Fácil`,`para começar`],[`medio`,`Médio`,`poucos números`],[`dificil`,`Difícil`,`é preciso cortar`],[`mestre`,`Mestre`,`só para valentes`]],xO=e=>bO.find(([t])=>t===e)?.[1]??e,SO=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`tresErros`,`Com três erros, a partida acaba`],[`conferir`,`Sem contar os erros, mostrar o número errado`]],CO=null,wO=!1,TO=!1,EO=null,DO=new Set,OO=null,kO=!1;function AO(){CO=null,kO=TO=wO=!1,jO()}function jO(){EO=null,DO=new Set,OO=null}var MO=e=>e.perdida||yO(e);function NO(e,t){lD(e),AO(),b(`sudoku/jogar`),t()}var PO=(e,t)=>NO(function(e,t){let n=function(e,t){if(e===`facil`||e===`medio`)return mO(function(e){let t=pD.map(()=>0),n=()=>{let r=function(e){let t=-1,n=0,r=10;for(let i of pD){if(e[i]!==0)continue;let a=xD(e,i),o=CD(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:wD(n)}}(t);if(r===null)return!0;for(let i of uO(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}(t),uO(pD,t),dO[e],fO[e]);let n=lO[e];return function(e,t){let n=[0,...uO(dD,t)],r=()=>uO([0,1,2],t).flatMap(e=>uO([0,1,2],t).map(t=>e*3+t)),i=r(),a=r(),o=t()<.5;return pD.map(t=>{let r=i[mD(t)],s=a[hD(t)];return n[e[o?s*9+r:r*9+s]]})}([...n[Math.floor(t()*n.length)]].map(Number),t)}(e,t);return{nivel:e,dados:n,solucao:(e=>rO(e,3,()=>!1))(n),valores:[...n],notas:pD.map(()=>0),historico:[],segundos:0,dicas:0,erros:0,perdida:!1}}(e,Math.random),t);function FO(e,t,n){MO(e)||(jO(),t(),yO(e)&&(I(),e.dicas===0&&(TO=Fc(oD,e.nivel,e.segundos))),lD(e),n())}var IO=e=>e.tresErros||e.conferir;function LO(e,t){if(CO===null)return;if(wO){{let n=CO;e.dados[n]===0&&e.valores[n]===0&&hO(e,[[n,0,(e.notas[n]??0)^1<<t]])}return}let n=gO(e,CO,t);if(n===null)return;let r=uD();n===`errado`&&function(e,t){e.erros=(e.erros??0)+1,e.perdida=t&&e.erros>=3}(e,r.tresErros),IO(r)&&(EO={casa:CO,certo:n===`certo`},n===`certo`&&(DO=vO(e,CO)))}var RO={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9},zO=`jogos_telhado_recordes`,ek=1500,tk=320,nk=380,rk=`normal`,ik=null,ak=null;function ok(){ak?.parar(),ik=ak=null}var sk={susto:`Ai!`,queda:`Lá vem o balão!`,vida:`Uma vida de volta!`,pombo:`Que pulo!`};function ck(e){ok(),ik={partida:function(e,t){let n={ritmo:e,x:0,y:92,vy:0,chao:!0,noAr:0,segura:null,pedido:0,cambalhota:!0,gira:null,vidas:7,peixes:0,dourados:0,balao:!1,susto:0,telhados:[{numero:0,x:-110,fim:110*1.1,y:92,coisas:[]}],noCeu:[],feitos:0,sobra:0};return Sf(n,t),n}(rk,Math.random),parada:!0,comecou:!1,recorde:!1,recado:null,brilhos:[]},ak=F_(t=>function(e,t){let n=ik;if(n===null||n.parada||_f(n.partida))return;let r=n.partida;n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null);for(let t of n.brilhos)t.idade+=e;n.brilhos=n.brilhos.filter(e=>e.idade<tk);for(let t of jf(r,e,Math.random)){let e=sk[t];e!==void 0&&(n.recado={texto:e,falta:ek}),(t===`peixe`||t===`dourado`)&&n.brilhos.push({x:r.x+5,y:r.y-6,dourado:t===`dourado`,idade:0})}_f(r)&&(n.recado=null,n.recorde=Ic(zO,r.ritmo,yf(r)),n.recorde&&I()),t()}(t,e),()=>{ik!==null&&(ik.parada=!0,Cf(ik.partida)),e()}),e()}function lk(e){ik===null||_f(ik.partida)||(ik.parada?(ik.parada=!1,ik.comecou=!0,e()):function(e){_f(e)||e.segura!==null||(e.segura=0,e.pedido=of)}(ik.partida))}var uk=()=>{ik!==null&&Cf(ik.partida)},dk=e=>w`<g role="img" aria-label=${N(e,`vida`,`vidas`)}>${Array.from({length:7},(t,n)=>w`<path class="gt__vida" ?data-foi=${n>=e} d=${Ep}
      transform=${`translate(${7+n*7.6} 8) scale(1.05)`}></path>`)}</g>`,fk=new Set([` `,`ArrowUp`,`w`,`W`]),pk={id:`telhado`,nome:`Gato no Telhado`,frase:`Um toque pula: corra pelos telhados e pesque os peixes.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){ik===null&&ck(e);let t=ik,n=t.partida,r=_f(n)?null:t.parada?t.comecou?`Pausado: toque para correr`:`Toque para correr`:t.recado?.texto??null;return C`<main class="jg gt" data-jogo="telhado">
    ${L(`#/telhado`,`Menu`,`${bi(yf(n))} pontos`,`${bi(vf(n))} m`)}
    <div
      class="gt__area jg__toque"
      @pointerdown=${t=>{t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),lk(e))}}
      @pointerup=${uk}
      @pointercancel=${uk}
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
          ${function(e,t){let n=e.x-26,r=e.telhados.filter(e=>e.x<n+110+4&&e.fim>n-4);return w`${S1([],()=>Rf)} ${function(e){let t=Math.floor(e/If),n=Math.max(0,(e/If-t-.65)/Lf);return w`${zf[t%Ff.length]}
    ${n>0?w`<g opacity=${n.toFixed(2)}>${zf[(t+1)%Ff.length]}</g>`:``}`}(e.x)}
    ${ap.map(({anda:t,volta:n,desenho:r})=>w`<g transform=${`translate(${(-(e.x*t%n)).toFixed(2)} 0)`}>${r}</g>`)}
    <g transform=${`translate(${(-n).toFixed(2)} 0)`}>
      ${k0(r,e=>e.numero,t=>w`<g transform=${`translate(${t.x.toFixed(2)} 0)`}>${S1([t],()=>dp(t))}</g>
          ${t.coisas.filter(e=>e.tipo===`pombo`).map(n=>function(e,t,n){let r=e.usada?Math.max(0,n-e.x):0,i=e.usada&&Math.floor(r/5)%2==0;return w`<g transform=${`translate(${e.x+r*1.3} ${t-r*1.1})`}>${e.usada?w`<g transform=${i?`scale(1 0.8)`:``}>${pp}</g>`:fp}</g>`}(n,t.y,e.x))}`)}
      ${k0(e.noCeu.filter(e=>e.x<n+110+6&&e.x>n-6),e=>e.numero,e=>w`<g transform=${`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`}>${e.dourado?gp:hp}</g>`)}
      ${t.map(e=>{let t=e.idade/tk;return w`<path d=${Dp} fill=${e.dourado?`#ffd83d`:`#fff`} opacity=${(1-t).toFixed(2)}
          transform=${`translate(${e.x+t*6} ${e.y-t*9}) scale(${.7+t*(e.dourado?1.8:1)})`}></path>`})}
    </g>
    ${function(e){let t=e.gira===null||Dh()?0:Math.min(1,e.gira/nk)*360,n=e.chao||e.balao?0:Math.max(-18,Math.min(18,e.vy/7));return w`<g class="gt__gato" opacity=${e.susto>0&&!e.balao&&!_f(e)&&Math.floor(e.susto/110)%2==1?.35:1} transform=${`translate(26 ${e.y.toFixed(2)})`}>
    ${e.balao?Tp:T}
    <g transform=${`rotate(${(t+n).toFixed(1)} 0 -6)`}>${wp(e.x/3.2,!e.chao)}</g>
  </g>`}(e)} ${dk(e.vidas)}`}(n,t.brilhos)}
        </svg>
        <p class="gt__recado" role="status" ?data-vazio=${r===null}>${r??T}</p>
      </div>
      ${_f(n)?T:C`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Correr`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${_f(n)?B(t.recorde?`Recorde!`:`Foram-se as sete vidas`,`${bi(vf(n))} metros e ${N(n.peixes,`peixe`,`peixes`)}: ${bi(yf(n))} pontos no ritmo ${Md[n.ritmo][0]}.`,`De novo`,()=>ck(e),{jogo:`telhado`,texto:`O meu gato correu ${bi(vf(n))} metros no Gato no Telhado e fez ${bi(yf(n))} pontos.`}):T}
  </main>`}(t):function(e){let t=j(zO);return R({jogo:`telhado`,classe:`gt`,nome:`Gato no Telhado`,regra:`O gato corre sozinho, e o toque pula. Segure para ir mais alto, e toque de novo no ar para dar a cambalhota. Pesque os peixes: a cada 50, uma das sete vidas volta.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(Md).map(n=>{let r=t[n];return{id:n,nome:Md[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${bi(r)}`,escolher:()=>function(e,t){ok(),rk=e,b(`telhado/jogar`),t()}(n,e)}})})}(t),esquecer:ok,tecla:(e,t)=>ik===null||_f(ik.partida)||!fk.has(e)?!1:(lk(t),!0),teclaSolta:e=>{fk.has(e)&&uk()}},mk=`jogos_tintas_partida`,hk=`jogos_tintas_jogadas`,gk=()=>O(mk),_k=e=>k(mk,e),vk={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},yk=2,bk=e=>e.map(e=>[...e]);function xk(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var Sk=e=>e.length===4&&xk(e)===4,Ck=e=>e.every(e=>e.length===0||Sk(e));function wk(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(xk(r),4-i.length)}function Tk(e,t){let n=wk(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function Ek(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||Sk(r))return;let a=xk(r);e.forEach((o,s)=>{let c=[i,s],l=wk(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function Dk(e,t){let n=new Set,r=[],i=e=>{if(Ck(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of Ek(e)){let n=bk(e);if(Tk(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(bk(e))?r:null}var Ok=3e3,kk=2e4;function Ak(e){e.feitas.pop(),e.frascos=bk(e.inicio);for(let t of e.feitas)Tk(e.frascos,t)}function jk(e){e.frascos=bk(e.inicio),e.feitas=[]}var Mk=e=>JSON.stringify(e),Nk={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},Pk=[{nome:`vermelho`,cor:`#d93a35`,forma:w`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:w`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:w`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:w`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:w`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:w`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:w`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:w`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:w`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:w`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],Fk=null,Ik=null,Lk=null,Rk=``,zk=!1;function eA(){Lk=Ik=Fk=null,Rk=``,zk=!1}function tA(e,t){_k(function(e,t){let{cores:n}=vk[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=Lc(r,t),a=Array.from({length:n+yk},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(Sk)||Dk(a,Ok)===null))return{nivel:e,inicio:a,frascos:bk(a),feitas:[],dicas:0}}}(e,Math.random)),eA(),b(`tintas/jogar`),t()}function nA(e,t,n){t(e),Ik=Fk=null,Rk=``,_k(e),n()}var rA=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>Pk[e]?.nome??``).join(`, `)}`,iA=e=>C`<i class="tt__camada" style=${`--cor:${Pk[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${Pk[e]?.forma}</svg></i
  >`,aA={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?gk():null;return n===null?function(e){let t=gk(),n=j(hk);return R({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!Ck(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${Nk[t.nivel]}`}:null,escolhas:Object.keys(vk).map(t=>{let r=n[t];return{id:t,nome:Nk[t],detalhe:r===void 0?`${vk[t].cores} cores`:`em ${N(r,`despejo`,`despejos`)}`,escolher:()=>tA(t,e)}})})}(t):function(e,t){let{colunas:n}=vk[e.nivel],r=Math.ceil(e.frascos.length/n),i=Ck(e.frascos);return C`<main class="jg tt" data-jogo="tintas">
    ${L(`#/tintas`,`Menu`,N(e.feitas.length,`despejo`,`despejos`),Nk[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>C`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${rA(n)}`}
            aria-pressed=${Fk===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${Sk(n)}
            ?data-recebe=${Fk!==null&&wk(e.frascos,[Fk,r])>0}
            ?data-dica=${Ik?.[1]===r}
            @click=${()=>function(e,t,n){if(Ck(e.frascos))return;let r=e.frascos[t]??[];if(Rk=``,Fk===t)Fk=null;else if(Fk!==null&&wk(e.frascos,[Fk,t])>0){let r=[Fk,t];nA(e,e=>function(e,t){return Tk(e.frascos,t)?(e.feitas.push(t),!0):!1}(e,r),n),Ck(e.frascos)?(e.dicas===0&&(zk=Fc(hk,e.nivel,e.feitas.length)),I()):Sk(e.frascos[t]??[])&&requestAnimationFrame(()=>kh(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!Sk(r)?Fk=t:(Fk=null,Rk=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}(e,r,t)}
          >
            ${n.map(iA)}
          </button>`)}
    </div>
    ${i?B(`Tudo separado!`,`Em ${N(e.feitas.length,`despejo`,`despejos`)}${zk?`, o seu recorde`:``}.`,`Jogar outro`,()=>tA(e.nivel,t),{jogo:`tintas`,texto:`Separei as cores das Tintas no ${Nk[e.nivel]} com ${N(e.feitas.length,`despejo`,`despejos`)}.`}):C`<p class="jg__aviso jg__largura" role="status">${Rk}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>nA(e,Ak,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=Mk(e.frascos);Lk?.has(n)||(Lk=function(e){let t=Dk(e.frascos,kk);if(t===null)return null;let n=new Map,r=bk(e.frascos);for(let e of t)n.set(Mk(r),e),Tk(r,e);return n}(e)),Ik=Lk?.get(n)??null,Fk=Ik?.[0]??null,Rk=Ik===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${Ik[0]+1} para o ${Ik[1]+1}.`,e.dicas+=1,_k(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>nA(e,jk,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}(n,t)},esquecer:eA},oA=`jogos_toupeiras_recordes`,sA=6e4,cA=3e3,lA=()=>({resta:sA,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),uA=e=>Math.min(5,1+Math.floor(e.seguidas/5)),dA=e=>1-e.resta/sA,fA={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},pA=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],mA=null,hA=null;function gA(){hA?.parar(),mA=hA=null}function _A(e){hA?.parar(),mA={rodada:lA(),parada:!1,recorde:!1},hA=F_(t=>{let n=mA;n===null||n.parada||n.rodada.resta<=0||(function(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*dA(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[M(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*dA(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}(n.rodada,t,Math.random),vA(),e())},()=>{mA!==null&&(mA.parada=!0),e()}),e()}function vA(){mA===null||mA.rodada.resta>0||Ic(`jogos_toupeiras_recordes`,`minuto`,mA.rodada.pontos)&&(mA.recorde=!0,I())}function yA(e,t){mA===null||mA.parada||(function(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-cA),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*uA(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}(mA.rodada,e),vA(),t())}var bA=[{id:`sudoku`,nome:`Sudoku`,frase:`Do Fácil ao Mestre, sempre pela lógica, com a dica que explica.`,grupo:`Raciocínio`,tela:function(e,t){let n=e===`jogar`?cD():null;return n===null?function(e){let t=uD(),n=cD(),r=j(oD);return R({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir. Todos saem pela lógica, sem chutar.`,continuar:n!==null&&!MO(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${xO(n.nivel)}`}:null,escolhas:bO.map(([t,n,i])=>{let a=r[t];return{id:t,nome:n,detalhe:i,recorde:a===void 0?void 0:`melhor: ${A(a)}`,escolher:()=>PO(t,e)}}),extra:C`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${SO.map(([n,r])=>Lh(n,r,t[n],r=>{(e=>k(aD,e))({...t,[n]:r}),e()}))}
      </div>`})}(t):function(e,t){let n=uD(),r=n=>()=>FO(e,n,t);return C`<main class="jg sd" data-jogo="sudoku">
    ${L(`#/sudoku`,`Menu`,C`${xO(e.nivel)}${n.tresErros?C`<small class="sd__erros" data-erros=${e.erros??0}>Erros: ${e.erros??0} de ${3}</small>`:T}`,n.relogio?A(e.segundos):T)}
    ${function(e,t,n){let r=t.marcarRepetidos?function(e){return new Set(pD.filter(t=>e[t]!==0&&yD[t]?.some(n=>e[n]===e[t])))}(e.valores):new Set,i=new Set(CO===null?[]:yD[CO]),a=CO===null?0:e.valores[CO],o=IO(t)||kO||e.perdida;return C`<div class="sd__grade" ?data-perdida=${e.perdida}>
    ${e.valores.map((t,s)=>{let c=e.dados[s]!==0,l=r.has(s)||o&&t!==0&&t!==e.solucao[s],u=e.notas[s]??0;return C`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${t===0?`vazia`:t}${l?`, errado`:``}`}
        aria-pressed=${CO===s}
        data-i=${s}
        ?data-quadro=${(Math.floor(s/27)+Math.floor(s%9/3))%2==1}
        data-valor=${t}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${t!==0&&t===a}
        ?data-errada=${l}
        ?data-fechou=${DO.has(s)}
        data-entrou=${EO?.casa===s?EO.certo?`certo`:`errado`:T}
        @click=${()=>{CO=s,n()}}
      >
        ${t===0?u===0?T:C`<span class="sd__notas"
                >${dD.map(e=>C`<i>${u&1<<e?e:``}</i>`)}</span
              >`:t}
      </button>`})}
  </div>`}(e,n,t)}
    ${MO(e)?function(e,t){let n=()=>PO(e.nivel,t);if(e.perdida)return B(`Você perdeu`,`Foram 3 erros, e faltavam ${N(e.valores.filter((t,n)=>t!==e.solucao[n]).length,`casa`,`casas`)}. Quer tentar a mesma grade de novo?`,`Tentar de novo`,()=>NO((e=>({...e,valores:[...e.dados],notas:pD.map(()=>0),historico:[],segundos:0,dicas:0,erros:0,perdida:!1}))(e),t),null,z(`novo`,`Jogar outro`,n,{icone:`continuar`}));let r=`${(e=>e===0?`sem nenhum erro`:`com ${N(e,`erro`,`erros`)}`)(e.erros??0)}${e.dicas>0?` e ${N(e.dicas,`dica`,`dicas`)}`:``}`;return B(`Você ganhou!`,`Acertou a grade inteira em ${A(e.segundos)}, ${r}${TO?`. É o seu melhor tempo`:``}.`,`Jogar outro`,n,{jogo:`sudoku`,texto:`Ganhei um Sudoku no ${xO(e.nivel)} em ${A(e.segundos)}, ${r}.`})}(e,t):C`${function(e,t,n){let r=3-(e.erros??0);return OO===null&&!e.valores.includes(0)&&!IO(t)?C`<p class="sd__recado jg__largura" role="status">
      A grade está cheia, mas ${N((e=>pD.filter(t=>e.valores[t]!==0&&e.valores[t]!==e.solucao[t]).length)(e),`número está errado`,`números estão errados`)}.
      ${kO?T:C`<button
              type="button"
              class="sd__mostrar"
              data-acao="mostrar"
              @click=${()=>{kO=!0,n()}}
            >
              Mostrar
            </button>`}
    </p>`:C`<p class="sd__recado jg__largura" role="status">
    ${OO??(EO===null||EO.certo?T:t.tresErros?`Este número está errado. ${r===1?`Só resta uma chance`:`Restam ${r} chances`}.`:`Este número está errado.`)}
  </p>`}(e,n,t)}
            <div class="sd__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,r(()=>function(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}(e)),{desligado:e.historico.length===0})}
              ${z(`apagar`,`Apagar`,r(()=>CO!==null&&_O(e,CO)))}
              ${z(`anotar`,`Anotar`,()=>{wO=!wO,t()},{ligado:wO})}
              ${z(`dica`,`Dica`,r(()=>function(e){let t=function(e){let t=pD.find(t=>e.valores[t]!==0&&e.valores[t]!==e.solucao[t]);if(t!==void 0){let n=e.valores[t];return _O(e,t),e.dicas+=1,{casa:t,errado:n}}let n=function(e){let t=[];return rO(e,3,e=>(t.push(e),e.escreve!==void 0)),t.at(-1)?.escreve===void 0?[]:t}(e.valores),r=n.pop();if(r?.escreve===void 0)return null;let[i,a]=r.escreve;return gO(e,i,a),e.dicas+=1,{casa:i,passo:r,antes:n.reduce((e,t)=>e===null||ED[t.tecnica]>ED[e.tecnica]?t:e,null)}}(e);t!==null&&(CO=t.casa,OO=function(e){if(`errado`in e)return`O ${e.errado} da linha ${mD(e.casa)+1}, coluna ${hD(e.casa)+1}, estava errado: apaguei.`;let{passo:t,antes:n}=e,r=wD(t.numeros)[0],i=t.tecnica===`casa`||t.grupo===null?`nesta casa só cabe o ${r}.`:`${oO(t.grupo)}, o ${r} só cabe aqui.`;return n===null?i.charAt(0).toUpperCase()+i.slice(1):`${cO(n)} Com isso, ${i}`}(t),`passo`in t&&(DO=vO(e,t.casa)))}(e)))}
            </div>
            <div class="sd__numeros jg__largura">
              ${dD.map(t=>{let n=9-e.valores.filter(e=>e===t).length;return C`<button
                  type="button"
                  class="jg__botao"
                  data-numero=${t}
                  ?data-completo=${n<=0}
                  aria-label=${`${t}, ${n>0?`${n===1?`falta`:`faltam`} ${n}`:`completo`}`}
                  @click=${r(()=>LO(e,t))}
                >
                  ${t}<small>${n>0?n:``}</small>
                </button>`})}
            </div>`}
  </main>`}(n,t)},esquecer:AO,bater:function(){let e=cD();return e===null||MO(e)?!1:(e.segundos+=1,lD(e),uD().relogio)},tecla:function(e,t){let n=cD();if(n===null)return!1;let r=RO[e];if(r!==void 0)CO=CO===null?0:(CO+r+81)%81,t();else if(/^[1-9]$/.test(e))FO(n,()=>LO(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)FO(n,()=>CO!==null&&_O(n,CO),t);else if(e.toLowerCase()===`n`)wO=!wO,t();else return!1;return!0}},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?xx():null;return n===null?function(e){let t=Cx(),n=xx(),r=j(yx),i=n=>{(e=>k(vx,e))({...t,...n}),e()};return R({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&Tx(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${Ix(n.tabuleiro).nome}, ${Tx(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:Fx.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${A(n)}`,escolher:()=>n5(t.id,e)}}),extra:C`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${i5.map(([e,n])=>Lh(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${r5.map(([e,n])=>C`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}(t):function(e,t){let n=Cx(),r=Ix(e.tabuleiro),i=Tx(e.mesa),a=i>0&&Ax(r.posicoes,e.mesa)===null,o=n=>()=>{Lx=null,Rx=[],zx=``,n(),Sx(e),t()};return C`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${L(`#/kobijong`,`Menu`,r.nome,C`<span data-restam=${i}>${N(i,`peça`,`peças`)}</span>${n.relogio?C`<br />${A(e.segundos)}`:T}`)}
    ${i===0?B(`Mesa limpa!`,`Em ${A(e.segundos)}${e5?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>n5(e.tabuleiro,t),{jogo:`kobijong`,texto:`Limpei a mesa do Kobijong em ${A(e.segundos)}.`}):C`${function(e,t,n){let{posicoes:r}=Ix(e.tabuleiro),i=wx(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*.65,s=(Math.max(...r.map(e=>e.y))+2)*2+a*.65,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return C`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=zg[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return T;let f=Ex(r,i,u),p=(a-l.z)*.65;return C`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${Lx===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${Rx.includes(u)}
        @click=${()=>{(function(e,t){let{posicoes:n}=Ix(e.tabuleiro);Rx=[],zx=``,Ex(n,wx(e.mesa),t)?Lx===t?Lx=null:Lx===null||!function(e,t,n,r){return function(e,t,n,r){let i=wx(t);return n!==r&&t.faces[n]===t.faces[r]&&Ex(e,i,n)&&Ex(e,i,r)}(e,t,n,r)?(t.fora.push([n,r]),!0):!1}(n,e.mesa,Lx,t)?Lx=t:(Ah(...[Lx,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),Lx=null,Tx(e.mesa)===0&&(e5=Fc(yx,e.tabuleiro,e.segundos),I())):zx=`Essa peça está presa.`})(e,u),Sx(e),n()}}
      >
        ${Mh(d.svg)}
      </button>`})}
  </div>`}(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:zx}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,o(()=>(e.mesa.fora.pop(),void 0)),{desligado:e.mesa.fora.length===0})}
              ${z(`dica`,`Dica`,o(()=>{Rx=Ax(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${z(`embaralhar`,`Embaralhar`,o(()=>{(function(e,t,n){let r=wx(t),i=kx(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=Ox(a,n);t.faces[e]=i,t.faces[r]=i}return i})(r.posicoes,e.mesa,Math.random)===null&&(zx=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}(n,t)},esquecer:t5,bater:function(){let e=xx();return e===null||Tx(e.mesa)===0?!1:(e.segundos+=1,Sx(e),Cx().relogio)}},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?a_():null;return n===null?function(e){let t=s_(),n=a_(),r=l_();return R({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!h_(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${S_(n.nivel)}`}:null,antes:C`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>C`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{c_({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:x_.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>O_(n,t.jogadores,e)}}),extra:C`<div class="jg__opcoes jg__largura">
      ${Lh(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{c_({...t,mostrarLugares:n}),e()})}
    </div>`})}(t):function(e,t){let n=g_(e);return C`<main class="jg bc" data-jogo="bicharada">
    ${L(`#/bicharada`,`Menu`,S_(e.nivel),N(e.monte.length,`carta`,`cartas`))}
    ${function(e){let t=e.pontos.length===1;return C`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>C`<li aria-current=${!t&&!h_(e)&&r===e.vez?`true`:T}>
          ${t?T:C`<small>${C_(r)}</small>`}
          <strong>${t?w_(n):n}</strong>
        </li>`)}
  </ol>`}(e)} ${function(e,t,n){let r=e.historico.at(-1)?.casa;return C`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?__(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return C`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:j_(i)}`}
        data-i=${a}
        data-lugar=${s??T}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===T_}
        @click=${()=>{o!==null&&(o===e.giro?k_(e,()=>function(e,t){let n=e.monte[0],r=g_(e);if(n===void 0||r===null)return!1;let i=p_(e.mesa,t,r);if(i===0)return!1;let a=m_(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,y_(e),!0}(e,a),n):t&&k_(e,()=>{e.giro=o},n))}}
      >
        ${i===null?T:M_(i)}
      </button>`})}
  </div>`}(e,s_().mostrarLugares,t)}
    ${n===null?B(`Acabaram as cartas!`,N_(e),`Jogar outra`,()=>O_(e.nivel,e.pontos.length,t),{jogo:`bicharada`,texto:e.pontos.length===1?`Fiz ${w_(e.pontos[0]??0)} na Bicharada, no ${S_(e.nivel)}.`:`Jogamos a Bicharada em ${e.pontos.length}. ${N_(e)}`}):function(e,t,n){return C`<div class="bc__mao jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>k_(e,()=>function(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${j_(t)}`}
        @click=${()=>k_(e,()=>function(e){e.giro=(e.giro+1)%4}(e),n)}
      >
        ${M_(t)}
      </button>
      ${v_(e)?z(`dica`,`Dica`,()=>k_(e,()=>{T_=function(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=p_(e.mesa,r,d_(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}(e)},n)):C`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>k_(e,()=>function(e){let t=e.monte[0];return t===void 0||v_(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),y_(e),!0)}(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}(e,n,t)}
  </main>`}(n,t)},esquecer:D_},tE,_7,gx,bS,P8,Fg,cT,sy,aA,h2,tb,F3,rD,_w,E4,S9,F9,pk,uv,sC,M2,T0,{id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){mA===null&&_A(e);let t=mA,n=t.rodada;return C`<main class="jg tp" data-jogo="toupeiras">
    ${L(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${uA(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return C`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${pA[r]}: ${i?fA[i.tipo]:`vazia`}`}
          @pointerdown=${()=>yA(r,e)}
          @click=${t=>{t.detail===0&&yA(r,e)}}
        >
          ${i?(e=>C`<svg viewBox="-32 -32 64 64" aria-hidden="true">${Mp[e]}</svg>`)(i.tipo):T}
        </button>`})}
    </div>
    ${n.resta<=0?B(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>_A(e),{jogo:`toupeiras`,texto:`Fiz ${n.pontos} pontos nas Toupeiras em um minuto.`}):C`<div class="jg__acoes jg__largura">
            ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}(t):function(e){let t=j(oA).minuto;return R({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{gA(),b(`toupeiras/jogar`),e()}}]})}(t),esquecer:gA,tecla:(e,t)=>{let n=pA.indexOf(e);return n<0?!1:(yA(n,t),!0)}},b1,bb],xA=`./instalar.html`,SA=`${xA}#criar-atalho`,CA=!1,wA=()=>matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0;function TA(){Lt()?Rt():location.assign(xA)}var EA=function({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){return(s,c,l)=>{let u=e(),d=i.temaAtual()===`escuro`,f=n();return x`
      <a class="pular" href="#conteudo" @click=${ga}>${u.acoes.pularParaConteudo}</a>

      <header class="barra">
        ${s.voltarPara===void 0?x`<img class="barra__logo" src=${f.src} alt="" width="30" height=${D(f.altura)} />`:x`
              <kk-icon-button
                name="arrow-left"
                label=${u.acoes.voltar}
                @click=${()=>{s.aoVoltar?.()!==!0&&b(s.voltarPara??`home`)}}
              ></kk-icon-button>
            `}

        <h1 class="barra__titulo">${u.app.nome}</h1>

        <div class="barra__acoes">
          ${s.acoes??S}
          ${a?.()??S}
          <kk-icon-button
            name=${d?`sun`:`moon`}
            label=${u.acoes.tema}
            @click=${()=>{i.alternarTema(),l()}}
          ></kk-icon-button>
        </div>
      </header>

      ${o?.()??S}

      <main class="conteudo" id="conteudo" tabindex="-1">
        ${s.capaPropria===!0||s.titulo===u.app.nome?S:x`<h2 class="conteudo__titulo">${s.titulo}</h2>`}
        ${c}
      </main>

      ${function(){let n=e();return x`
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
    `}()}
    `}}({frases:()=>E,marca:`Kobi Jogos`,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:``.slice(0,4),tema:{temaAtual:sa,alternarTema:la},faixa:()=>document.documentElement.dataset.modulo===`home`?C`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${E.home.chamada}</h2>
        <p>${E.home.resumo}</p>
        <div class="festa__acoes">
          ${function(){switch(wA()?null:CA&&!Lt()?`atalho`:`instalar`){case`instalar`:return C`<button
        type="button"
        class="festa__botao festa__botao--forte"
        data-acao="instalar"
        @click=${TA}
      >
        ${Fh(`instalar`)}${E.instalacao.convite}
      </button>`;case`atalho`:return C`<a class="festa__botao" data-acao="atalho" href=${SA}
        >${Fh(`atalho`)}${E.instalacao.atalho}</a
      >`;default:return T}}()}
          <button
            type="button"
            class="festa__botao"
            data-acao="compartilhar"
            @click=${()=>(e=>void fh(`${E.compartilhar.app(e)} ${dh}`))(bA.length)}
          >
            ${Fh(`compartilhar`)}${E.compartilhar.rotulo}
          </button>
        </div>
      </div>
      ${ch}
    </div>
  </section>`:T}),DA=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function OA(e){return C`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${ah(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function kA(e,t,n){return C`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function AA(){return C`
    ${DA.map(e=>{let t=bA.filter(t=>t.grupo===e);return t.length===0?T:C`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(OA)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${kA(`ajustes`,`accessible`,E.modulos.ajustes)}
      ${kA(`sobre`,`info-circle`,E.modulos.sobre)}
    </div>
  `}var jA={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`};function MA(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function NA(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${MA(t)}T${n}:${r}`}function PA(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return MA(new Date(n,r-1,i+t))}function FA(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var IA=1,LA=[`pt-BR`,`en`,`es-ES`,`ko`];function RA(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function zA(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=LA.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=RA(e);return LA.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var ej={decimal:`,`,milhar:`.`};function tj(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var nj=[`B`,`KB`,`MB`,`GB`,`TB`];function rj(e,t=ej){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),nj.length-1),r=n===0?0:1;return`${tj(e/1024**n,r,r,t)} ${nj[n]}`}var ij=`\xA0`;function aj(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var oj=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,sj=(e,t)=>`${e}:${t}`,cj=e=>e%12||12,lj=(e,t)=>(n,r)=>`${cj(n)}:${r}${ij}${n<12?e:t}`,uj=(e,t)=>(n,r)=>`${n<12?e:t}${ij}${cj(n)}:${r}`,dj=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,fj=Array.from({length:12},(e,t)=>`${t+1}월`),pj={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:oj,entreDataEHora:`, `,hora12:lj(`AM`,`PM`),hora24:oj,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${dj(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:aj},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:lj(`AM`,`PM`),entreDataEHora:`, `,hora12:lj(`AM`,`PM`),hora24:oj,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${dj(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${ij}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${ij}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:sj,entreDataEHora:`, `,hora12:lj(`a.${ij}m.`,`p.${ij}m.`),hora24:sj,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${dj(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:aj(e,t)},data:(e,t,n)=>`${n}.${ij}${Number(t)}.${ij}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${ij}${Number(e)}.`,hora:uj(`오전`,`오후`),entreDataEHora:` `,hora12:uj(`오전`,`오후`),hora24:oj,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:fj,mesesCurtos:fj,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${dj(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function mj(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function hj(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var gj=e=>e===void 0||e===0||Number.isNaN(e),_j=e=>(FA(e)+6)%7,vj=class{constructor(e){this.c=e}c;decimal(e,t,n){return tj(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return tj(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return rj(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=tj(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(_j(e)+1)}inicialDe(e){return this.inicial(_j(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=hj(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return gj(e)?``:this.dataDeISO(MA(e))}diaMes(e){if(e===void 0||e===``)return``;let t=hj(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(gj(e))return``;let t=NA(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=mj(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=mj(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=mj(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return gj(e)?``:this.comMes(MA(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=mj(e),[a,o,s]=mj(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(MA(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=function(e,t){let n=MA(t);{let e=function(e,t){let n=PA(e,-((FA(e)-t+7)%7));return Array.from({length:7},(e,t)=>PA(n,t))}(n,IA);return{de:e[0]??n,ate:e[6]??n}}}(`semana`,t);return this.faixa(e,n)}let[n,r]=mj(MA(t));return e===`mes`?this.mesEAno(n,r):String(n)}},yj=new Map;function bj(e){let t=zA(e),n=yj.get(t);return n===void 0&&(n=new vj(pj[t]),yj.set(t,n)),n}bj(`pt-BR`);var xj={pt:()=>aa(()=>import(`./pt-BR.LXFIPOXP-K3MQ1AQG.js`),[],import.meta.url),en:()=>aa(()=>import(`./en.2BCZ6F3S-BHwkmsOT.js`),[],import.meta.url),es:()=>aa(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url),ko:()=>aa(()=>import(`./ko.AEKVBLIU-CzM-QQdD.js`),[],import.meta.url)},Sj=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,Cj=(()=>{let e=new Map;return Sj.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Sj.split(`|`).indexOf(`|`)),e})(),W={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},wj=2097152,Tj={es:{ñ:[`n`,1]}},Ej={ko:[W.Hangul,W.Ideograma]},Dj={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Oj={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},kj=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,Aj=`ءأؤإئا`,jj=`αβγδεζηθικλμνξοπρστυφχψω`,Mj=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Nj=`ぁぃぅぇぉっゃゅょゎゕゖ`,Pj=`あいうえおつやゆよわかけ`,Fj=e=>e!==e.toLowerCase();function Ij(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Lj=e=>/\p{M}/u.test(e);function Rj(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=Tj[t]??{},s=Ej[t]??[],c=(e,t)=>{let n=s.indexOf(e);return(n<0?e:W.Digito+1+n)*wj+t},l=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},u=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},d=[...e.normalize(`NFC`)];for(let e=0;e<d.length;e++){let t=d[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Fj(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){l(c(W.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){l(c(W.Digito,65536+Ij(r)));continue}let t=``;for(;e<d.length&&/\p{Nd}/u.test(d[e]??``);)t+=String(Ij(d[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);l(c(W.Digito,i.length),0,t.length-i.length);for(let e of i)l(c(W.Digito,65536+Number(e)));continue}let s=o[i];if(s!==void 0){l(c(W.Latina,(s[0].charCodeAt(0)-97)*4+s[1]),0,a);continue}if(r>=44032&&r<=55203){l(c(W.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){l(c(W.Ideograma,65536+r));continue}let f=kj.indexOf(i);if(f>=0){l(c(W.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=Aj.indexOf(t);t===`آ`?(l(c(W.Arabe,1575),0),l(c(W.Arabe,1575),Aj.indexOf(`ا`))):e>=0?l(c(W.Arabe,1575),e):l(c(W.Arabe,r));continue}let p=Cj.get(t);if(p!==void 0){l(c(W.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],h=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,g=m.filter(Lj).map(e=>e.codePointAt(0)??0),ee=m.filter(e=>!Lj(e)),_=g.reduce((e,t)=>e*1024+(t&1023),0);if(ee.length===0)for(let e of g)u(e);else ee.forEach((t,n)=>{let r=n===0?_:0,i=a+h,s=zj(t,c,o,d[e-1]),u=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?u:0;for(let[e,t]of s.entries())l(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function zj(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(W.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(W.Digito,65536+Ij(i))];let a=n[e];if(a!==void 0)return[t(W.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Dj[e];if(o!==void 0)return[t(W.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Oj[e];if(s!==void 0)return[...s].map(e=>t(W.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(W.Latina,4096+i)];let c=jj.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(W.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(W.Grega,4096+i)];let l=kj.indexOf(e);if(l>=0)return[t(W.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(W.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(W.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(W.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Mj.get(i);if(a===void 0)return[t(W.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Nj.indexOf(n);return i>=0&&(n=Pj[i]??n),[t(W.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(W.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(W.Simbolo,i)]:[t(W.Outra,i)]}var eM=new Map;function tM(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=eM.get(n);return r===void 0&&(eM.size>2e4&&eM.clear(),r=Rj(e,t),eM.set(n,r)),r}function nM(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function rM(e,t,n,r={}){let{lingua:i}=RA(zA(e)),a={lingua:i,numerico:r.numerico===!0},o=tM(t,a),s=tM(n,a);return nM(o.primario,s.primario)||nM(o.secundario,s.secundario)||nM(o.terciario,s.terciario)||(t<n?-1:+(t>n))}var iM=new Set,aM=new Map,oM,sM=new Map,cM=`ltr`,lM=`en`,uM=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;uM&&(cM=document.documentElement.dir||`ltr`,lM=document.documentElement.lang||navigator.language,fM(lM),new MutationObserver(()=>{let e=pM(document.documentElement.lang||navigator.language);e===void 0?mM():e.then(mM)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function dM(...e){for(let t of e){let e=t.$code.toLowerCase(),n=aM.get(e);aM.set(e,n?{...n,...t}:t),oM??=t}mM()}function fM(e){pM(e)}function pM(e){let t=RA(e).lingua.toLowerCase();if(aM.has(t))return;let n=xj[t];if(n===void 0)return;let r=sM.get(t);return r===void 0&&(r=n().then(e=>dM(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),sM.set(t,r)),r}function mM(){uM&&(cM=document.documentElement.dir||`ltr`,lM=document.documentElement.lang||navigator.language,fM(lM));for(let e of iM)e.requestUpdate()}function hM(e){let t=RA(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?aM.get(`${n}-${r}`):void 0,idioma:aM.get(n)}}var gM=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){iM.add(this.host),this.host.lang&&fM(this.host.lang)}hostDisconnected(){iM.delete(this.host)}dir(){return`${this.host.dir||cM}`.toLowerCase()}lang(){return`${this.host.lang||lM}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=hM(r);return!!(i?.[e]??a?.[e]??(n?oM?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=hM(this.lang()),i=n?.[e]??r?.[e]??oM?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return bj(this.lang())}comparar(e,t,n){return rM(this.lang(),e,t,n)}};dM(jA);var _M={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};dM(_M);var vM=_M,yM,bM=({a:class extends gM{static#e=yM=()=>(dM(vM),this)}}.a,yM()),xM=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){if(e.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!e.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},SM=n`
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
`,CM=n`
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
`,wM={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},TM=e=>(...t)=>({_$litDirective$:e,values:t}),EM=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},DM=TM(class extends EM{constructor(e){if(super(e),e.type!==wM.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return dt}}),OM=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function kM(e){return typeof e==`string`&&OM.includes(e)}function AM(e,t){if(kM(e))return e;if(kM(t))return t}var jM=n`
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
`,MM={attribute:!0,type:String,converter:Ee,reflect:!1,hasChanged:De},NM=(e=MM,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function G(e){return(t,n)=>typeof n==`object`?NM(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function PM(e){return G({...e,state:!0,attribute:!1})}var FM=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function IM(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return FM(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return FM(n,r,{get(){return a(this)}})}}var LM=new WeakMap,RM=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=LM.get(this);r?r.push(t):LM.set(this,[t])})},zM=new WeakMap;function eN(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=zM.get(this);i?i.push(t):zM.set(this,[t])})}}var tN=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function nN(e){return{...Object.fromEntries(tN.map(t=>[t,e[t]===!0])),valid:!tN.some(t=>e[t])}}var rN=class{states=void 0;#e;#t=nN({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=nN(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}},iN,aN,oN,sN,cN,lN,uN,dN=class extends (oN=Ot,aN=[G()],iN=[G()],oN){constructor(){var e;super(),_(this,`_internals`),y(this,cN,g(sN,8,this)),g(sN,11,this),y(this,lN,g(sN,12,this)),g(sN,15,this),y(this,uN,!1),_(this,`initialReflectedProperties`,new Map),this._internals=typeof(e=this).attachInternals==`function`?e.attachInternals():new rN(e),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ne(this,uN)||(this.constructor.elementProperties.forEach((e,t)=>{e.reflect&&this[t]!=null&&this.initialReflectedProperties.set(t,this[t])}),re(this,uN,!0)),function(e,t,n){let r=LM.get(e);if(!r)return;let i=e.constructor;for(let{observada:a,destino:o}of r){let r=i.getPropertyOptions(a);if(t!==(typeof r.attribute==`string`?r.attribute:a))continue;let s=r.converter||Ee,c=(typeof s==`function`?s:s?.fromAttribute??Ee.fromAttribute)(n,r.type);e[a]!==c&&(e[o]=c)}}(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){(function(e,t){let n=zM.get(e);if(!n)return;let r=new Set;for(let i=0;i<10;i++){let i=!1;for(let[a,{propriedades:o,handler:s,esperarPrimeiroRender:c}]of n.entries())if(!c||e.hasUpdated)for(let n of o){if(!t.has(n))continue;let o=`${a}:${n}`;if(r.has(o))continue;let c=t.get(n),l=e[n];c!==l&&(r.add(o),i=!0,s.call(e,c,l))}if(!i)return}})(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}};sN=e(oN),cN=new WeakMap,lN=new WeakMap,uN=new WeakMap,t(sN,4,`dir`,aN,dN,cN),t(sN,4,`lang`,iN,dN,lN),h(sN,dN),_(dN,`version`,`0.0.0`),_(dN,`dependencies`,{});var fN,pN,mN,hN,gN,_N,vN,yN,bN,xN,SN=class extends (gN=dN,hN=[G({reflect:!0})],mN=[G({reflect:!0})],pN=[G({type:Boolean,reflect:!0})],fN=[G({type:Boolean,reflect:!0})],gN){constructor(){super(...arguments),y(this,vN,g(_N,8,this,``)),g(_N,11,this),y(this,yN,g(_N,12,this,`primary`)),g(_N,15,this),y(this,bN,g(_N,16,this,!1)),g(_N,19,this),y(this,xN,g(_N,20,this,!1)),g(_N,23,this)}render(){return x`
      <span
        part="base"
        class=${DM({badge:!0,[`tema--${AM(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};_N=e(gN),vN=new WeakMap,yN=new WeakMap,bN=new WeakMap,xN=new WeakMap,t(_N,4,`tema`,hN,SN,vN),t(_N,4,`variant`,mN,SN,yN),t(_N,4,`pill`,pN,SN,bN),t(_N,4,`pulse`,fN,SN,xN),h(_N,SN),_(SN,`styles`,[jM,CM,SM]);var{I:CN}=Tt,wN={},TN=(e,t=wN)=>e._$AH=t,EN=n`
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
`,DN={name:`default`,resolver:(e,t)=>xe(`assets/icons/${t}/${e}.svg`)},ON=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>xe(`assets/${e}/${t}.svg`)})),kN={caret:`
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
  `},AN=[DN,{name:`system`,resolver:e=>e in kN?`data:image/svg+xml,${encodeURIComponent(kN[e])}`:``},...ON],jN=[];function MN(e){return AN.find(t=>t.name===e)}var NN=Symbol(),PN=Symbol(),FN,IN=new Map,LN,RN,zN,eP,tP,nP,rP,iP,aP,K,oP,sP,cP,lP,uP,dP,fP=class extends (aP=dN,iP=[PM()],rP=[G({reflect:!0})],nP=[G()],tP=[G()],eP=[G({reflect:!0})],zN=[G({reflect:!0})],RN=[eN(`label`)],LN=[eN([`name`,`src`,`library`,`variant`])],aP){constructor(){super(...arguments),g(K,5,this),_(this,`initialRender`,!1),y(this,oP,g(K,8,this,null)),g(K,11,this),y(this,sP,g(K,12,this)),g(K,15,this),y(this,cP,g(K,16,this)),g(K,19,this),y(this,lP,g(K,20,this,``)),g(K,23,this),y(this,uP,g(K,24,this,`default`)),g(K,27,this),y(this,dP,g(K,28,this,`outline`)),g(K,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=x`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?NN:PN}catch{return PN}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return NN;FN||=new DOMParser;let r=FN.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):NN}catch{return NN}}connectedCallback(){super.connectedCallback(),function(e){jN.push(e)}(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),function(e){jN=jN.filter(t=>t!==e)}(this)}getIconSource(){let e=MN(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?MN(this.library):void 0;if(!e){this.svg=null;return}let r=IN.get(e);if(r||(r=this.resolveIcon(e,n),IN.set(e,r)),!this.initialRender)return;let i=await r;if(i===PN&&IN.delete(e),e===this.getIconSource().url){if(((e,t)=>e?._$litType$!==void 0)(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case PN:case NN:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};K=e(aP),oP=new WeakMap,sP=new WeakMap,cP=new WeakMap,lP=new WeakMap,uP=new WeakMap,dP=new WeakMap,t(K,4,`svg`,iP,fP,oP),t(K,4,`name`,rP,fP,sP),t(K,4,`src`,nP,fP,cP),t(K,4,`label`,tP,fP,lP),t(K,4,`library`,eP,fP,uP),t(K,4,`variant`,zN,fP,dP),t(K,1,`handleLabelChange`,RN,fP),t(K,1,`setIcon`,LN,fP),h(K,fP),_(fP,`styles`,[jM,EN]);var pP=n`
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
`,mP,hP,gP,_P,vP,yP,bP,xP,SP,CP,wP,TP,EP,DP,OP,kP,q,AP,jP,MP,NP,PP,FP,IP,LP,RP,zP,eF,tF,nF,rF,iF,aF=class extends (kP=dN,OP=[G()],DP=[G()],EP=[G()],TP=[G()],wP=[G()],CP=[G()],SP=[G()],xP=[G()],bP=[G({attribute:`features-label`})],yP=[G({attribute:!1})],vP=[G({attribute:!1})],_P=[G({attribute:!1})],gP=[G({attribute:!1})],hP=[G({attribute:!1})],mP=[G({attribute:!1})],kP){constructor(){super(...arguments),_(this,`localize`,new bM(this)),_(this,`hasSlotController`,new xM(this,`logo`,`name`)),y(this,AP,g(q,8,this,``)),g(q,11,this),y(this,jP,g(q,12,this,``)),g(q,15,this),y(this,MP,g(q,16,this,``)),g(q,19,this),y(this,NP,g(q,20,this,``)),g(q,23,this),y(this,PP,g(q,24,this,``)),g(q,27,this),y(this,FP,g(q,28,this,``)),g(q,31,this),y(this,IP,g(q,32,this,``)),g(q,35,this),y(this,LP,g(q,36,this,``)),g(q,39,this),y(this,RP,g(q,40,this,``)),g(q,43,this),y(this,zP,g(q,44,this,[])),g(q,47,this),y(this,eF,g(q,48,this,[])),g(q,51,this),y(this,tF,g(q,52,this,[])),g(q,55,this),y(this,nF,g(q,56,this,[])),g(q,59,this),y(this,rF,g(q,60,this,[])),g(q,63,this),y(this,iF,g(q,64,this,null)),g(q,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return x`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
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
    `:this.renderDocumento(this.document)}};q=e(kP),AP=new WeakMap,jP=new WeakMap,MP=new WeakMap,NP=new WeakMap,PP=new WeakMap,FP=new WeakMap,IP=new WeakMap,LP=new WeakMap,RP=new WeakMap,zP=new WeakMap,eF=new WeakMap,tF=new WeakMap,nF=new WeakMap,rF=new WeakMap,iF=new WeakMap,t(q,4,`name`,OP,aF,AP),t(q,4,`version`,DP,aF,jP),t(q,4,`tagline`,EP,aF,MP),t(q,4,`logo`,TP,aF,NP),t(q,4,`author`,wP,aF,PP),t(q,4,`year`,CP,aF,FP),t(q,4,`license`,SP,aF,IP),t(q,4,`email`,xP,aF,LP),t(q,4,`featuresLabel`,bP,aF,RP),t(q,4,`badges`,yP,aF,zP),t(q,4,`features`,vP,aF,eF),t(q,4,`notices`,_P,aF,tF),t(q,4,`actions`,gP,aF,nF),t(q,4,`documents`,hP,aF,rF),t(q,4,`document`,mP,aF,iF),h(q,aF),_(aF,`styles`,[jM,pP]),_(aF,`dependencies`,{"kk-badge":SN,"kk-icon":fP}),aF.define(`kk-about`);var oF=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function sF(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var cF=n`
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
`,lF=Symbol.for(``),uF=e=>{if(e?.r===lF)return e?._$litStatic$},dF=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:lF}),fF=new Map,pF=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=uF(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=fF.get(e))===void 0&&(o.raw=o,fF.set(e,t=o)),n=s}return e(t,...n)})(x),mF={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},hF=new WeakMap,gF=new WeakMap,_F=new WeakMap,vF=new WeakSet,yF=new WeakMap,bF=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),yF.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),yF.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,hF.has(this.form)?hF.get(this.form).add(this.host):hF.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),gF.has(this.form)||(gF.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),_F.has(this.form)||(_F.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=hF.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),gF.has(this.form)&&(this.form.reportValidity=gF.get(this.form),gF.delete(this.form)),_F.has(this.form)&&(this.form.checkValidity=_F.get(this.form),_F.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&hF.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),yF.set(this.host,[])};handleInteraction=e=>{let t=yF.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?vF.add(e):vF.delete(e),e.requestUpdate()}doAction(e,t){this.form&&SF(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!vF.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},xF=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function SF(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var CF,wF,TF,EF,DF,OF,kF,AF,jF,MF,NF,PF,FF,IF,J,LF,RF,zF,eI,tI,nI,rI,iI,aI,oI,sI,cI,lI,uI=class extends (IF=dN,FF=[IM(`.icon-button`)],PF=[PM()],NF=[G()],MF=[G()],jF=[G()],AF=[G()],kF=[G()],OF=[G()],DF=[G()],EF=[G()],TF=[G({type:Boolean,reflect:!0})],wF=[G()],CF=[G({reflect:!0})],IF){constructor(){super(...arguments),y(this,LF,g(J,8,this)),g(J,11,this),y(this,RF,g(J,12,this,!1)),g(J,15,this),y(this,zF,g(J,16,this)),g(J,19,this),y(this,eI,g(J,20,this)),g(J,23,this),y(this,tI,g(J,24,this,`outline`)),g(J,27,this),y(this,nI,g(J,28,this)),g(J,31,this),y(this,rI,g(J,32,this)),g(J,35,this),y(this,iI,g(J,36,this)),g(J,39,this),y(this,aI,g(J,40,this)),g(J,43,this),y(this,oI,g(J,44,this,``)),g(J,47,this),y(this,sI,g(J,48,this,!1)),g(J,51,this),y(this,cI,g(J,52,this,`button`)),g(J,55,this),y(this,lI,g(J,56,this)),g(J,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&SF(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?dF`a`:dF`button`;return pF`
      <${t}
        part="base"
        class=${DM({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};J=e(IF),LF=new WeakMap,RF=new WeakMap,zF=new WeakMap,eI=new WeakMap,tI=new WeakMap,nI=new WeakMap,rI=new WeakMap,iI=new WeakMap,aI=new WeakMap,oI=new WeakMap,sI=new WeakMap,cI=new WeakMap,lI=new WeakMap,t(J,4,`button`,FF,uI,LF),t(J,4,`hasFocus`,PF,uI,RF),t(J,4,`name`,NF,uI,zF),t(J,4,`library`,MF,uI,eI),t(J,4,`variant`,jF,uI,tI),t(J,4,`src`,AF,uI,nI),t(J,4,`href`,kF,uI,rI),t(J,4,`target`,OF,uI,iI),t(J,4,`download`,DF,uI,aI),t(J,4,`label`,EF,uI,oI),t(J,4,`disabled`,TF,uI,sI),t(J,4,`type`,wF,uI,cI),t(J,4,`form`,CF,uI,lI),h(J,uI),_(uI,`styles`,[jM,cF]),_(uI,`dependencies`,{"kk-icon":fP});var dI=n`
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
`,fI,pI,mI,hI,gI,_I,vI,yI,bI,xI,SI,CI,wI,TI,Y,EI,DI,OI,kI,AI,jI,MI,NI,PI,FI,II,LI=class e extends (TI=dN,wI=[IM(`[part~="base"]`)],CI=[IM(`.alert__countdown-elapsed`)],SI=[G({type:Boolean,reflect:!0})],xI=[G()],bI=[G({type:Boolean,reflect:!0})],yI=[G({reflect:!0})],vI=[G({reflect:!0})],_I=[G({type:Number})],gI=[G({type:String,reflect:!0})],hI=[PM()],mI=[PM()],pI=[eN(`open`,{waitUntilFirstUpdate:!0})],fI=[eN(`duration`)],TI){constructor(){super(...arguments),g(Y,5,this),_(this,`autoHideTimeout`),_(this,`remainingTimeInterval`),_(this,`countdownAnimation`),_(this,`hasSlotController`,new xM(this,`icon`,`heading`,`action`)),_(this,`localize`,new bM(this)),_(this,`origemDoFoco`),y(this,EI,g(Y,8,this)),g(Y,11,this),y(this,DI,g(Y,12,this)),g(Y,15,this),y(this,OI,g(Y,16,this,!1)),g(Y,19,this),y(this,kI,g(Y,20,this,``)),g(Y,23,this),y(this,AI,g(Y,24,this,!1)),g(Y,27,this),y(this,jI,g(Y,28,this,``)),g(Y,31,this),y(this,MI,g(Y,32,this,`primary`)),g(Y,35,this),y(this,NI,g(Y,36,this,1/0)),g(Y,39,this),y(this,PI,g(Y,40,this)),g(Y,43,this),y(this,FI,g(Y,44,this,this.duration)),g(Y,47,this),y(this,II,g(Y,48,this,!1)),g(Y,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await bh(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);oF(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await bh(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,sF(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,sF(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return x`
      <div
        part="base"
        class=${DM({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${AM(this.tema,this.variant)??`primary`}`]:!0})}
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
                class=${DM({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};Y=e(TI),EI=new WeakMap,DI=new WeakMap,OI=new WeakMap,kI=new WeakMap,AI=new WeakMap,jI=new WeakMap,MI=new WeakMap,NI=new WeakMap,PI=new WeakMap,FI=new WeakMap,II=new WeakMap,t(Y,4,`base`,wI,LI,EI),t(Y,4,`countdownElement`,CI,LI,DI),t(Y,4,`open`,SI,LI,OI),t(Y,4,`heading`,xI,LI,kI),t(Y,4,`closable`,bI,LI,AI),t(Y,4,`tema`,yI,LI,jI),t(Y,4,`variant`,vI,LI,MI),t(Y,4,`duration`,_I,LI,NI),t(Y,4,`countdown`,gI,LI,PI),t(Y,4,`remainingTime`,hI,LI,FI),t(Y,4,`transicao`,mI,LI,II),t(Y,1,`handleOpenChange`,pI,LI),t(Y,1,`handleDurationChange`,fI,LI),h(Y,LI),_(LI,`styles`,[jM,CM,dI]),_(LI,`dependencies`,{"kk-icon-button":uI}),_(LI,`currentToastStack`),LI.define(`kk-alert`),SN.define(`kk-badge`);function RI(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var zI=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),RI(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,t.validity.valid?``:t.validationMessage===``?` `:t.validationMessage,t)}},eL=n`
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
`,tL=class extends dN{static styles=[jM,eL];localize=new bM(this);render(){return x`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}},nL=n`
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
`,rL,iL,aL,oL,sL,cL,lL,uL,dL,fL,pL,mL,hL,gL,_L,vL,yL,bL,xL,SL,CL,wL,TL,EL,DL,OL,kL,AL,jL,ML,NL,X,PL,FL,IL,LL,RL,zL,eR,tR,nR,rR,iR,aR,oR,sR,cR,lR,uR,dR,fR,pR,mR,hR,gR,_R,vR,yR,bR,xR,Z=class extends (NL=dN,ML=[IM(`.button`)],jL=[PM()],AL=[PM()],kL=[G()],OL=[G({reflect:!0})],DL=[G({reflect:!0})],EL=[G({reflect:!0})],TL=[G({type:Boolean,reflect:!0})],wL=[G({type:Boolean,reflect:!0})],CL=[G({type:Boolean,reflect:!0})],SL=[G({type:Boolean,reflect:!0})],xL=[G({type:Boolean,reflect:!0})],bL=[G({type:Boolean,reflect:!0})],yL=[G({type:Boolean,reflect:!0})],vL=[G({type:Boolean,reflect:!0})],_L=[G()],gL=[G()],hL=[G()],mL=[G()],pL=[G()],fL=[G()],dL=[G()],uL=[G()],lL=[G({attribute:`formaction`})],cL=[G({attribute:`formenctype`})],sL=[G({attribute:`formmethod`})],oL=[G({attribute:`formnovalidate`,type:Boolean})],aL=[G({attribute:`formtarget`})],iL=[eN(`disabled`,{waitUntilFirstUpdate:!0})],rL=[eN(`loading`,{waitUntilFirstUpdate:!0})],NL){constructor(){super(...arguments),g(X,5,this),_(this,`formControlController`,new bF(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new xM(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new bM(this)),y(this,PL,g(X,8,this)),g(X,11,this),y(this,FL,g(X,12,this,!1)),g(X,15,this),y(this,IL,g(X,16,this,!1)),g(X,19,this),y(this,LL,g(X,20,this,``)),g(X,23,this),y(this,RL,g(X,24,this,``)),g(X,27,this),y(this,zL,g(X,28,this,`default`)),g(X,31,this),y(this,eR,g(X,32,this,`medium`)),g(X,35,this),y(this,tR,g(X,36,this,!1)),g(X,39,this),y(this,nR,g(X,40,this,!1)),g(X,43,this),y(this,rR,g(X,44,this,!1)),g(X,47,this),y(this,iR,g(X,48,this,!1)),g(X,51,this),y(this,aR,g(X,52,this,!1)),g(X,55,this),y(this,oR,g(X,56,this,!1)),g(X,59,this),y(this,sR,g(X,60,this,!1)),g(X,63,this),y(this,cR,g(X,64,this,!1)),g(X,67,this),y(this,lR,g(X,68,this,`button`)),g(X,71,this),y(this,uR,g(X,72,this,``)),g(X,75,this),y(this,dR,g(X,76,this,``)),g(X,79,this),y(this,fR,g(X,80,this,``)),g(X,83,this),y(this,pR,g(X,84,this)),g(X,87,this),y(this,mR,g(X,88,this,`noreferrer noopener`)),g(X,91,this),y(this,hR,g(X,92,this)),g(X,95,this),y(this,gR,g(X,96,this)),g(X,99,this),y(this,_R,g(X,100,this)),g(X,103,this),y(this,vR,g(X,104,this)),g(X,107,this),y(this,yR,g(X,108,this)),g(X,111,this),y(this,bR,g(X,112,this)),g(X,115,this),y(this,xR,g(X,116,this)),g(X,119,this)}get validity(){return this.isButton()?this.button.validity:xF}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),RI(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=AM(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?dF`a`:dF`button`;return pF`
      <${r}
        part="base"
        class=${DM({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?pF`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?pF`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:pF`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?pF` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?pF`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};X=e(NL),PL=new WeakMap,FL=new WeakMap,IL=new WeakMap,LL=new WeakMap,RL=new WeakMap,zL=new WeakMap,eR=new WeakMap,tR=new WeakMap,nR=new WeakMap,rR=new WeakMap,iR=new WeakMap,aR=new WeakMap,oR=new WeakMap,sR=new WeakMap,cR=new WeakMap,lR=new WeakMap,uR=new WeakMap,dR=new WeakMap,fR=new WeakMap,pR=new WeakMap,mR=new WeakMap,hR=new WeakMap,gR=new WeakMap,_R=new WeakMap,vR=new WeakMap,yR=new WeakMap,bR=new WeakMap,xR=new WeakMap,t(X,4,`button`,ML,Z,PL),t(X,4,`hasFocus`,jL,Z,FL),t(X,4,`invalid`,AL,Z,IL),t(X,4,`title`,kL,Z,LL),t(X,4,`tema`,OL,Z,RL),t(X,4,`variant`,DL,Z,zL),t(X,4,`size`,EL,Z,eR),t(X,4,`caret`,TL,Z,tR),t(X,4,`disabled`,wL,Z,nR),t(X,4,`loading`,CL,Z,rR),t(X,4,`outline`,SL,Z,iR),t(X,4,`pill`,xL,Z,aR),t(X,4,`circle`,bL,Z,oR),t(X,4,`swipe`,yL,Z,sR),t(X,4,`expand`,vL,Z,cR),t(X,4,`type`,_L,Z,lR),t(X,4,`name`,gL,Z,uR),t(X,4,`value`,hL,Z,dR),t(X,4,`href`,mL,Z,fR),t(X,4,`target`,pL,Z,pR),t(X,4,`rel`,fL,Z,mR),t(X,4,`download`,dL,Z,hR),t(X,4,`form`,uL,Z,gR),t(X,4,`formAction`,lL,Z,_R),t(X,4,`formEnctype`,cL,Z,vR),t(X,4,`formMethod`,sL,Z,yR),t(X,4,`formNoValidate`,oL,Z,bR),t(X,4,`formTarget`,aL,Z,xR),t(X,1,`handleDisabledChange`,iL,Z),t(X,1,`handleLoadingChange`,rL,Z),h(X,Z),_(Z,`styles`,[jM,CM,nL]),_(Z,`dependencies`,{"kk-icon":fP,"kk-spinner":tL}),Z.define(`kk-button`);var SR=n`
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
`,CR,wR,TR,ER,DR,OR,kR,AR,jR,MR,NR,PR,FR,IR=class extends (kR=dN,OR=[IM(`.dialog`)],DR=[G({type:Boolean,reflect:!0})],ER=[G({reflect:!0})],TR=[G({attribute:`no-header`,type:Boolean,reflect:!0})],wR=[G({attribute:`has-form`,type:Boolean,reflect:!0})],CR=[eN(`open`,{waitUntilFirstUpdate:!0})],kR){constructor(){super(...arguments),g(AR,5,this),_(this,`hasSlotController`,new xM(this,`footer`)),_(this,`localize`,new bM(this)),y(this,jR,g(AR,8,this)),g(AR,11,this),y(this,MR,g(AR,12,this,!1)),g(AR,15,this),y(this,NR,g(AR,16,this,``)),g(AR,19,this),y(this,PR,g(AR,20,this,!1)),g(AR,23,this),y(this,FR,g(AR,24,this,!1)),g(AR,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return x`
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
    `}};AR=e(kR),jR=new WeakMap,MR=new WeakMap,NR=new WeakMap,PR=new WeakMap,FR=new WeakMap,t(AR,4,`dialog`,OR,IR,jR),t(AR,4,`open`,DR,IR,MR),t(AR,4,`label`,ER,IR,NR),t(AR,4,`noHeader`,TR,IR,PR),t(AR,4,`hasForm`,wR,IR,FR),t(AR,1,`handleOpenChange`,CR,IR),h(AR,IR),_(IR,`styles`,[jM,SR]),_(IR,`dependencies`,{"kk-icon-button":uI}),IR.define(`kk-dialog`),fP.define(`kk-icon`),uI.define(`kk-icon-button`);var LR=n`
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
`;(class extends dN{static styles=[jM,LR];static dependencies={"kk-icon":fP};localize=new bM(this);render(){return x`
      <div
        part="base"
        class=${DM({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),tL.define(`kk-spinner`);var RR=n`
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
`,zR=TM(class extends EM{constructor(e){if(super(e),e.type!==wM.PROPERTY&&e.type!==wM.ATTRIBUTE&&e.type!==wM.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(e.strings!==void 0)throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===dt||t===S)return t;let n=e.element,r=e.name;if(e.type===wM.PROPERTY){if(t===n[r])return dt}else if(e.type===wM.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return dt}else if(e.type===wM.ATTRIBUTE&&n.getAttribute(r)===t+``)return dt;return TN(e),t}}),ez=n`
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
`,tz,nz,rz,iz,az,oz,sz,cz,lz,uz,dz,fz,pz,mz,hz,Q,gz,_z,vz,yz,bz,xz,Sz,Cz,wz,Tz,Ez,Dz=class extends (hz=dN,mz=[IM(`input[type="checkbox"]`)],pz=[PM()],fz=[G()],dz=[G()],uz=[G()],lz=[G({reflect:!0})],cz=[G({type:Boolean,reflect:!0})],sz=[G({type:Boolean,reflect:!0})],oz=[RM(`checked`)],az=[G({reflect:!0,converter:mF})],iz=[G({type:Boolean,reflect:!0})],rz=[G({attribute:`help-text`})],nz=[eN([`checked`,`value`],{waitUntilFirstUpdate:!0})],tz=[eN(`disabled`,{waitUntilFirstUpdate:!0})],hz){constructor(){super(...arguments),g(Q,5,this),_(this,`validade`,new zI(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new xM(this,`help-text`)),y(this,gz,g(Q,8,this)),g(Q,11,this),y(this,_z,g(Q,12,this,!1)),g(Q,15,this),y(this,vz,g(Q,16,this,``)),g(Q,19,this),y(this,yz,g(Q,20,this,``)),g(Q,23,this),y(this,bz,g(Q,24,this)),g(Q,27,this),y(this,xz,g(Q,28,this,`medium`)),g(Q,31,this),y(this,Sz,g(Q,32,this,!1)),g(Q,35,this),y(this,Cz,g(Q,36,this,!1)),g(Q,39,this),_(this,`defaultChecked`,g(Q,52,this,!1)),g(Q,55,this),y(this,wz,g(Q,40,this,``)),g(Q,43,this),y(this,Tz,g(Q,44,this,!1)),g(Q,47,this),y(this,Ez,g(Q,48,this,``)),g(Q,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return x`
      <div
        class=${DM({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${DM({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${D(this.value)}
            .checked=${zR(this.checked)}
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
    `}};Q=e(hz),gz=new WeakMap,_z=new WeakMap,vz=new WeakMap,yz=new WeakMap,bz=new WeakMap,xz=new WeakMap,Sz=new WeakMap,Cz=new WeakMap,wz=new WeakMap,Tz=new WeakMap,Ez=new WeakMap,t(Q,4,`input`,mz,Dz,gz),t(Q,4,`hasFocus`,pz,Dz,_z),t(Q,4,`title`,fz,Dz,vz),t(Q,4,`name`,dz,Dz,yz),t(Q,4,`value`,uz,Dz,bz),t(Q,4,`size`,lz,Dz,xz),t(Q,4,`disabled`,cz,Dz,Sz),t(Q,4,`checked`,sz,Dz,Cz),t(Q,4,`form`,az,Dz,wz),t(Q,4,`required`,iz,Dz,Tz),t(Q,4,`helpText`,rz,Dz,Ez),t(Q,1,`handleStateChange`,nz,Dz),t(Q,1,`handleDisabledChange`,tz,Dz),t(Q,5,`defaultChecked`,oz,Dz),h(Q,Dz),_(Dz,`styles`,[jM,ez,RR]),_(Dz,`formAssociated`,!0),Dz.define(`kk-switch`);async function Oz(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{Et(n(a,i,o),i)};return o(),i.ask(t)}var kz=`instalar-ios`,Az=`instalar`,jz=e=>({type:`paragraph`,parts:[{text:e}]}),Mz=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),$=e=>({type:`heading`,text:e}),Nz=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),Pz=`Última atualização: dezembro de 2026`,Fz=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:Pz,blocks:[$(`1. Aceitação dos termos`),jz(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),$(`2. O que é o aplicativo`),jz(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),$(`3. As partidas`),jz(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),$(`4. Uso permitido`),jz(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),Nz(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),$(`5. Limitação de responsabilidade`),Mz(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),$(`6. Alterações nos termos`),jz(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),$(`7. Lei aplicável`),jz(`Estes termos seguem a legislação brasileira.`),$(`8. Contato`),jz(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:Pz,blocks:[$(`1. Nada sai do aparelho`),Mz(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),$(`2. O que fica guardado`),jz(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),Nz(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),jz(`Nenhum desses dados diz quem você é, e o aplicativo não os envia a lugar algum.`),$(`3. Conexão com a internet`),jz(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),$(`4. Compartilhar`),jz(`O botão Compartilhar abre a folha do próprio aparelho com um texto curto: o nome do jogo, o resultado (quando é o do fim da partida) e o endereço do aplicativo. Ele só sai se você escolher para quem mandar, e o Kobi Jogos não fica sabendo de nada.`),$(`5. Como apagar`),jz(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),$(`6. Lei Geral de Proteção de Dados`),jz(`Como o aplicativo não trata dado pessoal, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),$(`7. Alterações nesta política`),jz(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:Pz,blocks:[jz(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),$(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},jz(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),$(`2. Ícones e fontes`),Mz(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[Mz(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),$(`1. Uso permitido`),Mz(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),$(`2. Restrições`),jz(`Sem autorização por escrito do titular, não é permitido:`),Nz(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),$(`3. Materiais de terceiros`),jz(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),$(`4. Isenção de garantias`),Mz(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],Iz=new Map(Fz.map(e=>[e.id,e])),Lz=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function Rz(){if(!await function(e,t){return Oz(t.titulo,!1,n=>x`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}(E.acoes,{titulo:E.sobre.apagarTitulo,texto:E.sobre.apagarTexto,rotuloConfirmar:E.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!Lz.has(t)&&localStorage.removeItem(t);pa(E.sobre.apagado),Mt()}function zz(e){let{kind:t,id:n}=e.detail;t===`action`&&function(e,t){return e===Az?(Rt(),!0):e===kz&&(Oz(t.instalarIos,void 0,e=>x`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}(n,{...E.instalacao,fechar:E.acoes.fechar})||(t===`document`?b(`sobre/${n}`):t===`notice`?b(`ajustes`):n===`atalho`?location.assign(SA):n===`apagar`&&Rz())}function eB(e){let t=e===void 0?void 0:function(e){return Iz.get(e)}(e);return t===void 0?{cabecalho:{titulo:E.modulos.sobre,voltarPara:`home`},conteudo:function(){var e;let t=[...(e=E.instalacao,[...typeof navigator<`u`&&(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)?[{id:kz,icon:`brand-apple`,label:e.instalarIos}]:[],...Lt()?[{id:Az,icon:`download`,label:e.instalar}]:[]]),...wA()?[{id:`atalho`,icon:`device-mobile`,label:E.instalacao.atalho}]:[],{id:`apagar`,icon:`trash`,label:E.sobre.apagarPartidas,danger:!0}];return C`<kk-about
    name=${E.app.nome}
    version=${`2.0.24`}
    tagline=${E.home.sub}
    logo="./icons/kobi-jogos.svg"
    author="Luiz Marin"
    year="2026"
    email=${E.sobre.email}
    features-label=${E.sobre.oQueFaz}
    .badges=${[{icon:`wifi-off`,label:E.sobre.seloOffline},{icon:`ad-off`,label:E.sobre.seloSemAnuncio},{icon:`eye-off`,label:E.sobre.seloSemRastreio},{icon:`accessible`,label:E.sobre.seloAcessivel}]}
    .features=${[{icon:`puzzle`,color:`#1458a8`,title:E.sobre.recRaciocinio,text:E.sobre.recRaciocinioTexto},{icon:`cards`,color:`#b3201f`,title:E.sobre.recPecas,text:E.sobre.recPecasTexto},{icon:`bolt`,color:`#1e7a3c`,title:E.sobre.recReflexo,text:E.sobre.recReflexoTexto},{icon:`player-pause`,color:`#7048e8`,title:E.sobre.recPartida,text:E.sobre.recPartidaTexto}]}
    .notices=${[{icon:`shield-lock`,title:E.sobre.privacidadeTitulo,text:E.sobre.privacidadeTexto},{id:`acessibilidade`,icon:`accessible`,title:E.sobre.acessibilidadeTitulo,text:E.sobre.acessibilidadeTexto}]}
    .actions=${t}
    .documents=${Fz}
    @kk-about-select=${zz}
  ></kk-about>`}()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:function(e){return C`<kk-about .document=${e} .documents=${Fz} @kk-about-select=${zz}></kk-about>`}(t)}}fe(`./ui`);var tB=document.querySelector(`#app`),nB={modulo:`home`,args:[],query:new URLSearchParams},rB=()=>bA.find(e=>e.id===nB.modulo);function iB(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function aB(){if(tB===null)return;let e=rB();if(document.documentElement.dataset.modulo=e===void 0?nB.modulo:`jogo`,e!==void 0){document.title=`${e.nome} — Kobi Jogos`,br(C`${Pr(`${nB.modulo}/${nB.args[0]??``}`,e.tela(nB.args[0],sB))}`,tB);return}let{cabecalho:t,conteudo:n}=function(){switch(nB.modulo){case`home`:return{cabecalho:{titulo:E.app.nome},conteudo:AA()};case`sobre`:return eB(nB.args[0]);case`ajustes`:return{cabecalho:{titulo:E.modulos.ajustes,voltarPara:`home`},conteudo:ma()};default:return{cabecalho:{titulo:E.erro.naoEncontrado,voltarPara:`home`},conteudo:Nt()}}}();document.title=nB.modulo===`home`?`Kobi Jogos`:`${t.titulo} — Kobi Jogos`,br(C`${Pr(nB.modulo,EA(t,n,sB))}`,tB),iB()}var oB=!1;function sB(){oB||(oB=!0,requestAnimationFrame(()=>{oB=!1,aB()}))}function cB(){(function(){{let e=`pt-BR`;(function(e){ui(e),function(e){zi(e)}(e)})(e),document.documentElement.dir=function(e){let{lingua:t,escrita:n}=ri(e);return n===``?ai.has(t)?`rtl`:`ltr`:oi.has(n)?`rtl`:`ltr`}(e),document.documentElement.lang=e;try{localStorage.setItem(`jogos_idioma`,e)}catch{}}})(),tB!==null&&(tB.removeAttribute(`aria-busy`),function(e){jt=e}(aB),function(e,t){let n=!0;(function(e){addEventListener(`hashchange`,()=>e(ae())),e(ae())})(t=>{e(t),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1})}(e=>{nB=e;for(let e of bA)e.esquecer();aB(),iB()}),document.addEventListener(`keydown`,e=>{nB.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&rB()?.tecla?.(e.key,sB)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>rB()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||nB.args[0]!==`jogar`||rB()?.bater?.()&&sB()},1e3),function(e){return Ft.add(e),()=>Ft.delete(e)}(sB),function(e){let t=()=>{CA=!0,e()};addEventListener(`appinstalled`,()=>{t(),pa(E.instalacao.instalou)}),navigator.getInstalledRelatedApps?.().then(e=>{e.length>0&&t()}).catch(()=>void 0)}(sB),function(){let e=ha({onNeedRefresh(){(function(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),da(`primary`,n,` ${e.texto} `,r).toast()})(E.atualizacao,()=>{e(!0)})}})}(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&b(`home`);try{cB()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{jA as n,_M as t};