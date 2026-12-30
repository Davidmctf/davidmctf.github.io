import{n as gt,r as qt$1,t as $t$1}from"./chunk-BOiDQz3x.js";import{A as Js,An as aw,Ar as vl,Cn as Yi,Cr as tg,Dr as ub,Dt as $b,Er as u0,Fr as zh,Gn as gl,Kt as Fi,M as Lg,Mn as bl,Mr as yb,Mt as C,Nt as Ca,On as ab,Pt as Cb,Qn as lb,Sn as Yh,Sr as td,St as zh$1,Tn as _,V as Tc,Vt as E,Yn as ib,Zn as l0,_n as Us,_t as uh,an as Nh,cn as Qt$1,dn as Sh,en as Kb,gr as qh,gt as tm,h as At,ir as n0,kn as ag,kr as vb,ln as RI,lt as jl,nn as Lh,nr as mg,ot as fh,q as Wt$1,qn as hd,qt as Gf,sn as Qh,sr as nd,st as ha,tn as Kh,tr as mD,un as Rh,vn as V,vr as r0,vt as um,wn as Z,xr as s0,yn as Vb,yt as vm,zn as db}from"./main-RQZ34IW7.js";var Pt=`
    .p-toast {
        width: dt('toast.width');
        white-space: pre-line;
        word-break: break-word;
    }

    .p-toast-message {
        --px-offset-y: calc(var(--px-swipe-amount-y) + (var(--px-toast-offset) + var(--px-toast-index) * var(--px-gap)) * var(--px-raise-factor));
        --px-offset-x: var(--px-swipe-amount-x);
        width: 100%;
        outline: none;
        position: absolute;
        touch-action: none;
        opacity: 0;
        transform: translateX(var(--px-offset-x)) translateY(calc(100% * var(--px-raise-factor) * -1));
        z-index: var(--px-toast-z-index);
        transition: transform dt('toast.transition.duration'), opacity dt('toast.transition.duration'), height dt('toast.transition.duration');
    }

    .p-toast-message:focus-visible {
        box-shadow: dt('toast.focus.ring.shadow');
        outline: dt('toast.focus.ring.width') dt('toast.focus.ring.style') dt('focus.ring.color');
        outline-offset: dt('toast.focus.ring.offset');
    }

    .p-toast-message[data-mounted] {
        opacity: 1;
        transform: translateY(0);
    }

    .p-toast-message:not([data-expanded]):not([data-front]) {
        overflow: hidden;
        height: var(--px-front-toast-height);
        transform: translateX(var(--px-offset-x)) translateY(calc(var(--px-raise-factor) * var(--px-toast-index) * var(--px-gap))) scale(calc(var(--px-toast-index) * -0.05 + 1));
    }

    .p-toast-message[data-mounted][data-expanded] {
        height: var(--px-initial-height);
        transform: translateX(var(--px-offset-x)) translateY(var(--px-offset-y));
    }

    .p-toast-message[data-expanded]::after {
        content: "";
        position: absolute;
        left: 0;
        height: calc(var(--px-gap) + 1px);
        width: 100%;
        bottom: 100%;
    }

    .p-toast-message:not([data-visible]) {
        opacity: 0;
        pointer-events: none;
        user-select: none;
    }

    .p-toast-message[data-removed][data-front]:not([data-swipe-out]) {
        opacity: 0;
        transform: translateX(var(--px-offset-x)) translateY(calc(var(--px-raise-factor) * -100%));
    }

    .p-toast-message[data-removed]:not([data-front]):not([data-swipe-out])[data-expanded] {
        opacity: 0;
        transform: translateX(var(--px-offset-x)) translateY(calc((var(--px-offset-y)) + (var(--px-raise-factor) * -100%)));
    }

    .p-toast-message[data-removed]:not([data-front]):not([data-swipe-out]):not([data-expanded]) {
        opacity: 0;
        transform: translateX(var(--px-offset-x)) translateY(calc(var(--px-raise-factor) * 40% * -1));
        transition:
            transform 500ms,
            opacity 200ms;
    }

    .p-toast-message[data-swiping] {
        transition: none;
        transform: translateX(var(--px-offset-x)) translateY(var(--px-offset-y)) !important;
    }

    .p-toast-message[data-swiped] {
        -webkit-user-select: none;
        user-select: none;
    }

    .p-toast-message[data-swipe-out][data-swipe-direction="up"] {
        opacity: 0;
        transform: translateX(var(--px-offset-x)) translateY(calc(var(--px-offset-y) - 100%)) !important;
    }

    .p-toast-message[data-swipe-out][data-swipe-direction="down"] {
        opacity: 0;
        transform: translateX(var(--px-offset-x)) translateY(calc(var(--px-offset-y) + 100%)) !important;
    }

    .p-toast-message[data-swipe-out][data-swipe-direction="left"] {
        opacity: 0;
        transform: translateX(calc(var(--px-offset-x) - 100%)) translateY(var(--px-offset-y)) !important;
    }

    .p-toast-message[data-swipe-out][data-swipe-direction="right"] {
        opacity: 0;
        transform: translateX(calc(var(--px-offset-x) + 100%)) translateY(var(--px-offset-y)) !important;
        transition:
            transform 500ms,
            opacity 200ms;
    }

    .p-toast-message-icon,
    .p-toast-message-icon svg,
    .p-toast-message-icon i {
        flex-shrink: 0;
        font-size: dt('toast.icon.size');
        width: dt('toast.icon.size');
        height: dt('toast.icon.size');
        margin: dt('toast.icon.margin');
    }

    .p-toast-message-content {
        display: flex;
        align-items: flex-start;
        padding: dt('toast.content.padding');
        gap: dt('toast.content.gap');
        min-height: 0;
        overflow: hidden;
        transition: padding 250ms ease-in;
    }

    .p-toast-message-text {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        gap: dt('toast.text.gap');
    }

    .p-toast-summary {
        font-weight: dt('toast.summary.font.weight');
        font-size: dt('toast.summary.font.size');
    }

    .p-toast-detail {
        font-weight: dt('toast.detail.font.weight');
        font-size: dt('toast.detail.font.size');
    }

    .p-toast-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: absolute;
        cursor: pointer;
        background: transparent;
        transition:
            background dt('toast.transition.duration'),
            color dt('toast.transition.duration'),
            outline-color dt('toast.transition.duration'),
            box-shadow dt('toast.transition.duration');
        outline-color: transparent;
        color: inherit;
        width: dt('toast.close.button.width');
        height: dt('toast.close.button.height');
        border-radius: dt('toast.close.button.border.radius');
        margin: 0;
        top: 0.25rem;
        right: 0.25rem;
        padding: 0;
        border: none;
        user-select: none;
    }

    .p-toast-close-button:dir(rtl) {
        left: 0.25rem;
        right: auto;
    }

    .p-toast-message-normal,
    .p-toast-message-info,
    .p-toast-message-success,
    .p-toast-message-warn,
    .p-toast-message-error,
    .p-toast-message-secondary,
    .p-toast-message-contrast {
        border-width: dt('toast.border.width');
        border-style: solid;
        backdrop-filter: blur(dt('toast.blur'));
        border-radius: dt('toast.border.radius');
    }

    .p-toast-close-icon,
    .p-toast-close-icon svg,
    .p-toast-close-icon i {
        font-size: dt('toast.close.icon.size');
        width: dt('toast.close.icon.size');
        height: dt('toast.close.icon.size');
    }

    .p-toast-close-button:focus-visible {
        outline-width: dt('focus.ring.width');
        outline-style: dt('focus.ring.style');
        outline-offset: dt('focus.ring.offset');
    }

    .p-toast-message-normal {
        background: dt('toast.normal.background');
        border-color: dt('toast.normal.border.color');
        color: dt('toast.normal.color');
        box-shadow: dt('toast.normal.shadow');
    }

    .p-toast-message-normal .p-toast-detail {
        color: dt('toast.normal.detail.color');
    }

    .p-toast-message-normal .p-toast-close-button:focus-visible {
        outline-color: dt('toast.normal.close.button.focus.ring.color');
        box-shadow: dt('toast.normal.close.button.focus.ring.shadow');
    }

    .p-toast-message-normal .p-toast-close-button:hover {
        background: dt('toast.normal.close.button.hover.background');
    }

    .p-toast-message-info {
        background: dt('toast.info.background');
        border-color: dt('toast.info.border.color');
        color: dt('toast.info.color');
        box-shadow: dt('toast.info.shadow');
    }

    .p-toast-message-info .p-toast-detail {
        color: dt('toast.info.detail.color');
    }

    .p-toast-message-info .p-toast-close-button:focus-visible {
        outline-color: dt('toast.info.close.button.focus.ring.color');
        box-shadow: dt('toast.info.close.button.focus.ring.shadow');
    }

    .p-toast-message-info .p-toast-close-button:hover {
        background: dt('toast.info.close.button.hover.background');
    }

    .p-toast-message-success {
        background: dt('toast.success.background');
        border-color: dt('toast.success.border.color');
        color: dt('toast.success.color');
        box-shadow: dt('toast.success.shadow');
    }

    .p-toast-message-success .p-toast-detail {
        color: dt('toast.success.detail.color');
    }

    .p-toast-message-success .p-toast-close-button:focus-visible {
        outline-color: dt('toast.success.close.button.focus.ring.color');
        box-shadow: dt('toast.success.close.button.focus.ring.shadow');
    }

    .p-toast-message-success .p-toast-close-button:hover {
        background: dt('toast.success.close.button.hover.background');
    }

    .p-toast-message-warn {
        background: dt('toast.warn.background');
        border-color: dt('toast.warn.border.color');
        color: dt('toast.warn.color');
        box-shadow: dt('toast.warn.shadow');
    }

    .p-toast-message-warn .p-toast-detail {
        color: dt('toast.warn.detail.color');
    }

    .p-toast-message-warn .p-toast-close-button:focus-visible {
        outline-color: dt('toast.warn.close.button.focus.ring.color');
        box-shadow: dt('toast.warn.close.button.focus.ring.shadow');
    }

    .p-toast-message-warn .p-toast-close-button:hover {
        background: dt('toast.warn.close.button.hover.background');
    }

    .p-toast-message-error {
        background: dt('toast.error.background');
        border-color: dt('toast.error.border.color');
        color: dt('toast.error.color');
        box-shadow: dt('toast.error.shadow');
    }

    .p-toast-message-error .p-toast-detail {
        color: dt('toast.error.detail.color');
    }

    .p-toast-message-error .p-toast-close-button:focus-visible {
        outline-color: dt('toast.error.close.button.focus.ring.color');
        box-shadow: dt('toast.error.close.button.focus.ring.shadow');
    }

    .p-toast-message-error .p-toast-close-button:hover {
        background: dt('toast.error.close.button.hover.background');
    }

    .p-toast-message-secondary {
        background: dt('toast.secondary.background');
        border-color: dt('toast.secondary.border.color');
        color: dt('toast.secondary.color');
        box-shadow: dt('toast.secondary.shadow');
    }

    .p-toast-message-secondary .p-toast-detail {
        color: dt('toast.secondary.detail.color');
    }

    .p-toast-message-secondary .p-toast-close-button:focus-visible {
        outline-color: dt('toast.secondary.close.button.focus.ring.color');
        box-shadow: dt('toast.secondary.close.button.focus.ring.shadow');
    }

    .p-toast-message-secondary .p-toast-close-button:hover {
        background: dt('toast.secondary.close.button.hover.background');
    }

    .p-toast-message-contrast {
        background: dt('toast.contrast.background');
        border-color: dt('toast.contrast.border.color');
        color: dt('toast.contrast.color');
        box-shadow: dt('toast.contrast.shadow');
    }
    
    .p-toast-message-contrast .p-toast-detail {
        color: dt('toast.contrast.detail.color');
    }

    .p-toast-message-contrast .p-toast-close-button:focus-visible {
        outline-color: dt('toast.contrast.close.button.focus.ring.color');
        box-shadow: dt('toast.contrast.close.button.focus.ring.shadow');
    }

    .p-toast-message-contrast .p-toast-close-button:hover {
        background: dt('toast.contrast.close.button.hover.background');
    }

    .p-toast {
        position: fixed;
        width: 18.75rem;
        z-index: 2000;
    }

    .p-toast-center {
        left: 50%;
        transform: translateX(-50%) translateY(-50%);
        top: 50%;
    }

    .p-toast-bottom-right {
        right: 2rem;
        bottom: 2rem;
    }

    .p-toast-bottom-center {
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
    }

    .p-toast-bottom-left {
        left: 2rem;
        bottom: 2rem;
    }

    .p-toast-top-right {
        right: 2rem;
        top: 2rem;
    }

    .p-toast-top-center {
        left: 50%;
        transform: translateX(-50%);
        top: 2rem;
    }

    .p-toast-top-left {
        left: 2rem;
        top: 2rem;
    }

    .p-toast-bottom-right .p-toast-message{
        --px-raise-factor: -1;
        bottom: 0;
        right: 0;
    }

    .p-toast-bottom-center .p-toast-message{
        --px-raise-factor: -1;
        bottom: 0;
    }

    .p-toast[data-position="bottom-left"] .p-toast-message{
        --px-raise-factor: -1;
        bottom: 0;
        left: 0;
    }

    .p-toast[data-position="top-right"] .p-toast-message{
        --px-raise-factor: 1;
        top: 0;
        right: 0;
    }

    .p-toast[data-position="top-center"] .p-toast-message{
        --px-raise-factor: 1;
        top: 0;
    }

    .p-toast[data-position="top-left"] .p-toast-message{
        --px-raise-factor: 1;
        top: 0;
        left: 0;
    }

    .p-toast[data-position="center"] .p-toast-message{
        --px-raise-factor: 1;
        top: 0;
    }
`;var $t={name:`check`,meta:{tags:[`check`,`done`,`complete`,`ok`,`approve`]},svg:{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,viewBox:`0 0 20 20`,fill:`none`},nodes:[[`path`,{d:`M17.4697 3.96973C17.7626 3.67684 18.2373 3.67684 18.5302 3.96973C18.8231 4.26262 18.8231 4.73738 18.5302 5.03028L7.53022 16.0303C7.23732 16.3232 6.76256 16.3232 6.46967 16.0303L1.46967 11.0303C1.17678 10.7374 1.17678 10.2626 1.46967 9.96973C1.76256 9.67684 2.23732 9.67684 2.53022 9.96973L6.99994 14.4395L17.4697 3.96973Z`,fill:`currentColor`,key:`9v7b3r`}]]};var Lt=(()=>{class d extends vm{constructor(){super(),this._icon=$t}static ɵfac=function(o){return new(o||d)};static ɵcmp=(function(){let e=(i,s)=>s[1].key||i;function o(i,s){if(i&1&&(hd(),vl(0,`path`)),i&2){let t=vb().$implicit;qh(`d`,t[1].d)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`fill-rule`,t[1].fillRule)(`clip-rule`,t[1].clipRule)(`stroke`,t[1].stroke)(`stroke-width`,t[1].strokeWidth)(`stroke-opacity`,t[1].strokeOpacity)(`opacity`,t[1].opacity)}}function a(i,s){if(i&1&&(hd(),vl(0,`circle`)),i&2){let t=vb().$implicit;qh(`cx`,t[1].cx)(`cy`,t[1].cy)(`r`,t[1].r)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function g(i,s){if(i&1&&(hd(),vl(0,`rect`)),i&2){let t=vb().$implicit;qh(`x`,t[1].x)(`y`,t[1].y)(`width`,t[1].width)(`height`,t[1].height)(`rx`,t[1].rx)(`ry`,t[1].ry)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function h(i,s){if(i&1&&(hd(),vl(0,`line`)),i&2){let t=vb().$implicit;qh(`x1`,t[1].x1)(`y1`,t[1].y1)(`x2`,t[1].x2)(`y2`,t[1].y2)(`stroke`,t[1].stroke)(`stroke-opacity`,t[1].strokeOpacity)(`opacity`,t[1].opacity)}}function u(i,s){if(i&1&&(hd(),vl(0,`polyline`)),i&2){let t=vb().$implicit;qh(`points`,t[1].points)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function x(i,s){if(i&1&&(hd(),vl(0,`polygon`)),i&2){let t=vb().$implicit;qh(`points`,t[1].points)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function p(i,s){if(i&1&&(hd(),vl(0,`ellipse`)),i&2){let t=vb().$implicit;qh(`cx`,t[1].cx)(`cy`,t[1].cy)(`rx`,t[1].rx)(`ry`,t[1].ry)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function v(i,s){if(i&1&&ib(0,o,1,9,`path`)(1,a,1,6,`circle`)(2,g,1,9,`rect`)(3,h,1,7,`line`)(4,u,1,4,`polyline`)(5,x,1,4,`polygon`)(6,p,1,7,`ellipse`),i&2){let t,F=s.$implicit;ab((t=F[0])===`path`?0:t===`circle`?1:t===`rect`?2:t===`line`?3:t===`polyline`?4:t===`polygon`?5:t===`ellipse`?6:-1)}}return Sh({type:d,selectors:[[`svg`,`data-p-icon`,`check`]],features:[Rh],decls:2,vars:0,template:function(s,t){s&1&&ub(0,v,7,1,null,null,e),s&2&&db(t.iconNodes())},encapsulation:2,changeDetection:1})})()}return d})();var Gt={name:`exclamation-triangle`,meta:{tags:[`exclamation-triangle`,`warning`,`alert`,`danger`,`caution`]},svg:{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,viewBox:`0 0 20 20`,fill:`none`},nodes:[[`path`,{d:`M10 2.25C10.2691 2.25005 10.5179 2.39429 10.6514 2.62793L18.6514 16.6279C18.7839 16.8599 18.7825 17.1448 18.6485 17.376C18.5143 17.6072 18.2673 17.75 18 17.75H2C1.73266 17.75 1.48576 17.6072 1.35156 17.376C1.21753 17.1448 1.21609 16.86 1.34863 16.6279L9.34864 2.62793C9.48218 2.39428 9.73089 2.25 10 2.25ZM3.29297 16.25H16.7071L10 4.51172L3.29297 16.25ZM10 13.25C10.4142 13.2501 10.75 13.5858 10.75 14V14.5C10.75 14.9142 10.4142 15.2499 10 15.25C9.5858 15.25 9.25001 14.9142 9.25001 14.5V14C9.25001 13.5858 9.5858 13.25 10 13.25ZM10 7.25C10.4142 7.25007 10.75 7.58583 10.75 8V11.5C10.75 11.9142 10.4142 12.2499 10 12.25C9.5858 12.25 9.25001 11.9142 9.25001 11.5V8C9.25001 7.58579 9.5858 7.25 10 7.25Z`,fill:`currentColor`,key:`dk1648`}]]};var qt=(()=>{class d extends vm{constructor(){super(),this._icon=Gt}static ɵfac=function(o){return new(o||d)};static ɵcmp=(function(){let e=(i,s)=>s[1].key||i;function o(i,s){if(i&1&&(hd(),vl(0,`path`)),i&2){let t=vb().$implicit;qh(`d`,t[1].d)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`fill-rule`,t[1].fillRule)(`clip-rule`,t[1].clipRule)(`stroke`,t[1].stroke)(`stroke-width`,t[1].strokeWidth)(`stroke-opacity`,t[1].strokeOpacity)(`opacity`,t[1].opacity)}}function a(i,s){if(i&1&&(hd(),vl(0,`circle`)),i&2){let t=vb().$implicit;qh(`cx`,t[1].cx)(`cy`,t[1].cy)(`r`,t[1].r)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function g(i,s){if(i&1&&(hd(),vl(0,`rect`)),i&2){let t=vb().$implicit;qh(`x`,t[1].x)(`y`,t[1].y)(`width`,t[1].width)(`height`,t[1].height)(`rx`,t[1].rx)(`ry`,t[1].ry)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function h(i,s){if(i&1&&(hd(),vl(0,`line`)),i&2){let t=vb().$implicit;qh(`x1`,t[1].x1)(`y1`,t[1].y1)(`x2`,t[1].x2)(`y2`,t[1].y2)(`stroke`,t[1].stroke)(`stroke-opacity`,t[1].strokeOpacity)(`opacity`,t[1].opacity)}}function u(i,s){if(i&1&&(hd(),vl(0,`polyline`)),i&2){let t=vb().$implicit;qh(`points`,t[1].points)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function x(i,s){if(i&1&&(hd(),vl(0,`polygon`)),i&2){let t=vb().$implicit;qh(`points`,t[1].points)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function p(i,s){if(i&1&&(hd(),vl(0,`ellipse`)),i&2){let t=vb().$implicit;qh(`cx`,t[1].cx)(`cy`,t[1].cy)(`rx`,t[1].rx)(`ry`,t[1].ry)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function v(i,s){if(i&1&&ib(0,o,1,9,`path`)(1,a,1,6,`circle`)(2,g,1,9,`rect`)(3,h,1,7,`line`)(4,u,1,4,`polyline`)(5,x,1,4,`polygon`)(6,p,1,7,`ellipse`),i&2){let t,F=s.$implicit;ab((t=F[0])===`path`?0:t===`circle`?1:t===`rect`?2:t===`line`?3:t===`polyline`?4:t===`polygon`?5:t===`ellipse`?6:-1)}}return Sh({type:d,selectors:[[`svg`,`data-p-icon`,`exclamation-triangle`]],features:[Rh],decls:2,vars:0,template:function(s,t){s&1&&ub(0,v,7,1,null,null,e),s&2&&db(t.iconNodes())},encapsulation:2,changeDetection:1})})()}return d})();var Rt={name:`info-circle`,meta:{tags:[`info-circle`,`information`,`help`,`details`]},svg:{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,viewBox:`0 0 20 20`,fill:`none`},nodes:[[`path`,{d:`M10 1C14.9706 1 19 5.02944 19 10C19 14.9706 14.9706 19 10 19C5.02944 19 1 14.9706 1 10C1 5.02944 5.02944 1 10 1ZM10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5ZM10 8.25C10.4142 8.25 10.75 8.58579 10.75 9V14C10.75 14.4142 10.4142 14.75 10 14.75C9.58579 14.75 9.25 14.4142 9.25 14V9C9.25 8.58579 9.58579 8.25 10 8.25ZM10 5.25C10.4142 5.25 10.75 5.58579 10.75 6V6.5C10.75 6.91421 10.4142 7.25 10 7.25C9.58579 7.25 9.25 6.91421 9.25 6.5V6C9.25 5.58579 9.58579 5.25 10 5.25Z`,fill:`currentColor`,key:`l9ro38`}]]};var Zt=(()=>{class d extends vm{constructor(){super(),this._icon=Rt}static ɵfac=function(o){return new(o||d)};static ɵcmp=(function(){let e=(i,s)=>s[1].key||i;function o(i,s){if(i&1&&(hd(),vl(0,`path`)),i&2){let t=vb().$implicit;qh(`d`,t[1].d)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`fill-rule`,t[1].fillRule)(`clip-rule`,t[1].clipRule)(`stroke`,t[1].stroke)(`stroke-width`,t[1].strokeWidth)(`stroke-opacity`,t[1].strokeOpacity)(`opacity`,t[1].opacity)}}function a(i,s){if(i&1&&(hd(),vl(0,`circle`)),i&2){let t=vb().$implicit;qh(`cx`,t[1].cx)(`cy`,t[1].cy)(`r`,t[1].r)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function g(i,s){if(i&1&&(hd(),vl(0,`rect`)),i&2){let t=vb().$implicit;qh(`x`,t[1].x)(`y`,t[1].y)(`width`,t[1].width)(`height`,t[1].height)(`rx`,t[1].rx)(`ry`,t[1].ry)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function h(i,s){if(i&1&&(hd(),vl(0,`line`)),i&2){let t=vb().$implicit;qh(`x1`,t[1].x1)(`y1`,t[1].y1)(`x2`,t[1].x2)(`y2`,t[1].y2)(`stroke`,t[1].stroke)(`stroke-opacity`,t[1].strokeOpacity)(`opacity`,t[1].opacity)}}function u(i,s){if(i&1&&(hd(),vl(0,`polyline`)),i&2){let t=vb().$implicit;qh(`points`,t[1].points)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function x(i,s){if(i&1&&(hd(),vl(0,`polygon`)),i&2){let t=vb().$implicit;qh(`points`,t[1].points)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function p(i,s){if(i&1&&(hd(),vl(0,`ellipse`)),i&2){let t=vb().$implicit;qh(`cx`,t[1].cx)(`cy`,t[1].cy)(`rx`,t[1].rx)(`ry`,t[1].ry)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function v(i,s){if(i&1&&ib(0,o,1,9,`path`)(1,a,1,6,`circle`)(2,g,1,9,`rect`)(3,h,1,7,`line`)(4,u,1,4,`polyline`)(5,x,1,4,`polygon`)(6,p,1,7,`ellipse`),i&2){let t,F=s.$implicit;ab((t=F[0])===`path`?0:t===`circle`?1:t===`rect`?2:t===`line`?3:t===`polyline`?4:t===`polygon`?5:t===`ellipse`?6:-1)}}return Sh({type:d,selectors:[[`svg`,`data-p-icon`,`info-circle`]],features:[Rh],decls:2,vars:0,template:function(s,t){s&1&&ub(0,v,7,1,null,null,e),s&2&&db(t.iconNodes())},encapsulation:2,changeDetection:1})})()}return d})();var Xt={name:`times-circle`,meta:{tags:[`times-circle`,`close`,`cancel`,`delete`,`times`]},svg:{xmlns:`http://www.w3.org/2000/svg`,width:20,height:20,viewBox:`0 0 20 20`,fill:`none`},nodes:[[`path`,{d:`M10 1C14.9706 1 19 5.02944 19 10C19 14.9706 14.9706 19 10 19C5.02944 19 1 14.9706 1 10C1 5.02944 5.02944 1 10 1ZM10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5ZM12.4697 6.46973C12.7626 6.17683 13.2374 6.17683 13.5303 6.46973C13.8232 6.76262 13.8232 7.23738 13.5303 7.53027L11.0605 10L13.5303 12.4697C13.8232 12.7626 13.8232 13.2374 13.5303 13.5303C13.2374 13.8232 12.7626 13.8232 12.4697 13.5303L10 11.0605L7.53027 13.5303C7.23738 13.8232 6.76262 13.8232 6.46973 13.5303C6.17683 13.2374 6.17683 12.7626 6.46973 12.4697L8.93945 10L6.46973 7.53027C6.17683 7.23738 6.17683 6.76262 6.46973 6.46973C6.76262 6.17683 7.23738 6.17683 7.53027 6.46973L10 8.93945L12.4697 6.46973Z`,fill:`currentColor`,key:`8rdmue`}]]};var Yt=(()=>{class d extends vm{constructor(){super(),this._icon=Xt}static ɵfac=function(o){return new(o||d)};static ɵcmp=(function(){let e=(i,s)=>s[1].key||i;function o(i,s){if(i&1&&(hd(),vl(0,`path`)),i&2){let t=vb().$implicit;qh(`d`,t[1].d)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`fill-rule`,t[1].fillRule)(`clip-rule`,t[1].clipRule)(`stroke`,t[1].stroke)(`stroke-width`,t[1].strokeWidth)(`stroke-opacity`,t[1].strokeOpacity)(`opacity`,t[1].opacity)}}function a(i,s){if(i&1&&(hd(),vl(0,`circle`)),i&2){let t=vb().$implicit;qh(`cx`,t[1].cx)(`cy`,t[1].cy)(`r`,t[1].r)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function g(i,s){if(i&1&&(hd(),vl(0,`rect`)),i&2){let t=vb().$implicit;qh(`x`,t[1].x)(`y`,t[1].y)(`width`,t[1].width)(`height`,t[1].height)(`rx`,t[1].rx)(`ry`,t[1].ry)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function h(i,s){if(i&1&&(hd(),vl(0,`line`)),i&2){let t=vb().$implicit;qh(`x1`,t[1].x1)(`y1`,t[1].y1)(`x2`,t[1].x2)(`y2`,t[1].y2)(`stroke`,t[1].stroke)(`stroke-opacity`,t[1].strokeOpacity)(`opacity`,t[1].opacity)}}function u(i,s){if(i&1&&(hd(),vl(0,`polyline`)),i&2){let t=vb().$implicit;qh(`points`,t[1].points)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function x(i,s){if(i&1&&(hd(),vl(0,`polygon`)),i&2){let t=vb().$implicit;qh(`points`,t[1].points)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function p(i,s){if(i&1&&(hd(),vl(0,`ellipse`)),i&2){let t=vb().$implicit;qh(`cx`,t[1].cx)(`cy`,t[1].cy)(`rx`,t[1].rx)(`ry`,t[1].ry)(`fill`,t[1].fill)(`fill-opacity`,t[1].fillOpacity)(`opacity`,t[1].opacity)}}function v(i,s){if(i&1&&ib(0,o,1,9,`path`)(1,a,1,6,`circle`)(2,g,1,9,`rect`)(3,h,1,7,`line`)(4,u,1,4,`polyline`)(5,x,1,4,`polygon`)(6,p,1,7,`ellipse`),i&2){let t,F=s.$implicit;ab((t=F[0])===`path`?0:t===`circle`?1:t===`rect`?2:t===`line`?3:t===`polyline`?4:t===`polygon`?5:t===`ellipse`?6:-1)}}return Sh({type:d,selectors:[[`svg`,`data-p-icon`,`times-circle`]],features:[Rh],decls:2,vars:0,template:function(s,t){s&1&&ub(0,v,7,1,null,null,e),s&2&&db(t.iconNodes())},encapsulation:2,changeDetection:1})})()}return d})();var Wt={root:({instance:d})=>{let I=d.position();return{position:`fixed`,top:I===`top-right`||I===`top-left`||I===`top-center`?`20px`:I===`center`?`50%`:null,right:I===`top-right`||I===`bottom-right`?`20px`:null,bottom:I===`bottom-left`||I===`bottom-right`||I===`bottom-center`?`20px`:null,left:I===`top-left`||I===`bottom-left`?`20px`:I===`center`||I===`top-center`||I===`bottom-center`?`50%`:null}}};var Qt={root:({instance:d})=>[`p-toast p-component`,`p-toast-${d.position()}`],message:({instance:d})=>({"p-toast-message":!0,"p-toast-message-normal":d.message().severity===`normal`||d.message().severity===void 0,"p-toast-message-info":d.message().severity===`info`,"p-toast-message-warn":d.message().severity===`warn`,"p-toast-message-error":d.message().severity===`error`,"p-toast-message-success":d.message().severity===`success`,"p-toast-message-secondary":d.message().severity===`secondary`,"p-toast-message-contrast":d.message().severity===`contrast`}),messageContent:`p-toast-message-content`,messageIcon:({instance:d})=>({"p-toast-message-icon":!0,pi:!!d.message().icon}),messageText:`p-toast-message-text`,summary:`p-toast-summary`,detail:`p-toast-detail`,closeButton:`p-toast-close-button`,closeIcon:({instance:d})=>({"p-toast-close-icon":!0,pi:!!d.message().closeIcon})};var it=class j extends At{name=`toast`;style=Pt;classes=Qt;inlineStyles=Wt;static ɵfac=(()=>{let e;return function(a){return(e||(e=Gf(j)))(a||j)}})();static ɵprov=Z({token:j,factory:j.ɵfac})};var Jt=50;var Kt=.11;var te=500;var ee=class et extends tm{static severityIcons={success:`check`,info:`info-circle`,error:`times-circle`,warn:`exclamation-triangle`,secondary:`info-circle`,contrast:`info-circle`};message=r0();index=r0(void 0,{transform:u0});life=r0(void 0,{transform:u0});template=r0();headlessTemplate=r0();motionOptions=r0();clearAll=r0(null);stackExpanded=r0(!1);stackIsHovered=r0(!1);stackIndex=r0(0,{transform:u0});stackTotal=r0(0,{transform:u0});stackOffset=r0(0,{transform:u0});stackIsVisible=r0(!1);stackIsInteracting=r0(!1);position=r0(`top-right`);onAnimationStart=n0();onAnimationEnd=n0();onClose=n0();onHeightChange=n0();_componentStyle=E(it);timeout=null;visible=Qt$1(void 0);showCloseButton=Yi(()=>this.message()?.closable!==!1);severityIcon=Yi(()=>et.severityIcons[this.message()?.severity]??null);isDestroyed=!1;mounted=Qt$1(!1);measuredHeight=Qt$1(0);removed=Qt$1(!1);offsetBeforeRemove=Qt$1(0);swiping=Qt$1(!1);isSwiped=Qt$1(!1);swipeOut=Qt$1(!1);swipeDirection=Qt$1(null);swipeOutDirection=Qt$1(null);swipeAmountX=Qt$1(0);swipeAmountY=Qt$1(0);pointerStartPosition=null;swipeStartTime=0;dataMounted=Yi(()=>this.mounted()?``:null);dataFront=Yi(()=>this.stackIndex()===0?``:null);dataExpanded=Yi(()=>this.stackExpanded()?``:null);dataVisible=Yi(()=>this.stackIsVisible()?``:null);dataRemoved=Yi(()=>this.removed()?``:null);dataSwiping=Yi(()=>this.swiping()?``:null);dataSwiped=Yi(()=>this.isSwiped()?``:null);dataSwipeOut=Yi(()=>this.swipeOut()?``:null);dataSwipeDirection=Yi(()=>this.swipeOutDirection()?this.swipeOutDirection():null);dataDismissible=Yi(()=>String(this.message()?.closable!==!1));stackStyles=Yi(()=>{let e=this.stackIndex(),o=this.stackTotal();return{"--px-toast-index":this.removed()?this.stackIndex():e,"--px-toast-z-index":o-e,"--px-initial-height":this.measuredHeight()+`px`,"--px-toast-offset":(this.removed()?this.offsetBeforeRemove():this.stackOffset())+`px`,"--px-swipe-amount-x":this.swipeAmountX()+`px`,"--px-swipe-amount-y":this.swipeAmountY()+`px`,"z-index":o-e}});constructor(){super(),Ca(()=>{this.clearAll()&&this.visible.set(!1)}),Ca(()=>{if(this.swipeOut())return;let e=this.stackIsHovered(),o=this.stackIsInteracting(),a=this.swiping();e||o||a?this.pauseStackTimer():this.startStackTimer()})}remainingTime=0;timerStartTime=0;headlessContext=Yi(()=>({$implicit:this.message(),closeFn:this.onCloseIconClick}));messageContext=Yi(()=>({$implicit:this.message(),closeFn:this.onCloseIconClick}));dataP=Yi(()=>{let e=this.message();return this.cn({[e?.severity]:e?.severity})});onCloseIconClick=e=>{this.clearTimeout(),this.handleFocusOnRemove(),this.closeStack(),e?.preventDefault()};closeStack(){this.markRemoved(),this.visible.set(!1)}isDismissible(){return this.message()?.closable!==!1}markRemoved(){this.isDestroyed||(this.offsetBeforeRemove.set(this.stackOffset()),this.removed.set(!0),this.onHeightChange.emit({index:this.index(),height:0,removed:!0}))}onPointerDown=e=>{if(e.button===0&&this.isDismissible()){this.swipeStartTime=Date.now(),this.offsetBeforeRemove.set(this.stackOffset());try{e.target.setPointerCapture(e.pointerId)}catch{}this.swiping.set(!0),this.pointerStartPosition={x:e.clientX,y:e.clientY}}};onPointerMove=e=>{if(!this.pointerStartPosition||!this.isDismissible()||(window.getSelection()?.toString().length??0)>0)return;let o=e.clientY-this.pointerStartPosition.y,a=e.clientX-this.pointerStartPosition.x,g=Math.abs(a)>1||Math.abs(o)>1,h=(this.position()??`top-right`).split(`-`),u=h[0],x=h[1];!this.swipeDirection()&&g&&this.swipeDirection.set(Math.abs(a)>Math.abs(o)?`x`:`y`);let p=0,v=0;this.swipeDirection()===`x`?p=x===`left`&&a<0||x===`right`&&a>0?a:this.applyDampening(a):this.swipeDirection()===`y`&&(v=u===`top`&&o<0||u===`bottom`&&o>0?o:this.applyDampening(o)),(Math.abs(p)>0||Math.abs(v)>0)&&this.isSwiped.set(!0),this.swipeAmountX.set(p),this.swipeAmountY.set(v)};onPointerUp=()=>{if(this.swipeOut()||!this.isDismissible())return;this.swiping.set(!1),this.pointerStartPosition=null;let e=this.swipeDirection()===`x`?this.swipeAmountX():this.swipeAmountY(),o=Date.now()-(this.swipeStartTime||Date.now()),a=o>0?Math.abs(e)/o:0;if(Math.abs(e)>=Jt||a>Kt){this.offsetBeforeRemove.set(this.stackOffset()),this.swipeDirection()===`x`?this.swipeOutDirection.set(this.swipeAmountX()>0?`right`:`left`):this.swipeOutDirection.set(this.swipeAmountY()>0?`down`:`up`),this.swipeOut.set(!0),this.markRemoved(),this.scheduleSwipeOutClose();return}this.swipeAmountX.set(0),this.swipeAmountY.set(0),this.isSwiped.set(!1),this.swipeDirection.set(null)};onDragEnd=()=>{this.swiping.set(!1),this.swipeDirection.set(null),this.pointerStartPosition=null};applyDampening(e){let o=e*(1/(1.5+Math.abs(e)/20));return Math.abs(o)<Math.abs(e)?o:e}scheduleSwipeOutClose(){this.clearTimeout(),this.timeout=setTimeout(()=>{this.visible.set(!1)},te)}handleFocusOnRemove(){let e=this.el.nativeElement,o=jl(e);if(!e?.contains(o))return;let a=e.nextElementSibling?.querySelector(`[data-pc-section="closebutton"]`),g=e.previousElementSibling?.querySelector(`[data-pc-section="closebutton"]`);requestAnimationFrame(()=>{a?a.focus({preventScroll:!0}):g&&g.focus({preventScroll:!0})})}get closeAriaLabel(){return this.config.translation.aria?this.config.translation.aria.close:void 0}onBeforeEnter(e){this.onAnimationStart.emit(e.element)}onAfterEnter(){this.measureStackHeight()}onAfterLeave(e){!this.visible()&&!this.isDestroyed&&(this.onClose.emit({index:this.index(),message:this.message()}),this.isDestroyed||this.onAnimationEnd.emit(e.element))}onAfterViewInit(){this.visible.set(!0),this.measureStackHeight()}measureStackHeight(){if(this.mounted())return;let e=this.el.nativeElement.querySelector(`[data-stack]`);if(!e)return;let o=e.style.height;e.style.height=`auto`;let a=e.getBoundingClientRect().height;e.style.height=o,this.measuredHeight.set(a),this.onHeightChange.emit({index:this.index(),height:a}),this.mounted.set(!0)}startStackTimer(){let e=this.message();e?.sticky||(this.clearTimeout(),this.remainingTime<=0&&(this.remainingTime=e?.life||this.life()||3e3),this.timerStartTime=Date.now(),this.timeout=setTimeout(()=>{this.handleFocusOnRemove(),this.closeStack()},this.remainingTime))}pauseStackTimer(){if(this.timerStartTime>0&&this.timeout){let e=Date.now()-this.timerStartTime;this.remainingTime=Math.max(0,this.remainingTime-e)}this.clearTimeout()}clearTimeout(){this.timeout&&(clearTimeout(this.timeout),this.timeout=null)}onDestroy(){this.isDestroyed=!0,this.clearTimeout(),this.visible.set(!1)}static ɵfac=function(o){return new(o||et)};static ɵcmp=(function(){function e(c,b){c&1&&Yh(0)}function o(c,b){if(c&1&&Lh(0,e,1,0,`ng-container`,3),c&2){let n=vb();zh(`ngTemplateOutlet`,n.headlessTemplate())(`ngTemplateOutletContext`,n.headlessContext())}}function a(c,b){if(c&1&&Qh(0,`span`,4),c&2){let n=vb(3);$b(n.cn(n.cx(`messageIcon`),n.message()?.icon)),zh(`pBind`,n.ptm(`messageIcon`))}}function g(c,b){if(c&1&&(hd(),Qh(0,`svg`,9)),c&2){let n=vb(4);$b(n.cx(`messageIcon`)),zh(`pBind`,n.ptm(`messageIcon`)),qh(`aria-hidden`,!0)}}function h(c,b){if(c&1&&(hd(),Qh(0,`svg`,10)),c&2){let n=vb(4);$b(n.cx(`messageIcon`)),zh(`pBind`,n.ptm(`messageIcon`)),qh(`aria-hidden`,!0)}}function u(c,b){if(c&1&&(hd(),Qh(0,`svg`,11)),c&2){let n=vb(4);$b(n.cx(`messageIcon`)),zh(`pBind`,n.ptm(`messageIcon`)),qh(`aria-hidden`,!0)}}function x(c,b){if(c&1&&(hd(),Qh(0,`svg`,12)),c&2){let n=vb(4);$b(n.cx(`messageIcon`)),zh(`pBind`,n.ptm(`messageIcon`)),qh(`aria-hidden`,!0)}}function p(c,b){if(c&1&&ib(0,g,1,4,`svg`,5)(1,h,1,4,`svg`,6)(2,u,1,4,`svg`,7)(3,x,1,4,`svg`,8),c&2){let n,A=vb(3);ab((n=A.severityIcon())===`check`?0:n===`times-circle`?1:n===`exclamation-triangle`?2:n===`info-circle`?3:-1)}}function v(c,b){if(c&1&&(ib(0,a,1,3,`span`,2)(1,p,4,1),Fi(2,`div`,4)(3,`div`,4),Kb(4),gl(),Fi(5,`div`,4),Kb(6),gl()()),c&2){let n=vb(2);ab(n.message()?.icon?0:n.severityIcon()?1:-1),RI(2),$b(n.cx(`messageText`)),zh(`pBind`,n.ptm(`messageText`)),qh(`data-p`,n.dataP()),RI(),$b(n.cx(`summary`)),zh(`pBind`,n.ptm(`summary`)),qh(`data-p`,n.dataP()),RI(),bl(` `,n.message()?.summary,` `),RI(),$b(n.cx(`detail`)),zh(`pBind`,n.ptm(`detail`)),qh(`data-p`,n.dataP()),RI(),mg(n.message()?.detail)}}function i(c,b){c&1&&Yh(0)}function s(c,b){if(c&1&&Lh(0,i,1,0,`ng-container`,3),c&2){let n=vb(2);zh(`ngTemplateOutlet`,n.template())(`ngTemplateOutletContext`,n.messageContext())}}function t(c,b){if(c&1&&Qh(0,`span`,4),c&2){let n=vb(3);$b(n.cn(n.cx(`closeIcon`),n.message()?.closeIcon)),zh(`pBind`,n.ptm(`closeIcon`))}}function F(c,b){if(c&1&&(hd(),Qh(0,`svg`,15)),c&2){let n=vb(3);$b(n.cx(`closeIcon`)),zh(`pBind`,n.ptm(`closeIcon`)),qh(`aria-hidden`,!0)}}function Ut(c,b){if(c&1){let n=yb();Fi(0,`div`)(1,`button`,13),Kh(`click`,function(D){td(n);let nt=vb(2);return nd(nt.onCloseIconClick(D))})(`keydown.enter`,function(D){td(n);let nt=vb(2);return nd(nt.onCloseIconClick(D))}),ib(2,t,1,3,`span`,2)(3,F,1,4,`svg`,14),gl()()}if(c&2){let n=vb(2);RI(),zh(`pBind`,n.ptm(`closeButton`)),qh(`class`,n.cx(`closeButton`))(`aria-label`,n.closeAriaLabel)(`data-p`,n.dataP()),RI(),ab(n.message()?.closeIcon?2:3)}}function jt(c,b){if(c&1&&(Fi(0,`div`,4),ib(1,v,7,15),ib(2,s,1,2,`ng-container`),ib(3,Ut,4,5,`div`),gl()),c&2){let n=vb();$b(n.cn(n.cx(`messageContent`),n.message()?.contentStyleClass)),zh(`pBind`,n.ptm(`messageContent`)),RI(),ab(n.template()?-1:1),RI(),ab(n.template()?2:-1),RI(),ab(n.showCloseButton()?3:-1)}}return Sh({type:et,selectors:[[`p-toast-item`]],inputs:{message:[1,`message`],index:[1,`index`],life:[1,`life`],template:[1,`template`],headlessTemplate:[1,`headlessTemplate`],motionOptions:[1,`motionOptions`],clearAll:[1,`clearAll`],stackExpanded:[1,`stackExpanded`],stackIsHovered:[1,`stackIsHovered`],stackIndex:[1,`stackIndex`],stackTotal:[1,`stackTotal`],stackOffset:[1,`stackOffset`],stackIsVisible:[1,`stackIsVisible`],stackIsInteracting:[1,`stackIsInteracting`],position:[1,`position`]},outputs:{onAnimationStart:`onAnimationStart`,onAnimationEnd:`onAnimationEnd`,onClose:`onClose`,onHeightChange:`onHeightChange`},features:[aw([it]),Rh],decls:4,vars:21,consts:[[`container`,``],[`role`,`alert`,`aria-live`,`assertive`,`aria-atomic`,`true`,`data-stack`,``,3,`pMotionOnBeforeEnter`,`pMotionOnAfterEnter`,`pMotionOnAfterLeave`,`pointerdown`,`pointermove`,`pointerup`,`dragend`,`pMotion`,`pMotionAppear`,`pMotionOptions`,`pBind`],[3,`pBind`,`class`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`pBind`],[`data-p-icon`,`check`,3,`pBind`,`class`],[`data-p-icon`,`times-circle`,3,`pBind`,`class`],[`data-p-icon`,`exclamation-triangle`,3,`pBind`,`class`],[`data-p-icon`,`info-circle`,3,`pBind`,`class`],[`data-p-icon`,`check`,3,`pBind`],[`data-p-icon`,`times-circle`,3,`pBind`],[`data-p-icon`,`exclamation-triangle`,3,`pBind`],[`data-p-icon`,`info-circle`,3,`pBind`],[`type`,`button`,`autofocus`,``,3,`click`,`keydown.enter`,`pBind`],[`data-p-icon`,`times`,3,`pBind`,`class`],[`data-p-icon`,`times`,3,`pBind`]],template:function(b,n){b&1&&(Fi(0,`div`,1,0),Kh(`pMotionOnBeforeEnter`,function(D){return n.onBeforeEnter(D)})(`pMotionOnAfterEnter`,function(){return n.onAfterEnter()})(`pMotionOnAfterLeave`,function(D){return n.onAfterLeave(D)})(`pointerdown`,function(D){return n.onPointerDown(D)})(`pointermove`,function(D){return n.onPointerMove(D)})(`pointerup`,function(){return n.onPointerUp()})(`dragend`,function(){return n.onDragEnd()}),ib(2,o,1,2,`ng-container`)(3,jt,4,6,`div`,2),gl()),b&2&&(Vb(n.stackStyles()),$b(n.cn(n.cx(`message`),n.message()?.styleClass)),zh(`pMotion`,n.visible())(`pMotionAppear`,!0)(`pMotionOptions`,n.motionOptions())(`pBind`,n.ptm(`message`)),qh(`id`,n.message()?.id)(`data-p`,n.dataP())(`data-mounted`,n.dataMounted())(`data-removed`,n.dataRemoved())(`data-front`,n.dataFront())(`data-expanded`,n.dataExpanded())(`data-visible`,n.dataVisible())(`data-swiping`,n.dataSwiping())(`data-swiped`,n.dataSwiped())(`data-swipe-out`,n.dataSwipeOut())(`data-swipe-direction`,n.dataSwipeDirection())(`data-dismissible`,n.dataDismissible()),RI(2),ab(n.headlessTemplate()?2:3))},dependencies:[ha,Lt,Zt,Yt,qt,gt,fh,um,$t$1,qt$1],encapsulation:2})})()};var zt=new C(`TOAST_INSTANCE`);var ie=class X extends tm{componentName=`Toast`;$pcToast=E(zt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=E(um,{self:!0});key=r0();autoZIndex=r0(!0,{transform:l0});baseZIndex=r0(0,{transform:u0});life=r0(3e3,{transform:u0});position=r0(`top-right`);mode=r0(`stacked`);stackGap=r0(8,{transform:u0});stackVisibleLimit=r0(3,{transform:u0});preventOpenDuplicates=r0(!1,{transform:l0});preventDuplicates=r0(!1,{transform:l0});motionOptions=r0();computedMotionOptions=Yi(()=>_(_({},this.ptm(`motion`)),this.motionOptions()));breakpoints=r0();onClose=n0();messageTemplate=s0(`message`,{descendants:!1});headlessTemplate=s0(`headless`,{descendants:!1});messageSubscription;clearSubscription;messages;messageArchive;closingMessages=/* @__PURE__ */ new WeakSet;messageService=E(uh);_componentStyle=E(it);styleElement=null;id=this.$useId.next(`pn_id_`);clearAllTrigger=Qt$1(null);hovered=Qt$1(!1);isInteracting=Qt$1(!1);heights=Qt$1([]);sortedHeights=Yi(()=>[...this.heights()].sort((e,o)=>o.index-e.index));frontToastHeight=Yi(()=>this.sortedHeights()[0]?.height??0);stackOffsets=Yi(()=>{let e=this.sortedHeights(),o=[0];for(let a=1;a<e.length;a++)o[a]=o[a-1]+e[a-1].height;return o});visualStackIndices=Yi(()=>{let e=/* @__PURE__ */ new Map;return this.sortedHeights().forEach((o,a)=>e.set(o.index,a)),e});visibleIndices=Yi(()=>new Set(this.sortedHeights().slice(0,this.stackVisibleLimit()).map(e=>e.index)));raiseFactor=Yi(()=>this.position().startsWith(`bottom`)?-1:1);isExpanded=Yi(()=>this.mode()===`expanded`||this.hovered());hostDataExpanded=Yi(()=>this.isExpanded()?``:null);stackTotal=Yi(()=>this.messages?.length??0);dataP=Yi(()=>{let e=this.position();return this.cn({[e]:e})});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}getStackIndex(e){return this.visualStackIndices().get(e)??(this.messages?.length??0)-1-e}getStackOffset(e){let o=this.visualStackIndices().get(e)??0;return this.stackOffsets()[o]??0}isStackVisible(e){return this.visibleIndices().has(e)}onInit(){this.messageSubscription=this.messageService.messageObserver.subscribe(e=>{if(e)if(Array.isArray(e)){let o=e.filter(a=>this.canAdd(a));this.add(o)}else this.canAdd(e)&&this.add([e])}),this.clearSubscription=this.messageService.clearObserver.subscribe(e=>{e?this.key()===e&&this.clearAll():this.clearAll(),this.cd.markForCheck()})}clearAll(){this.clearAllTrigger.set({}),this.heights.set([]),this.hovered.set(!1),this.isInteracting.set(!1),this.messageArchive=void 0}onAfterViewInit(){this.breakpoints()&&this.createStyle()}add(e){this.messages=this.messages?[...this.messages,...e]:[...e],this.preventDuplicates()&&(this.messageArchive=this.messageArchive?[...this.messageArchive,...e]:[...e]),this.cd.markForCheck()}canAdd(e){let o=this.key()===e.key;if(o&&this.preventOpenDuplicates()){let a=(this.messages??[]).filter(g=>!this.closingMessages.has(g));o=!this.containsMessage(a,e)}return o&&this.preventDuplicates()&&(o=!this.containsMessage(this.messageArchive??[],e)),o}containsMessage(e,o){return e?e.find(a=>a.summary===o.summary&&a.detail==o.detail&&a.severity===o.severity)!=null:!1}onMessageClose(e){this.messages?.splice(e.index,1),this.heights.update(o=>o.filter(a=>a.index!==e.index).map(a=>a.index>e.index?V(_({},a),{index:a.index-1}):a)),(this.messages?.length??0)<=1&&this.hovered.set(!1),this.onClose.emit({message:e.message}),this.onAnimationEnd(),this.cd.detectChanges()}onAnimationStart(){this.renderer.setAttribute(this.el?.nativeElement,this.id,``),this.autoZIndex()&&this.el?.nativeElement.style.zIndex===``&&zh$1.set(`modal`,this.el?.nativeElement,this.baseZIndex()||this.config.zIndex.modal)}onAnimationEnd(){this.autoZIndex()&&Wt$1(this.messages)&&zh$1.clear(this.el?.nativeElement)}onContainerMouseEnter(){this.hovered.set(!0)}onContainerMouseLeave(e){if(this.isInteracting())return;let o=this.el?.nativeElement,a=e.relatedTarget;a&&o?.contains(a)||this.hovered.set(!1)}onContainerPointerDown(e){let o=e.target;o&&o.closest(`[data-dismissible="false"]`)||this.isInteracting.set(!0)}onContainerPointerUp(){this.isInteracting.set(!1)}onItemHeightChange(e){if(e.removed){let o=this.messages?.[e.index];o&&this.closingMessages.add(o),this.heights.update(a=>a.filter(g=>g.index!==e.index));return}this.heights.update(o=>{let a=o.findIndex(g=>g.index===e.index);if(a>=0){let g=[...o];return g[a]=e,g}return[...o,e].sort((g,h)=>g.index-h.index)})}createStyle(){if(this.$styleScope.isolated){this.$isolatedStyle(`breakpoints`,this.psel(this.breakpointsCSS()));return}if(!this.styleElement){let e=this.renderer.createElement(`style`);Js(e,`nonce`,this.config?.csp()?.nonce),this.renderer.appendChild(Lg(this.el.nativeElement)??this.document.head,e);let o=this.breakpointsCSS();this.renderer.setProperty(e,`innerHTML`,this.psel(o)),Js(e,`nonce`,this.config?.csp()?.nonce),this.styleElement=e}}breakpointsCSS(){let e=this.breakpoints(),o=``;for(let a in e){let g=``;for(let h in e[a])g+=h+`:`+e[a][h]+` !important;`;o+=`
                    @media screen and (max-width: ${a}) {
                        .p-toast[${this.id}] {
                           ${g}
                        }
                    }
                `}return o}destroyStyle(){this.styleElement&&(this.renderer.removeChild(this.document.head,this.styleElement),this.styleElement=null)}onDestroy(){this.messageSubscription&&this.messageSubscription.unsubscribe(),this.el&&this.autoZIndex()&&zh$1.clear(this.el.nativeElement),this.clearSubscription&&this.clearSubscription.unsubscribe(),this.destroyStyle()}static ɵfac=(()=>{let e;return function(a){return(e||(e=Gf(X)))(a||X)}})();static ɵcmp=(function(){let e=[`message`],o=[`headless`];function a(g,h){if(g&1){let u=yb();Fi(0,`p-toast-item`,1),Kh(`onClose`,function(p){td(u);let v=vb();return nd(v.onMessageClose(p))})(`onAnimationEnd`,function(){td(u);let p=vb();return nd(p.onAnimationEnd())})(`onAnimationStart`,function(){td(u);let p=vb();return nd(p.onAnimationStart())})(`onHeightChange`,function(p){td(u);let v=vb();return nd(v.onItemHeightChange(p))}),gl()}if(g&2){let u=h.$implicit,x=h.$index,p=vb();zh(`message`,u)(`index`,x)(`life`,p.life())(`clearAll`,p.clearAllTrigger())(`template`,p.messageTemplate())(`headlessTemplate`,p.headlessTemplate())(`pt`,p.pt())(`unstyled`,p.unstyled())(`motionOptions`,p.computedMotionOptions())(`stackExpanded`,p.isExpanded())(`stackIsHovered`,p.hovered())(`stackIsInteracting`,p.isInteracting())(`stackIndex`,p.getStackIndex(x))(`stackTotal`,p.stackTotal())(`stackOffset`,p.getStackOffset(x))(`stackIsVisible`,p.isStackVisible(x))(`position`,p.position())}}return Sh({type:X,selectors:[[`p-toast`]],contentQueries:function(h,u,x){h&1&&tg(x,u.messageTemplate,e,4)(x,u.headlessTemplate,o,4),h&2&&Cb(2)},hostVars:13,hostBindings:function(h,u){h&1&&Kh(`mouseenter`,function(){return u.onContainerMouseEnter()})(`mouseleave`,function(p){return u.onContainerMouseLeave(p)})(`pointerdown`,function(p){return u.onContainerPointerDown(p)})(`pointerup`,function(){return u.onContainerPointerUp()}),h&2&&(qh(`data-p`,u.dataP())(`data-position`,u.position())(`data-expanded`,u.hostDataExpanded()),Vb(u.sx(`root`)),$b(u.cx(`root`)),ag(`--%NS%px-gap`,u.stackGap(),`px`)(`--%NS%px-front-toast-height`,u.frontToastHeight(),`px`)(`--%NS%px-raise-factor`,u.raiseFactor()))},inputs:{key:[1,`key`],autoZIndex:[1,`autoZIndex`],baseZIndex:[1,`baseZIndex`],life:[1,`life`],position:[1,`position`],mode:[1,`mode`],stackGap:[1,`stackGap`],stackVisibleLimit:[1,`stackVisibleLimit`],preventOpenDuplicates:[1,`preventOpenDuplicates`],preventDuplicates:[1,`preventDuplicates`],motionOptions:[1,`motionOptions`],breakpoints:[1,`breakpoints`]},outputs:{onClose:`onClose`},features:[aw([it,{provide:zt,useExisting:X},{provide:Tc,useExisting:X}]),mD([um]),Rh],decls:2,vars:0,consts:[[3,`message`,`index`,`life`,`clearAll`,`template`,`headlessTemplate`,`pt`,`unstyled`,`motionOptions`,`stackExpanded`,`stackIsHovered`,`stackIsInteracting`,`stackIndex`,`stackTotal`,`stackOffset`,`stackIsVisible`,`position`],[3,`onClose`,`onAnimationEnd`,`onAnimationStart`,`onHeightChange`,`message`,`index`,`life`,`clearAll`,`template`,`headlessTemplate`,`pt`,`unstyled`,`motionOptions`,`stackExpanded`,`stackIsHovered`,`stackIsInteracting`,`stackIndex`,`stackTotal`,`stackOffset`,`stackIsVisible`,`position`]],template:function(h,u){h&1&&ub(0,a,1,17,`p-toast-item`,0,lb),h&2&&db(u.messages)},dependencies:[ee,fh],encapsulation:2})})()};var We=class ft{static ɵfac=function(o){return new(o||ft)};static ɵmod=Nh({type:ft});static ɵinj=Us({imports:[ie,fh,fh]})};export{We as n,ie as r,Lt as t};