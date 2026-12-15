import{b as ae,a6 as ue,a7 as ge,q as l,l as h,t as W,T as Se,h as Ye,a8 as O,n as F,a9 as U,aa as xe,ab as ne,ac as fe,ad as Ve,r as $,ae as Be,af as me,e as Ee,ag as qe,ah as Ke,w as Re,k as Ge,ai as Je,f as p,aj as Qe,ak as se,al as Ze,am as et,an as tt,ao as c,ap as le,aq as D,ar as _,as as Y,at as ot,u as Fe,au as rt,av as at,aw as st,ax as nt,ay as it,az as V,aA as lt,aB as dt,aC as be,s as o,F as pe,aD as ct,aE as ut,g as ht,G as ye,M as we,A as n,aF as ie,D as y,aG as oe,y as g,C as G,B as N,U as Z,W as ee,x as re,aH as he,aI as Te,aJ as Me,z as S,E as q,aK as vt,aL as ft,aM as mt,K as gt,a3 as bt,O as K,R as pt,Q as ke}from"./index-C2Uws9Ge.js";import{H as ve}from"./heart-iuSGh-gq.js";import{T as yt}from"./triangle-alert-BB-9Zic7.js";import{u as Ce,I as $e}from"./Input-BIdqPSfM.js";import{f as ze}from"./format-length-B-p6aW7q.js";import{S as wt}from"./Spin-CQZUzA8_.js";import{I as kt}from"./image-plus-Dr87nuq3.js";import{S as Ct}from"./save-CZasTbIT.js";import{C as $t}from"./copy-CGy_USYV.js";import{T as zt}from"./trash-2-fnHSVIZB.js";const St=["onMouseenter","onMouseleave","onMousedown"],xt={key:1,role:"none"};var Bt=ae({name:"NDrawerContent",inheritAttrs:!1,props:{blockScroll:Boolean,show:{type:Boolean,default:void 0},displayDirective:{type:String,required:!0},placement:{type:String,required:!0},contentClass:String,contentStyle:[Object,String],nativeScrollbar:{type:Boolean,required:!0},scrollbarProps:Object,trapFocus:{type:Boolean,default:!0},autoFocus:{type:Boolean,default:!0},showMask:{type:[Boolean,String],required:!0},maxWidth:Number,maxHeight:Number,minWidth:Number,minHeight:Number,resizable:Boolean,onClickoutside:Function,onAfterLeave:Function,onAfterEnter:Function,onEsc:Function},setup(e){const s=$(!!e.show),r=$(null),v=Be(me);let t=0,x="",b=null;const k=$(!1),w=$(!1),T=p(()=>e.placement==="top"||e.placement==="bottom"),{mergedClsPrefixRef:I,mergedRtlRef:E}=Ee(e),R=qe("Drawer",E,I),M=i,B=u=>{w.value=!0,t=T.value?u.clientY:u.clientX,x=document.body.style.cursor,document.body.style.cursor=T.value?"ns-resize":"ew-resize",document.body.addEventListener("mousemove",X),document.body.addEventListener("mouseleave",M),document.body.addEventListener("mouseup",i)},A=()=>{b!==null&&(window.clearTimeout(b),b=null),w.value?k.value=!0:b=window.setTimeout(()=>{k.value=!0},300)},L=()=>{b!==null&&(window.clearTimeout(b),b=null),k.value=!1},{doUpdateHeight:f,doUpdateWidth:P}=v,j=u=>{const{maxWidth:m}=e;if(m&&u>m)return m;const{minWidth:d}=e;return d&&u<d?d:u},J=u=>{const{maxHeight:m}=e;if(m&&u>m)return m;const{minHeight:d}=e;return d&&u<d?d:u};function X(u){if(w.value)if(T.value){let m=r.value?.offsetHeight||0;const d=t-u.clientY;m+=e.placement==="bottom"?d:-d,m=J(m),f(m),t=u.clientY}else{let m=r.value?.offsetWidth||0;const d=t-u.clientX;m+=e.placement==="right"?d:-d,m=j(m),P(m),t=u.clientX}}function i(){w.value&&(t=0,w.value=!1,document.body.style.cursor=x,document.body.removeEventListener("mousemove",X),document.body.removeEventListener("mouseup",i),document.body.removeEventListener("mouseleave",M))}Ke(()=>{e.show&&(s.value=!0)}),Re(()=>e.show,u=>{u||i()}),Ge(()=>{i()});const C=p(()=>{const{show:u}=e,m=[[ge,u]];return e.showMask||m.push([Qe,e.onClickoutside,void 0,{capture:!0}]),m});function z(){s.value=!1,e.onAfterLeave?.()}return Je(p(()=>e.blockScroll&&s.value)),se(Ze,r),se(et,null),se(tt,null),{bodyRef:r,rtlEnabled:R,mergedClsPrefix:v.mergedClsPrefixRef,isMounted:v.isMountedRef,mergedTheme:v.mergedThemeRef,displayed:s,transitionName:p(()=>({right:"slide-in-from-right-transition",left:"slide-in-from-left-transition",top:"slide-in-from-top-transition",bottom:"slide-in-from-bottom-transition"})[e.placement]),handleAfterLeave:z,bodyDirectives:C,handleMousedownResizeTrigger:B,handleMouseenterResizeTrigger:A,handleMouseleaveResizeTrigger:L,isDragging:w,isHoverOnResizeTrigger:k}},render(){const{$slots:e,mergedClsPrefix:s}=this;return this.displayDirective==="show"||this.displayed||this.show?ue((l(),h("div",xt,[(l(),W(Ve,{disabled:!this.showMask||!this.trapFocus,active:this.show,autoFocus:this.autoFocus,onEsc:this.onEsc},{default:()=>(l(),W(Se,{name:this.transitionName,appear:this.isMounted,onAfterEnter:this.onAfterEnter,onAfterLeave:this.handleAfterLeave},{default:()=>ue(Ye("div",ne(this.$attrs,{role:"dialog",ref:"bodyRef","aria-modal":"true",class:[`${s}-drawer`,this.rtlEnabled&&`${s}-drawer--rtl`,`${s}-drawer--${this.placement}-placement`,this.isDragging&&`${s}-drawer--unselectable`,this.nativeScrollbar&&`${s}-drawer--native-scrollbar`]}),[this.resizable?(l(),h("div",{key:2,class:O([`${s}-drawer__resize-trigger`,(this.isDragging||this.isHoverOnResizeTrigger)&&`${s}-drawer__resize-trigger--hover`]),onMouseenter:this.handleMouseenterResizeTrigger,onMouseleave:this.handleMouseleaveResizeTrigger,onMousedown:this.handleMousedownResizeTrigger},null,42,St)):null,this.nativeScrollbar?(l(),h("div",{key:3,class:O([`${s}-drawer-content-wrapper`,this.contentClass]),style:F(this.contentStyle),role:"none"},[U(()=>e.default?.())],6)):(l(),W(xe,ne({key:4},this.scrollbarProps,{contentStyle:this.contentStyle,contentClass:[`${s}-drawer-content-wrapper`,this.contentClass],theme:this.mergedTheme.peers.Scrollbar,themeOverrides:this.mergedTheme.peerOverrides.Scrollbar}),fe(e),1040,["contentStyle","contentClass","theme","themeOverrides"]))]),this.bodyDirectives)},1032,["name","appear","onAfterEnter","onAfterLeave"]))},1032,["disabled","active","autoFocus","onEsc"]))])),[[ge,this.displayDirective==="if"||this.displayed||this.show]]):null}});const{cubicBezierEaseIn:Et,cubicBezierEaseOut:Rt}=le;function Ft({duration:e="0.3s",leaveDuration:s="0.2s",name:r="slide-in-from-bottom"}={}){return[c(`&.${r}-transition-leave-active`,{transition:`transform ${s} ${Et}`}),c(`&.${r}-transition-enter-active`,{transition:`transform ${e} ${Rt}`}),c(`&.${r}-transition-enter-to`,{transform:"translateY(0)"}),c(`&.${r}-transition-enter-from`,{transform:"translateY(100%)"}),c(`&.${r}-transition-leave-from`,{transform:"translateY(0)"}),c(`&.${r}-transition-leave-to`,{transform:"translateY(100%)"})]}const{cubicBezierEaseIn:Tt,cubicBezierEaseOut:Mt}=le;function Pt({duration:e="0.3s",leaveDuration:s="0.2s",name:r="slide-in-from-left"}={}){return[c(`&.${r}-transition-leave-active`,{transition:`transform ${s} ${Tt}`}),c(`&.${r}-transition-enter-active`,{transition:`transform ${e} ${Mt}`}),c(`&.${r}-transition-enter-to`,{transform:"translateX(0)"}),c(`&.${r}-transition-enter-from`,{transform:"translateX(-100%)"}),c(`&.${r}-transition-leave-from`,{transform:"translateX(0)"}),c(`&.${r}-transition-leave-to`,{transform:"translateX(-100%)"})]}const{cubicBezierEaseIn:Dt,cubicBezierEaseOut:Ht}=le;function Ot({duration:e="0.3s",leaveDuration:s="0.2s",name:r="slide-in-from-right"}={}){return[c(`&.${r}-transition-leave-active`,{transition:`transform ${s} ${Dt}`}),c(`&.${r}-transition-enter-active`,{transition:`transform ${e} ${Ht}`}),c(`&.${r}-transition-enter-to`,{transform:"translateX(0)"}),c(`&.${r}-transition-enter-from`,{transform:"translateX(100%)"}),c(`&.${r}-transition-leave-from`,{transform:"translateX(0)"}),c(`&.${r}-transition-leave-to`,{transform:"translateX(100%)"})]}const{cubicBezierEaseIn:It,cubicBezierEaseOut:At}=le;function _t({duration:e="0.3s",leaveDuration:s="0.2s",name:r="slide-in-from-top"}={}){return[c(`&.${r}-transition-leave-active`,{transition:`transform ${s} ${It}`}),c(`&.${r}-transition-enter-active`,{transition:`transform ${e} ${At}`}),c(`&.${r}-transition-enter-to`,{transform:"translateY(0)"}),c(`&.${r}-transition-enter-from`,{transform:"translateY(-100%)"}),c(`&.${r}-transition-leave-from`,{transform:"translateY(0)"}),c(`&.${r}-transition-leave-to`,{transform:"translateY(-100%)"})]}var Ut=c([D("drawer",`
 word-break: break-word;
 line-height: var(--n-line-height);
 position: absolute;
 pointer-events: all;
 box-shadow: var(--n-box-shadow);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 background-color: var(--n-color);
 color: var(--n-text-color);
 box-sizing: border-box;
 `,[Ot(),Pt(),_t(),Ft(),_("unselectable",`
 user-select: none; 
 -webkit-user-select: none;
 `),_("native-scrollbar",[D("drawer-content-wrapper",`
 overflow: auto;
 height: 100%;
 `)]),Y("resize-trigger",`
 position: absolute;
 background-color: #0000;
 transition: background-color .3s var(--n-bezier);
 `,[_("hover",`
 background-color: var(--n-resize-trigger-color-hover);
 `)]),D("drawer-content-wrapper",`
 box-sizing: border-box;
 `),D("drawer-content",`
 height: 100%;
 display: flex;
 flex-direction: column;
 `,[_("native-scrollbar",[D("drawer-body-content-wrapper",`
 height: 100%;
 overflow: auto;
 `)]),D("drawer-body",`
 flex: 1 0 0;
 overflow: hidden;
 `),D("drawer-body-content-wrapper",`
 box-sizing: border-box;
 padding: var(--n-body-padding);
 `),D("drawer-header",`
 font-weight: var(--n-title-font-weight);
 line-height: 1;
 font-size: var(--n-title-font-size);
 color: var(--n-title-text-color);
 padding: var(--n-header-padding);
 transition: border .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-divider-color);
 border-bottom: var(--n-header-border-bottom);
 display: flex;
 justify-content: space-between;
 align-items: center;
 `,[Y("main",`
 flex: 1;
 `),Y("close",`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]),D("drawer-footer",`
 display: flex;
 justify-content: flex-end;
 border-top: var(--n-footer-border-top);
 transition: border .3s var(--n-bezier);
 padding: var(--n-footer-padding);
 `)]),_("right-placement",`
 top: 0;
 bottom: 0;
 right: 0;
 border-top-left-radius: var(--n-border-radius);
 border-bottom-left-radius: var(--n-border-radius);
 `,[Y("resize-trigger",`
 width: 3px;
 height: 100%;
 top: 0;
 left: 0;
 transform: translateX(-1.5px);
 cursor: ew-resize;
 `)]),_("left-placement",`
 top: 0;
 bottom: 0;
 left: 0;
 border-top-right-radius: var(--n-border-radius);
 border-bottom-right-radius: var(--n-border-radius);
 `,[Y("resize-trigger",`
 width: 3px;
 height: 100%;
 top: 0;
 right: 0;
 transform: translateX(1.5px);
 cursor: ew-resize;
 `)]),_("top-placement",`
 top: 0;
 left: 0;
 right: 0;
 border-bottom-left-radius: var(--n-border-radius);
 border-bottom-right-radius: var(--n-border-radius);
 `,[Y("resize-trigger",`
 width: 100%;
 height: 3px;
 bottom: 0;
 left: 0;
 transform: translateY(1.5px);
 cursor: ns-resize;
 `)]),_("bottom-placement",`
 left: 0;
 bottom: 0;
 right: 0;
 border-top-left-radius: var(--n-border-radius);
 border-top-right-radius: var(--n-border-radius);
 `,[Y("resize-trigger",`
 width: 100%;
 height: 3px;
 top: 0;
 left: 0;
 transform: translateY(-1.5px);
 cursor: ns-resize;
 `)])]),c("body",[c(">",[D("drawer-container",`
 position: fixed;
 `)])]),D("drawer-container",`
 position: relative;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 pointer-events: none;
 `,[c("> *",`
 pointer-events: all;
 `)]),D("drawer-mask",`
 background-color: rgba(0, 0, 0, .3);
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `,[_("invisible",`
 background-color: rgba(0, 0, 0, 0)
 `),ot({enterDuration:"0.2s",leaveDuration:"0.2s",enterCubicBezier:"var(--n-bezier-in)",leaveCubicBezier:"var(--n-bezier-out)"})])]);const Wt=["onClick"],Lt={...Fe.props,show:Boolean,width:[Number,String],height:[Number,String],placement:{type:String,default:"right"},maskClosable:{type:Boolean,default:!0},showMask:{type:[Boolean,String],default:!0},to:[String,Object],displayDirective:{type:String,default:"if"},nativeScrollbar:{type:Boolean,default:!0},zIndex:Number,onMaskClick:Function,scrollbarProps:Object,contentClass:String,contentStyle:[Object,String],trapFocus:{type:Boolean,default:!0},onEsc:Function,autoFocus:{type:Boolean,default:!0},closeOnEsc:{type:Boolean,default:!0},blockScroll:{type:Boolean,default:!0},maxWidth:Number,maxHeight:Number,minWidth:Number,minHeight:Number,resizable:Boolean,defaultWidth:{type:[Number,String],default:251},defaultHeight:{type:[Number,String],default:251},onUpdateWidth:[Function,Array],onUpdateHeight:[Function,Array],"onUpdate:width":[Function,Array],"onUpdate:height":[Function,Array],"onUpdate:show":[Function,Array],onUpdateShow:[Function,Array],onAfterEnter:Function,onAfterLeave:Function,drawerStyle:[String,Object],drawerClass:String,target:null,onShow:Function,onHide:Function};var Nt=ae({name:"Drawer",inheritAttrs:!1,props:Lt,setup(e){const{mergedClsPrefixRef:s,namespaceRef:r,inlineThemeDisabled:v}=Ee(e),t=at(),x=Fe("Drawer","-drawer",Ut,dt,e,s),b=$(e.defaultWidth),k=$(e.defaultHeight),w=Ce(be(e,"width"),b),T=Ce(be(e,"height"),k),I=p(()=>{const{placement:i}=e;return i==="top"||i==="bottom"?"":ze(w.value)}),E=p(()=>{const{placement:i}=e;return i==="left"||i==="right"?"":ze(T.value)}),R=i=>{const{onUpdateWidth:C,"onUpdate:width":z}=e;C&&V(C,i),z&&V(z,i),b.value=i},M=i=>{const{onUpdateHeight:C,"onUpdate:width":z}=e;C&&V(C,i),z&&V(z,i),k.value=i},B=p(()=>[{width:I.value,height:E.value},e.drawerStyle||""]);function A(i){const{onMaskClick:C,maskClosable:z}=e;z&&j(!1),C&&C(i)}function L(i){A(i)}const f=st();function P(i){e.onEsc?.(),e.show&&e.closeOnEsc&&it(i)&&(f.value||j(!1))}function j(i){const{onHide:C,onUpdateShow:z,"onUpdate:show":u}=e;z&&V(z,i),u&&V(u,i),C&&!i&&V(C,i)}se(me,{isMountedRef:t,mergedThemeRef:x,mergedClsPrefixRef:s,doUpdateShow:j,doUpdateHeight:M,doUpdateWidth:R});const J=p(()=>{const{common:{cubicBezierEaseInOut:i,cubicBezierEaseIn:C,cubicBezierEaseOut:z},self:{color:u,textColor:m,boxShadow:d,lineHeight:a,headerPadding:H,footerPadding:te,borderRadius:de,bodyPadding:ce,titleFontSize:Q,titleTextColor:Pe,titleFontWeight:De,headerBorderBottom:He,footerBorderTop:Oe,closeIconColor:Ie,closeIconColorHover:Ae,closeIconColorPressed:_e,closeColorHover:Ue,closeColorPressed:We,closeIconSize:Le,closeSize:Ne,closeBorderRadius:je,resizableTriggerColorHover:Xe}}=x.value;return{"--n-line-height":a,"--n-color":u,"--n-border-radius":de,"--n-text-color":m,"--n-box-shadow":d,"--n-bezier":i,"--n-bezier-out":z,"--n-bezier-in":C,"--n-header-padding":H,"--n-body-padding":ce,"--n-footer-padding":te,"--n-title-text-color":Pe,"--n-title-font-size":Q,"--n-title-font-weight":De,"--n-header-border-bottom":He,"--n-footer-border-top":Oe,"--n-close-icon-color":Ie,"--n-close-icon-color-hover":Ae,"--n-close-icon-color-pressed":_e,"--n-close-size":Ne,"--n-close-color-hover":Ue,"--n-close-color-pressed":We,"--n-close-icon-size":Le,"--n-close-border-radius":je,"--n-resize-trigger-color-hover":Xe}}),X=v?nt("drawer",void 0,J,e):void 0;return{mergedClsPrefix:s,namespace:r,mergedBodyStyle:B,handleOutsideClick:L,handleMaskClick:A,handleEsc:P,mergedTheme:x,cssVars:v?void 0:J,themeClass:X?.themeClass,onRender:X?.onRender,isMounted:t}},render(){const{mergedClsPrefix:e}=this;return l(),W(rt,{to:this.to,show:this.show},{default:()=>(this.onRender?.(),ue((l(),h("div",{class:O([`${e}-drawer-container`,this.namespace,this.themeClass]),style:F(this.cssVars),role:"none"},[this.showMask?(l(),W(Se,{key:0,name:"fade-in-transition",appear:this.isMounted},{default:()=>this.show?(l(),h("div",{key:1,"aria-hidden":!0,class:O([`${e}-drawer-mask`,this.showMask==="transparent"&&`${e}-drawer-mask--invisible`]),onClick:this.handleMaskClick},null,10,Wt)):null},1032,["appear"])):U(()=>null),(l(),W(Bt,ne(this.$attrs,{class:[this.drawerClass,this.$attrs.class],style:[this.mergedBodyStyle,this.$attrs.style],blockScroll:this.blockScroll,contentStyle:this.contentStyle,contentClass:this.contentClass,placement:this.placement,scrollbarProps:this.scrollbarProps,show:this.show,displayDirective:this.displayDirective,nativeScrollbar:this.nativeScrollbar,onAfterEnter:this.onAfterEnter,onAfterLeave:this.onAfterLeave,trapFocus:this.trapFocus,autoFocus:this.autoFocus,resizable:this.resizable,maxHeight:this.maxHeight,minHeight:this.minHeight,maxWidth:this.maxWidth,minWidth:this.minWidth,showMask:this.showMask,onEsc:this.handleEsc,onClickoutside:this.handleOutsideClick}),fe(this.$slots),1040,["class","style","blockScroll","contentStyle","contentClass","placement","scrollbarProps","show","displayDirective","nativeScrollbar","onAfterEnter","onAfterLeave","trapFocus","autoFocus","resizable","maxHeight","minHeight","maxWidth","minWidth","showMask","onEsc","onClickoutside"]))],6)),[[lt,{zIndex:this.zIndex,enabled:this.show}]]))},1032,["to","show"])}});const jt={title:String,headerClass:String,headerStyle:[Object,String],footerClass:String,footerStyle:[Object,String],bodyClass:String,bodyStyle:[Object,String],bodyContentClass:String,bodyContentStyle:[Object,String],nativeScrollbar:{type:Boolean,default:!0},scrollbarProps:Object,closable:Boolean};var Xt=ae({name:"DrawerContent",props:jt,slots:Object,setup(){const e=Be(me,null);e||ut("drawer-content","`n-drawer-content` must be placed inside `n-drawer`.");const{doUpdateShow:s}=e;function r(){s(!1)}return{handleCloseClick:r,mergedTheme:e.mergedThemeRef,mergedClsPrefix:e.mergedClsPrefixRef}},render(){const{title:e,mergedClsPrefix:s,nativeScrollbar:r,mergedTheme:v,bodyClass:t,bodyStyle:x,bodyContentClass:b,bodyContentStyle:k,headerClass:w,headerStyle:T,footerClass:I,footerStyle:E,scrollbarProps:R,closable:M,$slots:B}=this;return l(),h("div",{role:"none",class:O([`${s}-drawer-content`,r&&`${s}-drawer-content--native-scrollbar`])},[B.header||e||M?(l(),h("div",{key:0,class:O([`${s}-drawer-header`,w]),style:F(T),role:"none"},[o("div",{class:O(`${s}-drawer-header__main`),role:"heading","aria-level":"1"},[B.header!==void 0?(l(),h(pe,{key:0},[U(()=>B.header())],64)):(l(),h(pe,{key:1},[U(()=>e)],64))],2),U(()=>M&&(l(),W(ct,{onClick:this.handleCloseClick,clsPrefix:s,class:O(`${s}-drawer-header__close`),absolute:!0},null,8,["onClick","clsPrefix","class"])))],6)):U(()=>null),r?(l(),h("div",{key:2,class:O([`${s}-drawer-body`,t]),style:F(x),role:"none"},[o("div",{class:O([`${s}-drawer-body-content-wrapper`,b]),style:F(k),role:"none"},[U(()=>B.default?.())],6)],6)):(l(),W(xe,ne({key:3,themeOverrides:v.peerOverrides.Scrollbar,theme:v.peers.Scrollbar},R,{class:`${s}-drawer-body`,contentClass:[`${s}-drawer-body-content-wrapper`,b],contentStyle:k}),fe(B),1040,["themeOverrides","theme","class","contentClass","contentStyle"])),B.footer?(l(),h("div",{key:4,class:O([`${s}-drawer-footer`,I]),style:F(E),role:"none"},[U(()=>B.footer())],6)):U(()=>null)],2)}});/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=ht("EllipsisIcon",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]]),Vt=["data-hash"],qt=["src"],Kt=["src"],Gt={class:"ph-format"},Jt={class:"ph-title"},Qt={class:"ph-author"},Zt={key:3,class:"fav-mark",title:"已收藏"},eo={key:4,class:"miss-mark",title:"文件缺失"},to={class:"cover-actions"},oo={key:5,class:"cover-progress"},ro={key:6,class:"pct-badge"},ao={class:"book-meta"},so=["title"],no={class:"book-row"},io=["title"],lo={class:"fmt-chip"},co={class:"book-bar"},No=ae({__name:"BookCard",props:{item:{},width:{},highlight:{type:Boolean}},emits:["open","menu","favorite"],setup(e,{emit:s}){const r=e,v=s,t=$(!1),x=$(!1),b=$(!1),k=p(()=>Te(r.item.format)),w=p(()=>re.settings.showCovers&&r.item.hasCover),T=p(()=>k.value&&!r.item.hasCover&&re.settings.useDefaultCover&&!!re.settings.defaultCoverPath),I=p(()=>ie.thumb(r.item)),E=p(()=>he(r.item.progress)),R=p(()=>Me(r.item.hash||r.item.title)),M=p(()=>({background:`radial-gradient(120% 100% at 20% 0%, hsl(${R.value} 42% 30%), hsl(${(R.value+46)%360} 36% 16%) 70%)`}));function B(){t.value=!0,b.value=!0}async function A(L){L.stopPropagation();try{const f=!r.item.favorite;await Z.favorite(r.item.hash,f),v("favorite",r.item)}catch(f){ee(f)}}return(L,f)=>(l(),h("article",{class:we(["book-card",{"locate-flash":e.highlight}]),"data-hash":e.item.hash,style:F({width:e.width+"px"}),onClick:f[3]||(f[3]=P=>v("open",e.item)),onContextmenu:f[4]||(f[4]=ye(P=>v("menu",e.item,P),["prevent"]))},[o("div",{class:"cover",style:F({height:Math.round(e.width*1.5)+"px"})},[w.value&&!t.value?(l(),h("img",{key:0,class:we(["cover-img",{loaded:b.value}]),src:I.value,loading:"lazy",decoding:"async",alt:"",onLoad:f[0]||(f[0]=P=>b.value=!0),onError:B},null,42,qt)):T.value&&!x.value?(l(),h("img",{key:1,class:"cover-img cover-default",src:n(ie).defaultCover(),loading:"lazy",decoding:"async",alt:"",onError:f[1]||(f[1]=P=>x.value=!0)},null,40,Kt)):(l(),h("div",{key:2,class:"cov-ph",style:F(M.value)},[o("span",Gt,y(n(oe)(e.item.format)),1),o("strong",Jt,y(e.item.title||"未命名"),1),o("small",Qt,y(e.item.author||""),1),f[5]||(f[5]=o("i",{class:"ph-spine"},null,-1))],4)),e.item.favorite?(l(),h("div",Zt,[g(n(ve),{size:13,fill:"currentColor"})])):G("",!0),e.item.missing?(l(),h("div",eo,[g(n(yt),{size:12}),f[6]||(f[6]=N(" 文件缺失",-1))])):G("",!0),o("div",to,[o("button",{class:"cover-btn",title:"收藏",onClick:A},[g(n(ve),{size:14,fill:e.item.favorite?"currentColor":"none"},null,8,["fill"])]),o("button",{class:"cover-btn",title:"更多",onClick:f[2]||(f[2]=ye(P=>v("menu",e.item,P),["stop"]))},[g(n(Yt),{size:15})])]),E.value>0?(l(),h("div",oo,[o("i",{style:F({width:E.value+"%"})},null,4)])):G("",!0),E.value>0?(l(),h("div",ro,y(E.value)+"%",1)):G("",!0)],4),o("div",ao,[o("div",{class:"book-title",title:e.item.title},y(e.item.title||"未命名"),9,so),o("div",no,[o("span",{class:"book-author",title:e.item.author},y(e.item.author||"未知作者"),9,io),o("span",lo,y(n(oe)(e.item.format)),1)]),o("div",co,[o("i",{style:F({width:E.value+"%"})},null,4)])])],46,Vt))}}),uo={key:0,class:"detail-loading"},ho={key:1,class:"detail"},vo={class:"detail-cover-wrap"},fo={class:"detail-cover"},mo=["src"],go={class:"ph-format"},bo={class:"ph-title"},po={class:"ph-author"},yo={class:"detail-cover-side"},wo={class:"detail-badges"},ko={class:"fmt-chip"},Co={key:0,class:"warn-chip"},$o={key:1,class:"ok-chip"},zo={class:"detail-progress-row"},So={class:"book-bar big"},xo={class:"field"},Bo={class:"field"},Eo={class:"detail-grid"},Ro={class:"wide"},Fo=["title"],To={class:"detail-path-actions"},Mo={class:"detail-actions"},jo=ae({__name:"BookDetail",props:{show:{type:Boolean},item:{}},emits:["update:show","changed","deleted"],setup(e,{emit:s}){const r=e,v=s,t=$(null),x=$(!1),b=$(!1),k=$(""),w=$(""),T=$(null),I=$(0),E=p(()=>t.value?Te(t.value.format):!1),R=$(!1),M=p(()=>!!t.value&&t.value.hasCover&&!R.value),B=p(()=>!!t.value&&!t.value.hasCover&&E.value&&re.settings.useDefaultCover&&!!re.settings.defaultCoverPath),A=p(()=>Me(t.value?.hash||"")),L=p(()=>({background:`radial-gradient(120% 100% at 20% 0%, hsl(${A.value} 42% 30%), hsl(${(A.value+46)%360} 36% 16%) 70%)`})),f=p(()=>t.value?`${ie.thumb(t.value)}&d=${I.value}`:"");async function P(){if(r.item){x.value=!0,t.value=null;try{t.value=await Z.detail(r.item.hash),R.value=!1,k.value=t.value.title,w.value=t.value.author}catch(d){ee(d),v("update:show",!1)}finally{x.value=!1}}}Re(()=>[r.show,r.item?.hash],()=>{r.show&&P()});async function j(){if(!t.value)return;const d=k.value.trim();if(!d){K("书名不能为空","warning");return}b.value=!0;try{await Z.updateBook(t.value.hash,{title:d,author:w.value.trim()}),t.value.title=d,t.value.author=w.value.trim(),K("已保存"),v("changed")}catch(a){ee(a)}finally{b.value=!1}}async function J(){if(t.value)try{const d=!t.value.favorite;await Z.favorite(t.value.hash,d),t.value.favorite=d,K(d?"已加入收藏":"已取消收藏"),v("changed")}catch(d){ee(d)}}function X(){T.value?.click()}async function i(d){const a=d.target,H=a.files?.[0];if(a.value="",!(!H||!t.value))try{const te=await new Promise((de,ce)=>{const Q=new FileReader;Q.onload=()=>de(String(Q.result||"")),Q.onerror=()=>ce(new Error("读取图片失败")),Q.readAsDataURL(H)});await Z.updateBook(t.value.hash,{coverDataUrl:te}),t.value.hasCover=!0,R.value=!1,I.value++,K("封面已更换"),v("changed")}catch(te){ee(te)}}async function C(){if(!(!t.value||!await pt({title:"从书架移除",content:`确定移除《${t.value.title}》吗？${t.value.sourcePath?"原文件不会被删除。":"这本书是导入副本，将从程序数据目录删除。"}阅读进度与笔记也会一并移除。`,positiveText:"移除"})||!t.value))try{await Z.deleteBook(t.value.hash),v("deleted",t.value.hash),v("update:show",!1),K("已从书架移除")}catch(a){ee(a)}}function z(){t.value&&(v("update:show",!1),ke.openBook(t.value.hash))}function u(){t.value&&ke.reveal(t.value.filePath)}async function m(){if(t.value)try{await navigator.clipboard.writeText(t.value.filePath),K("路径已复制")}catch{K("复制失败","error")}}return(d,a)=>(l(),W(n(Nt),{show:e.show,width:440,placement:"right","onUpdate:show":a[3]||(a[3]=H=>v("update:show",H))},{default:S(()=>[g(n(Xt),{title:"书籍详情",closable:""},{default:S(()=>[x.value?(l(),h("div",uo,[g(n(wt),{size:"medium"})])):t.value?(l(),h("div",ho,[o("div",vo,[o("div",fo,[M.value||B.value?(l(),h("img",{key:0,src:M.value?f.value:n(ie).defaultCover(),alt:"",onError:a[0]||(a[0]=H=>R.value=!0)},null,40,mo)):(l(),h("div",{key:1,class:"cov-ph",style:F(L.value)},[o("span",go,y(n(oe)(t.value.format)),1),o("strong",bo,y(t.value.title),1),o("small",po,y(t.value.author),1),a[4]||(a[4]=o("i",{class:"ph-spine"},null,-1))],4))]),o("div",yo,[g(n(q),{size:"small",onClick:X},{icon:S(()=>[g(n(kt))]),default:S(()=>[a[5]||(a[5]=N("更换封面",-1))]),_:1}),g(n(q),{size:"small",type:t.value.favorite?"primary":"default",onClick:J},{icon:S(()=>[g(n(ve),{size:14})]),default:S(()=>[N(y(t.value.favorite?"已收藏":"收藏"),1)]),_:1},8,["type"]),o("input",{ref_key:"coverInput",ref:T,type:"file",accept:"image/png,image/jpeg,image/webp",hidden:"",onChange:i},null,544),o("div",wo,[o("span",ko,y(n(oe)(t.value.format)),1),t.value.missing?(l(),h("span",Co,"文件缺失")):G("",!0),t.value.finished?(l(),h("span",$o,"已读")):G("",!0)])])]),o("div",zo,[a[6]||(a[6]=o("span",null,"阅读进度",-1)),o("strong",null,y(n(he)(t.value.progress))+"%",1)]),o("div",So,[o("i",{style:F({width:n(he)(t.value.progress)+"%"})},null,4)]),o("div",xo,[a[7]||(a[7]=o("label",null,"书名",-1)),g(n($e),{value:k.value,"onUpdate:value":a[1]||(a[1]=H=>k.value=H),placeholder:"书名"},null,8,["value"])]),o("div",Bo,[a[8]||(a[8]=o("label",null,"作者",-1)),g(n($e),{value:w.value,"onUpdate:value":a[2]||(a[2]=H=>w.value=H),placeholder:"作者"},null,8,["value"])]),g(n(q),{block:"",loading:b.value,onClick:j},{icon:S(()=>[g(n(Ct),{size:15})]),default:S(()=>[a[9]||(a[9]=N("保存修改",-1))]),_:1},8,["loading"]),o("div",Eo,[o("div",null,[a[10]||(a[10]=o("span",null,"格式",-1)),o("b",null,y(n(oe)(t.value.format)),1)]),o("div",null,[a[11]||(a[11]=o("span",null,"大小",-1)),o("b",null,y(n(vt)(t.value.fileSize)),1)]),o("div",null,[a[12]||(a[12]=o("span",null,"笔记",-1)),o("b",null,y(t.value.notes)+" 条",1)]),o("div",null,[a[13]||(a[13]=o("span",null,"阅读时长",-1)),o("b",null,y(Math.round(t.value.readingSeconds/60))+" 分钟",1)]),o("div",null,[a[14]||(a[14]=o("span",null,"导入时间",-1)),o("b",null,y(n(ft)(t.value.addedAt)),1)]),o("div",null,[a[15]||(a[15]=o("span",null,"最近阅读",-1)),o("b",null,y(n(mt)(t.value.lastReadAt)),1)]),o("div",Ro,[a[16]||(a[16]=o("span",null,"文件位置",-1)),o("b",{class:"path",title:t.value.filePath},y(t.value.filePath),9,Fo)])]),o("div",To,[g(n(q),{size:"small",onClick:u},{icon:S(()=>[g(n(gt),{size:14})]),default:S(()=>[a[17]||(a[17]=N("在文件夹中显示",-1))]),_:1}),g(n(q),{size:"small",onClick:m},{icon:S(()=>[g(n($t),{size:14})]),default:S(()=>[a[18]||(a[18]=N("复制路径",-1))]),_:1})]),o("div",Mo,[g(n(q),{type:"primary",size:"large",block:"",disabled:t.value.missing,onClick:z},{icon:S(()=>[g(n(bt),{size:17})]),default:S(()=>[a[19]||(a[19]=N("开始阅读 ",-1))]),_:1},8,["disabled"]),g(n(q),{quaternary:"",type:"error",size:"small",onClick:C},{icon:S(()=>[g(n(zt),{size:14})]),default:S(()=>[a[20]||(a[20]=N("从书架移除 ",-1))]),_:1})])])):G("",!0)]),_:1})]),_:1},8,["show"]))}});export{No as _,jo as a};
