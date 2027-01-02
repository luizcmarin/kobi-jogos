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

Kobi Jogos, grátis e sem anúncio:`,copiado:`Texto copiado: é só colar na conversa.`,falhou:`Este aparelho não deixou compartilhar nem copiar.`},instalacao:{convite:`Instalar`,atalho:`Criar atalho`,instalou:`O Kobi Jogos foi instalado. Abra pelo ícone dele.`,textoIos:`No iPhone e no iPad, abra o Kobi Jogos no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar as partidas depois de sete dias sem uso.`},ajustes:{abas:`As seções dos Ajustes`},acessibilidade:{intro:`O Kobi Jogos é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade). As telas do Kobi Jogos são lidas em voz alta; os jogos de reflexo (o Gato no Telhado, o Bolo de Andares, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama), o Frutas, os Ladrilhos, o Empurra-caixa, a Feira, o Tangram e o Quebra-cabeça pedem a visão.`,fonteTexto:`O Kobi Jogos usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele tem`,recRaciocinio:`Raciocínio`,recRaciocinioTexto:`O Sudoku, as Pontes, os Ladrilhos, o Campo Minado, o Jardim, o Frutas, os Barquinhos, o Palpite, os Enigmas, o Caça-palavras, as Tintas, o Empurra-caixa, a Feira, o Tangram e o Quebra-cabeça`,recPecas:`Cartas e peças`,recPecasTexto:`O Xadrez, o Ludo, o Pife, o Dominó, o Quatro em Linha, a Paciência, as Damas, a Mancala, o Kobijong, a Bicharada e a Memória`,recReflexo:`Reflexo`,recReflexoTexto:`O Gato no Telhado, o Bolo de Andares, o Minigolfe, a Cobrinha, as Bolhas, as Toupeiras, o Quebra-blocos e o Fliperama`,recPartida:`A partida espera`,recPartidaTexto:`Saiu no meio? Ela continua de onde parou, neste aparelho`,seloSemAnuncio:`Sem anúncio`,privacidadeTitulo:`Nada sai do aparelho`,privacidadeTexto:`Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só aqui, e a foto do Quebra-cabeça também. O Compartilhar manda só o texto que você vê, para quem você escolher.`,acessibilidadeTexto:`O Kobi Jogos segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão nas telas dele. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`,apagarPartidas:`Apagar as partidas e os recordes`,apagarTitulo:`Apagar as partidas e os recordes?`,apagarTexto:`As partidas no meio, os melhores tempos e as opções de cada jogo saem deste aparelho, e não há como desfazer. O tema e a acessibilidade ficam.`,apagado:`As partidas e os recordes foram apagados.`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`Este aparelho não respondeu. Tentar de novo costuma resolver.`},atualizacao:{titulo:`Versão nova do Kobi Jogos`,texto:`A sua partida continua.`,acao:`Atualizar`}});(function(e){kt=e})(()=>E);var{temaAtual:sa,aplicarTema:ca,alternarTema:la}=function(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?`#0f1115`:`#ffffff`);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}(`jogos_tema`),ua={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function da(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,ua[e]),n.append(r,...t),document.body.append(n),n}function fa(e,t=`success`,n){let r=da(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function pa(e,t=`success`){fa(e,t,ti)}function ma(){return zr({acessibilidade:ei,tema:{temaAtual:sa,aplicarTema:ca},notificar:pa,frases:E.acessibilidade})}function ha(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u;return l=async function(){if(`serviceWorker`in navigator){if(!(c=await aa(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-XocebZZQ.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)})))return;u=()=>{c?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}(),async(e=!0)=>{await l,u?.()}}var D=e=>e??S;function ga(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}var _a=[{nome:`vermelho`,cor:`#f2503f`,sombra:`#a82a1d`},{nome:`verde`,cor:`#35b36a`,sombra:`#1d7a43`},{nome:`roxo`,cor:`#8a55dd`,sombra:`#5b2fa3`},{nome:`rosa`,cor:`#ff86b5`,sombra:`#c24a7c`},{nome:`laranja`,cor:`#ff9630`,sombra:`#b95f0a`},{nome:`branco`,cor:`#fdf6e6`,sombra:`#c2ae86`}],va={nome:`amarelo`,cor:`#ffd22e`,sombra:`#b98500`};function ya(e,{cor:t,sombra:n}){let r=`M${-e+7} -15 H${e-20} Q${e-6} -13 ${e-2} 0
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
  <circle cx="-2.5" cy="-4" r="1.6" fill="#fff" opacity="0.8"></circle>`,Ea=`#231a33`,Da=(e,t,n,r)=>w`${[e-n,e+n].map(e=>w`<circle cx=${e} cy=${t} r=${r} fill=${Ea}></circle>
      <circle cx=${e+r*.35} cy=${t-r*.35} r=${r*.35} fill="#fff"></circle>`)}`,Oa=w`<path d="M-27 -8 L-27 -36 Q-25 -40 -21 -37 L-7 -27 H7 L21 -37 Q25 -40 27 -36 L27 -8 Z"
    fill="#ff9f1c"></path>
  <path d="M-21 -20 V-30 L-12 -23 Z M21 -20 V-30 L12 -23 Z" fill="#ffd1dc"></path>
  <ellipse rx="30" ry="26" fill="#ff9f1c"></ellipse>
  <path d="M-5 -25 V-15 M5 -25 V-15" stroke="#d9730b" stroke-width="4" stroke-linecap="round"></path>
  <ellipse cy="11" rx="14" ry="10" fill="#fff1dc"></ellipse>${Da(0,-2,12,4.6)}
  <path d="M-4 5 H4 L0 10 Z" fill="#e8476f" stroke="#e8476f" stroke-width="2" stroke-linejoin="round"></path>
  <path d="M-6 13 Q-3 16 0 12 Q3 16 6 13" stroke=${Ea} stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M-19 8 L-34 5 M-19 13 L-33 16 M19 8 L34 5 M19 13 L33 16" stroke="#fff" stroke-width="2"
    stroke-linecap="round"></path>`,ka=w`<ellipse rx="27" ry="25" fill="#c98850"></ellipse>
  <path d="M-18 -18 C-36 -24 -37 8 -27 13 C-20 13 -18 -2 -13 -14 Z M18 -18 C36 -24 37 8 27 13 C20 13 18 -2 13 -14 Z"
    fill="#7d4a22"></path>
  <ellipse cy="11" rx="15" ry="11" fill="#ffeeda"></ellipse>${Da(0,-3,10,4.2)}
  <ellipse cy="5" rx="5.5" ry="4" fill=${Ea}></ellipse>
  <path d="M-4 15 H4 V20 A4 4 0 0 1 -4 20 Z" fill="#ff5d6c"></path>
  <path d="M-7 13 Q0 18 7 13" stroke=${Ea} stroke-width="2.2" fill="none" stroke-linecap="round"></path>`,Aa=w`<path d="M-26 -8 L-25 -33 L-9 -24 H9 L25 -33 L26 -8 Z" fill="#7a5aa8"></path>
  <ellipse cy="1" rx="28" ry="27" fill="#9b7bd0"></ellipse>
  <path d="M-14 12 Q0 34 14 12 Q0 5 -14 12 Z" fill="#e9defb"></path>
  <circle cx="-11.5" cy="-6" r="12" fill="#fff"></circle><circle cx="11.5" cy="-6" r="12" fill="#fff"></circle>
  <circle cx="-11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>
  <circle cx="11.5" cy="-6" r="12" fill="none" stroke="#ffb81c" stroke-width="3"></circle>${Da(0,-6,10,5.4)}
  <path d="M-4.5 1 H4.5 L0 10 Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="2" stroke-linejoin="round"></path>`,ja=w`<path d="M0 -2 C-8 -26 -34 -24 -28 -4 C-34 12 -14 22 0 4 C14 22 34 12 28 -4 C34 -24 8 -26 0 -2 Z"
    fill="#7447d6"></path>
  <circle cx="-17" cy="-8" r="5" fill="#ffd83d"></circle><circle cx="17" cy="-8" r="5" fill="#ffd83d"></circle>
  <circle cx="-14" cy="8" r="3.5" fill="#7fe3f5"></circle><circle cx="14" cy="8" r="3.5" fill="#7fe3f5"></circle>
  <path d="M0 -10 V12 M0 -10 L-6 -19 M0 -10 L6 -19" stroke=${Ea} stroke-width="3.5" stroke-linecap="round"></path>`,Ma=(e,t,n)=>w`<circle r="48" fill=${t}></circle><circle cy="-3" r="44" fill=${e}></circle>
    ${n}
    <path d="M-31 -16 A34 34 0 0 1 -8 -36" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"
      opacity="0.85"></path>`,Na=[Ma(`#ff5a4a`,`#b32c1f`,w`<path d="M0 25 C-34 2 -24 -20 -9 -18 Q-2 -17 0 -9 Q2 -17 9 -18 C24 -20 34 2 0 25 Z" fill="#fff"></path>`),Ma(`#ffc62b`,`#c98a00`,w`<path d="M0 -23 L7 -6 L25 -5 L11 6 L16 24 L0 14 L-16 24 L-11 6 L-25 -5 L-7 -6 Z" fill="#fff"
      stroke="#fff" stroke-width="4" stroke-linejoin="round"></path>`),Ma(`#35b36a`,`#1b7340`,w`<path d="M-20 20 C-26 -10 0 -22 23 -19 C25 6 10 25 -20 20 Z" fill="#fff"></path>
      <path d="M-18 18 L9 -7" stroke="#35b36a" stroke-width="5" stroke-linecap="round"></path>`),Ma(`#2f86ee`,`#1a529c`,w`<path d="M0 -25 C15 -4 20 4 20 11 A20 17 0 0 1 -20 11 C-20 4 -15 -4 0 -25 Z" fill="#fff"></path>`),Ma(`#9159e6`,`#5b2fa3`,w`<path d="M8 -23 A24 24 0 1 0 23 13 A20 20 0 0 1 8 -23 Z" fill="#fff"></path>`),Ma(`#fff3d9`,`#cdb588`,w`<path d="M-24 1 Q-4 -19 14 0 L26 -12 V14 L14 3 Q-4 22 -24 1 Z" fill="#f2672e"></path>
      <circle cx="-11" cy="-1" r="3.6" fill="#231a33"></circle>`)],Pa=w`<g fill="none" stroke="#e0559b" stroke-width="8" stroke-linecap="round">
    <path d="M-20 14 C-36 12 -34 30 -48 24"></path><path d="M20 14 C36 12 34 30 48 24"></path>
    <path d="M-12 20 C-18 34 -28 26 -30 36"></path><path d="M12 20 C18 34 28 26 30 36"></path>
  </g>
  <path d="M-27 6 C-30 -26 30 -26 27 6 C27 26 -27 26 -27 6 Z" fill="#ff7fbd"></path>
  <ellipse cx="-14" cy="-9" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-24 -14 -9)"></ellipse>
  <circle cx="-10" cy="2" r="6.5" fill="#fff"></circle><circle cx="10" cy="2" r="6.5" fill="#fff"></circle>
  <circle cx="-10" cy="0.4" r="3.6" fill="#231a33"></circle><circle cx="10" cy="0.4" r="3.6" fill="#231a33"></circle>
  <circle cx="-18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <circle cx="18" cy="11" r="3.4" fill="#ff5a4a" opacity="0.55"></circle>
  <ellipse cy="13" rx="4.4" ry="3.4" fill="#a82a6b"></ellipse>`,Fa=46,Ia=58,La={calma:[`Calma`,34],normal:[`Normal`,46],ligeira:[`Ligeira`,62]},Ra=.35,za=12,eo=3,to=5,no=1,ro=5,io=.6,ao=e=>e.ate-e.de,oo=e=>(e.de+e.ate)/2,so=e=>e.camadas.at(-1),co=e=>e.camadas.length-1,lo=e=>La[e.ritmo][1]*(1+Ra*Math.log1p(co(e)/za)),uo=(e,t)=>({ritmo:e,camadas:[{numero:0,meio:0,de:-23,ate:23}],lado:t()<.5?-1:1,tempo:0,seguidos:0,cheios:0,pontos:0,acabou:!1});function fo(e){let t=Ia+ao(so(e))/2,n=-e.lado,r=e.tempo/1e3*lo(e),i=(t-Fa)/eo;if(r<i)return{fora:e.lado*(t-r*eo),vai:n};let a=(r-i)%184;return a<92?{fora:e.lado*(Fa-a),vai:n}:{fora:e.lado*(a-138),vai:e.lado}}function po(e){let t=so(e),n=oo(t)+fo(e).fora,r=ao(t)/2;return{numero:e.camadas.length,meio:n,de:n-r,ate:n+r}}var mo=(e,t)=>{e.acabou||(e.tempo+=t)};function ho(e,t){return e.pontos+=t.pontos,e.lado=-e.lado,e.tempo=0,t}var go=`#231a33`,_o=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},vo=[{massa:`#ffb13d`,sombra:`#ee8f14`,recheio:`#fff3d6`,cobertura:`#ff5f9e`,brilho:`#ffb3d1`},{massa:`#8a4b2a`,sombra:`#6b3519`,recheio:`#ffcf70`,cobertura:`#fff1dc`,brilho:`#ffffff`},{massa:`#ff8fb8`,sombra:`#ec6a9b`,recheio:`#ffffff`,cobertura:`#a8326e`,brilho:`#e071a6`},{massa:`#5cc97a`,sombra:`#37a858`,recheio:`#fff6c4`,cobertura:`#5a2d18`,brilho:`#9a5a38`},{massa:`#ffe06b`,sombra:`#f2be2e`,recheio:`#ff7a59`,cobertura:`#37b6e6`,brilho:`#a6e6ff`},{massa:`#9b6be8`,sombra:`#7a48cc`,recheio:`#ffe3f4`,cobertura:`#ffd43b`,brilho:`#fff3b0`},{massa:`#ff7355`,sombra:`#e0512f`,recheio:`#fff0d9`,cobertura:`#7ddf92`,brilho:`#d2ffdc`},{massa:`#4ea7f2`,sombra:`#2a82d4`,recheio:`#ffffff`,cobertura:`#ff8a3c`,brilho:`#ffcfa6`}],yo=[`#ffffff`,`#ffe14d`,`#3fd0ff`,`#7df06b`,`#ff5f9e`],bo=5;function xo(e){let t=vo[e.numero%vo.length],[n,r]=[e.de-e.meio,e.ate-e.meio],i=ao(e),a=Math.min(1.6,i/2),o=`M${n} ${1.4+a}V${a} Q${n} 0 ${n+a} 0 H${r-a} Q${r} 0 ${r} ${a}V2.6`;for(let t=Math.ceil(r/bo);t*bo>n-bo;--t){let[i,a]=[Math.min(r,t*bo),Math.max(n,(t-1)*bo)];if(i-a<.3)continue;let s=3.4+_o(e.numero,t)*3.6;o+=` L${i} 2.6 C${i} ${s} ${a} ${s} ${a} 2.6`}let s=[];for(let t=Math.ceil(n/4);t*4<r-.8;t+=1){let i=t*4+_o(t,e.numero)*2.4;i>n+.8&&i<r-.8&&s.push(w`<path d=${`M${(i-.5).toFixed(2)} ${(.9+_o(e.numero+9,t)*1.1).toFixed(2)} l1 ${(_o(t,5)-.5).toFixed(2)}`}
        stroke=${yo[Math.floor(_o(t+3,e.numero)*yo.length)]}></path>`)}return w`<rect x=${n} y="0.6" width=${i} height=${10.4} rx=${Math.min(1.4,i/2)} fill=${t.massa}></rect>
    <rect x=${n} y=${8.6} width=${i} height="2.4" rx=${Math.min(1.2,i/2)} fill=${t.sombra}></rect>
    <rect x=${n} y="6.6" width=${i} height="1.5" fill=${t.recheio}></rect>
    <path d=${`${o} Z`} fill=${t.cobertura}></path>
    ${i>5?w`<path d=${`M${n+2} 0.9 H${n+Math.min(i*.4,9)}`} stroke=${t.brilho} stroke-width="0.8" stroke-linecap="round"></path>`:``}
    <g stroke-width="0.8" stroke-linecap="round">${s}</g>`}var So=w`<path d="M-6 2 Q-2.5 10 -10 15.5 Q-12 18 0 18 Q12 18 10 15.5 Q2.5 10 6 2 Z" fill="#d9f1ff"></path>
  <path d="M-30 0 H30 Q29 5.6 20 5.6 H-20 Q-29 5.6 -30 0 Z" fill="#f4fbff"></path>
  <path d="M-30 0 H30 Q29.8 1.8 28.6 2.8 H-28.6 Q-29.8 1.8 -30 0 Z" fill="#a9dcfa"></path>
  ${[-24,-16,-8,0,8,16,24].map(e=>w`<circle cx=${e} cy="4.2" r="0.9" fill="#ff8fb8"></circle>`)}`,Co=w`<rect x="-400" y="17" width="800" height="120" fill="#ff5d73"></rect>
  <path d="M-400 17 H400" stroke="#fff" stroke-width="2.4"></path>
  ${Array.from({length:41},(e,t)=>w`<rect x=${(t-20)*20} y="18.2" width="10" height="120" fill="#fff" opacity="0.3"></rect>`)}
  ${[24,36,48,60,72].map(e=>w`<rect x="-400" y=${e} width="800" height="6" fill="#fff" opacity="0.3"></rect>`)}
  <ellipse cx="0" cy="18" rx="19" ry="2.6" fill="#a81e45" opacity="0.45"></ellipse>
  ${So}`,wo=w`<path d="M0.4 -5 Q1 -11 5.6 -12.6" stroke="#3a8f3f" stroke-width="1" fill="none" stroke-linecap="round"></path>
  <path d="M5.6 -12.6 q4.6 -2 6 1 q-3.6 2.4 -6 -1 Z" fill="#55c35b"></path>
  <circle cy="-3" r="4" fill="#d3122f"></circle><circle cx="-0.4" cy="-3.5" r="3.3" fill="#f5333f"></circle>
  <circle cx="-1.6" cy="-4.8" r="1" fill="#fff" opacity="0.85"></circle>`;function To(e,t,n){let r=Math.sin(n/55)*26,i=e/2;return w`<path d=${`M${-i+.6} 1 L0 -13 L${i-.6} 1`} fill="none" stroke="#ff3d7f" stroke-width="0.9" stroke-linejoin="round"></path>
    <g transform=${`translate(0 -16) scale(${t} 1)`}>
      <path d="M-5 0 L-10.5 -2.4 L-9.6 0.6 L-11 2.8 L-5 2.6 Z" fill="#1d7fd1"></path>
      <ellipse cx="0" cy="0.6" rx="6.4" ry="4.8" fill="#41aef5"></ellipse>
      <ellipse cx="1.4" cy="2.4" rx="4" ry="2.6" fill="#ffffff"></ellipse>
      <circle cx="4.6" cy="-2.6" r="3.7" fill="#41aef5"></circle>
      <path d="M7.8 -3.4 L12 -2 L7.8 -0.8 Z" fill="#ffb300"></path>
      <circle cx="5.6" cy="-3.2" r="1.3" fill="#fff"></circle><circle cx="6" cy="-3.1" r="0.75" fill=${go}></circle>
      <circle cx="4" cy="-0.8" r="0.9" fill="#ff8fb8" opacity="0.9"></circle>
      <path d="M1.6 -1 Q-3 -10 -7.4 -8.4 Q-7 -2 -1.6 1 Z" fill="#1d7fd1" transform=${`rotate(${r.toFixed(0)} 0 0)`}></path>
      <path d="M0.4 4.8 L0 3.6 M2 4.8 L2 3.6" stroke="#ffb300" stroke-width="0.9" stroke-linecap="round"></path>
    </g>`}var Eo=`M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z`,Do=[[0,`#5db8f8`,`#d9f5ff`],[8,`#58a5fb`,`#ffd6ee`],[13,`#a884f5`,`#ffc4cf`],[18,`#ff6f91`,`#ffd27a`],[28,`#7440c4`,`#ff8fb0`],[40,`#1a1f63`,`#6a51c0`],[60,`#0d0f3a`,`#2f2a86`],[95,`#12082e`,`#5a1f86`]],Oo=(e,t)=>Number.parseInt(e.slice(1+t*2,3+t*2),16),ko=(e,t,n)=>`rgb(${[0,1,2].map(r=>Math.round(Oo(e,r)+(Oo(t,r)-Oo(e,r))*n)).join(` `)})`,Ao=(e,t)=>w`<path fill=${t}
    d="M-12 5 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>
  <path fill=${e} d="M-12 3.6 a4.5 4.5 0 0 1 1 -8.4 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.1 Z"></path>`,jo=Ao(`#ffffff`,`#d3ecfb`),Mo=Ao(`#ffe3d3`,`#ffb9a6`),No=(e,t)=>w`<path d="M-3 9 L-1.8 15 M3 9 L1.8 15" stroke="#8a4b2a" stroke-width="0.6"></path>
  <path d="M0 -11 A10 10 0 0 1 10 -1 Q9.4 5 3 9.6 H-3 Q-9.4 5 -10 -1 A10 10 0 0 1 0 -11 Z" fill=${e}></path>
  <path d="M0 -11 Q5.6 -6 4.6 1 Q3.8 6 1.4 9.6 H-1.4 Q-3.8 6 -4.6 1 Q-5.6 -6 0 -11 Z" fill=${t}></path>
  <rect x="-2.4" y="14.6" width="4.8" height="3.6" rx="0.9" fill="#b9692f"></rect>`,Po=w`<path d="M0 7 q3 4 -1 8 q-4 4 0 8" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M0 -8 L6 0 L0 8 L-6 0 Z" fill="#ffd43b"></path><path d="M0 -8 L6 0 H0 Z M0 8 L-6 0 H0 Z" fill="#ff5f9e"></path>
  <path d="M-2.4 14 l3 1.4 m-5 3 l3.4 0.6" stroke="#37b6e6" stroke-width="1.4" stroke-linecap="round"></path>`,Fo=w`<path d="M-34 0.6 H-14" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.7"></path>
  <path d="M-11 -6 L-7 -1 H-12 Z" fill="#ff5f9e"></path><path d="M-12 -1.6 H7 Q12 -1 12 1 Q12 3 7 3 H-9 Q-12 2 -12 -1.6 Z" fill="#fff"></path>
  <path d="M-3 1 L-9 8 H-5.6 L3 1 Z" fill="#37b6e6"></path>
  ${[-5,-1.6,1.8,5.2].map(e=>w`<circle cx=${e} cy="0" r="0.8" fill="#2a82d4"></circle>`)}`,Io=w`<circle r="14" fill="#fff6d0" opacity="0.25"></circle><circle r="10.5" fill="#fff2b8"></circle>
  <circle cx="-3.4" cy="-3" r="2.1" fill="#f0dc8c"></circle><circle cx="3.6" cy="1" r="1.5" fill="#f0dc8c"></circle>
  <circle cx="-1" cy="5" r="1.3" fill="#f0dc8c"></circle>`,Lo=w`<circle r="8" fill="#ff9d5c"></circle><path d="M-7.6 -2.4 Q0 0.6 7.6 -2.4 M-7.8 2 Q0 5 7.8 2" stroke="#ffc48f" stroke-width="1.6" fill="none"></path>
  <ellipse rx="14" ry="3.6" fill="none" stroke="#ffe08a" stroke-width="1.7" transform="rotate(-16)" stroke-dasharray="30 15.4" stroke-dashoffset="-1"></ellipse>`,Ro=w`<circle r="6.4" fill="#37d0c4"></circle><circle cx="-2" cy="-2" r="1.7" fill="#8ff2e4"></circle><circle cx="2.4" cy="1.6" r="1.1" fill="#1ba99e"></circle>`,zo=w`<path d="M-5 -1 A5 5.6 0 0 1 5 -1 Z" fill="#c9fbff"></path><circle cx="0" cy="-2.6" r="1.7" fill="#6fe06a"></circle>
  <circle cx="-0.6" cy="-3" r="0.4" fill=${go}></circle><circle cx="0.7" cy="-3" r="0.4" fill=${go}></circle>
  <ellipse cy="0.6" rx="10" ry="2.9" fill="#ff5f9e"></ellipse>${[-6,-2,2,6].map(e=>w`<circle cx=${e} cy="1" r="0.9" fill="#ffe14d"></circle>`)}`,es=w`<path d="M-2.4 8 Q0 15 2.4 8 Z" fill="#ffb300"></path><path d="M-3.4 3 L-6.6 8.6 L-2.6 7 Z M3.4 3 L6.6 8.6 L2.6 7 Z" fill="#f5333f"></path>
  <path d="M0 -11 Q5.4 -4 3 8 H-3 Q-5.4 -4 0 -11 Z" fill="#fff"></path><path d="M0 -11 Q2.7 -7.6 3.5 -4.4 H-3.5 Q-2.7 -7.6 0 -11 Z" fill="#f5333f"></path>
  <circle cy="0" r="1.9" fill="#37b6e6"></circle>`,ts=[[0,20,1,jo],[2.5,92,.8,jo],[5,16,1,Po],[7,84,1.1,jo],[10,95,.85,No(`#ff5f9e`,`#ffe06b`)],[12,22,1.1,jo],[14.5,14,.65,No(`#37b6e6`,`#ffffff`)],[17,90,1,Mo],[20,26,1,Fo],[23,92,1.2,Mo],[25,18,.9,Mo],[32,88,1.1,Io],[44,18,.9,es],[52,92,1,Lo],[60,18,1,Ro],[68,90,.95,zo],[78,20,1.2,Lo],[90,92,1,es],[102,18,1,zo],[116,92,1.3,Ro]],ns=9,rs=w`${Array.from({length:46},(e,t)=>{let n=.35+_o(t,3)*.55;return w`<circle cx=${(_o(t,1)*110).toFixed(1)} cy=${(_o(t,2)*130).toFixed(1)} r=${n.toFixed(2)}></circle>`})}`,is=`#231a33`,as=e=>{let[t,n,r]=e?[`#1c7a39`,`#4cc46c`,`#2c9a4b`]:[`#8a4a14`,`#f0a040`,`#c97421`];return w`<rect x="-17" y="-13" width="34" height="31" rx="6" fill=${t}></rect>
    <rect x="-17" y="-17" width="34" height="31" rx="6" fill=${n}></rect>
    <path d="M-17 -8.5 H17 M-17 5.5 H17" stroke=${r} stroke-width="2.5"></path>
    <path d="M-12 -13.5 H-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.6"></path>
    ${e?w`<path d="M-8 -2 L-2 4 L9 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"
            stroke-linejoin="round"></path>`:w`<path d="M-12.5 5 L12.5 -8" stroke=${r} stroke-width="4" stroke-linecap="round"></path>`}`},os=w`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="#ffd83d" opacity="0.45"></rect>
  <rect x="-13" y="-13" width="26" height="26" rx="6" fill="none" stroke="#d97a00" stroke-width="3"
    stroke-dasharray="7 5.5"></rect>
  <circle r="4" fill="#d97a00"></circle>`,ss=w`<ellipse cy="15" rx="13" ry="3.5" fill="#000" opacity="0.18"></ellipse>
  <circle cx="-11.5" cy="-5" r="4.5" fill="#7a431c"></circle><circle cx="11.5" cy="-5" r="4.5" fill="#7a431c"></circle>
  <ellipse cy="3" rx="14.5" ry="13.5" fill="#a8622c"></ellipse>
  <path d="M-14 -4 A14 14 0 0 1 14 -4 Z" fill="#ff4d3d"></path>
  <rect x="-17" y="-6" width="34" height="4.5" rx="2.2" fill="#d1281c"></rect>
  <path d="M-8 -11 Q-5 -15 0 -15.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.7"></path>
  <circle cx="-6" cy="2" r="2.6" fill=${is}></circle><circle cx="6" cy="2" r="2.6" fill=${is}></circle>
  <circle cx="-5.2" cy="1.2" r="0.9" fill="#fff"></circle><circle cx="6.8" cy="1.2" r="0.9" fill="#fff"></circle>
  <ellipse cy="8.5" rx="7.5" ry="5" fill="#f3d3ac"></ellipse>
  <ellipse cy="5.8" rx="3" ry="2.1" fill=${is}></ellipse>
  <rect x="-2.8" y="9.5" width="5.6" height="4.6" rx="1.2" fill="#fff"></rect>
  <path d="M0 9.5 V14" stroke="#d9c3a5" stroke-width="0.9"></path>`,cs=w`<path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke=${is} stroke-width="8.5"
    stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M-9 0 H7 M1 -7 L8 0 L1 7" fill="none" stroke="#ffd83d" stroke-width="4.5" stroke-linecap="round"
    stroke-linejoin="round"></path>`,ls=[``,`#e02f3a`,`#2f7de1`,`#1f9a4d`,`#8a3fd0`,`#e0720a`,`#0b8a92`],us=[[],[[0,0]],[[-11,-11],[11,11]],[[-12,-12],[0,0],[12,12]],[[-11,-11],[11,-11],[-11,11],[11,11]],[[-12,-12],[12,-12],[0,0],[-12,12],[12,12]],[[-12,-11],[0,-11],[12,-11],[-12,11],[0,11],[12,11]]],ds=(e,t)=>w`${(us[e]??[]).map(([n,r])=>w`<circle cx=${t+n} cy=${r} r="5.4" fill=${ls[e]}></circle>`)}`,fs=([e,t])=>w`<rect x="-49" y="-24" width="98" height="48" rx="9" fill="#fffaf0" stroke="#c9ad78" stroke-width="2"></rect>
    <path d="M0 -17 V17" stroke="#c9ad78" stroke-width="2.4" stroke-linecap="round"></path>
    <circle r="3.2" fill="#c9953a"></circle>${ds(e,-24.5)}${ds(t,24.5)}`,ps=[{nome:`tomate`,forma:w`<ellipse cy="6" rx="38" ry="34" fill="#e8302f"></ellipse>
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
      <circle cx="-25" cy="-3" r="6" fill="#fff"></circle><circle cx="-25" cy="-3" r="3.4" fill=${`#231a33`}></circle>`}],ms=w`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="#8a4a14"></rect>
  <rect x="-47" y="-47" width="94" height="88" rx="16" fill="#f0a040"></rect>
  <path d="M-47 -18 H47 M-47 12 H47" stroke="#c97421" stroke-width="5"></path>
  <g fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"><path d="M0 -45 L7 -37 H-7 Z"></path>
    <path d="M0 39 L7 31 H-7 Z"></path><path d="M-45 -3 L-37 -10 V4 Z"></path><path d="M45 -3 L37 -10 V4 Z"></path></g>`,hs=w`<path d="M-17 -16 V-26 A17 17 0 0 1 17 -26 V-16" fill="none" stroke="#7447d6" stroke-width="7"></path>
  <path d="M-34 -18 H34 L40 36 Q40 44 32 44 H-32 Q-40 44 -40 36 Z" fill="#7447d6"></path>
  <path d="M-37 8 L-34 -18 H34 L37 8 Z" fill="#9a6ff0"></path>
  <path d="M0 -10 L7 7 L25 8 L11 19 L16 36 L0 26 L-16 36 L-11 19 L-25 8 L-7 7 Z" fill="#ffd83d" stroke="#ffd83d"
    stroke-width="4" stroke-linejoin="round"></path>`,gs=2.4,_s={x:50,y:50,raio:47},vs={x:89.5,y:52},ys={x:93.6,y:146},bs=46,xs={y:140,comprimento:15.6,raio:1.9},Ss=.5,Cs=-.52,ws=.014,Ts=[[32,50],[58,50],[45,71]],Es=6.5,Ds=[[34,28],[46,28],[58,28]],Os=[69,78,87],ks=[10,50],As={x:80.5,y:64,meia:6},js=([e,t])=>[92-e,t],Ms=[{de:[3,97],ate:[7.5,103],raio:.5},{de:[7.5,103],ate:[3,108],raio:.5},{de:[9.4,113],ate:[9.4,130],raio:.7},{de:[9.4,130],ate:[26.4,139],raio:.7},{de:[17.5,107],ate:[17.5,123],raio:.8},{de:[17.5,123],ate:[26,128.5],raio:.8},{de:[17.5,107],ate:[26,128.5],raio:.8,elastico:!0}],Ns=[...Ms,...Ms.map(e=>({...e,de:js(e.de),ate:js(e.ate)})),...[28,40,52,64].map(e=>({de:[e,25],ate:[e,31],raio:.8})),{de:[17,45],ate:[17,55],raio:.8},{de:[89,57],ate:[86.5,63],raio:.6},{de:[74.5,64],ate:[77,78],raio:.6},{de:[77,78],ate:[89,84],raio:.6},{de:[vs.x,vs.y],ate:[vs.x,170],raio:.5},{de:[vs.x,vs.y],ate:[94.2,33.9],raio:.3,lado:[-.968,-.251]}],Ps={calma:{nome:`Lenta`,pressa:.75,bolas:5},normal:{nome:`Normal`,pressa:1,bolas:3},ligeira:{nome:`Rápida`,pressa:1.25,bolas:3}},Fs={palhaco:10,elastico:5,catavento:5,alvo:25,estrela:50,cartola:100,festa:500},Is=2,Ls=13e-5,Rs=.27,zs=.45,ec=.3,tc=.15,nc=.14,rc=.025,ic=900,ac=.18,oc=9e3,sc=12e3,cc=800,lc=700,uc=5,dc=2500,fc=()=>({angulo:Ss,giro:0,apertada:!1}),pc=e=>({ritmo:e,bolas:[],pronta:!0,puxada:null,fila:0,ateAProxima:0,naCartola:0,restam:Ps[e].bolas,salva:0,pontos:0,vezes:1,ganhouExtra:!1,estrelas:[!1,!1,!1],alvos:[!1,!1,!1],acesa:!1,festa:!1,palhetas:{esquerda:fc(),direita:fc()},palhacos:[0,0,0],elasticos:{esquerda:0,direita:0},catavento:0,embalo:0,sobra:0}),mc=e=>e.restam<=0,hc=e=>{let t=Ps[e.ritmo].bolas+ +!!e.ganhouExtra;return[Math.min(t,t-e.restam+1),t]},gc=e=>e.puxada===null?0:Math.min(1,e.puxada/ic);function _c(e,t){let{angulo:n}=e.palhetas[t],r=[26.8,xs.y],i=[26.8+xs.comprimento*Math.cos(n),xs.y+xs.comprimento*Math.sin(n)];return t===`esquerda`?{eixo:r,ponta:i}:{eixo:js(r),ponta:js(i)}}function vc(e,t,n){if(e.palhetas[t].apertada===n||(e.palhetas[t].apertada=n,!n||mc(e)))return;let[r,i,a]=e.estrelas;e.estrelas=t===`esquerda`?[i,a,r]:[a,r,i]}var yc=(e,t)=>{e.bolas.push({...ys,vx:0,vy:-t,quieta:0,noCatavento:!1})},bc=(e,t)=>{e.pontos+=t*e.vezes*(e.festa?2:1)};function xc(e,t,n,r,i,a=0,o=0){e.x+=t*r,e.y+=n*r;let s=(e.vx-a)*t+(e.vy-o)*n;return s>=0?0:(e.vx-=(1+i)*s*t,e.vy-=(1+i)*s*n,-s)}function Sc(e,[t,n],[r,i],a){let o=r-t,s=i-n,c=Math.min(1,Math.max(0,((e.x-t)*o+(e.y-n)*s)/(o*o+s*s))),l=t+o*c,u=n+s*c,d=Math.hypot(e.x-l,e.y-u),f=gs+a;return d>=f||d===0?null:{nx:(e.x-l)/d,ny:(e.y-u)/d,fundo:f-d,x:l,y:u}}function Cc(e,t,n){if(t.y<_s.y){let e=_s.x-t.x,n=_s.y-t.y,r=Math.hypot(e,n),i=r-(_s.raio-gs);i>0&&xc(t,e/r,n/r,i,zs);return}if(t.x>94.6&&xc(t,-1,0,t.x-94.6,zs),t.x>=5.4)return;let r=xc(t,1,0,5.4-t.x,zs),i=Os.findIndex(e=>t.y>=e&&t.y<=e+8);i<0||r<rc||(bc(e,Fs.alvo),e.alvos[i]||e.acesa||e.festa||(e.alvos[i]=!0,e.alvos.every(Boolean)&&(e.acesa=!0,n.push(`acesa`))))}function wc(e,t){for(let n of Ns){let r=Sc(t,n.de,n.ate,n.raio);if(r===null)continue;if(n.lado!==void 0){let[e,i]=n.lado;if(r.nx*e+r.ny*i<=0||t.vx*e+t.vy*i>=0)continue}let i=xc(t,r.nx,r.ny,r.fundo,zs);!n.elastico||i<rc||(t.vx+=r.nx*nc,t.vy+=r.ny*nc,e.elasticos[t.x<bs?`esquerda`:`direita`]=180,bc(e,Fs.elastico))}for(let[n,[r,i]]of Ts.entries()){let a=Math.hypot(t.x-r,t.y-i),o=8.9-a;if(o<=0||a===0)continue;let s=(t.x-r)/a,c=(t.y-i)/a;xc(t,s,c,o,0),t.vx+=s*tc,t.vy+=c*tc,e.palhacos[n]=180,bc(e,Fs.palhaco)}for(let n of[`esquerda`,`direita`]){let{eixo:r,ponta:i}=_c(e,n),a=Sc(t,r,i,xs.raio);if(a===null)continue;let o=e.palhetas[n].giro*(n===`esquerda`?1:-1);xc(t,a.nx,a.ny,a.fundo,ec,-o*(a.y-r[1]),o*(a.x-r[0]))}}function Tc(e,t,n){t.vy+=Ls*Is;let r=Math.hypot(t.vx,t.vy);r>Rs&&(t.vx*=Rs/r,t.vy*=Rs/r),t.x+=t.vx*Is,t.y+=t.vy*Is;let i=e.palhetas.esquerda.apertada||e.palhetas.direita.apertada;t.quieta=r<.012&&!i?t.quieta+Is:0,t.quieta<dc||(t.quieta=0,t.vx=(n()-.5)*.16,t.vy=-.08-n()*.04)}function Ec(e,t,n){if(e.puxada!==null&&(e.puxada+=Is),function(e){for(let t of Object.values(e.palhetas)){let n=t.apertada&&!mc(e)?Cs:Ss,r=Math.min(ws*Is,Math.abs(n-t.angulo))*Math.sign(n-t.angulo);t.angulo+=r,t.giro=r/Is}}(e),e.palhacos=e.palhacos.map(e=>Math.max(0,e-Is)),e.elasticos.esquerda=Math.max(0,e.elasticos.esquerda-Is),e.elasticos.direita=Math.max(0,e.elasticos.direita-Is),e.pronta||(e.salva=Math.max(0,e.salva-Is)),e.embalo!==0){let t=Math.floor(e.catavento/Math.PI);e.catavento+=e.embalo*Is,e.embalo*=1-.0022*Is,Math.floor(e.catavento/Math.PI)!==t&&bc(e,Fs.catavento),Math.abs(e.embalo)<.002&&(e.embalo=0)}e.naCartola>0&&(e.naCartola=Math.max(0,e.naCartola-Is),e.naCartola===0&&e.bolas.push({x:As.x-1,y:As.y-2,vx:-.06-t()*.05,vy:-.09-t()*.03,quieta:0,noCatavento:!1})),e.fila>0&&(e.ateAProxima-=Is,e.ateAProxima<=0&&(--e.fila,e.ateAProxima=lc,yc(e,ac+.04500000000000001*t())));for(let n of e.bolas)Tc(e,n,t);{let t=e.bolas;for(let e=0;e<t.length;e+=1){let n=t[e];for(let r=e+1;r<t.length;r+=1){let e=t[r],i=n.x-e.x,a=n.y-e.y,o=Math.hypot(i,a);if(o>=4.8||o===0)continue;let s=i/o,c=a/o,l=gs-o/2;n.x+=s*l,n.y+=c*l,e.x-=s*l,e.y-=c*l;let u=(n.vx-e.vx)*s+(n.vy-e.vy)*c;u>=0||(n.vx-=u*s,n.vy-=u*c,e.vx+=u*s,e.vy+=u*c)}}}for(let t of e.bolas)wc(e,t),Cc(e,t,n),t.x>vs.x&&t.y>ys.y&&t.vy>0&&(t.y=ys.y,t.vy=-.225);e.bolas=e.bolas.filter(t=>!function(e,t,n){for(let[r,[i,a]]of Ds.entries())e.estrelas[r]||Math.hypot(t.x-i,t.y-a)>3.9||(e.estrelas[r]=!0,bc(e,Fs.estrela),e.estrelas.every(Boolean)&&(e.estrelas=[!1,!1,!1],e.vezes<uc&&(e.vezes+=1,n.push(`vezes`)),e.vezes===uc&&!e.ganhouExtra&&(e.ganhouExtra=!0,e.restam+=1,n.push(`extra`))));let r=Math.abs(t.x-ks[0])<7&&Math.abs(t.y-ks[1])<2;return r&&!t.noCatavento&&(e.embalo=t.vy*.3),t.noCatavento=r,!(Math.abs(t.x-As.x)<As.meia&&t.y>As.y+1&&t.y<As.y+9)||e.naCartola>0?!1:(e.naCartola=cc,e.acesa?(e.acesa=!1,e.alvos=[!1,!1,!1],e.festa=!0,e.fila+=2,e.ateAProxima=lc,e.salva=sc,bc(e,Fs.festa),n.push(`festa`)):(bc(e,Fs.cartola),n.push(`cartola`)),!0)}(e,t,n)),function(e,t){let n=e.bolas.filter(e=>e.y>162.4).length;n>0&&(e.bolas=e.bolas.filter(e=>e.y<=162.4)),n>0&&e.salva>0&&(e.fila+=n,e.ateAProxima=Math.max(e.ateAProxima,lc),e.festa||(e.salva=0,t.push(`salva`)));let r=e.bolas.length+e.fila+ +(e.naCartola>0);e.festa&&r<=1&&(e.festa=!1),r>0||e.pronta||(--e.restam,e.vezes=1,e.salva=0,e.pronta=!mc(e),t.push(`perdeu`))}(e,n)}function Dc(e,t,n){let r=[];for(e.sobra+=t*Ps[e.ritmo].pressa;e.sobra>=Is&&!mc(e);)e.sobra-=Is,Ec(e,n,r);return r}var Oc=`#231a33`,kc=[`#3fc1f0`,`#ff9f1c`,`#57cc7a`],Ac=(e,t)=>w`
  <g fill=${kc[e%kc.length]}>
    <circle cx="-38" cy="-18" r="18"></circle><circle cx="38" cy="-18" r="18"></circle>
    <circle cx="-30" cy="-34" r="15"></circle><circle cx="30" cy="-34" r="15"></circle>
  </g>
  <circle r="42" fill="#fff3e2"></circle>
  <path d="M-30 12 Q0 4 30 12 Q26 38 0 38 Q-26 38 -30 12 Z" fill="#fff"></path>
  ${t?w`<path d="M-26 -12 L-12 -6 L-26 0 M26 -12 L12 -6 L26 0" stroke=${Oc} stroke-width="5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M-18 17 H18 Q14 35 0 35 Q-14 35 -18 17 Z" fill="#b3201f"></path>`:w`${[-17,17].map(e=>w`<circle cx=${e} cy="-8" r="7" fill=${Oc}></circle>
            <circle cx=${e+2.5} cy="-10.5" r="2.5" fill="#fff"></circle>`)}
          <path d="M-18 20 Q0 34 18 20" stroke="#b3201f" stroke-width="5" fill="none" stroke-linecap="round"></path>`}
  <circle cy="6" r="10.5" fill="#f5333f"></circle>
  <circle cx="-3.5" cy="2.5" r="3" fill="#fff" opacity="0.75"></circle>`,jc=w`${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`].map((e,t)=>w`<path transform=${`rotate(${t*90})`} d="M0 0 L0 -48 L34 -34 Z" fill=${e}></path>`)}<circle r="8" fill="#fff"></circle>`,Mc=w`
  <g fill="#fff">
    <ellipse cx="-2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(-8 -2.6 -9.5)"></ellipse>
    <ellipse cx="2.6" cy="-9.5" rx="1.7" ry="5" transform="rotate(8 2.6 -9.5)"></ellipse>
    <circle cy="-2.4" r="5"></circle>
  </g>
  <g fill="#ffb3cd">
    <ellipse cx="-2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(-8 -2.6 -9)"></ellipse>
    <ellipse cx="2.6" cy="-9" rx="0.8" ry="3.4" transform="rotate(8 2.6 -9)"></ellipse>
  </g>
  <circle cx="-1.9" cy="-3.4" r="0.8" fill=${Oc}></circle>
  <circle cx="1.9" cy="-3.4" r="0.8" fill=${Oc}></circle>
  <path d="M-0.8 -1.8 H0.8 L0 -0.9 Z" fill="#ff6f9c"></path>`,Nc=e=>w`
  <ellipse rx="7.4" ry="2" fill="#120b22"></ellipse>
  ${e?Mc:``}
  <path d="M-6.2 0.2 L-4.2 14 Q0 16 4.2 14 L6.2 0.2 Q0 3.4 -6.2 0.2 Z" fill="#17102b" stroke="#8f7bd0"
    stroke-width="0.7" stroke-linejoin="round"></path>
  <path d="M-5.5 4.6 Q0 7.6 5.5 4.6 L5 8.4 Q0 11.2 -5 8.4 Z" fill="#f5333f"></path>
  <path d="M-7.4 0 A7.4 2 0 0 0 7.4 0" stroke=${e?`#ffd83d`:`#b79be6`} stroke-width="1.3" fill="none"
    stroke-linecap="round"></path>`,Pc=`M0 -50 L14 -18 L48 -15 L22 7 L30 41 L0 23 L-30 41 L-22 7 L-48 -15 L-14 -18 Z`,Fc=w`
  <rect width="100" height="160" fill="#f5333f"></rect>
  ${[0,2,4,6,8,10,12].map(e=>w`<path d=${`M50 62 L${e*16-54} -10 H${e*16-46} Z`} fill="#fff"></path>`)}
  <path d="M1.6 160 V50 A48.4 48.4 0 0 1 98.4 50 V160 Z" fill="#ffb627"></path>
  <path d="M3 160 V50 A47 47 0 0 1 97 50 V160 Z" fill="#34195e"></path>
  ${[12,30,48,66,84,102,120,138,156,168].map(e=>{let t=e*Math.PI/180;return w`<circle cx=${_s.x+47.7*Math.cos(t)} cy=${_s.y-47.7*Math.sin(t)} r="1.1"
      fill="#fff8d6"></circle>`})}
  <circle cx="46" cy="108" r="23" fill="#46237a"></circle>
  <circle cx="46" cy="108" r="19" fill="#542b90"></circle>
  <path d=${Pc} transform="translate(46 108) scale(0.33)" fill="#673aa8"></path>
  <path d="M3 97 L7.5 103 L3 108 Z M89 97 L84.5 103 L89 108 Z M89 57 L86.5 63 L75.5 65 L77 78 L89 84 Z"
    fill="#ffb627"></path>
  <path d="M17.5 107 V123 L26 128.5 Z M74.5 107 V123 L66 128.5 Z" fill="#8a2a78"></path>
  <rect x="90" y="52" width="7" height="108" fill="#24104a"></rect>`,Ic=e=>w`<circle r="50" fill=${e}></circle>`,Lc=w`<ellipse cx="-20" cy="-24" rx="11" ry="7" fill="#fff" opacity="0.45"
  transform="rotate(-40 -20 -24)"></ellipse>`,Rc=(e,t)=>Array.from({length:e},(n,r)=>w`<g transform=${`rotate(${360/e*r})`}>${t}</g>`),zc=[{nome:`jabuticaba`,forma:w`${Ic(`#2b1533`)}<circle cy="-38" r="6" fill="#6d4a78"></circle>${Lc}`},{nome:`acerola`,forma:w`${Ic(`#d3222a`)}
      <path d="M0 -44 V-30 M0 -37 L-14 -40 M0 -37 L14 -40" stroke="#3f7a2a" stroke-width="6"></path>${Lc}`},{nome:`limão`,forma:w`${Ic(`#5da130`)}<circle r="41" fill="#e4f2b0"></circle>
      ${Rc(8,w`<path d="M0 -5 L-12 -34 Q0 -40 12 -34 Z" fill="#a9d15a"></path>`)}`},{nome:`maracujá`,forma:w`${Ic(`#f2c230`)}<circle r="38" fill="#fff3c9"></circle>
      <circle r="31" fill="#f09a1a"></circle>
      ${Rc(7,w`<ellipse cy="-19" rx="4.5" ry="7" fill="#33261a"></ellipse>`)}
      <ellipse rx="4.5" ry="7" fill="#33261a"></ellipse>`},{nome:`laranja`,forma:w`${Ic(`#f5821f`)}
      ${Rc(9,w`<circle cy="-32" r="2.2" fill="#c95f0c"></circle>`)}
      ${Rc(5,w`<circle cy="-15" r="2.2" fill="#c95f0c"></circle>`)}${w`<path d="M0 -36 q18 -16 30 0 q-16 10 -30 0 Z" fill=${`#3f8a34`}></path>`}${Lc}`},{nome:`goiaba`,forma:w`${Ic(`#8fbf4d`)}<circle r="43" fill="#f7a6a4"></circle>
      <circle r="27" fill="#ec6f78"></circle>
      ${Rc(9,w`<circle cy="-20" r="3" fill="#fbe6b8"></circle>`)}
      ${Rc(4,w`<circle cy="-8" r="3" fill="#fbe6b8"></circle>`)}`},{nome:`pitaia`,forma:w`${Ic(`#d81b78`)}<circle r="39" fill="#fff"></circle>
      ${Rc(8,w`<path d="M-9 -47 L0 -33 L9 -47 Z" fill="#8cc63f"></path>`)}
      ${Rc(11,w`<circle cy="-25" r="2" fill="#222"></circle>`)}
      ${Rc(6,w`<circle cy="-13" r="2" fill="#222"></circle>`)}<circle r="2" fill="#222"></circle>`},{nome:`coco`,forma:w`${Ic(`#6b4326`)}
      ${Rc(16,w`<path d="M0 -47 L3 -36" stroke="#8f6238" stroke-width="2.5"></path>`)}
      <circle cx="-11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cx="11" cy="-8" r="5.5" fill="#2f1b0d"></circle>
      <circle cy="11" r="5.5" fill="#2f1b0d"></circle>`},{nome:`melão`,forma:w`${Ic(`#f6e27a`)}
      <path d="M0 -50 V50 M-20 -46 Q-42 0 -20 46 M20 -46 Q42 0 20 46" stroke="#d2b53c" stroke-width="3"
        fill="none"></path>
      <path d="M0 -50 V-38" stroke="#5f7d2c" stroke-width="8"></path>${Lc}`},{nome:`melancia`,forma:w`${Ic(`#2f7d32`)}<circle r="44" fill="#e8f5d0"></circle>
      <circle r="40" fill="#e83e4c"></circle>
      ${Rc(10,w`<ellipse cy="-28" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}
      ${Rc(5,w`<ellipse cy="-13" rx="2.4" ry="4.2" fill="#2a1414"></ellipse>`)}`}],el=e=>C`<svg viewBox="-50 -50 100 100" aria-hidden="true">${zc[e]?.forma}</svg>`;function O(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function k(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function A(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var j=e=>O(e)??{};function tl(e,t,n){let r=j(e),i=r[t];return i!==void 0&&i<=n?!1:(k(e,{...r,[t]:n}),!0)}function nl(e,t,n){let r=j(e);return n<=(r[t]??0)?!1:(k(e,{...r,[t]:n}),!0)}var M=(e,t)=>Math.floor(t()*e);function rl(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=M(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var N=(e,t,n)=>`${e} ${e===1?t:n}`,il={facil:{largura:5,altura:6,suposicoes:4},medio:{largura:6,altura:8,suposicoes:40},dificil:{largura:7,altura:10,suposicoes:200}},al=[1,2,4,8],ol=e=>e<<1&15|e>>3,sl=e=>ol(ol(e));function cl(e,t){let n=e;for(let e=0;e<t%4;e+=1)n=ol(n);return n}function ll(e,t){return Array.from({length:e*t},(n,r)=>{let i=r%e,a=Math.floor(r/e),o=[];return a>0&&o.push([1,r-e]),i<e-1&&o.push([2,r+1]),a<t-1&&o.push([4,r+e]),i>0&&o.push([8,r-1]),o})}var ul={facil:ll(il.facil.largura,il.facil.altura),medio:ll(il.medio.largura,il.medio.altura),dificil:ll(il.dificil.largura,il.dificil.altura)},dl=e=>al.filter(t=>(e&t)!==0).length;function fl(e,t){let n=t.length,r=Array.from({length:n},(e,t)=>t),i=new Uint8Array(n).fill(1);for(;r.length>0;){let n=r.pop();i[n]=0;let a=15,o=0;for(let e of t[n])a&=e,o|=e;for(let[s,c]of e[n]){let e=sl(s),n=(a&s)!==0;if(!n&&(o&s)!==0)continue;let l=t[c],u=l.filter(t=>(t&e)!==0===n);if(u.length!==l.length){if(u.length===0)return!1;t[c]=u,i[c]===0&&(i[c]=1,r.push(c))}}}return function(e,t){let n=t.length,r=t.map(e=>e.reduce((e,t)=>e&t,15)),i=t.map(e=>e.reduce((e,t)=>e|t,0)),a=new Uint8Array(n);a[0]=1;let o=[0];for(let t=0;t<o.length;t+=1){let n=o[t];for(let[t,r]of e[n])a[r]!==1&&(i[n]&t)!==0&&(a[r]=1,o.push(r))}if(o.length<n)return!1;let s=Array.from({length:n},(e,t)=>t),c=e=>{let t=e;for(;s[t]!==t;)t=s[t];return t};for(let t=0;t<n;t+=1)for(let[n,i]of e[t]){if(i<t||(r[t]&n)===0)continue;let[e,a]=[c(t),c(i)];if(e===a)return!1;s[e]=a}return!0}(e,t)}function pl(e,t,n){let r=ul[e],i=t.map((e,t)=>function(e,t,n){let r=e[n].reduce((e,[t])=>e|t,0);return[...new Set([0,1,2,3].map(e=>cl(t,e)))].filter(e=>(e&~r)===0)}(r,e,t)),a=[],o=new Uint8Array(t.length),s=()=>{i.forEach((e,t)=>{e.length>1||o[t]===1||(o[t]=1,a.push(t))})};if(!fl(r,i))return null;s();let c=0;for(;a.length<t.length;){let e=!1;for(let n=0;n<t.length&&!e;n+=1){let t=i[n];if(!(t.length<2))for(let a of t){let o=[...i];if(o[n]=[a],!fl(r,o)){i[n]=t.filter(e=>e!==a),e=!0;break}}}if(c+=1,!e||c>n||!fl(r,i))return null;s()}return a}function ml(e,t,n){let r=e.map(()=>0),i=new Set([t]);for(;i.size<e.length;){let a=[...i].filter(t=>dl(r[t])<3&&e[t].some(([,e])=>!i.has(e)));if(a.length===0)return ml(e,t,n);let o=a[M(a.length,n)],s=e[o].filter(([,e])=>!i.has(e)),[c,l]=s[M(s.length,n)];r[o]=r[o]|c,r[l]=sl(c),i.add(l)}return r}var hl=(e,t)=>cl(e.canos[t],e.giros[t]);function gl(e){let t=ul[e.nivel],n=new Map([[e.fonte,0]]);for(let[r,i]of n){let a=hl(e,r);for(let[o,s]of t[r])n.has(s)||(a&o)===0||(hl(e,s)&sl(o))===0||n.set(s,i+1)}return n}var _l=e=>gl(e).size===e.canos.length,vl=(e,t)=>t!==e.fonte&&dl(e.canos[t])===1,yl={1:`V-20`,2:`H20`,4:`V20`,8:`H-20`};function bl(e){let t=al.filter(t=>(e&t)!==0).map(e=>`M0 0 ${yl[e]}`).join(` `);return w`<path class="jd__barro" d=${t}></path><path class="jd__agua" d=${t}></path>
    <path class="jd__brilho" d=${t}></path>`}var xl=w`<circle cy="2" r="17" fill="#8a4a14"></circle><circle r="17" fill="#f0a850"></circle>
  <circle r="13" fill="#1f86cf"></circle><circle r="13" fill="#5cc8ff" cy="-1"></circle>
  <path d="M0 2 C-3 -6 -9 -9 -11 -4 M0 2 C3 -6 9 -9 11 -4 M0 2 V-11" stroke="#fff" stroke-width="2.8" fill="none"
    stroke-linecap="round"></path>
  <circle cy="3" r="4.2" fill="#fff"></circle><circle cx="-7" cy="5" r="1.5" fill="#fff"></circle>
  <circle cx="7" cy="5" r="1.5" fill="#fff"></circle>`,Sl=(e,t,n,r,i)=>w`${Array.from({length:e},(a,o)=>w`<ellipse cy=${-t} rx=${n} ry=${r} fill=${i} transform=${`rotate(${o*360/e})`}></ellipse>`)}`,Cl=w`${Sl(9,9,3.6,6.6,`#fff`)}<circle r="5.4" fill="#ffc21c"></circle>
  <circle cx="-1.4" cy="-1.6" r="1.6" fill="#ffe27a"></circle>`,wl=w`${Sl(12,9.6,3,6.4,`#ffb81c`)}${Sl(6,7.6,2.8,5.4,`#ffd83d`)}
  <circle r="6.2" fill="#7a3e12"></circle><circle cx="-1.6" cy="-1.8" r="1.8" fill="#a8622a"></circle>`,Tl=[Cl,w`${Sl(6,7.4,6,6.6,`#ff5d8f`)}${Sl(5,4,4.6,4.6,`#ff8fb3`)}
  <circle r="3.4" fill="#ffd83d"></circle>`,wl,w`${Sl(5,8,5.6,7.2,`#8f5cf0`)}${Sl(5,4,2.4,4,`#c9adff`)}
  <circle r="3.6" fill="#ffd83d"></circle>`,w`${Sl(4,6.6,8,7.6,`#f5433f`)}${Sl(4,4,3,4,`#b3201f`)}
  <circle r="3.6" fill="#231a33"></circle><circle cx="-1" cy="-1.2" r="1.1" fill="#fff"></circle>`],El=[`#fff`,`#ff5d8f`,`#ffb81c`,`#8f5cf0`,`#f5433f`],Dl=e=>(e*7+3)%Tl.length,Ol=e=>Tl[Dl(e)],kl=[0,90,180,270],Al=(e,t,n)=>w`<rect x="-48" y="-48" width="96" height="96" rx="15" fill=${t}></rect>
    <rect x="-48" y="-48" width="96" height="88" rx="15" fill=${e}></rect>
    <g transform="translate(0 -4)">${n}</g>
    <path d="M-34 -39 H14" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.55"></path>`,jl=[Al(`#2f7de1`,`#1c549f`,w`${kl.map(e=>w`<g transform=${`rotate(${e})`}>
        <path d="M-36 -36 H-6 A30 30 0 0 1 -36 -6 Z" fill="#fff"></path>
        <path d="M-36 -36 H-22 A14 14 0 0 1 -36 -22 Z" fill="#ffd83d"></path></g>`)}<circle r="7" fill="#fff"></circle>`),Al(`#ffc62b`,`#c98a00`,w`<path d="M0 -36 L36 0 L0 36 L-36 0 Z" fill="#fff"></path>
      <path d="M0 -20 L20 0 L0 20 L-20 0 Z" fill="#f2672e"></path>`),Al(`#ff6554`,`#bf3426`,w`${kl.map(e=>w`<path d="M0 -4 C-20 -14 -16 -36 0 -36 C16 -36 20 -14 0 -4 Z" fill="#fff"
          transform=${`rotate(${e})`}></path>`)}<circle r="9" fill="#ffd83d"></circle>`),Al(`#35b36a`,`#1d7a43`,w`${kl.map(e=>w`<path d="M-4 -4 C-28 -6 -36 -20 -34 -34 C-20 -36 -6 -28 -4 -4 Z" fill="#e4ffd9"
          transform=${`rotate(${e})`}></path>`)}`),Al(`#8a55dd`,`#5b2fa3`,w`<circle r="29" fill="none" stroke="#fff" stroke-width="9"></circle>
      <circle r="11" fill="#7fe3f5"></circle>`),Al(`#25bcc4`,`#127d84`,w`<path d="M0 -38 L9 -9 L38 0 L9 9 L0 38 L-9 9 L-38 0 L-9 -9 Z" fill="#fff"></path>
      <circle r="6" fill="#ff6554"></circle>`)],Ml={2:[3,1],3:[3,0,1],4:[3,0,1,2]},Nl=3,Pl=(e,t)=>t>0&&t<52?(e*13+t-1)%52:null,Fl=e=>e%13==0||e%13==8;function Il(e,t){return e===0?t===6?1:null:e+t<=57&&e<57?e+t:null}function Ll(e){let{dado:t}=e;return t===null||e.seis>=3?[]:e.pecas[e.vez].flatMap((e,n)=>Il(e,t)===null?[]:[n])}function Rl(e,t,n){let r=Pl(e.cantos[t],n);return r===null||Fl(r)?[]:e.pecas.flatMap((n,i)=>i===t?[]:n.flatMap((t,n)=>Pl(e.cantos[i],t)===r?[[i,n]]:[]))}function zl(e){e.vez=(e.vez+1)%e.cantos.length,e.seis=0,e.tentativas=Nl}function eu(e,t,n){let r=Pl(e.cantos[t],n);if(r===null||Fl(r))return 0;let i=0;return e.pecas.forEach((n,a)=>{if(a!==t)for(let t of n){let n=Pl(e.cantos[a],t);if(n===null)continue;let o=(r-n+52)%52;o>0&&o<=6&&t+o<52&&(i+=1)}}),i}function tu(e,t){let{dado:n,vez:r}=e,i=e.pecas[r],a=null,o=-1/0;for(let s of Ll(e)){let c=i[s],l=Il(c,n),u=l*.2+t();for(let[t,n]of Rl(e,r,l))u+=45+e.pecas[t][n];l===57?u+=40:l>=52?u+=c>=52?-8:28:Fl(Pl(e.cantos[r],l))&&(u+=14),c===0&&(u+=30),(u+=eu(e,r,c)*(6+c*.5)-eu(e,r,l)*(6+l*.5))>o&&(o=u,a=s)}return a}var nu=.25;function ru(e){let t=Ll(e);return new Set(t.map(t=>e.pecas[e.vez][t])).size===1?t[0]:null}var iu=([e,t],n)=>n===0?[e,t]:iu([14-t,e],n-1),au=[[1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0]],ou=[0,1,2,3].flatMap(e=>au.map(t=>iu(t,e))),su=[0,1,2,3].map(e=>Array.from({length:5},(t,n)=>iu([n+1,7],e))),cu=[0,1,2,3].map(e=>iu([2.5,2.5],e)),lu=`#231a33`,uu=w`<circle cx="-15" cy="-20" r="12" fill="#43b02a"></circle><circle cx="15" cy="-20" r="12" fill="#43b02a"></circle>
  <ellipse cy="2" rx="31" ry="25" fill="#43b02a"></ellipse><ellipse cy="12" rx="22" ry="13" fill="#d6f5b0"></ellipse>
  ${[-15,15].map(e=>w`<circle cx=${e} cy="-21" r="7.5" fill="#fff"></circle><circle cx=${e} cy="-20" r="4.8" fill=${lu}></circle>
      <circle cx=${e+1.6} cy="-22" r="1.7" fill="#fff"></circle>`)}
  <path d="M-14 7 Q0 20 14 7" stroke=${lu} stroke-width="3" fill="none" stroke-linecap="round"></path>
  <circle cx="-21" cy="3" r="4.5" fill="#ff9db5"></circle><circle cx="21" cy="3" r="4.5" fill="#ff9db5"></circle>`,du=[{nome:`Sapo`,artigo:`o`,cara:uu,cor:`#7ed957`,clara:`#dcf7cb`,escura:`#2c7a17`},{nome:`Gato`,artigo:`o`,cara:Oa,cor:`#ffc93d`,clara:`#fff0c2`,escura:`#a86400`},{nome:`Coruja`,artigo:`a`,cara:Aa,cor:`#c3a2f7`,clara:`#ece0ff`,escura:`#6a45ad`},{nome:`Cachorro`,artigo:`o`,cara:ka,cor:`#6cc7ff`,clara:`#d5efff`,escura:`#1668a3`}],fu=([e,t])=>[(e+.5)*20,(t+.5)*20],pu=w`<path d="M0 -7 L2 -2.4 L7 -2 L3.2 1.2 L4.4 6 L0 3.4 L-4.4 6 L-3.2 1.2 L-7 -2 L-2 -2.4 Z"
  stroke-width="1.2" stroke-linejoin="round"></path>`,mu=([e,t],n,r)=>w`<rect x=${e*20+.9} y=${t*20+.9} width=${18.2} height=${18.2} rx="4.5"
    fill=${n} stroke=${r} stroke-width="1"></rect>`,hu=e=>{let t=du[e];return w`<ellipse cy="3" rx="11" ry="10.5" fill=${t.escura}></ellipse><circle r="11" fill=${t.cor}></circle>
    <circle r="9.4" fill="#fff"></circle><g transform="scale(0.265) translate(0 2)">${t.cara}</g>`},gu={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]},_u=e=>w`<rect x="-28" y="-23" width="56" height="54" rx="14" fill="#c9b7e8"></rect>
    <rect x="-28" y="-28" width="56" height="54" rx="14" fill="#fff"></rect>
    ${(gu[e]??[]).map(([t,n])=>w`<circle cx=${t*14.5} cy=${n*14-1} r=${e===1?8:5.4} fill=${e===1||e===6?`#f0403a`:`#3b2a66`}></circle>`)}`,vu=`#231a33`,yu=w`${[-1,1].map(e=>w`<g transform=${`scale(${e} 1)`}>
    <path d="M-20 -26 C-48 -40 -54 -8 -44 10 C-38 22 -24 18 -20 6 Z" fill="#6f8fd0"></path>
    <path d="M-24 -18 C-42 -26 -45 -6 -38 5 C-34 12 -26 9 -24 2 Z" fill="#ffb3cd"></path>
  </g>`)}
  <path d="M-27 -8 C-27 -40 27 -40 27 -8 C27 12 14 20 0 20 C-14 20 -27 12 -27 -8 Z" fill="#8fadea"></path>
  <path d="M0 8 C-1 26 -4 38 8 40 C16 41 19 35 17 30" fill="none" stroke="#8fadea" stroke-width="14"
    stroke-linecap="round"></path>
  <path d="M-6 22 H5 M-6 30 H5" stroke="#6f8fd0" stroke-width="2.4" stroke-linecap="round"></path>
  <path d="M-12 15 C-15 22 -20 25 -25 24 C-23 19 -21 16 -20 11 Z M12 15 C15 22 20 25 25 24 C23 19 21 16 20 11 Z"
    fill="#fff"></path>
  <circle cx="-12" cy="-7" r="5" fill=${vu}></circle><circle cx="12" cy="-7" r="5" fill=${vu}></circle>
  <circle cx="-10.3" cy="-8.8" r="1.8" fill="#fff"></circle><circle cx="13.7" cy="-8.8" r="1.8" fill="#fff"></circle>
  <circle cx="-19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <circle cx="19" cy="2" r="4" fill="#ff86b5" opacity="0.6"></circle>
  <path d="M-7 -29 Q0 -40 7 -29" stroke="#6f8fd0" stroke-width="3.5" fill="none" stroke-linecap="round"></path>`,bu=[[`#ef3e36`,`#a51f1a`],[`#ffd02e`,`#c58f00`],[`#3dbb6c`,`#1d7a43`],[`#4aa8f5`,`#1f64ac`],[`#ff8fc0`,`#c04a83`],[`#fff3dc`,`#cdb58a`]],xu=e=>{let[t,n]=bu[e%bu.length];return w`<ellipse cy="0.8" rx="5" ry="4.4" fill=${n}></ellipse>
    <ellipse rx="4.8" ry="4" fill=${t}></ellipse>
    <ellipse cx="-1.6" cy="-1.5" rx="1.5" ry="0.9" fill="#fff" opacity="0.75"></ellipse>`},Su=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],Cu=(e,t,n,r)=>Array.from({length:28},(i,a)=>{let o=a/28*Math.PI*2;return[e+Math.cos(o)*n,t+Math.sin(o)*r]}),wu=[{nome:`O passeio`,meta:2,saida:[50,124],buraco:[50,32],cerca:Su(32,14,68,136)},{nome:`O cotovelo`,meta:2,saida:[27,124],buraco:[76,34],cerca:[[11,136],[11,40],[33,18],[89,18],[89,50],[43,50],[43,136]]},{nome:`O canteiro`,meta:2,saida:[50,124],buraco:[50,30],cerca:Su(18,14,82,136),canteiros:[{x:50,y:76,r:15}]},{nome:`Os cogumelos`,meta:3,saida:[50,126],buraco:[50,28],cerca:Su(14,12,86,138),cogumelos:[[32,52],[68,52],[50,72],[28,88],[72,88]]},{nome:`O tanque de areia`,meta:3,saida:[68,124],buraco:[32,28],cerca:Su(16,12,84,138),areia:[{x:38,y:80,rx:21,ry:15},{x:66,y:40,rx:14,ry:12}]},{nome:`O ziguezague`,meta:3,saida:[28,124],buraco:[74,26],cerca:Su(12,12,88,138),blocos:[Su(12,92,60,97),Su(40,48,88,53)]}],Tu=[{nome:`A poça`,meta:2,saida:[50,126],buraco:[50,28],cerca:Su(14,12,86,138),agua:[{x:50,y:78,rx:20,ry:17}]},{nome:`A ponte`,meta:2,saida:[32,126],buraco:[66,28],cerca:Su(14,12,86,138),agua:[{x:27,y:74,rx:13,ry:14,reta:!0},{x:73,y:74,rx:13,ry:14,reta:!0}]},{nome:`O caranguejo`,meta:2,saida:[50,126],buraco:[50,28],cerca:Su(26,12,74,138),moveis:[{tipo:`caranguejo`,de:[35,86],ate:[65,86],volta:3600},{tipo:`caranguejo`,de:[65,56],ate:[35,56],volta:2800}]},{nome:`A enseada`,meta:3,saida:[25,126],buraco:[76,122],cerca:[[12,138],[12,34],[32,14],[68,14],[88,34],[88,138],[62,138],[62,46],[38,46],[38,138]],areia:[{x:81,y:84,rx:7,ry:13}]},{nome:`O canal`,meta:3,saida:[28,126],buraco:[72,28],cerca:Su(12,12,88,138),agua:[{x:30,y:52,rx:18,ry:12,reta:!0},{x:70,y:98,rx:18,ry:12,reta:!0}],areia:[{x:50,y:75,rx:12,ry:7}]},{nome:`O farol`,meta:3,saida:[50,126],buraco:[50,26],cerca:Cu(50,75,40,64),canteiros:[{x:50,y:58,r:9}],agua:[{x:22,y:74,rx:9,ry:16},{x:78,y:74,rx:9,ry:16}],moveis:[{tipo:`caranguejo`,de:[38,90],ate:[62,90],volta:3e3}]}],Eu=[{nome:`O catavento`,meta:2,saida:[50,126],buraco:[50,28],cerca:[[30,138],[30,104],[22,76],[30,48],[30,12],[70,12],[70,48],[78,76],[70,104],[70,138]],moveis:[{tipo:`catavento`,x:50,y:76,r:18,volta:5200}]},{nome:`A toca`,meta:2,saida:[28,124],buraco:[70,26],cerca:Su(12,12,88,138),blocos:[Su(12,73,88,78)],tocas:[{entra:[70,94],sai:[28,58],rumo:-52}],cogumelos:[[48,108]]},{nome:`A ladeira`,meta:2,saida:[50,128],buraco:[50,28],cerca:Su(24,12,76,140),ladeiras:[{x:50,y:78,rx:26,ry:22,reta:!0,fx:0,fy:46}]},{nome:`O atalho`,meta:3,saida:[26,126],buraco:[26,28],cerca:Su(12,12,88,138),blocos:[Su(12,94,64,99),Su(36,52,88,57)],tocas:[{entra:[78,127],sai:[76,32],rumo:168}],cogumelos:[[54,122]],areia:[{x:24,y:74,rx:10,ry:12}]},{nome:`As duas ladeiras`,meta:3,saida:[26,126],buraco:[74,28],cerca:Su(12,12,88,138),blocos:[Su(47,44,53,138)],ladeiras:[{x:29.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40},{x:70.5,y:82,rx:17.5,ry:18,reta:!0,fx:0,fy:40}],cogumelos:[[50,28]]},{nome:`O carrossel`,meta:3,saida:[38,126],buraco:[50,74],cerca:Cu(50,75,42,66),canteiros:[{x:50,y:34,r:8},{x:26,y:60,r:6},{x:74,y:60,r:6}],moveis:[{tipo:`catavento`,x:50,y:104,r:15,volta:-4600}],areia:[{x:50,y:56,rx:11,ry:6}]}],Du={jardim:{nome:`Jardim`,buracos:wu},praia:{nome:`Praia`,buracos:Tu},parque:{nome:`Parque`,buracos:Eu}},Ou=2.2,ku=3.7,Au=1.5,ju=1.2,Mu=4,Nu=Mu/1e3,Pu=14,Fu=[14,.9],Iu=[70,4],Lu=85,Ru={a:1.6,v:45,puxa:90},zu=.76,ed=1.2,td=[55,150],nd=25e3,rd=e=>Du[e.campo].buracos,id=e=>rd(e)[e.qual],ad=e=>({x:e.saida[0],y:e.saida[1],vx:0,vy:0}),od=e=>e.bola.vx!==0||e.bola.vy!==0,sd=e=>e.qual===rd(e).length-1,cd=e=>e.feito!==null&&sd(e),ld=e=>e.tacadas.reduce((e,t)=>e+t,0),ud=e=>Du[e].buracos.reduce((e,t)=>e+t.meta,0),dd=(e,t,n)=>{let[r,i]=[(t-e.x)/e.rx,(n-e.y)/e.ry];return e.reta?Math.abs(r)<=1&&Math.abs(i)<=1:r*r+i*i<=1},fd=new WeakMap;function pd(e){let t=fd.get(e);return t===void 0&&(t=[e.cerca,...e.blocos??[]].flatMap(e=>e.map((t,n)=>[t,e[(n+1)%e.length]])),fd.set(e,t)),t}function md(e,t,[n,r],[i,a]){let[o,s]=[i-n,a-r],c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s)));return[n+o*c,r+s*c]}function hd(e,t,n,r,i,a=0,o=0){let[s,c]=[e.x-t,e.y-n],l=Math.hypot(s,c);if(l>=r||l===0)return!1;let[u,d]=[s/l,c/l];e.x=t+u*r,e.y=n+d*r;let f=(e.vx-a)*u+(e.vy-o)*d;return f<0&&(e.vx-=(1+i)*f*u,e.vy-=(1+i)*f*d),!0}function gd(e,t){let n=(t+(e.atraso??0))/e.volta*Math.PI*2,r=(1-Math.cos(n))/2,i=Math.sin(n)/2*(Math.PI*2e3/e.volta),[a,o]=[e.ate[0]-e.de[0],e.ate[1]-e.de[1]];return[e.de[0]+a*r,e.de[1]+o*r,a*i,o*i]}var _d=(e,t)=>t/e.volta*Math.PI*2;function vd(e,t,n){if(t.tipo===`caranguejo`){let[r,i,a,o]=gd(t,n);hd(e,r,i,6.8,zu,a,o);return}if(Math.hypot(e.x-t.x,e.y-t.y)>t.r+2.2+1.2)return;let r=Math.PI*2e3/t.volta;for(let i of[0,1]){let a=_d(t,n)+i*Math.PI/2,[o,s]=[Math.cos(a)*t.r,Math.sin(a)*t.r],[c,l]=md(e.x,e.y,[t.x-o,t.y-s],[t.x+o,t.y+s]);hd(e,c,l,3.4000000000000004,zu,-(l-t.y)*r,(c-t.x)*r)}}var yd=(e,t,n)=>e.ladeiras?.find(e=>dd(e,t,n));function bd(e,t,n){for(let r of t.moveis??[])vd(e,r,n);if(e.vx===0&&e.vy===0)return null;let r=yd(t,e.x,e.y);r!==void 0&&(e.vx+=r.fx*Nu,e.vy+=r.fy*Nu);let[i,a]=[t.buraco[0]-e.x,t.buraco[1]-e.y],o=Math.hypot(i,a),s=Math.hypot(e.vx,e.vy);if(o<3.7&&s<Lu)return`caiu`;o<3.7+Ru.a&&s<Ru.v&&(e.vx+=i/o*Ru.puxa*Nu,e.vy+=a/o*Ru.puxa*Nu);let[c,l]=t.areia?.some(t=>dd(t,e.x,e.y))?Iu:Fu,u=Math.hypot(e.vx,e.vy),d=Math.max(0,u-(c+l*u)*Nu)/u;e.vx*=d,e.vy*=d,e.x+=e.vx*Nu,e.y+=e.vy*Nu;let f=null;for(let[n,r]of t.cogumelos??[]){if(!hd(e,n,r,7.2,ed))continue;f=`cogumelo`;let t=Math.hypot(e.vx,e.vy);if(t===0)continue;let i=Math.min(td[1],Math.max(td[0],t))/t;e.vx*=i,e.vy*=i}for(let n=0;n<2;n+=1){for(let n of t.canteiros??[])hd(e,n.x,n.y,Ou+n.r,zu);for(let[n,r]of pd(t)){let[t,i]=md(e.x,e.y,n,r);hd(e,t,i,3.7,zu)}}if(t.agua?.some(t=>dd(t,e.x,e.y)))return`agua`;for(let{entra:n,sai:r,rumo:i}of t.tocas??[]){if(Math.hypot(e.x-n[0],e.y-n[1])>4)continue;let t=i*Math.PI/180,a=Math.min(td[1],Math.max(td[0],Math.hypot(e.vx,e.vy)));return Object.assign(e,{x:r[0],y:r[1],vx:Math.cos(t)*a,vy:Math.sin(t)*a}),`toca`}return f}function xd(e,t){let n=Pu+161*Math.min(1,Math.max(0,t))**1.35;return[Math.cos(e)*n,Math.sin(e)*n]}var Sd=(e,t,n)=>{e.bola={x:t,y:n,vx:0,vy:0},e.rola=0};function Cd(e,t){let n=e.tacadas[e.qual]??0;if(t===`caiu`)return Sd(e,...id(e).buraco),e.feito=`caiu`,[`caiu`];if(t===`agua`)e.tacadas[e.qual]=Math.min(10,n+1),Sd(e,...e.de);else if(od(e)&&e.rola<nd)return t===null?[]:[t];else Sd(e,e.bola.x,e.bola.y);let r=[t===`agua`?`agua`:`parou`];return(e.tacadas[e.qual]??0)>=10&&(e.feito=`teto`,r.push(`teto`)),r}function wd(e,t){let n=[];for(e.sobra+=t;e.sobra>=Mu;){if(e.sobra-=Mu,e.tempo+=Mu,e.feito!==null)continue;let t=od(e),r=bd(e.bola,id(e),e.tempo);(t||od(e))&&(e.rola+=Mu,n.push(...Cd(e,r)))}return n}var Td=`#231a33`,Ed={jardim:{fora:`#2f9150`,cerca:`#b5642a`,brilho:`#e79a55`,sombra:`#1f6b39`,grama:`#86dd5c`,listra:`#77d04f`},praia:{fora:`#ffd98a`,cerca:`#2273d1`,brilho:`#8ec5ff`,sombra:`#e0ae52`,grama:`#6fdc9a`,listra:`#5fd08c`},parque:{fora:`#6b46c4`,cerca:`#ff4f7b`,brilho:`#ffb0c4`,sombra:`#4a2c94`,grama:`#a5e34f`,listra:`#96d642`}},Dd=e=>w`${[0,72,144,216,288].map(t=>w`<circle r="1.35" cy="-1.7" transform=${`rotate(${t})`} fill=${e}></circle>`)}<circle r="1.1" fill="#ffd83d"></circle>`,Od={jardim:[Dd(`#ff7aa8`),Dd(`#ffffff`),Dd(`#c79bff`),w`<path d="M-2 1.5 Q-2.4 -1.5 -3 -2.5 M0 1.5 V-3.4 M2 1.5 Q2.4 -1.5 3 -2.5" stroke="#6fd07a"
      stroke-width="0.9" fill="none" stroke-linecap="round"></path>`],praia:[w`<path d="M0 -3.4 L1 -1 L3.5 -1 L1.5 0.6 L2.3 3.2 L0 1.7 L-2.3 3.2 L-1.5 0.6 L-3.5 -1 L-1 -1 Z" fill="#ff7d4d"
      stroke="#ff7d4d" stroke-width="0.8" stroke-linejoin="round"></path>`,w`<path d="M-3 0 A3 3 0 0 1 3 0 L0.8 2.6 H-0.8 Z" fill="#ff9ec0"></path>
      <path d="M0 2 V-2.4 M0 2 L-1.7 -1.6 M0 2 L1.7 -1.6" stroke="#fff" stroke-width="0.5"></path>`,w`<g fill="#e8b04e"><circle r="0.6"></circle><circle cx="2" cy="1" r="0.5"></circle>
      <circle cx="-1.6" cy="1.6" r="0.5"></circle></g>`,w`<circle r="2.8" fill="#fff"></circle><path d="M0 -2.8 A2.8 2.8 0 0 1 2.42 1.4 L0 0 Z" fill="#f5333f"></path>
      <path d="M0 0 L2.42 1.4 A2.8 2.8 0 0 1 -2.42 1.4 Z" fill="#ffd83d"></path>
      <path d="M0 0 L-2.42 1.4 A2.8 2.8 0 0 1 0 -2.8 Z" fill="#3fa9f5"></path>`],parque:[w`<path d="M0 -3 L0.9 -0.9 L3 0 L0.9 0.9 L0 3 L-0.9 0.9 L-3 0 L-0.9 -0.9 Z" fill="#ffd83d"></path>`,w`<path d="M0 2.4 Q1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#ff5d8f"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,w`<path d="M0 2.4 Q-1 3.6 0 4.6" stroke="#fff" stroke-width="0.4" fill="none"></path>
      <ellipse rx="2.1" ry="2.6" fill="#3fc1f0"></ellipse><circle cx="-0.7" cy="-0.9" r="0.6" fill="#fff" opacity="0.8"></circle>`,w`<g><rect x="-2" y="-1" width="1.6" height="1.6" fill="#7dffb0" transform="rotate(20)"></rect>
      <rect x="1" y="1" width="1.5" height="1.5" fill="#ffb347" transform="rotate(-24)"></rect></g>`]},kd=e=>`M${e.map(([e,t])=>`${e} ${t}`).join(`L`)}Z`;function Ad(e,t,n){let r=!1;return e.cerca.forEach(([i,a],o)=>{let[s,c]=e.cerca[(o+1)%e.cerca.length];a>n!=c>n&&t<(s-i)*(n-a)/(c-a)+i&&(r=!r)}),r}var jd=(e,t,n)=>pd(e).every(([[e,r],[i,a]])=>{let[o,s]=[i-e,a-r],c=Math.max(0,Math.min(1,((t-e)*o+(n-r)*s)/(o*o+s*s)));return Math.hypot(t-e-o*c,n-r-s*c)>Au+4}),Md=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},Nd=(e,t,n=0)=>e.reta?w`<rect x=${e.x-e.rx-n} y=${e.y-e.ry-n} width=${(e.rx+n)*2}
        height=${(e.ry+n)*2} rx="2" fill=${t}></rect>`:w`<ellipse cx=${e.x} cy=${e.y} rx=${e.rx+n} ry=${e.ry+n} fill=${t}></ellipse>`;function Pd(e,t,n){let r=[],i={...e,rx:e.rx-n,ry:e.ry-n};for(let n=e.y-e.ry;n<=e.y+e.ry;n+=t)for(let a=e.x-e.rx;a<=e.x+e.rx;a+=t){let e=a+(Md(a*7+n)-.5)*t,o=n+(Md(a+n*13)-.5)*t;dd(i,e,o)&&r.push([e,o])}return r}var Fd=e=>w`${Nd(e,`#e8b95c`,.8)}${Nd(e,`#ffe2a0`)}
  ${Pd(e,5,1.5).map(([e,t])=>w`<circle cx=${e.toFixed(1)} cy=${t.toFixed(1)} r="0.5" fill="#dba648"></circle>`)}`,Id=e=>w`${Nd(e,`#eafaff`,1)}${Nd(e,`#36b3f2`)}
  ${Pd(e,8,3.5).map(([e,t])=>w`<path class="mg__onda" d=${`M${(e-2).toFixed(1)} ${t.toFixed(1)}q1 -1.3 2 0t2 0`}></path>`)}`;function Ld(e){let t=Math.atan2(e.fy,e.fx)*180/Math.PI,n=[];for(let r=e.y-e.ry+7;r<=e.y+e.ry-4;r+=10)for(let i=e.x-e.rx+8;i<=e.x+e.rx-6;i+=9.5)n.push(w`<path class="mg__seta" transform=${`translate(${i} ${r}) rotate(${t})`} d="M-1.4 -2.4 L1.4 0 L-1.4 2.4"></path>`);return w`${Nd(e,`#ffffff66`)}${n}`}var Rd=w`<circle r="6" fill="#a5642f"></circle><circle r="4.6" fill="#7c451c"></circle>
  <circle r="3.8" fill="#2a1408"></circle>`,zd=w`<circle r="6" fill="#a5642f"></circle>
  <circle r="4.3" fill="#7a5a86"></circle><ellipse cy="1.7" rx="2.3" ry="1.7" fill="#f7d9e6"></ellipse>
  <circle cx="-1.6" cy="-0.9" r="0.75" fill=${Td}></circle><circle cx="1.6" cy="-0.9" r="0.75" fill=${Td}></circle>
  <ellipse cy="0.9" rx="1" ry="0.75" fill="#ff6f9c"></ellipse>`,ef=w`<circle cy="0.8" r="5" fill="#8f1420"></circle><circle r="5" fill="#f5333f"></circle>
  <g fill="#fff"><circle r="1.5"></circle><circle cx="-2.8" cy="-1.6" r="0.95"></circle><circle cx="2.6" cy="-2.2" r="0.85"></circle>
  <circle cx="2.7" cy="1.9" r="1"></circle><circle cx="-1.9" cy="2.7" r="0.85"></circle></g>`,tf=w`<g stroke="#d5381f" stroke-width="0.9" stroke-linecap="round">
    <path d="M-3 1.6 L-5.4 3 M-3.2 0.4 L-5.8 0.8 M3 1.6 L5.4 3 M3.2 0.4 L5.8 0.8"></path></g>
  <circle cx="-4" cy="-3" r="1.7" fill="#ff6a3d"></circle><circle cx="4" cy="-3" r="1.7" fill="#ff6a3d"></circle>
  <path d="M-4 -3 L-4.6 -5 M4 -3 L4.6 -5" stroke="#ffd9a0" stroke-width="0.8"></path>
  <ellipse cy="0.6" rx="4.3" ry="3.4" fill="#ff6a3d"></ellipse>
  <circle cx="-1.5" cy="-1.5" r="1.25" fill="#fff"></circle><circle cx="1.5" cy="-1.5" r="1.25" fill="#fff"></circle>
  <circle cx="-1.4" cy="-1.7" r="0.6" fill=${Td}></circle><circle cx="1.6" cy="-1.7" r="0.6" fill=${Td}></circle>
  <path d="M-1.4 1.4 Q0 2.6 1.4 1.4" stroke="#8f1420" stroke-width="0.6" fill="none" stroke-linecap="round"></path>`,nf=w`<path d="M0 0 V-17" stroke="#fff" stroke-width="1.1" stroke-linecap="round"></path>
  <path class="mg__pano" d="M0.4 -17 Q4 -18.6 6.5 -16.4 T12 -15.4 L11.4 -9.6 Q8.4 -9.2 6 -10.6 T0.4 -10.4 Z" fill="#f5333f"></path>`,rf=w`<ellipse cx="0.6" cy="1.3" rx="2.3" ry="1.9" fill="#00000040"></ellipse>
  <circle r="2.2" fill="#fff"></circle><circle r="2" fill="none" stroke="#b9c6e6" stroke-width="0.4"></circle>
  <g fill="#c5d0ea"><circle cx="0.5" cy="0.6" r="0.28"></circle><circle cx="-0.6" cy="0.9" r="0.28"></circle>
  <circle cx="1.1" cy="-0.4" r="0.28"></circle><circle cx="-0.2" cy="-0.3" r="0.28"></circle></g>
  <circle cx="-0.8" cy="-0.9" r="0.55" fill="#fff"></circle>`,af=e=>{let t=-5-e*13;return w`<rect x=${t-2.6} y="-5" width="3" height="10" rx="1.2" fill="#2d3a66"></rect>
    <rect x=${t-.6} y="-5" width="1" height="10" rx="0.5" fill="#dfe8ff"></rect>
    <path d=${`M${t-1.6} -4 L${t-9} -19`} stroke="#ff9f1c" stroke-width="1.7" stroke-linecap="round"></path>`},of=[{nome:`copas`,forma:w`<path d="M50 92 C12 60 4 43 4 29 C4 13 16 5 28 5 C38 5 46 11 50 21 C54 11 62 5 72 5
      C84 5 96 13 96 29 C96 43 88 60 50 92 Z"></path>`},{nome:`espadas`,forma:w`<path d="M50 4 C60 28 94 40 94 62 C94 76 84 83 74 83 C65 83 57 78 54 70 C54 82 58 90 65 96
      H35 C42 90 46 82 46 70 C43 78 35 83 26 83 C16 83 6 76 6 62 C6 40 40 28 50 4 Z"></path>`},{nome:`ouros`,forma:w`<path d="M50 3 L87 50 L50 97 L13 50 Z"></path>`},{nome:`paus`,forma:w`<circle cx="50" cy="26" r="22"></circle><circle cx="26" cy="59" r="22"></circle>
      <circle cx="74" cy="59" r="22"></circle>
      <path d="M45 45 C49 76 43 88 34 96 H66 C57 88 51 76 55 45 Z"></path>`}],sf=[`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`],cf={A:`Ás`,J:`Valete`,Q:`Dama`,K:`Rei`},lf=e=>{let t=sf[e%13]??``;return`${cf[t]??t} de ${of[Math.floor(e/13)]?.nome}`},uf=e=>C`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${of[e]?.forma}</svg>`,df=w`<path d="M0 0 Q-2 -8 2 -15" stroke="#8a5a2c" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M2 -15 Q-7 -20 -11 -13 M2 -15 Q-3 -24 -9 -22 M2 -15 Q8 -24 13 -19 M2 -15 Q11 -17 13 -10" stroke="#1f8f43"
    stroke-width="3.4" fill="none" stroke-linecap="round"></path>
  <circle cx="1" cy="-13" r="1.7" fill="#7a3e12"></circle><circle cx="4.4" cy="-13.6" r="1.7" fill="#7a3e12"></circle>`,ff=w`<rect x="-6" y="-9" width="12" height="9" rx="1" fill="#fff6e0"></rect>
  <path d="M-8.5 -8.5 L0 -16.5 L8.5 -8.5 Z" fill="#e5423a" stroke="#e5423a" stroke-width="1.6" stroke-linejoin="round"></path>
  <rect x="-1.8" y="-6" width="3.8" height="6" rx="0.8" fill="#2b66d9"></rect>`,pf=w`<path d="M-4.4 0 L-3 -13 H3 L4.4 0 Z" fill="#fff"></path>
  <path d="M-3.9 -4.5 L-3.4 -9 H3.4 L3.9 -4.5 Z" fill="#e5423a"></path>
  <rect x="-3.6" y="-16.5" width="7.2" height="4" rx="1" fill="#ffd83d"></rect>
  <path d="M-4.4 -16 L0 -20 L4.4 -16 Z" fill="#e5423a"></path>`,mf=[df,ff,w`<path d="M0 0 V-13" stroke="#fff" stroke-width="2" stroke-linecap="round"></path>
  <path d="M-10 -9 A10 9 0 0 1 10 -9 Z" fill="#ff5d8f"></path>
  <path d="M-4 -9 A5 9 0 0 1 4 -9 Z" fill="#fff"></path>`,pf],hf=e=>mf[e*7%mf.length],gf=w`<circle r="19.4" fill="#fff" opacity="0.38"></circle>
  <circle cy="2" r="17" fill="#d99f3f"></circle><circle r="17" fill="#ffdf94"></circle>
  <path class="pn__grama" d="M-13 -2 Q-14 -13 -2 -13.4 Q12 -14 13.4 -2 Q14 11 2 13.4 Q-12 13 -13 -2 Z"></path>`,_f=(e,t)=>w`<g transform=${`translate(0 ${t})`}>
    <path d=${`M0 1.6 H${e}`} stroke="#6b3410" stroke-width="7.4"></path>
    <path d=${`M0 0 H${e}`} stroke="#f0a850" stroke-width="6.4"></path>
    <path d=${`M2 0 H${e}`} stroke="#b8702a" stroke-width="6.4" stroke-dasharray="1.1 4.2"></path>
    <path d=${`M0 -3.2 H${e}`} stroke="#ffd08a" stroke-width="1.2"></path>
  </g>`,vf=(e,t)=>e===1?_f(t,0):w`${_f(t,-5)}${_f(t,5)}`,yf=w`<path d="M-6 0 Q0 -5 6 0 Q0 5 -6 0 Z M-5 0 L-10 -3.4 V3.4 Z" fill="#ff9f1c"></path>
  <circle cx="3" cy="-0.8" r="0.9" fill="#231a33"></circle>`,bf=`#231a33`,xf=w`<circle cx="-4.6" cy="-6" r="3.4" fill="#fff"></circle><circle cx="4.6" cy="-6" r="3.4" fill="#fff"></circle>
  <circle cx="-4" cy="-5.6" r="1.8" fill=${bf}></circle><circle cx="4" cy="-5.6" r="1.8" fill=${bf}></circle>
  <circle cx="-3.4" cy="-6.2" r="0.6" fill="#fff"></circle><circle cx="4.6" cy="-6.2" r="0.6" fill="#fff"></circle>`,Sf=w`<circle r="16" fill="#a81218"></circle><circle r="16" cy="-1" fill="#f23b3b"></circle>
  <path d="M-14.6 -6.5 A16 16 0 0 1 14.6 -6.5 Q0 2.5 -14.6 -6.5 Z" fill=${bf}></path>
  <path d="M0 -2 V14.6" stroke="#a81218" stroke-width="1.8"></path>
  <circle cx="-7.6" cy="3" r="3" fill=${bf}></circle><circle cx="7.6" cy="3" r="3" fill=${bf}></circle>
  <circle cx="-5" cy="10" r="2.2" fill=${bf}></circle><circle cx="5" cy="10" r="2.2" fill=${bf}></circle>
  ${xf}`,Cf=w`<circle r="16" fill="#c77f00"></circle><circle r="16" cy="-1" fill="#ffc81f"></circle>
  <path d="M-15.2 3.4 H15.2 L14.2 7.6 H-14.2 Z M-11.6 11 H11.6 L7.6 14 H-7.6 Z" fill=${bf}></path>
  <ellipse cx="-9" cy="-12" rx="6.4" ry="3.8" fill="#e4f6ff" transform="rotate(32 -9 -12)"></ellipse>
  <ellipse cx="9" cy="-12" rx="6.4" ry="3.8" fill="#e4f6ff" transform="rotate(-32 9 -12)"></ellipse>
  ${xf}
  <path d="M-2.6 -1.2 Q0 1.4 2.6 -1.2" stroke=${bf} stroke-width="1.5" fill="none" stroke-linecap="round"></path>`,wf=e=>e>0?Sf:Cf,Tf=Math.SQRT2,Ef=e=>[[0,0],[e,0],[0,e]],Df=[{nome:`triângulo grande`,forma:Ef(2)},{nome:`triângulo grande`,forma:Ef(2)},{nome:`triângulo médio`,forma:Ef(Tf)},{nome:`triângulo pequeno`,forma:Ef(1)},{nome:`triângulo pequeno`,forma:Ef(1)},{nome:`quadrado`,forma:[[0,0],[1,0],[1,1],[0,1]]},{nome:`paralelogramo`,forma:[[0,0],[1,0],[2,1],[1,1]]}];function Of(e,{x:t,y:n,giro:r,virada:i}){let a=r*Math.PI/4,[o,s]=[Math.cos(a),Math.sin(a)];return Df[e].forma.map(([e,r])=>{let a=i?-e:e;return[t+a*o-r*s,n+a*s+r*o]})}function kf(e,[t,n]){let r=1/0,i=-1/0;return e.forEach(([a,o],s)=>{let[c,l]=e[(s+1)%e.length],u=((c-a)*(n-o)-(l-o)*(t-a))/Math.hypot(c-a,l-o);r=Math.min(r,u),i=Math.max(i,u)}),Math.max(r,-i)}var Af=[{id:`gato`,nome:`O gato`,nivel:`facil`,giro:0,postas:[[1,2,0],[3,2,4],[2,1,3],[3,3,4],[2,4,4],[2,3,0],[4,2,2]]},{id:`peixe`,nome:`O peixe`,nivel:`facil`,giro:0,postas:[[2,2,4],[2,2,6],[4,2,7],[2,2,0],[1,2,2],[1,2,0],[4,2,0,1]]},{id:`vela`,nome:`A vela acesa`,nivel:`facil`,giro:0,postas:[[0,2,0],[2,4,4],[1,5,1],[0,4,0],[1,5,4],[1,4,0],[2,0,2]]},{id:`dinossauro`,nome:`O dinossauro`,nivel:`facil`,giro:0,postas:[[3,3,4],[3,3,6],[1,3,1],[4,4,4],[4,4,6],[6,1,0],[6,1,2]]},{id:`boneca`,nome:`A boneca`,nivel:`facil`,giro:0,postas:[[2,2,4],[3,3,4],[3,1,3],[3,2,6],[3,3,6],[2,-1.414214,1],[2,2,0,1]]},{id:`barco`,nome:`O barco`,nivel:`facil`,giro:0,postas:[[2,3,4],[2,3,6],[1,4,5],[3,3,0],[2,4,4],[2,3,0],[5,3,0,1]]},{id:`pinheiro`,nome:`O pinheiro`,nivel:`facil`,giro:0,postas:[[2,2,4],[2,2,6],[2,3,1],[1,3,4],[2,3,6],[1,2,0],[2,2,0]]},{id:`sorvete`,nome:`O sorvete`,nivel:`facil`,giro:0,postas:[[2,2,0],[2,2,2],[1,1,1],[2,1,2],[2,2,6],[2,0,0],[2,1,0]]},{id:`casa`,nome:`A casa`,nivel:`medio`,giro:0,postas:[[1,2,0],[3,4,4],[2,0,1],[1,2,4],[2,2,6],[1,1,0],[2,1,0]]},{id:`foguete`,nome:`O foguete`,nivel:`medio`,giro:0,postas:[[1,1,0],[3,3,4],[2,0,1],[1,4,4],[2,4,6],[1,3,0],[2,3,0]]},{id:`pato`,nome:`O pato`,nivel:`medio`,giro:0,postas:[[3,2,0],[3,2,2],[1,0,1],[2,0,2],[4,2,4],[4,1,0],[1,1,0]]},{id:`cogumelo`,nome:`O cogumelo`,nivel:`medio`,giro:0,postas:[[2,1,0],[2,2,4],[4,1,1],[3,3,4],[2,1,6],[2,3,0],[2,0,0]]},{id:`camisa`,nome:`A camisa`,nivel:`medio`,giro:0,postas:[[1,1,0],[3,3,4],[1,0,1],[0,1,0],[2,0,2],[2,0,0],[4,2,2,1]]},{id:`xicara`,nome:`A xícara`,nivel:`medio`,giro:0,postas:[[1,0,0],[3,2,4],[4,1,3],[1,0,2],[4,0,2],[4,0,0],[1,2,2,1]]},{id:`baleia`,nome:`A baleia`,nivel:`medio`,giro:0,postas:[[1,1,0],[3,3,4],[4,2,3],[1,2,2],[1,2,4],[5,1,0],[5,2,0,1]]},{id:`ponte`,nome:`A ponte`,nivel:`medio`,giro:0,postas:[[1,0,0],[5,0,2],[3,0,1],[1,1,4],[5,2,6],[0,1,0],[6,2,2,1]]},{id:`seta`,nome:`A seta`,nivel:`dificil`,giro:0,postas:[[0,1,0],[2,2,0],[2,1,1],[1,3,4],[2,1,6],[1,2,0],[2,1,0]]},{id:`laco`,nome:`O laço`,nivel:`dificil`,giro:0,postas:[[0,2,0],[0,2,6],[2,2,7],[4,2,2],[4,1,4],[3,1,0],[4,4,2,1]]},{id:`quadrado`,nome:`O quadrado`,nivel:`dificil`,giro:1,postas:[[2,2,0],[2,2,2],[2,0,1],[1,2,4],[2,2,6],[1,1,0],[2,1,0]]},{id:`piramide`,nome:`A pirâmide`,nivel:`dificil`,giro:1,postas:[[2,0,0],[0,2,0],[1,1,1],[0,0,0],[2,1,2],[1,0,0],[1,0,2]]},{id:`tijolo`,nome:`O tijolo`,nivel:`dificil`,giro:0,postas:[[0,0,0],[4,0,2],[2,0,1],[1,2,4],[2,2,6],[1,1,0],[2,1,0]]},{id:`chapeu`,nome:`O chapéu`,nivel:`dificil`,giro:0,postas:[[2,0,0],[2,2,4],[4,0,1],[3,2,4],[4,2,6],[3,1,0],[4,1,0]]},{id:`rampa`,nome:`A rampa`,nivel:`dificil`,giro:0,postas:[[2,0,0],[2,0,2],[4,0,1],[3,2,4],[4,2,6],[3,1,0],[4,1,0]]},{id:`pedra`,nome:`A pedra preciosa`,nivel:`dificil`,giro:0,postas:[[1,0,0],[3,2,4],[1,3,5],[1,1,4],[0,3,6],[0,1,0],[3,2,0,1]]}],jf=12.4,Mf=3.5,Nf=[{x:.3,y:7.6,giro:0,virada:!1},{x:2.6,y:9.9,giro:6,virada:!1},{x:5.1,y:7.6,giro:0,virada:!1},{x:7.3,y:7.7,giro:0,virada:!1},{x:7.3,y:9.5,giro:0,virada:!1},{x:5.3,y:9.6,giro:0,virada:!1},{x:.5,y:10.7,giro:0,virada:!1}],Pf=e=>Af.find(t=>t.id===e)??Af[0],Ff=e=>[e.reduce((e,[t])=>e+t,0)/e.length,e.reduce((e,[,t])=>e+t,0)/e.length],If=(e,t)=>{let n=t*Math.PI/4,{x:r,y:i}=e;return{...e,x:r*Math.cos(n)-i*Math.sin(n),y:r*Math.sin(n)+i*Math.cos(n),giro:(e.giro+t)%8}},Lf=new Map;function Rf(e){let t=Lf.get(e);if(t!==void 0)return t;let{giro:n,postas:r}=Pf(e),i=r.map(([e=0,t=0,r=0,i])=>If({x:e,y:t,giro:r,virada:i===1},n)),a=i.flatMap((e,t)=>Of(t,e)),[o,s]=[a.map(([e])=>e),a.map(([,e])=>e)],c=4.5-(Math.min(...o)+Math.max(...o))/2,l=Mf-(Math.min(...s)+Math.max(...s))/2,u=i.map(e=>({...e,x:e.x+c,y:e.y+l}));return Lf.set(e,u),u}var zf=e=>Rf(e).map((e,t)=>Of(t,e)),ep=e=>({figura:e,postas:Nf.map(e=>({...e})),segundos:0,dicas:0}),tp=.13,np=.07,rp=Df.map(({forma:e})=>{let t=[];for(let n=np;n<2;n+=tp)for(let r=np;r<2;r+=tp)kf(e,[r,n])>=.060000000000000005&&t.push([r,n]);return t});function ip(e,{x:t,y:n,giro:r,virada:i}){let a=r*Math.PI/4,[o,s]=[Math.cos(a),Math.sin(a)];return rp[e].map(([e,r])=>{let a=i?-e:e;return[t+a*o-r*s,n+a*s+r*o]})}var ap=.02,op=(e,t,n)=>ip(e,t).every(e=>n.some(t=>kf(t,e)>-.02));function sp(e,t,n,r){let[i,a]=[Of(e,t),Of(n,r)];return ip(e,t).some(e=>kf(a,e)>ap)||ip(n,r).some(e=>kf(i,e)>ap)}function cp(e){let t=zf(e.figura);return e.postas.map((n,r)=>op(r,n,t)&&e.postas.every((e,t)=>t===r||!sp(r,n,t,e)))}var lp=e=>cp(e).every(Boolean),up=.5,dp=.22;function fp(e,t,n,r=up){let i=zf(e.figura),a=Of(t,n),o=[...i.flat(),...e.postas.flatMap((e,n)=>n!==t&&op(n,e,i)?Of(n,e):[])],s=a.flatMap(([e,t])=>o.map(([n,r])=>[n-e,r-t])).filter(([e,t])=>Math.hypot(e,t)<r).sort((e,t)=>Math.hypot(...e)-Math.hypot(...t)),c=([e,t])=>({...n,x:n.x+e,y:n.y+t}),l=s.find(n=>{let r=c(n);return op(t,r,i)&&e.postas.every((e,n)=>n===t||!sp(t,r,n,e))}),u=s[0];return l===void 0?u!==void 0&&Math.hypot(...u)<dp?c(u):n:c(l)}function pp(e,t){let[n,r]=Ff(Of(e,t)),i=(e,t)=>Math.min(t-.4,Math.max(.4,e));return{...t,x:t.x+i(n,9)-n,y:t.y+i(r,jf)-r}}function mp(e,t,n,r,i){let a=pp(t,{...e.postas[t],x:n,y:r});e.postas[t]=fp(e,t,a,i)}function hp(e,t,n){let r=e.postas[t],i={...r,...n},[a,o]=Ff(Of(t,r)),[s,c]=Ff(Of(t,i));e.postas[t]=fp(e,t,pp(t,{...i,x:i.x+a-s,y:i.y+o-c}))}var gp=(e,t)=>hp(e,t,{giro:(e.postas[t].giro+1)%8}),_p=e=>{let{giro:t,virada:n}=e.postas[6];hp(e,6,{virada:!n,giro:t})},vp=[[`#ff5f57`,`#b32a2f`],[`#3f9bf2`,`#1c5cab`],[`#ffc93d`,`#bd8100`],[`#4fca74`,`#1f8142`],[`#ff8f3c`,`#b4520c`],[`#a274f5`,`#6238b0`],[`#ff7fc0`,`#b93579`]],yp=e=>e.map(([e,t])=>`${e},${t}`).join(` `),bp=(e,t)=>{let[n,r]=[0,1].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length);return e.map(([e,i])=>[n+(e-n)*t,r+(i-r)*t])};function xp(e,{giro:t,virada:n}){let r=Of(e,{x:0,y:0,giro:t,virada:n}),[i,a]=vp[e];return w`<polygon points=${yp(r)} fill=${i} stroke=${a} stroke-width="0.045" stroke-linejoin="round"></polygon>
    <polygon points=${yp(bp(r,.72))} fill="#fff" opacity="0.2"></polygon>`}function Sp(e,t,n=!1,r=.04){let i=zf(e);return w`<g fill=${t} stroke=${t} stroke-width=${r} stroke-linejoin="round">
      ${i.map(e=>w`<polygon points=${yp(e)}></polygon>`)}</g>
    ${n?w`<g fill="none" stroke="#fff" stroke-width="0.07" stroke-linejoin="round">
          ${i.map(e=>w`<polygon points=${yp(e)}></polygon>`)}</g>`:``}`}var Cp=e=>w`${Rf(e).map((e,t)=>w`<g transform=${`translate(${e.x} ${e.y})`}>${xp(t,e)}</g>`)}`,wp={calma:[`Calma`,44,.4],normal:[`Normal`,56,.7],ligeira:[`Ligeira`,68,1]},Tp=10,Ep=5,Dp=4,Op=Dp/1e3,kp=.6,Ap=4e3,jp=330,Mp=96,Np=.45,Pp=280,Fp=84,Ip=112,Lp=110,Rp=90,zp=4.5,em=2.5,tm=3.4,nm=8.5,rm=1500,im=50,am=70,om={chamine:{largura:8,altura:9},antena:{largura:2.4,altura:14},pombo:{largura:6,altura:5.5}},sm=(e,t=e.x)=>wp[e.ritmo][1]*(1+kp*(1-Math.exp(-t/Ap))),cm=e=>e.vidas<=0,lm=e=>Math.floor(e.x/Tp),um=e=>lm(e)+(e.peixes+e.dourados*4)*Ep,dm=(e,t,n)=>e+(t-e)*n();function fm(e,t){let n=e.telhados.at(-1),r=sm(e,n.fim),i=wp[e.ritmo][2]*(1-Math.exp(-n.fim/Ap)),a=r*dm(.2,.32+.2*i,t),o=n.fim+a,s=Math.min(106,Math.max(74,n.y+dm(-13,15,t))),c=M(2+Math.round(i*2),t),l=[],u=o+r*dm(.75,1.1,t);for(let e=0;e<c;e+=1){let e=t(),n=e<.28?`pombo`:e<.28+.3*i?`antena`:`chamine`;l.push({tipo:n,x:u,usada:!1}),u+=r*dm(1.05,1.5,t)}let d=Math.max(o+r*1.3,u-r*dm(.3,.6,t));e.feitos+=1,e.telhados.push({numero:e.feitos,x:o,fim:d,y:s,coisas:l});let f=(t,n,r=!1)=>{e.noCeu.push({numero:e.feitos*100+e.noCeu.length,x:t,y:n,dourado:r})},p=Math.max(9.5,r*.14),m=(e,t,n,r)=>{for(let i=0;i<r;i+=1){let a=i-(r-1)/2;f(e+a*p,t-n+a*a*(22/(r*r))*2)}};t()<.65&&m((n.fim+o)/2,Math.min(n.y,s),21,5);for(let e of l){let n=om[e.tipo].altura;e.tipo===`pombo`?t()<.6&&f(e.x+r*.3,s-38,!0):t()<.6&&m(e.x,s,n+13,3)}if(l.length===0){let e=3+M(3,t);for(let t=0;t<e;t+=1)f(o+r*.4+t*p,s-5);t()<.3&&f(o+r*.75,s-44,!0)}}function pm(e,t){for(;e.telhados.at(-1).fim<e.x+220;)fm(e,t);for(;e.telhados[0].fim<e.x-110;)e.telhados.shift();(e.noCeu[0]?.x??e.x)<e.x-110&&(e.noCeu=e.noCeu.filter(t=>t.x>e.x-26))}function mm(e){e.segura=null}function hm(e,t){e.vy=-t,e.chao=!1,e.noAr=Rp,e.pedido=0}function gm(e){let t=e.telhados.find(t=>e.x+em>t.x&&e.x-em<t.fim);if(t===void 0)return null;let n=t.coisas.find(t=>t.tipo===`chamine`&&Math.abs(t.x-e.x)<om.chamine.largura/2+em-1),r=t.y-om.chamine.altura;return n!==void 0&&e.y<=r+2.5?r:t.y}function _m(e,t){return--e.vidas,e.susto=rm,t===`queda`&&!cm(e)&&(e.balao=!0,e.vy=-95,e.gira=null),cm(e)?[t,`fim`]:[t]}function vm(e){let t=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);e.vy=e.vy>0||e.y<=51&&function(e){let t=sm(e),n=e.telhados.find(t=>e.x>t.x&&e.x<t.fim);return n!==void 0&&e.x+t*((n.y-e.y)/am+.35)<n.fim}(e)?am:e.y>im?-95:0,e.y+=e.vy*Op,t===void 0||e.vy<=0||e.y<t.y||(e.y=t.y,e.vy=0,e.balao=!1,e.chao=!0,e.cambalhota=!0,e.susto=rm)}function ym(e){let t=[];if(e.pedido>0){if(e.pedido-=Dp,e.chao||e.noAr<Rp)hm(e,Mp),e.cambalhota=!0,t.push(`pulo`);else if(e.cambalhota&&e.pedido>=106){let n=gm(e);(n===null||e.vy<0||n-e.y>7)&&(hm(e,Fp),e.cambalhota=!1,e.gira=0,t.push(`cambalhota`))}}let n=e.segura!==null&&e.segura<Pp&&e.vy<0,r=e.y;e.vy+=jp*(n?Np:1)*Op,e.y+=e.vy*Op;let i=gm(e);return i!==null&&e.vy>=0&&e.y>=i&&r<=i+zp?(e.y=i,e.vy=0,e.chao=!0,e.noAr=0,e.gira=null):(e.chao=!1,e.noAr+=Dp,e.y>(i??130)+zp&&t.push(..._m(e,`queda`))),t}function bm(e){let t=[];for(let n of e.telhados){if(n.x>e.x+110)break;for(let r of n.coisas){let{largura:i,altura:a}=om[r.tipo];if(r.usada||Math.abs(r.x-e.x)>i/2+tm)continue;let o=n.y-a;if(!(e.y<=o+.01||e.y-nm>n.y)){if(r.tipo===`pombo`){if(r.usada=!0,e.vy<=0)continue;hm(e,Ip),e.cambalhota=!0,t.push(`pombo`)}else e.susto<=0&&e.y>o+2.5&&(r.usada=!0,t.push(..._m(e,`susto`)))}}}return t}function xm(e){let t=[],n=e.noCeu.filter(t=>Math.abs(t.x-e.x)<6.8&&t.y>e.y-nm-4&&t.y<e.y+3);if(n.length===0)return t;e.noCeu=e.noCeu.filter(e=>!n.includes(e));for(let r of n)e.peixes+=1,r.dourado&&(e.dourados+=1),t.push(r.dourado?`dourado`:`peixe`),e.peixes%50==0&&e.vidas<7&&(e.vidas+=1,t.push(`vida`));return t}function Sm(e,t,n){let r=[];for(e.sobra+=t;e.sobra>=Dp&&!cm(e);)e.sobra-=Dp,e.x+=sm(e)*Op,e.segura!==null&&(e.segura+=Dp),e.gira!==null&&(e.gira+=Dp),e.susto>0&&(e.susto-=Dp),e.balao?vm(e):(r.push(...ym(e)),!e.balao&&!cm(e)&&r.push(...bm(e))),cm(e)||r.push(...xm(e)),pm(e,n);return r}var Cm=`#231a33`,wm=w`<g fill="#fff">${[[9,18,.7],[24,34,.5],[38,12,.6],[52,26,.8],[66,9,.5],[74,38,.6],[97,44,.7],[104,14,.5],[14,52,.5],[46,48,.5]].map(([e,t,n])=>w`<circle cx=${e} cy=${t} r=${n}></circle>`)}</g>`,Tm=(e,t,n,r)=>w`<path transform=${`translate(${e} ${t}) scale(${n})`} fill=${r}
    d="M-12 4 a4.5 4.5 0 0 1 1 -8.8 a7 7 0 0 1 13 -2 a5.5 5.5 0 0 1 8 5.3 a3.2 3.2 0 0 1 0 5.5 Z"></path>`,Em=[{cores:[`#ff6f61`,`#ffa45e`,`#ffe3a1`],astro:w`<circle cx="80" cy="50" r="15" fill="#ffd34d" opacity="0.4"></circle><circle cx="80" cy="50" r="11" fill="#fff0a8"></circle>
      ${Tm(28,32,1,`#ffd0b0`)}${Tm(92,26,.7,`#ffc09c`)}`},{cores:[`#4d389f`,`#c4569f`,`#ffac84`],astro:w`${Tm(30,40,1.1,`#e08bbd`)}${Tm(86,30,.8,`#a85fb8`)}<g opacity="0.6">${wm}</g>`},{cores:[`#10174a`,`#2a3288`,`#6553b0`],astro:w`${wm}<circle cx="82" cy="28" r="10" fill="#fff6d0"></circle><circle cx="79" cy="25" r="2" fill="#e9dcae"></circle>
      <circle cx="85" cy="31" r="1.5" fill="#e9dcae"></circle>${Tm(30,40,1,`#3f4aa3`)}`},{cores:[`#59a8f5`,`#a9d8ff`,`#fff0c9`],astro:w`${Tm(26,30,1.1,`#ffffff`)}${Tm(84,44,.9,`#ffffff`)}${Tm(66,18,.6,`#eaf7ff`)}`}],Dm=3200,Om=.35,km=w`<defs>${Em.map(({cores:e},t)=>w`<linearGradient id=${`gt-ceu-${t}`} x2="0" y2="1">
    ${e.map((e,t)=>w`<stop offset=${t/2} stop-color=${e}></stop>`)}</linearGradient>`)}</defs>`,Am=Em.map(({astro:e},t)=>w`<rect width=${110} height=${130} fill=${`url(#gt-ceu-${t})`}></rect>${e}`),jm=180,Mm=(e,t)=>{let n=jm/e.length;return`M0 130${e.map((e,r)=>{let[i,a]=[r*n,t-e];return r%3==1?`L${i} ${a}L${i+n/2} ${a-7}L${i+n} ${a}`:`L${i} ${a}H${i+n}`}).join(``)}V130Z`},Nm=Mm([14,26,18,34,22,12,30,20,38,16,24,28],84),Pm=Mm([10,22,30,14,26,18,8,28,20],100),Fm=(e,t)=>w`${[0,jm].map(n=>w`<path d=${e} transform=${`translate(${n} 0)`} fill=${t}></path>`)}`,Im=[{anda:.1,volta:jm,desenho:Fm(Nm,`#2c1c5c38`)},{anda:.26,volta:jm,desenho:Fm(Pm,`#2c1c5c52`)}],Lm=[{telha:`#e8463c`,funda:`#a92a2c`,parede:`#ffdca8`,sombra:`#eebf83`},{telha:`#3f7be0`,funda:`#2653a6`,parede:`#fff0d2`,sombra:`#ecd3a4`},{telha:`#26a56c`,funda:`#157348`,parede:`#ffd0dc`,sombra:`#efafc0`},{telha:`#8f57e3`,funda:`#6234ad`,parede:`#d3ecff`,sombra:`#aacfee`}],Rm=(e,t,n)=>w`<g transform=${`translate(${e} ${t})`}><rect x="-4" y="-5" width="8" height="10" rx="1.4" fill="#fff"></rect>
    <rect x="-3" y="-4" width="6" height="8" rx="0.7" fill="#ffc93c"></rect><path d="M0 -4 V4 M-3 0 H3" stroke="#fff" stroke-width="0.9"></path>
    ${n?w`<rect x="-4.4" y="4.6" width="8.8" height="2.4" rx="0.8" fill="#b5642a"></rect><g fill="#ff5d8f">
            <circle cx="-2.6" cy="4" r="1.3"></circle><circle cx="0" cy="3.6" r="1.3"></circle><circle cx="2.6" cy="4" r="1.3"></circle></g>`:``}</g>`,zm=w`<rect x="-4" y="-9" width="8" height="10" fill="#c4523a"></rect>
  <path d="M-4 -5.6 H4 M-4 -2.4 H4 M-1 -5.6 V-2.4 M1.8 -8 V-5.6 M1.8 -2.4 V0" stroke="#f09a7c" stroke-width="0.6"></path>
  <rect x="-5" y="-9" width="10" height="2.4" rx="0.8" fill="#7d2b20"></rect>`,eh=w`<g stroke-linecap="round"><path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke=${Cm} stroke-width="2.6"></path>
  <path d="M0 0.5 V-13 M-4.5 -11.4 H4.5 M-3 -8.6 H3" stroke="#eef1ff" stroke-width="1.3"></path></g>
  <circle cy="-13.2" r="1.5" fill="#ff3d4f"></circle>`,th=e=>w`<path d="M-4.4 -3.4 L-7 -1.6 L-3.4 -1.2 Z" fill="#8ea6e8"></path>
  <ellipse cx="-0.6" cy="-2.6" rx="4" ry="2.5" fill="#fff"></ellipse><circle cx="2.6" cy="-4.7" r="1.8" fill="#fff"></circle>
  <path d="M4.1 -5 L6 -4.4 L4.1 -3.9 Z" fill="#ff9f1c"></path><circle cx="3" cy="-5" r="0.45" fill=${Cm}></circle>
  <path d=${e?`M-2.6 -3.4 L-5 -9 L1.4 -4 Z`:`M-3.6 -3.4 Q-0.6 -5 1.2 -2.4 Q-1.4 -0.6 -3.6 -3.4 Z`} fill="#8ea6e8"></path>
  ${e?``:w`<path d="M-1 -0.4 V0.4 M0.8 -0.4 V0.4" stroke="#ff9f1c" stroke-width="0.7"></path>`}`;function nh(e){let t=Lm[e.numero%Lm.length],n=e.fim-e.x,r=Math.max(3,Math.round((n+2)/5)),i=(n+2)/r,a=Math.floor((n-4)/17),o=(n-a*17)/2+8.5;return w`<rect y=${e.y+3} width=${n} height=${130-e.y} fill=${t.parede}></rect>
    <rect y=${e.y+5} width=${n} height="4.5" fill=${t.sombra}></rect>
    ${Array.from({length:a},(t,n)=>[18,36].map((t,r)=>Rm(o+n*17,e.y+t,(n+r+e.numero)%3==0)))}
    <rect x="-1" y=${e.y} width=${n+2} height="5" fill=${t.telha}></rect>
    ${Array.from({length:r},(n,r)=>w`<path d=${`M${-1+r*i} ${e.y+4.6} a${i/2} 2.8 0 0 0 ${i} 0 Z`} fill=${r%2==0?t.telha:t.funda}></path>`)}
    <rect x="-1.6" y=${e.y-.6} width=${n+3.2} height="2.2" rx="1.1" fill=${t.funda}></rect>
    ${e.coisas.filter(e=>e.tipo!==`pombo`).map(t=>w`<g transform=${`translate(${t.x-e.x} ${e.y})`}>${t.tipo===`antena`?eh:zm}</g>`)}`}var rh=th(!1),ih=th(!0),ah=(e,t,n)=>w`<path d="M-2.4 0 L-5 -2.2 V2.2 Z" fill=${n}></path><ellipse rx="3.6" ry="2" fill=${e}></ellipse>
    <path d="M-3.2 0.7 Q0 2.6 3.2 0.7 Q0 1.4 -3.2 0.7 Z" fill=${t}></path>
    <circle cx="2" cy="-0.5" r="0.7" fill="#fff"></circle><circle cx="2.15" cy="-0.5" r="0.38" fill=${Cm}></circle>
    <path d="M0.4 -1.3 Q-0.3 0 0.4 1.3" stroke="#ffffffb0" stroke-width="0.45" fill="none"></path>`,oh=ah(`#1f9fe8`,`#c9f0ff`,`#1277bd`),sh=w`<g transform="scale(1.45)">${ah(`#ffd02e`,`#fff6c2`,`#f09a00`)}</g>`,ch=`#ff9a1f`,lh=`#d86a08`,uh=(e,t)=>(t?[[-4.6,-3,-8,-1.6],[-3.4,-3,-6.4,-.4],[3,-3,6.8,-1.8],[2,-3,5.4,-.4]]:[[-4.6,0],[-3.2,Math.PI],[2.8,Math.PI*.6],[1.6,Math.PI*1.6]].map(([t,n])=>{let r=e+n;return[t,-3,t+Math.cos(r)*2.6,-Math.max(0,Math.sin(r))*1.8]})).map(([e,t,n,r])=>`M${e} ${t}L${n?.toFixed(2)} ${r?.toFixed(2)}`).join(``),dh=`M-6 -5.4 Q-10.5 -5.5 -10 -10.5`,fh=w`<path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"
    fill=${ch}></path><path d="M3.3 -12 V-13.8 L4.8 -12.6 Z M9.2 -12 V-13.8 L7.8 -12.6 Z" fill="#ffd1dc"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7" fill=${ch}></ellipse>
  <path d="M5.6 -13 V-11.6 M7 -13 V-11.6" stroke=${lh} stroke-width="0.7" stroke-linecap="round"></path>
  <ellipse cx="7.4" cy="-7.8" rx="2.3" ry="1.6" fill="#fff1dc"></ellipse>
  <circle cx="5.4" cy="-9.8" r="0.8" fill=${Cm}></circle><circle cx="8.8" cy="-9.8" r="0.8" fill=${Cm}></circle>
  <circle cx="5.7" cy="-10.1" r="0.28" fill="#fff"></circle><circle cx="9.1" cy="-10.1" r="0.28" fill="#fff"></circle>
  <path d="M6.9 -8.8 H8.1 L7.5 -8 Z" fill="#e8476f"></path>`,ph=w`<g fill="#fff" stroke="#fff" stroke-width="1.8" stroke-linejoin="round">
  <path d="M2.4 -10.6 L2.6 -14.6 Q2.9 -15.2 3.4 -14.9 L5.6 -12.9 H7 L9.2 -14.9 Q9.7 -15.2 9.9 -14.6 L10.1 -10.6 Z"></path>
  <ellipse cx="6.3" cy="-9.4" rx="4.3" ry="3.7"></ellipse><ellipse cx="-1" cy="-5" rx="6" ry="3.2"></ellipse></g>`,mh=w`<ellipse cx="-1" cy="-5" rx="6" ry="3.2" fill=${ch}></ellipse>
  <path d="M-3.6 -7.8 V-5.4 M-1.4 -8.1 V-5.8 M0.8 -7.9 V-5.6" stroke=${lh} stroke-width="0.9" stroke-linecap="round"></path>`;function hh(e,t){let n=uh(e,t);return w`<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3.4"><path d=${dh}></path><path d=${n}></path></g>
    ${ph}
    <g fill="none" stroke-linecap="round"><path d=${dh} stroke=${lh} stroke-width="1.9"></path>
    <path d=${n} stroke="#e8820f" stroke-width="1.8"></path></g>${mh}${fh}`}var gh=w`<path d="M0 -9 Q2 -14 0 -18" stroke="#fff" stroke-width="0.7" fill="none"></path>
  <path d="M-1.4 -16.6 H1.4 L0 -19 Z" fill="#b3201f"></path><ellipse cy="-26.5" rx="7.4" ry="8.6" fill="#f5333f"></ellipse>
  <ellipse cx="-2.8" cy="-29.4" rx="1.7" ry="2.7" fill="#fff" opacity="0.7" transform="rotate(20 -2.8 -29.4)"></ellipse>`,_h=`M0 2.6 C-4.4 -0.4 -3 -3.4 -1.1 -3.1 C-0.4 -3 0 -2.4 0 -2 C0 -2.4 0.4 -3 1.1 -3.1 C3 -3.4 4.4 -0.4 0 2.6 Z`,vh=`M0 -4 L0.9 -0.9 L4 0 L0.9 0.9 L0 4 L-0.9 0.9 L-4 0 L-0.9 -0.9 Z`,yh=(e,t,n)=>w`
  <path d="M-23 40 V-2 C-23 -36 23 -36 23 -2 V40 Z" fill=${e}></path>
  <path d="M-13 40 V16 C-13 4 13 4 13 16 V40 Z" fill=${t}></path>
  <path d="M-15 -14 Q-11 -21 -4 -23" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"
    opacity="0.45"></path>
  ${[-10,10].map(e=>w`<circle cx=${e} cy="-6" r="4.4" fill="#1d1208"></circle>
      <circle cx=${e+1.5} cy="-7.5" r="1.6" fill="#fff"></circle>`)}
  <path d="M-4 10 H4 V16 A2 2 0 0 1 2 17 H-2 A2 2 0 0 1 -4 16 Z" fill="#fff"></path>
  <ellipse cy="4" rx="9.5" ry="6.5" fill=${n}></ellipse>
  <ellipse cx="-3" cy="2" rx="2.6" ry="1.6" fill="#fff" opacity="0.7"></ellipse>`,bh=yh(`#9a6240`,`#c98f66`,`#ff8f9c`),xh=w`
  <path d="M6 -16 Q12 -32 22 -24" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <circle cx="23" cy="-25" r="6" fill="#ff5d3d"></circle><circle cx="23" cy="-25" r="3" fill="#ffe27a"></circle>
  <circle cy="8" r="23" fill="#322c47"></circle>
  <path d="M-16 2 A17 17 0 0 1 -5 -8" stroke="#7d75a0" stroke-width="4.5" fill="none" stroke-linecap="round"></path>
  <path d="M-11 3 L-3 7 M11 3 L3 7 M-6 18 Q0 13 6 18" stroke="#fff" stroke-width="3" fill="none"
    stroke-linecap="round"></path>`,Sh=w`
  <path d="M-46 20 C-44 -4 -28 -8 -14 -6 C-5 -12 8 -11 14 -6 C30 -9 44 -2 46 20 Z" fill="#8a5a2c"></path>
  <g fill="#6b4320"><circle cx="-20" cy="6" r="3"></circle><circle cx="3" cy="1" r="2.4"></circle>
    <circle cx="24" cy="5" r="3"></circle></g>
  <path d="M-58 20 Q-50 2 -44 12 Q-38 -2 -31 12 Q-22 3 -17 13 Q-8 5 -1 13 Q8 4 16 13 Q23 2 30 12 Q38 -2 44 12
    Q51 2 58 20 Z" fill="#37a34a"></path>`,Ch={toupeira:bh,dourada:yh(`#f5b21c`,`#ffe08a`,`#ff9f6b`),bomba:xh},wh=(e,t,n=0)=>e|t<<6|n<<12,Th=e=>e&63,Eh=e=>e>>6&63,Dh=e=>e>>12,Oh=e=>e>>3,kh=e=>e&7;function Ah(e,t){return Array.from({length:64},(n,r)=>e.map(([e,n])=>{let i=[];for(let a=1;a<=t;a+=1){let t=Oh(r)+e*a,o=kh(r)+n*a;if(t<0||t>7||o<0||o>7)break;i.push(t*8+o)}return i}))}var jh=Ah([[-1,0],[1,0],[0,-1],[0,1]],7),Mh=Ah([[-1,-1],[-1,1],[1,-1],[1,1]],7),Nh=jh.map((e,t)=>[...e,...Mh[t]]),Ph=Ah([[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],1).map(e=>e.flat()),Fh=Nh.map(e=>e.flatMap(e=>e.slice(0,1))),Ih=[-1,1].map(e=>Ah([[e,-1],[e,1]],1).map(e=>e.flat())),Lh=(()=>{let e=new Int32Array(1826),t=49734321;for(let n=0;n<e.length;n+=1)t^=t<<13,t^=t>>>17,t^=t<<5,e[n]=t;return e})(),Rh=832,zh=848,eg=912;function tg(e,t){e.h1^=Lh[t*2],e.h2^=Lh[t*2+1]}var ng=e=>(e.h1>>>0)*2**21+(e.h2>>>11);function rg(e,t,n){let r=e.casas[t];r!==0&&tg(e,(r+6)*64+t),e.casas[t]=n,n!==0&&tg(e,(n+6)*64+t),n===6?e.reis[0]=t:n===-6&&(e.reis[1]=t)}var ig={p:1,n:2,b:3,r:4,q:5,k:6},ag=`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`;function og(e,t){Ih[+(e.vez===1)][t].some(t=>e.casas[t]===+e.vez)&&(e.passante=t,tg(e,zh+t))}var sg=new Map([[60,3],[63,1],[56,2],[4,12],[7,4],[0,8]]),cg=e=>kh(e)===6?[e+1,e-1]:[e-2,e+1],lg=(e,t,n)=>Math.abs(e)===6&&Math.abs(n-t)===2;function ug(e){let{roque:t,passante:n,parados:r,h1:i,h2:a}=e;return n>=0&&tg(e,zh+n),e.passante=-1,e.vez=-e.vez,tg(e,eg),{tomada:0,roque:t,passante:n,parados:r,h1:i,h2:a}}function dg(e,t){e.vez=-e.vez,function(e,t){e.roque=t.roque,e.passante=t.passante,e.parados=t.parados,e.h1=t.h1,e.h2=t.h2}(e,t)}function fg(e,t){let n=Th(t),r=Eh(t),i=e.casas[n],a=i===1||i===-1,o=a&&r===e.passante,s=o?-i:e.casas[r],c={...ug(e),tomada:s};if(rg(e,n,0),rg(e,r,Dh(t)===0?i:Dh(t)*Math.sign(i)),o&&rg(e,r+8*Math.sign(i),0),lg(i,n,r)){let[t,n]=cg(r);rg(e,n,e.casas[t]),rg(e,t,0)}let l=(sg.get(n)??0)|(sg.get(r)??0);return(e.roque&l)!==0&&(tg(e,Rh+e.roque),e.roque&=~l,tg(e,Rh+e.roque)),e.parados=a||s!==0?0:e.parados+1,a&&Math.abs(r-n)===16&&og(e,(n+r)/2),c}function pg(e,t,n){let r=Th(t),i=Eh(t),a=-e.vez,o=Dh(t)===0?e.casas[i]:+a,s=Math.abs(o)===1&&i===n.passante;if(rg(e,r,o),rg(e,i,s?0:n.tomada),s&&rg(e,i+8*a,n.tomada),lg(o,r,i)){let[t,n]=cg(i);rg(e,t,e.casas[n]),rg(e,n,0)}dg(e,n)}function mg(e,t,n,r){for(let i of t)for(let t of i){let i=e[t];if(i!==0){if(i===n||i===r)return!0;break}}return!1}function hg(e,t,n){let{casas:r}=e;for(let e of Ph[t])if(r[e]===n*2)return!0;for(let e of Fh[t])if(r[e]===n*6)return!0;for(let e of Ih[+(n===1)][t])if(r[e]===+n)return!0;return mg(r,jh[t],n*4,n*5)||mg(r,Mh[t],n*3,n*5)}var gg=(e,t)=>e.reis[t===1?0:1],_g=(e,t=e.vez)=>hg(e,gg(e,t),-t);function vg(e,t=!1){let{casas:n,vez:r}=e,i=[],a=(e,n)=>{if(Oh(n)!==(r===1?0:7))i.push(wh(e,n));else if(t)i.push(wh(e,n,5));else for(let t of[5,2,4,3])i.push(wh(e,n,t))};for(let o=0;o<64;o+=1){let s=n[o]*r;if(!(s<=0)){if(s===1){let s=o-8*r;if(n[s]===0){let e=Oh(s)===(r===1?0:7);(!t||e)&&a(o,s);let c=s-8*r,l=Oh(o)===(r===1?6:1);!t&&l&&n[c]===0&&i.push(wh(o,c))}for(let t of Ih[r===1?0:1][o])(n[t]*r<0||t===e.passante)&&a(o,t)}else if(s===2||s===6)for(let e of(s===2?Ph:Fh)[o]){let a=n[e]*r;(a<0||a===0&&!t)&&i.push(wh(o,e))}else{let e=s===4?jh:s===3?Mh:Nh;for(let a of e[o])for(let e of a){let a=n[e]*r;if((a<0||a===0&&!t)&&i.push(wh(o,e)),a!==0)break}}}}let o=r===1?e.roque&3:e.roque>>2;if(!t&&o!==0&&!_g(e)){let t=gg(e,r),a=(...e)=>e.every(e=>n[e]===0),s=-r;o&1&&a(t+1,t+2)&&!hg(e,t+1,s)&&i.push(wh(t,t+2)),o&2&&a(t-1,t-2,t-3)&&!hg(e,t-1,s)&&i.push(wh(t,t-2))}return i}var yg=e=>vg(e).filter(t=>function(e,t){let n=fg(e,t),r=!_g(e,-e.vez);return pg(e,t,n),r}(e,t)),bg=(e,t)=>({modo:e,lado:t,lances:[]});function xg(e){let t=function(e){let[t=``,n=`w`,r=`-`,i=`-`,a=`0`]=e.split(` `),o={casas:new Int8Array(64),vez:1,roque:0,passante:-1,parados:Number(a),h1:0,h2:0,reis:[0,0]},s=0;for(let e of t.replaceAll(`/`,``)){let t=ig[e.toLowerCase()];t===void 0?s+=Number(e):(rg(o,s,e===e.toLowerCase()?-t:t),s+=1)}return n===`b`&&(o.vez=-1,tg(o,eg)),o.roque=[...`KQkq`].reduce((e,t,n)=>e+(r.includes(t)?1<<n:0),0),tg(o,Rh+o.roque),i!==`-`&&og(o,(8-Number(i[1]))*8+`abcdefgh`.indexOf(i[0])),o}(ag),n=[],r=[ng(t)];for(let i of e.lances){let{tomada:e}=fg(t,i);e!==0&&n.push(e),r.push(ng(t))}let i=_g(t),a=yg(t),o=r.at(-1),s=a.length===0?i?t.vez===1?`pretas`:`brancas`:`afogado`:function(e){let t=[];if(e.casas.forEach((e,n)=>{e!==0&&Math.abs(e)!==6&&t.push([Math.abs(e),n])}),t.length<2)return t.every(([e])=>e===2||e===3);let n=e=>(Oh(e)+kh(e))%2;return t.every(([e,r])=>e===3&&n(r)===n(t[0][1]))}(t)?`sem-forca`:r.filter(e=>e===o).length>=3?`repetida`:t.parados>=100?`parada`:`jogando`;return{tabuleiro:t,estado:s,xeque:i,podem:s===`jogando`?a:[],tomadas:n,chaves:r}}var Sg=e=>e.modo!==`dupla`&&(e.lances.length%2==0?1:-1)!==e.lado;function Cg(e){let t=e.modo===`dupla`||Sg(e)?1:2;return e.lances.length>=t?t:0}var wg=e=>{e.lances.length-=Cg(e)},Tg=w`<path d="M22 92 Q20 80 31 77 H69 Q80 80 78 92 Z"></path>`,Eg={1:w`<path d="M35 78 Q42 64 41 54 H59 Q58 64 65 78 Z"></path><circle cx="50" cy="38" r="20"></circle>`,2:w`<path d="M33 78 Q34 62 46 54 Q36 56 30 61 Q20 65 15 56 Q12 49 20 42 Q28 32 33 23 L31 8 L45 16
    Q72 14 76 44 Q78 62 68 78 Z"></path>`,3:w`<path d="M34 78 Q42 70 41 62 H59 Q58 70 66 78 Z"></path>
    <path d="M50 14 Q76 36 71 54 Q68 64 50 64 Q32 64 29 54 Q24 36 50 14 Z"></path><circle cx="50" cy="11" r="6.5"></circle>`,4:w`<path d="M30 78 L34 36 H66 L70 78 Z"></path>
    <path d="M24 12 H37 V21 H43.5 V12 H56.5 V21 H63 V12 H76 V34 Q76 40 70 40 H30 Q24 40 24 34 Z"></path>`,5:w`<path d="M33 78 L14 30 L32 44 L35 20 L50 40 L65 20 L68 44 L86 30 L67 78 Z"></path>
    <circle cx="14" cy="27" r="6"></circle><circle cx="35" cy="17" r="6"></circle><circle cx="65" cy="17" r="6"></circle>
    <circle cx="86" cy="27" r="6"></circle>`,6:w`<path d="M46 20 V15 H40 V8 H46 V2 H54 V8 H60 V15 H54 V20 Z"></path>
    <path d="M33 78 Q14 58 18 42 Q23 27 40 32 Q46 34 50 40 Q54 34 60 32 Q77 27 82 42 Q86 58 67 78 Z"></path>
    <circle cx="50" cy="26" r="8"></circle>`},Dg={1:w`<path d="M37 31 Q40 24 47 23" fill="none" stroke-width="5"></path>`,2:w`<path d="M49 20 Q68 24 69 46 Q70 60 63 72" fill="none" stroke-width="6"></path>`,3:w`<path d="M57 24 L50 34" fill="none" stroke-width="5"></path>`,4:w`<path d="M31 33 H69" fill="none" stroke-width="4"></path>`,5:w`<path d="M34 70 H66" fill="none" stroke-width="5"></path>`,6:w`<path d="M35 70 H65" fill="none" stroke-width="5"></path>`},Og={1:[50,40,8],2:[42,34,0],3:[50,48,8.5],4:[50,54,8],5:[50,57,9],6:[50,54,10]},kg={brancas:{corpo:`#fff8e4`,traco:`#8a5212`,enfeite:`#ffc53d`,olho:`#2c1a08`},pretas:{corpo:`#5b45b8`,traco:`#1e1247`,enfeite:`#a893ff`,olho:`#150b36`}};function Ag(e){let t=Math.abs(e),n=e>0?kg.brancas:kg.pretas,[r,i,a]=Og[t]??[50,50,8];return w`<g fill=${n.corpo} stroke=${n.traco} stroke-width="5" stroke-linejoin="round">${Eg[t]}${Tg}</g>
    <g stroke=${n.enfeite} stroke-linecap="round">${Dg[t]}</g>
    <path d="M31 86 H69" stroke=${n.enfeite} stroke-width="4.5" stroke-linecap="round"></path>
    ${(a===0?[r]:[r-a,r+a]).map(e=>w`<circle cx=${e} cy=${i} r="6" fill="#fff"></circle>
        <circle cx=${e} cy=${i+.6} r="4.4" fill=${n.olho}></circle>
        <circle cx=${e+1.5} cy=${i-1.3} r="1.6" fill="#fff"></circle>`)}`}var jg=`#231a33`,P=(e,t,n,r,i=0)=>w`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,Mg=(e,t,n,r,i)=>w`<text x=${e} y=${t+n*.36} font-size=${n} font-weight="800" fill=${r}
    text-anchor="middle">${i}</text>`,F=(e,t,n,r,i,a)=>w`<rect x=${e} y=${t} width=${n} height=${n} rx=${n*.22} fill=${r}></rect>
    ${Mg(e+n/2,t+n/2,n*.7,i,a)}`,Ng=w`<path d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17 Z"
  stroke-width="10" stroke-linejoin="round"></path>`,Pg=(e,t,n,r=0)=>w`<g fill="#ffd83d" stroke="#ffd83d">${P(e,t,n,Ng,r)}</g>`,Fg=w`${[0,60,120,180,240,300].map(e=>w`<circle cy="-24" r="17" fill="#ff5d8f" transform=${`rotate(${e})`}></circle>`)}<circle r="15" fill="#ffd83d"></circle>`,Ig=w`<rect x="-6" y="-34" width="12" height="46" fill="#ff9f1c"></rect>
    <rect x="-6" y="-34" width="4" height="46" fill="#ffc15e"></rect>
    <path d="M-6 12 H6 L0 27 Z" fill="#ffe3bd"></path>
    <path d="M-2.4 21 H2.4 L0 27 Z" fill=${jg}></path>
    <rect x="-6" y="-40" width="12" height="7" fill="#d7dde8"></rect>
    <path d="M-6 -40 V-43 Q0 -51 6 -43 V-40 Z" fill="#ff6f8e"></path>`,Lg=w`<g transform="translate(-6 0) rotate(-9 58 50)">
    <rect x="19" y="14" width="78" height="78" rx="14" fill="#16408f"></rect>
    <rect x="19" y="10" width="78" height="78" rx="14" fill="#fff"></rect>
    ${F(25,16,20,`#ffd83d`,`#4a3300`,`5`)}${F(48,16,20,`#e6eefc`,`#2b66d9`,`3`)}
    ${F(71,16,20,`#e6eefc`,`#2b66d9`,`8`)}${F(25,39,20,`#e6eefc`,`#2b66d9`,`1`)}
    ${F(48,39,20,`#ff6f61`,`#fff`,`9`)}${F(71,39,20,`#e6eefc`,`#2b66d9`,`6`)}
    ${F(25,62,20,`#e6eefc`,`#2b66d9`,`7`)}${F(48,62,20,`#e6eefc`,`#2b66d9`,`2`)}
    ${F(71,62,20,`#57cc7a`,`#0c3b1a`,`4`)}
  </g>
  ${P(94,62,1,Ig,26)}`,Rg=w`<path d="M70 26 Q80 6 94 15" stroke="#8a5a2c" stroke-width="5" fill="none"
    stroke-linecap="round"></path>
  <g fill="#ff4d3d" stroke="#ff4d3d">${P(97,16,.22,Ng,12)}</g>
  <g fill="#fff3b0" stroke="#fff3b0">${P(97,16,.1,Ng,12)}</g>
  <rect x="55" y="22" width="22" height="14" rx="4" fill="#4b4560" transform="rotate(14 66 29)"></rect>
  <circle cx="61" cy="61" r="33" fill="#322c47"></circle>
  <path d="M35 52 A28 28 0 0 1 55 35" stroke="#7d75a0" stroke-width="6" fill="none" stroke-linecap="round"></path>
  <circle cx="51" cy="60" r="7.5" fill="#fff"></circle><circle cx="72" cy="60" r="7.5" fill="#fff"></circle>
  ${Da(62,61,10.5,4)}
  <path d="M55 74 Q62 81 69 74" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"></path>
  <path d="M19 88 V40" stroke="#fff" stroke-width="5" stroke-linecap="round"></path>
  <path d="M21 38 Q32 32 43 40 V58 Q32 51 21 57 Z" fill="#e02f3a"></path>`,zg=(e,t,n,r,i=0)=>P(t,n,r/50,zc[e]?.forma??w``,i),e_=w`${zg(5,24,70,15,10)}${zg(4,93,63,22,12)}${zg(9,57,55,33,-10)}
  ${zg(2,94,27,12,20)}${zg(1,25,41,9)}${zg(0,76,84,8)}`,t_=w`<g transform="rotate(-7 60 50)">
    ${F(6,16,25,`#fff`,`#3d2c00`,`S`)}${F(34,16,25,`#fff`,`#3d2c00`,`O`)}
    ${F(62,16,25,`#fff`,`#3d2c00`,`L`)}${F(90,16,25,`#fff`,`#b98b00`,`A`)}
    ${F(6,44,25,`#fff`,`#b98b00`,`R`)}${F(34,44,25,`#fff`,`#b98b00`,`E`)}
    ${F(90,44,25,`#fff`,`#b98b00`,`U`)}
    <rect x="4" y="14" width="85" height="29" rx="14" fill="#ff5d8f" opacity="0.42"></rect>
  </g>
  <path d="M86 77 L101 92" stroke="#7a3e12" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="72" cy="61" r="22" fill="#d9f5ff"></circle>
  ${Mg(72,61,30,`#e02f3a`,`Ç`)}
  <circle cx="72" cy="61" r="22" fill="none" stroke="#2b66d9" stroke-width="6.5"></circle>
  <path d="M58 55 A15 15 0 0 1 66 46.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"></path>`,n_=(e,t,n,r)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d="M-13 -33 V20 A13 13 0 0 0 13 20 V-33 Z" fill="#fff" opacity="0.35"></path>
    ${r.map((e,t)=>t===0?w`<path d="M-13 15 V20 A13 13 0 0 0 13 20 V15 Z" fill=${e}></path>`:w`<rect x="-13" y=${15-13*t} width="26" height="13.5" fill=${e}></rect>`)}
    <path d="M-7 -22 V17" stroke="#fff" stroke-width="4.5" opacity="0.55" stroke-linecap="round"></path>
    <path d="M-17 -33 H17 M-13 -33 V20 A13 13 0 0 0 13 20 V-33" stroke="#fff" stroke-width="4" fill="none"
      stroke-linecap="round"></path>
  </g>`,r_=w`${n_(26,54,-7,[`#ff5d6c`,`#ffd02e`,`#3fc1f0`])}
  ${n_(60,50,0,[`#57cc7a`,`#57cc7a`,`#57cc7a`,`#57cc7a`])}
  ${n_(95,54,8,[`#3fc1f0`,`#ff9f1c`])}
  <path d="M95 6 q8 11 0 15 q-8 -4 0 -15 Z" fill="#ff9f1c" transform="rotate(8 95 14)"></path>
  <circle cx="43" cy="10" r="4" fill="#ff5d6c"></circle><circle cx="77" cy="9" r="3" fill="#ffd02e"></circle>`,i_=w`${P(20,78,.7,os)}${P(95,25,.75,as(!0),6)}
  ${P(87,64,1.45,as(!1))}${P(45,58,1.75,ss,6)}
  <path d="M8 44 H20 M4 56 H15" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"></path>`,a_=(e,t,n,r,i=0)=>P(t,n,r,ps[e]?.forma??w``,i),o_=w`<path d="M19 20 V92 M101 20 V92" stroke="#8a4a14" stroke-width="5"></path>
  ${a_(4,34,56,.4,-8)}${a_(5,86,57,.4,8)}${a_(0,60,54,.5)}
  <rect x="10" y="71" width="100" height="24" rx="6" fill="#8a4a14"></rect>
  <rect x="10" y="69" width="100" height="22" rx="6" fill="#f0a040"></rect>
  <path d="M10 80 H110" stroke="#c97421" stroke-width="3"></path>
  ${[0,1,2,3,4,5].map(e=>w`<path d=${`M${10+e*16.7} 8 h16.7 v18 a8.35 8 0 0 1 -16.7 0 Z`}
      fill=${e%2==0?`#ffd83d`:`#fff`}></path>`)}
  <rect x="8" y="5" width="104" height="7" rx="3.5" fill="#37b35a"></rect>`,s_=(e,t,n,r)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-19" y="-18" width="38" height="50" rx="8" fill="#e0a13a"></rect>
    <rect x="-19" y="-25" width="38" height="50" rx="8" fill="#fffaf0"></rect>${r}
  </g>`,c_=w`<path d="M-12 12 C-16 -10 2 -17 13 -15 C15 2 6 15 -12 12 Z" fill="#37b35a"></path>
  <path d="M-12 12 L5 -7" stroke="#1c7a39" stroke-width="3" stroke-linecap="round"></path>`,l_=w`<g stroke="#ff9f1c" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(e=>w`<path d="M0 -12 V-15.5" transform=${`rotate(${e})`}></path>`)}</g>
  <circle r="8.5" fill="#ffc21c"></circle>`,u_=w`${s_(28,56,-10,c_)}${s_(92,56,10,l_)}
  ${s_(60,44,0,P(0,0,.38,Fg))}`,d_=w`${P(90,62,.95,ka,7)}${P(40,58,1.12,Oa,-5)}
  ${P(93,19,.62,ja,16)}`,f_=(e,t,n,r,i=`#fff`)=>w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <rect x="-22" y="-28" width="44" height="62" rx="7" fill="#000" opacity="0.18"></rect>
    <rect x="-22" y="-31" width="44" height="62" rx="7" fill=${i}></rect>${r}
  </g>`,p_=(e,t,n)=>w`${Mg(-13,-20,14,t,n)}<g fill=${t}>${P(-13,-5,.28,of[e]?.forma??w``)}</g>`,m_=w`${f_(34,56,-20,p_(3,jg,`J`))}
  ${f_(54,49,-5,p_(0,`#e02f3a`,`Q`))}
  ${f_(80,53,13,w`${Mg(-12,-20,15,jg,`A`)}
      <g fill=${jg}>${P(-15,-15,.34,of[1].forma)}</g>`)}`,h_=(e,t,n,r,i,a)=>w`<g transform=${`translate(${e} ${t}) scale(${n})`}>
    <circle cy="6" r="25" fill=${i}></circle><circle r="25" fill=${r}></circle>
    <circle r="18" fill="none" stroke=${i} stroke-width="3.5"></circle>${a}
  </g>`,g_=w`<path d="M-12 8 L-14 -7 L-6 -1 L0 -11 L6 -1 L14 -7 L12 8 Z" fill="#ffb81c" stroke="#ffb81c"
  stroke-width="2.5" stroke-linejoin="round"></path>`,__=w`<g transform="rotate(-10 60 54)">
    <rect x="14" y="16" width="92" height="76" rx="10" fill="#8a3413"></rect>
    <rect x="14" y="12" width="92" height="76" rx="10" fill="#ffe9c9"></rect>
    <path d="M14 50 V22 A10 10 0 0 1 24 12 H60 V50 Z M60 50 H106 V78 A10 10 0 0 1 96 88 H60 Z" fill="#c9571f"></path>
  </g>
  ${h_(38,36,.8,`#3b3350`,`#1d172c`,w``)}${h_(79,60,1.05,`#fffaf0`,`#d9bf8f`,g_)}`,v_=w`${f_(30,54,-14,w`<rect x="-17" y="-26" width="34" height="52" rx="4" fill="none" stroke="#ffd83d" stroke-width="2.5"></rect>
    <g fill="#ffd83d" stroke="#ffd83d">${P(0,0,.24,Ng)}</g>`,`#7447d6`)}${f_(90,54,14,P(0,0,.42,Fg))}${f_(60,47,0,P(0,0,.42,Fg))}
  ${Pg(60,8,.1)}${Pg(106,12,.08,20)}${Pg(14,14,.08,-14)}`,y_=`M22 84 H62 Q80 84 80 68 Q80 54 62 54 H46 Q28 54 28 38 Q28 24 46 24 H66`,b_=w`<g fill="none" stroke-linecap="round">
    <path d=${y_} stroke="#14663a" stroke-width="19" transform="translate(0 3)"></path>
    <path d=${y_} stroke="#22a355" stroke-width="18"></path>
    <path d=${y_} stroke="#8fe08a" stroke-width="5" stroke-dasharray="0.1 12"></path>
  </g>
  <path d="M86 27 H95 M95 27 L100 23 M95 27 L100 31" stroke="#e02f3a" stroke-width="3" stroke-linecap="round"></path>
  <ellipse cx="72" cy="24" rx="17" ry="14" fill="#22a355"></ellipse>
  <circle cx="72" cy="18" r="6" fill="#fff"></circle><circle cx="81" cy="21" r="5" fill="#fff"></circle>
  <circle cx="73.5" cy="18.5" r="3" fill=${jg}></circle><circle cx="82.5" cy="21.5" r="2.6" fill=${jg}></circle>
  <path d="M75 32 Q81 33 84 29" stroke="#14663a" stroke-width="2.2" fill="none" stroke-linecap="round"></path>
  <path d="M103 60 C112 55 118 62 115 71 C112 80 107 81 103 79 C99 81 94 80 91 71 C88 62 94 55 103 60 Z" fill="#e02f3a"></path>
  <path d="M103 60 Q103 54 106 51" stroke="#7a3e12" stroke-width="3" fill="none" stroke-linecap="round"></path>
  <path d="M106 54 q8 -7 12 -1 q-6 6 -12 1 Z" fill="#2c9a4b"></path>
  <ellipse cx="97" cy="66" rx="2.5" ry="4" fill="#fff" opacity="0.6" transform="rotate(20 97 66)"></ellipse>`,x_=w`<circle cx="103" cy="17" r="10" fill="#ffd83d"></circle>
  <path d="M10 26 a7 7 0 0 1 7 -7 a10 10 0 0 1 18 2 a6 6 0 0 1 1 11 H15 a6 6 0 0 1 -5 -6 Z" fill="#fff"></path>
  ${P(60,45,1.02,bh)}${P(60,80,1.05,Sh)}`,S_=w`${[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`].map((e,t)=>[0,1,2,3,4].map(n=>t===3&&n>1&&n<4||t===2&&n===3?``:w`<rect x=${10+n*20.4} y=${9+t*11} width="18.4" height="9" rx="2.8" fill=${e}></rect>
          <rect x=${13+n*20.4} y=${10.8+t*11} width="8" height="2" rx="1" fill="#fff" opacity="0.5"></rect>`))}
  <path d="M46 78 L72 48" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9" opacity="0.5"></path>
  <circle cx="75" cy="43" r="8.5" fill="#fff"></circle><circle cx="72" cy="40" r="2.6" fill="#c9d2ff"></circle>
  <rect x="24" y="85" width="44" height="10" rx="5" fill="#3fc1f0"></rect>
  <rect x="29" y="87" width="18" height="2.6" rx="1.3" fill="#fff" opacity="0.7"></rect>`,C_=w`${P(97,26,.34,jc,20)}
  ${Pg(18,22,.13,-14)}${Pg(108,60,.09,12)}
  ${P(54,37,.66,Ac(0,!0))}
  <path d="M14 74 L50 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M14 72 L50 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="14" cy="72" r="2.6" fill="#fff"></circle>
  <path d="M106 80 L72 90" stroke="#7d0f53" stroke-width="13" stroke-linecap="round"></path>
  <path d="M106 78 L72 88" stroke="#ff3d4f" stroke-width="11" stroke-linecap="round"></path>
  <circle cx="106" cy="78" r="2.6" fill="#fff"></circle>
  <circle cx="88" cy="66" r="9" fill="#d5dcea"></circle><circle cx="85" cy="63" r="3" fill="#fff"></circle>`,w_=(e,t,n)=>P(t,n,.26,jl[e]??w``),T_=w`<rect x="8" y="8" width="84" height="84" rx="8" fill="#7a3115"></rect>
  <rect x="64" y="12" width="25" height="51" rx="4" fill="#ffe9d6"></rect>
  ${w_(0,24,24)}${w_(1,50,24)}${w_(3,24,50)}${w_(4,50,50)}
  ${w_(2,24,76)}${w_(0,50,76)}${w_(1,76,76)}
  <g transform="translate(97 37) rotate(14)">
    <rect x="-14" y="-24" width="30" height="55" rx="6" fill="#000" opacity="0.22"></rect>
    ${P(0,-13.5,.28,jl[5]??w``)}${P(0,13.5,.28,jl[5]??w``)}
  </g>`,E_=w`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.75">
    <path d="M6 58 q5 -5 10 0 t10 0"></path><path d="M84 88 q5 -5 10 0 t10 0"></path>
    <path d="M52 12 q5 -5 10 0 t10 0"></path>
  </g>
  ${P(31,24,.72,wa(1,2),-14)}${P(98,34,.62,wa(3,3),-78)}
  ${P(22,84,.95,Ta)}${P(58,60,1.18,Ca,-14)}`,D_=(e,t,n,r,i)=>w`<g transform=${`translate(${e} ${t}) rotate(${n}) scale(0.78)`}>
    <rect x="-46" y="-24" width="102" height="48" rx="9" fill="#1b2a86" opacity="0.55"></rect>${fs([r,i])}
  </g>`,O_=w`${D_(28,54,78,5,3)}${D_(92,54,102,4,2)}${D_(60,48,90,6,6)}`,k_=(e,t,n,r=.21)=>P(t,n,r,Na[e]??w``),A_=w`${k_(0,18,14)}${k_(1,39,14)}${k_(1,81,14)}${k_(3,102,14)}
  ${k_(2,28.5,32)}${k_(4,91.5,32)}${k_(0,13,48,.12)}${k_(3,107,52,.12)}
  <path d="M60 31 V8" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 8"></path>
  ${P(60,68,.72,Pa)}${k_(1,60,42,.2)}`,j_=w`<g transform="rotate(-5 60 50)">
    ${F(5,19,26,`#6470ad`,`#fff`,`P`)}${F(33,19,26,`#ffc62b`,`#3d2c00`,`A`)}
    ${F(61,19,26,`#1b8044`,`#fff`,`T`)}${F(89,19,26,`#1b8044`,`#fff`,`O`)}
    ${F(5,48,26,`#1b8044`,`#fff`,`G`)}${F(33,48,26,`#1b8044`,`#fff`,`A`)}
    ${F(61,48,26,`#1b8044`,`#fff`,`T`)}${F(89,48,26,`#1b8044`,`#fff`,`O`)}
  </g>
  ${Pg(100,14,.18,14)}${Pg(16,88,.12,-10)}`,M_=(e,t,n)=>w`<ellipse cx=${e} cy=${t} rx="16" ry="9.5" fill="#6b3410"></ellipse>
    ${n.map((n,r)=>{let[i,a]=[[-6,-1],[6,-2],[0,3],[-1,-5]][r%4];return P(e+i,t+a,1.05,xu(n))})}`,N_=w`${P(60,36,.86,yu)}
  <g transform="rotate(-4 60 76)">
    <rect x="4" y="56" width="112" height="42" rx="19" fill="#7a3f14"></rect>
    <rect x="4" y="52" width="112" height="42" rx="19" fill="#d98a42"></rect>
    ${M_(25,64,[0,1])}${M_(60,64,[2,3,4])}${M_(95,64,[5])}
    ${M_(25,83,[3,5,0,1])}${M_(60,83,[1])}${M_(95,83,[4,2,3])}
  </g>`,P_=w`<path d="M2 72 Q30 50 62 56 T118 60 V84 Q60 104 2 86 Z" fill="#2a8a47"></path>
  <path d="M2 66 Q30 44 62 50 T118 54 V78 Q60 98 2 80 Z" fill="#8be05f"></path>
  <path d="M30 62 Q56 56 82 60 M22 76 Q56 68 96 74" stroke="#74cb4a" stroke-width="4" fill="none" stroke-linecap="round"></path>
  <ellipse cx="82" cy="66" rx="13" ry="5.5" fill="#fff" opacity="0.7"></ellipse><ellipse cx="82" cy="66" rx="10.5" ry="4.2" fill="#1d1430"></ellipse>
  <path d="M82 66 V10" stroke="#fff" stroke-width="4" stroke-linecap="round"></path>
  <path d="M84 10 Q96 4 104 12 T118 14 L116 33 Q108 36 101 30 T84 32 Z" fill="#f5333f"></path>
  <path d="M41 74 L60 71" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0.1 7"></path>
  <ellipse cx="29" cy="84" rx="12" ry="4" fill="#1d5a30" opacity="0.5"></ellipse>
  <circle cx="28" cy="73" r="11.5" fill="#fff"></circle><g fill="#c5d0ea"><circle cx="31" cy="75" r="1.5"></circle><circle cx="26" cy="79" r="1.5"></circle>
  <circle cx="34" cy="70" r="1.5"></circle><circle cx="29" cy="69" r="1.5"></circle><circle cx="33" cy="80" r="1.5"></circle></g>
  ${P(14,48,2.1,ef)}`,F_=w`<circle cx="94" cy="24" r="14" fill="#fff3b0"></circle>
  <path d="M2 100 V52 H12 V40 L22 32 L32 40 V58 H46 V46 H60 V62 H78 V50 L88 42 L98 50 V60 H120 V100 H2 Z" fill="#7a3a8a" opacity="0.45"></path>
  <svg x="2" y="70" width="54" height="30" viewBox="0 90 54 30">${nh({numero:0,x:0,fim:50,y:93,coisas:[]})}</svg>
  <svg x="70" y="62" width="50" height="38" viewBox="-2 82 50 38">${nh({numero:1,x:0,fim:60,y:85,coisas:[]})}</svg>
  ${P(54,56,2.5,hh(0,!0),-12)}${P(92,47,1.7,oh,-14)}${P(18,50,1.4,oh,12)}`,I_=(e,t,n,r,i=``)=>P(e,t,n,w`${gf}<g transform=${i===``?`translate(0 5) scale(1.25)`:`translate(10 -6)`}>${hf(r)}</g>
      ${i===``?``:w`<circle r="10" fill="#fff"></circle>${Mg(0,0,16,jg,i)}`}`),L_=w`<g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.7">
    <path d="M8 16 q5 -5 10 0 t10 0"></path><path d="M50 95 q5 -5 10 0 t10 0"></path><path d="M44 50 q4 -4 8 0 t8 0"></path>
  </g>
  <g transform="translate(26 66)">${vf(2,66)}</g>
  <g transform="translate(92 26) rotate(90)">${vf(1,42)}</g>
  <g transform="translate(26 32) rotate(90)">${vf(1,36)}</g>
  ${I_(26,30,1.05,1)}${I_(92,28,1.05,0)}${I_(26,70,1.15,3,`3`)}${I_(92,70,1.15,2,`3`)}`,R_=w`<g transform="rotate(-5 60 52)">
    <rect x="17" y="10" width="86" height="86" rx="13" fill="#6b3a12"></rect>
    <rect x="17" y="6" width="86" height="86" rx="13" fill="#9a5a24"></rect>
    <rect x="21" y="10" width="78" height="78" rx="9" fill="#7fd055"></rect>
    <path d="M60 10 H90 A9 9 0 0 1 99 19 V49 H60 Z M21 49 H60 V88 H30 A9 9 0 0 1 21 79 Z" fill="#8fdc62"></path>
    <g data-molhada class="jd__casa">${P(40.5,68.5,.97,bl(3))}${P(40.5,29.5,.97,bl(4))}
      ${P(79.5,68.5,.97,bl(9))}${P(79.5,29.5,.97,bl(4))}</g>
    ${P(40.5,68.5,1,xl)}${P(40.5,29.5,1.12,Ol(1))}${P(79.5,29.5,1.12,Ol(4))}
  </g>
  ${P(104,84,.42,ja,-14)}`,z_=w`<g transform="rotate(-5 58 58)">
    <rect x="14" y="22" width="84" height="74" rx="11" fill="#1748a8"></rect>
    <rect x="14" y="18" width="84" height="74" rx="11" fill="#3f83f5"></rect>
    ${[31,56,81].flatMap((e,t)=>[32,55,78].map((n,r)=>{let i=t+r===2?Sf:r>2-t?Cf:null;return i===null?w`<circle cx=${e} cy=${n} r="10" fill="#cdf0ff"></circle>`:P(e,n,.64,i)}))}
  </g>
  ${P(101,21,.95,Sf,14)}`,e1=w`<g transform="translate(6 1) scale(0.9)">${P(58,86,1.25,So)}
  ${[{numero:1,meio:0,de:-23,ate:23},{numero:4,meio:1,de:-18,ate:19},{numero:3,meio:0,de:-14,ate:15}].map((e,t)=>P(58+e.meio,86-(t+1)*15.4,1.4,xo(e)))}
  <g transform="rotate(-6 66 27)">${P(66,29,1.05,w`${xo({numero:5,meio:0,de:-11,ate:11})}${To(22,1,30)}`)}</g></g>`,t1=w`<g transform="translate(60 63) scale(0.94)">
    <path d="M0 -24 L54 4 L0 32 L-54 4 Z" fill="#07452e" transform="translate(0 5)"></path>
    <path d="M0 -24 L54 4 L0 32 L-54 4 Z" fill="#f1fbdc"></path>
    ${[[0,-24],[-27,-10],[-13.5,-3],[13.5,-3],[27,-10],[-40.5,4],[0,4],[-13.5,11],[13.5,11]].map(([e,t],n)=>n%2==1||n===6?w`<path d="M${e} ${t} l13.5 7 l-13.5 7 l-13.5 -7 Z" fill="#8fe0b6"></path>`:``)}
  </g>
  ${P(62,1,.52,Ag(-6),6)}${P(4,24,.6,Ag(2),-6)}${P(46,36,.58,Ag(5),3)}`,n1=w`${P(60,40,1.05,_u(6),-10)}${P(24,72,2,hu(0),-8)}${P(97,71,2,hu(1),8)}
  ${P(21,24,1.3,hu(3),-10)}${P(101,22,1.3,hu(2),10)}`,r1=w`${f_(32,58,-24,p_(1,jg,`8`))}${f_(60,48,0,p_(0,`#e02f3a`,`8`))}
  ${f_(88,58,24,p_(3,jg,`8`))}${Pg(16,16,.14,-12)}${Pg(104,14,.18,14)}
  <g fill="#e02f3a">${P(47,46,.3,of[0].forma)}</g>`,i1=w`<g transform="rotate(-4 60 50)"><rect x="17" y="6" width="86" height="92" rx="14" fill="#07504d"></rect>
    <rect x="17" y="2" width="86" height="92" rx="14" fill="#fff"></rect>${P(-22.5,-18,18.6,Cp(`gato`))}</g>`,a1=(e,t,n,r,i,a)=>{let o=`M-20 -20 H20 V-8 C20 -3 24 -4 27 -6 C33 -9 36 -4 36 0 C36 4 33 9 27 6 C24 4 20 3 20 8 V20 H8 C3 20 4 16 6 13 C9 7 4 4 0 4 C-4 4 -9 7 -6 13 C-4 16 -3 20 -8 20 H-20 Z`;return w`<g transform=${`translate(${e} ${t}) rotate(${n})`}>
    <path d=${o} fill=${i} stroke=${i} stroke-width="3" stroke-linejoin="round" transform="translate(0 4)"></path>
    <path d=${o} fill=${r} stroke=${r} stroke-width="3" stroke-linejoin="round"></path>${a}</g>`},o1=w`${a1(36,36,-6,`#ffd83d`,`#b98500`,w``)}${a1(38,82,-96,`#57cc7a`,`#23803f`,w``)}
  ${a1(90,74,172,`#3fc1f0`,`#1577a3`,w``)}${a1(92,27,20,`#ff7fb4`,`#b8336e`,w``)}
  ${P(58,55,.8,Oa)}`,s1={sudoku:Lg,minas:Rg,frutas:e_,cacapalavras:t_,tintas:r_,caixas:i_,feira:o_,kobijong:u_,bicharada:d_,paciencia:m_,damas:__,memoria:v_,cobrinha:b_,toupeiras:x_,blocos:S_,fliperama:C_,ladrilhos:T_,barquinhos:E_,domino:O_,bolhas:A_,palpite:j_,mancala:N_,minigolfe:P_,telhado:F_,pontes:L_,jardim:R_,quatro:z_,enigmas:w`
  <path d="M60 6 a31 31 0 0 1 17 57 q-4 3 -4 9 h-26 q0 -6 -4 -9 a31 31 0 0 1 17 -57 Z" fill="#ffdc62"></path>
  <path d="M60 6 a31 31 0 0 1 17 57 q-4 3 -4 9 h-7 q0 -8 5 -13 a29 29 0 0 0 -11 -53 Z" fill="#ffc22e"></path>
  <path d="M48 77 h24 M50 84.5 h20" stroke="#e9dcf7" stroke-width="5.5" stroke-linecap="round"></path><path d="M54 91 h12" stroke="#e9dcf7" stroke-width="5" stroke-linecap="round"></path>
  <text x="60" y="52" text-anchor="middle" font-size="40" font-weight="900" fill="#4a1c78">?</text>
  <path d="M17 24 l9 5 M12 47 h10 M103 24 l-9 5 M108 47 h-10" stroke="#ffdc62" stroke-width="5" stroke-linecap="round"></path>`,quebracabeca:o1,tangram:i1,pife:r1,ludo:n1,xadrez:t1,bolo:e1},c1=e=>C`<svg class="capa" viewBox="0 0 120 100" aria-hidden="true">
    <circle cx="60" cy="48" r="46" fill="#fff" opacity="0.28"></circle>
    ${s1[e]}
  </svg>`,l1=C`<svg viewBox="-60 -60 120 120" aria-hidden="true">
  <g fill="#ffd83d" stroke="#ffd83d">${Ng}</g>
</svg>`,u1=(e,t)=>w`<circle cx=${e} cy=${t} r="5.2" fill="#b3201f"></circle>`,d1=C`<svg class="capa" viewBox="0 0 150 120" aria-hidden="true">
  ${Pg(24,26,.2,-14)}${Pg(74,14,.11,10)}
  ${P(113,30,.5,ja,18)}
  ${zg(9,34,78,26,-12)}
  ${P(117,88,.92,Oa,8)}
  ${w`<g transform="rotate(11 74 64)">
    <rect x="46" y="42" width="56" height="56" rx="13" fill="#5e0d0d" opacity="0.5"></rect>
    <rect x="46" y="36" width="56" height="56" rx="13" fill="#fff"></rect>
    ${u1(59,49)}${u1(89,49)}${u1(74,64)}${u1(59,79)}${u1(89,79)}
  </g>`}
  ${zg(4,59,106,12,10)}
</svg>`;function f1(e){return e instanceof DOMException&&e.name===`AbortError`}async function p1(e,t){if(typeof navigator.share==`function`)try{return await navigator.share(t===void 0?{text:e}:{title:t,text:e}),`compartilhado`}catch(e){if(f1(e))return`cancelado`}try{return await navigator.clipboard.writeText(e),`copiado`}catch{return`falhou`}}var m1=`https://jogos.luizcmarin.com.br/`;async function h1(e){let t=await p1(e,E.app.nome);t===`copiado`?pa(E.compartilhar.copiado):t===`falhou`&&pa(E.compartilhar.falhou,`warning`)}var g1=(e,t)=>void h1(`${E.compartilhar.jogo(t)} ${m1}#/${e}`),_1=({jogo:e,texto:t})=>void h1(`${E.compartilhar.resultado(t)} ${m1}#/${e}`),v1={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function y1(e,t,n,r){let[i,a]=v1[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var b1={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},x1=e=>b1[e.toLowerCase()]??null,S1=24;async function C1(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var w1=800,T1=1e3/60,E1={canvas:null,contexto:null,pedacos:[],chuvas:[],quadro:0,ultimo:0,acrescentar(e){return this.montar(),this.contexto?(this.chuvas.push(e),this.quadro||=(this.ultimo=performance.now(),requestAnimationFrame(e=>this.tique(e))),!0):!1},montar(){if(this.canvas)return;let e=document.createElement(`canvas`);e.setAttribute(`aria-hidden`,`true`),Object.assign(e.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`2147483647`,pointerEvents:`none`,display:`block`});let t=e.getContext(`2d`);t&&(document.body.append(e),this.canvas=e,this.contexto=t,this.medir(),window.addEventListener(`resize`,D1))},desmontar(){cancelAnimationFrame(this.quadro),this.quadro=0,window.removeEventListener(`resize`,D1),this.canvas?.remove(),this.canvas=null,this.contexto=null,this.pedacos=[],this.chuvas=[]},medir(){if(!this.canvas||!this.contexto)return;let e=Math.min(window.devicePixelRatio||1,2);this.canvas.width=document.documentElement.clientWidth*e,this.canvas.height=window.innerHeight*e,this.contexto.setTransform(e,0,0,e,0,0)},criar(e){let{opcoes:t,centro:n}=e,r=window.innerHeight/w1*t.velocidade,i={chuva:e,w:6+Math.random()*3.6,h:10+Math.random()*4.4,cor:t.cores[Math.floor(Math.random()*t.cores.length)]??`currentColor`,velocidade:r,angulo:Math.random()*Math.PI*2,giro:(Math.random()-.5)*.25,virada:Math.random()*Math.PI*2,ritmoDaVirada:.12+Math.random()*.15,balanco:Math.random()*Math.PI*2,alfa:1};if(n){let e=(Math.random()-.5)*1.4,t=(7+Math.random()*7)*r;return{...i,x:n[0],y:n[1],vx:Math.sin(e)*t,vy:-Math.cos(e)*t}}return{...i,x:Math.random()*window.innerWidth,y:-20-Math.random()*30,vx:(Math.random()-.5)*1.2,vy:(1.5+Math.random()*2.1)*r}},despejar(e,t){let{quantidade:n,duracao:r,decaimento:i}=e.opcoes,a=t-e.inicio;if(e.parou||a>=r)return;let o=a/r,s=Math.round(n*(1-Math.exp(-i*o))/(1-Math.exp(-i)));for(;e.saidos<s;)this.pedacos.push(this.criar(e)),e.saidos++},tique(e){let t=this.contexto;if(!t)return;let n=Math.min((e-this.ultimo)/T1,3);this.ultimo=e;let r=window.innerWidth,i=window.innerHeight;t.clearRect(0,0,r,i);for(let t of this.chuvas)this.despejar(t,e);for(let e=this.pedacos.length-1;e>=0;e--){let r=this.pedacos[e];if(r===void 0)continue;let a=i*(1-r.chuva.opcoes.desbotar);r.balanco+=.05*n,r.vy=Math.min(r.vy+(r.chuva.centro?.25:.025)*r.velocidade*n,4.2*r.velocidade),r.vx*=r.chuva.centro?.985:1,r.x+=(r.vx+Math.sin(r.balanco)*.7)*n,r.y+=r.vy*n,r.angulo+=r.giro*n,r.virada+=r.ritmoDaVirada*n,r.y>a&&(r.alfa=Math.max(0,1-(r.y-a)/(i-a))),r.alfa===0?this.pedacos.splice(e,1):(t.save(),t.globalAlpha=r.alfa,t.translate(r.x,r.y),t.rotate(r.angulo),t.scale(1,Math.cos(r.virada)),t.fillStyle=r.cor,t.fillRect(-r.w/2,-r.h/2,r.w,r.h),t.restore())}for(let t=this.chuvas.length-1;t>=0;t--){let n=this.chuvas[t];n===void 0||!n.parou&&e-n.inicio<n.opcoes.duracao||this.pedacos.some(e=>e.chuva===n)||(this.chuvas.splice(t,1),n.fim())}this.chuvas.length===0?this.desmontar():this.quadro=requestAnimationFrame(e=>this.tique(e))}};function D1(){E1.medir()}function O1(e={}){if(document.documentElement.classList.contains(`kk-a11y-movimento`)||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return{finished:Promise.resolve(),cancel:()=>{}};let t=()=>{},n=new Promise(e=>{t=e}),r=null;if(e.origem){let t=e.origem.getBoundingClientRect();r=[t.left+t.width/2,t.top+t.height/2]}let i={opcoes:{quantidade:e.quantidade??(r?120:220),duracao:e.duracao??(r?400:3500),decaimento:e.decaimento??3.5,desbotar:e.desbotar??.15,velocidade:e.velocidade??1,cores:e.cores&&e.cores.length>0?e.cores:function(){let e=document.createElement(`span`);e.style.display=`none`,(document.body??document.documentElement).append(e);try{return Array.from({length:8},(t,n)=>(e.style.color=`var(--kk-color-series-${n+1})`,getComputedStyle(e).color)).filter(e=>e!==``)}finally{e.remove()}}()},centro:r,inicio:performance.now(),saidos:0,parou:!1,fim:t};return E1.acrescentar(i)||t(),{finished:n,cancel(){i.parou=!0}}}var k1=600,A1=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`kk-a11y-movimento`);function I(){O1()}var j1=e=>{O1({origem:e,quantidade:14,duracao:120,velocidade:.6})};function M1(...e){for(let t of e)t!==null&&(j1(t),t.classList.add(`jg__acerto`),setTimeout(()=>t.classList.remove(`jg__acerto`),k1))}function N1(...e){for(let t of e){if(t===null)continue;let e=t.getBoundingClientRect(),n=t.cloneNode(!0);for(let e of n.getAttributeNames())/^(data|aria)-/.test(e)&&n.removeAttribute(e);n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,n.classList.add(`jg__fantasma`),Object.assign(n.style,{position:`fixed`,left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`,margin:`0`}),document.body.append(n),setTimeout(()=>n.remove(),k1)}}var P1=class extends Tr{constructor(e){if(super(e),this.it=T,e.type!==Cr.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===T||e==null)return this._t=void 0,this.it=e;if(e===ar)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};P1.directiveName=`unsafeHTML`,P1.resultType=1;var F1=wr(P1),I1=Object.assign({"../../../packages/kit/icones/outline/arrow-back-up.svg":`<!--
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
`,"../../../packages/kit/icones/outline/arrow-bar-to-down.svg":`<!--
tags: [drag, move, arrow, bar, down, direction, pointer, bottom, decrease, navigation]
category: Arrows
version: "1.15"
unicode: "ec88"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 20l16 0" />
  <path d="M12 14l0 -10" />
  <path d="M12 14l4 -4" />
  <path d="M12 14l-4 -4" />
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
`,"../../../packages/kit/icones/outline/border-outer.svg":`<!--
tags: [table, side, line, border, outer, creative, artistic, visual, aesthetic, style]
category: Design
version: "1.0"
unicode: "ea41"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12" />
  <path d="M12 8l0 .01" />
  <path d="M8 12l0 .01" />
  <path d="M12 12l0 .01" />
  <path d="M16 12l0 .01" />
  <path d="M12 16l0 .01" />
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
`,"../../../packages/kit/icones/outline/eye.svg":`<!--
tags: [view, watch, eye, control, operation, function, interface, management, visibility, accessibility, a11y, vision]
category: System
version: "1.0"
unicode: "ea9a"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
  <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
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
`,"../../../packages/kit/icones/outline/flip-horizontal.svg":`<!--
tags: [mirror, rotate, flip, horizontal, creative, artistic, visual, aesthetic, style]
category: Design
version: "1.0"
unicode: "eaa7"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3l0 18" />
  <path d="M16 7l0 10l5 0l-5 -10" />
  <path d="M8 7l0 10l-5 0l5 -10" />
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
`,"../../../packages/kit/icones/outline/photo-plus.svg":`<!--
tags: [gallery, add, new, photo, plus, content, entertainment, more, increase, positive]
category: Media
version: "1.89"
unicode: "f363"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 8h.01" />
  <path d="M12.5 21h-6.5a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v6.5" />
  <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l4 4" />
  <path d="M14 14l1 -1c.67 -.644 1.45 -.824 2.182 -.54" />
  <path d="M16 19h6" />
  <path d="M19 16v6" />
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
`,"../../../packages/kit/icones/outline/trophy.svg":`<!--
category: Sport
tags: [success, win, prize, winner, trophy]
version: "1.0"
unicode: "eb45"
-->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 21l8 0" />
  <path d="M12 17l0 4" />
  <path d="M7 4l10 0" />
  <path d="M17 4v8a5 5 0 0 1 -10 0v-8" />
  <path d="M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
</svg>
`}),L1={anotar:`pencil`,apagar:`eraser`,apagarLetra:`backspace`,atalho:`device-mobile`,bandeira:`flag`,bater:`trophy`,beiradas:`border-outer`,desfazer:`arrow-back-up`,dica:`bulb`,enviar:`send`,foto:`photo-plus`,embaralhar:`arrows-shuffle`,instalar:`download`,largar:`arrow-bar-to-down`,palpite:`send`,passar:`player-skip-forward`,pausar:`player-pause`,compartilhar:`share`,continuar:`player-play`,recomecar:`refresh`,sacudir:`arrows-horizontal`,subir:`stack-push`,trocar:`switch-horizontal`,ver:`eye`,virar:`flip-horizontal`,voltar:`chevron-left`};function R1(e){let t=L1[e],n=Object.entries(I1).find(([e])=>e.endsWith(`/${t}.svg`))?.[1];return n===void 0?T:C`<span class="jg__icone" aria-hidden="true">${F1(n)}</span>`}var z1=(e,t)=>C`<a class="jg__voltar" href=${e}>${R1(`voltar`)}${t}</a>`;function L(e,t,n=T,r=T){return C`<header class="jg__topo">
    ${z1(e,t)}
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function R(e){return C`<main class=${`jg jg--abertura ${e.classe}`} data-jogo=${e.jogo}>
    <header class="jg__capa">
      ${z1(`#/home`,`Jogos`)}
      <button
        type="button"
        class="jg__voltar jg__partilhar"
        data-acao="compartilhar"
        @click=${()=>g1(e.jogo,e.nome)}
      >
        ${R1(`compartilhar`)}${E.compartilhar.rotulo}
      </button>
      ${c1(e.jogo)}
      <h1>${e.nome}</h1>
    </header>
    <p class="jg__regra jg__largura">${e.regra}</p>
    ${e.continuar?C`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${R1(`continuar`)}${e.continuar.texto}</a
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
  </main>`}var e0=(e,t,n,r)=>C`<label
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
    ${R1(r.icone??e)}${t}
  </button>`}function B(e,t,n,r,i=null,a=T){return C`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
    ${i===null?T:z(`compartilhar`,E.compartilhar.rotulo,()=>_1(i))}
    ${a}
  </section>`}var t0=`jogos_barquinhos_partida`,n0=`jogos_barquinhos_tempos`,r0=()=>O(t0),i0=e=>k(t0,e),a0=4,o0={facil:{barcos:8,minimo:5,maximo:8},medio:{barcos:10,minimo:10,maximo:14},dificil:{barcos:13,minimo:16,maximo:40}},s0=e=>e.onde[0]===a0,c0=(e,t)=>e.deitado?e.trilho*6+t:t*6+e.trilho;function l0(e,t,n){n.fill(0);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<i.tamanho;e+=1)n[c0(i,t[r]+e)]=1}}function u0(e,t){let n=new Uint8Array(36);return l0(e.barcos,e.onde,n),function(e,t,n){let r=t,i=t;for(;r>0&&n[c0(e,r-1)]===0;)--r;for(;i+e.tamanho<6&&n[c0(e,i+e.tamanho)]===0;)i+=1;return[r,i]}(e.barcos[t],e.onde[t],n)}var d0=e=>{let t=0;for(let n=0;n<e.length;n+=1)t=t*5+e[n];return t};function f0(e,t){let n=e;for(let e=t.length-1;e>=0;--e)t[e]=n%5,n=Math.floor(n/5)}function p0(e,t=1/0){let n=function(e){let t=new Uint8Array(e.length),n=new Uint8Array(36),r=e.map((t,n)=>5**(e.length-1-n)),i=e.map(e=>e.deitado?1:6),a=e.map(e=>c0(e,0));return(o,s)=>{f0(o,t),l0(e,t,n);for(let c=0;c<e.length;c+=1){let l=i[c],u=r[c],d=t[c],{tamanho:f}=e[c],p=a[c]+d*l;for(let e=1;e<=d&&n[p-e*l]===0;e+=1)s(o-e*u);let m=p+(f-1)*l;for(let e=1;d+f+e<=6&&n[m+e*l]===0;e+=1)s(o+e*u)}}}(e.barcos),r=d0(e.onde),i=new Set([r]),a=[r],o=e=>{i.has(e)||(i.add(e),a.push(e))};for(let e=0;e<a.length;e+=1){if(a.length>t)return null;n(a[e],o)}let s=5**(e.barcos.length-1),c=a.filter(e=>Math.floor(e/s)===a0),l=new Map(c.map(e=>[e,0])),u=0,d=e=>{l.has(e)||(l.set(e,u),c.push(e))};for(let e=0;e<c.length;e+=1){let t=c[e];u=l.get(t)+1,n(t,d)}return l}function m0(e,t){let n=[{deitado:!0,tamanho:2,trilho:2}],r=[M(2,t)],i=new Uint8Array(36);for(let a=0;a<200&&n.length<e;a+=1){l0(n,r,i);let e=t()<.45,a=t()<.35?3:2,o=M(6,t);if(e&&o===2)continue;let s={deitado:e,tamanho:a,trilho:o},c=M(6-a+1,t);Array.from({length:a},(e,t)=>c0(s,c+t)).every(e=>i[e]===0)&&(n.push(s),r.push(c))}return n.length===e?{barcos:n,onde:r}:null}var h0=12e3;function g0(e,[t,n]){if(s0(e)||e.barcos[t]===void 0||e.onde[t]===n)return!1;let[r,i]=u0(e,t);return n<r||n>i?!1:(e.onde[t]=n,e.feitas.push([t,n]),!0)}function _0(e){e.onde=[...e.inicio],e.feitas=[]}function v0(e){let t=e.feitas.slice(0,-1);_0(e);for(let n of t)g0(e,n)}var y0={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},b0=40,x0=6*b0,S0=x0+28,C0=.15,w0=null,T0=null,E0=null,D0=``,O0=!1;function k0(){E0=T0=w0=null,D0=``,O0=!1}var A0=()=>document.querySelector(`.bq__barco[data-barco="0"]`);function j0(e,t){for(let e of A0()?.getAnimations()??[])e.cancel();i0(function(e,t){let{barcos:n,minimo:r,maximo:i}=o0[e];for(;;){let a=m0(n,t),o=a===null?null:p0(a,h0);if(a===null||o===null)continue;let s=0;for(let e of o.values())e<=i&&(s=Math.max(s,e));if(s<r)continue;let c=[...o].flatMap(([e,t])=>t===s?[e]:[]),l=new Uint8Array(n);f0(c[M(c.length,t)],l);let u=[...l];return{nivel:e,barcos:[...a.barcos],inicio:u,onde:[...u],feitas:[],minimo:s,segundos:0,dicas:0}}}(e,Math.random)),k0(),b(`barquinhos/jogar`),t()}function M0(e,t){let n=(t+e.tamanho/2)*b0,r=(e.trilho+.5)*b0;return e.deitado?`translate(${n}px, ${r}px)`:`translate(${r}px, ${n}px) rotate(-90deg)`}function N0(e,t,n){let r=g0(e,t);return n(),r?(T0=null,D0=``,s0(e)&&(e.dicas===0&&(O0=tl(n0,e.nivel,e.segundos)),function(e){if(A1())return;let t=e.barcos[0];requestAnimationFrame(()=>{A0()?.animate([{transform:M0(t,e.onde[0])},{transform:M0(t,6.5)}],{duration:700,easing:`ease-in`,fill:`forwards`})})}(e),I()),i0(e),!0):!1}function P0(e,t,n){t(e),T0=null,D0=``,i0(e),n()}function F0(e,t){let n=t.currentTarget.getBoundingClientRect(),r=S0/n.width/b0;return(e.deitado?t.clientX-n.left:t.clientY-n.top)*r}var I0=[[30,26],[142,14],[205,62],[66,98],[168,118],[22,172],[112,186],[212,206],[60,226]].map(([e,t])=>w`<path class="bq__onda" d=${`M${e} ${t} q5 -5 10 0 t10 0 t10 0`}></path>`),L0=w`<rect class="bq__deque" x=${-14} y=${-14} width=${S0} height=${S0} rx="16"></rect>
  ${Array.from({length:11},(e,t)=>{let n=-14+(t+1)*(S0/12);return w`<path class="bq__tabua" d=${`M${n} -14 V${S0} M-14 ${n} H${S0}`}></path>`})}
  <rect class="bq__agua" x="-2" y="-2" width=${x0+4} height=${x0+4} rx="8"></rect>
  <rect class="bq__agua" x=${x0-2} y=${2*b0+1} width=${18} height=${38}></rect>
  ${I0}
  <path class="bq__rumo" d=${`M${x0-26} ${2.5*b0} h22 m-9 -9 l9 9 l-9 9`}></path>
  <g transform=${`translate(${x0+6} ${2*b0-2})`}>${Ta}</g>
  <g transform=${`translate(${x0+6} ${3*b0+2})`}>${Ta}</g>`,R0={id:`barquinhos`,nome:`Barquinhos`,frase:`A marina lotou: abra caminho para o barco amarelo sair.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?r0():null;return n===null?function(e){let t=r0(),n=j(n0);return R({jogo:`barquinhos`,classe:`bq`,nome:`Barquinhos`,regra:`A marina lotou, e o barco amarelo quer sair para o mar. Arraste os outros para abrir caminho: cada um só anda para a frente e para trás. Toda marina tem saída.`,continuar:t!==null&&!s0(t)&&t.feitas.length>0?{href:`#/barquinhos/jogar`,texto:`Continuar: ${y0[t.nivel]}`}:null,escolhas:Object.keys(o0).map(t=>{let r=n[t];return{id:t,nome:y0[t],detalhe:r===void 0?`${o0[t].barcos} barcos`:A(r),escolher:()=>j0(t,e)}})})}(t):function(e,t){let n=N(e.feitas.length,`jogada`,`jogadas`),r=s0(e);return C`<main class="jg bq" data-jogo="barquinhos">
    ${L(`#/barquinhos`,`Menu`,n,A(e.segundos))}
    <svg
      class="bq__marina jg__toque"
      viewBox="${-14} ${-14} ${S0} ${S0}"
      role="group"
      aria-label="A marina, de 6 filas por 6 colunas. A saída fica à direita da fila 3."
      @pointerdown=${t=>function(e,t){let n=t.target.closest(`[data-barco]`);if(n===null||s0(e)||t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let r=Number(n.dataset.barco),[i,a]=u0(e,r),o=e.onde[r];w0={i:r,origem:F0(e.barcos[r],t)-o,de:i,ate:a,onde:o,andou:!1}}(e,t)}
      @pointermove=${n=>function(e,t,n){if(w0===null||!t.isPrimary)return;let r=F0(e.barcos[w0.i],t)-w0.origem;Math.abs(r-e.onde[w0.i])>C0&&(w0.andou=!0),w0.onde=Math.min(Math.max(r,w0.de),w0.ate),n()}(e,n,t)}
      @pointerup=${()=>function(e,t){let n=w0;if(w0=null,n===null)return;let r=n.de===n.ate;!n.andou&&T0?.[0]===n.i?N0(e,T0,t):(r?D0=`Este barco está preso: abra espaço para ele.`:n.andou||(D0=`Arraste o barco para a frente ou para trás.`),N0(e,[n.i,Math.round(n.onde)],t))}(e,t)}
      @pointercancel=${()=>{w0=null,t()}}
    >
      ${L0}
      ${T0===null?T:w`<g class="bq__sombra" style=${`transform:${M0(e.barcos[T0[0]],T0[1])}`}
              >${wa(T0[0],e.barcos[T0[0]].tamanho)}</g>`}
      ${e.barcos.map((t,n)=>{let i=e.onde[n],a=w0?.i===n;return w`<g class="bq__barco" role="button" tabindex=${r?-1:0} aria-label=${function(e,t,n){let[r,i]=e.deitado?[`fila`,`colunas`]:[`coluna`,`filas`];return`Barco ${t===0?va.nome:_a[(t-1)%_a.length].nome}, na ${r} ${e.trilho+1}, ${i} ${n+1} a ${n+e.tamanho}`}(t,n,i)}
          data-barco=${n} data-onde=${i} ?data-dica=${T0?.[0]===n} ?data-dedo=${a}
          style=${`transform:${M0(t,a&&w0!==null?w0.onde:i)}`}>
          <rect class="bq__foco" x=${-t.tamanho*20+1} y="-19" width=${t.tamanho*40-2} height="38" rx="9"></rect>
          ${wa(n,t.tamanho)}</g>`})}
    </svg>
    ${r?B(`Para o mar!`,`Em ${A(e.segundos)}${O0?`, o seu melhor tempo`:``}. Foram ${n}, e ${e.feitas.length<=e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>j0(e.nivel,t),{jogo:`barquinhos`,texto:`Tirei o barco amarelo da marina no ${y0[e.nivel]}, com ${n}, em ${A(e.segundos)}.`}):C`<p class="jg__aviso jg__largura" role="status">${D0}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>P0(e,v0,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){E0??=p0(e),T0=E0===null?null:function(e,t){let n=t.get(d0(e.onde));if(n===void 0||n===0)return null;for(let r=0;r<e.barcos.length;r+=1){let[i,a]=u0(e,r);for(let o=i;o<=a;o+=1){let i=e.onde.with(r,o);if(t.get(d0(i))===n-1)return[r,o]}}return null}(e,E0),D0=`Toque no barco que pisca, e ele vai para onde está a sombra.`,e.dicas+=1,i0(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>P0(e,_0,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}(n,t)},esquecer:k0,bater:()=>{let e=r0();return e===null||s0(e)||w0!==null?!1:(e.segundos+=1,i0(e),!0)},tecla:(e,t)=>{let n=r0(),r=document.activeElement?.closest(`[data-barco]`),i=x1(e);if(n===null||!r||i===null)return!1;let a=Number(r.dataset.barco),o=i===`direita`||i===`esquerda`;if(n.barcos[a]?.deitado!==o)return!0;let s=i===`direita`||i===`baixo`?1:-1;return N0(n,[a,n.onde[a]+s],t),!0}},z0=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),ev=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],tv=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],nv=ev.map(([e,t],n)=>({nome:t,cor:tv[n%tv.length]??tv[0],svg:Object.entries(z0).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),rv=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:nv.find(t=>t.nome===e)?.svg??``})),iv=`jogos_bicharada_partida`,av=`jogos_bicharada_opcoes`,ov=`jogos_bicharada_recordes`,sv={jogadores:1,mostrarLugares:!1},cv=()=>O(iv),lv=e=>k(iv,e),uv=()=>({...sv,...O(av)}),dv=e=>k(av,e),fv=()=>O(ov)??{},pv={facil:6,medio:8,dificil:10};function mv(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var hv=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function gv(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of hv[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var _v=e=>e*(e+1)/2,vv=e=>e.monte.length===0;function yv(e){let t=e.monte[0];return t===void 0?null:mv(t,e.giro)}function bv(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(gv(e.mesa,t,mv(n,i))>0)return i}return null}var xv=e=>e.mesa.some((t,n)=>bv(e,n)!==null);function Sv(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function Cv(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}var wv=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],Tv=e=>wv.find(([t])=>t===e)?.[1]??e,Ev=e=>`Jogador ${e+1}`,Dv=e=>N(e,`ponto`,`pontos`),Ov=null,kv=!1;function Av(){Ov=null,kv=!1}function jv(e,t,n){lv(function(e,t,n){let r=pv[e],i=Cv(r,n),a=Array.from({length:24},()=>Cv(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}(e,t,Math.random)),Av(),b(`bicharada/jogar`),n()}function Mv(e,t,n){vv(e)||(Ov=null,t(),vv(e)&&I(),vv(e)&&e.pontos.length===1&&e.ajudas===0&&(kv=function(e,t){let n=fv();return(n[e]??0)>=t?!1:(k(ov,{...n,[e]:t}),!0)}(e.nivel,e.pontos[0]??0)),lv(e),n())}var Nv=[`em cima`,`à direita`,`embaixo`,`à esquerda`],Pv=e=>e.map((e,t)=>`${rv[e]?.nome??``} ${Nv[t]??``}`).join(`, `);function Fv(e){let t=e.map(e=>rv[e]?.cor??``);return C`<span
    class="bc__carta jg__tingido"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>C`<i>${F1(rv[e]?.svg??``)}</i>`)}</span
  >`}function Iv(e){if(e.pontos.length===1)return`Você fez ${Dv(e.pontos[0]??0)}${kv?`, o seu recorde`:``}.`;let t=function(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}(e),n=t.map(Ev).join(` e `),r=Dv(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}var Lv=500;function Rv(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>Lv?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}var zv=`jogos_blocos_recordes`,ey=1.8,ty=3.2,ny=12.5,ry=5.5,iy=8,ay=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],oy=e=>e.larga>0?30:19,sy=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),cy=e=>ay[e%ay.length].flatMap(e=>Array.from({length:iy},(t,n)=>Number(e[n])||0)),ly=e=>({x:e,y:126.2,vx:0,vy:0});function uy(e){e.bolas=[ly(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}var dy=e=>e.vidas<=0;function fy(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function py(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=sy(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(ey,t.x)),t.y=Math.max(ey,t.y);let s=oy(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=sy(e)*Math.sin(n),t.vy=-sy(e)*Math.cos(n),t.y=126.2}(function(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%iy*ny,a=14+Math.floor(r/iy)*ry,o=t.x-Math.min(i+ny,Math.max(i,t.x)),s=t.y-Math.min(a+ry,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+ny/2,y:a})}return}}})(e,t,r)}var my={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},hy=null,gy=null;function _y(){gy?.parar(),hy=gy=null}function vy(e){gy?.parar(),hy={jogo:function(){let e={fase:0,blocos:cy(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return uy(e),e}(),parada:!1,recorde:!1},gy=Rv(t=>{let n=hy;if(n===null||n.parada||n.jogo.pronta||dy(n.jogo))return;let{fase:r}=n.jogo;(function(e,t,n){for(let r=t;r>0&&!e.pronta&&!dy(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)py(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-ey<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=oy(e)/2+3;return r&&fy(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=cy(e.fase),uy(e)):e.bolas.length===0&&(--e.vidas,uy(e))}})(n.jogo,t,Math.random),dy(n.jogo)&&(n.recorde=nl(zv,`jogo`,n.jogo.pontos)),(n.recorde||n.jogo.fase>r)&&I(),e()},()=>{hy!==null&&(hy.parada=!0),e()}),e()}function yy(e,t){hy===null||hy.parada||(function(e,t){let n=oy(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}(hy.jogo,e),t())}function by(e){hy!==null&&(hy.parada=!1,function(e,t){let n=e.bolas[0];if(!e.pronta||!n||dy(e))return;let r=(t()-.5)*.9;n.vx=sy(e)*Math.sin(r),n.vy=-sy(e)*Math.cos(r),e.pronta=!1}(hy.jogo,Math.random),e())}function xy(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var Sy=[`#ff5d6c`,`#ff9f1c`,`#ffd83d`,`#57cc7a`,`#3fc1f0`,`#b58cff`],Cy={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){hy===null&&vy(e);let t=hy,n=t.jogo,r=oy(n)/2;return C`<main class="jg qb" data-jogo="blocos">
    ${L(`#/blocos`,`Menu`,`${n.pontos} pontos`,N(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>yy(xy(t),e)}
      @pointermove=${t=>yy(xy(t),e)}
      @pointerup=${()=>by(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:w`<rect class="qb__bloco" data-toques=${e}
              fill=${Sy[Math.floor(t/8)%Sy.length]}
              x=${t%8*ny+.5}
              y=${14+Math.floor(t/8)*ry+.5}
              width=${ny-1} height=${ry-1} rx="1.5"></rect>`)}
      ${n.premios.map(e=>w`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${my[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${ty}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>w`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${ey}></circle>`)}
    </svg>
    ${dy(n)?B(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>vy(e),{jogo:`blocos`,texto:`Fiz ${n.pontos} pontos no Quebra-blocos e cheguei à fase ${n.fase+1}.`}):C`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
            </div>`}
  </main>`}(t):function(e){let t=j(zv).jogo;return R({jogo:`blocos`,classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{_y(),b(`blocos/jogar`),e()}}]})}(t),esquecer:_y,tecla:(e,t)=>{if(e===` `)by(t);else if(e===`ArrowLeft`&&hy)yy(hy.jogo.raquete-7,t);else if(e===`ArrowRight`&&hy)yy(hy.jogo.raquete+7,t);else return!1;return!0}},wy={},Ty=wr(class extends Tr{constructor(){super(...arguments),this.ot=wy}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return ar}else if(this.ot===t)return ar;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),Ey=`jogos_bolhas_partida`,Dy=`jogos_bolhas_sopros`,Oy=()=>O(Ey),ky=e=>k(Ey,e),Ay={facil:{cores:4,filas:6,folga:8},medio:{cores:5,filas:7,folga:7},dificil:{cores:6,filas:8,folga:6}},jy=5*Math.sqrt(3),My=5+11*jy+5+.6,Ny={x:50,y:My+13},Py=1.36,Fy=3,Iy=e=>Math.floor(e/10),Ly=(e,t)=>e>=0&&e<=12&&t>=0&&t<10-e%2;function Ry(e,t){let n=Iy(e);return[5+e%10*5*2+n%2*5,5+(n+t)*jy]}function zy(e){let t=Iy(e),n=e%10,r=t%2==0?-1:0;return[[t,n-1],[t,n+1],[t-1,n+r],[t-1,n+r+1],[t+1,n+r],[t+1,n+r+1]].flatMap(([e,t])=>Ly(e,t)?[e*10+t]:[])}function e2(e,t){let n=new Set(e.filter(t));for(let e of n)for(let r of zy(e))t(r)&&n.add(r);return n}var t2=.5,n2=8.4**2;function r2(e,t){let n=Math.min(Math.max(t,-1.36),Py),r=e.casas.flatMap((t,n)=>t===0?[]:[Ry(n,e.desceu)]),i=5+e.desceu*jy,a=[[Ny.x,Ny.y]],{x:o,y:s}=Ny,c=Math.sin(n)*t2,l=Math.cos(n)*t2;for(;s>i&&!r.some(([e,t])=>(e-o)**2+(t-s)**2<n2);)o+=c,s-=l,o>=5&&o<=95||(o=o<5?5:95,c=-c,a.push([o,s]));let u=0,d=1/0;for(let t=0;t<130;t+=1){if(!Ly(Iy(t),t%10)||(e.casas[t]??0)!==0||t>=10&&!zy(t).some(t=>(e.casas[t]??0)!==0))continue;let[n,r]=Ry(t,e.desceu),i=(n-o)**2+(r-s)**2;i>=d||(d=i,u=t)}return{caminho:[...a,Ry(u,e.desceu)],casa:u}}var i2=e=>[...new Set(e)].filter(e=>e!==0).sort((e,t)=>e-t);function a2(e,t){let n=i2(e);return n[M(n.length,t)]??1}var o2={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},s2=Ny.y+21,c2={x:15,y:Ny.y+9},l2=.24,u2=550,d2=.05,f2=null,p2=null,m2,h2=``,g2=!1;function _2(){p2=f2=null,clearTimeout(m2),h2=``,g2=!1}function v2(e,t){ky(function(e,t){let{cores:n,filas:r,folga:i}=Ay[e],a=Array.from({length:130},()=>0);for(let e=0;e<r*10;e+=1){if(!Ly(Iy(e),e%10))continue;let r=zy(e).filter(e=>a[e]!==0);a[e]=r.length>0&&t()<.3?a[r[M(r.length,t)]]:1+M(n,t)}return{nivel:e,casas:a,desceu:0,folga:i,vez:a2(a,t),proxima:a2(a,t),sopradas:0,estado:`jogando`}}(e,Math.random)),_2(),b(`bolhas/jogar`),t()}var y2=([e,t],[n,r])=>Math.hypot(n-e,r-t);function b2({caminho:e}){let t=e.map((t,n)=>n===0?0:y2(e[n-1],t)),n=t.reduce((e,t)=>e+t,0),r=0,i=e.map(([e,i],a)=>(r+=t[a],{transform:`translate(${e}px, ${i}px)`,offset:Math.min(r/n,1)})),a=n/l2;return requestAnimationFrame(()=>{document.querySelector(`.bh__voo`)?.animate(i,{duration:a,fill:`forwards`})}),a}function x2({caem:e,teto:t}){return e.length===1?`Mais uma caiu junto!`:e.length>1?`Caíram ${e.length} de uma vez!`:t?`O teto desceu.`:``}function S2(e,t,n){if(p2?.voando)return;let r=e.casas,{desceu:i}=e,a=function(e,t,n){if(e.estado!==`jogando`)return null;let r=r2(e,t),i=e.vez,a=[...e.casas];a[r.casa]=i;let o=[...e2([r.casa],e=>a[e]===i)],s=o.length>=Fy?o:[];for(let e of s)a[e]=0;let c=function(e){let t=e2(Array.from({length:10},(e,t)=>t),t=>(e[t]??0)!==0);return e.flatMap((e,n)=>e!==0&&!t.has(n)?[n]:[])}(a);for(let e of c)a[e]=0;e.casas=a,e.sopradas+=1;let l=!1;s.length===0&&(--e.folga,e.folga===0&&(l=!0,e.desceu+=1,e.folga=Ay[e.nivel].folga));let u=i2(a);return e.vez=u.includes(e.proxima)?e.proxima:a2(a,n),e.proxima=a2(a,n),u.length===0?e.estado=`ganhou`:a.some((t,n)=>t!==0&&Iy(n)+e.desceu>=12)&&(e.estado=`perdeu`),{...r,cor:i,estouram:s,caem:c,teto:l}}(e,t,Math.random);if(a===null)return;f2=null,h2=``,e.estado===`ganhou`&&(g2=tl(Dy,e.nivel,e.sopradas)),ky(e);let o=()=>{h2=x2(a),e.estado===`ganhou`&&I(),n()};if(clearTimeout(m2),A1()){p2=null,o();return}let s={sopro:a,antes:r,desceu:i,vez:e.sopradas,voando:!0};p2=s,n(),m2=setTimeout(()=>{s.voando=!1,o(),m2=setTimeout(()=>{p2=null,n()},u2)},b2(a))}function C2(e,t){e.estado!==`jogando`||p2?.voando||([e.vez,e.proxima]=[e.proxima,e.vez],ky(e),t())}function w2(e){let t=e.currentTarget.getBoundingClientRect(),n=100/t.width,r=(e.clientX-t.left)*n-Ny.x,i=Ny.y-(e.clientY-t.top)*n;return i<5?null:Math.min(Math.max(Math.atan2(r,i),-Py),Py)}function T2(e,t,n){!t.isPrimary||e.estado!==`jogando`||t.pointerType!==`mouse`&&t.buttons===0||(f2=w2(t),n())}var E2=e=>w`<use href=${`#bh-${e}`} transform="scale(0.1)"></use>`;function D2({sopro:e,antes:t,desceu:n}){let r=(r,i)=>{let[a,o]=Ry(r,n);return w`<g class=${i} transform=${`translate(${a} ${o})`}
      ><g>${E2(r===e.casa?e.cor:t[r])}</g></g>`};return w`${e.estouram.map(e=>r(e,`bh__estoura`))}
    ${e.caem.map(e=>r(e,`bh__cai`))}`}var O2={id:`bolhas`,nome:`Bolhas`,frase:`Mire, sopre e estoure três iguais até limpar o teto.`,grupo:`Reflexo`,tela:(e,t)=>{let n=e===`jogar`?Oy():null;return n===null?function(e){let t=Oy(),n=j(Dy);return R({jogo:`bolhas`,classe:`bh`,nome:`Bolhas`,regra:`Mire com o dedo e solte: o polvo sopra a bolha, que pode bater nas paredes. Três ou mais iguais juntas estouram, e o que fica solto cai. Limpe tudo antes que as bolhas passem da linha.`,continuar:t!==null&&t.estado===`jogando`&&t.sopradas>0?{href:`#/bolhas/jogar`,texto:`Continuar: ${N(t.casas.filter(e=>e!==0).length,`bolha`,`bolhas`)} no teto`}:null,escolhas:Object.keys(Ay).map(t=>{let r=n[t];return{id:t,nome:o2[t],detalhe:r===void 0?`${Ay[t].cores} cores`:`em ${N(r,`sopro`,`sopros`)}`,escolher:()=>v2(t,e)}})})}(t):function(e,t){let n=p2?.voando??!1,r=n&&p2!==null?p2.antes:e.casas,i=n&&p2!==null?p2.desceu:e.desceu,a=r.filter(e=>e!==0).length,o=e.estado!==`jogando`&&!n;return C`<main class="jg bh" data-jogo="bolhas">
    ${L(`#/bolhas`,`Menu`,N(a,`bolha`,`bolhas`),N(e.sopradas,`sopro`,`sopros`))}
    <svg
      class="bh__mar jg__toque"
      style=${`--razao:${100/s2}`}
      viewBox="0 0 ${100} ${s2}"
      role="img"
      aria-label=${`Bolhas no teto: ${a}.`}
      data-bolhas=${a}
      data-sopradas=${e.sopradas}
      ?data-ocupado=${n}
      @pointerdown=${n=>T2(e,n,t)}
      @pointermove=${n=>T2(e,n,t)}
      @pointerup=${n=>function(e,t,n){if(!t.isPrimary||t.button!==0)return;let r=w2(t);r===null?(f2=null,n()):S2(e,r,n)}(e,n,t)}
      @pointerleave=${()=>{f2=null,t()}}
    >
      <defs>${Ty([],()=>Na.map((e,t)=>w`<g id=${`bh-${t+1}`}>${e}</g>`))}</defs>
      <rect class="bh__fundo" y=${My} width=${100} height=${s2-My}></rect>
      <rect class="bh__teto" y="-2" width=${100} height=${Ry(0,i)[1]-5+2} rx="1.5"></rect>
      <line class="bh__linha" x1="0" x2=${100} y1=${My} y2=${My}></line>
      ${((e,t)=>e.map((e,n)=>{if(e===0)return T;let[r,i]=Ry(n,t);return w`<g class="bh__bolha" style=${`transform:translate(${r}px, ${i}px)`}>${E2(e)}</g>`}))(r,i)}
      ${f2===null||n||o?T:function(e,t){let{caminho:n}=r2(e,t),r=e.nivel!==`dificil`,i=r?n:n.slice(0,2),[a,o]=n.at(-1);return w`<polyline class="bh__guia" points=${i.map(([e,t])=>`${e},${t}`).join(` `)}></polyline>
    ${r?w`<g class="bh__sombra" transform=${`translate(${a} ${o})`}>${E2(e.vez)}</g>`:T}`}(e,f2)}
      ${p2===null||n?T:Pr(p2.vez,D2(p2))}
      <g transform=${`translate(${Ny.x} ${Ny.y+11.5}) scale(0.24)`}>${Pa}</g>
      ${o?T:w`<g transform=${`translate(${Ny.x} ${Ny.y})`}>${E2(e.vez)}</g>
              <g class="bh__proxima" @pointerup=${n=>{n.stopPropagation(),C2(e,t)}}>
                <rect x=${c2.x-12} y=${c2.y-9} width="24" height="20" rx="5"></rect>
                <g transform=${`translate(${c2.x} ${c2.y-1.6}) scale(0.8)`}>${E2(e.proxima)}</g>
                <text x=${c2.x} y=${c2.y+8.4}>depois</text>
              </g>
              <g class="bh__folga">
                ${Array.from({length:Ay[e.nivel].folga},(t,n)=>w`<circle cx=${77+n%4*5.4} cy=${c2.y-5+Math.floor(n/4)*5} r="1.9"
                      ?data-gasta=${n>=e.folga}></circle>`)}
                <text x="85.1" y=${c2.y+8.4}>até descer</text>
              </g>`}
      ${n&&p2!==null?w`<g class="bh__voo" style=${`transform:translate(${Ny.x}px, ${Ny.y}px)`}>${E2(p2.sopro.cor)}</g>`:T}
    </svg>
    ${o?B(e.estado===`ganhou`?`Tudo limpo!`:`As bolhas passaram da linha`,e.estado===`ganhou`?`Em ${N(e.sopradas,`sopro`,`sopros`)}${g2?`, o seu recorde`:``}.`:`Ainda havia ${N(a,`bolha`,`bolhas`)} no teto.`,`Jogar outra`,()=>v2(e.nivel,t),e.estado===`ganhou`?{jogo:`bolhas`,texto:`Limpei o teto das Bolhas no ${o2[e.nivel]}, com ${N(e.sopradas,`sopro`,`sopros`)}.`}:null):C`<p class="jg__aviso jg__largura" role="status">${h2}</p>
            <div class="jg__acoes jg__largura">
              ${z(`trocar`,`Trocar a bolha`,()=>C2(e,t))}
            </div>`}
  </main>`}(n,t)},esquecer:_2,tecla:(e,t)=>{let n=Oy();if(n===null||n.estado!==`jogando`)return!1;if(e===`ArrowLeft`||e===`ArrowRight`)f2=Math.min(Math.max((f2??0)+(e===`ArrowLeft`?-.05:d2),-Py),Py),t();else if(e===`ArrowDown`)C2(n,t);else if(e===`ArrowUp`||e===` `&&!document.activeElement?.matches(`a, button`))S2(n,f2??0,t);else return!1;return!0}},k2=/[̀-ͯ]/g;function A2(e){return e.normalize(`NFD`).replace(k2,``)}function j2(e){return e.charAt(0).toUpperCase()+e.slice(1)}var M2=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},N2=wr(class extends Tr{constructor(e){if(super(e),e.type!==Cr.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=e._$AH,{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=Ar(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=Ar(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=Ar(i[d],a[m]),kr(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=Ar(i[f],a[p]),kr(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=M2(o,p,m),u=M2(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=kr(e,i[d]);Ar(t,a[p]),c[p]=t}else c[p]=Ar(n,a[p]),kr(e,i[d],n),i[t]=null;p++}else Nr(i[f]),f--}else Nr(i[d]),d++;for(;p<=m;){let t=kr(e,c[m+1]);Ar(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Nr(e)}return this.ut=o,Mr(e,c),ar}}),P2=`jogos_bolo_recordes`,F2=112,I2=9,L2=130,R2=200,z2=1e3,e4=450,t4=900,n4=260,r4=700,i4=900,a4=`normal`,o4=null,s4=null;function c4(){s4?.parar(),o4=s4=null}var l4=e=>-(e+1)*11;function u4(e){c4(),o4={partida:uo(a4,Math.random),parada:!0,comecou:!1,recorde:!1,hora:0,subiu:0,lado:0,pousou:1e4,cheio:null,recado:null,caindo:[],partindo:null,fim:0},s4=Rv(t=>function(e,t){let n=o4;if(n===null||n.parada)return;let r=n.partida;if(r.acabou&&n.fim>1600)return;n.hora+=e,n.pousou+=e,mo(r,e),r.acabou&&(n.fim+=e),n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null),n.cheio!==null&&(n.cheio.idade+=e)>580&&(n.cheio=null),n.partindo!==null&&(n.partindo.idade+=e)>t4&&(n.partindo=null);for(let t of n.caindo)t.idade+=e;n.caindo=n.caindo.filter(e=>e.idade<1500);let i=1-Math.exp(-e/160);n.subiu+=(Math.max(0,-38-l4(co(r)))-n.subiu)*i,n.lado+=(oo(so(r))-n.lado)*i,t()}(t,e),()=>{o4!==null&&!o4.partida.acabou&&(o4.parada=!0),e()}),e()}function d4(e){o4===null||o4.partida.acabou||(o4.parada?(o4.parada=!1,o4.comecou=!0,e()):function(e){let t=o4;if(t===null)return;let n=t.partida,r=po(n),{vai:i}=fo(n),a=function(e){if(e.acabou)return null;let t=so(e),n=po(e),r=n.meio-oo(t);if(Math.abs(r)<=1.6){e.seguidos+=1,e.cheios+=1;let r=e.seguidos%3==0&&ao(t)<46,i=Math.min(46,ao(t)+(r?to:0))/2,a=oo(t),o=no+Math.min(ro,e.seguidos);return e.camadas.push({numero:n.numero,meio:a,de:a-i,ate:a+i}),ho(e,{tipo:`cheio`,sobra:null,alargou:r,pontos:o})}e.seguidos=0;let i=Math.max(n.de,t.de),a=Math.min(n.ate,t.ate);return a-i<io?(e.acabou=!0,{tipo:`errou`,sobra:n,alargou:!1,pontos:0}):(e.camadas.push({...n,de:i,ate:a}),ho(e,{tipo:`cortou`,sobra:r>0?{...n,de:a}:{...n,ate:i},alargou:!1,pontos:no}))}(n);if(a===null)return;let o=l4(r.numero);t.partindo={x:r.meio,y:o-I2,vai:i,idade:0},t.pousou=0,a.sobra!==null&&t.caindo.push({pedaco:a.sobra,y:o,para:Math.sign(r.meio-oo(so(n)))||1,idade:0});let s=co(n);if(a.tipo===`cheio`){t.cheio={idade:0,seguidos:n.seguidos};let e=n.seguidos>1?` ${n.seguidos} seguidos`:``;t.recado={texto:a.alargou?`O bolo cresceu!`:`Em cheio!${e}`,falta:z2}}else t.recado=s>0&&s%10==0?{texto:`${s} andares!`,falta:z2}:null;n.acabou&&(t.recado=null,t.recorde=n.pontos>0&&nl(`jogos_bolo_recordes`,n.ritmo,n.pontos),t.recorde&&I()),e()}(e))}var f4=e=>e.caindo.map(t=>{let n=e.partida.acabou&&t===e.caindo.at(-1),r=Math.max(0,t.idade-(n?0:L2))/1e3,i=n?-9:-9*(1-Math.min(1,t.idade/L2)**2),a=oo(t.pedaco),[o,s]=[a+t.para*r*16,t.y+i+n4*r*r/2];return w`<g transform=${`translate(${o.toFixed(2)} ${(s+5.5).toFixed(2)}) rotate(${(t.para*r*130).toFixed(1)}) translate(${(t.pedaco.meio-a).toFixed(2)} -5.5)`}
      >${Ty([t.pedaco],()=>xo(t.pedaco))}</g>`}),p4=new Set([` `,`ArrowDown`]),m4={id:`bolo`,nome:`Bolo de Andares`,frase:`Um toque solta a camada: empilhe até as estrelas.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){o4===null&&u4(e);let t=o4,n=t.partida,r=co(n),i=n.acabou?null:t.parada?t.comecou?`Pausado: toque para seguir`:`Toque para começar`:t.recado?.texto??null,a=n.acabou&&t.fim>1240;return C`<main class="jg bl" data-jogo="bolo">
    ${L(`#/bolo`,`Menu`,N(r,`andar`,`andares`),N(n.pontos,`ponto`,`pontos`))}
    <div
      class="bl__area jg__toque"
      @pointerdown=${t=>{t.button===0&&d4(e)}}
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
          ${function(e){let t=e.partida,n=t.acabou?null:po(t),r=(e=>e*e*(3-2*e))(Math.min(1,Math.max(0,(e.fim-r4)/i4))),i=(co(t)+1)*11+22,a=1+(Math.min(1,106/i)-1)*r,o=(Math.min(...t.camadas.map(e=>e.de))+Math.max(...t.camadas.map(e=>e.ate)))/2,s=e.lado+(o-e.lado)*r,c=F2+e.subiu*(1-r),l=so(t);return w`${function(e){let[t,n]=function(e){let t=Do.findLastIndex(([t])=>t<=e),n=Do[Math.max(0,t)],r=Do[t+1];if(r===void 0)return[n[1],n[2]];let i=Math.max(0,(e-n[0])/(r[0]-n[0]));return[ko(n[1],r[1],i),ko(n[2],r[2],i)]}(e),r=Math.min(1,Math.max(0,(e-24)/14));return w`<defs><linearGradient id="bl-ceu" x2="0" y2="1"><stop stop-color=${t}></stop><stop offset="1" stop-color=${n}></stop></linearGradient></defs>
    <rect width=${110} height=${130} fill="url(#bl-ceu)"></rect>
    ${r>0?w`<g fill="#fff" opacity=${r.toFixed(2)}>${rs}</g>`:``}
    ${ts.map(([t,n,r,i])=>{let a=40+(e-t)*ns;return a<-25||a>155?``:w`<g transform=${`translate(${n} ${a.toFixed(2)}) scale(${r})`}>${i}</g>`})}`}(e.subiu*(1-r*.5)/11)}
    <g transform=${`translate(55 ${c.toFixed(2)}) scale(${a.toFixed(4)}) translate(${(-s).toFixed(2)} 0)`}>
      ${e.subiu*(1-r)<40?Ty([],()=>Co):T}
      ${function(e,t){let{camadas:n}=e.partida,r=n.length-1,i=t?0:Math.max(0,Math.floor((e.subiu-130+F2)/11)-1);return N2(n.slice(i),e=>e.numero,t=>{let n=0,i=0;if(t.numero===r&&r>0&&!e.partida.acabou){n=-9*(1-Math.min(1,e.pousou/L2)**2);let t=(e.pousou-L2)/R2;t>0&&t<1&&!A1()&&(i=Math.sin(t*Math.PI)*.14)}let a=l4(t.numero)+11;return w`<g class="bl__camada" transform=${`translate(${t.meio.toFixed(2)} ${(a+n).toFixed(2)}) scale(1 ${(1-i).toFixed(3)}) translate(0 -11)`}
        >${Ty([t],()=>xo(t))}</g>`})}(e,t.acabou)}
      ${t.acabou&&r>0?w`<g transform=${`translate(${oo(l).toFixed(2)} ${(l4(l.numero)-(1-r)*30).toFixed(2)}) scale(${(1.1/a).toFixed(3)})`} opacity=${r.toFixed(2)}>${wo}</g>`:T}
      ${f4(e)} ${function(e){if(e.cheio===null||e.cheio.idade<L2)return T;let t=(e.cheio.idade-L2)/e4,n=so(e.partida),r=ao(n)/2,i=l4(n.numero),a=A1()?0:t*5;return w`<g transform=${`translate(${oo(n).toFixed(2)} ${i})`} opacity=${Math.max(0,1-t).toFixed(2)}>
    <rect x=${-r-1-a/2} y=${-1-a/2} width=${r*2+2+a} height=${13+a} rx="2.6" fill="none" stroke="#fff" stroke-width="1.5"></rect>
    ${[-1,1].flatMap(e=>[-3,4,11].map((t,n)=>w`<path d=${Eo} fill=${n===1?`#fff`:`#ffe14d`}
          transform=${`translate(${e*(r+4+a*(n===1?2:1.3))} ${t}) scale(${n===1?1.1:.8})`}></path>`))}
  </g>`}(e)}
      ${e.partindo===null?T:w`<g transform=${`translate(${(e.partindo.x+e.partindo.vai*e.partindo.idade*.05).toFixed(2)} ${(e.partindo.y-(e.partindo.idade/1e3)**2*120).toFixed(2)})`}
              opacity=${(1-e.partindo.idade/t4).toFixed(2)}>${To(5,e.partindo.vai,e.hora)}</g>`}
      ${n===null?T:w`<g class="bl__vez" transform=${`translate(${n.meio.toFixed(2)} ${l4(n.numero)-I2})`}>
              ${Ty([n.numero],()=>xo(n))}${To(ao(n),fo(t).vai,e.hora)}</g>`}
    </g>`}(t)}
        </svg>
        <p class="bl__recado" role="status" ?data-vazio=${i===null}>${i??T}</p>
      </div>
      ${n.acabou?T:C`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Jogar`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${a?B(t.recorde?`Recorde!`:`Está servido!`,`Um bolo de ${N(r,`andar`,`andares`)}, com ${n.cheios} em cheio: ${N(n.pontos,`ponto`,`pontos`)} no ritmo ${La[n.ritmo][0]}.`,`De novo`,()=>u4(e),{jogo:`bolo`,texto:`Fiz um bolo de ${N(r,`andar`,`andares`)} no Bolo de Andares, com ${N(n.pontos,`ponto`,`pontos`)}.`}):T}
  </main>`}(t):function(e){let t=j(P2);return R({jogo:`bolo`,classe:`bl`,nome:`Bolo de Andares`,regra:`O passarinho traz a camada, e o toque a solta em cima do bolo. O que ficar para fora cai. Em cheio vale mais, e 3 seguidos fazem o bolo crescer. Até onde ele chega?`,titulo:`Escolha o ritmo`,escolhas:Object.keys(La).map(n=>{let r=t[n];return{id:n,nome:La[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${bi(r)}`,escolher:()=>function(e,t){c4(),a4=e,b(`bolo/jogar`),t()}(n,e)}})})}(t),esquecer:c4,tecla:(e,t)=>o4===null||o4.partida.acabou||!p4.has(e)?!1:(d4(t),!0)},h4=`jogos_cacapalavras_partida`,g4=`jogos_cacapalavras_tempos`,_4=`jogos_cacapalavras_tema`,v4=()=>O(h4),y4=e=>k(h4,e),b4=()=>O(_4),x4=[1,0],S4=[0,1],C4=[x4,S4,[1,1],[1,-1]],w4=[...C4,...C4.map(([e,t])=>[-e,-t])],T4={facil:{lado:8,palavras:6,passos:[x4,S4]},medio:{lado:10,palavras:9,passos:C4},dificil:{lado:12,palavras:12,passos:w4}},E4=e=>A2(e).toUpperCase();function D4(e,[t,n],r,i){let a=e%i,o=Math.floor(e/i),s=a+t*(r-1),c=o+n*(r-1);return s<0||c<0||s>=i||c>=i?null:Array.from({length:r},(e,r)=>(o+n*r)*i+a+t*r)}function O4(e,t,n){let r=0;return e.forEach((i,a)=>{for(let i of w4)D4(a,i,t.length,n)?.every((n,r)=>e[n]===t[r])&&(r+=1)}),r}function k4(e,t,n,r){for(let[i,a]of w4)for(let o=0;o<n.length;o+=1){if(e[t]!==n[o])continue;let s=t%r-i*o,c=Math.floor(t/r)-a*o;if(!(s<0||c<0||s>=r||c>=r)&&D4(c*r+s,[i,a],n.length,r)?.every((t,r)=>e[t]===n[r]))return!0}return!1}var A4=`AAAAAAEEEEEEOOOOOIIISSSSRRRNNDDTTMMUULLCCPPGBVFHZJQX`,j4=[`CU`,`PUTA`,`PUTO`,`MERDA`,`PORRA`,`BOSTA`,`BUNDA`,`PICA`,`FODA`,`CAGA`];function M4(e,t,n,r){let i=Array.from({length:t*t},()=>``),a=e.map(()=>[]),o=e.map((e,t)=>[e,t]).sort((e,t)=>t[0].length-e[0].length);for(let[e,s]of o){let o=n[M(n.length,r)],c=[],l=[];for(let n=0;n<i.length;n+=1){let r=D4(n,o,e.length,t);r?.every((t,n)=>i[t]===``||i[t]===e[n])&&(c.push(r),r.some(e=>i[e]!==``)&&l.push(r))}let u=l.length>0&&r()<.5?l:c,d=u[M(u.length,r)];if(d===void 0)return null;d.forEach((t,n)=>{i[t]=e[n]}),a[s]=d}return{letras:i,casas:a}}function N4(e,t,n,r){let i=[];for(let a of rl(e.palavras,r)){if(i.length===t)break;let e=E4(a),r=i.map(E4).some(t=>t.includes(e)||e.includes(t));e.length<=n&&!r&&i.push(a)}return i}var P4=e=>e.palavras.every(e=>e.achada),F4=(e,t,n)=>({id:e,nome:t,palavras:n.split(` `)}),I4=[F4(`bichos`,`Bichos`,`gato cachorro cavalo tucano jacaré capivara onça macaco tartaruga coelho girafa elefante leão tatu formiga borboleta baleia golfinho coruja pato`),F4(`frutas`,`Frutas`,`banana laranja goiaba manga caju abacaxi melancia morango maracujá jabuticaba pitanga limão mamão pêssego acerola graviola melão figo cacau tangerina`),F4(`cozinha`,`Cozinha`,`panela colher garfo faca fogão forno prato copo xícara peneira geladeira avental tigela frigideira bule chaleira jarra ralador pia concha`),F4(`comida`,`Comida`,`arroz feijão farofa pamonha tapioca queijo pão bolo cuscuz moqueca feijoada pastel brigadeiro canjica sopa salada polenta macarrão paçoca pudim`),F4(`praia`,`Praia`,`areia onda concha sol maré coqueiro barco peixe siri vento balde prancha farol ilha gaivota rede mergulho castelo canoa âncora`),F4(`fazenda`,`Fazenda`,`vaca galinha porco milho trator porteira curral horta leite cerca celeiro ovelha cabra pomar enxada colheita bezerro pasto moinho semente`),F4(`escola`,`Escola`,`caderno lápis borracha livro mochila professora recreio lousa régua tesoura estojo caneta mapa giz cola lição amizade biblioteca tinta turma`),F4(`casa`,`Casa`,`janela porta telhado sofá cama mesa cadeira tapete espelho quintal varanda escada chave cortina armário travesseiro jardim lâmpada parede gaveta`),F4(`corpo`,`Corpo`,`cabeça ombro joelho braço perna orelha nariz boca dedo cotovelo pescoço barriga olho testa queixo tornozelo costas punho dente calcanhar`),F4(`roupas`,`Roupas`,`camisa calça vestido sapato meia chapéu casaco bermuda saia cinto luva pijama blusa gravata sandália cachecol boné chinelo botão bolso`),F4(`musica`,`Música`,`violão piano flauta tambor pandeiro sanfona samba coral ritmo melodia cavaquinho violino trompete forró orquestra canção triângulo berimbau viola harpa`),F4(`tempo`,`Céu e tempo`,`nuvem chuva estrela lua trovão relâmpago vento neblina planeta cometa inverno verão outono primavera garoa geada tempestade eclipse horizonte calor`)],L4={facil:[`Fácil`,`deitadas e em pé`],medio:[`Médio`,`também na diagonal`],dificil:[`Difícil`,`e de trás para a frente`]},R4=[`#f2a65a`,`#6fc2b4`,`#e58fb1`,`#8fb4ec`,`#b9cf5f`,`#c3a1e6`],z4=null,e3=null,t3=!1,n3=0;function r3(){e3=z4=null,t3=!1,n3=0}var i3=e=>I4.find(t=>t.id===e);function a3(e,t){y4(function(e,t,n){let{lado:r,palavras:i,passos:a}=T4[e];for(;;){let o=N4(t,i,r,n),s=o.map(E4),c=M4(s,r,a,n);if(c===null)continue;let{letras:l,casas:u}=c,d=[...s,...j4];for(let e of l.flatMap((e,t)=>e===``?[t]:[]))l[e]=rl([...A4],n).find(t=>(l[e]=t,!d.some(t=>k4(l,e,t,r))))??``;if(!(l.includes(``)||s.some(e=>O4(l,e,r)!==1)))return{nivel:e,tema:t.id,letras:l.join(``),palavras:o.map((e,t)=>({nome:e,casas:u[t]??[],achada:!1})),segundos:0,dicas:0}}}(e,i3(b4())??I4[M(I4.length,Math.random)],Math.random)),r3(),b(`cacapalavras/jogar`),t()}function o3(e,t,n){z4=null,function(e,t,n){let r=e.palavras.find(e=>{let r=[e.casas[0],e.casas.at(-1)];return!e.achada&&t!==n&&r.includes(t)&&r.includes(n)});return r===void 0?null:(r.achada=!0,r)}(e,t,n)!==null&&(P4(e)&&(e.dicas===0&&(t3=tl(g4,e.nivel,e.segundos)),I()),y4(e))}function s3(e,t,n){n===null?z4={de:t,ate:t,dedo:!1}:n===t?z4=null:o3(e,n,t)}function c3(e,t){let n=e.currentTarget.getBoundingClientRect(),r=(e,n)=>Math.min(t-1,Math.max(0,Math.floor(e/n*t)));return[r(e.clientX-n.left,n.width),r(e.clientY-n.top,n.height)]}function l3(e,t,n,r){let i=e=>[e%n+.5,Math.floor(e/n)+.5],[a,o]=i(e),[s,c]=i(t);return w`<line x1=${a} y1=${o} x2=${s+.001} y2=${c} stroke=${r}></line>`}var u3=e=>[e.casas[0],e.casas.at(-1)],d3={id:`cacapalavras`,nome:`Caça-palavras`,frase:`Doze temas, da cozinha ao céu. Ache as palavras escondidas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?v4():null;return n===null?function(e){let t=v4(),n=j(g4),r=i3(b4())?.id??null;return R({jogo:`cacapalavras`,classe:`cp`,nome:`Caça-palavras`,regra:`Ache na grade as palavras da lista. Passe o dedo da primeira à última letra, ou toque nas duas pontas. Na grade, elas estão sem acento.`,continuar:t!==null&&!P4(t)?{href:`#/cacapalavras/jogar`,texto:`Continuar: ${i3(t.tema)?.nome??``}, ${L4[t.nivel][0]}`}:null,escolhas:Object.keys(T4).map(t=>{let r=n[t];return{id:t,nome:L4[t][0],detalhe:r===void 0?L4[t][1]:A(r),escolher:()=>a3(t,e)}}),extra:C`<h2 class="jg__largura">O tema</h2>
      <div class="cp__temas jg__largura">
        ${[{id:null,nome:`Sortear`},...I4].map(t=>C`<button
              type="button"
              class="jg__botao"
              data-tema=${t.id??`sortear`}
              aria-pressed=${t.id===r}
              @click=${()=>{(e=>k(_4,e))(t.id),e()}}
            >
              ${t.nome}
            </button>`)}
      </div>`})}(t):function(e,t){let{lado:n}=T4[e.nivel],r=e.palavras.filter(e=>!e.achada),i=new Set(e.palavras.flatMap(e=>e.achada?e.casas:[]));return C`<main class="jg cp" data-jogo="cacapalavras">
    ${L(`#/cacapalavras`,`Menu`,`${e.palavras.length-r.length} de ${e.palavras.length}`,A(e.segundos))}
    <h1 class="cp__tema">${i3(e.tema)?.nome}</h1>
    <div
      class="cp__grade jg__toque"
      style=${`--lado:${n}`}
      role="group"
      aria-label="As letras"
      @pointerdown=${n=>function(e,t,n){if(P4(e)||t.button!==0)return;let{lado:r}=T4[e.nivel],[i,a]=c3(t,r);t.currentTarget.setPointerCapture(t.pointerId),e3=z4===null?null:z4.de;let o=a*r+i;n3=o,z4={de:o,ate:o,dedo:!0},n()}(e,n,t)}
      @pointermove=${n=>function(e,t,n){if(!z4?.dedo)return;let{lado:r}=T4[e.nivel],i=function(e,t,n,r){let i=t-e%r,a=n-Math.floor(e/r),o=e,s=i*i+a*a;for(let t of w4)for(let n=1;n<r;n+=1){let c=D4(e,t,n+1,r);if(c===null)break;let l=(t[0]*n-i)**2+(t[1]*n-a)**2;l<s&&([o,s]=[c[n],l])}return o}(z4.de,...c3(t,r),r);i!==z4.ate&&(e3=null,z4.ate=i,n())}(e,n,t)}
      @pointerup=${()=>function(e,t){if(!z4?.dedo)return;let{de:n,ate:r}=z4;n===r?s3(e,n,e3):o3(e,n,r),e3=null,t()}(e,t)}
      @pointercancel=${()=>{z4=null,t()}}
    >
      <svg class="cp__riscos" viewBox="0 0 ${n} ${n}" aria-hidden="true">
        ${e.palavras.map((e,t)=>e.achada?l3(...u3(e),n,R4[t%R4.length]):T)}
        ${z4===null?T:l3(z4.de,z4.ate,n,`#ffd23f`)}
      </svg>
      ${[...e.letras].map((r,a)=>C`<button
            type="button"
            class="cp__letra"
            data-i=${a}
            tabindex=${a===n3?0:-1}
            aria-label=${`${r}, linha ${Math.floor(a/n)+1}, coluna ${a%n+1}${i.has(a)?`, achada`:``}`}
            @click=${n=>{n.detail!==0||P4(e)||(s3(e,a,z4?.de??null),t())}}
          >
            ${r}
          </button>`)}
    </div>
    <ul class="cp__lista jg__largura">
      ${e.palavras.map((e,t)=>C`<li
            data-palavra=${e.nome}
            ?data-achada=${e.achada}
            style=${`--cor:${R4[t%R4.length]}`}
          >
            ${e.nome}${e.achada?C`<span class="cp__oculto">, achada</span>`:T}
          </li>`)}
    </ul>
    ${P4(e)?B(`Achou todas!`,`Em ${A(e.segundos)}${t3?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>a3(e.nivel,t),{jogo:`cacapalavras`,texto:`Achei as ${e.palavras.length} palavras do Caça-palavras em ${A(e.segundos)}, no ${L4[e.nivel][0]}.`}):C`<div class="jg__acoes jg__largura">
            ${z(`dica`,`Dica: mostrar um começo`,()=>{let n=r.find(e=>e.casas[0]!==z4?.de)??r[0];if(n===void 0)return;let i=n.casas[0];z4={de:i,ate:i,dedo:!1},n3=i,e.dicas+=1,y4(e),t()})}
          </div>`}
  </main>`}(n,t)},esquecer:r3,bater:()=>{let e=v4();return e===null||P4(e)?!1:(e.segundos+=1,y4(e),!0)},tecla:(e,t)=>{let n=v4(),r=e.startsWith(`Arrow`)?x1(e):null;if(n===null||r===null)return!1;let{lado:i}=T4[n.nivel],a=y1(n3,r,i,i);return a!==null&&(n3=a,document.querySelector(`.cp__letra[data-i="${a}"]`)?.focus(),t()),!0}},f3=`jogos_caixas_partida`,p3=`jogos_caixas_tempos`,m3=()=>O(f3),h3=e=>k(f3,e),g3={facil:{largura:5,altura:6,caixas:2,pilares:3,de:9,ate:16},medio:{largura:6,altura:6,caixas:3,pilares:5,de:16,ate:28},dificil:{largura:6,altura:7,caixas:4,pilares:7,de:22,ate:40}},_3=[`cima`,`direita`,`baixo`,`esquerda`],v3=e=>(e+2)%4,y3=e=>e.caixas.every(t=>e.alvos.includes(t)),b3=(e,t)=>t!==null&&!e.paredes.includes(t);function x3(e,t){let n=new Map([[e.gente,e.gente]]),r=[e.gente];for(let i of r){if(i===t)break;for(let t of _3){let a=y1(i,t,e.largura,e.altura);!b3(e,a)||e.caixas.includes(a)||n.has(a)||(n.set(a,i),r.push(a))}}if(!n.has(t))return null;let i=[];for(let r=t;r!==e.gente;r=n.get(r))i.unshift(r);return i}function S3(e,t){let n=x3(e,t);return n!==null&&(e.gente=t),n}function C3(e,[t,n]){let r=e.caixas[t];if(r===void 0)return null;let i=y1(r,_3[v3(_3.indexOf(n))],e.largura,e.altura),a=y1(r,n,e.largura,e.altura);if(!b3(e,i)||!b3(e,a)||e.caixas.includes(a))return null;let o=x3(e,i);return o===null?null:(e.caixas[t]=a,e.gente=r,e.feitas.push([t,n]),[...o,r])}function w3(e,t){let n=y1(e.gente,t,e.largura,e.altura);if(n===null)return null;let r=e.caixas.indexOf(n);return r>=0?C3(e,[r,t]):S3(e,n)}function T3(e){e.caixas=[...e.inicio.caixas],e.gente=e.inicio.gente,e.feitas=[]}function E3(e){let t=e.feitas.slice(0,-1);T3(e);for(let n of t)C3(e,n)}var D3=64;function O3(e){let t=Array.from({length:e.largura*e.altura},(e,t)=>t).filter(t=>b3(e,t)),n=new Map(t.map((e,t)=>[e,t]));return{casas:t,vizinhas:t.map(t=>_3.map(r=>n.get(y1(t,r,e.largura,e.altura)??-1)??-1))}}function k3({vizinhas:e},t,n,r,i){r.fill(0),r[n]=1,i.length=0,i.push(n);let a=n;for(let n=0;n<i.length;n+=1){let o=i[n];o<a&&(a=o);for(let n of e[o])n<0||r[n]===1||t[n]===1||(r[n]=1,i.push(n))}return a}var A3=(e,t)=>[...e].sort((e,t)=>e-t).reduce((e,t)=>e*D3+t,0)*D3+t;function j3(e,t){let n=[],r=Math.floor(e/D3);for(let e=0;e<t;e+=1)n.unshift(r%D3),r=Math.floor(r/D3);return{caixas:n,pedaco:e%D3}}var M3=(e,t,n)=>(e*D3+t)*4+n,N3=e=>Math.floor(e/256),P3=e=>Math.floor(e/4)%D3;function F3(e,t=1/0){let n=O3(e),r=e.alvos.length,i=new Uint8Array(n.casas.length),a=new Uint8Array(n.casas.length),o=new Uint8Array(n.casas.length),s=[],c=new Map,l=[],u=e.alvos.map(e=>n.casas.indexOf(e));for(let e of u)i[e]=1;n.casas.forEach((e,t)=>{if(i[t]===1)return;let r=A3(u,k3(n,i,t,o,s));c.has(r)||(c.set(r,0),l.push(r))});for(let e of l){let u=N3(c.get(e))+1;if(u>t)break;let{caixas:d,pedaco:f}=j3(e,r);i.fill(0);for(let e of d)i[e]=1;k3(n,i,f,a,s);for(let e of d)for(let t=0;t<4;t+=1){let r=n.vizinhas[e]?.[t]??-1;if(r<0||a[r]===0)continue;let f=n.vizinhas[r]?.[t]??-1;if(f<0||i[f]===1)continue;i[e]=0,i[r]=1;let p=A3(d.map(t=>t===e?r:t),k3(n,i,f,o,s));i[e]=1,i[r]=0,c.has(p)||(c.set(p,M3(u,r,v3(t))),l.push(p))}}return c}function I3(e,t){let n=O3(e),r=new Uint8Array(n.casas.length),i=e.caixas.map(e=>n.casas.indexOf(e));for(let e of i)r[e]=1;let a=n.casas.indexOf(e.gente),o=new Uint8Array(n.casas.length),s=t.get(A3(i,k3(n,r,a,o,[])));return s===void 0||N3(s)===0?null:[i.indexOf(P3(s)),_3[s%4]]}function L3(e,t){let{largura:n,altura:r}=e,i=n*r,a=new Set;for(;a.size<e.pilares;){let e=M(i,t);a.add(e);let o=y1(e,_3[M(4,t)],n,r);o!==null&&t()<.5&&a.add(o)}let o={largura:n,altura:r,paredes:[...a],alvos:[]},s=O3(o);if(!function(e){if(e.vizinhas.some(e=>e.filter(e=>e>=0).length<2))return!1;let t=[],n=e.casas.length;return k3(e,new Uint8Array(n),0,new Uint8Array(n),t),t.length===n}(s))return null;let c=new Set;for(;c.size<e.caixas;)c.add(s.casas[M(s.casas.length,t)]);return{...o,alvos:[...c]}}var R3=40,z3=(e,t,n,r)=>({...t,nivel:e,inicio:{caixas:[...n.caixas],gente:n.gente},caixas:[...n.caixas],gente:n.gente,feitas:[],minimo:r,segundos:0,dicas:0});function e6(e,t){let n=0,r=null;for(let i=I3(e,t);i!==null;i=I3(e,t))r!==null&&(n+=r[0]===i[0]?r[1]===i[1]?0:1:3),r=i,C3(e,i);return T3(e),n}var t6={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},n6=40,r6=12,i6=55,a6=.6,o6={direita:0,baixo:90,esquerda:180,cima:270},s6=null,c6=null,l6=null,u6=``,d6=!1;function f6(){l6=c6=s6=null,u6=``,d6=!1}function p6(e,t){h3(function(e,t){let n=g3[e];for(;;){let r=L3(n,t);if(r===null)continue;let{casas:i}=O3(r),a=F3(r,n.ate),o=[...a].filter(([,e])=>N3(e)>=n.de),s=null,c=n.caixas*3-1;for(let l=0;l<R3&&o.length>0;l+=1){let[l,u]=o[M(o.length,t)],{caixas:d,pedaco:f}=j3(l,n.caixas),p={caixas:d.map(e=>i[e]),gente:i[f]};if(p.caixas.some(e=>r.alvos.includes(e)))continue;let m=z3(e,r,p,N3(u)),h=e6(m,a);h<=c||(s=m,c=h)}if(s!==null)return s}}(e,Math.random)),f6(),b(`caixas/jogar`),t()}var m6=(e,t)=>`translate(${(t%e.largura+.5)*n6}px, ${(Math.floor(t/e.largura)+.5)*n6}px)`;function h6(e,t,n){if(y3(e))return!1;let r=e.gente,i=e.feitas.length,a=t(e);if(u6=``,n(),a===null)return!1;let o=e.feitas.length>i;return o&&(c6=null),y3(e)&&(e.dicas===0&&(d6=tl(p3,e.nivel,e.segundos)),I()),h3(e),function(e,t,n,r){if(A1()||n.length===0)return;let i=Math.min(n.length*i6,450),a=(t,n,r)=>{for(let e of t?.getAnimations()??[])e.cancel();t?.animate(n.map(t=>({transform:m6(e,t)})),r)};requestAnimationFrame(()=>{if(a(document.querySelector(`.ec__castor`),[t,...n],{duration:i}),r===null)return;let o=i/n.length;a(document.querySelector(`.ec__caixa[data-caixa="${r}"]`),[n.at(-1),e.caixas[r]],{duration:o,delay:i-o,fill:`backwards`})})}(e,r,a,o?e.feitas.at(-1)[0]:null),!0}function g6(e,t,n){t(e),c6=null,u6=``,h3(e),n()}function _6(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(e.largura*n6+24)/n.width;return[((t.clientX-n.left)*r-r6)/n6,((t.clientY-n.top)*r-r6)/n6]}var v6=(e,t,n)=>t<0||n<0||t>=e.largura||n>=e.altura?null:Math.floor(n)*e.largura+Math.floor(t),y6={id:`caixas`,nome:`Empurra-caixa`,frase:`Ajude o castor a pôr cada caixa no lugar, só empurrando.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?m3():null;return n===null?function(e){let t=m3(),n=j(p3);return R({jogo:`caixas`,classe:`ec`,nome:`Empurra-caixa`,regra:`Leve cada caixa a uma marca. Arraste a caixa, e o castor dá a volta e a empurra, uma de cada vez. Puxar ele não puxa: cuidado com os cantos. Toda sala tem solução.`,continuar:t!==null&&!y3(t)&&t.feitas.length>0?{href:`#/caixas/jogar`,texto:`Continuar: ${t6[t.nivel]}`}:null,escolhas:Object.keys(g3).map(t=>{let r=n[t];return{id:t,nome:t6[t],detalhe:r===void 0?`${g3[t].caixas} caixas`:A(r),escolher:()=>p6(t,e)}})})}(t):function(e,t){let n=e.largura*n6+24,r=e.altura*n6+24,i=e.caixas.filter(t=>e.alvos.includes(t)).length,a=N(e.feitas.length,`empurrão`,`empurrões`);return C`<main class="jg ec" data-jogo="caixas">
    ${L(`#/caixas`,`Menu`,a,A(e.segundos))}
    <svg
      class="ec__sala jg__toque"
      style=${`--razao:${n/r}`}
      viewBox="${-12} ${-12} ${n} ${r}"
      role="img"
      aria-label=${`O depósito: ${i} de ${e.caixas.length} caixas no lugar.`}
      data-prontas=${i}
      @pointerdown=${t=>function(e,t){if(t.button!==0||!t.isPrimary)return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=_6(e,t),i=v6(e,n,r);s6={x:n,y:r,caixa:i===null?-1:e.caixas.indexOf(i),andou:!1}}(e,t)}
      @pointermove=${n=>function(e,t,n){if(s6===null||!t.isPrimary)return;let[r,i]=_6(e,t),a=r-s6.x,o=i-s6.y;if(Math.max(Math.abs(a),Math.abs(o))<a6)return;let s=Math.abs(a)>Math.abs(o),c=s?a>0?`direita`:`esquerda`:o>0?`baixo`:`cima`,{caixa:l}=s6,u=Math.sign(s?a:o);s6={x:s?s6.x+u:r,y:s?i:s6.y+u,caixa:l,andou:!0},l<0?h6(e,e=>w3(e,c),n):!h6(e,e=>C3(e,[l,c]),n)&&!y3(e)&&(u6=`Não dá para empurrar esta caixa para esse lado.`)}(e,n,t)}
      @pointerup=${n=>function(e,t,n){let r=s6;if(s6=null,r===null||r.andou||y3(e))return;if(r.caixa>=0){let t=c6;t?.[0]===r.caixa?h6(e,e=>C3(e,t),n):(u6=`Arraste a caixa para o lado em que ela deve ir.`,n());return}let i=v6(e,..._6(e,t));i===null||e.paredes.includes(i)||h6(e,e=>S3(e,i),n)||(u6=`O castor não chega lá: há caixa no caminho.`)}(e,n,t)}
      @pointercancel=${()=>{s6=null}}
    >
      ${function(e){return Array.from({length:e.largura*e.altura},(t,n)=>{let r=n%e.largura*n6,i=Math.floor(n/e.largura)*n6;return e.paredes.includes(n)?w`<rect class="ec__sombra" x=${r+1} y=${i+1} width="38" height="38" rx="8"></rect>
          <rect class="ec__pilar" x=${r+1} y=${i+1} width="38" height="33" rx="8"></rect>`:w`<rect class="ec__piso" ?data-par=${(n%e.largura+Math.floor(n/e.largura))%2==0}
          x=${r} y=${i} width="40" height="40"></rect>`})}(e)}
      ${e.alvos.map(t=>w`<g style=${`transform:${m6(e,t)}`}>${os}</g>`)}
      ${e.caixas.map((t,n)=>w`<g class="ec__caixa" data-caixa=${n} data-casa=${t} ?data-dica=${c6?.[0]===n}
            style=${`transform:${m6(e,t)}`}>${as(e.alvos.includes(t))}</g>`)}
      <g class="ec__castor" data-casa=${e.gente} style=${`transform:${m6(e,e.gente)}`}>${ss}</g>
      ${c6===null?T:w`<g class="ec__seta" style=${`transform:${m6(e,e.caixas[c6[0]])}`}>
              <g transform=${`rotate(${o6[c6[1]]}) translate(22 0)`}>${cs}</g></g>`}
    </svg>
    ${y3(e)?B(`Tudo no lugar!`,`Em ${A(e.segundos)}${d6?`, o seu melhor tempo`:``}. Foram ${a}, e ${e.feitas.length===e.minimo?`não dá com menos`:`dá com ${e.minimo}`}.`,`Jogar outra`,()=>p6(e.nivel,t),{jogo:`caixas`,texto:`Arrumei o depósito do Empurra-caixa no ${t6[e.nivel]}, com ${a}, em ${A(e.segundos)}.`}):C`<p class="jg__aviso jg__largura" role="status">${u6}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>g6(e,E3,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){l6??=F3(e),c6=I3(e,l6),u6=c6===null?`Daqui não há mais saída. Desfaça alguns empurrões e peça de novo.`:`Toque na caixa da seta, e o castor a empurra.`,e.dicas+=1,h3(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>g6(e,T3,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}(n,t)},esquecer:f6,bater:()=>{let e=m3();return e===null||y3(e)?!1:(e.segundos+=1,h3(e),!0)},tecla:(e,t)=>{let n=m3(),r=x1(e);return n===null||r===null?!1:(h6(n,e=>w3(e,r),t),!0)}},b6=`jogos_cobrinha_recordes`,x6={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function S6(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[M(n.length,t)]??-1}var C6=(e,t)=>Math.max(e*.55,e-t*3),w6={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},T6=`normal`,E6=null,D6=null;function O6(){D6?.parar(),E6=D6=null}function k6(e){D6?.parar(),E6={jogo:function(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:S6(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}(Math.random),parada:!0,sobra:0,recorde:!1},D6=Rv(t=>{let n=E6;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=C6(w6[T6][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,function(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=y1(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),i||e.estrela.passos<=0)&&(e.estrela=null),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=S6(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:S6(n,t),passos:40})}}(n.jogo,Math.random),n.jogo.morta&&(n.recorde=nl(b6,T6,n.jogo.pontos)),n.recorde&&I(),e())},()=>{E6!==null&&(E6.parada=!0),e()}),e()}function A6(e,t){E6===null||E6.jogo.morta||(E6.parada=!1,function(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==x6[n]&&e.fila.push(t)}(E6.jogo,e),t())}var j6=e=>[e%15+.5,Math.floor(e/15)+.5],M6=(e,t)=>w`<g transform=${`translate(${j6(e).join(` `)})`}>${t}</g>`,N6=w`<path class="cb__comida" d="M0 -0.22 C0.28 -0.42 0.48 -0.18 0.4 0.1 C0.32 0.4 0.14 0.44 0 0.36
    C-0.14 0.44 -0.32 0.4 -0.4 0.1 C-0.48 -0.18 -0.28 -0.42 0 -0.22 Z"></path>
  <path d="M0 -0.22 Q0 -0.38 0.08 -0.46" stroke="#7a3e12" stroke-width="0.09" fill="none" stroke-linecap="round"></path>
  <path d="M0.08 -0.36 q0.2 -0.18 0.32 -0.04 q-0.16 0.16 -0.32 0.04 Z" fill="#1f8a42"></path>
  <ellipse cx="-0.2" cy="-0.06" rx="0.07" ry="0.11" fill="#fff" opacity="0.65"></ellipse>`,P6=w`<path class="cb__estrela" d="M0 -0.5 L0.15 -0.17 L0.5 -0.14 L0.23 0.09 L0.32 0.44 L0 0.25 L-0.32 0.44
  L-0.23 0.09 L-0.5 -0.14 L-0.15 -0.17 Z"></path>`,F6={direita:0,baixo:90,esquerda:180,cima:270},I6={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){E6===null&&k6(e);let t=E6,n=t.jogo,r=function(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<S1||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}(t=>A6(t,e));return C`<main class="jg cb" data-jogo="cobrinha">
    ${L(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,w6[T6][0])}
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
      ${M6(n.comida,N6)} ${n.estrela===null?``:M6(n.estrela.casa,P6)}
      ${function(e,t){return w`<polyline class="cb__corpo" points=${e.map(e=>j6(e).join(`,`)).join(` `)}></polyline>
    ${e.map((e,t)=>t===0||t%2==1?``:w`<circle class="cb__mancha" cx=${j6(e)[0]} cy=${j6(e)[1]} r="0.17"></circle>`)}
    <g transform=${`translate(${j6(e[0]).join(` `)}) rotate(${F6[t]})`}>
      <ellipse class="cb__cabeca" rx="0.56" ry="0.5"></ellipse>
      ${[-.23,.23].map(e=>w`<circle cx="0.16" cy=${e} r="0.18" fill="#fff"></circle>
          <circle cx="0.22" cy=${e} r="0.09" fill="#231a33"></circle>`)}
    </g>`}(n.corpo,n.direcao)}
    </svg>
    ${n.morta?B(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>k6(e),{jogo:`cobrinha`,texto:`Fiz ${n.pontos} pontos na Cobrinha, e ela chegou a ${N(n.corpo.length,`casa`,`casas`)}.`}):C`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}(t):function(e){let t=j(b6);return R({jogo:`cobrinha`,classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(w6).map(n=>{let r=t[n];return{id:n,nome:w6[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>function(e,t){T6=e,O6(),b(`cobrinha/jogar`),t()}(n,e)}})})}(t),esquecer:O6,tecla:(e,t)=>{let n=x1(e);return n!==null&&(A6(n,t),!0)}},L6=`jogos_damas_partida`,R6=`jogos_damas_vitorias`,z6=()=>O(L6),eb=e=>k(L6,e),tb=e=>(Math.floor(e/8)+e)%2==1,nb=Array.from({length:64},(e,t)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,n])=>{let r=[],i=Math.floor(t/8)+e,a=t%8+n;for(;i>=0&&i<8&&a>=0&&a<8;)r.push(i*8+a),i+=e,a+=n;return r})),rb=e=>Math.sign(e);function ib(e,t,n,r,i,a){let o=e[t],s=Math.abs(o)===2?8:1,c=n=>n!==void 0&&(e[n]===0||n===t),l=!1;for(let u of nb[n]){let n=0;for(;n<s-1&&c(u[n]);)n+=1;let d=u[n];if(!(d===void 0||d===t||i.includes(d))&&rb(e[d])===-rb(o))for(let o=n+1;o<=n+s&&c(u[o]);o+=1){l=!0;let n=u[o];ib(e,t,n,[...r,n],[...i,d],a)}}!l&&i.length>0&&a.push({de:t,caminho:r,tomadas:i})}function ab(e,t){let n=[];for(let r=0;r<64;r+=1)rb(e[r])===t&&ib(e,r,r,[],[],n);if(n.length>0){let e=Math.max(...n.map(e=>e.tomadas.length));return n.filter(t=>t.tomadas.length===e)}let r=[];for(let n=0;n<64;n+=1){let i=e[n];if(rb(i)!==t)continue;let a=Math.abs(i)===2;nb[n].forEach((i,o)=>{if(a||o<2==(t===1))for(let t of a?i:i.slice(0,1)){if(e[t]!==0)break;r.push({de:n,caminho:[t],tomadas:[]})}})}return r}function ob(e,t){let n=[...e],r=n[t.de],i=t.caminho.at(-1);n[t.de]=0;for(let e of t.tomadas)n[e]=0;return n[i]=Math.floor(i/8)===(r>0?0:7)?rb(r)*2:r,n}var sb=e=>({modo:e,casas:Array.from({length:64},(e,t)=>tb(t)?t<24?-1:+(t>=40):0),vez:1,parados:0,estado:`jogando`,ultimo:[],historico:[]}),cb=`Pp.bB`,lb=e=>e.map(e=>cb[e+2]).join(``),ub=e=>[...e].map(e=>cb.indexOf(e)-2),db=-1e5,fb=e=>e===1?-1:1;function pb(e,t,n,r,i,a){if(a.nos+=1,a.nos>a.teto)return 0;let o=ab(e,t);if(o.length===0)return db-n;if(n<=0&&o[0]?.tomadas.length===0)return function(e,t){let n=0;for(let t=0;t<64;t+=1){let r=e[t];if(r===0)continue;let i=Math.floor(t/8),a=t%8,o=a>1&&a<6?3:0;if(Math.abs(r)===2)n+=rb(r)*(320+o);else{let e=r>0?7-i:i;n+=rb(r)*(100+e*3+o+(e===0?10:0))}}return n*t}(e,t);let s=-1/0;for(let c of o){let o=-pb(ob(e,c),fb(t),n-1,-i,-Math.max(r,s),a);if(o>s&&(s=o),s>=i)break}return s}function mb(e,t,n,r,i){let a=null,o=-1/0;for(let s of n){let n=-pb(ob(e,s),fb(t),r-1,-1/0,-o,i);if(i.nos>i.teto)return null;n>o&&([a,o]=[s,n])}return a}var hb=1/3,gb=25e3,_b=14,vb={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},yb=600,bb=[],xb;function Sb(){bb=[],clearTimeout(xb),xb=void 0}function Cb(e,t){eb(sb(e)),Sb(),b(`damas/jogar`),t()}var wb=e=>e.modo!==`dupla`&&e.vez!==1;function Tb(e,t,n){if(bb=[],N1(...t.tomadas.map(e=>document.querySelector(`.dm__casa[data-i="${e}"] .dm__peca`))),function(e,t){if(e.estado!==`jogando`)return;let n=Math.abs(e.casas[t.de])===2;e.historico.push({casas:lb(e.casas),parados:e.parados,vez:e.vez,ultimo:e.ultimo}),e.casas=ob(e.casas,t),e.parados=n&&t.tomadas.length===0?e.parados+1:0,e.ultimo=[t.de,...t.caminho],e.vez=e.vez===1?-1:1;let r=lb(e.casas),i=e.historico.filter(t=>t.casas===r&&t.vez===e.vez).length;ab(e.casas,e.vez).length===0?e.estado=e.vez===1?`pretas`:`brancas`:(e.parados>=40||i>=2)&&(e.estado=`empate`)}(e,t),e.estado===`brancas`&&e.modo!==`dupla`){let t=j(R6);k(R6,{...t,[e.modo]:(t[e.modo]??0)+1})}(e.estado===`brancas`||e.estado===`pretas`&&e.modo===`dupla`)&&I(),eb(e),n()}var Eb=e=>e.filter(e=>e.de===bb[0]&&bb.slice(1).every((t,n)=>e.caminho[n]===t)),Db=C`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
  <path d="M12 76 L6 28 L31 49 L50 16 L69 49 L94 28 L88 76 Z M14 82 H86 V92 H14 Z"></path>
</svg>`,Ob=e=>`${Math.abs(e)===2?`dama`:`pedra`} ${e>0?`branca`:`preta`}`,kb=e=>`${`abcdefgh`[e%8]??``}${8-Math.floor(e/8)}`,Ab={id:`damas`,nome:`Damas`,frase:`Contra o aparelho, em três níveis, ou entre duas pessoas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?z6():null;return n===null?function(e){let t=z6(),n=j(R6);return R({jogo:`damas`,classe:`dm`,nome:`Damas`,regra:`Ande na diagonal e tome as peças do outro pulando por cima. Tomar é obrigatório, e sempre o maior número de peças; a pedra toma também para trás. Quem chega ao outro lado vira dama e corre a diagonal inteira.`,continuar:t!==null&&t.estado===`jogando`&&t.historico.length>0?{href:`#/damas/jogar`,texto:`Continuar: ${vb[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(vb).map(t=>{let r=n[t]??0,i=r===0?`o aparelho`:N(r,`vitória`,`vitórias`);return{id:t,nome:vb[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>Cb(t,e)}})})}(t):function(e,t){{let n=e,r=t;n.estado===`jogando`&&wb(n)&&xb===void 0&&(xb=setTimeout(()=>{if(xb=void 0,n.modo===`dupla`)return;let e=function(e,t,n,r){let i=ab(e,t);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<hb)return o[0]??null;let s={nos:0,teto:gb};if(n!==`dificil`)return mb(e,t,o,n===`facil`?2:4,s);let c=o[0]??null;for(let n=2;n<=_b;n+=1){let r=mb(e,t,o,n,s);if(r===null)break;c=r}return c}(n.casas,n.vez,n.modo,Math.random);e!==null&&Tb(n,e,r)},yb))}let n=e.estado===`jogando`,r=n&&!wb(e)?ab(e.casas,e.vez):[],i=new Set(r.map(e=>e.de)),a=new Set(bb.length===0?[]:Eb(r).map(e=>e.caminho[bb.length-1])),o=t=>e.casas.filter(e=>Math.sign(e)===t).length;return C`<main class="jg dm" data-jogo="damas">
    ${L(`#/damas`,`Menu`,vb[e.modo],`${o(1)} × ${o(-1)}`)}
    <div class="dm__tabuleiro" role="group" aria-label="O tabuleiro">
      ${e.casas.map((n,r)=>{if(!tb(r))return C`<span class="dm__casa"></span>`;let o=a.has(r),s=o?`pode pousar`:n===0?`vazia`:Ob(n);return C`<button
          type="button"
          class="dm__casa dm__casa--escura"
          aria-label=${`${kb(r)}: ${s}`}
          aria-pressed=${bb[0]===r}
          data-i=${r}
          ?data-pode=${i.has(r)&&bb.length===0}
          ?data-alvo=${o}
          ?data-trilha=${bb.includes(r)}
          ?data-ultimo=${e.ultimo.includes(r)}
          @click=${()=>function(e,t,n){if(e.estado!==`jogando`||wb(e))return;let r=ab(e.casas,e.vez),i=bb.length-1,a=i<0?[]:Eb(r).filter(e=>e.caminho[i]===t),o=a[0];if(o!==void 0){if(a.length===1||o.caminho.length===bb.length){Tb(e,o,n);return}bb=[...bb,t]}else bb=r.some(e=>e.de===t)?bb.length===1&&bb[0]===t?[]:[t]:[];n()}(e,r,t)}
        >
          ${n===0?T:function(e,t){let n=e.casas[t],r=e.ultimo[0],i=r!==void 0&&e.ultimo.at(-1)===t;return C`<span
    class="dm__peca"
    style=${`--dx:${i?r%8-t%8:0};--dy:${i?Math.floor(r/8)-Math.floor(t/8):0}`}
    ?data-preta=${n<0}
    ?data-chegou=${i}
    >${Math.abs(n)===2?Db:T}</span
  >`}(e,r)}
        </button>`})}
    </div>
    ${n?C`<p class="jg__aviso jg__largura" role="status">
            ${function(e,t){if(wb(e))return`O aparelho está pensando…`;let n=e.modo===`dupla`?`A vez é das ${e.vez===1?`brancas`:`pretas`}.`:`A sua vez.`;return bb.length>1?`A tomada continua: toque na próxima casa.`:t?`${n} É obrigatório tomar.`:n}(e,(r[0]?.tomadas.length??0)>0)}
          </p>`:function(e,t){let[n,r]=e.estado===`empate`?[`Empate`,`A partida parou de andar.`]:e.modo===`dupla`?[`As ${e.estado} ganharam!`,`O outro lado ficou sem lance.`]:e.estado===`brancas`?[`Você ganhou!`,`No ${vb[e.modo]}.`]:[`O aparelho ganhou`,`Desfazer volta o último lance, para tentar outro caminho.`];return B(n,r,`Jogar outra`,()=>Cb(e.modo,t),e.estado===`brancas`&&e.modo!==`dupla`?{jogo:`damas`,texto:`Ganhei do aparelho nas Damas, no ${vb[e.modo]}.`}:null)}(e,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{Sb(),function(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.casas=ub(t.casas),e.parados=t.parados,e.vez=t.vez,e.ultimo=t.ultimo,e.estado=`jogando`,e.modo===`dupla`||e.vez===1))return}}(e),eb(e),t()},{desligado:e.historico.length===0||e.estado===`brancas`})}
    </div>
  </main>`}(n,t)},esquecer:Sb},jb=`jogos_domino_partida`,Mb=`jogos_domino_jogadores`,Nb=`jogos_domino_vitorias`,Pb=()=>O(jb),Fb=e=>k(jb,e),Ib=7,Lb={simples:1,carroça:2,"lá-e-lô":3,cruzada:4,trancada:1},Rb=Array.from({length:7},(e,t)=>Array.from({length:7-t},(e,n)=>[t,t+n])).flat(),zb=e=>e%2,e8=(e,t)=>e[0]===t[0]&&e[1]===t[1]||e[0]===t[1]&&e[1]===t[0],t8=e=>e[0]===e[1],n8=e=>e.reduce((e,[t,n])=>e+t+n,0),r8=e=>{let t=e.mesa[0],n=e.mesa.at(-1);return t===void 0||n===void 0?null:[t[0],n[1]]};function i8(e,t=e.maos[e.vez]){if(e.fim!==null)return[];let n=r8(e);if(n===null){let{saida:n}=e;return(n===null?t:t.filter(e=>e8(e,n))).map(e=>({pedra:e,ponta:`direita`}))}let[r,i]=n,a=e.esquerda<e.mesa.length-1-e.esquerda?`esquerda`:`direita`;return t.flatMap(e=>{if(r===i)return e.includes(r)?[{pedra:e,ponta:a}]:[];let t=[];return e.includes(r)&&t.push({pedra:e,ponta:`esquerda`}),e.includes(i)&&t.push({pedra:e,ponta:`direita`}),t})}var a8=e=>{e.vez=(e.vez+1)%e.maos.length};function o8(e,{pedra:t,ponta:n}){let r=r8(e),i=e.maos[e.vez];i.splice(i.findIndex(e=>e8(e,t)),1);let[a,o]=t;r===null?e.mesa.push(t):n===`direita`?e.mesa.push(a===r[1]?t:[o,a]):(e.mesa.unshift(o===r[0]?t:[o,a]),e.esquerda+=1),e.lances.push({quem:e.vez,pedra:t,ponta:n}),i.length===0?e.fim={batida:function(e,t){let n=t!==null&&e.includes(t[0])&&e.includes(t[1]);return t8(e)?n?`cruzada`:`carroça`:n?`lá-e-lô`:`simples`}(t,r),quem:e.vez,lado:zb(e.vez)}:a8(e)}function s8(e){if(e.fim===null||e.fim.lado===null)return;let t=e.fim.lado;e.placar[t]+=Lb[e.fim.batida]}var c8=e=>e.placar.some(e=>e>=6);function l8(e,t){return i8(e).some(e=>e.ponta===t.ponta&&e8(e.pedra,t.pedra))?(o8(e,t),s8(e),!0):!1}function u8(e){if(e.fim!==null||i8(e).length>0)return!1;let t=e.vez,n=e.maos[t],r=0;for(;e.monte.length>0&&i8(e).length===0;)n.push(e.monte.pop()),r+=1;if(r>0&&e.lances.push({quem:t,comprou:r}),i8(e).length>0)return!0;e.lances.push({quem:t,passou:!0}),a8(e);let i=e.lances.filter(e=>!(`comprou`in e)).slice(-e.maos.length);return i.length===e.maos.length&&i.every(e=>`passou`in e)&&function(e){let t=[0,0];e.maos.forEach((e,n)=>{t[zb(n)]=t[zb(n)]+n8(e)});let[n,r]=t;e.fim={batida:`trancada`,quem:null,lado:n===r?null:n<r?0:1}}(e),!0}function d8(e){return u8(e)?(s8(e),!0):!1}var f8=e=>(t8(e)?100:0)+e[0]+e[1]+e[1]/10;function p8(e,t,n){let r=rl(Rb,n),i=Array.from({length:e},(e,t)=>r.slice(t*Ib,(t+1)*Ib)),a=i.flat().reduce((e,t)=>f8(t)>f8(e)?t:e);return{maos:i,monte:r.slice(e*Ib),mesa:[],esquerda:0,vez:t??i.findIndex(e=>e.includes(a)),lances:[],saida:t===null?a:null,fim:null}}function m8(e,t,{pedra:n,ponta:r}){let i=r8(e),[a,o]=n,s=i?.[r===`direita`?0:1],c=i?.[+(r===`direita`)],l=c===void 0||a===c?o:a,u=t.filter(e=>!e8(e,n)&&(e.includes(l)||s!==void 0&&e.includes(s))).length;return(t8(n)?4+a/3:0)+(a+o)/4+u*1.5}function h8(e,t,n){let r=e.maos[e.vez],i=t[0],a=-1/0;for(let o of t){let t=m8(e,r,o)+n();t<=a||(a=t,i=o)}return i}function g8(e,t,n){let r=e.vez,i=e.maos.map((e,t)=>t===r?0:e.length),a=e.maos.map((e,t)=>t===r?[...e]:[]),o=[],s=rl([...e.maos.flatMap((e,t)=>t===r?[]:e),...e.monte],n),c=e=>i.flatMap((n,r)=>n>0&&!e.some(e=>t[r]?.has(e))?[r]:[]),l=s.map(e=>({pedra:e,n:c(e).length})).sort((e,t)=>e.n-t.n),u=e.monte.length,d=[];for(let{pedra:e}of l){let t=c(e),r=t.reduce((e,t)=>e+i[t],0),s=M(r+u,n);if(r+u===0){d.push(e);continue}if(s>=r){o.push(e),--u;continue}let l=s,f=t.find(e=>(l-=i[e])<0);a[f].push(e),i[f]=i[f]-1}for(let e of d){let t=i.findIndex(e=>e>0);t<0?o.push(e):(a[t].push(e),i[t]=i[t]-1)}return{...e,maos:a,monte:o,mesa:[...e.mesa],lances:[...e.lances]}}var _8=e=>({...e,maos:e.maos.map(e=>[...e]),monte:[...e.monte],mesa:[...e.mesa],lances:[...e.lances]}),v8=60,y8=6,b8=3;function x8(e,t){let n=t,r=0,i=1,a=0;return e.map(e=>{let t=t8(e)?1:2;if(a===0&&i*n+t<=y8){let a={pedra:e,x:n+i*t/2,y:r,giro:(i>0?0:180)+(t8(e)?90:0)};return n+=i*t,a}let o={pedra:e,x:n+i/2,y:r+.5+a*2,giro:90};return(a+=1)===2&&(a=0,r+=b8,i=-i),o})}function S8({mesa:e,esquerda:t}){let n=e[t];if(n===void 0)return[];let r=t8(n),i=r?.5:1;return[...x8(e.slice(0,t).reverse().map(([e,t])=>[t,e]),i).map(({pedra:[e,t],x:n,y:r,giro:i})=>({pedra:[t,e],x:-n,y:-r,giro:i})).reverse(),{pedra:n,x:0,y:0,giro:r?90:0},...x8(e.slice(t+1),i)]}function C8({x:e,y:t,giro:n}){let[r,i]=n%180==0?[2,1]:[1,2];return[e-r/2,t-i/2,r,i]}var w8={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},T8=[{nome:`Gato`,artigo:`O`,cara:Oa},{nome:`Cachorro`,artigo:`O`,cara:ka},{nome:`Coruja`,artigo:`A`,cara:Aa}],E8={simples:`Batida simples`,carroça:`Batida de carroça`,"lá-e-lô":`Batida lá-e-lô, com a pedra que servia nas duas pontas`,cruzada:`Batida cruzada, com a carroça que servia nas duas pontas`,trancada:`Ninguém mais tinha pedra que servisse`},D8=900,O8=null,k8;function A8(){O8=null,clearTimeout(k8),k8=void 0}function j8(e,t,n){Fb(function(e,t,n){return{...p8(t,null,n),nivel:e,jogadores:t,placar:[0,0]}}(e,t,Math.random)),A8(),b(`domino/jogar`),n()}var M8=e=>T8[e-1],N8=e=>`${M8(e).artigo} ${M8(e).nome}`,P8=([e,t])=>`${e} e ${t}`;function F8(e,t){if(O8=null,c8(e)&&e.fim?.lado===0){let t=j(Nb),n=`${e.jogadores}-${e.nivel}`;k(Nb,{...t,[n]:(t[n]??0)+1}),I()}Fb(e),t()}function I8(e,t,n){e.vez===0&&l8(e,t)&&F8(e,n)}var L8=({x:e,y:t,giro:n})=>`translate(${e} ${t}) rotate(${n}) scale(0.02)`,R8=([e,t])=>`${Math.min(e,t)}-${Math.max(e,t)}`,z8={id:`domino`,nome:`Dominó`,frase:`Contra o Gato, ou em dupla com o Cachorro.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?Pb():null;return n===null?function(e){let t=Pb(),n=O(Mb)===4?4:2,r=j(Nb);return R({jogo:`domino`,classe:`do`,nome:`Dominó`,regra:`Encoste a pedra na ponta de número igual e acabe com as suas primeiro. Ganha quem chega a 6 pontos: a batida simples vale 1, a de carroça 2, a lá-e-lô 3 e a cruzada 4.`,continuar:t!==null&&!c8(t)&&t.lances.length>0?{href:`#/domino/jogar`,texto:`Continuar: ${w8[t.nivel]}, ${t.placar[0]} × ${t.placar[1]}`}:null,antes:C`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="do__quantos jg__largura">
        ${[{n:2,texto:`Dois`,detalhe:`contra o Gato`},{n:4,texto:`Quatro`,detalhe:`você e o Cachorro`}].map(({n:t,texto:r,detalhe:i})=>C`<button
              type="button"
              class="jg__botao"
              data-jogadores=${t}
              aria-pressed=${n===t}
              @click=${()=>{(e=>k(Mb,e))(t),e()}}
            >
              ${r}<small>${i}</small>
            </button>`)}
      </div>`,escolhas:Object.keys(w8).map(t=>{let i=r[`${n}-${t}`]??0;return{id:t,nome:w8[t],detalhe:i===0?`nenhuma vitória`:N(i,`vitória`,`vitórias`),escolher:()=>j8(t,n,e)}})})}(t):function(e,t){{let n=e,r=t;n.fim===null&&n.vez!==0&&k8===void 0&&(k8=setTimeout(()=>{k8=void 0;let e=function(e,t,n){let r=i8(e);return r.length===0?null:r.length===1?r[0]:t===`facil`?r[M(r.length,n)]:t===`medio`?h8(e,r,n):function(e,t,n){let r=zb(e.vez),i=function(e){let t=e.maos.map(()=>new Set),n={pontas:null};for(let r of e.lances){if(`pedra`in r){let[e,t]=r.pedra;n.pontas===null?n.pontas=[e,t]:r.ponta===`direita`?n.pontas[1]=e===n.pontas[1]?t:e:n.pontas[0]=t===n.pontas[0]?e:t;continue}let e=t[r.quem];`comprou`in r&&e.clear();for(let t of n.pontas??[])e.add(t)}return t}(e),a=t.map(()=>0);for(let o=0;o<v8;o+=1){let o=g8(e,i,n);t.forEach((e,t)=>{let i=_8(o);for(o8(i,e);i.fim===null;){let e=i8(i);e.length===0?u8(i):o8(i,h8(i,e,n))}let{lado:s,batida:c}=i.fim;s!==null&&(a[t]=a[t]+(s===r?1:-1)*Lb[c])})}return t[a.indexOf(Math.max(...a))]}(e,r,n)}(n,n.nivel,Math.random);e===null?d8(n):l8(n,e),F8(n,r)},D8))}let n=e.fim===null&&e.vez===0&&i8(e).length===0,r=e.monte.length>0;return C`<main class="jg do" data-jogo="domino">
    ${L(`#/domino`,`Menu`,`${e.placar[0]} × ${e.placar[1]}`,`até 6`)}
    <ul class="do__cadeiras jg__largura">
      ${e.maos.slice(1).map((t,n)=>function(e,t){let{nome:n,cara:r}=M8(t),i=e.maos[t],a=function(e,t){if(e.fim!==null)return e.fim.quem===t?`Bati!`:``;let n=e.lances.findLast(e=>e.quem===t);if(n===void 0||e.vez===t)return``;if(`passou`in n)return`Passei`;let r=e.lances.at(e.lances.lastIndexOf(n)-1);return r!==void 0&&`comprou`in r&&r.quem===t?`Comprei ${r.comprou}`:``}(e,t);return C`<li
    class="do__cadeira"
    data-quem=${t}
    data-pedras=${i.length}
    aria-current=${e.fim===null&&e.vez===t?`true`:T}
  >
    <svg viewBox="-42 -42 84 76" aria-hidden="true">${r}</svg>
    <span>
      <strong>${n}</strong>
      <small
        >${e.fim===null?N(i.length,`pedra`,`pedras`):N(n8(i),`ponto`,`pontos`)}${zb(t)===0?`, parceiro`:``}</small
      >
    </span>
    ${a===``?T:C`<em class="do__balao">${a}</em>`}
  </li>`}(e,n+1))}
    </ul>
    ${function(e,t){let n=S8(e),r=e.lances.findLast(e=>`pedra`in e),i=O8===null||e.vez!==0?[]:i8(e).filter(e=>O8!==null&&e8(e.pedra,O8)).flatMap(t=>{let n=function(e,t,n){let[r,i]=t;if(n===`direita`){let n=e.mesa.at(-1)?.[1]===r||e.mesa.length===0?t:[i,r];return S8({mesa:[...e.mesa,n],esquerda:e.esquerda}).at(-1)}return S8({mesa:[e.mesa[0]?.[0]===i?t:[i,r],...e.mesa],esquerda:e.esquerda+1})[0]}(e,t.pedra,t.ponta);return n===void 0?[]:[{jogada:t,lugar:n}]});return C`<svg
    class="do__mesa"
    viewBox=${function(e){let t=e.map(C8),n=Math.min(-6,...t.map(([e])=>e))-.5,r=Math.max(y8,...t.map(([e,,t])=>e+t))+.5,i=Math.min(-3,...t.map(([,e])=>e))-.5,a=Math.max(3,...t.map(([,e,,t])=>e+t))+.5;return`${n} ${i} ${r-n} ${a-i}`}([...n,...i.map(({lugar:e})=>e)])}
    role="group"
    aria-label=${e.mesa.length===0?`A mesa, vazia.`:`A mesa: ${N(e.mesa.length,`pedra`,`pedras`)}, com as pontas ${e.mesa[0]?.[0]} e ${e.mesa.at(-1)?.[1]}.`}
    data-pedras=${e.mesa.length}
  >
    ${N2(n,({pedra:e})=>R8(e),e=>w`<g class="do__posta"
        ?data-ultima=${r!==void 0&&`pedra`in r&&e8(r.pedra,e.pedra)}
        ><g transform=${L8(e)}>${fs(e.pedra)}</g></g>`)}
    ${i.map(({jogada:n,lugar:r})=>{let[i,a,o,s]=C8(r);return w`<g class="do__ponta" role="button" tabindex="0" data-ponta=${n.ponta}
        aria-label=${`Pôr na ponta da ${n.ponta}`}
        @click=${()=>I8(e,n,t)}
        @keydown=${r=>{(r.key===`Enter`||r.key===` `)&&(r.preventDefault(),I8(e,n,t))}}>
        <g transform=${L8(r)}>${fs(r.pedra)}</g>
        <rect x=${i-.12} y=${a-.12} width=${o+.24} height=${s+.24} rx="0.28"></rect></g>`})}
  </svg>`}(e,t)} ${function(e,t){let n=e.maos[0],r=e.vez===0?i8(e).map(e=>R8(e.pedra)):[];return C`<div class="do__mao jg__largura" style=${`--colunas:${n.length<=7?n.length:Math.ceil(n.length/2)}`} role="group" aria-label="A sua mão">
    ${n.map(n=>{let i=r.includes(R8(n));return C`<button
        type="button"
        class="do__pedra"
        data-pedra=${R8(n)}
        aria-label=${`Pedra ${P8(n)}${i?`, serve`:``}`}
        aria-pressed=${O8!==null&&e8(O8,n)}
        ?data-serve=${i}
        ?disabled=${!i}
        @click=${()=>function(e,t,n){if(e.vez!==0)return;let r=i8(e).filter(e=>e8(e.pedra,t)),i=r[0];if(r.length===1&&i!==void 0){I8(e,i,n);return}let a=O8!==null&&e8(O8,t);O8=r.length===0||a?null:t,n()}(e,n,t)}
      >
        <svg viewBox="-26 -51 52 102" aria-hidden="true">
          <g transform="rotate(90)">${fs(n)}</g>
        </svg>
      </button>`})}
  </div>`}(e,t)}
    ${e.fim===null?C`<p class="jg__aviso jg__largura" role="status">${e.vez===0?O8===null?n?e.monte.length>0?`Nenhuma pedra sua serve: compre do monte.`:`Nenhuma pedra sua serve: passe a vez.`:e.mesa.length===0?e.saida===null?`Você sai, com a pedra que quiser.`:`Você sai, com a pedra ${P8(e.saida)}.`:`A sua vez.`:`Ela serve nas duas pontas: toque na que você quer.`:`${N8(e.vez)} está pensando…`}</p>
            <div class="jg__acoes jg__largura">
              ${z(`comprar`,e.jogadores===4||!r?`Passar`:`Comprar (${e.monte.length} no monte)`,()=>{d8(e)&&F8(e,t)},{desligado:!n,icone:r?`subir`:`passar`})}
            </div>`:function(e,t){let{batida:n,quem:r,lado:i}=e.fim,a=e.jogadores===4,o=i===0,s=i===null?`As mãos empataram, e ninguém marcou.`:`${N(Lb[n],`ponto`,`pontos`)} para ${o?a?`a sua dupla`:`você`:a?`a outra dupla`:`o Gato`}.`,c=r===null?`Mesa trancada`:r===0?`Você bateu`:`${N8(r)} bateu`;return c8(e)?B(o?a?`A sua dupla ganhou!`:`Você ganhou!`:a?`A outra dupla ganhou`:`O Gato ganhou`,`${c}: ${s} A partida ficou em ${e.placar[0]} a ${e.placar[1]}.`,`Jogar outra`,()=>j8(e.nivel,e.jogadores,t),o?{jogo:`domino`,texto:`Ganhei ${a?`em dupla com o Cachorro`:`do Gato`} no Dominó, no ${w8[e.nivel]}: ${e.placar[0]} a ${e.placar[1]}.`}:null):B(r===0?`${c}!`:c,`${E8[n]}. ${s}`,`Próxima rodada`,()=>{Fb(function(e,t){let n=e.fim?.quem??null;return{...p8(e.jogadores,n,t),nivel:e.nivel,jogadores:e.jogadores,placar:e.placar}}(e,Math.random)),t()})}(e,t)}
  </main>`}(n,t)},esquecer:A8},ex={logica:{nome:`Lógica`,detalhe:`quem sabe o quê`},matematica:{nome:`Matemática`,detalhe:`a conta que engana`},fisica:{nome:`Física`,detalhe:`o que acontece`},acaso:{nome:`Acaso`,detalhe:`qual é a chance`}},tx=[{id:`retrato`,tema:`logica`,peso:1,nome:`O retrato na parede`,texto:[`Um homem para diante de um retrato e diz: “Não tenho irmãos nem irmãs. E o pai deste homem é filho do meu pai.”`,`Quem está no retrato?`],resposta:{tipo:`escolha`,opcoes:[`Ele mesmo`,`O pai dele`,`O filho dele`,`Um sobrinho`],certa:2},pistas:[`Comece pelo fim da frase: quem é “filho do meu pai”, para quem não tem irmãos?`,`O filho do pai dele é ele mesmo. Troque isso na frase e leia de novo.`],porque:`Sem irmãos, o “filho do meu pai” só pode ser quem fala. A frase fica “o pai deste homem sou eu”: no retrato está o filho dele.`},{id:`cabra`,tema:`logica`,peso:1,nome:`O lobo, a cabra e a couve`,texto:[`Um barqueiro precisa passar para a outra margem um lobo, uma cabra e uma couve. No barco cabem ele e mais um só.`,`Sem ele por perto, o lobo come a cabra, e a cabra come a couve.`,`Quantas travessias, no mínimo, ele faz para passar tudo inteiro? Cada ida conta uma, e cada volta também.`],resposta:{tipo:`numero`,valor:7,unidade:`travessias`},pistas:[`A primeira a ir é a cabra: o lobo não come couve.`,`Quem já passou também pode voltar. Traga a cabra de volta quando levar o segundo.`],porque:`Leva a cabra, volta só, leva o lobo, traz a cabra, leva a couve, volta só e leva a cabra. São 7, e o segredo é aceitar que a cabra ande para trás uma vez.`},{id:`rotulos`,tema:`logica`,peso:1,nome:`Três caixas, três mentiras`,texto:[`Três caixas fechadas: uma só com maçãs, uma só com laranjas, e uma com as duas misturadas. Cada uma tem um rótulo, e todos os três estão errados.`,`Você pode pedir uma fruta de qualquer caixa, sem olhar para dentro dela.`,`Quantas frutas, no mínimo, é preciso tirar para acertar os três rótulos?`],resposta:{tipo:`numero`,valor:1,unidade:``},pistas:[`O que você já sabe da caixa em que está escrito “misturadas”?`,`Ela não é a das misturadas: tudo nela é de uma fruta só. Tire dali.`],porque:`Uma basta, tirada da caixa “misturadas”. Como o rótulo mente, ela é de uma fruta só: se saiu maçã, é a das maçãs. A que diz “laranjas” não é de laranjas nem de maçãs, e fica com as misturadas; a última fica com as laranjas.`},{id:`interruptores`,tema:`logica`,peso:1,nome:`A lâmpada do sótão`,texto:[`No térreo há três interruptores, e só um deles acende a lâmpada do sótão, uma daquelas antigas, de filamento. De baixo não se vê a luz.`,`Você mexe nos interruptores como quiser e depois sobe para olhar.`,`Quantas vezes, no mínimo, é preciso subir para ter certeza de qual é o certo?`],resposta:{tipo:`numero`,valor:1,unidade:``},pistas:[`Aceso ou apagado são só duas respostas, e são três interruptores. O que mais uma lâmpada conta?`,`Uma lâmpada de filamento que ficou acesa por dez minutos continua quente depois de apagada.`],porque:`Uma. Ligue o primeiro, espere dez minutos, desligue-o, ligue o segundo e suba. Acesa, é o segundo; apagada e quente, o primeiro; apagada e fria, o terceiro.`},{id:`nove-moedas`,tema:`logica`,peso:2,nome:`Nove moedas`,texto:[`De nove moedas iguais à vista, uma é falsa e pesa um pouco mais. Você tem uma balança de dois pratos, sem pesos.`,`Quantas pesagens bastam para achar a falsa, sem contar com a sorte?`],resposta:{tipo:`numero`,valor:2,unidade:`pesagens`},pistas:[`Uma pesagem tem três resultados, e não dois: um prato desce, o outro desce, ou ficam iguais.`,`Separe em três montes de três.`],porque:`Duas. Pese três contra três: se um prato desce, a falsa está nele; se ficam iguais, está nas três de fora. Com essas três, pese uma contra uma, e o raciocínio se repete.`},{id:`aniversario`,tema:`logica`,peso:2,nome:`Anteontem eu tinha 25`,texto:[`Alguém diz, sem mentir: “Anteontem eu tinha 25 anos, e no ano que vem vou fazer 28.”`,`Em que dia essa pessoa faz aniversário?`],resposta:{tipo:`escolha`,opcoes:[`30 de dezembro`,`31 de dezembro`,`1º de janeiro`,`29 de fevereiro`],certa:1},pistas:[`De 25 a 28 são três aniversários. Entre “anteontem” e “no ano que vem” não cabe tanto tempo, a não ser num dia especial.`,`E se ela disse isso em 1º de janeiro?`],porque:`Ela fala em 1º de janeiro e faz anos em 31 de dezembro. Anteontem, dia 30, tinha 25; ontem fez 26; em dezembro deste ano faz 27; e no do ano que vem, 28.`},{id:`cartas`,tema:`logica`,peso:2,nome:`Quais cartas virar?`,texto:[`Cada carta tem uma letra de um lado e um número do outro. Na mesa estão quatro, e você vê: A, K, 4 e 7.`,`Alguém garante: “Toda carta com vogal tem um número par do outro lado.”`,`Quais cartas é preciso virar, e só elas, para saber se é verdade?`],resposta:{tipo:`escolha`,opcoes:[`Só a A`,`A e 4`,`A e 7`,`As quatro`],certa:2},pistas:[`Procure o que desmente a frase, e não o que combina com ela.`,`O que só a desmente é uma vogal com um ímpar atrás. Em quais das quatro isso pode estar?`],porque:`A carta A, que pode ter um ímpar atrás, e a 7, que pode ter uma vogal. A 4 não serve para nada: a frase não diz que só vogal tem par. Quase todo mundo vira a 4, porque a cabeça gosta de confirmar e esquece de tentar desmentir.`},{id:`porteiros`,tema:`logica`,peso:2,nome:`Os dois porteiros`,texto:[`Duas portas, e um porteiro em cada uma. Só uma dá no jardim. Um dos porteiros sempre diz a verdade e o outro sempre mente, e você não sabe qual é qual.`,`Você faz uma pergunta só, a um deles.`,`Qual delas resolve?`],resposta:{tipo:`escolha`,opcoes:[`“Você diz a verdade?”`,`“Qual porta dá no jardim?”`,`“Qual porta o outro me diria que dá no jardim?”`,`“O outro é o que mente?”`],certa:2},pistas:[`A boa pergunta tem a mesma resposta nos dois casos: não importa com quem você falou.`,`Faça a verdade e a mentira passarem pela mesma frase. Uma verdade e uma mentira juntas sempre dão uma mentira.`],porque:`O sincero conta a mentira do outro; o mentiroso mente sobre a verdade do outro. Nos dois casos apontam a porta errada, e você entra pela outra.`},{id:`chapeus`,tema:`logica`,peso:2,nome:`Três chapéus em fila`,texto:[`De uma caixa com três chapéus brancos e dois pretos, põe-se um na cabeça de cada um de três hóspedes em fila. Cada um só vê os chapéus de quem está à frente.`,`O de trás, que vê dois, diz: “Não sei a cor do meu.” O do meio, que vê um, diz: “Eu também não.” O da frente, que não vê nenhum, diz: “Pois eu sei.”`,`De que cor é o chapéu do da frente?`],resposta:{tipo:`escolha`,opcoes:[`Branco`,`Preto`,`Não dá para saber`],certa:0},pistas:[`Quando é que o de trás saberia? Só se visse os dois pretos.`,`O do meio ouviu isso: ele sabe que um dos dois, ao menos, é branco. Se visse um preto à frente, o que diria?`],porque:`Branco. O de trás não viu dois pretos, então um dos da frente é branco. Se o da frente fosse preto, o do meio saberia que o dele era o branco. Como não soube, o da frente é branco: o “não sei” dos outros também é informação.`},{id:`ponte`,tema:`logica`,peso:3,nome:`A ponte e a lanterna`,texto:[`De noite, quatro hóspedes querem atravessar uma ponte estreita. Passam no máximo dois por vez, e quem passa precisa da lanterna: só há uma, e alguém tem de trazê-la de volta.`,`A Raposa atravessa em 1 minuto, o Macaco em 2, a Coruja, a pé, em 5, e a Tartaruga em 10. Dois juntos andam no passo do mais lento.`,`Em quantos minutos, no mínimo, os quatro passam?`],resposta:{tipo:`numero`,valor:17,unidade:`minutos`},pistas:[`Mandar a Raposa acompanhar cada um dá 19. Dá para fazer melhor.`,`Os dois lentos devem passar juntos, e do outro lado já tem de haver alguém ligeiro para trazer a lanterna.`],porque:`Raposa e Macaco vão (2), a Raposa volta (1), Coruja e Tartaruga vão (10), o Macaco volta (2), Raposa e Macaco vão (2): 17. Juntar os dois lentos esconde os 5 dentro dos 10.`},{id:`farinha`,tema:`logica`,peso:3,nome:`Farinha na testa`,texto:[`Três cozinheiros, todos ótimos de raciocínio, estão com farinha na testa. Cada um vê a dos outros, mas não a própria, e ninguém comenta.`,`A dona da casa entra e diz: “Pelo menos um de vocês está com farinha na testa.” Depois pergunta, uma vez por minuto: “Quem já sabe que está?” Eles respondem todos ao mesmo tempo.`,`Em qual pergunta os três levantam a mão?`],resposta:{tipo:`numero`,valor:3,unidade:`ª pergunta`},pistas:[`Comece pequeno: com um só sujo, quando ele levantaria a mão? E com dois?`,`Com dois sujos, cada um espera que o outro levante na primeira. Como ele não levanta, os dois entendem, na segunda.`],porque:`Na terceira. Cada um pensa: “Se eu estivesse limpo, os outros dois se entenderiam na segunda pergunta.” Ninguém levantou a mão na segunda, logo ele não está limpo. A dona da casa disse o que todos já viam, mas agora cada um sabe que os outros também sabem.`},{id:`doze-moedas`,tema:`logica`,peso:3,nome:`Doze moedas`,texto:[`De doze moedas, uma é falsa, e desta vez não se sabe se ela é mais leve ou mais pesada. A balança tem dois pratos, sem pesos.`,`Quantas pesagens, no mínimo, bastam para achar a falsa e dizer se ela é leve ou pesada?`],resposta:{tipo:`numero`,valor:3,unidade:`pesagens`},pistas:[`Conte as respostas possíveis: doze moedas, leve ou pesada, são 24. Cada pesagem separa no máximo em três.`,`Duas pesagens separam no máximo 9 casos. Comece com quatro contra quatro.`],porque:`Três: 3 × 3 × 3 são 27 resultados, e cabem os 24 casos. Pese quatro contra quatro. Se igualam, a falsa está nas outras quatro, e três delas contra três boas resolvem. Se não, troque moedas de prato na segunda: o que a balança faz diz quem a desequilibra.`}],nx=[{id:`caderno`,tema:`matematica`,peso:1,nome:`O caderno e a caneta`,texto:[`Um caderno de capa de couro e uma caneta custam, juntos, 110 reais. O caderno custa 100 reais a mais do que a caneta.`,`Quanto custa a caneta?`],resposta:{tipo:`numero`,valor:5,unidade:`reais`},pistas:[`A primeira resposta que vem é 10. Confira: quanto custaria o caderno, e quanto dariam os dois juntos?`,`Tire os 100 de diferença do total. O que sobra são duas canetas.`],porque:`Cinco reais. Com a caneta a 10, o caderno seria 110 e os dois dariam 120. A diferença de 100 sai do total, e os 10 que sobram são duas vezes a caneta.`},{id:`lago`,tema:`matematica`,peso:1,nome:`As plantas do lago`,texto:[`Uma planta flutuante dobra de área a cada dia. Em 30 dias, ela cobre o lago inteiro.`,`Em que dia ela cobria metade do lago?`],resposta:{tipo:`numero`,valor:29,unidade:`º dia`},pistas:[`Não é no dia 15. Pense de trás para diante.`,`Se ela dobra de um dia para o outro, quanto havia na véspera do lago cheio?`],porque:`No 29º. Na véspera do fim, ainda parece que falta muito: metade do lago. Uma semana antes, menos de um centésimo estava coberto. É assim que o que dobra engana.`},{id:`caracol`,tema:`matematica`,peso:1,nome:`O caracol no poço`,texto:[`Um caracol está no fundo de um poço de 10 metros. De dia sobe 3 metros; de noite, dormindo, escorrega 2.`,`Em que dia ele chega à borda?`],resposta:{tipo:`numero`,valor:8,unidade:`º dia`},pistas:[`Um metro por dia daria dez dias, mas quem chega à borda não escorrega mais.`,`Em que altura ele precisa acordar para sair naquele mesmo dia?`],porque:`No 8º. Depois de sete dias e sete noites ele está a 7 metros; no oitavo dia sobe os 3 que faltam e sai antes de dormir.`},{id:`irmaos`,tema:`matematica`,peso:1,nome:`Quantos filhos?`,texto:[`Numa família, cada menina tem tantos irmãos quantas irmãs. E cada menino tem o dobro de irmãs do que de irmãos.`,`Quantos filhos são?`],resposta:{tipo:`numero`,valor:7,unidade:`filhos`},pistas:[`Ninguém conta a si mesmo: para cada menina, há uma menina a menos.`,`Pela primeira frase, as meninas são uma a mais do que os meninos. Experimente números pequenos na segunda.`],porque:`Sete: quatro meninas e três meninos. Cada menina tem três irmãs e três irmãos; cada menino tem quatro irmãs e dois irmãos.`},{id:`torneio`,tema:`matematica`,peso:2,nome:`Cento e vinte e sete jogadores`,texto:[`Num torneio de xadrez, quem perde uma partida sai. São 127 inscritos, e não há empate. Quando sobra alguém sem par na rodada, ele passa direto para a seguinte.`,`Quantas partidas se jogam até haver um campeão?`],resposta:{tipo:`numero`,valor:126,unidade:`partidas`},pistas:[`Dá para somar rodada por rodada, mas há um jeito de responder numa linha.`,`Não conte as partidas: conte quem perde.`],porque:`Cada partida tira exatamente um jogador, e é preciso tirar todos menos o campeão: 126. O mesmo vale para qualquer número de inscritos, com qualquer tabela.`},{id:`corda-na-terra`,tema:`matematica`,peso:2,nome:`Um metro a mais em volta da Terra`,texto:[`Imagine uma corda justa em volta da Terra, pelo equador: 40 mil quilômetros. Emenda-se nela 1 metro, um só, e a corda inteira se levanta por igual.`,`O que passa por baixo dela agora?`],resposta:{tipo:`escolha`,opcoes:[`Nada: a folga nem se vê`,`Uma folha de papel, e só`,`Uma formiga, e só`,`Um gato abaixado`],certa:3},pistas:[`O comprimento de uma volta é 2 × π × o raio. Quanto cresce o raio quando a volta cresce 1 metro?`,`O tamanho da Terra some da conta: seria a mesma folga em volta de uma laranja.`],porque:`A folga é de 1 metro dividido por 2π, perto de 16 centímetros: um gato passa. O raio cresce sempre o mesmo tanto por metro emendado, seja a volta de uma laranja ou de um planeta.`},{id:`ponteiros`,tema:`matematica`,peso:2,nome:`Ponteiros que se encontram`,texto:[`Ao meio-dia, o ponteiro das horas e o dos minutos estão um em cima do outro.`,`Depois disso, quantas vezes eles se encontram até a meia-noite, contando a da meia-noite?`],resposta:{tipo:`numero`,valor:11,unidade:`vezes`},pistas:[`Não são doze. Veja o que acontece entre as 11 horas e o meio-dia seguinte.`,`O dos minutos dá 12 voltas enquanto o das horas dá 1. Quantas vezes um passa pelo outro?`],porque:`Onze. O dos minutos dá 12 voltas e o das horas, 1: ele o alcança 12 − 1 vezes. Os encontros vêm a cada 65 minutos e meio, mais ou menos, e entre as 11 e as 12 o único é o da própria meia-noite.`},{id:`domino`,tema:`matematica`,peso:2,nome:`O tabuleiro sem dois cantos`,texto:[`De um tabuleiro de xadrez cortam-se dois cantos opostos: sobram 62 casas. Cada pedra de dominó tapa duas casas vizinhas, e você tem 31 pedras.`,`Dá para cobrir o tabuleiro inteiro?`],resposta:{tipo:`escolha`,opcoes:[`Dá, de um jeito só`,`Dá, de muitos jeitos`,`Não dá, de jeito nenhum`,`Depende dos cantos que se cortam`],certa:2},pistas:[`A conta de 62 e 31 fecha, e não resolve nada. Olhe para as cores.`,`De que cores são as duas casas que uma pedra tapa? E os dois cantos opostos?`],porque:`Não dá. Cada pedra tapa uma casa clara e uma escura, e dois cantos opostos são da mesma cor: sobram 32 de uma e 30 da outra. Nenhuma tentativa provaria isso; a cor prova numa linha.`},{id:`armarios`,tema:`matematica`,peso:3,nome:`Os cem armários`,texto:[`Um corredor tem cem armários fechados, de 1 a 100. Passa alguém e mexe em todos; outro mexe de 2 em 2; o terceiro, de 3 em 3; e assim até o centésimo, que só mexe no último. Mexer é abrir o que está fechado e fechar o que está aberto.`,`Quantos armários ficam abertos no fim?`],resposta:{tipo:`numero`,valor:10,unidade:`armários`},pistas:[`Quem mexe no armário 12? Os de número 1, 2, 3, 4, 6 e 12: os divisores dele.`,`Divisores andam aos pares: 1 com 12, 2 com 6, 3 com 4. Em que números um deles faz par consigo mesmo?`],porque:`Dez. Fica aberto o que foi mexido um número ímpar de vezes, e só os quadrados perfeitos têm divisores em número ímpar: 1, 4, 9, 16, 25, 36, 49, 64, 81 e 100.`},{id:`melancias`,tema:`matematica`,peso:3,nome:`Cem quilos de melancia`,texto:[`Um carregamento de 100 quilos de melancia é 99% água. Fica ao sol, seca um pouco e passa a ser 98% água.`,`Quantos quilos ele pesa agora?`],resposta:{tipo:`numero`,valor:50,unidade:`quilos`},pistas:[`Não olhe para a água: olhe para o que não evapora.`,`Há 1 quilo de polpa seca, antes e depois. Antes era 1% do total. Agora é quanto?`],porque:`Cinquenta. O quilo que não é água continua o mesmo, mas passou de 1% para 2% do total, e 1 quilo é 2% de 50. Metade do peso evaporou para mudar um pontinho.`},{id:`idades`,tema:`matematica`,peso:3,nome:`As três filhas`,texto:[`“O produto das idades das minhas três filhas é 36, e a soma é o número da casa em frente”, diz a vizinha. Você olha a casa, faz as contas e responde: “Ainda não dá para saber.”`,`“Tem razão. A mais velha toca piano.” — “Ah, então eu sei!”`,`Quantos anos tem a mais velha? As idades são números inteiros.`],resposta:{tipo:`numero`,valor:9,unidade:`anos`},pistas:[`Escreva os trios que dão 36 e some cada um. Você viu o número da casa e mesmo assim ficou na dúvida: por quê?`,`Só uma soma aparece duas vezes: 13. Dos dois trios, qual tem uma mais velha, e não duas?`],porque:`Nove. A dúvida só existe se a soma for 13, que sai de 1, 6, 6 e de 2, 2, 9. “A mais velha” descarta as duas de 6. O piano não importa: importa haver uma só.`},{id:`pesos`,tema:`matematica`,peso:3,nome:`O menor jogo de pesos`,texto:[`Numa balança de dois pratos, você quer pesar qualquer saco de 1 a 40 quilos, sempre em quilos inteiros. Os pesos podem ir nos dois pratos, também junto do saco.`,`Quantos pesos, no mínimo, resolvem?`],resposta:{tipo:`numero`,valor:4,unidade:`pesos`},pistas:[`Com 1 e 3 já se pesa 1, 2, 3 e 4. O 2 sai pondo o 1 junto do saco e o 3 do outro lado.`,`Cada peso tem três lugares: num prato, no outro ou fora. Qual é o maior que emenda nos 4 quilos que já se pesam?`],porque:`Quatro: 1, 3, 9 e 27. Com três lugares para cada um, quatro pesos dão 81 arrumações: o zero, 40 para um lado e 40 para o outro. Nem sobra, nem falta.`}],rx=[{id:`gelo`,tema:`fisica`,peso:1,nome:`O gelo no copo cheio`,texto:[`Um copo está cheio de água até a borda, com um cubo de gelo boiando, a ponta para fora.`,`O que acontece quando o gelo derrete?`],resposta:{tipo:`escolha`,opcoes:[`A água transborda`,`O nível fica igual`,`O nível desce um pouco`],certa:1},pistas:[`O gelo boia porque empurra para o lado um tanto de água. Quanto pesa esse tanto?`,`O que boia desloca o próprio peso em água. E o gelo derretido é água com esse mesmo peso.`],porque:`Fica igual. Boiando, o gelo ocupa na água o lugar de um volume que pesa o mesmo que ele; derretido, ele vira exatamente esse volume. Por isso o gelo que já boia no mar quase não muda o nível dele, e o que está em terra muda.`},{id:`bolinhas`,tema:`fisica`,peso:1,nome:`Duas bolinhas da mesma mesa`,texto:[`Duas bolinhas de aço iguais saem da mesma altura no mesmo instante. Uma só cai. A outra é empurrada com força para o lado e cai longe.`,`Sem contar o ar, qual chega primeiro ao chão?`],resposta:{tipo:`escolha`,opcoes:[`A que só cai`,`A empurrada`,`As duas juntas`],certa:2},pistas:[`O empurrão foi só para o lado. O que puxa a bolinha para baixo?`,`O caminho da segunda é mais comprido, mas ela também anda mais depressa.`],porque:`Juntas. A queda não sabe do movimento para o lado: a gravidade puxa as duas do mesmo jeito, da mesma altura, pelo mesmo tempo.`},{id:`geladeira`,tema:`fisica`,peso:1,nome:`A geladeira aberta`,texto:[`Num dia de calor, alguém fecha a cozinha toda e deixa a geladeira ligada com a porta aberta, para refrescar.`,`Horas depois, como está a cozinha?`],resposta:{tipo:`escolha`,opcoes:[`Mais fresca`,`Igual`,`Mais quente`],certa:2},pistas:[`Ponha a mão atrás de uma geladeira ligada.`,`Ela não fabrica frio: leva o calor de dentro para trás. E o motor, gasta energia e faz o quê com ela?`],porque:`Mais quente. Com a porta aberta, o calor que ela tira do ar volta pelas costas dela para o mesmo ar, e ainda se soma o do motor. O ar-condicionado só refresca porque joga o calor na rua.`},{id:`furo`,tema:`fisica`,peso:1,nome:`O furo na chapa`,texto:[`Uma chapa de ferro tem um furo redondo no meio. Ela vai ao forno e se dilata.`,`O que acontece com o furo?`],resposta:{tipo:`escolha`,opcoes:[`Diminui: o ferro cresce para dentro`,`Fica igual`,`Aumenta`],certa:2},pistas:[`Imagine a chapa sem furo, com o círculo só riscado nela. O que acontece com o risco quando ela esquenta?`,`É assim que se solta a tampa de metal de um vidro: aquecendo a tampa.`],porque:`Aumenta. A chapa cresce por igual, como uma foto ampliada, e o furo se amplia com ela. Por isso água quente na tampa de metal a afrouxa do vidro.`},{id:`balao`,tema:`fisica`,peso:2,nome:`O balão dentro do carro`,texto:[`Um carro parado, de vidros fechados, leva um balão de gás hélio preso ao piso por um barbante: ele flutua no meio do carro.`,`O carro arranca. Para onde vai o balão?`],resposta:{tipo:`escolha`,opcoes:[`Para trás`,`Para a frente`,`Fica onde está`],certa:1},pistas:[`O balão não está sozinho: o carro está cheio de ar, e o ar também tem peso.`,`Na arrancada, tudo o que pesa vai para trás, e o ar se amontoa ali. Para onde foge o que é mais leve do que ele?`],porque:`Para a frente. O ar, mais pesado, se aperta no fundo do carro, e empurra o balão para o lado contrário, do mesmo jeito que o empurra para cima quando o carro está parado.`},{id:`ancora`,tema:`fisica`,peso:2,nome:`A âncora e o lago`,texto:[`Você está num barquinho, num lago pequeno, com uma âncora de ferro a bordo. Joga a âncora na água, e ela vai ao fundo.`,`O que acontece com o nível do lago?`],resposta:{tipo:`escolha`,opcoes:[`Sobe`,`Desce`,`Fica igual`],certa:1},pistas:[`Dentro do barco, a âncora boia com ele. Quanta água é preciso deslocar para sustentar o peso dela?`,`No fundo, ela só ocupa o lugar do próprio tamanho. O que é maior: o volume do ferro, ou o da água que pesa o mesmo que ele?`],porque:`Desce. A bordo, a âncora desloca água que pese tanto quanto ela, quase oito vezes o seu tamanho. No fundo, desloca só o próprio volume. O barco sobe mais do que a âncora ocupa, e o lago baixa.`},{id:`espelho`,tema:`fisica`,peso:2,nome:`O espelho do tamanho certo`,texto:[`Uma pessoa de 170 centímetros quer se ver inteira num espelho de parede, da cabeça aos pés, gastando o menor espelho possível.`,`Quantos centímetros de altura ele precisa ter?`],resposta:{tipo:`numero`,valor:85,unidade:`centímetros`},pistas:[`Para ver os pés, o olho mira um ponto do espelho. Em que altura fica esse ponto, entre o olho e o chão?`,`A luz bate e volta no mesmo ângulo: o ponto fica bem no meio do caminho.`],porque:`Oitenta e cinco, a metade da altura. O ponto em que se veem os pés fica a meia altura dos olhos, e o da cabeça, no meio entre ela e os olhos. E chegar perto ou longe não muda nada.`},{id:`gaiola`,tema:`fisica`,peso:2,nome:`O passarinho na caixa`,texto:[`Uma caixa de vidro bem fechada está sobre uma balança, com um passarinho pousado dentro. Ele levanta voo e fica batendo as asas no mesmo lugar, sem encostar em nada.`,`O que a balança marca enquanto ele paira?`],resposta:{tipo:`escolha`,opcoes:[`Menos: ele não está mais no chão da caixa`,`O mesmo`,`Mais: as asas empurram para baixo`],certa:1},pistas:[`Para não cair, o passarinho empurra alguma coisa para baixo. O quê?`,`O ar que ele empurra não sai da caixa. Onde esse empurrão vai parar?`],porque:`O mesmo. Para pairar, ele empurra o ar para baixo com uma força igual ao próprio peso, e o ar passa esse empurrão ao fundo da caixa. Numa gaiola de grade, parte do vento escaparia, e a balança marcaria menos.`},{id:`bolas-na-rampa`,tema:`fisica`,peso:3,nome:`A maciça e a oca`,texto:[`Duas bolas têm o mesmo tamanho e o mesmo peso: uma é de madeira maciça; a outra, de metal, é oca por dentro. Soltas juntas, elas descem rolando uma rampa, sem escorregar.`,`Qual chega primeiro?`],resposta:{tipo:`escolha`,opcoes:[`A maciça`,`A oca`,`Empatam: pesam o mesmo`],certa:0},pistas:[`Se só caíssem, empatariam. Mas elas também precisam girar.`,`Pense na bailarina de braços abertos e de braços fechados: o que é mais difícil de pôr para girar, o peso longe do meio ou perto?`],porque:`A maciça. Na oca, todo o peso está na casca, longe do centro, e custa mais pô-la a girar: sobra menos da descida para andar. É também o jeito de saber qual é qual sem as abrir.`},{id:`macaco`,tema:`fisica`,peso:3,nome:`O Macaco e as bananas`,texto:[`Uma corda passa por uma roldana no teto. Numa ponta está pendurado o Macaco; na outra, um cacho de bananas que pesa exatamente o mesmo. A roldana gira sem atrito, e a corda não pesa quase nada.`,`O Macaco começa a subir pela corda para alcançar as bananas. O que acontece com elas?`],resposta:{tipo:`escolha`,opcoes:[`Ficam paradas`,`Descem`,`Sobem junto com ele`],certa:2},pistas:[`Para subir, o Macaco puxa a corda com mais força do que o peso dele.`,`A corda puxa as duas pontas com a mesma força. O que ela faz com um cacho do mesmo peso?`],porque:`Sobem junto, na mesma velocidade. A força da corda é igual dos dois lados, e os pesos também: o que acontece com um acontece com o outro. Se ele parar, elas param; e ele nunca as alcança.`},{id:`carretel`,tema:`fisica`,peso:3,nome:`O carretel teimoso`,texto:[`Um carretel está de pé sobre as rodas dele, na mesa, e pode rolar sem escorregar. A linha se enrola no miolo e sai por baixo, na sua direção.`,`Você puxa a linha devagar, rente à mesa. Para onde rola o carretel?`],resposta:{tipo:`escolha`,opcoes:[`Foge de você, desenrolando`,`Vem na sua direção`,`Gira no mesmo lugar`],certa:1},pistas:[`Parece que puxar por baixo o faria girar para longe. Mas em torno de que ponto ele gira?`,`O ponto parado é o que encosta na mesa. A linha puxa acima dele.`],porque:`Vem na sua direção, e enrola a linha em vez de soltá-la. Quem rola gira em torno do ponto de contato com a mesa, e a linha puxa acima desse ponto, para o seu lado. Com um carretel de verdade, a prova leva um minuto.`},{id:`duas-moedas`,tema:`fisica`,peso:3,nome:`A moeda que dá a volta`,texto:[`Duas moedas iguais se encostam na mesa. Uma fica presa; a outra rola em volta dela, sem escorregar, até voltar ao lugar de onde saiu.`,`Quantas voltas em torno de si mesma deu a moeda que rolou?`],resposta:{tipo:`numero`,valor:2,unidade:`voltas`},pistas:[`A borda das duas mede o mesmo, e a resposta que vem é 1. Faça com duas moedas e olhe a figura ao chegar do outro lado.`,`O que conta é o caminho do centro dela. Qual é o raio desse círculo?`],porque:`Duas. O centro dela percorre um círculo com o dobro do raio da moeda, e por isso o dobro do caminho. Uma volta é do rolar, e a outra, de andar em roda.`}],ix=[{id:`cinco-caras`,tema:`acaso`,peso:1,nome:`Cinco caras seguidas`,texto:[`Uma moeda honesta caiu cara cinco vezes seguidas.`,`Qual é a chance de dar coroa na próxima?`],resposta:{tipo:`escolha`,opcoes:[`Mais de metade: a coroa está atrasada`,`Metade`,`Menos de metade: hoje só dá cara`],certa:1},pistas:[`A moeda sabe o que aconteceu antes?`,`Seis caras seguidas são raras, mas cinco você já tem. Falta só uma jogada.`],porque:`Metade, como sempre. A moeda não tem memória. Com o tempo as caras e as coroas se aproximam na proporção, mas porque vêm muitas outras jogadas, e não porque alguma compense as de antes.`},{id:`meias`,tema:`acaso`,peso:1,nome:`Meias no escuro`,texto:[`Na gaveta há dez meias pretas e dez brancas, todas soltas, e faltou luz.`,`Quantas meias, no mínimo, você tira para ter certeza de um par da mesma cor?`],resposta:{tipo:`numero`,valor:3,unidade:`meias`},pistas:[`Certeza é pensar no pior azar. Qual é ele, com duas meias na mão?`,`Uma preta e uma branca. E a seguinte?`],porque:`Três. Com duas cores, a terceira meia repete uma delas sem falta. O número de meias na gaveta não importa: importa o de cores.`},{id:`dois-dados`,tema:`acaso`,peso:1,nome:`A soma que mais sai`,texto:[`Você joga dois dados e soma os pontos.`,`Qual soma sai mais vezes?`],resposta:{tipo:`numero`,valor:7,unidade:``},pistas:[`As somas vão de 2 a 12, mas não têm todas a mesma chance. Quantos jeitos há de somar 2?`,`Conte os jeitos, com o primeiro e o segundo dado: 1 e 6 não é o mesmo que 6 e 1.`],porque:`Sete: seis jeitos em 36. Qualquer que seja o primeiro dado, sempre há um segundo que completa 7, e isso não vale para nenhuma outra soma.`},{id:`maternidades`,tema:`acaso`,peso:1,nome:`As duas maternidades`,texto:[`Numa maternidade grande nascem 45 bebês por dia; numa pequena, 15. Em média, metade são meninos, mas há dias que fogem disso.`,`Ao fim de um ano, qual das duas teve mais dias com mais de 60% de meninos?`],resposta:{tipo:`escolha`,opcoes:[`A grande`,`A pequena`,`As duas, mais ou menos igual`],certa:1},pistas:[`Exagere: e se na pequena nascesse um bebê só por dia?`,`Com um bebê, metade dos dias teria 100% de meninos. Com mil, quase nunca se passaria de 55%.`],porque:`A pequena, com mais do dobro de dias assim. Quanto menor o grupo, mais ele se afasta da média só por acaso. É por isso que as cidades minúsculas aparecem ao mesmo tempo no alto e no fim de tantas listas.`},{id:`aniversarios`,tema:`acaso`,peso:2,nome:`O mesmo aniversário`,texto:[`Numa festa, duas pessoas descobrem que fazem anos no mesmo dia.`,`Quantos convidados bastam para isso ser mais provável do que não ser?`],resposta:{tipo:`escolha`,opcoes:[`23`,`60`,`183`,`366`],certa:0},pistas:[`Não é alguém com o seu aniversário: são dois quaisquer.`,`Conte os pares, e não as pessoas. Com 23 convidados, quantos pares há?`],porque:`Bastam 23. Com eles já são 253 pares, e a chance de algum coincidir passa um pouco de 50%. Com 60, passa de 99%. Com 366, só um ano bissexto escaparia da certeza.`},{id:`xicaras`,tema:`acaso`,peso:2,nome:`As três xícaras`,texto:[`Há um grão de café debaixo de uma de três xícaras, e você põe a mão numa delas.`,`A Coruja, que sabe onde ele está, levanta uma das outras duas, sempre uma vazia. Depois pergunta: “Quer trocar pela que sobrou?”`,`O que é melhor?`],resposta:{tipo:`escolha`,opcoes:[`Ficar com a sua`,`Trocar`,`Tanto faz: agora são duas`],certa:1},pistas:[`Qual era a chance de você ter acertado de primeira? A Coruja mudou isso?`,`Imagine cem xícaras: você escolhe uma, e ela levanta 98 vazias.`],porque:`Trocar: dobra a chance, de um terço para dois terços. A sua continua com o um terço do começo, e a que sobrou ficou com o resto, porque a Coruja escolheu o que levantar sabendo onde estava o grão.`},{id:`dois-filhos`,tema:`acaso`,peso:2,nome:`Dois filhos`,texto:[`Junte todas as famílias com exatamente dois filhos em que pelo menos um é menino. Conte que nasce menino metade das vezes.`,`Em que parte delas os dois são meninos?`],resposta:{tipo:`escolha`,opcoes:[`Metade`,`Um terço`,`Um quarto`,`Dois terços`],certa:1},pistas:[`Escreva as famílias de dois filhos pela ordem de nascimento. Quantos tipos há?`,`São quatro, com a mesma chance. Qual deles ficou de fora?`],porque:`Um terço. Menino e menino, menino e menina, menina e menino: as três são igualmente comuns, e só uma serve. Seria metade se a pergunta fosse sobre as famílias em que o mais velho é menino.`},{id:`fichas`,tema:`acaso`,peso:2,nome:`As três fichas`,texto:[`Num saco há três fichas: uma vermelha dos dois lados, uma azul dos dois lados, e uma com um lado de cada cor.`,`Você tira uma sem olhar e a põe na mesa. O lado de cima é vermelho.`,`Qual é a chance de o de baixo também ser?`],resposta:{tipo:`escolha`,opcoes:[`Metade`,`Um terço`,`Dois terços`,`Três quartos`],certa:2},pistas:[`Parece metade: ou é a vermelha, ou é a mista. Mas as duas mostram vermelho com a mesma facilidade?`,`Conte lados, e não fichas: há três lados vermelhos. Em quantos deles o outro lado é vermelho?`],porque:`Dois terços. Você está vendo um dos três lados vermelhos, e dois deles são da ficha toda vermelha. Ela tem o dobro de jeitos de mostrar vermelho.`},{id:`selos`,tema:`acaso`,peso:2,nome:`O detector de selos falsos`,texto:[`De cada mil selos raros à venda, um é falso. Um aparelho acerta 99 vezes em 100, tanto com os falsos como com os verdadeiros.`,`Ele apitou para o seu selo.`,`Qual é a chance de o selo ser mesmo falso?`],resposta:{tipo:`escolha`,opcoes:[`Perto de 99%`,`Perto de 90%`,`Perto de 50%`,`Perto de 9%`],certa:3},pistas:[`Imagine cem mil selos passando pelo aparelho. Quantos são falsos?`,`São 100 falsos, e ele apita para 99. E para quantos dos 99.900 verdadeiros ele apita por engano?`],porque:`Perto de 9%. Em cem mil selos, ele apita certo para 99 e por engano para 999: só 99 em 1.098 são falsos. Com o que é raro, até um bom teste erra mais do que acerta quando apita. Vale também para exame de saúde: por isso se repete.`},{id:`poltronas`,tema:`acaso`,peso:3,nome:`Cem poltronas`,texto:[`Um teatro tem cem lugares marcados e cem convidados em fila. O primeiro perdeu o bilhete e se senta em qualquer um. Cada um dos outros vai para o seu, se estiver livre; se não, para qualquer um dos livres.`,`Qual é a chance de o último se sentar no lugar dele?`],resposta:{tipo:`escolha`,opcoes:[`Uma em cem`,`Uma em dez`,`Metade`,`Quase certeza`],certa:2},pistas:[`Faça com dois convidados, e depois com três. O número muda?`,`Quando chega o último, o lugar que sobra só pode ser um de dois: o dele ou o do primeiro.`],porque:`Metade, com qualquer número de lugares. Quem está deslocado escolhe entre os livres, e a história acaba quando alguém se senta no lugar do primeiro ou no do último. Os dois têm sempre a mesma chance.`},{id:`dois-potes`,tema:`acaso`,peso:3,nome:`Cinquenta brancas, cinquenta pretas`,texto:[`Você tem cinquenta bolas brancas, cinquenta pretas e dois potes, e reparte as bolas como quiser, sem deixar pote vazio.`,`Depois um amigo, de olhos vendados, escolhe um pote ao acaso e tira dele uma bola.`,`Como repartir, para que a branca seja o mais provável possível?`],resposta:{tipo:`escolha`,opcoes:[`Metade de cada cor em cada pote`,`As brancas num, as pretas no outro`,`Uma branca sozinha num, e todo o resto no outro`,`Tanto faz: são metade e metade`],certa:2},pistas:[`Um dos potes pode dar branca com certeza. Quantas bolas isso custa?`,`Uma só. Com as outras, o segundo pote ainda fica perto de metade e metade.`],porque:`Uma branca sozinha: esse pote acerta sempre, e o outro, com 49 brancas em 99, acerta quase metade das vezes. Ao todo, perto de 75%. Os outros jeitos ficam em 50%.`},{id:`casacos`,tema:`acaso`,peso:3,nome:`Os casacos trocados`,texto:[`Dez convidados deixam os casacos na entrada. Na saída faltou luz, e cada um pega um qualquer.`,`Em média, quantos vão embora com o próprio casaco?`],resposta:{tipo:`numero`,valor:1,unidade:``},pistas:[`Não tente listar as trocas: pense num convidado só. Qual é a chance dele?`,`Um em dez. E são dez convidados: as médias se somam, mesmo quando um depende do outro.`],porque:`Um. Cada um tem uma chance em dez, e dez vezes um décimo é 1. Com cem convidados, ou com mil, a média continua sendo 1.`}],ax=[...tx,...nx,...rx,...ix],ox=`jogos_enigmas_fichas`,sx=()=>O(ox)??{},cx=(e,t)=>k(ox,{...sx(),[e]:t}),lx=({resposta:e})=>e.tipo===`numero`?e.valor:e.certa,ux=e=>e?.fim===`resolvido`&&e.pistas===0&&e.erros.length===0,dx=``,fx=null,px=null,mx=e=>ax.filter(t=>t.tema===e),hx={1:`leve`,2:`médio`,3:`duro`};function gx({resposta:e}){if(e.tipo===`escolha`)return e.opcoes[e.certa];let{valor:t,unidade:n}=e;return/^[ºª]/.test(n)?`${t}${n}`:`${t} ${n}`.trim()}var _x={id:`enigmas`,nome:`Enigmas`,frase:`Quarenta e oito clássicos de lógica, matemática, física e acaso.`,grupo:`Raciocínio`,tela:(e,t)=>{if(e!==void 0&&e in ex)return function(e){let t=sx();return C`<main class="jg en" data-jogo="enigmas">
    ${L(`#/enigmas`,`Temas`,ex[e].nome)}
    <ol class="en__lista jg__largura">
      ${mx(e).map((e,n)=>{let r=t[e.id],i=r?.fim===`resolvido`?ux(r)?`de primeira`:`resolvido`:r?.fim===`visto`?`resposta vista`:hx[e.peso];return C`<li>
          <a class="en__item" href=${`#/enigmas/${e.id}`} data-fim=${r?.fim??`aberto`}>
            <b>${n+1}</b>
            <span>${e.nome}</span>
            <small>${ux(r)?C`<span class="en__estrela" aria-hidden="true">★</span> `:T}${i}</small>
          </a>
        </li>`})}
    </ol>
  </main>`}(e);let n=ax.find(t=>t.id===e);return n===void 0?function(){let e=sx(),t=t=>t.filter(t=>e[t.id]?.fim===`resolvido`).length,n=ax.filter(t=>ux(e[t.id])).length,r=ax.find(t=>(e[t.id]?.fim??null)===null);return R({jogo:`enigmas`,classe:`en`,nome:`Enigmas`,regra:`São ${ax.length} clássicos, desses que se contam há gerações: curtos de ler, e a primeira resposta que vem à cabeça costuma ser a errada. Sem relógio. Cada um tem duas pistas e, no fim, o porquê.`,continuar:r!==void 0&&t(ax)>0?{href:`#/enigmas/${r.id}`,texto:`Seguir: ${r.nome}`}:null,titulo:`Escolha o assunto`,escolhas:Object.keys(ex).map(e=>({id:e,nome:ex[e].nome,detalhe:ex[e].detalhe,recorde:`${t(mx(e))} de ${mx(e).length}`,escolher:()=>b(`enigmas/${e}`)})),extra:n===0?T:C`<p class="en__primeiras jg__largura">
            <span class="en__estrela" aria-hidden="true">★</span> Resolvidos de primeira, sem pista:
            <strong>${n}</strong>
          </p>`})}():function(e,t){let n=sx()[e.id]??{pistas:0,erros:[],fim:null},r=mx(e.tema);return C`<main class="jg en en--aberto" data-jogo="enigmas">
    ${L(`#/enigmas/${e.tema}`,ex[e.tema].nome,`${r.indexOf(e)+1} de ${r.length}`,hx[e.peso])}
    <article class="en__folha jg__largura" data-enigma=${e.id}>
      <h1>${e.nome}</h1>
      ${e.texto.map((t,n)=>C`<p ?data-pergunta=${n===e.texto.length-1}>${t}</p>`)}
    </article>
    ${e.pistas.slice(0,n.pistas).map((e,t)=>C`<p class="en__pista jg__largura">${R1(`dica`)}<span><strong>Pista ${t+1}.</strong> ${e}</span></p>`)}
    ${n.fim===null?function(e,t,n){let{resposta:r}=e,i=r.tipo===`numero`?/^\d{1,6}$/.test(dx)?Number(dx):null:fx;return C`<form class="en__resposta jg__largura" @submit=${r=>{r.preventDefault(),i!==null&&function(e,t,n,r){let i=function(e,t,n){return t.fim!==null||t.erros.includes(n)?null:n===lx(e)?(t.fim=`resolvido`,!0):(t.erros.push(n),!1)}(e,t,n);i===null?px=`Essa você já tentou.`:i?(px=null,I()):px=t.pistas<e.pistas.length?`Ainda não. Leia de novo com calma, ou peça uma pista.`:`Ainda não. As duas pistas estão acima: dá para chegar lá.`,dx=``,fx=null,cx(e.id,t),r()}(e,t,i,n)}}>
    ${r.tipo===`numero`?C`<label class="en__campo">
            <span>A sua resposta</span>
            <input
              type="text"
              inputmode="numeric"
              autocomplete="off"
              maxlength="6"
              aria-label="A sua resposta, em número"
              .value=${dx}
              @input=${e=>{dx=e.target.value.trim(),n()}}
            />
            <span>${r.unidade}</span>
          </label>`:C`<div class="en__opcoes" role="group" aria-label="As respostas">
            ${r.opcoes.map((e,r)=>C`<button
                  type="button"
                  class="en__opcao"
                  data-i=${r}
                  aria-pressed=${fx===r}
                  ?disabled=${t.erros.includes(r)}
                  @click=${()=>{fx=r,px=null,n()}}
                >
                  ${e}
                </button>`)}
          </div>`}
    ${px===null?T:C`<p class="en__aviso" role="status">${px}</p>`}
    <div class="jg__acoes">
      ${t.pistas<e.pistas.length?z(`dica`,`Pista ${t.pistas+1} de ${e.pistas.length}`,()=>{(function(e,t){return t.fim!==null||t.pistas>=e.pistas.length?!1:(t.pistas+=1,!0)})(e,t),px=null,cx(e.id,t),n()}):z(`ver`,`Ver a resposta`,()=>{(function(e,t){return t.fim!==null||t.pistas<e.pistas.length?!1:(t.fim=`visto`,!0)})(e,t),cx(e.id,t),n()})}
      <button
        type="submit"
        class="jg__botao"
        data-acao="palpite"
        ?disabled=${i===null}
        aria-pressed=${i!==null}
      >
        ${R1(`palpite`)}Responder
      </button>
    </div>
  </form>`}(e,n,t):function(e,t){let n=ax.slice(ax.indexOf(e)+1),r=sx(),i=e=>(r[e.id]?.fim??null)===null,a=n.find(i)??ax.find(i),o=t.fim===`visto`;return B(o?`A resposta`:ux(t)?`De primeira!`:`É isso!`,C`<strong class="en__certa">${gx(e)}</strong><br />${e.porque}`,a===void 0?`Voltar aos temas`:`Próximo enigma`,()=>b(a===void 0?`enigmas`:`enigmas/${a.id}`),o?null:{jogo:`enigmas`,texto:`Resolvi “${e.nome}”, dos Enigmas${ux(t)?`, de primeira`:``}.`})}(e,n)}
  </main>`}(n,t)},esquecer:function(){dx=``,px=fx=null}},vx=`jogos_feira_partida`,yx=`jogos_feira_sobras`,bx=()=>O(vx),xx=e=>k(vx,e),Sx=56,Cx={facil:{produtos:5,pedidos:2,quantos:18,trocas:16},medio:{produtos:6,pedidos:3,quantos:14,trocas:15},dificil:{produtos:6,pedidos:3,quantos:20,trocas:16}},wx=new Set,Tx=e=>e.pedidos.map(e=>e.faltam),Ex=-1,Dx=e=>e.pedidos.every(e=>e.faltam===0),Ox=e=>Dx(e)||e.trocas===0,kx=(e,t)=>e!==t&&Math.abs(e%7-t%7)<=1&&Math.abs(Math.floor(e/7)-Math.floor(t/7))<=1;function Ax(e){let t=[],n=(n,r,i)=>{for(let a=0;a<n;a+=1){let n=[];for(let o=0;o<=r;o+=1){let s=o<r?e[i(a,o)]?.tipo:void 0;n.length>0&&e[n[0]]?.tipo===s?n.push(i(a,o)):(n.length>=3&&t.push(n),n=s===void 0||s===Ex?[]:[i(a,o)])}}};return n(8,7,(e,t)=>e*7+t),n(7,8,(e,t)=>t*7+e),t}function jx(e,t,n){let r=[...e];return[r[t],r[n]]=[r[n],r[t]],r}function Mx(e,t){for(let n of t){if(e[n]?.forca!==`caixote`)continue;let r=n%7,i=n-r;for(let n=0;n<Sx;n+=1)(n%7===r||n-n%7===i)&&e[n]?.forca!==`sacola`&&t.add(n)}}function Nx(e,t){let n=new Set,r=new Map,i=Ax(e);for(let a of i){let i=a.find(e=>n.has(e));for(let e of a)n.add(e);let o=i??a.find(e=>t.includes(e))??a[Math.floor(a.length/2)],s=e[o];a.length>=5?r.set(o,{id:s.id,tipo:Ex,forca:`sacola`}):a.length!==4&&i===void 0||r.has(o)||r.set(o,{id:s.id,tipo:s.tipo,forca:`caixote`})}return Mx(e,n),{saem:n,nascem:r}}function Px(e,t,n){let r=e[t],i=e[n],a=new Set;if(r.forca===`sacola`||i.forca===`sacola`){let o=r.forca===`sacola`?i:r;a.add(t).add(n),e.forEach((t,n)=>{(o.forca===`sacola`||t.tipo===o.tipo)&&(a.add(n),o.forca===`caixote`&&(e[n]={...t,forca:`caixote`}))})}else if(r.forca===`caixote`&&i.forca===`caixote`)a.add(t).add(n);else{let r=Nx(e,[t,n]);return r.saem.size===0?null:r}return Mx(e,a),{saem:a,nascem:new Map}}var Fx=(e,t,n)=>kx(t,n)&&Px(jx(e,t,n),t,n)!==null;function Ix(e){let t=[];for(let n=0;n<Sx;n+=1)for(let r of[n+1,n+7-1,n+7,n+7+1])r<Sx&&Fx(e,n,r)&&t.push([n,r]);return t}function Lx(e,t,n){for(;;){let r=[];for(let i of e)if(r.push(i),i.forca===void 0)do r[r.length-1]={id:i.id,tipo:M(t,n)};while(Rx(r));if(Ax(r).length===0&&Ix(r).length>0)return r}}function Rx(e){let t=e.length-1,n=n=>e[n]?.tipo===e[t]?.tipo;return t%7>=2&&n(t-1)&&n(t-2)||t>=14&&n(t-7)&&n(t-14)}function zx(e,t,{saem:n,nascem:r},i){let a=[];for(let o=0;o<7;o+=1){let s=[];for(let e=o;e<Sx;e+=7){let i=r.get(e);i===void 0?n.has(e)||s.push(t[e]):s.push(i)}let c=8-s.length;for(let t=0;t<8;t+=1)a[t*7+o]=t<c?{id:e.proxima++,tipo:M(Cx[e.nivel].produtos,i)}:s[t-c]}return a}var e5={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},t5=260,n5=200,r5=.45,i5=.5,a5=null,o5=null,s5=0,c5=null,l5=null,u5=null,d5=null,f5=``,p5=!1;function m5(){clearTimeout(s5),d5=u5=l5=c5=o5=a5=null,f5=``,p5=!1}function h5(e,t){xx(function(e,t){let{produtos:n,pedidos:r,quantos:i,trocas:a}=Cx[e],o=Array.from({length:Sx},(e,t)=>({id:t,tipo:0})),s=new Set;for(;s.size<r;)s.add(M(n,t));return{nivel:e,banca:Lx(o,n,t),proxima:Sx,pedidos:[...s].map(e=>({tipo:e,quantos:i,faltam:i})),trocas:a,dicas:0}}(e,Math.random)),m5(),b(`feira/jogar`),t()}var g5=e=>new Set(e.map(e=>e.id));function _5(e,t,n,r){let[i,...a]=e;i===void 0?(a5=null,n(),r()):(a5={banca:i.banca,somem:new Set,faltam:t},r(),s5=window.setTimeout(()=>{o5=g5(i.banca),i.somem.size===0?_5(a,i.faltam,n,r):(a5=i,r(),s5=window.setTimeout(()=>_5(a,i.faltam,n,r),n5))},t5))}function v5(e,t,n,r){if(a5!==null||Ox(e))return;let i=Tx(e);o5=g5(e.banca);let a=function(e,t,n,r){if(Ox(e)||!kx(t,n))return null;let i=jx(e.banca,t,n),a=Px(i,t,n);if(a===null)return null;--e.trocas;let o=[];for(;a.saem.size>0;){let{saem:t,nascem:n}=a,s=new Set;for(let r of t){let t=i[r];n.has(r)||s.add(t.id);let a=e.pedidos.find(e=>e.tipo===t.tipo);a!==void 0&&(a.faltam=Math.max(0,a.faltam-1))}o.push({banca:i,somem:s,faltam:Tx(e)}),i=zx(e,i,a,r),a=Nx(i,[])}return o.push({banca:i,somem:wx,faltam:Tx(e)}),Ix(i).length===0&&(i=Lx(i,Cx[e.nivel].produtos,r),o.push({banca:i,somem:wx,faltam:Tx(e)})),e.banca=i,o}(e,t,n,Math.random);if(l5=null,r(),a===null){f5=`Essa troca não junta três iguais.`,function(e,t,n){if(A1())return;let r=n-t===1?`30% 0`:n-t===-1?`-30% 0`:n>t?`0 30%`:`0 -30%`,i=r.replaceAll(`30`,`-30`).replaceAll(`--`,``);for(let[a,o]of[[t,r],[n,i]])document.querySelector(`.fe__peca[data-id="${e.banca[a]?.id}"]`)?.animate([{translate:`0 0`},{translate:o},{translate:`0 0`}],220)}(e,t,n);return}d5=null,f5=``,xx(e),Dx(e)&&e.dicas===0&&(p5=nl(yx,e.nivel,e.trocas));let o=a.at(-2)?.somem.size===0,s=()=>{Dx(e)?I():o&&!Ox(e)&&(f5=`Não havia mais troca: a banca foi misturada.`)};A1()?s():_5(a,i,s,r)}function y5(e,t,n){l5!==null&&kx(l5,t)?v5(e,l5,t,n):(l5=l5===t?null:t,f5=``,n())}function b5(e){let t=e.currentTarget.getBoundingClientRect();return[(e.clientX-t.left)/t.width*7,(e.clientY-t.top)/t.height*8]}var x5=e=>C`<svg viewBox="-50 -50 100 100" aria-hidden="true">${function(e){if(e.forca===`sacola`)return hs;let t=ps[e.tipo]?.forma??w``;return e.forca===`caixote`?w`${ms}<g transform="translate(0 -3) scale(0.66)">${t}</g>`:t}(e)}</svg>`;function S5({banca:e,somem:t}){let n=e.map((e,t)=>({peca:e,casa:t})).sort((e,t)=>e.peca.id-t.peca.id),r=new Map;for(let{peca:e,casa:t}of n)o5===null||o5.has(e.id)||r.set(t%7,(r.get(t%7)??0)+1);return N2(n,({peca:e})=>e.id,({peca:e,casa:n})=>C`<i
        class="fe__peca"
        data-id=${e.id}
        data-casa=${n}
        data-forca=${e.forca??T}
        ?data-some=${t.has(e.id)}
        ?data-escolhida=${l5===n}
        ?data-cursor=${u5===n}
        ?data-dica=${d5?.includes(n)??!1}
        style=${`--queda:${o5?.has(e.id)===!1?r.get(n%7):0};transform:translate(${n%7*100}%, ${Math.floor(n/7)*100}%)`}
        >${Ty([e.tipo,e.forca],()=>x5(e))}</i
      >`)}var C5={id:`feira`,nome:`Feira`,frase:`Junte três iguais na banca e atenda o pedido da freguesa.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?bx():null;return n===null?function(e){let t=bx(),n=j(yx);return R({jogo:`feira`,classe:`fe`,nome:`Feira`,regra:`Troque dois vizinhos de lugar, até na diagonal, e junte três iguais ou mais. Atenda o pedido da freguesa antes de acabarem as trocas.`,continuar:t!==null&&!Ox(t)&&t.trocas<Cx[t.nivel].trocas?{href:`#/feira/jogar`,texto:`Continuar: ${e5[t.nivel]}`}:null,escolhas:Object.keys(Cx).map(t=>{let r=n[t],{pedidos:i,trocas:a}=Cx[t];return{id:t,nome:e5[t],detalhe:r===void 0?`${i} produtos, ${a} trocas`:`recorde: sobrar ${r}`,escolher:()=>h5(t,e)}}),extra:C`<ul class="fe__forcas jg__largura">
      <li>
        ${x5({tipo:0,forca:`caixote`})}
        <span>Quatro em linha, ou um canto, dão um <b>caixote</b>: ele leva a fileira e a coluna.</span>
      </li>
      <li>
        ${x5({tipo:-1,forca:`sacola`})}
        <span>Cinco em linha dão uma <b>sacola</b>: troque-a com um produto, e ela leva todos dele.</span>
      </li>
    </ul>`})}(t):function(e,t){let n=a5??{banca:e.banca,somem:new Set,faltam:Tx(e)},r=Ox(e)&&a5===null,i=l5??u5;return C`<main class="jg fe" data-jogo="feira">
    ${L(`#/feira`,`Menu`,N(e.trocas,`troca`,`trocas`),e5[e.nivel])}
    <ul class="fe__pedido" aria-label="O pedido">
      ${e.pedidos.map(({tipo:e},t)=>{let r=n.faltam[t]??0;return C`<li ?data-pronto=${r===0} data-faltam=${r}>
          ${x5({tipo:e})}
          <span aria-label=${`${ps[e]?.nome}: ${r===0?`pronto`:`faltam ${r}`}`}
            >${r===0?`✓`:r}</span
          >
        </li>`})}
    </ul>
    <div
      class="fe__banca jg__toque"
      role="img"
      aria-label=${`A banca${i===null?``:`: ${(e=>e?.forca===`sacola`?`sacola`:`${ps[e?.tipo??0]?.nome}${e?.forca===`caixote`?` no caixote`:``}`)(e.banca[i])}, linha ${Math.floor(i/7)+1}, coluna ${i%7+1}${l5===null?``:`, escolhida`}`}`}
      ?data-ocupada=${a5!==null}
      @pointerdown=${t=>function(e,t){if(t.button!==0||!t.isPrimary||a5!==null||Ox(e))return;t.currentTarget.setPointerCapture(t.pointerId);let[n,r]=b5(t),i=Math.min(6,Math.max(0,Math.floor(n))),a=Math.min(7,Math.max(0,Math.floor(r)));u5=null,c5={casa:a*7+i,x:n,y:r}}(e,t)}
      @pointermove=${n=>function(e,t,n){if(c5===null||!t.isPrimary)return;let[r,i]=b5(t),a=r-c5.x,o=i-c5.y;if(Math.max(Math.abs(a),Math.abs(o))<r5)return;let{casa:s}=c5;c5=null;let c=Math.min(Math.abs(a),Math.abs(o))>Math.max(Math.abs(a),Math.abs(o))*i5,l=c||Math.abs(a)>Math.abs(o)?Math.sign(a):0,u=c||Math.abs(o)>=Math.abs(a)?Math.sign(o):0,d=s%7+l,f=Math.floor(s/7)+u;d<0||d>=7||f<0||f>=8||v5(e,s,f*7+d,n)}(e,n,t)}
      @pointerup=${()=>function(e,t){let n=c5;c5=null,n!==null&&y5(e,n.casa,t)}(e,t)}
      @pointercancel=${()=>{c5=null}}
    >
      ${S5(n)}
    </div>
    ${r?Dx(e)?B(`Pedido atendido!`,`${e.trocas===0?`Na última troca`:`Com ${N(e.trocas,`troca`,`trocas`)} de sobra`}${p5?`, o seu recorde`:``}.`,`Outro pedido`,()=>h5(e.nivel,t),{jogo:`feira`,texto:`Atendi o pedido da Feira no ${e5[e.nivel]}, ${e.trocas===0?`na última troca`:`com ${N(e.trocas,`troca`,`trocas`)} de sobra`}.`}):B(`Acabaram as trocas`,`Faltou: ${e.pedidos.filter(e=>e.faltam>0).map(e=>`${e.faltam} de ${ps[e.tipo]?.nome}`).join(`, `)}.`,`Tentar outro pedido`,()=>h5(e.nivel,t)):C`<p class="jg__aviso jg__largura" role="status">${f5}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,`Dica`,()=>function(e,t){a5===null&&(d5=function(e){let t=null,n=-1;for(let[r,i]of Ix(e.banca)){let a=jx(e.banca,r,i),{saem:o,nascem:s}=Px(a,r,i),c=o.size/10+s.size*2;for(let{tipo:t,faltam:n}of e.pedidos){let e=[...o].filter(e=>a[e]?.tipo===t).length;c+=Math.min(e,n)*2}c<=n||(t=[r,i],n=c)}return t}(e),l5=null,f5=`Troque as duas que brilham.`,e.dicas+=1,xx(e),t())}(e,t),{desligado:a5!==null})}
            </div>`}
  </main>`}(n,t)},esquecer:m5,tecla:(e,t)=>{let n=bx();if(n===null||a5!==null||Ox(n))return!1;if(e===`Enter`||e===` `)return u5===null||document.activeElement?.matches(`a, button`)?!1:(y5(n,u5,t),!0);let r=x1(e);if(r===null)return!1;let i=u5??31,a=u5===null?i:y1(i,r,7,8);return a===null||(u5=a,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),l5!==null&&kx(l5,a)&&v5(n,l5,a,t),t()),!0}},w5=`jogos_fliperama_recordes`,T5=[`esquerda`,`direita`],E5=1800,D5=`normal`,V=null,O5=null,k5=new Map;function A5(){O5?.parar(),V=O5=null,k5.clear()}var j5=(e,t)=>({salva:`Bola salva!`,vezes:`Tudo vale ${t.vezes} vezes!`,extra:`Bola extra!`,acesa:`O coelho apareceu: acerte a cartola!`,cartola:`Na cartola!`,festa:`Festa no circo: três bolas, pontos em dobro!`,perdeu:t.restam===1?`Última bola!`:`Escapou!`})[e];function M5(e){A5(),V={partida:pc(D5),parada:!1,recorde:!1,recado:null},O5=Rv(t=>function(e,t){if(V===null||V.parada||mc(V.partida))return;let n=V.partida;V.recado!==null&&(V.recado.falta-=e)<=0&&(V.recado=null);for(let t of Dc(n,e,Math.random))V.recado={texto:j5(t,n),falta:E5},t===`festa`&&I();mc(n)&&(V.recado=null,V.recorde=nl(w5,n.ritmo,n.pontos),V.recorde&&I()),t()}(t,e),()=>{V!==null&&(V.parada=!0),k5.clear(),N5(),e()}),e()}function N5(){if(V===null)return;let e=new Set(k5.values());for(let t of T5)vc(V.partida,t,e.has(t))}function P5(e,t){V===null||V.parada||mc(V.partida)||(k5.set(e,t),N5(),function(e){e.pronta&&!mc(e)&&(e.puxada??=0)}(V.partida))}function F5(e){var t;k5.delete(e)&&V!==null&&(N5(),V.parada||!(t=V.partida).pronta||t.puxada===null||mc(t)||(yc(t,ac+.04500000000000001*gc(t)),t.pronta=!1,t.puxada=null,t.salva=oc))}function I5(e){let t=e.currentTarget,n=t.getBoundingClientRect();t.setPointerCapture(e.pointerId),P5(e.pointerId,e.clientX<n.left+n.width/2?`esquerda`:`direita`)}var L5=Ns.map(e=>w`<line class=${e.elastico?`fl__elastico`:e.lado?`fl__portinhola`:`fl__parede`}
      x1=${e.de[0]} y1=${e.de[1]} x2=${e.ate[0]} y2=${e.ate[1]} stroke-width=${e.raio*2}></line>`),R5=e=>T5.map(t=>{let{eixo:n,ponta:r}=_c(e,t);return w`<line class="fl__palheta" x1=${n[0]} y1=${n[1]} x2=${r[0]} y2=${r[1]}
        stroke-width=${xs.raio*2}></line>
      <circle cx=${n[0]} cy=${n[1]} r="0.9" fill="#fff"></circle>`}),z5=(e,t)=>w`<circle class="fl__bola" cx=${e} cy=${t} r=${gs}></circle>
    <circle cx=${e-.8} cy=${t-.8} r="0.75" fill="#fff"></circle>`,e7=e=>w`
  ${Ds.map(([t,n],r)=>w`<path class="fl__estrela" ?data-acesa=${e.estrelas[r]} d=${Pc}
      transform=${`translate(${t} ${n}) scale(0.085)`}></path>`)}
  ${Os.map((t,n)=>w`<rect class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} x="0.8" y=${t+.5}
      width="2.8" height=${7} rx="1.2"></rect>
      <path class="fl__alvo" ?data-acesa=${e.alvos[n]||e.acesa} opacity="0.55"
        d=${`M6.5 ${t+4} l4 -2.2 v4.4 Z`}></path>`)}
  <g transform=${`translate(${ks.join(` `)}) rotate(${e.catavento*180/Math.PI}) scale(0.11)`}>
    ${jc}
  </g>
  <g transform=${`translate(${As.x} ${As.y})`}>${Nc(e.acesa)}</g>
  ${Ts.map(([t,n],r)=>{let i=(e.palhacos[r]??0)>0;return w`<circle class="fl__anel" ?data-acesa=${i} cx=${t} cy=${n} r=${Es-.5}></circle>
      <g transform=${`translate(${t} ${n}) scale(${i?.125:.112})`}>${Ac(r,i)}</g>`})}`,t7={arrowleft:`esquerda`,a:`esquerda`,z:`esquerda`,arrowright:`direita`,d:`direita`,m:`direita`,arrowdown:`direita`," ":`direita`},n7={id:`fliperama`,nome:`Fliperama`,frase:`Bata as palhetas e não deixe a bola cair no picadeiro.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){V===null&&M5(e);let t=V,n=t.partida,r=t.parada?`Pausado`:t.recado?.texto??(n.pronta&&n.puxada===null&&!mc(n)?`Segure e solte para lançar`:null);return C`<main class="jg fl" data-jogo="fliperama">
    ${L(`#/fliperama`,`Menu`,`${bi(n.pontos)} pontos`,`Bola ${hc(n).join(` de `)}`)}
    <div
      class="fl__area jg__toque"
      @pointerdown=${I5}
      @pointerup=${e=>F5(e.pointerId)}
      @pointercancel=${e=>F5(e.pointerId)}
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
          ${Ty([],()=>Fc)}
          <text class="fl__vezes" ?data-acesa=${n.vezes>1||n.festa} x="46" y="111">
            ${`×${n.vezes*(n.festa?2:1)}`}
          </text>
          ${Ty([],()=>L5)} ${e7(n)} ${function(e){let t=gc(e),n=ys.y+gs+t*7;return w`
    <rect class="fl__forca" x="90.8" y=${138-t*60} width="5.6" height=${t*60} rx="1.5"></rect>
    <path class="fl__mola" d=${`M91.6 ${n+1} ${[1,2,3,4,5].map(e=>`L${e%2==0?91.6:95.6} ${n+1+(160-n)*e/5}`).join(` `)}`}></path>
    <rect x="91" y=${n} width="5.2" height="1.6" rx="0.8" fill="#fff"></rect>
    ${e.pronta&&!mc(e)?z5(ys.x,n-gs):``}`}(n)} ${R5(n)}
          ${n.bolas.map(e=>z5(e.x,e.y))}
        </svg>
        <p class="fl__recado" role="status" ?data-vazio=${r===null}>${r??T}</p>
      </div>
      ${mc(n)?T:C`<div class="fl__botoes">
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
    ${mc(n)?B(`Acabaram as bolas`,`${bi(n.pontos)} pontos na velocidade ${Ps[n.ritmo].nome}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>M5(e),{jogo:`fliperama`,texto:`Fiz ${bi(n.pontos)} pontos no Fliperama, na velocidade ${Ps[n.ritmo].nome}.`}):T}
  </main>`}(t):function(e){let t=j(w5);return R({jogo:`fliperama`,classe:`fl`,nome:`Fliperama`,regra:`Segure para puxar o lançador e solte a bola. Toque do lado esquerdo ou do direito para bater com a palheta daquele lado, e não deixe a bola cair.`,titulo:`Escolha a velocidade da bola`,escolhas:Object.keys(Ps).map(n=>{let r=t[n];return{id:n,nome:Ps[n].nome,detalhe:`${Ps[n].bolas} bolas por partida`,recorde:r===void 0?void 0:`recorde: ${bi(r)}`,escolher:()=>function(e,t){A5(),D5=e,b(`fliperama/jogar`),t()}(n,e)}}),extra:C`<ul class="fl__dicas jg__largura">
      <li>
        <svg viewBox="-55 -55 110 110" aria-hidden="true">
          <path class="fl__estrela" data-acesa d=${Pc}></path>
        </svg>
        Acenda as três estrelas do alto, e tudo vale mais, até cinco vezes. Bater a palheta troca a acesa de lugar.
      </li>
      <li>
        <svg viewBox="-10 -16 20 36" aria-hidden="true">${Nc(!0)}</svg>
        Acerte os três alvos da parede esquerda, e o coelho aparece: a bola na cartola abre a festa, com três bolas.
      </li>
    </ul>`})}(t),esquecer:A5,tecla:e=>{let t=t7[e.toLowerCase()];return t!==void 0&&(k5.has(e.toLowerCase())||P5(e.toLowerCase(),t),!0)},teclaSolta:e=>F5(e.toLowerCase())},r7=`jogos_frutas_partida`,i7=`jogos_frutas_recordes`;function a7(){let e=O(r7);return e===null?null:{...e,sacode:e.sacode??0,recarga:e.recarga??0,socorreu:e.socorreu??!1}}var o7=e=>k(r7,e),s7=[4.2,6,7.7,9.5,11.8,14.2,17,20,23.5,27.5],c7=s7.length-1,l7=5,u7=100,d7=-10,f7=5,p7=6,m7=28e-5,h7=.22,g7=.35,_7=160,v7=500,y7=3e3,b7=.5,x7=.008,S7=3,C7=1e3,w7=4,T7=7e-4,E7=3e-4,D7=600,O7=.0015,k7=e=>{let t=s7[e.tipo];return e.cresce<=0?t:t-(t-(s7[e.tipo-1]??t))*(e.cresce/_7)},A7=e=>e===c7?u7:(e+1)*(e+2)/2,j7=e=>({frutas:[],vez:0,proxima:M(l7,e),mao:50,espera:0,pontos:0,maior:0,sobra:0,quieta:0,sacode:0,recarga:0,socorreu:!1,acabou:!1}),M7=(e,t,n)=>Math.min(n,Math.max(t,e));function N7(e,t){let n=s7[e.vez];e.mao=M7(t,n,100-n)}function P7(e){let t=s7[e.vez];return e.frutas.every(n=>n.vy>x7||Math.hypot(n.x-e.mao,n.y-11)>(t+k7(n))*.9)}var F7=e=>!e.acabou&&e.sacode===0&&e.recarga===0&&e.frutas.length>0,I7=e=>e.sacode===0?0:Math.sin((1-e.sacode/C7)*Math.PI*2*w7),L7=e=>Math.max(0,...e.frutas.map(e=>e.acima));function R7(e,t,n,r,i){let a=1/e.peso,o=t===null?0:1/t.peso,s=i/(a+o);e.f.x+=n*s*a,e.f.y+=r*s*a,t!==null&&(t.f.x-=n*s*o,t.f.y-=r*s*o);let c=-r,l=(e.f.x-e.x)*c+(e.f.y-e.y)*n-e.r*(e.f.a-e.a);t!==null&&(l-=(t.f.x-t.x)*c+(t.f.y-t.y)*n+t.r*(t.f.a-t.a));let u=g7*s,d=M7(l/(3*(a+o)),-u,u);e.f.x-=c*d*a,e.f.y-=n*d*a,e.f.a+=2*d*a/e.r,t!==null&&(t.f.x+=c*d*o,t.f.y+=n*d*o,t.f.a+=2*d*o/t.r)}function z7(e){for(let t=0;t<e.length;t+=1){let n=e[t];for(let r=t+1;r<e.length;r+=1){let t=e[r],i=n.f.x-t.f.x,a=n.f.y-t.f.y,o=n.r+t.r,s=i*i+a*a;if(s>=o*o)continue;let c=Math.sqrt(s);c===0?R7(n,t,0,-1,o):R7(n,t,i/c,a/c,o-c)}n.f.x<n.r&&R7(n,null,1,0,n.r-n.f.x),n.f.x>100-n.r&&R7(n,null,-1,0,n.f.x-(100-n.r)),n.f.y<n.r+d7&&R7(n,null,0,1,n.r+d7-n.f.y),n.f.y>140-n.r&&R7(n,null,0,-1,n.f.y-(140-n.r))}}function e9(e){e.espera=Math.max(0,e.espera-f7);let t=I7(e),n=e.sacode===0?0:(1-t*t)*E7;e.sacode=Math.max(0,e.sacode-f7);let r=e.frutas.map(e=>{let r={x:e.x,y:e.y,a:e.a};e.cresce=Math.max(0,e.cresce-f7),e.vx+=t*T7*f7,e.vy+=(m7-n)*f7,e.x+=e.vx*f7,e.y+=e.vy*f7,e.a+=e.va*f7;let i=k7(e);return{f:e,r:i,peso:i*i,...r}});for(let e=0;e<p7;e+=1)z7(r);let i=0;for(let{f:e,r:t,x:n,y:a,a:o}of r){e.x=M7(e.x,t,100-t),e.y=M7(e.y,t+d7,140-t),e.vx=(e.x-n)/f7,e.vy=(e.y-a)/f7,e.va=(e.a-o)/f7*.995;let r=Math.hypot(e.vx,e.vy);r>h7&&(e.vx*=h7/r,e.vy*=h7/r),i=Math.max(i,r)}let a=e.sacode===0&&i<x7&&r.every(({f:e})=>e.cresce===0);for(let{f:t,r:n}of r)t.y-n>=24?t.acima=0:e.sacode===0&&(t.acima+=a?f7:f7*b7);let o=function(e){let t=[],n=new Set,r=[];for(let i=0;i<e.frutas.length;i+=1){let a=e.frutas[i];for(let o=i+1;o<e.frutas.length&&!n.has(a);o+=1){let i=e.frutas[o];a.tipo!==i.tipo||n.has(i)||Math.hypot(a.x-i.x,a.y-i.y)>k7(a)+k7(i)+.15||(n.add(a),n.add(i),t.push(a.tipo),e.pontos+=A7(a.tipo),a.tipo!==c7&&(e.maior=Math.max(e.maior,a.tipo+1),r.push({tipo:a.tipo+1,x:(a.x+i.x)/2,y:(a.y+i.y)/2,vx:(a.vx+i.vx)/2,vy:(a.vy+i.vy)/2,a:a.a,va:0,cresce:_7,acima:0})))}}return t.length>0&&(e.frutas=[...e.frutas.filter(e=>!n.has(e)),...r]),t}(e),s=L7(e);if(e.sacode===0&&s===0)e.socorreu=!1;else if(o.length===0&&s>=3e3&&(a||s>=3e3*S7)){if(e.socorreu)e.acabou=!0;else{e.socorreu=!0,e.sacode=C7;for(let t of e.frutas)t.acima=0}}return e.quieta=o.length===0&&i<O7&&e.frutas.every(e=>e.acima===0)?e.quieta+f7:0,o}var t9=e=>!e.acabou&&(e.espera>0||e.sacode>0||e.frutas.length>0&&e.quieta<D7),n9=`caixote`,r9=4,i9=500,a9=null,o9=!1,s9=null;function c9(){s9?.parar(),a9=s9=null,o9=!1}function l9(e){c9(),o7(j7(Math.random)),b(`frutas/jogar`),e()}function u9(e,t){a9===null||a9.acabou||(N7(a9,e),t())}function d9(e){a9!==null&&function(e,t){if(e.acabou||e.espera>0||e.sacode>0||(N7(e,e.mao),!P7(e)))return!1;let n=e.mao+(t()-.5)*.1;return e.frutas.push({tipo:e.vez,x:M7(n,s7[e.vez],100-s7[e.vez]),y:11,vx:0,vy:0,a:0,va:0,cresce:0,acima:0}),e.vez=e.proxima,e.proxima=M(l7,t),N7(e,e.mao),e.espera=v7,e.quieta=0,e.recarga=Math.max(0,e.recarga-1),!0}(a9,Math.random)&&(o7(a9),e())}function f9(e){var t;a9!==null&&(t=a9,F7(t)&&(t.sacode=C7,t.recarga=12,t.quieta=0,1))&&(o7(a9),e())}function p9(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}var m9=()=>C`<div
    class="ft__fileira jg__largura"
    role="img"
    aria-label=${`A ordem: ${zc.map(e=>e.nome).join(`, `)}.`}
  >
    ${Ty([],()=>zc.map((e,t)=>el(t)))}
  </div>`,h9=(e,t,n,r,i)=>w`<use
    href=${`#ft-${e}`}
    transform=${`translate(${t} ${n}) rotate(${i*180/Math.PI}) scale(${r/50})`}
  ></use>`,g9={id:`frutas`,nome:`Frutas`,frase:`Junte as frutas iguais, da jabuticaba à melancia.`,grupo:`Raciocínio`,tela:(e,t)=>e===`jogar`?function(e){let t=a9??function(e){let t=a7()??j7(Math.random);return a9=t,s9=Rv(n=>function(e,t,n){if(!t9(e))return;let r=function(e,t){let n=[];for(e.sobra+=t;e.sobra>=f7&&t9(e);)e.sobra-=f7,n.push(...e9(e));return t9(e)||(e.sobra=0),n}(e,t);e.acabou&&(o9=nl(i7,n9,e.pontos)),(r.length>0||e.acabou)&&o7(e),(o9||r.some(e=>e>=c7-1))&&I(),n()}(t,n,e),e),t}(e),n=function(e){if(e.acabou)return null;if(e.sacode>0)return e.socorreu?`Última chance: sacudindo!`:null;let t=L7(e);if(t<i9)return null;let n=Math.max(1,Math.ceil((y7-t)/1e3));return e.socorreu?`Ainda passa da linha: ${n}`:`Passou da linha: ${n}`}(t),r=P7(t),i=A1()?0:-I7(t);return C`<main class="jg ft" data-jogo="frutas">
    ${L(`#/frutas`,`Menu`,`${t.pontos} pontos`,C`<span class="ft__proxima" role="img" aria-label=${`Depois: ${zc[t.proxima]?.nome}`}
        >Depois ${el(t.proxima)}</span
      >`)}
    <div class="ft__lugar" style=${`transform:translateX(${i}%) rotate(${i*.7}deg)`}>
    <svg
      class="ft__caixote jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Na mão: ${zc[t.vez]?.nome}. Frutas no caixote: ${t.frutas.length}.`}
      data-frutas=${t.frutas.length}
      ?data-sacudindo=${t.sacode>0}
      @pointerdown=${t=>u9(p9(t),e)}
      @pointermove=${t=>u9(p9(t),e)}
      @pointerup=${t=>{u9(p9(t),e),d9(e)}}
    >
      <defs>
        ${Ty([],()=>zc.map((e,t)=>w`<g id=${`ft-${t}`}>${e.forma}</g>`))}
      </defs>
      <line class="ft__limite" ?data-perigo=${n!==null} x1="0" x2=${100} y1=${24} y2=${24}></line>
      ${t.acabou||t.espera>0||t.sacode>0?T:w`<line class="ft__prumo" x1=${t.mao} x2=${t.mao} y1=${11} y2=${140}></line>
              <g opacity=${r?1:.4}>${h9(t.vez,t.mao,11,s7[t.vez],0)}</g>`}
      ${t.frutas.map(e=>h9(e.tipo,e.x,e.y,k7(e),e.a))}
    </svg>
    <p class="ft__recado" role="status" ?data-vazio=${n===null}>${n??T}</p>
    </div>
    ${t.acabou?B(`O caixote encheu`,`${t.pontos} pontos${o9?`, o seu recorde`:``}. A maior fruta: ${zc[t.maior]?.nome}.`,`De novo`,()=>l9(e),{jogo:`frutas`,texto:`Fiz ${t.pontos} pontos no Frutas. A maior fruta: ${zc[t.maior]?.nome}.`}):C`<div class="ft__pe jg__largura">
            ${m9()}
            ${z(`sacudir`,t.recarga===0?`Sacudir`:`Sacudir em ${t.recarga}`,()=>f9(e),{desligado:!F7(t)})}
          </div>`}
  </main>`}(t):function(e){let t=a7(),n=j(i7)[n9];return R({jogo:`frutas`,classe:`ft`,nome:`Frutas`,regra:`Arraste o dedo e solte a fruta no caixote. Duas iguais que se encostam viram a seguinte da fila, até a melancia. Sacuda o caixote para elas se ajeitarem. Se passarem da linha e não descerem nem sacudindo, acabou.`,continuar:t!==null&&!t.acabou&&t.frutas.length>0?{href:`#/frutas/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:n===void 0?`sem recorde`:`recorde: ${n}`,escolher:()=>l9(e)}],extra:m9()})}(t),esquecer:c9,tecla:(e,t)=>{if(a9===null||a9.acabou||e===` `&&document.activeElement?.matches(`a, button`))return!1;if(e===` `||e===`ArrowDown`)d9(t);else if(e.toLowerCase()===`s`)f9(t);else if(e===`ArrowLeft`)u9(a9.mao-r9,t);else if(e===`ArrowRight`)u9(a9.mao+r9,t);else return!1;return!0}},_9=`jogos_jardim_partida`,v9=`jogos_jardim_tempos`,y9=()=>O(_9),b9=e=>k(_9,e),x9={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},S9=40,C9=400,w9=55,T9,E9=!1,D9=null,O9=``,k9=!1,A9=0;function j9(){clearTimeout(T9),E9=!1,D9=null,O9=``,k9=!1,A9=0}function M9(e,t){b9(function(e,t){let{largura:n,altura:r,suposicoes:i}=il[e],a=ul[e],o=Math.floor(r/2)*n+Math.floor(n/2);for(;;){let n=ml(a,o,t),r=pl(e,n,i);if(r===null)continue;let s={nivel:e,fonte:o,canos:n,giros:n.map(()=>M(4,t)),presos:[],ordem:r,historico:[],segundos:0,dicas:0};if(!_l(s))return s}}(e,Math.random)),j9(),b(`jardim/jogar`),t()}function N9(e,t,n){let r=gl(e);D9=null,O9=``,t();let i=[...gl(e)].filter(([e])=>!r.has(e)).map(([,e])=>e);A9=i.length===0?0:Math.min(...i),_l(e)&&(e.dicas===0&&(k9=tl(v9,e.nivel,e.segundos)),I()),b9(e),n()}function P9(e,t,n){_l(e)||N9(e,()=>{(function(e,t){return e.canos[t]===void 0||e.presos.includes(t)?!1:(e.giros[t]=e.giros[t]+1,e.historico.push(t),!0)})(e,t)||(O9=`Este está preso: segure de novo para soltar.`)},n)}function F9(e,t,n){_l(e)||(function(e,t){e.presos=e.presos.includes(t)?e.presos.filter(e=>e!==t):[...e.presos,t]}(e,t),O9=e.presos.includes(t)?`Preso: este não gira mais.`:`Solto.`,b9(e),n())}var I9=[`cima`,`direita`,`baixo`,`esquerda`],L9=w`${[-15,15].flatMap(e=>[-15,15].map(t=>w`<circle cx=${e} cy=${t} r="2.3" fill="#ffd83d" stroke="#8a5a00"></circle>`))}`,R9={id:`jardim`,nome:`Jardim`,frase:`Gire os canos e leve a água até todas as flores abrirem.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?y9():null;return n===null?function(e){let t=y9(),n=j(v9);return R({jogo:`jardim`,classe:`jd`,nome:`Jardim`,regra:`Toque nos canos para girar, e leve a água da fonte a todas as flores. Nenhum cano sobra nem vaza. Segure o dedo para prender o que já está certo.`,continuar:t!==null&&!_l(t)&&(t.historico.length>0||t.dicas>0)?{href:`#/jardim/jogar`,texto:`Continuar: ${x9[t.nivel]}`}:null,escolhas:Object.keys(il).map(t=>{let r=n[t],{largura:i,altura:a}=il[t];return{id:t,nome:x9[t],detalhe:r===void 0?`${i*a} canos`:A(r),escolher:()=>M9(t,e)}})})}(t):function(e,t){let{largura:n,altura:r}=il[e.nivel],i=gl(e),a=_l(e),o=e.canos.flatMap((t,n)=>vl(e,n)?[n]:[]);return C`<main class="jg jd" data-jogo="jardim">
    ${L(`#/jardim`,`Menu`,`${o.filter(e=>i.has(e)).length} de ${o.length} flores`,A(e.segundos))}
    <svg
      class="jd__canteiro"
      style=${`--proporcao:${n/r}`}
      viewBox="0 0 ${n*S9} ${r*S9}"
      role="group"
      aria-label=${`O canteiro, de ${r} linhas por ${n} colunas`}
      ?data-pronto=${a}
    >
      ${e.canos.map((n,r)=>function(e,t,n,r,i){let{largura:a}=il[e.nivel],[o,s]=[t%a,Math.floor(t/a)],c=n!==void 0,l=c?Math.max(0,n-A9)*w9:0,u=e.presos.includes(t);return w`<g class="jd__casa" role="button" tabindex=${r?-1:0} data-casa=${t}
      data-giros=${e.giros[t]} ?data-par=${(o+s)%2==0} ?data-molhada=${c}
      ?data-preso=${u} ?data-dica=${D9===t}
      transform=${`translate(${(o+.5)*S9} ${(s+.5)*S9})`}
      style=${`--atraso:${l}ms`} aria-label=${function(e,t,n){let{largura:r}=il[e.nivel],i=al.flatMap((n,r)=>(hl(e,t)&n)===0?[]:[I9[r]]),a=t===e.fonte?`Fonte`:vl(e,t)?`Flor`:`Cano`,o=e.presos.includes(t)?`, preso`:``;return`${a}, linha ${Math.floor(t/r)+1}, coluna ${t%r+1}: abre para ${i.join(` e `)}, ${n?`com água`:`sem água`}${o}`}(e,t,c)}
      @click=${()=>{E9||P9(e,t,i),E9=!1}}
      @pointerdown=${n=>{E9=!1,clearTimeout(T9),n.button===0&&(T9=setTimeout(()=>{E9=!0,F9(e,t,i)},C9))}}
      @pointerup=${()=>clearTimeout(T9)}
      @pointerleave=${()=>clearTimeout(T9)}
      @pointercancel=${()=>clearTimeout(T9)}
      @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&F9(e,t,i)}}>
    <rect class="jd__terra" x="-20" y="-20" width="40" height="40"></rect>
    <g class="jd__cano" style=${`transform:rotate(${e.giros[t]*90}deg)`}>${bl(e.canos[t])}</g>
    ${u?L9:T}
    ${t===e.fonte?xl:vl(e,t)?w`<g class="jd__botao">${(e=>w`<circle r="9" fill="#2a7d2f"></circle>
    <path d="M0 -8 C6 -4 6 4 0 7 C-6 4 -6 -4 0 -8 Z" fill=${El[Dl(e)]}></path>
    <path d="M-7 1 C-5 8 5 8 7 1 C4 4 2 3 0 0 C-2 3 -4 4 -7 1 Z" fill="#57c04f"></path>`)(t)}</g><g class="jd__flor">${Ol(t)}</g>`:T}
  </g>`}(e,r,i.get(r),a,t))}
    </svg>
    ${a?B(`O jardim floriu!`,`Em ${A(e.segundos)}${k9?`, o seu melhor tempo`:``}.`,`Regar outro`,()=>M9(e.nivel,t),{jogo:`jardim`,texto:`Fiz as ${o.length} flores do Jardim abrirem no ${x9[e.nivel]} em ${A(e.segundos)}.`}):C`<p class="jg__aviso jg__largura" role="status">${O9}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>N9(e,()=>function(e){let t=e.historico.pop();t!==void 0&&(e.giros[t]=e.giros[t]-1)}(e),t),{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=null;N9(e,()=>{n=function(e){let t=e.ordem.find(t=>hl(e,t)!==e.canos[t]);if(t===void 0)return null;for(;hl(e,t)!==e.canos[t];)e.giros[t]=e.giros[t]+1;return e.presos.includes(t)||e.presos.push(t),e.historico=e.historico.filter(e=>e!==t),e.dicas+=1,t}(e)},t),D9=n,O9=`Este ficou no lugar certo, e preso.`}(e,t))}
            </div>`}
  </main>`}(n,t)},esquecer:j9,bater:()=>{let e=y9();return e===null||_l(e)?!1:(e.segundos+=1,b9(e),!0)},tecla:(e,t)=>{let n=y9(),r=document.activeElement?.closest(`[data-casa]`);if(n===null||!r)return!1;let i=Number(r.dataset.casa);if(e===`Enter`||e===` `)P9(n,i,t);else if(e.toLowerCase()===`p`)F9(n,i,t);else return!1;return!0}},z9=`jogos_kobijong_partida`,eS=`jogos_kobijong_opcoes`,tS=`jogos_kobijong_tempos`,nS={relogio:!0,marcarPresas:!0,fundo:`musgo`},rS=()=>O(z9),iS=e=>k(z9,e),aS=()=>({...nS,...O(eS)});function oS(e){return new Set(e.fora.flat())}function sS(e){return e.faces.length-e.fora.length*2}function cS(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function lS(e,t){return e.flatMap((n,r)=>cS(e,t,r)?[r]:[])}function uS(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function dS(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=lS(e,r);if(t.length<2)break;let a=[uS(t,n),uS(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function fS(e,t){let n=new Map;for(let r of lS(e,oS(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function pS(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var mS=pS([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),hS=pS([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),gS=pS([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),_S=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:mS},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:hS},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:gS}];function vS(e){let t=_S.find(t=>t.id===e)??_S[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var yS=null,bS=[],xS=``,SS=!1;function CS(){yS=null,bS=[],xS=``,SS=!1}function wS(e,t){let{mesa:n}=function(e,t){let n=dS(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(uS(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}(vS(e).posicoes,Math.random);iS({tabuleiro:e,mesa:n,segundos:0}),CS(),b(`kobijong/jogar`),t()}var TS=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],ES=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]],DS=`jogos_ladrilhos_partida`,OS=`jogos_ladrilhos_recordes`,kS=()=>O(DS),AS=e=>k(DS,e),jS=[[`#`,[3,1,1]],[`##`,[6,3,2]],[`###`,[6,5,4]],[`##/#.`,[6,5,3]],[`##/##`,[5,5,4]],[`####`,[3,5,5]],[`###/#..`,[3,4,5]],[`###/..#`,[3,4,5]],[`###/.#.`,[2,4,5]],[`##./.##`,[1,3,4]],[`.##/##.`,[1,3,4]],[`#####`,[0,3,5]],[`###/###`,[0,3,5]],[`###/#../#..`,[0,3,5]],[`###/###/###`,[0,2,4]],[`###/.#./.#.`,[0,0,2]],[`.#./###/.#.`,[0,0,2]]],MS=e=>Array.from({length:e[0]?.length??0},(t,n)=>e.map(e=>e[n]).reverse().join(``));function NS(e){let t=e.split(`/`),n=t.flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[t*8+n]:[]));return{largura:t[0]?.length??0,altura:t.length,casas:n}}var PS=jS.map(([e])=>function(e){let t=new Set,n=e.split(`/`);for(let e=0;e<4;e+=1)t.add(n.join(`/`)),n=MS(n);return[...t]}(e).map(NS)),FS=PS.flat(),IS=0,LS=e=>FS[e];function RS(e,t,n){let{largura:r,altura:i,casas:a}=LS(t);return n%8+r>8||Math.floor(n/8)+i>8?!1:a.every(t=>e[n+t]===0)}function zS(e,t){let n=[];for(let r=0;r<64;r+=1)RS(e,t,r)&&n.push(r);return n}function eC(e){let t=new Set,n=0;for(let r=0;r<8;r+=1){let i=Array.from({length:8},(e,t)=>r*8+t),a=Array.from({length:8},(e,t)=>t*8+r);for(let r of[i,a])if(!r.some(t=>e[t]===0)){n+=1;for(let e of r)t.add(e)}}return{casas:[...t],fileiras:n}}function tC(e,t,n,r){let i=[...e];for(let e of LS(t).casas)i[n+e]=r;return i}function nC(e){let{casas:t,fileiras:n}=eC(e);for(let n of t)e[n]=0;return n}var rC=1500;function iC(e,t){let n=0,r=(e,t)=>{if(t.length===0)return!0;for(let[i,a]of t.entries()){if(t.indexOf(a)<i)continue;let o=t.filter((e,t)=>t!==i);for(let t of zS(e,a)){if(o.length===0)return!0;if((n+=1)>rC)return!1;let i=tC(e,a,t,1);if(nC(i),r(i,o))return!0}}return!1};return r(e,t)}function aC(e,t){let n={facil:0,medio:1,dificil:2}[e],r=jS.map(([,e])=>e[n]),i=M(r.reduce((e,t)=>e+t,0),t)+1,a=PS[r.findIndex(e=>(i-=e)<=0)];return FS.indexOf(a[M(a.length,t)])}var oC=12;function sC(e,t,n){for(let r=0;;r+=1){let i=Math.floor(r/oC),a=Array.from({length:3},(e,r)=>r<i?IS:aC(t,n));if(!(i<3&&!iC(e,a)))return a.map(e=>({forma:e,cor:1+M(6,n)}))}}function cC(e,{i:t,casa:n},r){let i=e.mao[t];if(e.acabou||!i||!RS(e.parede,i.forma,n))return null;let a=tC(e.parede,i.forma,n,i.cor),{casas:o,fileiras:s}=eC(a),c=o.map(e=>({casa:e,cor:a[e]}));for(let e of o)a[e]=0;let l=s>0&&a.every(e=>e===0);e.sequencia=s>0?Math.min(e.sequencia+1,5):0;let u=LS(i.forma).casas.length+5*s*(s+1)*e.sequencia+(l?100:0);return e.pontos+=u,e.parede=a,e.mao[t]=null,e.mao.every(e=>e===null)&&(e.mao=sC(a,e.nivel,r)),e.acabou=!e.mao.some(e=>e!==null&&zS(a,e.forma).length>0),{saem:c,fileiras:s,pontos:u,limpou:l}}var lC={facil:{nome:`Fácil`,detalhe:`peças pequenas`},medio:{nome:`Médio`,detalhe:`de todo tamanho`},dificil:{nome:`Difícil`,detalhe:`peças grandes`}},uC=12,dC=8*uC,fC=4,pC=dC+22,mC=dC/3,hC=dC+8,gC=pC+20+fC,_C=({largura:e,altura:t})=>Math.min(.72,(mC-3)/(Math.max(e,t)*uC)),vC=12,yC=3,bC=1.1,xC=700,SC=null,CC=null,wC=null,TC=null,EC=null,DC,OC=``,kC=!1;function AC(){EC=TC=wC=CC=SC=null,clearTimeout(DC),OC=``,kC=!1}function jC(e,t){AS(function(e,t){let n=Array.from({length:64},()=>0);return{nivel:e,parede:n,mao:sC(n,e,t),pontos:0,sequencia:0,dicas:3,acabou:!1}}(e,Math.random)),AC(),b(`ladrilhos/jogar`),t()}var MC=e=>FS[e.forma];function NC(e,t,n){let r=cC(e,t,Math.random);if(r===null)return;let i=(EC?.vez??0)+1;TC=wC=CC=null,OC=function(e,t){if(e.limpou)return`Parede limpa! Mais ${e.pontos} pontos.`;if(e.fileiras===0)return``;let n=t.sequencia>1?` Sequência de ${t.sequencia}!`:``;return`${N(e.fileiras,`fileira`,`fileiras`)}: mais ${e.pontos} pontos.${n}`}(r,e),EC={...r,vez:i},clearTimeout(DC),DC=setTimeout(()=>{EC=null,n()},xC),e.acabou&&(kC=nl(OS,e.nivel,e.pontos)),(kC||r.limpou)&&I(),AS(e),n()}function PC(e,t,n,r){let i=e.mao[t];if(!i)return null;let{largura:a,altura:o}=MC(i),s=n/uC-a/2,c=r/uC-o/2,l=null,u=bC;for(let n of zS(e.parede,i.forma)){let e=Math.hypot(n%8-s,Math.floor(n/8)-c);e>=u||(u=e,l={i:t,casa:n})}return l}function FC(e){let t=e.currentTarget.getBoundingClientRect(),n=hC/t.width;return[(e.clientX-t.left)*n-fC,(e.clientY-t.top)*n-fC]}var IC=(e,t)=>((e,t,n)=>w`<use href=${`#lj-${e}`} transform=${`translate(${t} ${n}) scale(${uC/100})`}></use>`)(e,(t%8+.5)*uC,(Math.floor(t/8)+.5)*uC);function LC(e){let{largura:t,altura:n,casas:r}=MC(e);return w`<g transform=${`translate(${-t*uC/2} ${-n*uC/2})`}>
    ${r.map(t=>IC(e.cor,t))}</g>`}var RC=e=>w`${e.saem.map(({casa:e,cor:t})=>w`<g class="lj__sai" style=${`--espera:${(e%8+Math.floor(e/8))*18}ms`}
        >${IC(t,e)}</g>`)}${e.fileiras===0?T:w`<text class="lj__ganho" x=${dC/2} y=${dC/2}>+${e.pontos}</text>`}`,zC=Array.from({length:64},(e,t)=>w`<rect class="lj__vazia" x=${t%8*uC+.4}
    y=${Math.floor(t/8)*uC+.4} width=${11.2} height=${11.2} rx="1.8"></rect>`),ew={id:`ladrilhos`,nome:`Ladrilhos`,frase:`Encaixe as peças na parede e feche fileiras inteiras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?kS():null;return n===null?function(e){let t=kS(),n=j(OS);return R({jogo:`ladrilhos`,classe:`lj`,nome:`Ladrilhos`,regra:`Arraste as peças para a parede. A fileira cheia sai, deitada ou em pé, e abre espaço. Complete várias de uma vez, ou em jogadas seguidas, para valer mais. As peças não viram, e acaba quando nenhuma cabe.`,continuar:t!==null&&!t.acabou&&t.pontos>0?{href:`#/ladrilhos/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:Object.keys(lC).map(t=>{let r=n[t];return{id:t,nome:lC[t].nome,detalhe:r===void 0?lC[t].detalhe:`recorde: ${r}`,escolher:()=>jC(t,e)}})})}(t):function(e,t){let n=SC?.andou?SC:null,r=n===null?null:e.mao[n.i],i=n===null?CC===null||wC===null?TC:{i:CC,casa:wC}:PC(e,n.i,n.x,n.y),a=e.parede.filter(e=>e!==0).length;return C`<main class="jg lj" data-jogo="ladrilhos">
    ${L(`#/ladrilhos`,`Menu`,`${e.pontos} pontos`,e.sequencia>1?C`<span class="lj__sequencia">×${e.sequencia}</span>`:T)}
    <svg
      class="lj__quadro jg__toque"
      style=${`--razao:${hC/gC}`}
      viewBox="${-4} ${-4} ${hC} ${gC}"
      role="img"
      aria-label=${`A parede: ${a} de 64 casas com ladrilho.`}
      data-ocupadas=${a}
      @pointerdown=${n=>function(e,t,n){if(e.acabou||t.button!==0||!t.isPrimary)return;let[r,i]=FC(t);if(i>dC+fC){let n=Math.min(Math.max(Math.floor(r/mC),0),2);if(!e.mao[n])return;t.currentTarget.setPointerCapture(t.pointerId),SC={i:n,x0:r,y0:i,x:r,y:i,andou:!1};return}if(CC===null){OC=`Arraste uma peça do balcão até a parede.`,n();return}let a=function(e,t,n){let r=TC===null?null:e.mao[TC.i];if(TC===null||!r||TC.i!==CC)return null;let{largura:i,altura:a}=MC(r),o=Math.floor(t/uC)-TC.casa%8,s=Math.floor(n/uC)-Math.floor(TC.casa/8);return o>=0&&s>=0&&o<i&&s<a?TC:null}(e,r,i)??PC(e,CC,r,i);a===null?(OC=`Aí esta peça não cabe.`,n()):NC(e,a,n)}(e,n,t)}
      @pointermove=${n=>function(e,t,n){let r=SC===null?null:e.mao[SC.i];if(SC===null||!r||!t.isPrimary)return;let[i,a]=FC(t),o=SC.andou||Math.hypot(i-SC.x0,a-SC.y0)>yC;o&&(TC=wC=CC=null,OC=``),SC={...SC,andou:o,x:i,y:((e,t,n)=>n.pointerType===`mouse`?t:t-vC-MC(e).altura*uC/2)(r,a,t)},n()}(e,n,t)}
      @pointerup=${()=>function(e,t){let n=SC;if(SC=null,n!==null){if(!n.andou)CC=CC===n.i?null:n.i,TC=wC=null,OC=CC===null?``:`Agora toque na parede, ou arraste a peça até lá.`;else{let r=PC(e,n.i,n.x,n.y);if(r!==null){NC(e,r,t);return}}t()}}(e,t)}
      @pointercancel=${()=>{SC=null,t()}}
    >
      <defs>${Ty([],()=>jl.map((e,t)=>w`<g id=${`lj-${t+1}`}>${e}</g>`))}</defs>
      <rect class="lj__moldura" x="-3" y="-3" width=${dC+6} height=${dC+6} rx="4"></rect>
      ${zC}${e.parede.map((e,t)=>e===0?T:IC(e,t))}
      ${function(e,t,n){if(t===null||!n)return T;let{largura:r,altura:i,casas:a}=MC(n),o=t.casa%8*uC,s=Math.floor(t.casa/8)*uC,c=RS(e.parede,n.forma,t.casa);return w`${(c?eC(tC(e.parede,n.forma,t.casa,n.cor)).casas:[]).map(e=>w`<rect class="lj__cheia" x=${e%8*uC} y=${Math.floor(e/8)*uC}
      width=${uC} height=${uC}></rect>`)}
  <g class="lj__sombra" data-casa=${t.casa} ?data-dica=${t===TC} ?data-nao=${!c}
    transform=${`translate(${o} ${s})`}>
    <rect class="lj__alvo" width=${r*uC} height=${i*uC}></rect>
    ${a.map(e=>IC(n.cor,e))}
  </g>`}(e,i,i===null?null:e.mao[i.i])}
      ${EC===null||A1()?T:Pr(EC.vez,RC(EC))}
      <rect class="lj__balcao" x="-3" y=${dC+5} width=${dC+6} height="35" rx="4"></rect>
      ${e.mao.map((t,r)=>{if(t===null||n!==null&&n.i===r)return T;let i=(r+.5)*mC;return w`<g class="lj__peca" data-i=${r} ?data-escolhida=${CC===r}
          ?data-presa=${zS(e.parede,t.forma).length===0}>
          <rect class="lj__vaga" x=${i-mC/2+1} y=${pC-15.5} width=${mC-2} height="32" rx="4"></rect>
          <g transform=${`translate(${i} ${pC+.5}) scale(${_C(MC(t))})`}>${LC(t)}</g></g>`})}
      ${n===null||!r?T:w`<g class="lj__levada" transform=${`translate(${n.x} ${n.y})`}>${LC(r)}</g>`}
    </svg>
    ${e.acabou?B(`Não cabe mais nenhuma`,`${e.pontos} pontos${kC?`, o seu recorde`:``}.`,`De novo`,()=>jC(e.nivel,t),{jogo:`ladrilhos`,texto:`Fiz ${e.pontos} pontos nos Ladrilhos, no ${lC[e.nivel].nome}.`}):C`<p class="jg__aviso jg__largura" role="status">${OC}</p>
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dicas===0?`As dicas acabaram`:`Dica (${e.dicas})`,()=>function(e,t){(TC=function(e){let t=e.mao.flatMap((t,n)=>t===null?[]:zS(e.parede,t.forma).map(r=>{let i=tC(e.parede,t.forma,r,1),a=nC(i),o=i.filter(e=>e!==0).length;return{i:n,casa:r,parede:i,nota:a*6-function(e){let t=0;for(let n=0;n<64;n+=1){let r=e[n]===0;n%8<7&&r!==(e[n+1]===0)&&(t+=1),n<56&&r!==(e[n+8]===0)&&(t+=1)}return t}(i)-o/2}}));t.sort((e,t)=>t.nota-e.nota);let n=t.find(({i:t,parede:n})=>iC(n,e.mao.flatMap((e,n)=>e===null||n===t?[]:[e.forma])))??t[0];return n===void 0?null:{i:n.i,casa:n.casa}}(e))!==null&&(CC=TC.i,wC=null,--e.dicas,OC=`Toque na sombra, e a peça vai para lá.`,AS(e),t())}(e,t),{desligado:e.dicas===0})}
            </div>`}
  </main>`}(n,t)},esquecer:AC,tecla:function(e,t){let n=kS();if(n===null||n.acabou)return!1;let r=Number(e)-1;if(e!==` `&&Number.isInteger(r)&&n.mao[r])return CC=r,TC=null,wC=zS(n.parede,n.mao[r].forma)[0]??0,t(),!0;let i=CC===null?null:n.mao[CC];if(CC===null||!i)return!1;let a=wC??TC?.casa??0,o=x1(e);if(o!==null){let{largura:e,altura:n}=MC(i),r=y1(a,o,8,8)??a;return wC=r%8+e<=8&&Math.floor(r/8)+n<=8?r:a,TC=null,t(),!0}return e!==`Enter`&&e!==` `||document.activeElement?.matches(`a, button`)?!1:(RS(n.parede,i.forma,a)?NC(n,{i:CC,casa:a},t):(OC=`Aí esta peça não cabe.`,t()),!0)}},tw=`jogos_ludo_partida`,nw=`jogos_ludo_opcoes`,rw=`jogos_ludo_vitorias`,iw=()=>O(tw),aw=e=>k(tw,e),ow=()=>({curta:!1,gente:!1,...O(nw)}),sw=e=>k(nw,{...ow(),...e}),cw=[2,3,4],lw={2:`Dois`,3:`Três`,4:`Quatro`},uw=500,dw=850,fw=140,pw=null,mw=null,hw;function gw(){clearTimeout(hw),hw=void 0,mw=pw=null}function _w(e,t){let{curta:n,gente:r}=ow();aw(function(e,t,n){let r=[...Ml[e]??[3,1]];return{cantos:r,gente:n,pecas:r.map(()=>Array.from({length:t},()=>0)),vez:0,dado:null,visto:6,seis:0,tentativas:Nl,rolagens:0,vencedor:null}}(e,n?2:4,r)),gw(),b(`ludo/jogar`),t()}var vw=e=>e.gente||e.vez===0,yw=e=>du[e],bw=e=>`${yw(e).artigo} ${yw(e).nome}`;function xw(e,t){clearTimeout(hw),hw=setTimeout(()=>{hw=void 0,t()},e)}function Sw(e){pw!==null&&(pw.agora>=pw.ate?pw=null:(pw.agora+=1,xw(fw,()=>Sw(e))),e())}function Cw(e,t,n){let r=e.vez,i=e.pecas.map(e=>[...e]);mw=null;let a=function(e,t){let{dado:n,vez:r}=e;if(n===null||!Ll(e).includes(t))return[];let i=e.pecas[r],a=Il(i[t],n);i[t]=a;let o=Rl(e,r,a);for(let[t,n]of o)e.pecas[t][n]=0;return e.dado=null,i.every(e=>e===57)?e.vencedor=r:n!==6&&o.length===0&&a!==57?zl(e):e.tentativas=0,o}(e,t),o=i[r]?.[t],s=e.pecas[r]?.[t];if(s!==o){if(aw(e),e.vencedor!==null&&(e.gente||e.vencedor===0)){if(!e.gente){let t=j(rw),n=String(e.pecas.length);k(rw,{...t,[n]:(t[n]??0)+1})}I()}A1()?n():(pw={quem:r,peca:t,ate:s,voltam:a.map(([e,t])=>[e,t,i[e]?.[t]]),agora:o},Sw(n))}}function ww(e,t){(function(e,t){if(e.dado!==null||e.vencedor!==null)return;let n=M(6,t)+1;e.dado=n,e.visto=n,e.rolagens+=1,e.seis=n===6?e.seis+1:0,--e.tentativas})(e,Math.random),aw(e),t()}var Tw={id:`ludo`,nome:`Ludo`,frase:`O dado, a volta e a corrida até o meio, com os bichos ou em família.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?iw():null;return n===null?function(e){let t=iw(),{curta:n,gente:r}=ow(),i=j(rw);return R({jogo:`ludo`,classe:`lu`,nome:`Ludo`,regra:`Tire 6 para sair de casa, dê a volta e leve todas as suas peças ao coração do tabuleiro, com a conta exata. Quem cai em cima de outro o manda para casa, menos nas estrelas. O 6 joga de novo.`,continuar:t!==null&&t.rolagens>0&&t.vencedor===null?{href:`#/ludo/jogar`,texto:`Continuar: ${N(t.pecas.length,`jogador`,`jogadores`)}`}:null,antes:C`<div class="jg__opcoes jg__largura">
      ${e0(`curta`,`Partida curta: duas peças para cada um`,n,e=>sw({curta:e}))}
      ${e0(`gente`,`Todos são gente, no mesmo aparelho`,r,t=>{sw({gente:t}),e()})}
    </div>`,titulo:`Jogo novo: quantos jogam`,escolhas:cw.map(t=>{let n=i[t]??0,a=N(t-1,`bicho`,`bichos`);return{id:String(t),nome:lw[t]??``,detalhe:r?`em roda`:n===0?`você e ${a}`:N(n,`vitória`,`vitórias`),escolher:()=>_w(t,e)}})})}(t):function(e,t){(function(e,t){if(e.vencedor!==null||pw!==null||hw!==void 0)return;if(e.dado===null){vw(e)||xw(uw,()=>ww(e,t));return}if(Ll(e).length===0){xw(dw,()=>{(function(e){if(e.dado===null||Ll(e).length>0)return;let t=e.pecas[e.vez].every(e=>e===0||e===57);e.dado=null,(!t||e.tentativas<=0||e.seis>=3)&&zl(e)})(e),aw(e),t()});return}let n=vw(e)?ru(e):function(e,t){let n=Ll(e);return t()<nu?n[M(n.length,t)]??null:tu(e,t)}(e,Math.random);n!==null&&xw(dw,()=>Cw(e,n,t))})(e,t);let n=e.vencedor!==null&&pw===null,r=vw(e)&&pw===null&&e.vencedor===null,i=r?Ll(e):[],a=r&&e.dado===null,o=[0,1,2,3].map(t=>{let n=e.cantos.indexOf(t);return n<0?null:n}),s=pw?.quem??e.vez;return C`<main class="jg lu" data-jogo="ludo">
    ${L(`#/ludo`,`Menu`,`Ludo`,N(e.pecas.length,`jogador`,`jogadores`))}
    <svg class="lu__mesa" viewBox="-7 -7 314 318" role="group" aria-label="O tabuleiro">
      ${function(e){let t=t=>{let n=e[t];return n==null?{cor:`#ffdcae`,clara:`#fff6e6`,escura:`#e9b877`}:du[n]};return w`<rect x="-6" y="-2" width="312" height="312" rx="18" fill="#a83a12"></rect>
    <rect x="-6" y="-6" width="312" height="312" rx="18" fill="#ff8b4a"></rect>
    <rect x="0" y="0" width="300" height="300" rx="13" fill="#ffe7c7"></rect>
    ${cu.map((e,n)=>{let[r,i]=fu(e),a=t(n);return w`<rect x=${r-58} y=${i-58} width="116" height="116" rx="17" fill=${a.escura}></rect>
        <rect x=${r-58} y=${i-58} width="116" height="112" rx="17" fill=${a.cor}></rect>
        <rect x=${r-41} y=${i-43} width="82" height="82" rx="20" fill=${a.clara}></rect>
        ${[-1,1].flatMap(e=>[-1,1].map(t=>w`<circle cx=${r+e*20} cy=${i+t*20} r="12"
          fill="#fff" stroke=${a.cor} stroke-width="2.5"></circle>`))}`})}
    ${ou.map((e,n)=>{let r=Math.floor(n/13),i=t(r),a=n%13==0,[o,s]=fu(e);return w`${a?mu(e,i.cor,i.escura):mu(e,`#fff`,`#eebf8c`)}
        ${Fl(n)?w`<g transform=${`translate(${o} ${s})`} fill=${a?`#fff`:`#ffd23f`} stroke=${a?i.escura:`#d98f00`}>${pu}</g>`:``}`})}
    ${su.map((e,n)=>e.map(e=>mu(e,t(n).cor,t(n).escura)))}
    ${[0,1,2,3].map(e=>w`<path d="M120 120 V180 L150 150 Z" transform=${`rotate(${e*90} 150 150)`} fill=${t(e).cor}
          stroke="#fff" stroke-width="2" stroke-linejoin="round"></path>`)}
    <circle cx="150" cy="150" r="10" fill="#fff"></circle>
    <g transform="translate(150 150.5) scale(1.1)" fill="#ff5d5d" stroke="#ff5d5d">
      <path d="M0 5.5 C-7 0 -6 -6 -2.5 -5.5 C-1 -5.3 0 -4 0 -3 C0 -4 1 -5.3 2.5 -5.5 C6 -6 7 0 0 5.5 Z"></path></g>`}(o)} ${function(e,t,n){let r=e.pecas.flatMap((t,n)=>t.map((t,r)=>{let i=function(e,t,n){return pw?.quem===t&&pw.peca===n?pw.agora:pw?.voltam.find(([e,r])=>e===t&&r===n)?.[2]??e.pecas[t]?.[n]}(e,n,r),[a,o]=fu(function(e,t,n){if(n===0){let[n,r]=cu[e];return[n+(t%2==0?-1:1),r+(t<2?-1:1)]}if(n===57){let[n,r]=iu([6.05,7],e),i=(t-1.5)*.42;return e%2==0?[n,r+i]:[n+i,r]}let r=Pl(e,n);return r===null?su[e][n-52]:ou[r]}(e.cantos[n],r,i));return{quem:n,i:r,andou:i,x:a,y:o}}));return r.map(({quem:i,i:a,andou:o,x:s,y:c},l)=>{let u=o===57?[]:r.filter(e=>e.x===s&&e.y===c),d=u.findIndex(e=>e===r[l]),f=u.length>1||o===57?.62:.86,p=u.length>1?d%2==0?-4.5:4.5:0,m=u.length>2?d<2?-4.5:4.5:0,h=i===e.vez&&t.includes(a),g=()=>{h&&Cw(e,a,n)};return w`<g class="lu__peca" style=${`transform:translate(${s+p}px,${c+m}px) scale(${f})`}
        data-quem=${i} data-peca=${a} data-andou=${o} ?data-pode=${h} ?data-dica=${h&&mw===a}
        role=${h?`button`:`img`} tabindex=${h?0:T}
        aria-label=${`Peça ${a+1} d${bw(i)}: ${o===0?`em casa`:o===57?`chegou`:`andou ${N(o,`casa`,`casas`)}`}`}
        @click=${g}
        @keydown=${e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.stopPropagation(),g())}}>
      ${h?w`<circle class="lu__anel" r="14"></circle><circle r="17" fill="transparent"></circle>`:T}
      ${hu(i)}
    </g>`})}(e,i,t)}
    </svg>
    ${n?function(e,t){let n=e.vencedor,r=n===0&&!e.gente,i=e.pecas.flatMap((e,t)=>t===n?[]:[`${yw(t).nome}: ${e.filter(e=>e===57).length} de ${e.length}`]).join(` · `);return B(r?`Você ganhou!`:`${j2(bw(n))} ganhou!`,`No coração do tabuleiro: ${i}.`,`Jogar outra`,()=>_w(e.pecas.length,t),r?{jogo:`ludo`,texto:`Levei o Sapo ao coração do tabuleiro e ganhei no Ludo de ${N(e.pecas.length,`jogador`,`jogadores`)}.`}:null)}(e,t):C`<div
            class="lu__vez jg__largura"
            style=${`--lu-cor:${yw(s).cor};--lu-clara:${yw(s).clara}`}
            data-vez=${s}
          >
            <svg class="lu__cara" viewBox="-40 -42 80 80" aria-hidden="true">${yw(s).cara}</svg>
            <p role="status">${function(e){let t=vw(e),n=bw(e.vez);if(pw!==null)return pw.voltam.length>0?`${j2(bw(pw.quem))} manda ${pw.voltam.map(([e])=>bw(e)).join(` e `)} para casa!`:``;if(e.dado===null){if(!t)return`É a vez d${n}.`;let r=e.gente?`Vez d${n}`:`A sua vez`;return e.seis>0?`${r} de novo: jogue o dado.`:`${r}: jogue o dado.`}return e.seis>=3?`Três seis seguidos: passa a vez.`:Ll(e).length===0?`Deu ${e.dado}: não há peça que ande.`:t&&ru(e)===null?`Deu ${e.dado}: escolha a peça.`:`Deu ${e.dado}.`}(e)}</p>
            <button
              type="button"
              class="lu__dado"
              data-acao="rolar"
              data-deu=${e.visto}
              aria-label=${a?`Jogar o dado`:`O dado deu ${e.visto}`}
              ?disabled=${!a}
              @click=${()=>ww(e,t)}
            >
              ${Pr(e.rolagens,C`<svg viewBox="-32 -32 64 66" aria-hidden="true" ?data-rolou=${e.dado!==null}>
                  ${_u(e.visto)}
                </svg>`)}
            </button>
          </div>
          <div class="jg__acoes jg__largura">
            ${z(`dica`,`Dica`,()=>{mw=tu(e,Math.random),t()},{desligado:i.length<2||ru(e)!==null})}
          </div>`}
  </main>`}(n,t)},esquecer:gw},Ew=`jogos_mancala_partida`,Dw=`jogos_mancala_vitorias`,Ow=()=>O(Ew),kw=e=>k(Ew,e),Aw=14,H=e=>e===0?6:13,jw=e=>Array.from({length:6},(t,n)=>n+(e===0?0:7)),Mw=e=>+(e===0),Nw=e=>12-e,Pw=e=>({modo:e,lugares:Array.from({length:Aw},(e,t)=>t===H(0)||t===H(1)?[]:Array.from({length:4},(e,n)=>(t-+(t>6))*4+n)),vez:0,acabou:!1,ultima:null,historico:[]}),Fw=(e,t)=>(e.lugares[H(t)]??[]).length,Iw=(e,t)=>!e.acabou&&jw(e.vez).includes(t)&&(e.lugares[t]??[]).length>0;function Lw(e){let t=Fw(e,0)-Fw(e,1);return t===0?null:t>0?0:1}var Rw=e=>e.lugares.map(e=>e.length);function zw(e,t,n){let r=[...e],i=H(Mw(n)),a=r[t],o=t;for(r[t]=0;a>0;)(o=(o+1)%Aw)!==i&&(r[o]=r[o]+1,--a);let s=n===0?0:7,c=H(n);if(o>=s&&o<s+6&&r[o]===1){let e=Nw(o);r[e]>0&&(r[c]=r[c]+1+r[e],r[o]=0,r[e]=0)}let l=0,u=0;for(let e=0;e<6;e+=1)l+=r[e],u+=r[e+6+1];if(l>0&&u>0)return{contas:r,vez:o===c?n:Mw(n)};r[6]+=l,r[13]+=u;for(let e=0;e<6;e+=1)r[e]=0,r[e+6+1]=0;return{contas:r,vez:null}}function eT(e,t,n,r,i,a){a.nos+=1;let o=e[6]-e[13];if(t===null)return o*100;if(n<=0||a.nos>a.teto)return o;let s=t===0?0:7,c=t===0?-1/0:1/0,[l,u]=[r,i];for(let r=5;r>=0;--r){let i=s+r;if(e[i]===0)continue;let o=zw(e,i,t),d=eT(o.contas,o.vez,n-1,l,u,a);if(t===0?(c=Math.max(c,d),l=Math.max(l,c)):(c=Math.min(c,d),u=Math.min(u,c)),l>=u)break}return c}var tT=.5,nT={facil:1,medio:3},rT=6e4,iT=16;function aT(e,t,n,r,i){let a=t===0?1:-1,o=null,s=-1/0;for(let c of n){let n=zw(e,c,t),l=a*eT(n.contas,n.vez,r-1,-1/0,1/0,i);if(i.nos>i.teto)return null;l>s&&([o,s]=[c,l])}return o}function oT(e,t,n,r){let i=jw(t).filter(t=>e[t]!==0);if(i.length<2)return i[0]??null;let a=M(i.length,r),o=[...i.slice(a),...i.slice(0,a)];if(n===`facil`&&r()<tT)return o[0]??null;let s={nos:0,teto:rT};if(n!==`dificil`)return aT(e,t,o,nT[n],s);let c=o[0]??null;for(let n=2;n<=iT;n+=1){let r=aT(e,t,o,n,s);if(r===null)break;c=r}return c}var sT={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},cT=220,lT=44,uT=74,dT=uT+lT*6+66,fT=62,pT=158,mT=230,hT=650,gT=null,_T,vT,yT=null,bT=``;function xT(){clearTimeout(_T),clearTimeout(vT),vT=void 0,yT=gT=null,bT=``}function ST(e,t){kw(Pw(e)),xT(),b(`mancala/jogar`),t()}var CT=e=>e.modo!==`dupla`&&e.vez===1,wT=e=>{if(e===H(0))return[cT/2,dT-33];if(e===H(1))return[cT/2,33];let[t,n]=e<6?[fT,e]:[pT,12-e];return[t,uT+lT*(n+.5)]},TT=(e,t)=>e.modo===`dupla`?t===0?`O lado esquerdo`:`O lado direito`:`O Elefante`;function ET(e,t,n){let r=e.vez,i=e.lugares,a=function(e,t){if(!Iw(e,t))return null;let n=e.vez;e.historico.push({lugares:e.lugares,vez:n});let r=e.lugares.map(e=>[...e]),i=r[t];r[t]=[];let a=function(e,t,n){let r=H(Mw(n)),i=[];for(let n=e;i.length<t;)(n=(n+1)%Aw)!==r&&i.push(n);return i}(t,i.length,n);i.forEach((e,t)=>r[a[t]]?.push(e));let o=a.at(-1),s=r[H(n)],c=Nw(o),l=null;if(jw(n).includes(o)&&r[o]?.length===1&&(r[c]??[]).length>0){l=[o,c];for(let e of l)s.push(...r[e]),r[e]=[]}let u=[0,1].some(e=>jw(e).every(e=>r[e]?.length===0));if(u)for(let e of[0,1])for(let t of jw(e))r[H(e)]?.push(...r[t]),r[t]=[];let d=!u&&o===H(n);return e.lugares=r,e.acabou=u,e.ultima=t,d||(e.vez=Mw(n)),{cova:t,caminho:a,repete:d,tomou:l,varreu:u}}(e,t);if(a===null)return;yT=null,bT=``;let o=e.acabou&&Lw(e)===0&&e.modo!==`dupla`;if(o){let t=j(Dw);k(Dw,{...t,[e.modo]:(t[e.modo]??0)+1})}kw(e);let s=function(e,t,n){let r=e.map(e=>[...e]),i=r[t.cova];r[t.cova]=[];let a=e=>({lugares:r.map(e=>[...e]),mao:[...i],sobre:e}),o=[a(t.cova)];for(let e of t.caminho)r[e]?.push(i.shift()),o.push(a(e));if(t.tomou!==null){for(let e of t.tomou)r[H(n)]?.push(...r[e]),r[e]=[];o.push(a(H(n)),a(H(n)))}return o}(i,a,r),c=a.tomou===null?0:(s.at(-1)?.lugares[H(r)]??[]).length-(s.at(-3)?.lugares[H(r)]??[]).length,l=()=>{gT=null,bT=function(e,t,n,r){let i=n===0&&e.modo!==`dupla`;if(t.tomou!==null){let t=N(r,`semente`,`sementes`);return i?`Você levou ${t}!`:`${TT(e,n)} levou ${t}.`}return t.repete?i?`Caiu no seu pote: jogue de novo!`:`${TT(e,n)} joga de novo.`:``}(e,a,r,c),(o||e.acabou&&e.modo===`dupla`&&Lw(e)!==null)&&I(),n()};if(A1()){l();return}let u=e=>{(gT=s[e]??null)===null?l():(n(),_T=setTimeout(()=>u(e+1),mT))};u(0)}function DT(e,t,n){e.acabou||gT!==null||CT(e)||(Iw(e,t)?ET(e,t,n):(bT=jw(e.vez).includes(t)?`Esta cova está vazia.`:`As suas covas são as da ${e.vez===0?`esquerda`:`direita`}.`,n()))}var OT=w`<rect x="2" y="6" width=${216} height=${dT-6} rx="34" fill="#7a3f14"></rect>
  <rect x="2" y="1" width=${216} height=${dT-8} rx="34" fill="#c97a35"></rect>
  <path d="M12 60 V300 M20 44 V330 M200 44 V330 M208 70 V290 M104 90 V320 M116 100 V300" stroke="#b56a29"
    stroke-width="2.5" stroke-linecap="round" fill="none"></path>
  <path class="mc__rumo" d="M110 176 v60 m-8 -9 l8 9 l8 -9"></path>`;function kT(e,t){let[n,r]=wT(H(e));return w`<g data-pote=${e} data-quantas=${t}>
    <rect class="mc__beira" data-lado=${e} x=${n-74} y=${r-25} width="148" height="50" rx="25"></rect>
    <rect class="mc__fundo" x=${n-70} y=${r-20} width="140" height="42" rx="21"></rect>
  </g>`}var AT={id:`mancala`,nome:`Mancala`,frase:`Semeie cova a cova e encha o pote antes do Elefante.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?Ow():null;return n===null?function(e){let t=Ow(),n=j(Dw);return R({jogo:`mancala`,classe:`mc`,nome:`Mancala`,regra:`Toque numa cova sua: as sementes dela caem uma a uma nas seguintes e no seu pote. Se a última cair no pote, você joga de novo. Se cair numa cova sua que estava vazia, leva essa e as da cova em frente. Ganha quem juntar mais.`,continuar:t!==null&&!t.acabou&&t.historico.length>0?{href:`#/mancala/jogar`,texto:`Continuar: ${sT[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(sT).map(t=>{let r=n[t]??0,i=r===0?`o Elefante`:N(r,`vitória`,`vitórias`);return{id:t,nome:sT[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>ST(t,e)}})})}(t):function(e,t){{let n=e,r=t;!n.acabou&&CT(n)&&gT===null&&vT===void 0&&(vT=setTimeout(()=>{if(vT=void 0,n.modo===`dupla`)return;let e=oT(Rw(n),n.vez,n.modo,Math.random);e!==null&&ET(n,e,r)},hT))}let n=gT?.lugares??e.lugares,r=e=>(n[e]??[]).length,i=e.acabou&&gT===null,a=gT===null&&!CT(e);return C`<main class="jg mc" data-jogo="mancala">
    ${L(`#/mancala`,`Menu`,sT[e.modo],`${r(H(0))} × ${r(H(1))}`)}
    <svg
      class="mc__tabuleiro"
      viewBox="0 0 ${cT} ${dT}"
      role="group"
      aria-label="O tabuleiro. As covas da esquerda descem para o pote de baixo, e as da direita sobem para o de cima."
      data-vez=${e.vez}
      ?data-ocupado=${gT!==null}
      @click=${n=>{let r=n.target.closest(`[data-cova]`);r!==null&&DT(e,Number(r.dataset.cova),t)}}
    >
      ${Ty([],()=>OT)} ${kT(1,r(H(1)))} ${kT(0,r(H(0)))}
      ${n.map((t,n)=>n===H(0)||n===H(1)?T:function(e,t,n){let[r,i]=wT(t),a=t<6,o=gT===null&&!CT(e)&&Iw(e,t),s=a?`da esquerda`:`da direita`,c=a?t+1:12-t+1;return w`<g class="mc__cova" role="button" tabindex=${o?0:-1} data-cova=${t} data-lado=${+!a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${yT===t}
      ?data-ultima=${e.ultima===t&&gT===null}
      aria-label=${`Cova ${c} ${s}: ${N(n,`semente`,`sementes`)}`}>
    <ellipse class="mc__beira" cx=${r} cy=${i} rx="36" ry="19.5"></ellipse>
    <ellipse class="mc__fundo" cx=${r} cy=${i+1} rx="32" ry="16.5"></ellipse>
    <text class="mc__conta" x=${a?15:205} y=${i+5}>${n}</text>
  </g>`}(e,n,r(n)))}
      ${function(e){let t=new Map;if((gT?.lugares??e.lugares).forEach((e,n)=>{let[r,i]=wT(n);e.forEach((e,a)=>{let[o,s]=function(e,t){let[n,r,i]=e===H(0)||e===H(1)?[26,52,15]:[11,23,10.5],a=t%n,o=Math.sqrt((a+.4)/n),s=a*2.4+e,c=Math.floor(t/n);return[Math.cos(s)*o*r+c*1.5,Math.sin(s)*o*i-c*2.5]}(n,a);t.set(e,[r+o,i+s,!1])})}),gT!==null){let[e,n]=wT(gT.sobre);gT.mao.forEach((r,i)=>{let a=i*2.4,o=3.6*Math.sqrt(i);t.set(r,[e+Math.cos(a)*o,n-15+Math.sin(a)*o,!0])})}return[...t.keys()].sort((e,t)=>e-t).map(e=>{let[n,r,i]=t.get(e);return w`<g class="mc__semente" ?data-mao=${i}
        style=${`transform:translate(${n.toFixed(1)}px,${r.toFixed(1)}px)`}>${xu(e)}</g>`})}(e)}
      <g class="mc__placa" transform=${`translate(196 33)`}>
        <text class="mc__conta" y="5">${r(H(1))}</text>
      </g>
      <g class="mc__placa" transform=${`translate(24 ${dT-33})`}>
        <text class="mc__conta" y="5">${r(H(0))}</text>
      </g>
      ${e.modo===`dupla`?T:w`<g class="mc__elefante" ?data-pensa=${CT(e)&&!e.acabou} transform="translate(25 27) scale(0.44)"
              >${yu}</g>`}
    </svg>
    ${i?function(e,t){let[n,r]=[Fw(e,0),Fw(e,1)],i=Lw(e),a=`${Math.max(n,r)} sementes a ${Math.min(n,r)}.`,[o,s]=i===null?[`Empate`,`Vinte e quatro sementes para cada lado.`]:e.modo===`dupla`?[`${TT(e,i)} ganhou!`,a]:i===0?[`Você ganhou!`,a]:[`O Elefante ganhou`,`${a} Desfazer volta a última jogada, para tentar outro caminho.`];return B(o,s,`Jogar outra`,()=>ST(e.modo,t),i===0&&e.modo!==`dupla`?{jogo:`mancala`,texto:`Ganhei do Elefante na Mancala, no ${sT[e.modo]}: ${n} sementes a ${r}.`}:null)}(e,t):C`<p class="jg__aviso jg__largura" role="status">${gT===null?CT(e)?bT===``?`O Elefante está pensando…`:bT:bT===``?e.modo===`dupla`?`A vez é do lado ${e.vez===0?`esquerdo`:`direito`}.`:`A sua vez: as suas covas são as da esquerda.`:bT:``}</p>`}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{xT(),function(e){for(;;){let t=e.historico.pop();if(t===void 0||(e.lugares=t.lugares,e.vez=t.vez,e.acabou=!1,e.ultima=null,e.modo===`dupla`||e.vez===0))return}}(e),kw(e),t()},{desligado:e.historico.length===0||e.acabou&&Lw(e)===0})}
      ${z(`dica`,`Dica`,()=>{yT=oT(Rw(e),e.vez,`dificil`,Math.random),bT=`Experimente a cova acesa.`,t()},{desligado:e.acabou||!a})}
    </div>
  </main>`}(n,t)},esquecer:xT,tecla:(e,t)=>{let n=Ow();if(n===null)return!1;let r=Number(e);if(e!==` `&&Number.isInteger(r)&&r>=1&&r<=6)return DT(n,n.vez===0?r-1:12-r+1,t),!0;let i=document.activeElement?.closest(`[data-cova]`);return!i||e!==`Enter`&&e!==` `?!1:(DT(n,Number(i.dataset.cova),t),!0)}},jT=`jogos_memoria_partida`,MT=`jogos_memoria_recordes`,NT=()=>O(jT),PT=e=>k(jT,e),FT={12:3,16:4,24:4},IT=e=>e.achadas.length===e.cartas.length;function LT(e){e.viradas.length===2&&(e.viradas=[])}var RT=1200,zT=!1,eE;function tE(){zT=!1,clearTimeout(eE)}function nE(e,t){PT(function(e,t,n){let r=rl(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:rl([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}(e,nv.length,Math.random)),tE(),b(`memoria/jogar`),t()}var rE={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?NT():null;return n===null?function(e){let t=NT(),n=j(MT);return R({jogo:`memoria`,classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!IT(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(FT).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${N(r,`jogada`,`jogadas`)}`,escolher:()=>nE(t,e)}})})}(t):function(e,t){let n=FT[e.tamanho],r=e.cartas.length/n;return C`<main class="jg mm" data-jogo="memoria">
    ${L(`#/memoria`,`Menu`,N(e.jogadas,`jogada`,`jogadas`),A(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=nv[n];return C`<button
          type="button"
          class="mm__carta jg__tingido"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>function(e,t,n){if(IT(e))return;clearTimeout(eE);let r=e.achadas.length;(function(e,t){if(LT(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])})(e,t),IT(e)&&(zT=tl(MT,e.tamanho,e.jogadas)),PT(e),e.viradas.length===2&&(eE=setTimeout(()=>{LT(e),PT(e),n()},RT)),n();let i=e.achadas.slice(r);i.length!==0&&requestAnimationFrame(()=>{M1(...i.map(e=>document.querySelector(`.mm__carta[data-i="${e}"]`))),IT(e)&&I()})}(e,r,t)}
        >
          ${a?F1(o?.svg??``):l1}
        </button>`})}
    </div>
    ${IT(e)?B(`Todos os pares!`,`Em ${N(e.jogadas,`jogada`,`jogadas`)} e ${A(e.segundos)}${zT?`, o seu recorde`:``}.`,`Jogar outro`,()=>nE(e.tamanho,t),{jogo:`memoria`,texto:`Achei todos os pares da Memória em ${N(e.jogadas,`jogada`,`jogadas`)}, com ${e.cartas.length} cartas.`}):T}
  </main>`}(n,t)},esquecer:tE,bater:()=>{let e=NT();return e===null||IT(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,PT(e),!0)}},iE=`jogos_minas_partida`,aE=`jogos_minas_tempos`,oE=()=>O(iE),sE=e=>k(iE,e),cE={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},lE=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function uE(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var dE=e=>{let{largura:t,altura:n}=cE[e];return Array.from({length:t*n},(e,r)=>uE(r,t,n))};function fE(e,t){let{largura:n,altura:r}=cE[e.nivel],i=new Set(e.minas);return uE(t,n,r).filter(e=>i.has(e)).length}function pE(e,t,n){let{largura:r,altura:i}=cE[e],a=r*i,o=dE(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}var mE=e=>e.estado===`ganhou`||e.estado===`perdeu`;function hE(e,t){let{largura:n,altura:r,minas:i}=cE[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=uE(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}var gE={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},_E=400,vE=!1,yE=!1,bE,xE=!1;function SE(){clearTimeout(bE)}function CE(){yE=vE=!1,SE()}function wE(e,t){sE(lE(e)),CE(),b(`minas/jogar`),t()}function TE(e,t,n,r){mE(e)||(n?function(e,t){mE(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}(e,t):function(e,t,n){if(mE(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=function(e,t,n){let{largura:r,altura:i,minas:a}=cE[e],o=new Set([t,...uE(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=rl(s,n).slice(0,a);if(pE(e,new Set(r),t))return r}}(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){hE(e,[t]);return}let{largura:r,altura:i}=cE[e.nivel],a=uE(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===fE(e,t)&&hE(e,a)}(e,t,Math.random),e.estado===`ganhou`&&(yE=tl(aE,e.nivel,e.segundos),I()),sE(e),r())}var EE=C`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path d="M34 90 V14" stroke="#fff" stroke-width="10" stroke-linecap="round"></path>
  <path
    d="M36 16 L82 33 L36 54 Z"
    fill="#ff3b3b"
    stroke="#fff"
    stroke-width="6"
    stroke-linejoin="round"
  ></path>
</svg>`,DE=C`<svg viewBox="0 0 100 100" aria-hidden="true">
  <path
    d="M50 10 V90 M10 50 H90 M22 22 L78 78 M78 22 L22 78"
    stroke="#322c47"
    stroke-width="9"
    stroke-linecap="round"
  ></path>
  <circle cx="50" cy="50" r="28" fill="#322c47"></circle>
  <circle cx="41" cy="41" r="7" fill="#fff"></circle>
</svg>`,OE={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?oE():null;return n===null?function(e){let t=oE(),n=j(aE);return R({jogo:`minas`,classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${gE[t.nivel]}`}:null,escolhas:Object.keys(cE).map(t=>{let r=n[t];return{id:t,nome:gE[t],detalhe:r===void 0?`${cE[t].minas} minas`:A(r),escolher:()=>wE(t,e)}})})}(t):function(e,t){let{largura:n,altura:r,minas:i}=cE[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return C`<main class="jg cm" data-jogo="minas">
    ${L(`#/minas`,`Menu`,`${i-o.size} minas`,A(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?fE(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return C`<button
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
          @pointerdown=${n=>{xE=!1,SE(),n.pointerType!==`mouse`&&(bE=setTimeout(()=>{xE=!0,TE(e,i,!0,t)},_E))}}
          @pointerup=${SE}
          @pointerleave=${SE}
          @pointercancel=${SE}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&TE(e,i,!0,t)}}
          @click=${()=>{xE||TE(e,i,vE&&!c,t),xE=!1}}
        >
          ${d?DE:u?EE:c&&l>0?l:T}
        </button>`})}
    </div>
    ${mE(e)?B(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${A(e.segundos)}${yE?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>wE(e.nivel,t),e.estado===`ganhou`?{jogo:`minas`,texto:`Limpei o Campo Minado no ${gE[e.nivel]} em ${A(e.segundos)}.`}:null):C`<div class="jg__acoes jg__largura">
            ${z(`bandeira`,`Pôr bandeiras`,()=>{vE=!vE,t()},{ligado:vE})}
          </div>`}
  </main>`}(n,t)},esquecer:CE,bater:()=>{let e=oE();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,sE(e),!0)}},kE=`jogos_minigolfe_partida`,AE=`jogos_minigolfe_recordes`,jE=e=>e!==null&&Du[e.campo]?.buracos[e.qual]!==void 0&&Array.isArray(e.tacadas)&&e.tacadas.length===e.qual+1&&Number.isFinite(e.bola?.x+e.bola?.y);function ME(){let e=O(kE);return jE(e)?e:null}function NE(e){let t=e.bola.vx===0&&e.bola.vy===0,[n,r]=t?[e.bola.x,e.bola.y]:e.de,i=!t&&(e.tacadas[e.qual]??0)>=10;k(kE,{...e,bola:{x:n,y:r,vx:0,vy:0},feito:i?`teto`:e.feito,rola:0,sobra:0})}var PE=4,FE=3,IE=.05,LE=160,RE=null,zE=null,eD=null,tD=null,nD=``,rD=!1,iD=null;function aD(){zE?.parar(),tD=eD=RE=zE=null,nD=``,rD=!1,iD=null}function oD(e,t){var n;aD(),NE((n=Du[e].buracos[0],{campo:e,qual:0,tacadas:[0],bola:ad(n),de:n.saida,feito:null,tempo:0,rola:0,sobra:0})),b(`minigolfe/jogar`),t()}var sD={agua:`Caiu na água: mais uma tacada.`,toca:`Entrou na toca!`,cogumelo:`Boing!`,parou:``};function cD(e,t){nD=sD[t]??nD,t===`cogumelo`?iD={qual:(id(e).cogumelos??[]).findIndex(([t,n])=>Math.hypot(e.bola.x-t,e.bola.y-n)<5+Ou+1),falta:LE}:t!==`toca`&&(cd(e)&&(rD=tl(AE,e.campo,ld(e))),(rD||t===`caiu`&&e.tacadas[e.qual]===1)&&I(),NE(e))}function lD(e,t,n){eD=null,nD=``,function(e,t,n){return od(e)||e.feito!==null?!1:(e.tacadas[e.qual]=(e.tacadas[e.qual]??0)+1,e.de=[e.bola.x,e.bola.y],[e.bola.vx,e.bola.vy]=xd(t,n),e.rola=0,!0)}(e,t.rumo,t.forca)&&NE(e),n()}var uD=e=>e.feito===null&&!od(e);function dD(e,t,n,r){tD?.id===t.pointerId&&(tD=null,n&&eD!==null?lD(e,eD,r):(eD=null,r()))}function fD(e){let t=ME(),n=j(AE);return R({jogo:`minigolfe`,classe:`mg`,nome:`Minigolfe`,regra:`Puxe para trás, em qualquer lugar da tela, e solte: quanto mais longe, mais forte. Leve a bola ao buraco da bandeira com o mínimo de tacadas. São seis buracos por campo.`,continuar:t!==null&&!cd(t)&&ld(t)>0?{href:`#/minigolfe/jogar`,texto:`Continuar: ${Du[t.campo].nome}, buraco ${t.qual+1}`}:null,titulo:`Escolha o campo`,escolhas:Object.keys(Du).map(t=>{let r=n[t];return{id:t,nome:Du[t].nome,detalhe:r===void 0?`meta: ${ud(t)}`:`recorde: ${r}`,escolher:()=>oD(t,e)}})})}var pD=e=>(id(e).moveis??[]).map(t=>{if(t.tipo===`catavento`){let n=_d(t,e.tempo)*180/Math.PI;return w`<g transform=${`translate(${t.x} ${t.y}) rotate(${n})`}>${Ty([t],()=>(e=>w`${[`#ff4f7b`,`#ffd83d`,`#3fa9f5`,`#ff9f1c`].map((t,n)=>w`<g transform=${`rotate(${n*90})`}><path d=${`M0 0 L${e*.45} 5 L${e} ${ju} Z`} fill=${t} opacity="0.45"></path>
      <line x2=${e} stroke=${t} stroke-width=${ju*2} stroke-linecap="round"></line></g>`)}<circle r="2.6" fill="#fff"></circle><circle r="1.2" fill="#ff4f7b"></circle>`)(t.r))}</g>`}let[n,r]=gd(t,e.tempo);return w`<g transform=${`translate(${n} ${r}) rotate(${Math.sin(e.tempo/90)*6})`}>${tf}</g>`}),mD=e=>(id(e).cogumelos??[]).map(([e,t],n)=>w`<g transform=${`translate(${e} ${t}) scale(${iD?.qual===n?1.18:1})`}>${ef}</g>`),hD={id:`minigolfe`,nome:`Minigolfe`,frase:`Puxe, mire e solte: três campos, com água, ladeira e catavento.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?(RE??=ME())===null?fD(t):function(e,t){zE??=Rv(e=>function(e,t){if(!(RE===null||!(e=>e.feito===null&&(od(e)||(id(e).moveis??[]).length>0))(RE)&&iD===null)){iD!==null&&(iD.falta-=e)<=0&&(iD=null);for(let t of wd(RE,e))cD(RE,t);t()}}(e,t),t);let n=id(e),r=Math.hypot(e.bola.x-n.buraco[0],e.bola.y-n.buraco[1])<14,i=nD!==``||!uD(e)||(e.tacadas[e.qual]??0)>0||e.qual>0?nD:`Puxe para trás e solte.`;return C`<main class="jg mg" data-jogo="minigolfe">
    ${L(`#/minigolfe`,`Menu`,n.nome,C`<span aria-label=${`Buraco ${e.qual+1} de ${rd(e).length}`}
        >${e.qual+1} de ${rd(e).length}</span
      >`)}
    <div
      class="mg__area jg__toque"
      @pointerdown=${t=>function(e,t){uD(e)&&tD===null&&t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),tD={id:t.pointerId,x:t.clientX,y:t.clientY})}(e,t)}
      @pointermove=${e=>function(e,t){if(tD?.id!==e.pointerId)return;let n=e.currentTarget.querySelector(`.mg__campo`);if(n===null)return;let r=100/n.getBoundingClientRect().width,[i,a]=[(tD.x-e.clientX)*r,(tD.y-e.clientY)*r],o=Math.hypot(i,a);eD=o<PE?null:{rumo:Math.atan2(a,i),forca:Math.min(1,(o-PE)/42)},t()}(e,t)}
      @pointerup=${n=>dD(e,n,!0,t)}
      @pointercancel=${n=>dD(e,n,!1,t)}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div
        class="mg__campo"
        role="img"
        aria-label=${`${n.nome}: ${od(e)?`a bola está rolando`:`a bola está parada`}`}
        data-qual=${e.qual}
        data-tacadas=${e.tacadas[e.qual]??0}
        data-feito=${e.feito??T}
        ?data-rola=${od(e)}
        ?data-mira=${eD!==null}
      >
        ${Ty([e.campo,e.qual],()=>C`<svg viewBox="0 0 ${100} ${150}">${function(e,t){let n=Ed[t],r=kd(e.cerca),i=`mg-listras-${t}`;return w`
    <defs>
      <pattern id=${i} width="100" height="16" patternUnits="userSpaceOnUse">
        <rect width="100" height="16" fill=${n.grama}></rect><rect width="100" height="8" fill=${n.listra}></rect>
      </pattern>
      <clipPath id="mg-gramado"><path d=${r}></path></clipPath>
    </defs>
    <rect width=${100} height=${150} fill=${n.fora}></rect>
    ${function(e,t){let n=Od[t],r=[];for(let t=0;t<204;t+=1){let i=3+t%12*8.6+(Md(t+1)-.5)*5,a=4+Math.floor(t/12)*8.8+(Md(t+400)-.5)*5;if(Md(t+900)<.3||Ad(e,i,a)||!jd(e,i,a))continue;let o=n[Math.floor(Md(t+77)*n.length)];r.push(w`<g transform=${`translate(${i.toFixed(1)} ${a.toFixed(1)}) rotate(${Math.round(Md(t+5)*50-25)})`}>${o}</g>`)}return r}(e,t)}
    <path d=${r} transform="translate(0 2.4)" fill=${n.sombra} stroke=${n.sombra} stroke-width=${Au*2}
      stroke-linejoin="round"></path>
    <path d=${r} fill=${`url(#${i})`}></path>
    <g clip-path="url(#mg-gramado)">
      ${(e.ladeiras??[]).map(Ld)}${(e.areia??[]).map(Fd)}${(e.agua??[]).map(Id)}
    </g>
    <circle cx=${e.saida[0]} cy=${e.saida[1]} r="4.4" fill="#fff" opacity="0.45"></circle>
    ${(e.tocas??[]).map(({entra:e,sai:t})=>w`<g transform=${`translate(${e[0]} ${e[1]})`}>${Rd}</g>
        <g transform=${`translate(${t[0]} ${t[1]})`}>${zd}</g>`)}
    ${(e.blocos??[]).map(e=>{let t=kd(e);return w`<path d=${t} transform="translate(0 2)" fill="#00000033" stroke="#00000033" stroke-width=${Au*2}
          stroke-linejoin="round"></path>
        <path d=${t} fill=${n.brilho} stroke=${n.cerca} stroke-width=${Au*2} stroke-linejoin="round"></path>`})}
    ${(e.canteiros??[]).map(e=>w`<circle cx=${e.x} cy=${e.y+2} r=${e.r} fill="#00000033"></circle>
        <g transform=${`translate(${e.x} ${e.y})`}>${function(e,t){if(e===`praia`)return w`<circle r=${t} fill="#f5333f"></circle><circle r=${t*.76} fill="#fff"></circle>
      <circle r=${t*.52} fill="#f5333f"></circle><circle r=${t*.3} fill="#ffe14d"></circle>
      <path d=${`M0 0 L${t*2.2} ${-t*.7} A${t*2.3} ${t*2.3} 0 0 1 ${t*2.2} ${t*.7} Z`} class="mg__facho"></path>`;if(e===`parque`)return w`${Array.from({length:8},(e,n)=>{let[r,i]=[n*Math.PI/4,(n+1)*Math.PI/4];return w`<path d=${`M0 0 L${Math.cos(r)*t} ${Math.sin(r)*t} A${t} ${t} 0 0 1 ${Math.cos(i)*t} ${Math.sin(i)*t} Z`}
        fill=${n%2==0?`#ff5d8f`:`#fff`}></path>`})}<circle r=${t*.24} fill="#ffd83d"></circle>`;let n=t>10?9:5;return w`<circle r=${t} fill="#b5642a"></circle><circle r=${t-1.4} fill="#2f9150"></circle>
    ${Array.from({length:n},(e,r)=>{let i=r/n*Math.PI*2,a=[`#ff7aa8`,`#ffffff`,`#ffb347`][r%3];return w`<g transform=${`translate(${Math.cos(i)*t*.62} ${Math.sin(i)*t*.62})`}>${Dd(a)}</g>`})}<g transform="scale(1.3)">${Dd(`#c79bff`)}</g>`}(t,e.r)}</g>`)}
    <path d=${r} fill="none" stroke=${n.cerca} stroke-width=${Au*2} stroke-linejoin="round"></path>
    <path d=${r} fill="none" stroke=${n.brilho} stroke-width="0.9" stroke-linejoin="round" transform="translate(0 -0.5)"></path>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${ku+.7} fill="#ffffffaa"></circle>
    <circle cx=${e.buraco[0]} cy=${e.buraco[1]} r=${ku} fill="#1d1430"></circle>`}(n,e.campo)}</svg>`)}
        <svg viewBox="0 0 ${100} ${150}">
          ${mD(e)} ${pD(e)} ${eD===null?T:function(e,t){let n=`hsl(${Math.round(52-t.forca*52)} 100% ${Math.round(62-t.forca*8)}%)`,r=function(e,t,n,r){let i=id(e),[a,o]=xd(t,n),s={x:e.bola.x,y:e.bola.y,vx:a,vy:o},c={...i,moveis:[]},l=[],u=0;for(let e=0;u<r&&e<1500;e+=1){let[e,t]=[s.x,s.y];if(bd(s,c,0)!==null||s.vx===0&&s.vy===0)break;(u+=Math.hypot(s.x-e,s.y-t))>=(l.length+1)*5&&l.push([s.x,s.y])}return l}(e,t.rumo,t.forca,18+t.forca*42);return w`${r.map(([e,t],i)=>w`<circle class="mg__ponto" cx=${e} cy=${t} r=${1.5-i/r.length*.7} fill=${n}></circle>`)}
    <g transform=${`translate(${e.bola.x} ${e.bola.y}) rotate(${t.rumo*180/Math.PI})`}>${af(t.forca)}</g>`}(e,eD)}
          ${e.feito===`caiu`?T:w`<g transform=${`translate(${e.bola.x} ${e.bola.y})`}>${rf}</g>`}
          <g class="mg__bandeira" ?data-perto=${r} transform=${`translate(${n.buraco[0]} ${n.buraco[1]})`}>
            ${nf}
          </g>
        </svg>
      </div>
    </div>
    ${function(e){return C`<ol class="mg__cartao jg__largura" aria-label="As tacadas em cada buraco">
    ${rd(e).map((t,n)=>{let r=e.tacadas[n],i=n<e.qual||n===e.qual&&e.feito!==null;return C`<li
        ?data-agora=${n===e.qual}
        ?data-bom=${i&&(r??0)<=t.meta}
        aria-label=${`Buraco ${n+1}, meta ${t.meta}: ${r===void 0?`por jogar`:N(r,`tacada`,`tacadas`)}`}
      >
        <small>meta ${t.meta}</small><b>${r??`·`}</b>
      </li>`})}
  </ol>`}(e)}
    ${e.feito===null?C`<p class="jg__aviso mg__aviso jg__largura" role="status">${i}</p>`:function(e,t){let n=e.tacadas[e.qual]??0,{meta:r}=id(e);if(cd(e)){let n=ld(e);return B(rD?`Recorde do campo!`:`Campo completo!`,`${N(n,`tacada`,`tacadas`)} nos seis buracos. A meta era ${ud(e.campo)}.`,`Jogar de novo`,()=>oD(e.campo,t),{jogo:`minigolfe`,texto:`Fiz os seis buracos do Minigolfe com ${N(n,`tacada`,`tacadas`)}. A meta era ${ud(e.campo)}.`})}return B(e.feito===`teto`?`Este fica para a próxima`:n===1?`De primeira!`:n<r?`Melhor que a meta!`:n===r?`Na meta!`:`Entrou!`,e.feito===`teto`?`Foram 10 tacadas, o máximo por buraco.`:`${N(n,`tacada`,`tacadas`)}. A meta era ${r}.`,`Próximo buraco`,()=>{var n;(n=e).feito===null||sd(n)||(n.qual+=1,n.tacadas.push(0),n.feito=null,n.bola=ad(id(n)),n.de=id(n).saida,n.rola=0),nD=``,NE(e),t()})}(e,t)}
  </main>`}(RE,t):fD(t),esquecer:aD,tecla:(e,t)=>{if(RE===null||!uD(RE))return!1;let n={ArrowLeft:-3,ArrowRight:FE}[e],r={ArrowUp:IE,ArrowDown:-.05}[e],[i,a]=id(RE).buraco,o=eD??{rumo:Math.atan2(a-RE.bola.y,i-RE.bola.x),forca:.4};if(e===` `||e===`Enter`){if(eD===null)eD=o;else return lD(RE,eD,t),!0}else if(n!==void 0)eD={...o,rumo:o.rumo+n*Math.PI/180};else if(r!==void 0)eD={...o,forca:Math.min(1,Math.max(0,o.forca+r))};else return!1;return t(),!0}},gD=`jogos_paciencia_partida`,_D=`jogos_paciencia_tempos`,vD=()=>O(gD),yD=e=>k(gD,e),bD=[8,7,0],xD=e=>Math.floor(e/13),SD=e=>e%13,CD=e=>xD(e)%2==0,wD=12;function TD(e){let t=0;return{colunas:Array.from({length:7},(n,r)=>{let i=e.slice(t,t+r);return t+=r+1,{fechadas:i,abertas:[e[t-1]]}}),monte:e.slice(t),descarte:[],bases:[0,0,0,0]}}var ED=e=>({colunas:e.colunas.map(e=>({fechadas:[...e.fechadas],abertas:[...e.abertas]})),monte:[...e.monte],descarte:[...e.descarte],bases:[...e.bases]});function DD(e,t,n){if(t<7){let{abertas:r}=e.colunas[t];return n<1||n>r.length?null:r.slice(-n)}if(n!==1)return null;if(t===7)return e.descarte.length===0?null:e.descarte.slice(-1);let r=t-9,i=e.bases[r]??0;return i===0?null:[r*13+i-1]}function OD(e,t,n){let r=n[0];if(t>=9){let i=t-9;return n.length===1&&xD(r)===i&&e.bases[i]===SD(r)}let i=e.colunas[t];if(i===void 0)return!1;let a=i.abertas.at(-1);return a===void 0?SD(r)===wD:CD(a)!==CD(r)&&SD(a)===SD(r)+1}function kD(e,[t,n,r]){if(t===8)return n===7&&e.monte.length+e.descarte.length>0;if(t===n)return!1;let i=DD(e,t,r);return i!==null&&OD(e,n,i)}function AD(e,t,n){if(!kD(e,n))return!1;let[r,i,a]=n;if(r===8){if(e.monte.length===0)e.monte=e.descarte.reverse(),e.descarte=[];else for(let n=0;n<t&&e.monte.length>0;n+=1)e.descarte.push(e.monte.pop());return!0}let o=DD(e,r,a);if(r<7){let t=e.colunas[r];t.abertas.splice(-a);let n=t.abertas.length===0?t.fechadas.pop():void 0;n!==void 0&&t.abertas.push(n)}else r===7?e.descarte.pop():e.bases[r-9]=e.bases[r-9]-1;return i>=9?e.bases[i-9]=e.bases[i-9]+1:e.colunas[i]?.abertas.push(...o),!0}var jD=e=>e.bases.every(e=>e===13);function MD(e){if(e.monte.length+e.descarte.length>0||e.colunas.some(e=>e.fechadas.length>0))return null;for(let t=0;t<7;t+=1){let n=e.colunas[t]?.abertas.at(-1);if(n===void 0)continue;let r=[t,9+xD(n),1];if(kD(e,r))return r}return null}function ND(e,t){let n=SD(t),r=CD(t)?[1,3]:[0,2];return n<2||r.every(t=>e.bases[t]>=n)}function PD(e,t){let n=[...e.descarte,...[...e.monte].reverse()],r=new Set,i=[],a=e.descarte.length,o=0,s=0;for(;s<2;)a>0&&!r.has(a)&&(r.add(a),i.push({carta:n[a-1],toques:o})),a>=n.length?(a=0,s+=1):a=Math.min(a+t,n.length),o+=1;return i}function FD(e,t){let n=[],r=e.colunas.findIndex(e=>e.abertas.length===0),i=e.colunas.some(e=>e.fechadas.length>0&&SD(e.abertas[0])===wD);for(let t=0;t<7;t+=1){let{abertas:a,fechadas:o}=e.colunas[t],s=a.at(-1);if(s===void 0)continue;let c=[t,9+xD(s),1];if(kD(e,c)){if(ND(e,s))return[{jogadas:[c],peso:0}];n.push({jogadas:[c],peso:a.length===1&&o.length>0?80:50})}for(let s=0;s<7;s+=1){let c=[t,s,a.length];e.colunas[s]?.abertas.length===0&&s!==r||!kD(e,c)||(o.length>0?n.push({jogadas:[c],peso:60+o.length}):SD(a[0])!==wD&&n.push({jogadas:[c],peso:i?40:10}))}for(let r=1;r<a.length;r+=1){let i=a[r-1];if(e.bases[xD(i)]===SD(i))for(let o=0;o<7;o+=1){let s=[t,o,a.length-r];kD(e,s)&&n.push({jogadas:[s,[t,9+xD(i),1]],peso:35})}}}for(let{carta:i,toques:a}of PD(e,t)){let o=Array.from({length:a},()=>bD),s=9+xD(i);if(OD(e,s,[i])){let r=[...o,[7,s,1]];if(t===1&&ND(e,i))return[{jogadas:r,peso:0}];n.push({jogadas:r,peso:45-a/10})}for(let t=0;t<7;t+=1)e.colunas[t]?.abertas.length===0&&t!==r||!OD(e,t,[i])||n.push({jogadas:[...o,[7,t,1]],peso:30-a/10})}return n.sort((e,t)=>t.peso-e.peso)}var ID=(e,t)=>[e.bases,...e.colunas.map(e=>`${e.fechadas.length}:${e.abertas}`),[...e.descarte,...[...e.monte].reverse()],t===1?``:e.descarte.length].join(`|`);function LD(e,t,n){let r=new Set,i=[],a=e=>{if(jD(e))return!0;let o=ID(e,t);if(r.has(o)||r.size>=n)return!1;r.add(o);for(let{jogadas:n}of FD(e,t)){let r=ED(e);for(let e of n)AD(r,t,e);if(i.push(...n),a(r))return!0;i.length-=n.length}return!1};return a(e)?i:null}var RD=400,zD=5e3,eO=e=>JSON.stringify(e),tO=[[1,`Uma por vez`,`mais fácil`],[3,`Três por vez`,`mais difícil`]],nO=90,rO=8,iO=``,aO=null,oO=null,sO=!1,cO;function lO(){iO=``,oO=aO=null,sO=!1,clearTimeout(cO),cO=void 0,gO()}function uO(e,t){yD(function(e,t){for(;;){let n=rl(Array.from({length:52},(e,t)=>t),t),r=TD(n);if(LD(r,e,RD)!==null)return{compra:e,baralho:n,mesa:r,feitas:[],segundos:0,dicas:0}}}(e,Math.random)),lO(),b(`paciencia/jogar`),t()}function dO(e,t,n){jD(e.mesa)||(aO=null,iO=``,t===null||!(AD(e.mesa,e.compra,t)&&(e.feitas.push(t),1))?iO=`Esta carta ainda não tem para onde ir.`:jD(e.mesa)&&(e.dicas===0&&(sO=tl(_D,String(e.compra),e.segundos)),I()),yD(e),n())}function fO(e){let t=vD(),n=t===null?null:MD(t.mesa);t===null||n===null?(cO=void 0,e()):(cO=setTimeout(()=>fO(e),nO),dO(t,n,e))}function pO(e,[t,n,r]){if(t===8)return e.mesa.monte.length===0?`Dê a volta no monte.`:`Vire o monte.`;let i=t===7?e.mesa.descarte.at(-1):e.mesa.colunas[t]?.abertas.at(-r);if(i===void 0)return``;if(n>=9)return`${lf(i)}: suba para a base.`;let a=e.mesa.colunas[n]?.abertas.at(-1);return a===void 0?`${lf(i)}: leve para a coluna vazia.`:`${lf(i)}: ponha sobre ${lf(a)}.`}var mO=null,hO=!1;function gO(){for(let e of mO?.cartas??[])e.style.translate=``,e.classList.remove(`pc__carta--na-mao`);mO=null}var _O=e=>e?.closest(`[data-pilha]`)??null;function vO(e){if(mO?.andou)return;gO(),hO=!1;let t=e.target.closest(`[data-quantas]`),n=_O(t);if(t===null||n===null||e.button!==0||cO!==void 0)return;let r=[...n.querySelectorAll(`[data-quantas]`)];mO={de:Number(n.dataset.pilha),quantas:Number(t.dataset.quantas),x:e.clientX,y:e.clientY,cartas:r.slice(r.indexOf(t)),andou:!1}}function yO(e){if(mO===null)return;let t=e.clientX-mO.x,n=e.clientY-mO.y;if(!mO.andou){if(Math.hypot(t,n)<rO)return;mO.andou=!0,e.currentTarget.setPointerCapture(e.pointerId);for(let e of mO.cartas)e.classList.add(`pc__carta--na-mao`)}for(let e of mO.cartas)e.style.translate=`${t}px ${n}px`}var bO=e=>C`<b>${sf[SD(e)]}${uf(xD(e))}</b>${uf(xD(e))}`,xO=(e,t=0)=>C`<span
    class="pc__carta"
    style=${`--y:0;--x:${t}`}
    aria-hidden="true"
    ?data-vermelha=${CD(e)}
    >${bO(e)}</span
  >`,SO=.14,CO=.3,wO=3.9,TO={id:`paciencia`,nome:`Paciência`,frase:`O baralho clássico, do Ás ao Rei. Toda mesa tem solução.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?vD():null;return n===null?function(e){let t=vD(),n=j(_D);return R({jogo:`paciencia`,classe:`pc`,nome:`Paciência`,regra:`Suba cada naipe, do Ás ao Rei. Nas colunas, as cartas descem de valor alternando as cores, e só o Rei vai para a coluna vazia. Toque na carta e ela acha o lugar, ou arraste. Toda mesa tem solução.`,continuar:t!==null&&!jD(t.mesa)&&t.feitas.length>0?{href:`#/paciencia/jogar`,texto:`Continuar: ${tO.find(([e])=>e===t.compra)?.[1]??``}`}:null,titulo:`Jogo novo: quantas cartas o monte vira`,escolhas:tO.map(([t,r,i])=>{let a=n[t];return{id:String(t),nome:r,detalhe:a===void 0?i:A(a),escolher:()=>uO(t,e)}})})}(t):function(e,t){let{colunas:n,monte:r,descarte:i,bases:a}=e.mesa,o=aO?.[0],s=aO?.[1],c=(n,r,i,a=0)=>C`<button
      type="button"
      class="pc__carta"
      style=${`--y:${a};--x:0`}
      aria-label=${lf(n)}
      data-carta=${n}
      data-quantas=${i}
      ?data-vermelha=${CD(n)}
      ?data-dica=${o===r&&i<=(aO?.[2]??0)}
      @click=${()=>{hO?hO=!1:cO===void 0&&dO(e,function(e,t,n){let r=DD(e,t,n);if(r===null)return null;let i=9+xD(r[0]),a=Array.from({length:7},(e,t)=>t),o=a.filter(t=>e.colunas[t]?.abertas.length!==0),s=a.filter(t=>e.colunas[t]?.abertas.length===0),c=e.colunas[t],l=c?.fechadas.length===0&&c.abertas.length===n,u=[...t===i?[]:[i],...o,...l?[]:s].find(r=>kD(e,[t,r,n]));return u===void 0?null:[t,u,n]}(e.mesa,r,i),t)}}
    >
      ${bO(n)}
    </button>`,l=i.slice(-3),u=e.compra===3?.28:0;return C`<main class="jg pc" data-jogo="paciencia">
    ${L(`#/paciencia`,`Menu`,N(e.feitas.length,`jogada`,`jogadas`),A(e.segundos))}
    <div
      class="pc__mesa"
      @pointerdown=${vO}
      @pointermove=${yO}
      @pointerup=${n=>function(e,t,n){if(mO===null)return;let{de:r,quantas:i,andou:a,cartas:o}=mO,s=o[0]?.getBoundingClientRect();if(gO(),!a||s===void 0)return;hO=!0;let c=[[e.clientX,e.clientY],[s.left+s.width/2,s.top+s.height/3]];for(let[e,a]of c){let o=_O(document.elementFromPoint(e,a))?.dataset.pilha;if(o===void 0)continue;let s=[r,Number(o),i];if(kD(t.mesa,s)){dO(t,s,n);return}}}(n,e,t)}
      @pointercancel=${gO}
    >
      <div class="pc__pano">
        ${a.map((e,t)=>{let n=9+t,r=t*13+e-1;return C`<div
            class="pc__pilha pc__pilha--base"
            role="group"
            aria-label=${`Base de ${of[t]?.nome}: ${N(e,`carta`,`cartas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${uf(t)} ${e>1?xO(r-1):T}
            ${e>0?c(r,n,1):T}
          </div>`})}
        <div
          class="pc__pilha pc__pilha--descarte"
          role="group"
          aria-label="Descarte"
          data-pilha=${7}
        >
          ${l.slice(0,-1).map((e,t)=>xO(e,(t+1-l.length)*u))}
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
          @click=${()=>dO(e,bD,t)}
        >
          ${r.length>0?r.length:`↻`}
        </button>
        ${n.map(({fechadas:e,abertas:t},n)=>{let r=e.length*SO+Math.max(0,t.length-1)*CO,i=Math.min(1,wO/Math.max(r,1));return C`<div
            class="pc__pilha pc__pilha--coluna"
            role="group"
            aria-label=${`Coluna ${n+1}: ${N(e.length,`carta fechada`,`cartas fechadas`)}`}
            data-pilha=${n}
            ?data-dica=${s===n}
          >
            ${e.map((e,t)=>C`<span
                  class="pc__carta pc__carta--fechada"
                  style=${`--y:${t*SO*i};--x:0`}
                ></span>`)}
            ${t.map((r,a)=>c(r,n,t.length-a,(e.length*SO+a*CO)*i))}
          </div>`})}
      </div>
    </div>
    ${jD(e.mesa)?B(`Todas no lugar!`,`Em ${N(e.feitas.length,`jogada`,`jogadas`)} e ${A(e.segundos)}${sO?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>uO(e.compra,t),{jogo:`paciencia`,texto:`Subi todas as cartas da Paciência em ${A(e.segundos)}.`}):function(e,t){let n=cO!==void 0;return C`<p class="jg__aviso jg__largura" role="status">${iO}</p>
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{(function(e){e.feitas.pop(),e.mesa=TD(e.baralho);for(let t of e.feitas)AD(e.mesa,e.compra,t)})(e),aO=null,iO=``,yD(e),t()},{desligado:e.feitas.length===0||n})}
      ${z(`dica`,`Dica`,()=>function(e,t){let n=eO(e.mesa);oO?.has(n)||(oO=function(e){let t=LD(e.mesa,e.compra,zD);if(t===null)return null;let n=new Map,r=ED(e.mesa);for(let i of t)n.set(eO(r),i),AD(r,e.compra,i);return n}(e)),aO=oO?.get(n)??null,e.dicas+=1,iO=aO===null?`Não achei saída a partir daqui. Desfaça algumas jogadas e peça de novo.`:pO(e,aO),yD(e),t()}(e,t),{desligado:n})}
      ${MD(e.mesa)===null?T:z(`subir`,`Subir todas`,()=>fO(t),{desligado:n})}
    </div>`}(e,t)}
  </main>`}(n,t)},esquecer:lO,bater:()=>{let e=vD();return e===null||e.feitas.length===0||jD(e.mesa)?!1:(e.segundos+=1,yD(e),!0)}},EO=e=>e.split(` `),DO={facil:EO(`gato pato sapo vaca foca galo lobo urso leão tatu boca dedo mesa sofá cama copo faca bule pote bolo pipa bola dado roda moto trem casa muro rede lago lama lixo lupa luva meia mala saia neve vela vaso flor rosa pera coco caju figo café suco sopa sino selo sala piso rolo rato rabo onda ilha mapa foto fogo fita gelo gota grão hora jogo lata mato moça mola olho pano pele pena poço raio ramo remo seda seta tela teto tubo vale vila alho arca arco anel aula aipo alvo amor beco bico bife boia bota cabo cano capa cera chão cola copa cuia dama doce duna eixo gado gema gola goma guia irmã isca jaca jipe juba lava leme loja maçã mico nave onça osso ouro pavê pião pino raia riso roça saco soja sono taça teia time toca vara viga xale zero ioiô robô bebê judô vovó`),medio:EO(`metrô amigo anzol areia arroz avião balão balde banco barco barro beijo bicho bloco blusa bolha bolso botão braço brisa burro cabra caixa calça calor caldo campo canal canoa canto carro carta cauda cerca cesta chave chuva cinto circo cobra coala colar conta coral corda coroa corpo couve cravo creme dança dente disco farol feira festa ficha filme fogão folha forno fruta funil gaita galho ganso garfo golfe gorro grade grama grilo grupo hotel jarra jaula lagoa lápis leite lenço letra limão linha livro lousa louça manga mamão manto metal milho moeda moita molho morro mundo museu navio ninho nuvem palco palha panda papel pasta pedal pedra peixe pente piano pilha pinha pista placa poeta pomar pomba ponte porco porta praia prato prego prima pulga pulso rádio rampa régua reino renda ritmo rocha ronco roupa sabão salsa salto samba selva sinal sítio sonho surfe tampa tango tarde tecla tênis terra tigre tinta torre torta touro trigo troca trono turma urubu vagem vagão vapor varal vento verão vidro viola zebra aluno bacia banho barba batom berço brejo buquê chalé chefe clube dupla fenda flora fonte garoa haste jegue lebre lince malha marca melão morsa nariz pavão pudim quati salão senha telha texto trave valsa vespa gruta potro túnel`),dificil:EO(`tromba abelha açúcar agenda agulha alface âncora árvore azeite baleia banana batata boneca botina brinco cabana cabelo cabide caneca caneta canela carona casaco castor cavalo cebola cereja chapéu cidade cinema coelho colete colher coluna concha cometa coruja dragão escada escola escova esfera espiga estojo estufa fábula faísca farofa feijão figura flauta gaveta geleia girafa goiaba gorila hélice jacaré janela jardim jiboia joelho jornal lancha leitão macaco maleta médico melado menino moinho muleta música novelo óculos orelha ovelha palito panela paçoca parede parque pastel patins pepino pérola peteca picolé pijama pintor pipoca pirata planta pomada queijo quadro raposa riacho sacola salada sapato semana sirene tambor tapete teatro tecido tijolo tomada tomate toalha trança tucano tulipa veludo viagem violão vulcão xadrez xícara cocada bigode bolero bombom broche bronze careta desejo diário enxada fivela folião garoto guache jaleco laptop oceano pincel rabeca rabada regata safira salsão soneca tabela tigela trator treino varejo vitral zangão`)},OO=`jogos_palpite_partida`,kO=`jogos_palpite_placar`,AO=`jogos_palpite_recentes`,jO=()=>O(OO),MO=e=>k(OO,e),NO=e=>O(kO)?.[e]??{vitorias:0,seguidas:0},PO=(e,t)=>k(kO,{...O(kO),[e]:t}),FO=e=>O(AO)?.[e]??[],IO={facil:{letras:4,palpites:7},medio:{letras:5,palpites:6},dificil:{letras:6,palpites:6}},LO=e=>A2(e).toUpperCase();function RO(e,t){let n=[...t].filter((t,n)=>t!==e[n]);return[...e].map((e,r)=>{if(e===t[r])return`certa`;let i=n.indexOf(e);return i<0?`fora`:(n.splice(i,1),`noutra`)})}var zO=e=>e.palpites.at(-1)===LO(e.palavra),ek=e=>zO(e)||e.palpites.length>=IO[e.nivel].palpites,tk={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},nk={certa:`no lugar certo`,noutra:`em outro lugar`,fora:`não tem`},rk=[`De primeira!`,`Que pontaria!`,`Muito bem!`,`Boa!`,`Na conta!`,`Ufa!`,`No último!`],ik=[`QWERTYUIOP`,`ASDFGHJKL`,`ZXCVBNM`],ak=400,ok=170,sk=``,ck=null,lk,uk=0;function dk(){sk=``,ck=null,uk=0,clearTimeout(lk)}function fk(e,t){let n=function(e,t,n){let r=DO[e],i=r.filter(e=>!t.includes(e)),a=i.length>0?i:r;return{nivel:e,palavra:a[M(a.length,n)],palpites:[],rascunho:``,dica:null}}(e,FO(e),Math.random);(function(e,t){let n=Math.floor(DO[e].length*2/3),r=[...FO(e),t].slice(-n);k(AO,{...O(AO),[e]:r})})(e,n.palavra),MO(n),dk(),b(`palpite/jogar`),t()}function pk(e,t,n){if(ek(e))return!1;if(t===`Enter`)return function(e,t){let n=e.rascunho.length<IO[e.nivel].letras?`curto`:e.palpites.includes(e.rascunho)?`repetido`:(e.palpites.push(e.rascunho),e.rascunho=``,`valeu`);if(n!==`valeu`){uk+=1,sk=n===`curto`?`Faltam letras.`:`Este palpite você já deu.`,t();return}sk=``,ek(e)&&PO(e.nivel,function(e,t){return zO(t)?{vitorias:e.vitorias+1,seguidas:e.seguidas+ +(t.dica===null)}:{...e,seguidas:0}}(NO(e.nivel),e)),MO(e);let r=()=>{ck=null,zO(e)&&I(),t()};clearTimeout(lk),A1()?r():(ck=e.palpites.length-1,lk=setTimeout(r,ak+ok*IO[e.nivel].letras),t())}(e,n),!0;if(t===`Backspace`)e.rascunho=e.rascunho.slice(0,-1);else if(!function(e,t){let n=LO(t);return ek(e)||!/^[A-Z]$/.test(n)||e.rascunho.length>=IO[e.nivel].letras?!1:(e.rascunho+=n,!0)}(e,t))return!1;return sk=``,MO(e),n(),!0}var mk=(e,t,n)=>C`<span class="pl__letra" data-marca=${t??T} aria-label=${n}>${e}</span>`,hk=(e,t,n)=>C`<li>${mk(e,t,`${e}, ${nk[t]}`)} ${n}</li>`,gk={id:`palpite`,nome:`Palpite`,frase:`Descubra a palavra secreta pelas cores das letras.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?jO():null;return n===null?function(e){let t=jO();return R({jogo:`palpite`,classe:`pl`,nome:`Palpite`,regra:`Há uma palavra secreta, sempre uma coisa do dia a dia. Dê um palpite do mesmo tamanho, e as cores contam o que você acertou. Não precisa pôr acento, e o cê vale por cê-cedilha.`,continuar:t!==null&&!ek(t)&&t.palpites.length>0?{href:`#/palpite/jogar`,texto:`Continuar: ${tk[t.nivel]}`}:null,escolhas:Object.keys(IO).map(t=>{let{vitorias:n,seguidas:r}=NO(t);return{id:t,nome:tk[t],detalhe:`${IO[t].letras} letras`,recorde:n===0?void 0:r>1?`${r} seguidas`:N(n,`vitória`,`vitórias`),escolher:()=>fk(t,e)}}),extra:C`<ul class="pl__legenda jg__largura">
      ${hk(`G`,`certa`,`A letra está no lugar certo.`)}
      ${hk(`A`,`noutra`,`A palavra tem a letra, mas em outro lugar.`)}
      ${hk(`T`,`fora`,`A palavra não tem a letra, ou não a tem outra vez.`)}
    </ul>`})}(t):function(e,t){let{letras:n,palpites:r}=IO[e.nivel],i=ek(e)&&ck===null;return C`<main class="jg pl" data-jogo="palpite">
    ${L(`#/palpite`,`Menu`,tk[e.nivel],`${Math.min(e.palpites.length+1,r)} de ${r}`)}
    <div
      class="pl__palpites"
      style=${`--letras:${n};--linhas:${r}`}
      data-palpites=${e.palpites.length}
    >
      ${Array.from({length:r},(t,n)=>function(e,t){let{letras:n}=IO[e.nivel],r=LO(e.palavra),i=e.palpites[t];if(i!==void 0){let e=RO(i,r);return C`<div class="pl__linha" ?data-virando=${ck===t}>
      ${e.map((e,t)=>mk(i[t],e,`${i[t]}, ${nk[e]}`))}
    </div>`}let a=t===e.palpites.length&&!ek(e);return C`<div class="pl__linha" ?data-vez=${a} data-recusa=${a&&uk>0?uk%2:T}>
    ${Array.from({length:n},(t,n)=>{let i=a?e.rascunho[n]??``:``,o=a&&i===``&&e.dica===n;return C`<span
        class="pl__letra"
        ?data-cheia=${i!==``}
        ?data-dada=${o}
        aria-label=${i===``?o?`a dica: ${r[n]}`:`vazia`:i}
        >${o?r[n]:i}</span
      >`})}
  </div>`}(e,n))}
    </div>
    ${i?function(e,t){let{seguidas:n}=NO(e.nivel),r=e.palavra.toUpperCase();return zO(e)?B(rk[e.palpites.length-1]??`Boa!`,`A palavra era ${r}, em ${N(e.palpites.length,`palpite`,`palpites`)}.${n>1?` São ${n} seguidas!`:``}`,`Outra palavra`,()=>fk(e.nivel,t),{jogo:`palpite`,texto:`Descobri a palavra do Palpite em ${N(e.palpites.length,`palpite`,`palpites`)}, no ${tk[e.nivel]}.`}):B(`Era ${r}`,`A próxima você pega.`,`Outra palavra`,()=>fk(e.nivel,t))}(e,t):C`<p class="jg__aviso pl__aviso jg__largura" role="status">${sk}</p>
            ${function(e,t){let n=function(e){let t=LO(e.palavra),n=new Map;for(let r of e.palpites)RO(r,t).forEach((e,t)=>{let i=r[t],a=n.get(i);(a===void 0||e===`certa`||e===`noutra`&&a===`fora`)&&n.set(i,e)});return n}(e),r=(n,r,i,a)=>C`<button
      type="button"
      class="pl__tecla"
      data-tecla=${n}
      data-marca=${a??T}
      aria-label=${a===void 0?r:`${r}, ${nk[a]}`}
      @pointerdown=${e=>e.preventDefault()}
      @click=${()=>pk(e,n,t)}
    >
      ${i}
    </button>`;return C`<div class="pl__teclado" role="group" aria-label="O teclado">
    ${ik.map((e,t)=>C`<div class="pl__fila">
          ${t===2?r(`Backspace`,`Apagar`,R1(`apagarLetra`)):T}
          ${[...e].map(e=>r(e,e,e,n.get(e)))}
          ${t===2?r(`Enter`,`Dar o palpite`,R1(`enviar`)):T}
        </div>`)}
  </div>`}(e,t)}
            <div class="jg__acoes jg__largura">
              ${z(`dica`,e.dica===null?`Dica: mostrar uma letra`:`A dica já foi`,()=>{(function(e){if(e.dica!==null||ek(e))return!1;let t=[...LO(e.palavra)].findIndex((t,n)=>!e.palpites.some(e=>e[n]===t));return t<0?!1:(e.dica=t,!0)})(e)&&(sk=`Esta letra é do lugar dela.`),MO(e),t()},{desligado:e.dica!==null||ek(e)})}
            </div>`}
  </main>`}(n,t)},esquecer:dk,tecla:(e,t)=>{let n=jO();return n===null||e===`Enter`&&document.activeElement?.matches(`a, button:not(.pl__tecla)`)?!1:pk(n,e,t)}},_k=`jogos_pife_partida`,vk=`jogos_pife_jogadores`,yk=`jogos_pife_vitorias`,bk=()=>O(_k),xk=e=>k(_k,e),Sk=e=>e%52,Ck=e=>Math.floor(Sk(e)/13),wk=e=>Sk(e)%13,Tk=e=>{let[t,n,r]=[...e].sort((e,t)=>e-t);return n===t+1&&r===n+1||t===0&&n===11&&r===12};function Ek(e,t,n){let r=new Set([Ck(e),Ck(t),Ck(n)]),i=[wk(e),wk(t),wk(n)];return r.size===3?new Set(i).size===1:r.size===1&&Tk(i)}var Dk=Array.from({length:2704},(e,t)=>Array.from({length:52},(e,t)=>t).filter(e=>Ek(Math.floor(t/52),t%52,e))),Ok=(e,t)=>Dk[Sk(e)*52+Sk(t)];function kk(e){let[t,...n]=e;if(t===void 0||n.length===0)return[];let r=kk(n);for(let e of n){if(Ok(t,e).length===0)continue;let i=[[t,e],...kk(n.filter(t=>t!==e))];i.length>r.length&&(r=i)}return r}var Ak=()=>2;function jk(e,t=Ak){let n=[...e].sort((e,t)=>Sk(e)-Sk(t)||e-t),r={jogos:[],resto:n},i=-1,a=new Set,o=(e,n,s)=>{let c=n.join();if(a.has(c))return;a.add(c);let l=e.length*1e3+function(e,t,n){let r=new Set;e.forEach((t,n)=>{for(let i of e.slice(n+1))for(let e of Ok(t,i))r.add(e)});let i=0;for(let e of r)i+=n(e);return Math.min(kk(e).length,t)*60+i*3}(n,3-e.length,t);if(l>i&&(i=l,r={jogos:e,resto:n}),e.length!==3)for(let t=s;t<n.length;t+=1)for(let r=t+1;r<n.length;r+=1)for(let i=r+1;i<n.length;i+=1){let a=[n[t],n[r],n[i]];Ek(...a)&&o([...e,a],n.filter(e=>!a.includes(e)),t)}};return o([],n,0),{nota:i,arrumacao:r}}var Mk=e=>{let t=e.some(e=>wk(e)===12),n=e=>t&&wk(e)===0?13:wk(e);return[...e].sort((e,t)=>n(e)-n(t)||Ck(e)-Ck(t))};function Nk(e){let{jogos:t,resto:n}=jk(e).arrumacao,r=kk(n).map(Mk),i=n.filter(e=>!r.some(t=>t.includes(e)));return{jogos:t.map(Mk),resto:[...r.flat(),...i]}}var Pk=e=>Nk(e).jogos.length===3,Fk=(e,t)=>e.compra!==null&&e.vencedor===null&&e.maos[e.vez].includes(t)&&(e.compra.de!==`lixo`||e.compra.carta!==t);function Ik(e){let t=e.maos[e.vez];return t.find(n=>Fk(e,n)&&Pk(t.filter(e=>e!==n)))??null}function Lk(e,t){let n=new Map;for(let r of[...e.maos[e.vez],...t?e.lixo:[]])n.set(Sk(r),(n.get(Sk(r))??0)+1);return e=>2-(n.get(e)??0)}var Rk={facil:.5,medio:.2,dificil:0},zk=62;function eA(e,t,n){let r=e.find(e=>e!==t),i=-1/0;for(let a of e){if(a===t)continue;let{nota:o}=jk(e.filter(e=>e!==a),n);o>i&&([r,i]=[a,o])}return{carta:r,nota:i}}function tA(e,t,n){let r=e.lixo.at(-1);if(r===void 0||n()<Rk[t])return`monte`;let i=e.maos[e.vez],a=Lk(e,t===`dificil`),o=jk(i,a).nota,s=eA([...i,r],r,a).nota;return Math.floor(s/1e3)>Math.floor(o/1e3)||t===`dificil`&&s-o>=zk?`lixo`:`monte`}function nA(e,t,n){let r=e.maos[e.vez],i=e.compra?.de===`lixo`?e.compra.carta:null,a=Ik(e);if(a!==null)return a;if(n()<Rk[t]){let e=Nk(r).resto.filter(e=>e!==i),t=e[M(e.length,n)];if(t!==void 0)return t}return eA(r,i,Lk(e,t===`dificil`)).carta}var rA={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},iA=[{nome:`Gato`,artigo:`O`,cara:Oa},{nome:`Coruja`,artigo:`A`,cara:Aa},{nome:`Cachorro`,artigo:`O`,cara:ka}],aA=750,oA=null,sA=null,cA=``,lA;function uA(){sA=oA=null,cA=``}function dA(){uA(),clearTimeout(lA),lA=void 0}function fA(e,t,n){xk(function(e,t,n){let r=rl(Array.from({length:104},(e,t)=>t),n);return{nivel:e,maos:Array.from({length:t},()=>r.splice(0,9)),lixo:r.splice(0,1),monte:r,vez:0,compra:null,ultima:null,rodadas:1,vencedor:null}}(e,t,Math.random)),dA(),b(`pife/jogar`),n()}var pA=e=>iA[e-1],mA=e=>`${pA(e).artigo} ${pA(e).nome}`,hA=e=>`d${pA(e).artigo.toLowerCase()} ${pA(e).nome}`,gA=e=>lf(Sk(e));function _A(e,t,n){uA(),function(e,t,n){if(e.compra!==null||e.vencedor!==null)return!1;t===`monte`&&e.monte.length===0&&(e.monte=rl(e.lixo.slice(0,-1),n),e.lixo=e.lixo.slice(-1));let r=(t===`monte`?e.monte:e.lixo).pop();return r!==void 0&&(e.maos[e.vez].push(r),e.compra={carta:r,de:t},!0)}(e,t,Math.random),xk(e),n()}function vA(e,t,n){let r=e.vez;if(uA(),!function(e,t){if(!Fk(e,t)||e.compra===null)return!1;let n=e.maos[e.vez].filter(e=>e!==t);return e.maos[e.vez]=n,e.lixo.push(t),e.ultima={quem:e.vez,de:e.compra.de,largou:t},e.compra=null,Pk(n)?e.vencedor=e.vez:(e.vez=(e.vez+1)%e.maos.length,e.vez===0&&(e.rodadas+=1)),!0}(e,t))cA=`A carta que veio do lixo não volta para ele na mesma vez: escolha outra.`;else if(e.vencedor===0&&r===0){let t=j(yk),n=`${e.maos.length}-${e.nivel}`;k(yk,{...t,[n]:(t[n]??0)+1}),I()}xk(e),n()}var yA=e=>C`<b>${sf[wk(e)]}${uf(Ck(e))}</b>${uf(Ck(e))}`,bA=e=>Ck(e)%2==0,xA={id:`pife`,nome:`Pife`,frase:`Nove cartas, três jogos: compre, largue e bata antes dos bichos.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?bk():null;return n===null?function(e){let t=bk(),n=Math.min(4,Math.max(2,O(vk)??2)),r=j(yk);return R({jogo:`pife`,classe:`pf`,nome:`Pife`,regra:`Com nove cartas na mão, compre uma e largue outra. Ganha quem fecha três jogos de três: a trinca, de valor igual em três naipes, ou a sequência do mesmo naipe.`,continuar:t!==null&&t.vencedor===null&&(t.ultima!==null||t.compra!==null)?{href:`#/pife/jogar`,texto:`Continuar: ${rA[t.nivel]}`}:null,antes:C`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="pf__quantos jg__largura">
        ${[2,3,4].map(t=>C`<button
              type="button"
              class="jg__botao"
              data-jogadores=${t}
              aria-pressed=${n===t}
              @click=${()=>{(e=>k(vk,e))(t),e()}}
            >
              ${[`Dois`,`Três`,`Quatro`][t-2]}
            </button>`)}
      </div>`,escolhas:Object.keys(rA).map(t=>{let i=r[`${n}-${t}`]??0;return{id:t,nome:rA[t],detalhe:i===0?`nenhuma vitória`:N(i,`vitória`,`vitórias`),escolher:()=>fA(t,n,e)}})})}(t):function(e,t){{let n=e,r=t;n.vencedor===null&&n.vez!==0&&lA===void 0&&(lA=setTimeout(()=>{lA=void 0,n.compra===null?_A(n,tA(n,n.nivel,Math.random),r):vA(n,nA(n,n.nivel,Math.random),r)},aA))}let n=e.vencedor!==null,r=e.vez===0&&!n,i=r?Ik(e):null;return C`<main class="jg pf" data-jogo="pife">
    ${L(`#/pife`,`Menu`,rA[e.nivel],N(e.rodadas,`rodada`,`rodadas`))}
    <div class="pf__bichos">
      ${e.maos.slice(1).map((t,r)=>{let i=r+1;return C`<div
          class="pf__bicho"
          ?data-vez=${e.vez===i&&!n}
          ?data-bateu=${e.vencedor===i}
        >
          <span class="pf__leque" aria-hidden="true">${[0,1,2,3,4].map(()=>C`<i></i>`)}</span>
          <svg viewBox="-40 -42 80 80" aria-hidden="true">${pA(i).cara}</svg>
          <span>${pA(i).nome}</span>
        </div>`})}
    </div>
    ${function(e,t){let n=e.vez===0&&e.compra===null&&e.vencedor===null,r=e.lixo.at(-1),i=e.lixo.at(-2);return C`<div class="pf__centro">
    <button
      type="button"
      class="pf__monte"
      data-acao="monte"
      aria-label=${`Comprar do monte: ${N(e.monte.length,`carta`,`cartas`)}`}
      ?data-pode=${n}
      ?data-dica=${sA?.de===`monte`}
      ?disabled=${!n}
      @click=${()=>_A(e,`monte`,t)}
    >
      <span>${e.monte.length}</span>
    </button>
    <div class="pf__lixo" ?data-pode=${n} ?data-dica=${sA?.de===`lixo`}>
      ${i===void 0?T:C`<span
              class="pf__carta pf__carta--debaixo"
              aria-hidden="true"
              ?data-vermelha=${bA(i)}
              >${yA(i)}</span
            >`}
      ${N2(r===void 0?[]:[r],e=>e,r=>C`<button
            type="button"
            class="pf__carta pf__carta--de-cima"
            data-acao="lixo"
            data-carta=${r}
            aria-label=${`Pegar do lixo: ${gA(r)}`}
            ?data-vermelha=${bA(r)}
            ?disabled=${!n}
            @click=${()=>_A(e,`lixo`,t)}
          >
            ${yA(r)}
          </button>`)}
    </div>
  </div>`}(e,t)} ${function(e,t,n){let r=e.maos[t],{jogos:i,resto:a}=Nk(r),o=[...i.flat(),...a],s=t===0&&e.vez===0&&e.vencedor===null&&e.compra!==null;return C`<div
    class="pf__mao"
    role="group"
    aria-label=${t===0?`A sua mão`:`A mão ${hA(t)}`}
  >
    ${N2([...r].sort((e,t)=>e-t),e=>e,r=>{let a=o.indexOf(r),c=i.findIndex(e=>e.includes(r));return C`<button
          type="button"
          class="pf__carta"
          style=${`--x:${a%5};--y:${Math.floor(a/5)}`}
          aria-label=${`${gA(r)}${c>=0?`, no jogo ${c+1}`:``}`}
          aria-pressed=${oA===r}
          data-carta=${r}
          data-jogo-feito=${c>=0?c+1:T}
          ?data-vermelha=${bA(r)}
          ?data-nova=${t===0&&e.compra?.carta===r}
          ?data-dica=${sA?.carta===r}
          ?disabled=${!s}
          @click=${()=>{cA=``,sA=null,oA===r?vA(e,r,n):(oA=r,n())}}
        >
          ${yA(r)}
        </button>`})}
  </div>`}(e,e.vencedor??0,t)}
    ${n?function(e,t){let n=e.vencedor,r=N(e.rodadas,`rodada`,`rodadas`);return B(n===0?`Você bateu!`:`${mA(n)} bateu`,n===0?`Três jogos na mão, em ${r}, no ${rA[e.nivel]}.`:`Foram ${r}. Na mesa, os três jogos ${hA(n)}.`,`Jogar outra`,()=>fA(e.nivel,e.maos.length,t),n===0?{jogo:`pife`,texto:`Bati no Pife em ${r}, no ${rA[e.nivel]}.`}:null)}(e,t):C`<p class="jg__aviso jg__largura" role="status">${cA===``?e.vez===0?e.compra===null?`A sua vez: compre do monte ou pegue a de cima do lixo.`:Ik(e)===null?oA===null?`Agora, toque na carta que quer largar.`:`Largar ${gA(oA)}?`:`Os três jogos estão prontos!`:e.compra===null?`${mA(e.vez)} está pensando…`:e.compra.de===`lixo`?`${mA(e.vez)} pegou do lixo: ${gA(e.compra.carta)}.`:`${mA(e.vez)} comprou do monte.`:cA}</p>
            <div class="jg__acoes jg__largura">
              ${i===null?z(`largar`,`Largar`,()=>{oA!==null&&vA(e,oA,t)},{desligado:!r||oA===null||!Fk(e,oA)}):z(`bater`,`Bater!`,()=>vA(e,i,t),{ligado:!0})}
              ${z(`dica`,`Dica`,()=>function(e,t){if(uA(),e.compra===null){let t=tA(e,`dificil`,Math.random);sA={de:t},cA=t===`monte`?`Compre do monte.`:`A de cima do lixo serve: pegue-a.`}else{let t=nA(e,`dificil`,Math.random);sA={carta:t},oA=t,cA=`A que menos faz falta: ${gA(t)}.`}t()}(e,t),{desligado:!r})}
            </div>`}
  </main>`}(n,t)},esquecer:dA},SA=`jogos_pontes_partida`,CA=`jogos_pontes_tempos`,wA=()=>O(SA),TA=e=>k(SA,e),EA={facil:{largura:6,altura:7,ilhas:9,sorteios:1},medio:{largura:7,altura:9,ilhas:14,sorteios:30},dificil:{largura:8,altura:11,ilhas:20,sorteios:45}},DA=2;function OA({largura:e,altura:t,ilhas:n},r){let i=e*t,a=new Set([M(i,r)]),o=new Set,s=new Map,c=(t,n)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([r,i])=>{let o=t+r;return o>=0&&o<e&&a.has((n+i)*e+o)});for(let i=0;i<600&&a.size<n;i+=1){let n=[...a][M(a.size,r)],[i,l]=[[1,0],[-1,0],[0,1],[0,-1]][M(4,r)],u=2+Math.min(M(4,r),M(4,r)),d=[],[f,p]=[n%e,Math.floor(n/e)];for(let m=1;m<=u&&(f+=i,p+=l,!(f<0||p<0||f>=e||p>=t));m+=1){let t=p*e+f;if(o.has(t))break;if(a.has(t)||m===u&&!c(f,p)){let e=[Math.min(n,t),Math.max(n,t)].join();if(m>1&&!s.has(e)){a.add(t);for(let e of d)o.add(e);s.set(e,1+M(2,r))}break}d.push(t)}}return a.size<n?null:s}function kA(e,t,n){let r=new Map;for(let[e,t]of n)for(let n of e.split(`,`).map(Number))r.set(n,(r.get(n)??0)+t);let i=[...r].sort(([e],[t])=>e-t).map(([e,t])=>({casa:e,pede:t})),a=new Map(i.map((e,t)=>[e.casa,t])),o=[];i.forEach(({casa:n},r)=>{for(let i of[!0,!1]){let s=i?1:e,c=i?(Math.floor(n/e)+1)*e:e*t,l=[];for(let e=n+s;e<c;e+=s){let t=a.get(e);if(t!==void 0){l.length>0&&o.push({de:r,para:t,deitado:i,casas:l});break}l.push(e)}}});let s=o.map(e=>({...e,cruza:o.flatMap((t,n)=>t.deitado!==e.deitado&&t.casas.some(t=>e.casas.includes(t))?[n]:[])}));return{ilhas:i,trechos:s,certas:s.map(e=>n.get([i[e.de]?.casa,i[e.para]?.casa].join())??0)}}var AA=({ilhas:e,trechos:t})=>e.map((e,n)=>t.flatMap((e,t)=>e.de===n||e.para===n?[t]:[]));function jA({ilhas:e,trechos:t},n,r){let i=new Uint8Array(e.length);i[0]=1;let a=[0];for(let e=0;e<a.length;e+=1){let o=a[e];for(let e of n[o]){if(r[e]===0)continue;let n=t[e],s=n.de===o?n.para:n.de;i[s]!==1&&(i[s]=1,a.push(s))}}return a.length===e.length}function MA(e,t,{min:n,max:r}){let i=!0;for(;i;){i=!1;for(let[a,o]of t.entries()){let t=e.ilhas[a]?.pede,s=0,c=0;for(let e of o)s+=n[e],c+=r[e];if(s>t||c<t)return!1;for(let e of o){let[a,o]=[n[e],r[e]],l=Math.min(o,t-s+a),u=Math.max(a,t-c+o);if(u!==a||l!==o){if(u>l)return!1;n[e]=u,r[e]=l,s+=u-a,c+=l-o,i=!0}}}for(let[t,{cruza:a}]of e.trechos.entries())if(n[t]!==0)for(let e of a){if(n[e]>0)return!1;r[e]>0&&(r[e]=0,i=!0)}}return jA(e,t,r)}function NA(e,t){let n=AA(e),r=e.trechos.length,i={min:Array.from({length:r},()=>0),max:Array.from({length:r},()=>2)},a=[],o=()=>{for(let e=0;e<r;e+=1)i.min[e]>0&&i.min[e]===i.max[e]&&!a.includes(e)&&a.push(e)},s=(t,r)=>{let a={min:[...i.min],max:[...i.max]};return a.min[t]=r,a.max[t]=r,!MA(e,n,a)};if(!MA(e,n,i))return null;o();let c=0;for(;;){let l=e=>i.min[e]!==i.max[e];if(!e.trechos.some((e,t)=>l(t)))return{pontes:i.min,ordem:a,suposicoes:c};if(c>=t)return null;let u=!1;for(let e=0;e<r&&!u;e+=1)l(e)&&(s(e,i.max[e])?(i.max[e]=i.max[e]-1,u=!0):s(e,i.min[e])&&(i.min[e]=i.min[e]+1,u=!0));if(!u||(c+=1,!MA(e,n,i)))return null;o()}}function PA(e){let t=e.ilhas.map(()=>0);return e.trechos.forEach((n,r)=>{let i=e.pontes[r];t[n.de]=t[n.de]+i,t[n.para]=t[n.para]+i}),t}function FA(e){let t=PA(e);return e.ilhas.every((e,n)=>t[n]===e.pede)&&jA(e,AA(e),e.pontes)}var IA=(e,t)=>(e.trechos[t]?.cruza??[]).some(t=>e.pontes[t]>0);function LA(e,t,n){e.historico.push([t,e.pontes[t]]),e.pontes[t]=n}var RA={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},zA=40,ej=5,tj=14,nj=null,rj=null,ij=``,aj=!1;function oj(){rj=nj=null,ij=``,aj=!1}function sj(e,t){TA(function(e,t){let n=EA[e],r=e===`facil`?0:1/0,i=null;for(let a=1;;a+=1){let o=OA(n,t);if(o!==null){let e=kA(n.largura,n.altura,o),t=NA(e,r);t!==null&&t.suposicoes>=(i?.deducao.suposicoes??0)&&(i={...e,deducao:t})}if(i===null||a<n.sorteios&&i.deducao.suposicoes<DA)continue;let{ilhas:s,trechos:c,certas:l,deducao:u}=i;return{nivel:e,ilhas:s,trechos:c,pontes:c.map(()=>0),certas:l,ordem:u.ordem,historico:[],segundos:0,dicas:0}}}(e,Math.random)),oj(),b(`pontes/jogar`),t()}var cj=(e,t)=>{let{largura:n}=EA[e.nivel];return{x:t%n*zA+zA/2,y:Math.floor(t/n)*zA+zA/2}};function lj(e,t){FA(e)?(e.dicas===0&&(aj=tl(CA,e.nivel,e.segundos)),I()):function(e){let t=PA(e);return e.ilhas.every((e,n)=>t[n]===e.pede)&&!jA(e,AA(e),e.pontes)}(e)&&(ij=`As contas batem, mas há um grupo sozinho: todas têm de se ligar.`),TA(e),t()}function uj(e,t,n){FA(e)||(rj=null,ij=``,!(e.trechos[t]===void 0||IA(e,t))&&(LA(e,t,(e.pontes[t]+1)%3),1)?lj(e,n):(ij=`Uma ponte não passa por cima da outra.`,n()))}function dj(e,t){let n=t.currentTarget.getBoundingClientRect(),r=(EA[e.nivel].largura*zA+10)/n.width;return{x:(t.clientX-n.left)*r-ej,y:(t.clientY-n.top)*r-ej}}function fj(e,{x:t,y:n}){let r=Math.floor(n/zA)*EA[e.nivel].largura+Math.floor(t/zA),i=e.trechos.flatMap((e,t)=>e.casas.includes(r)?[t]:[]),a=cj(e,r),o=Math.abs(n-a.y)<=Math.abs(t-a.x);return i.find(t=>e.pontes[t]>0)??i.find(t=>e.trechos[t]?.deitado===o)??i[0]??null}var pj=(e,t)=>{let n=e.ilhas[t],{largura:r}=EA[e.nivel];return`ilha de ${n.pede} (linha ${Math.floor(n.casa/r)+1}, coluna ${n.casa%r+1})`},mj={id:`pontes`,nome:`Pontes`,frase:`Ligue as ilhas até dar para passear por todas.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?wA():null;return n===null?function(e){let t=wA(),n=j(CA);return R({jogo:`pontes`,classe:`pn`,nome:`Pontes`,regra:`Cada ilha diz quantas pontes quer. Arraste de uma ilha à vizinha para construir: até duas por par, sem cruzar outra. No fim, dá para passear por todas. Todo mar sai só pela lógica.`,continuar:t!==null&&!FA(t)&&t.historico.length>0?{href:`#/pontes/jogar`,texto:`Continuar: ${RA[t.nivel]}`}:null,escolhas:Object.keys(EA).map(t=>{let r=n[t];return{id:t,nome:RA[t],detalhe:r===void 0?`${EA[t].ilhas} ilhas`:A(r),escolher:()=>sj(t,e)}})})}(t):function(e,t){let{largura:n,altura:r}=EA[e.nivel],[i,a]=[n*zA,r*zA],o=PA(e),s=FA(e);return C`<main class="jg pn" data-jogo="pontes">
    ${L(`#/pontes`,`Menu`,`${e.ilhas.filter((e,t)=>o[t]===e.pede).length} de ${e.ilhas.length}`,A(e.segundos))}
    <svg
      class="pn__mar jg__toque"
      style=${`--proporcao:${(i+10)/(a+10)}`}
      viewBox="${-5} ${-5} ${i+10} ${a+10}"
      role="group"
      aria-label=${`O mar, com ${e.ilhas.length} ilhas`}
      ?data-pronto=${s}
      @pointerdown=${n=>function(e,t,n){if(FA(e)||t.button!==0||!t.isPrimary)return;let r=dj(e,t),i=e.ilhas.findIndex(({casa:t})=>{let n=cj(e,t);return Math.hypot(r.x-n.x,r.y-n.y)<zA/2});if(i>=0){t.currentTarget.setPointerCapture(t.pointerId),nj={ilha:i,de:r,trecho:null},n();return}let a=fj(e,r);a!==null&&uj(e,a,n)}(e,n,t)}
      @pointermove=${n=>function(e,t,n){if(nj===null||!t.isPrimary)return;let{x:r,y:i}=dj(e,t),[a,o]=[r-nj.de.x,i-nj.de.y],s=Math.hypot(a,o)<tj?null:function(e,t,n,r){let i=Math.abs(n)>Math.abs(r),a=i?n>0:r>0,o=e.trechos.findIndex(e=>e.deitado===i&&(a?e.de:e.para)===t);return o<0?null:o}(e,nj.ilha,a,o);s!==nj.trecho&&(nj.trecho=s,n())}(e,n,t)}
      @pointerup=${()=>function(e,t){let n=nj;nj=null,n!==null&&(n.trecho===null?(ij=`Arraste até a ilha vizinha, ou toque na água entre as duas.`,t()):uj(e,n.trecho,t))}(e,t)}
      @pointercancel=${()=>{nj=null,t()}}
    >
      <rect class="pn__agua" x=${-5} y=${-5} width=${i+10} height=${a+10} rx="22"></rect>
      ${function(e,t){return Array.from({length:Math.round(e*t/4)},(n,r)=>w`<path class="pn__onda" d=${`M${(r*61+17)%(e*zA-24)} ${(r*97+23)%(t*zA-12)+8} q5 -5 10 0 t10 0`}></path>`)}(n,r)}
      <g transform=${`translate(${i*.64} ${a*.47})`}>${yf}</g>
      <g transform=${`translate(${i*.2} ${a*.9}) scale(-1 1)`}>${yf}</g>
      ${e.trechos.map((t,n)=>function(e,t,n,r){let i=cj(e,e.ilhas[t.de].casa),a=(t.casas.length+1)*zA,o=e.pontes[n],s=nj!==null&&(t.de===nj.ilha||t.para===nj.ilha),c=o===0?`sem ponte`:N(o,`ponte`,`pontes`);return w`<g class="pn__vao" role="button" tabindex=${r?-1:0} data-trecho=${n} data-pontes=${o}
      ?data-dica=${rj===n} ?data-mira=${nj?.trecho===n} ?data-pode=${s&&!IA(e,n)}
      transform=${`translate(${i.x} ${i.y})${t.deitado?``:` rotate(90)`}`}
      aria-label=${`Da ${pj(e,t.de)} à ${pj(e,t.para)}: ${c}`}>
    <rect class="pn__foco" x="17" y="-11" width=${a-34} height="22" rx="8"></rect>
    <path class="pn__rumo" d=${`M20 0 H${a-20}`}></path>
    ${o===0?T:w`<g class="pn__ponte" transform="translate(13 0)">${vf(o,a-26)}</g>`}
  </g>`}(e,t,n,s))}
      ${e.ilhas.map(({casa:t,pede:n},r)=>{let{x:i,y:a}=cj(e,t),s=o[r];return w`<g class="pn__ilha" data-ilha=${r} data-estado=${s===n?`pronta`:s>n?`demais`:`falta`} ?data-dedo=${nj?.ilha===r}
          transform=${`translate(${i} ${a})`}>
          ${gf}
          <g class="pn__enfeite" transform="translate(9.5 -5)">${hf(t)}</g>
          <circle class="pn__placa" r="9.6"></circle>
          <text class="pn__numero" y="5.4">${n}</text>
        </g>`})}
    </svg>
    ${s?B(`Todas ligadas!`,`Em ${A(e.segundos)}${aj?`, o seu melhor tempo`:``}.`,`Jogar outro`,()=>sj(e.nivel,t),{jogo:`pontes`,texto:`Liguei as ${e.ilhas.length} ilhas das Pontes no ${RA[e.nivel]} em ${A(e.segundos)}.`}):C`<p class="jg__aviso jg__largura" role="status">${ij}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>{(function(e){let t=e.historico.pop();t!==void 0&&(e.pontes[t[0]]=t[1])})(e),rj=null,ij=``,TA(e),t()},{desligado:e.historico.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=function(e){let t=t=>e.certas[t],n=e.pontes.findIndex((e,n)=>e>t(n)),r=n>=0?n:e.ordem.find(n=>e.pontes[n]<t(n));return r===void 0?null:(LA(e,r,t(r)),e.dicas+=1,{trecho:r,tipo:n>=0?`sobra`:`falta`})}(e);n!==null&&(rj=n.trecho,ij=n.tipo===`sobra`?`Aqui havia ponte demais.`:`Aqui a ponte é certa.`,lj(e,t))}(e,t))}
            </div>`}
  </main>`}(n,t)},esquecer:oj,bater:()=>{let e=wA();return e===null||FA(e)||nj!==null?!1:(e.segundos+=1,TA(e),!0)},tecla:(e,t)=>{let n=wA(),r=document.activeElement?.closest(`[data-trecho]`);return n===null||!r||e!==`Enter`&&e!==` `?!1:(uj(n,Number(r.dataset.trecho),t),!0)}},hj=`jogos_quatro_partida`,gj=`jogos_quatro_vitorias`,_j=()=>O(hj),vj=e=>k(hj,e),yj=42,bj=Array.from({length:yj},(e,t)=>t).flatMap(e=>{let[t,n]=[e%7,Math.floor(e/7)];return[[1,0],[0,1],[1,1],[-1,1]].flatMap(([r,i])=>{let a=t+r*3,o=n+i*3;return a<0||a>=7||o>=6?[]:[[0,1,2,3].map(t=>e+t*(i*7+r))]})}),xj=Array.from({length:yj},(e,t)=>bj.flatMap((e,n)=>e.includes(t)?[n]:[])),Sj=e=>e.jogadas.length%2==0?e.saiu:-e.saiu;function Cj(e,t){for(let n=5;n>=0;--n){let r=n*7+t;if(e[r]===0)return r}return null}function wj(e){let t=Array.from({length:yj},()=>0),n=e.saiu,r=null;for(let i of e.jogadas)(r=Cj(t,i))!==null&&(t[r]=n),n=-n;let i=bj.filter(e=>{let n=t[e[0]];return n!==0&&e.every(e=>t[e]===n)}),a=[...new Set(i.flat())],o=a[0]===void 0?0:t[a[0]],s=o===1?`joaninhas`:o===-1?`abelhas`:e.jogadas.length===yj?`empate`:`jogando`;return{casas:t,ultima:r,estado:s,alinhadas:a}}var Tj=(e,t)=>({modo:e,saiu:t,jogadas:[]});function Ej(e){if(e.modo===`dupla`)return Math.min(1,e.jogadas.length);let t=Sj(e)===1?2:1;return e.jogadas.length>=t?t:0}var Dj=e=>{e.jogadas.length-=Ej(e)},Oj=6e4,kj=3,Aj=.65,jj=1e4,Mj=[0,1,4,9,0],Nj=[3,2,4,1,5,0,6],Pj=65521,Fj=0,Ij=1,Lj=2;function Rj(e,t,n){let{casas:r,estado:i}=wj(e);if(i!==`jogando`)return null;let a=Sj(e),o=function(e,t){let n=new Int8Array(7),r=new Int8Array(bj.length),i=new Int8Array(bj.length),a=e=>e===1?r:i,o=0,s=0,c=0,l=0,u=new Float64Array(Pj).fill(-1),d=new Int16Array(Pj),f=new Int8Array(Pj),p=new Int8Array(Pj),m=new Int8Array(Pj),h=e=>{let[t,n]=[r[e],i[e]];return t>0&&n>0?0:Mj[t]-Mj[n]},g=e=>(5-n[e])*7+e,ee=(e,t,n)=>{let r=a(t);for(let t of xj[e])o-=h(t),r[t]=r[t]+n,o+=h(t);c+=n},_=(e,t)=>{let r=n[e];ee(g(e),t,1),n[e]=r+1,l+=2**(e*7+r+ +(t===1))},v=(e,t)=>{let r=n[e]-1;n[e]=r,ee(g(e),t,-1),l-=2**(e*7+r+ +(t===1))},te=e=>n[e]<6,ne=(e,t)=>{let n=a(t);for(let t of xj[g(e)])if(n[t]===3)return!0;return!1};e.forEach((e,t)=>{e!==0&&ee(t,e,1)});for(let t=0;t<7;t+=1)for(let r=5;r>=0&&e[r*7+t]!==0;--r)n[t]=n[t]+1;let y=()=>Nj.filter(te),re=(e,t,n,r,i)=>{if(s+=1,c===yj)return 0;for(let n of Nj)if(te(n)&&ne(n,e))return jj+t;let a=-1;for(let n of Nj)if(te(n)&&ne(n,-e)){if(a>=0)return-(jj+t-1);a=n}if(t<=0||s>i)return o*e;let h=l%Pj,g=u[h]===l;if(g&&f[h]===t){let e=d[h],t=p[h];if(t===Fj||t===Ij&&e>=r||t===Lj&&e<=n)return e}let ee=a>=0?a:g?m[h]:-1,y=l,ie=-1/0,ae=0,b=n;for(let n=-1;n<(a>=0?0:7);n+=1){let a=n<0?ee:Nj[n];if(a<0||n>=0&&a===ee||!te(a))continue;_(a,e);let o=-re(-e,t-1,-r,-b,i);if(v(a,e),o>ie&&(ie=o,ae=a),o>b&&(b=o),b>=r)break}return s<=i&&(u[h]=y,d[h]=ie,f[h]=t,p[h]=ie>=r?Ij:ie<=n?Lj:Fj,m[h]=ae),ie};return{abertas:y,fecha:e=>y().find(t=>ne(t,e))??null,melhor:(e,n)=>{let r=y();for(let i=1;i<=e;i+=1){let e=-1/0,a=new Map;for(let o of r){_(o,t);let r=-re(-t,i-1,-1/0,-e,n);v(o,t),a.set(o,r),r>e&&(e=r)}if(s>n||(r=[...r].sort((e,t)=>a.get(t)-a.get(e)),Math.abs(e)>=9958||i+c>=yj))break}return r[0]??null}}}(r,a),s=o.fecha(a);if(s!==null)return s;let c=o.fecha(-a);if(t===`dificil`)return c??o.melhor(yj,Oj);if(t===`medio`)return c??o.melhor(kj,1/0);if(c!==null&&n()<Aj)return c;let l=o.abertas();return l[Math.min(M(l.length,n),M(l.length,n))]??null}var zj={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},eM=40,tM=42,nM=16.5,rM=750,iM,aM=null,oM=``;function sM(){clearTimeout(iM),iM=void 0,aM=null,oM=``}function cM(e,t,n){vj(Tj(e,t)),sM(),b(`quatro/jogar`),n()}var lM=e=>e.modo!==`dupla`&&Sj(e)===-1;function uM(e,t,n){if(aM=null,oM=``,function(e,t){let n=wj(e);return n.estado!==`jogando`||t<0||t>=7||Cj(n.casas,t)===null?!1:(e.jogadas.push(t),!0)}(e,t)){let{estado:t}=wj(e);if(t===`joaninhas`&&e.modo!==`dupla`){let t=j(gj);k(gj,{...t,[e.modo]:(t[e.modo]??0)+1})}(t===`joaninhas`||t===`abelhas`&&e.modo===`dupla`)&&I(),vj(e)}else oM=`Esta coluna já encheu.`;n()}function dM(e,t,n){wj(e).estado!==`jogando`||lM(e)||uM(e,t,n)}var fM=e=>(e+.5)*eM,pM=(()=>{let[e,t]=[7*eM,6*eM],n=Array.from({length:42},(e,t)=>{let[n,r]=[fM(t%7),(Math.floor(t/7)+.5)*eM];return{x:n,y:r,d:`M${n-nM} ${r} a${nM} ${nM} 0 1 0 ${nM*2} 0 a${nM} ${nM} 0 1 0 -33 0 Z`}});return w`<path fill="#1d57c4" fill-rule="evenodd"
      d=${`M-8 4 a12 12 0 0 1 12 -12 H${e-4} a12 12 0 0 1 12 12 V${t} a12 12 0 0 1 -12 12 H4 a12 12 0 0 1 -12 -12 Z ${n.map(e=>e.d).join(` `)}`}></path>
    <path fill="#3f83f5" fill-rule="evenodd"
      d=${`M-8 4 a12 12 0 0 1 12 -12 H${e-4} a12 12 0 0 1 12 12 V${t-4} a12 12 0 0 1 -12 12 H4 a12 12 0 0 1 -12 -12 Z ${n.map(e=>e.d).join(` `)}`}></path>
    ${n.map(e=>w`<circle cx=${e.x} cy=${e.y} r=${nM} fill="none" stroke="#1d57c4" stroke-width="2.4"></circle>`)}`})(),mM=e=>Sj(e)===1?`joaninhas`:`abelhas`;function hM(e,{estado:t},n){let r=Math.ceil(e.jogadas.length/2),[i,a]=t===`empate`?[`Empate`,`A mesa encheu, e ninguém alinhou quatro.`]:e.modo===`dupla`?[`As ${t} ganharam!`,`Com ${N(r,`peça`,`peças`)}.`]:t===`joaninhas`?[`Você ganhou!`,`No ${zj[e.modo]}, com ${N(r,`joaninha`,`joaninhas`)}.`]:[`As abelhas ganharam`,`Desfazer volta a última jogada, para tentar outro caminho.`];return B(i,a,`Jogar outra`,()=>cM(e.modo,-e.saiu,n),t===`joaninhas`&&e.modo!==`dupla`?{jogo:`quatro`,texto:`Alinhei quatro joaninhas e ganhei das abelhas no Quatro em Linha, no ${zj[e.modo]}.`}:null)}var gM={id:`quatro`,nome:`Quatro em Linha`,frase:`Joaninhas contra abelhas: alinhe quatro antes delas.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?_j():null;return n===null?function(e){let t=_j(),n=j(gj);return R({jogo:`quatro`,classe:`ql`,nome:`Quatro em Linha`,regra:`Toque numa coluna, e a joaninha cai até a primeira casa livre. Ganha quem alinhar quatro primeiro: deitadas, em pé ou na diagonal. Olho nas abelhas!`,continuar:t!==null&&t.jogadas.length>0&&wj(t).estado===`jogando`?{href:`#/quatro/jogar`,texto:`Continuar: ${zj[t.modo]}`}:null,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(zj).map(t=>{let r=n[t]??0,i=r===0?`as abelhas`:N(r,`vitória`,`vitórias`);return{id:t,nome:zj[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>cM(t,1,e)}})})}(t):function(e,t){{let n=e,r=t;lM(n)&&iM===void 0&&wj(n).estado===`jogando`&&(iM=setTimeout(()=>{if(iM=void 0,n.modo===`dupla`)return;let e=Rj(n,n.modo,Math.random);e!==null&&uM(n,e,r)},rM))}let n=wj(e),r=n.estado===`jogando`,i=r&&!lM(e),a=e=>n.casas.filter(t=>t===e).length,[o,s]=[7*eM,6*eM];return C`<main class="jg ql" data-jogo="quatro">
    ${L(`#/quatro`,`Menu`,zj[e.modo],`${a(1)} × ${a(-1)}`)}
    <svg
      class="ql__mesa"
      viewBox="${-8} ${-42} ${o+16} ${s+tM+14}"
      role="group"
      aria-label=${`A mesa, de 7 colunas por 6 linhas`}
      data-vez=${r?mM(e):T}
      @click=${n=>{let r=n.target.closest(`[data-coluna]`);r!==null&&dM(e,Number(r.dataset.coluna),t)}}
    >
      <rect class="ql__fundo" x="-4" y="-4" width=${o+8} height=${s+10} rx="10"></rect>
      ${n.casas.map((e,t)=>e===0?T:w`<g transform=${`translate(${fM(t%7)} ${(Math.floor(t/7)+.5)*eM})`}>
              <g class="ql__peca" data-casa=${t} data-lado=${e} ?data-chegou=${n.ultima===t}
                ?data-alinhada=${n.alinhadas.includes(t)} ?data-apagada=${n.alinhadas.length>0&&!n.alinhadas.includes(t)}
                style=${`--queda:${-(Math.floor(t/7)+1.4)*eM}px;--tempo:${.24+Math.floor(t/7)*.055}s`}
                >${wf(e)}</g></g>`)}
      ${pM}
      ${n.alinhadas.map((e,t)=>w`<circle class="ql__anel" style=${`--n:${t}`} cx=${fM(e%7)}
            cy=${(Math.floor(e/7)+.5)*eM} r=${17}></circle>`)}
      ${Array.from({length:7},(t,r)=>function(e,t,n,r){let i=Cj(t.casas,n),a=Array.from({length:6},(e,r)=>t.casas[r*7+n]).filter(e=>e!==0).length,o=r&&i!==null;return w`<g class="ql__coluna" role="button" tabindex=${o?0:-1} data-coluna=${n} data-pecas=${a}
      aria-disabled=${o?`false`:`true`} ?data-pode=${o} ?data-dica=${aM===n}
      aria-label=${`Coluna ${n+1}: ${i===null?`cheia`:N(a,`peça`,`peças`)}`}>
    <rect class="ql__trilho" x=${n*eM+1} y=${-41} width=${38} height=${tM+6*eM+4} rx="12"></rect>
    ${o?w`<g class="ql__espera" transform=${`translate(${fM(n)} -24)`}>${wf(Sj(e))}</g>`:T}
  </g>`}(e,n,r,i))}
    </svg>
    ${r?C`<p class="jg__aviso jg__largura" role="status">${lM(e)?`As abelhas estão pensando…`:oM===``?e.modo===`dupla`?`A vez é das ${mM(e)}.`:`A sua vez: escolha uma coluna.`:oM}</p>`:hM(e,n,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{sM(),Dj(e),vj(e),t()},{desligado:Ej(e)===0||n.estado===`joaninhas`&&e.modo!==`dupla`})}
      ${r?z(`dica`,`Dica`,()=>function(e,t){aM=Rj(e,`dificil`,Math.random),oM=aM===null?``:`Experimente a coluna ${aM+1}.`,t()}(e,t),{desligado:!i}):T}
    </div>
  </main>`}(n,t)},esquecer:sM,tecla:(e,t)=>{let n=_j();if(n===null)return!1;let r=document.activeElement?.closest(`[data-coluna]`),i=e===`Enter`||e===` `?Number(r?.dataset.coluna??NaN):Number(e)-1;return!Number.isInteger(i)||i<0||i>=7?!1:(dM(n,i,t),!0)}},U=(e,t,n,r,i=0)=>w`<g transform=${`translate(${e} ${t}) rotate(${i}) scale(${n})`}>${r}</g>`,_M=e=>w`<rect width=${300} height=${400} fill=${e}></rect>`,vM=e=>Array.from({length:e},(e,t)=>t),yM=(e,t,n,r,i=0)=>{let a=vM(Math.ceil(300/n)+2);return w`<path fill=${r} d=${`M${-n-i} ${e} ${a.map(e=>`q${n/2} ${e%2==0?-t:t} ${n} 0`).join(` `)} V400 H${-n-i} Z`}></path>`},bM=(e,t,n)=>U(e,t,n,w`<path d="M-34 12 Q-46 12 -44 1 Q-41 -9 -29 -7 Q-24 -23 -6 -19 Q10 -28 20 -13 Q38 -16 39 1 Q40 12 28 12 Z" fill="#fff"></path>
      <path d="M-30 6 Q-6 12 26 6" stroke="#bfe6fb" stroke-width="4" fill="none" stroke-linecap="round"></path>`),xM=(e,t,n)=>w`<g transform=${`translate(${e} ${t})`}>${vM(12).map(e=>w`<path d=${`M${-n*.2} ${-n*1.12} L0 ${-n*1.6} L${n*.2} ${-n*1.12} Z`}
      fill="#ffb01f" transform=${`rotate(${e*30})`}></path>`)}<circle r=${n} fill="#ffd83d"></circle>
    <path d=${`M${-n*.38} ${n*.15} Q0 ${n*.6} ${n*.38} ${n*.15}`} stroke="#a85b00" stroke-width="3"
      fill="none" stroke-linecap="round"></path>
    <circle cx=${-n*.34} cy=${-n*.18} r="3.4" fill="#5a3000"></circle><circle cx=${n*.34} cy=${-n*.18} r="3.4" fill="#5a3000"></circle></g>`,SM=(e,t,n,r,i)=>U(e,t,n,w`<path d="M-7 0 L-5 -46 H5 L8 0 Z" fill="#8a4f20"></path><circle cx="-20" cy="-56" r="21" fill=${r}></circle>
      <circle cx="20" cy="-56" r="21" fill=${r}></circle><circle cy="-76" r="26" fill=${r}></circle>
      <g fill=${i}><circle cx="-8" cy="-84" r="8"></circle><circle cx="-26" cy="-58" r="6"></circle><circle cx="17" cy="-62" r="7"></circle></g>
      <g fill="#ff4d4d"><circle cx="8" cy="-80" r="4.5"></circle><circle cx="-12" cy="-58" r="4.5"></circle><circle cx="27" cy="-50" r="4.5"></circle></g>`),CM=(e,t,n)=>w`<path d=${`M${e-9} ${t} q2 -10 -3 -15 q9 4 9 13 q0 -14 5 -20 q3 9 1 20 q4 -9 10 -11 q-5 6 -4 13 Z`} fill=${n}></path>`,wM=(e,t,n)=>w`<path d=${`M${e} 392 q-16 ${-t/4} 0 ${-t/2} t0 ${-t/2}`} stroke=${n} stroke-width="11" fill="none"
    stroke-linecap="round"></path>`,TM=(e,t,n,r,i,a=0)=>U(e,t,n,w`<path d="M22 0 L42 -15 Q38 0 42 15 Z" fill=${i}></path><path d="M-4 -17 Q6 -31 17 -14 Z" fill=${i}></path>
      <ellipse rx="29" ry="19" fill=${r}></ellipse><path d="M0 -19 Q9 0 0 19 L10 17.5 Q19 0 10 -17.5 Z" fill=${i}></path>
      <circle cx="-15" cy="-4" r="6" fill="#fff"></circle><circle cx="-16" cy="-4" r="3.6" fill="#231a33"></circle>
      <path d="M-26 6 Q-20 10 -15 7" stroke="#231a33" stroke-width="2.4" fill="none" stroke-linecap="round"></path>`,a),EM=(e,t,n)=>U(e,t,n,w`<path d="M0 -22 L7 -7 L22 -6 L10 4 L14 20 L0 11 L-14 20 L-10 4 L-22 -6 L-7 -7 Z" fill="#ff7f50" stroke="#ff7f50"
        stroke-width="8" stroke-linejoin="round"></path>
      <g fill="#ffd0a8"><circle r="3"></circle><circle cy="-15" r="2.4"></circle><circle cx="14" cy="-4" r="2.4"></circle>
      <circle cx="-14" cy="-4" r="2.4"></circle><circle cx="9" cy="14" r="2.4"></circle><circle cx="-9" cy="14" r="2.4"></circle></g>`),DM=w`${_M(`#1597d8`)}
  ${[60,130,205,280].map((e,t)=>yM(e,16,50,[`#1288c9`,`#0f78b8`,`#0c69a6`,`#0a5b94`][t],t*17))}
  <g fill="#fff" opacity="0.16"><path d="M30 0 H80 L20 400 H-50 Z"></path><path d="M150 0 H185 L165 400 H95 Z"></path><path d="M250 0 H290 L320 400 H245 Z"></path></g>
  ${yM(352,10,60,`#f7cf7d`)}${yM(374,8,45,`#eab65a`,20)}
  ${wM(22,190,`#2fae5d`)}${wM(48,110,`#63cf6c`)}${wM(268,220,`#1f9c6b`)}${wM(288,130,`#63cf6c`)}${wM(206,90,`#2fae5d`)}
  ${U(150,205,2.1,Pa)}
  ${TM(64,62,1,`#ff9f1c`,`#fff3d6`)}${TM(232,54,1.15,`#ff5d8f`,`#ffd0e0`,-8)}${TM(54,176,.8,`#ffd83d`,`#ff8a1f`,10)}
  ${TM(246,150,.85,`#7ce0c3`,`#1f9c8a`,6)}${TM(232,290,.9,`#b58cff`,`#6b3fc9`,-6)}${TM(70,300,.7,`#ff6f61`,`#ffd83d`)}
  ${[[120,40,9],[134,74,6],[158,26,7],[20,118,7],[176,100,8],[284,96,6],[104,128,6],[190,64,5],[14,30,6]].map(([e,t,n])=>w`<circle cx=${e} cy=${t} r=${n} fill="#fff" opacity="0.35"></circle><circle cx=${e-2} cy=${t-2} r=${n*.35} fill="#fff"></circle>`)}
  ${EM(108,372,.9)}${EM(246,378,.6)}
  <g transform="translate(176 372)"><path d="M-22 10 Q-26 -14 0 -18 Q26 -14 22 10 Z" fill="#ff8fc0"></path>
    <path d="M0 -17 V9 M-11 -14 L-7 9 M11 -14 L7 9" stroke="#d4508c" stroke-width="3"></path></g>`,OM=w`${_M(`#8fdcff`)}${xM(246,52,26)}${bM(62,44,1.1)}${bM(158,84,.8)}
  ${yM(150,26,100,`#9be07a`)}${SM(40,182,1.15,`#3fae4f`,`#7ed66f`)}${SM(270,186,1,`#2f9d6a`,`#6fd3a0`)}
  ${yM(196,18,75,`#74cd57`,30)}${yM(318,12,60,`#55b645`)}
  ${U(92,192,1.45,Aa)}${U(206,196,1.5,ka)}${U(92,292,1.55,Oa)}${U(212,300,1.5,uu)}
  ${U(150,122,.75,ja,14)}${U(152,244,.5,ja,-18)}
  ${[20,62,106,150,194,238,282].map((e,t)=>U(e,366+t%2*10,1.05,Ol(t*3+1)))}
  ${[40,84,128,172,216,260].map(e=>CM(e,394,`#2f8a34`))}
  ${U(20,250,.8,Sf,-20)}${U(282,250,.8,Cf,12)}`,kM=(e,t,n,r)=>w`<path d=${`M${e} ${t+30} q-9 24 0 44 t-3 40`} stroke="#fff" stroke-width="2" fill="none"></path>
    <path d=${`M${e-5} ${t+34} L${e} ${t+26} L${e+5} ${t+34} Z`} fill=${n}></path>
    <ellipse cx=${e} cy=${t} rx="23" ry="28" fill=${n}></ellipse>
    <ellipse cx=${e-8} cy=${t-10} rx="5" ry="9" fill=${r} transform=${`rotate(24 ${e-8} ${t-10})`}></ellipse>`,AM=(e,t,n,r,i)=>w`<rect x=${150-t} y=${e} width=${t*2} height=${n} rx="10" fill=${r}></rect>
    <path fill=${i} d=${`M${150-t} ${e+20} V${e+10} q0 -10 10 -10 H${140+t} q10 0 10 10 V${e+20} ${vM(Math.round(t/10)).map(e=>`q-10 ${e%2==0?20:11} -20 0`).join(` `)} Z`}></path>`,jM=w`${_M(`#7a4be0`)}
  ${vM(6).flatMap(e=>vM(5).map(t=>w`<path d="M0 -8 L2.4 -2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4 -2.4 Z" transform=${`translate(${t*66+e%2*33+6} ${e*48+52})`}
          fill=${[`#ffd83d`,`#ff8fc0`,`#7fe3f5`][(e+t)%3]}></path>`))}
  <path d="M-4 8 Q75 52 150 20 T304 10" stroke="#fff" stroke-width="3" fill="none"></path>
  ${vM(9).map(e=>{let t=12+e*34,n=[18,29,34,30,22,14,10,9,10][e];return w`<path d=${`M${t-12} ${n} H${t+12} L${t} ${n+26} Z`} fill=${[`#ff5d6c`,`#ffd83d`,`#3fc1f0`,`#57cc7a`][e%4]}></path>`})}
  ${kM(38,120,`#ff5d6c`,`#ffc2c8`)}${kM(262,116,`#3fc1f0`,`#d3f3ff`)}${kM(80,84,`#ffd83d`,`#fff6c2`)}${kM(222,82,`#57cc7a`,`#d2f7dc`)}
  <path d="M-10 318 H310 V400 H-10 Z" fill="#ff5d73"></path>
  ${vM(8).flatMap(e=>vM(3).map(t=>(e+t)%2==0?w`<rect x=${e*40-10} y=${318+t*28} width="40" height="28" fill="#fff"></rect>`:``))}
  <ellipse cx="150" cy="336" rx="112" ry="15" fill="#d9f1ff"></ellipse><ellipse cx="150" cy="331" rx="112" ry="14" fill="#fff"></ellipse>
  ${AM(254,86,76,`#ffd9a0`,`#ff8fc0`)}${AM(194,62,62,`#fff3d6`,`#8a4f20`)}${AM(146,38,50,`#ffb3cf`,`#fff`)}
  ${[-60,-30,0,30,60].map((e,t)=>w`<circle cx=${150+e} cy="310" r="8" fill=${[`#57cc7a`,`#3fc1f0`,`#ffd83d`,`#ff5d6c`,`#a274f5`][t]}></circle>`)}
  ${[-36,-12,12,36].map(e=>w`<circle cx=${150+e} cy="240" r="6" fill="#ff5d6c"></circle>`)}
  ${[-20,0,20].map((e,t)=>w`<rect x=${146+e} y="120" width="8" height="28" rx="2" fill=${[`#3fc1f0`,`#ffd83d`,`#57cc7a`][t]}></rect>
      <path d=${`M${150+e} 98 q9 11 0 20 q-9 -9 0 -20 Z`} fill="#ff9f1c"></path><path d=${`M${150+e} 106 q4 6 0 11 q-4 -5 0 -11 Z`} fill="#fff3b0"></path>`)}
  ${U(38,284,1.25,Oa,-6)}${U(262,284,1.25,ka,6)}
  ${U(44,368,.42,zc[5].forma)}${U(256,368,.42,zc[3].forma)}${U(150,372,.36,zc[1].forma)}`,MM=(e,t,n,r,i)=>{let a=Math.floor((n-8)/22),o=Math.floor((400-t)/30),s=(n-a*22)/2;return w`<path d=${`M${e-5} ${t} L${e+n/2} ${t-30} L${e+n+5} ${t} Z`} fill=${i}></path>
    <rect x=${e} y=${t} width=${n} height=${400-t} fill=${r}></rect>
    ${vM(o).flatMap(n=>vM(a).map(r=>w`<rect x=${e+s+r*22+4} y=${t+12+n*30} width="14" height="17" rx="3" fill=${(n*2+r+e)%3==0?`#3b2a77`:`#ffe27a`}></rect>`))}`},NM=w`${_M(`#2a2a78`)}${yM(70,22,90,`#34348c`)}${yM(140,22,80,`#43409f`,30)}
  ${vM(26).map(e=>w`<circle cx=${e*83%300} cy=${e*47%190} r=${1.6+e%3} fill=${e%4==0?`#ffd83d`:`#fff`}></circle>`)}
  <circle cx="226" cy="66" r="40" fill="#fff3b0"></circle><g fill="#f5da7c"><circle cx="212" cy="54" r="8"></circle><circle cx="240" cy="78" r="10"></circle><circle cx="238" cy="48" r="5"></circle></g>
  ${MM(196,200,64,`#6a4bb8`,`#a8336b`)}${MM(84,190,60,`#5b57c2`,`#2f6fb0`)}
  ${MM(-8,236,82,`#d9567d`,`#7d2450`)}${MM(238,256,74,`#3f8fd0`,`#1d4f86`)}${MM(120,268,88,`#f08a4b`,`#a83c14`)}
  ${U(34,184,1.1,Oa)}${U(164,212,1.15,Aa)}
  ${U(78,112,3.2,gh,-6)}${U(276,190,.9,Oa,6)}
  <path d="M30 40 L74 62" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.8"></path><circle cx="76" cy="63" r="5" fill="#ffd83d"></circle>`,PM=w`${_M(`#a7e86f`)}
  ${vM(8).flatMap(e=>vM(6).map(t=>CM(t*56+e%2*28+6,e*52+34,(e+t)%2==0?`#84d150`:`#6cc043`)))}
  <path d="M120 -10 C60 90 250 140 170 230 S40 330 130 410 H210 C130 330 270 300 250 210 S160 90 200 -10 Z" fill="#ffe3ad"></path>
  <path d="M150 20 C130 80 220 130 215 200 S120 300 165 390" stroke="#f0c583" stroke-width="6" fill="none" stroke-dasharray="1 22" stroke-linecap="round"></path>
  ${[[36,44,1.7,1],[254,48,1.8,4],[60,140,1.5,7],[268,150,1.5,2],[44,236,1.8,5],[110,210,1.2,9],[272,306,1.7,3],[64,336,1.7,8],[214,366,1.3,6],[102,60,1.1,3]].map(([e,t,n,r])=>U(e,t,n,Ol(r)))}
  ${U(176,78,1.5,Sf,24)}${U(206,250,1.4,Sf,-40)}${U(112,112,1.3,Cf,-14)}${U(246,104,1.2,Cf,10)}
  ${U(190,168,1.15,ja,16)}${U(112,292,1.1,ja,-20)}
  ${U(20,186,2.4,ef)}${U(286,230,2.8,ef)}${U(22,386,2.8,ef)}${U(284,380,2.2,ef)}
  ${U(168,334,1.2,uu)}`,FM=w`${_M(`#ffe08a`)}
  ${vM(7).map(e=>w`<path d=${`M${e*50-25} 0 h25 v400 h-25 Z`} fill="#ffd25c"></path>`)}
  ${[[52,54,1.02,9,0],[160,46,.86,3,0],[252,58,.94,5,0],[40,158,.78,2,10],[122,138,.8,7,-8],[206,142,.74,4,0],[276,152,.66,1,12],[60,254,.98,6,0],[160,232,.94,8,6],[256,242,.9,0,0],[44,352,.84,5,-12],[132,338,.9,3,14],[216,342,.76,2,0],[280,334,.66,7,0],[176,392,.5,1,0],[92,396,.4,0,0],[256,396,.44,4,0],[104,92,.34,1,0],[206,92,.34,0,0],[110,196,.34,2,0],[214,190,.34,1,0],[110,288,.34,4,0],[212,290,.34,0,0]].map(([e,t,n,r,i])=>U(e,t,n,zc[r%zc.length].forma,i))}`,IM=w`${_M(`#3fc1f0`)}
  ${vM(12).map(e=>w`<path d="M150 150 L90 -260 L210 -260 Z" transform=${`rotate(${e*30} 150 150)`} fill=${e%2==0?`#63d3fa`:`#3fc1f0`}></path>`)}
  <path d="M150 30 V8" stroke="#7d0f53" stroke-width="5"></path><path d="M152 6 L184 15 L152 25 Z" fill="#ffd83d"></path>
  ${vM(6).map(e=>{let[t,n]=[30+e*40,70+e*40];return w`<path d=${`M150 30 L${t} 150 H${n} Z`} fill=${e%2==0?`#ff3d4f`:`#fff`}></path>
      <path d=${`M${t} 150 H${n} V176 Q${t+20} 192 ${t} 176 Z`} fill=${e%2==0?`#fff`:`#ff3d4f`}></path>
      <path d=${`M${t} 178 H${n} V320 H${t} Z`} fill=${e%2==0?`#e02c40`:`#ffe3e6`}></path>`})}
  <path d="M104 320 Q104 206 150 190 Q196 206 196 320 Z" fill="#4a1060"></path>
  ${yM(312,12,60,`#ffcf6b`)}
  ${vM(5).map(e=>w`<circle cx=${30+e*60} cy=${342+e%2*22} r="5" fill="#f0a63a"></circle>`)}
  ${U(150,262,1.25,Ac(0,!0))}${U(54,290,1.5,yu)}${U(246,292,1.35,ka)}
  ${U(36,60,.9,jc,12)}${U(266,62,.9,jc,-12)}
  ${U(74,366,.8,jc,30)}
  <g transform="translate(212 364)"><circle r="27" fill="#ffd83d"></circle><path d="M-27 0 Q0 -14 27 0 Q0 14 -27 0 Z" fill="#ff3d4f"></path><path d="M0 -27 Q-12 0 0 27 Q12 0 0 -27 Z" fill="#3f62d9"></path></g>
  ${vM(18).map(e=>w`<rect x=${e*71%296} y=${e*37%130} width="7" height="11" rx="2" transform=${`rotate(${e*40} ${e*71%296} ${e*37%130})`}
        fill=${[`#ffd83d`,`#ff5d8f`,`#fff`,`#57cc7a`][e%4]}></rect>`)}`,LM=w`${_M(`#bdeaff`)}${xM(52,54,24)}${bM(170,40,1)}${bM(262,78,.8)}
  <path d="M-10 150 L60 70 L118 140 L180 60 L250 138 L310 90 V220 H-10 Z" fill="#8f9be8"></path>
  <path d="M60 70 L44 89 L57 95 L66 88 L76 90 Z M180 60 L160 86 L174 92 L186 84 L200 82 Z" fill="#fff"></path>
  ${yM(150,18,75,`#7fd36a`)}${SM(36,192,.95,`#2f9d4f`,`#7ed66f`)}${SM(262,190,1.05,`#3fae4f`,`#8fe07a`)}${SM(214,176,.7,`#2f9d6a`,`#6fd3a0`)}
  ${yM(196,12,50,`#35b2ea`)}
  ${vM(7).flatMap(e=>vM(5).map(t=>w`<path d=${`M${t*68+e%2*34-6} ${226+e*24} q6 -6 12 0 t12 0`} stroke="#c6efff" stroke-width="3.5" fill="none" stroke-linecap="round"></path>`))}
  ${U(92,232,1.25,wa(1,3),-4)}${U(222,262,1.5,Ca,5)}${U(70,310,2.1,Ta)}
  ${U(196,304,2.1,yf,-14)}${U(276,300,1.8,yf,10)}
  ${yM(366,10,60,`#6cc043`)}${U(150,358,2,ss)}${U(236,366,1.3,uu)}
  ${U(36,372,1.3,Ol(4))}${U(84,384,1.1,Ol(1))}${U(286,386,1.1,Ol(8))}${CM(110,396,`#3f9a34`)}${CM(190,398,`#3f9a34`)}`,RM=[{id:`turma`,nome:`A turma`,desenho:OM},{id:`mar`,nome:`O fundo do mar`,desenho:DM},{id:`festa`,nome:`A festa`,desenho:jM},{id:`circo`,nome:`O circo`,desenho:IM},{id:`jardim`,nome:`O jardim`,desenho:PM},{id:`rio`,nome:`O rio`,desenho:LM},{id:`noite`,nome:`A noite na cidade`,desenho:NM},{id:`frutas`,nome:`As frutas`,desenho:FM}],zM=`jogos_quebracabeca_partida`,eN=`jogos_quebracabeca_foto`,tN=`jogos_quebracabeca_figura`,nN=`jogos_quebracabeca_feitas`,rN=`jogos_quebracabeca_fundo`,iN=`jogos_quebracabeca_tempos`,aN=()=>O(zM),oN=e=>k(zM,e),sN=()=>O(eN);function cN(e){return k(eN,e),sN()===e}var lN=()=>O(tN)??`turma`,uN=e=>k(tN,e),dN=()=>O(nN)??[],fN=e=>k(nN,[...new Set([...dN(),e])]),pN=`foto`,mN=3,hN=new Map,gN=null;function _N(e,t,n){let r=document.createElement(`canvas`);r.width=300*mN,r.height=400*mN;let i=Math.max(r.width/t,r.height/n),[a,o]=[t*i,n*i];return r.getContext(`2d`)?.drawImage(e,(r.width-a)/2,(r.height-o)/2,a,o),r}async function vN(e){let t=new Image;return t.src=e,await t.decode(),t}async function yN(e,t){let n=RM.find(t=>t.id===e);if(n===void 0||hN.has(e)||gN===e)return;gN=e;let r=document.createElement(`div`);br(C`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${300} ${400}"
      width=${300*mN}
      height=${400*mN}
    >
      ${n.desenho}
    </svg>`,r);let i=new XMLSerializer().serializeToString(r.querySelector(`svg`)),a=URL.createObjectURL(new Blob([i],{type:`image/svg+xml`}));try{let t=_N(await vN(a),300,400),n=await new Promise(e=>t.toBlob(e));n!==null&&hN.set(e,URL.createObjectURL(n))}finally{URL.revokeObjectURL(a),gN=null}t()}async function bN(e){let t=URL.createObjectURL(e);try{let e=await vN(t);return _N(e,e.naturalWidth,e.naturalHeight).toDataURL(`image/jpeg`,.8)}finally{URL.revokeObjectURL(t)}}var xN=[{id:`facil`,colunas:3,linhas:4},{id:`medio`,colunas:4,linhas:6},{id:`dificil`,colunas:6,linhas:8}],SN=e=>({w:300/e.colunas,h:400/e.linhas});function CN(e,t){let{w:n,h:r}=SN(e);return{x:t%e.colunas*n,y:Math.floor(t/e.colunas)*r}}var wN=(e,t)=>{let[n,r]=[t%e.colunas,Math.floor(t/e.colunas)];return n===0||r===0||n===e.colunas-1||r===e.linhas-1},TN=[[0,0],[.28,-.04],[.46,0],[.41,.08],[.32,.2],[.41,.25],[.5,.25],[.59,.25],[.68,.2],[.59,.08],[.54,0],[.72,-.04],[1,0]],EN=.27;function DN(e,t){let n=Math.imul(e^Math.imul(t+1,0x9e3779b1),0x85ebca6b);return(((n=Math.imul(n^n>>>13,0xc2b2ae35))^n>>>16)>>>0)/2**32}function ON(e,t,n,r){let{w:i,h:a}=SN(e),o=Math.min(i,a)*(DN(e.semente,t*2)<.5?1:-1),s=(DN(e.semente,t*2+1)-.5)*.14,[c,l]=[r[0]-n[0],r[1]-n[1]],u=Math.hypot(c,l);return TN.map(([e,t],r)=>{let i=r===0||r===TN.length-1?e:e+s;return[n[0]+c*i-l/u*t*o,n[1]+l*i+c/u*t*o]})}var kN=.33,AN=e=>e.lugares.every(e=>e?.certa===!0),jN=e=>e.lugares.filter(e=>e?.certa===!0).length,MN={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},NN=6,PN=!1,FN=!1,IN=null;function LN(){IN?.copia?.remove(),IN?.no.removeAttribute(`data-na-mao`),IN=null}function RN(){LN(),FN=PN=!1}var zN=e=>RM.find(t=>t.id===e)?.nome??`A sua foto`,eP=e=>`${e.figura}-${e.lugares.length}`;function tP(e,t){AN(e)&&(e.dicas===0&&e.figura!==`foto`&&(FN=tl(iN,eP(e),e.segundos)),fN(e.figura),I()),oN(e),t()}var nP=e=>document.querySelector(`.qc [data-peca="${e}"]`);function rP(e){if(IN!==null||e.button!==0)return;let t=e.target.closest(`[data-peca]`);t===null||t.hasAttribute(`data-certa`)||(IN={peca:Number(t.dataset.peca),dedo:e.pointerId,x:e.clientX,y:e.clientY,no:t,copia:null})}function iP(e){if(IN===null||e.pointerId!==IN.dedo)return;let[t,n]=[e.clientX-IN.x,e.clientY-IN.y];if(IN.copia===null){if(Math.hypot(t,n)<NN)return;e.currentTarget.setPointerCapture(e.pointerId);let r=IN.no.getBoundingClientRect(),i=IN.no.cloneNode(!0);i.removeAttribute(`data-peca`),i.className=`qc__peca qc__peca--na-mao`,i.setAttribute(`aria-hidden`,`true`),Object.assign(i.style,{left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`}),document.body.append(i),IN.copia=i,IN.no.setAttribute(`data-na-mao`,``)}IN.copia.style.translate=`${t}px ${n}px`}async function aP(e,t){let n=e.target,r=n.files?.[0];if(n.value=``,r!==void 0){try{if(cN(await bN(r))){uN(pN);let e=aN();e?.figura===`foto`&&oN({...e,figura:RM[0].id})}else pa(`Não há espaço no aparelho para guardar a foto.`,`warning`)}catch(e){console.warn(`Kobi Jogos: a foto não abriu.`,e),pa(`Este arquivo não abriu. Escolha outra foto.`,`warning`)}t()}}var oP=(e,t)=>`Peça ${t+1}${wN(e,t)?`, da beirada`:``}`,sP={id:`quebracabeca`,nome:`Quebra-cabeça`,frase:`Oito cenas ou uma foto sua, em 12, 24 ou 48 peças.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?aN():null;return n===null?function(e){let t=aN(),n=j(iN),r=lN();return R({jogo:`quebracabeca`,classe:`qc`,nome:`Quebra-cabeça`,regra:`Escolha a imagem e quantas peças. Leve cada peça da bandeja para a mesa: perto do lugar, ela encaixa sozinha. A sua foto fica só neste aparelho.`,continuar:t!==null&&!AN(t)&&t.lugares.some(e=>e!==null)?{href:`#/quebracabeca/jogar`,texto:`Continuar: ${jN(t)} de ${t.lugares.length}`}:null,antes:function(e){let t=lN(),n=dN(),r=sN(),i=(r,i,a)=>C`<button
      type="button"
      class="qc__quadro"
      data-figura=${r}
      aria-label=${`${i}${n.includes(r)?`, já montada`:``}`}
      aria-pressed=${t===r}
      ?data-feita=${r!==`foto`&&n.includes(r)}
      @click=${()=>{uN(r),e()}}
    >
      ${a}
    </button>`;return C`<h2 class="jg__largura">A imagem</h2>
    <div class="qc__galeria jg__largura">
      ${RM.map(({id:e,nome:t,desenho:n})=>i(e,t,C`<svg viewBox="0 0 ${300} ${400}" aria-hidden="true">${n}</svg>`))}
      ${r===null?T:i(pN,`A sua foto`,C`<img src=${r} alt="" />`)}
      <label class="qc__quadro qc__quadro--foto">
        ${R1(`foto`)}<span>${r===null?`Uma foto sua`:`Outra foto`}</span>
        <input
          type="file"
          name="foto"
          accept="image/*"
          @change=${t=>void aP(t,e)}
        />
      </label>
    </div>`}(e),titulo:`Quantas peças`,escolhas:xN.map(t=>{let i=t.colunas*t.linhas,a=n[`${r}-${i}`];return{id:t.id,nome:`${i}`,detalhe:a===void 0?MN[t.id]:A(a),escolher:()=>function(e,t){let n=lN();oN(function(e,t,n){let r=t.colunas*t.linhas;return{figura:e,colunas:t.colunas,linhas:t.linhas,semente:M(1e6,n)+1,lugares:Array.from({length:r},()=>null),ordem:rl([...Array.from({length:r}).keys()],n),segundos:0,dicas:0}}((n===`foto`?sN()!==null:RM.some(e=>e.id===n))?n:RM[0].id,e,Math.random)),RN(),b(`quebracabeca/jogar`),t()}(t,e)}})})}(t):function(e,t){let n=(e=>e===`foto`?sN():hN.get(e)??null)(e.figura);n===null&&yN(e.figura,t);let r=AN(e),{w:i,h:a}=SN(e),o=Math.min(i,a)*EN,s=(e,t)=>`${e/t*100}%`,c=O(rN)??!0,l=e.ordem.filter(t=>e.lugares[t]!==null).sort((t,n)=>Number(e.lugares[n]?.certa)-Number(e.lugares[t]?.certa)),u=e.ordem.filter(t=>e.lugares[t]===null&&(!PN||wN(e,t))),d=(t,r,i)=>C`<div
      class="qc__peca"
      style=${r}
      role="img"
      aria-label=${`${oP(e,t)}${i?`, no lugar`:``}`}
      data-peca=${t}
      ?data-certa=${i}
    >
      ${n===null?T:function(e,t,n){let{w:r,h:i}=SN(e),{x:a,y:o}=CN(e,t),s=Math.min(r,i)*EN,c=function(e,t){let n=e=>e.toFixed(2),r=function(e,t){let{w:n,h:r}=SN(e),{x:i,y:a}=CN(e,t),[o,s]=[t%e.colunas,Math.floor(t/e.colunas)],[c,l,u,d]=[[i,a],[i+n,a],[i+n,a+r],[i,a+r]],f=(t,n,r)=>t===0||t===e.linhas?[n,r]:ON(e,t*e.colunas+o,n,r),p=(t,n,r)=>t===0||t===e.colunas?[n,r]:ON(e,1e3+s*e.colunas+t,n,r);return[f(s,c,l),p(o+1,l,u),f(s+1,d,u).reverse(),p(o,c,d).reverse()]}(e,t).map(e=>e.length===2?`L${n(e[1][0])} ${n(e[1][1])}`:`C${e.slice(1).map(([e,t])=>`${n(e)} ${n(t)}`).join(` `)}`),{x:i,y:a}=CN(e,t);return`M${n(i)} ${n(a)} ${r.join(` `)} Z`}(e,t);return C`<svg
    viewBox="${a-s} ${o-s} ${r+s*2} ${i+s*2}"
    aria-hidden="true"
  >
    <clipPath id=${`qc-${t}`}><path d=${c}></path></clipPath>
    <path class="qc__sombra" d=${c}></path>
    <image href=${n} width=${300} height=${400} clip-path=${`url(#qc-${t})`}></image>
    <path class="qc__corte" d=${c}></path>
  </svg>`}(e,t,n)}
    </div>`;return C`<main
    class="jg qc"
    data-jogo="quebracabeca"
    style=${`--qc-colunas:${e.colunas};--qc-proporcao:${(i+o*2)/i};--qc-alto:${(a+o*2)/i}`}
    @pointerdown=${rP}
    @pointermove=${iP}
    @pointerup=${()=>function(e,t){if(IN===null)return;let{peca:n,copia:r}=IN,i=r?.getBoundingClientRect(),a=document.querySelector(`.qc__mesa`)?.getBoundingClientRect();if(LN(),i===void 0||a===void 0)return;let{w:o,h:s}=SN(e),c=Math.min(o,s)*EN,l=(document.querySelector(`.qc__mesa`)?.getBoundingClientRect().width??300)/300,u=function(e,t,n,r){if(e.lugares[t]?.certa===!0)return!1;let{w:i,h:a}=SN(e),o=CN(e,t),s=Math.hypot(n-o.x,r-o.y)<=Math.min(i,a)*kN,[c,l]=[n+i/2,r+a/2],u=c>0&&c<300&&l>0&&l<400;return e.lugares[t]=s?{...o,certa:!0}:u?{x:n,y:r,certa:!1}:null,e.ordem=s||u?[...e.ordem.filter(e=>e!==t),t]:[t,...e.ordem.filter(e=>e!==t)],s}(e,n,(i.left-a.left)/l+c,(i.top-a.top)/l+c);tP(e,t),u&&!AN(e)&&setTimeout(()=>M1(nP(n)),40)}(e,t)}
    @pointercancel=${LN}
  >
    ${L(`#/quebracabeca`,`Menu`,`${jN(e)} de ${e.lugares.length}`,A(e.segundos))}
    <div
      class="qc__mesa"
      role="group"
      aria-label=${`${zN(e.figura)}: ${jN(e)} de ${e.lugares.length} peças no lugar`}
      ?data-pronta=${r}
    >
      ${n!==null&&(c||r)?C`<img class="qc__fundo" src=${n} alt="" />`:T}
      ${N2(l,e=>e,t=>{let n=e.lugares[t];return d(t,`left:${s(n.x-o,300)};top:${s(n.y-o,400)};width:${s(i+o*2,300)};height:${s(a+o*2,400)}`,n.certa)})}
    </div>
    ${r?function(e,t){let n=A(e.segundos),r=e.lugares.length;return B(`Montou!`,`${zN(e.figura)}, com ${r} peças, em ${n}${FN?`, o seu melhor tempo`:``}${e.dicas>0?`, com dica`:``}.`,`Outra imagem`,()=>{let e=dN(),n=RM.find(t=>!e.includes(t.id));n!==void 0&&uN(n.id),b(`quebracabeca`),t()},{jogo:`quebracabeca`,texto:`Montei um quebra-cabeça de ${r} peças em ${n}.`})}(e,t):C`<div
              class="qc__bandeja"
              role="group"
              aria-label="A bandeja"
              data-fileiras=${e.lugares.length>24?2:1}
            >
              ${N2(u,e=>e,e=>d(e,``,!1))}
              ${u.length===0?C`<p>${PN?`As beiradas já saíram da bandeja.`:`A bandeja está vazia.`}</p>`:T}
            </div>
            <div class="jg__acoes jg__largura">
              ${z(`beiradas`,`Beiradas`,()=>{PN=!PN,t()},{ligado:PN})}
              ${z(`ver`,`Imagem`,()=>{(e=>k(rN,e))(!c),t()},{ligado:c})}
              ${z(`dica`,`Dica`,()=>{let n=function(e){let t=e.ordem.filter(t=>e.lugares[t]?.certa!==!0),n=t.find(t=>e.lugares[t]!==null)??t[0];return n===void 0?null:(e.lugares[n]={...CN(e,n),certa:!0},e.dicas+=1,n)}(e);tP(e,t),n!==null&&!AN(e)&&setTimeout(()=>M1(nP(n)),40)})}
            </div>`}
  </main>`}(n,t)},esquecer:RN,bater:()=>{let e=aN();return e===null||IN!==null||AN(e)?!1:(e.segundos+=1,oN(e),!0)}},cP=`jogos_sudoku_partida`,lP=`jogos_sudoku_opcoes`,uP=`jogos_sudoku_tempos`,dP={relogio:!0,marcarRepetidos:!0,tresErros:!0,conferir:!1},fP=()=>O(cP),pP=e=>k(cP,e),mP=()=>({...dP,...O(lP)}),hP=[1,2,3,4,5,6,7,8,9],gP=[0,1,2,3,4,5,6,7,8],_P=Array.from({length:81},(e,t)=>t),vP=e=>Math.floor(e/9),yP=e=>e%9,bP=e=>Math.floor(e/27)*3+Math.floor(e%9/3),xP=[vP,yP,bP].flatMap(e=>gP.map(t=>_P.filter(n=>e(n)===t))),SP=(e,t)=>e!==t&&(vP(e)===vP(t)||yP(e)===yP(t)||bP(e)===bP(t)),CP=_P.map(e=>_P.filter(t=>SP(e,t))),wP=1022;function TP(e,t){let n=0;for(let r of CP[t]??[])n|=1<<(e[r]??0);return wP&~n}var EP=Uint8Array.from({length:1024},(e,t)=>{let n=0;for(let e=t;e!==0;e&=e-1)n+=1;return n}),DP=e=>EP[e],OP=e=>hP.filter(t=>!!(e&1<<t)),kP=e=>31-Math.clz32(e&-e),AP={casa:1,grupo:1,alinhados:2,juntos:2,escondidos:2,grelha:3,dobradica:3,corrente:3},jP=gP.flatMap(e=>gP.filter(t=>t>e).map(t=>[e,t])),MP=jP.flatMap(([e,t])=>gP.filter(e=>e>t).map(n=>[e,t,n])),NP=e=>e===2?jP:MP,PP=(e,t)=>xP[e].filter((e,n)=>!!(t&1<<n)),FP=(e,t,n)=>{let r=[];for(let i of t){let t=e[i]&n;t!==0&&r.push([i,t])}return r},IP=[...gP.map(e=>18+e),...gP,...gP.map(e=>9+e)],LP=(e,t)=>{for(let e of IP)for(let n=1;n<=9;n+=1){let r=t[e*10+n];if(r===0||r&r-1)continue;let i=xP[e][kP(r)];return{tecnica:`grupo`,casas:[i],numeros:1<<n,grupo:e,escreve:[i,n],corta:[]}}for(let t=0;t<81;t+=1){let n=e[t];if(!(n===0||n&n-1))return{tecnica:`casa`,casas:[t],numeros:n,grupo:null,escreve:[t,kP(n)],corta:[]}}return null},RP=[7,56,448],zP=[73,146,292],eF=(e,t)=>{for(let n=0;n<27;n+=1)for(let r=1;r<=9;r+=1){let i=t[n*10+r];if(!(DP(i)<2||DP(i)>3))for(let t of n<18?[RP]:[RP,zP]){if(!t.some(e=>(i&~e)===0))continue;let a=PP(n,i),[o]=a,s=FP(e,xP[n<18?18+bP(o):t===RP?vP(o):9+yP(o)],1<<r).filter(([e])=>!a.includes(e));if(s.length>0)return{tecnica:`alinhados`,casas:a,numeros:1<<r,grupo:n,corta:s}}}return null},tF=e=>t=>{for(let[n,r]of xP.entries())for(let i of NP(e)){let a=0,o=!0;for(let e of i){let n=t[r[e]];n===0&&(o=!1),a|=n}if(!o||DP(a)!==e)continue;let s=i.map(e=>r[e]),c=FP(t,r,a).filter(([e])=>!s.includes(e));if(c.length>0)return{tecnica:`juntos`,casas:s,numeros:a,grupo:n,corta:c}}return null},nF=e=>(t,n)=>{for(let r=0;r<27;r+=1)for(let i of NP(e)){let a=0,o=0,s=!0;for(let e of i){let t=n[r*10+e+1];t===0&&(s=!1),a|=t,o|=1<<e+1}if(!s||DP(a)!==e)continue;let c=PP(r,a),l=FP(t,c,wP&~o);if(l.length>0)return{tecnica:`escondidos`,casas:c,numeros:o,grupo:r,corta:l}}return null},rF=e=>(t,n)=>{for(let r=1;r<=9;r+=1)for(let[i,a]of[[0,9],[9,0]])for(let o of NP(e)){let s=0,c=!0;for(let e of o){let t=n[(i+e)*10+r];t===0&&(c=!1),s|=t}if(!c||DP(s)!==e)continue;let l=o.flatMap(e=>PP(i+e,n[(i+e)*10+r])),u=gP.filter(e=>!!(s&1<<e)).flatMap(e=>FP(t,xP[a+e],1<<r)).filter(([e])=>!l.includes(e));if(u.length>0)return{tecnica:`grelha`,casas:l,numeros:1<<r,grupo:null,corta:u}}return null},iF=[[1,LP],[2,eF],[2,tF(2)],[2,nF(2)],[2,tF(3)],[2,nF(3)],[3,rF(2)],[3,e=>{for(let t of _P){let n=e[t];if(DP(n)!==2)continue;let r=CP[t].filter(t=>{let r=e[t];return DP(r)===2&&DP(r&n)===1});for(let i of r)for(let a of r){let[r,o]=[e[i],e[a]],s=r&o&~n;if(a<=i||s===0||((r|o)&n)!==n)continue;let c=FP(e,CP[i],s).filter(([e])=>e!==t&&SP(e,a));if(c.length>0)return{tecnica:`dobradica`,casas:[t,i,a],numeros:s,grupo:null,corta:c}}}return null}],[3,(e,t)=>{for(let n=1;n<=9;n+=1){let r=1<<n,i=[];for(let e=0;e<27;e+=1){let r=t[e*10+n];DP(r)===2&&i.push(PP(e,r))}let a=new Map;for(let[t]of i){if(a.has(t))continue;let n=[t];a.set(t,!0);for(let e of n)for(let t of i){let r=t[0]===e?t[1]:t[1]===e?t[0]:null;r===null||a.has(r)||(a.set(r,!a.get(e)),n.push(r))}if(n.length<3)continue;let o=[!0,!1].map(e=>n.filter(t=>a.get(t)===e));for(let t of o)if(t.some(e=>t.some(t=>SP(e,t))))return{tecnica:`corrente`,casas:n,numeros:r,grupo:null,corta:FP(e,t,r)};let s=FP(e,_P,r).filter(([e])=>!n.includes(e)&&o.every(t=>t.some(t=>SP(t,e))));if(s.length>0)return{tecnica:`corrente`,casas:n,numeros:r,grupo:null,corta:s}}}return null}],[3,rF(3)]],aF=e=>_P.map(t=>e[t]===0?TP(e,t):0),oF=(e,t)=>{let n=function(e){let t=new Uint16Array(xP.length*10);for(let n=0;n<81;n+=1){let r=e[n];if(r===0)continue;let i=vP(n),a=yP(n),o=bP(n),s=i%3*3+a%3;for(let e=1;e<=9;e+=1)r&1<<e&&(t[i*10+e]=t[i*10+e]|1<<a,t[(9+a)*10+e]=t[(9+a)*10+e]|1<<i,t[(18+o)*10+e]=t[(18+o)*10+e]|1<<s)}return t}(e);for(let[r,i]of iF){if(r>t)return null;let a=i(e,n);if(a!==null)return a}return null};function sF(e,t,n){let r=[...e],i=aF(r);for(let e=oF(i,t);e!==null;e=oF(i,t)){if(e.escreve!==void 0){let[t,n]=e.escreve;r[t]=n,i[t]=0;for(let e of CP[t])i[e]=i[e]&~(1<<n)}for(let[t,n]of e.corta)i[t]=i[t]&~n;if(n(e))break}return r}function cF(e,t=3){let n=1;return sF(e,t,({tecnica:e})=>(AP[e]>n&&(n=AP[e]),!1)).includes(0)?null:n}var lF=[`do alto, à esquerda`,`do alto, no meio`,`do alto, à direita`,`da esquerda, no meio`,`do centro`,`da direita, no meio`,`de baixo, à esquerda`,`de baixo, no meio`,`de baixo, à direita`],uF=e=>e<9?`na linha ${e+1}`:e<18?`na coluna ${e-8}`:`no quadrado ${lF[e-18]}`,dF=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} e ${e.at(-1)}`;function fF({tecnica:e,casas:t,numeros:n,grupo:r}){let i=dF(OP(n)),a=r===null?``:uF(r),o=t.length===2?`duas`:`três`;switch(e){case`alinhados`:return`O ${i}, ${a}, só cabe em casas enfileiradas, e por isso sai do resto dessa fila.`;case`juntos`:return`${a.replace(/^n/,`N`)}, ${o} casas dividem entre si o ${i}, que saem das outras.`;case`escondidos`:return`${a.replace(/^n/,`N`)}, o ${i} só cabem nas mesmas ${o} casas, e mais nada cabe nelas.`;case`grelha`:{let e=new Set(t.map(vP)),n=new Set(t.map(yP));return`O ${i} só cabe nos cruzamentos das linhas ${dF([...e].sort().map(e=>e+1))} com as colunas ${dF([...n].sort().map(e=>e+1))}, e sai do resto delas.`}case`dobradica`:return`Três casas de dois números se amarram, e numa das pontas sempre fica o ${i}: ele sai de onde as duas pontas veem.`;case`corrente`:return`O ${i} se alterna por uma corrente de ${t.length} casas, e um dos lados dela não pode ser.`;default:return``}}var pF={dificil:`008000010050060004400002300020104057004005100900000000100230000000000206060000070.008051009060004000020308000080002160000000000000090030000000090405020000000046020.300654002020000000006000005100090000000502900009006730000000000560000048080007000.005600020690030000040001700080010007400007000001980400000700950030000100509008000.602000009070900052000000001000200870300090000006400500050001600000000000018050040.030201008590000600700500000900003000001060800000000902003700006000005010000000230.000000000800006000607120008000070000700830050004002090000004006403000500001000920.000106400008000001920005030080060004000500070500000000060970000000024005009000003.000009065007000000000506300009700002082000000600805070006000040400000008000301900.000640000800009750040000020000000003410200068000170000580000300300000615000007000.000000000015709000060040080040006000003000901200000070090003000027005006800090200.109000000004060000027000001071900020800007090000050040000341000008005073090000000.040900001001000000000800300090040800200000067008090020900103080050280000000000600.600000004900081300020000000050607009000000008000002403040500070003009000000000001.003800006010003050006094008500000100069450000000020700000940800020000009400000020.003000040009408001040000007050009080270000000006000200000050006000307800000004590.806900003500070000000010204000003000369000000400600008002700000000002580090000000.050000300700049000003000000900000080600208037000010004020105000030000140000000060.080000020400030700090000050030002070600801030000000010200064000000070005075008000.000000900540000000000000372001090200004210800005037000360100000000000090008604000.090000850000002000060500904006000000409060710007080009300010080010000000000040270.060009000908010052500000070700000000030000007000480010000900004050100000603004800.006307800037000004100500000070000100000059060900180020409000000000400003060010000.090000000008000072046500000015040000000900800000020040000070600500003080800000497.500300009000007000001940000040008020805020000000500010006090032000000091030780005.040000600080000040000130097000760300500400000004000005060090020009020003001000000.000000501000950406006080000000000004010060000008003020800700000023000040400500730.000094005000100030050030000000900080039007004000210063000000016002400000807000000.040086010000030007010090060300700508700000203050003000002000000000000000069402000.012060000000000002060050070000900401008020700290000005009001003300000090085004000.800700030000040900347008050600003090002010000000900045106000000000000000000536000.000900300300008020050000810000860070904700006000000000000000230500020000026001007.900000500010300040000002007040903820000060400008000910160000300090150002080700000.000002370000060000600000002010005080005800610000010000084000059051900003000080000.030080090000090016007000500500243000000000061000000000090006004000010200300405000.000004900039002080004070001000000602080900000006300070008000104500000000210060000.000030600020000000300004801090040005207800006000010000409000013070003000080007004.800900006054000008000704003000000500100000080000203070509010000000090002036000000.400000800002904000930020010060500030000009080500000100290000050000003006800002000.000000200005004906070009350000000001300200005000680000700000040090060000840930000.002184000000000040007000300800001060000702000000400970003600005400000710000003000.300074000702000000050100800000206030900000050000510060005001002070000083000680400.008060000200000000400800200002000060000350100000700054000090006010000970804000301.200004073000903005960000000000005030070060800000000096006180004000000000700002100.000500000043000021000006004002000400100350000080020700309000000000809200000030970.000030700100700609000420008002800093000970000008000000030000000006005000840000570.060200030050008070080000004001000900400065008000000000000040009706000300300020060.700400600200091008009002000000000500306000010010000000007900200900674001000200300.000045000001900008300076000700000465082600100000000000050000300029000017000018000.634000008002000000000001000200009500100040200040010006009605002360090000500000070`.split(`.`),mestre:`095100207130050000000000006000000803304002050700001000000600082850010000000000700.508004960900000100000000007605700000000002600003080045000300001001900580000050030.300010090079000104000500007000370002100006005800000040000038020090240000080001700.006089150000605000002000000000590030304200091000008007000802000108000040907000300.000900070560000020002000306000201000093800000004000005080000007100040600300780090.502600003043780000070000060007010000000960500006000304020079050000020800000000940.700000009005801030000000820010750008000000090506000000400900002107004050003000001.200007000000005004000800970009500600500000000000006140180000000004030002090420050.206310000050000000007000056090860205000500900003000000400609380030070090000002000.000005070008004690704090000000502016030670050000001000000000907400000520051000000.005004000010000000060800700006009403509010000000070209000500072903000608000000000.000607000050080100000030720003029060400010005000800000800000530690000004000050000.000090700010008406703400050000300001050000062000006000680000000501920000420000070.002000000070300009003590620000730860500100000000002070700000010008050000090008400.000010000000005009004209800300460000810000500200000083000500090005087200002904105.200370000000900160048000000007000000000060053900210080504027800800000000030000090.040300009000001062020060310400080000705000001031006000003904000000800600050020000.007034000900000068000002040002040081016700000009000000403009070000000500070800009.000700304904000000610000000000002600073600050400010800040090070765080000009020000.000100000050096030000004001006000000008030005073209000900020000007000098000007026.000500003003089007007600180204060009000002500580070000002041700000000000600000310.700004000000875040030060009090703010200910000001200000008000950600000030400000002.006007098000400003070050006090000000087036200000009087005020000000004000030100700.000020000040600050020005690001800000000002040408030000500084003000000009309100008.050800000000020007700015000490000065000002000025000080300000400008030570007609003.000008600000050000047900008100000237090000010082000000600790000003106080000003400.400000600001075000009600000010300000020090450600800090100008200000002000054000038.050000300300010068000600000002060100040070006030400090000008001070200009900030800.200010340603000000000400905080060010100090007000000004805000000060002800000050003.200900080030000004410000007002508000095600040000200500970000060000010400300000051.000040030700005001204000500090200000370050090800700002003000200500807000000600300.050007300920508010007000000600001000000073000000920080000000502015200003080000900.000030019078200340000006000602900000000000080900400070000000200043700001021600000.020000700690007405040500006005020000100034000000000061007005000000002007000600382.007000005200004300080000700042000090300007050700500210005700000020000000006080400.300061000720050000000000390018003000000020001000905402000000740050002000400030009.000000120800600007074000500050003600000000040200074001001500006003016090080030000.200039140000058000030000000000000907020000003400107000904005000180000026000000000.002000300700000090300000046000607009200004000004800003019200700000019500080006020.007000600000090058509000030006000000080609003020005100000000810000437006000006000.036700000700080043000000100020003000005100090000900400000020950084010000002050008.000000790006180500405000010050004000200000070000020080010400003009060000000500400.000100805000038000300002090010056008020000700500094000450000100007900080000005060.008074100000800000730002006002080000400006025500100030000000000000000840026001000.002000700080200049100300800003040000000860000070003018000005120006070000009608000.506000009000000480920103000030008040000009007000006300170300600000600000600000008.200000000000504010070100050000090000008000040300600280050002700000900500064070001.020480000000003758030010000001000027500700006000300000900000001400200060060000002.040003000000000902720600000800000030000500806900036500005000000000049300000010064.500270180000000000140800007000060004093000020000003670700500002000008060010000500`.split(`.`)};function mF(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}var hF={facil:1,medio:1,dificil:2,mestre:3},gF={facil:38,medio:28},_F=(e,t,n)=>TP(e,t)===1<<n||xP.some(r=>r.includes(t)&&r.every(r=>r===t||e[r]!==0||!(TP(e,r)&1<<n)));function vF(e,t,n,r=0){let i=[...e],a=i.filter(e=>e!==0).length;for(let e of t){if(a<=r)break;let t=i[e];t!==0&&(i[e]=0,_F(i,e,t)||cF(i,n)!==null?--a:i[e]=t)}return i}function yF(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function bF(e,t,n){if(e.dados[t]!==0)return null;if(e.valores[t]===n)return yF(e,[[t,0,0]]),null;let r=(CP[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});return yF(e,[[t,n,0],...r]),n===e.solucao[t]?`certo`:`errado`}function xF(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||yF(e,[[t,0,0]])}var SF=(e,t)=>new Set(xP.filter(n=>n.includes(t)&&n.every(t=>e.valores[t]===e.solucao[t])).flat());function CF(e){return e.valores.every((t,n)=>t===e.solucao[n])}var wF=[[`facil`,`Fácil`,`para começar`],[`medio`,`Médio`,`poucos números`],[`dificil`,`Difícil`,`é preciso cortar`],[`mestre`,`Mestre`,`só para valentes`]],TF=e=>wF.find(([t])=>t===e)?.[1]??e,EF=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`tresErros`,`Com três erros, a partida acaba`],[`conferir`,`Sem contar os erros, mostrar o número errado`]],DF=null,OF=!1,kF=!1,AF=null,jF=new Set,MF=null,NF=!1;function PF(){DF=null,NF=kF=OF=!1,FF()}function FF(){AF=null,jF=new Set,MF=null}var IF=e=>e.perdida||CF(e);function LF(e,t){pP(e),PF(),b(`sudoku/jogar`),t()}var RF=(e,t)=>LF(function(e,t){let n=function(e,t){if(e===`facil`||e===`medio`)return vF(function(e){let t=_P.map(()=>0),n=()=>{let r=function(e){let t=-1,n=0,r=10;for(let i of _P){if(e[i]!==0)continue;let a=TP(e,i),o=DP(a);if(o<r&&(t=i,n=a,r=o),o<2)break}return t<0?null:{casa:t,opcoes:OP(n)}}(t);if(r===null)return!0;for(let i of mF(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}(t),mF(_P,t),hF[e],gF[e]);let n=pF[e];return function(e,t){let n=[0,...mF(hP,t)],r=()=>mF([0,1,2],t).flatMap(e=>mF([0,1,2],t).map(t=>e*3+t)),i=r(),a=r(),o=t()<.5;return _P.map(t=>{let r=i[vP(t)],s=a[yP(t)];return n[e[o?s*9+r:r*9+s]]})}([...n[Math.floor(t()*n.length)]].map(Number),t)}(e,t);return{nivel:e,dados:n,solucao:(e=>sF(e,3,()=>!1))(n),valores:[...n],notas:_P.map(()=>0),historico:[],segundos:0,dicas:0,erros:0,perdida:!1}}(e,Math.random),t);function zF(e,t,n){IF(e)||(FF(),t(),CF(e)&&(I(),e.dicas===0&&(kF=tl(uP,e.nivel,e.segundos))),pP(e),n())}var eI=e=>e.tresErros||e.conferir;function tI(e,t){if(DF===null)return;if(OF){{let n=DF;e.dados[n]===0&&e.valores[n]===0&&yF(e,[[n,0,(e.notas[n]??0)^1<<t]])}return}let n=bF(e,DF,t);if(n===null)return;let r=mP();n===`errado`&&function(e,t){e.erros=(e.erros??0)+1,e.perdida=t&&e.erros>=3}(e,r.tresErros),eI(r)&&(AF={casa:DF,certo:n===`certo`},n===`certo`&&(jF=SF(e,DF)))}var nI={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9},rI=`jogos_tangram_partida`,iI=`jogos_tangram_feitas`,aI=`jogos_tangram_tempos`,oI=()=>O(rI),sI=e=>k(rI,e),cI=()=>O(iI)??[],lI=e=>k(iI,[...new Set([...cI(),e])]),uI=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],dI=.18,fI=6,pI=null,mI=!1,W=null;function hI(){pI=W=null,mI=!1}function gI(e,t){sI(ep(e)),hI(),b(`tangram/jogar`),t()}var _I=e=>Af.filter(t=>t.nivel===e),vI=(e,t=``)=>{let n=cI(),r=_I(e),i=r.find(e=>!n.includes(e.id)&&e.id!==t),a=r[(r.findIndex(e=>e.id===t)+1)%r.length];return(i??a??Af[0])?.id??``};function yI(e,t){lp(e)&&(e.dicas===0&&(mI=tl(aI,e.figura,e.segundos)),lI(e.figura),I()),sI(e),t()}var bI=e=>document.querySelector(`.tg__peca[data-peca="${e}"]`),xI=({x:e,y:t})=>`translate(${e}px,${t}px)`,SI={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]},CI={id:`tangram`,nome:`Tangram`,frase:`Sete peças, vinte e quatro figuras: gire, encaixe e monte.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?oI():null;return n===null?function(e){let t=oI(),n=cI();return R({jogo:`tangram`,classe:`tg`,nome:`Tangram`,regra:`Cubra a figura com as sete peças, sem pôr uma em cima da outra. Arraste para levar e toque para girar. No Fácil, as linhas mostram onde vai cada uma.`,continuar:t!==null&&t.segundos>0&&!lp(t)?{href:`#/tangram/jogar`,texto:`Continuar: ${Pf(t.figura).nome}`}:null,titulo:`A próxima figura`,escolhas:uI.map(([t,r])=>{let i=_I(t);return{id:t,nome:r,detalhe:`${i.filter(e=>n.includes(e.id)).length} de ${i.length}`,escolher:()=>gI(vI(t),e)}}),extra:function(e){let t=cI(),n=j(aI);return C`<h2 class="jg__largura">Ou escolha a figura</h2>
    <div class="tg__galeria jg__largura">
      ${Af.map(({id:r,nome:i})=>{let a=t.includes(r),o=n[r];return C`<button
          type="button"
          class="tg__quadro"
          data-figura=${r}
          ?data-feita=${a}
          aria-label=${`${i}${a?`, já montada`:``}${o===void 0?``:`, em ${A(o)}`}`}
          @click=${()=>gI(r,e)}
        >
          <svg viewBox=${function(e){let t=zf(e).flat(),[n,r]=[t.map(([e])=>e),t.map(([,e])=>e)],[i,a]=[Math.min(...n),Math.min(...r)],[o,s]=[Math.max(...n)-i,Math.max(...r)-a],c=Math.max(o,s,4.4)+.5;return`${i-(c-o)/2} ${a-(c-s)/2} ${c} ${c}`}(r)} aria-hidden="true">${a?Cp(r):Sp(r,`#0b6d69`,!1,.14)}</svg>
          <small>${o===void 0?T:A(o)}</small>
        </button>`})}
    </div>`}(e)})}(t):function(e,t){let{nome:n,nivel:r}=Pf(e.figura),i=cp(e),a=i.every(Boolean),o=[...Df.keys()].sort((e,t)=>Number(e===fI)-Number(t===fI));return C`<main class="jg tg" data-jogo="tangram">
    ${L(`#/tangram`,`Menu`,n,A(e.segundos))}
    <svg
      class="tg__mesa jg__toque"
      viewBox="0 0 ${9} ${jf}"
      role="group"
      aria-label=${`${n}: ${i.filter(Boolean).length} de 7 peças no lugar`}
      ?data-pronta=${a}
      @pointerdown=${n=>{a||function(e,t,n){if(W!==null||e.button!==0)return;let r=e.target.closest(`[data-peca]`);if(r===null)return;let i=e.currentTarget;i.setPointerCapture(e.pointerId),fI=Number(r.dataset.peca),pI=null,W={peca:fI,x:e.clientX,y:e.clientY,unidade:i.getBoundingClientRect().width/9,dx:0,dy:0,andou:!1},sI(t),n()}(n,e,t)}}
      @pointermove=${t=>function(e,t){if(W===null||(W.dx=(e.clientX-W.x)/W.unidade,W.dy=(e.clientY-W.y)/W.unidade,!W.andou&&Math.hypot(W.dx,W.dy)<dI))return;W.andou=!0;let n=t.postas[W.peca],r=bI(W.peca);r!==null&&(r.style.transform=xI({...n,x:n.x+W.dx,y:n.y+W.dy}))}(t,e)}
      @pointerup=${()=>function(e,t){if(W===null)return;let{peca:n,dx:r,dy:i,andou:a}=W;W=null;let{x:o,y:s}=e.postas[n];a?mp(e,n,o+r,s+i):gp(e,n),yI(e,t);let c=bI(n);c!==null&&(c.style.transform=xI(e.postas[n]))}(e,t)}
      @pointercancel=${()=>function(e){let t=W===null?null:bI(W.peca);t!==null&&W!==null&&(t.style.transform=xI(e.postas[W.peca])),W=null}(e)}
    >
      <rect x="0.1" y="0.1" width=${8.8} height="6.9" rx="0.5" fill="#fff"></rect>
      ${Sp(e.figura,`#12615e`,r===`facil`)}
      ${N2(o,e=>e,t=>{let n=e.postas[t];return w`<g class="tg__peca" data-peca=${t} style=${`transform:${xI(n)}`} tabindex="0" role="button"
              ?data-certa=${i[t]} ?data-dica=${pI===t}
              aria-label=${`${Df[t]?.nome}${i[t]?`, na figura`:``}: as setas levam, o Enter gira`}>
            ${xp(t,n)}</g>`})}
    </svg>
    ${a?function(e,t){let{nome:n,nivel:r}=Pf(e.figura),i=A(e.segundos);return B(`Montou!`,`${n}, em ${i}${mI?`, o seu melhor tempo`:``}${e.dicas>0?`, com dica`:``}.`,`Outra figura`,()=>gI(vI(r,e.figura),t),{jogo:`tangram`,texto:`Montei ${n.toLowerCase()} no Tangram em ${i}.`})}(e,t):C`<div class="jg__acoes jg__largura">
            ${z(`virar`,`Virar`,()=>{fI=6,_p(e),yI(e,t)})}
            ${z(`recomecar`,`Recomeçar`,()=>{e.postas=ep(e.figura).postas,yI(e,t)})}
            ${z(`dica`,`Dica`,()=>{pI=function(e){let t=zf(e.figura),n=e=>t.flatMap((n,r)=>n.length===t[e]?.length&&Df[e]?.nome===Df[r]?.nome?[r]:[]),r=e.postas.map((e,r)=>n(r).find(n=>function(e,t){return e.length===t.length&&e.every(([e,n])=>t.some(([t,r])=>Math.hypot(e-t,n-r)<.05))}(Of(r,e),t[n]))),i=r.indexOf(void 0);if(i<0)return null;let a=n(i).find(e=>!r.includes(e)),o=Rf(e.figura)[a];return e.postas[i]={...o},e.postas.forEach((t,n)=>{n!==i&&r[n]===void 0&&sp(i,o,n,t)&&(e.postas[n]={...Nf[n]})}),e.dicas+=1,i}(e),fI=pI??fI,yI(e,t)})}
          </div>`}
  </main>`}(n,t)},esquecer:hI,bater:()=>{let e=oI();return e===null||W!==null||lp(e)?!1:(e.segundos+=1,sI(e),!0)},tecla:function(e,t){let n=oI(),r=document.activeElement?.closest(`.tg__peca`);if(n===null||r==null||lp(n))return!1;let i=Number(r.dataset.peca),a=SI[e],{x:o,y:s}=n.postas[i];if(a!==void 0)mp(n,i,o+a[0],s+a[1],.3);else if(e===`Enter`||e===` `)gp(n,i);else if(e.toLowerCase()===`v`)_p(n);else return!1;return yI(n,t),!0}},wI=`jogos_telhado_recordes`,TI=1500,EI=320,DI=380,OI=`normal`,kI=null,AI=null;function jI(){AI?.parar(),kI=AI=null}var MI={susto:`Ai!`,queda:`Lá vem o balão!`,vida:`Uma vida de volta!`,pombo:`Que pulo!`};function NI(e){jI(),kI={partida:function(e,t){let n={ritmo:e,x:0,y:92,vy:0,chao:!0,noAr:0,segura:null,pedido:0,cambalhota:!0,gira:null,vidas:7,peixes:0,dourados:0,balao:!1,susto:0,telhados:[{numero:0,x:-110,fim:110*1.1,y:92,coisas:[]}],noCeu:[],feitos:0,sobra:0};return pm(n,t),n}(OI,Math.random),parada:!0,comecou:!1,recorde:!1,recado:null,brilhos:[]},AI=Rv(t=>function(e,t){let n=kI;if(n===null||n.parada||cm(n.partida))return;let r=n.partida;n.recado!==null&&(n.recado.falta-=e)<=0&&(n.recado=null);for(let t of n.brilhos)t.idade+=e;n.brilhos=n.brilhos.filter(e=>e.idade<EI);for(let t of Sm(r,e,Math.random)){let e=MI[t];e!==void 0&&(n.recado={texto:e,falta:TI}),(t===`peixe`||t===`dourado`)&&n.brilhos.push({x:r.x+5,y:r.y-6,dourado:t===`dourado`,idade:0})}cm(r)&&(n.recado=null,n.recorde=nl(wI,r.ritmo,um(r)),n.recorde&&I()),t()}(t,e),()=>{kI!==null&&(kI.parada=!0,mm(kI.partida)),e()}),e()}function PI(e){kI===null||cm(kI.partida)||(kI.parada?(kI.parada=!1,kI.comecou=!0,e()):function(e){cm(e)||e.segura!==null||(e.segura=0,e.pedido=Lp)}(kI.partida))}var FI=()=>{kI!==null&&mm(kI.partida)},II=e=>w`<g role="img" aria-label=${N(e,`vida`,`vidas`)}>${Array.from({length:7},(t,n)=>w`<path class="gt__vida" ?data-foi=${n>=e} d=${_h}
      transform=${`translate(${7+n*7.6} 8) scale(1.05)`}></path>`)}</g>`,LI=new Set([` `,`ArrowUp`,`w`,`W`]),RI={id:`telhado`,nome:`Gato no Telhado`,frase:`Um toque pula: corra pelos telhados e pesque os peixes.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){kI===null&&NI(e);let t=kI,n=t.partida,r=cm(n)?null:t.parada?t.comecou?`Pausado: toque para correr`:`Toque para correr`:t.recado?.texto??null;return C`<main class="jg gt" data-jogo="telhado">
    ${L(`#/telhado`,`Menu`,`${bi(um(n))} pontos`,`${bi(lm(n))} m`)}
    <div
      class="gt__area jg__toque"
      @pointerdown=${t=>{t.button===0&&(t.currentTarget.setPointerCapture(t.pointerId),PI(e))}}
      @pointerup=${FI}
      @pointercancel=${FI}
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
          ${function(e,t){let n=e.x-26,r=e.telhados.filter(e=>e.x<n+110+4&&e.fim>n-4);return w`${Ty([],()=>km)} ${function(e){let t=Math.floor(e/Dm),n=Math.max(0,(e/Dm-t-.65)/Om);return w`${Am[t%Em.length]}
    ${n>0?w`<g opacity=${n.toFixed(2)}>${Am[(t+1)%Em.length]}</g>`:``}`}(e.x)}
    ${Im.map(({anda:t,volta:n,desenho:r})=>w`<g transform=${`translate(${(-(e.x*t%n)).toFixed(2)} 0)`}>${r}</g>`)}
    <g transform=${`translate(${(-n).toFixed(2)} 0)`}>
      ${N2(r,e=>e.numero,t=>w`<g transform=${`translate(${t.x.toFixed(2)} 0)`}>${Ty([t],()=>nh(t))}</g>
          ${t.coisas.filter(e=>e.tipo===`pombo`).map(n=>function(e,t,n){let r=e.usada?Math.max(0,n-e.x):0,i=e.usada&&Math.floor(r/5)%2==0;return w`<g transform=${`translate(${e.x+r*1.3} ${t-r*1.1})`}>${e.usada?w`<g transform=${i?`scale(1 0.8)`:``}>${ih}</g>`:rh}</g>`}(n,t.y,e.x))}`)}
      ${N2(e.noCeu.filter(e=>e.x<n+110+6&&e.x>n-6),e=>e.numero,e=>w`<g transform=${`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`}>${e.dourado?sh:oh}</g>`)}
      ${t.map(e=>{let t=e.idade/EI;return w`<path d=${vh} fill=${e.dourado?`#ffd83d`:`#fff`} opacity=${(1-t).toFixed(2)}
          transform=${`translate(${e.x+t*6} ${e.y-t*9}) scale(${.7+t*(e.dourado?1.8:1)})`}></path>`})}
    </g>
    ${function(e){let t=e.gira===null||A1()?0:Math.min(1,e.gira/DI)*360,n=e.chao||e.balao?0:Math.max(-18,Math.min(18,e.vy/7));return w`<g class="gt__gato" opacity=${e.susto>0&&!e.balao&&!cm(e)&&Math.floor(e.susto/110)%2==1?.35:1} transform=${`translate(26 ${e.y.toFixed(2)})`}>
    ${e.balao?gh:T}
    <g transform=${`rotate(${(t+n).toFixed(1)} 0 -6)`}>${hh(e.x/3.2,!e.chao)}</g>
  </g>`}(e)} ${II(e.vidas)}`}(n,t.brilhos)}
        </svg>
        <p class="gt__recado" role="status" ?data-vazio=${r===null}>${r??T}</p>
      </div>
      ${cm(n)?T:C`<span @pointerdown=${e=>e.stopPropagation()}>
              ${z(`pausar`,t.parada?`Correr`:`Pausar`,()=>{t.parada=!t.parada,t.comecou=!0,e()},{icone:t.parada?`continuar`:`pausar`})}
            </span>`}
    </div>
    ${cm(n)?B(t.recorde?`Recorde!`:`Foram-se as sete vidas`,`${bi(lm(n))} metros e ${N(n.peixes,`peixe`,`peixes`)}: ${bi(um(n))} pontos no ritmo ${wp[n.ritmo][0]}.`,`De novo`,()=>NI(e),{jogo:`telhado`,texto:`O meu gato correu ${bi(lm(n))} metros no Gato no Telhado e fez ${bi(um(n))} pontos.`}):T}
  </main>`}(t):function(e){let t=j(wI);return R({jogo:`telhado`,classe:`gt`,nome:`Gato no Telhado`,regra:`O gato corre sozinho, e o toque pula. Segure para ir mais alto, e toque de novo no ar para dar a cambalhota. Pesque os peixes: a cada 50, uma das sete vidas volta.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(wp).map(n=>{let r=t[n];return{id:n,nome:wp[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${bi(r)}`,escolher:()=>function(e,t){jI(),OI=e,b(`telhado/jogar`),t()}(n,e)}})})}(t),esquecer:jI,tecla:(e,t)=>kI===null||cm(kI.partida)||!LI.has(e)?!1:(PI(t),!0),teclaSolta:e=>{LI.has(e)&&FI()}},zI=`jogos_tintas_partida`,eL=`jogos_tintas_jogadas`,tL=()=>O(zI),nL=e=>k(zI,e),rL={facil:{cores:4,colunas:3},medio:{cores:7,colunas:5},dificil:{cores:10,colunas:6}},iL=2,aL=e=>e.map(e=>[...e]);function oL(e){let t=e.at(-1),n=0;for(;n<e.length&&e[e.length-1-n]===t;)n+=1;return n}var sL=e=>e.length===4&&oL(e)===4,cL=e=>e.every(e=>e.length===0||sL(e));function lL(e,[t,n]){let r=e[t],i=e[n];return t===n||r===void 0||i===void 0||r.length===0||i.length>0&&i.at(-1)!==r.at(-1)?0:Math.min(oL(r),4-i.length)}function uL(e,t){let n=lL(e,t);return n!==0&&(e[t[1]]?.push(...e[t[0]]?.splice(-n)??[]),!0)}function dL(e){let t=e.findIndex(e=>e.length===0),n=[];return e.forEach((r,i)=>{if(r.length===0||sL(r))return;let a=oL(r);e.forEach((o,s)=>{let c=[i,s],l=lL(e,c);if(l===0||o.length===0&&(s!==t||a===r.length))return;let u=l===a,d=u&&a===r.length;n.push({jogada:c,peso:(d?8:0)+(u?4:0)+(o.length>0?2:0)+o.length/10})})}),n.sort((e,t)=>t.peso-e.peso).map(e=>e.jogada)}function fL(e,t){let n=new Set,r=[],i=e=>{if(cL(e))return!0;let a=e.map(e=>e.join(`,`)).sort().join(`|`);if(n.has(a)||n.size>=t)return!1;n.add(a);for(let t of dL(e)){let n=aL(e);if(uL(n,t),r.push(t),i(n))return!0;r.pop()}return!1};return i(aL(e))?r:null}var pL=3e3,mL=2e4;function hL(e){e.feitas.pop(),e.frascos=aL(e.inicio);for(let t of e.feitas)uL(e.frascos,t)}function gL(e){e.frascos=aL(e.inicio),e.feitas=[]}var _L=e=>JSON.stringify(e),vL={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},yL=[{nome:`vermelho`,cor:`#d93a35`,forma:w`<circle r="30"></circle>`},{nome:`azul`,cor:`#2f6fd0`,forma:w`<path d="M-28 -28 H28 V28 H-28 Z"></path>`},{nome:`amarelo`,cor:`#f5c722`,forma:w`<path d="M0 -34 L34 26 H-34 Z"></path>`},{nome:`verde`,cor:`#2c9a4b`,forma:w`<path d="M0 -38 L38 0 L0 38 L-38 0 Z"></path>`},{nome:`roxo`,cor:`#7d44b5`,forma:w`<path d="M-11 -34 H11 V-11 H34 V11 H11 V34 H-11 V11 H-34 V-11 H-11 Z"></path>`},{nome:`laranja`,cor:`#f2812b`,forma:w`<path d="M0 -38 L11 -12 L38 -11 L17 7 L24 34 L0 18 L-24 34 L-17 7 L-38 -11 L-11 -12 Z"></path>`},{nome:`rosa`,cor:`#f08fb8`,forma:w`<path d="M-34 -10 H34 V10 H-34 Z"></path>`},{nome:`ciano`,cor:`#43c3d6`,forma:w`<path fill-rule="evenodd" d="M0 -34 A34 34 0 1 1 0 34 A34 34 0 1 1 0 -34 Z
      M0 -15 A15 15 0 1 0 0 15 A15 15 0 1 0 0 -15 Z"></path>`},{nome:`marrom`,cor:`#85532b`,forma:w`<path d="M-34 -26 H34 L0 34 Z"></path>`},{nome:`cinza`,cor:`#8c96a3`,forma:w`<path d="M-34 -22 L-22 -34 L34 22 L22 34 Z M22 -34 L34 -22 L-22 34 L-34 22 Z"></path>`}],bL=null,xL=null,SL=null,CL=``,wL=!1;function TL(){SL=xL=bL=null,CL=``,wL=!1}function EL(e,t){nL(function(e,t){let{cores:n}=rL[e],r=Array.from({length:n*4},(e,t)=>t%n);for(;;){let i=rl(r,t),a=Array.from({length:n+iL},(e,t)=>i.slice(t*4,(t+1)*4));if(!(a.some(sL)||fL(a,pL)===null))return{nivel:e,inicio:a,frascos:aL(a),feitas:[],dicas:0}}}(e,Math.random)),TL(),b(`tintas/jogar`),t()}function DL(e,t,n){t(e),xL=bL=null,CL=``,nL(e),n()}var OL=e=>e.length===0?`vazio`:`de cima para baixo, ${[...e].reverse().map(e=>yL[e]?.nome??``).join(`, `)}`,kL=e=>C`<i class="tt__camada" style=${`--cor:${yL[e]?.cor}`}
    ><svg viewBox="-50 -50 100 100" aria-hidden="true">${yL[e]?.forma}</svg></i
  >`,AL={id:`tintas`,nome:`Tintas`,frase:`Despeje de um frasco no outro até cada cor ficar no seu.`,grupo:`Raciocínio`,tela:(e,t)=>{let n=e===`jogar`?tL():null;return n===null?function(e){let t=tL(),n=j(eL);return R({jogo:`tintas`,classe:`tt`,nome:`Tintas`,regra:`Separe as cores, uma em cada frasco. Toque no frasco que despeja e depois no que recebe: ele precisa estar vazio ou ter a mesma cor em cima. Toda mesa tem solução.`,continuar:t!==null&&!cL(t.frascos)&&t.feitas.length>0?{href:`#/tintas/jogar`,texto:`Continuar: ${vL[t.nivel]}`}:null,escolhas:Object.keys(rL).map(t=>{let r=n[t];return{id:t,nome:vL[t],detalhe:r===void 0?`${rL[t].cores} cores`:`em ${N(r,`despejo`,`despejos`)}`,escolher:()=>EL(t,e)}})})}(t):function(e,t){let{colunas:n}=rL[e.nivel],r=Math.ceil(e.frascos.length/n),i=cL(e.frascos);return C`<main class="jg tt" data-jogo="tintas">
    ${L(`#/tintas`,`Menu`,N(e.feitas.length,`despejo`,`despejos`),vL[e.nivel])}
    <div class="tt__bancada" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.frascos.map((n,r)=>C`<button
            type="button"
            class="tt__frasco"
            aria-label=${`Frasco ${r+1}: ${OL(n)}`}
            aria-pressed=${bL===r}
            data-i=${r}
            data-camadas=${n.length}
            ?data-pronto=${sL(n)}
            ?data-recebe=${bL!==null&&lL(e.frascos,[bL,r])>0}
            ?data-dica=${xL?.[1]===r}
            @click=${()=>function(e,t,n){if(cL(e.frascos))return;let r=e.frascos[t]??[];if(CL=``,bL===t)bL=null;else if(bL!==null&&lL(e.frascos,[bL,t])>0){let r=[bL,t];DL(e,e=>function(e,t){return uL(e.frascos,t)?(e.feitas.push(t),!0):!1}(e,r),n),cL(e.frascos)?(e.dicas===0&&(wL=tl(eL,e.nivel,e.feitas.length)),I()):sL(e.frascos[t]??[])&&requestAnimationFrame(()=>M1(document.querySelector(`.tt__frasco[data-i="${t}"]`)));return}else r.length>0&&!sL(r)?bL=t:(bL=null,CL=r.length===0?`Primeiro, o frasco que despeja.`:`Este já está pronto.`);n()}(e,r,t)}
          >
            ${n.map(kL)}
          </button>`)}
    </div>
    ${i?B(`Tudo separado!`,`Em ${N(e.feitas.length,`despejo`,`despejos`)}${wL?`, o seu recorde`:``}.`,`Jogar outro`,()=>EL(e.nivel,t),{jogo:`tintas`,texto:`Separei as cores das Tintas no ${vL[e.nivel]} com ${N(e.feitas.length,`despejo`,`despejos`)}.`}):C`<p class="jg__aviso jg__largura" role="status">${CL}</p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,()=>DL(e,hL,t),{desligado:e.feitas.length===0})}
              ${z(`dica`,`Dica`,()=>function(e,t){let n=_L(e.frascos);SL?.has(n)||(SL=function(e){let t=fL(e.frascos,mL);if(t===null)return null;let n=new Map,r=aL(e.frascos);for(let e of t)n.set(_L(r),e),uL(r,e);return n}(e)),xL=SL?.get(n)??null,bL=xL?.[0]??null,CL=xL===null?`Não achei saída a partir daqui. Desfaça alguns despejos e peça de novo.`:`Do frasco ${xL[0]+1} para o ${xL[1]+1}.`,e.dicas+=1,nL(e),t()}(e,t))}
              ${z(`recomecar`,`Recomeçar`,()=>DL(e,gL,t),{desligado:e.feitas.length===0})}
            </div>`}
  </main>`}(n,t)},esquecer:TL},jL=`jogos_toupeiras_recordes`,ML=6e4,NL=3e3,PL=()=>({resta:ML,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),FL=e=>Math.min(5,1+Math.floor(e.seguidas/5)),IL=e=>1-e.resta/ML,LL={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},RL=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],zL=null,eR=null;function tR(){eR?.parar(),zL=eR=null}function nR(e){eR?.parar(),zL={rodada:PL(),parada:!1,recorde:!1},eR=Rv(t=>{let n=zL;n===null||n.parada||n.rodada.resta<=0||(function(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*IL(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[M(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*IL(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}(n.rodada,t,Math.random),rR(),e())},()=>{zL!==null&&(zL.parada=!0),e()}),e()}function rR(){zL===null||zL.rodada.resta>0||nl(`jogos_toupeiras_recordes`,`minuto`,zL.rodada.pontos)&&(zL.recorde=!0,I())}function iR(e,t){zL===null||zL.parada||(function(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-NL),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*FL(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}(zL.rodada,e),rR(),t())}var aR={id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,tela:(e,t)=>e===`jogar`?function(e){zL===null&&nR(e);let t=zL,n=t.rodada;return C`<main class="jg tp" data-jogo="toupeiras">
    ${L(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${FL(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return C`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${RL[r]}: ${i?LL[i.tipo]:`vazia`}`}
          @pointerdown=${()=>iR(r,e)}
          @click=${t=>{t.detail===0&&iR(r,e)}}
        >
          ${i?(e=>C`<svg viewBox="-32 -32 64 64" aria-hidden="true">${Ch[e]}</svg>`)(i.tipo):T}
        </button>`})}
    </div>
    ${n.resta<=0?B(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>nR(e),{jogo:`toupeiras`,texto:`Fiz ${n.pontos} pontos nas Toupeiras em um minuto.`}):C`<div class="jg__acoes jg__largura">
            ${z(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()},{icone:t.parada?`continuar`:`pausar`})}
          </div>`}
  </main>`}(t):function(e){let t=j(jL).minuto;return R({jogo:`toupeiras`,classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{tR(),b(`toupeiras/jogar`),e()}}]})}(t),esquecer:tR,tecla:(e,t)=>{let n=RL.indexOf(e);return n<0?!1:(iR(n,t),!0)}},oR=12e4,sR={facil:{fundo:1,erro:90},medio:{fundo:2,erro:30},dificil:{fundo:20,erro:0}},cR=.25,lR=8,uR=12,dR=29800,fR=[0,100,320,330,500,950,0],pR=1400,mR=e=>3.5-Math.abs(e-3.5),hR=Array.from({length:7},(e,t)=>Int16Array.from({length:64},(e,n)=>{let r=n>>3,i=n&7,a=mR(r)+mR(i),o=6-r;switch(t){case 1:return o*o*1.5+(mR(i)-1)*o*2.5-(mR(i)<1?4:0);case 2:return a*9-30-(r===7?8:0);case 3:return a*4-10-(r===7?10:0);case 4:return(r===1?20:0)+mR(i)*2;case 5:return a*1.5-(r<6&&r>2?4:0);default:return 0}})),gR=Int16Array.from({length:64},(e,t)=>{let n=t>>3,r=t&7;return(n-7)*18+(n===7&&(r>5||r<3&&r>0)?28:0)}),_R=Int16Array.from({length:64},(e,t)=>(mR(t>>3)+mR(t&7))*9-25);function vR(e){let{casas:t,reis:n}=e,r=0,i=0,a=0,o=0,s=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],c=[8,8,8,8,8,8,8,8,8,8];for(let e=0;e<64;e+=1){let n=t[e];if(n===0)continue;let l=n>0,u=l?n:-n;if(u===6)continue;let d=fR[u]+hR[u][l?e:e^56];if(r+=l?d:-d,u===1){let t=(e&7)+1,n=e>>3;l?s[t]=Math.max(s[t],n):c[t]=Math.min(c[t],n)}else l?i+=fR[u]:a+=fR[u];u===3&&(o+=l?1:10)}o%10>1&&(r+=30),o>=20&&(r-=30);for(let e=8;e<56;e+=1){let n=t[e],i=(e&7)+1,a=e>>3;n===1?(s[i]>a&&(r-=12),Math.min(c[i-1],c[i],c[i+1])>=a&&(r+=8+(6-a)**2*4)):n===-1?(c[i]<a&&(r+=12),Math.max(s[i-1],s[i],s[i+1])<=a&&(r-=8+(a-1)**2*4)):n===4&&s[i]===-1?r+=c[i]===8?20:10:n===-4&&c[i]===8&&(r-=s[i]===-1?20:10)}if(r+=(a<pR?_R:gR)[n[0]],r-=(i<pR?_R:gR)[n[1]^56],i<pR&&a<pR&&Math.abs(r)>250){let e=Math.max(Math.abs((n[0]>>3)-(n[1]>>3)),Math.abs((n[0]&7)-(n[1]&7)));r+=Math.sign(r)*(7-e)*6}return r*e.vez}var yR=65536,bR=1,xR=2,SR=3,CR=e=>e.casas.some(t=>t*e.vez>1&&t*e.vez<6);function wR(e,t,n){let{podem:r,chaves:i,tabuleiro:a}=e;if(r.length<2)return r[0]??null;let o=M(r.length,n),s=[...r.slice(o),...r.slice(0,o)];if(t===`facil`&&n()<cR)return s[0]??null;let{fundo:c,erro:l}=sR[t],u=l>0?l:i.length<=lR?uR:0,d=new Map(s.map(e=>[e,M(u+1,n)]));return function(e,t,n,r,i){let a=e.tabuleiro,o=0,s=[...e.chaves],c=new Float64Array(yR).fill(-1),l=new Int16Array(yR),u=new Int8Array(yR),d=new Int8Array(yR),f=new Int32Array(yR),p=new Int32Array(128),m=new Int32Array(4096),h=(e,t,n)=>{if(e===t)return 1e9;let r=Math.abs(a.casas[Eh(e)]);return r!==0||Dh(e)!==0?1e8+(r+Dh(e))*100-Math.abs(a.casas[Th(e)]):e===p[n*2]?1e7+1:e===p[n*2+1]?1e7:m[e&4095]},g=(e,t,n)=>{let r=n;for(let i=n+1;i<e.length;i+=1)t[i]>t[r]&&(r=i);let i=e[r];return e[r]=e[n],t[r]=t[n],i},ee=e=>{let t=Math.max(0,s.length-a.parados);for(let n=s.length-2;n>=t;n-=2)if(s[n]===e)return!0;return!1},_=(e,t)=>{o+=1;let n=vR(a);if(n>=t||o>r)return n;let i=Math.max(e,n),s=vg(a,!0),c=s.map(e=>h(e,-1,0));for(let e=0;e<s.length;e+=1){let r=g(s,c,e);if(n+(fR[Math.abs(a.casas[Eh(r)])]+(Dh(r)?850:100))+150<i)continue;let o=fg(a,r);if(_g(a,-a.vez)){pg(a,r,o);continue}let l=-_(-t,-i);if(pg(a,r,o),l>=t)return l;l>i&&(i=l)}return i},v=(e,t,n,i,te)=>{let ne=ng(a);if(a.parados>=100||ee(ne))return 0;let y=_g(a),re=y?e+1:e;if(re<=0||i>=63)return _(t,n);if((o+=1)>r)return 0;let ie=a.h2&65535,ae=c[ie]===ne?f[ie]:-1;if(ae!==-1&&u[ie]>=re){let e=l[ie],r=e>dR?e-i:e<-29800?e+i:e,a=d[ie];if(a===bR||a===xR&&r>=n||a===SR&&r<=t)return r}if(te&&!y&&re>=3&&n<dR&&CR(a)&&vR(a)>=n){let e=ug(a);s.push(ng(a));let t=-v(re-3,-n,-n+1,i+1,!1);if(s.pop(),dg(a,e),o>r)return 0;if(t>=n)return n}let b=vg(a),oe=b.map(e=>h(e,ae,i)),se=-1/0,ce=0,le=t,ue=0;for(let e=0;e<b.length;e+=1){let t=g(b,oe,e),c=a.casas[Eh(t)]===0&&Dh(t)===0,l=fg(a,t),u;if(_g(a,-a.vez))pg(a,t,l);else{if(ue+=1,s.push(ng(a)),ue===1)u=-v(re-1,-n,-le,i+1,!0);else{let e=c&&!y&&re>=3&&ue>4?1:0;(u=-v(re-1-e,-le-1,-le,i+1,!0))>le&&(e>0||u<n)&&(u=-v(re-1,-n,-le,i+1,!0))}if(s.pop(),pg(a,t,l),o>r)return 0;if(u>se&&(se=u,ce=t),u>le&&(le=u),le>=n){c&&(p[i*2]!==t&&(p[i*2+1]=p[i*2],p[i*2]=t),m[t&4095]=m[t&4095]+re*re);break}}}return ue===0?y?-3e4+i:0:(c[ie]=ne,l[ie]=se>dR?se+i:se<-29800?se-i:se,u[ie]=re,d[ie]=se>=n?xR:se<=t?SR:bR,f[ie]=ce,se)},te=[...t];for(let e=1;e<=n;e+=1){let t=-3e4,n=null;for(let c of te){let l=i.get(c)??0,u=fg(a,c);s.push(ng(a));let d=-v(e-1,-3e4,-(t-l),1,!0)+l;if(s.pop(),pg(a,c,u),o>r)break;d>t&&(t=d,n=c)}if(n!==null&&(te=[n,...te.filter(e=>e!==n)]),o>r||Math.abs(t)>dR)break}return te[0]??null}(e,a.vez===1?s:[...s].reverse(),c,t===`dificil`?oR:1/0,d)}var TR=`jogos_xadrez_partida`,ER=`jogos_xadrez_pretas`,DR=`jogos_xadrez_vitorias`,OR=()=>O(TR),kR=e=>k(TR,e),AR=()=>O(ER)?-1:1,jR={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`,dupla:`Duas pessoas`},MR=[[``,!1],[`peão`,!1],[`cavalo`,!1],[`bispo`,!1],[`torre`,!0],[`dama`,!0],[`rei`,!1]],NR={afogado:`O rei não está em xeque, mas não há lance que se possa fazer.`,repetida:`A mesma posição apareceu três vezes.`,parada:`Foram cinquenta lances de cada lado sem tomada e sem peão.`,"sem-forca":`Não sobrou peça que baste para o xeque-mate.`},PR=600,FR=null,IR=null,LR=null,RR;function zR(){LR=IR=FR=null}function ez(){zR(),clearTimeout(RR),RR=void 0}function tz(e,t,n){kR(bg(e,t)),ez(),b(`xadrez/jogar`),n()}var nz=e=>`${`abcdefgh`[e&7]??``}${8-(e>>3)}`,rz=e=>{let[t,n]=MR[Math.abs(e)]??[``,!1];return`${t} ${e>0?`branc`:`pret`}${n?`a`:`o`}`},iz=e=>e===`brancas`?1:e===`pretas`?-1:0;function az(e,t,n){let r=document.querySelector(`.xz__casa[data-casa="${nz(Eh(t))}"] .xz__peca`);if(zR(),!(xg(e).podem.includes(t)&&(e.lances.push(t),1)))return;N1(r);let i=iz(xg(e).estado);if(i===e.lado&&e.modo!==`dupla`){let t=j(DR);k(DR,{...t,[e.modo]:(t[e.modo]??0)+1})}i!==0&&(i===e.lado||e.modo===`dupla`)&&I(),kR(e),n()}var oz=e=>C`<svg viewBox="0 0 100 100" aria-hidden="true">${Ag(e)}</svg>`;function sz(e,t){let n=e.tomadas.filter(e=>e*t>0).sort((e,n)=>(n-e)*t);return C`<div
    class="xz__perdidas"
    role="img"
    aria-label=${n.length===0?`As ${t===1?`brancas`:`pretas`} ainda têm todas as peças`:`Saíram: ${n.map(rz).join(`, `)}`}
  >
    ${n.map(oz)}
  </div>`}var cz=[{id:`sudoku`,nome:`Sudoku`,frase:`Do Fácil ao Mestre, sempre pela lógica, com a dica que explica.`,grupo:`Raciocínio`,tela:function(e,t){let n=e===`jogar`?fP():null;return n===null?function(e){let t=mP(),n=fP(),r=j(uP);return R({jogo:`sudoku`,classe:`sd`,nome:`Sudoku`,regra:`Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir. Todos saem pela lógica, sem chutar.`,continuar:n!==null&&!IF(n)?{href:`#/sudoku/jogar`,texto:`Continuar: ${TF(n.nivel)}`}:null,escolhas:wF.map(([t,n,i])=>{let a=r[t];return{id:t,nome:n,detalhe:i,recorde:a===void 0?void 0:`melhor: ${A(a)}`,escolher:()=>RF(t,e)}}),extra:C`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${EF.map(([n,r])=>e0(n,r,t[n],r=>{(e=>k(lP,e))({...t,[n]:r}),e()}))}
      </div>`})}(t):function(e,t){let n=mP(),r=n=>()=>zF(e,n,t);return C`<main class="jg sd" data-jogo="sudoku">
    ${L(`#/sudoku`,`Menu`,C`${TF(e.nivel)}${n.tresErros?C`<small class="sd__erros" data-erros=${e.erros??0}>Erros: ${e.erros??0} de ${3}</small>`:T}`,n.relogio?A(e.segundos):T)}
    ${function(e,t,n){let r=t.marcarRepetidos?function(e){return new Set(_P.filter(t=>e[t]!==0&&CP[t]?.some(n=>e[n]===e[t])))}(e.valores):new Set,i=new Set(DF===null?[]:CP[DF]),a=DF===null?0:e.valores[DF],o=eI(t)||NF||e.perdida;return C`<div class="sd__grade" ?data-perdida=${e.perdida}>
    ${e.valores.map((t,s)=>{let c=e.dados[s]!==0,l=r.has(s)||o&&t!==0&&t!==e.solucao[s],u=e.notas[s]??0;return C`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${t===0?`vazia`:t}${l?`, errado`:``}`}
        aria-pressed=${DF===s}
        data-i=${s}
        ?data-quadro=${(Math.floor(s/27)+Math.floor(s%9/3))%2==1}
        data-valor=${t}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${t!==0&&t===a}
        ?data-errada=${l}
        ?data-fechou=${jF.has(s)}
        data-entrou=${AF?.casa===s?AF.certo?`certo`:`errado`:T}
        @click=${()=>{DF=s,n()}}
      >
        ${t===0?u===0?T:C`<span class="sd__notas"
                >${hP.map(e=>C`<i>${u&1<<e?e:``}</i>`)}</span
              >`:t}
      </button>`})}
  </div>`}(e,n,t)}
    ${IF(e)?function(e,t){let n=()=>RF(e.nivel,t);if(e.perdida)return B(`Você perdeu`,`Foram 3 erros, e faltavam ${N(e.valores.filter((t,n)=>t!==e.solucao[n]).length,`casa`,`casas`)}. Quer tentar a mesma grade de novo?`,`Tentar de novo`,()=>LF((e=>({...e,valores:[...e.dados],notas:_P.map(()=>0),historico:[],segundos:0,dicas:0,erros:0,perdida:!1}))(e),t),null,z(`novo`,`Jogar outro`,n,{icone:`continuar`}));let r=`${(e=>e===0?`sem nenhum erro`:`com ${N(e,`erro`,`erros`)}`)(e.erros??0)}${e.dicas>0?` e ${N(e.dicas,`dica`,`dicas`)}`:``}`;return B(`Você ganhou!`,`Acertou a grade inteira em ${A(e.segundos)}, ${r}${kF?`. É o seu melhor tempo`:``}.`,`Jogar outro`,n,{jogo:`sudoku`,texto:`Ganhei um Sudoku no ${TF(e.nivel)} em ${A(e.segundos)}, ${r}.`})}(e,t):C`${function(e,t,n){let r=3-(e.erros??0);return MF===null&&!e.valores.includes(0)&&!eI(t)?C`<p class="sd__recado jg__largura" role="status">
      A grade está cheia, mas ${N((e=>_P.filter(t=>e.valores[t]!==0&&e.valores[t]!==e.solucao[t]).length)(e),`número está errado`,`números estão errados`)}.
      ${NF?T:C`<button
              type="button"
              class="sd__mostrar"
              data-acao="mostrar"
              @click=${()=>{NF=!0,n()}}
            >
              Mostrar
            </button>`}
    </p>`:C`<p class="sd__recado jg__largura" role="status">
    ${MF??(AF===null||AF.certo?T:t.tresErros?`Este número está errado. ${r===1?`Só resta uma chance`:`Restam ${r} chances`}.`:`Este número está errado.`)}
  </p>`}(e,n,t)}
            <div class="sd__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,r(()=>function(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}(e)),{desligado:e.historico.length===0})}
              ${z(`apagar`,`Apagar`,r(()=>DF!==null&&xF(e,DF)))}
              ${z(`anotar`,`Anotar`,()=>{OF=!OF,t()},{ligado:OF})}
              ${z(`dica`,`Dica`,r(()=>function(e){let t=function(e){let t=_P.find(t=>e.valores[t]!==0&&e.valores[t]!==e.solucao[t]);if(t!==void 0){let n=e.valores[t];return xF(e,t),e.dicas+=1,{casa:t,errado:n}}let n=function(e){let t=[];return sF(e,3,e=>(t.push(e),e.escreve!==void 0)),t.at(-1)?.escreve===void 0?[]:t}(e.valores),r=n.pop();if(r?.escreve===void 0)return null;let[i,a]=r.escreve;return bF(e,i,a),e.dicas+=1,{casa:i,passo:r,antes:n.reduce((e,t)=>e===null||AP[t.tecnica]>AP[e.tecnica]?t:e,null)}}(e);t!==null&&(DF=t.casa,MF=function(e){if(`errado`in e)return`O ${e.errado} da linha ${vP(e.casa)+1}, coluna ${yP(e.casa)+1}, estava errado: apaguei.`;let{passo:t,antes:n}=e,r=OP(t.numeros)[0],i=t.tecnica===`casa`||t.grupo===null?`nesta casa só cabe o ${r}.`:`${uF(t.grupo)}, o ${r} só cabe aqui.`;return n===null?j2(i):`${fF(n)} Com isso, ${i}`}(t),`passo`in t&&(jF=SF(e,t.casa)))}(e)))}
            </div>
            <div class="sd__numeros jg__largura">
              ${hP.map(t=>{let n=9-e.valores.filter(e=>e===t).length;return C`<button
                  type="button"
                  class="jg__botao"
                  data-numero=${t}
                  ?data-completo=${n<=0}
                  aria-label=${`${t}, ${n>0?`${n===1?`falta`:`faltam`} ${n}`:`completo`}`}
                  @click=${r(()=>tI(e,t))}
                >
                  ${t}<small>${n>0?n:``}</small>
                </button>`})}
            </div>`}
  </main>`}(n,t)},esquecer:PF,bater:function(){let e=fP();return e===null||IF(e)?!1:(e.segundos+=1,pP(e),mP().relogio)},tecla:function(e,t){let n=fP();if(n===null)return!1;let r=nI[e];if(r!==void 0)DF=DF===null?0:(DF+r+81)%81,t();else if(/^[1-9]$/.test(e))zF(n,()=>tI(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)zF(n,()=>DF!==null&&xF(n,DF),t);else if(e.toLowerCase()===`n`)OF=!OF,t();else return!1;return!0}},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?rS():null;return n===null?function(e){let t=aS(),n=rS(),r=j(tS),i=n=>{(e=>k(eS,e))({...t,...n}),e()};return R({jogo:`kobijong`,classe:`kj`,nome:`Kobijong`,regra:`Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.`,continuar:n!==null&&sS(n.mesa)>0?{href:`#/kobijong/jogar`,texto:`Continuar: ${vS(n.tabuleiro).nome}, ${sS(n.mesa)} peças`}:null,titulo:`Mesa nova`,escolhas:_S.map(t=>{let n=r[t.id];return{id:t.id,nome:t.nome,detalhe:`${t.nivel} · ${t.posicoes.length} peças`,recorde:n===void 0?void 0:`melhor: ${A(n)}`,escolher:()=>wS(t.id,e)}}),extra:C`<h2 class="jg__largura">Opções</h2>
      <div class="jg__opcoes jg__largura">
        ${ES.map(([e,n])=>e0(e,n,t[e],t=>i({[e]:t})))}
        <fieldset class="kj__fundos">
          <legend>Cor da mesa</legend>
          ${TS.map(([e,n])=>C`<label
                ><input
                  type="radio"
                  name="fundo"
                  value=${e}
                  .checked=${t.fundo===e}
                  @change=${()=>i({fundo:e})}
                /><span class="kj__fundo" data-fundo=${e}>${n}</span></label
              >`)}
        </fieldset>
      </div>`})}(t):function(e,t){let n=aS(),r=vS(e.tabuleiro),i=sS(e.mesa),a=i>0&&fS(r.posicoes,e.mesa)===null,o=n=>()=>{yS=null,bS=[],xS=``,n(),iS(e),t()};return C`<main class="jg kj kj--mesa" data-jogo="kobijong" data-fundo=${n.fundo}>
    ${L(`#/kobijong`,`Menu`,r.nome,C`<span data-restam=${i}>${N(i,`peça`,`peças`)}</span>${n.relogio?C`<br />${A(e.segundos)}`:T}`)}
    ${i===0?B(`Mesa limpa!`,`Em ${A(e.segundos)}${SS?`, o seu melhor tempo`:``}.`,`Jogar outra`,()=>wS(e.tabuleiro,t),{jogo:`kobijong`,texto:`Limpei a mesa do Kobijong em ${A(e.segundos)}.`}):C`${function(e,t,n){let{posicoes:r}=vS(e.tabuleiro),i=oS(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*.65,s=(Math.max(...r.map(e=>e.y))+2)*2+a*.65,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return C`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=nv[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return T;let f=cS(r,i,u),p=(a-l.z)*.65;return C`<button
        type="button"
        class="kj__peca jg__tingido"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${yS===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${bS.includes(u)}
        @click=${()=>{(function(e,t){let{posicoes:n}=vS(e.tabuleiro);bS=[],xS=``,cS(n,oS(e.mesa),t)?yS===t?yS=null:yS===null||!function(e,t,n,r){return function(e,t,n,r){let i=oS(t);return n!==r&&t.faces[n]===t.faces[r]&&cS(e,i,n)&&cS(e,i,r)}(e,t,n,r)?(t.fora.push([n,r]),!0):!1}(n,e.mesa,yS,t)?yS=t:(N1(...[yS,t].map(e=>document.querySelector(`.kj__peca[data-i="${e}"]`))),yS=null,sS(e.mesa)===0&&(SS=tl(tS,e.tabuleiro,e.segundos),I())):xS=`Essa peça está presa.`})(e,u),iS(e),n()}}
      >
        ${F1(d.svg)}
      </button>`})}
  </div>`}(e,n,t)}
            <p class="jg__aviso" role="status">
              ${a?`Não há par livre: embaralhe ou desfaça.`:xS}
            </p>
            <div class="jg__acoes jg__largura">
              ${z(`desfazer`,`Desfazer`,o(()=>(e.mesa.fora.pop(),void 0)),{desligado:e.mesa.fora.length===0})}
              ${z(`dica`,`Dica`,o(()=>{bS=fS(r.posicoes,e.mesa)??[]}),{desligado:a})}
              ${z(`embaralhar`,`Embaralhar`,o(()=>{(function(e,t,n){let r=oS(t),i=dS(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=uS(a,n);t.faces[e]=i,t.faces[r]=i}return i})(r.posicoes,e.mesa,Math.random)===null&&(xS=`Estas peças não saem embaralhando: desfaça uma jogada.`)}))}
            </div>`}
  </main>`}(n,t)},esquecer:CS,bater:function(){let e=rS();return e===null||sS(e.mesa)===0?!1:(e.segundos+=1,iS(e),aS().relogio)}},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,tela:function(e,t){let n=e===`jogar`?cv():null;return n===null?function(e){let t=uv(),n=cv(),r=fv();return R({jogo:`bicharada`,classe:`bc`,nome:`Bicharada`,regra:`Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho. Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.`,continuar:n!==null&&!vv(n)?{href:`#/bicharada/jogar`,texto:`Continuar: ${Tv(n.nivel)}`}:null,antes:C`<h2 class="jg__largura">Quantos jogam</h2>
      <div class="bc__quantos jg__largura">
        ${[1,2,3,4].map(n=>C`<button
              type="button"
              class="jg__botao"
              data-jogadores=${n}
              aria-pressed=${t.jogadores===n}
              @click=${()=>{dv({...t,jogadores:n}),e()}}
            >
              ${n}
            </button>`)}
      </div>`,escolhas:wv.map(([n,i,a])=>{let o=r[n];return{id:n,nome:i,detalhe:a,recorde:t.jogadores===1&&o!==void 0?`recorde: ${o}`:void 0,escolher:()=>jv(n,t.jogadores,e)}}),extra:C`<div class="jg__opcoes jg__largura">
      ${e0(`mostrarLugares`,`Mostrar onde a carta cabe`,t.mostrarLugares,n=>{dv({...t,mostrarLugares:n}),e()})}
    </div>`})}(t):function(e,t){let n=yv(e);return C`<main class="jg bc" data-jogo="bicharada">
    ${L(`#/bicharada`,`Menu`,Tv(e.nivel),N(e.monte.length,`carta`,`cartas`))}
    ${function(e){let t=e.pontos.length===1;return C`<ol class="bc__placar jg__largura">
    ${e.pontos.map((n,r)=>C`<li aria-current=${!t&&!vv(e)&&r===e.vez?`true`:T}>
          ${t?T:C`<small>${Ev(r)}</small>`}
          <strong>${t?Dv(n):n}</strong>
        </li>`)}
  </ol>`}(e)} ${function(e,t,n){let r=e.historico.at(-1)?.casa;return C`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?bv(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return C`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:Pv(i)}`}
        data-i=${a}
        data-lugar=${s??T}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===Ov}
        @click=${()=>{o!==null&&(o===e.giro?Mv(e,()=>function(e,t){let n=e.monte[0],r=yv(e);if(n===void 0||r===null)return!1;let i=gv(e.mesa,t,r);if(i===0)return!1;let a=_v(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,Sv(e),!0}(e,a),n):t&&Mv(e,()=>{e.giro=o},n))}}
      >
        ${i===null?T:Fv(i)}
      </button>`})}
  </div>`}(e,uv().mostrarLugares,t)}
    ${n===null?B(`Acabaram as cartas!`,Iv(e),`Jogar outra`,()=>jv(e.nivel,e.pontos.length,t),{jogo:`bicharada`,texto:e.pontos.length===1?`Fiz ${Dv(e.pontos[0]??0)} na Bicharada, no ${Tv(e.nivel)}.`:`Jogamos a Bicharada em ${e.pontos.length}. ${Iv(e)}`}):function(e,t,n){return C`<div class="bc__mao jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>Mv(e,()=>function(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}(e),n),{desligado:e.historico.length===0})}
      <button
        type="button"
        class="bc__vez"
        data-acao="girar"
        aria-label=${`Girar a carta: ${Pv(t)}`}
        @click=${()=>Mv(e,()=>function(e){e.giro=(e.giro+1)%4}(e),n)}
      >
        ${Fv(t)}
      </button>
      ${xv(e)?z(`dica`,`Dica`,()=>Mv(e,()=>{Ov=function(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=gv(e.mesa,r,mv(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}(e)},n)):C`<button
              type="button"
              class="jg__botao jg__botao--forte"
              data-acao="descartar"
              @click=${()=>Mv(e,()=>function(e){let t=e.monte[0];return t===void 0||xv(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),Sv(e),!0)}(e),n)}
            >
              Não cabe: passar
            </button>`}
    </div>
    <p class="jg__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}(e,n,t)}
  </main>`}(n,t)},esquecer:Av},mj,ew,R9,OE,g9,R0,gk,_x,CI,sP,d3,AL,y6,C5,z8,gM,TO,{id:`xadrez`,nome:`Xadrez`,frase:`O jogo dos reis, contra o aparelho, em três níveis, ou a dois.`,grupo:`Cartas e peças`,tela:(e,t)=>{let n=e===`jogar`?OR():null;return n===null?function(e){let t=OR(),n=AR(),r=j(DR);return R({jogo:`xadrez`,classe:`xz`,nome:`Xadrez`,regra:`Cada peça anda do seu jeito: toque nela, e as casas aonde ela pode ir acendem. Ganha quem dá o xeque-mate: o rei do outro fica atacado e sem saída. Brancas começam.`,continuar:t!==null&&t.lances.length>0&&xg(t).estado===`jogando`?{href:`#/xadrez/jogar`,texto:`Continuar: ${jR[t.modo]}`}:null,antes:C`<div class="jg__opcoes jg__largura">
      ${e0(`pretas`,`Jogar com as pretas`,n===-1,e=>(e=>k(ER,e===-1))(e?-1:1))}
    </div>`,titulo:`Jogo novo: contra quem`,escolhas:Object.keys(jR).map(t=>{let n=r[t]??0,i=n===0?`o aparelho`:N(n,`vitória`,`vitórias`);return{id:t,nome:jR[t],detalhe:t===`dupla`?`no mesmo aparelho`:i,escolher:()=>tz(t,t===`dupla`?1:AR(),e)}})})}(t):function(e,t){let n=xg(e);{let r=e,i=t;n.estado===`jogando`&&Sg(r)&&RR===void 0&&(RR=setTimeout(()=>{if(RR=void 0,r.modo===`dupla`)return;let e=wR(xg(r),r.modo,Math.random);e!==null&&az(r,e,i)},PR))}let{casas:r,vez:i,reis:a}=n.tabuleiro,o=n.estado===`jogando`,s=o&&!Sg(e),c=new Set(n.podem.filter(e=>Th(e)===FR).map(Eh)),l=e.lances.at(-1),u=n.xeque?a[i===1?0:1]:-1,d=Array.from({length:64},(t,n)=>e.lado===1?n:63-n);return C`<main class="jg xz" data-jogo="xadrez">
    ${L(`#/xadrez`,`Menu`,jR[e.modo],N(Math.ceil(e.lances.length/2),`lance`,`lances`))}
    <div class="xz__mesa">
      ${sz(n,e.lado)}
      <div class="xz__tabuleiro" role="group" aria-label="O tabuleiro">
        ${d.map(i=>{let a=r[i],o=nz(i),s=c.has(i),d=a===0?`vazia`:rz(a),f=e=>e!=null&&(Th(e)===i||Eh(e)===i);return C`<button
            type="button"
            class="xz__casa"
            aria-label=${`${o}: ${d}${s?`, pode ir`:``}`}
            aria-pressed=${FR===i}
            data-casa=${o}
            ?data-escura=${((i>>3)+i)%2==1}
            ?data-alvo=${s}
            ?data-cheia=${s&&a!==0}
            ?data-ultimo=${f(l)}
            ?data-dica=${f(LR)}
            ?data-xeque=${u===i}
            @click=${()=>function(e,t,n,r){if(t.estado!==`jogando`||Sg(e))return;let i=t.podem.filter(e=>Th(e)===FR&&Eh(e)===n)[0];if(IR=LR=null,i!==void 0){if(Dh(i)===0){az(e,i,r);return}IR=n}else FR=t.tabuleiro.casas[n]*t.tabuleiro.vez>0&&n!==FR?n:null;r()}(e,n,i,t)}
          >
            ${a===0?T:function(e,t,n){let r=e.lances.at(-1),i=r!==void 0&&Eh(r)===t;return C`<span
    class="xz__peca"
    style=${`--dx:${i?((Th(r)&7)-(t&7))*e.lado:0};--dy:${i?((Th(r)>>3)-(t>>3))*e.lado:0}`}
    data-peca=${n}
    ?data-chegou=${i}
    >${oz(n)}</span
  >`}(e,i,a)}
          </button>`})}
      </div>
      ${sz(n,-e.lado)}
    </div>
    ${o?IR===null?C`<p class="jg__aviso jg__largura" role="status">${function(e,t){let{vez:n}=t.tabuleiro,r=t.xeque?`Xeque! `:``;if(Sg(e))return`${r}O aparelho está pensando…`;if(LR!==null){let e=t.tabuleiro.casas[Th(LR)],n=MR[Math.abs(e)]?.[0]??``;return`Experimente ${MR[Math.abs(e)]?.[1]?`a`:`o`} ${n}: de ${nz(Th(LR))} para ${nz(Eh(LR))}.`}let i=e.modo===`dupla`?`A vez é das ${n===1?`brancas`:`pretas`}.`:`A sua vez.`;return t.xeque?`${r}${i} Proteja o rei.`:i}(e,n)}</p>`:function(e,t,n){let{vez:r}=t.tabuleiro;return C`<div class="xz__virar jg__largura" role="group" aria-label="O peão vira">
    <p role="status">O peão chegou ao fim! Em que peça ele vira?</p>
    ${[5,4,3,2].map(i=>{let a=t.podem.find(e=>Th(e)===FR&&Eh(e)===IR&&Dh(e)===i);return C`<button
        type="button"
        class="jg__botao"
        data-vira=${i}
        aria-label=${MR[i]?.[0]??``}
        @click=${()=>{a!==void 0&&az(e,a,n)}}
      >
        ${oz(i*r)}
      </button>`})}
  </div>`}(e,n,t):function(e,t,n){let r=iz(t.estado),i=N(Math.ceil(e.lances.length/2),`lance`,`lances`),a=r===e.lado&&e.modo!==`dupla`,[o,s]=r===0?[`Empate`,NR[t.estado]??``]:e.modo===`dupla`?[`As ${t.estado} ganharam!`,`Xeque-mate, em ${i}.`]:a?[`Você ganhou!`,`Xeque-mate no ${jR[e.modo]}, em ${i}.`]:[`O aparelho ganhou`,`Foi xeque-mate. Desfazer volta o último lance, para tentar outro caminho.`];return B(o,s,`Jogar outra`,()=>tz(e.modo,e.lado,n),a?{jogo:`xadrez`,texto:`Dei xeque-mate no aparelho no Xadrez, no ${jR[e.modo]}, em ${i}.`}:null)}(e,n,t)}
    <div class="jg__acoes jg__largura">
      ${z(`desfazer`,`Desfazer`,()=>{ez(),wg(e),kR(e),t()},{desligado:Cg(e)===0||e.modo!==`dupla`&&iz(n.estado)===e.lado})}
      ${o?z(`dica`,`Dica`,()=>function(e,t){zR(),LR=wR(e,`dificil`,Math.random),t()}(n,t),{desligado:!s}):T}
    </div>
  </main>`}(n,t)},esquecer:ez},Tw,xA,Ab,AT,rE,RI,m4,hD,I6,O2,aR,Cy,n7],lz=`./instalar.html`,uz=`${lz}#criar-atalho`,dz=!1,fz=()=>matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0;function pz(){Lt()?Rt():location.assign(lz)}var mz=function({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){return(s,c,l)=>{let u=e(),d=i.temaAtual()===`escuro`,f=n();return x`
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
    `}}({frases:()=>E,marca:`Kobi Jogos`,logo:()=>({src:`./icons/kobi-jogos.svg`}),ano:`2027`,tema:{temaAtual:sa,alternarTema:la},faixa:()=>document.documentElement.dataset.modulo===`home`?C`<section class="festa">
    <div class="festa__dentro">
      <div class="festa__texto">
        <h2>${E.home.chamada}</h2>
        <p>${E.home.resumo}</p>
        <div class="festa__acoes">
          ${function(){switch(fz()?null:dz&&!Lt()?`atalho`:`instalar`){case`instalar`:return C`<button
        type="button"
        class="festa__botao festa__botao--forte"
        data-acao="instalar"
        @click=${pz}
      >
        ${R1(`instalar`)}${E.instalacao.convite}
      </button>`;case`atalho`:return C`<a class="festa__botao" data-acao="atalho" href=${uz}
        >${R1(`atalho`)}${E.instalacao.atalho}</a
      >`;default:return T}}()}
          <button
            type="button"
            class="festa__botao"
            data-acao="compartilhar"
            @click=${()=>(e=>void h1(`${E.compartilhar.app(e)} ${m1}`))(cz.length)}
          >
            ${R1(`compartilhar`)}${E.compartilhar.rotulo}
          </button>
        </div>
      </div>
      ${d1}
    </div>
  </section>`:T}),hz=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function gz(e){return C`<a class="jogo" href=${`#/${e.id}`} data-jogo=${e.id}>
    ${c1(e.id)}
    <span class="jogo__texto">
      <strong class="jogo__nome">${e.nome}</strong>
      <small class="jogo__frase">${e.frase}</small>
    </span>
  </a>`}function _z(e,t,n){return C`<a class="tile" href=${`#/${e}`} data-modulo-tile=${e}>
    <kk-icon class="tile__icone" name=${t}></kk-icon>
    <span class="tile__rotulo">${n}</span>
  </a>`}function vz(){return C`
    ${hz.map(e=>{let t=cz.filter(t=>t.grupo===e);return t.length===0?T:C`<h2 class="secao estante__grupo">${e}</h2>
            <div class="jogos">${t.map(gz)}</div>`})}
    <hr class="divisor" />
    <div class="tiles">
      ${_z(`ajustes`,`accessible`,E.modulos.ajustes)}
      ${_z(`sobre`,`info-circle`,E.modulos.sobre)}
    </div>
  `}var yz={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Versão ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`Vá para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} opções selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do código.`,page:e=>`Página ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cartões selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}–${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} não tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posição ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posição ${t} de ${n}. Use as setas para mover, Espaço para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posição ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`mínimo ${e}, máximo ${t}, último ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar “${e}”`,valueMissing:`Preencha este campo.`,yes:`Sim`};function bz(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function xz(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${bz(t)}T${n}:${r}`}function Sz(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return bz(new Date(n,r-1,i+t))}function Cz(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}var wz=1,Tz=[`pt-BR`,`en`,`es-ES`,`ko`];function Ez(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function Dz(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=Tz.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=Ez(e);return Tz.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var Oz={decimal:`,`,milhar:`.`};function kz(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var Az=[`B`,`KB`,`MB`,`GB`,`TB`];function jz(e,t=Oz){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),Az.length-1),r=n===0?0:1;return`${kz(e/1024**n,r,r,t)} ${Az[n]}`}var Mz=`\xA0`;function Nz(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}var Pz=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Fz=(e,t)=>`${e}:${t}`,Iz=e=>e%12||12,Lz=(e,t)=>(n,r)=>`${Iz(n)}:${r}${Mz}${n<12?e:t}`,Rz=(e,t)=>(n,r)=>`${n<12?e:t}${Mz}${Iz(n)}:${r}`,zz=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,eB=Array.from({length:12},(e,t)=>`${t+1}월`),tB={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Pz,entreDataEHora:`, `,hora12:Lz(`AM`,`PM`),hora24:Pz,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${zz(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Nz},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Lz(`AM`,`PM`),entreDataEHora:`, `,hora12:Lz(`AM`,`PM`),hora24:Pz,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${zz(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${Mz}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:function(e,t){return`${e}${Mz}${t}`}},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Fz,entreDataEHora:`, `,hora12:Lz(`a.${Mz}m.`,`p.${Mz}m.`),hora24:Fz,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${zz(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`},ko:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`원`,depois:!0,casas:0,escrever:(e,t)=>t===`원`?`${e}원`:Nz(e,t)},data:(e,t,n)=>`${n}.${Mz}${Number(t)}.${Mz}${Number(e)}.`,diaMes:(e,t)=>`${Number(t)}.${Mz}${Number(e)}.`,hora:Rz(`오전`,`오후`),entreDataEHora:` `,hora12:Rz(`오전`,`오후`),hora24:Pz,iniciais:`월화수목금토일`,porExtenso:(e,t,n)=>`${n}년 ${t} ${e}일`,meses:eB,mesesCurtos:eB,diasDaSemana:[`월요일`,`화요일`,`수요일`,`목요일`,`금요일`,`토요일`,`일요일`],longa:(e,t,n,r)=>`${zz(r,``,`년 `)}${n} ${t}일 ${e}`,comMes:(e,t,n)=>`${n}년 ${t} ${e}일`,mesEAno:(e,t)=>`${t}년 ${e}`,faixa:(e,t,n,r)=>`${r}년 ${n} ${e}일~${t}일`,entreDatas:`~`}};function nB(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function rB(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var iB=e=>e===void 0||e===0||Number.isNaN(e),aB=e=>(Cz(e)+6)%7,oB=class{constructor(e){this.c=e}c;decimal(e,t,n){return kz(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return kz(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return jz(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=kz(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(aB(e)+1)}inicialDe(e){return this.inicial(aB(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=rB(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return iB(e)?``:this.dataDeISO(bz(e))}diaMes(e){if(e===void 0||e===``)return``;let t=rB(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(iB(e))return``;let t=xz(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=nB(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=nB(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=nB(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return iB(e)?``:this.comMes(bz(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=nB(e),[a,o,s]=nB(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)}${this.c.entreDatas??` – `}${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(bz(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=function(e,t){let n=bz(t);{let e=function(e,t){let n=Sz(e,-((Cz(e)-t+7)%7));return Array.from({length:7},(e,t)=>Sz(n,t))}(n,wz);return{de:e[0]??n,ate:e[6]??n}}}(`semana`,t);return this.faixa(e,n)}let[n,r]=nB(bz(t));return e===`mes`?this.mesEAno(n,r):String(n)}},sB=new Map;function cB(e){let t=Dz(e),n=sB.get(t);return n===void 0&&(n=new oB(tB[t]),sB.set(t,n)),n}cB(`pt-BR`);var lB={pt:()=>aa(()=>import(`./pt-BR.LXFIPOXP-BPBJ8SPO.js`),[],import.meta.url),en:()=>aa(()=>import(`./en.2BCZ6F3S-pdpB_ZfV.js`),[],import.meta.url),es:()=>aa(()=>import(`./es-ES.ZJZPIZCW-CFv5rwWp.js`),[],import.meta.url),ko:()=>aa(()=>import(`./ko.AEKVBLIU-CzM-QQdD.js`),[],import.meta.url)},uB=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,dB=(()=>{let e=new Map;return uB.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,uB.split(`|`).indexOf(`|`)),e})(),G={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},fB=2097152,pB={es:{ñ:[`n`,1]}},mB={ko:[G.Hangul,G.Ideograma]},hB={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},gB={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},_B=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,vB=`ءأؤإئا`,yB=`αβγδεζηθικλμνξοπρστυφχψω`,bB=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),xB=`ぁぃぅぇぉっゃゅょゎゕゖ`,SB=`あいうえおつやゆよわかけ`,CB=e=>e!==e.toLowerCase();function wB(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var TB=e=>/\p{M}/u.test(e);function EB(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=pB[t]??{},s=mB[t]??[],c=(e,t)=>{let n=s.indexOf(e);return(n<0?e:G.Digito+1+n)*fB+t},l=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},u=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},d=[...e.normalize(`NFC`)];for(let e=0;e<d.length;e++){let t=d[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!CB(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){l(c(G.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){l(c(G.Digito,65536+wB(r)));continue}let t=``;for(;e<d.length&&/\p{Nd}/u.test(d[e]??``);)t+=String(wB(d[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);l(c(G.Digito,i.length),0,t.length-i.length);for(let e of i)l(c(G.Digito,65536+Number(e)));continue}let s=o[i];if(s!==void 0){l(c(G.Latina,(s[0].charCodeAt(0)-97)*4+s[1]),0,a);continue}if(r>=44032&&r<=55203){l(c(G.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){l(c(G.Ideograma,65536+r));continue}let f=_B.indexOf(i);if(f>=0){l(c(G.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=vB.indexOf(t);t===`آ`?(l(c(G.Arabe,1575),0),l(c(G.Arabe,1575),vB.indexOf(`ا`))):e>=0?l(c(G.Arabe,1575),e):l(c(G.Arabe,r));continue}let p=dB.get(t);if(p!==void 0){l(c(G.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],h=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,g=m.filter(TB).map(e=>e.codePointAt(0)??0),ee=m.filter(e=>!TB(e)),_=g.reduce((e,t)=>e*1024+(t&1023),0);if(ee.length===0)for(let e of g)u(e);else ee.forEach((t,n)=>{let r=n===0?_:0,i=a+h,s=DB(t,c,o,d[e-1]),u=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?u:0;for(let[e,t]of s.entries())l(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function DB(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(G.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(G.Digito,65536+wB(i))];let a=n[e];if(a!==void 0)return[t(G.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=hB[e];if(o!==void 0)return[t(G.Latina,(o.charCodeAt(0)-97)*4)+3];let s=gB[e];if(s!==void 0)return[...s].map(e=>t(G.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(G.Latina,4096+i)];let c=yB.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(G.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(G.Grega,4096+i)];let l=_B.indexOf(e);if(l>=0)return[t(G.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(G.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(G.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(G.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=bB.get(i);if(a===void 0)return[t(G.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=xB.indexOf(n);return i>=0&&(n=SB[i]??n),[t(G.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(G.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(G.Simbolo,i)]:[t(G.Outra,i)]}var OB=new Map;function kB(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=OB.get(n);return r===void 0&&(OB.size>2e4&&OB.clear(),r=EB(e,t),OB.set(n,r)),r}function AB(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function jB(e,t,n,r={}){let{lingua:i}=Ez(Dz(e)),a={lingua:i,numerico:r.numerico===!0},o=kB(t,a),s=kB(n,a);return AB(o.primario,s.primario)||AB(o.secundario,s.secundario)||AB(o.terciario,s.terciario)||(t<n?-1:+(t>n))}var MB=new Set,NB=new Map,PB,FB=new Map,IB=`ltr`,LB=`en`,RB=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;RB&&(IB=document.documentElement.dir||`ltr`,LB=document.documentElement.lang||navigator.language,eV(LB),new MutationObserver(()=>{let e=tV(document.documentElement.lang||navigator.language);e===void 0?nV():e.then(nV)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function zB(...e){for(let t of e){let e=t.$code.toLowerCase(),n=NB.get(e);NB.set(e,n?{...n,...t}:t),PB??=t}nV()}function eV(e){tV(e)}function tV(e){let t=Ez(e).lingua.toLowerCase();if(NB.has(t))return;let n=lB[t];if(n===void 0)return;let r=FB.get(t);return r===void 0&&(r=n().then(e=>zB(e.default),e=>console.error(`Kobi Kit: os rótulos de "${t}" não chegaram.`,e)),FB.set(t,r)),r}function nV(){RB&&(IB=document.documentElement.dir||`ltr`,LB=document.documentElement.lang||navigator.language,eV(LB));for(let e of MB)e.requestUpdate()}function rV(e){let t=Ez(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?NB.get(`${n}-${r}`):void 0,idioma:NB.get(n)}}var iV=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){MB.add(this.host),this.host.lang&&eV(this.host.lang)}hostDisconnected(){MB.delete(this.host)}dir(){return`${this.host.dir||IB}`.toLowerCase()}lang(){return`${this.host.lang||LB}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=rV(r);return!!(i?.[e]??a?.[e]??(n?PB?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=rV(this.lang()),i=n?.[e]??r?.[e]??PB?.[e];return i===void 0?(console.error(`Nenhuma tradução encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return cB(this.lang())}comparar(e,t,n){return jB(this.lang(),e,t,n)}};zB(yz);var aV={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} → ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}–${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use “${e}”`,valueMissing:`Please fill out this field.`,yes:`Yes`};zB(aV);var oV=aV,sV,cV=({a:class extends iV{static#e=sV=()=>(zB(oV),this)}}.a,sV()),lV=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){if(e.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!e.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},uV=n`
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
`,dV=n`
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
`,fV={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},pV=e=>(...t)=>({_$litDirective$:e,values:t}),mV=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},hV=pV(class extends mV{constructor(e){if(super(e),e.type!==fV.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return dt}}),gV=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function _V(e){return typeof e==`string`&&gV.includes(e)}function vV(e,t){if(_V(e))return e;if(_V(t))return t}var yV=n`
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
`,bV={attribute:!0,type:String,converter:Ee,reflect:!1,hasChanged:De},xV=(e=bV,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function K(e){return(t,n)=>typeof n==`object`?xV(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function SV(e){return K({...e,state:!0,attribute:!1})}var CV=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function wV(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return CV(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return CV(n,r,{get(){return a(this)}})}}var TV=new WeakMap,EV=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=TV.get(this);r?r.push(t):TV.set(this,[t])})},DV=new WeakMap;function OV(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=DV.get(this);i?i.push(t):DV.set(this,[t])})}}var kV=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function AV(e){return{...Object.fromEntries(kV.map(t=>[t,e[t]===!0])),valid:!kV.some(t=>e[t])}}var jV=class{states=void 0;#e;#t=AV({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=AV(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}},MV,NV,PV,FV,IV,LV,RV,zV=class extends (PV=Ot,NV=[K()],MV=[K()],PV){constructor(){var e;super(),_(this,`_internals`),y(this,IV,g(FV,8,this)),g(FV,11,this),y(this,LV,g(FV,12,this)),g(FV,15,this),y(this,RV,!1),_(this,`initialReflectedProperties`,new Map),this._internals=typeof(e=this).attachInternals==`function`?e.attachInternals():new jV(e),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ne(this,RV)||(this.constructor.elementProperties.forEach((e,t)=>{e.reflect&&this[t]!=null&&this.initialReflectedProperties.set(t,this[t])}),re(this,RV,!0)),function(e,t,n){let r=TV.get(e);if(!r)return;let i=e.constructor;for(let{observada:a,destino:o}of r){let r=i.getPropertyOptions(a);if(t!==(typeof r.attribute==`string`?r.attribute:a))continue;let s=r.converter||Ee,c=(typeof s==`function`?s:s?.fromAttribute??Ee.fromAttribute)(n,r.type);e[a]!==c&&(e[o]=c)}}(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){(function(e,t){let n=DV.get(e);if(!n)return;let r=new Set;for(let i=0;i<10;i++){let i=!1;for(let[a,{propriedades:o,handler:s,esperarPrimeiroRender:c}]of n.entries())if(!c||e.hasUpdated)for(let n of o){if(!t.has(n))continue;let o=`${a}:${n}`;if(r.has(o))continue;let c=t.get(n),l=e[n];c!==l&&(r.add(o),i=!0,s.call(e,c,l))}if(!i)return}})(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}};FV=e(PV),IV=new WeakMap,LV=new WeakMap,RV=new WeakMap,t(FV,4,`dir`,NV,zV,IV),t(FV,4,`lang`,MV,zV,LV),h(FV,zV),_(zV,`version`,`0.0.0`),_(zV,`dependencies`,{});var eH,tH,nH,rH,iH,aH,oH,sH,cH,lH,uH=class extends (iH=zV,rH=[K({reflect:!0})],nH=[K({reflect:!0})],tH=[K({type:Boolean,reflect:!0})],eH=[K({type:Boolean,reflect:!0})],iH){constructor(){super(...arguments),y(this,oH,g(aH,8,this,``)),g(aH,11,this),y(this,sH,g(aH,12,this,`primary`)),g(aH,15,this),y(this,cH,g(aH,16,this,!1)),g(aH,19,this),y(this,lH,g(aH,20,this,!1)),g(aH,23,this)}render(){return x`
      <span
        part="base"
        class=${hV({badge:!0,[`tema--${vV(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};aH=e(iH),oH=new WeakMap,sH=new WeakMap,cH=new WeakMap,lH=new WeakMap,t(aH,4,`tema`,rH,uH,oH),t(aH,4,`variant`,nH,uH,sH),t(aH,4,`pill`,tH,uH,cH),t(aH,4,`pulse`,eH,uH,lH),h(aH,uH),_(uH,`styles`,[yV,dV,uV]);var{I:dH}=Tt,fH={},pH=(e,t=fH)=>e._$AH=t,mH=n`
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
`,hH={name:`default`,resolver:(e,t)=>xe(`assets/icons/${t}/${e}.svg`)},gH=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>xe(`assets/${e}/${t}.svg`)})),_H={caret:`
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
  `},vH=[hH,{name:`system`,resolver:e=>e in _H?`data:image/svg+xml,${encodeURIComponent(_H[e])}`:``},...gH],yH=[];function bH(e){return vH.find(t=>t.name===e)}var xH=Symbol(),SH=Symbol(),CH,wH=new Map,TH,EH,DH,OH,kH,AH,jH,MH,NH,q,PH,FH,IH,LH,RH,zH,eU=class extends (NH=zV,MH=[SV()],jH=[K({reflect:!0})],AH=[K()],kH=[K()],OH=[K({reflect:!0})],DH=[K({reflect:!0})],EH=[OV(`label`)],TH=[OV([`name`,`src`,`library`,`variant`])],NH){constructor(){super(...arguments),g(q,5,this),_(this,`initialRender`,!1),y(this,PH,g(q,8,this,null)),g(q,11,this),y(this,FH,g(q,12,this)),g(q,15,this),y(this,IH,g(q,16,this)),g(q,19,this),y(this,LH,g(q,20,this,``)),g(q,23,this),y(this,RH,g(q,24,this,`default`)),g(q,27,this),y(this,zH,g(q,28,this,`outline`)),g(q,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=x`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?xH:SH}catch{return SH}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return xH;CH||=new DOMParser;let r=CH.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):xH}catch{return xH}}connectedCallback(){super.connectedCallback(),function(e){yH.push(e)}(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),function(e){yH=yH.filter(t=>t!==e)}(this)}getIconSource(){let e=bH(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?bH(this.library):void 0;if(!e){this.svg=null;return}let r=wH.get(e);if(r||(r=this.resolveIcon(e,n),wH.set(e,r)),!this.initialRender)return;let i=await r;if(i===SH&&wH.delete(e),e===this.getIconSource().url){if(((e,t)=>e?._$litType$!==void 0)(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case SH:case xH:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};q=e(NH),PH=new WeakMap,FH=new WeakMap,IH=new WeakMap,LH=new WeakMap,RH=new WeakMap,zH=new WeakMap,t(q,4,`svg`,MH,eU,PH),t(q,4,`name`,jH,eU,FH),t(q,4,`src`,AH,eU,IH),t(q,4,`label`,kH,eU,LH),t(q,4,`library`,OH,eU,RH),t(q,4,`variant`,DH,eU,zH),t(q,1,`handleLabelChange`,EH,eU),t(q,1,`setIcon`,TH,eU),h(q,eU),_(eU,`styles`,[yV,mH]);var tU=n`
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
`,nU,rU,iU,aU,oU,sU,cU,lU,uU,dU,fU,pU,mU,hU,gU,_U,J,vU,yU,bU,xU,SU,CU,wU,TU,EU,DU,OU,kU,AU,jU,MU,NU=class extends (_U=zV,gU=[K()],hU=[K()],mU=[K()],pU=[K()],fU=[K()],dU=[K()],uU=[K()],lU=[K()],cU=[K({attribute:`features-label`})],sU=[K({attribute:!1})],oU=[K({attribute:!1})],aU=[K({attribute:!1})],iU=[K({attribute:!1})],rU=[K({attribute:!1})],nU=[K({attribute:!1})],_U){constructor(){super(...arguments),_(this,`localize`,new cV(this)),_(this,`hasSlotController`,new lV(this,`logo`,`name`)),y(this,vU,g(J,8,this,``)),g(J,11,this),y(this,yU,g(J,12,this,``)),g(J,15,this),y(this,bU,g(J,16,this,``)),g(J,19,this),y(this,xU,g(J,20,this,``)),g(J,23,this),y(this,SU,g(J,24,this,``)),g(J,27,this),y(this,CU,g(J,28,this,``)),g(J,31,this),y(this,wU,g(J,32,this,``)),g(J,35,this),y(this,TU,g(J,36,this,``)),g(J,39,this),y(this,EU,g(J,40,this,``)),g(J,43,this),y(this,DU,g(J,44,this,[])),g(J,47,this),y(this,OU,g(J,48,this,[])),g(J,51,this),y(this,kU,g(J,52,this,[])),g(J,55,this),y(this,AU,g(J,56,this,[])),g(J,59,this),y(this,jU,g(J,60,this,[])),g(J,63,this),y(this,MU,g(J,64,this,null)),g(J,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return x`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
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
    `:this.renderDocumento(this.document)}};J=e(_U),vU=new WeakMap,yU=new WeakMap,bU=new WeakMap,xU=new WeakMap,SU=new WeakMap,CU=new WeakMap,wU=new WeakMap,TU=new WeakMap,EU=new WeakMap,DU=new WeakMap,OU=new WeakMap,kU=new WeakMap,AU=new WeakMap,jU=new WeakMap,MU=new WeakMap,t(J,4,`name`,gU,NU,vU),t(J,4,`version`,hU,NU,yU),t(J,4,`tagline`,mU,NU,bU),t(J,4,`logo`,pU,NU,xU),t(J,4,`author`,fU,NU,SU),t(J,4,`year`,dU,NU,CU),t(J,4,`license`,uU,NU,wU),t(J,4,`email`,lU,NU,TU),t(J,4,`featuresLabel`,cU,NU,EU),t(J,4,`badges`,sU,NU,DU),t(J,4,`features`,oU,NU,OU),t(J,4,`notices`,aU,NU,kU),t(J,4,`actions`,iU,NU,AU),t(J,4,`documents`,rU,NU,jU),t(J,4,`document`,nU,NU,MU),h(J,NU),_(NU,`styles`,[yV,tU]),_(NU,`dependencies`,{"kk-badge":uH,"kk-icon":eU}),NU.define(`kk-about`);var PU=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function FU(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var IU=n`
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
`,LU=Symbol.for(``),RU=e=>{if(e?.r===LU)return e?._$litStatic$},zU=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:LU}),eW=new Map,tW=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=RU(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=eW.get(e))===void 0&&(o.raw=o,eW.set(e,t=o)),n=s}return e(t,...n)})(x),nW={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},rW=new WeakMap,iW=new WeakMap,aW=new WeakMap,oW=new WeakSet,sW=new WeakMap,cW=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),sW.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),sW.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,rW.has(this.form)?rW.get(this.form).add(this.host):rW.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),iW.has(this.form)||(iW.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),aW.has(this.form)||(aW.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=rW.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),iW.has(this.form)&&(this.form.reportValidity=iW.get(this.form),iW.delete(this.form)),aW.has(this.form)&&(this.form.checkValidity=aW.get(this.form),aW.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&rW.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),sW.set(this.host,[])};handleInteraction=e=>{let t=sW.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?oW.add(e):oW.delete(e),e.requestUpdate()}doAction(e,t){this.form&&uW(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!oW.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},lW=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function uW(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var dW,fW,pW,mW,hW,gW,_W,vW,yW,bW,xW,SW,CW,wW,Y,TW,EW,DW,OW,kW,AW,jW,MW,NW,PW,FW,IW,LW,RW=class extends (wW=zV,CW=[wV(`.icon-button`)],SW=[SV()],xW=[K()],bW=[K()],yW=[K()],vW=[K()],_W=[K()],gW=[K()],hW=[K()],mW=[K()],pW=[K({type:Boolean,reflect:!0})],fW=[K()],dW=[K({reflect:!0})],wW){constructor(){super(...arguments),y(this,TW,g(Y,8,this)),g(Y,11,this),y(this,EW,g(Y,12,this,!1)),g(Y,15,this),y(this,DW,g(Y,16,this)),g(Y,19,this),y(this,OW,g(Y,20,this)),g(Y,23,this),y(this,kW,g(Y,24,this,`outline`)),g(Y,27,this),y(this,AW,g(Y,28,this)),g(Y,31,this),y(this,jW,g(Y,32,this)),g(Y,35,this),y(this,MW,g(Y,36,this)),g(Y,39,this),y(this,NW,g(Y,40,this)),g(Y,43,this),y(this,PW,g(Y,44,this,``)),g(Y,47,this),y(this,FW,g(Y,48,this,!1)),g(Y,51,this),y(this,IW,g(Y,52,this,`button`)),g(Y,55,this),y(this,LW,g(Y,56,this)),g(Y,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&uW(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?zU`a`:zU`button`;return tW`
      <${t}
        part="base"
        class=${hV({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};Y=e(wW),TW=new WeakMap,EW=new WeakMap,DW=new WeakMap,OW=new WeakMap,kW=new WeakMap,AW=new WeakMap,jW=new WeakMap,MW=new WeakMap,NW=new WeakMap,PW=new WeakMap,FW=new WeakMap,IW=new WeakMap,LW=new WeakMap,t(Y,4,`button`,CW,RW,TW),t(Y,4,`hasFocus`,SW,RW,EW),t(Y,4,`name`,xW,RW,DW),t(Y,4,`library`,bW,RW,OW),t(Y,4,`variant`,yW,RW,kW),t(Y,4,`src`,vW,RW,AW),t(Y,4,`href`,_W,RW,jW),t(Y,4,`target`,gW,RW,MW),t(Y,4,`download`,hW,RW,NW),t(Y,4,`label`,mW,RW,PW),t(Y,4,`disabled`,pW,RW,FW),t(Y,4,`type`,fW,RW,IW),t(Y,4,`form`,dW,RW,LW),h(Y,RW),_(RW,`styles`,[yV,IU]),_(RW,`dependencies`,{"kk-icon":eU});var zW=n`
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
`,eG,tG,nG,rG,iG,aG,oG,sG,cG,lG,uG,dG,fG,pG,X,mG,hG,gG,_G,vG,yG,bG,xG,SG,CG,wG,TG=class e extends (pG=zV,fG=[wV(`[part~="base"]`)],dG=[wV(`.alert__countdown-elapsed`)],uG=[K({type:Boolean,reflect:!0})],lG=[K()],cG=[K({type:Boolean,reflect:!0})],sG=[K({reflect:!0})],oG=[K({reflect:!0})],aG=[K({type:Number})],iG=[K({type:String,reflect:!0})],rG=[SV()],nG=[SV()],tG=[OV(`open`,{waitUntilFirstUpdate:!0})],eG=[OV(`duration`)],pG){constructor(){super(...arguments),g(X,5,this),_(this,`autoHideTimeout`),_(this,`remainingTimeInterval`),_(this,`countdownAnimation`),_(this,`hasSlotController`,new lV(this,`icon`,`heading`,`action`)),_(this,`localize`,new cV(this)),_(this,`origemDoFoco`),y(this,mG,g(X,8,this)),g(X,11,this),y(this,hG,g(X,12,this)),g(X,15,this),y(this,gG,g(X,16,this,!1)),g(X,19,this),y(this,_G,g(X,20,this,``)),g(X,23,this),y(this,vG,g(X,24,this,!1)),g(X,27,this),y(this,yG,g(X,28,this,``)),g(X,31,this),y(this,bG,g(X,32,this,`primary`)),g(X,35,this),y(this,xG,g(X,36,this,1/0)),g(X,39,this),y(this,SG,g(X,40,this)),g(X,43,this),y(this,CG,g(X,44,this,this.duration)),g(X,47,this),y(this,wG,g(X,48,this,!1)),g(X,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await C1(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);PU(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await C1(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,FU(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,FU(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return x`
      <div
        part="base"
        class=${hV({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${vV(this.tema,this.variant)??`primary`}`]:!0})}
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
                class=${hV({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};X=e(pG),mG=new WeakMap,hG=new WeakMap,gG=new WeakMap,_G=new WeakMap,vG=new WeakMap,yG=new WeakMap,bG=new WeakMap,xG=new WeakMap,SG=new WeakMap,CG=new WeakMap,wG=new WeakMap,t(X,4,`base`,fG,TG,mG),t(X,4,`countdownElement`,dG,TG,hG),t(X,4,`open`,uG,TG,gG),t(X,4,`heading`,lG,TG,_G),t(X,4,`closable`,cG,TG,vG),t(X,4,`tema`,sG,TG,yG),t(X,4,`variant`,oG,TG,bG),t(X,4,`duration`,aG,TG,xG),t(X,4,`countdown`,iG,TG,SG),t(X,4,`remainingTime`,rG,TG,CG),t(X,4,`transicao`,nG,TG,wG),t(X,1,`handleOpenChange`,tG,TG),t(X,1,`handleDurationChange`,eG,TG),h(X,TG),_(TG,`styles`,[yV,dV,zW]),_(TG,`dependencies`,{"kk-icon-button":RW}),_(TG,`currentToastStack`),TG.define(`kk-alert`),uH.define(`kk-badge`);function EG(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var DG=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),EG(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,t.validity.valid?``:t.validationMessage===``?` `:t.validationMessage,t)}},OG=n`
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
`,kG=class extends zV{static styles=[yV,OG];localize=new cV(this);render(){return x`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}},AG=n`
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
`,jG,MG,NG,PG,FG,IG,LG,RG,zG,eK,tK,nK,rK,iK,aK,oK,sK,cK,lK,uK,dK,fK,pK,mK,hK,gK,_K,vK,yK,bK,xK,Z,SK,CK,wK,TK,EK,DK,OK,kK,AK,jK,MK,NK,PK,FK,IK,LK,RK,zK,eq,tq,nq,rq,iq,aq,oq,sq,cq,lq,Q=class extends (xK=zV,bK=[wV(`.button`)],yK=[SV()],vK=[SV()],_K=[K()],gK=[K({reflect:!0})],hK=[K({reflect:!0})],mK=[K({reflect:!0})],pK=[K({type:Boolean,reflect:!0})],fK=[K({type:Boolean,reflect:!0})],dK=[K({type:Boolean,reflect:!0})],uK=[K({type:Boolean,reflect:!0})],lK=[K({type:Boolean,reflect:!0})],cK=[K({type:Boolean,reflect:!0})],sK=[K({type:Boolean,reflect:!0})],oK=[K({type:Boolean,reflect:!0})],aK=[K()],iK=[K()],rK=[K()],nK=[K()],tK=[K()],eK=[K()],zG=[K()],RG=[K()],LG=[K({attribute:`formaction`})],IG=[K({attribute:`formenctype`})],FG=[K({attribute:`formmethod`})],PG=[K({attribute:`formnovalidate`,type:Boolean})],NG=[K({attribute:`formtarget`})],MG=[OV(`disabled`,{waitUntilFirstUpdate:!0})],jG=[OV(`loading`,{waitUntilFirstUpdate:!0})],xK){constructor(){super(...arguments),g(Z,5,this),_(this,`formControlController`,new cW(this,{assumeInteractionOn:[`click`]})),_(this,`hasSlotController`,new lV(this,`[default]`,`prefix`,`suffix`)),_(this,`localize`,new cV(this)),y(this,SK,g(Z,8,this)),g(Z,11,this),y(this,CK,g(Z,12,this,!1)),g(Z,15,this),y(this,wK,g(Z,16,this,!1)),g(Z,19,this),y(this,TK,g(Z,20,this,``)),g(Z,23,this),y(this,EK,g(Z,24,this,``)),g(Z,27,this),y(this,DK,g(Z,28,this,`default`)),g(Z,31,this),y(this,OK,g(Z,32,this,`medium`)),g(Z,35,this),y(this,kK,g(Z,36,this,!1)),g(Z,39,this),y(this,AK,g(Z,40,this,!1)),g(Z,43,this),y(this,jK,g(Z,44,this,!1)),g(Z,47,this),y(this,MK,g(Z,48,this,!1)),g(Z,51,this),y(this,NK,g(Z,52,this,!1)),g(Z,55,this),y(this,PK,g(Z,56,this,!1)),g(Z,59,this),y(this,FK,g(Z,60,this,!1)),g(Z,63,this),y(this,IK,g(Z,64,this,!1)),g(Z,67,this),y(this,LK,g(Z,68,this,`button`)),g(Z,71,this),y(this,RK,g(Z,72,this,``)),g(Z,75,this),y(this,zK,g(Z,76,this,``)),g(Z,79,this),y(this,eq,g(Z,80,this,``)),g(Z,83,this),y(this,tq,g(Z,84,this)),g(Z,87,this),y(this,nq,g(Z,88,this,`noreferrer noopener`)),g(Z,91,this),y(this,rq,g(Z,92,this)),g(Z,95,this),y(this,iq,g(Z,96,this)),g(Z,99,this),y(this,aq,g(Z,100,this)),g(Z,103,this),y(this,oq,g(Z,104,this)),g(Z,107,this),y(this,sq,g(Z,108,this)),g(Z,111,this),y(this,cq,g(Z,112,this)),g(Z,115,this),y(this,lq,g(Z,116,this)),g(Z,119,this)}get validity(){return this.isButton()?this.button.validity:lW}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),EG(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=vV(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?zU`a`:zU`button`;return tW`
      <${r}
        part="base"
        class=${hV({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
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
        ${this.swipe?tW`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?tW`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:tW`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?tW` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?tW`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};Z=e(xK),SK=new WeakMap,CK=new WeakMap,wK=new WeakMap,TK=new WeakMap,EK=new WeakMap,DK=new WeakMap,OK=new WeakMap,kK=new WeakMap,AK=new WeakMap,jK=new WeakMap,MK=new WeakMap,NK=new WeakMap,PK=new WeakMap,FK=new WeakMap,IK=new WeakMap,LK=new WeakMap,RK=new WeakMap,zK=new WeakMap,eq=new WeakMap,tq=new WeakMap,nq=new WeakMap,rq=new WeakMap,iq=new WeakMap,aq=new WeakMap,oq=new WeakMap,sq=new WeakMap,cq=new WeakMap,lq=new WeakMap,t(Z,4,`button`,bK,Q,SK),t(Z,4,`hasFocus`,yK,Q,CK),t(Z,4,`invalid`,vK,Q,wK),t(Z,4,`title`,_K,Q,TK),t(Z,4,`tema`,gK,Q,EK),t(Z,4,`variant`,hK,Q,DK),t(Z,4,`size`,mK,Q,OK),t(Z,4,`caret`,pK,Q,kK),t(Z,4,`disabled`,fK,Q,AK),t(Z,4,`loading`,dK,Q,jK),t(Z,4,`outline`,uK,Q,MK),t(Z,4,`pill`,lK,Q,NK),t(Z,4,`circle`,cK,Q,PK),t(Z,4,`swipe`,sK,Q,FK),t(Z,4,`expand`,oK,Q,IK),t(Z,4,`type`,aK,Q,LK),t(Z,4,`name`,iK,Q,RK),t(Z,4,`value`,rK,Q,zK),t(Z,4,`href`,nK,Q,eq),t(Z,4,`target`,tK,Q,tq),t(Z,4,`rel`,eK,Q,nq),t(Z,4,`download`,zG,Q,rq),t(Z,4,`form`,RG,Q,iq),t(Z,4,`formAction`,LG,Q,aq),t(Z,4,`formEnctype`,IG,Q,oq),t(Z,4,`formMethod`,FG,Q,sq),t(Z,4,`formNoValidate`,PG,Q,cq),t(Z,4,`formTarget`,NG,Q,lq),t(Z,1,`handleDisabledChange`,MG,Q),t(Z,1,`handleLoadingChange`,jG,Q),h(Z,Q),_(Q,`styles`,[yV,dV,AG]),_(Q,`dependencies`,{"kk-icon":eU,"kk-spinner":kG}),Q.define(`kk-button`);var uq=n`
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
`,dq,fq,pq,mq,hq,gq,_q,vq,yq,bq,xq,Sq,Cq,wq=class extends (_q=zV,gq=[wV(`.dialog`)],hq=[K({type:Boolean,reflect:!0})],mq=[K({reflect:!0})],pq=[K({attribute:`no-header`,type:Boolean,reflect:!0})],fq=[K({attribute:`has-form`,type:Boolean,reflect:!0})],dq=[OV(`open`,{waitUntilFirstUpdate:!0})],_q){constructor(){super(...arguments),g(vq,5,this),_(this,`hasSlotController`,new lV(this,`footer`)),_(this,`localize`,new cV(this)),y(this,yq,g(vq,8,this)),g(vq,11,this),y(this,bq,g(vq,12,this,!1)),g(vq,15,this),y(this,xq,g(vq,16,this,``)),g(vq,19,this),y(this,Sq,g(vq,20,this,!1)),g(vq,23,this),y(this,Cq,g(vq,24,this,!1)),g(vq,27,this),_(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return x`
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
    `}};vq=e(_q),yq=new WeakMap,bq=new WeakMap,xq=new WeakMap,Sq=new WeakMap,Cq=new WeakMap,t(vq,4,`dialog`,gq,wq,yq),t(vq,4,`open`,hq,wq,bq),t(vq,4,`label`,mq,wq,xq),t(vq,4,`noHeader`,pq,wq,Sq),t(vq,4,`hasForm`,fq,wq,Cq),t(vq,1,`handleOpenChange`,dq,wq),h(vq,wq),_(wq,`styles`,[yV,uq]),_(wq,`dependencies`,{"kk-icon-button":RW}),wq.define(`kk-dialog`),eU.define(`kk-icon`),RW.define(`kk-icon-button`);var Tq=n`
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
`;(class extends zV{static styles=[yV,Tq];static dependencies={"kk-icon":eU};localize=new cV(this);render(){return x`
      <div
        part="base"
        class=${hV({signature:!0,"signature--rtl":this.localize.dir()===`rtl`})}
      >
        <kk-icon part="cat" class="signature__cat" name="gato-na-linha"></kk-icon>
        <p part="note" class="signature__note"><slot></slot></p>
      </div>
    `}}).define(`kk-signature`),kG.define(`kk-spinner`);var Eq=n`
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
`,Dq=pV(class extends mV{constructor(e){if(super(e),e.type!==fV.PROPERTY&&e.type!==fV.ATTRIBUTE&&e.type!==fV.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(e.strings!==void 0)throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===dt||t===S)return t;let n=e.element,r=e.name;if(e.type===fV.PROPERTY){if(t===n[r])return dt}else if(e.type===fV.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return dt}else if(e.type===fV.ATTRIBUTE&&n.getAttribute(r)===t+``)return dt;return pH(e),t}}),Oq=n`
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
`,kq,Aq,jq,Mq,Nq,Pq,Fq,Iq,Lq,Rq,zq,eJ,tJ,nJ,rJ,$,iJ,aJ,oJ,sJ,cJ,lJ,uJ,dJ,fJ,pJ,mJ,hJ=class extends (rJ=zV,nJ=[wV(`input[type="checkbox"]`)],tJ=[SV()],eJ=[K()],zq=[K()],Rq=[K()],Lq=[K({reflect:!0})],Iq=[K({type:Boolean,reflect:!0})],Fq=[K({type:Boolean,reflect:!0})],Pq=[EV(`checked`)],Nq=[K({reflect:!0,converter:nW})],Mq=[K({type:Boolean,reflect:!0})],jq=[K({attribute:`help-text`})],Aq=[OV([`checked`,`value`],{waitUntilFirstUpdate:!0})],kq=[OV(`disabled`,{waitUntilFirstUpdate:!0})],rJ){constructor(){super(...arguments),g($,5,this),_(this,`validade`,new DG(this,{interacaoEm:[`kk-input`]})),_(this,`hasSlotController`,new lV(this,`help-text`)),y(this,iJ,g($,8,this)),g($,11,this),y(this,aJ,g($,12,this,!1)),g($,15,this),y(this,oJ,g($,16,this,``)),g($,19,this),y(this,sJ,g($,20,this,``)),g($,23,this),y(this,cJ,g($,24,this)),g($,27,this),y(this,lJ,g($,28,this,`medium`)),g($,31,this),y(this,uJ,g($,32,this,!1)),g($,35,this),y(this,dJ,g($,36,this,!1)),g($,39,this),_(this,`defaultChecked`,g($,52,this,!1)),g($,55,this),y(this,fJ,g($,40,this,``)),g($,43,this),y(this,pJ,g($,44,this,!1)),g($,47,this),y(this,mJ,g($,48,this,``)),g($,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return x`
      <div
        class=${hV({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${hV({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${D(this.value)}
            .checked=${Dq(this.checked)}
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
    `}};$=e(rJ),iJ=new WeakMap,aJ=new WeakMap,oJ=new WeakMap,sJ=new WeakMap,cJ=new WeakMap,lJ=new WeakMap,uJ=new WeakMap,dJ=new WeakMap,fJ=new WeakMap,pJ=new WeakMap,mJ=new WeakMap,t($,4,`input`,nJ,hJ,iJ),t($,4,`hasFocus`,tJ,hJ,aJ),t($,4,`title`,eJ,hJ,oJ),t($,4,`name`,zq,hJ,sJ),t($,4,`value`,Rq,hJ,cJ),t($,4,`size`,Lq,hJ,lJ),t($,4,`disabled`,Iq,hJ,uJ),t($,4,`checked`,Fq,hJ,dJ),t($,4,`form`,Nq,hJ,fJ),t($,4,`required`,Mq,hJ,pJ),t($,4,`helpText`,jq,hJ,mJ),t($,1,`handleStateChange`,Aq,hJ),t($,1,`handleDisabledChange`,kq,hJ),t($,5,`defaultChecked`,Pq,hJ),h($,hJ),_(hJ,`styles`,[yV,Oq,Eq]),_(hJ,`formAssociated`,!0),hJ.define(`kk-switch`);async function gJ(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{Et(n(a,i,o),i)};return o(),i.ask(t)}var _J=`instalar-ios`,vJ=`instalar`,yJ=e=>({type:`paragraph`,parts:[{text:e}]}),bJ=(...e)=>({type:`paragraph`,parts:e.map((e,t)=>({text:e,strong:t%2==1})).filter(e=>e.text!==``)}),xJ=e=>({type:`heading`,text:e}),SJ=(...e)=>({type:`list`,items:e.map(e=>[{text:e}])}),CJ=`Última atualização: janeiro de 2027`,wJ=[{id:`termos`,title:`Termos de Uso`,icon:`file-text`,subtitle:CJ,blocks:[xJ(`1. Aceitação dos termos`),yJ(`Ao instalar, abrir ou usar o aplicativo Kobi Jogos, você concorda com estes Termos de Uso. Se não concordar com alguma parte deles, não use o aplicativo.`),xJ(`2. O que é o aplicativo`),yJ(`O Kobi Jogos é uma coleção de jogos que roda inteira no aparelho de quem joga. Ele é gratuito, não pede conta, não mostra anúncio e não depende de servidor nenhum depois da primeira abertura.`),xJ(`3. As partidas`),yJ(`As partidas, os melhores tempos e as opções de cada jogo ficam guardados só no navegador deste aparelho. Limpar os dados do navegador, ou usar o botão de apagar do Sobre, os remove, e não há cópia em outro lugar.`),xJ(`4. Uso permitido`),yJ(`O aplicativo é para o uso pessoal e de lazer. Não é permitido:`),SJ(`Copiar, redistribuir ou vender o aplicativo ou partes dele;`,`Usar o aplicativo, o nome ou a marca para fins comerciais sem autorização;`,`Tentar alterar o funcionamento do aplicativo para prejudicar outras pessoas.`),xJ(`5. Limitação de responsabilidade`),bJ(`O aplicativo é oferecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei. O autor não responde por partidas perdidas pela limpeza do navegador ou pela troca de aparelho.`),xJ(`6. Alterações nos termos`),yJ(`Estes termos podem mudar com versões novas do aplicativo. A data no topo diz quando foi a última mudança.`),xJ(`7. Lei aplicável`),yJ(`Estes termos seguem a legislação brasileira.`),xJ(`8. Contato`),yJ(`As dúvidas vão pelo contato indicado na tela "Sobre" do aplicativo.`),{type:`see`,documents:[`privacidade`,`licenca`]}]},{id:`privacidade`,title:`Política de Privacidade`,icon:`shield-lock`,subtitle:CJ,blocks:[xJ(`1. Nada sai do aparelho`),bJ(`O Kobi Jogos `,`não coleta dado pessoal nenhum`,`. Não há conta, cadastro, anúncio, medição de uso nem rastreador.`),xJ(`2. O que fica guardado`),yJ(`O aplicativo guarda no navegador deste aparelho só o que ele precisa para funcionar:`),SJ(`A partida que ficou no meio, para continuar de onde parou;`,`Os melhores tempos e pontos de cada jogo;`,`A foto que você escolher para o Quebra-cabeça, recortada e diminuída, até trocá-la ou apagar as partidas;`,`As opções de cada jogo, o tema claro ou escuro e as escolhas de acessibilidade.`),yJ(`O aplicativo não envia nada disso a lugar algum.`),xJ(`3. Conexão com a internet`),yJ(`A internet só é usada para baixar o próprio aplicativo e as versões novas dele. Os jogos não buscam nada fora do aparelho.`),xJ(`4. Compartilhar`),yJ(`O botão Compartilhar abre a folha do próprio aparelho com um texto curto: o nome do jogo, o resultado (quando é o do fim da partida) e o endereço do aplicativo. Ele só sai se você escolher para quem mandar, e o Kobi Jogos não fica sabendo de nada.`),xJ(`5. Como apagar`),yJ(`No Sobre, o botão "Apagar as partidas e os recordes" remove tudo o que os jogos guardaram. Limpar os dados do site no navegador remove também o tema e a acessibilidade.`),xJ(`6. Lei Geral de Proteção de Dados`),yJ(`Como nada do que fica guardado sai do seu aparelho, não há o que pedir, corrigir ou transferir. As dúvidas vão pelo contato do Sobre.`),xJ(`7. Alterações nesta política`),yJ(`A data no topo diz quando esta política mudou pela última vez.`),{type:`see`,documents:[`termos`,`terceiros`]}]},{id:`terceiros`,title:`Direitos de Terceiros`,icon:`users`,subtitle:CJ,blocks:[yJ(`Os jogos do Kobi Jogos são todos da casa: as regras, os nomes, os desenhos e os textos foram escritos aqui. Esta página reconhece os programas de terceiros sobre os quais o aplicativo é construído.`),xJ(`1. Software de código aberto`),{type:`table`,columns:[`Biblioteca`,`Licença`],rows:[[`Lit`,`BSD-3-Clause`],[`Shoelace (base dos componentes de interface)`,`MIT`],[`Tabler (partes de componentes de interface)`,`MIT`],[`Vite (ferramenta de build)`,`MIT`],[`vite-plugin-pwa e Workbox (service worker)`,`MIT`]]},yJ(`Os avisos de copyright e os textos completos das licenças estão no arquivo AVISOS-DE-TERCEIROS.md, publicado junto do aplicativo.`),xJ(`2. Ícones e fontes`),bJ(`Os ícones e os desenhos das peças, das cartas e dos bichos são do conjunto `,`Tabler Icons`,` (MIT, © Paweł Kuna). A letra é a `,`Noto Sans`,` (SIL Open Font License 1.1, © The Noto Project Authors), servida pelo próprio aplicativo.`),{type:`see`,documents:[`licenca`,`termos`]}]},{id:`licenca`,title:`Licença`,icon:`copyright`,subtitle:`© 2026 Luiz Marin. Todos os direitos reservados.`,blocks:[bJ(`O aplicativo `,`Kobi Jogos`,` — os jogos, o código-fonte, o desenho, a marca e os textos — é `,`software proprietário`,`, de titularidade de Luiz Marin.`),xJ(`1. Uso permitido`),bJ(`Quem instala recebe o direito `,`gratuito, pessoal e intransferível`,` de jogar, nos termos dos Termos de Uso. Nenhuma licença de código aberto é concedida.`),xJ(`2. Restrições`),yJ(`Sem autorização por escrito do titular, não é permitido:`),SJ(`Copiar, reproduzir ou redistribuir o aplicativo ou partes dele;`,`Vender, alugar ou cobrar pelo acesso ao aplicativo;`,`Modificar, adaptar ou criar obras derivadas;`,`Remover ou alterar os avisos de direitos autorais.`),xJ(`3. Materiais de terceiros`),yJ(`As bibliotecas, os ícones e a letra de terceiros têm direitos e licenças próprios, descritos em Direitos de Terceiros.`),xJ(`4. Isenção de garantias`),bJ(`O aplicativo é fornecido `,`"no estado em que se encontra"`,`, sem garantias além das previstas em lei.`),{type:`see`,documents:[`terceiros`,`termos`]}]}],TJ=new Map(wJ.map(e=>[e.id,e])),EJ=new Set([`jogos_tema`,`jogos_acessibilidade`,`jogos_idioma`]);async function DJ(){if(!await function(e,t){return gJ(t.titulo,!1,n=>x`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}(E.acoes,{titulo:E.sobre.apagarTitulo,texto:E.sobre.apagarTexto,rotuloConfirmar:E.acoes.excluir,variante:`danger`}))return;let e=Array.from({length:localStorage.length},(e,t)=>localStorage.key(t)??``);for(let t of e)t.startsWith(`jogos_`)&&!EJ.has(t)&&localStorage.removeItem(t);pa(E.sobre.apagado),Mt()}function OJ(e){let{kind:t,id:n}=e.detail;t===`action`&&function(e,t){return e===vJ?(Rt(),!0):e===_J&&(gJ(t.instalarIos,void 0,e=>x`
      <p>${t.textoIos}</p>
      <kk-button slot="footer" variant="primary" @click=${()=>e(void 0)}>
        ${t.fechar}
      </kk-button>
    `),!0)}(n,{...E.instalacao,fechar:E.acoes.fechar})||(t===`document`?b(`sobre/${n}`):t===`notice`?b(`ajustes`):n===`atalho`?location.assign(uz):n===`apagar`&&DJ())}function kJ(e){let t=e===void 0?void 0:function(e){return TJ.get(e)}(e);return t===void 0?{cabecalho:{titulo:E.modulos.sobre,voltarPara:`home`},conteudo:function(){var e;let t=[...(e=E.instalacao,[...typeof navigator<`u`&&(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)?[{id:_J,icon:`brand-apple`,label:e.instalarIos}]:[],...Lt()?[{id:vJ,icon:`download`,label:e.instalar}]:[]]),...fz()?[{id:`atalho`,icon:`device-mobile`,label:E.instalacao.atalho}]:[],{id:`apagar`,icon:`trash`,label:E.sobre.apagarPartidas,danger:!0}];return C`<kk-about
    name=${E.app.nome}
    version=${`2.0.25`}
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
    .documents=${wJ}
    @kk-about-select=${OJ}
  ></kk-about>`}()}:{cabecalho:{titulo:t.title,voltarPara:`sobre`},conteudo:function(e){return C`<kk-about .document=${e} .documents=${wJ} @kk-about-select=${OJ}></kk-about>`}(t)}}fe(`./ui`);var AJ=document.querySelector(`#app`),jJ={modulo:`home`,args:[],query:new URLSearchParams},MJ=()=>cz.find(e=>e.id===jJ.modulo);function NJ(){let e=document.querySelector(`.barra, .jg__topo, .jg__capa`);e!==null&&document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,getComputedStyle(e).backgroundColor)}function PJ(){if(AJ===null)return;let e=MJ();if(document.documentElement.dataset.modulo=e===void 0?jJ.modulo:`jogo`,e!==void 0){document.title=`${e.nome} — Kobi Jogos`,br(C`${Pr(`${jJ.modulo}/${jJ.args[0]??``}`,e.tela(jJ.args[0],IJ))}`,AJ);return}let{cabecalho:t,conteudo:n}=function(){switch(jJ.modulo){case`home`:return{cabecalho:{titulo:E.app.nome},conteudo:vz()};case`sobre`:return kJ(jJ.args[0]);case`ajustes`:return{cabecalho:{titulo:E.modulos.ajustes,voltarPara:`home`},conteudo:ma()};default:return{cabecalho:{titulo:E.erro.naoEncontrado,voltarPara:`home`},conteudo:Nt()}}}();document.title=jJ.modulo===`home`?`Kobi Jogos`:`${t.titulo} — Kobi Jogos`,br(C`${Pr(jJ.modulo,mz(t,n,IJ))}`,AJ),NJ()}var FJ=!1;function IJ(){FJ||(FJ=!0,requestAnimationFrame(()=>{FJ=!1,PJ()}))}function LJ(){(function(){{let e=`pt-BR`;(function(e){ui(e),function(e){zi(e)}(e)})(e),document.documentElement.dir=function(e){let{lingua:t,escrita:n}=ri(e);return n===``?ai.has(t)?`rtl`:`ltr`:oi.has(n)?`rtl`:`ltr`}(e),document.documentElement.lang=e;try{localStorage.setItem(`jogos_idioma`,e)}catch{}}})(),AJ!==null&&(AJ.removeAttribute(`aria-busy`),function(e){jt=e}(PJ),function(e,t){let n=!0;(function(e){addEventListener(`hashchange`,()=>e(ae())),e(ae())})(t=>{e(t),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1})}(e=>{jJ=e;for(let e of cz)e.esquecer();PJ(),NJ()}),document.addEventListener(`keydown`,e=>{jJ.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&MJ()?.tecla?.(e.key,IJ)&&e.preventDefault()}),document.addEventListener(`keyup`,e=>MJ()?.teclaSolta?.(e.key)),setInterval(()=>{document.hidden||jJ.args[0]!==`jogar`||MJ()?.bater?.()&&IJ()},1e3),function(e){return Ft.add(e),()=>Ft.delete(e)}(IJ),function(e){let t=()=>{dz=!0,e()};addEventListener(`appinstalled`,()=>{t(),pa(E.instalacao.instalou)}),navigator.getInstalledRelatedApps?.().then(e=>{e.length>0&&t()}).catch(()=>void 0)}(IJ),function(){let e=ha({onNeedRefresh(){(function(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),da(`primary`,n,` ${e.texto} `,r).toast()})(E.atualizacao,()=>{e(!0)})}})}(),navigator.storage?.persist?.().catch(()=>!1))}location.hash===``&&b(`home`);try{LJ()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{yz as n,aV as t};