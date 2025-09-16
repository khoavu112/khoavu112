import{M as L,bj as pe,bk as me,ae as z,bl as x,aO as fe,b6 as K,bm as ge,o as p,c as f,F as R,a as he,m as P,ap as B,a3 as d,b as o,q as b,O as E,N as h,a5 as w,ao as G,bn as H,bd as F,aD as ve,t as A,S as D,n as V,d as l,w as u,aV as X,aq as W,g as Y,a2 as be,r as k,f as v,D as ye,x as Se,E as ze}from"./index-CqSC576e.js";import{s as xe}from"./index-Do7ffklU.js";import{s as Pe}from"./index-CwzzRqST.js";import{s as we}from"./index-BMlnex5w.js";import{s as Le,a as Ee,b as qe}from"./index-dhFT2MwM.js";import{s as _e,a as $e}from"./index-C6CGH0p7.js";import{s as Te,a as Ie,b as ke,c as Ae}from"./index-CCz2Yval.js";import{s as De}from"./index-CbEsxwZH.js";import{s as Me}from"./index-CHh8Okvl.js";import"./index-DYB0iKMu.js";import"./index-y1d9pBRs.js";import"./index-Z4NoUkWd.js";var Be=function(t){var n=t.dt;return`
.p-splitter {
    display: flex;
    flex-wrap: nowrap;
    border: 1px solid `.concat(n("splitter.border.color"),`;
    background: `).concat(n("splitter.background"),`;
    border-radius: `).concat(n("border.radius.md"),`;
    color: `).concat(n("splitter.color"),`;
}

.p-splitter-vertical {
    flex-direction: column;
}

.p-splitter-gutter {
    flex-grow: 0;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1;
    background: `).concat(n("splitter.gutter.background"),`;
}

.p-splitter-gutter-handle {
    border-radius: `).concat(n("splitter.handle.border.radius"),`;
    background: `).concat(n("splitter.handle.background"),`;
    transition: outline-color `).concat(n("splitter.transition.duration"),", box-shadow ").concat(n("splitter.transition.duration"),`;
    outline-color: transparent;
}

.p-splitter-gutter-handle:focus-visible {
    box-shadow: `).concat(n("splitter.handle.focus.ring.shadow"),`;
    outline: `).concat(n("splitter.handle.focus.ring.width")," ").concat(n("splitter.handle.focus.ring.style")," ").concat(n("splitter.handle.focus.ring.color"),`;
    outline-offset: `).concat(n("splitter.handle.focus.ring.offset"),`;
}

.p-splitter-horizontal.p-splitter-resizing {
    cursor: col-resize;
    user-select: none;
}

.p-splitter-vertical.p-splitter-resizing {
    cursor: row-resize;
    user-select: none;
}

.p-splitter-horizontal > .p-splitter-gutter > .p-splitter-gutter-handle {
    height: `).concat(n("splitter.handle.size"),`;
    width: 100%;
}

.p-splitter-vertical > .p-splitter-gutter > .p-splitter-gutter-handle {
    width: `).concat(n("splitter.handle.size"),`;
    height: 100%;
}

.p-splitter-horizontal > .p-splitter-gutter {
    cursor: col-resize;
}

.p-splitter-vertical > .p-splitter-gutter {
    cursor: row-resize;
}

.p-splitterpanel {
    flex-grow: 1;
    overflow: hidden;
}

.p-splitterpanel-nested {
    display: flex;
}

.p-splitterpanel .p-splitter {
    flex-grow: 1;
    border: 0 none;
}
`)},Oe={root:function(t){var n=t.props;return["p-splitter p-component","p-splitter-"+n.layout]},gutter:"p-splitter-gutter",gutterHandle:"p-splitter-gutter-handle"},je={root:function(t){var n=t.props;return[{display:"flex","flex-wrap":"nowrap"},n.layout==="vertical"?{"flex-direction":"column"}:""]}},Ke=L.extend({name:"splitter",theme:Be,classes:Oe,inlineStyles:je}),Re={name:"BaseSplitter",extends:E,props:{layout:{type:String,default:"horizontal"},gutterSize:{type:Number,default:4},stateKey:{type:String,default:null},stateStorage:{type:String,default:"session"},step:{type:Number,default:5}},style:Ke,provide:function(){return{$pcSplitter:this,$parentInstance:this}}};function N(e){return Ge(e)||Ce(e)||Ue(e)||Ne()}function Ne(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ue(e,t){if(e){if(typeof e=="string")return M(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?M(e,t):void 0}}function Ce(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Ge(e){if(Array.isArray(e))return M(e)}function M(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=Array(t);n<t;n++)a[n]=e[n];return a}var J={name:"Splitter",extends:Re,inheritAttrs:!1,emits:["resizestart","resizeend","resize"],dragging:!1,mouseMoveListener:null,mouseUpListener:null,touchMoveListener:null,touchEndListener:null,size:null,gutterElement:null,startPos:null,prevPanelElement:null,nextPanelElement:null,nextPanelSize:null,prevPanelSize:null,panelSizes:null,prevPanelIndex:null,timer:null,data:function(){return{prevSize:null}},mounted:function(){this.initializePanels()},beforeUnmount:function(){this.clear(),this.unbindMouseListeners()},methods:{isSplitterPanel:function(t){return t.type.name==="SplitterPanel"},initializePanels:function(){var t=this;if(this.panels&&this.panels.length){var n=!1;if(this.isStateful()&&(n=this.restoreState()),!n){var a=N(this.$el.children).filter(function(r){return r.getAttribute("data-pc-name")==="splitterpanel"}),s=[];this.panels.map(function(r,i){var c=r.props&&r.props.size?r.props.size:null,g=c||100/t.panels.length;s[i]=g,a[i].style.flexBasis="calc("+g+"% - "+(t.panels.length-1)*t.gutterSize+"px)"}),this.panelSizes=s,this.prevSize=parseFloat(s[0]).toFixed(4)}}},onResizeStart:function(t,n,a){this.gutterElement=t.currentTarget||t.target.parentElement,this.size=this.horizontal?pe(this.$el):me(this.$el),a||(this.dragging=!0,this.startPos=this.layout==="horizontal"?t.pageX||t.changedTouches[0].pageX:t.pageY||t.changedTouches[0].pageY),this.prevPanelElement=this.gutterElement.previousElementSibling,this.nextPanelElement=this.gutterElement.nextElementSibling,a?(this.prevPanelSize=this.horizontal?z(this.prevPanelElement,!0):x(this.prevPanelElement,!0),this.nextPanelSize=this.horizontal?z(this.nextPanelElement,!0):x(this.nextPanelElement,!0)):(this.prevPanelSize=100*(this.horizontal?z(this.prevPanelElement,!0):x(this.prevPanelElement,!0))/this.size,this.nextPanelSize=100*(this.horizontal?z(this.nextPanelElement,!0):x(this.nextPanelElement,!0))/this.size),this.prevPanelIndex=n,this.$emit("resizestart",{originalEvent:t,sizes:this.panelSizes}),this.$refs.gutter[n].setAttribute("data-p-gutter-resizing",!0),this.$el.setAttribute("data-p-resizing",!0)},onResize:function(t,n,a){var s,r,i;a?this.horizontal?(r=100*(this.prevPanelSize+n)/this.size,i=100*(this.nextPanelSize-n)/this.size):(r=100*(this.prevPanelSize-n)/this.size,i=100*(this.nextPanelSize+n)/this.size):(this.horizontal?fe(this.$el)?s=(this.startPos-t.pageX)*100/this.size:s=(t.pageX-this.startPos)*100/this.size:s=(t.pageY-this.startPos)*100/this.size,r=this.prevPanelSize+s,i=this.nextPanelSize-s),this.validateResize(r,i)&&(this.prevPanelElement.style.flexBasis="calc("+r+"% - "+(this.panels.length-1)*this.gutterSize+"px)",this.nextPanelElement.style.flexBasis="calc("+i+"% - "+(this.panels.length-1)*this.gutterSize+"px)",this.panelSizes[this.prevPanelIndex]=r,this.panelSizes[this.prevPanelIndex+1]=i,this.prevSize=parseFloat(r).toFixed(4)),this.$emit("resize",{originalEvent:t,sizes:this.panelSizes})},onResizeEnd:function(t){this.isStateful()&&this.saveState(),this.$emit("resizeend",{originalEvent:t,sizes:this.panelSizes}),this.$refs.gutter.forEach(function(n){return n.setAttribute("data-p-gutter-resizing",!1)}),this.$el.setAttribute("data-p-resizing",!1),this.clear()},repeat:function(t,n,a){this.onResizeStart(t,n,!0),this.onResize(t,a,!0)},setTimer:function(t,n,a){var s=this;this.timer||(this.timer=setInterval(function(){s.repeat(t,n,a)},40))},clearTimer:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},onGutterKeyUp:function(){this.clearTimer(),this.onResizeEnd()},onGutterKeyDown:function(t,n){switch(t.code){case"ArrowLeft":{this.layout==="horizontal"&&this.setTimer(t,n,this.step*-1),t.preventDefault();break}case"ArrowRight":{this.layout==="horizontal"&&this.setTimer(t,n,this.step),t.preventDefault();break}case"ArrowDown":{this.layout==="vertical"&&this.setTimer(t,n,this.step*-1),t.preventDefault();break}case"ArrowUp":{this.layout==="vertical"&&this.setTimer(t,n,this.step),t.preventDefault();break}}},onGutterMouseDown:function(t,n){this.onResizeStart(t,n),this.bindMouseListeners()},onGutterTouchStart:function(t,n){this.onResizeStart(t,n),this.bindTouchListeners(),t.preventDefault()},onGutterTouchMove:function(t){this.onResize(t),t.preventDefault()},onGutterTouchEnd:function(t){this.onResizeEnd(t),this.unbindTouchListeners(),t.preventDefault()},bindMouseListeners:function(){var t=this;this.mouseMoveListener||(this.mouseMoveListener=function(n){return t.onResize(n)},document.addEventListener("mousemove",this.mouseMoveListener)),this.mouseUpListener||(this.mouseUpListener=function(n){t.onResizeEnd(n),t.unbindMouseListeners()},document.addEventListener("mouseup",this.mouseUpListener))},bindTouchListeners:function(){var t=this;this.touchMoveListener||(this.touchMoveListener=function(n){return t.onResize(n.changedTouches[0])},document.addEventListener("touchmove",this.touchMoveListener)),this.touchEndListener||(this.touchEndListener=function(n){t.resizeEnd(n),t.unbindTouchListeners()},document.addEventListener("touchend",this.touchEndListener))},validateResize:function(t,n){if(t>100||t<0||n>100||n<0)return!1;var a=K(this.panels[this.prevPanelIndex],"minSize");if(this.panels[this.prevPanelIndex].props&&a&&a>t)return!1;var s=K(this.panels[this.prevPanelIndex+1],"minSize");return!(this.panels[this.prevPanelIndex+1].props&&s&&s>n)},unbindMouseListeners:function(){this.mouseMoveListener&&(document.removeEventListener("mousemove",this.mouseMoveListener),this.mouseMoveListener=null),this.mouseUpListener&&(document.removeEventListener("mouseup",this.mouseUpListener),this.mouseUpListener=null)},unbindTouchListeners:function(){this.touchMoveListener&&(document.removeEventListener("touchmove",this.touchMoveListener),this.touchMoveListener=null),this.touchEndListener&&(document.removeEventListener("touchend",this.touchEndListener),this.touchEndListener=null)},clear:function(){this.dragging=!1,this.size=null,this.startPos=null,this.prevPanelElement=null,this.nextPanelElement=null,this.prevPanelSize=null,this.nextPanelSize=null,this.gutterElement=null,this.prevPanelIndex=null},isStateful:function(){return this.stateKey!=null},getStorage:function(){switch(this.stateStorage){case"local":return window.localStorage;case"session":return window.sessionStorage;default:throw new Error(this.stateStorage+' is not a valid value for the state storage, supported values are "local" and "session".')}},saveState:function(){ge(this.panelSizes)&&this.getStorage().setItem(this.stateKey,JSON.stringify(this.panelSizes))},restoreState:function(){var t=this,n=this.getStorage(),a=n.getItem(this.stateKey);if(a){this.panelSizes=JSON.parse(a);var s=N(this.$el.children).filter(function(r){return r.getAttribute("data-pc-name")==="splitterpanel"});return s.forEach(function(r,i){r.style.flexBasis="calc("+t.panelSizes[i]+"% - "+(t.panels.length-1)*t.gutterSize+"px)"}),!0}return!1},resetState:function(){this.initializePanels()}},computed:{panels:function(){var t=this,n=[];return this.$slots.default().forEach(function(a){t.isSplitterPanel(a)?n.push(a):a.children instanceof Array&&a.children.forEach(function(s){t.isSplitterPanel(s)&&n.push(s)})}),n},gutterStyle:function(){return this.horizontal?{width:this.gutterSize+"px"}:{height:this.gutterSize+"px"}},horizontal:function(){return this.layout==="horizontal"},getPTOptions:function(){var t;return{context:{nested:(t=this.$parentInstance)===null||t===void 0?void 0:t.nestedState}}}}},He=["onMousedown","onTouchstart","onTouchmove","onTouchend"],Fe=["aria-orientation","aria-valuenow","onKeydown"];function Ve(e,t,n,a,s,r){return p(),f("div",d({class:e.cx("root"),style:e.sx("root"),"data-p-resizing":!1},e.ptmi("root",r.getPTOptions)),[(p(!0),f(R,null,he(r.panels,function(i,c){return p(),f(R,{key:c},[(p(),P(B(i),{tabindex:"-1"})),c!==r.panels.length-1?(p(),f("div",d({key:0,ref_for:!0,ref:"gutter",class:e.cx("gutter"),role:"separator",tabindex:"-1",onMousedown:function(m){return r.onGutterMouseDown(m,c)},onTouchstart:function(m){return r.onGutterTouchStart(m,c)},onTouchmove:function(m){return r.onGutterTouchMove(m,c)},onTouchend:function(m){return r.onGutterTouchEnd(m,c)},"data-p-gutter-resizing":!1},e.ptm("gutter")),[o("div",d({class:e.cx("gutterHandle"),tabindex:"0",style:[r.gutterStyle],"aria-orientation":e.layout,"aria-valuenow":s.prevSize,onKeyup:t[0]||(t[0]=function(){return r.onGutterKeyUp&&r.onGutterKeyUp.apply(r,arguments)}),onKeydown:function(m){return r.onGutterKeyDown(m,c)},ref_for:!0},e.ptm("gutterHandle")),null,16,Fe)],16,He)):b("",!0)],64)}),128))],16)}J.render=Ve;var Xe={root:function(t){var n=t.instance;return["p-splitterpanel",{"p-splitterpanel-nested":n.isNested}]}},We=L.extend({name:"splitterpanel",classes:Xe}),Ye={name:"BaseSplitterPanel",extends:E,props:{size:{type:Number,default:null},minSize:{type:Number,default:null}},style:We,provide:function(){return{$pcSplitterPanel:this,$parentInstance:this}}},Q={name:"SplitterPanel",extends:Ye,inheritAttrs:!1,data:function(){return{nestedState:null}},computed:{isNested:function(){var t=this;return this.$slots.default().some(function(n){return t.nestedState=n.type.name==="Splitter"?!0:null,t.nestedState})},getPTOptions:function(){return{context:{nested:this.isNested}}}}};function Je(e,t,n,a,s,r){return p(),f("div",d({ref:"container",class:e.cx("root")},e.ptmi("root",r.getPTOptions)),[h(e.$slots,"default")],16)}Q.render=Je;var Qe=function(t){var n=t.dt;return`
.p-fieldset {
    background: `.concat(n("fieldset.background"),`;
    border: 1px solid `).concat(n("fieldset.border.color"),`;
    border-radius: `).concat(n("fieldset.border.radius"),`;
    color: `).concat(n("fieldset.color"),`;
    padding: `).concat(n("fieldset.padding"),`;
    margin: 0;
}

.p-fieldset-legend {
    background: `).concat(n("fieldset.legend.background"),`;
    border-radius: `).concat(n("fieldset.legend.border.radius"),`;
    border-width: `).concat(n("fieldset.legend.border.width"),`;
    border-style: solid;
    border-color: `).concat(n("fieldset.legend.border.color"),`;
    padding: `).concat(n("fieldset.legend.padding"),`;
    transition: background `).concat(n("fieldset.transition.duration"),", color ").concat(n("fieldset.transition.duration"),", outline-color ").concat(n("fieldset.transition.duration"),", box-shadow ").concat(n("fieldset.transition.duration"),`;
}

.p-fieldset-toggleable > .p-fieldset-legend {
    padding: 0;
}

.p-fieldset-toggle-button {
    cursor: pointer;
    user-select: none;
    overflow: hidden;
    position: relative;
    text-decoration: none;
    display: flex;
    gap: `).concat(n("fieldset.legend.gap"),`;
    align-items: center;
    justify-content: center;
    padding: `).concat(n("fieldset.legend.padding"),`;
    background: transparent;
    border: 0 none;
    border-radius: `).concat(n("fieldset.legend.border.radius"),`;
    transition: background `).concat(n("fieldset.transition.duration"),", color ").concat(n("fieldset.transition.duration"),", outline-color ").concat(n("fieldset.transition.duration"),", box-shadow ").concat(n("fieldset.transition.duration"),`;
    outline-color: transparent;
}

.p-fieldset-legend-label {
    font-weight: `).concat(n("fieldset.legend.font.weight"),`;
}

.p-fieldset-toggle-button:focus-visible {
    box-shadow: `).concat(n("fieldset.legend.focus.ring.shadow"),`;
    outline: `).concat(n("fieldset.legend.focus.ring.width")," ").concat(n("fieldset.legend.focus.ring.style")," ").concat(n("fieldset.legend.focus.ring.color"),`;
    outline-offset: `).concat(n("fieldset.legend.focus.ring.offset"),`;
}

.p-fieldset-toggleable > .p-fieldset-legend:hover {
    color: `).concat(n("fieldset.legend.hover.color"),`;
    background: `).concat(n("fieldset.legend.hover.background"),`;
}

.p-fieldset-toggle-icon {
    color: `).concat(n("fieldset.toggle.icon.color"),`;
    transition: color `).concat(n("fieldset.transition.duration"),`;
}

.p-fieldset-toggleable > .p-fieldset-legend:hover .p-fieldset-toggle-icon {
    color: `).concat(n("fieldset.toggle.icon.hover.color"),`;
}

.p-fieldset .p-fieldset-content {
    padding: `).concat(n("fieldset.content.padding"),`;
}
`)},Ze={root:function(t){var n=t.props;return["p-fieldset p-component",{"p-fieldset-toggleable":n.toggleable}]},legend:"p-fieldset-legend",legendLabel:"p-fieldset-legend-label",toggleButton:"p-fieldset-toggle-button",toggleIcon:"p-fieldset-toggle-icon",contentContainer:"p-fieldset-content-container",content:"p-fieldset-content"},et=L.extend({name:"fieldset",theme:Qe,classes:Ze}),tt={name:"BaseFieldset",extends:E,props:{legend:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:null,default:null}},style:et,provide:function(){return{$pcFieldset:this,$parentInstance:this}}},Z={name:"Fieldset",extends:tt,inheritAttrs:!1,emits:["update:collapsed","toggle"],data:function(){return{id:this.$attrs.id,d_collapsed:this.collapsed}},watch:{"$attrs.id":function(t){this.id=t||w()},collapsed:function(t){this.d_collapsed=t}},mounted:function(){this.id=this.id||w()},methods:{toggle:function(t){this.d_collapsed=!this.d_collapsed,this.$emit("update:collapsed",this.d_collapsed),this.$emit("toggle",{originalEvent:t,value:this.d_collapsed})},onKeyDown:function(t){(t.code==="Enter"||t.code==="NumpadEnter"||t.code==="Space")&&(this.toggle(t),t.preventDefault())}},computed:{buttonAriaLabel:function(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.legend}},directives:{ripple:G},components:{PlusIcon:H,MinusIcon:F}};function y(e){"@babel/helpers - typeof";return y=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},y(e)}function U(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable})),n.push.apply(n,a)}return n}function C(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?U(Object(n),!0).forEach(function(a){nt(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):U(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function nt(e,t,n){return(t=it(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function it(e){var t=ot(e,"string");return y(t)=="symbol"?t:t+""}function ot(e,t){if(y(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t||"default");if(y(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var st=["id"],rt=["id","aria-controls","aria-expanded","aria-label"],lt=["id","aria-labelledby"];function at(e,t,n,a,s,r){var i=ve("ripple");return p(),f("fieldset",d({class:e.cx("root")},e.ptmi("root")),[o("legend",d({class:e.cx("legend")},e.ptm("legend")),[h(e.$slots,"legend",{toggleCallback:r.toggle},function(){return[e.toggleable?b("",!0):(p(),f("span",d({key:0,id:s.id+"_header",class:e.cx("legendLabel")},e.ptm("legendLabel")),A(e.legend),17,st)),e.toggleable?D((p(),f("button",d({key:1,id:s.id+"_header",type:"button","aria-controls":s.id+"_content","aria-expanded":!s.d_collapsed,"aria-label":r.buttonAriaLabel,class:e.cx("toggleButton"),onClick:t[0]||(t[0]=function(){return r.toggle&&r.toggle.apply(r,arguments)}),onKeydown:t[1]||(t[1]=function(){return r.onKeyDown&&r.onKeyDown.apply(r,arguments)})},C(C({},e.toggleButtonProps),e.ptm("toggleButton"))),[h(e.$slots,e.$slots.toggleicon?"toggleicon":"togglericon",{collapsed:s.d_collapsed,class:V(e.cx("toggleIcon"))},function(){return[(p(),P(B(s.d_collapsed?"PlusIcon":"MinusIcon"),d({class:e.cx("toggleIcon")},e.ptm("toggleIcon")),null,16,["class"]))]}),o("span",d({class:e.cx("legendLabel")},e.ptm("legendLabel")),A(e.legend),17)],16,rt)),[[i]]):b("",!0)]})],16),l(W,d({name:"p-toggleable-content"},e.ptm("transition")),{default:u(function(){return[D(o("div",d({id:s.id+"_content",class:e.cx("contentContainer"),role:"region","aria-labelledby":s.id+"_header"},e.ptm("contentContainer")),[o("div",d({class:e.cx("content")},e.ptm("content")),[h(e.$slots,"default")],16)],16,lt),[[X,!s.d_collapsed]])]}),_:3},16)],16)}Z.render=at;var ut=function(t){var n=t.dt;return`
.p-panel {
    border: 1px solid `.concat(n("panel.border.color"),`;
    border-radius: `).concat(n("panel.border.radius"),`;
    background: `).concat(n("panel.background"),`;
    color: `).concat(n("panel.color"),`;
}

.p-panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: `).concat(n("panel.header.padding"),`;
    background: `).concat(n("panel.header.background"),`;
    color: `).concat(n("panel.header.color"),`;
    border-style: solid;
    border-width: `).concat(n("panel.header.border.width"),`;
    border-color: `).concat(n("panel.header.border.color"),`;
    border-radius: `).concat(n("panel.header.border.radius"),`;
}

.p-panel-toggleable .p-panel-header {
    padding: `).concat(n("panel.toggleable.header.padding"),`;
}

.p-panel-title {
    line-height: 1;
    font-weight: `).concat(n("panel.title.font.weight"),`;
}

.p-panel-content {
    padding: `).concat(n("panel.content.padding"),`;
}

.p-panel-footer {
    padding: `).concat(n("panel.footer.padding"),`;
}
`)},dt={root:function(t){var n=t.props;return["p-panel p-component",{"p-panel-toggleable":n.toggleable}]},header:"p-panel-header",title:"p-panel-title",headerActions:"p-panel-header-actions",pcToggleButton:"p-panel-toggle-button",contentContainer:"p-panel-content-container",content:"p-panel-content",footer:"p-panel-footer"},ct=L.extend({name:"panel",theme:ut,classes:dt}),pt={name:"BasePanel",extends:E,props:{header:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:Object,default:function(){return{severity:"secondary",text:!0,rounded:!0}}}},style:ct,provide:function(){return{$pcPanel:this,$parentInstance:this}}},ee={name:"Panel",extends:pt,inheritAttrs:!1,emits:["update:collapsed","toggle"],data:function(){return{id:this.$attrs.id,d_collapsed:this.collapsed}},watch:{"$attrs.id":function(t){this.id=t||w()},collapsed:function(t){this.d_collapsed=t}},mounted:function(){this.id=this.id||w()},methods:{toggle:function(t){this.d_collapsed=!this.d_collapsed,this.$emit("update:collapsed",this.d_collapsed),this.$emit("toggle",{originalEvent:t,value:this.d_collapsed})},onKeyDown:function(t){(t.code==="Enter"||t.code==="NumpadEnter"||t.code==="Space")&&(this.toggle(t),t.preventDefault())}},computed:{buttonAriaLabel:function(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.header}},components:{PlusIcon:H,MinusIcon:F,Button:Y},directives:{ripple:G}},mt=["id"],ft=["id","aria-labelledby"];function gt(e,t,n,a,s,r){var i=be("Button");return p(),f("div",d({class:e.cx("root")},e.ptmi("root")),[o("div",d({class:e.cx("header")},e.ptm("header")),[h(e.$slots,"header",{id:s.id+"_header",class:V(e.cx("title"))},function(){return[e.header?(p(),f("span",d({key:0,id:s.id+"_header",class:e.cx("title")},e.ptm("title")),A(e.header),17,mt)):b("",!0)]}),o("div",d({class:e.cx("headerActions")},e.ptm("headerActions")),[h(e.$slots,"icons"),e.toggleable?(p(),P(i,d({key:0,id:s.id+"_header",class:e.cx("pcToggleButton"),"aria-label":r.buttonAriaLabel,"aria-controls":s.id+"_content","aria-expanded":!s.d_collapsed,unstyled:e.unstyled,onClick:r.toggle,onKeydown:r.onKeyDown},e.toggleButtonProps,{pt:e.ptm("pcToggleButton")}),{icon:u(function(c){return[h(e.$slots,e.$slots.toggleicon?"toggleicon":"togglericon",{collapsed:s.d_collapsed},function(){return[(p(),P(B(s.d_collapsed?"PlusIcon":"MinusIcon"),d({class:c.class},e.ptm("pcToggleButton").icon),null,16,["class"]))]})]}),_:3},16,["id","class","aria-label","aria-controls","aria-expanded","unstyled","onClick","onKeydown","pt"])):b("",!0)],16)],16),l(W,d({name:"p-toggleable-content"},e.ptm("transition")),{default:u(function(){return[D(o("div",d({id:s.id+"_content",class:e.cx("contentContainer"),role:"region","aria-labelledby":s.id+"_header"},e.ptm("contentContainer")),[o("div",d({class:e.cx("content")},e.ptm("content")),[h(e.$slots,"default")],16),e.$slots.footer?(p(),f("div",d({key:0,class:e.cx("footer")},e.ptm("footer")),[h(e.$slots,"footer")],16)):b("",!0)],16,ft),[[X,!s.d_collapsed]])]}),_:3},16)],16)}ee.render=gt;const ht={class:"flex flex-col"},vt={class:"card"},bt={class:"flex flex-col md:flex-row gap-8"},yt={class:"md:w-1/2"},St={class:"card"},zt={class:"card"},xt={class:"md:w-1/2 mt-6 md:mt-0"},Pt={class:"card"},wt={class:"card"},Lt={class:"flex items-center justify-between mb-0"},Et={class:"card mt-8"},qt={class:"flex flex-col md:flex-row"},_t={class:"w-full md:w-5/12 flex flex-col items-center justify-center gap-3 py-5"},$t={class:"flex flex-col gap-2"},Tt={class:"flex flex-col gap-2"},It={class:"flex"},kt={class:"w-full md:w-2/12"},At={class:"w-full md:w-5/12 flex items-center justify-center py-5"},Dt={class:"card"},Vt={__name:"PanelsDoc",setup(e){const t=k([{label:"Save",icon:"pi pi-check"},{label:"Update",icon:"pi pi-upload"},{label:"Delete",icon:"pi pi-trash"},{label:"Home Page",icon:"pi pi-home"}]),n=k([{label:"Save",icon:"pi pi-fw pi-check"},{label:"Update",icon:"pi pi-fw pi-refresh"},{label:"Delete",icon:"pi pi-fw pi-trash"}]),a=k(null);function s(){a.value.toggle(event)}return(r,i)=>{const c=Y,g=ye,m=Se,te=ze,ne=Me,ie=De,q=Ie,_=ke,$=Ae,oe=Te,T=Ee,se=qe,I=_e,re=$e,le=Le,ae=ee,ue=Z,de=we,ce=Pe,O=xe,S=Q,j=J;return p(),f("div",ht,[o("div",vt,[i[1]||(i[1]=o("div",{class:"font-semibold text-xl mb-4"},"Toolbar",-1)),l(ie,null,{start:u(()=>[l(c,{icon:"pi pi-plus",class:"mr-2",severity:"secondary",text:""}),l(c,{icon:"pi pi-print",class:"mr-2",severity:"secondary",text:""}),l(c,{icon:"pi pi-upload",severity:"secondary",text:""})]),center:u(()=>[l(te,null,{default:u(()=>[l(g,null,{default:u(()=>i[0]||(i[0]=[o("i",{class:"pi pi-search"},null,-1)])),_:1}),l(m,{placeholder:"Search"})]),_:1})]),end:u(()=>[l(ne,{label:"Save",model:t.value},null,8,["model"])]),_:1})]),o("div",bt,[o("div",yt,[o("div",St,[i[8]||(i[8]=o("div",{class:"font-semibold text-xl mb-4"},"Accordion",-1)),l(oe,{value:"0"},{default:u(()=>[l($,{value:"0"},{default:u(()=>[l(q,null,{default:u(()=>i[2]||(i[2]=[v("Header I")])),_:1}),l(_,null,{default:u(()=>i[3]||(i[3]=[o("p",{class:"m-0"}," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",-1)])),_:1})]),_:1}),l($,{value:"1"},{default:u(()=>[l(q,null,{default:u(()=>i[4]||(i[4]=[v("Header II")])),_:1}),l(_,null,{default:u(()=>i[5]||(i[5]=[o("p",{class:"m-0"}," Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. ",-1)])),_:1})]),_:1}),l($,{value:"2"},{default:u(()=>[l(q,null,{default:u(()=>i[6]||(i[6]=[v("Header III")])),_:1}),l(_,null,{default:u(()=>i[7]||(i[7]=[o("p",{class:"m-0"}," At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. ",-1)])),_:1})]),_:1})]),_:1})]),o("div",zt,[i[15]||(i[15]=o("div",{class:"font-semibold text-xl mb-4"},"Tabs",-1)),l(le,{value:"0"},{default:u(()=>[l(se,null,{default:u(()=>[l(T,{value:"0"},{default:u(()=>i[9]||(i[9]=[v("Header I")])),_:1}),l(T,{value:"1"},{default:u(()=>i[10]||(i[10]=[v("Header II")])),_:1}),l(T,{value:"2"},{default:u(()=>i[11]||(i[11]=[v("Header III")])),_:1})]),_:1}),l(re,null,{default:u(()=>[l(I,{value:"0"},{default:u(()=>i[12]||(i[12]=[o("p",{class:"m-0"}," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",-1)])),_:1}),l(I,{value:"1"},{default:u(()=>i[13]||(i[13]=[o("p",{class:"m-0"}," Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. ",-1)])),_:1}),l(I,{value:"2"},{default:u(()=>i[14]||(i[14]=[o("p",{class:"m-0"}," At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. ",-1)])),_:1})]),_:1})]),_:1})])]),o("div",xt,[o("div",Pt,[i[17]||(i[17]=o("div",{class:"font-semibold text-xl mb-4"},"Panel",-1)),l(ae,{header:"Header",toggleable:!0},{default:u(()=>i[16]||(i[16]=[o("p",{class:"leading-normal m-0"}," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",-1)])),_:1})]),o("div",wt,[i[19]||(i[19]=o("div",{class:"font-semibold text-xl mb-4"},"Fieldset",-1)),l(ue,{legend:"Legend",toggleable:!0},{default:u(()=>i[18]||(i[18]=[o("p",{class:"leading-normal m-0"}," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",-1)])),_:1})]),l(ce,null,{title:u(()=>[o("div",Lt,[i[20]||(i[20]=o("div",{class:"font-semibold text-xl mb-4"},"Card",-1)),l(c,{icon:"pi pi-plus",class:"p-button-text",onClick:s})]),l(de,{id:"config_menu",ref_key:"menuRef",ref:a,model:n.value,popup:!0},null,8,["model"])]),content:u(()=>i[21]||(i[21]=[o("p",{class:"leading-normal m-0"}," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",-1)])),_:1})])]),o("div",Et,[i[26]||(i[26]=o("div",{class:"font-semibold text-xl mb-4"},"Divider",-1)),o("div",qt,[o("div",_t,[o("div",$t,[i[22]||(i[22]=o("label",{for:"username"},"Username",-1)),l(m,{id:"username",type:"text"})]),o("div",Tt,[i[23]||(i[23]=o("label",{for:"password"},"Password",-1)),l(m,{id:"password",type:"password"})]),o("div",It,[l(c,{label:"Login",icon:"pi pi-user",class:"w-full max-w-[17.35rem] mx-auto"})])]),o("div",kt,[l(O,{layout:"vertical",class:"!hidden md:!flex"},{default:u(()=>i[24]||(i[24]=[o("b",null,"OR",-1)])),_:1}),l(O,{layout:"horizontal",class:"!flex md:!hidden",align:"center"},{default:u(()=>i[25]||(i[25]=[o("b",null,"OR",-1)])),_:1})]),o("div",At,[l(c,{label:"Sign Up",icon:"pi pi-user-plus",severity:"success",class:"w-full max-w-[17.35rem] mx-auto"})])])]),o("div",Dt,[i[30]||(i[30]=o("div",{class:"font-semibold text-xl mb-4"},"Splitter",-1)),l(j,{style:{height:"300px"},class:"mb-8"},{default:u(()=>[l(S,{size:30,minSize:10},{default:u(()=>i[27]||(i[27]=[o("div",{className:"h-full flex items-center justify-center"},"Panel 1",-1)])),_:1}),l(S,{size:70},{default:u(()=>[l(j,{layout:"vertical"},{default:u(()=>[l(S,{size:15},{default:u(()=>i[28]||(i[28]=[o("div",{className:"h-full flex items-center justify-center"},"Panel 2",-1)])),_:1}),l(S,{size:50},{default:u(()=>i[29]||(i[29]=[o("div",{className:"h-full flex items-center justify-center"},"Panel 3",-1)])),_:1})]),_:1})]),_:1})]),_:1})])])}}};export{Vt as default};
