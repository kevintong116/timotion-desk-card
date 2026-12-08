function t(t,e,i,s){var n,o=arguments.length,r=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(r=(o<3?n(r):o>3?n(e,i,r):n(e,i))||r);return o>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),n=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(i,t,s)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:h,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,g=globalThis,m=g.trustedTypes,f=m?m.emptyScript:"",A=g.reactiveElementPolyfillSupport,_=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!h(t,e),y={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let E=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(_("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_("properties"))){const t=this.properties,e=[...d(t),...u(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),n=e.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??b)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};E.elementStyles=[],E.shadowRootOptions={mode:"open"},E[_("elementProperties")]=new Map,E[_("finalized")]=new Map,A?.({ReactiveElement:E}),(g.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,x=t=>t,w=$.trustedTypes,C=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,B="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,D="?"+k,O=`<${D}>`,P=document,S=()=>P.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,Q=Array.isArray,M="[ \t\n\f\r]",G=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,H=/>/g,z=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,T=/"/g,L=/^(?:script|style|textarea|title)$/i,I=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),R=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),F=new WeakMap,V=P.createTreeWalker(P,129);function W(t,e){if(!Q(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",r=G;for(let e=0;e<i;e++){const i=t[e];let a,h,c=-1,l=0;for(;l<i.length&&(r.lastIndex=l,h=r.exec(i),null!==h);)l=r.lastIndex,r===G?"!--"===h[1]?r=j:void 0!==h[1]?r=H:void 0!==h[2]?(L.test(h[2])&&(n=RegExp("</"+h[2],"g")),r=z):void 0!==h[3]&&(r=z):r===z?">"===h[0]?(r=n??G,c=-1):void 0===h[1]?c=-2:(c=r.lastIndex-h[2].length,a=h[1],r=void 0===h[3]?z:'"'===h[3]?T:U):r===T||r===U?r=z:r===j||r===H?r=G:(r=z,n=void 0);const d=r===z&&t[e+1].startsWith("/>")?" ":"";o+=r===G?i+O:c>=0?(s.push(a),i.slice(0,c)+B+i.slice(c)+k+d):i+k+(-2===c?e:d)}return[W(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class X{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const r=t.length-1,a=this.parts,[h,c]=K(t,e);if(this.el=X.createElement(h,i),V.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=V.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(B)){const e=c[o++],i=s.getAttribute(t).split(k),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?et:"?"===r[1]?it:"@"===r[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(k)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(L.test(s.tagName)){const t=s.textContent.split(k),e=t.length-1;if(e>0){s.textContent=w?w.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],S()),V.nextNode(),a.push({type:2,index:++n});s.append(t[e],S())}}}else if(8===s.nodeType)if(s.data===D)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(k,t+1));)a.push({type:7,index:n}),t+=k.length-1}n++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function J(t,e,i=t,s){if(e===R)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=N(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=J(t,n._$AS(t,e.values),n,s)),e}class Y{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??P).importNode(e,!0);V.currentNode=s;let n=V.nextNode(),o=0,r=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new Z(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new nt(n,this,t)),this._$AV.push(e),a=i[++r]}o!==a?.index&&(n=V.nextNode(),o++)}return V.currentNode=P,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Z{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),N(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==R&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>Q(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(W(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Y(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new X(t)),e}k(t){Q(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new Z(this.O(S()),this.O(S()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=J(this,t,e,0),o=!N(t)||t!==this._$AH&&t!==R,o&&(this._$AH=t);else{const s=t;let r,a;for(t=n[0],r=0;r<n.length-1;r++)a=J(this,s[i+r],e,r),a===R&&(a=this._$AH[r]),o||=!N(a)||a!==this._$AH[r],a===q?t=q:t!==q&&(t+=(a??"")+n[r+1]),this._$AH[r]=a}o&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class st extends tt{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??q)===R)return;const i=this._$AH,s=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const ot=$.litHtmlPolyfillSupport;ot?.(X,Z),($.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;class at extends E{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new Z(e.insertBefore(S(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return R}}at._$litElement$=!0,at.finalized=!0,rt.litElementHydrateSupport?.({LitElement:at});const ht=rt.litElementPolyfillSupport;ht?.({LitElement:at}),(rt.litElementVersions??=[]).push("4.2.2");const ct=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},lt={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},dt=(t=lt,e,i)=>{const{kind:s,metadata:n}=i;let o=globalThis.litPropertyMetadata.get(n);if(void 0===o&&globalThis.litPropertyMetadata.set(n,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function ut(t){return(e,i)=>"object"==typeof i?dt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function pt(t){return ut({...t,state:!0,attribute:!1})}const gt={en:{common:{version:"Version",name:"TiMOTION Desk Card",description:"Card for controlling TiMOTION standing desk height",invalid_configuration:"Invalid configuration",desk_and_height_required:"Desk and height sensor are required",min_less_than_max:"`min_height` must be less than `max_height`"},status:{connected:"Connected",disconnected:"Disconnected",not_connected:"Desk not connected"},controls:{move_up:"Move desk up",move_down:"Move desk down",stop:"Stop desk movement"},editor:{name:"Name (Optional)",desk:"Desk Entity (Required)",height_sensor:"Height Sensor (Required)",min_height_sensor:"Min Height Sensor (Optional)",max_height_sensor:"Max Height Sensor (Optional)",height_number_entity:"Height Number Entity (Optional)",connection_sensor:"Connection Sensor (Optional)",moving_sensor:"Moving Sensor (Optional)",min_height:"Min Height (Optional)",max_height:"Max Height (Optional)",min_height_helper:"Fallback minimum height in cm (default: 66.0) when no min height sensor is configured.",max_height_helper:"Fallback maximum height in cm (default: 130.0) when no max height sensor is configured.",min_height_sensor_helper:"Recommended with max height sensor so cover-position presets match your desk's actual limits.",max_height_sensor_helper:"Recommended with min height sensor so cover-position presets match your desk's actual limits.",height_number_entity_helper:"Optional number entity for exact 0.1 cm preset targeting without 1% cover position rounding.",presets:"Presets",preset_label:"Label",preset_height:"Height (cm)",add_preset:"Add Preset",remove_preset:"Remove preset",default_preset_name:"Preset {index}"}}};function mt(t,e){if(!t)return;let i=t;for(const t of e.split(".")){if("object"!=typeof i||null===i||!(t in i))return;i=i[t]}return"string"==typeof i?i:void 0}function ft(t,e="",i="",s){const n="undefined"!=typeof localStorage?localStorage.getItem("selectedLanguage"):null,o=(s||n||"en").replace(/['"]+/g,"").replace("-","_"),r=o.split("_")[0];let a=mt(gt[o],t)??mt(gt[r],t)??mt(gt.en,t)??t;return""!==e&&""!==i&&(a=a.replace(e,i)),a}var At;let _t=At=class extends at{constructor(){super(...arguments),this._computeLabel=t=>{const e=this.language,i={name:"editor.name",desk:"editor.desk",height_sensor:"editor.height_sensor",min_height_sensor:"editor.min_height_sensor",max_height_sensor:"editor.max_height_sensor",height_number_entity:"editor.height_number_entity",connection_sensor:"editor.connection_sensor",moving_sensor:"editor.moving_sensor",min_height:"editor.min_height",max_height:"editor.max_height"}[t.name];return i?ft(i,"","",e):t.name},this._computeHelper=t=>{const e=this.language,i={min_height:"editor.min_height_helper",max_height:"editor.max_height_helper",min_height_sensor:"editor.min_height_sensor_helper",max_height_sensor:"editor.max_height_sensor_helper",height_number_entity:"editor.height_number_entity_helper"}[t.name];return i?ft(i,"","",e):void 0}}setConfig(t){this._config={...t,presets:Array.isArray(t.presets)?t.presets:[]},this._ensureHaFormLoaded()}get language(){return this.hass?.locale?.language||this.hass?.language}async _ensureHaFormLoaded(){if("undefined"!=typeof customElements&&!customElements.get("ha-form")&&"undefined"!=typeof window&&"function"==typeof window.loadCardHelpers)try{await window.loadCardHelpers()}catch{}}render(){if(!this.hass||!this._config)return I`<div class="loading">...</div>`;const t=this.language,e=this._config.presets||[];return I`
      <div class="card-config">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${At._schema}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._formValueChanged}
        ></ha-form>

        <div class="presets-section">
          <h4>${ft("editor.presets","","",t)}</h4>
          ${e.map((e,i)=>I`
              <div class="preset">
                <label class="field">
                  <span>${ft("editor.preset_label","","",t)}</span>
                  <input
                    type="text"
                    .value=${e.label||""}
                    @input=${t=>this._updatePresetLabel(i,t.target.value)}
                  />
                </label>
                <label class="field">
                  <span>${ft("editor.preset_height","","",t)}</span>
                  <input
                    type="number"
                    step="0.1"
                    min="30"
                    max="200"
                    .value=${String(e.target??70)}
                    @change=${t=>this._updatePresetTarget(i,t.target)}
                  />
                </label>
                <button
                  type="button"
                  class="remove-preset"
                  aria-label=${ft("editor.remove_preset","","",t)}
                  title=${ft("editor.remove_preset","","",t)}
                  @click=${()=>this._removePreset(i)}
                >
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </div>
            `)}
          <button type="button" class="add-preset" @click=${this._addPreset}>
            <ha-icon icon="mdi:plus"></ha-icon>
            <span>${ft("editor.add_preset","","",t)}</span>
          </button>
        </div>
      </div>
    `}_formValueChanged(t){if(!this._config||!t.detail?.value)return;const e={...this._config,...t.detail.value},i=["name","min_height_sensor","max_height_sensor","height_number_entity","connection_sensor","moving_sensor","min_height","max_height"];for(const t of i){const i=e[t];(""===i||null==i||"number"==typeof i&&Number.isNaN(i))&&delete e[t]}this._config.presets&&(e.presets=this._config.presets),this._config=e,this._fireConfigChangeEvent()}_updatePresetLabel(t,e){if(!this._config)return;const i=[...this._config.presets||[]];i[t]&&(i[t]={...i[t],label:e},this._config={...this._config,presets:i},this._fireConfigChangeEvent())}_updatePresetTarget(t,e){if(!this._config)return;const i=[...this._config.presets||[]];if(!i[t])return;const s=Number.parseFloat(e.value);if(!Number.isFinite(s))return void(e.value=String(i[t].target));const n=Math.max(30,Math.min(200,Math.round(10*s)/10));e.value=String(n),i[t]={...i[t],target:n},this._config={...this._config,presets:i},this._fireConfigChangeEvent()}_addPreset(){if(!this._config)return;const t=[...this._config.presets||[]],e=ft("editor.default_preset_name","{index}",String(t.length+1),this.language);t.push({label:e,target:70}),this._config={...this._config,presets:t},this._fireConfigChangeEvent()}_removePreset(t){if(!this._config)return;const e=[...this._config.presets||[]];t<0||t>=e.length||(e.splice(t,1),this._config={...this._config,presets:e},this._fireConfigChangeEvent())}_fireConfigChangeEvent(){this._config&&this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}static get styles(){return r`
      .card-config {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 8px 0;
      }

      .presets-section {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      h4 {
        margin: 8px 0 0 0;
        color: var(--primary-text-color);
        font-size: 14px;
        font-weight: 500;
      }

      .preset {
        display: flex;
        align-items: flex-end;
        gap: 8px;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1;
        min-width: 0;
      }

      .field span {
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .field input {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 10px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
        border-radius: 4px;
        background: var(--card-background-color, transparent);
        color: var(--primary-text-color);
        font: inherit;
      }

      .field input:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: -1px;
      }

      .remove-preset {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border: none;
        border-radius: 50%;
        background: transparent;
        cursor: pointer;
        color: var(--error-color, #db4437);
      }

      .remove-preset:hover {
        background: rgba(219, 68, 55, 0.12);
      }

      .remove-preset:focus-visible,
      .add-preset:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      .add-preset {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        align-self: flex-start;
        padding: 6px 10px;
        border: 1px solid var(--primary-color);
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        color: var(--primary-color);
        font: inherit;
        font-weight: 500;
      }

      .add-preset:hover {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);
      }

      ha-icon {
        --mdc-icon-size: 20px;
      }
    `}};_t._schema=[{name:"name",selector:{text:{}}},{name:"desk",required:!0,selector:{entity:{domain:"cover"}}},{name:"height_sensor",required:!0,selector:{entity:{domain:"sensor"}}},{type:"grid",name:"",schema:[{name:"connection_sensor",selector:{entity:{domain:"binary_sensor"}}},{name:"moving_sensor",selector:{entity:{domain:"binary_sensor"}}}]},{type:"grid",name:"",schema:[{name:"min_height_sensor",selector:{entity:{domain:"sensor"}}},{name:"max_height_sensor",selector:{entity:{domain:"sensor"}}}]},{type:"grid",name:"",schema:[{name:"min_height",selector:{number:{min:30,max:200,step:.1,unit_of_measurement:"cm",mode:"box"}}},{name:"max_height",selector:{number:{min:30,max:200,step:.1,unit_of_measurement:"cm",mode:"box"}}}]},{name:"height_number_entity",selector:{entity:{domain:"number"}}}],t([ut({attribute:!1})],_t.prototype,"hass",void 0),t([pt()],_t.prototype,"_config",void 0),_t=At=t([ct("timotion-desk-card-editor")],_t),window.customCards=window.customCards||[],window.customCards.some(t=>"timotion-desk-card"===t.type)||window.customCards.push({preview:!0,type:"timotion-desk-card",name:ft("common.name"),description:ft("common.description"),documentationURL:"https://github.com/kevintong116/timotion-desk-card"});let vt=class extends at{constructor(){super(...arguments),this.manualDirection=null,this.activePointerId=null,this.windowBlurBound=!1,this.handlePointerEnd=t=>{null!==this.activePointerId&&void 0!==t.pointerId&&t.pointerId!==this.activePointerId||this.stopManualMove()},this.handleKeyUp=t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this.stopManualMove())},this.stopManualMove=()=>{this.activePointerId=null,this.detachWindowBlurListener(),null!==this.manualDirection&&(this.manualDirection=null,this.callCoverService("stop_cover"))},this.stopCover=()=>{this.activePointerId=null,this.detachWindowBlurListener(),this.manualDirection=null,this.callCoverService("stop_cover")}}static async getConfigElement(){return document.createElement("timotion-desk-card-editor")}static getStubConfig(t,e,i=[]){const s=t=>e.find(t)??i.find(t),n=s(t=>t.startsWith("cover.")&&(t.includes("standing_desk")||t.includes("timotion")))??s(t=>t.startsWith("cover.")&&t.includes("desk")),o=s(t=>t.startsWith("sensor.")&&t.includes("height")&&(t.includes("min")||t.includes("minimum"))),r=s(t=>t.startsWith("sensor.")&&t.includes("height")&&(t.includes("max")||t.includes("maximum"))),a=t=>t.startsWith("sensor.")&&t.includes("height")&&!t.includes("min")&&!t.includes("max"),h=s(t=>a(t)&&t.includes("desk"))??s(a),c=s(t=>t.startsWith("binary_sensor.")&&t.includes("desk")&&t.includes("moving"))??s(t=>t.startsWith("binary_sensor.")&&t.includes("moving")),l=s(t=>t.startsWith("binary_sensor.")&&t.includes("desk")&&(t.includes("connection")||t.includes("connected"))),d={presets:[]};return n&&(d.desk=n),h&&(d.height_sensor=h),o&&(d.min_height_sensor=o),r&&(d.max_height_sensor=r),c&&(d.moving_sensor=c),l&&(d.connection_sensor=l),d}getCardSize(){return this.config?.name?8:7}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}setConfig(t){const e=this.language;if(!t||!t.desk||!t.height_sensor)throw new Error(ft("common.desk_and_height_required","","",e));if((t.min_height??66)>=(t.max_height??130))throw new Error(ft("common.min_less_than_max","","",e));this.config={...t,presets:Array.isArray(t.presets)?t.presets:[]}}get language(){return this.hass?.locale?.language||this.hass?.language}get desk(){return this.hass?.states?.[this.config?.desk]}get heightEntity(){return this.hass?.states?.[this.config?.height_sensor]}parseNumericState(t){if(!t||"unknown"===t||"unavailable"===t)return null;const e=Number.parseFloat(t);return Number.isFinite(e)?e:null}get height(){return this.parseNumericState(this.heightEntity?.state)}get heightUnit(){const t=this.heightEntity?.attributes?.unit_of_measurement;return"string"==typeof t&&t.trim().length>0?t:"cm"}get minHeight(){if(this.config?.min_height_sensor){const t=this.parseNumericState(this.hass?.states?.[this.config.min_height_sensor]?.state);if(null!==t)return t}return this.config?.min_height??66}get maxHeight(){if(this.config?.max_height_sensor){const t=this.parseNumericState(this.hass?.states?.[this.config.max_height_sensor]?.state);if(null!==t)return t}return this.config?.max_height??130}get alpha(){const t=this.height,e=this.minHeight,i=this.maxHeight;return null===t||i<=e?0:Math.max(0,Math.min(1,(t-e)/(i-e)))}get isConnected(){return!this.config?.connection_sensor||"on"===this.hass?.states?.[this.config.connection_sensor]?.state}get isDeskAvailable(){return Boolean(this.desk)&&"unavailable"!==this.desk?.state}get moving(){return null!==this.manualDirection||(!(!this.config?.moving_sensor||"on"!==this.hass?.states?.[this.config.moving_sensor]?.state)||("opening"===this.desk?.state||"closing"===this.desk?.state))}shouldUpdate(t){if(!this.config)return!1;if(t.has("config")||t.has("manualDirection"))return!0;if(!t.has("hass"))return!1;const e=t.get("hass");if(!e)return!0;if(e===this.hass)return!1;if((e.locale?.language||e.language)!==(this.hass?.locale?.language||this.hass?.language))return!0;return[this.config.desk,this.config.height_sensor,this.config.min_height_sensor,this.config.max_height_sensor,this.config.moving_sensor,this.config.connection_sensor,this.config.height_number_entity].filter(t=>Boolean(t)).some(t=>e.states?.[t]!==this.hass?.states?.[t])}render(){if(!this.config||!this.hass)return I`
        <ha-card>
          <div class="error">${ft("common.invalid_configuration","","",this.language)}</div>
        </ha-card>
      `;if(!this.isConnected)return I`
        <ha-card .header=${this.config.name}>
          <div class="error">
            <span class="indicator disconnected" aria-hidden="true"></span>
            <span>${ft("status.not_connected","","",this.language)}</span>
          </div>
        </ha-card>
      `;const t=this.height,e=null!==t?t.toFixed(1):"--";return I`
      <ha-card .header=${this.config.name}>
        <div class="preview">
          ${this.config.connection_sensor?I`
                  <div class="connection">
                    <span>${ft("status.connected","","",this.language)}</span>
                    <span class="indicator connected" aria-hidden="true"></span>
                  </div>
                `:q}
          <img src="${"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFkCAMAAAA6+VGcAAAA8FBMVEX///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAAD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////3cuSuAAAAT3RSTlNeJRyioV/XQuL86sep77civrj3cUcUDHsaZQT1MxdG/YiSW/uazGvxwuGA640AfB4PxGMCjO0T/o8uROOFJOgmA3K7WpX28geeCHoZ0A4B+fRSGwAAA9dJREFUeNrt3e9yTlcYxuFQ1TZaLS1ehCotik3a4FV/05KiNPv8z4YZScR367Hu5fodwZrrw9qzZ+6ZtTKppBUEoEELNGjQAg1aoEGDFmjQAg0atECDFmjQoAV6HOhrg3bzz/PrXUHP43blmqujfRt3136dL4Iu6fovoEu6dAF0ST+DLukM6Brnc6BrnBega5xBFzmDLnJemy+DLnBe/Df/BbrA+f6VqxPoAuc7D26BLnF+NIH+7JzHg+7UeTjoXp1Hg+7WeTDofp3Hgu7YeSjonp1Hgu7aeSDovp3Hge7ceRjo3p1Hge7eeRDo/p3HgA5wHgI6wXkE6AjnAaAznPOhQ5zjoVOc06FjnMOhc5yzoYOco6GTnJOho5yDobOcc6HDnGOh05xToeOcQ6HznDOhA50joROdE6EjnQOhM53zoEOd46BTndOgY53DoHOds6CDnaOgk52ToKOdg6CznXOgw51joNOdU6DjnUOg850zoAdwjoAewTkBegjnAOgxnPuHHsS5e+h3zhfjnXuH3nFexjt3Dr3rPD+ZQFc4z5ugC5yXj0GXOP/9D+gS5wl0jTPoImfQRc6gi5xBN3feeewKdGPnGwvQJc5roGucQRc5gy5yBl3kDLrIGXRT56d7zqBbOt/fmnedQbd0vvPvvAa6wPnBC9Alzo/ugW7Yy1d7OxnQ7dpYX7zfI4Fu1eb/r/Y5g27R9pnnJ08sFvudR4Ve9NLejhF0jTPopv30fi8KumE/Hv99by8Kut21cWz+4cQEum3fnz66/O7UxjQ69O1P2r1vj2zNqw/X9x9pUOj5k/bN1388+2rjwyP5YSkKNGjQoEGDBg0aNGjQoEGDBg0aNOiPAH11uQ26AHrz7OoEuj309uH5S9Dtod86H5pAN4d+6/zFBLo59CjOvUMP49w59MFhnHuEvjD/ttPrrSG+g71CHzi7O0ZYrq5MoAUaNGiBBi3QoEELNGiBBg1aoEELNGjQAg1aoEGDFmjQAg0atECDFmjQoAUatECDBi3QoAUaNGiBBi3QoEELNGiBBg1aoEELNGjQAg1aoEGDFmjQAg0atECDFmjQoAUatECDBi3QoAUaNGiBBi3QoEELNGiBBg1aoEELNGjQAg1aoEGDFmjQAg0atECDFmjQoAUatECDBi3QoAUaNGiBBi3QoEELNGiBBg1aoEELNGjQAg1aoEGDFmjQAg0atECDFmjQoAUatECDBi3QoAUaNGiBBi3QoEELNGiBBg1aoEELNGjQAg1aoEGDFmjQAg0atECDFmjQoAUatECDBi3QoAUaNGiBBi3QoMfrDUP2z5knIU7AAAAAAElFTkSuQmCC"}" alt="" style="transform: translateY(${this.calculateOffset(90)}px);" />
          <img src="${"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFkCAMAAAA6+VGcAAAA1VBMVEXz8/Pk7fbj7fXw9fro7/f2+fzk7/b3+fzr8/jh7PXl7/by///j7PX////y+P/l7/bk7vbk7fX8/f7x9vr////////l7/Xw9vrj7vby+Pjl7vXt8/ro8vcAAADj7fX////l7vb////i7vXy8vj////k7vbk7fbl7/bI2+u40uXb5/LA1+jz9/pypc2Cr9OQuNf9/f630eXP3+2ox+D////4+vz+/v7i7PWMtda50uZjm8iSudiyzeT8/f6ArdKtyuLy9vqpyOD9/v6jxN5knMi40eX5+/3YocesAAAAKHRSTlMVybf6Yvuq+/i76BOzBCfkxIP++wMBgPqvJtTyYgDGCeACzSYHyNrqQBIiHQAAArNJREFUeNrt3dkyA0EUgOHY9y2EBEHsS+wtGARB3v+RpIzEC+jU1OT7r/r6q1On+u4UqupLBQSgQQs0aNACDVqgQYMWaNACDRq0QIMWaNCgBRq0QIMGLdCgBRo0aIEGLdCgQQs0aIEGDVqgQQs0aNACDVqgQYMWaNACDRq0QIMWaNCgBRq0QIMGLdCgBRo0aIEGLdCgQQs0aIEGDVqgQQs0aNACDVqgQYMWaNACDRq0QIMWaNCgBRq0QIMGLdCgBRo0aIEGLdCgQQs0aIEGDVqgQQs0aNACDVqgQYMWaNACDRq0Bg26Ul4tge5DmyEsgY5faeGuMQs6fovh9gp0/HneCo8J6OjVdsN1Ajp6K+vhOQEdp/2/59xheO04Jy3Q/9/eUe/TvL0T3hPQcZpZC9PltKnJ1sePs9URoYP211tIe7m/TJ1NdIQmbi56nf86m+gIhTPQoEGDBg0aNGjQoEGDBg0aNGjQoEGDBg0aNGjQoEGDBg0aNGjQoEGDBg0aNGjQoEGDBg0aNGjQoEGDBg0aNGjQoEGDBg0aNGjQoEGDBg0aNGjQoEGDBg0aNGjQoEGDTvtsjIPuB/RTGAXdB+hmfaMGOj50s75cqYKODt1xnq+Cjg6dD+fsQ+fEOfPQeXHOOnRunDMO/ZAb5wxCF09Puh23R/LinEHo4WLoNjaUn5O4jvuCBi3QoEEjAA1aoEGDFmjQAg0atECDFmjQoAUatECDBi3QoAUaNGiBBi3QoEELNGiBBg1aoEELNGjQAg1aoEGDFmjQAg0atECDFmjQoAUatECDBi3QoAUaNGiBBi3QoEELNGiBBg1aoEELNGjQAg1aoEGDFmjQAg0atECDFmjQoAUatECDBi3QoAUaNGiBBi3QoEELNGiBBg1aoEELNGjQAg1aoEGDFmjQAg16QPoGtWo6xokDp0oAAAAASUVORK5CYII="}" alt="" style="transform: translateY(${this.calculateOffset(60)}px);" />
          <img src="${"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFkCAMAAAA6+VGcAAAChVBMVEX////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+///////////////////////////////////////////////2+fz////8/f7////9/v7////////////////////////////////////////////////////////////////////////////////////H2+z////////7/P7////////t8/j////K3ez////////////9/v7////////9/v7////////////+/v/////////////2+fz////////////9/v7////////////////////8/f7+/v7///////////////8AAAD////////////////////////r8vj+/v7////////////////////////////////6/P3////////////////////////////////u9fr////////////////////////////////////////////////////////+/v/////////////////////////a5/L///////////////////////////////////////////9vo8yFsNN1ps6wzOOHs9T////o8PejxN6HstSiw92xzeOEsNNmncnE2eqDr9OCr9OyzuR4qM9xpM1Cap+yAAAAxHRSTlMWS+AcVeoV8xIQ3xjCVsBXbFhtvm4KWW9wWnFbcnO7dF26drlfuK6tYWK2qqm1Y7RkswZmt7+9qPgxdfBlZ2jExbBqa7wXsv5g/lT9k5KVkZaPl5jvjiHoh5wJ0KEIjIVc/olp/Ksr/MH+n6ZP+H938Jkz+vqNXq/7NPua937IAfBF4/oFx9ILABt8N/6dgvz4A/kyfR+A/Tak64qxkOyLSKxrQqOUNfybeDCi2xQaew3J1ALJzgee/aekoIF6hHmGiKUETe+niAAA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"}" alt="" />
          <div class="height" style="transform: translateY(${this.calculateOffset(90)}px);">
            ${e}
            <span>${this.heightUnit}</span>
          </div>
          ${this.renderControls()} ${this.renderPresets()}
        </div>
      </ha-card>
    `}renderControls(){if(this.moving&&null===this.manualDirection){const t=ft("controls.stop","","",this.language);return I`
        <div class="knob">
          <button
            type="button"
            class="knob-button stop-button"
            aria-label=${t}
            title=${t}
            ?disabled=${!this.isDeskAvailable}
            @click=${this.stopCover}
          >
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>
        </div>
      `}const t=!this.isDeskAvailable||this.moving&&"up"!==this.manualDirection,e=!this.isDeskAvailable||this.moving&&"down"!==this.manualDirection,i=ft("controls.move_up","","",this.language),s=ft("controls.move_down","","",this.language);return I`
      <div class="knob">
        <button
          type="button"
          class="knob-button ${"up"===this.manualDirection?"active":""}"
          aria-label=${i}
          title=${i}
          ?disabled=${t}
          @pointerdown=${t=>this.handlePointerDown("up",t)}
          @pointerup=${this.handlePointerEnd}
          @pointercancel=${this.handlePointerEnd}
          @lostpointercapture=${this.handlePointerEnd}
          @keydown=${t=>this.handleKeyDown("up",t)}
          @keyup=${this.handleKeyUp}
          @blur=${this.stopManualMove}
        >
          <ha-icon icon="mdi:chevron-up"></ha-icon>
        </button>
        <button
          type="button"
          class="knob-button ${"down"===this.manualDirection?"active":""}"
          aria-label=${s}
          title=${s}
          ?disabled=${e}
          @pointerdown=${t=>this.handlePointerDown("down",t)}
          @pointerup=${this.handlePointerEnd}
          @pointercancel=${this.handlePointerEnd}
          @lostpointercapture=${this.handlePointerEnd}
          @keydown=${t=>this.handleKeyDown("down",t)}
          @keyup=${this.handleKeyUp}
          @blur=${this.stopManualMove}
        >
          <ha-icon icon="mdi:chevron-down"></ha-icon>
        </button>
      </div>
    `}calculateOffset(t){return Math.round(t*(1-this.alpha))}renderPresets(){const t=this.config?.presets||[];if(0===t.length)return q;const e=this.height,i=this.moving||!this.isDeskAvailable;return I`
      <div class="presets">
        ${t.map(t=>{const s=null!==e&&Math.abs(e-t.target)<=.5;return I`
            <button
              type="button"
              class="preset-button ${s?"active":""}"
              aria-pressed=${s?"true":"false"}
              ?disabled=${i}
              @click=${()=>this.handlePreset(t.target)}
            >
              ${t.label}
            </button>
          `})}
      </div>
    `}handlePreset(t){if(!this.config||this.moving||!this.isDeskAvailable||!Number.isFinite(t))return;const e=this.minHeight,i=this.maxHeight;if(i<=e)return void console.warn(`Invalid height range [${e}, ${i}]`);const s=Math.max(e,Math.min(i,t));if(s!==t&&console.warn(`Preset target ${t} is outside [${e}, ${i}], clamping to ${s}`),this.config.height_number_entity)return void this.hass.callService("number","set_value",{entity_id:this.config.height_number_entity,value:Math.round(10*s)/10}).catch(t=>{console.error("Failed to set height number entity:",t)});const n=Math.max(0,Math.min(100,Math.round((s-e)/(i-e)*100)));this.callCoverService("set_cover_position",{position:n})}handlePointerDown(t,e){if("mouse"===e.pointerType&&0!==e.button)return;if(!this.isConnected||!this.isDeskAvailable||this.moving)return;const i=e.currentTarget;if(i&&"function"==typeof i.setPointerCapture&&void 0!==e.pointerId)try{i.setPointerCapture(e.pointerId)}catch{}this.activePointerId=e.pointerId??null,this.startManualMove(t)}handleKeyDown(t,e){"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.repeat||this.startManualMove(t))}startManualMove(t){this.isConnected&&this.isDeskAvailable&&!this.moving&&(this.manualDirection=t,this.attachWindowBlurListener(),this.callCoverService("up"===t?"open_cover":"close_cover"))}attachWindowBlurListener(){this.windowBlurBound||"undefined"==typeof window||(window.addEventListener("blur",this.stopManualMove),this.windowBlurBound=!0)}detachWindowBlurListener(){this.windowBlurBound&&"undefined"!=typeof window&&(window.removeEventListener("blur",this.stopManualMove),this.windowBlurBound=!1)}callCoverService(t,e={}){this.config?.desk&&this.hass?this.hass.callService("cover",t,{entity_id:this.config.desk,...e}).catch(e=>{console.error(`Failed to call service ${t}:`,e)}):console.error("No desk entity configured")}static get styles(){return r`
      :host {
        display: flex;
        flex: 1;
        flex-direction: column;
      }

      ha-card {
        display: flex;
        flex-direction: column;
        flex: 1;
        position: relative;
        padding: 0;
        overflow: hidden;
      }

      .error {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 16px;
        text-align: center;
        color: var(--error-color, #db4437);
        font-weight: bold;
      }

      .preview {
        background: linear-gradient(to bottom, var(--primary-color), var(--dark-primary-color));
        overflow: hidden;
        position: relative;
        min-height: 365px;
      }

      .preview img {
        position: absolute;
        left: 0;
        bottom: 0;
        transition: transform 0.2s linear;
        user-select: none;
        pointer-events: none;
      }

      .preview .knob {
        background: #ffffff;
        position: absolute;
        display: flex;
        flex-direction: column;
        left: 20px;
        bottom: 12px;
        border-radius: 35px;
        width: 50px;
        overflow: hidden;
        height: 120px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
      }

      .preview .knob .knob-button {
        border: none;
        background: transparent;
        padding: 0;
        margin: 0;
        font: inherit;
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        transition:
          background-color 0.2s ease,
          opacity 0.2s ease;
        touch-action: none;
        user-select: none;
      }

      .preview .knob .knob-button:not(:disabled) {
        cursor: pointer;
      }

      .preview .knob .knob-button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .preview .knob .knob-button:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -3px;
      }

      .preview .knob .knob-button ha-icon {
        color: #030303;
        pointer-events: none;
      }

      .preview .knob .knob-button.stop-button ha-icon {
        color: var(--error-color, #db4437);
      }

      .preview .knob .knob-button.active,
      .preview .knob .knob-button:not(:disabled):active {
        background: rgba(0, 0, 0, 0.1);
      }

      .height {
        position: absolute;
        left: 30px;
        top: 60px;
        font-size: 32px;
        font-weight: bold;
        color: var(--text-primary-color, #ffffff);
        transition: transform 0.2s linear;
        user-select: none;
      }

      .height span {
        opacity: 0.75;
        font-size: 20px;
        font-weight: 500;
      }

      .presets {
        position: absolute;
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 36%;
        min-width: 120px;
        height: 80%;
        right: 5%;
        top: 10%;
        overflow-y: auto;
        padding: 4px;
        box-sizing: border-box;
      }

      .presets > .preset-button {
        border: none;
        font-family: inherit;
        min-height: 40px;
        flex-shrink: 0;
        padding: 6px 12px;
        background-color: #ffffff;
        border-radius: 20px;
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.28);
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        color: #030303;
        font-size: 16px;
        font-weight: 500;
        transition:
          opacity 0.2s ease,
          transform 0.1s ease,
          box-shadow 0.2s ease;
      }

      .presets > .preset-button:first-child {
        margin-top: auto;
      }

      .presets > .preset-button:last-child {
        margin-bottom: auto;
      }

      .presets > .preset-button.active {
        outline: 2px solid var(--accent-color, var(--primary-color));
        box-shadow:
          0 0 0 2px rgba(255, 255, 255, 0.85),
          0 4px 18px rgba(0, 0, 0, 0.35);
        font-weight: 700;
      }

      .presets > .preset-button:focus-visible {
        outline: 2px solid var(--accent-color, #ffffff);
        outline-offset: 2px;
      }

      .presets > .preset-button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .connection {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 8px;
        right: 12px;
        top: 10px;
        color: var(--text-primary-color, #ffffff);
        font-size: 12px;
        font-weight: 500;
        z-index: 1;
      }

      .indicator {
        display: inline-block;
        height: 10px;
        width: 10px;
        border-radius: 50%;
      }

      .indicator.connected {
        background-color: var(--success-color, #4caf50);
      }

      .indicator.disconnected {
        background-color: var(--error-color, #f44336);
      }
    `}disconnectedCallback(){super.disconnectedCallback(),this.stopManualMove()}};t([ut({attribute:!1})],vt.prototype,"hass",void 0),t([pt()],vt.prototype,"config",void 0),t([pt()],vt.prototype,"manualDirection",void 0),vt=t([ct("timotion-desk-card")],vt);export{vt as TimotionDeskCard};
