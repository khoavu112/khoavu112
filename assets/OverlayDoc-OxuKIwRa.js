import{M as te,bo as C,a6 as A,a7 as S,af as ne,bh as U,ax as oe,ar as ie,ag as re,a1 as se,ah as ae,g as T,al as le,bp as ce,a2 as H,aD as ue,o as m,m as E,w as c,d as i,aq as pe,a3 as d,S as O,c as j,N as z,F as de,ap as F,n as fe,q as I,b as r,t as $,H as K,O as me,r as p,J as ve,bq as be,e as ge,L as he,br as ye,f as Le,s as we,h as ke,x as Ce,bs as je}from"./index-CqSC576e.js";import{s as xe}from"./index-OE6ZvO8W.js";import{P as Se}from"./ProductService-BtITuo-x.js";var ze=function(e){var o=e.dt;return`
.p-confirmpopup {
    position: absolute;
    margin-top: `.concat(o("confirmpopup.gutter"),`;
    top: 0;
    left: 0;
    background: `).concat(o("confirmpopup.background"),`;
    color: `).concat(o("confirmpopup.color"),`;
    border: 1px solid `).concat(o("confirmpopup.border.color"),`;
    border-radius: `).concat(o("confirmpopup.border.radius"),`;
    box-shadow: `).concat(o("confirmpopup.shadow"),`;
}

.p-confirmpopup-content {
    display: flex;
    align-items: center;
    padding: `).concat(o("confirmpopup.content.padding"),`;
    gap: `).concat(o("confirmpopup.content.gap"),`;
}

.p-confirmpopup-icon {
    font-size: `).concat(o("confirmpopup.icon.size"),`;
    width: `).concat(o("confirmpopup.icon.size"),`;
    height: `).concat(o("confirmpopup.icon.size"),`;
    color: `).concat(o("confirmpopup.icon.color"),`;
}

.p-confirmpopup-footer {
    display: flex;
    justify-content: flex-end;
    gap: `).concat(o("confirmpopup.footer.gap"),`;
    padding: `).concat(o("confirmpopup.footer.padding"),`;
}

.p-confirmpopup-footer button {
    width: auto;
}

.p-confirmpopup-footer button:last-child {
    margin: 0;
}

.p-confirmpopup-flipped {
    margin-block-start: calc(`).concat(o("confirmpopup.gutter"),` * -1);
    margin-block-end: `).concat(o("confirmpopup.gutter"),`;
}

.p-confirmpopup-enter-from {
    opacity: 0;
    transform: scaleY(0.8);
}

.p-confirmpopup-leave-to {
    opacity: 0;
}

.p-confirmpopup-enter-active {
    transition: transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1);
}

.p-confirmpopup-leave-active {
    transition: opacity 0.1s linear;
}

.p-confirmpopup:after,
.p-confirmpopup:before {
    bottom: 100%;
    left: calc(`).concat(o("confirmpopup.arrow.offset")," + ").concat(o("confirmpopup.arrow.left"),`);
    content: " ";
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
}

.p-confirmpopup:after {
    border-width: calc(`).concat(o("confirmpopup.gutter"),` - 2px);
    margin-left: calc(-1 * (`).concat(o("confirmpopup.gutter"),` - 2px));
    border-style: solid;
    border-color: transparent;
    border-bottom-color: `).concat(o("confirmpopup.background"),`;
}

.p-confirmpopup:before {
    border-width: `).concat(o("confirmpopup.gutter"),`;
    margin-left: calc(-1 * `).concat(o("confirmpopup.gutter"),`);
    border-style: solid;
    border-color: transparent;
    border-bottom-color: `).concat(o("confirmpopup.border.color"),`;
}

.p-confirmpopup-flipped:after,
.p-confirmpopup-flipped:before {
    bottom: auto;
    top: 100%;
}

.p-confirmpopup-flipped:after {
    border-bottom-color: transparent;
    border-top-color: `).concat(o("confirmpopup.background"),`;
}

.p-confirmpopup-flipped:before {
    border-bottom-color: transparent;
    border-top-color: `).concat(o("confirmpopup.border.color"),`;
}
`)},qe={root:"p-confirmpopup p-component",content:"p-confirmpopup-content",icon:"p-confirmpopup-icon",message:"p-confirmpopup-message",footer:"p-confirmpopup-footer",pcRejectButton:"p-confirmpopup-reject-button",pcAcceptButton:"p-confirmpopup-accept-button"},Pe=te.extend({name:"confirmpopup",theme:ze,classes:qe}),Ae={name:"BaseConfirmPopup",extends:me,props:{group:String},style:Pe,provide:function(){return{$pcConfirmPopup:this,$parentInstance:this}}},N={name:"ConfirmPopup",extends:Ae,inheritAttrs:!1,data:function(){return{visible:!1,confirmation:null,autoFocusAccept:null,autoFocusReject:null,target:null}},target:null,outsideClickListener:null,scrollHandler:null,resizeListener:null,container:null,confirmListener:null,closeListener:null,mounted:function(){var e=this;this.confirmListener=function(o){o&&o.group===e.group&&(e.confirmation=o,e.target=o.target,e.confirmation.onShow&&e.confirmation.onShow(),e.visible=!0)},this.closeListener=function(){e.visible=!1,e.confirmation=null},C.on("confirm",this.confirmListener),C.on("close",this.closeListener)},beforeUnmount:function(){C.off("confirm",this.confirmListener),C.off("close",this.closeListener),this.unbindOutsideClickListener(),this.scrollHandler&&(this.scrollHandler.destroy(),this.scrollHandler=null),this.unbindResizeListener(),this.container&&(A.clear(this.container),this.container=null),this.target=null,this.confirmation=null},methods:{accept:function(){this.confirmation.accept&&this.confirmation.accept(),this.visible=!1},reject:function(){this.confirmation.reject&&this.confirmation.reject(),this.visible=!1},onHide:function(){this.confirmation.onHide&&this.confirmation.onHide(),this.visible=!1},onAcceptKeydown:function(e){(e.code==="Space"||e.code==="Enter"||e.code==="NumpadEnter")&&(this.accept(),S(this.target),e.preventDefault())},onRejectKeydown:function(e){(e.code==="Space"||e.code==="Enter"||e.code==="NumpadEnter")&&(this.reject(),S(this.target),e.preventDefault())},onEnter:function(e){this.autoFocusAccept=this.confirmation.defaultFocus===void 0||this.confirmation.defaultFocus==="accept",this.autoFocusReject=this.confirmation.defaultFocus==="reject",this.target=this.target||document.activeElement,this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),A.set("overlay",e,this.$primevue.config.zIndex.overlay)},onAfterEnter:function(){this.focus()},onLeave:function(){this.autoFocusAccept=null,this.autoFocusReject=null,S(this.target),this.target=null,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener()},onAfterLeave:function(e){A.clear(e)},alignOverlay:function(){ne(this.container,this.target,!1);var e=U(this.container),o=U(this.target),v=0;e.left<o.left&&(v=o.left-e.left),this.container.style.setProperty(oe("confirmpopup.arrow.left").name,"".concat(v,"px")),e.top<o.top&&(this.container.setAttribute("data-p-confirmpopup-flipped","true"),!this.isUnstyled&&ie(this.container,"p-confirmpopup-flipped"))},bindOutsideClickListener:function(){var e=this;this.outsideClickListener||(this.outsideClickListener=function(o){e.visible&&e.container&&!e.container.contains(o.target)&&!e.isTargetClicked(o)?(e.confirmation.onHide&&e.confirmation.onHide(),e.visible=!1):e.alignOverlay()},document.addEventListener("click",this.outsideClickListener))},unbindOutsideClickListener:function(){this.outsideClickListener&&(document.removeEventListener("click",this.outsideClickListener),this.outsideClickListener=null)},bindScrollListener:function(){var e=this;this.scrollHandler||(this.scrollHandler=new re(this.target,function(){e.visible&&(e.visible=!1)})),this.scrollHandler.bindScrollListener()},unbindScrollListener:function(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener:function(){var e=this;this.resizeListener||(this.resizeListener=function(){e.visible&&!se()&&(e.visible=!1)},window.addEventListener("resize",this.resizeListener))},unbindResizeListener:function(){this.resizeListener&&(window.removeEventListener("resize",this.resizeListener),this.resizeListener=null)},focus:function(){var e=this.container.querySelector("[autofocus]");e&&e.focus({preventScroll:!0})},isTargetClicked:function(e){return this.target&&(this.target===e.target||this.target.contains(e.target))},containerRef:function(e){this.container=e},onOverlayClick:function(e){ae.emit("overlay-click",{originalEvent:e,target:this.target})},onOverlayKeydown:function(e){e.code==="Escape"&&(C.emit("close",this.closeListener),S(this.target))}},computed:{message:function(){return this.confirmation?this.confirmation.message:null},acceptLabel:function(){if(this.confirmation){var e,o=this.confirmation;return o.acceptLabel||((e=o.acceptProps)===null||e===void 0?void 0:e.label)||this.$primevue.config.locale.accept}return this.$primevue.config.locale.accept},rejectLabel:function(){if(this.confirmation){var e,o=this.confirmation;return o.rejectLabel||((e=o.rejectProps)===null||e===void 0?void 0:e.label)||this.$primevue.config.locale.reject}return this.$primevue.config.locale.reject},acceptIcon:function(){var e;return this.confirmation?this.confirmation.acceptIcon:(e=this.confirmation)!==null&&e!==void 0&&e.acceptProps?this.confirmation.acceptProps.icon:null},rejectIcon:function(){var e;return this.confirmation?this.confirmation.rejectIcon:(e=this.confirmation)!==null&&e!==void 0&&e.rejectProps?this.confirmation.rejectProps.icon:null}},components:{Button:T,Portal:le},directives:{focustrap:ce}},Ee=["aria-modal"];function Oe(t,e,o,v,l,s){var g=H("Button"),L=H("Portal"),x=ue("focustrap");return m(),E(L,null,{default:c(function(){return[i(pe,d({name:"p-confirmpopup",onEnter:s.onEnter,onAfterEnter:s.onAfterEnter,onLeave:s.onLeave,onAfterLeave:s.onAfterLeave},t.ptm("transition")),{default:c(function(){var h,w,y;return[l.visible?O((m(),j("div",d({key:0,ref:s.containerRef,role:"alertdialog",class:t.cx("root"),"aria-modal":l.visible,onClick:e[2]||(e[2]=function(){return s.onOverlayClick&&s.onOverlayClick.apply(s,arguments)}),onKeydown:e[3]||(e[3]=function(){return s.onOverlayKeydown&&s.onOverlayKeydown.apply(s,arguments)})},t.ptmi("root")),[t.$slots.container?z(t.$slots,"container",{key:0,message:l.confirmation,acceptCallback:s.accept,rejectCallback:s.reject}):(m(),j(de,{key:1},[t.$slots.message?(m(),E(F(t.$slots.message),{key:1,message:l.confirmation},null,8,["message"])):(m(),j("div",d({key:0,class:t.cx("content")},t.ptm("content")),[z(t.$slots,"icon",{},function(){return[t.$slots.icon?(m(),E(F(t.$slots.icon),{key:0,class:fe(t.cx("icon"))},null,8,["class"])):l.confirmation.icon?(m(),j("span",d({key:1,class:[l.confirmation.icon,t.cx("icon")]},t.ptm("icon")),null,16)):I("",!0)]}),r("span",d({class:t.cx("message")},t.ptm("message")),$(l.confirmation.message),17)],16)),r("div",d({class:t.cx("footer")},t.ptm("footer")),[i(g,d({class:[t.cx("pcRejectButton"),l.confirmation.rejectClass],autofocus:l.autoFocusReject,unstyled:t.unstyled,size:((h=l.confirmation.rejectProps)===null||h===void 0?void 0:h.size)||"small",text:((w=l.confirmation.rejectProps)===null||w===void 0?void 0:w.text)||!1,onClick:e[0]||(e[0]=function(b){return s.reject()}),onKeydown:s.onRejectKeydown},l.confirmation.rejectProps,{label:s.rejectLabel,pt:t.ptm("pcRejectButton")}),K({_:2},[s.rejectIcon||t.$slots.rejecticon?{name:"icon",fn:c(function(b){return[z(t.$slots,"rejecticon",{},function(){return[r("span",d({class:[s.rejectIcon,b.class]},t.ptm("pcRejectButton").icon,{"data-pc-section":"rejectbuttonicon"}),null,16)]})]}),key:"0"}:void 0]),1040,["class","autofocus","unstyled","size","text","onKeydown","label","pt"]),i(g,d({class:[t.cx("pcAcceptButton"),l.confirmation.acceptClass],autofocus:l.autoFocusAccept,unstyled:t.unstyled,size:((y=l.confirmation.acceptProps)===null||y===void 0?void 0:y.size)||"small",onClick:e[1]||(e[1]=function(b){return s.accept()}),onKeydown:s.onAcceptKeydown},l.confirmation.acceptProps,{label:s.acceptLabel,pt:t.ptm("pcAcceptButton")}),K({_:2},[s.acceptIcon||t.$slots.accepticon?{name:"icon",fn:c(function(b){return[z(t.$slots,"accepticon",{},function(){return[r("span",d({class:[s.acceptIcon,b.class]},t.ptm("pcAcceptButton").icon,{"data-pc-section":"acceptbuttonicon"}),null,16)]})]}),key:"0"}:void 0]),1040,["class","autofocus","unstyled","size","onKeydown","label","pt"])],16)],64))],16,Ee)),[[x]]):I("",!0)]}),_:3},16,["onEnter","onAfterEnter","onLeave","onAfterLeave"])]}),_:3})}N.render=Oe;const De={class:"flex flex-col md:flex-row gap-8"},Re={class:"md:w-1/2"},Be={class:"card"},Ue={class:"card"},He={class:"flex flex-wrap gap-2"},Fe=["src","alt"],Ie={class:"card"},Ke={class:"inline-flex gap-4"},Te={class:"md:w-1/2"},$e={class:"card"},Ne={class:"card"},Ye={class:"card"},Ze={__name:"OverlayDoc",setup(t){const e=p(!1),o=p(!1),v=p(!1),l=p(!1),s=p(!1),g=p(!1),L=p(!1),x=p(null),h=p(null),w=p(null),y=p(null),b=p(null),q=ve(),Y=be();ge(()=>{Se.getProductsSmall().then(f=>x.value=f)});function V(){e.value=!0}function M(){e.value=!1}function J(){o.value=!0}function D(){o.value=!1}function Z(f){y.value.toggle(f)}function G(f){w.value.hide(),q.add({severity:"info",summary:"Product Selected",detail:f.data.name,life:3e3})}function Q(f){Y.require({target:f.target,message:"Are you sure you want to proceed?",icon:"pi pi-exclamation-triangle",rejectProps:{label:"Cancel",severity:"secondary",outlined:!0},acceptProps:{label:"Save"},accept:()=>{q.add({severity:"info",summary:"Confirmed",detail:"You have accepted",life:3e3})},reject:()=>{q.add({severity:"info",summary:"Rejected",detail:"You have rejected",life:3e3})}})}return(f,n)=>{const u=T,R=he,P=we,W=ke,X=xe,_=Ce,k=ye,ee=N,B=je;return m(),j("div",De,[r("div",Re,[r("div",Be,[n[15]||(n[15]=r("div",{class:"font-semibold text-xl mb-4"},"Dialog",-1)),i(R,{header:"Dialog",visible:e.value,"onUpdate:visible":n[0]||(n[0]=a=>e.value=a),breakpoints:{"960px":"75vw"},style:{width:"30vw"},modal:!0},{footer:c(()=>[i(u,{label:"Save",onClick:M})]),default:c(()=>[n[14]||(n[14]=r("p",{class:"leading-normal m-0"}," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",-1))]),_:1},8,["visible"]),i(u,{label:"Show",style:{width:"auto"},onClick:V})]),r("div",Ue,[n[16]||(n[16]=r("div",{class:"font-semibold text-xl mb-4"},"Popover",-1)),r("div",He,[i(u,{type:"button",label:"Show",onClick:Z}),i(X,{ref_key:"op2",ref:y,id:"overlay_panel",style:{width:"450px"}},{default:c(()=>[i(W,{selection:h.value,"onUpdate:selection":n[1]||(n[1]=a=>h.value=a),value:x.value,selectionMode:"single",paginator:!0,rows:5,onRowSelect:G},{default:c(()=>[i(P,{field:"name",header:"Name",sortable:"",style:{"min-width":"12rem"}}),i(P,{header:"Image"},{body:c(a=>[r("img",{src:`https://primefaces.org/cdn/primevue/images/product/${a.data.image}`,alt:a.data.image,class:"w-16 shadow-sm"},null,8,Fe)]),_:1}),i(P,{field:"price",header:"Price",sortable:"",style:{"min-width":"8rem"}},{body:c(a=>[Le(" $ "+$(a.data.price),1)]),_:1})]),_:1},8,["selection","value"])]),_:1},512)])]),r("div",Ie,[n[17]||(n[17]=r("div",{class:"font-semibold text-xl mb-4"},"Tooltip",-1)),r("div",Ke,[O(i(_,{type:"text",placeholder:"Username"},null,512),[[B,"Your username"]]),O(i(u,{type:"button",label:"Save"},null,512),[[B,"Click to proceed"]])])])]),r("div",Te,[r("div",$e,[n[23]||(n[23]=r("div",{class:"font-semibold text-xl mb-4"},"Drawer",-1)),i(k,{visible:v.value,"onUpdate:visible":n[2]||(n[2]=a=>v.value=a),header:"Drawer"},{default:c(()=>n[18]||(n[18]=[r("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(k,{visible:l.value,"onUpdate:visible":n[3]||(n[3]=a=>l.value=a),header:"Drawer",position:"right"},{default:c(()=>n[19]||(n[19]=[r("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(k,{visible:s.value,"onUpdate:visible":n[4]||(n[4]=a=>s.value=a),header:"Drawer",position:"top"},{default:c(()=>n[20]||(n[20]=[r("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(k,{visible:g.value,"onUpdate:visible":n[5]||(n[5]=a=>g.value=a),header:"Drawer",position:"bottom"},{default:c(()=>n[21]||(n[21]=[r("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(k,{visible:L.value,"onUpdate:visible":n[6]||(n[6]=a=>L.value=a),header:"Drawer",position:"full"},{default:c(()=>n[22]||(n[22]=[r("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(u,{icon:"pi pi-arrow-right",onClick:n[7]||(n[7]=a=>v.value=!0),style:{"margin-right":"0.25em"}}),i(u,{icon:"pi pi-arrow-left",onClick:n[8]||(n[8]=a=>l.value=!0),style:{"margin-right":"0.25em"}}),i(u,{icon:"pi pi-arrow-down",onClick:n[9]||(n[9]=a=>s.value=!0),style:{"margin-right":"0.25em"}}),i(u,{icon:"pi pi-arrow-up",onClick:n[10]||(n[10]=a=>g.value=!0),style:{"margin-right":"0.25em"}}),i(u,{icon:"pi pi-external-link",onClick:n[11]||(n[11]=a=>L.value=!0)})]),r("div",Ne,[n[24]||(n[24]=r("div",{class:"font-semibold text-xl mb-4"},"ConfirmPopup",-1)),i(ee),i(u,{ref_key:"popup",ref:b,onClick:n[12]||(n[12]=a=>Q(a)),icon:"pi pi-check",label:"Confirm",class:"mr-2"},null,512)]),r("div",Ye,[n[26]||(n[26]=r("div",{class:"font-semibold text-xl mb-4"},"ConfirmDialog",-1)),i(u,{label:"Delete",icon:"pi pi-trash",severity:"danger",style:{width:"auto"},onClick:J}),i(R,{header:"Confirmation",visible:o.value,"onUpdate:visible":n[13]||(n[13]=a=>o.value=a),style:{width:"350px"},modal:!0},{footer:c(()=>[i(u,{label:"No",icon:"pi pi-times",onClick:D,text:"",severity:"secondary"}),i(u,{label:"Yes",icon:"pi pi-check",onClick:D,severity:"danger",outlined:"",autofocus:""})]),default:c(()=>[n[25]||(n[25]=r("div",{class:"flex items-center justify-center"},[r("i",{class:"pi pi-exclamation-triangle mr-4",style:{"font-size":"2rem"}}),r("span",null,"Are you sure you want to proceed?")],-1))]),_:1},8,["visible"])])])])}}};export{Ze as default};
