(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`jogos`,displayName:`Kobi Jogos`,apiEndpoint:``,themeColor:`#b3201f`,targets:[`pwa`],features:{kobijong:!0,sudoku:!0,bicharada:!0,sombra:!0,carimbo:!0,espelhos:!0,fios:!0,sonar:!0,blocos:!0,toupeiras:!0,cobrinha:!0,memoria:!0,dobradinha:!0,minas:!0,sobre:!0}}),n=Symbol.for(`kobi.basePath`),r=globalThis;function i(e){r[n]=e}function a(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function o(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}function s(e){addEventListener(`hashchange`,()=>e(a())),e(a())}var c={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function l(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,c[e]),n.append(r,...t),document.body.append(n),n}function u(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),l(`primary`,n,` ${e.texto} `,r).toast()}var d=globalThis,f=d.ShadowRoot&&(d.ShadyCSS===void 0||d.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,p=Symbol(),m=new WeakMap,ee=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==p)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(f&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=m.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&m.set(t,e))}return e}toString(){return this.cssText}},te=e=>new ee(typeof e==`string`?e:e+``,void 0,p),ne=(e,t)=>{if(f)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=d.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},re=f?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return te(t)})(e):e,{is:ie,defineProperty:ae,getOwnPropertyDescriptor:oe,getOwnPropertyNames:se,getOwnPropertySymbols:ce,getPrototypeOf:le}=Object,ue=globalThis,de=ue.trustedTypes,fe=de?de.emptyScript:``,pe=ue.reactiveElementPolyfillSupport,me=(e,t)=>e,he={toAttribute(e,t){switch(t){case Boolean:e=e?fe:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ge=(e,t)=>!ie(e,t),_e={attribute:!0,type:String,converter:he,reflect:!1,useDefault:!1,hasChanged:ge};Symbol.metadata??=Symbol(`metadata`),ue.litPropertyMetadata??=new WeakMap;var h=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=_e){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ae(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=oe(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??_e}static _$Ei(){if(this.hasOwnProperty(me(`elementProperties`)))return;let e=le(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(me(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(me(`properties`))){let e=this.properties,t=[...se(e),...ce(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(re(e))}else e!==void 0&&t.push(re(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ne(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?he:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?he:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ge)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};h.elementStyles=[],h.shadowRootOptions={mode:`open`},h[me(`elementProperties`)]=new Map,h[me(`finalized`)]=new Map,pe?.({ReactiveElement:h}),(ue.reactiveElementVersions??=[]).push(`2.1.2`);var ve=globalThis,ye=e=>e,be=ve.trustedTypes,xe=be?be.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Se=`$lit$`,g=`lit$${Math.random().toFixed(9).slice(2)}$`,Ce=`?`+g,we=`<${Ce}>`,_=document,Te=()=>_.createComment(``),Ee=e=>e===null||typeof e!=`object`&&typeof e!=`function`,De=Array.isArray,Oe=e=>De(e)||typeof e?.[Symbol.iterator]==`function`,ke=`[ 	
\f\r]`,Ae=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,je=/-->/g,Me=/>/g,v=RegExp(`>|${ke}(?:([^\\s"'>=/]+)(${ke}*=${ke}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),Ne=/'/g,Pe=/"/g,Fe=/^(?:script|style|textarea|title)$/i,Ie=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),y=Ie(1),b=Ie(2),x=Symbol.for(`lit-noChange`),S=Symbol.for(`lit-nothing`),Le=new WeakMap,C=_.createTreeWalker(_,129);function Re(e,t){if(!De(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return xe===void 0?t:xe.createHTML(t)}var ze=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ae;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Ae?c[1]===`!--`?o=je:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=v):(Fe.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=v):o=Me:o===v?c[0]===`>`?(o=i??Ae,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?v:c[3]===`"`?Pe:Ne):o===Pe||o===Ne?o=v:o===je||o===Me?o=Ae:(o=v,i=void 0);let d=o===v&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ae?n+we:l>=0?(r.push(s),n.slice(0,l)+Se+n.slice(l)+g+d):n+g+(l===-2?t:d)}return[Re(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Be=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ze(t,n);if(this.el=e.createElement(l,r),C.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=C.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Se)){let t=u[o++],n=i.getAttribute(e).split(g),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?We:r[1]===`?`?Ge:r[1]===`@`?Ke:Ue}),i.removeAttribute(e)}else e.startsWith(g)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Fe.test(i.tagName)){let e=i.textContent.split(g),t=e.length-1;if(t>0){i.textContent=be?be.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Te()),C.nextNode(),c.push({type:2,index:++a});i.append(e[t],Te())}}}else if(i.nodeType===8){if(i.data===Ce)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(g,e+1))!==-1;)c.push({type:7,index:a}),e+=g.length-1}}a++}}static createElement(e,t){let n=_.createElement(`template`);return n.innerHTML=e,n}};function w(e,t,n=e,r){if(t===x)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Ee(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=w(e,i._$AS(e,t.values),i,r)),t}var Ve=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??_).importNode(t,!0);C.currentNode=r;let i=C.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new He(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new qe(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=C.nextNode(),a++)}return C.currentNode=_,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},He=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=w(this,e,t),Ee(e)?e===S||e==null||e===``?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==x&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Oe(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==S&&Ee(this._$AH)?this._$AA.nextSibling.data=e:this.T(_.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Be.createElement(Re(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Ve(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Le.get(e.strings);return t===void 0&&Le.set(e.strings,t=new Be(e)),t}k(t){De(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Te()),this.O(Te()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ye(e).nextSibling;ye(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ue=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=S}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=w(this,e,t,0),a=!Ee(e)||e!==this._$AH&&e!==x,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=w(this,r[n+o],t,o),s===x&&(s=this._$AH[o]),a||=!Ee(s)||s!==this._$AH[o],s===S?e=S:e!==S&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},We=class extends Ue{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}},Ge=class extends Ue{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==S)}},Ke=class extends Ue{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=w(this,e,t,0)??S)===x)return;let n=this._$AH,r=e===S&&n!==S||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==S&&(n===S||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},qe=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){w(this,e)}},Je={M:Se,P:g,A:Ce,C:1,L:ze,R:Ve,D:Oe,V:w,I:He,H:Ue,N:Ge,U:Ke,B:We,F:qe};(0,ve.litHtmlPolyfillSupport)?.(Be,He),(ve.litHtmlVersions??=[]).push(`3.3.3`);var Ye=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new He(t.insertBefore(Te(),e),e,void 0,n??{})}return i._$AI(e),i},Xe=globalThis,Ze=class extends h{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ye(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};Ze._$litElement$=!0,Ze.finalized=!0,Xe.litElementHydrateSupport?.({LitElement:Ze}),(0,Xe.litElementPolyfillSupport)?.({LitElement:Ze}),(Xe.litElementVersions??=[]).push(`4.2.2`);var Qe={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},$e=e=>(...t)=>({_$litDirective$:e,values:t}),et=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:tt}=Je,nt={},rt=(e,t=nt)=>e._$AH=t,it=$e(class extends et{constructor(){super(...arguments),this.key=S}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(rt(e),this.key=t),n}}),at=`modulepreload`,ot=function(e,t){return new URL(e,t).href},st={},ct={},lt=function(e){return e.pathname.endsWith(`.css`)},ut=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},dt=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))},i=function(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)},a,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=e(t.map(e=>{e=ot(e,n);let t=i(e),r=lt(t);return ut(st,t.href,()=>{if(a===void 0){a={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];a.all.add(n.href),n.rel===`stylesheet`&&a.styles.add(n.href)}}let e=r?a.styles:a.all,n=r?ct[t.href]:void 0;if(!n&&e.has(t.href))return;let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:at,r||(i.as=`script`),i.crossOrigin=``,i.href=t.href,s&&i.setAttribute(`nonce`,s),n&&delete ct[t.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),r)return new Promise((e,n)=>{let r=a=>{i.removeEventListener(`load`,r),i.removeEventListener(`error`,r),a.type===`error`?(ct[t.href]=i,n(Error(`Unable to preload CSS for ${t}`))):e(a)};i.addEventListener(`load`,r),i.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ft=`false`,pt=`false`,mt=ft===`true`,ht=pt===`true`;function gt(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,mt||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await dt(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!ht){if(mt)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}var _t={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Vers\xE3o ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`V\xE1 para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} op\xE7\xF5es selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do c\xF3digo.`,page:e=>`P\xE1gina ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cart\xF5es selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}\u2013${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} n\xE3o tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posi\xE7\xE3o ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posi\xE7\xE3o ${t} de ${n}. Use as setas para mover, Espa\xE7o para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posi\xE7\xE3o ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`m\xEDnimo ${e}, m\xE1ximo ${t}, \xFAltimo ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,valueMissing:`Preencha este campo.`,yes:`Sim`},vt={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}\u2013${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,valueMissing:`Please fill out this field.`,yes:`Yes`};function T(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function yt(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${T(t)}T${n}:${r}`}function bt(e=new Date){return T(e).slice(0,7)}function xt(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return T(new Date(n,r-1,i+t))}function St(e,t){return new Date(e,t,0).getDate()}function Ct(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),St(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function wt(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Tt(e,t){return xt(e,-((wt(e)-t+7)%7))}function Et(e,t){let n=Tt(e,t);return Array.from({length:7},(e,t)=>xt(n,t))}var Dt=1;function Ot(e,t){let n=T(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Et(n,Dt);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=bt(t);return{de:`${e}-01`,ate:Ct(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var kt=[`pt-BR`,`en`,`es-ES`];function At(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function jt(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=kt.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=At(e);return kt.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var Mt={decimal:`,`,milhar:`.`};function Nt(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var Pt=[`B`,`KB`,`MB`,`GB`,`TB`];function Ft(e,t=Mt){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),Pt.length-1),r=n===0?0:1;return`${Nt(e/1024**n,r,r,t)} ${Pt[n]}`}var It=`\xA0`;function Lt(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function Rt(e,t){return`${e}${It}${t}`}var zt=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Bt=(e,t)=>`${e}:${t}`,Vt=e=>e%12||12,Ht=(e,t)=>(n,r)=>`${Vt(n)}:${r}${It}${n<12?e:t}`,Ut=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,Wt={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:zt,entreDataEHora:`, `,hora12:Ht(`AM`,`PM`),hora24:zt,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Ut(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} \u2013 ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Lt},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Ht(`AM`,`PM`),entreDataEHora:`, `,hora12:Ht(`AM`,`PM`),hora24:zt,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Ut(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} \u2013 ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${It}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:Rt},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Bt,entreDataEHora:`, `,hora12:Ht(`a.${It}m.`,`p.${It}m.`),hora24:Bt,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Ut(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}\u2013${t} ${n} ${r}`}};function Gt(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function Kt(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var qt=e=>e===void 0||e===0||Number.isNaN(e),Jt=e=>(wt(e)+6)%7,Yt=class{constructor(e){this.c=e}c;decimal(e,t,n){return Nt(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Nt(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Ft(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Nt(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(Jt(e)+1)}inicialDe(e){return this.inicial(Jt(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=Kt(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return qt(e)?``:this.dataDeISO(T(e))}diaMes(e){if(e===void 0||e===``)return``;let t=Kt(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(qt(e))return``;let t=yt(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=Gt(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=Gt(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=Gt(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return qt(e)?``:this.comMes(T(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=Gt(e),[a,o,s]=Gt(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} \u2013 ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(T(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=Ot(`semana`,t);return this.faixa(e,n)}let[n,r]=Gt(T(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Xt=new Map;function Zt(e){let t=jt(e),n=Xt.get(t);return n===void 0&&(n=new Yt(Wt[t]),Xt.set(t,n)),n}Zt(`pt-BR`);var Qt={pt:()=>dt(()=>import(`./pt-BR.KSNNHFU6-Cz_9N71t.js`),[],import.meta.url),en:()=>dt(()=>import(`./en.JTZGPPG5-mn4ANYOv.js`),[],import.meta.url),es:()=>dt(()=>import(`./es-ES.UR632WR7-D-MYGx8n.js`),[],import.meta.url)},$t=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,en=(()=>{let e=new Map;return $t.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,$t.split(`|`).indexOf(`|`)),e})(),E={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},tn=2097152,nn={es:{ñ:[`n`,1]}},rn={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},an={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},on=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,sn=`ءأؤإئا`,cn=`αβγδεζηθικλμνξοπρστυφχψω`,ln=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),un=`ぁぃぅぇぉっゃゅょゎゕゖ`,dn=`あいうえおつやゆよわかけ`,fn=e=>e!==e.toLowerCase();function pn(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var mn=e=>/\p{M}/u.test(e);function hn(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=nn[t]??{},s=(e,t)=>e*tn+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!fn(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(E.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(E.Digito,65536+pn(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(pn(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(E.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(E.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(E.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(E.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(E.Ideograma,65536+r));continue}let f=on.indexOf(i);if(f>=0){c(s(E.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=sn.indexOf(t);t===`آ`?(c(s(E.Arabe,1575),0),c(s(E.Arabe,1575),sn.indexOf(`ا`))):e>=0?c(s(E.Arabe,1575),e):c(s(E.Arabe,r));continue}let p=en.get(t);if(p!==void 0){c(s(E.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(mn).map(e=>e.codePointAt(0)??0),ne=m.filter(e=>!mn(e)),re=te.reduce((e,t)=>e*1024+(t&1023),0);if(ne.length===0)for(let e of te)l(e);else ne.forEach((t,n)=>{let r=n===0?re:0,i=a+ee,l=gn(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function gn(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(E.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(E.Digito,65536+pn(i))];let a=n[e];if(a!==void 0)return[t(E.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=rn[e];if(o!==void 0)return[t(E.Latina,(o.charCodeAt(0)-97)*4)+3];let s=an[e];if(s!==void 0)return[...s].map(e=>t(E.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(E.Latina,4096+i)];let c=cn.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(E.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(E.Grega,4096+i)];let l=on.indexOf(e);if(l>=0)return[t(E.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(E.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(E.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(E.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=ln.get(i);if(a===void 0)return[t(E.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=un.indexOf(n);return i>=0&&(n=dn[i]??n),[t(E.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(E.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(E.Simbolo,i)]:[t(E.Outra,i)]}var _n=new Map;function vn(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=_n.get(n);return r===void 0&&(_n.size>2e4&&_n.clear(),r=hn(e,t),_n.set(n,r)),r}function yn(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function bn(e,t){return e<t?-1:+(e>t)}function xn(e,t,n,r={}){let{lingua:i}=At(jt(e)),a={lingua:i,numerico:r.numerico===!0},o=vn(t,a),s=vn(n,a);return yn(o.primario,s.primario)||yn(o.secundario,s.secundario)||yn(o.terciario,s.terciario)||bn(t,n)}var Sn=new Set,Cn=new Map,wn,Tn=new Map,En=`ltr`,Dn=`en`,On=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;On&&(En=document.documentElement.dir||`ltr`,Dn=document.documentElement.lang||navigator.language,An(Dn),new MutationObserver(()=>{let e=jn(document.documentElement.lang||navigator.language);e===void 0?Mn():e.then(Mn)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function kn(...e){for(let t of e){let e=t.$code.toLowerCase(),n=Cn.get(e);Cn.set(e,n?{...n,...t}:t),wn??=t}Mn()}function An(e){jn(e)}function jn(e){let t=At(e).lingua.toLowerCase();if(Cn.has(t))return;let n=Qt[t];if(n===void 0)return;let r=Tn.get(t);return r===void 0&&(r=n().then(e=>kn(e.default),e=>console.error(`Kobi Kit: os r\xF3tulos de "${t}" n\xE3o chegaram.`,e)),Tn.set(t,r)),r}function Mn(){On&&(En=document.documentElement.dir||`ltr`,Dn=document.documentElement.lang||navigator.language,An(Dn));for(let e of Sn)e.requestUpdate()}function Nn(e){let t=At(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?Cn.get(`${n}-${r}`):void 0,idioma:Cn.get(n)}}var Pn=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){Sn.add(this.host),this.host.lang&&An(this.host.lang)}hostDisconnected(){Sn.delete(this.host)}dir(){return`${this.host.dir||En}`.toLowerCase()}lang(){return`${this.host.lang||Dn}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=Nn(r);return!!(i?.[e]??a?.[e]??(n?wn?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=Nn(this.lang()),i=n?.[e]??r?.[e]??wn?.[e];return i===void 0?(console.error(`Nenhuma tradu\xE7\xE3o encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return Zt(this.lang())}comparar(e,t,n){return xn(this.lang(),e,t,n)}};kn(vt);var Fn=vt,In;({a:class extends Pn{static#e=In=()=>(kn(Fn),this)}}).a,In(),kn(_t);var Ln=class extends et{constructor(e){if(super(e),this.it=S,e.type!==Qe.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===S||e==null)return this._t=void 0,this.it=e;if(e===x)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Ln.directiveName=`unsafeHTML`,Ln.resultType=1;var D=$e(Ln),Rn=Object.assign({"../../../../packages/kit/icones/outline/anchor.svg":`<!--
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
`}),zn=[[`leaf`,`folha`],[`flower`,`flor`],[`tree`,`árvore`],[`cactus`,`cacto`],[`clover`,`trevo`],[`mushroom`,`cogumelo`],[`feather`,`pena`],[`fish`,`peixe`],[`butterfly`,`borboleta`],[`bug`,`besouro`],[`spider`,`aranha`],[`paw`,`pata`],[`cat`,`gato`],[`dog`,`cachorro`],[`horse`,`cavalo`],[`deer`,`veado`],[`pig`,`porco`],[`bat`,`morcego`],[`sun`,`sol`],[`moon`,`lua`],[`star`,`estrela`],[`cloud`,`nuvem`],[`droplet`,`gota`],[`flame`,`chama`],[`snowflake`,`floco de neve`],[`mountain`,`montanha`],[`bolt`,`raio`],[`rainbow`,`arco-íris`],[`wind`,`vento`],[`apple`,`maçã`],[`cherry`,`cereja`],[`lemon`,`limão`],[`carrot`,`cenoura`],[`pepper`,`pimenta`],[`egg`,`ovo`],[`anchor`,`âncora`]],Bn=[`#1e7a3c`,`#b3261e`,`#1458a8`,`#7a3b9e`,`#9a5300`,`#00706b`],O=zn.map(([e,t],n)=>({nome:t,cor:Bn[n%Bn.length]??Bn[0],svg:Object.entries(Rn).find(([t])=>t.endsWith(`/${e}.svg`))?.[1]??``})),Vn=[[`gato`,`#7a3b9e`],[`cachorro`,`#1458a8`],[`porco`,`#c2407a`],[`borboleta`,`#b85500`],[`veado`,`#1e7a3c`],[`morcego`,`#2f3342`],[`peixe`,`#00706b`],[`besouro`,`#b3261e`],[`cavalo`,`#7a5230`],[`aranha`,`#6d7484`]].map(([e,t])=>({nome:e,cor:t,svg:O.find(t=>t.nome===e)?.svg??``}));function k(e){try{let t=localStorage.getItem(e);return t===null?null:JSON.parse(t)}catch(t){return console.warn(`Kobi Jogos: ${e} não abriu.`,t),null}}function A(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Kobi Jogos: não deu para gravar ${e}.`,t)}}function j(e){return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var M=e=>k(e)??{};function N(e,t,n){let r=M(e),i=r[t];return i!==void 0&&i<=n?!1:(A(e,{...r,[t]:n}),!0)}function Hn(e,t,n){let r=M(e);return n<=(r[t]??0)?!1:(A(e,{...r,[t]:n}),!0)}var Un=(e,t)=>Math.floor(t()*e);function P(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let r=Un(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n}var F=(e,t,n)=>`${e} ${e===1?t:n}`,Wn=`jogos_bicharada_partida`,Gn=`jogos_bicharada_opcoes`,Kn=`jogos_bicharada_recordes`,qn={jogadores:1,mostrarLugares:!0},Jn=()=>k(Wn),Yn=e=>A(Wn,e),Xn=()=>({...qn,...k(Gn)}),Zn=e=>A(Gn,e),Qn=()=>k(Kn)??{};function $n(e,t){let n=Qn();return(n[e]??0)>=t?!1:(A(Kn,{...n,[e]:t}),!0)}var er={facil:6,medio:8,dificil:10};function tr(e,t){let n=n=>e[((n-t)%4+4)%4]??0;return[n(0),n(1),n(2),n(3)]}var nr=Array.from({length:35},(e,t)=>{let n=Math.floor(t/5),r=t%5,i=[];return n>0&&i.push([0,t-5]),r<4&&i.push([1,t+1]),n<6&&i.push([2,t+5]),r>0&&i.push([3,t-1]),i});function rr(e,t,n){if(e[t]!==null)return 0;let r=0;for(let[i,a]of nr[t]??[]){let t=e[a];if(t!=null){if(t[(i+2)%4]!==n[i])return 0;r+=1}}return r}var ir=e=>e*(e+1)/2,ar=e=>e.monte.length===0;function or(e){let t=e.monte[0];return t===void 0?null:tr(t,e.giro)}function sr(e,t){let n=e.monte[0];if(n===void 0)return null;for(let r=0;r<4;r++){let i=(e.giro+r)%4;if(rr(e.mesa,t,tr(n,i))>0)return i}return null}var cr=e=>e.mesa.some((t,n)=>sr(e,n)!==null);function lr(e){e.giro=(e.giro+1)%4}function ur(e){e.monte.shift(),e.giro=0,e.vez=(e.vez+1)%e.pontos.length}function dr(e,t){let n=e.monte[0],r=or(e);if(n===void 0||r===null)return!1;let i=rr(e.mesa,t,r);if(i===0)return!1;let a=ir(i);return e.historico.push({casa:t,carta:n,giro:e.giro,pontos:a}),e.mesa[t]=r,e.pontos[e.vez]=(e.pontos[e.vez]??0)+a,ur(e),!0}function fr(e){let t=e.monte[0];return t===void 0||cr(e)?!1:(e.historico.push({casa:null,carta:t,giro:e.giro,pontos:0}),ur(e),!0)}function pr(e){let t=e.historico.pop();t!==void 0&&(e.vez=(e.vez+e.pontos.length-1)%e.pontos.length,t.casa!==null&&(e.mesa[t.casa]=null),e.pontos[e.vez]=(e.pontos[e.vez]??0)-t.pontos,e.monte.unshift(t.carta),e.giro=t.giro,e.ajudas+=1)}function mr(e){let t=e.monte[0];if(t===void 0)return null;let n=null;for(let r=0;r<35;r++)for(let i=0;i<4;i++){let a=rr(e.mesa,r,tr(t,i));a>(n?.lados??0)&&(n={casa:r,giro:i,lados:a})}return n===null?null:(e.giro=n.giro,e.ajudas+=1,n.casa)}function hr(e){let t=Math.max(...e.pontos);return e.pontos.flatMap((e,n)=>e===t?[n]:[])}function gr(e,t){let n=Array.from({length:e},(e,t)=>t),r=()=>n.splice(Math.floor(t()*n.length),1)[0]??0;return[r(),r(),r(),r()]}function _r(e,t,n){let r=er[e],i=gr(r,n),a=Array.from({length:24},()=>gr(r,n)),o=a.findIndex(e=>e.some(e=>i.includes(e)));o>0&&a.unshift(...a.splice(o,1));let s=Array.from({length:35},()=>null);return s[17]=i,{nivel:e,mesa:s,monte:a,giro:0,pontos:Array.from({length:t},()=>0),vez:0,ajudas:0,historico:[]}}var vr=[[`facil`,`Fácil`,`6 bichos`],[`medio`,`Médio`,`8 bichos`],[`dificil`,`Difícil`,`10 bichos`]],yr=e=>vr.find(([t])=>t===e)?.[1]??e,br=e=>`Jogador ${e+1}`,xr=e=>`${e} ${e===1?`ponto`:`pontos`}`,Sr=null,Cr=!1;function wr(){Sr=null,Cr=!1}function Tr(e,t,n){Yn(_r(e,t,Math.random)),wr(),o(`bicharada/jogar`),n()}function Er(e,t,n){ar(e)||(Sr=null,t(),ar(e)&&e.pontos.length===1&&e.ajudas===0&&(Cr=$n(e.nivel,e.pontos[0]??0)),Yn(e),n())}var Dr=[`em cima`,`à direita`,`embaixo`,`à esquerda`],Or=e=>e.map((e,t)=>`${Vn[e]?.nome??``} ${Dr[t]??``}`).join(`, `);function kr(e){let t=e.map(e=>Vn[e]?.cor??``);return y`<span
    class="bc__carta"
    style=${`--c0:${t[0]};--c1:${t[1]};--c2:${t[2]};--c3:${t[3]}`}
    >${e.map(e=>y`<i>${D(Vn[e]?.svg??``)}</i>`)}</span
  >`}function Ar(e){let t=Xn(),n=Jn(),r=Qn();return y`<main class="bc">
    <header class="bc__topo">
      <a href="#/home">‹ Jogos</a>
      <h1>Bicharada</h1>
    </header>
    <p class="bc__largura">
      Encaixe a sua carta na mesa: todo lado que encostar numa outra precisa ter o mesmo bicho.
      Encostar um lado vale 1 ponto, dois valem 3, três valem 6 e quatro valem 10.
    </p>
    ${n!==null&&!ar(n)?y`<a class="bc__botao bc__botao--forte bc__largura" href="#/bicharada/jogar"
          >Continuar: ${yr(n.nivel)}</a
        >`:S}
    <h2 class="bc__largura">Quantos jogam</h2>
    <div class="bc__quantos bc__largura">
      ${[1,2,3,4].map(n=>y`<button
            type="button"
            class="bc__botao"
            data-jogadores=${n}
            aria-pressed=${t.jogadores===n}
            @click=${()=>{Zn({...t,jogadores:n}),e()}}
          >
            ${n}
          </button>`)}
    </div>
    <h2 class="bc__largura">Jogo novo</h2>
    <div class="bc__niveis bc__largura">
      ${vr.map(([n,i,a])=>{let o=r[n];return y`<button
          type="button"
          class="bc__botao"
          data-nivel=${n}
          @click=${()=>Tr(n,t.jogadores,e)}
        >
          <strong>${i}</strong>
          <small>${a}</small>
          ${t.jogadores===1&&o!==void 0?y`<small>recorde: ${o}</small>`:S}
        </button>`})}
    </div>
    <h2 class="bc__largura">Opções</h2>
    <div class="bc__opcoes bc__largura">
      <label
        ><input
          type="checkbox"
          name="mostrarLugares"
          .checked=${t.mostrarLugares}
          @change=${n=>{Zn({...t,mostrarLugares:n.target.checked}),e()}}
        />
        Mostrar onde a carta cabe</label
      >
    </div>
  </main>`}function jr(e){let t=e.pontos.length===1;return y`<ol class="bc__placar bc__largura">
    ${e.pontos.map((n,r)=>y`<li aria-current=${!t&&!ar(e)&&r===e.vez?`true`:S}>
          ${t?S:y`<small>${br(r)}</small>`}
          <strong>${t?xr(n):n}</strong>
        </li>`)}
  </ol>`}function Mr(e,t,n){let r=e.historico.at(-1)?.casa;return y`<div class="bc__mesa">
    ${e.mesa.map((i,a)=>{let o=i===null?sr(e,a):null,s=o===null||!t?null:o===e.giro?`agora`:`girando`;return y`<button
        type="button"
        class="bc__casa"
        aria-label=${`Linha ${Math.floor(a/5)+1}, coluna ${a%5+1}: ${i===null?`vazia`:Or(i)}`}
        data-i=${a}
        data-lugar=${s??S}
        ?data-cheia=${i!==null}
        ?data-ultima=${a===r}
        ?data-sugerida=${a===Sr}
        @click=${()=>{o!==null&&(o===e.giro?Er(e,()=>dr(e,a),n):t&&Er(e,()=>{e.giro=o},n))}}
      >
        ${i===null?S:kr(i)}
      </button>`})}
  </div>`}function Nr(e,t,n){let r=cr(e);return y`<div class="bc__mao bc__largura">
    <button
      type="button"
      class="bc__botao"
      data-acao="desfazer"
      ?disabled=${e.historico.length===0}
      @click=${()=>Er(e,()=>pr(e),n)}
    >
      Desfazer
    </button>
    <button
      type="button"
      class="bc__vez"
      data-acao="girar"
      aria-label=${`Girar a carta: ${Or(t)}`}
      @click=${()=>Er(e,()=>lr(e),n)}
    >
      ${kr(t)}
    </button>
    ${r?y`<button
            type="button"
            class="bc__botao"
            data-acao="dica"
            @click=${()=>Er(e,()=>{Sr=mr(e)},n)}
          >
            Dica
          </button>`:y`<button
            type="button"
            class="bc__botao bc__botao--forte"
            data-acao="descartar"
            @click=${()=>Er(e,()=>fr(e),n)}
          >
            Não cabe: passar
          </button>`}
  </div>
  <p class="bc__largura bc__aviso">Toque na carta para girar e na mesa para pôr.</p>`}function Pr(e){if(e.pontos.length===1)return`Você fez ${xr(e.pontos[0]??0)}${Cr?`, o seu recorde`:``}.`;let t=hr(e),n=t.map(br).join(` e `),r=xr(e.pontos[t[0]??0]??0);return t.length===1?`${n} venceu, com ${r}.`:`Empate: ${n}, com ${r}.`}function Fr(e,t){let n=or(e),r=e.monte.length;return y`<main class="bc">
    <header class="bc__topo">
      <a href="#/bicharada">‹ Menu</a>
      <strong>${yr(e.nivel)}</strong>
      <span>${r===1?`1 carta`:`${r} cartas`}</span>
    </header>
    ${jr(e)} ${Mr(e,Xn().mostrarLugares,t)}
    ${n===null?y`<section class="bc__fim" role="status">
          <h2>Acabaram as cartas!</h2>
          <p>${Pr(e)}</p>
          <button
            type="button"
            class="bc__botao bc__botao--forte"
            @click=${()=>Tr(e.nivel,e.pontos.length,t)}
          >
            Jogar outra
          </button>
        </section>`:Nr(e,n,t)}
  </main>`}function Ir(e,t){let n=e===`jogar`?Jn():null;return n===null?Ar(t):Fr(n,t)}var Lr=500;function Rr(e,t){let n=performance.now(),r=requestAnimationFrame(function i(a){r=requestAnimationFrame(i);let o=a-n;n=a,o>Lr?t():o>0&&e(Math.min(o,50))});return{parar:()=>cancelAnimationFrame(r)}}function I(e,t,n=S,r=S){return y`<header class="jg__topo">
    <a href=${e}>‹ ${t}</a>
    <strong>${n}</strong>
    <span>${r}</span>
  </header>`}function L(e){return y`<main class=${`jg ${e.classe}`}>
    ${I(`#/home`,`Jogos`)}
    <h1 class="jg__largura">${e.nome}</h1>
    <p class="jg__largura">${e.regra}</p>
    ${e.continuar?y`<a class="jg__botao jg__botao--forte jg__largura" href=${e.continuar.href}
          >${e.continuar.texto}</a
        >`:S}
    <h2 class="jg__largura">${e.titulo??`Jogo novo`}</h2>
    <div class="jg__escolhas jg__largura">
      ${e.escolhas.map(e=>y`<button type="button" class="jg__botao" data-nivel=${e.id} @click=${e.escolher}>
            <strong>${e.nome}</strong>
            <small>${e.detalhe}</small>
          </button>`)}
    </div>
    ${e.extra??S}
  </main>`}function R(e,t,n,r={}){return y`<button
    type="button"
    class="jg__botao"
    data-acao=${e}
    ?disabled=${r.desligado??!1}
    aria-pressed=${r.ligado??S}
    @click=${n}
  >
    ${t}
  </button>`}function z(e,t,n,r){return y`<section class="jg__fim" role="status">
    <h2>${e}</h2>
    <p>${t}</p>
    <button type="button" class="jg__botao jg__botao--forte" data-acao="outro" @click=${r}>
      ${n}
    </button>
  </section>`}var zr=(e,t,n)=>`${e<=t?`★ `:``}Gasto ${e}, meta ${t}${n?`: o seu melhor`:``}.`,Br=`jogos_blocos_recordes`,Vr=1.8,Hr=3.2,Ur=12.5,Wr=5.5,Gr=8,Kr=[[`11111111`,`11111111`,`11111111`,`11111111`],[`...22...`,`..1111..`,`.111111.`,`11111111`,`22222222`],[`1.1.1.1.`,`.1.1.1.1`,`2.2.2.2.`,`.1.1.1.1`,`1.1.1.1.`,`.2.2.2.2`],[`22.11.22`,`11.11.11`,`11.22.11`,`11.11.11`,`11.11.11`,`22.11.22`],[`22222222`,`2......2`,`2.1111.2`,`2.1..1.2`,`2.1111.2`,`2......2`,`22222222`],[`.22..22.`,`21122112`,`21111112`,`21111112`,`.211112.`,`..2112..`,`...22...`]],qr=e=>e.larga>0?30:19,Jr=e=>.072*(1+e.fase*.05)*(e.lenta>0?.65:1),Yr=e=>Kr[e%Kr.length].flatMap(e=>Array.from({length:Gr},(t,n)=>Number(e[n])||0)),Xr=e=>({x:e,y:126.2,vx:0,vy:0});function Zr(e){e.bolas=[Xr(e.raquete)],e.pronta=!0,e.premios=[],e.larga=0,e.lenta=0}function Qr(){let e={fase:0,blocos:Yr(0),bolas:[],raquete:50,larga:0,lenta:0,premios:[],vidas:3,pontos:0,pronta:!0};return Zr(e),e}var $r=e=>e.vidas<=0;function ei(e,t){let n=qr(e)/2;e.raquete=Math.min(100-n,Math.max(n,t));let r=e.bolas[0];e.pronta&&r&&(r.x=e.raquete)}function ti(e,t){let n=e.bolas[0];if(!e.pronta||!n||$r(e))return;let r=(t()-.5)*.9;n.vx=Jr(e)*Math.sin(r),n.vy=-Jr(e)*Math.cos(r),e.pronta=!1}function ni(e,t,n){for(let r=0;r<e.blocos.length;r+=1){if(e.blocos[r]===0)continue;let i=r%Gr*Ur,a=14+Math.floor(r/Gr)*Wr,o=t.x-Math.min(i+Ur,Math.max(i,t.x)),s=t.y-Math.min(a+Wr,Math.max(a,t.y));if(!(o*o+s*s>3.24)){if(Math.min(t.x+1.8-i,i+12.5-(t.x-1.8))<Math.min(t.y+1.8-a,a+5.5-(t.y-1.8))?t.vx=t.x<i+6.25?-Math.abs(t.vx):Math.abs(t.vx):t.vy=t.y<a+2.75?-Math.abs(t.vy):Math.abs(t.vy),e.blocos[r]=e.blocos[r]-1,e.pontos+=10,e.blocos[r]===0&&n()<.14){let t=n(),r=t<.35?`larga`:t<.65?`tres`:t<.92?`lenta`:`vida`;e.premios.push({tipo:r,x:i+Ur/2,y:a})}return}}}function ri(e,t){if(t===`larga`)e.larga=12e3;else if(t===`lenta`)e.lenta=9e3;else if(t===`vida`)e.vidas+=1;else{let t=e.bolas[0];if(!t||e.bolas.length>=6)return;for(let n of[-.45,.45])e.bolas.push({x:t.x,y:t.y,vx:t.vx*Math.cos(n)-t.vy*Math.sin(n),vy:t.vx*Math.sin(n)+t.vy*Math.cos(n)})}}function ii(e,t,n,r){let i=Math.hypot(t.vx,t.vy),a=Jr(e)/i;t.vx*=a,t.vy*=a;let o=t.y;t.x+=t.vx*n,t.y+=t.vy*n,t.x<1.8&&(t.vx=Math.abs(t.vx)),t.x>98.2&&(t.vx=-Math.abs(t.vx)),t.y<1.8&&(t.vy=Math.abs(t.vy)),t.x=Math.min(98.2,Math.max(Vr,t.x)),t.y=Math.max(Vr,t.y);let s=qr(e)/2,c=o+1.8<=128&&t.y+1.8>=128;if(t.vy>0&&c&&Math.abs(t.x-e.raquete)<=s+1.8){let n=Math.max(-1,Math.min(1,(t.x-e.raquete)/s))*1.05;t.vx=Jr(e)*Math.sin(n),t.vy=-Jr(e)*Math.cos(n),t.y=126.2}ni(e,t,r)}function ai(e,t,n){for(let r=t;r>0&&!e.pronta&&!$r(e);r-=8){let t=Math.min(8,r);e.larga=Math.max(0,e.larga-t),e.lenta=Math.max(0,e.lenta-t);for(let r of e.bolas)ii(e,r,t,n);e.bolas=e.bolas.filter(e=>e.y-Vr<140),e.premios=e.premios.filter(n=>{n.y+=.032*t;let r=n.y>=128&&n.y<=131.2&&Math.abs(n.x-e.raquete)<=qr(e)/2+3;return r&&ri(e,n.tipo),!r&&n.y<140}),e.blocos.every(e=>e===0)?(e.fase+=1,e.blocos=Yr(e.fase),Zr(e)):e.bolas.length===0&&(--e.vidas,Zr(e))}}var oi={larga:`L`,tres:`3`,lenta:`D`,vida:`+`},B=null,si=null;function ci(){si?.parar(),si=null,B=null}function li(e){si?.parar(),B={jogo:Qr(),parada:!1,recorde:!1},si=Rr(t=>{let n=B;n===null||n.parada||n.jogo.pronta||$r(n.jogo)||(ai(n.jogo,t,Math.random),$r(n.jogo)&&(n.recorde=Hn(Br,`jogo`,n.jogo.pontos)),e())},()=>{B!==null&&(B.parada=!0),e()}),e()}function ui(e,t){B===null||B.parada||(ei(B.jogo,e),t())}function di(e){B!==null&&(B.parada=!1,ti(B.jogo,Math.random),e())}function fi(e){let t=e.currentTarget.getBoundingClientRect();return(e.clientX-t.left)/t.width*100}function pi(e){let t=M(Br).jogo;return L({classe:`qb`,nome:`Quebra-blocos`,regra:`Arraste o dedo para levar a raquete e quebre todos os blocos. Pegue o que cair: L alarga, 3 divide a bola, D deixa devagar e + dá uma vida.`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{ci(),o(`blocos/jogar`),e()}}]})}function mi(e){B===null&&li(e);let t=B,n=t.jogo,r=qr(n)/2;return y`<main class="jg qb">
    ${I(`#/blocos`,`Menu`,`${n.pontos} pontos`,F(n.vidas,`vida`,`vidas`))}
    <svg
      class="qb__quadra jg__toque"
      viewBox="0 0 ${100} ${140}"
      role="img"
      aria-label=${`Fase ${n.fase+1}`}
      data-pronta=${n.pronta}
      @pointerdown=${t=>ui(fi(t),e)}
      @pointermove=${t=>ui(fi(t),e)}
      @pointerup=${()=>di(e)}
    >
      ${n.blocos.map((e,t)=>e===0?``:b`<rect class="qb__bloco" data-toques=${e}
              x=${t%8*Ur+.5}
              y=${14+Math.floor(t/8)*Wr+.5}
              width=${Ur-1} height=${Wr-1} rx="1"></rect>`)}
      ${n.premios.map(e=>b`<circle class="qb__premio" cx=${e.x} cy=${e.y} r="3.4"></circle>
          <text class="qb__letra" x=${e.x} y=${e.y+1.6}>${oi[e.tipo]}</text>`)}
      <rect
        class="qb__raquete"
        x=${n.raquete-r}
        y=${128}
        width=${r*2}
        height=${Hr}
        rx="1.6"
      ></rect>
      ${n.bolas.map(e=>b`<circle class="qb__bola" cx=${e.x} cy=${e.y} r=${Vr}></circle>`)}
    </svg>
    ${$r(n)?z(`Acabaram as vidas`,`${n.pontos} pontos na fase ${n.fase+1}${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>li(e)):y`<p class="jg__aviso">
              ${n.pronta?`Fase ${n.fase+1}: solte o dedo (ou aperte espaço) para lançar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${R(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()})}
            </div>`}
  </main>`}var hi={id:`blocos`,nome:`Quebra-blocos`,frase:`Rebata a bola e derrube a parede.`,grupo:`Reflexo`,peca:()=>y`▦`,tela:(e,t)=>e===`jogar`?mi(t):pi(t),esquecer:ci,tecla:(e,t)=>{if(e===` `)di(t);else if(e===`ArrowLeft`&&B)ui(B.jogo.raquete-7,t);else if(e===`ArrowRight`&&B)ui(B.jogo.raquete+7,t);else return!1;return!0}},gi=[`cima`,`direita`,`baixo`,`esquerda`],_i={cima:[0,-1],direita:[1,0],baixo:[0,1],esquerda:[-1,0]};function V(e,t,n,r){let[i,a]=_i[t],o=e%n+i,s=Math.floor(e/n)+a;return o<0||s<0||o>=n||s>=r?null:s*n+o}var vi={arrowup:`cima`,arrowright:`direita`,arrowdown:`baixo`,arrowleft:`esquerda`,w:`cima`,d:`direita`,s:`baixo`,a:`esquerda`},yi=e=>vi[e.toLowerCase()]??null,bi=24;function xi(e){let t=null;return{comecar(e){t={x:e.clientX,y:e.clientY}},mover(n){if(t===null)return;let r=n.clientX-t.x,i=n.clientY-t.y;Math.max(Math.abs(r),Math.abs(i))<bi||(t=null,e(Math.abs(r)>Math.abs(i)?r>0?`direita`:`esquerda`:i>0?`baixo`:`cima`))},soltar(){t=null}}}var Si=[`facil`,`medio`,`dificil`],H={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`};function Ci(e,t,n,r,i){let a=xi(i);return y`<div
    class=${`jg__grade jg__toque ${e}`}
    style=${`--lado:${t}`}
    @pointerdown=${a.comecar}
    @pointermove=${a.mover}
    @pointerup=${a.soltar}
    @pointercancel=${a.soltar}
  >
    ${Array.from({length:t*t},(e,a)=>{let o=r(a);return y`<button
        type="button"
        class="jg__casa"
        data-i=${a}
        data-marca=${o.marca??``}
        ?data-aqui=${a===n}
        aria-label=${`Linha ${Math.floor(a/t)+1}, coluna ${a%t+1}: ${o.nome}`}
        @click=${()=>{let e=gi.find(e=>V(n,e,t,t)===a);e&&i(e)}}
      >
        ${o.conteudo}
      </button>`})}
  </div>`}var wi=`jogos_carimbo_partida`,Ti=`jogos_carimbo_recordes`,Ei=()=>k(wi),Di=e=>A(wi,e),Oi={facil:{lado:5,marcas:3,minimo:6,maximo:10},medio:{lado:6,marcas:4,minimo:11,maximo:16},dificil:{lado:6,marcas:6,minimo:17,maximo:30}},ki={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function Ai(e,t){return e===t?`fundo`:e===`fundo`?ki[t]:e===ki[t]?`topo`:e===`topo`?t:e}function ji(e,t,n,r){let i=V(e.casa,t,n,n);if(i===null)return null;let a=Ai(e.tinta,t);return a===`fundo`?r.includes(i)?{casa:i,tinta:a,impressas:e.impressas.includes(i)?e.impressas:[...e.impressas,i]}:null:{casa:i,tinta:a,impressas:e.impressas}}function Mi(e,t,n){let r=e=>`${e.casa}/${e.tinta}/${n.map(t=>+!!e.impressas.includes(t)).join(``)}`,i=new Set([r(e)]),a=[{posicao:e,caminho:[]}];for(;a.length>0;){let e=[];for(let{posicao:o,caminho:s}of a){if(o.impressas.length===n.length)return s;for(let a of gi){let c=ji(o,a,t,n);c===null||i.has(r(c))||(i.add(r(c)),e.push({posicao:c,caminho:[...s,a]}))}}a=e}return null}function Ni(e,t){let{lado:n,marcas:r,minimo:i,maximo:a}=Oi[e],o=Array.from({length:n*n},(e,t)=>t);for(;;){let[s,...c]=P(o,t).slice(0,r+1),l={casa:s,tinta:`topo`,impressas:[]},u=Mi(l,n,c);if(!(u===null||u.length<i||u.length>a))return{...l,nivel:e,inicio:s,marcas:c,meta:u.length,roladas:0,historico:[]}}}var Pi=e=>e.impressas.length===e.marcas.length,Fi=({casa:e,tinta:t,impressas:n})=>({casa:e,tinta:t,impressas:n});function Ii(e,t){if(Pi(e))return!1;let n=ji(e,t,Oi[e.nivel].lado,e.marcas);return n!==null&&(e.historico.push(Fi(e)),Object.assign(e,n),e.roladas+=1,!0)}function Li(e){let t=e.historico.pop();t&&Object.assign(e,t)}function Ri(e){Object.assign(e,{casa:e.inicio,tinta:`topo`,impressas:[],historico:[]})}var zi={topo:`em cima`,fundo:`no papel`,cima:`virada para o alto`,baixo:`virada para baixo`,esquerda:`virada para a esquerda`,direita:`virada para a direita`},Bi=!1;function Vi(){Bi=!1}function Hi(e,t){Di(Ni(e,Math.random)),Vi(),o(`carimbo/jogar`),t()}function Ui(e,t,n){t(),Di(e),n()}function Wi(e,t,n){Ui(e,()=>{Ii(e,t)&&Pi(e)&&(Bi=N(Ti,e.nivel,e.roladas))},n)}function Gi(e){let t=Ei(),n=M(Ti);return L({classe:`ca`,nome:`Carimbo`,regra:`Role o dado pelo papel. Um lado dele tem tinta e imprime a casa quando cai virado para baixo, mas só pode tocar as casas marcadas. Imprima todas, em poucas roladas.`,continuar:t!==null&&!Pi(t)?{href:`#/carimbo/jogar`,texto:`Continuar: ${H[t.nivel]}`}:null,escolhas:Si.map(t=>{let r=n[t];return{id:t,nome:H[t],detalhe:r===void 0?`${Oi[t].marcas} marcas`:`melhor: ${r}`,escolher:()=>Hi(t,e)}})})}var Ki=e=>y`<span class="ca__dado" data-tinta=${e}></span>`;function qi(e,t){let{lado:n}=Oi[e.nivel],r=new Map;for(let t of gi){let i=V(e.casa,t,n,n);if(i===null)continue;let a=ji(e,t,n,e.marcas);r.set(i,a===null?`proibida`:a.tinta===`fundo`?`imprime`:``)}return y`<main class="jg ca">
    ${I(`#/carimbo`,`Menu`,F(e.roladas,`rolada`,`roladas`),`meta ${e.meta}`)}
    ${Ci(`ca__papel`,n,e.casa,t=>{let n=e.impressas.includes(t)?`impressa`:e.marcas.includes(t)?`marca`:``,i=Pi(e)?``:r.get(t)??``;return{marca:n,nome:t===e.casa?`o dado, tinta ${zi[e.tinta]}`:n||`em branco`,conteudo:t===e.casa?Ki(e.tinta):i===``?S:y`<span class="ca__aviso">${i===`imprime`?`●`:`×`}</span>`}},n=>Wi(e,n,t))}
    ${Pi(e)?z(`Tudo impresso!`,zr(e.roladas,e.meta,Bi),`Jogar outro`,()=>Hi(e.nivel,t)):y`<p class="jg__aviso">Tinta ${zi[e.tinta]}.</p>
            <div class="jg__acoes jg__largura">
              ${R(`desfazer`,`Desfazer`,()=>Ui(e,()=>Li(e),t),{desligado:e.historico.length===0})}
              ${R(`recomecar`,`Recomeçar`,()=>Ui(e,()=>Ri(e),t),{desligado:e.historico.length===0})}
            </div>`}
  </main>`}var Ji={id:`carimbo`,nome:`Carimbo`,frase:`Role o dado e carimbe só as casas marcadas.`,grupo:`Raciocínio`,peca:()=>y`▣`,tela:(e,t)=>{let n=e===`jogar`?Ei():null;return n===null?Gi(t):qi(n,t)},esquecer:Vi,tecla:(e,t)=>{let n=yi(e),r=Ei();return n===null||r===null?!1:(Wi(r,n,t),!0)}},Yi=`jogos_cobrinha_recordes`,Xi={cima:`baixo`,baixo:`cima`,esquerda:`direita`,direita:`esquerda`};function Zi(e,t){let n=Array.from({length:285},(e,t)=>t).filter(t=>!e.has(t));return n[Un(n.length,t)]??-1}function Qi(e){let t=[142,141,140];return{corpo:t,direcao:`direita`,fila:[],comida:Zi(new Set(t),e),estrela:null,comidas:0,pontos:0,morta:!1}}function $i(e,t){let n=e.fila.at(-1)??e.direcao;e.fila.length<2&&t!==n&&t!==Xi[n]&&e.fila.push(t)}function ea(e,t){if(e.morta)return;e.direcao=e.fila.shift()??e.direcao;let n=V(e.corpo[0],e.direcao,15,19),r=n===e.comida,i=e.estrela!==null&&n===e.estrela.casa,a=r?e.corpo:e.corpo.slice(0,-1);if(n===null||a.includes(n))e.morta=!0;else if(e.corpo=[n,...a],e.estrela!==null&&(--e.estrela.passos,i&&(e.pontos+=50),(i||e.estrela.passos<=0)&&(e.estrela=null)),r){e.comidas+=1,e.pontos+=10;let n=new Set(e.corpo);e.estrela!==null&&n.add(e.estrela.casa),e.comida=Zi(n,t),e.comidas%5==0&&(n.add(e.comida),e.estrela={casa:Zi(n,t),passos:40})}}var ta=(e,t)=>Math.max(e*.55,e-t*3),na={calma:[`Calma`,220],normal:[`Normal`,165],ligeira:[`Ligeira`,120]},ra=`normal`,U=null,ia=null;function aa(){ia?.parar(),ia=null,U=null}function oa(e){ia?.parar(),U={jogo:Qi(Math.random),parada:!0,sobra:0,recorde:!1},ia=Rr(t=>{let n=U;if(n===null||n.parada||n.jogo.morta)return;n.sobra+=t;let r=ta(na[ra][1],n.jogo.comidas);n.sobra<r||(n.sobra-=r,ea(n.jogo,Math.random),n.jogo.morta&&(n.recorde=Hn(Yi,ra,n.jogo.pontos)),e())},()=>{U!==null&&(U.parada=!0),e()}),e()}function sa(e,t){ra=e,aa(),o(`cobrinha/jogar`),t()}function ca(e,t){U===null||U.jogo.morta||(U.parada=!1,$i(U.jogo,e),t())}function la(e){let t=M(Yi);return L({classe:`cb`,nome:`Cobrinha`,regra:`Deslize o dedo para virar. Coma para crescer, sem bater na parede nem em si mesma. A estrela vale cinco vezes mais, mas não espera.`,titulo:`Escolha o ritmo`,escolhas:Object.keys(na).map(n=>{let r=t[n];return{id:n,nome:na[n][0],detalhe:r===void 0?`sem recorde`:`recorde: ${r}`,escolher:()=>sa(n,e)}})})}var ua=(e,t,n,r)=>b`<rect class=${t} x=${e%15+n} y=${Math.floor(e/15)+n}
    width=${1-2*n} height=${1-2*n} rx=${r}></rect>`;function da(e){U===null&&oa(e);let t=U,n=t.jogo,r=xi(t=>ca(t,e));return y`<main class="jg cb">
    ${I(`#/cobrinha`,`Menu`,`${n.pontos} pontos`,na[ra][0])}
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
      ${ua(n.comida,`cb__comida`,.15,.5)}
      ${n.estrela===null?``:ua(n.estrela.casa,`cb__estrela`,0,.2)}
      ${n.corpo.map((e,t)=>ua(e,t===0?`cb__cabeca`:`cb__corpo`,.06,.25))}
    </svg>
    ${n.morta?z(`Bateu!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}.`,`De novo`,()=>oa(e)):y`<p class="jg__aviso">
              ${t.parada?`Deslize o dedo (ou use as setas) para andar.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${R(`pausar`,`Pausar`,()=>{t.parada=!0,e()},{desligado:t.parada})}
            </div>`}
  </main>`}var fa={id:`cobrinha`,nome:`Cobrinha`,frase:`Coma, cresça e não se morda.`,grupo:`Reflexo`,peca:()=>y`§`,tela:(e,t)=>e===`jogar`?da(t):la(t),esquecer:aa,tecla:(e,t)=>{let n=yi(e);return n!==null&&(ca(n,t),!0)}},pa=`jogos_dobradinha_partida`,ma=`jogos_dobradinha_recordes`,ha=()=>k(pa),ga=e=>A(pa,e);function _a(e){let t=e.filter(e=>e!==0),n=[],r=0;for(let e=0;e<t.length;e+=1){let i=t[e];t[e+1]===i?(n.push(i*2),r+=i*2,e+=1):n.push(i)}for(;n.length<e.length;)n.push(0);return{fileira:n,pontos:r}}function va(e,t){let[n,r]=_i[t];return Array.from({length:e},(t,i)=>Array.from({length:e},(t,a)=>{let o=n+r>0?e-1-a:a;return n===0?o*e+i:i*e+o}))}function ya(e,t,n){let r=[...e],i=0;for(let a of va(t,n)){let t=_a(a.map(t=>e[t]));i+=t.pontos,a.forEach((e,n)=>{r[e]=t.fileira[n]})}return{casas:r,pontos:i,andou:r.some((t,n)=>t!==e[n])}}function ba(e,t){let n=e.flatMap((e,t)=>e===0?[t]:[]);n.length!==0&&(e[n[Un(n.length,t)]]=t()<.9?2:4)}function xa(e,t){let n=Array.from({length:e*e},()=>0);return ba(n,t),ba(n,t),{lado:e,casas:n,pontos:0,anterior:null}}function Sa(e,t,n){let r=ya(e.casas,e.lado,t);return r.andou?(e.anterior={casas:e.casas,pontos:e.pontos},e.casas=r.casas,e.pontos+=r.pontos,ba(e.casas,n),!0):!1}function Ca(e){e.anterior!==null&&(e.casas=e.anterior.casas,e.pontos=e.anterior.pontos,e.anterior=null)}var wa=e=>gi.every(t=>!ya(e.casas,e.lado,t).andou),Ta=e=>Math.max(...e.casas),Ea=[[4,`Justo`],[5,`Folgado`],[6,`Largo`]],Da=!1;function Oa(){Da=!1}function ka(e,t){ga(xa(e,Math.random)),Oa(),o(`dobradinha/jogar`),t()}function Aa(e,t,n){Sa(e,t,Math.random)&&(Da=Hn(`jogos_dobradinha_recordes`,String(e.lado),e.pontos)||Da,ga(e),n())}function ja(e){let t=ha(),n=M(ma);return L({classe:`db`,nome:`Dobradinha`,regra:`Deslize o dedo e todos os números escorregam juntos. Dois iguais que se encontram viram o dobro. Chegue ao 2048, e além.`,continuar:t!==null&&!wa(t)?{href:`#/dobradinha/jogar`,texto:`Continuar: ${t.pontos} pontos`}:null,escolhas:Ea.map(([t,r])=>{let i=n[String(t)];return{id:String(t),nome:r,detalhe:i===void 0?`${t} × ${t}`:`recorde: ${i}`,escolher:()=>ka(t,e)}})})}function Ma(e,t){let n=xi(n=>Aa(e,n,t));return y`<main class="jg db">
    ${I(`#/dobradinha`,`Menu`,`${e.pontos} pontos`,`maior: ${Ta(e)}`)}
    <div
      class="db__quadrado jg__toque"
      style=${`--lado:${e.lado}`}
      @pointerdown=${n.comecar}
      @pointermove=${n.mover}
      @pointerup=${n.soltar}
      @pointercancel=${n.soltar}
    >
      ${e.casas.map(e=>y`<div class="db__casa" data-valor=${e} data-digitos=${String(e).length}>
            ${e===0?S:e}
          </div>`)}
    </div>
    ${wa(e)?z(`Não há mais jogada`,`${e.pontos} pontos${Da?`, o seu recorde`:``}.`,`Jogar outro`,()=>ka(e.lado,t)):y`<div class="jg__acoes jg__largura">
            ${R(`desfazer`,`Desfazer`,()=>{Ca(e),ga(e),t()},{desligado:e.anterior===null})}
          </div>`}
  </main>`}var Na={id:`dobradinha`,nome:`Dobradinha`,frase:`Junte os números iguais até o 2048.`,grupo:`Raciocínio`,peca:()=>y`2`,tela:(e,t)=>{let n=e===`jogar`?ha():null;return n===null?ja(t):Ma(n,t)},esquecer:Oa,tecla:(e,t)=>{let n=yi(e),r=ha();return n===null||r===null?!1:(Aa(r,n,t),!0)}},Pa=`jogos_espelhos_partida`,Fa=`jogos_espelhos_recordes`,Ia=()=>k(Pa),La=e=>A(Pa,e),Ra={facil:{lado:4,espelhos:3,meta:6},medio:{lado:5,espelhos:5,meta:8},dificil:{lado:6,espelhos:7,meta:11}},za={1:{direita:`cima`,cima:`direita`,esquerda:`baixo`,baixo:`esquerda`},2:{direita:`baixo`,baixo:`direita`,esquerda:`cima`,cima:`esquerda`}};function Ba(e,t){let n=e%t;switch(Math.floor(e/t)){case 0:return{casa:n,direcao:`baixo`};case 1:return{casa:n*t+t-1,direcao:`esquerda`};case 2:return{casa:(t-1)*t+n,direcao:`cima`};default:return{casa:n*t,direcao:`direita`}}}function Va(e,t,n){let r=e%n,i=Math.floor(e/n);return t===`cima`?r:t===`direita`?n+i:t===`baixo`?2*n+r:3*n+i}function Ha(e,t,n){let r=Ba(n,t),i=r.casa,a=r.direcao,o=[];for(;;){o.push(i);let n=e[i];n!==0&&(a=za[n][a]);let r=V(i,a,t,t);if(r===null)return{casas:o,boca:Va(i,a,t)};i=r}}var Ua=e=>Array.from({length:e*e},()=>0);function Wa(e,t){let{lado:n,espelhos:r}=Ra[e],i=Ua(n),a=P(Array.from({length:n*n},(e,t)=>t),t);for(let e of a.slice(0,r))i[e]=t()<.5?1:2;return{nivel:e,espelhos:i,fachos:[],provas:[],marcas:Ua(n),erros:0,resolvida:!1}}var Ga=e=>e.fachos.length+2*e.erros;function Ka(e,t){let{lado:n}=Ra[e.nivel];return[...e.fachos,...e.provas].find(r=>r===t||Ha(e.espelhos,n,r).boca===t)}function qa(e,t){!e.resolvida&&Ka(e,t)===void 0&&e.fachos.push(t)}function Ja(e,t){e.resolvida||(e.marcas[t]=(e.marcas[t]+1)%3)}var Ya=(e,t)=>{let{lado:n}=Ra[e.nivel];return Ha(e.marcas,n,t).boca===Ha(e.espelhos,n,t).boca},Xa=e=>[...e.fachos,...e.provas].filter(t=>!Ya(e,t));function Za(e){if(e.resolvida)return null;let{lado:t}=Ra[e.nivel],n=Array.from({length:4*t},(e,t)=>t).filter(t=>!Ya(e,t)),r=n.find(t=>Ka(e,t)===void 0)??n[0];return r===void 0?(e.resolvida=!0,null):(e.erros+=1,Ka(e,r)===void 0&&e.provas.push(r),r)}var Qa=[``,`╱`,`╲`],$a=null,eo=``,to=!1;function no(){$a=null,eo=``,to=!1}function ro(e,t){La(Wa(e,Math.random)),no(),o(`espelhos/jogar`),t()}function io(e,t,n){eo=``,t(),La(e),n()}function ao(e){let t=Ia(),n=M(Fa);return L({classe:`es`,nome:`Espelhos`,regra:`A caixa escura esconde espelhos inclinados. Dispare um facho pela beirada e veja só por onde ele sai: as duas bocas ganham o mesmo número. Toque nas casas para marcar os espelhos e confira.`,continuar:t!==null&&!t.resolvida?{href:`#/espelhos/jogar`,texto:`Continuar: ${H[t.nivel]}`}:null,escolhas:Si.map(t=>{let r=n[t];return{id:t,nome:H[t],detalhe:r===void 0?`${Ra[t].espelhos} espelhos`:`melhor: ${r}`,escolher:()=>ro(t,e)}})})}function oo(e,t){let{lado:n,meta:r}=Ra[e.nivel],i=[...e.fachos,...e.provas],a=new Set(Xa(e)),o=new Set($a===null?[]:Ha(e.marcas,n,$a).casas),s=r=>{let o=Ka(e,r),s=o===void 0?0:i.indexOf(o)+1,c=o!==void 0&&Ha(e.espelhos,n,o).boca===o;return y`<button
      type="button"
      class="es__boca"
      data-boca=${r}
      data-facho=${s}
      ?data-errada=${o!==void 0&&a.has(o)}
      aria-label=${`Boca ${r+1}: ${s===0?`sem facho`:`facho ${s}`}`}
      aria-pressed=${o!==void 0&&o===$a}
      @click=${()=>io(e,()=>{qa(e,r),$a=Ka(e,r)??null},t)}
    >
      ${s===0?`·`:c?`${s}↩`:s}
    </button>`},c=r=>y`<button
      type="button"
      class="es__casa"
      data-i=${r}
      data-marca=${e.marcas[r]}
      ?data-caminho=${o.has(r)}
      aria-label=${`Linha ${Math.floor(r/n)+1}, coluna ${r%n+1}`}
      @click=${()=>io(e,()=>Ja(e,r),t)}
    >
      ${e.resolvida?Qa[e.espelhos[r]??0]:Qa[e.marcas[r]??0]}
    </button>`,l=Array.from({length:n},(e,t)=>t),u=y`<span></span>`;return y`<main class="jg es">
    ${I(`#/espelhos`,`Menu`,`gasto ${Ga(e)}`,`meta ${r}`)}
    <div class="es__caixa jg__largura" style=${`--lado:${n}`}>
      ${u}${l.map(e=>s(e))}${u}
      ${l.map(e=>y`${s(3*n+e)}${l.map(t=>c(e*n+t))}${s(n+e)}`)}
      ${u}${l.map(e=>s(2*n+e))}${u}
    </div>
    ${e.resolvida?z(`Luz feita!`,zr(Ga(e),r,to),`Jogar outro`,()=>ro(e.nivel,t)):y`<p class="jg__aviso" role="status">
              ${eo||(i.length===0?`Toque numa boca da beirada para disparar.`:a.size===0?`As marcas explicam todos os fachos.`:`A borda vermelha é facho que as marcas ainda não explicam.`)}
            </p>
            <div class="jg__acoes jg__largura">
              ${R(`conferir`,`Conferir`,()=>io(e,()=>{let t=Za(e);t===null?e.resolvida&&(to=N(Fa,e.nivel,Ga(e))):($a=Ka(e,t)??null,eo=`Ainda não: o facho escolhido prova. Custou 2.`)},t),{desligado:i.length===0||a.size>0})}
            </div>`}
  </main>`}var so={id:`espelhos`,nome:`Espelhos`,frase:`Dispare a luz na caixa escura e ache os espelhos.`,grupo:`Raciocínio`,peca:()=>y`╱`,tela:(e,t)=>{let n=e===`jogar`?Ia():null;return n===null?ao(t):oo(n,t)},esquecer:no},co=`jogos_fios_partida`,lo=`jogos_fios_recordes`,uo=()=>k(co),fo=e=>A(co,e),po={facil:{estacoes:5,meta:6},medio:{estacoes:6,meta:8},dificil:{estacoes:7,meta:9}},mo=(e,t)=>e<t?[e,t]:[t,e],ho=(e,t)=>e[0]===t[0]&&e[1]===t[1];function go(e,t,n){let r=new Set([t]),i=[t];for(let t=0;i.length>0;t+=1){if(i.includes(n))return t;i=i.flatMap(t=>e.flatMap(([e,n])=>{let i=e===t?n:n===t?e:null;return i===null||r.has(i)?[]:(r.add(i),[i])}))}return-1}function _o(e,t){let n=Array.from({length:e-2},()=>Un(e,t)),r=Array.from({length:e},(e,t)=>1+n.filter(e=>e===t).length),i=[];for(let e of n){let t=r.findIndex(e=>e===1);i.push(mo(t,e)),r[t]=0,r[e]=r[e]-1}let[a,o]=r.flatMap((e,t)=>e===1?[t]:[]);return i.push(mo(a,o)),i}function vo(e,t){return{nivel:e,linhas:_o(po[e].estacoes,t),medidas:[],marcas:[],erros:0,resolvida:!1}}var yo=e=>e.medidas.filter(e=>!e.prova).length+2*e.erros,bo=(e,t,n)=>e.medidas.find(e=>ho(e.par,mo(t,n))),xo=(e,t)=>e.marcas.some(e=>ho(e,t));function So(e,t,n){let r=go(e.linhas,t[0],t[1]);e.medidas.push({par:t,passos:r,prova:n}),r===1&&!xo(e,t)&&e.marcas.push(t)}function Co(e,t,n){!e.resolvida&&t!==n&&!bo(e,t,n)&&So(e,mo(t,n),!1)}function wo(e,t,n){if(e.resolvida||t===n)return;let r=mo(t,n);xo(e,r)?e.marcas=e.marcas.filter(e=>!ho(e,r)):e.marcas.push(r)}function To(e){let{estacoes:t}=po[e.nivel];if(e.resolvida||e.marcas.length!==t-1)return null;let n=[];for(let r=0;r<t;r+=1)for(let i=r+1;i<t;i+=1)go(e.marcas,r,i)!==go(e.linhas,r,i)&&n.push([r,i]);let r=n.find(([t,n])=>!bo(e,t,n))??n[0];return r===void 0?(e.resolvida=!0,null):(e.erros+=1,bo(e,...r)||So(e,r,!0),r)}var Eo=`ABCDEFG`,Do=([e,t])=>`${Eo[e]}–${Eo[t]}`,W=!1,G=null,Oo=``,ko=!1;function Ao(){W=!1,G=null,Oo=``,ko=!1}function jo(e,t){fo(vo(e,Math.random)),Ao(),o(`fios/jogar`),t()}function Mo(e,t,n){if(!e.resolvida){if(Oo=``,G===null||G===t)G=G===null?t:null;else{if(W)wo(e,G,t);else{Co(e,G,t);let n=bo(e,G,t);n&&(Oo=`${Do(n.par)}: ${n.passos} ${n.passos===1?`linha`:`linhas`}.`)}G=null,fo(e)}n()}}function No(e){let t=uo(),n=M(lo);return L({classe:`fi`,nome:`Fios`,regra:`As estações estão ligadas por fios escondidos, sem volta fechada. Toque em duas e saiba só quantas linhas há no caminho. Descubra a rede toda, marque e confira, gastando pouco.`,continuar:t!==null&&!t.resolvida?{href:`#/fios/jogar`,texto:`Continuar: ${H[t.nivel]}`}:null,escolhas:Si.map(t=>{let r=n[t];return{id:t,nome:H[t],detalhe:r===void 0?`${po[t].estacoes} estações`:`melhor: ${r}`,escolher:()=>jo(t,e)}})})}function Po(e,t){let n=e/t*2*Math.PI-Math.PI/2;return[50+38*Math.cos(n),50+38*Math.sin(n)]}function Fo(e,t){let{estacoes:n,meta:r}=po[e.nivel];return y`<main class="jg fi">
    ${I(`#/fios`,`Menu`,`gasto ${yo(e)}`,`meta ${r}`)}
    <svg class="fi__mesa" viewBox="0 0 100 100">
      ${e.marcas.map(([e,t])=>{let[r,i]=Po(e,n),[a,o]=Po(t,n);return b`<line class="fi__fio" x1=${r} y1=${i} x2=${a} y2=${o}></line>`})}
      ${Array.from({length:n},(r,i)=>{let[a,o]=Po(i,n);return b`<g class="fi__estacao" role="button" tabindex="0" data-i=${i}
          aria-label=${`Estação ${Eo[i]}`} aria-pressed=${G===i}
          @click=${()=>Mo(e,i,t)}
          @keydown=${n=>{(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),Mo(e,i,t))}}>
          <circle cx=${a} cy=${o} r="8"></circle>
          <text x=${a} y=${o+2.6}>${Eo[i]}</text>
        </g>`})}
    </svg>
    <ul class="fi__medidas jg__largura">
      ${e.medidas.map(e=>y`<li ?data-prova=${e.prova}>${Do(e.par)}: <strong>${e.passos}</strong></li>`)}
    </ul>
    ${e.resolvida?z(`Rede completa!`,zr(yo(e),r,ko),`Jogar outro`,()=>jo(e.nivel,t)):y`<p class="jg__aviso" role="status">
              ${Oo||`Fios marcados: ${e.marcas.length} de ${n-1}.`}
            </p>
            <div class="jg__acoes jg__largura">
              ${R(`medir`,`Medir`,()=>{W=!1,t()},{ligado:!W})}
              ${R(`marcar`,`Marcar fio`,()=>{W=!0,t()},{ligado:W})}
              ${R(`conferir`,`Conferir`,()=>{let n=To(e);n===null?e.resolvida&&(ko=N(lo,e.nivel,yo(e))):Oo=`Não é essa rede: veja ${Do(n)}. Custou 2.`,fo(e),t()},{desligado:e.marcas.length!==n-1})}
            </div>`}
  </main>`}var Io={id:`fios`,nome:`Fios`,frase:`Meça as distâncias e desenhe a rede escondida.`,grupo:`Raciocínio`,peca:()=>y`⌁`,tela:(e,t)=>{let n=e===`jogar`?uo():null;return n===null?No(t):Fo(n,t)},esquecer:Ao},Lo=`jogos_kobijong_partida`,Ro=`jogos_kobijong_opcoes`,zo=`jogos_kobijong_tempos`,Bo={relogio:!0,marcarPresas:!0,fundo:`musgo`},Vo=()=>k(Lo),Ho=e=>A(Lo,e),Uo=()=>({...Bo,...k(Ro)}),Wo=e=>A(Ro,e);function Go(e){return new Set(e.fora.flat())}function Ko(e){return e.faces.length-e.fora.length*2}function qo(e,t,n){let r=e[n];if(r===void 0||t.has(n))return!1;let i=!1,a=!1;for(let[o,s]of e.entries())if(!(o===n||t.has(o)||Math.abs(s.y-r.y)>=2)){if(s.z>r.z&&Math.abs(s.x-r.x)<2)return!1;s.z===r.z&&s.x===r.x-2&&(i=!0),s.z===r.z&&s.x===r.x+2&&(a=!0)}return!(i&&a)}function Jo(e,t){return e.flatMap((n,r)=>qo(e,t,r)?[r]:[])}function Yo(e,t){let[n]=e.splice(Math.floor(t()*e.length),1);if(n===void 0)throw Error(`Kobijong: sorteio de lista vazia.`);return n}function Xo(e,t,n){for(let r=0;r<200;r++){let r=new Set(t),i=[];for(;r.size<e.length;){let t=Jo(e,r);if(t.length<2)break;let a=[Yo(t,n),Yo(t,n)];r.add(a[0]).add(a[1]),i.push(a)}if(r.size===e.length)return i}return null}function Zo(e,t){let n=Xo(e,new Set,t);if(n===null)throw Error(`Kobijong: tabuleiro sem solução.`);let r=Array.from({length:36},(e,t)=>t),i=[];for(;r.length>0;)i.push(Yo(r,t));let a=Array.from({length:e.length},()=>0);for(let[e,[t,r]]of n.entries()){let n=i[e%36]??0;a[t]=n,a[r]=n}return{mesa:{faces:a,fora:[]},solucao:n}}function Qo(e,t,n,r){let i=Go(t);return n!==r&&t.faces[n]===t.faces[r]&&qo(e,i,n)&&qo(e,i,r)}function $o(e,t,n,r){return Qo(e,t,n,r)?(t.fora.push([n,r]),!0):!1}function es(e){e.fora.pop()}function ts(e,t){let n=new Map;for(let r of Jo(e,Go(t))){let e=t.faces[r]??-1,i=n.get(e);if(i!==void 0)return[i,r];n.set(e,r)}return null}function ns(e,t,n){let r=Go(t),i=Xo(e,r,n);if(i===null)return null;let a=t.faces.filter((e,t)=>!r.has(t)).sort((e,t)=>e-t).filter((e,t)=>t%2==0);for(let[e,r]of i){let i=Yo(a,n);t.faces[e]=i,t.faces[r]=i}return i}function rs(...e){return e.flatMap((e,t)=>e.flatMap((e,n)=>[...e].flatMap((e,r)=>e===`#`?[{x:r*2,y:n*2,z:t}]:[])))}var is=rs([`.####.`,`######`,`######`,`######`,`######`,`.####.`],[`......`,`.####.`,`.####.`,`.####.`,`.####.`,`......`]),as=rs([`.#####.`,`#######`,`##...##`,`##.#.##`,`##.#.##`,`##.#.##`,`##.#.##`,`##...##`,`#######`,`.#####.`],[`.......`,`.#####.`,`.#...#.`,`.#...#.`,`.#.#.#.`,`.#.#.#.`,`.#...#.`,`.#...#.`,`.#####.`,`.......`]),os=rs([`.######.`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`########`,`.######.`],[`........`,`........`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`.######.`,`........`,`........`],[`........`,`........`,`........`,`..####..`,`..####..`,`..####..`,`..####..`,`........`,`........`,`........`],[`........`,`........`,`........`,`........`,`...##...`,`...##...`,`........`,`........`,`........`,`........`]),ss=[{id:`broto`,nome:`Broto`,nivel:`Curto`,posicoes:is},{id:`lago`,nome:`Lago`,nivel:`Médio`,posicoes:as},{id:`serra`,nome:`Serra`,nivel:`Longo`,posicoes:os}];function cs(e){let t=ss.find(t=>t.id===e)??ss[0];if(t===void 0)throw Error(`Kobijong sem tabuleiro.`);return t}var ls=.65,K=null,us=[],q=``,ds=!1;function fs(){K=null,us=[],q=``,ds=!1}function ps(){let e=Vo();return e===null||Ko(e.mesa)===0?!1:(e.segundos+=1,Ho(e),Uo().relogio)}function ms(e,t){let{mesa:n}=Zo(cs(e).posicoes,Math.random);Ho({tabuleiro:e,mesa:n,segundos:0}),fs(),o(`kobijong/jogar`),t()}var hs=[[`musgo`,`Musgo`],[`mar`,`Mar`],[`noite`,`Noite`]],gs=[[`relogio`,`Mostrar o tempo`],[`marcarPresas`,`Escurecer as peças presas`]];function _s(e){let t=Uo(),n=Vo(),r=M(zo),i=n=>{Wo({...t,...n}),e()};return y`<main class="kj kj--abertura" data-fundo=${t.fundo}>
    <header class="kj__topo">
      <a href="#/home">‹ Jogos</a>
      <h1>Kobijong</h1>
    </header>
    <p>Tire da mesa os pares iguais. Sai a peça sem nada por cima e com um dos lados aberto.</p>
    ${n!==null&&Ko(n.mesa)>0?y`<a class="kj__botao kj__botao--forte" href="#/kobijong/jogar"
          >Continuar: ${cs(n.tabuleiro).nome}, ${Ko(n.mesa)} peças</a
        >`:S}
    <h2>Mesa nova</h2>
    <div class="kj__tabuleiros">
      ${ss.map(t=>{let n=r[t.id];return y`<button
          type="button"
          class="kj__botao"
          data-tabuleiro=${t.id}
          @click=${()=>ms(t.id,e)}
        >
          <strong>${t.nome}</strong>
          <small>${t.nivel} · ${t.posicoes.length} peças</small>
          <small>${n===void 0?`sem tempo ainda`:`melhor: ${j(n)}`}</small>
        </button>`})}
    </div>
    <h2>Opções</h2>
    <div class="kj__opcoes">
      ${gs.map(([e,n])=>y`<label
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
        ${hs.map(([e,n])=>y`<label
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
  </main>`}function vs(e,t){let{posicoes:n}=cs(e.tabuleiro);us=[],q=``,qo(n,Go(e.mesa),t)?K===t?K=null:K===null||!$o(n,e.mesa,K,t)?K=t:(K=null,Ko(e.mesa)===0&&(ds=N(zo,e.tabuleiro,e.segundos))):q=`Essa peça está presa.`}function ys(e,t,n){let{posicoes:r}=cs(e.tabuleiro),i=Go(e.mesa),a=Math.max(...r.map(e=>e.z)),o=(Math.max(...r.map(e=>e.x))+2)*1.5+a*ls,s=(Math.max(...r.map(e=>e.y))+2)*2+a*ls,c=(e,t)=>`${(e/t*100).toFixed(3)}%`;return y`<div class="kj__tabuleiro" style="--razao: ${o/s}">
    ${r.map((l,u)=>{let d=O[e.mesa.faces[u]??0];if(i.has(u)||d===void 0)return S;let f=qo(r,i,u),p=(a-l.z)*ls;return y`<button
        type="button"
        class="kj__peca"
        style=${[`left: ${c(l.x*1.5+p,o)}`,`top: ${c(l.y*2+p,s)}`,`width: ${c(3,o)}`,`height: ${c(4,s)}`,`z-index: ${l.z*1e4+l.y*100+l.x}`,`color: ${d.cor}`,`--z: ${l.z}`].join(`; `)}
        aria-label=${d.nome}
        aria-pressed=${K===u}
        data-i=${u}
        data-face=${e.mesa.faces[u]}
        data-livre=${f}
        ?data-apagada=${t.marcarPresas&&!f}
        ?data-dica=${us.includes(u)}
        @click=${()=>{vs(e,u),Ho(e),n()}}
      >
        ${D(d.svg)}
      </button>`})}
  </div>`}function bs(e,t){let n=Uo(),r=cs(e.tabuleiro),i=Ko(e.mesa),a=i>0&&ts(r.posicoes,e.mesa)===null,o=n=>()=>{K=null,us=[],q=``,n(),Ho(e),t()};return y`<main class="kj" data-fundo=${n.fundo}>
    <header class="kj__topo">
      <a href="#/kobijong">‹ Menu</a>
      <strong>${r.nome}</strong>
      <span data-restam=${i}>${i} peças</span>
      ${n.relogio?y`<span>${j(e.segundos)}</span>`:S}
    </header>
    ${i===0?y`<section class="kj__fim">
          <h2>Mesa limpa!</h2>
          <p>Em ${j(e.segundos)}${ds?`, o seu melhor tempo.`:`.`}</p>
          <button
            type="button"
            class="kj__botao kj__botao--forte"
            @click=${()=>ms(e.tabuleiro,t)}
          >
            Jogar outra
          </button>
        </section>`:ys(e,n,t)}
    <p class="kj__recado" role="status">
      ${a?`Não há par livre: embaralhe ou desfaça.`:q}
    </p>
    <footer class="kj__acoes">
      <button
        type="button"
        class="kj__botao"
        data-acao="desfazer"
        ?disabled=${e.mesa.fora.length===0||i===0}
        @click=${o(()=>es(e.mesa))}
      >
        Desfazer
      </button>
      <button
        type="button"
        class="kj__botao"
        data-acao="dica"
        ?disabled=${i===0||a}
        @click=${o(()=>{us=ts(r.posicoes,e.mesa)??[]})}
      >
        Dica
      </button>
      <button
        type="button"
        class="kj__botao"
        data-acao="embaralhar"
        ?disabled=${i===0}
        @click=${o(()=>{ns(r.posicoes,e.mesa,Math.random)===null&&(q=`Estas peças não saem embaralhando: desfaça uma jogada.`)})}
      >
        Embaralhar
      </button>
    </footer>
  </main>`}function xs(e,t){let n=e===`jogar`?Vo():null;return n===null?_s(t):bs(n,t)}var Ss=`jogos_memoria_partida`,Cs=`jogos_memoria_recordes`,ws=()=>k(Ss),Ts=e=>A(Ss,e),Es={12:3,16:4,24:4};function Ds(e,t,n){let r=P(Array.from({length:t},(e,t)=>t),n).slice(0,Number(e)/2);return{tamanho:e,cartas:P([...r,...r],n),achadas:[],viradas:[],jogadas:0,segundos:0}}var Os=e=>e.achadas.length===e.cartas.length;function ks(e){e.viradas.length===2&&(e.viradas=[])}function As(e,t){if(ks(e),e.achadas.includes(t)||e.viradas.includes(t)||(e.viradas.push(t),e.viradas.length<2))return;e.jogadas+=1;let[n,r]=e.viradas;e.cartas[n]===e.cartas[r]&&(e.achadas.push(n,r),e.viradas=[])}var js=1200,Ms=!1,Ns;function Ps(){Ms=!1,clearTimeout(Ns)}function Fs(e,t){Ts(Ds(e,O.length,Math.random)),Ps(),o(`memoria/jogar`),t()}function Is(e,t,n){Os(e)||(clearTimeout(Ns),As(e,t),Os(e)&&(Ms=N(Cs,e.tamanho,e.jogadas)),Ts(e),e.viradas.length===2&&(Ns=setTimeout(()=>{ks(e),Ts(e),n()},js)),n())}function Ls(e){let t=ws(),n=M(Cs);return L({classe:`mm`,nome:`Memória`,regra:`Vire duas cartas por vez e ache todos os pares, no menor número de jogadas.`,continuar:t!==null&&!Os(t)?{href:`#/memoria/jogar`,texto:`Continuar: ${t.tamanho} cartas`}:null,escolhas:Object.keys(Es).map(t=>{let r=n[t];return{id:t,nome:`${t} cartas`,detalhe:r===void 0?`sem recorde`:`em ${F(r,`jogada`,`jogadas`)}`,escolher:()=>Fs(t,e)}})})}function Rs(e,t){let n=Es[e.tamanho],r=e.cartas.length/n;return y`<main class="jg mm">
    ${I(`#/memoria`,`Menu`,F(e.jogadas,`jogada`,`jogadas`),j(e.segundos))}
    <div class="mm__mesa" style=${`--colunas:${n};--linhas:${r}`}>
      ${e.cartas.map((n,r)=>{let i=e.achadas.includes(r),a=i||e.viradas.includes(r),o=O[n];return y`<button
          type="button"
          class="mm__carta"
          aria-label=${`Carta ${r+1}: ${a?o?.nome??``:`virada`}`}
          data-i=${r}
          ?data-aberta=${a}
          ?data-achada=${i}
          style=${a?`color:${o?.cor}`:``}
          @click=${()=>Is(e,r,t)}
        >
          ${a?D(o?.svg??``):S}
        </button>`})}
    </div>
    ${Os(e)?z(`Todos os pares!`,`Em ${F(e.jogadas,`jogada`,`jogadas`)} e ${j(e.segundos)}${Ms?`, o seu recorde`:``}.`,`Jogar outro`,()=>Fs(e.tamanho,t)):S}
  </main>`}var zs={id:`memoria`,nome:`Memória`,frase:`Vire as cartas e ache os pares.`,grupo:`Cartas e peças`,peca:()=>y`${D(O[1]?.svg??``)}`,tela:(e,t)=>{let n=e===`jogar`?ws():null;return n===null?Ls(t):Rs(n,t)},esquecer:Ps,bater:()=>{let e=ws();return e===null||Os(e)||e.jogadas+e.viradas.length===0?!1:(e.segundos+=1,Ts(e),!0)}},Bs=`jogos_minas_partida`,Vs=`jogos_minas_tempos`,Hs=()=>k(Bs),Us=e=>A(Bs,e),J={facil:{largura:8,altura:10,minas:10},medio:{largura:10,altura:14,minas:25},dificil:{largura:12,altura:17,minas:40}},Ws=e=>({nivel:e,estado:`novo`,minas:[],abertas:[],bandeiras:[],estourada:null,segundos:0});function Gs(e,t,n){let r=e%t,i=Math.floor(e/t),a=[];for(let e=-1;e<=1;e+=1)for(let o=-1;o<=1;o+=1){let s=r+o,c=i+e;(o!==0||e!==0)&&s>=0&&c>=0&&s<t&&c<n&&a.push(c*t+s)}return a}var Ks=e=>{let{largura:t,altura:n}=J[e];return Array.from({length:t*n},(e,r)=>Gs(r,t,n))};function qs(e,t){let{largura:n,altura:r}=J[e.nivel],i=new Set(e.minas);return Gs(t,n,r).filter(e=>i.has(e)).length}function Js(e,t,n){let{largura:r,altura:i}=J[e],a=r*i,o=Ks(e),s=new Set,c=new Set,l=e=>{let n=[e];for(;n.length>0;){let e=n.pop();if(s.has(e))continue;s.add(e);let r=o[e];r.some(e=>t.has(e))||n.push(...r)}},u=e=>{if(e.casas.size===0)return!1;if(e.minas===0)for(let t of e.casas)l(t);else if(e.minas===e.casas.size)for(let t of e.casas)c.add(t);else return!1;return!0};for(l(n);s.size<a-t.size;){let e=[];for(let n of s){let r=o[n],i=new Set(r.filter(e=>!s.has(e)&&!c.has(e)));if(i.size===0)continue;let a=r.filter(e=>t.has(e)).length;e.push({casas:i,minas:a-r.filter(e=>c.has(e)).length})}let n=Array.from({length:a},(e,t)=>t).filter(e=>!s.has(e)&&!c.has(e));if(e.push({casas:new Set(n),minas:t.size-c.size}),!e.some(u)&&!e.some(t=>e.some(e=>{if(t.casas.size>=e.casas.size)return!1;for(let n of t.casas)if(!e.casas.has(n))return!1;return u({casas:new Set([...e.casas].filter(e=>!t.casas.has(e))),minas:e.minas-t.minas})})))return!1}return!0}function Ys(e,t,n){let{largura:r,altura:i,minas:a}=J[e],o=new Set([t,...Gs(t,r,i)]),s=Array.from({length:r*i},(e,t)=>t).filter(e=>!o.has(e));for(;;){let r=P(s,n).slice(0,a);if(Js(e,new Set(r),t))return r}}var Xs=e=>e.estado===`ganhou`||e.estado===`perdeu`;function Zs(e,t){let{largura:n,altura:r,minas:i}=J[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.minas),c=[...t];for(;c.length>0;){let t=c.pop();if(a.has(t)||o.has(t))continue;if(s.has(t)){e.estado=`perdeu`,e.estourada=t;break}a.add(t);let i=Gs(t,n,r);i.some(e=>s.has(e))||c.push(...i)}e.abertas=[...a],e.estado===`jogando`&&a.size===n*r-i&&(e.estado=`ganhou`,e.bandeiras=[...e.minas])}function Qs(e,t,n){if(Xs(e)||e.bandeiras.includes(t))return;if(e.estado===`novo`&&(e.minas=Ys(e.nivel,t,n),e.estado=`jogando`),!e.abertas.includes(t)){Zs(e,[t]);return}let{largura:r,altura:i}=J[e.nivel],a=Gs(t,r,i);a.filter(t=>e.bandeiras.includes(t)).length===qs(e,t)&&Zs(e,a)}function $s(e,t){Xs(e)||e.abertas.includes(t)||(e.bandeiras=e.bandeiras.includes(t)?e.bandeiras.filter(e=>e!==t):[...e.bandeiras,t])}var ec={facil:`Fácil`,medio:`Médio`,dificil:`Difícil`},tc=400,nc=!1,rc=!1,ic,ac=!1;function oc(){clearTimeout(ic)}function sc(){nc=!1,rc=!1,oc()}function cc(e,t){Us(Ws(e)),sc(),o(`minas/jogar`),t()}function lc(e,t,n,r){Xs(e)||(n?$s(e,t):Qs(e,t,Math.random),e.estado===`ganhou`&&(rc=N(Vs,e.nivel,e.segundos)),Us(e),r())}function uc(e){let t=Hs(),n=M(Vs);return L({classe:`cm`,nome:`Campo Minado`,regra:`Abra todas as casas sem mina. O número conta as minas em volta. Segure o dedo para pôr uma bandeira. Nunca é preciso chutar.`,continuar:t!==null&&t.estado===`jogando`?{href:`#/minas/jogar`,texto:`Continuar: ${ec[t.nivel]}`}:null,escolhas:Object.keys(J).map(t=>{let r=n[t];return{id:t,nome:ec[t],detalhe:r===void 0?`${J[t].minas} minas`:j(r),escolher:()=>cc(t,e)}})})}function dc(e,t){let{largura:n,altura:r,minas:i}=J[e.nivel],a=new Set(e.abertas),o=new Set(e.bandeiras),s=new Set(e.estado===`perdeu`?e.minas:[]);return y`<main class="jg cm">
    ${I(`#/minas`,`Menu`,`${i-o.size} minas`,j(e.segundos))}
    <div class="cm__campo" style=${`--colunas:${n};--linhas:${r}`}>
      ${Array.from({length:n*r},(r,i)=>{let c=a.has(i),l=c?qs(e,i):0,u=o.has(i),d=s.has(i),f=d?`mina`:u?`bandeira`:c?`aberta, ${l}`:`fechada`;return y`<button
          type="button"
          class="cm__casa"
          aria-label=${`Linha ${Math.floor(i/n)+1}, coluna ${i%n+1}: ${f}`}
          data-i=${i}
          data-numero=${l}
          ?data-aberta=${c}
          ?data-bandeira=${u}
          ?data-mina=${d}
          ?data-estourada=${e.estourada===i}
          @pointerdown=${n=>{ac=!1,oc(),n.pointerType!==`mouse`&&(ic=setTimeout(()=>{ac=!0,lc(e,i,!0,t)},tc))}}
          @pointerup=${oc}
          @pointerleave=${oc}
          @pointercancel=${oc}
          @contextmenu=${n=>{n.preventDefault(),n.pointerType===`mouse`&&lc(e,i,!0,t)}}
          @click=${()=>{ac||lc(e,i,nc&&!c,t),ac=!1}}
        >
          ${d?`✹`:u?`⚑`:c&&l>0?l:S}
        </button>`})}
    </div>
    ${Xs(e)?z(e.estado===`ganhou`?`Campo limpo!`:`Era uma mina`,e.estado===`ganhou`?`Em ${j(e.segundos)}${rc?`, o seu melhor tempo`:``}.`:`A próxima mesa também sai sem chutar.`,`Jogar outro`,()=>cc(e.nivel,t)):y`<div class="jg__acoes jg__largura">
            ${R(`bandeira`,`⚑ Pôr bandeiras`,()=>{nc=!nc,t()},{ligado:nc})}
          </div>`}
  </main>`}var fc={id:`minas`,nome:`Campo Minado`,frase:`Leia os números e desvie das minas. Nunca é preciso chutar.`,grupo:`Raciocínio`,peca:()=>y`⚑`,tela:(e,t)=>{let n=e===`jogar`?Hs():null;return n===null?uc(t):dc(n,t)},esquecer:sc,bater:()=>{let e=Hs();return e===null||e.estado!==`jogando`?!1:(e.segundos+=1,Us(e),!0)}},pc=`jogos_sombra_partida`,mc=`jogos_sombra_recordes`,hc=()=>k(pc),gc=e=>A(pc,e),_c={facil:{lado:5,muros:3,buracos:2,minimo:5,maximo:8},medio:{lado:6,muros:5,buracos:4,minimo:9,maximo:13},dificil:{lado:7,muros:8,buracos:6,minimo:14,maximo:24}},vc=(e,t)=>t.buracos.includes(e.sombra),yc=(e,t)=>e.eu===t.sol&&e.sombra===t.lua;function bc(e,t,n){let r=V(e.eu,t,n.lado,n.lado);if(r===null||r===e.sombra||n.muros.includes(r)||n.buracos.includes(r))return null;let i=xc(e,n);return{eu:r,sombra:i===null||i===r?e.sombra:i,anterior:t}}function xc(e,t){if(e.anterior===null)return null;let n=V(e.sombra,e.anterior,t.lado,t.lado);return n===null||t.muros.includes(n)?null:n}function Sc(e,t){let n=e=>`${e.eu}/${e.sombra}/${e.anterior}`,r=new Set([n(e)]),i=[{posicao:e,caminho:[]}];for(;i.length>0;){let e=[];for(let{posicao:a,caminho:o}of i){if(yc(a,t))return o;for(let i of gi){let s=bc(a,i,t);s===null||vc(s,t)||r.has(n(s))||(r.add(n(s)),e.push({posicao:s,caminho:[...o,i]}))}}i=e}return null}function Cc(e,t){let{lado:n,muros:r,buracos:i,minimo:a,maximo:o}=_c[e],s=Array.from({length:n*n},(e,t)=>t);for(;;){let c=P(s,t),[l,u,d,f]=c,p={lado:n,muros:c.slice(4,4+r),buracos:c.slice(4+r,4+r+i),sol:d,lua:f},m={eu:l,sombra:u,anterior:null},ee=Sc(m,p);if(!(ee===null||ee.length<a||ee.length>o))return{...m,nivel:e,mapa:p,inicio:m,meta:ee.length,passos:0,historico:[]}}}var wc=({eu:e,sombra:t,anterior:n})=>({eu:e,sombra:t,anterior:n});function Tc(e,t){if(yc(e,e.mapa)||vc(e,e.mapa))return!1;let n=bc(e,t,e.mapa);return n!==null&&(e.historico.push(wc(e)),Object.assign(e,n),e.passos+=1,!0)}function Ec(e){let t=e.historico.pop();t&&Object.assign(e,t)}function Dc(e){Object.assign(e,wc(e.inicio),{historico:[]})}var Oc={cima:`↑`,direita:`→`,baixo:`↓`,esquerda:`←`},kc=!1;function Ac(){kc=!1}function jc(e,t){gc(Cc(e,Math.random)),Ac(),o(`sombra/jogar`),t()}function Mc(e,t,n){t(),gc(e),n()}function Nc(e,t,n){Mc(e,()=>{Tc(e,t)&&yc(e,e.mapa)&&(kc=N(mc,e.nivel,e.passos))},n)}function Pc(e){let t=hc(),n=M(mc);return L({classe:`so`,nome:`Sombra`,regra:`A sua sombra repete o passo que você deu antes. Você não pisa em buraco; ela cai. Ponha você no sol e a sombra na lua ao mesmo tempo, em poucos passos.`,continuar:t!==null&&!yc(t,t.mapa)?{href:`#/sombra/jogar`,texto:`Continuar: ${H[t.nivel]}`}:null,escolhas:Si.map(t=>{let r=n[t];return{id:t,nome:H[t],detalhe:r===void 0?`sem recorde`:`melhor: ${r}`,escolher:()=>jc(t,e)}})})}function Fc(e,t){let{mapa:n}=e,r=xc(e,n),i=r!==null&&n.buracos.includes(r),a=vc(e,n);return y`<main class="jg so">
    ${I(`#/sombra`,`Menu`,F(e.passos,`passo`,`passos`),`meta ${e.meta}`)}
    ${Ci(`so__terreno`,n.lado,e.eu,t=>{let r=n.muros.includes(t)?`muro`:n.buracos.includes(t)?`buraco`:t===n.sol?`sol`:t===n.lua?`lua`:``,o=t===n.sol?`☀`:t===n.lua?`☾`:S,s=e.anterior===null?``:Oc[e.anterior];return{marca:r,nome:t===e.eu?`você`:t===e.sombra?`a sombra`:r||`chão`,conteudo:t===e.eu?y`<span class="so__eu"></span>`:t===e.sombra?y`<span class="so__sombra" ?data-perigo=${i||a}>${s}</span>`:o}},n=>Nc(e,n,t))}
    ${yc(e,n)?z(`Sol e lua!`,zr(e.passos,e.meta,kc),`Jogar outro`,()=>jc(e.nivel,t)):y`<p class="jg__aviso" role="status">
              ${a?`A sombra caiu. Desfaça ou recomece.`:i?`Cuidado: o próximo passo da sombra é um buraco.`:``}
            </p>
            <div class="jg__acoes jg__largura">
              ${R(`desfazer`,`Desfazer`,()=>Mc(e,()=>Ec(e),t),{desligado:e.historico.length===0})}
              ${R(`recomecar`,`Recomeçar`,()=>Mc(e,()=>Dc(e),t),{desligado:e.historico.length===0})}
            </div>`}
  </main>`}var Ic={id:`sombra`,nome:`Sombra`,frase:`A sua sombra anda um passo atrasada.`,grupo:`Raciocínio`,peca:()=>y`☾`,tela:(e,t)=>{let n=e===`jogar`?hc():null;return n===null?Pc(t):Fc(n,t)},esquecer:Ac,tecla:(e,t)=>{let n=yi(e),r=hc();return n===null||r===null?!1:(Nc(r,n,t),!0)}},Lc=`jogos_sonar_partida`,Rc=`jogos_sonar_recordes`,zc=()=>k(Lc),Bc=e=>A(Lc,e),Vc={facil:{lado:5,pedras:2,meta:5},medio:{lado:6,pedras:3,meta:7},dificil:{lado:7,pedras:4,meta:10}};function Hc(e,t,n){return Math.min(...e.map(e=>Math.abs(e%n-t%n)+Math.abs(Math.floor(e/n)-Math.floor(t/n))))}function Uc(e,t){let{lado:n,pedras:r}=Vc[e];return{nivel:e,pedras:P(Array.from({length:n*n},(e,t)=>t),t).slice(0,r),sondas:[],provas:[],marcas:[],erros:0,resolvida:!1}}var Wc=e=>e.sondas.length+2*e.erros,Gc=(e,t)=>e.sondas.includes(t)||e.provas.includes(t);function Kc(e,t){!e.resolvida&&!Gc(e,t)&&e.sondas.push(t)}function qc(e,t){e.resolvida||(e.marcas.includes(t)?e.marcas=e.marcas.filter(e=>e!==t):e.marcas.length<Vc[e.nivel].pedras&&e.marcas.push(t))}function Jc(e){let{lado:t,pedras:n}=Vc[e.nivel];if(e.resolvida||e.marcas.length!==n)return null;let r=Array.from({length:t*t},(e,t)=>t).filter(n=>Hc(e.marcas,n,t)!==Hc(e.pedras,n,t)),i=r.find(t=>!Gc(e,t))??r[0];return i===void 0?(e.resolvida=!0,null):(e.erros+=1,Gc(e,i)||e.provas.push(i),i)}var Yc=!1,Xc=``,Zc=!1;function Qc(){Yc=!1,Xc=``,Zc=!1}function $c(e,t){Bc(Uc(e,Math.random)),Qc(),o(`sonar/jogar`),t()}function el(e,t,n){Xc=``,t(),Bc(e),n()}function tl(e){let t=zc(),n=M(Rc);return L({classe:`sn`,nome:`Sonar`,regra:`Há pedras escondidas no mar. Cada sondagem diz só a quantos passos (para os lados e para cima ou baixo) está a mais próxima. Descubra onde estão, marque e confira, gastando pouco.`,continuar:t!==null&&!t.resolvida?{href:`#/sonar/jogar`,texto:`Continuar: ${H[t.nivel]}`}:null,escolhas:Si.map(t=>{let r=n[t];return{id:t,nome:H[t],detalhe:r===void 0?`${Vc[t].pedras} pedras`:`melhor: ${r}`,escolher:()=>$c(t,e)}})})}function nl(e,t){let{lado:n,pedras:r,meta:i}=Vc[e.nivel],a=n=>()=>el(e,()=>Yc?qc(e,n):Kc(e,n),t);return y`<main class="jg sn">
    ${I(`#/sonar`,`Menu`,`gasto ${Wc(e)}`,`meta ${i}`)}
    <div class="sn__mar jg__largura" style=${`--lado:${n}`}>
      ${Array.from({length:n*n},(t,r)=>{let i=Gc(e,r),o=e.marcas.includes(r),s=e.resolvida&&e.pedras.includes(r),c=i?Hc(e.pedras,r,n):null;return y`<button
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
          ${c??(o?`◆`:S)}
        </button>`})}
    </div>
    ${e.resolvida?z(`Achou!`,zr(Wc(e),i,Zc),`Jogar outro`,()=>$c(e.nivel,t)):y`<p class="jg__aviso" role="status">
              ${Xc||`Marcadas ${e.marcas.length} de ${r}.`}
            </p>
            <div class="jg__acoes jg__largura">
              ${R(`sondar`,`Sondar`,()=>{Yc=!1,t()},{ligado:!Yc})}
              ${R(`marcar`,`Marcar ◆`,()=>{Yc=!0,t()},{ligado:Yc})}
              ${R(`conferir`,`Conferir`,()=>el(e,()=>{Jc(e)===null?e.resolvida&&(Zc=N(Rc,e.nivel,Wc(e))):Xc=`Não é aí: veja a casa com a borda vermelha. Custou 2.`},t),{desligado:e.marcas.length!==r})}
            </div>`}
  </main>`}var rl={id:`sonar`,nome:`Sonar`,frase:`Sonde o mar e descubra onde estão as pedras.`,grupo:`Raciocínio`,peca:()=>y`◎`,tela:(e,t)=>{let n=e===`jogar`?zc():null;return n===null?tl(t):nl(n,t)},esquecer:Qc},il=`jogos_sudoku_partida`,al=`jogos_sudoku_opcoes`,ol=`jogos_sudoku_tempos`,sl={relogio:!0,marcarRepetidos:!0,conferir:!1},cl=()=>k(il),ll=e=>A(il,e),ul=()=>({...sl,...k(al)}),dl=e=>A(al,e),fl=[1,2,3,4,5,6,7,8,9],Y=Array.from({length:81},(e,t)=>t),pl=[0,1,2,3,4,5,6,7,8].flatMap(e=>[Y.filter(t=>Math.floor(t/9)===e),Y.filter(t=>t%9===e),Y.filter(t=>Math.floor(t/27)*3+Math.floor(t%9/3)===e)]),ml=Y.map(e=>[...new Set(pl.filter(t=>t.includes(e)).flat().filter(t=>t!==e))]);function hl(e,t){let n=new Set(ml[t]?.map(t=>e[t]));return fl.filter(e=>!n.has(e))}function gl(e,t){let n=[...e],r=[];for(;n.length>0;)r.push(...n.splice(Math.floor(t()*n.length),1));return r}function _l(e){let t=null;for(let n of Y){if(e[n]!==0)continue;let r=hl(e,n);if((t===null||r.length<t.opcoes.length)&&(t={casa:n,opcoes:r}),r.length<2)break}return t}function vl(e,t=2){let n=[...e],r=0,i=()=>{let e=_l(n);if(e===null)r+=1;else for(let a of e.opcoes)if(n[e.casa]=a,i(),n[e.casa]=0,r>=t)return};return i(),r}function yl(e){let t=Y.map(()=>0),n=()=>{let r=_l(t);if(r===null)return!0;for(let i of gl(r.opcoes,e)){if(t[r.casa]=i,n())return!0;t[r.casa]=0}return!1};return n(),t}function bl(e){let t=Y.map(t=>e[t]===0?hl(e,t):[]);for(let e of Y){let[n,r]=t[e]??[];if(n!==void 0&&r===void 0)return[e,n]}for(let e of pl)for(let n of fl){let[r,i]=e.filter(e=>t[e]?.includes(n));if(r!==void 0&&i===void 0)return[r,n]}return null}function xl(e){let t=[...e];for(let e=bl(t);e!==null;e=bl(t))t[e[0]]=e[1];return!t.includes(0)}var Sl={facil:40,medio:31,dificil:24};function Cl(e,t,n){let r=[...e],i=81;for(let e of gl(Y,n)){if(i<=Sl[t])break;let n=r[e]??0;r[e]=0,(t===`dificil`?vl(r)===1:xl(r))?--i:r[e]=n}return r}function wl(e,t){let n=yl(t),r=Cl(n,e,t);for(let i=0;i<20&&e===`dificil`&&xl(r);i++)n=yl(t),r=Cl(n,e,t);return{nivel:e,dados:r,solucao:n,valores:[...r],notas:Y.map(()=>0),historico:[],segundos:0,dicas:0}}function Tl(e,t){let n=[];for(let[r,i,a]of t)n.push([r,e.valores[r]??0,e.notas[r]??0]),e.valores[r]=i,e.notas[r]=a;n.length>0&&e.historico.push(n)}function El(e,t,n){if(e.dados[t]!==0)return;if(e.valores[t]===n){Tl(e,[[t,0,0]]);return}let r=(ml[t]??[]).flatMap(t=>{let r=e.notas[t]??0;return r&1<<n?[[t,e.valores[t]??0,r&~(1<<n)]]:[]});Tl(e,[[t,n,0],...r])}function Dl(e,t,n){e.dados[t]===0&&e.valores[t]===0&&Tl(e,[[t,0,(e.notas[t]??0)^1<<n]])}function Ol(e,t){e.dados[t]!==0||e.valores[t]===0&&e.notas[t]===0||Tl(e,[[t,0,0]])}function kl(e){for(let[t,n,r]of e.historico.pop()??[])e.valores[t]=n,e.notas[t]=r}function Al(e,t){let n=t=>e.valores[t]!==e.solucao[t],r=t!==null&&n(t)?t:Y.find(n);return r===void 0?null:(El(e,r,e.solucao[r]??0),e.dicas+=1,r)}function jl(e){return new Set(Y.filter(t=>e[t]!==0&&ml[t]?.some(n=>e[n]===e[t])))}function Ml(e){return e.valores.every((t,n)=>t===e.solucao[n])}var Nl=[[`facil`,`Fácil`],[`medio`,`Médio`],[`dificil`,`Difícil`]],Pl=e=>Nl.find(([t])=>t===e)?.[1]??e,Fl=[[`relogio`,`Mostrar o tempo`],[`marcarRepetidos`,`Marcar os números repetidos`],[`conferir`,`Avisar quando o número está errado`]],X=null,Z=!1,Il=!1;function Ll(){X=null,Z=!1,Il=!1}function Rl(){let e=cl();return e===null||Ml(e)?!1:(e.segundos+=1,ll(e),ul().relogio)}function zl(e,t){ll(wl(e,Math.random)),Ll(),o(`sudoku/jogar`),t()}function Bl(e,t,n){Ml(e)||(t(),Ml(e)&&e.dicas===0&&(Il=N(ol,e.nivel,e.segundos)),ll(e),n())}function Vl(e,t){X!==null&&(Z?Dl(e,X,t):El(e,X,t))}var Hl={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9};function Ul(e,t){let n=cl();if(n===null)return!1;let r=Hl[e];if(r!==void 0)X=X===null?0:(X+r+81)%81,t();else if(/^[1-9]$/.test(e))Bl(n,()=>Vl(n,Number(e)),t);else if(e===`Backspace`||e===`Delete`)Bl(n,()=>X!==null&&Ol(n,X),t);else if(e.toLowerCase()===`n`)Z=!Z,t();else return!1;return!0}function Wl(e){let t=ul(),n=cl(),r=M(ol);return y`<main class="sd">
    <header class="sd__topo">
      <a href="#/home">‹ Jogos</a>
      <h1>Sudoku</h1>
    </header>
    <p class="sd__largura">
      Complete a grade: cada linha, coluna e quadrado leva os números de 1 a 9, sem repetir.
    </p>
    ${n!==null&&!Ml(n)?y`<a class="sd__botao sd__botao--forte sd__largura" href="#/sudoku/jogar"
          >Continuar: ${Pl(n.nivel)}</a
        >`:S}
    <h2 class="sd__largura">Jogo novo</h2>
    <div class="sd__niveis sd__largura">
      ${Nl.map(([t,n])=>{let i=r[t];return y`<button
          type="button"
          class="sd__botao"
          data-nivel=${t}
          @click=${()=>zl(t,e)}
        >
          <strong>${n}</strong>
          <small>${i===void 0?`sem tempo ainda`:`melhor: ${j(i)}`}</small>
        </button>`})}
    </div>
    <h2 class="sd__largura">Opções</h2>
    <div class="sd__opcoes sd__largura">
      ${Fl.map(([n,r])=>y`<label
            ><input
              type="checkbox"
              name=${n}
              .checked=${t[n]}
              @change=${r=>{dl({...t,[n]:r.target.checked}),e()}}
            />
            ${r}</label
          >`)}
    </div>
  </main>`}function Gl(e,t,n){let r=t.marcarRepetidos?jl(e.valores):new Set,i=new Set(X===null?[]:ml[X]),a=X===null?0:e.valores[X];return y`<div class="sd__grade">
    ${e.valores.map((o,s)=>{let c=e.dados[s]!==0,l=r.has(s)||t.conferir&&o!==0&&o!==e.solucao[s],u=e.notas[s]??0;return y`<button
        type="button"
        class="sd__casa"
        aria-label=${`Linha ${Math.floor(s/9)+1}, coluna ${s%9+1}: ${o===0?`vazia`:o}`}
        aria-pressed=${X===s}
        data-i=${s}
        data-valor=${o}
        ?data-dado=${c}
        ?data-vizinha=${i.has(s)}
        ?data-igual=${o!==0&&o===a}
        ?data-errada=${l}
        @click=${()=>{X=s,n()}}
      >
        ${o===0?u===0?S:y`<span class="sd__notas"
                >${fl.map(e=>y`<i>${u&1<<e?e:``}</i>`)}</span
              >`:o}
      </button>`})}
  </div>`}function Kl(e,t){let n=ul(),r=Ml(e),i=n=>()=>Bl(e,n,t);return y`<main class="sd">
    <header class="sd__topo">
      <a href="#/sudoku">‹ Menu</a>
      <strong>${Pl(e.nivel)}</strong>
      <span>${n.relogio?j(e.segundos):S}</span>
    </header>
    ${Gl(e,n,t)}
    ${r?y`<section class="sd__fim" role="status">
          <h2>Resolvido!</h2>
          <p>
            Em ${j(e.segundos)}${Il?`, o seu melhor tempo`:``}${e.dicas>0?`, com ${e.dicas} ${e.dicas===1?`dica`:`dicas`}`:``}.
          </p>
          <button
            type="button"
            class="sd__botao sd__botao--forte"
            @click=${()=>zl(e.nivel,t)}
          >
            Jogar outro
          </button>
        </section>`:y`<div class="sd__acoes sd__largura">
            <button
              type="button"
              class="sd__botao"
              data-acao="desfazer"
              ?disabled=${e.historico.length===0}
              @click=${i(()=>kl(e))}
            >
              Desfazer
            </button>
            <button
              type="button"
              class="sd__botao"
              data-acao="apagar"
              @click=${i(()=>X!==null&&Ol(e,X))}
            >
              Apagar
            </button>
            <button
              type="button"
              class="sd__botao"
              data-acao="anotar"
              aria-pressed=${Z}
              @click=${()=>{Z=!Z,t()}}
            >
              Anotar
            </button>
            <button
              type="button"
              class="sd__botao"
              data-acao="dica"
              @click=${i(()=>{X=Al(e,X)})}
            >
              Dica
            </button>
          </div>
          <div class="sd__numeros sd__largura">
            ${fl.map(t=>y`<button
                  type="button"
                  class="sd__botao"
                  data-numero=${t}
                  ?data-completo=${e.valores.filter(e=>e===t).length>=9}
                  @click=${i(()=>Vl(e,t))}
                >
                  ${t}
                </button>`)}
          </div>`}
  </main>`}function ql(e,t){let n=e===`jogar`?cl():null;return n===null?Wl(t):Kl(n,t)}var Jl=(e,t)=>b`
  <path d="M10 64 V34 C10 6 54 6 54 34 V64 Z" fill=${e}></path>
  <circle cx="23" cy="30" r="4" fill="#1d1208"></circle>
  <circle cx="41" cy="30" r="4" fill="#1d1208"></circle>
  <ellipse cx="32" cy="42" rx="10" ry="7" fill=${t}></ellipse>
  <rect x="27" y="49" width="10" height="7" rx="1" fill="#fff"></rect>`,Yl=b`
  <path d="M38 20 q8 -14 16 -8" stroke="#7a5a2b" stroke-width="4" fill="none"></path>
  <circle cx="55" cy="11" r="5" fill="#f28c28"></circle>
  <circle cx="31" cy="40" r="22" fill="#26262e"></circle>
  <circle cx="23" cy="32" r="5" fill="#6b6b7a"></circle>`,Xl={toupeira:Jl(`#8a5a3c`,`#e8a09a`),dourada:Jl(`#e0a100`,`#fbe3a0`),bomba:Yl},Zl=e=>y`<svg viewBox="0 0 64 64" aria-hidden="true">${Xl[e]}</svg>`,Ql=`jogos_toupeiras_recordes`,$l=6e4,eu=3e3,tu=()=>({resta:$l,tocas:Array.from({length:9},()=>null),espera:500,pontos:0,seguidas:0,maiorSequencia:0}),nu=e=>Math.min(5,1+Math.floor(e.seguidas/5)),ru=e=>1-e.resta/$l;function iu(e,t,n){if(e.resta<=0||(e.resta=Math.max(0,e.resta-t),e.tocas.forEach((n,r)=>{n!==null&&(n.resta-=t,n.resta>0||(e.tocas[r]=null,n.tipo!==`bomba`&&(e.seguidas=0)))}),e.espera-=t,e.espera>0))return;e.espera=800-450*ru(e);let r=e.tocas.flatMap((e,t)=>e===null?[t]:[]),i=r[Un(r.length,n)];if(i===void 0)return;let a=n(),o=a<.08?`dourada`:a<.23?`bomba`:`toupeira`,s=1300-700*ru(e);e.tocas[i]={tipo:o,resta:o===`dourada`?s*.7:s}}function au(e,t){let n=e.tocas[t];return e.resta<=0||n==null?null:(e.tocas[t]=null,n.tipo===`bomba`?(e.resta=Math.max(0,e.resta-eu),e.seguidas=0):(e.pontos+=n.tipo===`dourada`?100:10*nu(e),e.seguidas+=1,e.maiorSequencia=Math.max(e.maiorSequencia,e.seguidas)),n.tipo)}var ou={toupeira:`toupeira`,dourada:`toupeira dourada`,bomba:`bomba`},su=[`7`,`8`,`9`,`4`,`5`,`6`,`1`,`2`,`3`],Q=null,cu=null;function lu(){cu?.parar(),cu=null,Q=null}function uu(e){cu?.parar(),Q={rodada:tu(),parada:!1,recorde:!1},cu=Rr(t=>{let n=Q;n===null||n.parada||n.rodada.resta<=0||(iu(n.rodada,t,Math.random),du(),e())},()=>{Q!==null&&(Q.parada=!0),e()}),e()}function du(){Q===null||Q.rodada.resta>0||(Q.recorde=Hn(`jogos_toupeiras_recordes`,`minuto`,Q.rodada.pontos)||Q.recorde)}function fu(e,t){Q===null||Q.parada||(au(Q.rodada,e),du(),t())}function pu(e){let t=M(Ql).minuto;return L({classe:`tp`,nome:`Toupeiras`,regra:`Toque nas toupeiras antes que se escondam. Em sequência valem mais, a dourada vale muito, e a bomba leva três segundos.`,titulo:`Um minuto`,escolhas:[{id:`jogar`,nome:`Jogar`,detalhe:t===void 0?`sem recorde`:`recorde: ${t}`,escolher:()=>{lu(),o(`toupeiras/jogar`),e()}}]})}function mu(e){Q===null&&uu(e);let t=Q,n=t.rodada;return y`<main class="jg tp">
    ${I(`#/toupeiras`,`Menu`,`${n.pontos} pontos`,`${Math.ceil(n.resta/1e3)} s`)}
    <p class="tp__sequencia">${n.seguidas>1?`${n.seguidas} seguidas · ×${nu(n)}`:``}</p>
    <div class="tp__campo">
      ${Array.from({length:9},(t,r)=>{let i=n.tocas[r];return y`<button
          type="button"
          class="tp__toca"
          data-i=${r}
          data-tipo=${i?.tipo??``}
          aria-label=${`Toca ${su[r]}: ${i?ou[i.tipo]:`vazia`}`}
          @pointerdown=${()=>fu(r,e)}
          @click=${t=>{t.detail===0&&fu(r,e)}}
        >
          ${i?Zl(i.tipo):S}
        </button>`})}
    </div>
    ${n.resta<=0?z(`Tempo!`,`${n.pontos} pontos${t.recorde?`, o seu recorde`:``}. Maior sequência: ${n.maiorSequencia}.`,`De novo`,()=>uu(e)):y`<div class="jg__acoes jg__largura">
            ${R(`pausar`,t.parada?`Continuar`:`Pausar`,()=>{t.parada=!t.parada,e()})}
          </div>`}
  </main>`}var hu=[{id:`sudoku`,nome:`Sudoku`,frase:`Três níveis, anotações e dica. Uma solução só em cada jogo.`,grupo:`Raciocínio`,peca:()=>y`9`,tela:ql,esquecer:Ll,bater:Rl,tecla:Ul},{id:`kobijong`,nome:`Kobijong`,frase:`Mahjong paciência da casa: três tabuleiros, sempre com solução.`,grupo:`Cartas e peças`,peca:()=>y`${D(O[0]?.svg??``)}`,tela:xs,esquecer:fs,bater:ps},{id:`bicharada`,nome:`Bicharada`,frase:`Encaixe as cartas pelos bichos iguais, sozinho ou em até quatro.`,grupo:`Cartas e peças`,peca:()=>y`${D(Vn[0]?.svg??``)}`,tela:Ir,esquecer:wr},fc,Na,zs,fa,{id:`toupeiras`,nome:`Toupeiras`,frase:`Um minuto para pegar todas as que aparecerem.`,grupo:`Reflexo`,peca:()=>Zl(`toupeira`),tela:(e,t)=>e===`jogar`?mu(t):pu(t),esquecer:lu,tecla:(e,t)=>{let n=su.indexOf(e);return n<0?!1:(fu(n,t),!0)}},hi,rl,Io,so,Ji,Ic],gu={projetos:{loja:{versao:`2.0.11`,build:`2026-12-05T22:09:46.633Z`},bioma:{versao:`2.0.0`,build:`2026-12-08T21:58:16.188Z`},admin:{versao:`2.0.15`,build:`2026-12-08T21:58:16.188Z`},note:{versao:`2.0.7`,build:`2026-12-05T22:25:26.921Z`},ui:{versao:`2.0.27`,build:`2026-12-08T20:02:54.116Z`},dev:{versao:`2.0.27`,build:`2026-12-08T21:56:34.715Z`},corretor:{versao:`2.0.7`,build:`2026-12-08T20:14:51.788Z`},gota:{versao:`0.1.4`,build:`2026-12-08T20:04:25.297Z`},jogos:{versao:`2.0.3`,build:`2026-12-08T20:48:29.749Z`},org:{versao:`2.0.6`,build:`2026-12-05T22:41:29.085Z`},vendas:{versao:`2.0.8`,build:`2026-12-05T22:47:03.933Z`},sql:{versao:`3.54.1`,build:`2026-12-04T20:08:58.000Z`}},componentesUi:96,pacotes:[{nome:`@kobi/admin`,versao:`2.0.15`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.7`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.27`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.4`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.3`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.11`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.7`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.6`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.8`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.27`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151463,testes:58},admin:{arquivos:82,linhas:23317,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:72,linhas:15759,testes:8},vendas:{arquivos:16,linhas:1658,testes:1},jogos:{arquivos:72,linhas:7062,testes:14},dev:{arquivos:44,linhas:13038,testes:20},ui:{arquivos:432,linhas:67191,testes:116},bioma:{arquivos:163,linhas:50265,testes:74}},atividade:{loja:[0,0,0,0,0,0,7,76,77,94,48,11],admin:[6,28,23,23,15,17,12,18,11,19,25,22],note:[14,43,29,45,17,8,1,10,6,14,33,11],org:[0,0,28,47,7,3,0,9,7,14,38,9],corretor:[0,0,0,0,0,0,0,0,0,27,35,8],gota:[0,0,0,0,0,0,0,0,0,0,14,24],vendas:[0,0,0,0,0,0,6,12,7,13,15,8],jogos:[0,0,0,0,0,0,0,0,0,0,0,22],dev:[3,13,22,15,18,26,17,33,29,20,37,23],ui:[11,20,20,26,11,8,2,18,19,22,41,10],bioma:[9,24,45,27,17,25,17,34,46,34,80,52]}}.projetos.jogos?.versao??``;function _u(e,t){return y`<div class="estante">
    <header class="estante__barra">
      <img src="./icons/kobi-jogos.svg" alt="" width="40" height="40" />
      <h1>${e}</h1>
    </header>
    <main id="conteudo">${t}</main>
  </div>`}var vu=[`Raciocínio`,`Cartas e peças`,`Reflexo`];function yu(e){return y`<a class="estante__jogo" href=${`#/${e.id}`}>
    <span class="estante__peca" aria-hidden="true">${e.peca()}</span>
    <span>
      <strong>${e.nome}</strong>
      <small>${e.frase}</small>
    </span>
  </a>`}function bu(){return _u(t.displayName,y`
      ${vu.map(e=>{let t=hu.filter(t=>t.grupo===e);return t.length===0?S:y`<h2 class="estante__grupo">${e}</h2>
              ${t.map(yu)}`})}
      <footer class="estante__rodape"><a href="#/sobre">Sobre, privacidade e créditos</a></footer>
    `)}function xu(){return _u(`Sobre`,y`
      <div class="estante__texto">
        ${gu===``?S:y`<p>${t.displayName} ${gu}</p>`}
        <h2>Privacidade</h2>
        <p>
          Não há conta, anúncio nem medição de uso. As partidas, os tempos e as opções ficam só neste
          aparelho, e nada sai dele.
        </p>
        <h2>Créditos</h2>
        <p>
          Todos os jogos são da casa. Os desenhos das peças, das cartas e dos bichos são os Tabler
          Icons (licença MIT).
        </p>
        <p><a href="#/home">Voltar aos jogos</a></p>
      </div>
    `)}i(`./ui`);var Su=document.querySelector(`#app`),$={modulo:`home`,args:[],query:new URLSearchParams},Cu=()=>hu.find(e=>e.id===$.modulo);function wu(){let e=Cu();return e===void 0?$.modulo===`sobre`?xu():bu():e.tela($.args[0],Du)}function Tu(){if(Su===null)return;let e=Cu()?.nome;document.title=e===void 0?t.displayName:`${e} — ${t.displayName}`,Ye(y`${it(`${$.modulo}/${$.args[0]??``}`,wu())}`,Su)}var Eu=!1;function Du(){Eu||(Eu=!0,requestAnimationFrame(()=>{Eu=!1,Tu()}))}function Ou(){if(Su===null)return;Su.removeAttribute(`aria-busy`),s(e=>{$=e;for(let e of hu)e.esquecer();scrollTo({top:0}),Du()}),document.addEventListener(`keydown`,e=>{$.args[0]===`jogar`&&!(e.ctrlKey||e.metaKey||e.altKey)&&Cu()?.tecla?.(e.key,Du)&&e.preventDefault()}),setInterval(()=>{document.hidden||$.args[0]!==`jogar`||Cu()?.bater?.()&&Du()},1e3);let e=gt({onNeedRefresh(){u({titulo:`Versão nova do Kobi Jogos.`,texto:`A sua partida continua.`,acao:`Atualizar`},()=>{e(!0)})}});navigator.storage?.persist?.().catch(()=>!1)}location.hash===``&&o(`home`);try{Ou()}catch(e){console.error(`Kobi Jogos: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)}export{_t as n,vt as t};