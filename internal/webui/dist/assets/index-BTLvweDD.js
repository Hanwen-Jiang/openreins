var qv=Object.defineProperty;var Fv=(p,x,D)=>x in p?qv(p,x,{enumerable:!0,configurable:!0,writable:!0,value:D}):p[x]=D;var Fi=(p,x,D)=>Fv(p,typeof x!="symbol"?x+"":x,D);(function(){const x=document.createElement("link").relList;if(x&&x.supports&&x.supports("modulepreload"))return;for(const B of document.querySelectorAll('link[rel="modulepreload"]'))k(B);new MutationObserver(B=>{for(const I of B)if(I.type==="childList")for(const z of I.addedNodes)z.tagName==="LINK"&&z.rel==="modulepreload"&&k(z)}).observe(document,{childList:!0,subtree:!0});function D(B){const I={};return B.integrity&&(I.integrity=B.integrity),B.referrerPolicy&&(I.referrerPolicy=B.referrerPolicy),B.crossOrigin==="use-credentials"?I.credentials="include":B.crossOrigin==="anonymous"?I.credentials="omit":I.credentials="same-origin",I}function k(B){if(B.ep)return;B.ep=!0;const I=D(B);fetch(B.href,I)}})();function y0(p){return p&&p.__esModule&&Object.prototype.hasOwnProperty.call(p,"default")?p.default:p}var yu={exports:{}},Gr={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ym;function Vv(){if(ym)return Gr;ym=1;var p=Symbol.for("react.transitional.element"),x=Symbol.for("react.fragment");function D(k,B,I){var z=null;if(I!==void 0&&(z=""+I),B.key!==void 0&&(z=""+B.key),"key"in B){I={};for(var c in B)c!=="key"&&(I[c]=B[c])}else I=B;return B=I.ref,{$$typeof:p,type:k,key:z,ref:B!==void 0?B:null,props:I}}return Gr.Fragment=x,Gr.jsx=D,Gr.jsxs=D,Gr}var wm;function Wv(){return wm||(wm=1,yu.exports=Vv()),yu.exports}var s=Wv(),wu={exports:{}},Fe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sm;function Pv(){if(Sm)return Fe;Sm=1;var p=Symbol.for("react.transitional.element"),x=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),I=Symbol.for("react.consumer"),z=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),h=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),w=Symbol.iterator;function A(L){return L===null||typeof L!="object"?null:(L=w&&L[w]||L["@@iterator"],typeof L=="function"?L:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},l=Object.assign,d={};function o(L,J,K){this.props=L,this.context=J,this.refs=d,this.updater=K||b}o.prototype.isReactComponent={},o.prototype.setState=function(L,J){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,J,"setState")},o.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function u(){}u.prototype=o.prototype;function g(L,J,K){this.props=L,this.context=J,this.refs=d,this.updater=K||b}var j=g.prototype=new u;j.constructor=g,l(j,o.prototype),j.isPureReactComponent=!0;var E=Array.isArray;function S(){}var y={H:null,A:null,T:null,S:null},M=Object.prototype.hasOwnProperty;function q(L,J,K){var U=K.ref;return{$$typeof:p,type:L,key:J,ref:U!==void 0?U:null,props:K}}function W(L,J){return q(L.type,J,L.props)}function G(L){return typeof L=="object"&&L!==null&&L.$$typeof===p}function $(L){var J={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(K){return J[K]})}var V=/\/+/g;function ee(L,J){return typeof L=="object"&&L!==null&&L.key!=null?$(""+L.key):J.toString(36)}function te(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(S,S):(L.status="pending",L.then(function(J){L.status==="pending"&&(L.status="fulfilled",L.value=J)},function(J){L.status==="pending"&&(L.status="rejected",L.reason=J)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function re(L,J,K,U,N){var oe=typeof L;(oe==="undefined"||oe==="boolean")&&(L=null);var X=!1;if(L===null)X=!0;else switch(oe){case"bigint":case"string":case"number":X=!0;break;case"object":switch(L.$$typeof){case p:case x:X=!0;break;case _:return X=L._init,re(X(L._payload),J,K,U,N)}}if(X)return N=N(L),X=U===""?"."+ee(L,0):U,E(N)?(K="",X!=null&&(K=X.replace(V,"$&/")+"/"),re(N,J,K,"",function(P){return P})):N!=null&&(G(N)&&(N=W(N,K+(N.key==null||L&&L.key===N.key?"":(""+N.key).replace(V,"$&/")+"/")+X)),J.push(N)),1;X=0;var ie=U===""?".":U+":";if(E(L))for(var ce=0;ce<L.length;ce++)U=L[ce],oe=ie+ee(U,ce),X+=re(U,J,K,oe,N);else if(ce=A(L),typeof ce=="function")for(L=ce.call(L),ce=0;!(U=L.next()).done;)U=U.value,oe=ie+ee(U,ce++),X+=re(U,J,K,oe,N);else if(oe==="object"){if(typeof L.then=="function")return re(te(L),J,K,U,N);throw J=String(L),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return X}function Y(L,J,K){if(L==null)return L;var U=[],N=0;return re(L,U,"","",function(oe){return J.call(K,oe,N++)}),U}function T(L){if(L._status===-1){var J=L._result,K=J();K.then(function(U){(L._status===0||L._status===-1)&&(L._status=1,L._result=U,K.status===void 0&&(K.status="fulfilled",K.value=U))},function(U){(L._status===0||L._status===-1)&&(L._status=2,L._result=U,K.status===void 0&&(K.status="rejected",K.reason=U))}),L._status===-1&&(L._status=0,L._result=K)}if(L._status===1)return L._result.default;throw L._result}var O=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function F(L){var J=y.T,K={};K.types=J!==null?J.types:null,y.T=K;try{var U=L(),N=y.S;N!==null&&N(K,U),typeof U=="object"&&U!==null&&typeof U.then=="function"&&U.then(S,O)}catch(oe){O(oe)}finally{J!==null&&K.types!==null&&(J.types=K.types),y.T=J}}function Z(L){var J=y.T;if(J!==null){var K=J.types;K===null?J.types=[L]:K.indexOf(L)===-1&&K.push(L)}else F(Z.bind(null,L))}var ae={map:Y,forEach:function(L,J,K){Y(L,function(){J.apply(this,arguments)},K)},count:function(L){var J=0;return Y(L,function(){J++}),J},toArray:function(L){return Y(L,function(J){return J})||[]},only:function(L){if(!G(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return Fe.Activity=h,Fe.Children=ae,Fe.Component=o,Fe.Fragment=D,Fe.Profiler=B,Fe.PureComponent=g,Fe.StrictMode=k,Fe.Suspense=f,Fe.ViewTransition=v,Fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=y,Fe.__COMPILER_RUNTIME={__proto__:null,c:function(L){return y.H.useMemoCache(L)}},Fe.addTransitionType=Z,Fe.cache=function(L){return function(){return L.apply(null,arguments)}},Fe.cacheSignal=function(){return null},Fe.cloneElement=function(L,J,K){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var U=l({},L.props),N=L.key;if(J!=null)for(oe in J.key!==void 0&&(N=""+J.key),J)!M.call(J,oe)||oe==="key"||oe==="__self"||oe==="__source"||oe==="ref"&&J.ref===void 0||(U[oe]=J[oe]);var oe=arguments.length-2;if(oe===1)U.children=K;else if(1<oe){for(var X=Array(oe),ie=0;ie<oe;ie++)X[ie]=arguments[ie+2];U.children=X}return q(L.type,N,U)},Fe.createContext=function(L){return L={$$typeof:z,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:I,_context:L},L},Fe.createElement=function(L,J,K){var U,N={},oe=null;if(J!=null)for(U in J.key!==void 0&&(oe=""+J.key),J)M.call(J,U)&&U!=="key"&&U!=="__self"&&U!=="__source"&&(N[U]=J[U]);var X=arguments.length-2;if(X===1)N.children=K;else if(1<X){for(var ie=Array(X),ce=0;ce<X;ce++)ie[ce]=arguments[ce+2];N.children=ie}if(L&&L.defaultProps)for(U in X=L.defaultProps,X)N[U]===void 0&&(N[U]=X[U]);return q(L,oe,N)},Fe.createRef=function(){return{current:null}},Fe.forwardRef=function(L){return{$$typeof:c,render:L}},Fe.isValidElement=G,Fe.lazy=function(L){return{$$typeof:_,_payload:{_status:-1,_result:L},_init:T}},Fe.memo=function(L,J){return{$$typeof:m,type:L,compare:J===void 0?null:J}},Fe.startTransition=F,Fe.unstable_useCacheRefresh=function(){return y.H.useCacheRefresh()},Fe.use=function(L){return y.H.use(L)},Fe.useActionState=function(L,J,K){return y.H.useActionState(L,J,K)},Fe.useCallback=function(L,J){return y.H.useCallback(L,J)},Fe.useContext=function(L){return y.H.useContext(L)},Fe.useDebugValue=function(){},Fe.useDeferredValue=function(L,J){return y.H.useDeferredValue(L,J)},Fe.useEffect=function(L,J){return y.H.useEffect(L,J)},Fe.useEffectEvent=function(L){return y.H.useEffectEvent(L)},Fe.useId=function(){return y.H.useId()},Fe.useImperativeHandle=function(L,J,K){return y.H.useImperativeHandle(L,J,K)},Fe.useInsertionEffect=function(L,J){return y.H.useInsertionEffect(L,J)},Fe.useLayoutEffect=function(L,J){return y.H.useLayoutEffect(L,J)},Fe.useMemo=function(L,J){return y.H.useMemo(L,J)},Fe.useOptimistic=function(L,J){return y.H.useOptimistic(L,J)},Fe.useReducer=function(L,J,K){return y.H.useReducer(L,J,K)},Fe.useRef=function(L){return y.H.useRef(L)},Fe.useState=function(L){return y.H.useState(L)},Fe.useSyncExternalStore=function(L,J,K){return y.H.useSyncExternalStore(L,J,K)},Fe.useTransition=function(){return y.H.useTransition()},Fe.version="19.3.1",Fe}var Cm;function Ku(){return Cm||(Cm=1,wu.exports=Pv()),wu.exports}var R=Ku();const Gv=y0(R);var Su={exports:{}},Kr={},Cu={exports:{}},ku={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function Kv(){return km||(km=1,(function(p){function x(te,re){var Y=te.length;te.push(re);e:for(;0<Y;){var T=Y-1>>>1,O=te[T];if(0<B(O,re))te[T]=re,te[Y]=O,Y=T;else break e}}function D(te){return te.length===0?null:te[0]}function k(te){if(te.length===0)return null;var re=te[0],Y=te.pop();if(Y!==re){te[0]=Y;e:for(var T=0,O=te.length,F=O>>>1;T<F;){var Z=2*(T+1)-1,ae=te[Z],L=Z+1,J=te[L];if(0>B(ae,Y))L<O&&0>B(J,ae)?(te[T]=J,te[L]=Y,T=L):(te[T]=ae,te[Z]=Y,T=Z);else if(L<O&&0>B(J,Y))te[T]=J,te[L]=Y,T=L;else break e}}return re}function B(te,re){var Y=te.sortIndex-re.sortIndex;return Y!==0?Y:te.id-re.id}if(p.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var I=performance;p.unstable_now=function(){return I.now()}}else{var z=Date,c=z.now();p.unstable_now=function(){return z.now()-c}}var f=[],m=[],_=1,h=null,v=3,w=!1,A=!1,b=!1,l=!1,d=typeof setTimeout=="function"?setTimeout:null,o=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;function g(te){for(var re=D(m);re!==null;){if(re.callback===null)k(m);else if(re.startTime<=te)k(m),re.sortIndex=re.expirationTime,x(f,re);else break;re=D(m)}}function j(te){if(b=!1,g(te),!A)if(D(f)!==null)A=!0,E||(E=!0,G());else{var re=D(m);re!==null&&ee(j,re.startTime-te)}}var E=!1,S=-1,y=5,M=-1;function q(){return l?!0:!(p.unstable_now()-M<y)}function W(){if(l=!1,E){var te=p.unstable_now();M=te;var re=!0;try{e:{A=!1,b&&(b=!1,o(S),S=-1),w=!0;var Y=v;try{t:{for(g(te),h=D(f);h!==null&&!(h.expirationTime>te&&q());){var T=h.callback;if(typeof T=="function"){h.callback=null,v=h.priorityLevel;var O=T(h.expirationTime<=te);if(te=p.unstable_now(),typeof O=="function"){h.callback=O,g(te),re=!0;break t}h===D(f)&&k(f),g(te)}else k(f);h=D(f)}if(h!==null)re=!0;else{var F=D(m);F!==null&&ee(j,F.startTime-te),re=!1}}break e}finally{h=null,v=Y,w=!1}re=void 0}}finally{re?G():E=!1}}}var G;if(typeof u=="function")G=function(){u(W)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,V=$.port2;$.port1.onmessage=W,G=function(){V.postMessage(null)}}else G=function(){d(W,0)};function ee(te,re){S=d(function(){te(p.unstable_now())},re)}p.unstable_IdlePriority=5,p.unstable_ImmediatePriority=1,p.unstable_LowPriority=4,p.unstable_NormalPriority=3,p.unstable_Profiling=null,p.unstable_UserBlockingPriority=2,p.unstable_cancelCallback=function(te){te.callback=null},p.unstable_forceFrameRate=function(te){0>te||125<te?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<te?Math.floor(1e3/te):5},p.unstable_getCurrentPriorityLevel=function(){return v},p.unstable_next=function(te){switch(v){case 1:case 2:case 3:var re=3;break;default:re=v}var Y=v;v=re;try{return te()}finally{v=Y}},p.unstable_requestPaint=function(){l=!0},p.unstable_runWithPriority=function(te,re){switch(te){case 1:case 2:case 3:case 4:case 5:break;default:te=3}var Y=v;v=te;try{return re()}finally{v=Y}},p.unstable_scheduleCallback=function(te,re,Y){var T=p.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?T+Y:T):Y=T,te){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=Y+O,te={id:_++,callback:re,priorityLevel:te,startTime:Y,expirationTime:O,sortIndex:-1},Y>T?(te.sortIndex=Y,x(m,te),D(f)===null&&te===D(m)&&(b?(o(S),S=-1):b=!0,ee(j,Y-T))):(te.sortIndex=O,x(f,te),A||w||(A=!0,E||(E=!0,G()))),te},p.unstable_shouldYield=q,p.unstable_wrapCallback=function(te){var re=v;return function(){var Y=v;v=re;try{return te.apply(this,arguments)}finally{v=Y}}}})(ku)),ku}var Em;function Yv(){return Em||(Em=1,Cu.exports=Kv()),Cu.exports}var Eu={exports:{}},Vt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm;function Xv(){if(jm)return Vt;jm=1;var p=Ku();function x(_){var h="https://react.dev/errors/"+_;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)h+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function D(){}var k={d:{f:D,r:function(){throw Error(x(522))},D,C:D,L:D,m:D,X:D,S:D,M:D},p:0,findDOMNode:null},B=Symbol.for("react.portal"),I=Symbol.for("react.recoverable"),z=Symbol.for("react.optimistic_key");function c(_,h,v){var w=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:w==null?null:w===z?z:""+w,children:_,containerInfo:h,implementation:v}}var f=p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,h){if(_==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,Vt.browser=function(_){return{$$typeof:I,_reason:_}},Vt.createPortal=function(_,h){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(x(299));return c(_,h,null,v)},Vt.flushSync=function(_){var h=f.T,v=k.p;try{if(f.T=null,k.p=2,_)return _()}finally{f.T=h,k.p=v,k.d.f()}},Vt.preconnect=function(_,h){typeof _=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,k.d.C(_,h))},Vt.prefetchDNS=function(_){typeof _=="string"&&k.d.D(_)},Vt.preinit=function(_,h){if(typeof _=="string"&&h&&typeof h.as=="string"){var v=h.as,w=m(v,h.crossOrigin),A=typeof h.integrity=="string"?h.integrity:void 0,b=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;v==="style"?k.d.S(_,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:w,integrity:A,fetchPriority:b}):v==="script"&&k.d.X(_,{crossOrigin:w,integrity:A,fetchPriority:b,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Vt.preinitModule=function(_,h){if(typeof _=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var v=m(h.as,h.crossOrigin);k.d.M(_,{crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0})}}else h==null&&k.d.M(_)},Vt.preload=function(_,h){if(typeof _=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var v=h.as,w=m(v,h.crossOrigin);k.d.L(_,v,{crossOrigin:w,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Vt.preloadModule=function(_,h){if(typeof _=="string")if(h){var v=m(h.as,h.crossOrigin);k.d.m(_,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0})}else k.d.m(_)},Vt.requestFormReset=function(_){k.d.r(_)},Vt.unstable_batchedUpdates=function(_,h){return _(h)},Vt.useFormState=function(_,h,v){return f.H.useFormState(_,h,v)},Vt.useFormStatus=function(){return f.H.useHostTransitionStatus()},Vt.version="19.3.1",Vt}var Tm;function Zv(){if(Tm)return Eu.exports;Tm=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(x){console.error(x)}}return p(),Eu.exports=Xv(),Eu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mm;function Qv(){if(Mm)return Kr;Mm=1;var p=Yv(),x=Ku(),D=Zv();function k(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function B(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function I(e){for(var t=e,i=t;i&&!i.alternate;)t=i,(t.flags&4098)!==0&&(e=t.return),i=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function z(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(I(e)!==e)throw Error(k(188))}function m(e){var t=e.alternate;if(!t){if(t=I(e),t===null)throw Error(k(188));return t!==e?null:e}for(var i=e,a=t;;){var r=i.return;if(r===null)break;var n=r.alternate;if(n===null){if(a=r.return,a!==null){i=a;continue}break}if(r.child===n.child){for(n=r.child;n;){if(n===i)return f(r),e;if(n===a)return f(r),t;n=n.sibling}throw Error(k(188))}if(i.return!==a.return)i=r,a=n;else{for(var C=!1,H=r.child;H;){if(H===i){C=!0,i=r,a=n;break}if(H===a){C=!0,a=r,i=n;break}H=H.sibling}if(!C){for(H=n.child;H;){if(H===i){C=!0,i=n,a=r;break}if(H===a){C=!0,a=n,i=r;break}H=H.sibling}if(!C)throw Error(k(189))}}if(i.alternate!==a)throw Error(k(190))}if(i.tag!==3)throw Error(k(188));return i.stateNode.current===i?e:t}function _(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=_(e),t!==null)return t;e=e.sibling}return null}function h(e,t,i,a,r,n){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&i(e,a,r,n)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,i,a,r,n))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function w(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function A(e){var t=[null,null],i=v(e);return i===null||b(t,e,i.child,{foundSelf:!1}),t}function b(e,t,i,a){for(;i!==null;){if(i===t)a.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(a.foundSelf)return e[1]=i,!0;e[0]=i}else if((i.tag!==22||i.memoizedState===null)&&b(e,t,i.child,a))return!0;i=i.sibling}return!1}function l(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(k(559))}}var d=null,o=null;function u(e,t,i){return e===i?!0:e===t?(d=e,!0):!1}function g(e,t,i){return e===i?(o=e,!1):e===t?(o!==null&&(d=e),!0):!1}function j(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,i){for(var a=0,r=e;r;r=i(r))a++;r=0;for(var n=t;n;n=i(n))r++;for(;0<a-r;)e=i(e),a--;for(;0<r-a;)t=i(t),r--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=i(e),t=i(t)}return null}var S=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),q=Symbol.for("react.portal"),W=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),V=Symbol.for("react.consumer"),ee=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),re=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),T=Symbol.for("react.memo"),O=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),Z=Symbol.for("react.legacy_hidden"),ae=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),K=Symbol.iterator;function U(e){return e===null||typeof e!="object"?null:(e=K&&e[K]||e["@@iterator"],typeof e=="function"?e:null)}var N=Symbol.for("react.client.reference");function oe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===N?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case W:return"Fragment";case $:return"Profiler";case G:return"StrictMode";case re:return"Suspense";case Y:return"SuspenseList";case F:return"Activity";case L:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case q:return"Portal";case ee:return e.displayName||"Context";case V:return(e._context.displayName||"Context")+".Consumer";case te:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case T:return t=e.displayName||null,t!==null?t:oe(e.type)||"Memo";case O:t=e._payload,e=e._init;try{return oe(e(t))}catch{}}return null}var X=Array.isArray,ie=x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce=D.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P={pending:!1,data:null,method:null,action:null},fe=[],ue=-1;function xe(e){return{current:e}}function _e(e){0>ue||(e.current=fe[ue],fe[ue]=null,ue--)}function Ee(e,t){ue++,fe[ue]=e.current,e.current=t}var Ve=xe(null),Je=xe(null),He=xe(null),it=xe(null);function We(e,t){switch(Ee(He,t),Ee(Je,e),Ee(Ve,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ap(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ap(t),e=Dp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}_e(Ve),Ee(Ve,e)}function Oe(){_e(Ve),_e(Je),_e(He)}function Ce(e){var t=e.memoizedState;t!==null&&(Ys._currentValue=t.memoizedState,Ee(it,e)),t=Ve.current;var i=Dp(t,e.type);t!==i&&(Ee(Je,e),Ee(Ve,i))}function Ue(e){Je.current===e&&(_e(Ve),_e(Je)),it.current===e&&(_e(it),Ys._currentValue=P)}var dt,rt;function ye(e){if(dt===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);dt=t&&t[1]||"",rt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+dt+e+rt}var ke=!1;function Ae(e,t){if(!e||ke)return"";ke=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var be=function(){throw Error()};if(Object.defineProperty(be.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(be,[])}catch(Te){var le=Te}Reflect.construct(e,[],be)}else{try{be.call()}catch(Te){le=Te}be=!1;try{var me=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),be=!0,new e}finally{be&&(me!==void 0?Object.defineProperty(e.prototype,"props",me):delete e.prototype.props)}}}else{try{throw Error()}catch(Te){le=Te}(be=e())&&typeof be.catch=="function"&&be.catch(function(){})}}catch(Te){if(Te&&le&&typeof Te.stack=="string")return[Te.stack,le.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=a.DetermineComponentFrameRoot(),C=n[0],H=n[1];if(C&&H){var Q=C.split(`
`),he=H.split(`
`);for(r=a=0;a<Q.length&&!Q[a].includes("DetermineComponentFrameRoot");)a++;for(;r<he.length&&!he[r].includes("DetermineComponentFrameRoot");)r++;if(a===Q.length||r===he.length)for(a=Q.length-1,r=he.length-1;1<=a&&0<=r&&Q[a]!==he[r];)r--;for(;1<=a&&0<=r;a--,r--)if(Q[a]!==he[r]){if(a!==1||r!==1)do if(a--,r--,0>r||Q[a]!==he[r]){var ge=`
`+Q[a].replace(" at new "," at ");return e.displayName&&ge.includes("<anonymous>")&&(ge=ge.replace("<anonymous>",e.displayName)),ge}while(1<=a&&0<=r);break}}}finally{ke=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?ye(i):""}function De(e,t){switch(e.tag){case 26:case 27:case 5:return ye(e.type);case 16:return ye("Lazy");case 13:return e.child!==t&&t!==null?ye("Suspense Fallback"):ye("Suspense");case 19:return ye("SuspenseList");case 0:case 15:return Ae(e.type,!1);case 11:return Ae(e.type.render,!1);case 1:return Ae(e.type,!0);case 31:return ye("Activity");case 30:return ye("ViewTransition");default:return""}}function st(e){try{var t="",i=null;do t+=De(e,i),i=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var se=Object.prototype.hasOwnProperty,we=p.unstable_scheduleCallback,je=p.unstable_cancelCallback,Re=p.unstable_shouldYield,Ke=p.unstable_requestPaint,Be=p.unstable_now,Me=p.unstable_getCurrentPriorityLevel,mt=p.unstable_ImmediatePriority,Ct=p.unstable_UserBlockingPriority,Se=p.unstable_NormalPriority,$e=p.unstable_LowPriority,ct=p.unstable_IdlePriority,Dt=p.log,Wi=p.unstable_setDisableYieldValue,si=null,Rt=null;function Ci(e){if(typeof Dt=="function"&&Wi(e),Rt&&typeof Rt.setStrictMode=="function")try{Rt.setStrictMode(si,e)}catch{}}var ri=Math.clz32?Math.clz32:tg,J0=Math.log,eg=Math.LN2;function tg(e){return e>>>=0,e===0?32:31-(J0(e)/eg|0)|0}var nn=256,on=262144,ln=4194304;function Ua(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function cn(e,t,i){var a=e.pendingLanes;if(a===0)return 0;var r=0,n=e.suspendedLanes,C=e.pingedLanes;e=e.warmLanes;var H=a&134217727;return H!==0?(a=H&~n,a!==0?r=Ua(a):(C&=H,C!==0?r=Ua(C):i||(i=H&~e,i!==0&&(r=Ua(i))))):(H=a&~n,H!==0?r=Ua(H):C!==0?r=Ua(C):i||(i=a&~e,i!==0&&(r=Ua(i)))),r===0?0:t!==0&&t!==r&&(t&n)===0&&(n=r&-r,i=t&-t,n>=i||n===32&&(i&4194048)!==0)?t:r}function tr(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function td(e,t){(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var a=31-ri(i),r=1<<a;t|=e[a],i&=~r}return t}function ig(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function id(){var e=ln;return ln<<=1,(ln&62914560)===0&&(ln=4194304),e}function Ko(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function ir(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ag(e,t,i,a,r,n){var C=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var H=e.entanglements,Q=e.expirationTimes,he=e.hiddenUpdates;for(i=C&~i;0<i;){var ge=31-ri(i),be=1<<ge;H[ge]=0,Q[ge]=-1;var le=he[ge];if(le!==null)for(he[ge]=null,ge=0;ge<le.length;ge++){var me=le[ge];me!==null&&(me.lane&=-536870913)}i&=~be}a!==0&&ad(e,a,0),n!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=n&~(C&~t))}function ad(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-ri(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|i&261930}function sd(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var a=31-ri(i),r=1<<a;r&t|e[a]&t&&(e[a]|=t),i&=~r}}function rd(e,t){var i=t&-t;return i=(i&42)!==0?1:Yo(i),(i&(e.suspendedLanes|t))!==0?0:i}function Yo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Xo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function nd(){var e=ce.p;return e!==0?e:(e=window.event,e===void 0?32:pm(e.type))}function od(e,t){var i=ce.p;try{return ce.p=e,t()}finally{ce.p=i}}var Pi=Math.random().toString(36).slice(2),Ht="__reactFiber$"+Pi,Xt="__reactProps$"+Pi,cs="__reactContainer$"+Pi,ld="__reactEvents$"+Pi,sg="__reactListeners$"+Pi,rg="__reactHandles$"+Pi,cd="__reactResources$"+Pi,ar="__reactMarker$"+Pi,un="__reactLoad$"+Pi;function dn(e){delete e[Ht],delete e[Xt],delete e[sg],delete e[rg]}function $a(e){var t;if(t=e[Ht])return t;for(var i=e.parentNode;i;){if(t=i[cs]||i[Ht]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=Kp(e);e!==null;){if(i=e[Ht])return i;e=Kp(e)}return t}e=i,i=e.parentNode}return null}function us(e){if(e=e[Ht]||e[cs]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function sr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(k(33))}function ds(e){var t=e[cd];return t||(t=e[cd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Nt(e){e[ar]=!0}function ud(e){e[un]=void 0}var dd=new Set,hd={};function Ia(e,t){hs(e,t),hs(e+"Capture",t)}function hs(e,t){for(hd[e]=t,e=0;e<t.length;e++)dd.add(t[e])}var ng=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fd={},pd={};function og(e){return se.call(pd,e)?!0:se.call(fd,e)?!1:ng.test(e)?pd[e]=!0:(fd[e]=!0,!1)}var nt=!1;function md(){var e=nt;return nt=!1,e}function hn(e,t,i){if(og(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,i)}}function fn(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,i)}}function Gi(e,t,i,a){if(a===null)e.removeAttribute(i);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,a)}}function ni(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function gd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function lg(e,t,i){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,n=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(C){i=""+C,n.call(this,C)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return i},setValue:function(C){i=""+C},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Zo(e){if(!e._valueTracker){var t=gd(e)?"checked":"value";e._valueTracker=lg(e,t,""+e[t])}}function _d(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),a="";return e&&(a=gd(e)?e.checked?"true":"false":e.value),e=a,e!==i?(t.setValue(e),!0):!1}var cg=/[\n"\\]/g;function pi(e){return e.replace(cg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Qo(e,t,i,a,r,n,C,H){e.name="",C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.type=C:e.removeAttribute("type"),t!=null?C==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ni(t)):e.value!==""+ni(t)&&(e.value=""+ni(t)):C!=="submit"&&C!=="reset"||e.removeAttribute("value"),t!=null?C==="number"&&e.value==t?Jo(e,ni(e.value)):Jo(e,ni(t)):i!=null?Jo(e,ni(i)):a!=null&&e.removeAttribute("value"),r==null&&n!=null&&(e.defaultChecked=!!n),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),H!=null&&typeof H!="function"&&typeof H!="symbol"&&typeof H!="boolean"?e.name=""+ni(H):e.removeAttribute("name")}function vd(e,t,i,a,r,n,C,H){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.type=n),t!=null||i!=null){if(!(n!=="submit"&&n!=="reset"||t!=null)){Zo(e);return}i=i!=null?""+ni(i):"",t=t!=null?""+ni(t):i,H||t===e.value||(e.value=t),e.defaultValue=t}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=H?e.checked:!!a,e.defaultChecked=!!a,C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"&&(e.name=C),Zo(e)}function Jo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function fs(e,t,i,a){if(e=e.options,t){t={};for(var r=0;r<i.length;r++)t["$"+i[r]]=!0;for(i=0;i<e.length;i++)r=t.hasOwnProperty("$"+e[i].value),e[i].selected!==r&&(e[i].selected=r),r&&a&&(e[i].defaultSelected=!0)}else{for(i=""+ni(i),t=null,r=0;r<e.length;r++){if(e[r].value===i){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function bd(e,t,i){if(t!=null&&(t=""+ni(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+ni(i):""}function xd(e,t,i,a){if(t==null){if(a!=null){if(i!=null)throw Error(k(92));if(X(a)){if(1<a.length)throw Error(k(93));a=a[0]}i=a}i==null&&(i=""),t=i}i=ni(t),e.defaultValue=i,a=e.textContent,a===i&&a!==""&&a!==null&&(e.value=a),Zo(e)}function ps(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var ug=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yd(e,t,i){var a=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,i):typeof i!="number"||i===0||ug.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function wd(e,t,i){if(t!=null&&typeof t!="object")throw Error(k(62));if(e=e.style,i!=null){for(var a in i)!i.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",nt=!0);for(var r in t)a=t[r],t.hasOwnProperty(r)&&i[r]!==a&&(yd(e,r,a),nt=!0)}else for(var n in t)t.hasOwnProperty(n)&&yd(e,n,t[n])}function el(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pn(e){return hg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ri(){}var tl=null;function il(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ms=null,gs=null;function Sd(e){var t=us(e);if(t&&(e=t.stateNode)){var i=e[Xt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Qo(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+pi(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var a=i[t];if(a!==e&&a.form===e.form){var r=a[Xt]||null;if(!r)throw Error(k(90));Qo(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<i.length;t++)a=i[t],a.form===e.form&&_d(a)}break e;case"textarea":bd(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&fs(e,!!i.multiple,t,!1)}}}var al=!1;function Cd(e,t,i){if(al)return e(t,i);al=!0;try{var a=e(t);return a}finally{if(al=!1,(ms!==null||gs!==null)&&(mo(),ms&&(t=ms,e=gs,gs=ms=null,Sd(t),e)))for(t=0;t<e.length;t++)Sd(e[t])}}function rr(e,t){var i=e.stateNode;if(i===null)return null;var a=i[Xt]||null;if(a===null)return null;i=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(k(231,t,typeof i));return i}var Ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sl=!1;if(Ki)try{var nr={};Object.defineProperty(nr,"passive",{get:function(){sl=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch{sl=!1}var fa=null,rl=null,mn=null;function kd(){if(mn)return mn;var e,t=rl,i=t.length,a,r="value"in fa?fa.value:fa.textContent,n=r.length;for(e=0;e<i&&t[e]===r[e];e++);var C=i-e;for(a=1;a<=C&&t[i-a]===r[n-a];a++);return mn=r.slice(e,1<a?1-a:void 0)}function gn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function _n(){return!0}function Ed(){return!1}function Pt(e){function t(i,a,r,n,C){this._reactName=i,this._targetInst=r,this.type=a,this.nativeEvent=n,this.target=C,this.currentTarget=null;for(var H in e)e.hasOwnProperty(H)&&(i=e[H],this[H]=i?i(n):n[H]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?_n:Ed,this.isPropagationStopped=Ed,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=_n)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=_n)},persist:function(){},isPersistent:_n}),t}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vn=Pt(pa),or=S({},pa,{view:0,detail:0}),fg=Pt(or),nl,ol,lr,bn=S({},or,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==lr&&(lr&&e.type==="mousemove"?(nl=e.screenX-lr.screenX,ol=e.screenY-lr.screenY):ol=nl=0,lr=e),nl)},movementY:function(e){return"movementY"in e?e.movementY:ol}}),jd=Pt(bn),pg=S({},bn,{dataTransfer:0}),mg=Pt(pg),gg=S({},or,{relatedTarget:0}),ll=Pt(gg),_g=S({},pa,{animationName:0,elapsedTime:0,pseudoElement:0}),vg=Pt(_g),bg=S({},pa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),xg=Pt(bg),yg=S({},pa,{data:0}),Td=Pt(yg),wg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Cg[e])?!!t[e]:!1}function cl(){return kg}var Eg=S({},or,{key:function(e){if(e.key){var t=wg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=gn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Sg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cl,charCode:function(e){return e.type==="keypress"?gn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?gn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jg=Pt(Eg),Tg=S({},bn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Md=Pt(Tg),Mg=S({},pa,{submitter:0}),Ag=Pt(Mg),Dg=S({},or,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cl}),Rg=Pt(Dg),Ng=S({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Lg=Pt(Ng),Og=S({},bn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zg=Pt(Og),Bg=S({},pa,{newState:0,oldState:0,source:0}),Hg=Pt(Bg),Ug=[9,13,27,32],ul=Ki&&"CompositionEvent"in window,cr=null;Ki&&"documentMode"in document&&(cr=document.documentMode);var $g=Ki&&"TextEvent"in window&&!cr,Ad=Ki&&(!ul||cr&&8<cr&&11>=cr),Dd=" ",Rd=!1;function Nd(e,t){switch(e){case"keyup":return Ug.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ld(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _s=!1;function Ig(e,t){switch(e){case"compositionend":return Ld(t);case"keypress":return t.which!==32?null:(Rd=!0,Dd);case"textInput":return e=t.data,e===Dd&&Rd?null:e;default:return null}}function qg(e,t){if(_s)return e==="compositionend"||!ul&&Nd(e,t)?(e=kd(),mn=rl=fa=null,_s=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ad&&t.locale!=="ko"?null:t.data;default:return null}}var Fg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Od(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Fg[e.type]:t==="textarea"}function zd(e,t,i,a){ms?gs?gs.push(a):gs=[a]:ms=a,t=yo(t,"onChange"),0<t.length&&(i=new vn("onChange","change",null,i,a),e.push({event:i,listeners:t}))}var ur=null,dr=null;function Vg(e){Cp(e,0)}function xn(e){var t=sr(e);if(_d(t))return e}function Bd(e,t){if(e==="change")return t}var Hd=!1;if(Ki){var dl;if(Ki){var hl="oninput"in document;if(!hl){var Ud=document.createElement("div");Ud.setAttribute("oninput","return;"),hl=typeof Ud.oninput=="function"}dl=hl}else dl=!1;Hd=dl&&(!document.documentMode||9<document.documentMode)}function $d(){ur&&(ur.detachEvent("onpropertychange",Id),dr=ur=null)}function Id(e){if(e.propertyName==="value"&&xn(dr)){var t=[];zd(t,dr,e,il(e)),Cd(Vg,t)}}function Wg(e,t,i){e==="focusin"?($d(),ur=t,dr=i,ur.attachEvent("onpropertychange",Id)):e==="focusout"&&$d()}function Pg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xn(dr)}function Gg(e,t){if(e==="click")return xn(t)}function Kg(e,t){if(e==="input"||e==="change")return xn(t)}function Yg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var oi=typeof Object.is=="function"?Object.is:Yg;function hr(e,t){if(oi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),a=Object.keys(t);if(i.length!==a.length)return!1;for(a=0;a<i.length;a++){var r=i[a];if(!se.call(t,r)||!oi(e[r],t[r]))return!1}return!0}function fl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fd(e,t){var i=qd(e);e=0;for(var a;i;){if(i.nodeType===3){if(a=e+i.textContent.length,e<=t&&a>=t)return{node:i,offset:t-e};e=a}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=qd(i)}}function Vd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Wd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=fl(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=fl(e.document)}return t}function pl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Xg=Ki&&"documentMode"in document&&11>=document.documentMode,vs=null,ml=null,fr=null,gl=!1;function Pd(e,t,i){var a=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;gl||vs==null||vs!==fl(a)||(a=vs,"selectionStart"in a&&pl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),fr&&hr(fr,a)||(fr=a,a=yo(ml,"onSelect"),0<a.length&&(t=new vn("onSelect","select",null,t,i),e.push({event:t,listeners:a}),t.target=vs)))}function qa(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var bs={animationend:qa("Animation","AnimationEnd"),animationiteration:qa("Animation","AnimationIteration"),animationstart:qa("Animation","AnimationStart"),transitionrun:qa("Transition","TransitionRun"),transitionstart:qa("Transition","TransitionStart"),transitioncancel:qa("Transition","TransitionCancel"),transitionend:qa("Transition","TransitionEnd")},_l={},Gd={};Ki&&(Gd=document.createElement("div").style,"AnimationEvent"in window||(delete bs.animationend.animation,delete bs.animationiteration.animation,delete bs.animationstart.animation),"TransitionEvent"in window||delete bs.transitionend.transition);function Fa(e){if(_l[e])return _l[e];if(!bs[e])return e;var t=bs[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in Gd)return _l[e]=t[i];return e}var Kd=Fa("animationend"),Yd=Fa("animationiteration"),Xd=Fa("animationstart"),Zg=Fa("transitionrun"),Qg=Fa("transitionstart"),Jg=Fa("transitioncancel"),Zd=Fa("transitionend"),Qd=new Map,vl="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");vl.push("scrollEnd");function ki(e,t){Qd.set(e,t),Ia(t,[e])}var e_=0;function Yi(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Mi.identifierPrefix;var i=e_++;return e="_"+e+"t_"+i.toString(32)+"_",t.autoName=e}function Jd(e){if(e==null||typeof e=="string")return e;var t=null,i=Us;if(i!==null)for(var a=0;a<i.length;a++){var r=e[i[a]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function Xi(e,t){return e=Jd(e),t=Jd(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var yn=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},mi=[],xs=0,bl=0;function wn(){for(var e=xs,t=bl=xs=0;t<e;){var i=mi[t];mi[t++]=null;var a=mi[t];mi[t++]=null;var r=mi[t];mi[t++]=null;var n=mi[t];if(mi[t++]=null,a!==null&&r!==null){var C=a.pending;C===null?r.next=r:(r.next=C.next,C.next=r),a.pending=r}n!==0&&eh(i,r,n)}}function Sn(e,t,i,a){mi[xs++]=e,mi[xs++]=t,mi[xs++]=i,mi[xs++]=a,bl|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function xl(e,t,i,a){return Sn(e,t,i,a),Cn(e)}function Va(e,t){return Sn(e,null,null,t),Cn(e)}function eh(e,t,i){e.lanes|=i;var a=e.alternate;a!==null&&(a.lanes|=i);for(var r=!1,n=e.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),n.tag===22&&(e=n.stateNode,e===null||e._visibility&1||(r=!0)),e=n,n=n.return;return e.tag===3?(n=e.stateNode,r&&t!==null&&(r=31-ri(i),e=n.hiddenUpdates,a=e[r],a===null?e[r]=[t]:a.push(t),t.lane=i|536870912),n):null}function Cn(e){if(50<Or)throw Or=0,po=null,Error(k(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ys={};function t_(e,t,i,a){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zt(e,t,i,a){return new t_(e,t,i,a)}function yl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Zi(e,t){var i=e.alternate;return i===null?(i=Zt(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&1206910976,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function th(e,t){e.flags&=1206910978;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function kn(e,t,i,a,r,n){var C=0;if(a=e,typeof a=="function")yl(a)&&(C=1);else if(typeof a=="string")C=Mv(e,i,Ve.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case F:return e=Zt(31,i,t,r),e.elementType=F,e.lanes=n,e;case W:return Wa(i.children,r,n,t);case G:C=8,r|=24;break;case $:return e=Zt(12,i,t,r|2),e.elementType=$,e.lanes=n,e;case re:return e=Zt(13,i,t,r),e.elementType=re,e.lanes=n,e;case Y:return e=Zt(19,i,t,r),e.elementType=Y,e.lanes=n,e;case Z:case L:return e=r|32,e=Zt(30,i,t,e),e.elementType=L,e.lanes=n,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ee:C=10;break e;case V:C=9;break e;case te:C=11;break e;case T:C=14;break e;case O:C=16,a=null;break e}C=29,i=Error(k(130,e===null?"null":typeof e,"")),a=null}return t=Zt(C,i,t,r),t.elementType=e,t.type=a,t.lanes=n,t}function Wa(e,t,i,a){return e=Zt(7,e,a,t),e.lanes=i,e}function wl(e,t,i){return e=Zt(6,e,null,t),e.lanes=i,e}function ih(e){var t=Zt(18,null,null,0);return t.stateNode=e,t}function Sl(e,t,i){return t=Zt(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ah=new WeakMap;function gi(e,t){if(typeof e=="object"&&e!==null){var i=ah.get(e);return i!==void 0?i:(t={value:e,source:t,stack:st(t)},ah.set(e,t),t)}return{value:e,source:t,stack:st(t)}}var ws=[],Ss=0,En=null,pr=0,_i=[],vi=0,ma=null,Ni=1,Li="";function Qi(e,t){ws[Ss++]=pr,ws[Ss++]=En,En=e,pr=t}function sh(e,t,i){_i[vi++]=Ni,_i[vi++]=Li,_i[vi++]=ma,ma=e;var a=Ni;e=Li;var r=32-ri(a)-1;a&=~(1<<r),i+=1;var n=32-ri(t)+r;if(30<n){var C=r-r%5;n=(a&(1<<C)-1).toString(32),a>>=C,r-=C,Ni=1<<32-ri(t)+r|i<<r|a,Li=n+e}else Ni=1<<n|i<<r|a,Li=e}function jn(e){e.return!==null&&(Qi(e,1),sh(e,1,0))}function Cl(e){for(;e===En;)En=ws[--Ss],ws[Ss]=null,pr=ws[--Ss],ws[Ss]=null;for(;e===ma;)ma=_i[--vi],_i[vi]=null,Li=_i[--vi],_i[vi]=null,Ni=_i[--vi],_i[vi]=null}function rh(e,t){_i[vi++]=Ni,_i[vi++]=Li,_i[vi++]=ma,Ni=t.id,Li=t.overflow,ma=e}var Lt=null,vt=null,Ye=!1,ga=null,bi=!1,kl=Error(k(519));function _a(e){var t=Error(k(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw mr(gi(t,e)),kl}function nh(e){var t=e.stateNode,i=e.type,a=e.memoizedProps;switch(t[Ht]=e,t[Xt]=a,i){case"dialog":Ze("cancel",t),Ze("close",t);break;case"iframe":case"object":case"embed":Ze("load",t);break;case"video":case"audio":for(i=0;i<Br.length;i++)Ze(Br[i],t);break;case"source":Ze("error",t);break;case"img":case"image":case"link":Ze("error",t),Ze("load",t);break;case"details":Ze("toggle",t);break;case"input":Ze("invalid",t),vd(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Ze("invalid",t);break;case"textarea":Ze("invalid",t),xd(t,a.value,a.defaultValue,a.children)}i=a.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||a.suppressHydrationWarning===!0||Tp(t.textContent,i)?(a.popover!=null&&(Ze("beforetoggle",t),Ze("toggle",t)),a.onScroll!=null&&Ze("scroll",t),a.onScrollEnd!=null&&Ze("scrollend",t),a.onClick!=null&&(t.onclick=Ri),t=!0):t=!1,t||_a(e,!0)}function Tn(e){for(Lt=e.return;Lt;)switch(Lt.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:Lt=Lt.return}}function Cs(e){if(e!==Lt)return!1;if(!Ye)return Tn(e),Ye=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||tu(e.type,e.memoizedProps)),i=!i),i&&vt&&_a(e),Tn(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));vt=Gp(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));vt=Gp(e)}else t===27?(t=vt,Na(e.type)?(e=uu,uu=null,vt=e):vt=t):vt=Lt?yi(e.stateNode.nextSibling):null;return!0}function Pa(){vt=Lt=null,Ye=!1}function El(){var e=ga;return e!==null&&(ei===null?ei=e:ei.push.apply(ei,e),ga=null),e}function mr(e){ga===null?ga=[e]:ga.push(e)}var jl=xe(null),Ga=null,Ji=null;function va(e,t,i){Ee(jl,t._currentValue),t._currentValue=i}function ea(e){e._currentValue=jl.current,_e(jl)}function Mn(e,t,i){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===i)break;e=e.return}}function Tl(e,t,i,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var n=r.dependencies;if(n!==null){var C=r.child;n=n.firstContext;e:for(;n!==null;){var H=n;n=r;for(var Q=0;Q<t.length;Q++)if(H.context===t[Q]){n.lanes|=i,H=n.alternate,H!==null&&(H.lanes|=i),Mn(n.return,i,e),a||(C=null);break e}n=H.next}}else if(r.tag===18){if(C=r.return,C===null)throw Error(k(341));C.lanes|=i,n=C.alternate,n!==null&&(n.lanes|=i),Mn(C,i,e),C=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=i,C=r.alternate,C!==null&&(C.lanes|=i),Mn(r.return,i,e),C=r.child,C=C!==null?C.sibling:null):C=r.child;if(C!==null)C.return=r;else for(C=r;C!==null;){if(C===e){C=null;break}if(r=C.sibling,r!==null){r.return=C.return,C=r;break}C=C.return}r=C}}function Ka(e,t,i,a){e=null;for(var r=t,n=!1;r!==null;){if(!n){if((r.flags&524288)!==0)n=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var C=r.alternate;if(C===null)throw Error(k(387));if(C=C.memoizedProps,C!==null){var H=r.type;oi(r.pendingProps.value,C.value)||(e!==null?e.push(H):e=[H])}}else if(r===it.current){if(C=r.alternate,C===null)throw Error(k(387));C.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Ys):e=[Ys])}r=r.return}return e!==null&&Tl(t,e,i,a),t.flags|=262144,e!==null}function An(e){for(e=e.firstContext;e!==null;){if(!oi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ya(e){Ga=e,Ji=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ut(e){return oh(Ga,e)}function Dn(e,t){return Ga===null&&Ya(e),oh(e,t)}function oh(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},Ji===null){if(e===null)throw Error(k(308));Ji=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ji=Ji.next=t;return i}var i_=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},a_=p.unstable_scheduleCallback,s_=p.unstable_NormalPriority,Et={$$typeof:ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ml(){return{controller:new i_,data:new Map,refCount:0}}function gr(e){e.refCount--,e.refCount===0&&a_(s_,function(){e.controller.abort()})}function lh(e,t){if((e.pendingLanes&4194048)!==0){var i=e.transitionTypes;for(i===null&&(i=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];i.indexOf(a)===-1&&i.push(a)}}}var _r=null;function r_(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var vr=null,Al=0,Xa=0,ks=null;function n_(e,t){if(vr===null){var i=vr=[];Al=0,Xa=Pc(),ks={status:"pending",value:void 0,then:function(a){i.push(a)}}}return Al++,t.then(ch,ch),t}function ch(){if(--Al===0&&(_r=null,vr!==null)){ks!==null&&(ks.status="fulfilled");var e=vr;vr=null,Xa=0,ks=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function o_(e,t){var i=[],a={status:"pending",value:null,reason:null,then:function(r){i.push(r)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var r=0;r<i.length;r++)(0,i[r])(t)},function(r){for(a.status="rejected",a.reason=r,r=0;r<i.length;r++)(0,i[r])(void 0)}),a}var uh=ie.S;ie.S=function(e,t){if(ap=Be(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&n_(e,t),_r!==null)for(var i=Fs;i!==null;)lh(i,_r),i=i.next;if(i=e.types,i!==null){for(var a=Fs;a!==null;)lh(a,i),a=a.next;if(Xa!==0){a=_r,a===null&&(a=_r=[]);for(var r=0;r<i.length;r++){var n=i[r];a.indexOf(n)===-1&&a.push(n)}}}uh!==null&&uh(e,t)};var Za=xe(null);function Dl(){var e=Za.current;return e!==null?e:_t.pooledCache}function Rn(e,t){t===null?Ee(Za,Za.current):Ee(Za,t.pool)}function dh(){var e=Dl();return e===null?null:{parent:Et._currentValue,pool:e}}var Es=Error(k(460)),Rl=Error(k(474)),Nn=Error(k(542)),Ln={then:function(){}};function hh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function fh(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(Ri,Ri),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,mh(e),e===void 0&&!("reason"in t)?Error(k(600)):e;default:if(typeof t.status=="string")t.then(Ri,Ri);else{if(e=_t,e!==null&&100<e.shellSuspendCounter)throw Error(k(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=a}},function(a){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,mh(e),e}throw Ja=t,Es}}function Qa(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ja=i,Es):i}}var Ja=null;function ph(){if(Ja===null)throw Error(k(459));var e=Ja;return Ja=null,e}function mh(e){if(e===Es||e===Nn)throw Error(k(483))}var js=null,br=0;function On(e){var t=br;return br+=1,js===null&&(js=[]),fh(js,e,t)}function ba(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zn(e,t){throw t.$$typeof===y?Error(k(525)):(e=Object.prototype.toString.call(t),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function gh(e){function t(de,ne){if(e){var pe=de.deletions;pe===null?(de.deletions=[ne],de.flags|=16):pe.push(ne)}}function i(de,ne){if(!e)return null;for(;ne!==null;)t(de,ne),ne=ne.sibling;return null}function a(de){for(var ne=new Map;de!==null;)de.key===null?ne.set(de.index,de):ne.set(de.key,de),de=de.sibling;return ne}function r(de,ne){return de=Zi(de,ne),de.index=0,de.sibling=null,de}function n(de,ne,pe){return de.index=pe,e?(pe=de.alternate,pe!==null?(pe=pe.index,pe<ne?(de.flags|=2,ne):pe):(de.flags|=134217730,ne)):(de.flags|=1048576,ne)}function C(de){return e&&de.alternate===null&&(de.flags|=134217730),de}function H(de,ne,pe,ve){return ne===null||ne.tag!==6?(ne=wl(pe,de.mode,ve),ne.return=de,ne):(ne=r(ne,pe),ne.return=de,ne)}function Q(de,ne,pe,ve){var Ne=pe.type;return Ne===W?(de=ge(de,ne,pe.props.children,ve,pe.key),ba(de,pe),de):ne!==null&&(ne.elementType===Ne||typeof Ne=="object"&&Ne!==null&&Ne.$$typeof===O&&Qa(Ne)===ne.type)?(ne=r(ne,pe.props),ba(ne,pe),ne.return=de,ne):(ne=kn(pe.type,pe.key,pe.props,null,de.mode,ve),ba(ne,pe),ne.return=de,ne)}function he(de,ne,pe,ve){return ne===null||ne.tag!==4||ne.stateNode.containerInfo!==pe.containerInfo||ne.stateNode.implementation!==pe.implementation?(ne=Sl(pe,de.mode,ve),ne.return=de,ne):(ne=r(ne,pe.children||[]),ne.return=de,ne)}function ge(de,ne,pe,ve,Ne){return ne===null||ne.tag!==7?(ne=Wa(pe,de.mode,ve,Ne),ne.return=de,ne):(ne=r(ne,pe),ne.return=de,ne)}function be(de,ne,pe){if(typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint")return ne=wl(""+ne,de.mode,pe),ne.return=de,ne;if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case M:return pe=kn(ne.type,ne.key,ne.props,null,de.mode,pe),ba(pe,ne),pe.return=de,pe;case q:return ne=Sl(ne,de.mode,pe),ne.return=de,ne;case O:return ne=Qa(ne),be(de,ne,pe)}if(X(ne)||U(ne))return ne=Wa(ne,de.mode,pe,null),ne.return=de,ne;if(typeof ne.then=="function")return be(de,On(ne),pe);if(ne.$$typeof===ee)return be(de,Dn(de,ne),pe);zn(de,ne)}return null}function le(de,ne,pe,ve){var Ne=ne!==null?ne.key:null;if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return Ne!==null?null:H(de,ne,""+pe,ve);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case M:return pe.key===Ne?Q(de,ne,pe,ve):null;case q:return pe.key===Ne?he(de,ne,pe,ve):null;case O:return pe=Qa(pe),le(de,ne,pe,ve)}if(X(pe)||U(pe))return Ne!==null?null:ge(de,ne,pe,ve,null);if(typeof pe.then=="function")return le(de,ne,On(pe),ve);if(pe.$$typeof===ee)return le(de,ne,Dn(de,pe),ve);zn(de,pe)}return null}function me(de,ne,pe,ve,Ne){if(typeof ve=="string"&&ve!==""||typeof ve=="number"||typeof ve=="bigint")return de=de.get(pe)||null,H(ne,de,""+ve,Ne);if(typeof ve=="object"&&ve!==null){switch(ve.$$typeof){case M:return de=de.get(ve.key===null?pe:ve.key)||null,Q(ne,de,ve,Ne);case q:return de=de.get(ve.key===null?pe:ve.key)||null,he(ne,de,ve,Ne);case O:return ve=Qa(ve),me(de,ne,pe,ve,Ne)}if(X(ve)||U(ve))return de=de.get(pe)||null,ge(ne,de,ve,Ne,null);if(typeof ve.then=="function")return me(de,ne,pe,On(ve),Ne);if(ve.$$typeof===ee)return me(de,ne,pe,Dn(ne,ve),Ne);zn(ne,ve)}return null}function Te(de,ne,pe,ve){for(var Ne=null,tt=null,ze=ne,Ie=ne=0,Mt=null;ze!==null&&Ie<pe.length;Ie++){ze.index>Ie?(Mt=ze,ze=null):Mt=ze.sibling;var at=le(de,ze,pe[Ie],ve);if(at===null){ze===null&&(ze=Mt);break}e&&ze&&at.alternate===null&&t(de,ze),ne=n(at,ne,Ie),tt===null?Ne=at:tt.sibling=at,tt=at,ze=Mt}if(Ie===pe.length)return i(de,ze),Ye&&Qi(de,Ie),Ne;if(ze===null){for(;Ie<pe.length;Ie++)ze=be(de,pe[Ie],ve),ze!==null&&(ne=n(ze,ne,Ie),tt===null?Ne=ze:tt.sibling=ze,tt=ze);return Ye&&Qi(de,Ie),Ne}for(ze=a(ze);Ie<pe.length;Ie++)Mt=me(ze,de,Ie,pe[Ie],ve),Mt!==null&&(e&&(at=Mt.alternate,at!==null&&ze.delete(at.key===null?Ie:at.key)),ne=n(Mt,ne,Ie),tt===null?Ne=Mt:tt.sibling=Mt,tt=Mt);return e&&ze.forEach(function(Ha){return t(de,Ha)}),Ye&&Qi(de,Ie),Ne}function Le(de,ne,pe,ve){if(pe==null)throw Error(k(151));for(var Ne=null,tt=null,ze=ne,Ie=ne=0,Mt=null,at=pe.next();ze!==null&&!at.done;Ie++,at=pe.next()){ze.index>Ie?(Mt=ze,ze=null):Mt=ze.sibling;var Ha=le(de,ze,at.value,ve);if(Ha===null){ze===null&&(ze=Mt);break}e&&ze&&Ha.alternate===null&&t(de,ze),ne=n(Ha,ne,Ie),tt===null?Ne=Ha:tt.sibling=Ha,tt=Ha,ze=Mt}if(at.done)return i(de,ze),Ye&&Qi(de,Ie),Ne;if(ze===null){for(;!at.done;Ie++,at=pe.next())at=be(de,at.value,ve),at!==null&&(ne=n(at,ne,Ie),tt===null?Ne=at:tt.sibling=at,tt=at);return Ye&&Qi(de,Ie),Ne}for(ze=a(ze);!at.done;Ie++,at=pe.next())at=me(ze,de,Ie,at.value,ve),at!==null&&(e&&(Mt=at.alternate,Mt!==null&&ze.delete(Mt.key===null?Ie:Mt.key)),ne=n(at,ne,Ie),tt===null?Ne=at:tt.sibling=at,tt=at);return e&&ze.forEach(function(Iv){return t(de,Iv)}),Ye&&Qi(de,Ie),Ne}function Ge(de,ne,pe,ve){if(typeof pe=="object"&&pe!==null&&pe.type===W&&pe.key===null&&pe.props.ref===void 0&&(pe=pe.props.children),typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case M:e:{for(var Ne=pe.key;ne!==null;){if(ne.key===Ne){if(Ne=pe.type,Ne===W){if(ne.tag===7){i(de,ne.sibling),ve=r(ne,pe.props.children),ba(ve,pe),ve.return=de,de=ve;break e}}else if(ne.elementType===Ne||typeof Ne=="object"&&Ne!==null&&Ne.$$typeof===O&&Qa(Ne)===ne.type){i(de,ne.sibling),ve=r(ne,pe.props),ba(ve,pe),ve.return=de,de=ve;break e}i(de,ne);break}else t(de,ne);ne=ne.sibling}pe.type===W?(ve=Wa(pe.props.children,de.mode,ve,pe.key),ba(ve,pe),ve.return=de,de=ve):(ve=kn(pe.type,pe.key,pe.props,null,de.mode,ve),ba(ve,pe),ve.return=de,de=ve)}return C(de);case q:e:{for(Ne=pe.key;ne!==null;){if(ne.key===Ne)if(ne.tag===4&&ne.stateNode.containerInfo===pe.containerInfo&&ne.stateNode.implementation===pe.implementation){i(de,ne.sibling),ve=r(ne,pe.children||[]),ve.return=de,de=ve;break e}else{i(de,ne);break}else t(de,ne);ne=ne.sibling}ve=Sl(pe,de.mode,ve),ve.return=de,de=ve}return C(de);case O:return pe=Qa(pe),Ge(de,ne,pe,ve)}if(X(pe))return Te(de,ne,pe,ve);if(U(pe)){if(Ne=U(pe),typeof Ne!="function")throw Error(k(150));return pe=Ne.call(pe),Le(de,ne,pe,ve)}if(typeof pe.then=="function")return Ge(de,ne,On(pe),ve);if(pe.$$typeof===ee)return Ge(de,ne,Dn(de,pe),ve);zn(de,pe)}return typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint"?(pe=""+pe,ne!==null&&ne.tag===6?(i(de,ne.sibling),ve=r(ne,pe),ve.return=de,de=ve):(i(de,ne),ve=wl(pe,de.mode,ve),ve.return=de,de=ve),C(de)):i(de,ne)}return function(de,ne,pe,ve){try{br=0;var Ne=Ge(de,ne,pe,ve);return js=null,Ne}catch(ze){if(ze===Es||ze===Nn)throw ze;var tt=Zt(29,ze,null,de.mode);return tt.lanes=ve,tt.return=de,tt}finally{}}}var es=gh(!0),_h=gh(!1),xa=!1;function Nl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ll(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wa(e,t,i){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(lt&2)!==0){var r=a.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),a.pending=t,t=Cn(e),eh(e,null,i),t}return Sn(e,a,t,i),Cn(e)}function xr(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,i|=a,t.lanes=i,sd(e,i)}}function Ol(e,t){var i=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,i===a)){var r=null,n=null;if(i=i.firstBaseUpdate,i!==null){do{var C={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};n===null?r=n=C:n=n.next=C,i=i.next}while(i!==null);n===null?r=n=t:n=n.next=t}else r=n=t;i={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:n,shared:a.shared,callbacks:a.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var zl=!1;function yr(){if(zl){var e=ks;if(e!==null)throw e}}function wr(e,t,i,a){zl=!1;var r=e.updateQueue;xa=!1;var n=r.firstBaseUpdate,C=r.lastBaseUpdate,H=r.shared.pending;if(H!==null){r.shared.pending=null;var Q=H,he=Q.next;Q.next=null,C===null?n=he:C.next=he,C=Q;var ge=e.alternate;ge!==null&&(ge=ge.updateQueue,H=ge.lastBaseUpdate,H!==C&&(H===null?ge.firstBaseUpdate=he:H.next=he,ge.lastBaseUpdate=Q))}if(n!==null){var be=r.baseState;C=0,ge=he=Q=null,H=n;do{var le=H.lane&-536870913,me=le!==H.lane;if(me?(et&le)===le:(a&le)===le){le!==0&&le===Xa&&(zl=!0),ge!==null&&(ge=ge.next={lane:0,tag:H.tag,payload:H.payload,callback:null,next:null});e:{var Te=e,Le=H;le=t;var Ge=i;switch(Le.tag){case 1:if(Te=Le.payload,typeof Te=="function"){be=Te.call(Ge,be,le);break e}be=Te;break e;case 3:Te.flags=Te.flags&-65537|128;case 0:if(Te=Le.payload,le=typeof Te=="function"?Te.call(Ge,be,le):Te,le==null)break e;be=S({},be,le);break e;case 2:xa=!0}}le=H.callback,le!==null&&(e.flags|=64,me&&(e.flags|=8192),me=r.callbacks,me===null?r.callbacks=[le]:me.push(le))}else me={lane:le,tag:H.tag,payload:H.payload,callback:H.callback,next:null},ge===null?(he=ge=me,Q=be):ge=ge.next=me,C|=le;if(H=H.next,H===null){if(H=r.shared.pending,H===null)break;me=H,H=me.next,me.next=null,r.lastBaseUpdate=me,r.shared.pending=null}}while(!0);ge===null&&(Q=be),r.baseState=Q,r.firstBaseUpdate=he,r.lastBaseUpdate=ge,n===null&&(r.shared.lanes=0),Ma|=C,e.lanes=C,e.memoizedState=be}}function vh(e,t){if(typeof e!="function")throw Error(k(191,e));e.call(t)}function bh(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)vh(i[e],t)}var Sa=xe(null),Bn=xe(0);function xh(e,t){e=ra,Ee(Bn,e),Ee(Sa,t),ra=e|t.baseLanes}function Bl(){Ee(Bn,ra),Ee(Sa,Sa.current)}function Hl(){ra=Bn.current,_e(Sa),_e(Bn)}var $t=xe(null),Wt=null;function Ca(e){var t=e.alternate;Ee(It,It.current&1),Ee($t,e),Wt===null&&(t===null||Sa.current!==null||t.memoizedState!==null)&&(Wt=e)}function Ul(e){Ee(It,It.current),Ee($t,e),Wt===null&&(Wt=e)}function yh(e){e.tag===22?(Ee(It,It.current),Ee($t,e),Wt===null&&(Wt=e)):ka()}function ka(){Ee(It,It.current),Ee($t,$t.current)}function li(e){_e($t),Wt===e&&(Wt=null),_e(It)}var It=xe(0);function Sr(e,t){Ee($t,$t.current),Ee(It,t)}function $l(e){_e(It),_e($t),Wt===e&&(Wt=null)}function Hn(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||lu(i)||cu(i)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ta=0,Pe=null,gt=null,jt=null,Un=!1,Ts=!1,ts=!1,$n=0,Cr=0,Ms=null,l_=0;function wt(){throw Error(k(321))}function Il(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!oi(e[i],t[i]))return!1;return!0}function ql(e,t,i,a,r,n){return ta=n,Pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ie.H=e===null||e.memoizedState===null?rf:nf,ts=!1,n=i(a,r),ts=!1,Ts&&(n=Sh(t,i,a,r)),wh(e),n}function wh(e){ie.H=Gn;var t=gt!==null&&gt.next!==null;if(ta=0,jt=gt=Pe=null,Un=!1,Cr=0,Ms=null,t)throw Error(k(300));e===null||Tt||(e=e.dependencies,e!==null&&An(e)&&(Tt=!0))}function Sh(e,t,i,a){Pe=e;var r=0;do{if(Ts&&(Ms=null),Cr=0,Ts=!1,25<=r)throw Error(k(301));if(r+=1,jt=gt=null,e.updateQueue!=null){var n=e.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}ie.H=g_,n=t(i,a)}while(Ts);return n}function c_(){var e=ie.H,t=e.useState()[0];return t=typeof t.then=="function"?kr(t):t,e=e.useState()[0],(gt!==null?gt.memoizedState:null)!==e&&(Pe.flags|=1024),t}function Fl(){var e=$n!==0;return $n=0,e}function Vl(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function Wl(e){if(Un){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Un=!1}ta=0,jt=gt=Pe=null,Ts=!1,Cr=$n=0,Ms=null}function Gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jt===null?Pe.memoizedState=jt=e:jt=jt.next=e,jt}function kt(){if(gt===null){var e=Pe.alternate;e=e!==null?e.memoizedState:null}else e=gt.next;var t=jt===null?Pe.memoizedState:jt.next;if(t!==null)jt=t,gt=e;else{if(e===null)throw Pe.alternate===null?Error(k(467)):Error(k(310));gt=e,e={memoizedState:gt.memoizedState,baseState:gt.baseState,baseQueue:gt.baseQueue,queue:gt.queue,next:null},jt===null?Pe.memoizedState=jt=e:jt=jt.next=e}return jt}function In(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function kr(e){var t=Cr;return Cr+=1,Ms===null&&(Ms=[]),e=fh(Ms,e,t),t=Pe,(jt===null?t.memoizedState:jt.next)===null&&(t=t.alternate,ie.H=t===null||t.memoizedState===null?rf:nf),e}function qn(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return kr(e);if(e.$$typeof===J)return;if(e.$$typeof===ee)return Ut(e)}throw Error(k(438,String(e)))}function Pl(e){var t=null,i=Pe.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var a=Pe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=In(),Pe.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),a=0;a<e;a++)i[a]=ae;return t.index++,i}function ia(e,t){return typeof t=="function"?t(e):t}function Fn(e){var t=kt();return Gl(t,gt,e)}function Gl(e,t,i){var a=e.queue;if(a===null)throw Error(k(311));a.lastRenderedReducer=i;var r=e.baseQueue,n=a.pending;if(n!==null){if(r!==null){var C=r.next;r.next=n.next,n.next=C}t.baseQueue=r=n,a.pending=null}if(n=e.baseState,r===null)e.memoizedState=n;else{t=r.next;var H=C=null,Q=null,he=t,ge=!1;do{var be=he.lane&-536870913;if(be!==he.lane?(et&be)===be:(ta&be)===be){var le=he.revertLane;if(le===0)Q!==null&&(Q=Q.next={lane:0,revertLane:0,gesture:null,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),be===Xa&&(ge=!0);else if((ta&le)===le){he=he.next,le===Xa&&(ge=!0);continue}else be={lane:0,revertLane:he.revertLane,gesture:null,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null},Q===null?(H=Q=be,C=n):Q=Q.next=be,Pe.lanes|=le,Ma|=le;be=he.action,ts&&i(n,be),n=he.hasEagerState?he.eagerState:i(n,be)}else le={lane:be,revertLane:he.revertLane,gesture:he.gesture,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null},Q===null?(H=Q=le,C=n):Q=Q.next=le,Pe.lanes|=be,Ma|=be;he=he.next}while(he!==null&&he!==t);if(Q===null?C=n:Q.next=H,!oi(n,e.memoizedState)&&(Tt=!0,ge&&(i=ks,i!==null)))throw i;e.memoizedState=n,e.baseState=C,e.baseQueue=Q,a.lastRenderedState=n}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Kl(e){var t=kt(),i=t.queue;if(i===null)throw Error(k(311));i.lastRenderedReducer=e;var a=i.dispatch,r=i.pending,n=t.memoizedState;if(r!==null){i.pending=null;var C=r=r.next;do n=e(n,C.action),C=C.next;while(C!==r);oi(n,t.memoizedState)||(Tt=!0),t.memoizedState=n,t.baseQueue===null&&(t.baseState=n),i.lastRenderedState=n}return[n,a]}function Ch(e,t,i){var a=Pe,r=kt(),n=Ye;if(n){if(i===void 0)throw Error(k(407));i=i()}else i=t();var C=!oi((gt||r).memoizedState,i);if(C&&(r.memoizedState=i,Tt=!0),r=r.queue,Zl(jh.bind(null,a,r,e),[e]),e=r.getSnapshot!==t||C||jt!==null&&(jt.memoizedState.tag&1)!==0,As(e?9:8,{destroy:void 0},Eh.bind(null,a,r,i,t),null),e){if(a.flags|=2048,_t===null)throw Error(k(349));n||(ta&127)!==0||kh(a,t,i)}return i}function kh(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=Pe.updateQueue,t===null?(t=In(),Pe.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function Eh(e,t,i,a){t.value=i,t.getSnapshot=a,Th(t)&&Mh(e)}function jh(e,t,i){return i(function(){Th(t)&&Mh(e)})}function Th(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!oi(e,i)}catch{return!0}}function Mh(e){var t=Va(e,2);t!==null&&ti(t,e,2)}function Yl(e){var t=Gt();if(typeof e=="function"){var i=e;if(e=i(),ts){Ci(!0);try{i()}finally{Ci(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:e},t}function Ah(e,t,i,a){return e.baseState=i,Gl(e,gt,typeof a=="function"?a:ia)}function u_(e,t,i,a,r){if(Pn(e))throw Error(k(485));if(e=t.action,e!==null){var n={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(C){n.listeners.push(C)}};ie.T!==null?i(!0):n.isTransition=!1,a(n),i=t.pending,i===null?(n.next=t.pending=n,Dh(t,n)):(n.next=i.next,t.pending=i.next=n)}}function Dh(e,t){var i=t.action,a=t.payload,r=e.state;if(t.isTransition){var n=ie.T,C={};C.types=n!==null?n.types:null,ie.T=C;try{var H=i(r,a),Q=ie.S;Q!==null&&Q(C,H),Rh(e,t,H)}catch(he){Xl(e,t,he)}finally{n!==null&&C.types!==null&&(n.types=C.types),ie.T=n}}else try{n=i(r,a),Rh(e,t,n)}catch(he){Xl(e,t,he)}}function Rh(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(a){Nh(e,t,a)},function(a){return Xl(e,t,a)}):Nh(e,t,i)}function Nh(e,t,i){t.status="fulfilled",t.value=i,Lh(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,Dh(e,i)))}function Xl(e,t,i){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=i,Lh(t),t=t.next;while(t!==a)}e.action=null}function Lh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Oh(e,t){return t}function zh(e,t){if(Ye){var i=_t.formState;if(i!==null){e:{var a=Pe;if(Ye){if(vt){t:{for(var r=vt,n=bi;r.nodeType!==8;){if(!n){r=null;break t}if(r=yi(r.nextSibling),r===null){r=null;break t}}n=r.data,r=n==="F!"||n==="F"?r:null}if(r){vt=yi(r.nextSibling),a=r.data==="F!";break e}}_a(a)}a=!1}a&&(t=i[0])}}return i=Gt(),i.memoizedState=i.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oh,lastRenderedState:t},i.queue=a,i=tf.bind(null,Pe,a),a.dispatch=i,a=Yl(!1),n=ic.bind(null,Pe,!1,a.queue),a=Gt(),r={state:t,dispatch:null,action:e,pending:null},a.queue=r,i=u_.bind(null,Pe,r,n,i),r.dispatch=i,a.memoizedState=e,[t,i,!1]}function Bh(e){var t=kt();return Hh(t,gt,e)}function Hh(e,t,i){if(t=Gl(e,t,Oh)[0],e=Fn(ia)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=kr(t)}catch(C){throw C===Es?Nn:C}else a=t;t=kt();var r=t.queue,n=r.dispatch;return i!==t.memoizedState&&(Pe.flags|=2048,As(9,{destroy:void 0},d_.bind(null,r,i),null)),[a,n,e]}function d_(e,t){e.action=t}function Uh(e){var t=kt(),i=gt;if(i!==null)return Hh(t,i,e);kt(),t=t.memoizedState,i=kt();var a=i.queue.dispatch;return i.memoizedState=e,[t,a,!1]}function As(e,t,i,a){return e={tag:e,create:i,deps:a,inst:t,next:null},t=Pe.updateQueue,t===null&&(t=In(),Pe.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(a=i.next,i.next=e,e.next=a,t.lastEffect=e),e}function $h(){return kt().memoizedState}function Vn(e,t,i,a){var r=Gt();Pe.flags|=e,r.memoizedState=As(1|t,{destroy:void 0},i,a===void 0?null:a)}function Wn(e,t,i,a){var r=kt();a=a===void 0?null:a;var n=r.memoizedState.inst;gt!==null&&a!==null&&Il(a,gt.memoizedState.deps)?r.memoizedState=As(t,n,i,a):(Pe.flags|=e,r.memoizedState=As(1|t,n,i,a))}function Ih(e,t){Vn(8390656,8,e,t)}function Zl(e,t){Wn(2048,8,e,t)}function h_(e){Pe.flags|=4;var t=Pe.updateQueue;if(t===null)t=In(),Pe.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function qh(e){var t=kt().memoizedState;return h_({ref:t,nextImpl:e}),function(){if((lt&2)!==0)throw Error(k(440));return t.impl.apply(void 0,arguments)}}function Fh(e,t){return Wn(4,2,e,t)}function Vh(e,t){return Wn(4,4,e,t)}function Wh(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ph(e,t,i){i=i!=null?i.concat([e]):null,Wn(4,4,Wh.bind(null,t,e),i)}function Ql(){}function Gh(e,t){var i=kt();t=t===void 0?null:t;var a=i.memoizedState;return t!==null&&Il(t,a[1])?a[0]:(i.memoizedState=[e,t],e)}function Kh(e,t){var i=kt();t=t===void 0?null:t;var a=i.memoizedState;if(t!==null&&Il(t,a[1]))return a[0];if(a=e(),ts){Ci(!0);try{e()}finally{Ci(!1)}}return i.memoizedState=[a,t],a}function Jl(e,t,i){return i===void 0||(ta&1073741824)!==0&&(et&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=rp(),Pe.lanes|=e,Ma|=e,i)}function Yh(e,t,i,a){return oi(i,t)?i:Sa.current!==null?(e=Jl(e,i,a),oi(e,t)||(Tt=!0),e):(ta&106)===0||(ta&1073741824)!==0&&(et&261930)===0?(Tt=!0,e.memoizedState=i):(e=rp(),Pe.lanes|=e,Ma|=e,t)}function Xh(e,t,i,a,r){var n=ce.p;ce.p=n!==0&&8>n?n:8;var C=ie.T,H={};H.types=C!==null?C.types:null,ie.T=H,ic(e,!1,t,i);try{var Q=r(),he=ie.S;if(he!==null&&he(H,Q),Q!==null&&typeof Q=="object"&&typeof Q.then=="function"){var ge=o_(Q,a);Er(e,t,ge,hi(e))}else Er(e,t,a,hi(e))}catch(be){Er(e,t,{then:function(){},status:"rejected",reason:be},hi())}finally{ce.p=n,C!==null&&H.types!==null&&(C.types=H.types),ie.T=C}}function f_(){}function ec(e,t,i,a){if(e.tag!==5)throw Error(k(476));var r=Zh(e).queue;Xh(e,r,t,P,i===null?f_:function(){return Qh(e),i(a)})}function Zh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:P,baseState:P,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:P},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Qh(e){var t=Zh(e);t.next===null&&(t=e.alternate.memoizedState),Er(e,t.next.queue,{},hi())}function tc(){return Ut(Ys)}function Jh(){return kt().memoizedState}function ef(){return kt().memoizedState}function p_(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=hi();e=ya(i);var a=wa(t,e,i);a!==null&&(ti(a,t,i),xr(a,t,i)),t={cache:Ml()},e.payload=t;return}t=t.return}}function m_(e,t,i){var a=hi();i={lane:a,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Pn(e)?af(t,i):(i=xl(e,t,i,a),i!==null&&(ti(i,e,a),sf(i,t,a)))}function tf(e,t,i){var a=hi();Er(e,t,i,a)}function Er(e,t,i,a){var r={lane:a,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Pn(e))af(t,r);else{var n=e.alternate;if(e.lanes===0&&(n===null||n.lanes===0)&&(n=t.lastRenderedReducer,n!==null))try{var C=t.lastRenderedState,H=n(C,i);if(r.hasEagerState=!0,r.eagerState=H,oi(H,C))return Sn(e,t,r,0),_t===null&&wn(),!1}catch{}finally{}if(i=xl(e,t,r,a),i!==null)return ti(i,e,a),sf(i,t,a),!0}return!1}function ic(e,t,i,a){if(a={lane:2,revertLane:Pc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Pn(e)){if(t)throw Error(k(479))}else t=xl(e,i,a,2),t!==null&&ti(t,e,2)}function Pn(e){var t=e.alternate;return e===Pe||t!==null&&t===Pe}function af(e,t){Ts=Un=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function sf(e,t,i){if((i&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,i|=a,t.lanes=i,sd(e,i)}}var Gn={readContext:Ut,use:qn,useCallback:wt,useContext:wt,useEffect:wt,useImperativeHandle:wt,useLayoutEffect:wt,useInsertionEffect:wt,useMemo:wt,useReducer:wt,useRef:wt,useState:wt,useDebugValue:wt,useDeferredValue:wt,useTransition:wt,useSyncExternalStore:wt,useId:wt,useHostTransitionStatus:wt,useFormState:wt,useActionState:wt,useOptimistic:wt,useMemoCache:wt,useCacheRefresh:wt,useEffectEvent:wt},rf={readContext:Ut,use:qn,useCallback:function(e,t){return Gt().memoizedState=[e,t===void 0?null:t],e},useContext:Ut,useEffect:Ih,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,Vn(4194308,4,Wh.bind(null,t,e),i)},useLayoutEffect:function(e,t){return Vn(4194308,4,e,t)},useInsertionEffect:function(e,t){Vn(4,2,e,t)},useMemo:function(e,t){var i=Gt();t=t===void 0?null:t;var a=e();if(ts){Ci(!0);try{e()}finally{Ci(!1)}}return i.memoizedState=[a,t],a},useReducer:function(e,t,i){var a=Gt();if(i!==void 0){var r=i(t);if(ts){Ci(!0);try{i(t)}finally{Ci(!1)}}}else r=t;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=m_.bind(null,Pe,e),[a.memoizedState,e]},useRef:function(e){var t=Gt();return e={current:e},t.memoizedState=e},useState:function(e){e=Yl(e);var t=e.queue,i=tf.bind(null,Pe,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:Ql,useDeferredValue:function(e,t){var i=Gt();return Jl(i,e,t)},useTransition:function(){var e=Yl(!1);return e=Xh.bind(null,Pe,e.queue,!0,!1),Gt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var a=Pe,r=Gt();if(Ye){if(i===void 0)throw Error(k(407));i=i()}else{if(i=t(),_t===null)throw Error(k(349));(et&127)!==0||kh(a,t,i)}r.memoizedState=i;var n={value:i,getSnapshot:t};return r.queue=n,Ih(jh.bind(null,a,n,e),[e]),a.flags|=2048,As(9,{destroy:void 0},Eh.bind(null,a,n,i,t),null),i},useId:function(){var e=Gt(),t=_t.identifierPrefix;if(Ye){var i=Li,a=Ni;i=(a&~(1<<32-ri(a)-1)).toString(32)+i,t="_"+t+"R_"+i,i=$n++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=l_++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:tc,useFormState:zh,useActionState:zh,useOptimistic:function(e){var t=Gt();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=ic.bind(null,Pe,!0,i),i.dispatch=t,[e,t]},useMemoCache:Pl,useCacheRefresh:function(){return Gt().memoizedState=p_.bind(null,Pe)},useEffectEvent:function(e){var t=Gt(),i={impl:e};return t.memoizedState=i,function(){if((lt&2)!==0)throw Error(k(440));return i.impl.apply(void 0,arguments)}}},nf={readContext:Ut,use:qn,useCallback:Gh,useContext:Ut,useEffect:Zl,useImperativeHandle:Ph,useInsertionEffect:Fh,useLayoutEffect:Vh,useMemo:Kh,useReducer:Fn,useRef:$h,useState:function(){return Fn(ia)},useDebugValue:Ql,useDeferredValue:function(e,t){var i=kt();return Yh(i,gt.memoizedState,e,t)},useTransition:function(){var e=Fn(ia)[0],t=kt().memoizedState;return[typeof e=="boolean"?e:kr(e),t]},useSyncExternalStore:Ch,useId:Jh,useHostTransitionStatus:tc,useFormState:Bh,useActionState:Bh,useOptimistic:function(e,t){var i=kt();return Ah(i,gt,e,t)},useMemoCache:Pl,useCacheRefresh:ef,useEffectEvent:qh},g_={readContext:Ut,use:qn,useCallback:Gh,useContext:Ut,useEffect:Zl,useImperativeHandle:Ph,useInsertionEffect:Fh,useLayoutEffect:Vh,useMemo:Kh,useReducer:Kl,useRef:$h,useState:function(){return Kl(ia)},useDebugValue:Ql,useDeferredValue:function(e,t){var i=kt();return gt===null?Jl(i,e,t):Yh(i,gt.memoizedState,e,t)},useTransition:function(){var e=Kl(ia)[0],t=kt().memoizedState;return[typeof e=="boolean"?e:kr(e),t]},useSyncExternalStore:Ch,useId:Jh,useHostTransitionStatus:tc,useFormState:Uh,useActionState:Uh,useOptimistic:function(e,t){var i=kt();return gt!==null?Ah(i,gt,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:Pl,useCacheRefresh:ef,useEffectEvent:qh};function ac(e,t,i,a){t=e.memoizedState,i=i(a,t),i=i==null?t:S({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var sc={enqueueSetState:function(e,t,i){e=e._reactInternals;var a=hi(),r=ya(a);r.payload=t,i!=null&&(r.callback=i),t=wa(e,r,a),t!==null&&(ti(t,e,a),xr(t,e,a))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var a=hi(),r=ya(a);r.tag=1,r.payload=t,i!=null&&(r.callback=i),t=wa(e,r,a),t!==null&&(ti(t,e,a),xr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=hi(),a=ya(i);a.tag=2,t!=null&&(a.callback=t),t=wa(e,a,i),t!==null&&(ti(t,e,i),xr(t,e,i))}};function of(e,t,i,a,r,n,C){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,n,C):t.prototype&&t.prototype.isPureReactComponent?!hr(i,a)||!hr(r,n):!0}function lf(e,t,i,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,a),t.state!==e&&sc.enqueueReplaceState(t,t.state,null)}function is(e,t){var i=t;if("ref"in t){i={};for(var a in t)a!=="ref"&&(i[a]=t[a])}if(e=e.defaultProps){i===t&&(i=S({},i));for(var r in e)i[r]===void 0&&(i[r]=e[r])}return i}function cf(e){yn(e)}function uf(e){console.error(e)}function df(e){yn(e)}function Kn(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function hf(e,t,i){try{var a=e.onCaughtError;a(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function rc(e,t,i){return i=ya(i),i.tag=3,i.payload={element:null},i.callback=function(){Kn(e,t)},i}function ff(e){return e=ya(e),e.tag=3,e}function pf(e,t,i,a){var r=i.type.getDerivedStateFromError;if(typeof r=="function"){var n=a.value;e.payload=function(){return r(n)},e.callback=function(){hf(t,i,a)}}var C=i.stateNode;C!==null&&typeof C.componentDidCatch=="function"&&(e.callback=function(){hf(t,i,a),typeof r!="function"&&(Aa===null?Aa=new Set([this]):Aa.add(this));var H=a.stack;this.componentDidCatch(a.value,{componentStack:H!==null?H:""})})}function __(e,t,i,a,r){if(i.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=i.alternate,t!==null&&Ka(t,i,r,!0),i=$t.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Wt===null?go():i.alternate===null&&St===0&&(St=3),i.flags&=-257,i.flags|=65536,i.lanes=r,a===Ln?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([a]):t.add(a),Fc(e,a,r)),!1;case 22:return i.flags|=65536,a===Ln?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([a]):i.add(a)),Fc(e,a,r)),!1}throw Error(k(435,i.tag))}return Fc(e,a,r),go(),!1}if(Ye)return t=$t.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,a!==kl&&(e=Error(k(422),{cause:a}),mr(gi(e,i)))):(a!==kl&&(t=Error(k(423),{cause:a}),mr(gi(t,i))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=gi(a,i),r=rc(e.stateNode,a,r),Ol(e,r),St!==4&&(St=2)),!1;var n=Error(k(520),{cause:a});if(n=gi(n,i),Lr===null?Lr=[n]:Lr.push(n),St!==4&&(St=2),t===null)return!0;a=gi(a,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=r&-r,i.lanes|=e,e=rc(i.stateNode,a,e),Ol(i,e),!1;case 1:if(t=i.type,n=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(Aa===null||!Aa.has(n))))return i.flags|=65536,r&=-r,i.lanes|=r,r=ff(r),pf(r,e,i,a),Ol(i,r),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var nc=Error(k(461)),Tt=!1;function At(e,t,i,a){t.child=e===null?_h(t,null,i,a):es(t,e.child,i,a)}function mf(e,t,i,a,r){i=i.render;var n=t.ref;if("ref"in a){var C={};for(var H in a)H!=="ref"&&(C[H]=a[H])}else C=a;return Ya(t),a=ql(e,t,i,C,n,r),H=Fl(),e!==null&&!Tt?(Vl(e,t,r),aa(e,t,r)):(Ye&&H&&jn(t),t.flags|=1,At(e,t,a,r),t.child)}function gf(e,t,i,a,r){if(e===null){var n=i.type;return typeof n=="function"&&!yl(n)&&n.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=n,_f(e,t,n,a,r)):(e=kn(i.type,null,a,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(n=e.child,!pc(e,r)){var C=n.memoizedProps;if(i=i.compare,i=i!==null?i:hr,i(C,a)&&e.ref===t.ref)return aa(e,t,r)}return t.flags|=1,e=Zi(n,a),e.ref=t.ref,e.return=t,t.child=e}function _f(e,t,i,a,r){if(e!==null){var n=e.memoizedProps;if(hr(n,a)&&e.ref===t.ref)if(Tt=!1,t.pendingProps=a=n,pc(e,r))(e.flags&131072)!==0&&(Tt=!0);else return t.lanes=e.lanes,aa(e,t,r)}return oc(e,t,i,a,r)}function vf(e,t,i,a){var r=a.children,n=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(n=n!==null?n.baseLanes|i:i,e!==null){for(a=t.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~n}else a=0,t.child=null;return bf(e,t,n,i,a)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Rn(t,n!==null?n.cachePool:null),n!==null?xh(t,n):Bl(),yh(t);else return a=t.lanes=536870912,bf(e,t,n!==null?n.baseLanes|i:i,i,a)}else n!==null?(Rn(t,n.cachePool),xh(t,n),ka(),t.memoizedState=null):(e!==null&&Rn(t,null),Bl(),ka());return At(e,t,r,i),t.child}function jr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function bf(e,t,i,a,r){var n=Dl();return n=n===null?null:{parent:Et._currentValue,pool:n},t.memoizedState={baseLanes:i,cachePool:n},e!==null&&Rn(t,null),Bl(),yh(t),e!==null&&Ka(e,t,a,!0),t.childLanes=r,null}function Yn(e,t){return t=Xn({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function xf(e,t,i){return es(t,e.child,null,i),e=Yn(t,t.pendingProps),e.flags|=2,li(t),t.memoizedState=null,e}function v_(e,t,i){var a=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ye){if(a.mode==="hidden")return e=Yn(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},jr(null,e);if(Ul(t),(e=vt)?(e=Pp(e,bi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ni,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},i=ih(e),i.return=t,t.child=i,Lt=t,vt=null)):e=null,e===null)throw _a(t);return t.lanes=536870912,null}return Yn(t,a)}var n=e.memoizedState;if(n!==null){var C=n.dehydrated;if(Ul(t),r)if(t.flags&256)t.flags&=-257,t=xf(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(k(558));else if(Tt||Ka(e,t,i,!1),r=(i&e.childLanes)!==0,Tt||r){if(Sa.current===null){if(a=_t,a!==null&&(C=rd(a,i),C!==0&&C!==n.retryLane))throw n.retryLane=C,Va(e,C),ti(a,e,C),nc;go()}t=xf(e,t,i)}else e=n.treeContext,vt=yi(C.nextSibling),Lt=t,Ye=!0,ga=null,bi=!1,e!==null&&rh(t,e),t=Yn(t,a),t.flags|=134221824;return t}return e=Zi(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ds(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(k(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function oc(e,t,i,a,r){return Ya(t),i=ql(e,t,i,a,void 0,r),a=Fl(),e!==null&&!Tt?(Vl(e,t,r),aa(e,t,r)):(Ye&&a&&jn(t),t.flags|=1,At(e,t,i,r),t.child)}function yf(e,t,i,a,r,n){return Ya(t),t.updateQueue=null,i=Sh(t,a,i,r),wh(e),a=Fl(),e!==null&&!Tt?(Vl(e,t,n),aa(e,t,n)):(Ye&&a&&jn(t),t.flags|=1,At(e,t,i,n),t.child)}function wf(e,t,i,a,r){if(Ya(t),t.stateNode===null){var n=ys,C=i.contextType;typeof C=="object"&&C!==null&&(n=Ut(C)),n=new i(a,n),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=sc,t.stateNode=n,n._reactInternals=t,n=t.stateNode,n.props=a,n.state=t.memoizedState,n.refs={},Nl(t),C=i.contextType,n.context=typeof C=="object"&&C!==null?Ut(C):ys,n.state=t.memoizedState,C=i.getDerivedStateFromProps,typeof C=="function"&&(ac(t,i,C,a),n.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(C=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),C!==n.state&&sc.enqueueReplaceState(n,n.state,null),wr(t,a,n,r),yr(),n.state=t.memoizedState),typeof n.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){n=t.stateNode;var H=t.memoizedProps,Q=is(i,H);n.props=Q;var he=n.context,ge=i.contextType;C=ys,typeof ge=="object"&&ge!==null&&(C=Ut(ge));var be=i.getDerivedStateFromProps;ge=typeof be=="function"||typeof n.getSnapshotBeforeUpdate=="function",H=t.pendingProps!==H,ge||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(H||he!==C)&&lf(t,n,a,C),xa=!1;var le=t.memoizedState;n.state=le,wr(t,a,n,r),yr(),he=t.memoizedState,H||le!==he||xa?(typeof be=="function"&&(ac(t,i,be,a),he=t.memoizedState),(Q=xa||of(t,i,Q,a,le,he,C))?(ge||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(t.flags|=4194308)):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=he),n.props=a,n.state=he,n.context=C,a=Q):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{n=t.stateNode,Ll(e,t),C=t.memoizedProps,ge=is(i,C),n.props=ge,be=t.pendingProps,le=n.context,he=i.contextType,Q=ys,typeof he=="object"&&he!==null&&(Q=Ut(he)),H=i.getDerivedStateFromProps,(he=typeof H=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(C!==be||le!==Q)&&lf(t,n,a,Q),xa=!1,le=t.memoizedState,n.state=le,wr(t,a,n,r),yr();var me=t.memoizedState;C!==be||le!==me||xa||e!==null&&e.dependencies!==null&&An(e.dependencies)?(typeof H=="function"&&(ac(t,i,H,a),me=t.memoizedState),(ge=xa||of(t,i,ge,a,le,me,Q)||e!==null&&e.dependencies!==null&&An(e.dependencies))?(he||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(a,me,Q),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(a,me,Q)),typeof n.componentDidUpdate=="function"&&(t.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof n.componentDidUpdate!="function"||C===e.memoizedProps&&le===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||C===e.memoizedProps&&le===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=me),n.props=a,n.state=me,n.context=Q,a=ge):(typeof n.componentDidUpdate!="function"||C===e.memoizedProps&&le===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||C===e.memoizedProps&&le===e.memoizedState||(t.flags|=1024),a=!1)}return n=a,Ds(e,t),a=(t.flags&128)!==0,n||a?(n=t.stateNode,i=a&&typeof i.getDerivedStateFromError!="function"?null:n.render(),t.flags|=1,e!==null&&a?(t.child=es(t,e.child,null,r),t.child=es(t,null,i,r)):At(e,t,i,r),t.memoizedState=n.state,e=t.child):e=aa(e,t,r),e}function Sf(e,t,i,a){return Pa(),t.flags|=256,At(e,t,i,a),t.child}var lc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function cc(e){return{baseLanes:e,cachePool:dh()}}function uc(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=di),e}function Cf(e,t,i){var a=t.pendingProps,r=!1,n=(t.flags&128)!==0,C;if((C=n)||(C=e!==null&&e.memoizedState===null?!1:(It.current&2)!==0),C&&(r=!0,t.flags&=-129),C=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ye){if(r?Ca(t):ka(),(e=vt)?(e=Pp(e,bi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ni,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},i=ih(e),i.return=t,t.child=i,Lt=t,vt=null)):e=null,e===null)throw _a(t);return cu(e)?t.lanes=32:t.lanes=536870912,null}return n=a.children,a=a.fallback,r?(ka(),r=t.mode,n=Xn({mode:"hidden",children:n},r),a=Wa(a,r,i,null),n.return=t,a.return=t,n.sibling=a,t.child=n,a=t.child,a.memoizedState=cc(i),a.childLanes=uc(e,C,i),t.memoizedState=lc,jr(null,a)):(Ca(t),dc(t,n))}var H=e.memoizedState;if(H!==null){var Q=H.dehydrated;if(Q!==null)return b_(e,t,n,C,a,Q,H,i)}return r?(ka(),r=a.fallback,n=t.mode,H=e.child,Q=H.sibling,a=Zi(H,{mode:"hidden",children:a.children}),a.subtreeFlags=H.subtreeFlags&1206910976,Q!==null?r=Zi(Q,r):(r=Wa(r,n,i,null),r.flags|=2),r.return=t,a.return=t,a.sibling=r,t.child=a,jr(null,a),a=t.child,r=e.child.memoizedState,r===null?r=cc(i):(n=r.cachePool,n!==null?(H=Et._currentValue,n=n.parent!==H?{parent:H,pool:H}:n):n=dh(),r={baseLanes:r.baseLanes|i,cachePool:n}),a.memoizedState=r,a.childLanes=uc(e,C,i),t.memoizedState=lc,jr(e.child,a)):(Ca(t),i=e.child,e=i.sibling,i=Zi(i,{mode:"visible",children:a.children}),i.return=t,i.sibling=null,e!==null&&(C=t.deletions,C===null?(t.deletions=[e],t.flags|=16):C.push(e)),t.child=i,t.memoizedState=null,i)}function dc(e,t){return t=Xn({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Xn(e,t){return e=Zt(22,e,null,t),e.lanes=0,e}function Zn(e,t,i){return es(t,e.child,null,i),e=dc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function b_(e,t,i,a,r,n,C,H){if(i)return t.flags&256?(Ca(t),t.flags&=-257,Zn(e,t,H)):t.memoizedState!==null?(ka(),t.child=e.child,t.flags|=128,null):(ka(),n=r.fallback,C=t.mode,r=Xn({mode:"visible",children:r.children},C),n=Wa(n,C,H,null),n.flags|=2,r.return=t,n.return=t,r.sibling=n,t.child=r,es(t,e.child,null,H),r=t.child,r.memoizedState=cc(H),r.childLanes=uc(e,a,H),t.memoizedState=lc,jr(null,r));if(Ca(t),cu(n)){if(a=n.nextSibling&&n.nextSibling.dataset,a)var Q=a.dgst;return a=Q,a!==""&&(r=Error(k(419)),r.stack="",r.digest=a,mr({value:r,source:null,stack:null})),Zn(e,t,H)}if(Tt||Ka(e,t,H,!1),a=(H&e.childLanes)!==0,Tt||a){if(Sa.current!==null)return Zn(e,t,H);if(a=_t,a!==null&&(r=rd(a,H),r!==0&&r!==C.retryLane))throw C.retryLane=r,Va(e,r),ti(a,e,r),nc;return lu(n)||go(),Zn(e,t,H)}return lu(n)?(t.flags|=192,t.child=e.child,null):(e=C.treeContext,vt=yi(n.nextSibling),Lt=t,Ye=!0,ga=null,bi=!1,e!==null&&rh(t,e),t=dc(t,r.children),t.flags|=134221824,t)}function kf(e,t,i){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Mn(e.return,t,i)}function Ef(e){for(var t=null;e!==null;){var i=e.alternate;i!==null&&Hn(i)===null&&(t=e),e=e.sibling}return t}function Qn(e,t,i,a,r,n){var C=e.memoizedState;C===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:i,tailMode:r,treeForkCount:n}:(C.isBackwards=t,C.rendering=null,C.renderingStartTime=0,C.last=a,C.tail=i,C.tailMode=r,C.treeForkCount=n)}function hc(e){var t=e.child;for(e.child=null;t!==null;){var i=t.sibling;t.sibling=e.child,e.child=t,t=i}}function fc(e,t,i){var a=t.pendingProps,r=a.revealOrder,n=a.tail;a=a.children;var C=It.current;if(t.flags&128)return Sr(t,C),null;var H=(C&2)!==0;if(H?(C=C&1|2,t.flags|=128):C&=1,Sr(t,C),r==="backwards"&&e!==null?(hc(e),At(e,t,a,i),hc(e)):At(e,t,a,i),a=Ye?pr:0,!H&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&kf(e,i,t);else if(e.tag===19)kf(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":i=Ef(t.child),i===null?(r=t.child,t.child=null):(r=i.sibling,i.sibling=null,hc(t)),Qn(t,!0,r,null,n,a);break;case"unstable_legacy-backwards":for(i=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Hn(e)===null){t.child=r;break}e=r.sibling,r.sibling=i,i=r,r=e}Qn(t,!0,i,null,n,a);break;case"together":Qn(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:i=Ef(t.child),i===null?(r=t.child,t.child=null):(r=i.sibling,i.sibling=null),Qn(t,!1,r,i,n,a)}return t.child}function jf(e,t,i){var a=t.pendingProps;return va(t,t.type,a.value),At(e,t,a.children,i),t.child}function aa(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),Ma|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(Ka(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(k(153));if(t.child!==null){for(e=t.child,i=Zi(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=Zi(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function pc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&An(e)))}function x_(e,t,i){switch(t.tag){case 3:We(t,t.stateNode.containerInfo),va(t,Et,e.memoizedState.cache),Pa();break;case 27:case 5:Ce(t);break;case 4:We(t,t.stateNode.containerInfo);break;case 10:va(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ul(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ca(t),t.flags|=128,null;a=Ka(e,t,i,!1);var r=t.child.childLanes;return a||(i&r)!==0?Cf(e,t,i):(Ca(t),e=aa(e,t,i),e!==null?e.sibling:null)}Ca(t);break;case 19:if(t.flags&128)return fc(e,t,i);if(r=(e.flags&128)!==0,a=(i&t.childLanes)!==0,a||(Ka(e,t,i,!1),a=(i&t.childLanes)!==0),r){if(a)return fc(e,t,i);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Sr(t,It.current),a)break;return null;case 22:return t.lanes=0,vf(e,t,i,t.pendingProps);case 24:va(t,Et,e.memoizedState.cache)}return aa(e,t,i)}function Tf(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)Tt=!0;else{if(!pc(e,i)&&(t.flags&128)===0)return Tt=!1,x_(e,t,i);Tt=(e.flags&131072)!==0}else Tt=!1,Ye&&(t.flags&1048576)!==0&&sh(t,pr,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Qa(t.elementType),t.type=e,typeof e=="function")yl(e)?(a=is(e,a),t.tag=1,t=wf(null,t,e,a,i)):(t.tag=0,t=oc(null,t,e,a,i));else{if(e!=null){var r=e.$$typeof;if(r===te){t.tag=11,t=mf(null,t,e,a,i);break e}else if(r===T){t.tag=14,t=gf(null,t,e,a,i);break e}else if(r===ee){t.tag=10,t.type=e,t=jf(null,t,i);break e}}throw t=oe(e)||e,Error(k(306,t,""))}}return t;case 0:return oc(e,t,t.type,t.pendingProps,i);case 1:return a=t.type,r=is(a,t.pendingProps),wf(e,t,a,r,i);case 3:e:{if(We(t,t.stateNode.containerInfo),e===null)throw Error(k(387));a=t.pendingProps;var n=t.memoizedState;r=n.element,Ll(e,t),wr(t,a,null,i);var C=t.memoizedState;if(a=C.cache,va(t,Et,a),a!==n.cache&&Tl(t,[Et],i,!0),yr(),a=C.element,n.isDehydrated)if(n={element:a,isDehydrated:!1,cache:C.cache},t.updateQueue.baseState=n,t.memoizedState=n,t.flags&256){t=Sf(e,t,a,i);break e}else if(a!==r){r=gi(Error(k(424)),t),mr(r),t=Sf(e,t,a,i);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(vt=yi(e.firstChild),Lt=t,Ye=!0,ga=null,bi=!0,i=_h(t,null,a,i),t.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Pa(),a===r){t=aa(e,t,i);break e}At(e,t,a,i)}t=t.child}return t;case 26:return Ds(e,t),e===null?(i=Jp(t.type,null,t.pendingProps,null))?t.memoizedState=i:Ye||(t.stateNode=Rp(t.type,t.pendingProps,He.current,t)):t.memoizedState=Jp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ce(t),e===null&&Ye&&(a=t.stateNode=Yp(t.type,t.pendingProps,He.current),Lt=t,bi=!0,r=vt,Na(t.type)?(uu=r,vt=yi(a.firstChild)):vt=r),At(e,t,t.pendingProps.children,i),Ds(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ye&&((r=a=vt)&&(a=pv(a,t.type,t.pendingProps,bi),a!==null?(t.stateNode=a,Lt=t,vt=yi(a.firstChild),bi=!1,r=!0):r=!1),r||_a(t)),Ce(t),r=t.type,n=t.pendingProps,C=e!==null?e.memoizedProps:null,a=n.children,tu(r,n)?a=null:C!==null&&tu(r,C)&&(t.flags|=32),t.memoizedState!==null&&(r=ql(e,t,c_,null,null,i),Ys._currentValue=r),Ds(e,t),At(e,t,a,i),t.child;case 6:return e===null&&Ye&&((e=i=vt)&&(i=mv(i,t.pendingProps,bi),i!==null?(t.stateNode=i,Lt=t,vt=null,e=!0):e=!1),e||_a(t)),null;case 13:return Cf(e,t,i);case 4:return We(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=es(t,null,a,i):At(e,t,a,i),t.child;case 11:return mf(e,t,t.type,t.pendingProps,i);case 7:return a=t.pendingProps,Ds(e,t),At(e,t,a,i),t.child;case 8:return At(e,t,t.pendingProps.children,i),t.child;case 12:return At(e,t,t.pendingProps.children,i),t.child;case 10:return jf(e,t,i);case 9:return r=t.type._context,a=t.pendingProps.children,Ya(t),r=Ut(r),a=a(r),t.flags|=1,At(e,t,a,i),t.child;case 14:return gf(e,t,t.type,t.pendingProps,i);case 15:return _f(e,t,t.type,t.pendingProps,i);case 19:return fc(e,t,i);case 31:return v_(e,t,i);case 22:return vf(e,t,i,t.pendingProps);case 24:return Ya(t),a=Ut(Et),e===null?(r=Dl(),r===null&&(r=_t,n=Ml(),r.pooledCache=n,n.refCount++,n!==null&&(r.pooledCacheLanes|=i),r=n),t.memoizedState={parent:a,cache:r},Nl(t),va(t,Et,r)):((e.lanes&i)!==0&&(Ll(e,t),wr(t,null,null,i),yr()),r=e.memoizedState,n=t.memoizedState,r.parent!==a?(r={parent:a,cache:a},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),va(t,Et,a)):(a=n.cache,va(t,Et,a),a!==r.cache&&Tl(t,[Et],i,!0))),At(e,t,t.pendingProps.children,i),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:Ye&&jn(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Ds(e,t),At(e,t,a.children,i),t.child;case 29:throw t.pendingProps}throw Error(k(156,t.tag))}function sa(e){e.flags|=4}function mc(e,t,i,a,r){var n;if((n=(e.mode&32)!==0)&&(n=i===null?am(t,a):am(t,a)&&(a.src!==i.src||a.srcSet!==i.srcSet)),n){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(cp())e.flags|=8192;else throw Ja=Ln,Rl}else e.flags&=-16777217}function Mf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!sm(t))if(cp())e.flags|=8192;else throw Ja=Ln,Rl}function Jn(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?id():536870912,e.lanes|=t,zs|=t)}function Tr(e,t){if(!Ye)switch(e.tailMode){case"visible":break;case"collapsed":for(var i=e.tail,a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null}}function bt(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,a=0;if(t)for(var r=e.child;r!==null;)i|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)i|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=i,t}function y_(e,t,i){var a=t.pendingProps;switch(Cl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bt(t),null;case 1:return bt(t),null;case 3:return i=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ea(Et),Oe(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(Cs(t)?sa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,El())),bt(t),null;case 26:var r=t.type,n=t.memoizedState;return e===null?(sa(t),n!==null?(bt(t),Mf(t,n)):(bt(t),mc(t,r,null,a,i))):n?n!==e.memoizedState?(sa(t),bt(t),Mf(t,n)):(bt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&sa(t),bt(t),mc(t,r,e,a,i)),null;case 27:if(Ue(t),i=He.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&sa(t);else{if(!a){if(t.stateNode===null)throw Error(k(166));return bt(t),t.subtreeFlags&=-33554433,null}e=Ve.current,Cs(t)?nh(t):(e=Yp(r,a,i),t.stateNode=e,sa(t))}return bt(t),t.subtreeFlags&=-33554433,null;case 5:if(Ue(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&sa(t);else{if(!a){if(t.stateNode===null)throw Error(k(166));return bt(t),t.subtreeFlags&=-33554433,null}if(n=Ve.current,Cs(t))nh(t);else{var C=Ur(He.current);switch(n){case 1:n=C.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:n=C.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":n=C.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":n=C.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":n=C.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof a.is=="string"?C.createElement("select",{is:a.is}):C.createElement("select"),a.multiple?n.multiple=!0:a.size&&(n.size=a.size);break;default:n=typeof a.is=="string"?C.createElement(r,{is:a.is}):C.createElement(r)}}n[Ht]=t,n[Xt]=a;e:for(C=t.child;C!==null;){if(C.tag===5||C.tag===6)n.appendChild(C.stateNode);else if(C.tag!==4&&C.tag!==27&&C.child!==null){C.child.return=C,C=C.child;continue}if(C===t)break e;for(;C.sibling===null;){if(C.return===null||C.return===t)break e;C=C.return}C.sibling.return=C.return,C=C.sibling}t.stateNode=n;e:switch(Ft(n,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&sa(t)}}return bt(t),t.subtreeFlags&=-33554433,mc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&sa(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(k(166));if(e=He.current,Cs(t)){if(e=t.stateNode,i=t.memoizedProps,a=null,r=Lt,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Ht]=t,e=!!(e.nodeValue===i||a!==null&&a.suppressHydrationWarning===!0||Tp(e.nodeValue,i)),e||_a(t,!0)}else e=Ur(e).createTextNode(a),e[Ht]=t,t.stateNode=e}return bt(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(a=Cs(t),i!==null){if(e===null){if(!a)throw Error(k(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(557));e[Ht]=t}else Pa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;bt(t),e=!1}else i=El(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?(li(t),t):(li(t),null);if((t.flags&128)!==0)throw Error(k(558))}return bt(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Cs(t),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(k(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(k(317));r[Ht]=t}else Pa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;bt(t),r=!1}else r=El(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(li(t),t):(li(t),null)}return li(t),(t.flags&128)!==0?(t.lanes=i,t):(i=a!==null,e=e!==null&&e.memoizedState!==null,i&&(a=t.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),n=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),n!==r&&(a.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),Jn(t,t.updateQueue),bt(t),null);case 4:return Oe(),e===null&&Xc(t.stateNode.containerInfo),t.flags|=67108864,bt(t),null;case 10:return ea(t.type),bt(t),null;case 19:if($l(t),a=t.memoizedState,a===null)return bt(t),null;if(r=(t.flags&128)!==0,n=a.rendering,n===null)if(r)Tr(a,!1);else{if(St!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(n=Hn(e),n!==null){for(t.flags|=128,Tr(a,!1),e=n.updateQueue,t.updateQueue=e,Jn(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)th(i,e),i=i.sibling;return Sr(t,It.current&1|2),Ye&&Qi(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Be()>ho&&(t.flags|=128,r=!0,Tr(a,!1),t.lanes=4194304)}else{if(!r)if(e=Hn(n),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Jn(t,e),Tr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!n.alternate&&!Ye)return bt(t),null}else 2*Be()-a.renderingStartTime>ho&&i!==536870912&&(t.flags|=128,r=!0,Tr(a,!1),t.lanes=4194304);a.isBackwards?(n.sibling=t.child,t.child=n):(e=a.last,e!==null?e.sibling=n:t.child=n,a.last=n)}if(a.tail!==null){e=a.tail;e:{for(i=e;i!==null;){if(i.alternate!==null){i=!1;break e}i=i.sibling}i=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Be(),e.sibling=null,n=It.current,n=r?n&1|2:n&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!i||Ye?Sr(t,n):(i=n,Ee($t,t),Ee(It,i),Wt===null&&(Wt=t)),Ye&&Qi(t,a.treeForkCount),e}return bt(t),null;case 22:case 23:return li(t),Hl(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(i&536870912)!==0&&(t.flags&128)===0&&(bt(t),t.subtreeFlags&6&&(t.flags|=8192)):bt(t),i=t.updateQueue,i!==null&&Jn(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==i&&(t.flags|=2048),e!==null&&_e(Za),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ea(Et),bt(t),null;case 25:return null;case 30:return t.flags|=33554432,bt(t),null}throw Error(k(156,t.tag))}function w_(e,t){switch(Cl(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ea(Et),Oe(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ue(t),null;case 31:if(t.memoizedState!==null){if(li(t),t.alternate===null)throw Error(k(340));Pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(li(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(k(340));Pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return $l(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Oe(),null;case 10:return ea(t.type),null;case 22:case 23:return li(t),Hl(),e!==null&&_e(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ea(Et),null;case 25:return null;default:return null}}function Af(e,t){switch(Cl(t),t.tag){case 3:ea(Et),Oe();break;case 26:case 27:case 5:Ue(t);break;case 4:Oe();break;case 31:t.memoizedState!==null&&li(t);break;case 13:li(t);break;case 19:$l(t);break;case 10:ea(t.type);break;case 22:case 23:li(t),Hl(),e!==null&&_e(Za);break;case 24:ea(Et)}}function Mr(e,t){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var r=a.next;i=r;do{if((i.tag&e)===e){a=void 0;var n=i.create,C=i.inst;a=n(),C.destroy=a}i=i.next}while(i!==r)}}catch(H){ft(t,t.return,H)}}function Ea(e,t,i){try{var a=t.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var n=r.next;a=n;do{if((a.tag&e)===e){var C=a.inst,H=C.destroy;if(H!==void 0){C.destroy=void 0,r=t;var Q=i,he=H;try{he()}catch(ge){ft(r,Q,ge)}}}a=a.next}while(a!==n)}}catch(ge){ft(t,t.return,ge)}}function Df(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{bh(t,i)}catch(a){ft(e,e.return,a)}}}function Rf(e,t,i){i.props=is(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(a){ft(e,t,a)}}function Oi(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,n=Yi(e.memoizedProps,r);(r.ref===null||r.ref.name!==n)&&(r.ref=Up(n)),a=r.ref;break;case 7:if(e.stateNode===null){var C=new fi(e);h(e.child,!1,hv,C,void 0,void 0),e.stateNode=C}a=e.stateNode;break;default:a=e.stateNode}typeof i=="function"?e.refCleanup=i(a):i.current=a}}catch(H){ft(e,t,H)}}function qt(e,t){var i=e.ref,a=e.refCleanup;if(i!==null)if(typeof a=="function")try{a()}catch(r){ft(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(r){ft(e,t,r)}else i.current=null}function eo(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var i=0;i<t.length;i++)Wp(e.stateNode,t[i])}function Nf(e){for(var t=e.return;t!==null&&(_c(t)&&Wp(e.stateNode,t.stateNode),!gc(t));)t=t.return}function Ar(e){for(var t=e.return;t!==null&&(_c(t)&&fv(e.stateNode,t.stateNode),!gc(t));)t=t.return}function gc(e){return e.tag===5||e.tag===3||e.tag===27}function _c(e){return e&&e.tag===7&&e.stateNode!==null}function vc(e){var t=e.type,i=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&a.focus();break e;case"img":i.src?a.src=i.src:i.srcSet&&(a.srcset=i.srcSet)}}catch(r){ft(e,e.return,r)}}function bc(e,t,i){try{var a=e.stateNode;K_(a,e.type,i,t),a[Xt]=t}catch(r){ft(e,e.return,r)}}function Lf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Na(e.type)||e.tag===4}function xc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Lf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Na(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yc(e,t,i,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(r,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(r),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Ri)),eo(e,a),nt=!0;else if(r!==4&&(r===27&&(eo(e,a),a=null,Na(e.type)&&(i=e.stateNode,t=null)),e=e.child,e!==null))for(yc(e,t,i,a),e=e.sibling;e!==null;)yc(e,t,i,a),e=e.sibling}function to(e,t,i,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?i.insertBefore(r,t):i.appendChild(r),eo(e,a),nt=!0;else if(r!==4&&(r===27&&(eo(e,a),a=null,Na(e.type)&&(i=e.stateNode)),e=e.child,e!==null))for(to(e,t,i,a),e=e.sibling;e!==null;)to(e,t,i,a),e=e.sibling}function Of(e){var t=e.stateNode,i=e.memoizedProps;try{for(var a=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);Ft(t,a,i),t[Ht]=e,t[Xt]=i}catch(n){ft(e,e.return,n)}}var io=!1,ci=null;function zf(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(io=!0)}var zi=null;function Bf(){var e=zi;return zi=null,e}var Qt=0;function Rs(e,t,i,a,r){return Qt=0,Hf(e.child,t,i,a,r)}function Hf(e,t,i,a,r){for(var n=!1;e!==null;){if(e.tag===5){var C=e.stateNode;if(a!==null){var H=su(C);a.push(H),H.view&&(n=!0)}else n||su(C).view&&(n=!0);io=!0,Bp(C,Qt===0?t:t+"_"+Qt,i),Qt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Hf(e.child,t,i,a,r)&&(n=!0));e=e.sibling}return n}function Bi(e,t){for(;e!==null;)e.tag===5?Hp(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Bi(e.child,t)),e=e.sibling}function ao(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ao(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(k(544));var i=t.name;t=Xi(t.default,t.share),t!=="none"&&(Rs(e,i,t,null,!1)||Bi(e.child,!1))}e=e.sibling}}function wc(e,t){if(e.tag===30){var i=e.stateNode,a=e.memoizedProps,r=Yi(a,i),n=Xi(a.default,i.paired?a.share:a.enter);n!=="none"?Rs(e,r,n,null,!1)?(ao(e),i.paired||t||$s(e,a.onEnter)):Bi(e.child,!1):ao(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)wc(e,t),e=e.sibling;else ao(e)}function Sc(e){if(ci!==null&&ci.size!==0){var t=ci;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var i=e.memoizedProps,a=i.name;if(a!=null&&a!=="auto"){var r=t.get(a);if(r!==void 0){var n=Xi(i.default,i.share);if(n!=="none"&&(Rs(e,a,n,null,!1)?(n=e.stateNode,r.paired=n,n.paired=r,$s(e,i.onShare)):Bi(e.child,!1)),t.delete(a),t.size===0)break}}}Sc(e)}e=e.sibling}}}function Cc(e){if(e.tag===30){var t=e.memoizedProps,i=Yi(t,e.stateNode),a=ci!==null?ci.get(i):void 0,r=Xi(t.default,a!==void 0?t.share:t.exit);r!=="none"&&(Rs(e,i,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,ci.delete(i),$s(e,t.onShare)):$s(e,t.onExit):Bi(e.child,!1)),ci!==null&&Sc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Cc(e),e=e.sibling;else ci!==null&&Sc(e)}function Uf(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,i=Yi(t,e.stateNode);t=Xi(t.default,t.update),e.flags&=-5,t!=="none"&&Rs(e,i,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Uf(e);e=e.sibling}}function kc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Bi(e.child,!1))}kc(e)}e=e.sibling}}function so(e){if(e.tag===30)e.stateNode.paired=null,Bi(e.child,!1),kc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)so(e),e=e.sibling;else kc(e)}function $f(e){for(e=e.child;e!==null;)e.tag===30?Bi(e.child,!1):(e.subtreeFlags&33554432)!==0&&$f(e),e=e.sibling}function Ec(e,t,i,a,r,n,C){for(var H=!1;t!==null;){if(t.tag===5){var Q=t.stateNode;if(n!==null&&Qt<n.length){var he=n[Qt],ge=su(Q);(he.view||ge.view)&&(H=!0);var be;if(be=(e.flags&4)===0)if(ge.clip)be=!0;else{be=he.rect;var le=ge.rect;be=be.y!==le.y||be.x!==le.x||be.height!==le.height||be.width!==le.width}be&&(e.flags|=4),ge.abs?ge=!he.abs:(he=he.rect,ge=ge.rect,ge=he.height!==ge.height||he.width!==ge.width),ge&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Bp(Q,Qt===0?i:i+"_"+Qt,r),H&&(e.flags&4)!==0||(zi===null&&(zi=[]),zi.push(Q,Qt===0?a:a+"_"+Qt,t.memoizedProps)),Qt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&C?e.flags|=t.flags&32:Ec(e,t.child,i,a,r,n,C)&&(H=!0));t=t.sibling}return H}function If(e,t){for(e=e.child;e!==null;){if(e.tag===30){var i=e.memoizedProps,a=e.stateNode,r=Yi(i,a),n=Xi(i.default,i.update),C;C=e.memoizedState,e.memoizedState=null,a=e;var H=e.child;Qt=0,r=Ec(a,H,r,r,n,C,!1),(e.flags&4)!==0&&r&&$s(e,i.onUpdate)}else(e.subtreeFlags&33554432)!==0&&If(e);e=e.sibling}}var Ot=!1,ut=!1,Hi=!1,jc=!1,qf=typeof WeakSet=="function"?WeakSet:Set,zt=null,Ui=!1,Dr=!1,ro=!1,Tc=!1;function S_(e,t,i){if(e=e.containerInfo,Jc=Xs,e=Wd(e),pl(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var n=r.anchorOffset,C=r.focusNode;r=r.focusOffset;try{a.nodeType,C.nodeType}catch{a=null;break e}var H=0,Q=-1,he=-1,ge=0,be=0,le=e,me=null;t:for(;;){for(var Te;le!==a||n!==0&&le.nodeType!==3||(Q=H+n),le!==C||r!==0&&le.nodeType!==3||(he=H+r),le.nodeType===3&&(H+=le.nodeValue.length),(Te=le.firstChild)!==null;)me=le,le=Te;for(;;){if(le===e)break t;if(me===a&&++ge===n&&(Q=H),me===C&&++be===r&&(he=H),(Te=le.nextSibling)!==null)break;le=me,me=le.parentNode}le=Te}a=Q===-1||he===-1?null:{start:Q,end:he}}else a=null}a=a||{start:0,end:0}}else a=null;for(eu={focusedElem:e,selectionRange:a},Xs=!1,i=(i&335544064)===i,zt=t,t=i?9270:1024;zt!==null;){if(e=zt,i&&(a=e.deletions,a!==null))for(n=0;n<a.length;n++)i&&Cc(a[n]);if(e.alternate===null&&(e.flags&2)!==0)i&&zf(e),no(i);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&i&&Cc(a),no(i);continue}else if(a!==null&&a.memoizedState!==null){i&&zf(e),no(i);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,zt=a):(i&&Uf(e),no(i))}}ci=null}function no(e){for(;zt!==null;){var t=zt,i=e,a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&a!==null){i=void 0,r=a.memoizedProps,a=a.memoizedState;var n=t.stateNode;try{var C=is(t.type,r);i=n.getSnapshotBeforeUpdate(C,a),n.__reactInternalSnapshotBeforeUpdate=i}catch(H){ft(t,t.return,H)}}break;case 3:if((r&1024)!==0){if(a=t.stateNode.containerInfo,i=a.nodeType,i===9)ou(a);else if(i===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ou(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&a!==null&&(i=Yi(a.memoizedProps,a.stateNode),r=t.memoizedProps,r=Xi(r.default,r.update),r!=="none"&&Rs(a,i,r,a.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(k(163))}if(a=t.sibling,a!==null){a.return=t.return,zt=a;break}zt=t.return}}function Ff(e,t,i){var a=i.flags;switch(i.tag){case 0:case 11:case 15:$i(e,i),a&4&&Mr(5,i);break;case 1:if($i(e,i),a&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(C){ft(i,i.return,C)}else{var r=is(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(C){ft(i,i.return,C)}}a&64&&Df(i),a&512&&Oi(i,i.return);break;case 3:if($i(e,i),a&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{bh(e,t)}catch(C){ft(i,i.return,C)}}break;case 27:t===null&&a&4&&Of(i);case 26:case 5:$i(e,i),t===null&&a&4&&vc(i),a&512&&Oi(i,i.return);break;case 12:$i(e,i);break;case 31:$i(e,i),a&4&&Gf(e,i);break;case 13:$i(e,i),a&4&&Kf(e,i),a&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=O_.bind(null,i),gv(e,i))));break;case 22:if(a=i.memoizedState!==null||Ot,!a){var n=t!==null&&t.memoizedState!==null||ut;t=Ot,r=ut,Ot=a,(ut=n)&&!r?(a=2,(i.subtreeFlags&8772)!==0&&(a|=1),Ti(e,i,a)):$i(e,i),Ot=t,ut=r}break;case 30:$i(e,i),a&512&&Oi(i,i.return);break;case 7:a&512&&Oi(i,i.return);default:$i(e,i)}}function Mc(e,t){for(e=e.child;e!==null;)Vf(e,t),e=e.sibling}function Vf(e,t){switch(e.tag){case 5:case 26:try{var i=e.stateNode;if(t){var a=i.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,n=e.memoizedProps.style,C=n!=null&&n.hasOwnProperty("display")?n.display:null;r.style.display=C==null||typeof C=="boolean"?"":(""+C).trim()}}catch(Q){ft(e,e.return,Q)}Ac(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,nt=!0}catch(Q){ft(e,e.return,Q)}break;case 18:try{var H=e.stateNode;t?zp(H,!0):zp(e.stateNode,!1)}catch(Q){ft(e,e.return,Q)}break;case 22:case 23:e.memoizedState===null&&Mc(e,t);break;default:Mc(e,t)}}function Ac(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var i=e,a=t;switch(i.tag){case 4:Vf(i,a);break e;case 22:i.memoizedState===null&&Ac(i,a);break e;default:Ac(i,a)}}e=e.sibling}}function Wf(e){var t=e.alternate;t!==null&&(e.alternate=null,Wf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&dn(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var xt=null,Jt=!1;function Ei(e,t,i){for(i=i.child;i!==null;)Pf(e,t,i),i=i.sibling}function Pf(e,t,i){if(Rt&&typeof Rt.onCommitFiberUnmount=="function")try{Rt.onCommitFiberUnmount(si,i)}catch{}switch(i.tag){case 26:ut||qt(i,t),Ei(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!ut&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:ut||qt(i,t),Ar(i);var a=xt,r=Jt;Na(i.type)&&(xt=i.stateNode,Jt=!1),Ei(e,t,i),Xp(i.stateNode,i.type,i.memoizedProps),xt=a,Jt=r;break;case 5:ut||qt(i,t),Ar(i);case 6:if(i.tag===6&&Ar(i),a=xt,r=Jt,xt=null,Ei(e,t,i),xt=a,Jt=r,xt!==null)if(Jt)try{(xt.nodeType===9?xt.body:xt.nodeName==="HTML"?xt.ownerDocument.body:xt).removeChild(i.stateNode),nt=!0}catch(n){ft(i,t,n)}else try{xt.removeChild(i.stateNode),nt=!0}catch(n){ft(i,t,n)}break;case 18:xt!==null&&(Jt?(e=xt,Op(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Zs(e)):Op(xt,i.stateNode));break;case 4:a=xt,r=Jt,xt=i.stateNode.containerInfo,Jt=!0,Ei(e,t,i),xt=a,Jt=r;break;case 0:case 11:case 14:case 15:Ea(2,i,t),ut||Ea(4,i,t),Ei(e,t,i);break;case 1:ut||(qt(i,t),a=i.stateNode,typeof a.componentWillUnmount=="function"&&Rf(i,t,a)),Ei(e,t,i);break;case 21:Ei(e,t,i);break;case 22:ut=(a=ut)||i.memoizedState!==null,Ei(e,t,i),ut=a;break;case 30:qt(i,t),Ei(e,t,i);break;case 7:ut||qt(i,t),Ei(e,t,i);break;default:Ei(e,t,i)}}function Gf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Zs(e)}catch(i){ft(t,t.return,i)}}}function Kf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Zs(e)}catch(i){ft(t,t.return,i)}}function C_(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new qf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new qf),t;default:throw Error(k(435,e.tag))}}function oo(e,t){var i=C_(e);t.forEach(function(a){if(!i.has(a)){i.add(a);var r=z_.bind(null,e,a);a.then(r,r)}})}function Kt(e,t,i){var a=t.deletions;if(a!==null)for(var r=0;r<a.length;r++){var n=a[r],C=e,H=t,Q=H;e:for(;Q!==null;){switch(Q.tag){case 27:if(Na(Q.type)){xt=Q.stateNode,Jt=!1;break e}break;case 5:xt=Q.stateNode,Jt=!1;break e;case 3:case 4:xt=Q.stateNode.containerInfo,Jt=!0;break e}Q=Q.return}if(xt===null)throw Error(k(160));Pf(C,H,n),xt=null,Jt=!1,C=n.alternate,C!==null&&(C.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Yf(t,e,i),t=t.sibling}var ji=null;function Yf(e,t,i){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var n=0;n<a.length;n++){var C=a[n];C.ref.impl=C.nextImpl}Kt(t,e,i),Yt(e),r&4&&(Ea(3,e,e.return),Mr(3,e),Ea(5,e,e.return));break;case 1:Kt(t,e,i),Yt(e),r&512&&(ut||a===null||qt(a,a.return)),r&64&&Ot&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?t:i.concat(t))));break;case 26:if(n=ji,Kt(t,e,i),Yt(e),r&512&&(ut||a===null||qt(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,i=e.memoizedState,a===null)if(i===null)if(e.stateNode===null)if(Ot)e.stateNode=Rp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,i=e.memoizedProps,r=n.ownerDocument||n;t:switch(t){case"title":a=r.getElementsByTagName("title")[0],(!a||a[ar]||a[Ht]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(t),r.head.insertBefore(a,r.querySelector("head > title"))),Ft(a,t,i),a[Ht]=e,Nt(a),t=a;break e;case"link":if(n=im("link","href",r).get(t+(i.href||""))){for(C=0;C<n.length;C++)if(a=n[C],a.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&a.getAttribute("rel")===(i.rel==null?null:i.rel)&&a.getAttribute("title")===(i.title==null?null:i.title)&&a.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){n.splice(C,1);break t}}a=r.createElement(t),Ft(a,t,i),r.head.appendChild(a);break;case"meta":if(n=im("meta","content",r).get(t+(i.content||""))){for(C=0;C<n.length;C++)if(a=n[C],a.getAttribute("content")===(i.content==null?null:""+i.content)&&a.getAttribute("name")===(i.name==null?null:i.name)&&a.getAttribute("property")===(i.property==null?null:i.property)&&a.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&a.getAttribute("charset")===(i.charSet==null?null:i.charSet)){n.splice(C,1);break t}}a=r.createElement(t),Ft(a,t,i),r.head.appendChild(a);break;default:throw Error(k(468,t))}a[Ht]=e,Nt(a),t=a}e.stateNode=t}else Ot||pu(n,e.type,e.stateNode);else e.stateNode=tm(n,i,e.memoizedProps);else r!==i?(r===null?(t=a.stateNode,t===null||ut||t.parentNode.removeChild(t)):r.count--,i===null?Ot||pu(n,e.type,e.stateNode):tm(n,i,e.memoizedProps)):i===null&&e.stateNode!==null&&bc(e,e.memoizedProps,a.memoizedProps);break;case 27:Kt(t,e,i),Yt(e),r&512&&(ut||a===null||qt(a,a.return)),a!==null&&r&4&&bc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(n=Hi,Hi=!1,Kt(t,e,i),Hi=n,Yt(e),r&512&&(ut||a===null||qt(a,a.return)),e.flags&32){t=e.stateNode;try{ps(t,""),nt=!0}catch(ge){ft(e,e.return,ge)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,bc(e,t,a!==null?a.memoizedProps:t)),r&1024&&(jc=!0);break;case 6:if(Kt(t,e,i),Yt(e),r&4){if(e.stateNode===null)throw Error(k(162));t=e.memoizedProps,i=e.stateNode;try{i.nodeValue=t,nt=!0}catch(ge){ft(e,e.return,ge)}}break;case 3:if(nt=!1,So=null,n=ji,ji=$r(t.containerInfo),Kt(t,e,i),ji=n,Yt(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Zs(t.containerInfo)}catch(ge){ft(e,e.return,ge)}jc&&(jc=!1,Xf(e)),nt=!1;break;case 4:r=Hi,Hi=Ot,a=md(),n=ji,ji=$r(e.stateNode.containerInfo),Kt(t,e,i),Yt(e),ji=n,nt&&Dr&&(ro=!0),nt=a,Hi=r;break;case 12:Kt(t,e,i),Yt(e);break;case 31:Kt(t,e,i),Yt(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,oo(e,t)));break;case 13:Kt(t,e,i),Yt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(uo=Be()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,oo(e,t)));break;case 22:n=e.memoizedState!==null,C=a!==null&&a.memoizedState!==null;var H=Ot,Q=ut,he=Hi;Ot=H||n,Hi=he||n,ut=Q||C,Kt(t,e,i),ut=Q,Hi=he,Ot=H,Yt(e),r&8192&&(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,!n||a===null||C||Ot||ut||(t=C||ut,i=Ot,a=ut,Ot=n||Ot,ut=t,ja(e,2),Ot=i,ut=a),!n&&Hi||Mc(e,n)),r&4&&(t=e.updateQueue,t!==null&&(i=t.retryQueue,i!==null&&(t.retryQueue=null,oo(e,i))));break;case 19:Kt(t,e,i),Yt(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,oo(e,t)));break;case 30:r&512&&(ut||a===null||qt(a,a.return)),r=md(),n=Dr,C=(i&335544064)===i,H=e.memoizedProps,Dr=C&&Xi(H.default,H.update)!=="none",Kt(t,e,i),Yt(e),C&&a!==null&&nt&&(e.flags|=4),Dr=n,nt=r;break;case 21:break;case 7:r&512&&(ut||a===null||qt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Kt(t,e,i),Yt(e)}}function Yt(e){var t=e.flags;if(t&2){try{for(var i,a=e.return;a!==null;){if(Lf(a)){i=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(_c(r)){var n=r.stateNode;a===null?a=[n]:a.push(n)}if(gc(r))break;r=r.return}var C=a;if(i==null)throw Error(k(160));switch(i.tag){case 27:var H=i.stateNode,Q=xc(e);to(e,Q,H,C);break;case 5:var he=i.stateNode;i.flags&32&&(ps(he,""),i.flags&=-33);var ge=xc(e);to(e,ge,he,C);break;case 3:case 4:var be=i.stateNode.containerInfo,le=xc(e);yc(e,le,be,C);break;default:throw Error(k(161))}}catch(me){ft(e,e.return,me)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Xf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Xf(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Xs=!0,t.reset(),Xs=!1),e=e.sibling}}function Ns(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Zf(t,e),t=t.sibling;else If(t)}function Zf(e,t){var i=e.alternate;if(i===null)wc(e,!1);else switch(e.tag){case 3:if(Tc=Ui=!1,Bf(),Ns(t,e),!Ui&&!ro){if(e=zi,e!==null)for(var a=0;a<e.length;a+=3){i=e[a];var r=e[a+1];Hp(i,e[a+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Tc=!0}zi=null;break;case 5:Ns(t,e);break;case 4:a=Ui,Ui=!1,Ns(t,e),Ui&&(ro=!0),Ui=a;break;case 22:e.memoizedState===null&&(i.memoizedState!==null?wc(e,!1):Ns(t,e));break;case 30:a=Ui,r=Bf(),Ui=!1,Ns(t,e),Ui&&(e.flags|=4);var n=e.memoizedProps,C=e.stateNode;t=Yi(n,C),C=Yi(i.memoizedProps,C);var H=Xi(n.default,n.update);H==="none"?t=!1:(n=i.memoizedState,i.memoizedState=null,i=e.child,Qt=0,t=Ec(e,i,t,C,H,n,!0),Qt!==(n===null?0:n.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?($s(e,e.memoizedProps.onUpdate),zi=r):r!==null&&(r.push.apply(r,zi),zi=r),Ui=(e.flags&32)!==0?!0:a;break;default:Ns(t,e)}}function $i(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ff(e,t.alternate,t),t=t.sibling}function ja(e,t){for(e=e.child;e!==null;){var i=e,a=t;switch(i.tag){case 0:case 11:case 14:case 15:Ea(4,i,i.return),ja(i,a);break;case 1:qt(i,i.return);var r=i.stateNode;typeof r.componentWillUnmount=="function"&&Rf(i,i.return,r),ja(i,a);break;case 27:(a&2)!==0&&Xp(i.stateNode,i.type,i.memoizedProps);case 5:qt(i,i.return),i.tag!==5&&i.tag!==27||Ar(i),ja(i,a);break;case 6:Ar(i);break;case 26:qt(i,i.return),r=i.stateNode,i.memoizedState!==null||r===null||ut||r.parentNode.removeChild(r),ja(i,a);break;case 22:i.memoizedState===null&&ja(i,a);break;case 30:qt(i,i.return),ja(i,a);break;case 7:qt(i,i.return);default:ja(i,a)}e=e.sibling}}function Ti(e,t,i){for(i=(t.subtreeFlags&8772)!==0?i:i&-2,t=t.child;t!==null;){var a=t.alternate,r=e,n=t,C=n.flags,H=(i&1)!==0;switch(n.tag){case 0:case 11:case 15:Ti(r,n,i),Mr(4,n);break;case 1:if(Ti(r,n,i),a=n,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(ge){ft(a,a.return,ge)}if(a=n,r=a.updateQueue,r!==null){var Q=a.stateNode;try{var he=r.shared.hiddenCallbacks;if(he!==null)for(r.shared.hiddenCallbacks=null,r=0;r<he.length;r++)vh(he[r],Q)}catch(ge){ft(a,a.return,ge)}}H&&C&64&&Df(n),Oi(n,n.return);break;case 27:(i&2)!==0&&Of(n);case 5:n.tag!==5&&n.tag!==27||Nf(n),Ti(r,n,i),H&&a===null&&C&4&&vc(n),Oi(n,n.return);break;case 6:Nf(n);break;case 26:Q=n.stateNode,n.memoizedState!==null||Q===null||Ot||pu($r(Q.ownerDocument),n.type,Q),Ti(r,n,i),H&&a===null&&C&4&&vc(n),Oi(n,n.return);break;case 12:Ti(r,n,i);break;case 31:Ti(r,n,i),H&&C&4&&Gf(r,n);break;case 13:Ti(r,n,i),H&&C&4&&Kf(r,n);break;case 22:n.memoizedState===null&&Ti(r,n,i),Oi(n,n.return);break;case 30:Ti(r,n,i),Oi(n,n.return);break;case 7:Oi(n,n.return);default:Ti(r,n,i)}t=t.sibling}}function Dc(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&gr(i))}function Rc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&gr(e))}function xi(e,t,i,a){var r=(i&335544064)===i;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)Qf(e,t,i,a),t=t.sibling;else r&&$f(t)}function Qf(e,t,i,a){var r=(i&335544064)===i;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&so(t);var n=t.flags;switch(t.tag){case 0:case 11:case 15:xi(e,t,i,a),n&2048&&Mr(9,t);break;case 1:xi(e,t,i,a);break;case 3:xi(e,t,i,a),r&&Tc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),n&2048&&(n=null,t.alternate!==null&&(n=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==n&&(t.refCount++,n!=null&&gr(n)));break;case 12:if(n&2048){xi(e,t,i,a),n=t.stateNode;try{var C=t.memoizedProps,H=C.id,Q=C.onPostCommit;typeof Q=="function"&&Q(H,t.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(he){ft(t,t.return,he)}}else xi(e,t,i,a);break;case 31:xi(e,t,i,a);break;case 13:xi(e,t,i,a);break;case 23:break;case 22:C=t.stateNode,H=t.alternate,t.memoizedState!==null?(r&&H!==null&&H.memoizedState===null&&so(H),C._visibility&2?xi(e,t,i,a):Rr(e,t)):(r&&H!==null&&H.memoizedState!==null&&so(t),C._visibility&2?xi(e,t,i,a):(C._visibility|=2,Ls(e,t,i,a,(t.subtreeFlags&10256)!==0||!1))),n&2048&&Dc(H,t);break;case 24:xi(e,t,i,a),n&2048&&Rc(t.alternate,t);break;case 30:r&&(n=t.alternate,n!==null&&(Bi(n.child,!0),Bi(t.child,!0))),xi(e,t,i,a);break;default:xi(e,t,i,a)}}function Ls(e,t,i,a,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var n=e,C=t,H=i,Q=a,he=C.flags;switch(C.tag){case 0:case 11:case 15:Ls(n,C,H,Q,r),Mr(8,C);break;case 23:break;case 22:var ge=C.stateNode;C.memoizedState!==null?ge._visibility&2?Ls(n,C,H,Q,r):Rr(n,C):(ge._visibility|=2,Ls(n,C,H,Q,r)),r&&he&2048&&Dc(C.alternate,C);break;case 24:Ls(n,C,H,Q,r),r&&he&2048&&Rc(C.alternate,C);break;default:Ls(n,C,H,Q,r)}t=t.sibling}}function Rr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,a=t,r=a.flags;switch(a.tag){case 22:Rr(i,a),r&2048&&Dc(a.alternate,a);break;case 24:Rr(i,a),r&2048&&Rc(a.alternate,a);break;default:Rr(i,a)}t=t.sibling}}var as=8192;function ss(e,t,i){if(e.subtreeFlags&as)for(e=e.child;e!==null;)Jf(e,t,i),e=e.sibling}function Jf(e,t,i){switch(e.tag){case 26:ss(e,t,i),e.flags&as&&(e.memoizedState!==null?Av(i,ji,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&nm(i,e)));break;case 5:ss(e,t,i),e.flags&as&&(e=e.stateNode,(t&335544128)===t&&nm(i,e));break;case 3:case 4:var a=ji;ji=$r(e.stateNode.containerInfo),ss(e,t,i),ji=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=as,as=16777216,ss(e,t,i),as=a):ss(e,t,i));break;case 30:if((e.flags&as)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,ci===null&&(ci=new Map),ci.set(a,r)}ss(e,t,i);break;default:ss(e,t,i)}}function ep(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var a=t[i];zt=a,ip(a,e)}ep(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)tp(e),e=e.sibling}function tp(e){switch(e.tag){case 0:case 11:case 15:Nr(e),e.flags&2048&&Ea(9,e,e.return);break;case 3:Nr(e);break;case 12:Nr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,lo(e)):Nr(e);break;default:Nr(e)}}function lo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var a=t[i];zt=a,ip(a,e)}ep(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ea(8,t,t.return),lo(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,lo(t));break;default:lo(t)}e=e.sibling}}function ip(e,t){for(;zt!==null;){var i=zt;switch(i.tag){case 0:case 11:case 15:Ea(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var a=i.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:gr(i.memoizedState.cache)}if(a=i.child,a!==null)a.return=i,zt=a;else e:for(i=e;zt!==null;){a=zt;var r=a.sibling,n=a.return;if(Wf(a),a===i){zt=null;break e}if(r!==null){r.return=n,zt=r;break e}zt=n}}}var k_={getCacheForType:function(e){var t=Ut(Et),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return Ut(Et).controller.signal}},E_=typeof WeakMap=="function"?WeakMap:Map,lt=0,_t=null,Xe=null,et=0,ht=0,ui=null,Ta=!1,Os=!1,Nc=!1,ra=0,St=0,Ma=0,rs=0,co=0,di=0,zs=0,Lr=null,ei=null,Lc=!1,uo=0,ap=0,ho=1/0,fo=null,Aa=null,yt=0,Mi=null,ns=null,Ii=0,Oc=0,zc=null,sp=null,Bs=null,Hs=null,Us=null,Or=0,po=null;function hi(){return(lt&2)!==0&&et!==0?et&-et:ie.T!==null?Pc():nd()}function rp(){if(di===0)if((et&536870912)===0||Ye){var e=on;on<<=1,(on&3932160)===0&&(on=262144),di=e}else di=536870912;return e=$t.current,e!==null&&(e.flags|=32),di}function $s(e,t){if(t!=null){var i=e.stateNode,a=i.ref;a===null&&(a=i.ref=Up(Yi(e.memoizedProps,i))),Hs===null&&(Hs=[]),Hs.push(t.bind(null,a))}}function ti(e,t,i){(e===_t&&(ht===2||ht===9)||e.cancelPendingCommit!==null)&&(Is(e,0),Da(e,et,di,!1)),ir(e,i),((lt&2)===0||e!==_t)&&(e===_t&&((lt&2)===0&&(rs|=i),St===4&&Da(e,et,di,!1)),qi(e))}function np(e,t,i){if((lt&6)!==0)throw Error(k(327));var a=!i&&(t&127)===0&&(t&e.expiredLanes)===0||tr(e,t),r=a?M_(e,t):Hc(e,t,!0),n=a;do{if(r===0){Os&&!a&&Da(e,t,0,!1);break}else{if(i=e.current.alternate,n&&!j_(i)){r=Hc(e,t,!1),n=!1;continue}if(r===2){if(n=t,e.errorRecoveryDisabledLanes&n)var C=0;else C=e.pendingLanes&-536870913,C=C!==0?C:C&536870912?536870912:0;if(C!==0){t=C;e:{var H=e;r=Lr;var Q=H.current.memoizedState.isDehydrated;if(Q&&(Is(H,C).flags|=256),C=Hc(H,C,!1),C!==2&&C!==6){if(Nc&&!Q){H.errorRecoveryDisabledLanes|=n,rs|=n,r=4;break e}n=ei,ei=r,n!==null&&(ei===null?ei=n:ei.push.apply(ei,n))}r=C}if(n=!1,r!==2)continue}}if(r===1){Is(e,0),Da(e,t,0,!0);break}e:{switch(a=e,n=r,n){case 0:case 1:throw Error(k(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Da(a,t,di,!Ta);break e;case 2:ei=null;break;case 3:case 5:break;default:throw Error(k(329))}if((t&62914560)===t&&(r=uo+300-Be(),10<r)){if(Da(a,t,di,!Ta),cn(a,0,!0)!==0)break e;Ii=t,a.timeoutHandle=au(op.bind(null,a,i,ei,fo,Lc,t,di,rs,zs,Ta,n,"Throttled",-0,0),r);break e}op(a,i,ei,fo,Lc,t,di,rs,zs,Ta,n,null,-0,0)}}break}while(!0);qi(e)}function op(e,t,i,a,r,n,C,H,Q,he,ge,be,le,me){e.timeoutHandle=-1;var Te=t.subtreeFlags,Le=(n&335544064)===n;if(be=null,(Le||Te&8192||(Te&16785408)===16785408)&&(be={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ri},ci=null,Jf(t,n,be),Le&&(Te=be,Le=e.containerInfo,Le=(Le.nodeType===9?Le:Le.ownerDocument).__reactViewTransition,Le!=null&&(Te.count++,Te.waitingForViewTransition=!0,Te=Fr.bind(Te),Le.finished.then(Te,Te))),Te=(n&62914560)===n?uo-Be():(n&4194048)===n?ap-Be():0,Te=Dv(be,Te),Te!==null)){Ii=n,e.cancelPendingCommit=Te(mp.bind(null,e,t,n,i,a,r,C,H,Q,he,ge,be,null,le,me)),Da(e,n,C,!he);return}mp(e,t,n,i,a,r,C,H,Q,he,ge,be)}function j_(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var a=0;a<i.length;a++){var r=i[a],n=r.getSnapshot;r=r.value;try{if(!oi(n(),r))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Da(e,t,i,a){t=td(e,t),t&=~co,t&=~rs,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var r=t;0<r;){var n=31-ri(r),C=1<<n;a[n]=-1,r&=~C}i!==0&&ad(e,i,t)}function mo(){return(lt&6)===0?(zr(0),!1):!0}function Bc(){if(Xe!==null){if(ht===0)var e=Xe.return;else e=Xe,Ji=Ga=null,Wl(e),js=null,br=0,e=Xe;for(;e!==null;)Af(e.alternate,e),e=e.return;Xe=null}}function Is(e,t){var i=e.timeoutHandle;return i!==-1&&(e.timeoutHandle=-1,Z_(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),Ii=0,Bc(),_t=e,Xe=i=Zi(e.current,null),et=t,ht=0,ui=null,Ta=!1,Os=tr(e,t),Nc=!1,zs=di=co=rs=Ma=St=0,ei=Lr=null,Lc=!1,ra=td(e,t),wn(),i}function lp(e,t){Pe=null,ie.H=Gn,t===Es||t===Nn?(t=ph(),ht=3):t===Rl?(t=ph(),ht=4):ht=t===nc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ui=t,Xe===null&&(St=1,Kn(e,gi(t,e.current)))}function cp(){var e=$t.current;return e===null?!0:(et&4194048)===et?Wt===null:(et&62914560)===et||(et&536870912)!==0?e===Wt:!1}function up(){var e=ie.H;return ie.H=Gn,e===null?Gn:e}function dp(){var e=ie.A;return ie.A=k_,e}function go(){St=4,Ta||(et&4194048)!==et&&$t.current!==null||(Os=!0),(Ma&134217727)===0&&(rs&134217727)===0||_t===null||Da(_t,et,di,!1)}function Hc(e,t,i){var a=lt;lt|=2;var r=up(),n=dp();(_t!==e||et!==t)&&(fo=null,Is(e,t)),t=!1;var C=St;e:do try{if(ht!==0&&Xe!==null){var H=Xe,Q=ui;switch(ht){case 8:Bc(),C=6;break e;case 3:case 2:case 9:case 6:$t.current===null&&(t=!0);var he=ht;if(ht=0,ui=null,qs(e,H,Q,he),i&&Os){C=0;break e}break;default:he=ht,ht=0,ui=null,qs(e,H,Q,he)}}T_(),C=St;break}catch(ge){lp(e,ge)}while(!0);return t&&e.shellSuspendCounter++,Ji=Ga=null,lt=a,ie.H=r,ie.A=n,Xe===null&&(_t=null,et=0,wn()),C}function T_(){for(;Xe!==null;)hp(Xe)}function M_(e,t){var i=lt;lt|=2;var a=up(),r=dp();_t!==e||et!==t?(fo=null,ho=Be()+500,Is(e,t)):Os=tr(e,t);e:do try{if(ht!==0&&Xe!==null){t=Xe;var n=ui;t:switch(ht){case 1:ht=0,ui=null,qs(e,t,n,1);break;case 2:case 9:if(hh(n)){ht=0,ui=null,fp(t);break}t=function(){ht!==2&&ht!==9||_t!==e||(ht=7),qi(e)},n.then(t,t);break e;case 3:ht=7;break e;case 4:ht=5;break e;case 7:hh(n)?(ht=0,ui=null,fp(t)):(ht=0,ui=null,qs(e,t,n,7));break;case 5:var C=null;switch(Xe.tag){case 26:C=Xe.memoizedState;case 5:case 27:var H=Xe;if(C?sm(C):H.stateNode.complete){ht=0,ui=null;var Q=H.sibling;if(Q!==null)Xe=Q;else{var he=H.return;he!==null?(Xe=he,_o(he)):Xe=null}break t}}ht=0,ui=null,qs(e,t,n,5);break;case 6:ht=0,ui=null,qs(e,t,n,6);break;case 8:Bc(),St=6;break e;default:throw Error(k(462))}}A_();break}catch(ge){lp(e,ge)}while(!0);return Ji=Ga=null,ie.H=a,ie.A=r,lt=i,Xe!==null?0:(_t=null,et=0,wn(),St)}function A_(){for(;Xe!==null&&!Re();)hp(Xe)}function hp(e){var t=Tf(e.alternate,e,ra);e.memoizedProps=e.pendingProps,t===null?_o(e):Xe=t}function fp(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=yf(i,t,t.pendingProps,t.type,void 0,et);break;case 11:t=yf(i,t,t.pendingProps,t.type.render,t.ref,et);break;case 5:Wl(t);var a=t;a===Lt&&(Ye?(Tn(a),a.tag===5&&a.stateNode!=null&&(vt=a.stateNode)):(Tn(a),Ye=!0));default:Af(i,t),t=Xe=th(t,ra),t=Tf(i,t,ra)}e.memoizedProps=e.pendingProps,t===null?_o(e):Xe=t}function qs(e,t,i,a){Ji=Ga=null,Wl(t),js=null,br=0;var r=t.return;try{if(__(e,r,t,i,et)){St=1,Kn(e,gi(i,e.current)),Xe=null;return}}catch(n){if(r!==null)throw Xe=r,n;St=1,Kn(e,gi(i,e.current)),Xe=null;return}t.flags&32768?(Ye||a===1?e=!0:Os||(et&536870912)!==0?e=!1:(Ta=e=!0,(a===2||a===9||a===3||a===6)&&(a=$t.current,a!==null&&a.tag===13&&(a.flags|=16384))),pp(t,e)):_o(t)}function _o(e){var t=e;do{if((t.flags&32768)!==0){pp(t,Ta);return}e=t.return;var i=y_(t.alternate,t,ra);if(i!==null){Xe=i;return}if(t=t.sibling,t!==null){Xe=t;return}Xe=t=e}while(t!==null);St===0&&(St=5)}function pp(e,t){do{var i=w_(e.alternate,e);if(i!==null){i.flags&=32767,Xe=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){Xe=e;return}Xe=e=i}while(e!==null);St=6,Xe=null}function mp(e,t,i,a,r,n,C,H,Q,he,ge,be){e.cancelPendingCommit=null;do vo();while(yt!==0);if((lt&6)!==0)throw Error(k(327));if(t!==null){if(t===e.current)throw Error(k(177));e===_t&&(Xe=_t=null,et=0),ns=t,Mi=e,Ii=i,zc=r,sp=a,D_(e,t,i,C,H,Q,be)}}function D_(e,t,i,a,r,n,C){var H=t.lanes|t.childLanes;if(Oc=H,H|=bl,ag(e,i,H,a,r,n),Hs=null,(i&335544064)===i?(Us=r_(e),a=10262):(Us=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,B_(Se,function(){return qc(),null})):(e.callbackNode=null,e.callbackPriority=0),io=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=ie.T,ie.T=null,r=ce.p,ce.p=2,n=lt,lt|=4;try{S_(e,t,i)}finally{lt=n,ce.p=r,ie.T=a}}yt=1,io?Bs=av(C,e.containerInfo,Us,Uc,$c,N_,Ic,qc,R_):(Uc(),$c(),Ic())}function R_(e){if(yt!==0){var t=Mi.onRecoverableError;t(e,{componentStack:null})}}function N_(){yt===3&&(yt=0,Zf(ns,Mi),yt=4)}function Uc(){if(yt===1){yt=0;var e=Mi,t=ns,i=Ii,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=ie.T,ie.T=null;var r=ce.p;ce.p=2;var n=lt;lt|=4;try{Dr=ro=!1,Yf(t,e,i),i=eu;var C=Wd(e.containerInfo),H=i.focusedElem,Q=i.selectionRange;if(C!==H&&H&&H.ownerDocument&&Vd(H.ownerDocument.documentElement,H)){if(Q!==null&&pl(H)){var he=Q.start,ge=Q.end;if(ge===void 0&&(ge=he),"selectionStart"in H)H.selectionStart=he,H.selectionEnd=Math.min(ge,H.value.length);else{var be=H.ownerDocument||document,le=be&&be.defaultView||window;if(le.getSelection){var me=le.getSelection(),Te=H.textContent.length,Le=Math.min(Q.start,Te),Ge=Q.end===void 0?Le:Math.min(Q.end,Te);!me.extend&&Le>Ge&&(C=Ge,Ge=Le,Le=C);var de=Fd(H,Le),ne=Fd(H,Ge);if(de&&ne&&(me.rangeCount!==1||me.anchorNode!==de.node||me.anchorOffset!==de.offset||me.focusNode!==ne.node||me.focusOffset!==ne.offset)){var pe=be.createRange();pe.setStart(de.node,de.offset),me.removeAllRanges(),Le>Ge?(me.addRange(pe),me.extend(ne.node,ne.offset)):(pe.setEnd(ne.node,ne.offset),me.addRange(pe))}}}}for(be=[],me=H;me=me.parentNode;)me.nodeType===1&&be.push({element:me,left:me.scrollLeft,top:me.scrollTop});for(typeof H.focus=="function"&&H.focus(),H=0;H<be.length;H++){var ve=be[H];ve.element.scrollLeft=ve.left,ve.element.scrollTop=ve.top}}Xs=!!Jc,eu=Jc=null}finally{lt=n,ce.p=r,ie.T=a}}e.current=t,yt=2}}function $c(){if(yt===2){yt=0;var e=Mi,t=ns,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=ie.T,ie.T=null;var a=ce.p;ce.p=2;var r=lt;lt|=4;try{Ff(e,t.alternate,t)}finally{lt=r,ce.p=a,ie.T=i}}yt=3}}function Ic(){if(yt===4||yt===3){yt=0;var e=Bs;Bs=null,Ke();var t=Mi,i=ns,a=Ii,r=sp,n=(a&335544064)===a?10262:10256;if((i.subtreeFlags&n)!==0||(i.flags&n)!==0?yt=5:(yt=0,ns=Mi=null,gp(t,t.pendingLanes)),n=t.pendingLanes,n===0&&(Aa=null),Xo(a),i=i.stateNode,Rt&&typeof Rt.onCommitFiberRoot=="function")try{Rt.onCommitFiberRoot(si,i,void 0,(i.current.flags&128)===128)}catch{}if(r!==null){i=ie.T,n=ce.p,ce.p=2,ie.T=null;try{for(var C=t.onRecoverableError,H=0;H<r.length;H++){var Q=r[H];C(Q.value,{componentStack:Q.stack})}}finally{ie.T=i,ce.p=n}}if(r=Hs,C=Us,Us=null,r!==null&&(Hs=null,C===null&&(C=[]),e!==null))for(Q=0;Q<r.length;Q++)i=(0,r[Q])(C),i!==void 0&&e.finished.finally(i);(Ii&3)!==0&&vo(),qi(t),n=t.pendingLanes,(a&261930)!==0&&(n&42)!==0?t===po?Or++:(Or=0,po=t):(Or=0,po=null),zr(0)}}function gp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,gr(t)))}function vo(){return Bs!==null&&(Bs.skipTransition(),Bs=null),Uc(),$c(),Ic(),qc()}function qc(){if(yt!==5)return!1;var e=Mi,t=Oc;Oc=0;var i=Xo(Ii),a=ie.T,r=ce.p;try{ce.p=32>i?32:i,ie.T=null,i=zc,zc=null;var n=Mi,C=Ii;if(yt=0,ns=Mi=null,Ii=0,(lt&6)!==0)throw Error(k(331));var H=lt;if(lt|=4,tp(n.current),Qf(n,n.current,C,i),lt=H,zr(0,!1),Rt&&typeof Rt.onPostCommitFiberRoot=="function")try{Rt.onPostCommitFiberRoot(si,n)}catch{}return!0}finally{ce.p=r,ie.T=a,gp(e,t)}}function _p(e,t,i){t=gi(i,t),t=rc(e.stateNode,t,2),e=wa(e,t,2),e!==null&&(ir(e,2),qi(e))}function ft(e,t,i){if(e.tag===3)_p(e,e,i);else for(;t!==null;){if(t.tag===3){_p(t,e,i);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Aa===null||!Aa.has(a))){e=gi(i,e),i=ff(2),a=wa(t,i,2),a!==null&&(pf(i,a,t,e),ir(a,2),qi(a));break}}t=t.return}}function Fc(e,t,i){var a=e.pingCache;if(a===null){a=e.pingCache=new E_;var r=new Set;a.set(t,r)}else r=a.get(t),r===void 0&&(r=new Set,a.set(t,r));r.has(i)||(Nc=!0,r.add(i),e=L_.bind(null,e,t,i),t.then(e,e))}function L_(e,t,i){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,_t===e&&(et&i)===i&&((St===4||St===3&&(et&62914560)===et&&300>Be()-uo)&&(lt&2)===0?Is(e,0):co|=i,zs===et&&(zs=0)),qi(e)}function vp(e,t){t===0&&(t=id()),e=Va(e,t),e!==null&&(ir(e,t),qi(e))}function O_(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),vp(e,i)}function z_(e,t){var i=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(i=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(k(314))}a!==null&&a.delete(t),vp(e,i)}function B_(e,t){return we(e,t)}var Fs=null,Vs=null,Vc=!1,bo=!1,Wc=!1,Ra=0;function qi(e){e!==Vs&&e.next===null&&(Vs===null?Fs=Vs=e:Vs=Vs.next=e),bo=!0,Vc||(Vc=!0,U_())}function zr(e,t){if(!Wc&&bo){Wc=!0;do for(var i=!1,a=Fs;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var n=0;else{var C=a.suspendedLanes,H=a.pingedLanes;n=(1<<31-ri(42|e)+1)-1,n&=r&~(C&~H),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(i=!0,wp(a,n))}else n=et,n=cn(a,a===_t?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(n&3)===0||tr(a,n)||(i=!0,wp(a,n));a=a.next}while(i);Wc=!1}}function H_(){bp()}function bp(){bo=Vc=!1;var e=0;Ra!==0&&X_()&&(e=Ra);for(var t=Be(),i=null,a=Fs;a!==null;){var r=a.next,n=xp(a,t);n===0?(a.next=null,i===null?Fs=r:i.next=r,r===null&&(Vs=i)):(i=a,(e!==0||(n&3)!==0)&&(bo=!0)),a=r}yt!==0&&yt!==5||zr(e),Ra!==0&&(Ra=0)}function xp(e,t){for(var i=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,n=e.pendingLanes&-62914561;0<n;){var C=31-ri(n),H=1<<C,Q=r[C];Q===-1?((H&i)===0||(H&a)!==0)&&(r[C]=ig(H,t)):Q<=t&&(e.expiredLanes|=H),n&=~H}if(t=_t,i=et,i=cn(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,i===0||e===t&&(ht===2||ht===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&je(a),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||tr(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(a!==null&&je(a),Xo(i)){case 2:case 8:i=Ct;break;case 32:i=Se;break;case 268435456:i=ct;break;default:i=Se}return a=yp.bind(null,e),i=we(i,a),e.callbackPriority=t,e.callbackNode=i,t}return a!==null&&a!==null&&je(a),e.callbackPriority=2,e.callbackNode=null,2}function yp(e,t){if(yt!==0&&yt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(vo()&&e.callbackNode!==i)return null;var a=et;return a=cn(e,e===_t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(np(e,a,t),xp(e,Be()),e.callbackNode!=null&&e.callbackNode===i?yp.bind(null,e):null)}function wp(e,t){if(vo())return null;np(e,t,!0)}function U_(){Q_(function(){(lt&6)!==0?we(mt,H_):bp()})}function Pc(){if(Ra===0){var e=Xa;e===0&&(e=nn,nn<<=1,(nn&261888)===0&&(nn=256)),Ra=e}return Ra}function Sp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:pn(e)}function $_(e,t,i,a,r){if(t==="submit"&&i&&i.stateNode===r){var n=Sp((r[Xt]||null).action),C=a.submitter;C&&(t=(t=C[Xt]||null)?Sp(t.formAction):C.getAttribute("formAction"),t!==null&&(n=t,C=null));var H=new vn("action","action",null,a,r);e.push({event:H,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ra!==0){var Q=new FormData(r,C);ec(i,{pending:!0,data:Q,method:r.method,action:n},null,Q)}}else typeof n=="function"&&(H.preventDefault(),Q=new FormData(r,C),ec(i,{pending:!0,data:Q,method:r.method,action:n},n,Q))},currentTarget:r}]})}}for(var Gc=0;Gc<vl.length;Gc++){var Kc=vl[Gc],I_=Kc.toLowerCase(),q_=Kc[0].toUpperCase()+Kc.slice(1);ki(I_,"on"+q_)}ki(Kd,"onAnimationEnd"),ki(Yd,"onAnimationIteration"),ki(Xd,"onAnimationStart"),ki("dblclick","onDoubleClick"),ki("focusin","onFocus"),ki("focusout","onBlur"),ki(Zg,"onTransitionRun"),ki(Qg,"onTransitionStart"),ki(Jg,"onTransitionCancel"),ki(Zd,"onTransitionEnd"),hs("onMouseEnter",["mouseout","mouseover"]),hs("onMouseLeave",["mouseout","mouseover"]),hs("onPointerEnter",["pointerout","pointerover"]),hs("onPointerLeave",["pointerout","pointerover"]),Ia("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ia("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ia("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ia("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ia("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ia("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Br="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),F_=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Br));function Cp(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var a=e[i],r=a.event;a=a.listeners;e:{var n=void 0;if(t)for(var C=a.length-1;0<=C;C--){var H=a[C],Q=H.instance,he=H.currentTarget;if(H=H.listener,Q!==n&&r.isPropagationStopped())break e;n=H,r.currentTarget=he;try{n(r)}catch(ge){yn(ge)}r.currentTarget=null,n=Q}else for(C=0;C<a.length;C++){if(H=a[C],Q=H.instance,he=H.currentTarget,H=H.listener,Q!==n&&r.isPropagationStopped())break e;n=H,r.currentTarget=he;try{n(r)}catch(ge){yn(ge)}r.currentTarget=null,n=Q}}}}function Ze(e,t){var i=t[ld];i===void 0&&(i=t[ld]=new Set);var a=e+"__bubble";i.has(a)||(kp(t,e,2,!1),i.add(a))}function Yc(e,t,i){var a=0;t&&(a|=4),kp(i,e,a,t)}var xo="_reactListening"+Math.random().toString(36).slice(2);function Xc(e){if(!e[xo]){e[xo]=!0,dd.forEach(function(i){i!=="selectionchange"&&(F_.has(i)||Yc(i,!1,e),Yc(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xo]||(t[xo]=!0,Yc("selectionchange",!1,t))}}function kp(e,t,i,a){switch(pm(t)){case 2:var r=Ov;break;case 8:r=zv;break;default:r=gu}i=r.bind(null,t,i,e),r=void 0,!sl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(t,i,{capture:!0,passive:r}):e.addEventListener(t,i,!0):r!==void 0?e.addEventListener(t,i,{passive:r}):e.addEventListener(t,i,!1)}function Zc(e,t,i,a,r){var n=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var C=a.tag;if(C===3||C===4){var H=a.stateNode.containerInfo;if(H===r)break;if(C===4)for(C=a.return;C!==null;){var Q=C.tag;if((Q===3||Q===4)&&C.stateNode.containerInfo===r)return;C=C.return}for(;H!==null;){if(C=$a(H),C===null)return;if(Q=C.tag,Q===5||Q===6||Q===26||Q===27){a=n=C;continue e}H=H.parentNode}}a=a.return}Cd(function(){var he=n,ge=il(i),be=[];e:{var le=Qd.get(e);if(le!==void 0){var me=vn,Te=e;switch(e){case"keypress":if(gn(i)===0)break e;case"keydown":case"keyup":me=jg;break;case"focusin":Te="focus",me=ll;break;case"focusout":Te="blur",me=ll;break;case"beforeblur":case"afterblur":me=ll;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":me=jd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":me=mg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":me=Rg;break;case Kd:case Yd:case Xd:me=vg;break;case Zd:me=Lg;break;case"scroll":case"scrollend":me=fg;break;case"wheel":me=zg;break;case"copy":case"cut":case"paste":me=xg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":me=Md;break;case"submit":me=Ag;break;case"toggle":case"beforetoggle":me=Hg}var Le=(t&4)!==0,Ge=!Le&&(e==="scroll"||e==="scrollend"),de=Le?le!==null?le+"Capture":null:le;Le=[];for(var ne=he,pe;ne!==null;){var ve=ne;if(pe=ve.stateNode,ve=ve.tag,ve!==5&&ve!==26&&ve!==27||pe===null||de===null||(ve=rr(ne,de),ve!=null&&Le.push(Hr(ne,ve,pe))),Ge)break;ne=ne.return}0<Le.length&&(le=new me(le,Te,null,i,ge),be.push({event:le,listeners:Le}))}}if((t&7)===0){e:{if(me=e==="mouseover"||e==="pointerover",le=e==="mouseout"||e==="pointerout",me&&i!==tl&&(Te=i.relatedTarget||i.fromElement)&&($a(Te)||Te[cs]))break e;(le||me)&&(Te=ge.window===ge?ge:(me=ge.ownerDocument)?me.defaultView||me.parentWindow:window,le?(me=i.relatedTarget||i.toElement,le=he,me=me?$a(me):null,me!==null&&(Ge=I(me),Le=me.tag,me!==Ge||Le!==5&&Le!==27&&Le!==6)&&(me=null)):(le=null,me=he),le!==me&&(Le=jd,ve="onMouseLeave",de="onMouseEnter",ne="mouse",(e==="pointerout"||e==="pointerover")&&(Le=Md,ve="onPointerLeave",de="onPointerEnter",ne="pointer"),Ge=le==null?Te:sr(le),pe=me==null?Te:sr(me),Te=new Le(ve,ne+"leave",le,i,ge),Te.target=Ge,Te.relatedTarget=pe,ve=null,$a(ge)===he&&(Le=new Le(de,ne+"enter",me,i,ge),Le.target=pe,Le.relatedTarget=Ge,ve=Le),Ge=ve,Le=le&&me?E(le,me,V_):null,le!==null&&Ep(be,Te,le,Le,!1),me!==null&&Ge!==null&&Ep(be,Ge,me,Le,!0)))}e:{if(le=he?sr(he):window,me=le.nodeName&&le.nodeName.toLowerCase(),me==="select"||me==="input"&&le.type==="file")var Ne=Bd;else if(Od(le))if(Hd)Ne=Kg;else{Ne=Pg;var tt=Wg}else me=le.nodeName,!me||me.toLowerCase()!=="input"||le.type!=="checkbox"&&le.type!=="radio"?he&&el(he.elementType)&&(Ne=Bd):Ne=Gg;if(Ne&&(Ne=Ne(e,he))){zd(be,Ne,i,ge);break e}tt&&tt(e,le,he)}switch(tt=he?sr(he):window,e){case"focusin":(Od(tt)||tt.contentEditable==="true")&&(vs=tt,ml=he,fr=null);break;case"focusout":fr=ml=vs=null;break;case"mousedown":gl=!0;break;case"contextmenu":case"mouseup":case"dragend":gl=!1,Pd(be,i,ge);break;case"selectionchange":if(Xg)break;case"keydown":case"keyup":Pd(be,i,ge)}var ze;if(ul)e:{switch(e){case"compositionstart":var Ie="onCompositionStart";break e;case"compositionend":Ie="onCompositionEnd";break e;case"compositionupdate":Ie="onCompositionUpdate";break e}Ie=void 0}else _s?Nd(e,i)&&(Ie="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(Ie="onCompositionStart");Ie&&(Ad&&i.locale!=="ko"&&(_s||Ie!=="onCompositionStart"?Ie==="onCompositionEnd"&&_s&&(ze=kd()):(fa=ge,rl="value"in fa?fa.value:fa.textContent,_s=!0)),tt=yo(he,Ie),0<tt.length&&(Ie=new Td(Ie,e,null,i,ge),be.push({event:Ie,listeners:tt}),ze?Ie.data=ze:(ze=Ld(i),ze!==null&&(Ie.data=ze)))),(ze=$g?Ig(e,i):qg(e,i))&&(Ie=yo(he,"onBeforeInput"),0<Ie.length&&(tt=new Td("onBeforeInput","beforeinput",null,i,ge),be.push({event:tt,listeners:Ie}),tt.data=ze)),$_(be,e,he,i,ge)}Cp(be,t)})}function Hr(e,t,i){return{instance:e,listener:t,currentTarget:i}}function yo(e,t){for(var i=t+"Capture",a=[];e!==null;){var r=e,n=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||n===null||(r=rr(e,i),r!=null&&a.unshift(Hr(e,r,n)),r=rr(e,t),r!=null&&a.push(Hr(e,r,n))),e.tag===3)return a;e=e.return}return[]}function V_(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ep(e,t,i,a,r){for(var n=t._reactName,C=[];i!==null&&i!==a;){var H=i,Q=H.alternate,he=H.stateNode;if(H=H.tag,Q!==null&&Q===a)break;H!==5&&H!==26&&H!==27||he===null||(Q=he,r?(he=rr(i,n),he!=null&&C.unshift(Hr(i,he,Q))):r||(he=rr(i,n),he!=null&&C.push(Hr(i,he,Q)))),i=i.return}C.length!==0&&e.push({event:t,listeners:C})}var W_=/\r\n?/g,P_=/\u0000|\uFFFD/g;function jp(e){return(typeof e=="string"?e:""+e).replace(W_,`
`).replace(P_,"")}function Tp(e,t){return t=jp(t),jp(e)===t}function pt(e,t,i,a,r,n){switch(i){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||ps(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&ps(e,""+a);else return;break;case"className":fn(e,"class",a);break;case"tabIndex":fn(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":fn(e,i,a);break;case"style":wd(e,a,n);return;case"data":if(t!=="object"){fn(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(i);break}a=pn(a),e.setAttribute(i,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(i==="formAction"?(t!=="input"&&pt(e,t,"name",r.name,r,null),pt(e,t,"formEncType",r.formEncType,r,null),pt(e,t,"formMethod",r.formMethod,r,null),pt(e,t,"formTarget",r.formTarget,r,null)):(pt(e,t,"encType",r.encType,r,null),pt(e,t,"method",r.method,r,null),pt(e,t,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(i);break}a=pn(a),e.setAttribute(i,a);break;case"onClick":a!=null&&(e.onclick=Ri);return;case"onScroll":a!=null&&Ze("scroll",e);return;case"onScrollEnd":a!=null&&Ze("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(k(61));if(i=a.__html,i!=null){if(r.children!=null)throw Error(k(60));(n!=null?n.__html:void 0)!==i&&(e.innerHTML=i)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}i=pn(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(i,a):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":a===!0?e.setAttribute(i,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(i,a):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(i,a):e.removeAttribute(i);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(i):e.setAttribute(i,a);break;case"popover":Ze("beforetoggle",e),Ze("toggle",e),hn(e,"popover",a);break;case"xlinkActuate":Gi(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Gi(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Gi(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Gi(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Gi(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Gi(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Gi(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Gi(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Gi(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":hn(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=dg.get(i)||i,hn(e,i,a);else return}nt=!0}function Qc(e,t,i,a,r,n){switch(i){case"style":wd(e,a,n);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(k(61));if(i=a.__html,i!=null){if(r.children!=null)throw Error(k(60));(n!=null?n.__html:void 0)!==i&&(e.innerHTML=i)}}break;case"children":if(typeof a=="string")ps(e,a);else if(typeof a=="number"||typeof a=="bigint")ps(e,""+a);else return;break;case"onScroll":a!=null&&Ze("scroll",e);return;case"onScrollEnd":a!=null&&Ze("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Ri);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!hd.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(r=i.endsWith("Capture"),n=i.slice(2,r?i.length-7:void 0),t=e[Xt]||null,t=t!=null?t[i]:null,typeof t=="function"&&e.removeEventListener(n,t,r),typeof a=="function")){typeof t!="function"&&t!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(n,a,r);break e}nt=!0,i in e?e[i]=a:a===!0?e.setAttribute(i,""):hn(e,i,a)}return}nt=!0}function Ft(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ze("error",e),Ze("load",e);var a=!1,r=!1,n;for(n in i)if(i.hasOwnProperty(n)){var C=i[n];if(C!=null)switch(n){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(k(137,t));default:pt(e,t,n,C,i,null)}}r&&pt(e,t,"srcSet",i.srcSet,i,null),a&&pt(e,t,"src",i.src,i,null);return;case"input":Ze("invalid",e);var H=n=C=r=null,Q=null,he=null;for(a in i)if(i.hasOwnProperty(a)){var ge=i[a];if(ge!=null)switch(a){case"name":r=ge;break;case"type":C=ge;break;case"checked":Q=ge;break;case"defaultChecked":he=ge;break;case"value":n=ge;break;case"defaultValue":H=ge;break;case"children":case"dangerouslySetInnerHTML":if(ge!=null)throw Error(k(137,t));break;default:pt(e,t,a,ge,i,null)}}vd(e,n,H,Q,he,C,r,!1);return;case"select":Ze("invalid",e),a=C=n=null;for(r in i)if(i.hasOwnProperty(r)&&(H=i[r],H!=null))switch(r){case"value":n=H;break;case"defaultValue":C=H;break;case"multiple":a=H;default:pt(e,t,r,H,i,null)}t=n,i=C,e.multiple=!!a,t!=null?fs(e,!!a,t,!1):i!=null&&fs(e,!!a,i,!0);return;case"textarea":Ze("invalid",e),n=r=a=null;for(C in i)if(i.hasOwnProperty(C)&&(H=i[C],H!=null))switch(C){case"value":a=H;break;case"defaultValue":r=H;break;case"children":n=H;break;case"dangerouslySetInnerHTML":if(H!=null)throw Error(k(91));break;default:pt(e,t,C,H,i,null)}xd(e,a,r,n);return;case"option":for(Q in i)if(i.hasOwnProperty(Q)&&(a=i[Q],a!=null))switch(Q){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:pt(e,t,Q,a,i,null)}return;case"dialog":Ze("beforetoggle",e),Ze("toggle",e),Ze("cancel",e),Ze("close",e);break;case"iframe":case"object":Ze("load",e);break;case"video":case"audio":for(a=0;a<Br.length;a++)Ze(Br[a],e);break;case"image":Ze("error",e),Ze("load",e);break;case"details":Ze("toggle",e);break;case"embed":case"source":case"link":Ze("error",e),Ze("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(he in i)if(i.hasOwnProperty(he)&&(a=i[he],a!=null))switch(he){case"children":case"dangerouslySetInnerHTML":throw Error(k(137,t));default:pt(e,t,he,a,i,null)}return;default:if(el(t)){for(ge in i)i.hasOwnProperty(ge)&&(a=i[ge],a!==void 0&&Qc(e,t,ge,a,i,void 0));return}}for(H in i)i.hasOwnProperty(H)&&(a=i[H],a!=null&&pt(e,t,H,a,i,null))}var G_={};function K_(e,t,i,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,n=null,C=null,H=null,Q=null,he=null,ge=null;for(me in i){var be=i[me];if(i.hasOwnProperty(me)&&be!=null)switch(me){case"checked":break;case"value":break;case"defaultValue":Q=be;default:a.hasOwnProperty(me)||pt(e,t,me,null,a,be)}}for(var le in a){var me=a[le];if(be=i[le],a.hasOwnProperty(le)&&(me!=null||be!=null))switch(le){case"type":me!==be&&(nt=!0),n=me;break;case"name":me!==be&&(nt=!0),r=me;break;case"checked":me!==be&&(nt=!0),he=me;break;case"defaultChecked":me!==be&&(nt=!0),ge=me;break;case"value":me!==be&&(nt=!0),C=me;break;case"defaultValue":me!==be&&(nt=!0),H=me;break;case"children":case"dangerouslySetInnerHTML":if(me!=null)throw Error(k(137,t));break;default:me!==be&&pt(e,t,le,me,a,be)}}Qo(e,C,H,Q,he,ge,n,r);return;case"select":me=C=H=le=null;for(n in i)if(Q=i[n],i.hasOwnProperty(n)&&Q!=null)switch(n){case"value":break;case"multiple":me=Q;default:a.hasOwnProperty(n)||pt(e,t,n,null,a,Q)}for(r in a)if(n=a[r],Q=i[r],a.hasOwnProperty(r)&&(n!=null||Q!=null))switch(r){case"value":n!==Q&&(nt=!0),le=n;break;case"defaultValue":n!==Q&&(nt=!0),H=n;break;case"multiple":n!==Q&&(nt=!0),C=n;default:n!==Q&&pt(e,t,r,n,a,Q)}t=H,i=C,a=me,le!=null?fs(e,!!i,le,!1):!!a!=!!i&&(t!=null?fs(e,!!i,t,!0):fs(e,!!i,i?[]:"",!1));return;case"textarea":me=le=null;for(H in i)if(r=i[H],i.hasOwnProperty(H)&&r!=null&&!a.hasOwnProperty(H))switch(H){case"value":break;case"children":break;default:pt(e,t,H,null,a,r)}for(C in a)if(r=a[C],n=i[C],a.hasOwnProperty(C)&&(r!=null||n!=null))switch(C){case"value":r!==n&&(nt=!0),le=r;break;case"defaultValue":r!==n&&(nt=!0),me=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(k(91));break;default:r!==n&&pt(e,t,C,r,a,n)}bd(e,le,me);return;case"option":for(var Te in i)if(le=i[Te],i.hasOwnProperty(Te)&&le!=null&&!a.hasOwnProperty(Te))switch(Te){case"selected":e.selected=!1;break;default:pt(e,t,Te,null,a,le)}for(Q in a)if(le=a[Q],me=i[Q],a.hasOwnProperty(Q)&&le!==me&&(le!=null||me!=null))switch(Q){case"selected":le!==me&&(nt=!0),e.selected=le&&typeof le!="function"&&typeof le!="symbol";break;default:pt(e,t,Q,le,a,me)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Le in i)le=i[Le],i.hasOwnProperty(Le)&&le!=null&&!a.hasOwnProperty(Le)&&pt(e,t,Le,null,a,le);for(he in a)if(le=a[he],me=i[he],a.hasOwnProperty(he)&&le!==me&&(le!=null||me!=null))switch(he){case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(k(137,t));break;default:pt(e,t,he,le,a,me)}return;default:if(el(t)){for(var Ge in i)le=i[Ge],i.hasOwnProperty(Ge)&&le!==void 0&&!a.hasOwnProperty(Ge)&&Qc(e,t,Ge,void 0,a,le);for(ge in a)le=a[ge],me=i[ge],!a.hasOwnProperty(ge)||le===me||le===void 0&&me===void 0||Qc(e,t,ge,le,a,me);return}}for(var de in i)le=i[de],i.hasOwnProperty(de)&&le!=null&&!a.hasOwnProperty(de)&&pt(e,t,de,null,a,le);for(be in a)le=a[be],me=i[be],!a.hasOwnProperty(be)||le===me||le==null&&me==null||pt(e,t,be,le,a,me)}function Mp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Y_(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),a=0;a<i.length;a++){var r=i[a],n=r.transferSize,C=r.initiatorType,H=r.duration;if(n&&H&&Mp(C)){for(C=0,H=r.responseEnd,a+=1;a<i.length;a++){var Q=i[a],he=Q.startTime;if(he>H)break;var ge=Q.transferSize,be=Q.initiatorType;ge&&Mp(be)&&(Q=Q.responseEnd,C+=ge*(Q<H?1:(H-he)/(Q-he)))}if(--a,t+=8*(n+C)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Jc=null,eu=null;function Ur(e){return e.nodeType===9?e:e.ownerDocument}function Ap(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Rp(e,t,i,a){return i=Ur(i).createElement(e),i[Ht]=a,i[Xt]=t,Ft(i,e,t),Nt(i),i}function tu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var iu=null;function X_(){var e=window.event;return e&&e.type==="popstate"?e===iu?!1:(iu=e,!0):(iu=null,!1)}var au=typeof setTimeout=="function"?setTimeout:void 0,Z_=typeof clearTimeout=="function"?clearTimeout:void 0,Np=typeof Promise=="function"?Promise:void 0,Lp=typeof requestAnimationFrame=="function"?requestAnimationFrame:au,Q_=typeof queueMicrotask=="function"?queueMicrotask:typeof Np<"u"?function(e){return Np.resolve(null).then(e).catch(J_)}:au;function J_(e){setTimeout(function(){throw e})}function Na(e){return e==="head"}function Op(e,t){var i=t,a=0;do{var r=i.nextSibling;if(e.removeChild(i),r&&r.nodeType===8)if(i=r.data,i==="/$"||i==="/&"){if(a===0){e.removeChild(r),Zs(t);return}a--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")a++;else if(i==="html")du(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,du(i);for(var n=i.firstChild;n;){var C=n.nextSibling,H=n.nodeName;n[ar]||H==="SCRIPT"||H==="STYLE"||H==="LINK"&&n.rel.toLowerCase()==="stylesheet"||i.removeChild(n),n=C}}else i==="body"&&du(e.ownerDocument.body);i=r}while(i);Zs(t)}function zp(e,t){var i=e;e=0;do{var a=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),a&&a.nodeType===8)if(i=a.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=a}while(i)}function Bp(e,t,i){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,i!=null&&(e.style.viewTransitionClass=i),i=getComputedStyle(e),i.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var r=a=0;r<t.length;r++){var n=t[r];0<n.width&&0<n.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+i.paddingTop,e.marginBottom="-"+i.paddingBottom)}}function Hp(e,t){e=e.style,t=t.style;var i=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(i=t.display,e.display=i==null||typeof i=="boolean"?"":i,i=t.margin,i!=null?e.margin=i:(i=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=i==null||typeof i=="boolean"?"":i,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function ev(e,t,i){return i=i.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=i.innerHeight&&e.left<=i.innerWidth}}function su(e){var t=e.getBoundingClientRect(),i=getComputedStyle(e);return ev(t,i,e)}function tv(e){return e.documentElement.clientHeight}function iv(e){this.addEventListener("load",e),this.addEventListener("error",e)}function av(e,t,i,a,r,n,C,H,Q){var he=t.nodeType===9?t:t.ownerDocument;try{var ge=he.startViewTransition({update:function(){var le=he.defaultView,me=le.navigation&&le.navigation.transition,Te=he.fonts.status;a();var Le=[];if(Te==="loaded"&&(tv(he),he.fonts.status==="loading"&&Le.push(he.fonts.ready)),Te=Le.length,e!==null)for(var Ge=e.suspenseyImages,de=0,ne=0;ne<Ge.length;ne++){var pe=Ge[ne];if(!pe.complete){var ve=pe.getBoundingClientRect();if(0<ve.bottom&&0<ve.right&&ve.top<le.innerHeight&&ve.left<le.innerWidth){if(de+=rm(pe),de>Co){Le.length=Te;break}pe=new Promise(iv.bind(pe)),Le.push(pe)}}}if(0<Le.length)return le=Promise.race([Promise.all(Le),new Promise(function(Ne){return setTimeout(Ne,500)})]).then(r,r),(me?Promise.allSettled([me.finished,le]):le).then(n,n);if(r(),me)return me.finished.then(n,n);n()},types:i});he.__reactViewTransition=ge;var be=[];return ge.ready.then(function(){for(var le=he.documentElement.getAnimations({subtree:!0}),me=0;me<le.length;me++){var Te=le[me],Le=Te.effect,Ge=Le.pseudoElement;if(Ge!=null&&Ge.startsWith("::view-transition")){be.push(Te),Te=Le.getKeyframes();for(var de=Ge=void 0,ne=!0,pe=0;pe<Te.length;pe++){var ve=Te[pe],Ne=ve.width;if(Ge===void 0)Ge=Ne;else if(Ge!==Ne){ne=!1;break}if(Ne=ve.height,de===void 0)de=Ne;else if(de!==Ne){ne=!1;break}delete ve.width,delete ve.height,ve.transform==="none"&&delete ve.transform}ne&&Ge!==void 0&&de!==void 0&&(Le.setKeyframes(Te),ne=getComputedStyle(Le.target,Le.pseudoElement),ne.width!==Ge||ne.height!==de)&&(ne=Te[0],ne.width=Ge,ne.height=de,ne=Te[Te.length-1],ne.width=Ge,ne.height=de,Le.setKeyframes(Te))}}C()},function(le){he.__reactViewTransition===ge&&(he.__reactViewTransition=null);try{if(typeof le=="object"&&le!==null)switch(le.name){case"InvalidStateError":(le.message==="View transition was skipped because document visibility state is hidden."||le.message==="Skipping view transition because document visibility state has become hidden."||le.message==="Skipping view transition because viewport size changed."||le.message==="Transition was aborted because of invalid state")&&(le=null)}le!==null&&Q(le)}finally{a(),r(),C()}}),ge.finished.finally(function(){for(var le=0;le<be.length;le++)be[le].cancel();he.__reactViewTransition===ge&&(he.__reactViewTransition=null),H()}),ge}catch{return a(),r(),C(),null}}function os(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}os.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},os.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,i=e.getAnimations({subtree:!0}),a=[],r=0;r<i.length;r++){var n=i[r].effect;n!==null&&n.target===e&&n.pseudoElement===t&&a.push(i[r])}return a},os.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Up(e){return{name:e,group:new os("group",e),imagePair:new os("image-pair",e),old:new os("old",e),new:new os("new",e)}}function fi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(e,t,i){var a=null,r=null;if(!(i!=null&&typeof i!="boolean"&&(a=i.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this._eventListeners;if(Ip(n,e,t,i)===-1){var C=this,H=t;i!=null&&typeof i!="boolean"&&i.once===!0&&(H=function(Q){C.removeEventListener(e,t,i),typeof t=="function"?t.call(this,Q):t.handleEvent(Q)}),a!==null&&(r=C.removeEventListener.bind(C,e,t,i),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Ws(i),n.push({type:e,listener:t,optionsOrUseCapture:i,attachedListener:H,cleanup:r}),h(this._fragmentFiber.child,!1,sv,e,H,a)}this._eventListeners=n}};function sv(e,t,i,a){return l(e).addEventListener(t,i,a),!1}fi.prototype.removeEventListener=function(e,t,i){var a=this._eventListeners;if(a!==null&&(t=Ip(a,e,t,i),t!==-1)){var r=a[t];i=r.attachedListener;var n=r.cleanup;r=Ws(r.optionsOrUseCapture),h(this._fragmentFiber.child,!1,rv,e,i,r),a.splice(t,1),n!==null&&n()}};function rv(e,t,i,a){return l(e).removeEventListener(t,i,a),!1}function Ws(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function $p(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ip(e,t,i,a){if(e.length===0)return-1;a=$p(a);for(var r=0;r<e.length;r++){var n=e[r];if(n.type===t&&n.listener===i&&$p(n.optionsOrUseCapture)===a)return r}return-1}fi.prototype.dispatchEvent=function(e){var t=v(this._fragmentFiber);if(t===null)return!0;t=l(t);var i=this._eventListeners;if(i!==null&&0<i.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(i)for(var r=0;r<i.length;r++){var n=i[r];a.addEventListener(n.type,n.attachedListener,Ws(n.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),i)for(r=0;r<i.length;r++)n=i[r],a.removeEventListener(n.type,n.attachedListener,Ws(n.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)},fi.prototype.focus=function(e){h(this._fragmentFiber.child,!0,qp,e,void 0,void 0)};function qp(e,t){return e.tag===6?!1:(e=l(e),_v(e,t))}fi.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,ru,t,void 0,void 0);for(var i=t.length-1;0<=i&&!qp(t[i],e);i--);};function ru(e,t){return t.push(e),!1}fi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=l(e),e=Ur(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,nv,e,void 0,void 0))};function nv(e,t){return e.tag===6?!1:(e=l(e),e===t||e.contains(t)?(t.blur(),!0):!1)}fi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,ov,e,void 0,void 0)};function ov(e,t){return e.tag===6||(e=l(e),t.observe(e)),!1}fi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,lv,e,void 0,void 0);for(var i=t=0;i<Ai.length;i++){var a=Ai[i];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Ai[t++]=a}Ai.length=t}};function lv(e,t){return e.tag===6||(e=l(e),t.unobserve(e)),!1}var Ai=[],nu=!1;function cv(e,t,i){Ai.push({fragmentInstance:e,observer:t,instance:i}),nu||(nu=!0,vv(function(){nu=!1;var a=Ai;Ai=[];for(var r=0;r<a.length;r++){var n=a[r];n.observer.unobserve(n.instance)}}))}fi.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,uv,e,void 0,void 0),e};function uv(e,t){if(e.tag===6){e=e.stateNode;var i=e.ownerDocument.createRange();i.selectNodeContents(e),t.push.apply(t,i.getClientRects())}else e=l(e),t.push.apply(t,e.getClientRects());return!1}fi.prototype.getRootNode=function(e){var t=v(this._fragmentFiber);return t===null?this:l(t).getRootNode(e)},fi.prototype.compareDocumentPosition=function(e){var t=v(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];h(this._fragmentFiber.child,!1,ru,i,void 0,void 0);var a=l(t);if(i.length===0){if(i=a,w(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(i=t)}t=this._fragmentFiber;var r=a=i.compareDocumentPosition(e);return i===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(t)[1],i===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=l(i).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=l(i[0]),r=l(i[i.length-1]);var n=w(this._fragmentFiber)?t.parentElement:a;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=n.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var C=t.compareDocumentPosition(e),H=r.compareDocumentPosition(e),Q=C&Node.DOCUMENT_POSITION_CONTAINED_BY||H&Node.DOCUMENT_POSITION_CONTAINED_BY;return H=a&&n&&C&Node.DOCUMENT_POSITION_FOLLOWING&&H&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||n&&r===e||Q||H?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!n&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:C,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||dv(t,this._fragmentFiber,i[0],i[i.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function dv(e,t,i,a,r){var n=$a(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!n)e:{for(;n!==null;){if(n.tag===7&&(n===t||n.alternate===t)){i=!0;break e}n=n.return}i=!1}return i}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=r.ownerDocument,r===n||r===n.documentElement||r===n.body;e:{for(n=t,t=v(t);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==t&&n.alternate!==t)){n=!0;break e}n=n.return}n=!1}return n}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!n)&&!(t=n===i)&&(t=E(i,n,j),t===null?t=!1:(h(t,!0,u,n,i),n=d,d=null,t=n!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!n)&&!(t=n===a)&&(t=E(a,n,j),t===null?t=!1:(h(t,!0,g,n,a),n=d,o=d=null,t=n!==null)),t):!1}function Fp(e,t){var i=e.ownerDocument.createRange();i.selectNodeContents(e),e=i.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(k(566));var t=[];h(this._fragmentFiber.child,!1,ru,t,void 0,void 0);var i=e!==!1;if(t.length===0){var a=A(this._fragmentFiber);if(a=i?a[1]||a[0]||v(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=l(a),Fp(e,i);return}if(a=l(a),a.nodeType!==9){if(a.nodeType===11){i="host"in a?a.host:null,i!==null&&i.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=i?t.length-1:0;a!==(i?-1:t.length);){var r=t[a];r.tag===6?(r=l(r),Fp(r,i)):l(r).scrollIntoView(e),a+=i?-1:1}};function hv(e,t){return e=l(e),Vp(e,t),!1}function Vp(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Wp(e,t){var i=t._eventListeners;if(i!==null)for(var a=0;a<i.length;a++){var r=i[a];e.addEventListener(r.type,r.attachedListener,Ws(r.optionsOrUseCapture))}e.nodeType!==3&&(i=t._observers,i!==null&&i.forEach(function(n){for(var C=0,H=0;H<Ai.length;H++){var Q=Ai[H];(Q.fragmentInstance!==t||Q.observer!==n||Q.instance!==e)&&(Ai[C++]=Q)}Ai.length=C,n.observe(e)}),Vp(e,t))}function fv(e,t){var i=t._eventListeners;if(i!==null)for(var a=0;a<i.length;a++){var r=i[a];e.removeEventListener(r.type,r.attachedListener,Ws(r.optionsOrUseCapture))}e.nodeType!==3&&(i=t._observers,i!==null&&i.forEach(function(n){typeof n.rootMargin=="string"?cv(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ou(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":ou(i),dn(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function pv(e,t,i,a){for(;e.nodeType===1;){var r=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ar])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(n=e.getAttribute("rel"),n==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(n!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(n=e.getAttribute("src"),(n!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&n&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var n=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===n)return e}else return e;if(e=yi(e.nextSibling),e===null)break}return null}function mv(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=yi(e.nextSibling),e===null))return null;return e}function Pp(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=yi(e.nextSibling),e===null))return null;return e}function lu(e){return e.data==="$?"||e.data==="$~"}function cu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function gv(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var a=function(){t(),i.removeEventListener("DOMContentLoaded",a)};i.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function yi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var uu=null;function Gp(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return yi(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function Kp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function _v(e,t){function i(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",i,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",i,!0)}return a}function vv(e){Lp(function(){Lp(function(t){return e(t)})})}function Yp(e,t,i){switch(t=Ur(i),e){case"html":if(e=t.documentElement,!e)throw Error(k(452));return e;case"head":if(e=t.head,!e)throw Error(k(453));return e;case"body":if(e=t.body,!e)throw Error(k(454));return e;default:throw Error(k(451))}}function Xp(e,t,i){for(var a in i){var r=i[a];i.hasOwnProperty(a)&&r!=null&&pt(e,t,a,null,G_,r)}i.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ri&&(e.onclick=null),dn(e)}function du(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dn(e)}var wi=new Map,Zp=new Set;function $r(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var na=ce.d;ce.d={f:bv,r:xv,D:yv,C:wv,L:Sv,m:Cv,X:Ev,S:kv,M:jv};function bv(){var e=na.f(),t=mo();return e||t}function xv(e){var t=us(e);t!==null&&t.tag===5&&t.type==="form"?Qh(t):na.r(e)}var Ps=typeof document>"u"?null:document;function Qp(e,t,i){var a=Ps;if(a&&typeof t=="string"&&t){var r=pi(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof i=="string"&&(r+='[crossorigin="'+i+'"]'),Zp.has(r)||(Zp.add(r),e={rel:e,crossOrigin:i,href:t},a.querySelector(r)===null&&(t=a.createElement("link"),Ft(t,"link",e),Nt(t),a.head.appendChild(t)))}}function yv(e){na.D(e),Qp("dns-prefetch",e,null)}function wv(e,t){na.C(e,t),Qp("preconnect",e,t)}function Sv(e,t,i){na.L(e,t,i);var a=Ps;if(a&&e&&t){var r='link[rel="preload"][as="'+pi(t)+'"]';t==="image"&&i&&i.imageSrcSet?(r+='[imagesrcset="'+pi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(r+='[imagesizes="'+pi(i.imageSizes)+'"]')):r+='[href="'+pi(e)+'"]';var n=r;switch(t){case"style":n=Gs(e);break;case"script":n=Ks(e)}if(!(wi.has(n)||(e=S({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),wi.set(n,e),a.querySelector(r)!==null||t==="style"&&a.querySelector(Ir(n))||t==="script"&&a.querySelector(qr(n))))){var C=a.createElement("link");Ft(C,"link",e),t==="style"&&(C[un]=!0,C.onload=C.onerror=function(){ud(C)}),Nt(C),a.head.appendChild(C)}}}function Cv(e,t){na.m(e,t);var i=Ps;if(i&&e){var a=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+pi(a)+'"][href="'+pi(e)+'"]',n=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=Ks(e)}if(!wi.has(n)&&(e=S({rel:"modulepreload",href:e},t),wi.set(n,e),i.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(qr(n)))return}a=i.createElement("link"),Ft(a,"link",e),Nt(a),i.head.appendChild(a)}}}function kv(e,t,i){na.S(e,t,i);var a=Ps;if(a&&e){var r=ds(a).hoistableStyles,n=Gs(e);t=t||"default";var C=r.get(n);if(!C){var H={loading:0,preload:null};if(C=a.querySelector(Ir(n)))H.loading=5;else{e=S({rel:"stylesheet",href:e,"data-precedence":t},i),(i=wi.get(n))&&hu(e,i);var Q=C=a.createElement("link");Nt(Q),Ft(Q,"link",e),Q._p=new Promise(function(he,ge){Q.onload=he,Q.onerror=ge}),Q.addEventListener("load",function(){H.loading|=1}),Q.addEventListener("error",function(){H.loading|=2}),H.loading|=4,wo(C,t,a)}C={type:"stylesheet",instance:C,count:1,state:H},r.set(n,C)}}}function Ev(e,t){na.X(e,t);var i=Ps;if(i&&e){var a=ds(i).hoistableScripts,r=Ks(e),n=a.get(r);n||(n=i.querySelector(qr(r)),n||(e=S({src:e,async:!0},t),(t=wi.get(r))&&fu(e,t),n=i.createElement("script"),Nt(n),Ft(n,"link",e),i.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(r,n))}}function jv(e,t){na.M(e,t);var i=Ps;if(i&&e){var a=ds(i).hoistableScripts,r=Ks(e),n=a.get(r);n||(n=i.querySelector(qr(r)),n||(e=S({src:e,async:!0,type:"module"},t),(t=wi.get(r))&&fu(e,t),n=i.createElement("script"),Nt(n),Ft(n,"link",e),i.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(r,n))}}function Jp(e,t,i,a){var r=(r=He.current)?$r(r):null;if(!r)throw Error(k(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Gs(i.href),t=ds(r).hoistableStyles,a=t.get(i),a||(a={type:"style",instance:null,count:0,state:null},t.set(i,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Gs(i.href);var n=ds(r).hoistableStyles,C=n.get(e);if(C||(r=r.ownerDocument||r,C={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(e,C),(n=r.querySelector(Ir(e)))?n._p||(C.instance=n,C.state.loading=5):(n=wi.get(e),n||(n={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},wi.set(e,n)),Tv(r,e,n,C.state))),t&&a===null)throw Error(k(528,""));return C}if(t&&a!==null)throw Error(k(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(i=Ks(i),t=ds(r).hoistableScripts,a=t.get(i),a||(a={type:"script",instance:null,count:0,state:null},t.set(i,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(k(444,e))}}function Gs(e){return'href="'+pi(e)+'"'}function Ir(e){return'link[rel="stylesheet"]['+e+"]"}function em(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Tv(e,t,i,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[un]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[un]=!0,t.onload=t.onerror=ud.bind(null,t),Ft(t,"link",i),Nt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Ks(e){return'[src="'+pi(e)+'"]'}function qr(e){return"script[async]"+e}function tm(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+pi(i.href)+'"]');if(a)return t.instance=a,Nt(a),a;var r=S({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Nt(a),Ft(a,"style",r),wo(a,i.precedence,e),t.instance=a;case"stylesheet":r=Gs(i.href);var n=e.querySelector(Ir(r));if(n)return t.state.loading|=4,t.instance=n,Nt(n),n;a=em(i),(r=wi.get(r))&&hu(a,r),n=(e.ownerDocument||e).createElement("link"),Nt(n);var C=n;return C._p=new Promise(function(H,Q){C.onload=H,C.onerror=Q}),Ft(n,"link",a),t.state.loading|=4,wo(n,i.precedence,e),t.instance=n;case"script":return n=Ks(i.src),(r=e.querySelector(qr(n)))?(t.instance=r,Nt(r),r):(a=i,(r=wi.get(n))&&(a=S({},i),fu(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Nt(r),Ft(r,"link",a),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(k(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,wo(a,i.precedence,e));return t.instance}function wo(e,t,i){for(var a=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,n=r,C=0;C<a.length;C++){var H=a[C];if(H.dataset.precedence===t)n=H;else if(n!==r)break}n?n.parentNode.insertBefore(e,n.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function hu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function fu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var So=null;function im(e,t,i){if(So===null){var a=new Map,r=So=new Map;r.set(i,a)}else r=So,a=r.get(i),a||(a=new Map,r.set(i,a));if(a.has(e))return a;for(a.set(e,null),i=i.getElementsByTagName(e),r=0;r<i.length;r++){var n=i[r];if(!(n[ar]||n[Ht]||e==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var C=n.getAttribute(t)||"";C=e+C;var H=a.get(C);H?H.push(n):a.set(C,[n])}}return a}function pu(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function Mv(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function am(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function sm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function rm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function nm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=rm(t),e.suspenseyImages.push(t)),e=Rv.bind(e),t.decode().then(e,e))}function Av(e,t,i,a){if(i.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var r=Gs(a.href),n=t.querySelector(Ir(r));if(n){t=n._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Fr.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=n,Nt(n);return}n=t.ownerDocument||t,a=em(a),(r=wi.get(r))&&hu(a,r),n=n.createElement("link"),Nt(n);var C=n;C._p=new Promise(function(H,Q){C.onload=H,C.onerror=Q}),Ft(n,"link",a),i.instance=n}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=Fr.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var Co=0;function Dv(e,t){return e.stylesheets&&e.count===0&&Eo(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var a=setTimeout(function(){if(e.stylesheets&&Eo(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4+t);0<e.imgBytes&&Co===0&&(Co=62500*Y_());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Eo(e,e.stylesheets),e.unsuspend)){var n=e.unsuspend;e.unsuspend=null,n()}},(e.imgBytes>Co?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function om(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Eo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Fr(){this.count--,om(this)}function Rv(){this.imgCount--,om(this)}var ko=null;function Eo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ko=new Map,t.forEach(Nv,e),ko=null,Fr.call(e))}function Nv(e,t){if(!(t.state.loading&4)){var i=ko.get(e);if(i)var a=i.get(null);else{i=new Map,ko.set(e,i);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<r.length;n++){var C=r[n];(C.nodeName==="LINK"||C.getAttribute("media")!=="not all")&&(i.set(C.dataset.precedence,C),a=C)}a&&i.set(null,a)}r=t.instance,C=r.getAttribute("data-precedence"),n=i.get(C)||a,n===a&&i.set(null,r),i.set(C,r),this.count++,a=Fr.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),n?n.parentNode.insertBefore(r,n.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Ys={$$typeof:ee,Provider:null,Consumer:null,_currentValue:P,_currentValue2:P,_threadCount:0};function Lv(e,t,i,a,r,n,C,H,Q){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ko(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ko(0),this.hiddenUpdates=Ko(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=n,this.onRecoverableError=C,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=Q,this.transitionTypes=null,this.incompleteTransitions=new Map}function lm(e,t,i,a,r,n,C,H,Q,he,ge,be){return e=new Lv(e,t,i,C,Q,he,ge,be,H),t=1,n===!0&&(t|=24),n=Zt(3,null,null,t),e.current=n,n.stateNode=e,t=Ml(),t.refCount++,e.pooledCache=t,t.refCount++,n.memoizedState={element:a,isDehydrated:i,cache:t},Nl(n),e}function cm(e){return e?(e=ys,e):ys}function um(e,t,i,a,r,n){r=cm(r),a.context===null?a.context=r:a.pendingContext=r,a=ya(t),a.payload={element:i},n=n===void 0?null:n,n!==null&&(a.callback=n),i=wa(e,a,t),i!==null&&(ti(i,e,t),xr(i,e,t))}function dm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function mu(e,t){dm(e,t),(e=e.alternate)&&dm(e,t)}function hm(e){if(e.tag===13||e.tag===31){var t=Va(e,67108864);t!==null&&ti(t,e,67108864),mu(e,67108864)}}function fm(e){if(e.tag===13||e.tag===31){var t=hi();t=Yo(t);var i=Va(e,t);i!==null&&ti(i,e,t),mu(e,t)}}var Xs=!0;function Ov(e,t,i,a){var r=ie.T;ie.T=null;var n=ce.p;try{ce.p=2,gu(e,t,i,a)}finally{ce.p=n,ie.T=r}}function zv(e,t,i,a){var r=ie.T;ie.T=null;var n=ce.p;try{ce.p=8,gu(e,t,i,a)}finally{ce.p=n,ie.T=r}}function gu(e,t,i,a){if(Xs){var r=_u(a);if(r===null)Zc(e,t,a,jo,i),mm(e,a);else if(Hv(r,e,t,i,a))a.stopPropagation();else if(mm(e,a),t&4&&-1<Bv.indexOf(e)){for(;r!==null;){var n=us(r);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var C=Ua(n.pendingLanes);if(C!==0){var H=n;for(H.pendingLanes|=2,H.entangledLanes|=2;C;){var Q=1<<31-ri(C);H.entanglements[1]|=Q,C&=~Q}qi(n),(lt&6)===0&&(ho=Be()+500,zr(0))}}break;case 31:case 13:H=Va(n,2),H!==null&&ti(H,n,2),mo(),mu(n,2)}if(n=_u(a),n===null&&Zc(e,t,a,jo,i),n===r)break;r=n}r!==null&&a.stopPropagation()}else Zc(e,t,a,null,i)}}function _u(e){return e=il(e),vu(e)}var jo=null;function vu(e){if(jo=null,e=$a(e),e!==null){var t=I(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=z(t),e!==null)return e;e=null}else if(i===31){if(e=c(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return jo=e,null}function pm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Me()){case mt:return 2;case Ct:return 8;case Se:case $e:return 32;case ct:return 268435456;default:return 32}default:return 32}}var bu=!1,La=null,Oa=null,za=null,Vr=new Map,Wr=new Map,Ba=[],Bv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function mm(e,t){switch(e){case"focusin":case"focusout":La=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":Vr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wr.delete(t.pointerId)}}function Pr(e,t,i,a,r,n){return e===null||e.nativeEvent!==n?(e={blockedOn:t,domEventName:i,eventSystemFlags:a,nativeEvent:n,targetContainers:[r]},t!==null&&(t=us(t),t!==null&&hm(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function Hv(e,t,i,a,r){switch(t){case"focusin":return La=Pr(La,e,t,i,a,r),!0;case"dragenter":return Oa=Pr(Oa,e,t,i,a,r),!0;case"mouseover":return za=Pr(za,e,t,i,a,r),!0;case"pointerover":var n=r.pointerId;return Vr.set(n,Pr(Vr.get(n)||null,e,t,i,a,r)),!0;case"gotpointercapture":return n=r.pointerId,Wr.set(n,Pr(Wr.get(n)||null,e,t,i,a,r)),!0}return!1}function gm(e){var t=$a(e.target);if(t!==null){var i=I(t);if(i!==null){if(t=i.tag,t===13){if(t=z(i),t!==null){e.blockedOn=t,od(e.priority,function(){fm(i)});return}}else if(t===31){if(t=c(i),t!==null){e.blockedOn=t,od(e.priority,function(){fm(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function To(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=_u(e.nativeEvent);if(i===null){i=e.nativeEvent;var a=new i.constructor(i.type,i);tl=a,i.target.dispatchEvent(a),tl=null}else return t=us(i),t!==null&&hm(t),e.blockedOn=i,!1;t.shift()}return!0}function _m(e,t,i){To(e)&&i.delete(t)}function Uv(){bu=!1,La!==null&&To(La)&&(La=null),Oa!==null&&To(Oa)&&(Oa=null),za!==null&&To(za)&&(za=null),Vr.forEach(_m),Wr.forEach(_m)}function Mo(e,t){e.blockedOn===t&&(e.blockedOn=null,bu||(bu=!0,p.unstable_scheduleCallback(p.unstable_NormalPriority,Uv)))}var Ao=null;function vm(e){Ao!==e&&(Ao=e,p.unstable_scheduleCallback(p.unstable_NormalPriority,function(){Ao===e&&(Ao=null);for(var t=0;t<e.length;t+=3){var i=e[t],a=e[t+1],r=e[t+2];if(typeof a!="function"){if(vu(a||i)===null)continue;break}var n=us(i);n!==null&&(e.splice(t,3),t-=3,ec(n,{pending:!0,data:r,method:i.method,action:a},a,r))}}))}function Zs(e){function t(Q){return Mo(Q,e)}La!==null&&Mo(La,e),Oa!==null&&Mo(Oa,e),za!==null&&Mo(za,e),Vr.forEach(t),Wr.forEach(t);for(var i=0;i<Ba.length;i++){var a=Ba[i];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Ba.length&&(i=Ba[0],i.blockedOn===null);)gm(i),i.blockedOn===null&&Ba.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(a=0;a<i.length;a+=3){var r=i[a],n=i[a+1],C=r[Xt]||null;if(typeof n=="function")C||vm(i);else if(C){var H=null;if(n&&n.hasAttribute("formAction")){if(r=n,C=n[Xt]||null)H=C.formAction;else if(vu(r)!==null)continue}else H=C.action;typeof H=="function"?i[a+1]=H:(i.splice(a,3),a-=3),vm(i)}}}function bm(){function e(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(C){return r=C})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),a||setTimeout(i,20)}function i(){if(!a&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function xu(e){this._internalRoot=e}Do.prototype.render=xu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(k(409));var i=t.current,a=hi();um(i,a,e,t,null,null)},Do.prototype.unmount=xu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;um(e.current,2,null,e,null,null),mo(),t[cs]=null}};function Do(e){this._internalRoot=e}Do.prototype.unstable_scheduleHydration=function(e){if(e){var t=nd();e={blockedOn:null,target:e,priority:t};for(var i=0;i<Ba.length&&t!==0&&t<Ba[i].priority;i++);Ba.splice(i,0,e),i===0&&gm(e)}};var xm=x.version;if(xm!=="19.3.1")throw Error(k(527,xm,"19.3.1"));ce.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=m(t),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var $v={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ie,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ro=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ro.isDisabled&&Ro.supportsFiber)try{si=Ro.inject($v),Rt=Ro}catch{}}return Kr.createRoot=function(e,t){if(!B(e))throw Error(k(299));var i=!1,a="",r=cf,n=uf,C=df;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(C=t.onRecoverableError)),t=lm(e,1,!1,null,null,i,a,null,r,n,C,bm),e[cs]=t.current,Xc(e),new xu(t)},Kr.hydrateRoot=function(e,t,i){if(!B(e))throw Error(k(299));var a=!1,r="",n=cf,C=uf,H=df,Q=null;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(r=i.identifierPrefix),i.onUncaughtError!==void 0&&(n=i.onUncaughtError),i.onCaughtError!==void 0&&(C=i.onCaughtError),i.onRecoverableError!==void 0&&(H=i.onRecoverableError),i.formState!==void 0&&(Q=i.formState)),t=lm(e,1,!0,t,i??null,a,r,Q,n,C,H,bm),t.context=cm(null),i=t.current,a=hi(),a=Yo(a),r=ya(a),r.callback=null,wa(i,r,a),i=a,t.current.lanes=i,ir(t,i),qi(t),e[cs]=t.current,Xc(e),new Do(t)},Kr.version="19.3.1",Kr}var Am;function Jv(){if(Am)return Su.exports;Am=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(x){console.error(x)}}return p(),Su.exports=Qv(),Su.exports}var e1=Jv();const t1=y0(e1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=p=>p.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),a1=p=>p.replace(/^([A-Z])|[\s-_]+(\w)/g,(x,D,k)=>k?k.toUpperCase():D.toLowerCase()),Dm=p=>{const x=a1(p);return x.charAt(0).toUpperCase()+x.slice(1)},w0=(...p)=>p.filter((x,D,k)=>!!x&&x.trim()!==""&&k.indexOf(x)===D).join(" ").trim(),s1=p=>{for(const x in p)if(x.startsWith("aria-")||x==="role"||x==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var r1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=R.forwardRef(({color:p="currentColor",size:x=24,strokeWidth:D=2,absoluteStrokeWidth:k,className:B="",children:I,iconNode:z,...c},f)=>R.createElement("svg",{ref:f,...r1,width:x,height:x,stroke:p,strokeWidth:k?Number(D)*24/Number(x):D,className:w0("lucide",B),...!I&&!s1(c)&&{"aria-hidden":"true"},...c},[...z.map(([m,_])=>R.createElement(m,_)),...Array.isArray(I)?I:[I]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=(p,x)=>{const D=R.forwardRef(({className:k,...B},I)=>R.createElement(n1,{ref:I,iconNode:x,className:w0(`lucide-${i1(Dm(p))}`,`lucide-${p}`,k),...B}));return D.displayName=Dm(p),D};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],l1=qe("activity",o1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["path",{d:"m16 3 4 4-4 4",key:"1x1c3m"}],["path",{d:"M20 7H4",key:"zbl0bi"}],["path",{d:"m8 21-4-4 4-4",key:"h9nckh"}],["path",{d:"M4 17h16",key:"g4d7ey"}]],u1=qe("arrow-right-left",c1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],h1=qe("arrow-right",d1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",key:"7n84p3"}]],Rm=qe("at-sign",f1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],Vo=qe("bot",p1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Qr=qe("check",m1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],an=qe("chevron-down",g1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],tn=qe("chevron-right",_1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],b1=qe("chevron-up",v1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],S0=qe("copy",x1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],C0=qe("cpu",y1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Nm=qe("download",w1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],k0=qe("eye",S1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=[["path",{d:"M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5",key:"1couwa"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"1y4qbx"}]],k1=qe("file-pen",C1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M9 15h6",key:"cctwl0"}],["path",{d:"M12 18v-6",key:"17g6i2"}]],j1=qe("file-plus",E1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],er=qe("file-text",T1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=[["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5",key:"1w6njk"}],["circle",{cx:"13",cy:"12",r:"2",key:"1j92g6"}],["path",{d:"M18 19c-2.8 0-5-2.2-5-5v8",key:"pkpw2h"}],["circle",{cx:"20",cy:"19",r:"2",key:"1obnsp"}]],Wo=qe("folder-git-2",M1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]],D1=qe("folder-open",A1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],E0=qe("folder-plus",R1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],j0=qe("folder",N1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],O1=qe("git-branch",L1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],B1=qe("globe",z1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],Yu=qe("hard-drive",H1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],T0=qe("key-round",U1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",key:"1pdavp"}],["path",{d:"M20.054 15.987H3.946",key:"14rxg9"}]],I1=qe("laptop",$1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q1=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Xu=qe("lock",q1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],V1=qe("log-out",F1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=[["path",{d:"M6 19v-3",key:"1nvgqn"}],["path",{d:"M10 19v-3",key:"iu8nkm"}],["path",{d:"M14 19v-3",key:"kcehxu"}],["path",{d:"M18 19v-3",key:"1vh91z"}],["path",{d:"M8 11V9",key:"63erz4"}],["path",{d:"M16 11V9",key:"fru6f3"}],["path",{d:"M12 11V9",key:"ha00sb"}],["path",{d:"M2 15h20",key:"16ne18"}],["path",{d:"M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z",key:"lhddv3"}]],P1=qe("memory-stick",W1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],K1=qe("menu",G1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["path",{d:"M5 12h14",key:"1ays0h"}]],X1=qe("minus",Y1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],M0=qe("moon",Z1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=[["path",{d:"M13.234 20.252 21 12.3",key:"1cbrk9"}],["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",key:"1pkts6"}]],J1=qe("paperclip",Q1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],tb=qe("play",eb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],ha=qe("plus",ib);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Po=qe("refresh-cw",ab);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],A0=qe("rotate-ccw",sb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],nb=qe("save",rb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Go=qe("search",ob);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],D0=qe("shield-alert",lb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ub=qe("shield-check",cb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],R0=qe("shield",db);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],N0=qe("square",hb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],L0=qe("sun",fb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],O0=qe("terminal",pb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],z0=qe("trash-2",mb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],_b=qe("upload",gb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",key:"q3hayz"}],["path",{d:"m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06",key:"1go1hn"}],["path",{d:"m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8",key:"qlwsc0"}]],Zu=qe("webhook",vb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Io=qe("x",bb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],yb=qe("wrench",xb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Sb=qe("zap",wb);class Cb{constructor(x){Fi(this,"ws",null);Fi(this,"seq",1);Fi(this,"pending",new Map);Fi(this,"openQueue",[]);Fi(this,"listeners",new Set);Fi(this,"statusListeners",new Set);Fi(this,"closed",!1);Fi(this,"reconnectTimer",null);Fi(this,"hostId");this.hostId=x,this.connect()}connect(){if(this.closed)return;const x=window.location.protocol==="https:"?"wss:":"ws:",D=localStorage.getItem("reins_token")||"",k=new URLSearchParams({host_id:this.hostId});D&&k.set("token",D);const B=`${x}//${window.location.host}/api/ws/client?${k.toString()}`,I=new WebSocket(B);this.ws=I,I.onopen=()=>{this.statusListeners.forEach(c=>c(!0));const z=this.openQueue.splice(0,this.openQueue.length);for(const c of z)c.send()},I.onmessage=z=>{try{const c=JSON.parse(z.data);if(c.method&&!c.id){this.listeners.forEach(f=>f(c));return}if(c.id!==void 0&&c.id!==null){const f=String(c.id),m=this.pending.get(f);m&&(window.clearTimeout(m.timer),this.pending.delete(f),c.error?m.reject(new Error(c.error.message||`RPC error ${c.error.code}`)):m.resolve(c.result))}}catch{}},I.onclose=()=>{this.ws=null,this.statusListeners.forEach(c=>c(!1));const z=this.openQueue.splice(0,this.openQueue.length);for(const c of z)c.reject(new Error("WebSocket disconnected before opening"));this.pending.forEach(c=>{window.clearTimeout(c.timer),c.reject(new Error("WebSocket disconnected"))}),this.pending.clear(),this.closed||(this.reconnectTimer=window.setTimeout(()=>this.connect(),1800))}}onNotification(x){return this.listeners.add(x),()=>this.listeners.delete(x)}onConnectionChange(x){return this.statusListeners.add(x),()=>this.statusListeners.delete(x)}call(x,D={},k=3e4){return new Promise((B,I)=>{if(this.closed){I(new Error("Relay WebSocket closed"));return}const z=()=>{if(!this.ws||this.ws.readyState!==WebSocket.OPEN){I(new Error("Relay WebSocket not connected"));return}const c=`r_${this.seq++}`,f=window.setTimeout(()=>{this.pending.delete(c),I(new Error(`RPC timeout: ${x}`))},k);this.pending.set(c,{resolve:B,reject:I,timer:f}),this.ws.send(JSON.stringify({jsonrpc:"2.0",id:c,method:x,params:D}))};if(this.ws&&this.ws.readyState===WebSocket.OPEN){z();return}if(!this.ws||this.ws.readyState===WebSocket.CONNECTING){const c=window.setTimeout(()=>{const m=this.openQueue.findIndex(_=>_===f);m>=0&&(this.openQueue.splice(m,1),I(new Error(`RPC timeout waiting for WebSocket: ${x}`)))},k),f={send:()=>{window.clearTimeout(c),z()},reject:m=>{window.clearTimeout(c),I(m)}};this.openQueue.push(f);return}I(new Error("Relay WebSocket not connected"))})}close(){var x;this.closed=!0,this.reconnectTimer!==null&&window.clearTimeout(this.reconnectTimer),(x=this.ws)==null||x.close(),this.ws=null}}async function ii(p,x={}){const D=new Headers(x.headers),k=localStorage.getItem("reins_token");k&&!D.has("Authorization")&&D.set("Authorization",`Bearer ${k}`),x.body&&!D.has("Content-Type")&&D.set("Content-Type","application/json");const B=await fetch(p,{...x,headers:D,credentials:"include"}),I=await B.text();let z={};try{z=I?JSON.parse(I):{}}catch{z={error:I}}if(!B.ok)throw new Error(z.error||`HTTP ${B.status}`);return z}function Qe({tone:p="neutral",size:x="sm",dot:D,live:k,icon:B,count:I,max:z=99,className:c,children:f,...m}){const _=kb.includes(p)?p:"neutral",h=x==="md"?"md":"sm",v=typeof I=="number"&&Number.isFinite(I),w=v?null:k||D?"dot":B!=null&&B!==!1?"icon":null;return!v&&!w&&(f==null||f===!1||f==="")?null:s.jsxs(s.Fragment,{children:[s.jsx("style",{href:"ui-badge-clean",precedence:"default",children:Ab}),s.jsxs("span",{className:["ui-bdgc",c].filter(Boolean).join(" "),"data-tone":_,"data-size":h,"data-count":v?"":void 0,"data-lead":w??void 0,...m,children:[w==="dot"&&s.jsx("span",{className:"ui-bdgc__dot","data-live":k?"":void 0,"aria-hidden":"true"}),w==="icon"&&s.jsx("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:s.jsx(Tb,{icon:B})}),v?Eb(I,z):s.jsx("span",{className:"ui-bdgc__label",children:f})]})]})}const kb=["neutral","info","success","warning","danger","purple"],Eb=(p,x)=>{const D=Math.max(0,Math.floor(p)),k=Math.max(0,Math.floor(Number.isFinite(x)?x:99)),B=I=>new Intl.NumberFormat().format(I);return D>k?`${B(k)}+`:B(D)},jb=p=>Array.isArray(p)&&p.length>0&&p.every(x=>Array.isArray(x)&&typeof x[0]=="string");function Tb({icon:p}){return jb(p)?s.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:p.map(([x,{key:D,...k}],B)=>R.createElement(x,{...k,key:String(D??B),..."strokeWidth"in k?{strokeWidth:Mb}:null}))}):s.jsx(s.Fragment,{children:p})}const Mb=2,Ab=`
/* Colors as variables – override them on .ui-bdgc (see Theming in the docs) */
.ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-bdgc-neutral-fg: rgba(0, 0, 0, 0.61);
  --ui-bdgc-neutral-dot: rgba(0, 0, 0, 0.3);
  --ui-bdgc-info-bg: var(--aui-info-soft, #008ff519);
  --ui-bdgc-info-fg: var(--aui-info, #006dcbf2);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00a43319);
  --ui-bdgc-success-fg: var(--aui-success, #007d2ee0);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #ff9c0029);
  --ui-bdgc-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #f52b0018);
  --ui-bdgc-danger-fg: var(--aui-danger, #d72400da);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 11%, transparent);
  --ui-bdgc-purple-fg: #8a35d6;

  --bg: var(--ui-bdgc-neutral-bg);
  --fg: var(--ui-bdgc-neutral-fg);
  --dot: currentColor;
  --h: 18px;
  --pad: 6px;
  --lead: 4px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdgc[data-size="md"] {
  --h: 20px;
  --pad: 7px;
  --lead: 5px;
  --mark: 13px;
  gap: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdgc[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdgc[data-tone="neutral"] { --dot: var(--ui-bdgc-neutral-dot); }
.ui-bdgc[data-tone="info"] { --bg: var(--ui-bdgc-info-bg); --fg: var(--ui-bdgc-info-fg); }
.ui-bdgc[data-tone="success"] { --bg: var(--ui-bdgc-success-bg); --fg: var(--ui-bdgc-success-fg); }
.ui-bdgc[data-tone="warning"] { --bg: var(--ui-bdgc-warning-bg); --fg: var(--ui-bdgc-warning-fg); }
.ui-bdgc[data-tone="danger"] { --bg: var(--ui-bdgc-danger-bg); --fg: var(--ui-bdgc-danger-fg); }
.ui-bdgc[data-tone="purple"] { --bg: var(--ui-bdgc-purple-bg); --fg: var(--ui-bdgc-purple-fg); }

/* Long text ends in … instead of pushing the row wider */
.ui-bdgc__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdgc__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdgc__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdgc-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdgc-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdgc__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdgc__icon > svg,
.ui-bdgc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdgc[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 5px;
  border-radius: 999px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdgc__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-bdgc-neutral-fg: rgba(255, 255, 255, 0.62);
  --ui-bdgc-neutral-dot: rgba(255, 255, 255, 0.34);
  --ui-bdgc-info-bg: var(--aui-info-soft, #0077ff3a);
  --ui-bdgc-info-fg: var(--aui-info, #70b8ff);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00f04a1f);
  --ui-bdgc-success-fg: var(--aui-success, #5fc88a);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #fb6a0025);
  --ui-bdgc-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #ff35232b);
  --ui-bdgc-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 16%, transparent);
  --ui-bdgc-purple-fg: #c9a2f5;
}
`;function ot({variant:p="primary",size:x="md",loading:D=!1,icon:k,iconRight:B,children:I,className:z,disabled:c,onClick:f,onPointerEnter:m,type:_="button",ref:h,...v}){const w=typeof I=="string"?I:void 0,A=I!=null&&I!==!1&&I!=="",b=!A&&!!(k||B),l=Db.includes(p)?p:"primary",d=Rb.includes(x)?x:"md",o=R.useRef(null),u=R.useRef(0),[g,j]=R.useState(!1);R.useEffect(()=>j(!0),[]);const E=w??"label",S=D&&k?"spinner":Om(k),y=Om(B),M=`${E}|${S}|${y}`,q=R.useRef(M);return R.useLayoutEffect(()=>{const W=o.current;if(!W)return;const G=W.getBoundingClientRect().width,$=u.current,V=q.current!==M;u.current=G,q.current=M,!(!V||!$||Math.abs($-G)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||W.animate([{width:`${$}px`},{width:`${G}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),s.jsxs(s.Fragment,{children:[s.jsx("style",{href:"ui-button-clean",precedence:"default",children:Ob}),s.jsxs("button",{type:_,className:["ui-buttonc",z].filter(Boolean).join(" "),"data-variant":l,"data-size":d,"data-loading":D||void 0,"data-icon-only":b||void 0,"data-icon-left":!b&&!!k||void 0,"data-icon-right":!b&&!!B||void 0,"data-ready":g||void 0,ref:W=>{o.current=W,typeof h=="function"?h(W):h&&(h.current=W)},disabled:c,"aria-busy":D||void 0,"aria-disabled":D||void 0,onClick:W=>{if(D){W.preventDefault();return}f==null||f(W)},onPointerEnter:W=>{const G=W.currentTarget.querySelector(".ui-buttonc__label");G&&w&&!v.title&&(G.title=G.scrollWidth>G.clientWidth+1?w:""),m==null||m(W)},...v,children:[k&&s.jsx("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Lm,children:D?s.jsx(Nb,{}):k},`icon-${S}`),A&&s.jsx("span",{className:"ui-buttonc__label","data-text":w,dir:"auto",children:I},`label-${E}`),B&&s.jsx("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Lm,children:B},`icon-right-${y}`)]})]})}const Db=["primary","secondary","ghost","destructive"],Rb=["sm","md","lg"],Lm=p=>{p.target instanceof HTMLImageElement&&(p.target.style.visibility="hidden")},Nb=()=>s.jsxs("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[s.jsx("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),s.jsx("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),ju=new WeakMap;let Lb=1;function Om(p){if(!R.isValidElement(p)||typeof p.type=="string")return 0;const x=p.type;return ju.has(x)||ju.set(x,Lb++),ju.get(x)}const Ob=`
/* Colors and motion as variables – override them on .ui-buttonc (see Theming in the docs) */
.ui-buttonc {
  --ui-btnc-title: var(--aui-ink, #000);
  --ui-btnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-btnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-btnc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-btnc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-btnc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-btnc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-btnc-surface: var(--aui-surface, #ffffff);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-btnc-wash: rgba(0, 0, 0, 0.03);
  --ui-btnc-danger: var(--aui-danger, #c4320a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-btnc-shine: rgba(255, 255, 255, 0.82);
  --ui-btnc-shine-on-solid: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btnc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btnc-load: 650ms;

  --h: 28px;
  --px: 10px;
  --gap: 6px;
  --fs: 13px;
  --lh: 20px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  box-sizing: border-box;
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: var(--lh);
  letter-spacing: 0;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-btnc-ease),
    opacity 140ms ease;
}

/* Sizes: 24 · 28 · 32 high (taller on touch screens, see below) */
.ui-buttonc[data-size="sm"] {
  --h: 24px;
  --px: 8px;
  --gap: 4px;
  --fs: 12px;
  --lh: 16px;
  --icon: 14px;
  --radius: var(--aui-radius, 6px);
}
.ui-buttonc[data-size="lg"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);
}
/* Touch screens: every size grows to a comfortable tap height – 32 · 34 · 36 – the look stays the same */
@media (pointer: coarse) {
  .ui-buttonc[data-size="sm"] { --h: 32px; }
  .ui-buttonc[data-size="md"] { --h: 34px; }
  .ui-buttonc[data-size="lg"] { --h: 36px; }
}
/* An icon sits closer to the edge than the text, so both look evenly spaced */
.ui-buttonc[data-icon-left] {
  padding-left: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-right] {
  padding-right: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: a dark chip */
.ui-buttonc[data-variant="primary"] {
  background: var(--ui-btnc-solid);
  color: var(--ui-btnc-on-solid);
}
.ui-buttonc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-btnc-solid-hover);
}

/* secondary: white with the card's hairline shadow */
.ui-buttonc[data-variant="secondary"] {
  background: var(--ui-btnc-surface);
  color: var(--ui-btnc-title);
  box-shadow: var(--ui-btnc-shadow);
}
.ui-buttonc[data-variant="secondary"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-btnc-shadow-hover);
}

/* ghost: a muted label, a soft wash appears on hover */
.ui-buttonc[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btnc-muted);
}
.ui-buttonc[data-variant="ghost"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btnc-wash);
  color: var(--ui-btnc-ink);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) .ui-buttonc__icon {
  color: var(--ui-btnc-ink);
}

/* destructive: red label on a minimal red fill, no stroke */
.ui-buttonc[data-variant="destructive"] {
  background: var(--ui-btnc-danger-bg);
  color: var(--ui-btnc-danger);
}
.ui-buttonc[data-variant="destructive"]:hover:not(:disabled) {
  background: var(--ui-btnc-danger-bg-hover);
}

.ui-buttonc .ui-buttonc__icon {
  transition: color 140ms ease;
}
.ui-buttonc:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-buttonc:focus-visible {
  outline: 2px solid var(--ui-btnc-focus);
  outline-offset: 2px;
}
.ui-buttonc:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-buttonc[data-loading] {
  cursor: default;
}

.ui-buttonc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-buttonc__icon {
  overflow: hidden;
}
.ui-buttonc__icon > svg,
.ui-buttonc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-buttonc__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-buttonc {
  overflow: clip;
}
.ui-buttonc[data-ready] .ui-buttonc__label {
  animation: ui-buttonc-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-buttonc[data-ready] .ui-buttonc__icon {
  animation: ui-buttonc-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a light band sweeps across a copy of the dimmed label */
/* A label too long for its parent ends in "…" – the full text shows on hover */
.ui-buttonc__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-buttonc__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btnc-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-buttonc[data-variant="primary"] .ui-buttonc__label::after {
  --ui-btnc-shine: var(--ui-btnc-shine-on-solid);
}
.ui-buttonc[data-loading] .ui-buttonc__label {
  color: color-mix(in srgb, currentColor 50%, transparent);
}
.ui-buttonc[data-loading] .ui-buttonc__label::after {
  opacity: 1;
  animation: ui-buttonc-sweep calc(var(--ui-btnc-load) * 1.6) linear infinite;
}
.ui-buttonc__spinner {
  animation: ui-buttonc-spin 900ms linear infinite;
}

@keyframes ui-buttonc-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-buttonc-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-buttonc-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-buttonc-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-buttonc[data-ready] .ui-buttonc__label,
  .ui-buttonc[data-ready] .ui-buttonc__icon {
    animation: none;
  }
  .ui-buttonc {
    transition-duration: 1ms;
  }
  .ui-buttonc[data-loading] .ui-buttonc__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-buttonc {
  /* primary inverts: a light chip with dark text */
  --ui-btnc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-btnc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-btnc-on-solid: var(--aui-on-primary, #161618);
  --ui-btnc-shine-on-solid: #ffffff;

  --ui-btnc-title: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-btnc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-btnc-surface: var(--aui-surface, #1c1c1e);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-wash: rgba(255, 255, 255, 0.06);
  --ui-btnc-danger: var(--aui-danger, #ff8a7a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-btnc-shine: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the primary button follows its fill – also a brand color from --aui-primary. Browsers without
   color-mix() (Safari before 16.2) keep the fixed hover above */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-buttonc {
    --ui-btnc-solid-hover: color-mix(in srgb, var(--ui-btnc-solid) 91%, transparent);
  }
}
`,zb=({oauthProviders:p,onAuthenticated:x})=>{const[D,k]=R.useState(""),[B,I]=R.useState(!1),[z,c]=R.useState(""),f=async m=>{if(m.preventDefault(),!!D.trim()){I(!0),c("");try{const _=await ii("/api/auth/login",{method:"POST",body:JSON.stringify({access_key:D.trim()})});_.token&&localStorage.setItem("reins_token",_.token),x()}catch(_){c(_.message||"Authentication failed")}finally{I(!1)}}};return s.jsx("div",{style:{display:"grid",placeItems:"center",height:"100%",padding:24},children:s.jsxs("div",{className:"card",style:{width:"100%",maxWidth:420,display:"flex",flexDirection:"column",gap:16},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[s.jsx("div",{style:{width:38,height:38,borderRadius:10,background:"var(--accent-soft)",color:"var(--accent)",display:"grid",placeItems:"center",flexShrink:0},children:s.jsx(ub,{size:20})}),s.jsxs("div",{children:[s.jsx("div",{style:{fontWeight:650,fontSize:16},children:"OpenReins Control Plane"}),s.jsx("div",{style:{fontSize:12,color:"var(--muted)"},children:"Zero-persistence encrypted relay for AI coding harnesses"})]})]}),s.jsxs("form",{onSubmit:f,style:{display:"flex",flexDirection:"column",gap:10},children:[s.jsx("label",{style:{fontSize:12,color:"var(--text-2)"},htmlFor:"reins-access-key",children:"Access Key"}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("input",{id:"reins-access-key",className:"input",type:"password",autoFocus:!0,"aria-label":"Enter REINS_ACCESS_KEY",placeholder:"Enter REINS_ACCESS_KEY",value:D,onChange:m=>k(m.target.value),style:{flex:1}}),s.jsx(ot,{variant:"primary",type:"submit",loading:B,disabled:!D.trim(),icon:s.jsx(T0,{size:14}),children:"Sign in"})]}),z&&s.jsx("div",{children:s.jsx(Qe,{tone:"danger",children:z})})]}),p.length>0&&s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,paddingTop:10,borderTop:"1px solid var(--line)"},children:[s.jsx("div",{style:{fontSize:11.5,color:"var(--muted)"},children:"Or sign in with OAuth"}),s.jsxs("div",{style:{display:"flex",gap:8},children:[p.includes("github")&&s.jsx("a",{className:"btn",href:"/api/auth/oauth/github/start",style:{flex:1,textDecoration:"none"},children:"GitHub"}),p.includes("google")&&s.jsx("a",{className:"btn",href:"/api/auth/oauth/google/start",style:{flex:1,textDecoration:"none"},children:"Google"})]})]})]})})};function Qu({code:p,language:x,filename:D,showLineNumbers:k=!1,highlightLines:B,wrap:I=!1,maxHeight:z,copyable:c=!0,onCopy:f,className:m,style:_}){const h=typeof p=="string"?p:p==null?"":String(p),v=h.replace(/\r\n?/g,`
`).replace(/\n$/,""),w=Ub(x),A=R.useMemo(()=>Vb(Fb(v,w)),[v,w]),b=R.useMemo(()=>new Set(Array.isArray(B)?B:[]),[B]),l=D||$b(x),d=R.useRef(null),[o,u]=R.useState(!1),[g,j]=R.useState(!1);R.useLayoutEffect(()=>{const M=d.current;if(!M)return;const q=()=>u(M.scrollWidth>M.clientWidth+1||M.scrollHeight>M.clientHeight+1);q();const W=new ResizeObserver(q);return W.observe(M),M.firstElementChild&&W.observe(M.firstElementChild),()=>W.disconnect()},[v,I,z,k]),R.useEffect(()=>{if(!g)return;const M=window.setTimeout(()=>j(!1),1400);return()=>window.clearTimeout(M)},[g]);const E=()=>Wb(h).then(M=>{M&&(j(!0),f==null||f(h))}),S=!!l||c,y=String(A.length).length;return s.jsxs("figure",{className:["ui-codec",m].filter(Boolean).join(" "),"data-wrap":I||void 0,"data-numbers":k||void 0,style:{..._,"--ui-codec-digits":y},children:[s.jsx("style",{href:"ui-code-block-clean",precedence:"default",children:Pb}),S&&s.jsxs("figcaption",{className:"ui-codec__head",children:[s.jsx("span",{className:"ui-codec__label",dir:"auto",title:l||void 0,children:l}),c&&s.jsxs("button",{type:"button",className:"ui-codec__copy","data-copied":g||void 0,"aria-label":g?"Copied":"Copy code",title:g?"Copied":"Copy code",onClick:E,children:[s.jsxs("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),s.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),s.jsx("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:s.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),c&&s.jsx("span",{className:"ui-codec__sr",role:"status",children:g?"Copied":""}),s.jsx("div",{ref:d,className:"ui-codec__scroll",style:z!=null?{maxHeight:z}:void 0,tabIndex:o?0:void 0,role:o?"region":void 0,"aria-label":o?`${l||"Code"}, code`:void 0,children:s.jsx("pre",{className:"ui-codec__pre",dir:"ltr",children:s.jsx("code",{className:"ui-codec__code",children:A.map((M,q)=>s.jsxs("span",{className:"ui-codec__line","data-marked":b.has(q+1)||void 0,children:[k&&s.jsx("span",{className:"ui-codec__ln","aria-hidden":"true",children:q+1}),s.jsx("span",{className:"ui-codec__text",children:M.map(([W,G],$)=>W?s.jsx("span",{className:`ui-codec__t-${W}`,children:G},$):G)})]},q))})})})]})}const Bb={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},Hb={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Ub=p=>p?Bb[p.toLowerCase()]??null:null,$b=p=>p?Hb[p.toLowerCase()]??p:"",Uu="(?![\\s\\S])",zm=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Uu})`,Ib={js:[["com",`\\/\\/[^\\n]*|${zm}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${zm}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Uu})|'''[\\s\\S]*?(?:'''|${Uu})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Bm=new Map;function qb(p){let x=Bm.get(p);if(!x){const D=Ib[p];x={re:new RegExp(D.map(([,k])=>`(${k})`).join("|"),"gm"),kinds:D.map(([k])=>k)},Bm.set(p,x)}return x}function Fb(p,x){if(!x||!p)return[[null,p]];const{re:D,kinds:k}=qb(x);D.lastIndex=0;const B=[];let I=0,z;for(;z=D.exec(p);){if(!z[0]){D.lastIndex++;continue}z.index>I&&B.push([null,p.slice(I,z.index)]);const c=z.findIndex((f,m)=>m>0&&f!==void 0);B.push([k[c-1]??null,z[0]]),I=z.index+z[0].length}return I<p.length&&B.push([null,p.slice(I)]),B}function Vb(p){const x=[[]];for(const[D,k]of p)k.split(`
`).forEach((B,I)=>{I&&x.push([]),B&&x[x.length-1].push([D,B])});return x}async function Wb(p){try{return await navigator.clipboard.writeText(p),!0}catch{const x=document.createElement("textarea");x.value=p,x.setAttribute("readonly",""),x.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(x),x.select();let D=!1;try{D=document.execCommand("copy")}catch{D=!1}return x.remove(),D}}const Pb=`
/* Colors as variables – override them on .ui-codec (see Theming in the docs) */
.ui-codec {
  --ui-codec-bg: #fafafa;
  --ui-codec-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-codec-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-codec-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-codec-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-codec-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-codec-wash: rgba(0, 0, 0, 0.04);
  --ui-codec-mark: rgba(0, 96, 226, 0.06);
  --ui-codec-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-codec-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-codec-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-codec-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  /* Tokens */
  --ui-codec-com: rgba(0, 0, 0, 0.42);
  --ui-codec-str: #0b8576;
  --ui-codec-kw: #8a35d6;
  --ui-codec-num: #b25e00;
  --ui-codec-lit: #b25e00;
  --ui-codec-fn: #1f63c9;
  --ui-codec-key: rgba(0, 0, 0, 0.88);
  --ui-codec-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-codec-bg);
  box-shadow: 0 0 0 0.5px var(--ui-codec-line);
  color: var(--ui-codec-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-codec *, .ui-codec *::before, .ui-codec *::after { box-sizing: border-box; }

/* Header: the name on the left, copy on the right – 36px, the button as far from the right edge as from the top */
.ui-codec__head {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 6px 0 14px;
  box-shadow: inset 0 -0.5px 0 var(--ui-codec-line);
}
.ui-codec__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-codec-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-codec__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a quiet ghost button; the copy glyph blurs into a check */
.ui-codec__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-codec-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-codec__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-codec-ease), filter 200ms ease;
}
.ui-codec__copy-icon rect { fill: currentColor; stroke: none; }
.ui-codec__copy .ui-codec__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-codec__copy[data-copied] { color: var(--ui-codec-ink); }
.ui-codec__copy[data-copied] .ui-codec__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-codec__copy[data-copied] .ui-codec__copy-done { opacity: 1; transform: none; filter: none; }
.ui-codec__copy:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-codec__copy:hover { background: var(--ui-codec-wash); color: var(--ui-codec-ink); }
}

/* The code: scrolls sideways (or wraps) and, past maxHeight, down – never wider than its container */
.ui-codec__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.16) transparent;
}
.ui-codec__scroll:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: -2px; }
.ui-codec__pre {
  margin: 0;
  padding: 10px 0;
  font-family: var(--ui-codec-mono);
  font-size: 12px;
  line-height: 20px;
  color: var(--ui-codec-ink);
  tab-size: 2;
  text-align: left;
}
.ui-codec__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-codec[data-wrap] .ui-codec__code { width: auto; }

.ui-codec__line { display: flex; min-height: 20px; padding: 0 14px; }
.ui-codec__text { flex: 1 0 auto; white-space: pre; }
.ui-codec[data-wrap] .ui-codec__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-codec__line[data-marked] { background: var(--ui-codec-mark); box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-codec[data-numbers] .ui-codec__line { padding-left: 0; }
.ui-codec__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-codec-digits, 2) * 1ch + 30px);
  padding: 0 14px 0 16px;
  background: var(--ui-codec-bg);
  color: var(--ui-codec-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-codec__line[data-marked] .ui-codec__ln {
  background: linear-gradient(var(--ui-codec-mark), var(--ui-codec-mark)), var(--ui-codec-bg);
  box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge);
  color: var(--ui-codec-muted);
}

.ui-codec__t-com { color: var(--ui-codec-com); }
.ui-codec__t-str { color: var(--ui-codec-str); }
.ui-codec__t-kw { color: var(--ui-codec-kw); }
.ui-codec__t-num { color: var(--ui-codec-num); }
.ui-codec__t-lit { color: var(--ui-codec-lit); }
.ui-codec__t-fn { color: var(--ui-codec-fn); }
.ui-codec__t-key { color: var(--ui-codec-key); }
.ui-codec__t-var { color: var(--ui-codec-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-codec__copy::after { content: ""; position: absolute; inset: -6px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-codec__copy, .ui-codec__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-codec {
  --ui-codec-bg: #1c1c1e;
  --ui-codec-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-codec-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-codec-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-codec-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-codec-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-codec-wash: rgba(255, 255, 255, 0.06);
  --ui-codec-mark: rgba(77, 141, 255, 0.1);
  --ui-codec-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-codec-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-codec-com: rgba(255, 255, 255, 0.38);
  --ui-codec-str: #4fc3b4;
  --ui-codec-kw: #cfaef5;
  --ui-codec-num: #f2a15c;
  --ui-codec-lit: #f2a15c;
  --ui-codec-fn: #7cb4ff;
  --ui-codec-key: rgba(255, 255, 255, 0.9);
  --ui-codec-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-codec__scroll { scrollbar-color: rgba(255, 255, 255, 0.18) transparent; }
`;function Ju({open:p,defaultOpen:x,onOpenChange:D,trigger:k,title:B,description:I,size:z="md",width:c,initialFocus:f,contained:m,children:_,footer:h,closeOnBackdrop:v=!0,closeButton:w=!0,closeLabel:A="Close",...b}){const[l,d,o]=Kb(p,x,D);return s.jsxs(s.Fragment,{children:[Yb(k,l,d,o),s.jsx(Gb,{...b,open:l,onDismiss:()=>d(!1),title:B,description:I,size:z,width:c,initialFocus:f,contained:m,closeOnBackdrop:v,opener:o,close:w?{label:A,onClick:()=>d(!1)}:void 0,footer:h,children:_})]})}const $u=200;function Gb({open:p,onDismiss:x,title:D,description:k,size:B="md",width:I,initialFocus:z,contained:c,closeOnBackdrop:f,opener:m,alert:_,busy:h,close:v,footer:w,children:A,className:b,style:l,...d}){const o=R.useId(),u=`${o}-title`,g=`${o}-desc`,j=R.useRef(null),E=R.useRef(null),S=R.useRef(x);S.current=x;const y=R.useRef(h);y.current=h;const M=R.useRef(p),[q,W]=R.useState(p),[G,$]=R.useState(!1),[V,ee]=R.useState(p);p!==V&&(ee(p),p?(W(!0),$(!1)):q&&$(!0)),R.useEffect(()=>{if(!G)return;const T=window.setTimeout(()=>{W(!1),$(!1)},Hm()?0:$u);return()=>window.clearTimeout(T)},[G]),R.useLayoutEffect(()=>{const T=j.current;if(!q||!T)return;const O=m.current??document.activeElement;m.current=null;const F=!c;if(T.open||(F?T.showModal():T.show()),F&&Qb(),F||!M.current){const J=(z==null?void 0:z.current)??T.querySelector("[data-autofocus]")??Tu(T.querySelector(".ui-dlgc__body"))??Tu(T.querySelector(".ui-dlgc__foot"))??Tu(T)??E.current;J==null||J.focus({preventScroll:!0})}M.current=!1;const Z=J=>{J.preventDefault(),y.current||S.current()},ae=()=>{if(!T.open){if(!y.current)return S.current();F?T.showModal():T.show()}},L=J=>{J.key==="Escape"&&(J.stopPropagation(),!F&&!J.defaultPrevented&&Z(J)),J.key==="Tab"&&!F&&Zb(J,T)};return T.addEventListener("cancel",Z),T.addEventListener("close",ae),T.addEventListener("keydown",L),()=>{T.removeEventListener("cancel",Z),T.removeEventListener("close",ae),T.removeEventListener("keydown",L);const J=T.contains(document.activeElement);T.open&&T.close(),F&&Jb();const K=document.activeElement;O!=null&&O.isConnected&&(J||!K||K===document.body)&&O.focus({preventScroll:!0})}},[q]);const te=R.useRef(!1),re=T=>{var F;const O=te.current&&T.target===T.currentTarget;if(te.current=!1,!(!O||G)){if(f&&!h)return S.current();Hm()||(F=E.current)==null||F.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!q)return null;const Y=I!=null?{"--ui-dlgc-w":typeof I=="number"?`${I}px`:I}:void 0;return s.jsxs("dialog",{...d,ref:j,className:["ui-dlgc",b].filter(Boolean).join(" "),style:l,role:_?"alertdialog":d.role,"aria-modal":c?!0:void 0,"aria-labelledby":u,"aria-describedby":No(k)?g:d["aria-describedby"],"aria-busy":h||void 0,"data-contained":c||void 0,"data-leaving":G||void 0,onPointerDown:T=>te.current=T.target===T.currentTarget,onClick:re,children:[s.jsx("style",{href:"ui-dialog-clean",precedence:"default",children:ex}),s.jsxs("div",{ref:E,className:"ui-dlgc__panel","data-size":B,"data-alert":_||void 0,tabIndex:-1,style:Y,children:[s.jsxs("div",{className:"ui-dlgc__head",children:[s.jsxs("div",{className:"ui-dlgc__heading",children:[s.jsx("h2",{className:"ui-dlgc__title",id:u,children:D}),No(k)&&s.jsx("p",{className:"ui-dlgc__desc",id:g,children:k})]}),v&&s.jsx("button",{type:"button",className:"ui-dlgc__close","aria-label":v.label,title:v.label,onClick:v.onClick,children:s.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:s.jsx("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),No(A)&&s.jsx("div",{className:"ui-dlgc__body",children:A}),No(w)&&s.jsx("div",{className:"ui-dlgc__foot",children:w})]})]})}function Kb(p,x,D){const[k,B]=R.useState(x??!1),I=R.useRef(null),z=p!==void 0,c=z?p:k;return[c,m=>{m!==c&&(z||B(m),D==null||D(m))},I]}function Yb(p,x,D,k){return R.isValidElement(p)?R.cloneElement(p,{"aria-haspopup":"dialog","aria-expanded":x,onClick:B=>{var I,z;(z=(I=p.props).onClick)==null||z.call(I,B),!B.defaultPrevented&&(k.current=B.currentTarget,D(!0))}}):null}const No=p=>p!=null&&typeof p!="boolean"&&p!=="",Hm=()=>{var p;return typeof window<"u"&&((p=window.matchMedia)==null?void 0:p.call(window,"(prefers-reduced-motion: reduce)").matches)},Xb="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",B0=p=>p?[...p.querySelectorAll(Xb)].filter(x=>x.tabIndex>=0&&!x.disabled&&x.getClientRects().length>0):[],Tu=p=>B0(p)[0]??null;function Zb(p,x){const D=B0(x);if(!D.length)return p.preventDefault();const k=D[0],B=D[D.length-1],I=document.activeElement,z=!I||!D.includes(I);p.shiftKey&&(I===k||z)?(p.preventDefault(),B.focus()):!p.shiftKey&&(I===B||z)&&(p.preventDefault(),k.focus())}let Iu=0,Jr=null;function Qb(){if(Iu++>0)return;const p=document.documentElement,x=window.innerWidth-p.clientWidth;Jr={overflow:p.style.overflow,gutter:p.style.scrollbarGutter},p.style.overflow="hidden",x>0&&(p.style.scrollbarGutter="stable")}function Jb(){if(--Iu>0||!Jr)return;Iu=0;const p=document.documentElement;p.style.overflow=Jr.overflow,p.style.scrollbarGutter=Jr.gutter,Jr=null}const ex=`
/* Colors and motion as variables – override them on .ui-dlgc (see Theming in the docs) */
.ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.16);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dlgc-strong: var(--aui-ink, #000000);
  --ui-dlgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dlgc-text: rgba(0, 0, 0, 0.61);
  --ui-dlgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dlgc-line: var(--aui-border, rgba(0, 0, 0, 0.07));
  --ui-dlgc-wash: rgba(0, 0, 0, 0.04);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dlgc-btn: var(--aui-surface, #ffffff);
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dlgc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dlgc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dlgc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-dlgc-danger: var(--aui-danger, #c4320a);
  --ui-dlgc-danger-bg: rgba(240, 68, 56, 0.08);
  --ui-dlgc-danger-bg-hover: rgba(240, 68, 56, 0.13);
  --ui-dlgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlgc-scrim);
  color: var(--ui-dlgc-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlgc / size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlgc-scrim 180ms ease both;
}
.ui-dlgc:not([open]) { display: none; }
.ui-dlgc::backdrop { background: transparent; }
.ui-dlgc[data-contained] { position: absolute; z-index: 70; }
.ui-dlgc *, .ui-dlgc *::before, .ui-dlgc *::after { box-sizing: border-box; }

/* The card: white with a 0.5px edge and a soft drop; the header and the actions stay, the content scrolls */
.ui-dlgc__panel {
  --ui-dlgc-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlgc-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-dlgc-surface);
  box-shadow: var(--ui-dlgc-shadow);
  /* Normally only the content scrolls; when even the title and the actions don't fit (a short frame, a phone on its
     side) the whole card scrolls, so the actions stay reachable */
  overflow: hidden auto;
  animation: ui-dlgc-in 240ms var(--ui-dlgc-ease) both;
}
.ui-dlgc__panel[data-size="sm"] { --ui-dlgc-w: 400px; }
.ui-dlgc__panel[data-size="lg"] { --ui-dlgc-w: 720px; }
.ui-dlgc__panel:focus { outline: none; }

/* Title and quiet line; the × sits on the title's first line */
.ui-dlgc__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 16px 0;
  padding-inline: 20px 12px;
}
.ui-dlgc__head:not(:has(.ui-dlgc__close)) { padding-inline-end: 20px; }
.ui-dlgc__head:last-child { padding-bottom: 20px; }
.ui-dlgc__panel[data-alert] .ui-dlgc__head { padding-top: 20px; }
.ui-dlgc__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlgc__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.005em; color: var(--ui-dlgc-strong); overflow-wrap: anywhere; }
.ui-dlgc__desc { margin: 0; color: var(--ui-dlgc-text); overflow-wrap: anywhere; }

.ui-dlgc__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -3px 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: transparent;
  color: var(--ui-dlgc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease);
}
.ui-dlgc__close svg { display: block; width: 15px; height: 15px; }
.ui-dlgc__close:hover { background: var(--ui-dlgc-wash); color: var(--ui-dlgc-ink); }
.ui-dlgc__close:active { transform: scale(0.94); }

/*
 * The content scrolls between the fixed header and footer. A hairline shows at the top once it is scrolled and at
 * the bottom while there is more – drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlgc__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlgc-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlgc-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlgc-surface);
}

/* The actions, aligned to the end; they wrap onto a second line rather than squeezing */
.ui-dlgc__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 16px 16px;
}
.ui-dlgc__body + .ui-dlgc__foot { padding-top: 0; }
.ui-dlgc__head + .ui-dlgc__foot { padding-top: 20px; }

/* AlertDialog's own two buttons – the clean Button's secondary, dark chip and red fill */
.ui-dlgc__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-dlgc-btn);
  box-shadow: var(--ui-dlgc-btn-shadow);
  color: var(--ui-dlgc-strong);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease), opacity 140ms ease;
}
.ui-dlgc__btn:hover:not(:disabled) { box-shadow: var(--ui-dlgc-btn-shadow-hover); }
.ui-dlgc__btn[data-tone="primary"] { background: var(--ui-dlgc-solid); box-shadow: none; color: var(--ui-dlgc-on-solid); }
.ui-dlgc__btn[data-tone="primary"]:hover { background: var(--ui-dlgc-solid-hover); box-shadow: none; }
.ui-dlgc__btn[data-tone="danger"] { background: var(--ui-dlgc-danger-bg); box-shadow: none; color: var(--ui-dlgc-danger); }
.ui-dlgc__btn[data-tone="danger"]:hover { background: var(--ui-dlgc-danger-bg-hover); box-shadow: none; }
.ui-dlgc__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlgc__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlgc__btn-label { overflow: hidden; text-overflow: ellipsis; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlgc__btn[data-busy] { cursor: progress; }
.ui-dlgc__btn[data-busy] .ui-dlgc__btn-label { visibility: hidden; }
.ui-dlgc__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlgc-turn 700ms linear infinite;
}

.ui-dlgc :is(.ui-dlgc__close, .ui-dlgc__btn):focus-visible {
  outline: 2px solid var(--ui-dlgc-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${$u}ms ease both; }
.ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-out 150ms ease-in both; }

@keyframes ui-dlgc-scrim { from { background-color: transparent; } }
@keyframes ui-dlgc-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlgc-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-dlgc-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlgc-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlgc-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlgc-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom – full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlgc (max-width: 520px) {
  .ui-dlgc__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlgc-sheet-in 320ms var(--ui-dlgc-ease) both;
  }
  .ui-dlgc__foot, .ui-dlgc__head:last-child { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
  .ui-dlgc__panel[data-alert] .ui-dlgc__btn { flex: 1 1 0; }
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${$u}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets – the look stays */
@media (pointer: coarse) {
  .ui-dlgc__btn { height: 36px; padding: 0 14px; }
  .ui-dlgc__close { width: 32px; height: 32px; margin: -5px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlgc, .ui-dlgc__panel, .ui-dlgc[data-leaving], .ui-dlgc[data-leaving] .ui-dlgc__panel { animation-duration: 1ms; }
  .ui-dlgc__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dlgc-strong: var(--aui-ink, #ffffff);
  --ui-dlgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dlgc-text: rgba(255, 255, 255, 0.62);
  --ui-dlgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dlgc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dlgc-wash: rgba(255, 255, 255, 0.06);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 24px 48px -12px rgba(0, 0, 0, 0.6));
  --ui-dlgc-btn: #232326;
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.12)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.18)), 0 1px 3px rgba(0, 0, 0, 0.45);
  --ui-dlgc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dlgc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dlgc-on-solid: var(--aui-on-primary, #161618);
  --ui-dlgc-danger: var(--aui-danger, #ff8a7a);
  --ui-dlgc-danger-bg: rgba(255, 107, 95, 0.14);
  --ui-dlgc-danger-bg-hover: rgba(255, 107, 95, 0.2);
  --ui-dlgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}

/* Hover of the dark chip follows its fill – also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-dlgc { --ui-dlgc-solid-hover: color-mix(in srgb, var(--ui-dlgc-solid) 91%, transparent); }
}
`,tx=({open:p,onClose:x,onPaired:D})=>{const[k,B]=R.useState(""),[I,z]=R.useState(""),[c,f]=R.useState(!1),[m,_]=R.useState(""),h=async v=>{v==null||v.preventDefault();const w=k.replace(/\s+/g,"");if(!/^\d{6}$/.test(w)){_("Enter the 6-digit numeric pairing code shown by `reins up`.");return}f(!0),_("");try{const A=await ii("/api/pair/claim",{method:"POST",body:JSON.stringify({code:w,name:I.trim()||void 0})});B(""),z(""),D(A.host.id),x()}catch(A){_(A.message||"Pairing failed")}finally{f(!1)}};return s.jsx(Ju,{open:p,onOpenChange:v=>{v||x()},title:"Pair Workstation",description:"Run the OpenReins bridge daemon on your workstation to receive a 6-digit one-time pairing code.",footer:s.jsxs(s.Fragment,{children:[s.jsx(ot,{type:"button",variant:"ghost",onClick:x,children:"Cancel"}),s.jsx(ot,{type:"submit",form:"pair-host-form",variant:"primary",loading:c,children:"Bind Device"})]}),children:s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[s.jsx(Qu,{language:"bash",filename:"Terminal",code:`reins up --hub ${window.location.origin}`}),s.jsxs("form",{id:"pair-host-form",onSubmit:h,style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs("div",{children:[s.jsx("label",{htmlFor:"pair-code-input",style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:5},children:"6-Digit Pairing Code"}),s.jsx("input",{id:"pair-code-input",className:"input mono tabular",autoFocus:!0,maxLength:6,placeholder:"123456",value:k,onChange:v=>B(v.target.value),style:{width:"100%",letterSpacing:"0.22em",fontSize:16,height:38}})]}),s.jsxs("div",{children:[s.jsxs("label",{htmlFor:"pair-name-input",style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:5},children:["Device Label ",s.jsx("span",{style:{color:"var(--muted)"},children:"(optional)"})]}),s.jsx("input",{id:"pair-name-input",className:"input",placeholder:"e.g. Lab-RTX4080-WSL",value:I,onChange:v=>z(v.target.value),style:{width:"100%"}})]}),m&&s.jsx("div",{children:s.jsx(Qe,{tone:"danger",children:m})})]})]})})},oa=({d:p})=>s.jsx("svg",{viewBox:"0 0 24 24",className:"ui-cmc__glyph","aria-hidden":"true",children:s.jsx("path",{d:p})}),la={doc:"M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4",person:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0M19 8v4M17 10h4",inbox:"M4 13l2.5-8h11L20 13v6H4zM4 13h4.5a3.5 3.5 0 0 0 7 0H20",home:"M4 11l8-7 8 7v9h-5v-6H9v6H4z",gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 13.5l1.6 1.2-2 3.4-1.9-.7a7 7 0 0 1-1.7 1L15 20.5h-4l-.4-2.1a7 7 0 0 1-1.7-1l-1.9.7-2-3.4 1.6-1.2a7 7 0 0 1 0-3l-1.6-1.2 2-3.4 1.9.7a7 7 0 0 1 1.7-1L11 3.5h4l.4 2.1a7 7 0 0 1 1.7 1l1.9-.7 2 3.4-1.6 1.2a7 7 0 0 1 0 3z",moon:"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01",upload:"M12 16V4M7 9l5-5 5 5M5 20h14",chart:"M5 20V10M12 20V4M19 20v-7"},H0=()=>s.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"ui-cmc-spark",x1:"0",y1:"0",x2:"1",y2:"1",children:[s.jsx("stop",{stopColor:"#7C5CFF"}),s.jsx("stop",{offset:"1",stopColor:"#2F9BFF"})]})}),s.jsx("path",{fill:"url(#ui-cmc-spark)",d:"M12 2.5c.6 3.9 2.1 6.4 4.4 7.6 1.1.6 2.4.9 4.1 1.1v1.6c-4.6.6-7.3 3-8.5 8.7h-1.6c-.6-3.9-2.1-6.4-4.4-7.6-1.1-.6-2.4-.9-4.1-1.1v-1.6c4.6-.6 7.3-3 8.5-8.7z"})]}),U0=()=>"lg"+R.useId().replace(/[^a-zA-Z0-9_-]/g,""),ix=()=>{const p=U0();return s.jsxs("svg",{viewBox:"0 0 56.4108 44.8722",fill:"none","aria-hidden":"true",children:[s.jsx("path",{d:"M44.2255 5.76727H56.4051V41.0239C56.4051 43.148 54.683 44.8701 52.5589 44.8701H46.1486C45.8961 44.8701 45.646 44.8204 45.4127 44.7237C45.1794 44.6271 44.9674 44.4854 44.7888 44.3069C44.6102 44.1283 44.4686 43.9163 44.3719 43.683C44.2753 43.4497 44.2255 43.1996 44.2255 42.947V5.76727Z",fill:`url(#${p}-0)`}),s.jsx("path",{d:"M12.1796 5.76727H0V41.0239C0 43.148 1.72213 44.8701 3.84618 44.8701H10.2565C10.509 44.8701 10.7591 44.8204 10.9924 44.7237C11.2257 44.6271 11.4377 44.4854 11.6163 44.3069C11.7949 44.1283 11.9365 43.9163 12.0332 43.683C12.1298 43.4497 12.1796 43.1996 12.1796 42.947V5.76727Z",fill:"#FC413D"}),s.jsx("path",{d:"M10.0085 1.42778C7.43377 -0.736342 3.5924 -0.403647 1.42828 2.17105C-0.735843 4.74543 -0.403148 8.58681 2.17155 10.7512L26.5557 31.2479C27.0178 31.6362 27.602 31.8492 28.2056 31.8492C28.8091 31.8492 29.3934 31.6362 29.8554 31.2479L54.2396 10.7509C56.814 8.58681 57.1467 4.74543 54.9825 2.17073C52.8184 -0.403648 48.977 -0.736342 46.4027 1.42778L28.2054 16.724L10.0085 1.42778Z",fill:`url(#${p}-1)`}),s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:`${p}-0`,x1:"50.3153",y1:"5.76727",x2:"50.3153",y2:"44.8701",gradientUnits:"userSpaceOnUse",children:[s.jsx("stop",{stopColor:"#60D673"}),s.jsx("stop",{offset:"0.17",stopColor:"#42C868"}),s.jsx("stop",{offset:"0.39",stopColor:"#0EBC5F"}),s.jsx("stop",{offset:"0.62",stopColor:"#00A9BB"}),s.jsx("stop",{offset:"0.86",stopColor:"#3C90FF"}),s.jsx("stop",{offset:"1",stopColor:"#3186FF"})]}),s.jsxs("linearGradient",{id:`${p}-1`,x1:"6.04194e-05",y1:"6.45153",x2:"56.4107",y2:"6.45153",gradientUnits:"userSpaceOnUse",children:[s.jsx("stop",{offset:"0.08",stopColor:"#FF63A0"}),s.jsx("stop",{offset:"0.3",stopColor:"#FC413D"}),s.jsx("stop",{offset:"0.5",stopColor:"#FC413D"}),s.jsx("stop",{offset:"0.65",stopColor:"#FC413D"}),s.jsx("stop",{offset:"0.72",stopColor:"#FC5C30"}),s.jsx("stop",{offset:"0.86",stopColor:"#FEB10C"}),s.jsx("stop",{offset:"0.91",stopColor:"#FEC700"}),s.jsx("stop",{offset:"0.96",stopColor:"#FFDB0F"})]})]})]})},ax=()=>s.jsxs("svg",{viewBox:"0 0 49.883 49.877",fill:"none","aria-hidden":"true",children:[s.jsxs("g",{transform:"translate(0 0)",children:[s.jsx("path",{d:"M18.3549 10.4784C15.4713 10.4784 13.1157 8.12279 13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V10.4784H18.3549Z",fill:"#36C5F0"}),s.jsx("path",{d:"M18.3575 13.12C21.2411 13.12 23.5967 15.4756 23.5967 18.3592C23.5967 21.2428 21.2411 23.5984 18.3575 23.5984H5.2392C2.35561 23.5984 0 21.2428 0 18.3592C0 15.4756 2.35561 13.12 5.2392 13.12H18.3575Z",fill:"#36C5F0"})]}),s.jsxs("g",{transform:"translate(26.28 0)",children:[s.jsx("path",{d:"M13.1244 18.3592C13.1244 15.4756 15.48 13.12 18.3636 13.12C21.2472 13.12 23.6028 15.4756 23.6028 18.3592C23.6028 21.2428 21.2472 23.5984 18.3636 23.5984H13.1244V18.3592Z",fill:"#2EB67D"}),s.jsx("path",{d:"M10.4785 18.3575C10.4785 21.2411 8.12286 23.5967 5.23927 23.5967C2.35568 23.5967 7.4362e-05 21.2411 7.4362e-05 18.3575V5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0C8.12286 0 10.4785 2.35561 10.4785 5.2392V18.3575Z",fill:"#2EB67D"})]}),s.jsxs("g",{transform:"translate(0 26.28)",children:[s.jsx("path",{d:"M10.4784 5.2392C10.4784 8.12279 8.12279 10.4784 5.2392 10.4784C2.35561 10.4784 0 8.12279 0 5.2392C0 2.35561 2.35561 0 5.2392 0H10.4784V5.2392Z",fill:"#E01E5A"}),s.jsx("path",{d:"M13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V18.3575C23.5941 21.2411 21.2385 23.5967 18.3549 23.5967C15.4713 23.5967 13.1157 21.2411 13.1157 18.3575V5.2392Z",fill:"#E01E5A"})]}),s.jsxs("g",{transform:"translate(26.28 26.28)",children:[s.jsx("path",{d:"M5.23927 13.1157C8.12286 13.1157 10.4785 15.4713 10.4785 18.3549C10.4785 21.2385 8.12286 23.5941 5.23927 23.5941C2.35568 23.5941 7.4362e-05 21.2385 7.4362e-05 18.3549V13.1157H5.23927Z",fill:"#ECB22E"}),s.jsx("path",{d:"M5.23927 10.4784C2.35568 10.4784 7.4362e-05 8.12279 7.4362e-05 5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0H18.3576C21.2412 0 23.5968 2.35561 23.5968 5.2392C23.5968 8.12279 21.2412 10.4784 18.3576 10.4784H5.23927Z",fill:"#ECB22E"})]})]}),sx=()=>{const p=U0();return s.jsxs("svg",{viewBox:"0 0 49.7096 59.6884",fill:"none","aria-hidden":"true",children:[s.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M0 45.9002L9.1618 38.8247C14.0602 45.1745 19.2307 48.1679 24.9455 48.1679C30.6603 48.1679 35.7401 45.2652 40.3663 38.9154L49.7096 45.8094C42.997 54.8805 34.6516 59.6882 24.9455 59.6882C15.3301 59.6882 6.89403 54.8805 0 45.9002Z",fill:`url(#${p}-0)`}),s.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M24.9535 15.3301L8.62558 29.3903L1.09657 20.5914L25.0442 0L48.8105 20.5914L41.1908 29.2996L24.9535 15.3301Z",fill:`url(#${p}-1)`}),s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:`${p}-0`,x1:"0",y1:"49.2666",x2:"49.75",y2:"49.2666",gradientUnits:"userSpaceOnUse",children:[s.jsx("stop",{stopColor:"#8930FD"}),s.jsx("stop",{offset:"1",stopColor:"#49CCF9"})]}),s.jsxs("linearGradient",{id:`${p}-1`,x1:"1.09231",y1:"14.6901",x2:"48.7603",y2:"14.6901",gradientUnits:"userSpaceOnUse",children:[s.jsx("stop",{stopColor:"#FF02F0"}),s.jsx("stop",{offset:"1",stopColor:"#FFC800"})]})]})]})},rx=()=>s.jsx("svg",{viewBox:"0 0 24 24",fill:"#FF7A59","aria-hidden":"true",children:s.jsx("path",{d:"M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"})}),nx=()=>s.jsx("svg",{viewBox:"0 0 24 24",fill:"#4285F4","aria-hidden":"true",children:s.jsx("path",{d:"M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z"})}),ox=()=>s.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:s.jsx("path",{d:"M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"})}),lx=[{id:"suggestions",label:"Suggestions",commands:[{id:"email",label:"Write an email",hint:"Gmail",logo:s.jsx(ix,{}),keywords:"mail send compose"},{id:"ask",label:"Ask assistant",hint:"Summaries, drafts, answers",logo:s.jsx(H0,{}),keywords:"ai chat question"},{id:"task",label:"Create a task",hint:"ClickUp",logo:s.jsx(sx,{}),keywords:"todo issue"},{id:"crm",label:"Add contact to CRM",hint:"HubSpot",logo:s.jsx(rx,{}),keywords:"lead deal company"},{id:"meet",label:"Schedule a meeting",hint:"Google Calendar",logo:s.jsx(nx,{}),keywords:"call invite event"}]},{id:"share",label:"Share",commands:[{id:"slack",label:"Post an update",hint:"#team-updates",logo:s.jsx(ax,{}),keywords:"message channel"},{id:"notion",label:"Save as page",hint:"Notion · Meeting notes",logo:s.jsx(ox,{}),keywords:"doc wiki"}]},{id:"general",label:"General",commands:[{id:"new-doc",label:"New document",icon:s.jsx(oa,{d:la.doc}),keys:["N"]},{id:"invite",label:"Invite teammates",icon:s.jsx(oa,{d:la.person}),keys:["I"]},{id:"upload",label:"Upload files",icon:s.jsx(oa,{d:la.upload}),keys:["U"]},{id:"theme",label:"Switch to dark mode",icon:s.jsx(oa,{d:la.moon}),keywords:"theme appearance light",keys:["⇧","D"]}]},{id:"go",label:"Go to",commands:[{id:"home",label:"Home",icon:s.jsx(oa,{d:la.home}),keys:["G","H"]},{id:"inbox",label:"Inbox",icon:s.jsx(oa,{d:la.inbox}),keys:["G","I"]},{id:"reports",label:"Reports",icon:s.jsx(oa,{d:la.chart}),keys:["G","R"]},{id:"settings",label:"Settings",icon:s.jsx(oa,{d:la.gear}),keys:["G","S"]},{id:"help",label:"Help & feedback",icon:s.jsx(oa,{d:la.help}),keys:["?"]}]}],qo=p=>p.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase(),Um=p=>{var x;return(((x=p.match(/[\p{L}\p{N}]/u))==null?void 0:x[0])??"").toUpperCase()};function $m({text:p,query:x}){const D=qo(p),k=qo(x),B=k&&D.length===p.length?D.indexOf(k):-1;return B<0?s.jsx(s.Fragment,{children:p}):s.jsxs(s.Fragment,{children:[p.slice(0,B),s.jsx("mark",{children:p.slice(B,B+k.length)}),p.slice(B+k.length)]})}const Im=p=>{p.currentTarget.dataset.broken=""},cx=R.memo(function({cmd:x,domId:D,selected:k,ran:B,mod:I,q:z,on:c}){const f=x.n?[I,String(x.n)]:x.keys;return s.jsxs("button",{id:D,"data-key":x.key,type:"button",role:"option","aria-selected":k,"data-ran":B||void 0,className:"ui-cmc__item",tabIndex:-1,onMouseMove:()=>c.current.move(x),onClick:()=>c.current.run(x),children:[x.logo?s.jsx("span",{className:"ui-cmc__logo","data-letter":Um(x.label),onErrorCapture:Im,children:x.logo}):s.jsx("span",{className:"ui-cmc__icon","data-letter":Um(x.label),onErrorCapture:Im,children:x.icon}),s.jsxs("span",{className:"ui-cmc__text",children:[s.jsx("span",{className:"ui-cmc__name",dir:"auto",title:x.label,children:s.jsx($m,{text:x.label,query:z})}),x.hint&&s.jsx("span",{className:"ui-cmc__hint",dir:"auto",title:x.hint,children:s.jsx($m,{text:x.hint,query:z})})]}),f&&s.jsx("span",{className:"ui-cmc__keys","aria-hidden":"true",children:f.map((m,_)=>s.jsx("kbd",{children:m},_))})]})}),ux=()=>typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform);function dx({groups:p=lx,placeholder:x="Type a command or search…",onRun:D,onClose:k,autoFocus:B,className:I}){const z="ui-cmc"+R.useId().replace(/[^a-zA-Z0-9_-]/g,""),c=R.useRef(null),f=R.useRef(null),m=R.useRef(null),[_,h]=R.useState(0),[v,w]=R.useState(""),[A,b]=R.useState(null),[l,d]=R.useState(null),[o,u]=R.useState(null),[g,j]=R.useState(!0),E=ux()?"⌘":"Ctrl",S=R.useMemo(()=>(p??[]).filter(Boolean).map((Y,T)=>({key:`g${T}`,id:Y.id,label:String(Y.label??""),commands:(Array.isArray(Y.commands)?Y.commands:[]).filter(Boolean).map((O,F)=>{const Z=String(O.label??""),ae=O.hint==null||O.hint===""?void 0:String(O.hint);return{row:{...O,label:Z,hint:ae,key:`${T}-${F}`,n:0},text:qo(`${Z} ${ae??""} ${O.keywords??""}`)}})})),[p]),y=v.trim(),M=R.useMemo(()=>{const Y=qo(y),T=S.map(O=>({...O,commands:O.commands.filter(F=>!Y||F.text.includes(Y)).map((F,Z)=>O.id==="suggestions"&&Z<5?{...F.row,n:Z+1}:F.row)})).filter(O=>O.commands.length);return Y&&T.unshift({key:"ask",id:"ask-about",label:"Assistant",commands:[{key:"ask",n:0,id:"ask-about",label:`Ask assistant about “${y}”`,logo:s.jsx(H0,{})}]}),T},[S,y]),q=R.useMemo(()=>M.flatMap(Y=>Y.commands),[M]),W=q.filter(Y=>Y.n),G=q.find(Y=>Y.key===A)??q[0],$=R.useRef(!1);R.useLayoutEffect(()=>{var L;const Y=f.current,T=Y==null?void 0:Y.querySelector(`[data-key="${G==null?void 0:G.key}"]`);if(!Y||!T)return u(null);if(u({y:T.offsetTop,h:T.offsetHeight}),!$.current)return;$.current=!1;const O=8,F=(L=T.previousElementSibling)!=null&&L.classList.contains("ui-cmc__label")?T.previousElementSibling.offsetHeight:0,Z=T.offsetTop-O-F,ae=T.offsetTop+T.offsetHeight+O;Z<Y.scrollTop?Y.scrollTop=Z:ae>Y.scrollTop+Y.clientHeight&&(Y.scrollTop=ae-Y.clientHeight)},[G==null?void 0:G.key,q.length]),R.useLayoutEffect(()=>{const Y=f.current,T=m.current;if(!Y||!T)return;const O=()=>{const Z=getComputedStyle(Y),ae=parseFloat(Z.paddingTop)+parseFloat(Z.paddingBottom),L=parseFloat(Z.maxHeight)||1/0;h(Math.min(T.offsetHeight+ae,L))};O();const F=new ResizeObserver(O);return F.observe(T),()=>F.disconnect()},[]),R.useEffect(()=>{const Y=T=>{var O,F;(T.metaKey||T.ctrlKey)&&T.key.toLowerCase()==="k"&&(T.preventDefault(),(O=c.current)==null||O.focus(),(F=c.current)==null||F.select())};return window.addEventListener("keydown",Y),()=>window.removeEventListener("keydown",Y)},[]),R.useEffect(()=>{var Y;B&&((Y=c.current)==null||Y.focus())},[B]),R.useEffect(()=>{if(!l)return;const Y=window.setTimeout(()=>d(null),1800);return()=>window.clearTimeout(Y)},[l]);const V=Y=>{b(Y.key),d({id:Y.key,label:Y.key==="ask"?`Asked the assistant about “${y}”`:Y.label}),Y.key==="ask"?D==null||D("ask",y):D==null||D(Y.id)},ee=R.useRef({move:Y=>{},run:Y=>{}});ee.current={move:Y=>{j(!0),Y.key!==(G==null?void 0:G.key)&&b(Y.key)},run:Y=>{var T;V(Y),(T=c.current)==null||T.focus({preventScroll:!0})}};const te=Y=>{if(!q.length||!G)return;$.current=!0,j(!0);const T=q.findIndex(O=>O.key===G.key);b(q[(T+Y+q.length)%q.length].key)},re=Y=>{if(Y.key==="ArrowDown"||Y.key==="ArrowUp")Y.preventDefault(),te(Y.key==="ArrowDown"?1:-1);else if(Y.key==="Enter"&&G)Y.preventDefault(),V(G);else if(Y.key==="Tab"&&M.length>1){Y.preventDefault();const T=M.findIndex(F=>F.commands.some(Z=>Z.key===(G==null?void 0:G.key))),O=Y.shiftKey?T<=0?M.length-1:T-1:(T+1)%M.length;$.current=!0,j(!0),b(M[O].commands[0].key)}else if(Y.key==="Escape")v?w(""):k==null||k();else if((Y.metaKey||Y.ctrlKey)&&/^[1-5]$/.test(Y.key)){const T=W[Number(Y.key)-1];T&&(Y.preventDefault(),V(T))}};return s.jsxs("div",{className:["ui-cmc",I].filter(Boolean).join(" "),children:[s.jsx("style",{href:"ui-command-menu-clean",precedence:"default",children:hx}),s.jsxs("div",{className:"ui-cmc__card",children:[s.jsxs("label",{className:"ui-cmc__search",children:[s.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("circle",{cx:"7.25",cy:"7.25",r:"4.75"}),s.jsx("path",{d:"m13.5 13.5-2.9-2.9"})]}),s.jsx("input",{ref:c,value:v,dir:"auto",placeholder:x,"aria-label":"Command",role:"combobox","aria-expanded":"true","aria-controls":`${z}-list`,"aria-activedescendant":G?`${z}-${G.key}`:void 0,onChange:Y=>{w(Y.target.value),b(null)},onKeyDown:re}),s.jsx("kbd",{className:"ui-cmc__enter","aria-hidden":"true",children:s.jsx("svg",{viewBox:"0 0 16 16",children:s.jsx("path",{d:"M12.5 4v3a2 2 0 0 1-2 2h-7M6 6.5 3.5 9 6 11.5"})})})]}),s.jsxs("div",{ref:f,id:`${z}-list`,className:"ui-cmc__list",role:"listbox","aria-label":"Commands",style:_?{height:_}:void 0,onMouseLeave:()=>j(!1),children:[o&&s.jsx("span",{className:"ui-cmc__pill","data-lit":g||void 0,style:{transform:`translateY(${o.y}px)`,height:o.h},"aria-hidden":"true"}),s.jsx("div",{ref:m,className:"ui-cmc__inner",children:M.map(Y=>s.jsxs("div",{role:"group","aria-label":Y.label,className:"ui-cmc__group",children:[Y.key!=="ask"&&Y.label&&s.jsx("span",{className:"ui-cmc__label",dir:"auto",children:Y.label}),Y.commands.map(T=>s.jsx(cx,{cmd:T,domId:`${z}-${T.key}`,selected:T.key===(G==null?void 0:G.key),ran:(l==null?void 0:l.id)===T.key,mod:E,q:y,on:ee},T.key))]},Y.key))})]}),s.jsxs("footer",{className:"ui-cmc__foot","aria-live":"polite",children:[l?s.jsxs("span",{className:"ui-cmc__done",children:[s.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:s.jsx("path",{d:"m3.5 8.5 3 3 6-7"})}),s.jsx("span",{className:"ui-cmc__done-text",children:l.label})]},l.label):s.jsxs("span",{className:"ui-cmc__tip",children:[s.jsx("kbd",{children:"Tab"})," to jump between sections"]}),s.jsxs("span",{className:"ui-cmc__foot-right",children:[s.jsxs("span",{className:"ui-cmc__keys",children:[s.jsx("kbd",{children:E}),s.jsx("kbd",{children:"K"})]}),"to open"]})]})]})]})}const hx=`
/* Colors and motion as variables – override them on .ui-cmc */
.ui-cmc {
  --ui-cmc-card: var(--aui-overlay, #ffffff);
  --ui-cmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-cmc-strong: #000000;
  --ui-cmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-cmc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-cmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-cmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-cmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-cmc-line-strong: var(--aui-border-strong, rgba(0, 0, 0, 0.1));
  --ui-cmc-active: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-cmc-tile: #ffffff;
  --ui-cmc-tile-ring: rgba(0, 0, 0, 0.1);
  --ui-cmc-mark: rgba(0, 96, 226, 0.12);
  --ui-cmc-accent: rgba(0, 96, 226, 0.765);
  --ui-cmc-ok: var(--aui-success, #1e8a4f);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift, like a popover */
  --ui-cmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-cmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  display: grid;
  /* One column that can shrink – a long confirmation never widens the menu */
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  max-width: 600px;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-cmc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-cmc *, .ui-cmc *::before, .ui-cmc *::after { box-sizing: border-box; }
:where(.ui-cmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-cmc) svg { display: block; flex: none; }

/* One white panel: search, results and the last row – the edge is a shadow, not a border */
.ui-cmc__card { overflow: hidden; border-radius: calc(var(--aui-radius-lg, 10px) + 2px); background: var(--ui-cmc-card); box-shadow: var(--ui-cmc-shadow); }

/* Search row */
.ui-cmc__search { display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 12px 0 14px; border-bottom: 0.5px solid var(--ui-cmc-line); cursor: text; }
.ui-cmc__search > svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-cmc-icon); stroke-width: 1.1; stroke-linecap: round; }
.ui-cmc__search input { flex: 1; min-width: 0; height: 20px; padding: 0; border: 0; background: transparent; font: inherit; font-size: 13px; line-height: 20px; color: var(--ui-cmc-ink); caret-color: var(--ui-cmc-accent); outline: none; }
.ui-cmc__search input::placeholder { color: var(--ui-cmc-faint); }
.ui-cmc__search input:focus-visible { outline: none; }
.ui-cmc__enter svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }

/* Results */
.ui-cmc__list { position: relative; max-height: 360px; padding: 0 4px 4px; overflow-y: auto; scrollbar-width: thin; transition: height 320ms var(--ui-cmc-ease); }
.ui-cmc__group { display: flex; flex-direction: column; }
.ui-cmc__label { padding: 10px 8px 4px; overflow-wrap: anywhere; font-size: 10px; font-weight: 500; line-height: 16px; letter-spacing: 0.5px; text-transform: uppercase; color: var(--ui-cmc-muted); }
/* With text typed, the assistant row sits on top without a label */
.ui-cmc__group:first-child:not(:has(.ui-cmc__label)) { padding-top: 4px; }
/* The highlight follows the active row */
.ui-cmc__pill {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--ui-cmc-active);
  opacity: 0;
  /* A short, crisp move between rows – no long glide; it fades out when the pointer leaves the list */
  transition: transform 90ms ease-out, height 90ms ease-out, opacity 140ms ease;
}
.ui-cmc__pill[data-lit] { opacity: 1; }
.ui-cmc__item { position: relative; display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 8px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); text-align: start; }
.ui-cmc__logo {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  background: var(--ui-cmc-tile);
  box-shadow: 0 0 0 0.5px var(--ui-cmc-tile-ring), 0 1px 1px -1px rgba(0, 0, 0, 0.1);
  color: var(--ui-cmc-strong);
}
.ui-cmc__logo svg { width: 12px; height: 12px; }
/* Image logos fit the tile; a broken one shows the command's first letter instead */
.ui-cmc__logo, .ui-cmc__icon { overflow: hidden; }
.ui-cmc__logo img { width: 12px; height: 12px; object-fit: contain; }
.ui-cmc__icon img { width: 16px; height: 16px; object-fit: contain; }
.ui-cmc__logo[data-broken] > *, .ui-cmc__icon[data-broken] > * { display: none; }
.ui-cmc__logo[data-broken]::after, .ui-cmc__icon[data-broken]::after { content: attr(data-letter); font-size: 10px; font-weight: 600; line-height: 1; color: var(--ui-cmc-text); }
.ui-cmc__icon { display: grid; place-items: center; flex: none; width: 20px; height: 20px; color: var(--ui-cmc-icon); transition: color 140ms ease; }
.ui-cmc__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
.ui-cmc__glyph path { vector-effect: non-scaling-stroke; }
.ui-cmc__item[aria-selected="true"] .ui-cmc__icon { color: var(--ui-cmc-ink); }
.ui-cmc__text { display: flex; flex: 1; align-items: baseline; gap: 8px; min-width: 0; }
.ui-cmc__name { overflow: hidden; color: var(--ui-cmc-ink); white-space: nowrap; text-overflow: ellipsis; }
.ui-cmc__hint { overflow: hidden; color: var(--ui-cmc-muted); white-space: nowrap; text-overflow: ellipsis; }
.ui-cmc mark { border-radius: 3px; background: var(--ui-cmc-mark); color: inherit; }

/* Keyboard hints: small chips with an inset hairline */
.ui-cmc__keys { display: inline-flex; flex: none; gap: 2px; }
.ui-cmc kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: var(--aui-radius-sm, 5px);
  box-shadow: inset 0 0 0 0.5px var(--ui-cmc-line-strong);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  color: var(--ui-cmc-muted);
  transition: color 140ms ease;
}
.ui-cmc__item[aria-selected="true"] kbd { color: var(--ui-cmc-text); }
.ui-cmc__enter { padding: 0 4px; color: var(--ui-cmc-icon); }
/* A short press on the row that just ran */
.ui-cmc__item[data-ran] { animation: ui-cmc-ran 600ms var(--ui-cmc-ease); }
@keyframes ui-cmc-ran { 30% { transform: scale(0.985); } }

/* The last row of the panel */
.ui-cmc__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 40px;
  padding: 0 12px;
  border-top: 0.5px solid var(--ui-cmc-line);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-cmc-muted);
}
.ui-cmc__foot > span { display: inline-flex; align-items: center; gap: 6px; min-width: 0; white-space: nowrap; }
.ui-cmc__done { color: var(--ui-cmc-ink); animation: ui-cmc-in 260ms var(--ui-cmc-ease); }
.ui-cmc__done-text { overflow: hidden; text-overflow: ellipsis; }
.ui-cmc__done svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-cmc-ok); stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
.ui-cmc__foot-right { flex: none; }
@keyframes ui-cmc-in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }

/* Narrow (phones): no shortcut keys or hints – there's no keyboard to use them with */
@container (max-width: 480px) {
  .ui-cmc__item .ui-cmc__keys, .ui-cmc__foot > .ui-cmc__foot-right, .ui-cmc__foot > .ui-cmc__tip, .ui-cmc__enter, .ui-cmc__hint { display: none; }
  .ui-cmc__item { height: 40px; }
  .ui-cmc__list { max-height: 360px; }
  .ui-cmc__foot:not(:has(.ui-cmc__done)) { display: none; }
}
/* Touch screens: taller rows */
@media (hover: none) and (pointer: coarse) {
  .ui-cmc__item { height: 44px; }
  .ui-cmc__search { height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-cmc *, .ui-cmc *::before, .ui-cmc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cmc {
  --ui-cmc-card: var(--aui-overlay, #1c1c1e);
  --ui-cmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-cmc-strong: #ffffff;
  --ui-cmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-cmc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-cmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-cmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-cmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-cmc-line-strong: var(--aui-border-strong, rgba(255, 255, 255, 0.12));
  --ui-cmc-active: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-cmc-tile: #2a2a2d;
  --ui-cmc-tile-ring: rgba(255, 255, 255, 0.12);
  --ui-cmc-mark: rgba(77, 141, 255, 0.24);
  --ui-cmc-accent: var(--aui-blue, #4fb0fe);
  --ui-cmc-ok: var(--aui-green, #5fc88a);
  --ui-cmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
`,fx=({open:p,onClose:x,rpc:D,rootId:k,theme:B,onSelectPath:I,onNavigateTab:z,onOpenPair:c,onToggleTheme:f,onAskAssistant:m})=>{const[_,h]=R.useState([]);R.useEffect(()=>{if(!p||!D||!k)return;let w=!1;return D.call("fs.search",{root_id:k,query:"",limit:80}).then(A=>{w||h(A.hits||[])}).catch(()=>{w||h([])}),()=>{w=!0}},[p,D,k]);const v=R.useMemo(()=>{const w=[{id:"suggestions",label:"Quick Switch",commands:[{id:"nav:harnesses",label:"AI Harnesses & Sessions",hint:"View",icon:s.jsx(Vo,{size:15}),keywords:"agent chat antigravity claude codex"},{id:"nav:workbench",label:"Files & Git Workbench",hint:"View",icon:s.jsx(Wo,{size:15}),keywords:"code editor diff explorer"},{id:"nav:entries",label:"Entry Points & Feishu Bot",hint:"View",icon:s.jsx(Zu,{size:15}),keywords:"feishu webhook bot"},{id:"nav:roots",label:"Host Telemetry & Roots",hint:"View",icon:s.jsx(Yu,{size:15}),keywords:"gpu vram cpu ram roots"},{id:"act:pair",label:"Pair New Workstation",hint:"Device",icon:s.jsx(I1,{size:15}),keywords:"device add host code"}]},{id:"general",label:"Workspace",commands:[{id:"act:theme",label:B==="dark"?"Switch to Light Mode":"Switch to Dark Mode",hint:"Appearance",icon:B==="dark"?s.jsx(L0,{size:15}):s.jsx(M0,{size:15}),keywords:"dark light theme appearance"}]}];return _.length>0&&w.push({id:"files",label:"Workspace Files",commands:_.map(A=>({id:`file:${A.is_dir?"d":"f"}:${A.path}`,label:A.name||A.path,hint:A.is_dir?"Folder":`${A.path} · ${qu(A.size)}`,icon:A.is_dir?s.jsx(j0,{size:15}):s.jsx(er,{size:15}),keywords:A.path}))}),w},[_,B]);return p?s.jsx("div",{className:"modal-backdrop",onClick:x,role:"presentation",children:s.jsx("div",{style:{width:"100%",maxWidth:600},onClick:w=>w.stopPropagation(),children:s.jsx(dx,{autoFocus:!0,groups:v,placeholder:"Search files, switch views, or ask an agent…",onClose:x,onRun:(w,A)=>{if(w==="ask-about"&&A){m==null||m(A),x();return}if(w==="nav:workbench")z("workbench");else if(w==="nav:harnesses")z("harnesses");else if(w==="nav:entries")z("entries");else if(w==="nav:roots")z("roots");else if(w==="act:pair")c();else if(w==="act:theme")f();else if(w.startsWith("file:")){const b=w.slice(5,6),l=w.slice(7);I(l,b==="d")}x()}})})}):null};function qu(p){return p<1024?`${p} B`:p<1024*1024?`${(p/1024).toFixed(1)} KiB`:`${(p/(1024*1024)).toFixed(2)} MiB`}const $0=({content:p,className:x})=>{const D=Fu(p||"");return s.jsx("div",{className:x?`md-prose ${x}`:"md-prose",children:D})},qm={NOTE:{cls:"note",title:"Note"},TIP:{cls:"tip",title:"Tip"},IMPORTANT:{cls:"important",title:"Important"},WARNING:{cls:"warning",title:"Warning"},CAUTION:{cls:"caution",title:"Caution"}},px=({lang:p,code:x})=>{const[D,k]=R.useState(!1),B=()=>{var c;(c=navigator.clipboard)==null||c.writeText(x).catch(()=>{}),k(!0),window.setTimeout(()=>k(!1),1400)},I=p.toLowerCase()==="diff"||p.toLowerCase()==="patch",z=x.split(`
`);return s.jsxs("div",{className:"md-codeblock",children:[s.jsxs("div",{className:"md-codeblock-head",children:[s.jsx("span",{className:"mono",children:p||"code"}),s.jsxs("button",{type:"button",className:"btn ghost",style:{height:22,padding:"0 7px",fontSize:11},onClick:B,children:[D?s.jsx(Qr,{size:11}):s.jsx(S0,{size:11}),D?"Copied":"Copy"]})]}),s.jsx("pre",{className:"md-codeblock-pre",children:s.jsx("code",{children:I?z.map((c,f)=>c.startsWith("+")&&!c.startsWith("+++")?s.jsx("span",{className:"md-code-diff-add",children:c},f):c.startsWith("-")&&!c.startsWith("---")?s.jsx("span",{className:"md-code-diff-del",children:c},f):s.jsx(R.Fragment,{children:c+(f<z.length-1?`
`:"")},f)):x})})]})};function Fu(p){var B;const x=p.replace(/\r\n/g,`
`).split(`
`),D=[];let k=0;for(;k<x.length;){const I=x[k],z=I.trim();if(z===""){k++;continue}const c=I.match(/^\s*(`{3,})\s*([A-Za-z0-9_+.-]*)\s*$/);if(c){const _=c[1],h=c[2]||"";k++;const v=[];for(;k<x.length&&!x[k].trim().startsWith(_);)v.push(x[k]),k++;k<x.length&&k++,D.push(s.jsx(px,{lang:h,code:v.join(`
`)},`cb_${k}_${D.length}`));continue}const f=I.match(/^(#{1,4})\s+(.+)$/);if(f){const _=f[1].length,h=da(f[2].trim(),`h_${k}`);_===1?D.push(s.jsx("h1",{children:h},`h_${k}`)):_===2?D.push(s.jsx("h2",{children:h},`h_${k}`)):_===3?D.push(s.jsx("h3",{children:h},`h_${k}`)):D.push(s.jsx("h4",{children:h},`h_${k}`)),k++;continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(z)){D.push(s.jsx("hr",{},`hr_${k}`)),k++;continue}if(I.includes("|")&&k+1<x.length&&Fm(x[k+1])){const _=Fo(I),h=mx(x[k+1],_.length);k+=2;const v=[];for(;k<x.length&&x[k].includes("|")&&x[k].trim()!=="";)v.push(Fo(x[k])),k++;D.push(s.jsx("div",{className:"md-table-wrap",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsx("tr",{children:_.map((w,A)=>s.jsx("th",{style:{textAlign:h[A]||"left"},children:da(w,`th_${k}_${A}`)},A))})}),s.jsx("tbody",{children:v.map((w,A)=>s.jsx("tr",{children:_.map((b,l)=>s.jsx("td",{style:{textAlign:h[l]||"left"},children:da(w[l]??"",`td_${k}_${A}_${l}`)},l))},A))})]})},`tbl_${k}`));continue}if(z.startsWith(">")){const _=[];for(;k<x.length&&x[k].trim().startsWith(">");)_.push(x[k].replace(/^\s*>\s?/,"")),k++;const h=(B=_[0])==null?void 0:B.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(h){const v=qm[h[1].toUpperCase()]||qm.NOTE,w=[h[2],..._.slice(1)].filter((A,b)=>b>0||A!=="");D.push(s.jsxs("div",{className:`md-alert ${v.cls}`,children:[s.jsx("div",{className:"md-alert-title",children:v.title}),s.jsx("div",{children:Fu(w.join(`
`))})]},`al_${k}`))}else D.push(s.jsx("blockquote",{children:Fu(_.join(`
`))},`bq_${k}`));continue}if(Vu(I)){const{node:_,nextIdx:h}=I0(x,k,`lst_${k}`);D.push(_),k=h;continue}const m=[];for(;k<x.length;){const _=x[k],h=_.trim();if(h===""||/^\s*(`{3,})/.test(_)||/^#{1,4}\s+/.test(_)||/^(-{3,}|\*{3,}|_{3,})$/.test(h)||h.startsWith(">")||Vu(_)||_.includes("|")&&k+1<x.length&&Fm(x[k+1]))break;m.push(_),k++}D.push(s.jsx("p",{children:m.map((_,h)=>s.jsxs(R.Fragment,{children:[h>0&&s.jsx("br",{}),da(_,`p_${k}_${h}`)]},h))},`p_${k}`))}return D}function Vu(p){return/^\s*(?:[-*+]\s+|\d+[.)]\s+)/.test(p)}function I0(p,x,D){const k=p[x].match(/^(\s*)(?:([-*+])|(\d+[.)]))\s+(.*)$/),B=k?k[1].length:0,I=!!(k&&k[3]),z=[];let c=x;for(;c<p.length;){const m=p[c].match(/^(\s*)(?:([-*+])|(\d+[.)]))\s+(.*)$/);if(!m)break;const _=m[1].length;if(_<B)break;if(_>B&&z.length>0){const A=I0(p,c,`${D}_sub_${c}`),b=z[z.length-1];z[z.length-1]=s.jsxs(R.Fragment,{children:[b,A.node]},`${D}_wrap_${c}`),c=A.nextIdx;continue}if(!!m[3]!==I)break;let v=m[4];const w=v.match(/^\[( |x|X)\]\s+(.*)$/);for(c++;c<p.length&&p[c].trim()!==""&&!Vu(p[c])&&/^\s{2,}/.test(p[c]);)v+=" "+p[c].trim(),c++;if(w){const A=w[1].toLowerCase()==="x";z.push(s.jsxs("li",{style:{listStyle:"none",marginLeft:-16},children:[s.jsx("input",{type:"checkbox",checked:A,readOnly:!0,style:{marginRight:6,verticalAlign:"-2px"}}),da(w[2],`${D}_t_${c}`)]},`${D}_${c}`))}else z.push(s.jsx("li",{children:da(v,`${D}_li_${c}`)},`${D}_${c}`))}const f=I?"ol":"ul";return{node:s.jsx(f,{children:z},D),nextIdx:c}}function Fm(p){const x=p.trim();if(!x.includes("-"))return!1;const D=Fo(x);return D.length>0&&D.every(k=>/^:?-{2,}:?$/.test(k.trim()))}function Fo(p){let x=p.trim();return x.startsWith("|")&&(x=x.slice(1)),x.endsWith("|")&&(x=x.slice(0,-1)),x.split("|").map(D=>D.trim())}function mx(p,x){const D=Fo(p);return Array.from({length:x},(k,B)=>{const I=(D[B]||"").trim();return I.startsWith(":")&&I.endsWith(":")?"center":I.endsWith(":")?"right":"left"})}function gx(p){const x=p.replace(/^file:\/\//i,"");try{return decodeURIComponent(x)}catch{return x}}function da(p,x){const D=[],k=/(`[^`]+`)|(\[[^\]]+\]\([^)]+\))|(\*\*(.+?)\*\*)|(\*([^*]+?)\*)|(~~(.+?)~~)|(https?:\/\/[^\s<>()]+)/g;let B=0,I,z=0;for(;(I=k.exec(p))!==null;){I.index>B&&D.push(p.slice(B,I.index));const c=`${x}_${z++}`;if(I[1])D.push(s.jsx("code",{children:I[1].slice(1,-1)},c));else if(I[2]){const f=I[2].match(/^\[([^\]]+)\]\(([^)]+)\)$/);if(f){const m=f[1],_=f[2].trim();if(_.startsWith("file://")){const h=gx(_);D.push(s.jsxs("span",{className:"file-pill",title:h,children:[s.jsx(er,{size:11,style:{color:"var(--muted)",flexShrink:0}}),m]},c))}else _.startsWith("http://")||_.startsWith("https://")?D.push(s.jsx("a",{href:_,target:"_blank",rel:"noopener noreferrer",children:m},c)):D.push(s.jsxs("span",{className:"file-pill",title:_,children:[s.jsx(er,{size:11,style:{color:"var(--muted)",flexShrink:0}}),m]},c))}else D.push(I[2])}else I[3]?D.push(s.jsx("strong",{children:da(I[4],`${c}_b`)},c)):I[5]?D.push(s.jsx("em",{children:da(I[6],`${c}_i`)},c)):I[7]?D.push(s.jsx("del",{children:da(I[8],`${c}_s`)},c)):I[9]&&D.push(s.jsx("a",{href:I[9],target:"_blank",rel:"noopener noreferrer",children:I[9]},c));B=k.lastIndex}return B<p.length&&D.push(p.slice(B)),D}function sn({title:p,text:x,action:D,icon:k=xx,bare:B,tall:I,className:z,...c}){return s.jsxs(s.Fragment,{children:[s.jsx("style",{href:"ui-empty-state-clean",precedence:"default",children:yx}),s.jsxs("div",{className:["ui-estc",z].filter(Boolean).join(" "),"data-bare":B||void 0,"data-tall":I||void 0,...c,children:[k!=null&&k!==!1&&s.jsx("span",{className:"ui-estc__icon","aria-hidden":"true",children:s.jsx(vx,{icon:k})}),s.jsx("p",{className:"ui-estc__title",children:p}),x!=null&&x!==!1&&s.jsx("p",{className:"ui-estc__text",children:x}),D!=null&&D!==!1&&s.jsx("div",{className:"ui-estc__action",children:D})]})]})}const _x=p=>Array.isArray(p)&&p.length>0&&p.every(x=>Array.isArray(x)&&typeof x[0]=="string");function vx({icon:p}){return _x(p)?s.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:p.map(([x,{key:D,...k}],B)=>R.createElement(x,{...k,key:String(D??B),..."strokeWidth"in k?{strokeWidth:bx}:null}))}):s.jsx(s.Fragment,{children:p})}const bx=1.9,Mu={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},xx=[["path",{d:"M8 17H16",...Mu}],["path",{d:"M8 13H12",...Mu}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Mu}]],yx=`
/* Colors as variables – override them on .ui-estc (see Theming in the docs) */
.ui-estc {
  --ui-estc-title: var(--aui-ink, #000000);
  --ui-estc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-estc-frame: rgba(0, 0, 0, 0.02);
  --ui-estc-line: var(--aui-border, rgba(0, 0, 0, 0.06));

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-estc-frame);
  box-shadow: inset 0 0 0 0.5px var(--ui-estc-line);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame – the panel or page around it is the frame */
.ui-estc[data-bare] {
  padding: 0;
  background: none;
  box-shadow: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-estc[data-tall] {
  justify-content: center;
  min-height: 100%;
}

.ui-estc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--ui-estc-tile);
  color: var(--ui-estc-icon);
}
.ui-estc__icon > svg,
.ui-estc__icon > img {
  display: block;
  width: 18px;
  height: 18px;
}
.ui-estc__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-estc-title);
  overflow-wrap: anywhere;
}
.ui-estc__icon + .ui-estc__title { margin-top: 16px; }
.ui-estc__text {
  max-width: 430px;
  margin: 4px 0 0;
  color: var(--ui-estc-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-estc__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-estc:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-estc {
  --ui-estc-title: var(--aui-ink, #ffffff);
  --ui-estc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-estc-frame: rgba(255, 255, 255, 0.03);
  --ui-estc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
}
`;function ed({options:p,value:x,defaultValue:D,onChange:k,size:B="md",variant:I="buttons",fullWidth:z=!1,kind:c="radio",disabled:f=!1,"aria-label":m,"aria-labelledby":_,className:h}){const v=R.useMemo(()=>{const K=new Set;return(Array.isArray(p)?p:[]).filter(U=>!U||U.value==null||K.has(String(U.value))?!1:(K.add(String(U.value)),!0))},[p]),w=B==="sm"||B==="lg"?B:"md",A=I==="tray"||I==="underline"?I:"buttons",[b,l]=R.useState(()=>{var K;return D??((K=v.find(U=>!U.disabled))==null?void 0:K.value)}),d=x!==void 0?x:b,o=R.useRef(null),u=R.useRef(null),g=R.useRef(null),j=R.useRef(null),E=R.useRef(d);E.current=d;const S=R.useRef(!1),y=R.useRef(0),M=R.useRef(void 0),q=R.useRef(null),W=()=>{var K;return Array.from(((K=g.current)==null?void 0:K.querySelectorAll(":scope > .ui-segc__opt"))??[])},G=v.findIndex(K=>K.value===d),$=G>=0?G:v.findIndex(K=>!K.disabled),V=K=>{const U=v.find(N=>N.value===K);!U||U.disabled||f||K===E.current||(E.current=K,x===void 0&&l(K),k==null||k(K))},ee=()=>{const K=W();if(!K.length||!g.current)return;const U=getComputedStyle(K[0]),N=parseFloat(U.paddingLeft)+parseFloat(U.paddingRight),oe=K.map(X=>X.firstElementChild.offsetWidth+N);z?(g.current.style.setProperty("--ui-segc-min",`${Math.max(...oe)}px`),K.forEach(X=>X.style.width="")):K.forEach((X,ie)=>X.style.width=`${oe[ie]}px`)},te=K=>{const U=g.current,N=j.current;if(!U||!N)return;const oe=U.querySelector(":scope > .ui-segc__opt[data-active]");if(!oe||!oe.offsetWidth){N.style.opacity="0";return}let X=oe.offsetLeft,ie=oe.offsetWidth;if(A==="underline"){const fe=oe.firstElementChild;X+=fe.offsetLeft,ie=fe.offsetWidth}const ce=!N.dataset.ready||!K&&!S.current,P=parseFloat(N.style.left)||0;!ce&&X!==P&&(N.dataset.dir=X>P?"right":"left"),ce&&(N.style.transition="none"),N.style.opacity="1",N.style.left=`${X}px`,N.style.right=`${U.clientWidth-X-ie}px`,ce&&(N.dataset.ready="1",N.offsetWidth,N.style.transition="")},re=()=>{var N;const K=u.current;if(!K)return;const U=K.scrollWidth-K.clientWidth;(N=o.current)==null||N.toggleAttribute("data-overflow",U>1),K.style.setProperty("--ui-segc-fade-l",K.scrollLeft>1?"24px":"0px"),K.style.setProperty("--ui-segc-fade-r",K.scrollLeft<U-1?"24px":"0px")},Y=K=>{const U=u.current,N=g.current,oe=N==null?void 0:N.querySelector(":scope > .ui-segc__opt[data-active]");if(!U||!N||!oe||U.scrollWidth<=U.clientWidth+1)return;const X=N.offsetLeft+oe.offsetLeft-(U.clientWidth-oe.offsetWidth)/2;U.scrollTo({left:Math.max(0,X),behavior:K?"smooth":"auto"})};R.useLayoutEffect(()=>{const K=g.current,U=u.current;if(!K||!U)return;const N=()=>{ee(),te(!1),re()};N();const oe=requestAnimationFrame(()=>{var ce;return(ce=o.current)==null?void 0:ce.setAttribute("data-ready","")});let X=0;const ie=new ResizeObserver(()=>{cancelAnimationFrame(X),X=requestAnimationFrame(N)});return ie.observe(U),ie.observe(K),K.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(ce=>ie.observe(ce)),()=>{ie.disconnect(),cancelAnimationFrame(X),cancelAnimationFrame(oe)}},[v.length,z,A,w]),R.useLayoutEffect(()=>{var N;if(M.current===d)return;const K=M.current===void 0;M.current=d,K||(S.current=!0,clearTimeout(y.current),y.current=window.setTimeout(()=>S.current=!1,240)),te(!K),Y(!K);const U=g.current;!K&&U&&U.contains(document.activeElement)&&((N=W()[G])==null||N.focus({preventScroll:!0}))},[d]),R.useEffect(()=>()=>clearTimeout(y.current),[]);const T=K=>{var ce;const U=v.filter(P=>!P.disabled);if(!U.length||f)return;const N=c==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],oe=c==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],X=U.findIndex(P=>P.value===E.current);let ie;N.includes(K.key)?ie=U[(X-1+U.length)%U.length]:oe.includes(K.key)?ie=U[(X+1)%U.length]:K.key==="Home"?ie=U[0]:K.key==="End"&&(ie=U[U.length-1]),ie&&(K.preventDefault(),V(ie.value),(ce=W()[v.indexOf(ie)])==null||ce.focus())},O=K=>{let U=-1,N=1/0;return W().forEach((oe,X)=>{const ie=oe.getBoundingClientRect(),ce=K<ie.left?ie.left-K:K>ie.right?K-ie.right:0;ce<N&&(N=ce,U=X)}),v[U]},F=()=>{var K;q.current=null,(K=o.current)==null||K.removeAttribute("data-pressed")},Z=K=>{var X;if(f||K.button!==0)return;const U=O(K.clientX);if(!U||U.disabled)return;const N=K.pointerType==="touch",oe=!N||U.value===E.current;if(q.current={id:K.pointerId,touch:N,drag:oe,x:K.clientX,moved:!1},oe&&((X=o.current)==null||X.setAttribute("data-pressed","")),!N){V(U.value);try{K.currentTarget.setPointerCapture(K.pointerId)}catch{}}},ae=K=>{const U=q.current;if(!U||U.id!==K.pointerId||!U.moved&&Math.abs(K.clientX-U.x)<(U.touch?8:3)||(U.moved=!0,!U.drag))return;const N=O(K.clientX);N&&!N.disabled&&V(N.value)},L=K=>{const U=q.current;if(!(!U||U.id!==K.pointerId)){if(U.touch&&!U.moved){const N=O(K.clientX);N&&V(N.value)}F()}},J=c==="tabs";return s.jsxs("div",{ref:o,className:["ui-segc",h].filter(Boolean).join(" "),"data-size":w,"data-variant":A,"data-full":z||void 0,"data-disabled":f||void 0,children:[s.jsx("style",{href:"ui-segmented-control-clean",precedence:"default",children:Sx}),s.jsx("div",{ref:u,className:"ui-segc__scroller",onScroll:re,children:s.jsxs("div",{ref:g,className:"ui-segc__track",role:J?"tablist":"radiogroup","aria-label":m,"aria-labelledby":_,"aria-disabled":f||void 0,"aria-orientation":J?"horizontal":void 0,onKeyDown:T,onPointerDown:Z,onPointerMove:ae,onPointerUp:L,onPointerCancel:F,onLostPointerCapture:F,children:[s.jsx("span",{ref:j,className:"ui-segc__pill","aria-hidden":"true"}),v.map((K,U)=>{const N=U===G,oe=K.label??(K.icon?null:String(K.value)),X=wx(K.count);return s.jsx("button",{type:"button",className:"ui-segc__opt",role:J?"tab":"radio","aria-checked":J?void 0:N,"aria-selected":J?N:void 0,"aria-controls":J?K.controls:void 0,"aria-label":K.ariaLabel,"data-active":N||void 0,disabled:K.disabled||f,tabIndex:U===$?0:-1,onClick:()=>V(K.value),children:s.jsxs("span",{className:"ui-segc__content",children:[K.icon&&s.jsx("span",{className:"ui-segc__icon",onErrorCapture:ie=>ie.target.style.visibility="hidden",children:K.icon}),oe!=null&&s.jsx("span",{className:"ui-segc__label",dir:"auto",children:oe}),X!=null&&X!==""&&s.jsx("span",{className:"ui-segc__count",children:X},String(X)),K.badge!=null&&s.jsx("span",{className:"ui-segc__badge",children:K.badge})]})},String(K.value))})]})})]})}const wx=p=>typeof p=="number"?Number.isFinite(p)?p.toLocaleString("en-US"):null:p,Sx=`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-segc-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-segc-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-segc-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-segc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-segc-hover-text: rgba(0, 0, 0, 0.75);
  --ui-segc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-segc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-segc-fill: rgba(0, 0, 0, 0.06);
  --ui-segc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-segc-card: var(--aui-surface, #ffffff);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-segc-accent: rgba(0, 96, 226, 0.765);
  --ui-segc-accent-soft: rgba(0, 96, 226, 0.08);
  --ui-segc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-segc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md – 28px chips, 4px 10px */
  --ui-segc-h: 28px;
  --ui-segc-px: 10px;
  --ui-segc-fs: 13px;
  --ui-segc-lh: 20px;
  --ui-segc-icon: 16px;
  --ui-segc-gap: 8px;
  --ui-segc-pad: 2px;
  --ui-segc-ring: 4px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-segc-fs);
  font-weight: 500;
  line-height: var(--ui-segc-lh);
  color: var(--ui-segc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-segc[data-size="sm"] { --ui-segc-h: 24px; --ui-segc-px: 8px; --ui-segc-fs: 12px; --ui-segc-lh: 16px; --ui-segc-icon: 14px; --ui-segc-gap: 6px; }
.ui-segc[data-size="lg"] { --ui-segc-h: 32px; --ui-segc-px: 12px; --ui-segc-icon: 16px; --ui-segc-gap: 8px; }
.ui-segc[data-full] { display: flex; width: 100%; }
.ui-segc[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-segc *, .ui-segc *::before, .ui-segc *::after { box-sizing: border-box; }
:where(.ui-segc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-segc) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-segc__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-segc-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  transition: --ui-segc-fade-l 160ms ease, --ui-segc-fade-r 160ms ease;
}
.ui-segc__scroller::-webkit-scrollbar { display: none; }

.ui-segc__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the indicator; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the indicator */
.ui-segc[data-overflow] .ui-segc__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-segc[data-full] .ui-segc__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-segc-min), 1fr); }
.ui-segc[data-ready] .ui-segc__track { transition: --ui-segc-min 200ms var(--ui-segc-ease); }

/* An option */
.ui-segc__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-segc-h);
  padding: 0 var(--ui-segc-px);
  overflow: clip;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  white-space: nowrap;
  /* Hover washes are short and crisp, in and out */
  transition: color 90ms ease, background-color 90ms ease;
}
.ui-segc[data-ready]:not([data-full]) .ui-segc__opt { transition: color 90ms ease, background-color 90ms ease, width 200ms var(--ui-segc-ease); }
.ui-segc__opt[data-active] { color: var(--ui-segc-ink); }
.ui-segc__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-segc__opt:focus-visible { outline: 2px solid var(--ui-segc-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: var(--ui-segc-wash); }
}

.ui-segc__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-segc[data-size="sm"] .ui-segc__content { gap: 5px; }
.ui-segc__icon { display: grid; place-items: center; width: var(--ui-segc-icon); height: var(--ui-segc-icon); color: var(--aui-muted, rgba(0, 0, 0, 0.447)); transition: color 90ms ease; }
.ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
.ui-segc__icon svg, .ui-segc__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-segc__icon { overflow: hidden; }
.ui-segc__icon img { display: block; object-fit: contain; }
.ui-segc__label { display: block; }

.ui-segc__count {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-fill);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-segc-text);
  animation: ui-segc-in 200ms var(--ui-segc-ease) both;
}
.ui-segc__opt[data-active] .ui-segc__count { background: var(--ui-segc-card); box-shadow: 0 0 0 0.5px var(--ui-segc-line); color: var(--ui-segc-ink); }
.ui-segc[data-size="sm"] .ui-segc__count { min-width: 14px; height: 14px; padding: 0 3px; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); font-size: 10px; line-height: 14px; }
.ui-segc__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-accent-soft);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-segc-accent);
}
.ui-segc[data-size="sm"] .ui-segc__badge { height: 16px; padding: 0 5px; font-size: 10px; }

/* The indicator: left and right edges slide separately – the one facing the target leads a touch. Short and crisp */
.ui-segc__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-segc-fill);
  opacity: 0;
  pointer-events: none;
  transition: left 200ms var(--ui-segc-ease), right 200ms var(--ui-segc-ease), scale 120ms var(--ui-segc-ease), opacity 120ms ease;
}
.ui-segc__pill[data-dir="right"] { transition-duration: 220ms, 160ms, 120ms, 120ms; }
.ui-segc__pill[data-dir="left"] { transition-duration: 160ms, 220ms, 120ms, 120ms; }
/* Press feedback: the indicator gives a little while held or dragged */
.ui-segc[data-pressed]:not([data-variant="underline"]) .ui-segc__pill { scale: 0.97; }

/* Buttons (default): separate chips with a hairline; the light-gray fill slides to the active one.
   The control reaches a few px past its box so focus rings are never clipped, and still lines up with its neighbours */
.ui-segc[data-variant="buttons"] { --ui-segc-pad: var(--ui-segc-ring); margin: calc(var(--ui-segc-ring) * -1); max-width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"][data-full] { width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"] .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="buttons"] .ui-segc__opt { box-shadow: inset 0 0 0 0.5px var(--ui-segc-line); }
.ui-segc[data-variant="buttons"] .ui-segc__opt:focus-visible { outline-offset: 2px; }

/* Tray: a compact light-gray track with a white raised pill */
.ui-segc[data-variant="tray"] { background: var(--ui-segc-track); }
.ui-segc[data-variant="tray"] .ui-segc__opt { height: calc(var(--ui-segc-h) - var(--ui-segc-pad) * 2); }
.ui-segc[data-variant="tray"] .ui-segc__pill { background: var(--ui-segc-card); box-shadow: var(--ui-segc-card-shadow); }

/* Underline: text tabs on a hairline */
.ui-segc[data-variant="underline"] { --ui-segc-px: 2px; --ui-segc-gap: 20px; border-radius: 0; box-shadow: inset 0 -0.5px 0 var(--ui-segc-line); }
.ui-segc[data-variant="underline"] .ui-segc__scroller { padding: 0; }
.ui-segc[data-variant="underline"]:not([data-full]) .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="underline"][data-full] { --ui-segc-px: 10px; }
.ui-segc[data-variant="underline"] .ui-segc__opt { height: calc(var(--ui-segc-h) + 6px); }
.ui-segc[data-variant="underline"] .ui-segc__opt:focus-visible { outline-offset: -2px; }
.ui-segc[data-variant="underline"] .ui-segc__pill { top: auto; height: 1.5px; border-radius: 1.5px 1.5px 0 0; background: var(--ui-segc-ink); }
@media (hover: hover) {
  .ui-segc[data-variant="underline"] .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: transparent; color: var(--ui-segc-hover-text); }
}

@keyframes ui-segc-in { from { opacity: 0; transform: translateY(2px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-segc[data-size] { --ui-segc-h: 40px; }
  .ui-segc[data-size="lg"] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="tray"][data-size] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="underline"] .ui-segc__opt { height: var(--ui-segc-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-segc *, .ui-segc *::before, .ui-segc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-segc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-segc-hover-text: rgba(255, 255, 255, 0.78);
  --ui-segc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-segc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-segc-fill: rgba(255, 255, 255, 0.08);
  --ui-segc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-segc-card: var(--aui-surface, #2c2c2f);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-segc-accent: var(--aui-blue, #4fb0fe);
  --ui-segc-accent-soft: rgba(77, 141, 255, 0.14);
  --ui-segc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-segc__icon { color: var(--aui-muted, rgba(255, 255, 255, 0.46)); }
:where(.dark, [data-theme="dark"]) .ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
`,Cx=({rpc:p,rootId:x,file:D,errorMsg:k,onSaved:B})=>{const[I,z]=R.useState(""),[c,f]=R.useState("primary"),[m,_]=R.useState(!1),[h,v]=R.useState("");R.useEffect(()=>{z((D==null?void 0:D.content)??""),v(""),(D==null?void 0:D.kind)==="markdown"||(D==null?void 0:D.kind)==="csv"||(D==null?void 0:D.kind)==="json"?f("primary"):f("raw")},[D==null?void 0:D.path,D==null?void 0:D.sha256]);const w=(D==null?void 0:D.encoding)==="utf8"&&I!==(D.content??""),A=async()=>{if(!(!p||!D||!D.writable||!w)){_(!0),v("");try{const o=await p.call("fs.write",{root_id:x,path:D.path,content:I,encoding:"utf8",expected_sha256:D.sha256});B({...D,content:I,sha256:o.sha256,size:o.size,mtime:o.mtime}),v("Saved")}catch(o){v(o.message||"Save failed")}finally{_(!1)}}},b=async()=>{if(!p||!D)return;const o=await p.call("fs.download",{root_id:x,path:D.path}),u=atob(o.data_b64),g=new Uint8Array(u.length);for(let y=0;y<u.length;y++)g[y]=u.charCodeAt(y);const j=new Blob([g],{type:o.mime_type||"application/octet-stream"}),E=URL.createObjectURL(j),S=document.createElement("a");S.href=E,S.download=o.filename,S.click(),URL.revokeObjectURL(E)},l=R.useMemo(()=>{if(!D||D.encoding!=="utf8")return null;if(D.kind==="csv")return Ex(I,D.language==="tsv"?"	":",");if(D.kind==="json")try{const o=JSON.parse(I);if(Array.isArray(o)&&o.length>0&&typeof o[0]=="object"&&o[0]!==null){const u=Array.from(new Set(o.slice(0,50).flatMap(j=>Object.keys(j)))),g=o.slice(0,300).map(j=>u.map(E=>kx(j[E])));return{headers:u,rows:g}}}catch{return null}return null},[D,I]);if(k)return s.jsx("div",{className:"editor-pane",style:{justifyContent:"center",alignItems:"center",padding:24},children:s.jsxs("div",{className:"card",style:{maxWidth:460,display:"flex",flexDirection:"column",gap:10},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,color:"var(--err)",fontWeight:600},children:[s.jsx(D0,{size:18}),"Access Restricted"]}),s.jsx("div",{className:"mono",style:{fontSize:12.5,color:"var(--text-2)"},children:k})]})});if(!D)return s.jsx("div",{className:"editor-pane",style:{justifyContent:"center",alignItems:"center"},children:s.jsx(sn,{bare:!0,title:"Select a file to inspect",text:"Browse the workspace tree on the left or press ⌘K to jump directly to any file."})});const d=I.split(`
`);return s.jsxs("div",{className:"editor-pane",children:[s.jsxs("div",{className:"pane-toolbar",children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,minWidth:0},children:[s.jsx("span",{className:"mono",style:{fontSize:12.5,fontWeight:550,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:D.path}),s.jsx(Qe,{tone:"neutral",children:qu(D.size)}),!D.writable&&D.encoding==="utf8"&&s.jsx(Qe,{tone:"warning",icon:s.jsx(Xu,{size:10}),children:"Read-only"}),w&&s.jsx(Qe,{tone:"info",children:"Modified"}),h&&s.jsx(Qe,{tone:h==="Saved"?"success":"danger",children:h})]}),s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[(D.kind==="markdown"||l)&&s.jsx(ed,{size:"sm","aria-label":"File view mode",value:c,onChange:o=>f(o),options:[{value:"primary",label:D.kind==="markdown"?"Preview":"Table"},{value:"raw",label:"Source"}]}),D.writable&&D.encoding==="utf8"&&s.jsx(ot,{variant:"primary",size:"sm",loading:m,disabled:!w,icon:s.jsx(nb,{size:13}),onClick:A,children:"Save"}),s.jsx(ot,{variant:"secondary",size:"sm",icon:s.jsx(Nm,{size:13}),onClick:b,children:"Download"})]})]}),s.jsx("div",{className:"code-surface",children:D.kind==="image"&&D.encoding==="base64"?s.jsx("div",{style:{display:"grid",placeItems:"center",height:"100%",padding:24},children:s.jsx("img",{src:`data:${D.mime_type};base64,${D.content}`,alt:D.name,style:{maxWidth:"100%",maxHeight:"100%",borderRadius:12,border:"1px solid var(--line)",background:"var(--surface)"}})}):D.encoding==="none"?s.jsx("div",{style:{display:"grid",placeItems:"center",height:"100%",padding:24},children:s.jsxs("div",{className:"card",style:{maxWidth:440,width:"100%",display:"flex",flexDirection:"column",gap:10},children:[s.jsx("div",{style:{fontWeight:600},children:D.name}),s.jsx("div",{children:s.jsxs(Qe,{tone:"neutral",children:[D.kind.toUpperCase()," · ",D.mime_type]})}),s.jsxs("div",{className:"mono tabular",style:{fontSize:12,color:"var(--text-2)"},children:["Size: ",qu(D.size),s.jsx("br",{}),"SHA-256: ",D.sha256.slice(0,16),"…"]}),s.jsx("div",{children:s.jsx(ot,{variant:"primary",size:"sm",icon:s.jsx(Nm,{size:13}),onClick:b,children:"Download File"})})]})}):D.kind==="markdown"&&c==="primary"?s.jsx("div",{style:{maxWidth:820,margin:"0 auto",padding:"22px 28px"},children:s.jsx($0,{content:I})}):l&&c==="primary"?s.jsx("div",{style:{overflow:"auto",height:"100%"},children:s.jsxs("table",{className:"data-table tabular",children:[s.jsx("thead",{children:s.jsx("tr",{children:l.headers.map((o,u)=>s.jsx("th",{className:"mono",children:o},u))})}),s.jsx("tbody",{children:l.rows.map((o,u)=>s.jsx("tr",{children:o.map((g,j)=>s.jsx("td",{className:"mono",children:g},j))},u))})]})}):D.writable?s.jsxs("div",{className:"code-editor-wrap",children:[s.jsx("div",{className:"line-gutter tabular","aria-hidden":"true",children:d.map((o,u)=>s.jsx("div",{children:u+1},u))}),s.jsx("textarea",{className:"code-textarea",spellCheck:!1,value:I,onChange:o=>z(o.target.value),onKeyDown:o=>{(o.metaKey||o.ctrlKey)&&o.key.toLowerCase()==="s"&&(o.preventDefault(),A())}})]}):s.jsx("div",{style:{padding:16},children:s.jsx(Qu,{filename:D.path,language:D.language||D.path.split(".").pop(),code:I,showLineNumbers:!0})})})]})};function kx(p){return p==null?"":typeof p=="object"?JSON.stringify(p):String(p)}function Ex(p,x){const D=p.split(/\r?\n/).filter(z=>z.length>0).slice(0,300);if(D.length===0)return{headers:["(empty)"],rows:[]};const k=z=>{const c=[];let f="",m=!1;for(let _=0;_<z.length;_++){const h=z[_];h==='"'?m=!m:h===x&&!m?(c.push(f),f=""):f+=h}return c.push(f),c},B=k(D[0]),I=D.slice(1).map(k);return{headers:B,rows:I}}const jx=({rpc:p,rootId:x,subPath:D})=>{const[k,B]=R.useState(null),[I,z]=R.useState(null),[c,f]=R.useState(""),[m,_]=R.useState(""),[h,v]=R.useState(!1),[w,A]=R.useState(""),[b,l]=R.useState(null),d=async()=>{if(!(!p||!x)){v(!0),A("");try{const S=await p.call("git.status",{root_id:x,sub_path:D});B(S)}catch(S){A(S.message||"Failed to load git status"),B(null)}finally{v(!1)}}};R.useEffect(()=>{z(null),f(""),d()},[p,x,D]);const o=async(S,y)=>{if(p){z({path:S,staged:y});try{const M=await p.call("git.diff",{root_id:x,sub_path:D,file_path:S,staged:y});f(M.diff||"(no diff output)")}catch(M){f(M.message||"Failed to load diff")}}},u=async S=>{p&&(await p.call("git.stage",{root_id:x,sub_path:D,paths:[S]}),await d())},g=async S=>{p&&(await p.call("git.unstage",{root_id:x,sub_path:D,paths:[S]}),await d())},j=async()=>{!p||!b||(await p.call("git.discard",{root_id:x,sub_path:D,file_path:b.path,untracked:b.status==="?"}),l(null),f(""),await d())},E=async S=>{if(S.preventDefault(),!(!p||!m.trim()))try{await p.call("git.commit",{root_id:x,sub_path:D,message:m.trim()}),_(""),f(""),await d()}catch(y){A(y.message||"Commit failed")}};return s.jsxs("div",{className:"git-pane",children:[s.jsxs("div",{className:"pane-toolbar",children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0},children:[s.jsx(O1,{size:14,style:{color:"var(--accent)"}}),s.jsx("span",{className:"mono",style:{fontSize:12,fontWeight:600},children:k!=null&&k.is_repo?k.branch||"HEAD":"Git"}),(k==null?void 0:k.is_repo)&&(k.ahead>0||k.behind>0)&&s.jsxs("span",{className:"chip tabular mono",children:["↑",k.ahead," ↓",k.behind]})]}),s.jsx("button",{className:"btn ghost icon-only",onClick:d,title:"Refresh Git status",children:s.jsx(Po,{size:13})})]}),w&&s.jsx("div",{style:{padding:10},children:s.jsx("div",{className:"chip err",children:w})}),k!=null&&k.is_repo?s.jsxs(s.Fragment,{children:[s.jsxs("div",{style:{overflowY:"auto",maxHeight:"48%",borderBottom:"1px solid var(--line)",padding:8},children:[s.jsx(Au,{title:"Staged",files:k.staged,writable:k.writable,selected:I,onSelect:S=>o(S.path,!0),actionIcon:s.jsx(X1,{size:12}),actionTitle:"Unstage",onAction:S=>g(S.path)}),s.jsx(Au,{title:"Unstaged",files:k.unstaged,writable:k.writable,selected:I,onSelect:S=>o(S.path,!1),actionIcon:s.jsx(ha,{size:12}),actionTitle:"Stage",onAction:S=>u(S.path),onDiscard:S=>l(S)}),s.jsx(Au,{title:"Untracked",files:k.untracked,writable:k.writable,selected:I,onSelect:S=>o(S.path,!1),actionIcon:s.jsx(ha,{size:12}),actionTitle:"Stage",onAction:S=>u(S.path),onDiscard:S=>l(S)}),k.staged.length===0&&k.unstaged.length===0&&k.untracked.length===0&&s.jsx("div",{style:{padding:8,fontSize:12,color:"var(--muted)"},children:"Working tree clean."})]}),s.jsxs("form",{onSubmit:E,style:{padding:8,borderBottom:"1px solid var(--line)",display:"flex",gap:6},children:[s.jsx("input",{className:"input",placeholder:k.writable?"Commit staged changes...":"Read-only root",disabled:!k.writable,value:m,onChange:S=>_(S.target.value),style:{flex:1,height:30,fontSize:12}}),s.jsx("button",{className:"btn primary",type:"submit",disabled:!k.writable||!m.trim()||k.staged.length===0,children:"Commit"})]}),s.jsx("div",{className:"diff-view",children:c?c.split(`
`).map((S,y)=>{let M="diff-line";return S.startsWith("+")&&!S.startsWith("+++")?M+=" add":S.startsWith("-")&&!S.startsWith("---")?M+=" del":S.startsWith("@@")&&(M+=" hunk"),s.jsx("div",{className:M,children:S||" "},y)}):s.jsx("div",{style:{padding:12,color:"var(--muted)",fontFamily:"var(--font-sans)",fontSize:12},children:"Click a changed file above to inspect unified diff."})})]}):s.jsx("div",{style:{padding:14,fontSize:12.5,color:"var(--muted)"},children:h?"Inspecting repository...":"Current folder is not inside a Git repository."}),b&&s.jsx("div",{className:"modal-backdrop",onClick:()=>l(null),children:s.jsxs("div",{className:"modal-card",onClick:S=>S.stopPropagation(),children:[s.jsx("div",{style:{fontWeight:650,fontSize:15},children:"Discard changes?"}),s.jsxs("div",{style:{fontSize:12.5,color:"var(--text-2)"},children:["This will permanently discard local changes to"," ",s.jsx("span",{className:"mono",children:b.path}),"."]}),s.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[s.jsx("button",{className:"btn",onClick:()=>l(null),children:"Cancel"}),s.jsx("button",{className:"btn danger",onClick:j,children:"Discard"})]})]})})]})},Au=({title:p,files:x,writable:D,selected:k,onSelect:B,actionIcon:I,actionTitle:z,onAction:c,onDiscard:f})=>x.length===0?null:s.jsxs("div",{style:{marginBottom:8},children:[s.jsxs("div",{style:{fontSize:11,fontWeight:600,color:"var(--muted)",padding:"2px 6px"},children:[p," ",s.jsxs("span",{className:"tabular",children:["(",x.length,")"]})]}),x.map(m=>{const _=(k==null?void 0:k.path)===m.path&&(k==null?void 0:k.staged)===m.staged;return s.jsxs("div",{className:`tree-row ${_?"active":""}`,style:{justifyContent:"space-between",padding:"3px 6px"},children:[s.jsxs("button",{type:"button",onClick:()=>B(m),style:{flex:1,border:"none",background:"transparent",textAlign:"left",display:"flex",alignItems:"center",gap:6,minWidth:0},children:[s.jsx("span",{className:"chip mono",style:{padding:"0 4px",fontSize:10},children:m.status}),s.jsx("span",{className:"mono",style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:12},children:m.path})]}),D&&s.jsxs("div",{style:{display:"flex",gap:2},children:[s.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:22,height:22},title:z,onClick:()=>c(m),children:I}),f&&s.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:22,height:22,color:"var(--err)"},title:"Discard",onClick:()=>f(m),children:s.jsx(A0,{size:11})})]})]},`${p}:${m.path}`)})]});function Si({options:p,value:x,defaultValue:D=null,onChange:k,placeholder:B="Choose…",label:I,hint:z,error:c,optional:f=!1,size:m="md",disabled:_=!1,name:h,required:v,id:w,className:A,"aria-label":b,ref:l}){const d=R.useId(),o=w??`${d}-trigger`,u=`${d}-list`,g=`${d}-label`,j=`${d}-message`,E=ue=>`${d}-option-${ue}`,[S,y]=R.useState(D),M=x!==void 0?x:S,q=p.find(ue=>ue.value===M)??null,[W,G]=R.useState(!1),[$,V]=R.useState(-1),[ee,te]=R.useState(null),[re,Y]=R.useState(null),T=R.useRef(null),O=R.useRef(null),F=R.useRef({text:"",at:0}),Z=!!c,ae=Lo(c)?c:Lo(z)?z:null,L=Tx.includes(m)?m:"md",J=ue=>ue>=0&&ue<p.length&&!p[ue].disabled,K=()=>p.findIndex(ue=>!ue.disabled),U=()=>{for(let ue=p.length-1;ue>=0;ue--)if(!p[ue].disabled)return ue;return-1},N=(ue,xe)=>{for(let _e=ue+xe;_e>=0&&_e<p.length;_e+=xe)if(!p[_e].disabled)return _e;return ue},oe=ue=>{if(_||!p.length)return;const xe=p.findIndex(_e=>_e.value===M);V(J(xe)?xe:K()),G(!0)},X=(ue=!0)=>{var xe;G(!1),Y(null),te(null),ue&&((xe=T.current)==null||xe.focus({preventScroll:!0}))},ie=ue=>{if(!J(ue))return;const xe=p[ue];x===void 0&&y(xe.value),xe.value!==M&&(k==null||k(xe.value,xe)),X()},ce=()=>{var Ce;const ue=T.current;if(!ue)return;const xe=ue.getBoundingClientRect(),_e=4,Ee=8,Ve=window.innerHeight-xe.bottom-_e-Ee,Je=xe.top-_e-Ee,He=Math.min(((Ce=O.current)==null?void 0:Ce.scrollHeight)??280,288),it=Ve<Math.min(He,160)&&Je>Ve,We=Math.max(xe.width,180),Oe=Math.min(Math.max(Ee,xe.left),window.innerWidth-We-Ee);te({top:it?xe.top-_e:xe.bottom+_e,left:Oe,width:We,maxHeight:Math.max(120,Math.min(288,it?Je:Ve)),up:it})};R.useLayoutEffect(()=>{if(!W)return;const ue=O.current;ue&&"showPopover"in ue&&!ue.matches(":popover-open")&&ue.showPopover(),ce();const xe=()=>ce();return window.addEventListener("resize",xe),window.addEventListener("scroll",xe,!0),()=>{window.removeEventListener("resize",xe),window.removeEventListener("scroll",xe,!0),ue&&"hidePopover"in ue&&ue.matches(":popover-open")&&ue.hidePopover()}},[W]),R.useEffect(()=>{if(!W)return;const ue=xe=>{var Ee,Ve;const _e=xe.target;(Ee=T.current)!=null&&Ee.contains(_e)||(Ve=O.current)!=null&&Ve.contains(_e)||X(!1)};return document.addEventListener("pointerdown",ue,!0),()=>document.removeEventListener("pointerdown",ue,!0)},[W]),R.useLayoutEffect(()=>{var xe;if(!W||$<0)return;const ue=(xe=O.current)==null?void 0:xe.querySelector(`[data-index="${$}"]`);ue&&(Y({top:ue.offsetTop,height:ue.offsetHeight}),ue.scrollIntoView({block:"nearest"}))},[$,W,ee]);const P=ue=>{const xe=Date.now();F.current.text=xe-F.current.at>700?ue:F.current.text+ue,F.current.at=xe;const _e=F.current.text.toLowerCase(),Ee=W?$:p.findIndex(He=>He.value===M),Je=[...p.keys()].map(He=>(He+Ee+(_e.length===1?1:0)+p.length)%p.length).find(He=>J(He)&&p[He].label.toLowerCase().startsWith(_e));Je!==void 0&&(W?V(Je):ie(Je))},fe=ue=>{if(!_){if(!W){ue.key==="ArrowDown"||ue.key==="ArrowUp"||ue.key==="Enter"||ue.key===" "?(ue.preventDefault(),oe()):ue.key.length===1&&!ue.metaKey&&!ue.ctrlKey&&!ue.altKey&&P(ue.key);return}switch(ue.key){case"ArrowDown":ue.preventDefault(),V(xe=>N(xe,1));break;case"ArrowUp":ue.preventDefault(),V(xe=>N(xe,-1));break;case"Home":case"PageUp":ue.preventDefault(),V(K());break;case"End":case"PageDown":ue.preventDefault(),V(U());break;case"Enter":case" ":ue.preventDefault(),ue.key===" "&&Date.now()-F.current.at<700?P(" "):ie($);break;case"Escape":ue.preventDefault(),X();break;case"Tab":X(!1);break;default:ue.key.length===1&&!ue.metaKey&&!ue.ctrlKey&&!ue.altKey&&P(ue.key)}}};return s.jsxs("div",{className:["ui-selc",A].filter(Boolean).join(" "),"data-size":L,"data-open":W||void 0,"data-invalid":Z||void 0,"data-disabled":_||void 0,children:[s.jsx("style",{href:"ui-select-clean",precedence:"default",children:Dx}),I!=null&&s.jsxs("div",{className:"ui-selc__head",children:[s.jsx("label",{className:"ui-selc__label",id:g,htmlFor:o,children:I}),f&&s.jsx("span",{className:"ui-selc__optional",children:"Optional"})]}),s.jsxs("button",{ref:ue=>{T.current=ue,typeof l=="function"?l(ue):l&&(l.current=ue)},id:o,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":W,"aria-controls":u,"aria-activedescendant":W&&$>=0?E($):void 0,"aria-label":b,"aria-labelledby":b?void 0:I!=null?`${g} ${o}`:void 0,"aria-describedby":ae?j:void 0,"aria-invalid":Z||void 0,"aria-required":v||void 0,disabled:_,onClick:()=>W?X():oe(),onKeyDown:fe,children:[(q==null?void 0:q.icon)&&s.jsx("span",{className:"ui-selc__icon","aria-hidden":"true",children:q.icon}),s.jsx("span",{className:"ui-selc__value","data-empty":q?void 0:"",title:q==null?void 0:q.label,children:q?q.label:B}),s.jsx("span",{className:"ui-selc__chevron","aria-hidden":"true",children:s.jsx(Mx,{})})]}),h&&s.jsx("input",{type:"hidden",name:h,value:M??""}),W&&s.jsxs("div",{ref:O,id:u,className:"ui-selc__list",role:"listbox","aria-labelledby":I!=null?g:void 0,"aria-label":I==null?b??B:void 0,popover:"manual","data-up":(ee==null?void 0:ee.up)||void 0,style:ee?{top:ee.up?void 0:ee.top,bottom:ee.up?window.innerHeight-ee.top:void 0,left:ee.left,width:ee.width,maxHeight:ee.maxHeight}:void 0,onPointerLeave:()=>V(-1),children:[re&&s.jsx("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${re.top}px)`,height:re.height}}),p.map((ue,xe)=>s.jsxs("div",{id:E(xe),className:"ui-selc__option",role:"option","data-index":xe,"aria-selected":ue.value===M,"aria-disabled":ue.disabled||void 0,"data-active":xe===$||void 0,onPointerMove:()=>ue.disabled||xe===$||V(xe),onPointerDown:_e=>_e.preventDefault(),onClick:()=>ie(xe),children:[ue.icon&&s.jsx("span",{className:"ui-selc__icon","aria-hidden":"true",children:ue.icon}),s.jsxs("span",{className:"ui-selc__text",children:[s.jsx("span",{className:"ui-selc__option-label",children:ue.label}),ue.description&&s.jsx("span",{className:"ui-selc__option-hint",children:ue.description})]}),s.jsx("span",{className:"ui-selc__check","aria-hidden":"true",children:ue.value===M&&s.jsx(Ax,{})})]},ue.value))]}),ae&&s.jsx("p",{className:"ui-selc__message",id:j,"aria-live":Lo(c)?"polite":void 0,children:ae},Lo(c)?"error":"hint")]})}const Tx=["sm","md","lg"],Lo=p=>p!=null&&typeof p!="boolean"&&p!=="";function Mx(){return s.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"m7 10 5 5 5-5"})})}function Ax(){return s.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const Dx=`
/* Colors and motion as variables – override them on .ui-selc (see Theming in the docs) */
.ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-selc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-selc-surface: var(--aui-surface, #ffffff);
  --ui-selc-menu: var(--aui-surface, #ffffff);
  --ui-selc-glow: rgba(0, 0, 0, 0.045);
  --ui-selc-readonly: rgba(0, 0, 0, 0.02);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06);
  --ui-selc-danger: var(--aui-danger, #c4320a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-selc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-selc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-selc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-selc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-selc { --fs: 16px; }
  .ui-selc[data-size="sm"] { --h: 34px; }
  .ui-selc[data-size="md"] { --h: 38px; }
  .ui-selc[data-size="lg"] { --h: 40px; }
}

.ui-selc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-selc__label { min-width: 0; font-weight: 500; color: var(--ui-selc-title); overflow-wrap: anywhere; cursor: default; }
.ui-selc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); }

/* The field: the Text Field's look – white, a hairline edge that firms up on hover and while open */
.ui-selc__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-selc-surface);
  box-shadow: var(--ui-selc-shadow);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-selc-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-selc__trigger:hover { box-shadow: var(--ui-selc-shadow-hover); }
.ui-selc[data-open] .ui-selc__trigger { box-shadow: var(--ui-selc-shadow-open); }
.ui-selc__trigger:focus-visible { outline: 2px solid var(--ui-selc-focus); outline-offset: 2px; }
.ui-selc[data-invalid] .ui-selc__trigger { box-shadow: 0 0 0 1px var(--ui-selc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-selc__trigger:disabled { background: var(--ui-selc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-selc[data-disabled] { opacity: 0.55; }

.ui-selc__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__value[data-empty] { color: var(--ui-selc-faint); }
.ui-selc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); }
.ui-selc__icon > svg, .ui-selc__icon > img { display: block; width: 16px; height: 16px; }
.ui-selc__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); transition: transform 240ms var(--ui-selc-ease); }
.ui-selc[data-open] .ui-selc__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-selc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-selc-menu);
  box-shadow: var(--ui-selc-shadow-menu);
  color: var(--ui-selc-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-selc-in 200ms var(--ui-selc-ease) both;
}
.ui-selc__list[data-up] { transform-origin: bottom center; }
.ui-selc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-selc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-selc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-selc-ease), height 180ms var(--ui-selc-ease);
}

.ui-selc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 6px 8px;
  box-sizing: border-box;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-selc__option[aria-disabled] { color: var(--ui-selc-faint); cursor: default; }
.ui-selc__option[aria-disabled] .ui-selc__icon { opacity: 0.5; }
.ui-selc__text { display: grid; flex: 1; min-width: 0; }
.ui-selc__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__option[aria-selected="true"] .ui-selc__option-label { font-weight: 500; }
.ui-selc__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-selc-subtle); }
.ui-selc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-ink); }
.ui-selc__tick { stroke-dasharray: 1; animation: ui-selc-draw 280ms 40ms var(--ui-selc-ease) both; }
@media (pointer: coarse) {
  .ui-selc__option { min-height: 40px; font-size: 15px; }
}

.ui-selc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); overflow-wrap: anywhere; animation: ui-selc-message 260ms var(--ui-selc-ease); }
.ui-selc[data-invalid] .ui-selc__message { color: var(--ui-selc-danger); }

@keyframes ui-selc-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-selc__list[data-up] { animation-name: ui-selc-in-up; }
@keyframes ui-selc-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-selc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-selc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-selc *, .ui-selc__list { animation-duration: 1ms !important; }
  .ui-selc__glow, .ui-selc__chevron, .ui-selc__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-selc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-selc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-selc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-selc-surface: var(--aui-surface, #1c1c1e);
  --ui-selc-menu: var(--aui-surface, #1f1f22);
  --ui-selc-glow: rgba(255, 255, 255, 0.07);
  --ui-selc-readonly: rgba(255, 255, 255, 0.03);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6);
  --ui-selc-danger: var(--aui-danger, #ff8a7a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`,Rx=300,Nx=120,Vi={current:null,warmUntil:0};function Bt({content:p,shortcut:x,children:D,side:k="top",align:B="center",offset:I=6,delay:z=500,disabled:c,open:f,onOpenChange:m,className:_}){const h=R.useId(),v=`${h}-tip`,w=`${h}-keys`,A=R.useRef(null),b=R.useRef(null),l=R.useRef(0),d=R.useRef(!1),[o,u]=R.useState(!1),[g,j]=R.useState(!1),[E,S]=R.useState(!1),y=p==null||typeof p=="boolean"||p==="",M=!c&&!y&&(f??o),q=R.useRef(()=>{});q.current=T=>{window.clearTimeout(l.current),f===void 0&&u(T),T!==M&&(m==null||m(T))};const W=R.useRef({close:()=>q.current(!1)}),G=T=>{window.clearTimeout(l.current);const O=A.current;if(c||y||d.current||!O||O.getAttribute("aria-expanded")==="true")return;const F=Vi.current&&Vi.current!==W.current||Date.now()<Vi.warmUntil;T||F?(j(!!F),q.current(!0)):l.current=window.setTimeout(()=>{j(!1),q.current(!0)},Math.max(0,z))},$=(T=!1)=>{window.clearTimeout(l.current),T?l.current=window.setTimeout(()=>q.current(!1),Nx):q.current(!1)};if(R.useEffect(()=>{if(!M)return;const T=W.current;Vi.current&&Vi.current!==T&&Vi.current.close(),Vi.current=T;const O=A.current,F=((O==null?void 0:O.getAttribute("aria-label"))||(O==null?void 0:O.textContent)||"").trim();return S(typeof p=="string"&&p.trim()===F),()=>{Vi.current===T&&(Vi.current=null,Vi.warmUntil=Date.now()+Rx)}},[M]),R.useEffect(()=>()=>window.clearTimeout(l.current),[]),R.useLayoutEffect(()=>{const T=b.current;if(!M||!T)return;Lx(T);const O=()=>{const Z=A.current;Z&&zx(T,Z,k,B,I)};O(),window.addEventListener("resize",O),window.addEventListener("scroll",O,!0);const F=typeof ResizeObserver>"u"?null:new ResizeObserver(O);return F==null||F.observe(T),()=>{window.removeEventListener("resize",O),window.removeEventListener("scroll",O,!0),F==null||F.disconnect(),Ox(T)}},[M,k,B,I]),R.useEffect(()=>{if(!M)return;const T=O=>{O.key!=="Escape"||O.defaultPrevented||(O.preventDefault(),O.stopPropagation(),d.current=!0,q.current(!1))};return window.addEventListener("keydown",T,!0),()=>window.removeEventListener("keydown",T,!0)},[M]),!R.isValidElement(D))return s.jsx(s.Fragment,{children:D});const V=D.props,ee=(T,O)=>{var F;return(F=V[T])==null?void 0:F.call(V,O)},te=(T,O)=>F=>{ee(T,F),F.defaultPrevented||O(F)},re=[V["aria-describedby"],M&&(E?x?w:null:v)].filter(Boolean).join(" ")||void 0,Y=R.cloneElement(D,{ref:T=>{A.current=T;const O=V.ref;typeof O=="function"?O(T):O&&(O.current=T)},"aria-describedby":re,onPointerEnter:te("onPointerEnter",T=>{T.pointerType!=="touch"&&G(!1)}),onPointerLeave:te("onPointerLeave",T=>{d.current=!1,T.pointerType!=="touch"&&$(!0)}),onPointerDown:te("onPointerDown",()=>{d.current=!0,$()}),onClick:te("onClick",()=>{d.current=!0,$()}),onFocus:te("onFocus",T=>{let O=!0;try{O=T.currentTarget.matches(":focus-visible")}catch{}O&&G(!0)}),onBlur:te("onBlur",()=>{d.current=!1,$()})});return s.jsxs(s.Fragment,{children:[Y,M&&s.jsxs("span",{ref:b,id:v,role:"tooltip",className:["ui-tipc",_].filter(Boolean).join(" "),popover:"manual","data-side":k,"data-instant":g||void 0,onPointerEnter:()=>window.clearTimeout(l.current),onPointerLeave:()=>$(!0),children:[s.jsx("style",{href:"ui-tooltip-clean",precedence:"default",children:Bx}),s.jsx("span",{className:"ui-tipc__text",dir:"auto",children:p}),x&&s.jsx("kbd",{className:"ui-tipc__keys",id:w,children:x})]})]})}function Lx(p){"showPopover"in p&&!p.matches(":popover-open")&&p.showPopover()}function Ox(p){"hidePopover"in p&&p.isConnected&&p.matches(":popover-open")&&p.hidePopover()}function zx(p,x,D,k,B){const z=x.getBoundingClientRect(),c=document.documentElement.clientWidth||window.innerWidth,f=window.innerHeight,m=p.offsetWidth,_=p.offsetHeight,h={bottom:f-z.bottom-B-8,top:z.top-B-8,right:c-z.right-B-8,left:z.left-B-8},v={top:"bottom",bottom:"top",left:"right",right:"left"};let w=D;h[w]<(w==="top"||w==="bottom"?_:m)&&h[v[w]]>h[w]&&(w=v[w]),(w==="left"||w==="right")&&h[w]<m&&(w=h.top>=_||h.top>=h.bottom?"top":"bottom");const A=getComputedStyle(x).direction==="rtl",b=(w==="top"||w==="bottom")&&A&&k!=="center"?k==="start"?"end":"start":k;let l,d;w==="top"||w==="bottom"?(l=w==="bottom"?z.bottom+B:z.top-B-_,d=b==="start"?z.left:b==="end"?z.right-m:z.left+z.width/2-m/2,d=Math.min(Math.max(8,d),c-8-m)):(d=w==="right"?z.right+B:z.left-B-m,l=b==="start"?z.top:b==="end"?z.bottom-_:z.top+z.height/2-_/2,l=Math.min(Math.max(8,l),Math.max(8,f-8-_))),p.style.top=`${Math.round(l)}px`,p.style.left=`${Math.round(d)}px`,p.dataset.side=w}const Bx=`
/* Colors and motion as variables – override them on .ui-tipc (see Theming in the docs) */
.ui-tipc {
  --ui-tipc-bg: rgba(24, 24, 27, 0.92);
  --ui-tipc-ink: #fcfcfc;
  --ui-tipc-muted: rgba(255, 255, 255, 0.6);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.24);
  --ui-tipc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer – it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: baseline;
  gap: 6px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-tipc-bg);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: var(--ui-tipc-shadow);
  color: var(--ui-tipc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tipc-in 140ms var(--ui-tipc-ease) both;
}
.ui-tipc::backdrop { display: none; }
.ui-tipc__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: quieter, never broken across lines */
.ui-tipc__keys {
  flex: none;
  margin: 0;
  font: inherit;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tipc-muted);
  white-space: nowrap;
}

/* It drifts in 2px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tipc[data-side="bottom"] { animation-name: ui-tipc-in-down; }
.ui-tipc[data-side="left"] { animation-name: ui-tipc-in-left; }
.ui-tipc[data-side="right"] { animation-name: ui-tipc-in-right; }
.ui-tipc[data-instant] { animation: none; }
@keyframes ui-tipc-in { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-tipc-in-down { from { opacity: 0; transform: translateY(-2px); } }
@keyframes ui-tipc-in-left { from { opacity: 0; transform: translateX(2px); } }
@keyframes ui-tipc-in-right { from { opacity: 0; transform: translateX(-2px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tipc { padding: 5px 9px; font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tipc { animation: none; }
}

/* Dark mode: a light label – follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tipc {
  --ui-tipc-bg: rgba(250, 250, 250, 0.94);
  --ui-tipc-ink: #111113;
  --ui-tipc-muted: rgba(0, 0, 0, 0.5);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
}
`;function Hx({items:p,expanded:x,defaultExpanded:D,onExpandedChange:k,selected:B,defaultSelected:I=null,onSelect:z,guides:c=!0,emptyText:f="Empty","aria-label":m,"aria-labelledby":_,className:h}){var Z;const v=R.useId(),w=R.useRef(null),A=R.useRef(new Map),{roots:b,byId:l}=R.useMemo(()=>Ux(p),[p]),[d,o]=R.useState(()=>Array.isArray(D)?D:[]),u=x!==void 0?Array.isArray(x)?x:[]:d,g=R.useMemo(()=>new Set(u.map(String)),[u]),[j,E]=R.useState(I),S=B!==void 0?B:j,[y,M]=R.useState(null),q=R.useRef(new Set),W=R.useMemo(()=>{const ae=[],L=J=>{for(const K of J)ae.push(K),K.kids&&g.has(K.id)&&L(K.kids)};return L(b),ae},[b,g]),G=W.filter(ae=>!ae.node.disabled),$=(ae,L)=>{if(g.has(ae)===L)return;const J=L?[...u,ae]:u.filter(K=>String(K)!==ae);x===void 0&&o(J),k==null||k(J)},V=ae=>{const L=ae.filter(K=>!g.has(K));if(!L.length)return;const J=[...u,...L];x===void 0&&o(J),k==null||k(J)},ee=ae=>{ae.node.disabled||(B===void 0&&E(ae.id),z==null||z(ae.id,ae.node))},te=ae=>{var L;ae&&((L=A.current.get(ae))==null||L.focus())},re=(Z=G.find(ae=>ae.id===y)??G.find(ae=>ae.id===S)??G[0])==null?void 0:Z.id;R.useEffect(()=>{var K,U;const ae=document.activeElement;if(!ae||!((K=w.current)!=null&&K.contains(ae))||ae.getAttribute("role")!=="treeitem")return;let L=ae.dataset.id;const J=new Set(W.map(N=>N.id));if(!(L&&J.has(L))){for(;L&&!J.has(L);)L=(U=l.get(L))==null?void 0:U.parent;L&&te(L)}},[W,l]);const Y=R.useRef({text:"",at:0}),T=(ae,L)=>{const J=Date.now(),K=Y.current;K.text=J-K.at>700?ae:K.text+ae,K.at=J;const U=K.text.toLocaleLowerCase(),N=[...U].every(ie=>ie===U[0]),oe=N?U[0]:U,X=N?L+1:L;for(let ie=0;ie<G.length;ie++){const ce=G[(X+ie+G.length)%G.length];if(String(ce.node.label??"").trimStart().toLocaleLowerCase().startsWith(oe))return te(ce.id)}},O=ae=>{var ce,P,fe,ue,xe;const L=ae.target;if(L.getAttribute("role")!=="treeitem"||ae.ctrlKey||ae.metaKey||ae.altKey)return;const J=l.get(L.dataset.id??"");if(!J)return;const K=G.indexOf(J),U=w.current?getComputedStyle(w.current).direction==="rtl":!1,N=U?"ArrowLeft":"ArrowRight",oe=U?"ArrowRight":"ArrowLeft",X=J.kids!==null&&g.has(J.id);let ie=!0;switch(ae.key){case"ArrowDown":te((ce=G[K+1])==null?void 0:ce.id);break;case"ArrowUp":te(K>0?G[K-1].id:void 0);break;case"Home":te((P=G[0])==null?void 0:P.id);break;case"End":te((fe=G[G.length-1])==null?void 0:fe.id);break;case N:J.kids&&!J.node.disabled&&(X?te((ue=J.kids.find(_e=>!_e.node.disabled))==null?void 0:ue.id):$(J.id,!0));break;case oe:X?$(J.id,!1):te(J.parent??void 0);break;case"Enter":ee(J),J.kids&&!J.node.disabled&&$(J.id,!X);break;case" ":ee(J);break;case"*":{const _e=J.parent?((xe=l.get(J.parent))==null?void 0:xe.kids)??[]:b;V(_e.filter(Ee=>Ee.kids&&!Ee.node.disabled).map(Ee=>Ee.id));break}default:ae.key.length===1&&/\S/.test(ae.key)?T(ae.key,K):ie=!1}ie&&ae.preventDefault()},F=ae=>ae.map(L=>{const J=L.kids!==null,K=J&&g.has(L.id);K&&q.current.add(L.id);const U=!!L.node.disabled,N=`${v}-l${L.n}`,oe=`${v}-m${L.n}`,X=K&&L.node.openIcon!=null?L.node.openIcon:L.node.icon;return s.jsxs("li",{ref:ie=>{ie?A.current.set(L.id,ie):A.current.delete(L.id)},role:"treeitem",className:"ui-tvc__item","data-id":L.id,"aria-level":L.depth+1,"aria-posinset":L.pos,"aria-setsize":L.size,"aria-expanded":J?K:void 0,"aria-selected":L.id===S,"aria-disabled":U||void 0,"aria-labelledby":N,"aria-describedby":L.node.meta!=null?oe:void 0,tabIndex:L.id===re?0:-1,onFocus:ie=>{ie.target===ie.currentTarget&&M(L.id)},children:[s.jsxs("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":L.depth},onMouseDown:U?ie=>ie.preventDefault():void 0,onClick:()=>{U||(ee(L),J&&$(L.id,!K))},children:[s.jsx("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:J?ie=>{ie.stopPropagation(),U||$(L.id,!K)}:void 0,children:J&&s.jsx($x,{})}),X!=null&&s.jsx("span",{className:"ui-tvc__icon","aria-hidden":"true",children:X}),s.jsx("span",{className:"ui-tvc__label",id:N,dir:"auto",title:L.node.label,children:L.node.label}),L.node.meta!=null&&s.jsx("span",{className:"ui-tvc__meta",id:oe,dir:"auto",children:L.node.meta})]}),J&&s.jsx("div",{className:"ui-tvc__fold","data-open":K||void 0,children:s.jsx("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":L.depth+1},children:(K||q.current.has(L.id))&&(L.kids.length?F(L.kids):s.jsx("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":L.depth+1},children:f}))})})]},L.id)});return s.jsxs("ul",{ref:w,role:"tree","aria-label":m,"aria-labelledby":_,className:["ui-tvc",h].filter(Boolean).join(" "),"data-guides":c||void 0,onKeyDown:O,children:[s.jsx("style",{href:"ui-tree-view-clean",precedence:"default",children:Ix}),F(b)]})}function Ux(p){const x=new Map;let D=0;const k=(B,I,z)=>{const c=[];for(const f of Array.isArray(B)?B:[]){if(!f||f.id==null)continue;const m=String(f.id);if(x.has(m))continue;const _={node:f,id:m,n:D++,depth:I,parent:z,pos:0,size:0,kids:null};x.set(m,_),c.push(_)}return c.forEach((f,m)=>{f.pos=m+1,f.size=c.length,f.kids=Array.isArray(f.node.children)?k(f.node.children,I+1,f.id):null}),c};return{roots:k(p,0,null),byId:x}}const $x=()=>s.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:s.jsx("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),Ix=`
/* Colors and motion as variables – override them on .ui-tvc (see Theming in the docs) */
.ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tvc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tvc-meta: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tvc-wash: rgba(0, 0, 0, 0.03);
  --ui-tvc-fill: rgba(0, 0, 0, 0.06);
  --ui-tvc-guide: rgba(0, 0, 0, 0.07);
  --ui-tvc-guide-on: rgba(0, 0, 0, 0.2);
  --ui-tvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tvc-ease: var(--aui-ease, cubic-bezier(0.25, 0.9, 0.3, 1));
  /* Sizes: 28px rows, 16px per level */
  --ui-tvc-h: 28px;
  --ui-tvc-pad: 6px;
  --ui-tvc-indent: 16px;
  --ui-tvc-chev: 16px;
  --ui-tvc-r: var(--aui-radius, 6px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tvc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tvc *, .ui-tvc *::before, .ui-tvc *::after { box-sizing: border-box; }
.ui-tvc__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tvc__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta – one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tvc__row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%)) var(--ui-tvc-pad);
  overflow: hidden;
  border-radius: var(--ui-tvc-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row { background: var(--ui-tvc-fill); }
@media (hover: hover) {
  .ui-tvc__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tvc__row:hover { background: var(--ui-tvc-wash); }
  .ui-tvc__row:hover .ui-tvc__chev { color: var(--ui-tvc-meta); }
}
.ui-tvc__item[aria-disabled="true"] > .ui-tvc__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it – never around the open branch below */
.ui-tvc__item:focus { outline: none; }
.ui-tvc__item:focus-visible > .ui-tvc__row { outline: 2px solid var(--ui-tvc-focus); outline-offset: -2px; }

.ui-tvc__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tvc-chev);
  height: var(--ui-tvc-chev);
  color: var(--ui-tvc-faint);
  transition: transform 200ms var(--ui-tvc-ease), color 90ms ease;
}
.ui-tvc__chev svg { display: block; }
.ui-tvc__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev { transform: rotate(90deg); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tvc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tvc-icon); }
.ui-tvc__icon svg, .ui-tvc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row .ui-tvc__icon { color: var(--ui-tvc-ink); }

/* Long names end in … – the full name on hover */
.ui-tvc__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tvc__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tvc-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tvc__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s linear 220ms;
}
.ui-tvc__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron – darker where the selected row is */
.ui-tvc[data-guides] .ui-tvc__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tvc-pad) + min((var(--ui-tvc-d) - 1) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tvc-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tvc[data-guides] .ui-tvc__group:has(> .ui-tvc__item[aria-selected="true"])::before { background: var(--ui-tvc-guide-on); }

.ui-tvc__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) + 4px) var(--ui-tvc-pad);
  font-size: 12px;
  color: var(--ui-tvc-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 36px tall */
@media (pointer: coarse) {
  .ui-tvc { --ui-tvc-h: 36px; --ui-tvc-indent: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tvc__row, .ui-tvc__chev, .ui-tvc__fold, .ui-tvc__fold[data-open], .ui-tvc[data-guides] .ui-tvc__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tvc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tvc-meta: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-tvc-wash: rgba(255, 255, 255, 0.04);
  --ui-tvc-fill: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide-on: rgba(255, 255, 255, 0.24);
  --ui-tvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`,qx=({rpc:p,hostInfo:x,activeRootId:D,onSelectRoot:k,onOpenSearch:B,selectedJumpPath:I})=>{const z=(x==null?void 0:x.roots)||[],c=z.find(V=>V.id===D)||z[0],[f,m]=R.useState({}),[_,h]=R.useState([]),[v,w]=R.useState("."),[A,b]=R.useState(null),[l,d]=R.useState(""),[o,u]=R.useState(null),[g,j]=R.useState(""),E=R.useRef(null),S=async V=>{if(!(!p||!c))try{const ee=await p.call("fs.list",{root_id:c.id,path:V});m(te=>({...te,[V]:ee.entries||[]}))}catch{}};R.useEffect(()=>{m({}),h([]),w("."),b(null),d(""),p&&c&&S(".")},[p,c==null?void 0:c.id]);const y=async V=>{if(!(!p||!c)){d("");try{const ee=await p.call("fs.read",{root_id:c.id,path:V});b(ee)}catch(ee){b(null),d(ee.message||"Failed to read file")}}};R.useEffect(()=>{if(!(!I||!c))if(I.isDir)w(I.path),h(V=>V.includes(I.path)?V:[...V,I.path]),S(I.path);else{const V=I.path.includes("/")?I.path.slice(0,I.path.lastIndexOf("/")):".";w(V),y(I.path)}},[I]);const M=async V=>{if(V.preventDefault(),!p||!c||!o||!g.trim())return;const te=(v==="."?"":v+"/")+g.trim().replace(/^\/+/,"");o==="dir"?await p.call("fs.mkdir",{root_id:c.id,path:te}):(await p.call("fs.write",{root_id:c.id,path:te,content:"",encoding:"utf8"}),await y(te)),u(null),j(""),await S(v)},q=async V=>{if(!p||!c||!V||V.length===0)return;const ee=V[0],te=await ee.arrayBuffer(),re=new Uint8Array(te);let Y="";for(let O=0;O<re.length;O++)Y+=String.fromCharCode(re[O]);const T=v==="."?"":v+"/";await p.call("fs.write",{root_id:c.id,path:T+ee.name,content:btoa(Y),encoding:"base64"}),await S(v)},W=R.useMemo(()=>{const V=ee=>(f[ee]||[]).map(re=>re.is_dir?{id:re.path,label:re.name,icon:s.jsx(j0,{size:14,style:{color:"var(--accent)"}}),openIcon:s.jsx(D1,{size:14,style:{color:"var(--accent)"}}),children:V(re.path)}:{id:re.path,label:re.name,icon:re.sensitive?s.jsx(Xu,{size:13,style:{color:"var(--warn)"}}):s.jsx(er,{size:13})});return V(".")},[f]);if(!c)return s.jsx("div",{className:"page-scroll",children:s.jsx(sn,{tall:!0,title:"No workspace roots configured",text:"Authorize a project folder in Host & Roots to browse files, edit code, and inspect Git diffs."})});const G=c.mode==="rw",$=z.map(V=>({value:V.id,label:V.name,description:`${V.mode.toUpperCase()} · ${V.path}`}));return s.jsxs("div",{className:"workbench-split",children:[s.jsxs("div",{className:"tree-pane",children:[s.jsxs("div",{className:"tree-header",children:[s.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[s.jsx("div",{style:{flex:1,minWidth:0},children:s.jsx(Si,{size:"sm","aria-label":"Workspace root",options:$,value:c.id,onChange:V=>k(V)})}),s.jsx(Qe,{tone:G?"success":"warning",children:c.mode.toUpperCase()})]}),s.jsx("div",{className:"mono",style:{fontSize:11,color:"var(--muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:c.path,children:c.path}),s.jsxs("div",{style:{display:"flex",gap:4},children:[s.jsxs(ot,{variant:"secondary",size:"sm",style:{flex:1},icon:s.jsx(Go,{size:12}),onClick:B,children:["Search ",s.jsx("span",{className:"mono",style:{fontSize:10.5,opacity:.7},children:"⌘K"})]}),s.jsx(Bt,{content:"New file",children:s.jsx(ot,{variant:"ghost",size:"sm",icon:s.jsx(j1,{size:13}),disabled:!G,"aria-label":"New file",onClick:()=>u("file")})}),s.jsx(Bt,{content:"New folder",children:s.jsx(ot,{variant:"ghost",size:"sm",icon:s.jsx(E0,{size:13}),disabled:!G,"aria-label":"New folder",onClick:()=>u("dir")})}),s.jsx(Bt,{content:"Upload file",children:s.jsx(ot,{variant:"ghost",size:"sm",icon:s.jsx(_b,{size:13}),disabled:!G,"aria-label":"Upload file",onClick:()=>{var V;return(V=E.current)==null?void 0:V.click()}})}),s.jsx(Bt,{content:"Refresh tree",children:s.jsx(ot,{variant:"ghost",size:"sm",icon:s.jsx(Po,{size:12}),"aria-label":"Refresh tree",onClick:()=>S(v)})}),s.jsx("input",{ref:E,type:"file",style:{display:"none"},onChange:V=>q(V.target.files)})]}),o&&s.jsxs("form",{onSubmit:M,style:{display:"flex",gap:4},children:[s.jsx("input",{className:"input mono",autoFocus:!0,placeholder:o==="dir"?"folder-name":"file.ts",value:g,onChange:V=>j(V.target.value),style:{flex:1,height:26,fontSize:12}}),s.jsx(ot,{variant:"primary",size:"sm",type:"submit",children:"Add"})]})]}),s.jsx("div",{className:"tree-scroll",children:W.length===0?s.jsx(sn,{bare:!0,title:"Empty directory",text:"No files visible in this root."}):s.jsx(Hx,{"aria-label":"Workspace files",items:W,expanded:_,onExpandedChange:V=>{h(V),V.forEach(ee=>{f[ee]||S(ee)})},selected:(A==null?void 0:A.path)??null,onSelect:(V,ee)=>{ee.children!==void 0?(w(V),f[V]||S(V)):y(V)},emptyText:"Loading…"})})]}),s.jsx(Cx,{rpc:p,rootId:c.id,file:A,errorMsg:l,onSaved:V=>b(V)}),s.jsx(jx,{rpc:p,rootId:c.id,subPath:v})]})},Vm=p=>typeof p=="number"&&Number.isFinite(p),Wm=()=>{var p;return typeof window<"u"&&!!((p=window.matchMedia)!=null&&p.call(window,"(prefers-reduced-motion: reduce)").matches)},Fx=p=>1-(1-p)**4,q0=p=>Math.abs(p)>=1e6?new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}).format(p):new Intl.NumberFormat("en-US",{maximumFractionDigits:Math.abs(p)<10?2:0}).format(p),Pm=p=>`${new Intl.NumberFormat("en-US",{maximumFractionDigits:p>=100?0:p<1?2:1}).format(p)}%`,Du=(p,x,D=q0)=>{try{const k=p(x);return k==null||k===""?D(x):String(k)}catch{return D(x)}};function Vx(p,x=720){const[D,k]=R.useState(()=>p===null||Wm()?p:0),B=R.useRef(D??0),I=R.useRef(D);return I.current=D,R.useEffect(()=>{if(p===null||Wm())return k(p);if(B.current=I.current??0,B.current===p)return;const z=performance.now();let c=0;const f=m=>{const _=Math.min(1,(m-z)/x);k(B.current+(p-B.current)*Fx(_)),_<1&&(c=requestAnimationFrame(f))};return c=requestAnimationFrame(f),()=>cancelAnimationFrame(c)},[p,x]),D}const Wx=({up:p})=>s.jsx("svg",{width:"8",height:"8",viewBox:"0 0 8 8","aria-hidden":"true",style:p?void 0:{transform:"scaleY(-1)"},children:s.jsx("path",{d:"M4 1.2 7.2 6.4H.8L4 1.2Z",fill:"currentColor"})});function Ru({label:p,value:x,format:D=q0,change:k,changeFormat:B=Pm,changeLabel:I,lowerIsBetter:z=!1,icon:c,chart:f,layout:m="stacked",footer:_,loading:h=!1,href:v,onClick:w,hitProps:A,action:b,selected:l,className:d,style:o}){const u=Vm(x)?x:null,g=Vx(h?null:u),j=u!==null?Du(D,g??u):typeof x!="string"||x===""?"—":x,E=u!==null?Du(D,u):j,S=Vm(k),y=S?k>0?"up":k<0?"down":"flat":null,M=y==="flat"||y===null?null:y==="up"!==z,q=S?Du(B,Math.abs(k),Pm):"",W=S?y==="flat"?`unchanged ${I??""}`:`${y==="up"?"up":"down"} ${q} ${I??""}`:"",G=v?"a":w?"button":null;return s.jsxs(s.Fragment,{children:[s.jsx("style",{href:"ui-stat-card-clean",precedence:"default",children:Px}),s.jsxs("section",{className:["ui-statc",d].filter(Boolean).join(" "),"data-layout":m,"data-link":G?"":void 0,"data-loading":h||void 0,"data-dim":l===!1||void 0,style:o,"aria-busy":h||void 0,children:[G&&s.jsx(G,{className:"ui-statc__hit",...A,...v?{href:v}:{type:"button",onClick:w},"aria-label":`${p}: ${h?"loading":`${E}${W?`, ${W}`:""}`}`}),s.jsxs("div",{className:"ui-statc__body",children:[s.jsxs("div",{className:"ui-statc__text",children:[b&&s.jsx("div",{className:"ui-statc__action",children:b}),s.jsxs("p",{className:"ui-statc__label",title:p,dir:"auto",children:[c&&s.jsx("span",{className:"ui-statc__icon","aria-hidden":"true",children:c}),s.jsx("span",{children:p})]}),h?s.jsxs(s.Fragment,{children:[s.jsx("p",{className:"ui-statc__value",children:s.jsx("span",{className:"ui-statc__skel ui-statc__skel--value"})}),(k!==void 0||I)&&s.jsx("p",{className:"ui-statc__meta",children:s.jsx("span",{className:"ui-statc__skel ui-statc__skel--change"})})]}):s.jsxs(s.Fragment,{children:[s.jsxs("p",{className:"ui-statc__value",children:[s.jsx("span",{"aria-hidden":u!==null||void 0,children:j}),u!==null&&s.jsx("span",{className:"ui-statc__sr",children:E})]}),(S||I)&&s.jsxs("p",{className:"ui-statc__meta",children:[S&&s.jsxs("span",{className:"ui-statc__change","data-good":M===null?void 0:M?"":"no",children:[y!=="flat"&&s.jsx(Wx,{up:y==="up"}),s.jsx("span",{"aria-hidden":"true",children:q}),s.jsx("span",{className:"ui-statc__sr",children:W})]}),I&&s.jsx("span",{className:"ui-statc__vs",title:I,dir:"auto","aria-hidden":S||void 0,children:I})]})]})]}),(f||h)&&s.jsx("div",{className:"ui-statc__chart",children:h?s.jsx("span",{className:"ui-statc__skel ui-statc__skel--chart"}):f})]}),_&&s.jsx("div",{className:"ui-statc__footer",dir:"auto",children:_})]})]})}const Px=`
/* Colors and motion as variables – override them on .ui-statc */
.ui-statc {
  --ui-statc-card: var(--aui-surface, #ffffff);
  --ui-statc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-statc-strong: var(--aui-ink, #000000);
  --ui-statc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-statc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-statc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-statc-skel: rgba(0, 0, 0, 0.05);
  --ui-statc-sheen: rgba(255, 255, 255, 0.7);
  --ui-statc-good: var(--aui-success, #1e8a4f);
  --ui-statc-good-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 10%, transparent);
  --ui-statc-bad: var(--aui-danger, #c4320a);
  --ui-statc-bad-bg: color-mix(in srgb, var(--aui-red, #f04438) 10%, transparent);
  --ui-statc-flat-bg: rgba(0, 0, 0, 0.05);
  --ui-statc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-statc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-statc-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.08), 0 4px 12px -4px rgba(0, 0, 0, 0.08);
  --ui-statc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-statc-card);
  box-shadow: var(--ui-statc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-statc-ink);
  -webkit-font-smoothing: antialiased;
  font-variant-numeric: tabular-nums;
  transition: box-shadow 160ms ease;
}
.ui-statc *, .ui-statc *::before, .ui-statc *::after { box-sizing: border-box; }

/* A link or button card: the target lies under the content; the ring goes around the whole card */
.ui-statc__hit {
  position: absolute;
  inset: 0;
  z-index: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: none;
  cursor: pointer;
  outline: none;
}
.ui-statc[data-link]:hover { box-shadow: var(--ui-statc-shadow-hover); }
.ui-statc:has(.ui-statc__hit:focus-visible) {
  outline: 2px solid var(--ui-statc-focus);
  outline-offset: 2px;
}
.ui-statc[data-link] .ui-statc__body,
.ui-statc[data-link] .ui-statc__footer { position: relative; z-index: 1; pointer-events: none; }
.ui-statc[data-link] .ui-statc__chart,
.ui-statc[data-link] .ui-statc__action { pointer-events: auto; }

/* One of a set is picked: the others fade, no ring */
.ui-statc__body > *, .ui-statc__footer { transition: opacity 260ms ease; }
.ui-statc[data-dim] .ui-statc__body > *, .ui-statc[data-dim] .ui-statc__footer { opacity: 0.45; }
.ui-statc[data-dim][data-link]:hover .ui-statc__body > *, .ui-statc[data-dim][data-link]:hover .ui-statc__footer { opacity: 0.75; }

.ui-statc__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 12px;
  padding: 14px 16px 16px;
}
.ui-statc[data-layout="inline"] .ui-statc__body {
  grid-template-columns: minmax(0, 1fr) minmax(0, 44%);
  column-gap: 16px;
  align-items: end;
}
.ui-statc__text { position: relative; min-width: 0; }
/* The corner control floats top right; the label leaves room for it */
.ui-statc__action { float: right; margin: -4px -6px 0 8px; }

.ui-statc__label {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-statc-text);
}
.ui-statc__label > span:last-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-statc__icon { display: inline-flex; flex: none; width: 16px; height: 16px; color: var(--ui-statc-muted); }
.ui-statc__icon svg { width: 16px; height: 16px; }

.ui-statc__value {
  margin: 2px 0 0;
  font-size: 24px;
  font-weight: 500;
  line-height: 32px;
  letter-spacing: -0.24px;
  color: var(--ui-statc-strong);
  overflow-wrap: anywhere;
}

.ui-statc__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-statc-muted);
}
/* The change: a small tinted badge – green when it went the right way, red when not, gray when flat */
.ui-statc__change {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-statc-flat-bg);
  font-weight: 500;
  color: var(--ui-statc-text);
  white-space: nowrap;
}
.ui-statc__change[data-good=""] { background: var(--ui-statc-good-bg); color: var(--ui-statc-good); }
.ui-statc__change[data-good="no"] { background: var(--ui-statc-bad-bg); color: var(--ui-statc-bad); }
.ui-statc__change svg { width: 7px; height: 7px; }
.ui-statc__vs { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.ui-statc__chart { min-width: 0; }

.ui-statc__footer {
  overflow-wrap: anywhere;
  margin-top: auto;
  padding: 10px 16px;
  border-top: 0.5px solid var(--ui-statc-line);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-statc-muted);
}

/* Loading: placeholders at the size of what they stand for, a slow sheen running over them */
.ui-statc__skel {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 4px;
  background: var(--ui-statc-skel);
}
.ui-statc__skel::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--ui-statc-sheen), transparent);
  transform: translateX(-100%);
  animation: ui-statc-sheen 1600ms ease-in-out infinite;
}
.ui-statc__skel--value,
.ui-statc__skel--change { display: inline-block; vertical-align: middle; }
.ui-statc__skel--value { width: 96px; height: 24px; }
.ui-statc__skel--change { width: 120px; height: 20px; }
/* The chart placeholder is a sparkline's height – set --ui-statc-skel-h for a taller chart */
.ui-statc__skel--chart { width: 100%; height: var(--ui-statc-skel-h, 40px); }

.ui-statc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes ui-statc-sheen {
  to { transform: translateX(100%); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-statc { transition: none; }
  .ui-statc__skel::after { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-statc {
  --ui-statc-card: var(--aui-surface, #1c1c1e);
  --ui-statc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-statc-strong: var(--aui-ink, #ffffff);
  --ui-statc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-statc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-statc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-statc-skel: rgba(255, 255, 255, 0.06);
  --ui-statc-sheen: rgba(255, 255, 255, 0.06);
  --ui-statc-good: var(--aui-green, #5fc88a);
  --ui-statc-good-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 12%, transparent);
  --ui-statc-bad: var(--aui-danger, #ff8a7a);
  --ui-statc-bad-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 12%, transparent);
  --ui-statc-flat-bg: rgba(255, 255, 255, 0.07);
  --ui-statc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-statc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-statc-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 4px 12px -4px rgba(0, 0, 0, 0.6);
}
`;function Wu({label:p,description:x,placement:D="start",size:k="md",className:B,id:I,disabled:z,ref:c,"aria-describedby":f,...m}){const _=R.useId(),h=I??`${_}-input`,v=`${_}-desc`;return s.jsxs("div",{className:["ui-swc",B].filter(Boolean).join(" "),"data-placement":D==="end"?"end":"start","data-size":k==="sm"?"sm":"md","data-disabled":z||void 0,children:[s.jsx("style",{href:"ui-switch-clean",precedence:"default",children:Gx}),s.jsxs("label",{className:"ui-swc__row",htmlFor:h,children:[s.jsxs("span",{className:"ui-swc__control",children:[s.jsx("input",{...m,ref:c,id:h,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:z,"aria-describedby":[f,x?v:null].filter(Boolean).join(" ")||void 0}),s.jsx("span",{className:"ui-swc__track","aria-hidden":"true",children:s.jsx("span",{className:"ui-swc__thumb"})})]}),(p!=null||x!=null)&&s.jsxs("span",{className:"ui-swc__text",children:[p!=null&&s.jsx("span",{className:"ui-swc__label",children:p}),x!=null&&s.jsx("span",{className:"ui-swc__desc",id:v,children:x})]})]})]})}const Gx=`
/* Colors and motion as variables – override them on .ui-swc (see Theming in the docs) */
.ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-swc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-swc-off: rgba(0, 0, 0, 0.12);
  --ui-swc-off-hover: rgba(0, 0, 0, 0.18);
  --ui-swc-on: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-swc-on-hover: rgba(0, 0, 0, 0.78);
  --ui-swc-thumb: #ffffff;
  --ui-swc-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.04);
  --ui-swc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-swc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* The track: --w × --h, the thumb --h minus 4px */
  --w: 32px;
  --h: 20px;

  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-swc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-swc[data-size="sm"] { --w: 26px; --h: 16px; }

.ui-swc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* At the end: the text first, the switch on the far right */
.ui-swc[data-placement="end"] .ui-swc__row { flex-direction: row-reverse; justify-content: space-between; gap: 16px; }
.ui-swc[data-disabled] .ui-swc__row { cursor: not-allowed; opacity: 0.5; }

/* The switch sits on the first line of the label, centered on it */
.ui-swc__control { position: relative; display: grid; flex: none; place-items: center; height: max(var(--h), 20px); }
.ui-swc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-swc__track {
  position: relative;
  display: block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  background: var(--ui-swc-off);
  pointer-events: none;
  transition: background-color 200ms ease;
}
.ui-swc__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--h) - 4px);
  height: calc(var(--h) - 4px);
  border-radius: 999px;
  background: var(--ui-swc-thumb);
  box-shadow: var(--ui-swc-thumb-shadow);
  transition: transform 260ms var(--ui-swc-ease), width 160ms var(--ui-swc-ease);
}
.ui-swc__row:hover .ui-swc__input:not(:disabled):not(:checked) + .ui-swc__track { background: var(--ui-swc-off-hover); }
.ui-swc__input:checked + .ui-swc__track { background: var(--ui-swc-on); }
.ui-swc__row:hover .ui-swc__input:not(:disabled):checked + .ui-swc__track { background: var(--ui-swc-on-hover); }
.ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h))); }
/* Pressed: the thumb stretches toward where it's going */
.ui-swc__input:active:not(:disabled) + .ui-swc__track .ui-swc__thumb { width: calc(var(--h) + 1px); }
.ui-swc__input:active:not(:disabled):checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h) - 5px)); }
.ui-swc__input:focus-visible + .ui-swc__track { outline: 2px solid var(--ui-swc-focus); outline-offset: 2px; }

.ui-swc__text { display: grid; flex: 1; min-width: 0; }
.ui-swc__label { color: var(--ui-swc-ink); overflow-wrap: anywhere; }
.ui-swc__desc { font-size: 12px; line-height: 16px; color: var(--ui-swc-subtle); overflow-wrap: anywhere; }

/* Touch screens: a bigger switch and 15px text */
@media (pointer: coarse) {
  .ui-swc { --w: 40px; --h: 24px; font-size: 15px; line-height: 22px; }
  .ui-swc[data-size="sm"] { --w: 34px; --h: 20px; }
  .ui-swc__control { height: max(var(--h), 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-swc__track, .ui-swc__thumb { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-swc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-swc-off: rgba(255, 255, 255, 0.16);
  --ui-swc-off-hover: rgba(255, 255, 255, 0.22);
  --ui-swc-on: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-swc-on-hover: rgba(255, 255, 255, 0.8);
  --ui-swc-thumb: #ffffff;
  --ui-swc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { background: #161618; box-shadow: none; }
`,Gm=["var(--aui-blue, #0190fe)","var(--aui-purple, #a651f0)","var(--aui-teal, #13b3a0)","var(--aui-amber, #e8b000)","var(--aui-pink, #ee3e9e)","var(--aui-green, #5fc88a)"],$o=p=>typeof p=="number"&&Number.isFinite(p),Kx=()=>{var p;return typeof window<"u"&&!!((p=window.matchMedia)!=null&&p.call(window,"(prefers-reduced-motion: reduce)").matches)},Yx=p=>1-(1-p)**4,Pu=p=>{const x=Math.abs(p);return x>=1e12?`${+(p/1e12).toFixed(x>=1e13?0:1)}T`:x>=1e9?`${+(p/1e9).toFixed(x>=1e10?0:1)}B`:x>=1e6?`${+(p/1e6).toFixed(x>=1e7?0:1)}M`:x>=1e3?`${+(p/1e3).toFixed(x>=1e4?0:1)}k`:x>0&&x<1?`${+p.toPrecision(2)}`:`${Math.round(p)}`},Km=(p,x)=>{try{const D=p(x);return D==null||D===""?Pu(x):String(D)}catch{return Pu(x)}};function Oo(p){if(!$o(p)||p<=0)return 1;const x=p/2,D=10**Math.floor(Math.log10(x));return([1,1.5,2,2.5,3,4,5,6,8,10].find(B=>B*D>=x)??10)*D*2}function Xx(p,x){const D=x-p||Math.abs(x)||1;let k=p-D*.2;const B=x+D*.2;p>=0&&k<0&&(k=0);const I=(B-k)/2,z=10**Math.floor(Math.log10(I));for(const c of[1,1.5,2,2.5,3,4,5,6,8,10,15,20]){const f=c*z,m=Math.floor(k/f)*f;if(m+2*f>=B)return[m,m+2*f]}return[k,B]}function Zx(p,x,D=640){const k=R.useRef(null),B=R.useRef(null),I=R.useRef(null),[z,c]=R.useState({key:x,t:1});I.current!==x&&(B.current=I.current===null?null:k.current,I.current=x),R.useEffect(()=>{if(!B.current||Kx())return c({key:x,t:1});const h=performance.now();let v=0;const w=A=>{const b=Math.min(1,(A-h)/D);c({key:x,t:Yx(b)}),b<1&&(v=requestAnimationFrame(w))};return v=requestAnimationFrame(w),()=>cancelAnimationFrame(v)},[x,D]);const f=z.key===x?z.t:B.current?0:1,m=B.current,_=f>=1||!m?p:{zero:m.zero+(p.zero-m.zero)*f,ys:p.ys.map((h,v)=>h.map((w,A)=>{if(w===null)return null;const b=m.ys[v],l=b&&b.length>1&&h.length>1?Math.round(A/(h.length-1)*(b.length-1)):0,d=(b==null?void 0:b[l])??m.zero;return d+(w-d)*f}))};return k.current=_,_}function Ym({labels:p=[],tooltipLabels:x,series:D=[],variant:k="line",format:B=Pu,axisFormat:I,height:z,axis:c,tooltip:f=!0,zero:m=!0,index:_,onIndexChange:h,defaultIndex:v,label:w="Chart",emptyText:A="No data yet",fill:b,className:l}){const d=R.useId().replace(/:/g,""),o=k==="sparkline",u=k==="bar",g=c===void 0?!o:c===!0,j=c===void 0?!o:c===!0||c==="x",E=o||!j&&!g,S=p.length,y=se=>Km(B,se),M=se=>Km(I??B,se),q=R.useMemo(()=>D.map(se=>Array.from({length:S},(we,je)=>{var Re;return $o((Re=se.values)==null?void 0:Re[je])?se.values[je]:null})),[D,S]),W=R.useMemo(()=>{let se=0;return D.map(we=>we.color||(we.previous?"var(--ui-trc-soft)":Gm[se++%Gm.length]))},[D]),G=q.flat().filter($o),$=G.length===0||!o&&G.every(se=>se===0),V=Math.max(0,...G),ee=Math.min(0,...G),te=V>0&&ee<0?Math.max(Oo(V),Oo(-ee)):0,re=G.length?Math.min(...G):0,Y=G.length?Math.max(...G):1,T=!m&&!u&&!o&&G.length>0?Xx(re,Y):null,O=T?T[1]:te||(V>0||ee===0?Oo(V):0),F=T?T[0]:te?-te:ee<0?-Oo(-ee):0,Z=se=>o?Y===re?50:10+(Y-se)/(Y-re)*80:(O-se)/(O-F)*100,ae=se=>u?(se+.5)/Math.max(1,S)*100:S>1?se/(S-1)*100:50,L={ys:q.map(se=>se.map(we=>we===null?null:Z(we))),zero:o?100:Math.min(100,Math.max(0,Z(0)))},J=JSON.stringify([k,S,q,O,F]),K=Zx(L,J),U=se=>se==null||!$o(se)||S===0?null:Math.min(S-1,Math.max(0,Math.round(se))),[N,oe]=R.useState(null),X=_!==void 0,ie=se=>{X||oe(se),se!==(X?U(_):N)&&(h==null||h(se))},ce=$?null:X?U(_):N??U(v),[P,fe]=R.useState(ce??0);ce!==null&&ce!==P&&fe(ce);const ue=Math.min(P,Math.max(0,S-1)),xe=se=>{const we=se.currentTarget.getBoundingClientRect(),je=Math.min(1,Math.max(0,(se.clientX-we.left)/(we.width||1)));return U(u?Math.min(S-1,Math.floor(je*S)):je*(S-1))},_e=se=>{if(S===0||$)return;const we=ce??(se.key==="ArrowLeft"?S:-1);if(se.key==="ArrowRight")ie(Math.min(S-1,we+1));else if(se.key==="ArrowLeft")ie(Math.max(0,we-1));else if(se.key==="Home")ie(0);else if(se.key==="End")ie(S-1);else if(se.key==="Escape")ie(null);else return;se.preventDefault()},Ee=K.ys.map(se=>{const we=[];se.forEach((Be,Me)=>{Be!==null&&((Me===0||se[Me-1]===null||!we.length)&&we.push([]),we[we.length-1].push([ae(Me),Be]))});const je=we.map(Be=>Be.map(([Me,mt],Ct)=>`${Ct?"L":"M"}${Me.toFixed(2)},${mt.toFixed(2)}`).join("")).join(""),Re=we.filter(Be=>Be.length>1).map(Be=>`${Be.map(([Me,mt],Ct)=>`${Ct?"L":"M"}${Me.toFixed(2)},${mt.toFixed(2)}`).join("")}L${Be[Be.length-1][0].toFixed(2)},${K.zero.toFixed(2)}L${Be[0][0].toFixed(2)},${K.zero.toFixed(2)}Z`).join(""),Ke=we.filter(Be=>Be.length===1).map(Be=>Be[0]);return{line:je,area:Re,lone:Ke}}),Ve=100/Math.max(1,S),it=`min(${Ve*(S>24?.72:S>12?.62:.5)/Math.max(1,D.length)}%, 28px)`,We=D.map((se,we)=>({label:se.label,previous:!!se.previous,color:W[we],key:we,value:q[we][ue]??null})).sort((se,we)=>Number(se.previous)-Number(we.previous)||(we.value??-1/0)-(se.value??-1/0)),Oe=We.find(se=>!se.previous&&se.value!==null)??We.find(se=>se.value!==null),Ce=ae(ue)>50,Ue=R.useRef(null),dt=R.useRef(null),rt=R.useRef(null),[ye,ke]=R.useState(0);R.useLayoutEffect(()=>{const se=Ue.current,we=dt.current,je=rt.current;if(!se||!we||!je)return;const Re=se.getBoundingClientRect(),Ke=we.getBoundingClientRect(),Be=je.offsetWidth,Me=Ke.left+ae(ue)/100*Ke.width,mt=E?8:14,Ct=Ce?Me-mt-Be:Me+mt,Se=Re.left+(E?0:4),$e=Re.right-(E?0:4)-Be,ct=Math.round(Ct<Se?Se-Ct:Ct>$e?Math.max(Se,$e)-Ct:0);ct!==ye&&ke(ct)});const Ae=[0,Math.round(S/2-.5),S-1].filter((se,we,je)=>se>=0&&je.indexOf(se)===we),De=(x??p)[ue]??p[ue]??"",st=ce!==null||void 0;return s.jsxs(s.Fragment,{children:[s.jsx("style",{href:"ui-trend-chart-clean",precedence:"default",children:Qx}),s.jsxs("div",{className:["ui-trc",l].filter(Boolean).join(" "),"data-variant":k,"data-axis":g?"both":j?"x":void 0,style:z?{"--ui-trc-h":`${Math.max(16,z)}px`}:void 0,ref:Ue,children:[g&&s.jsx("div",{className:"ui-trc__yaxis","aria-hidden":"true",children:!$&&s.jsxs(s.Fragment,{children:[s.jsx("span",{children:M(O)}),s.jsx("span",{children:M((O+F)/2)}),s.jsx("span",{children:M(F)})]})}),s.jsxs("div",{className:"ui-trc__plot",tabIndex:$?void 0:0,role:"group","aria-label":$?`${w} – ${A}`:`${w} – use the arrow keys to read the values`,"data-empty":$||void 0,ref:dt,onPointerMove:se=>ie(xe(se)),onPointerDown:se=>ie(xe(se)),onPointerLeave:se=>se.pointerType==="mouse"&&ie(null),onBlur:()=>ie(null),onKeyDown:_e,children:[!o&&(j||g)&&s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"ui-trc__grid",style:{top:"0%"}}),s.jsx("span",{className:"ui-trc__grid",style:{top:"50%"}}),s.jsx("span",{className:"ui-trc__grid",style:{top:"100%"}})]}),!o&&F<0&&O>0&&s.jsx("span",{className:"ui-trc__grid","data-zero":"",style:{top:`${K.zero}%`}}),$&&s.jsx("p",{className:"ui-trc__empty",title:A,children:A}),u?s.jsx("div",{className:"ui-trc__bars","aria-hidden":"true",children:K.ys.map((se,we)=>se.map((je,Re)=>je===null?null:s.jsx("span",{className:"ui-trc__bar","data-previous":D[we].previous||void 0,"data-neg":je>K.zero||void 0,"data-dim":ce!==null&&ce!==Re||void 0,style:{left:`calc(${(Re+.5)*Ve}% + ${we-D.length/2} * ${it} + 1px)`,width:`calc(${it} - 2px)`,top:`${Math.min(je,K.zero)}%`,height:`${Math.abs(K.zero-je)}%`,background:W[we],animationDelay:`${Math.min(Re,30)*18}ms`}},`${we}-${Re}`)))}):s.jsxs("svg",{className:"ui-trc__lines",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:[(k==="area"||o)&&s.jsx("defs",{children:D.map((se,we)=>s.jsxs("linearGradient",{id:`${d}-f${we}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0",stopColor:W[we],stopOpacity:(b==null?void 0:b.opacity)??(o?.16:.2)}),s.jsx("stop",{offset:Math.min(1,Math.max(.05,(b==null?void 0:b.fade)??1)),stopColor:W[we],stopOpacity:"0"})]},we))}),(k==="area"||o)&&D.map((se,we)=>se.previous?null:s.jsx("path",{className:"ui-trc__fill",d:Ee[we].area,fill:`url(#${d}-f${we})`},`a${we}`)),D.map((se,we)=>s.jsx("path",{className:"ui-trc__line","data-previous":se.previous||void 0,d:Ee[we].line,stroke:W[we],vectorEffect:"non-scaling-stroke"},we))]}),!u&&Ee.flatMap((se,we)=>se.lone.map(([je,Re])=>s.jsx("span",{className:"ui-trc__point",style:{left:`${je}%`,top:`${Re}%`,background:W[we]},"aria-hidden":"true"},`p${we}-${je}`))),!u&&s.jsxs("div",{className:"ui-trc__marker","data-open":st,"aria-hidden":"true",children:[!o&&s.jsx("span",{className:"ui-trc__guide",style:{left:`${ae(ue)}%`}}),D.map((se,we)=>K.ys[we][ue]==null?null:s.jsx("span",{className:"ui-trc__dot","data-previous":se.previous||void 0,style:{left:`${ae(ue)}%`,top:`${K.ys[we][ue]}%`,background:W[we]}},we))]}),f?E?s.jsxs("div",{className:"ui-trc__tag","data-open":st,"data-side":Ce?"left":"right",ref:rt,style:{left:`${ae(ue)}%`,top:`${Oe&&K.ys[Oe.key][ue]!=null?K.ys[Oe.key][ue]:50}%`,"--ui-trc-nudge":`${ye}px`},role:"status","aria-live":"polite",children:[Oe&&Oe.value!==null&&s.jsx("b",{children:y(Oe.value)}),s.jsx("span",{dir:"auto",children:De})]}):s.jsxs("div",{className:"ui-trc__tooltip","data-open":st,"data-side":Ce?"left":"right",ref:rt,style:{left:`${ae(ue)}%`,"--ui-trc-nudge":`${ye}px`},role:"status","aria-live":"polite",children:[s.jsx("p",{className:"ui-trc__date",dir:"auto",children:De}),s.jsx("ul",{children:We.map(se=>s.jsxs("li",{children:[s.jsx("span",{className:"ui-trc__swatch","data-previous":se.previous||void 0,style:{"--ui-trc-c":se.color}}),s.jsx("span",{className:"ui-trc__label",dir:"auto",children:se.label}),s.jsx("span",{className:"ui-trc__num",children:se.value===null?"—":y(se.value)})]},se.key))})]}):null]}),j&&s.jsx("div",{className:"ui-trc__xaxis","aria-hidden":"true",children:Ae.map(se=>s.jsx("span",{style:{left:`${ae(se)}%`},"data-edge":!u&&S>1?se===0?"start":se===S-1?"end":void 0:void 0,"data-mid":se!==0&&se!==S-1||void 0,children:p[se]},se))})]})]})}const Qx=`
/* Colors and motion as variables – override them on .ui-trc */
.ui-trc {
  --ui-trc-h: 152px;
  --ui-trc-card: var(--aui-surface, #ffffff);
  --ui-trc-pop: var(--aui-overlay, #ffffff);
  --ui-trc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-trc-strong: var(--aui-ink, #000000);
  --ui-trc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-trc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-trc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-trc-grid: rgba(0, 0, 0, 0.06);
  --ui-trc-zero: rgba(0, 0, 0, 0.16);
  --ui-trc-guide: rgba(0, 0, 0, 0.12);
  --ui-trc-soft: rgba(0, 0, 0, 0.3);
  --ui-trc-chip: rgba(0, 0, 0, 0.88);
  --ui-trc-chip-ink: #fcfcfc;
  --ui-trc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-trc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-trc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: var(--ui-trc-h);
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-trc-ink);
  -webkit-font-smoothing: antialiased;
  font-variant-numeric: tabular-nums;
}
.ui-trc *, .ui-trc *::before, .ui-trc *::after { box-sizing: border-box; }
.ui-trc[data-variant="sparkline"] { --ui-trc-h: 40px; }

/* With axes: value labels on the left, plot on the right, dates below */
.ui-trc[data-axis] {
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-rows: var(--ui-trc-h) 16px;
  column-gap: 10px;
  row-gap: 8px;
}
/* Only the dates: the plot takes the full width */
.ui-trc[data-axis="x"] { grid-template-columns: minmax(0, 1fr); }
.ui-trc[data-axis="x"] .ui-trc__xaxis { grid-column: 1; }
.ui-trc__yaxis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  margin: -8px 0;
  font-size: 11px;
  line-height: 16px;
  text-align: right;
  color: var(--ui-trc-muted);
}
.ui-trc__yaxis span { white-space: nowrap; }

.ui-trc__plot {
  position: relative;
  min-width: 0;
  touch-action: pan-y;
  border-radius: 4px;
  outline: none;
  cursor: crosshair;
}
.ui-trc__plot:focus-visible {
  outline: 2px solid var(--ui-trc-focus);
  outline-offset: 2px;
}
.ui-trc__grid {
  position: absolute;
  left: 0;
  right: 0;
  height: 0;
  border-top: 0.5px solid var(--ui-trc-grid);
}
.ui-trc__grid[data-zero] { border-top-color: var(--ui-trc-zero); }

/* Lines and fills: thin, angular, drawn in from the left on first view */
.ui-trc__lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  animation: ui-trc-draw 1100ms var(--ui-trc-ease) both;
}
.ui-trc__line {
  fill: none;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-trc__line[data-previous] { stroke-width: 1.25; stroke-dasharray: 3 3; }
.ui-trc__fill { stroke: none; }

/* Bars: rounded at the free end, grow out of the zero line; on hover the other days fade */
.ui-trc__bars { position: absolute; inset: 0; }
.ui-trc__bar {
  position: absolute;
  min-height: 1px;
  border-radius: 3px 3px 1px 1px;
  transform-origin: bottom;
  animation: ui-trc-grow 700ms var(--ui-trc-ease) both;
  transition: opacity 160ms ease;
}
.ui-trc__bar[data-neg] { border-radius: 1px 1px 3px 3px; transform-origin: top; }
.ui-trc__bar[data-previous] { opacity: 0.32; }
.ui-trc__bar[data-dim] { opacity: 0.38; }
.ui-trc__bar[data-previous][data-dim] { opacity: 0.14; }

/* Hover marker: a hairline guide and one dot per line – short, crisp moves between points */
.ui-trc__marker {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 140ms ease;
}
.ui-trc__marker[data-open] { opacity: 1; }
.ui-trc__guide,
.ui-trc__dot {
  position: absolute;
  transition: left 90ms ease-out, top 90ms ease-out;
}
.ui-trc__guide {
  top: -4px;
  bottom: 0;
  width: 0;
  border-left: 1px solid var(--ui-trc-guide);
  margin-left: -0.5px;
}
.ui-trc__dot {
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--ui-trc-card);
}
.ui-trc__dot[data-previous] { width: 6px; height: 6px; margin: -3px 0 0 -3px; }
.ui-trc[data-variant="sparkline"] .ui-trc__dot { width: 6px; height: 6px; margin: -3px 0 0 -3px; box-shadow: 0 0 0 1.5px var(--ui-trc-card); }

/* A point without neighbours draws no line – it gets a dot */
.ui-trc__point {
  position: absolute;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--ui-trc-card);
  pointer-events: none;
  animation: ui-trc-pop 400ms var(--ui-trc-ease) both;
}

/* Nothing to draw: the grid stays, a quiet line sits on the middle one */
.ui-trc__plot[data-empty] { cursor: default; }
.ui-trc__plot[data-empty] > :not(.ui-trc__grid, .ui-trc__empty) { display: none; }
.ui-trc__empty {
  position: absolute;
  top: 50%;
  left: 50%;
  max-width: 100%;
  margin: 0;
  padding: 0 10px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  background: var(--ui-trc-card);
  transform: translate(-50%, -50%);
  font-size: 12px;
  line-height: 16px;
  text-align: center;
  color: var(--ui-trc-muted);
}

/* Tooltip: a small white popover beside the guide, flips to the left on the right half */
.ui-trc__tooltip {
  position: absolute;
  /* Its own width, not what's left right of the point – the nudge keeps it inside */
  width: max-content;
  top: -8px;
  z-index: 2;
  min-width: 152px;
  max-width: min(340px, calc(100cqw - 8px));
  padding: 6px 10px 8px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-trc-pop);
  box-shadow: var(--ui-trc-shadow-pop);
  pointer-events: none;
  opacity: 0;
  transform: translateX(calc(var(--ui-trc-shift) + var(--ui-trc-nudge, 0px))) scale(0.98);
  transition:
    left 90ms ease-out,
    opacity 140ms ease,
    transform 180ms var(--ui-trc-ease);
}
.ui-trc__tooltip[data-side="right"] { --ui-trc-shift: 14px; transform-origin: left top; }
.ui-trc__tooltip[data-side="left"] { --ui-trc-shift: calc(-100% - 14px); transform-origin: right top; }
.ui-trc__tooltip[data-open] {
  opacity: 1;
  transform: translateX(calc(var(--ui-trc-shift) + var(--ui-trc-nudge, 0px)));
}
.ui-trc__date {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  color: var(--ui-trc-strong);
}
.ui-trc__tooltip ul {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  margin: 4px 0 0;
  padding: 4px 0 0;
  border-top: 0.5px solid var(--ui-trc-line);
  list-style: none;
}
.ui-trc__tooltip li {
  /* Swatch, name, value – the name takes what's left and wraps, the value never shrinks */
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  column-gap: 8px;
  font-size: 12px;
  line-height: 20px;
  color: var(--ui-trc-text);
}
.ui-trc__swatch {
  flex: none;
  margin-top: 6px;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--ui-trc-c);
}
.ui-trc__swatch[data-previous] {
  height: 0;
  border-radius: 0;
  background: none;
  border-top: 1.5px dashed var(--ui-trc-c);
}
.ui-trc__label {
  /* Long names wrap to a second line, then end in an ellipsis – the value keeps its room */
  min-width: min(64px, 30%);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
  overflow-wrap: break-word;
}
.ui-trc__num {
  flex: none;
  padding-left: 16px;
  color: var(--ui-trc-ink);
}

/* Sparkline tag: a dark chip beside the point, flips to the left on the right half */
.ui-trc__tag {
  position: absolute;
  /* Its own width, not what's left right of the point – the nudge keeps it inside */
  width: max-content;
  z-index: 2;
  display: flex;
  align-items: baseline;
  gap: 6px;
  max-width: calc(100cqw);
  padding: 2px 7px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-trc-chip);
  color: var(--ui-trc-chip-ink);
  font-size: 11px;
  line-height: 16px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translate(calc(var(--ui-trc-shift) + var(--ui-trc-nudge, 0px)), -50%) scale(0.96);
  transition:
    left 90ms ease-out,
    top 90ms ease-out,
    opacity 140ms ease,
    transform 180ms var(--ui-trc-ease);
}
.ui-trc__tag[data-side="right"] { --ui-trc-shift: 8px; transform-origin: left center; }
.ui-trc__tag[data-side="left"] { --ui-trc-shift: calc(-100% - 8px); transform-origin: right center; }
.ui-trc__tag[data-open] { opacity: 1; transform: translate(calc(var(--ui-trc-shift) + var(--ui-trc-nudge, 0px)), -50%); }
.ui-trc__tag b { font-weight: 500; }
.ui-trc__tag span { min-width: 0; overflow: hidden; text-overflow: ellipsis; opacity: 0.66; }

.ui-trc__xaxis {
  position: relative;
  grid-column: 2;
  min-width: 0;
  font-size: 11px;
  line-height: 16px;
  color: var(--ui-trc-muted);
}
.ui-trc__xaxis span {
  position: absolute;
  top: 0;
  max-width: 34%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transform: translateX(-50%);
}
.ui-trc__xaxis span[data-edge="start"] { transform: none; }
.ui-trc__xaxis span[data-edge="end"] { transform: translateX(-100%); }

@keyframes ui-trc-draw {
  from { clip-path: inset(-10% 100% -10% 0); }
  to { clip-path: inset(-10% -2% -10% 0); }
}
@keyframes ui-trc-grow {
  from { transform: scaleY(0); }
}
@keyframes ui-trc-pop {
  from { opacity: 0; transform: scale(0.4); }
}

/* Narrow: a little less room between the axis and the plot */
@container (max-width: 320px) {
  .ui-trc[data-axis] { column-gap: 8px; }
  .ui-trc__xaxis span[data-mid] { display: none; }
  .ui-trc__xaxis span { max-width: 48%; }
  .ui-trc__tooltip { min-width: 136px; }
}
/* Too narrow for name and value side by side: the value moves under the name */
@container (max-width: 240px) {
  .ui-trc__tooltip li { grid-template-columns: auto minmax(0, 1fr); }
  .ui-trc__num { grid-column: 2; padding-left: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-trc__lines, .ui-trc__point, .ui-trc__bar { animation: none; }
  .ui-trc__marker, .ui-trc__guide, .ui-trc__dot, .ui-trc__tooltip, .ui-trc__tag, .ui-trc__bar { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-trc {
  --ui-trc-card: var(--aui-surface, #1c1c1e);
  --ui-trc-pop: var(--aui-overlay, #252527);
  --ui-trc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-trc-strong: var(--aui-ink, #ffffff);
  --ui-trc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-trc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-trc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-trc-grid: rgba(255, 255, 255, 0.08);
  --ui-trc-zero: rgba(255, 255, 255, 0.2);
  --ui-trc-guide: rgba(255, 255, 255, 0.2);
  --ui-trc-soft: rgba(255, 255, 255, 0.36);
  --ui-trc-chip: rgba(255, 255, 255, 0.92);
  --ui-trc-chip-ink: #111111;
  --ui-trc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-trc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
}
`,Jx=({rpc:p,hostInfo:x,telemetry:D,telemetryHistory:k,onHostUpdated:B})=>{var G,$;const[I,z]=R.useState(""),[c,f]=R.useState(""),[m,_]=R.useState(((G=x==null?void 0:x.scopes[0])==null?void 0:G.name)||"wsl"),[h,v]=R.useState("ro"),[w,A]=R.useState(!1),[b,l]=R.useState(""),[d,o]=R.useState(!1),u=async V=>{if(V.preventDefault(),!(!p||!I.trim())){o(!0),l("");try{const ee=await p.call("roots.upsert",{path:I.trim(),name:c.trim(),scope:m,mode:h,allow_sensitive:w});x&&B({...x,roots:ee.roots}),z(""),f("")}catch(ee){l(ee.message||"Failed to add workspace root")}finally{o(!1)}}},g=async V=>{if(!p||!x)return;const ee=V.mode==="rw"?"ro":"rw",te=await p.call("roots.upsert",{...V,mode:ee});B({...x,roots:te.roots})},j=async V=>{if(!p||!x)return;const ee=await p.call("roots.remove",{id:V});B({...x,roots:ee.roots})},E=async V=>{if(!p||!x)return;const ee=await p.call("host.set_policy",{allow_pty:V});B(ee)},S=($=D==null?void 0:D.gpus)==null?void 0:$[0],y=k.length>0?k.map(V=>V.label):["now"],M=k.length>0?k.map(V=>V.cpu):[(D==null?void 0:D.cpu_pct)??0],q=k.length>0?k.map(V=>V.vram):[0],W=D&&D.mem_total_mb>0?Math.round(D.mem_used_mb/D.mem_total_mb*100):0;return s.jsx("div",{className:"page-scroll",children:s.jsxs("div",{className:"page-container",children:[s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:14},children:[s.jsx(Ru,{label:"Host CPU Load",icon:s.jsx(C0,{size:15}),loading:!D,value:D?`${D.cpu_pct.toFixed(1)}%`:"0%",footer:s.jsx("span",{className:"mono",style:{fontSize:11.5,color:"var(--muted)"},children:x?`${x.os}/${x.arch}`:"Connecting…"}),chart:k.length>=2?s.jsx(Ym,{variant:"sparkline",labels:y,series:[{label:"CPU %",values:M}]}):void 0}),s.jsx(Ru,{label:"System Memory",icon:s.jsx(P1,{size:15}),loading:!D,value:D?`${W}%`:"0%",footer:s.jsx("span",{className:"mono tabular",style:{fontSize:11.5,color:"var(--muted)"},children:D?`${D.mem_used_mb} / ${D.mem_total_mb} MiB`:"Sampling…"})}),S&&s.jsx(Ru,{label:S.name.replace("NVIDIA GeForce ",""),icon:s.jsx(l1,{size:15}),value:`${S.vram_used_mb} MiB`,footer:s.jsxs("span",{className:"mono tabular",style:{fontSize:11.5,color:"var(--muted)"},children:["VRAM ",S.vram_used_mb,"/",S.vram_total_mb,"M · Util ",S.util_pct,"% · ",S.temp_c,"°C"]}),chart:k.length>=2?s.jsx(Ym,{variant:"sparkline",labels:y,series:[{label:"VRAM %",values:q}]}):void 0})]}),s.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:14},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600},children:[s.jsx(R0,{size:16,style:{color:"var(--accent)"}}),"Host Security Policy & Scopes"]}),x&&s.jsxs(Qe,{tone:"neutral",children:[x.scopes.length," scopes"]})]}),s.jsx(Wu,{placement:"end",label:"Remote Web PTY",description:"Allow interactive bash / PowerShell terminals inside the browser drawer",checked:!!(x!=null&&x.allow_pty),onChange:V=>E(V.target.checked)}),s.jsx("div",{className:"scope-chips",children:((x==null?void 0:x.scopes)||[]).map(V=>s.jsxs(Qe,{tone:V.available?"info":"neutral",dot:V.available,children:["[",V.name,"] ",V.display_name," · ",V.home_dir]},V.name))})]}),s.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:14},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600},children:[s.jsx(Yu,{size:16,style:{color:"var(--accent)"}}),"Authorized Workspace Roots"]}),s.jsxs("form",{onSubmit:u,style:{display:"grid",gridTemplateColumns:"minmax(180px, 2fr) minmax(120px, 1fr) 125px 100px auto",gap:8,alignItems:"end"},children:[s.jsx("input",{className:"input mono","aria-label":"Directory path",placeholder:"Directory path (/mnt/e/workspace or E:\\data)",value:I,onChange:V=>z(V.target.value)}),s.jsx("input",{className:"input","aria-label":"Label",placeholder:"Label (optional)",value:c,onChange:V=>f(V.target.value)}),s.jsx(Si,{"aria-label":"Scope",options:((x==null?void 0:x.scopes)||[{name:"wsl",display_name:"WSL"}]).map(V=>({value:V.name,label:`[${V.name}]`})),value:m,onChange:V=>_(V)}),s.jsx(Si,{"aria-label":"Access mode",options:[{value:"ro",label:"RO"},{value:"rw",label:"RW"}],value:h,onChange:V=>v(V)}),s.jsx(ot,{variant:"primary",type:"submit",loading:d,disabled:!I.trim(),icon:s.jsx(E0,{size:14}),children:"Add Root"})]}),s.jsx(Wu,{size:"sm",label:"Allow reading sensitive files (.env / keys) in this root",checked:w,onChange:V=>A(V.target.checked)}),b&&s.jsx("div",{children:s.jsx(Qe,{tone:"danger",children:b})}),s.jsxs("table",{className:"data-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Name"}),s.jsx("th",{children:"Scope"}),s.jsx("th",{children:"Primary Path"}),s.jsx("th",{children:"Counterpart Path"}),s.jsx("th",{children:"Mode"}),s.jsx("th",{children:"Actions"})]})}),s.jsx("tbody",{children:((x==null?void 0:x.roots)||[]).map(V=>s.jsxs("tr",{children:[s.jsx("td",{style:{fontWeight:550},children:V.name}),s.jsx("td",{children:s.jsxs(Qe,{tone:"neutral",children:["[",V.scope,"]"]})}),s.jsx("td",{className:"mono",children:V.path}),s.jsx("td",{className:"mono",style:{color:"var(--muted)"},children:V.alt_path||"—"}),s.jsx("td",{children:s.jsx(Bt,{content:"Click to toggle RW / RO",children:s.jsx("button",{type:"button",onClick:()=>g(V),style:{border:"none",background:"transparent",padding:0},children:s.jsx(Qe,{tone:V.mode==="rw"?"success":"warning",children:V.mode.toUpperCase()})})})}),s.jsx("td",{children:s.jsx(Bt,{content:"Remove root",children:s.jsx(ot,{variant:"destructive",size:"sm","aria-label":`Remove ${V.name}`,icon:s.jsx(z0,{size:13}),onClick:()=>j(V.id)})})})]},V.id))})]})]})]})})},Yr=[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],ey={low:1.6,medium:2.5,high:4},F0=[{key:"speed",label:"Speed"},{key:"quality",label:"Quality"},{key:"cost",label:"Cost"}],ty=p=>1-Math.pow(1-p,4),iy=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,zo=p=>Number.isFinite(p)?Math.max(0,Math.min(5,Math.round(p))):0,Xm=p=>String(p).padStart(2,"0"),Zm=p=>{const x=Math.max(0,p)/1e3;if(x<60)return`${x.toFixed(1)}s`;const D=Math.floor(x/60);return D<60?`${D}m ${Xm(Math.floor(x%60))}s`:`${Math.floor(D/60)}h ${Xm(D%60)}m`},Qm=(p,x)=>{if(x>0&&x<.01)return"<$0.01";const D=Number.isInteger(x)?0:2;return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:D,maximumFractionDigits:D}).format(p)},Jm=p=>p!==void 0&&Number.isFinite(p)?p:void 0,ay=p=>{var x;return(((x=p.match(/[\p{L}\p{N}]/u))==null?void 0:x[0])??"").toUpperCase()};function sy(p,x){const[D,k]=R.useState(p),B=R.useRef(p),I=JSON.stringify(p);return R.useEffect(()=>{const z=JSON.parse(I),c={...B.current};if(iy()||Object.keys(z).every(h=>c[h]===z[h])){B.current=z,k(z);return}const f=performance.now();let m=0;const _=h=>{const v=Math.min(1,(h-f)/x),w=ty(v),A={};for(const b in z)A[b]=(c[b]??z[b])+(z[b]-(c[b]??z[b]))*w;B.current=A,k(A),v<1&&(m=requestAnimationFrame(_))};return m=requestAnimationFrame(_),()=>cancelAnimationFrame(m)},[I,x]),D}function e0({id:p,children:x}){const D=R.useRef({id:p,node:x}),[k,B]=R.useState(p),[I,z]=R.useState(null);return k!==p&&(B(p),z(D.current)),D.current={id:p,node:x},R.useEffect(()=>{if(!I)return;const c=window.setTimeout(()=>z(null),260);return()=>window.clearTimeout(c)},[I]),s.jsxs("span",{className:"ui-mdpc__swap",children:[I&&s.jsx("span",{className:"ui-mdpc__swap-item","data-out":"","aria-hidden":"true",children:I.node},`out-${I.id}`),s.jsx("span",{className:"ui-mdpc__swap-item",dir:"auto",children:x},p)]})}const rn={stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round"},ry=()=>s.jsx("svg",{className:"ui-mdpc__chevron",width:"14",height:"14",viewBox:"0 0 12 12",fill:"none","aria-hidden":"true",children:s.jsx("path",{d:"m3 4.5 3 3 3-3",...rn})}),ny=()=>s.jsx("svg",{className:"ui-mdpc__check",width:"16",height:"16",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:s.jsx("path",{d:"m3.4 7.3 2.4 2.4 4.8-5.2",...rn,strokeWidth:1.3})}),t0=()=>s.jsx("svg",{width:"16",height:"16",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:s.jsx("path",{d:"M5.3 10.6h3.4M5.8 12.3h2.4M7 1.7a3.9 3.9 0 0 0-2.3 7c.4.3.6.7.6 1.1v.1h3.4v-.1c0-.4.2-.8.6-1.1A3.9 3.9 0 0 0 7 1.7Z",...rn})}),oy=()=>s.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:[s.jsx("circle",{cx:"7",cy:"7",r:"5.3",...rn}),s.jsx("path",{d:"M1.9 7h10.2M7 1.7c1.4 1.5 2 3.3 2 5.3s-.6 3.8-2 5.3c-1.4-1.5-2-3.3-2-5.3s.6-3.8 2-5.3Z",...rn})]});function V0({model:p}){return s.jsx("span",{className:"ui-mdpc__glyph","aria-hidden":"true",children:p.icon??ay(p.name)})}const ly=R.memo(function({model:x,index:D,optionId:k,selected:B,active:I,lit:z,onPoint:c,onPick:f}){const m=x.speed!==void 0||x.quality!==void 0||x.cost!==void 0;return s.jsxs("div",{id:k,role:"option","aria-selected":B,"aria-label":`${x.name}${x.description?`, ${x.description}`:""}${m?`. Speed ${zo(x.speed??0)}, quality ${zo(x.quality??0)}, cost ${zo(x.cost??0)} of 5`:""}`,className:"ui-mdpc__option","data-active":I?"":void 0,"data-lit":z?"":void 0,onPointerEnter:_=>{_.pointerType==="mouse"&&c(D)},onClick:()=>f(D),children:[s.jsx(V0,{model:x}),s.jsxs("span",{className:"ui-mdpc__text",children:[s.jsxs("span",{className:"ui-mdpc__title",children:[s.jsx("span",{className:"ui-mdpc__title-name",dir:"auto",title:x.name,children:x.name}),B&&s.jsx(ny,{})]}),x.description&&s.jsx("span",{className:"ui-mdpc__desc",dir:"auto",title:x.description,children:x.description})]}),m?s.jsx("span",{className:"ui-mdpc__bars","aria-hidden":"true",children:F0.map((_,h)=>{const v=zo(x[_.key]??0);return s.jsx("span",{className:"ui-mdpc__meter",style:{"--c":h},children:[0,1,2,3,4].map(w=>s.jsx("span",{className:"ui-mdpc__seg","data-on":w<v?"":void 0,style:{"--s":w}},w))},_.key)})}):s.jsx("span",{className:"ui-mdpc__varies","aria-hidden":"true",children:"Varies"})]})});function cy({models:p,value:x,defaultValue:D,onChange:k,thinking:B,defaultThinking:I=!1,onThinkingChange:z,webSearch:c,defaultWebSearch:f=!1,onWebSearchChange:m,effort:_,defaultEffort:h="medium",onEffortChange:v,open:w,defaultOpen:A=!1,onOpenChange:b,align:l="start",side:d="bottom",className:o}){var Ct;const u=R.useId(),g=R.useRef(null),j=R.useRef(null),E=R.useRef(null),[S,y]=R.useState(D??((Ct=p[0])==null?void 0:Ct.id)),[M,q]=R.useState(I),[W,G]=R.useState(f),[$,V]=R.useState(h),[ee,te]=R.useState(A),re=x??S,Y=B??M,T=c??W,O=_??$,F=w??ee,Z=Math.max(0,p.findIndex(Se=>Se.id===re)),ae=p[Z],[L,J]=R.useState(Z),[K,U]=R.useState(!1),[N,oe]=R.useState(null),X=p[K?L:Z]??ae,ie=(Se,$e)=>{var ct;Se!==F&&(Se?(J(Z),U(!1)):oe(null),te(Se),b==null||b(Se)),$e==="list"&&requestAnimationFrame(()=>{var Dt;return(Dt=E.current)==null?void 0:Dt.focus({preventScroll:!0})}),$e==="trigger"&&((ct=j.current)==null||ct.focus({preventScroll:!0}))},ce=R.useRef(F);R.useEffect(()=>{F&&!ce.current&&(J(Z),U(!1)),ce.current=F},[F,Z]);const P=R.useRef(null),[fe,ue]=R.useState(0);R.useLayoutEffect(()=>{if(!F)return;const Se=()=>{var Rt,Ci;const $e=(Rt=j.current)==null?void 0:Rt.getBoundingClientRect(),ct=((Ci=P.current)==null?void 0:Ci.offsetWidth)??0;if(!$e||!ct)return;const Dt=document.documentElement.clientWidth,Wi=l==="end"?$e.right-ct:$e.left,si=12;ue(Wi<si?si-Wi:Wi+ct>Dt-si?Math.min(0,Dt-si-(Wi+ct)):0)};return Se(),window.addEventListener("resize",Se),()=>window.removeEventListener("resize",Se)},[F,l]),R.useEffect(()=>{if(!F)return;const Se=$e=>{var ct;(ct=g.current)!=null&&ct.contains($e.target)||ie(!1)};return document.addEventListener("pointerdown",Se),()=>document.removeEventListener("pointerdown",Se)});const xe=()=>{var Se;return((Se=g.current)==null?void 0:Se.contains(document.activeElement))??!1},_e=Se=>{const $e=p[Se];$e&&(y($e.id),$e.id!==re&&(k==null||k($e.id)),ie(!1,xe()?"trigger":void 0))},Ee=()=>{q(!Y),z==null||z(!Y)},Ve=()=>{G(!T),m==null||m(!T)},Je=Se=>{V(Se),Se!==O&&(v==null||v(Se))},He=R.useRef({point:Se=>{},pick:Se=>{}});He.current.point=Se=>{J(Se),U(!0)},He.current.pick=Se=>_e(Se);const it=R.useCallback(Se=>He.current.point(Se),[]),We=R.useCallback(Se=>He.current.pick(Se),[]);R.useEffect(()=>{const Se=E.current,$e=Se==null?void 0:Se.children[L];!F||!Se||!$e||($e.offsetTop<Se.scrollTop?Se.scrollTop=$e.offsetTop:$e.offsetTop+$e.offsetHeight>Se.scrollTop+Se.clientHeight&&(Se.scrollTop=$e.offsetTop+$e.offsetHeight-Se.clientHeight))},[L,F]);const Oe=Se=>{(Se.key==="ArrowDown"||Se.key==="ArrowUp")&&(Se.preventDefault(),ie(!0,"list"))},Ce=Se=>{const $e=p.length;if(!$e)return;const ct=Dt=>{Se.preventDefault(),J((Dt%$e+$e)%$e),U(!0)};Se.key==="ArrowDown"?ct(L+1):Se.key==="ArrowUp"?ct(L-1):Se.key==="Home"?ct(0):Se.key==="End"?ct($e-1):(Se.key==="Enter"||Se.key===" ")&&(Se.preventDefault(),_e(L))},Ue=R.useRef(null),[dt,rt]=R.useState(null);R.useLayoutEffect(()=>{var $e;const Se=($e=Ue.current)==null?void 0:$e.querySelector(`[data-effort="${O}"]`);Se&&rt({x:Se.offsetLeft,w:Se.offsetWidth})},[O,F,Y]);const ye=Se=>{var Wi,si;const $e=Yr.findIndex(Rt=>Rt.id===O),ct=Se.key==="ArrowRight"||Se.key==="ArrowDown"?1:Se.key==="ArrowLeft"||Se.key==="ArrowUp"?-1:0;if(!ct)return;Se.preventDefault();const Dt=Yr[($e+ct+Yr.length)%Yr.length];Je(Dt.id),(si=(Wi=g.current)==null?void 0:Wi.querySelector(`[data-effort="${Dt.id}"]`))==null||si.focus()},ke=Se=>{Se.key!=="Escape"||!F||(Se.stopPropagation(),ie(!1,"trigger"))},Ae=Y?ey[O]:1,De=Jm(X==null?void 0:X.latencyMs),st=Jm(X==null?void 0:X.pricePerM),se=(De??0)*Ae,we=st??0,je=sy({latency:se,price:we},560),Re=De!==void 0||st!==void 0;let Ke,Be,Me;if(N==="search")Ke=T?"Looks things up on the web when it helps":"Answers from what it already knows",Be=`search-${T}`,Me=Ke;else if(!Re)Ke=(X==null?void 0:X.description)??(X==null?void 0:X.name)??"",Be=`plain-${X==null?void 0:X.id}`,Me=`${(X==null?void 0:X.name)??""}: ${Ke}`;else{const Se=[],$e=[];De!==void 0&&(Se.push(s.jsxs("span",{children:["~",s.jsx("b",{children:Zm(je.latency??se)})," first token"]},"l")),$e.push(`about ${Zm(se)} to the first token`)),st!==void 0&&(Se.push(s.jsxs("span",{children:[s.jsx("b",{children:Qm(je.price??we,we)})," / M tokens"]},"p")),$e.push(`${Qm(we,we)} per million tokens`)),Ke=Se.flatMap((ct,Dt)=>Dt?[s.jsx("span",{className:"ui-mdpc__dot",children:" · "},`d${Dt}`),ct]:[ct]),Be="stats",Me=`${X.name}: ${$e.join(", ")}`}const mt=p[L]?`${u}-opt-${L}`:void 0;return s.jsxs("div",{ref:g,className:["ui-mdpc",o].filter(Boolean).join(" "),"data-open":F?"":void 0,"data-align":l,"data-side":d,onKeyDown:ke,onBlur:Se=>{var $e;F&&Se.relatedTarget&&!(($e=g.current)!=null&&$e.contains(Se.relatedTarget))&&ie(!1)},children:[s.jsx("style",{href:"ui-model-picker-clean",precedence:"default",children:uy}),s.jsxs("button",{ref:j,type:"button",className:"ui-mdpc__trigger","aria-haspopup":"dialog","aria-expanded":F,"aria-controls":`${u}-menu`,"aria-label":`Model: ${(ae==null?void 0:ae.name)??"none"}${Y?", extended thinking":""}`,onClick:()=>ie(!F,F?void 0:"list"),onKeyDown:Oe,children:[ae&&s.jsx(V0,{model:ae}),s.jsx("span",{className:"ui-mdpc__name",title:ae==null?void 0:ae.name,children:s.jsx(e0,{id:(ae==null?void 0:ae.id)??"none",children:(ae==null?void 0:ae.name)??"Choose a model"})}),s.jsx("span",{className:"ui-mdpc__flag","data-on":Y?"":void 0,"aria-hidden":"true",children:s.jsx("span",{children:s.jsx(t0,{})})}),s.jsx(ry,{})]}),s.jsxs("div",{id:`${u}-menu`,ref:P,className:"ui-mdpc__pop",style:fe?{translate:`${fe}px 0`}:void 0,role:"dialog","aria-label":"Model settings",inert:!F,children:[s.jsxs("div",{className:"ui-mdpc__card",children:[s.jsxs("div",{className:"ui-mdpc__head","aria-hidden":"true",children:[s.jsx("span",{children:"Model"}),s.jsx("span",{className:"ui-mdpc__cols",children:F0.map(Se=>s.jsx("span",{children:Se.label},Se.key))})]}),p.length===0&&s.jsx("div",{className:"ui-mdpc__empty",children:"No models available"}),s.jsx("div",{ref:E,className:"ui-mdpc__list",role:"listbox","aria-label":"Model",tabIndex:0,"aria-activedescendant":F?mt:void 0,"data-pointing":K?"":void 0,onKeyDown:Ce,onPointerLeave:()=>U(!1),children:p.map((Se,$e)=>s.jsx(ly,{model:Se,index:$e,optionId:`${u}-opt-${$e}`,selected:$e===Z,active:$e===L,lit:Se.id===(X==null?void 0:X.id),onPoint:it,onPick:We},Se.id))}),s.jsxs("div",{className:"ui-mdpc__settings",children:[s.jsxs("button",{type:"button",role:"switch","aria-checked":Y,className:"ui-mdpc__toggle",onClick:Ee,children:[s.jsx("span",{className:"ui-mdpc__toggle-icon",children:s.jsx(t0,{})}),s.jsx("span",{className:"ui-mdpc__toggle-label",children:"Extended thinking"}),s.jsx("span",{className:"ui-mdpc__switch","aria-hidden":"true"})]}),s.jsx("div",{className:"ui-mdpc__fold","data-open":Y?"":void 0,inert:!Y,children:s.jsx("div",{className:"ui-mdpc__clip",children:s.jsxs("div",{className:"ui-mdpc__effort",children:[s.jsx("span",{className:"ui-mdpc__effort-label",id:`${u}-effort`,children:"Effort"}),s.jsxs("div",{ref:Ue,className:"ui-mdpc__segmented",role:"radiogroup","aria-labelledby":`${u}-effort`,style:dt?{"--x":`${dt.x}px`,"--w":`${dt.w}px`}:void 0,onKeyDown:ye,children:[s.jsx("span",{className:"ui-mdpc__thumb","aria-hidden":"true"}),Yr.map(Se=>s.jsx("button",{type:"button",role:"radio","aria-checked":Se.id===O,tabIndex:Se.id===O?0:-1,"data-effort":Se.id,className:"ui-mdpc__seg-btn",onClick:()=>Je(Se.id),children:Se.label},Se.id))]})]})})}),s.jsxs("button",{type:"button",role:"switch","aria-checked":T,className:"ui-mdpc__toggle",onClick:Ve,onPointerEnter:Se=>Se.pointerType==="mouse"&&oe("search"),onPointerLeave:()=>oe(null),onFocus:()=>oe("search"),onBlur:()=>oe(null),children:[s.jsx("span",{className:"ui-mdpc__toggle-icon",children:s.jsx(oy,{})}),s.jsx("span",{className:"ui-mdpc__toggle-label",children:"Web search"}),s.jsx("span",{className:"ui-mdpc__switch","aria-hidden":"true"})]})]})]}),s.jsxs("div",{className:"ui-mdpc__foot",children:[s.jsx("span",{className:"ui-mdpc__caption","aria-hidden":"true",children:s.jsx(e0,{id:Be,children:Ke})}),s.jsxs("span",{className:"ui-mdpc__keys","aria-hidden":"true",children:[s.jsx("kbd",{children:"↑↓"}),s.jsx("kbd",{children:"↵"})]}),s.jsx("span",{className:"ui-mdpc__sr","aria-live":"polite",children:F?Me:""})]})]})]})}const uy=`
/* Colors and motion as variables – override them on .ui-mdpc */
.ui-mdpc {
  --ui-mdpc-card: #ffffff;
  --ui-mdpc-strong: var(--aui-ink, #000000);
  --ui-mdpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-mdpc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-mdpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-mdpc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-mdpc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-mdpc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-mdpc-line-strong: rgba(0, 0, 0, 0.1);
  --ui-mdpc-fill: rgba(0, 0, 0, 0.06);
  --ui-mdpc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-mdpc-bar: rgba(0, 0, 0, 0.2);
  --ui-mdpc-bar-off: rgba(0, 0, 0, 0.06);
  --ui-mdpc-switch: rgba(0, 0, 0, 0.1);
  --ui-mdpc-knob: #ffffff;
  --ui-mdpc-accent: rgba(0, 96, 226, 0.765);
  --ui-mdpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-mdpc-shadow-tile: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.1);
  --ui-mdpc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mdpc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  position: relative;
  display: inline-block;
  max-width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-mdpc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-mdpc *, .ui-mdpc *::before, .ui-mdpc *::after { box-sizing: border-box; }
:where(.ui-mdpc) button { appearance: none; margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-mdpc button:focus-visible { outline: 2px solid var(--ui-mdpc-focus); outline-offset: 2px; }
.ui-mdpc svg { display: block; flex: none; }
.ui-mdpc b { font-weight: 500; color: var(--ui-mdpc-ink); }
.ui-mdpc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- Trigger: a quiet button – glyph, name and a small chevron ----- */
.ui-mdpc__trigger { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; height: 28px; padding: 0 6px 0 6px; border-radius: calc(var(--aui-radius, 7px) - 1px); font-weight: 500; color: var(--ui-mdpc-text); white-space: nowrap; transition: background-color 160ms ease, color 160ms ease; }
.ui-mdpc__trigger:hover, .ui-mdpc[data-open] .ui-mdpc__trigger { background: var(--ui-mdpc-wash); color: var(--ui-mdpc-ink); }
.ui-mdpc__trigger .ui-mdpc__glyph { width: 18px; height: 18px; border-radius: 5px; font-size: 10px; }
.ui-mdpc__trigger .ui-mdpc__glyph > svg { width: 10px; height: 10px; }
.ui-mdpc__name { display: grid; min-width: 0; }
.ui-mdpc__chevron { margin-left: -2px; color: var(--ui-mdpc-icon); transition: transform 300ms var(--ui-mdpc-ease); }
.ui-mdpc[data-open] .ui-mdpc__chevron { transform: rotate(180deg); }
.ui-mdpc__flag { display: grid; grid-template-columns: 0fr; margin-left: -6px; opacity: 0; color: var(--ui-mdpc-accent); transition: grid-template-columns 360ms var(--ui-mdpc-ease), margin 360ms var(--ui-mdpc-ease), opacity 220ms ease; }
.ui-mdpc__flag > span { min-width: 0; overflow: hidden; }
.ui-mdpc__flag[data-on] { grid-template-columns: 1fr; margin-left: -2px; opacity: 1; transition: grid-template-columns 360ms var(--ui-mdpc-ease), margin 360ms var(--ui-mdpc-ease), opacity 280ms ease 80ms; }

/* Glyph: a small white tile with a hairline */
.ui-mdpc__glyph { display: grid; flex: none; place-items: center; width: 20px; height: 20px; overflow: hidden; border-radius: 5px; background: var(--ui-mdpc-card); box-shadow: var(--ui-mdpc-shadow-tile); font-size: 10px; font-weight: 500; line-height: 1; color: var(--ui-mdpc-strong); }
.ui-mdpc__glyph > svg, .ui-mdpc__glyph > img { width: 12px; height: 12px; }

/* ----- Menu: one white popover, unfolds softly from the trigger ----- */
.ui-mdpc__pop {
  position: absolute;
  z-index: 30;
  top: calc(100% + 6px);
  left: 0;
  width: min(320px, calc(100vw - 32px));
  container-type: inline-size;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-overlay, var(--ui-mdpc-card));
  box-shadow: var(--ui-mdpc-shadow-pop);
  transform-origin: top left;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-4px) scale(0.96);
  transition: opacity 160ms ease, transform 220ms var(--ui-mdpc-ease), visibility 0s linear 220ms;
}
.ui-mdpc[data-align="end"] .ui-mdpc__pop { left: auto; right: 0; transform-origin: top right; }
.ui-mdpc[data-side="top"] .ui-mdpc__pop { top: auto; bottom: calc(100% + 6px); transform-origin: bottom left; transform: translateY(4px) scale(0.96); }
.ui-mdpc[data-side="top"][data-align="end"] .ui-mdpc__pop { transform-origin: bottom right; }
.ui-mdpc[data-open] .ui-mdpc__pop { opacity: 1; visibility: visible; transform: none; transition: opacity 200ms ease, transform 320ms var(--ui-mdpc-ease), visibility 0s; }

.ui-mdpc__card { padding: 4px; }
.ui-mdpc__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 28px; padding: 4px 8px 0; font-size: 10px; font-weight: 500; line-height: 16px; letter-spacing: 0.5px; text-transform: uppercase; color: var(--ui-mdpc-muted); }
.ui-mdpc__cols { display: grid; grid-template-columns: repeat(3, 40px); gap: 8px; }
.ui-mdpc__cols > span { display: flex; justify-content: center; white-space: nowrap; }

/* ----- Rows ----- */
.ui-mdpc__list { display: grid; gap: 0; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); outline: none; position: relative; max-height: min(360px, 50vh); overflow-y: auto; overscroll-behavior: contain; }
/* No models: one quiet line instead of an empty menu */
.ui-mdpc__empty { padding: 14px 8px; font-size: 12px; line-height: 16px; color: var(--ui-mdpc-muted); text-align: center; }
.ui-mdpc__option { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 6px 8px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); cursor: pointer; transition: background-color 90ms ease-out, opacity 200ms ease; }
/* The fill appears crisply on the row under the pointer and fades out when the pointer leaves the list */
.ui-mdpc__list[data-pointing] .ui-mdpc__option[data-active] { background: var(--ui-mdpc-fill); }
.ui-mdpc__list:focus-visible { outline: none; }
.ui-mdpc__list:focus-visible .ui-mdpc__option[data-active] { background: var(--ui-mdpc-fill); outline: 2px solid var(--ui-mdpc-focus); outline-offset: -2px; }
.ui-mdpc__list[data-pointing] .ui-mdpc__option:not([data-active]) { opacity: 0.55; }
.ui-mdpc__text { display: grid; flex: 1; min-width: 0; }
.ui-mdpc__title { display: flex; align-items: center; gap: 4px; min-width: 0; font-weight: 500; color: var(--ui-mdpc-strong); }
.ui-mdpc__title-name { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-mdpc__check { color: var(--ui-mdpc-accent); animation: ui-mdpc-pop 320ms var(--ui-mdpc-ease) both; }
.ui-mdpc__desc { overflow: hidden; font-size: 12px; line-height: 16px; color: var(--ui-mdpc-text); white-space: nowrap; text-overflow: ellipsis; }

/* Strength bars: five small segments each. The lit row fills them one after another, in the accent */
.ui-mdpc__bars { display: grid; flex: none; grid-template-columns: repeat(3, 40px); gap: 8px; }
.ui-mdpc__meter { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px; height: 4px; }
.ui-mdpc__seg { border-radius: 1px; background: var(--ui-mdpc-bar-off); transition: background-color 180ms ease, transform 260ms var(--ui-mdpc-ease); }
.ui-mdpc__seg[data-on] { background: var(--ui-mdpc-bar); }
.ui-mdpc__option[data-lit] .ui-mdpc__seg[data-on] { background: var(--ui-mdpc-accent); transition-delay: calc(var(--c) * 70ms + var(--s) * 45ms); animation: ui-mdpc-fill 360ms var(--ui-mdpc-ease) both; animation-delay: calc(var(--c) * 70ms + var(--s) * 45ms); }
.ui-mdpc__varies { flex: none; width: 136px; font-size: 12px; line-height: 16px; color: var(--ui-mdpc-muted); text-align: center; }

/* ----- Switches and effort ----- */
.ui-mdpc__settings { margin: 4px -4px 0; padding: 4px 4px 0; border-top: 0.5px solid var(--ui-mdpc-line); }
.ui-mdpc__toggle { display: flex; align-items: center; gap: 10px; width: 100%; height: 32px; padding: 0 8px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mdpc-ink); transition: background-color 90ms ease-out; }
.ui-mdpc__toggle:hover { background: var(--ui-mdpc-fill); }
.ui-mdpc__toggle-icon { display: grid; flex: none; place-items: center; width: 20px; color: var(--ui-mdpc-icon); transition: color 200ms ease; }
.ui-mdpc__toggle[aria-checked="true"] .ui-mdpc__toggle-icon { color: var(--ui-mdpc-ink); }
.ui-mdpc__toggle-label { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
/* Switch: a soft square track – no full pill – that turns blue when on */
.ui-mdpc__switch { position: relative; flex: none; width: 26px; height: 16px; border-radius: 5px; background: var(--ui-mdpc-switch); transition: background-color 220ms ease; }
.ui-mdpc__switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; border-radius: 3.5px; background: var(--ui-mdpc-knob); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.16); transition: transform 280ms var(--ui-mdpc-ease); }
.ui-mdpc__toggle[aria-checked="true"] .ui-mdpc__switch { background: var(--ui-mdpc-accent); }
.ui-mdpc__toggle[aria-checked="true"] .ui-mdpc__switch::after { transform: translateX(10px); }

.ui-mdpc__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-mdpc-ease), opacity 220ms ease; }
.ui-mdpc__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-mdpc-ease), opacity 320ms ease 100ms; }
.ui-mdpc__clip { min-height: 0; overflow: hidden; }
/* Effort: the label lines up with the switch labels, the levels are tab buttons with a fill that slides */
.ui-mdpc__effort { display: flex; align-items: center; gap: 10px; padding: 2px 8px 6px 38px; }
.ui-mdpc__effort-label { flex: 1; min-width: 0; color: var(--ui-mdpc-text); }
/* Each level is as wide as its word; the fill is measured and glides from one to the next */
.ui-mdpc__segmented { position: relative; display: flex; flex: none; gap: 4px; }
.ui-mdpc__thumb { position: absolute; top: 0; bottom: 0; left: 0; width: var(--w, 0); border-radius: var(--aui-radius-sm, 5px); background: var(--ui-mdpc-fill); transform: translateX(var(--x, 0)); transition: transform 220ms var(--ui-mdpc-ease), width 220ms var(--ui-mdpc-ease); }
.ui-mdpc__seg-btn { position: relative; height: 22px; padding: 0 7px; border-radius: var(--aui-radius-sm, 5px); box-shadow: inset 0 0 0 0.5px var(--ui-mdpc-line); font-size: 12px; font-weight: 500; line-height: 16px; color: var(--ui-mdpc-text); text-align: center !important; transition: color 160ms ease, background-color 160ms ease; }
.ui-mdpc__seg-btn[aria-checked="true"] { color: var(--ui-mdpc-ink); }
.ui-mdpc__seg-btn[aria-checked="false"]:hover { background: var(--ui-mdpc-wash); color: var(--ui-mdpc-ink); }

/* ----- Last row: what the model you point at costs you ----- */
.ui-mdpc__foot { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 6px 8px 6px 12px; border-top: 0.5px solid var(--ui-mdpc-line); }
.ui-mdpc__caption { flex: 1; min-width: 0; overflow: hidden; font-size: 12px; line-height: 16px; color: var(--ui-mdpc-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-mdpc__dot { color: var(--ui-mdpc-faint); }
.ui-mdpc__swap { display: grid; min-width: 0; }
.ui-mdpc__swap-item { grid-area: 1 / 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; animation: ui-mdpc-swap-in 320ms ease both; }
.ui-mdpc__swap-item[data-out] { animation: ui-mdpc-swap-out 220ms ease both; }
/* The caption may take two lines – a price or a long description is never cut off on one */
.ui-mdpc__caption .ui-mdpc__swap-item { display: -webkit-box; white-space: normal; text-overflow: clip; overflow-wrap: anywhere; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.ui-mdpc__keys { display: flex; flex: none; gap: 2px; }
.ui-mdpc__keys kbd { display: grid; place-items: center; min-width: 20px; height: 20px; padding: 0 5px; border-radius: var(--aui-radius-sm, 5px); box-shadow: inset 0 0 0 0.5px var(--ui-mdpc-line-strong); font-family: inherit; font-size: 11px; font-weight: 500; line-height: 16px; color: var(--ui-mdpc-muted); }

@keyframes ui-mdpc-swap-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-mdpc-swap-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-mdpc-pop { from { opacity: 0; transform: scale(0.6); } }
@keyframes ui-mdpc-fill { 0% { transform: scaleY(1); } 45% { transform: scaleY(1.6); } 100% { transform: scaleY(1); } }

/* Narrow menus: the glyphs in the rows and the key hints give way, effort moves left */
@container (max-width: 300px) {
  .ui-mdpc__option .ui-mdpc__glyph { display: none; }
  .ui-mdpc__keys { display: none; }
  .ui-mdpc__effort { padding-left: 8px; }
}

@media (pointer: coarse) {
  .ui-mdpc__trigger { height: 34px; }
  .ui-mdpc__option { min-height: 52px; }
  .ui-mdpc__toggle { height: 40px; }
  .ui-mdpc__seg-btn { height: 30px; padding: 0 10px; }
  .ui-mdpc__keys { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-mdpc *, .ui-mdpc *::before, .ui-mdpc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mdpc {
  --ui-mdpc-card: #1c1c1e;
  --ui-mdpc-strong: var(--aui-ink, #ffffff);
  --ui-mdpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-mdpc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-mdpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-mdpc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-mdpc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-mdpc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-mdpc-line-strong: rgba(255, 255, 255, 0.12);
  --ui-mdpc-fill: rgba(255, 255, 255, 0.08);
  --ui-mdpc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-mdpc-bar: rgba(255, 255, 255, 0.24);
  --ui-mdpc-bar-off: rgba(255, 255, 255, 0.08);
  --ui-mdpc-switch: rgba(255, 255, 255, 0.14);
  --ui-mdpc-knob: #ffffff;
  --ui-mdpc-accent: var(--aui-blue, #4fb0fe);
  --ui-mdpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-mdpc-shadow-tile: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-mdpc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
:where(.dark, [data-theme="dark"]) .ui-mdpc__glyph { background: #2a2a2d; }
`,ls={antigravity:"Antigravity","claude-code":"Claude Code",codex:"OpenAI Codex",dsh:"DeepSeek Harness",opencode:"OpenCode",codebuddy:"WorkBuddy",trae:"Trae",qoder:"Qoder"},i0={harness:"default",models:[{id:"",label:"Default"}],default_model:"",permissions:[{id:"plan",label:"Plan Mode",description:"Read-only inspection and planning.",icon:"eye"},{id:"hitl",label:"Default",description:"Ask before sensitive tool calls.",badge:"Default",icon:"lock"},{id:"auto",label:"Auto",description:"Execute tools automatically.",icon:"shield-alert"}],default_permission:"hitl",actions:[]},dy=({rpc:p,catalogs:x,probes:D,harness:k,scope:B,rootId:I,scopes:z,roots:c,selectedSession:f,isRunning:m,submitting:_,prefillPrompt:h,onChangeHarness:v,onChangeScope:w,onChangeRoot:A,onSubmitRun:b,onCancelRun:l})=>{var ce;const d=R.useMemo(()=>x.find(P=>P.harness===k)||i0,[x,k]),o=R.useMemo(()=>fy(d.models),[d.models]),[u,g]=R.useState(""),[j,E]=R.useState([]),[S,y]=R.useState(d.default_model||((ce=o[0])==null?void 0:ce.id)||""),[M,q]=R.useState(!0),[W,G]=R.useState(s0(d.default_effort)),[$,V]=R.useState(d.default_permission||"hitl"),[ee,te]=R.useState(null),[re,Y]=R.useState(null),[T,O]=R.useState(""),[F,Z]=R.useState([]),ae=R.useRef(null),L=R.useRef(null),J=R.useRef(null);R.useEffect(()=>{var xe,_e;const P=((xe=o[0])==null?void 0:xe.id)??"",fe=d.default_model||P;y(o.some(Ee=>Ee.id===fe)?fe:P);const ue=s0(d.default_effort);G(ue),q(d.default_effort!=="low"),V(d.default_permission||((_e=d.permissions[0])==null?void 0:_e.id)||"hitl"),d.locked_scope&&d.locked_scope!==B&&w(d.locked_scope)},[k,d.harness,d.default_model,d.default_permission]),R.useEffect(()=>{h!=null&&h.text&&(g(h.text),requestAnimationFrame(()=>{var P;return(P=L.current)==null?void 0:P.focus()}))},[h==null?void 0:h.id]),R.useEffect(()=>{if(!ee)return;const P=ue=>{ae.current&&!ae.current.contains(ue.target)&&(te(null),Y(null))},fe=ue=>{var xe;ue.key==="Escape"&&(te(null),Y(null),(xe=L.current)==null||xe.focus())};return document.addEventListener("mousedown",P),document.addEventListener("keydown",fe),()=>{document.removeEventListener("mousedown",P),document.removeEventListener("keydown",fe)}},[ee]),R.useEffect(()=>{if(ee!=="context"||re!=="mentions"||!p||!I)return;const P=window.setTimeout(()=>{p.call("fs.search",{root_id:I,query:T.trim(),limit:12}).then(fe=>Z(fe.hits||[])).catch(()=>Z([]))},150);return()=>window.clearTimeout(P)},[ee,re,T,p,I]);const K=P=>{Array.from(P).forEach(fe=>{const ue=new FileReader;ue.onload=()=>{const xe=typeof ue.result=="string"?ue.result:"",_e=fe.type.startsWith("image/");E(Ee=>[...Ee,{id:`att_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,name:fe.name||(_e?"screenshot.png":"file"),mime_type:fe.type||"application/octet-stream",data_b64:xe,preview_url:_e?xe:void 0}])},ue.readAsDataURL(fe)})},U=P=>{var xe;const fe=(xe=P.clipboardData)==null?void 0:xe.items;if(!fe)return;const ue=[];for(let _e=0;_e<fe.length;_e++)if(fe[_e].kind==="file"){const Ee=fe[_e].getAsFile();Ee&&ue.push(Ee)}ue.length>0&&(P.preventDefault(),K(ue))},N=P=>{var fe;E(ue=>ue.some(xe=>xe.rel_path===P)?ue:[...ue,{id:`mnt_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,name:P,rel_path:P}]),te(null),Y(null),(fe=L.current)==null||fe.focus()},oe=async P=>{if(P.preventDefault(),_||!u.trim()&&j.length===0)return;const fe=M?W:"low";await b({prompt:u.trim(),model:S,effort:fe,permissionMode:$,attachments:j}),g(""),E([]),L.current&&(L.current.style.height="auto")},X=d.permissions.find(P=>P.id===$)||d.permissions[0]||i0.permissions[1],ie=c.find(P=>P.id===I);return s.jsxs("div",{className:"ag-composer-wrap",ref:ae,children:[s.jsx("input",{ref:J,type:"file",multiple:!0,style:{display:"none"},onChange:P=>{P.target.files&&P.target.files.length>0&&(K(P.target.files),P.target.value="")}}),s.jsxs("form",{className:"ag-composer",onSubmit:oe,children:[j.length>0&&s.jsx("div",{className:"ag-composer-attachments",children:j.map(P=>P.preview_url?s.jsxs("div",{className:"ag-thumb",title:P.name,children:[s.jsx("img",{src:P.preview_url,alt:P.name}),s.jsx("button",{type:"button",className:"ag-thumb-rm","aria-label":`Remove ${P.name}`,onClick:()=>E(fe=>fe.filter(ue=>ue.id!==P.id)),children:s.jsx(Io,{size:10})})]},P.id):s.jsxs("span",{className:"ag-att-chip mono",title:P.rel_path||P.name,children:[P.rel_path?s.jsx(Rm,{size:11}):s.jsx(er,{size:11}),s.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:P.name}),s.jsx("button",{type:"button","aria-label":`Remove ${P.name}`,onClick:()=>E(fe=>fe.filter(ue=>ue.id!==P.id)),style:{border:"none",background:"transparent",padding:0,color:"var(--muted)",display:"inline-grid"},children:s.jsx(Io,{size:11})})]},P.id))}),s.jsx("div",{className:"ag-composer-body",children:s.jsx("textarea",{ref:L,className:"ag-composer-input",rows:2,"aria-label":"Prompt input",placeholder:f?`Continue ${ls[f.harness]||f.harness} session ${f.id.slice(0,8)}… (@ to mention, / for actions)`:"Ask anything, @ to mention, / for actions",value:u,onPaste:U,onChange:P=>{g(P.target.value);const fe=P.target;fe.style.height="auto",fe.style.height=Math.min(fe.scrollHeight,200)+"px"},onKeyDown:P=>{P.nativeEvent.isComposing||P.key==="Enter"&&!P.shiftKey&&(P.preventDefault(),oe(P))}})}),s.jsxs("div",{className:"ag-composer-bar",children:[s.jsxs("div",{className:"ag-bar-left",children:[s.jsxs("div",{className:"ag-anchor",children:[s.jsx(Bt,{content:"Add context, folder, @mention or /action",side:"top",children:s.jsx("button",{type:"button",className:"ag-plus-btn","aria-label":"Add context","aria-expanded":ee==="context",onClick:()=>{Y(null),te(P=>P==="context"?null:"context")},children:s.jsx(ha,{size:14})})}),ee==="context"&&s.jsxs("div",{className:"ag-popover",style:{minWidth:215},children:[s.jsx("div",{className:"ag-menu-header",children:"Add Context"}),s.jsx("button",{type:"button",className:"ag-menu-row",onMouseEnter:()=>Y(null),onClick:()=>{var P;te(null),(P=J.current)==null||P.click()},children:s.jsxs("span",{className:"ag-menu-row-main",children:[s.jsx(J1,{size:13,style:{color:"var(--muted)"}}),"Files & Images"]})}),s.jsxs("div",{className:"ag-menu-item-wrap",onMouseEnter:()=>Y("folder"),children:[s.jsxs("button",{type:"button",className:`ag-menu-row ${re==="folder"?"active-hover":""}`,onClick:()=>Y(P=>P==="folder"?null:"folder"),children:[s.jsxs("span",{className:"ag-menu-row-main",children:[s.jsx(Wo,{size:13,style:{color:"var(--muted)"}}),"Folder & Scope"]}),s.jsx(tn,{size:13,style:{color:"var(--muted)"}})]}),re==="folder"&&s.jsxs("div",{className:"ag-flyout",style:{minWidth:245},children:[s.jsx("div",{className:"ag-menu-header",children:"Workspace Root"}),c.map(P=>s.jsxs("button",{type:"button",className:"ag-menu-row",onClick:()=>{A(P.id),te(null),Y(null)},children:[s.jsxs("span",{className:"ag-menu-row-main",children:[s.jsx(Qe,{tone:P.mode==="rw"?"success":"warning",children:P.mode.toUpperCase()}),s.jsx("span",{className:"mono",children:P.name})]}),P.id===I&&s.jsx(Qr,{size:13})]},P.id)),s.jsx("div",{className:"ag-menu-divider"}),s.jsx("div",{className:"ag-menu-header",children:"Execution Scope"}),z.map(P=>{const fe=!!(d.locked_scope&&d.locked_scope!==P.name);return s.jsxs("button",{type:"button",disabled:fe,className:"ag-menu-row",style:{opacity:fe?.45:1},onClick:()=>{w(P.name),te(null),Y(null)},children:[s.jsxs("span",{className:"mono",children:["[",P.name,"] ",P.display_name]}),P.name===B&&s.jsx(Qr,{size:13})]},P.name)})]})]}),s.jsxs("div",{className:"ag-menu-item-wrap",onMouseEnter:()=>Y("mentions"),children:[s.jsxs("button",{type:"button",className:`ag-menu-row ${re==="mentions"?"active-hover":""}`,onClick:()=>Y(P=>P==="mentions"?null:"mentions"),children:[s.jsxs("span",{className:"ag-menu-row-main",children:[s.jsx(Rm,{size:13,style:{color:"var(--muted)"}}),"Mentions"]}),s.jsx(tn,{size:13,style:{color:"var(--muted)"}})]}),re==="mentions"&&s.jsxs("div",{className:"ag-flyout",style:{minWidth:270,maxHeight:280,overflowY:"auto"},children:[s.jsx("div",{style:{padding:"2px 4px 6px"},children:s.jsx("input",{className:"input mono",autoFocus:!0,placeholder:"Search workspace file…",value:T,onChange:P=>O(P.target.value),style:{width:"100%",height:28,fontSize:12}})}),F.length===0?s.jsxs("div",{style:{padding:"6px 9px",fontSize:11.5,color:"var(--muted)"},children:["Type to filter files in ",(ie==null?void 0:ie.name)||"workspace"]}):F.map(P=>s.jsx("button",{type:"button",className:"ag-menu-row",onClick:()=>N(P.path),children:s.jsx("span",{className:"mono",style:{fontSize:11.5,overflow:"hidden",textOverflow:"ellipsis"},children:P.path})},P.path))]})]}),d.actions.length>0&&s.jsxs("div",{className:"ag-menu-item-wrap",onMouseEnter:()=>Y("actions"),children:[s.jsxs("button",{type:"button",className:`ag-menu-row ${re==="actions"?"active-hover":""}`,onClick:()=>Y(P=>P==="actions"?null:"actions"),children:[s.jsxs("span",{className:"ag-menu-row-main",children:[s.jsx(Sb,{size:13,style:{color:"var(--muted)"}}),"Actions"]}),s.jsx(tn,{size:13,style:{color:"var(--muted)"}})]}),re==="actions"&&s.jsxs("div",{className:"ag-flyout",style:{minWidth:260},children:[s.jsxs("div",{className:"ag-menu-header",children:[ls[k]||k," Actions"]}),d.actions.map(P=>s.jsx("button",{type:"button",className:"ag-perm-row",onClick:()=>{var fe;g(ue=>ue.startsWith(P.command)?ue:`${P.command} ${ue}`.trimStart()),te(null),Y(null),(fe=L.current)==null||fe.focus()},children:s.jsxs("div",{children:[s.jsxs("div",{className:"mono",style:{fontSize:12,fontWeight:600},children:[P.command," ",s.jsxs("span",{style:{fontWeight:500,fontFamily:"var(--font-sans)",color:"var(--text-2)"},children:["· ",P.label]})]}),s.jsx("div",{className:"ag-perm-desc",children:P.description})]})},P.command))]})]})]})]}),s.jsxs("div",{className:"ag-anchor",children:[s.jsxs("button",{type:"button",className:"ag-ghost-trigger","aria-expanded":ee==="agent",onClick:()=>te(P=>P==="agent"?null:"agent"),title:`Harness: ${ls[k]||k} · [${B}] · ${(ie==null?void 0:ie.name)||"root"}`,children:[s.jsx(Vo,{size:13,style:{color:"var(--accent)",flexShrink:0}}),s.jsx("span",{style:{fontWeight:550},children:ls[k]||k}),ie&&s.jsx("span",{className:"mono",style:{fontSize:11,color:"var(--muted)"},children:ie.name}),s.jsx(an,{size:12,style:{color:"var(--muted)"}})]}),ee==="agent"&&s.jsxs("div",{className:"ag-popover",style:{minWidth:250},children:[s.jsx("div",{className:"ag-menu-header",children:"Agent Harness"}),(D.length>0?D:Object.keys(ls).map(P=>({id:P,name:ls[P],installed:!0,running:!1,tier:1,scopes:[],capabilities:[]}))).map(P=>s.jsxs("button",{type:"button",className:"ag-menu-row",onClick:()=>{v(P.id),te(null)},children:[s.jsxs("span",{className:"ag-menu-row-main",children:[s.jsx("span",{children:ls[P.id]||P.name}),!P.installed&&s.jsx(Qe,{tone:"neutral",children:"Missing"})]}),P.id===k&&s.jsx(Qr,{size:13})]},P.id))]})]}),o.length>0&&s.jsx(cy,{side:"top",align:"start",models:o,value:S,onChange:P=>y(P),thinking:M,onThinkingChange:P=>q(P),effort:W,onEffortChange:P=>G(P)})]}),s.jsxs("div",{className:"ag-bar-right",children:[s.jsxs("div",{className:"ag-anchor",children:[s.jsxs("button",{type:"button",className:"ag-perm-btn","aria-expanded":ee==="perm",onClick:()=>te(P=>P==="perm"?null:"perm"),children:[s.jsx(a0,{name:X.icon,size:13}),s.jsx("span",{children:X.label}),s.jsx(an,{size:12,style:{color:"var(--muted)"}})]}),ee==="perm"&&s.jsxs("div",{className:"ag-popover right",style:{width:296},children:[s.jsx("div",{className:"ag-menu-header",children:"Local Permissions"}),d.permissions.map(P=>{const fe=P.id===$;return s.jsxs("button",{type:"button",className:"ag-perm-row",onClick:()=>{V(P.id),te(null)},children:[s.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:9,minWidth:0},children:[s.jsx("span",{style:{marginTop:2,color:fe?"var(--text)":"var(--muted)",flexShrink:0},children:s.jsx(a0,{name:P.icon,size:14})}),s.jsxs("div",{children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12.5,fontWeight:550},children:[s.jsx("span",{children:P.label}),P.badge&&s.jsx(Qe,{tone:"neutral",children:P.badge})]}),s.jsx("div",{className:"ag-perm-desc",children:P.description})]})]}),fe&&s.jsx(Qr,{size:14,style:{marginTop:2,flexShrink:0}})]},P.id)})]})]}),m?s.jsx(Bt,{content:"Stop agent",side:"top",children:s.jsx("button",{type:"button",className:"ag-send-btn stop","aria-label":"Stop running agent",onClick:l,children:s.jsx(N0,{size:13})})}):s.jsx(Bt,{content:"Run",shortcut:"Enter",side:"top",children:s.jsx("button",{type:"submit",className:"ag-send-btn","aria-label":"Send prompt",disabled:_||!u.trim()&&j.length===0,children:s.jsx(h1,{size:15})})})]})]})]})]})};function a0({name:p,size:x}){switch(p){case"eye":return s.jsx(k0,{size:x});case"lock":return s.jsx(Xu,{size:x});case"shield-alert":return s.jsx(D0,{size:x});default:return s.jsx(R0,{size:x})}}function s0(p){const x=(p||"").toLowerCase();return x==="low"||x==="medium"||x==="high"?x:"high"}function hy(p){const x=p.toLowerCase();return!x||x==="auto"?{desc:"Workspace profile default"}:x.includes("lite")?{desc:"Fastest light replies",speed:5,quality:3,cost:1}:x.includes("flash")||x.includes("haiku")||x.includes("mini")?{desc:"Quick daily tasks",speed:5,quality:4,cost:2}:x.includes("sonnet")||x.includes("hydrogen")?{desc:"Balanced reasoning & code",speed:4,quality:5,cost:3}:x.includes("opus")||x.includes("astra")||x.includes("reasoner")?{desc:"Deepest architecture & debug",speed:2,quality:5,cost:5}:{desc:"Host model",speed:4,quality:4,cost:3}}function fy(p){const x=new Set,D=[],k=B=>{const I=B.id;if(x.has(I))return;x.add(I);const z=hy(I);D.push({id:I,name:B.label||I||"Default",description:z.desc,speed:z.speed,quality:z.quality,cost:z.cost})};for(const B of p)B.submodels&&B.submodels.length>0?B.submodels.forEach(k):k(B);return D}const py={low:"Low",medium:"Medium",high:"High"};function my({title:p,description:x,risk:D,icon:k,details:B,preview:I,children:z,status:c,defaultStatus:f="pending",onApprove:m,onDeny:_,onEdit:h,expiresIn:v,onExpire:w,allowAlways:A=!0,alwaysLabel:b="Always allow this action",approveLabel:l="Approve",denyLabel:d="Deny",editLabel:o="Edit",shortcuts:u=!0,label:g,actions:j="card",className:E}){const S=R.useId(),[y,M]=R.useState(f),q=c??y,W=q!=="pending",[G,$]=R.useState(!1),[V,ee]=R.useState(!1),[te,re]=R.useState("user"),[Y,T]=R.useState(()=>W?Date.now():null),[O,F]=R.useState(""),[Z,ae]=R.useState(!1),[L,J]=R.useState(!1),[K,U]=R.useState("⌘"),[N,oe]=R.useState(q),[X,ie]=R.useState(!1),[ce,P]=R.useState(!1);N!==q&&(oe(q),q==="pending"?(ie(!1),P(!0),$(!1),ee(!1),re("user"),T(null),F("")):(ie(N==="pending"),P(!1),T(Date.now()),F(`${q==="approved"?"Approved":te==="timeout"?"Expired":"Denied"}: ${p}`)));const fe=R.useRef(null),ue=R.useRef(null),xe=R.useRef(null),_e=R.useRef(!1);R.useEffect(()=>{var mt;const Me=((mt=navigator.userAgentData)==null?void 0:mt.platform)??navigator.platform??"";/mac|iphone|ipad|ipod/i.test(Me||navigator.userAgent)||U("Ctrl")},[]);const Ee=async()=>{if(W||V)return;const Me=m==null?void 0:m({always:G});if(Me&&typeof Me.then=="function"){ee(!0);try{await Me}catch{ee(!1);return}ee(!1)}c===void 0&&M("approved")},Ve=(Me="user")=>{W||V&&Me==="user"||(re(Me),Me==="timeout"&&(w==null||w()),_==null||_({reason:Me}),c===void 0&&M("denied"))},Je=Me=>{W||V||Me.defaultPrevented||(Me.key==="Enter"&&(Me.metaKey||Me.ctrlKey)?(Me.preventDefault(),Ee()):Me.key==="Escape"&&(Me.preventDefault(),Ve("user")))},He=typeof v=="number"&&Number.isFinite(v)&&v>0?v*1e3:0,it=R.useRef(He),[We,Oe]=R.useState(Math.ceil(He/1e3)),Ce=R.useRef(()=>{});R.useLayoutEffect(()=>{Ce.current=()=>Ve("timeout")}),R.useEffect(()=>{q==="pending"&&(it.current=He,Oe(Math.ceil(He/1e3)))},[q,He]);const Ue=Z||L||V;R.useEffect(()=>{if(!He||W||Ue)return;let Me=performance.now(),mt=0;const Ct=Se=>{if(it.current-=Se-Me,Me=Se,Oe(Math.max(0,Math.ceil(it.current/1e3))),it.current<=0){Ce.current();return}mt=requestAnimationFrame(Ct)};return mt=requestAnimationFrame(Ct),()=>cancelAnimationFrame(mt)},[He,W,Ue]);const dt=R.useRef(0),rt=R.useRef(!1),ye=R.useRef(!1);R.useEffect(()=>{const Me=fe.current;if(!Me||typeof ResizeObserver>"u")return;const mt=new ResizeObserver(()=>{rt.current||(dt.current=Me.offsetHeight)});return mt.observe(Me),()=>mt.disconnect()},[]),R.useLayoutEffect(()=>{var ct,Dt;const Me=fe.current;if(!Me)return;if(!ye.current){ye.current=!0,dt.current=Me.offsetHeight;return}const mt=document.activeElement;W&&mt&&Me.contains(mt)&&((ct=ue.current)==null||ct.focus({preventScroll:!0})),!W&&_e.current&&((Dt=xe.current)==null||Dt.focus({preventScroll:!0})),_e.current=!1;const Ct=dt.current;Me.style.height="";const Se=Me.offsetHeight;if(!Ct||Ct===Se)return;rt.current=!0,Me.style.height=`${Ct}px`,Me.offsetHeight,Me.style.height=`${Se}px`;const $e=window.setTimeout(()=>{Me.style.height="",rt.current=!1,dt.current=Me.offsetHeight},560);return()=>{window.clearTimeout($e),Me.style.height="",rt.current=!1}},[W]);const[,ke]=R.useState(0);R.useEffect(()=>{if(!W)return;const Me=window.setInterval(()=>ke(mt=>mt+1),3e4);return()=>window.clearInterval(Me)},[W]);const Ae=`${S}-title`,De=`${S}-row`,st=`${S}-desc`,se=`${S}-timer`,we=I??z,je=q==="approved"?"Approved":te==="timeout"?"Expired":"Denied",Re=[x?st:null,He&&!W?se:null].filter(Boolean).join(" "),Ke=A&&s.jsxs("label",{className:"ui-apc__always",children:[s.jsxs("span",{className:"ui-apc__box",children:[s.jsx("input",{type:"checkbox",checked:G,disabled:V,onChange:Me=>$(Me.target.checked)}),s.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:s.jsx("path",{d:"M4 8.3 6.8 11 12 5.2"})})]}),s.jsx("span",{className:"ui-apc__always-label",children:b})]}),Be=s.jsxs("div",{className:"ui-apc__foot",children:[j==="card"&&Ke,He>0&&s.jsxs("span",{className:"ui-apc__expires","data-paused":Ue||void 0,"data-low":We<=10||void 0,"aria-hidden":"true",children:[s.jsxs("svg",{viewBox:"0 0 16 16",children:[s.jsx("circle",{cx:"8",cy:"8",r:"6"}),s.jsx("path",{d:"M8 5v3.2l2 1.3"})]}),"Expires in ",gy(We)]}),s.jsxs("div",{className:"ui-apc__actions",children:[h&&s.jsx("button",{type:"button",className:"ui-apc__btn ui-apc__btn--ghost","aria-disabled":V||void 0,onClick:()=>!V&&h(),children:o}),s.jsxs("button",{type:"button",className:"ui-apc__btn ui-apc__btn--quiet ui-apc__deny","aria-keyshortcuts":"Escape","aria-disabled":V||void 0,onClick:()=>Ve("user"),children:[d,u&&s.jsx("kbd",{className:"ui-apc__kbd","aria-hidden":"true",children:"Esc"})]}),s.jsxs("button",{ref:xe,type:"button",className:"ui-apc__btn ui-apc__btn--primary ui-apc__approve","aria-keyshortcuts":"Meta+Enter Control+Enter","aria-disabled":V||void 0,onClick:()=>void Ee(),children:[l,V?s.jsx("svg",{className:"ui-apc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:s.jsx("circle",{cx:"8",cy:"8",r:"6"})}):u&&s.jsx("kbd",{className:"ui-apc__kbd","aria-hidden":"true",children:K==="⌘"?"⌘↵":"Ctrl ↵"})]})]})]});return s.jsxs("div",{ref:fe,className:["ui-apc",E].filter(Boolean).join(" "),role:"group","aria-labelledby":W?De:Ae,"aria-describedby":Re||void 0,"aria-busy":V||void 0,"data-status":q,"data-busy":V||void 0,"data-label":g?"":void 0,"data-actions":j,onKeyDown:Je,onPointerEnter:()=>ae(!0),onPointerLeave:()=>ae(!1),onFocus:()=>J(!0),onBlur:Me=>{Me.currentTarget.contains(Me.relatedTarget)||J(!1)},children:[s.jsx("style",{href:"ui-approval-card-clean",precedence:"default",children:by}),g&&s.jsx("div",{className:"ui-apc__label",title:typeof g=="string"?g:void 0,children:g}),(!W||X)&&s.jsxs("div",{className:"ui-apc__pending","data-leaving":X||void 0,"data-entering":ce||void 0,inert:X,"aria-hidden":X||void 0,onAnimationEnd:Me=>{Me.target===Me.currentTarget&&(X&&ie(!1),ce&&P(!1))},children:[s.jsxs("div",{className:"ui-apc__card",children:[s.jsxs("div",{className:"ui-apc__head",children:[s.jsx("span",{className:"ui-apc__icon","aria-hidden":"true",children:k??s.jsxs("svg",{viewBox:"0 0 24 24",children:[s.jsx("path",{d:"M12 3 5 5.8v5.4c0 4.3 2.9 8.2 7 9.8 4.1-1.6 7-5.5 7-9.8V5.8L12 3Z"}),s.jsx("path",{d:"m9.2 12.2 2 2 3.8-4"})]})}),s.jsxs("div",{className:"ui-apc__titles",children:[s.jsx("h3",{className:"ui-apc__title",dir:"auto",title:p,id:X?void 0:Ae,children:p}),x&&s.jsx("p",{className:"ui-apc__desc",dir:"auto",title:typeof x=="string"?x:void 0,id:X?void 0:st,children:x})]}),D&&s.jsxs("span",{className:"ui-apc__risk","data-risk":D,children:[s.jsx("span",{className:"ui-apc__risk-dot","aria-hidden":"true"}),py[D],s.jsx("span",{className:"ui-apc__risk-word",children:" risk"})]})]}),(we||(B==null?void 0:B.length))&&s.jsxs("div",{className:"ui-apc__preview",children:[we&&s.jsx("div",{className:"ui-apc__custom",children:we}),B!=null&&B.length?s.jsx("dl",{className:"ui-apc__details",children:B.map((Me,mt)=>s.jsxs("div",{className:"ui-apc__detail",children:[s.jsx("dt",{dir:"auto",title:Me.label,children:Me.label}),s.jsx("dd",{dir:"auto",children:Me.value})]},Me.label+mt))}):null]}),j==="tray"&&Ke,j==="card"&&Be]}),j==="tray"&&Be,He>0&&s.jsx("span",{className:"ui-apc__sr",id:X?void 0:se,children:`Expires in ${_y(We)} unless approved. The timer pauses while the card is hovered or focused.`})]}),W&&s.jsxs("div",{ref:ue,className:"ui-apc__card ui-apc__resolved",tabIndex:-1,"data-status":q,onFocus:()=>_e.current=!0,onBlur:Me=>{(Me.relatedTarget||Me.currentTarget.isConnected)&&(_e.current=!1)},children:[s.jsx("span",{className:"ui-apc__mark","aria-hidden":"true",children:s.jsx("svg",{viewBox:"0 0 16 16",children:q==="approved"?s.jsx("path",{d:"M4.2 8.4 6.9 11 11.8 5.6",pathLength:1}):s.jsx("path",{d:"M5.2 5.2 10.8 10.8M10.8 5.2 5.2 10.8",pathLength:1})})}),s.jsx("span",{className:"ui-apc__row-title",dir:"auto",title:p,id:De,children:p}),s.jsxs("span",{className:"ui-apc__row-status",children:[je,q==="approved"&&G&&s.jsx("span",{className:"ui-apc__row-extra",children:" · Always"}),Y!==null&&s.jsxs("span",{className:"ui-apc__row-time",children:[" · ",vy(Y)]})]})]}),s.jsx("span",{className:"ui-apc__sr",role:"status","aria-live":"polite",children:O})]})}function gy(p){const x=D=>String(D).padStart(2,"0");return p<3600?`${Math.floor(p/60)}:${x(p%60)}`:`${Math.floor(p/3600)}:${x(Math.floor(p/60)%60)}:${x(p%60)}`}function _y(p){const[x,D]=p<120?[p,"second"]:p<7200?[Math.round(p/60),"minute"]:[Math.round(p/3600),"hour"];return`${x} ${D}${x===1?"":"s"}`}function vy(p){const x=Math.floor((Date.now()-p)/1e3);return x<60?"just now":x<3600?`${Math.floor(x/60)} min ago`:x<86400?`${Math.floor(x/3600)} h ago`:`${Math.floor(x/86400)} d ago`}const by=`
/* Colors and motion as variables – override them on .ui-apc */
.ui-apc {
  --ui-apc-tray: var(--aui-subtle, #f0f0f0);
  --ui-apc-bg: var(--aui-surface, #ffffff);
  --ui-apc-ink: var(--aui-ink, #171717);
  --ui-apc-text: var(--aui-muted, #6b6b6b);
  --ui-apc-muted: var(--aui-muted, #8a8a8a);
  --ui-apc-line: var(--aui-border, #ececec);
  --ui-apc-soft: #fafafa;
  --ui-apc-tile: #f4f4f4;
  --ui-apc-hover: #e4e4e5;
  --ui-apc-primary: var(--aui-primary, #171717);
  --ui-apc-primary-hover: #2e2e2e;
  --ui-apc-primary-ink: var(--aui-on-primary, #ffffff);
  --ui-apc-primary-kbd: rgba(255, 255, 255, 0.14);
  --ui-apc-primary-kbd-ink: rgba(255, 255, 255, 0.72);
  --ui-apc-kbd: rgba(0, 0, 0, 0.055);
  --ui-apc-box: var(--aui-border-strong, #d4d4d4);
  --ui-apc-box-hover: #b5b5b5;
  --ui-apc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-apc-timer-low: var(--aui-warning, #b25e00);
  --ui-apc-low-bg: #f2f2f2;
  --ui-apc-low-ink: #6b6b6b;
  --ui-apc-med-bg: #fbf5e2;
  --ui-apc-med-ink: #8f6c00;
  --ui-apc-high-bg: #fdedeb;
  --ui-apc-high-ink: var(--aui-danger, #c4320a);
  --ui-apc-ok-bg: #e9f6ee;
  --ui-apc-ok-ink: var(--aui-success, #1e8a4f);
  --ui-apc-no-bg: #f2f2f2;
  --ui-apc-no-ink: #6b6b6b;
  --ui-apc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  position: relative;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  container-type: inline-size;
  padding: 4px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 10px);
  background: var(--ui-apc-tray);
  color: var(--ui-apc-text);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 1.45;
  letter-spacing: -0.006em;
  text-align: left;
  -webkit-font-smoothing: antialiased;
  transition: height 520ms var(--ui-apc-ease);
}
.ui-apc *,
.ui-apc *::before,
.ui-apc *::after {
  box-sizing: border-box;
}

/* The white card – the pending request and the resolved row both live in one */
.ui-apc__card {
  position: relative;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-apc-bg);
  box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-apc-line), 0 1px 2px rgba(0, 0, 0, 0.04));
}

/* ---------- Pending ---------- */
.ui-apc__pending > .ui-apc__card {
  padding: 16px;
}
.ui-apc__pending[data-leaving] {
  position: absolute;
  top: 4px;
  left: 4px;
  right: 4px;
  pointer-events: none;
  animation: ui-apc-out 280ms var(--ui-apc-ease) both;
}
.ui-apc__pending[data-entering] {
  animation: ui-apc-in 420ms var(--ui-apc-ease) 80ms both;
}
.ui-apc[data-busy] .ui-apc__pending {
  pointer-events: none;
}

.ui-apc__head {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: 12px;
}
.ui-apc__icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--ui-apc-line);
  color: var(--ui-apc-ink);
}
.ui-apc__icon svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-apc__titles {
  min-width: 0;
  padding-top: 1px;
}
.ui-apc__title {
  margin: 0;
  overflow: hidden;
  color: var(--ui-apc-ink);
  font-size: 14px;
  font-weight: 550;
  line-height: 20px;
  letter-spacing: -0.011em;
  text-align: start;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* Secondary context: one line, the whole of it in the tooltip */
.ui-apc__desc {
  margin: 1px 0 0;
  overflow: hidden;
  font-size: 13px;
  line-height: 18px;
  text-align: start;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.ui-apc__risk {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  margin-top: 1px;
  padding: 0 7px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--ui-apc-low-bg);
  color: var(--ui-apc-low-ink);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}
.ui-apc__risk-dot {
  display: none;
}
.ui-apc__risk-word {
  white-space: pre;
}
.ui-apc__risk[data-risk="medium"] {
  background: var(--ui-apc-med-bg);
  color: var(--ui-apc-med-ink);
}
.ui-apc__risk[data-risk="high"] {
  background: var(--ui-apc-high-bg);
  color: var(--ui-apc-high-ink);
}

/* Preview: custom content and key-value rows, plain on the card under one hairline – no second gray panel */
.ui-apc__preview {
  display: grid;
  gap: 12px;
  max-height: 360px;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--ui-apc-line);
}
.ui-apc__custom {
  min-width: 0;
}
.ui-apc__custom + .ui-apc__details {
  padding-top: 2px;
}
.ui-apc__details {
  display: grid;
  /* Long labels take at most 40% (and 180px) – the values are what you approve */
  grid-template-columns: fit-content(min(40%, 180px)) minmax(0, 1fr);
  gap: 6px 16px;
  margin: 0;
}
.ui-apc__detail {
  display: contents;
}
.ui-apc__detail dt {
  min-width: 0;
  overflow: hidden;
  color: var(--ui-apc-muted);
  /* Wraps between words only – a word too long for the column ends in an ellipsis, the full label is in the tooltip */
  overflow-wrap: normal;
  text-overflow: ellipsis;
}
.ui-apc__detail dd {
  min-width: 0;
  margin: 0;
  overflow-x: auto;
  color: var(--ui-apc-ink);
  text-align: start;
  overflow-wrap: anywhere;
}

/* "Always allow" closes the card */
.ui-apc__always {
  display: flex;
  width: fit-content;
  max-width: 100%;
  margin-top: 14px;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  cursor: pointer;
  user-select: none;
}
.ui-apc__always-label {
  min-width: 0;
  overflow-wrap: anywhere;
}
.ui-apc__box {
  position: relative;
  display: grid;
  flex: none;
  margin-top: 1.5px;
  width: 16px;
  height: 16px;
}
.ui-apc__box input {
  appearance: none;
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  margin: 0;
  border-radius: 5px;
  background: var(--ui-apc-bg);
  box-shadow: inset 0 0 0 1px var(--ui-apc-box);
  cursor: pointer;
  transition: background-color 160ms ease, box-shadow 160ms ease;
}
.ui-apc__box input:hover {
  box-shadow: inset 0 0 0 1px var(--ui-apc-box-hover);
}
.ui-apc__box input:checked {
  background: var(--ui-apc-primary);
  box-shadow: inset 0 0 0 1px var(--ui-apc-primary);
}
.ui-apc__box input:focus-visible {
  outline: 2px solid var(--ui-apc-focus);
  outline-offset: 2px;
}
.ui-apc__box svg {
  position: absolute;
  inset: 0;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--ui-apc-primary-ink);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  transform: scale(0.6);
  transition: opacity 160ms ease, transform 260ms var(--ui-apc-ease);
  pointer-events: none;
}
.ui-apc__box input:checked + svg {
  opacity: 1;
  transform: none;
}

/* Optional label on the gray tray above the card */
.ui-apc__label {
  overflow: hidden;
  padding: 6px 8px 4px;
  color: var(--ui-apc-muted);
  font-size: 12.5px;
  line-height: 16px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* The leaving request is laid over the resolved row – below the label when there is one */
.ui-apc[data-label] .ui-apc__pending[data-leaving] { top: 30px; }

/* actions="card" (the default): one clean white card – no gray tray around it, the decision is its last row */
.ui-apc[data-actions="card"] { padding: 0; border-radius: calc(var(--aui-radius-lg, 10px) + 6px); background: transparent; }
.ui-apc[data-actions="card"] .ui-apc__card { box-shadow: inset 0 0 0 1px var(--ui-apc-line); }
.ui-apc[data-actions="card"] .ui-apc__pending[data-leaving] { top: 0; left: 0; right: 0; }
.ui-apc[data-actions="card"][data-label] .ui-apc__pending[data-leaving] { top: 26px; }
.ui-apc[data-actions="card"] .ui-apc__label { padding-left: 2px; }
.ui-apc__card > .ui-apc__foot { min-height: 0; margin-top: 16px; padding: 14px 0 0; border-top: 1px solid var(--ui-apc-line); }
.ui-apc__card > .ui-apc__foot .ui-apc__always { margin-top: 0; }

/* The tray below the card: countdown on the left, buttons on the right */
.ui-apc__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  min-height: 44px;
  padding: 6px 2px 2px 10px;
}
.ui-apc__expires {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--ui-apc-muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  transition: color 300ms ease;
}
.ui-apc__expires svg {
  width: 14px;
  height: 14px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-apc__expires[data-low] {
  color: var(--ui-apc-timer-low);
}
.ui-apc__actions {
  display: flex;
  flex: 0 1 auto;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 4px;
  min-width: 0;
  margin-left: auto;
}
.ui-apc__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  border: 0;
  border-radius: calc(var(--aui-radius, 7px) + 3px);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-apc-ease), opacity 160ms ease;
}
.ui-apc__btn:active,
.ui-apc__btn[data-pressed] {
  transform: scale(0.97);
}
.ui-apc__btn:focus-visible {
  outline: 2px solid var(--ui-apc-focus);
  outline-offset: 2px;
}
.ui-apc__btn--primary {
  padding-right: 8px;
  background: var(--ui-apc-primary);
  color: var(--ui-apc-primary-ink);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
}
.ui-apc__btn--primary:hover,
.ui-apc__btn--primary[data-pressed] {
  background: var(--ui-apc-primary-hover);
}
/* Quiet: transparent on the tray, a soft fill on hover */
.ui-apc__btn--quiet {
  padding-right: 8px;
  background: transparent;
  color: var(--ui-apc-ink);
}
.ui-apc__btn--quiet:hover,
.ui-apc__btn--quiet[data-pressed] {
  background: var(--ui-apc-hover);
}
.ui-apc__btn--ghost {
  background: transparent;
  color: var(--ui-apc-text);
}
.ui-apc__btn--ghost:hover {
  background: var(--ui-apc-hover);
  color: var(--ui-apc-ink);
}
.ui-apc[data-busy] .ui-apc__btn:not(.ui-apc__approve),
.ui-apc[data-busy] .ui-apc__always {
  opacity: 0.5;
}
.ui-apc[data-busy] .ui-apc__approve {
  cursor: progress;
}

.ui-apc__kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--ui-apc-kbd);
  color: var(--ui-apc-muted);
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
}
.ui-apc__btn--primary .ui-apc__kbd {
  background: var(--ui-apc-primary-kbd);
  color: var(--ui-apc-primary-kbd-ink);
}
.ui-apc__spinner {
  width: 20px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 26 38;
  transform-origin: 50% 50%;
  animation: ui-apc-spin 800ms linear infinite;
}

/* ---------- Resolved row ---------- */
.ui-apc__resolved {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding: 12px 14px;
  outline: none;
  animation: ui-apc-in 420ms var(--ui-apc-ease) 120ms both;
}
.ui-apc__resolved:focus-visible {
  outline: 2px solid var(--ui-apc-focus);
  outline-offset: -2px;
}
.ui-apc__mark {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--ui-apc-ok-bg);
  color: var(--ui-apc-ok-ink);
  animation: ui-apc-pop 460ms var(--ui-apc-ease) 140ms both;
}
.ui-apc__resolved[data-status="denied"] .ui-apc__mark {
  background: var(--ui-apc-no-bg);
  color: var(--ui-apc-no-ink);
}
.ui-apc__mark svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-apc__mark path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: ui-apc-draw 420ms var(--ui-apc-ease) 300ms forwards;
}
.ui-apc__row-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-apc-ink);
  font-size: 13.5px;
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-apc__row-status {
  flex: none;
  color: var(--ui-apc-muted);
  white-space: nowrap;
}

.ui-apc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* Narrow cards: buttons share the full width, the hints go */
@container (max-width: 400px) {
  .ui-apc__actions {
    flex: 1 1 100%;
    margin-left: 0;
  }
  .ui-apc__foot {
    padding-left: 2px;
  }
  .ui-apc__expires {
    padding-left: 8px;
  }
  /* Equal widths – unless a long label needs more, then it takes a row of its own */
  .ui-apc__actions .ui-apc__btn {
    flex: 1 1 0;
    padding: 0 10px;
  }
  .ui-apc__kbd {
    display: none;
  }
}
@container (max-width: 340px) {
  .ui-apc__pending > .ui-apc__card { padding: 14px; }
  .ui-apc__head { gap: 10px; }
  .ui-apc__risk-word { display: none; }
  .ui-apc__row-time { display: none; }
  .ui-apc__details { column-gap: 12px; }
}
/* Touch screens have no shortcuts */
@media (hover: none) {
  .ui-apc__kbd { display: none; }
}

@keyframes ui-apc-out {
  to { opacity: 0; transform: translateY(-6px) scale(0.985); filter: blur(2px); }
}
@keyframes ui-apc-in {
  from { opacity: 0; transform: translateY(4px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-apc-pop {
  from { opacity: 0; transform: scale(0.5); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-apc-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-apc-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-apc,
  .ui-apc *,
  .ui-apc *::before,
  .ui-apc *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    transition-duration: 1ms !important;
  }
  .ui-apc__spinner { animation: ui-apc-spin 1.6s linear infinite !important; }
  .ui-apc__mark path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-apc {
  --ui-apc-tray: var(--aui-subtle, #111113);
  --ui-apc-bg: var(--aui-surface, #19191b);
  --ui-apc-ink: var(--aui-ink, #ededed);
  --ui-apc-text: var(--aui-muted, #a1a1a1);
  --ui-apc-muted: var(--aui-muted, #8b8b92);
  --ui-apc-line: var(--aui-border, #2a2a2e);
  --ui-apc-soft: #1f1f22;
  --ui-apc-tile: #1f1f22;
  --ui-apc-hover: #222225;
  --ui-apc-primary: var(--aui-primary, #ededed);
  --ui-apc-primary-hover: #ffffff;
  --ui-apc-primary-ink: var(--aui-on-primary, #19191b);
  --ui-apc-primary-kbd: rgba(0, 0, 0, 0.08);
  --ui-apc-primary-kbd-ink: rgba(25, 25, 27, 0.6);
  --ui-apc-kbd: rgba(255, 255, 255, 0.07);
  --ui-apc-box: var(--aui-border-strong, rgba(255, 255, 255, 0.2));
  --ui-apc-box-hover: rgba(255, 255, 255, 0.32);
  --ui-apc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-apc-timer-low: var(--aui-amber, #e6c24d);
  --ui-apc-low-bg: rgba(255, 255, 255, 0.07);
  --ui-apc-low-ink: #a1a1a1;
  --ui-apc-med-bg: color-mix(in srgb, var(--aui-amber, #e6c24d) 12%, transparent);
  --ui-apc-med-ink: var(--aui-amber, #e6c24d);
  --ui-apc-high-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 12%, transparent);
  --ui-apc-high-ink: var(--aui-danger, #ff8a7a);
  --ui-apc-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 13%, transparent);
  --ui-apc-ok-ink: var(--aui-green, #5fc88a);
  --ui-apc-no-bg: rgba(255, 255, 255, 0.07);
  --ui-apc-no-ink: #a1a1a1;
}
`,xy=()=>{var p;return typeof window<"u"&&((p=window.matchMedia)==null?void 0:p.call(window,"(prefers-reduced-motion: reduce)").matches)};function Bo({id:p,children:x,className:D}){const k=R.useRef({id:p,node:x}),[B,I]=R.useState(p),[z,c]=R.useState(null);return B!==p&&(I(p),c(k.current)),k.current={id:p,node:x},R.useEffect(()=>{if(!z)return;const f=window.setTimeout(()=>c(null),300);return()=>window.clearTimeout(f)},[z]),s.jsxs("span",{className:["ui-mac__swap",D].filter(Boolean).join(" "),children:[z&&s.jsx("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:z.node},`out-${z.id}`),s.jsx("span",{className:"ui-mac__swap-item",children:x},p)]})}const ca=({d:p,solid:x})=>s.jsx("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":x||void 0,"aria-hidden":"true",children:s.jsx("path",{d:p})}),yy=()=>s.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[s.jsx("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),s.jsx("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),ua={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},Gu=["copy","regenerate","feedback","speak"],wy=p=>Array.isArray(p)?[...new Set(p)].filter(x=>Gu.includes(x)):Gu,Nu=(p,x)=>typeof p=="number"&&Number.isFinite(p)?Math.floor(p):x,Qs=p=>p.toLocaleString("en-US"),Sy=["Not accurate","Too long","Didn't follow instructions","Other"];function Cy({text:p,actions:x=Gu,versions:D,version:k,defaultVersion:B,onVersionChange:I,onCopy:z,onRegenerate:c,regenerating:f=!1,onFeedback:m,reasons:_=Sy,onSpeak:h,speaking:v,speakDuration:w,quiet:A=!0,label:b="Message actions",className:l}){const d=R.useId(),o=wy(x),u=R.useRef(null);R.useEffect(()=>{const Ce=u.current,Ue=A?Ce==null?void 0:Ce.closest("[data-ui-message]"):null;if(!Ce||!Ue)return;let dt=!1;const rt=()=>Ce.toggleAttribute("data-hot",dt||Ue.contains(document.activeElement)),ye=()=>(dt=!0,rt()),ke=()=>(dt=!1,rt()),Ae=()=>requestAnimationFrame(rt);return Ue.addEventListener("pointerenter",ye),Ue.addEventListener("pointerleave",ke),Ue.addEventListener("focusin",Ae),Ue.addEventListener("focusout",Ae),()=>{Ue.removeEventListener("pointerenter",ye),Ue.removeEventListener("pointerleave",ke),Ue.removeEventListener("focusin",Ae),Ue.removeEventListener("focusout",Ae),Ce.removeAttribute("data-hot")}},[A]);const g=Math.max(1,Nu(typeof D=="number"?D:Array.isArray(D)?D.length:1,1)),[j,E]=R.useState(()=>Math.min(g-1,Math.max(0,Nu(B,g-1)))),[S,y]=R.useState(g),[M,q]=R.useState(null),[W,G]=R.useState(!1),[$,V]=R.useState(null),[ee,te]=R.useState(""),[re,Y]=R.useState(!1);S!==g&&(g>S&&(E(g-1),q(null),G(!1)),y(g));const T=Math.min(g-1,Math.max(0,Nu(k,j))),O=Ce=>{const Ue=Math.min(g-1,Math.max(0,Ce));Ue!==T&&(k===void 0&&E(Ue),I==null||I(Ue),ae(`Version ${Qs(Ue+1)} of ${Qs(g)}`))},[F,Z]=R.useState(""),ae=Ce=>Z(Ue=>Ue===Ce?`${Ce} `:Ce),[L,J]=R.useState(0);R.useEffect(()=>{if(!L)return;const Ce=window.setTimeout(()=>J(0),1600);return()=>window.clearTimeout(Ce)},[L]);const K=()=>{var Ce;try{p!==void 0&&((Ce=navigator.clipboard)==null||Ce.writeText(p).catch(()=>{}))}catch{}z==null||z(p),J(Date.now()),ae("Copied")},[U,N]=R.useState(0),oe=()=>{N(Ce=>Ce+1),c==null||c(),ae("Regenerating")},X=()=>{if(M==="up"){q(null),m==null||m(null);return}q("up"),G(!1),m==null||m("up"),ae("Marked as good response")},ie=()=>{if(M==="down"){q(null),G(!1),m==null||m(null);return}q("down"),G(!0),Y(!1),V(null),te(""),m==null||m("down"),ae("Marked as bad response. Tell us what went wrong below")},ce=()=>{!$||re||(m==null||m("down",$==="Other"?ee.trim()||"Other":$),Y(!0),ae("Thanks for the feedback"))};R.useEffect(()=>{if(!re)return;const Ce=window.setTimeout(()=>G(!1),xy()?1200:1500);return()=>window.clearTimeout(Ce)},[re]);const P=R.useRef(null),fe=()=>{var Ce;G(!1),(Ce=P.current)==null||Ce.focus()},[ue,xe]=R.useState(!1),_e=v??ue,Ee=p?p.trim().split(/\s+/).length:0,Ve=typeof w=="number"&&w>0?w:Math.max(2600,Ee*380);R.useEffect(()=>{if(v!==void 0||!ue)return;const Ce=window.setTimeout(()=>{xe(!1),h==null||h(!1),ae("Finished reading")},Ve);return()=>window.clearTimeout(Ce)},[ue,v,Ve]);const Je=()=>{const Ce=!_e;v===void 0&&xe(Ce),h==null||h(Ce),ae(Ce?"Reading aloud":"Stopped reading")},He=!!L||W||_e||f,it=Ce=>s.jsxs("span",{className:"ui-mac__item","data-flash":Ce.flash?"":void 0,children:[s.jsx("button",{ref:Ce.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${Ce.key}`,"aria-label":Ce.labelText,"aria-pressed":Ce.pressed,"aria-expanded":Ce.expanded,"aria-controls":Ce.controls,onClick:Ce.onClick,...Ce.extra,children:Ce.children}),s.jsx("span",{className:"ui-mac__tip","aria-hidden":"true",children:s.jsx(Bo,{id:Ce.tip,children:Ce.tip})})]},Ce.key),We=o.map(Ce=>Ce==="copy"?it({key:"copy",tip:L?"Copied":"Copy",labelText:L?"Copied":"Copy message",onClick:K,flash:!!L,extra:{"data-done":L?"":void 0},children:s.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[s.jsx("span",{className:"ui-mac__layer","data-on":L?void 0:"",children:s.jsx(ca,{d:ua.copy,solid:!0})}),s.jsx("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":L?"":void 0,children:s.jsx(ca,{d:ua.check,solid:!0})})]})}):Ce==="regenerate"?s.jsxs("span",{className:"ui-mac__regen",children:[it({key:"regenerate",tip:f?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:oe,extra:{"data-busy":f?"":void 0},children:s.jsx("span",{className:"ui-mac__icon",children:s.jsx("span",{className:"ui-mac__spin","data-spin":U?"":void 0,children:s.jsx(ca,{d:ua.redo})},U)})}),s.jsx("span",{className:"ui-mac__versions","data-open":g>1?"":void 0,inert:g<2,children:s.jsxs("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[s.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:T===0,onClick:()=>O(T-1),children:s.jsx(ca,{d:ua.next,solid:!0})}),s.jsxs("span",{className:"ui-mac__count","aria-label":`Version ${Qs(T+1)} of ${Qs(g)}`,children:[s.jsx(Bo,{id:String(T),className:"ui-mac__count-now",children:Qs(T+1)}),s.jsx("span",{"aria-hidden":"true",children:"/"}),s.jsx(Bo,{id:String(g),children:Qs(g)})]}),s.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:T>=g-1,onClick:()=>O(T+1),children:s.jsx(ca,{d:ua.next,solid:!0})})]})})]},"regenerate"):Ce==="feedback"?s.jsxs(R.Fragment,{children:[it({key:"up",tip:M==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:M==="up",onClick:X,children:s.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:s.jsx(ca,{d:ua.thumb,solid:!0})})}),it({key:"down",tip:"Bad response",labelText:"Bad response",pressed:M==="down",expanded:W,controls:`${d}-feedback`,onClick:ie,refEl:P,children:s.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:s.jsx(ca,{d:ua.thumb,solid:!0})})})]},"feedback"):it({key:"speak",tip:_e?"Stop":"Read aloud",labelText:_e?"Stop reading":"Read aloud",pressed:_e,onClick:Je,children:s.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[s.jsx("span",{className:"ui-mac__layer","data-on":_e?void 0:"",children:s.jsx(yy,{})}),s.jsxs("span",{className:"ui-mac__layer ui-mac__eq","data-on":_e?"":void 0,children:[s.jsx("i",{}),s.jsx("i",{}),s.jsx("i",{}),s.jsx("i",{})]})]})})),Oe=Ce=>{Ce.key==="Escape"&&(Ce.stopPropagation(),fe())};return s.jsxs("div",{ref:u,className:["ui-mac",l].filter(Boolean).join(" "),"data-quiet":A?"":void 0,"data-active":He?"":void 0,children:[s.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:ky}),s.jsx("div",{className:"ui-mac__bar",role:"group","aria-label":b,children:We}),o.includes("feedback")&&s.jsx("div",{id:`${d}-feedback`,className:"ui-mac__fold","data-open":W?"":void 0,inert:!W,children:s.jsx("div",{className:"ui-mac__clip",children:s.jsxs("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${d}-ask`,onKeyDown:Oe,children:[s.jsxs("div",{className:"ui-mac__panel-head",children:[s.jsx("span",{id:`${d}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),s.jsx("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:fe,children:s.jsx(ca,{d:ua.close})})]}),s.jsxs("div",{className:"ui-mac__chips",children:[(Array.isArray(_)?_:[]).map((Ce,Ue)=>s.jsx("button",{type:"button",className:"ui-mac__chip","aria-pressed":$===Ce,disabled:re,onClick:()=>V($===Ce?null:Ce),title:Ce,dir:"auto",children:Ce},`${Ce}-${Ue}`)),s.jsx("button",{type:"button",className:"ui-mac__send","data-sent":re?"":void 0,disabled:!$,"aria-disabled":re||void 0,onClick:ce,children:s.jsx(Bo,{id:re?"sent":"send",children:re?s.jsxs(s.Fragment,{children:[s.jsx(ca,{d:ua.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(_)&&_.includes("Other")&&s.jsx("div",{className:"ui-mac__fold","data-open":$==="Other"&&!re?"":void 0,inert:$!=="Other"||re,children:s.jsx("div",{className:"ui-mac__clip",children:s.jsx("input",{className:"ui-mac__input",value:ee,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:Ce=>te(Ce.target.value),onKeyDown:Ce=>{Ce.key==="Enter"&&ce()}})})})]})})}),s.jsx("span",{className:"ui-mac__sr","aria-live":"polite",children:F})]})}const ky=`
/* Colors and motion as variables – override them on .ui-mac */
.ui-mac {
  --ui-mac-card: var(--aui-surface, #ffffff);
  --ui-mac-strong: var(--aui-ink, #000000);
  --ui-mac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-mac-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-mac-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-mac-faint: rgba(0, 0, 0, 0.27);
  --ui-mac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-mac-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-mac-fill: rgba(0, 0, 0, 0.06);
  --ui-mac-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-mac-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-mac-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-mac-accent: rgba(0, 96, 226, 0.765);
  --ui-mac-ok: var(--aui-success, #1e8a4f);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-mac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-mac-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-mac *, .ui-mac *::before, .ui-mac *::after { box-sizing: border-box; }
:where(.ui-mac) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-mac button:focus-visible { outline: 2px solid var(--ui-mac-focus); outline-offset: 2px; }
/* Typing in a field: no ring – the caret shows where you are, the edge only firms up a little */
.ui-mac .ui-mac__input:is(:focus, :focus-visible) { outline: none; box-shadow: var(--ui-mac-shadow), inset 0 0 0 0.5px var(--aui-border-strong, var(--ui-mac-faint)); }
.ui-mac svg { display: block; flex: none; }
.ui-mac__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-mac__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 28px; transition: opacity 240ms ease; }
.ui-mac[data-quiet] .ui-mac__bar { opacity: 0.6; }
.ui-mac[data-quiet]:hover .ui-mac__bar,
.ui-mac[data-quiet]:focus-within .ui-mac__bar,
.ui-mac[data-quiet][data-active] .ui-mac__bar,
.ui-mac[data-quiet][data-hot] .ui-mac__bar { opacity: 1; }

/* Ghost icon buttons; pressed takes the selected-tab look */
.ui-mac__item { position: relative; display: inline-flex; flex: none; }
.ui-mac__btn { display: grid; place-items: center; width: 28px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease; }
.ui-mac__btn:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__btn:active .ui-mac__icon { transform: scale(0.9); }
.ui-mac__btn[aria-pressed="true"],
.ui-mac__btn[aria-pressed="true"]:hover { background: var(--ui-mac-fill); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); color: var(--ui-mac-ink); }
.ui-mac__btn--copy[data-done] { color: var(--ui-mac-ok); }

.ui-mac__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-mac-ease); }
.ui-mac__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
.ui-mac__glyph[data-solid] { fill: currentColor; stroke: none; }
.ui-mac__fill { fill: currentColor; stroke: none; }

/* Two icons on top of each other – one blurs away while the other comes in */
.ui-mac__morph { display: grid; }
.ui-mac__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-mac-ease), filter 200ms ease; }
.ui-mac__layer[data-on] { opacity: 1; transform: none; filter: none; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-mac__spin { display: grid; place-items: center; }
.ui-mac__spin[data-spin] { animation: ui-mac-spin 640ms var(--ui-mac-ease); }
.ui-mac__btn[data-busy] { color: var(--ui-mac-ink); }
.ui-mac__btn[data-busy] .ui-mac__spin { animation: ui-mac-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned upside down; a vote gives it a little pop */
.ui-mac__btn--down .ui-mac__glyph { transform: scaleY(-1); }
.ui-mac__btn[aria-pressed="true"] .ui-mac__thumb { animation: ui-mac-pop 420ms var(--ui-mac-ease); }

/* Read aloud: four bars in the accent blue that bounce while it plays */
.ui-mac__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; color: var(--ui-mac-accent); }
.ui-mac__eq i { display: block; width: 2px; height: 11px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-mac__eq[data-on] i { animation: ui-mac-eq 900ms ease-in-out infinite; }
.ui-mac__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-mac__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-mac__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: a small white popover above the button – on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-mac__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 2px 8px; border-radius: 6px; background: var(--aui-overlay, var(--ui-mac-card)); box-shadow: var(--ui-mac-shadow-pop); font-size: 12px; font-weight: 500; line-height: 20px; color: var(--ui-mac-ink); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-mac-ease); }
.ui-mac__btn:focus-visible + .ui-mac__tip,
.ui-mac__item[data-flash] .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-mac__item:hover .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-mac__regen { display: inline-flex; align-items: center; flex: none; }
.ui-mac__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 320ms ease 100ms; }
.ui-mac__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-mac__step { display: grid; flex: none; place-items: center; width: 20px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-mac__step[data-dir="prev"] .ui-mac__glyph { transform: scaleX(-1); }
.ui-mac__step:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__step:disabled { cursor: default; opacity: 0.45; }
.ui-mac__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 2px; font-size: 12px; line-height: 16px; color: var(--aui-placeholder, var(--ui-mac-faint)); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-mac__count-now { color: var(--ui-mac-ink); font-weight: 500; }
.ui-mac__count > .ui-mac__swap:last-child { color: var(--ui-mac-muted); }

/* ----- Swapping text ----- */
.ui-mac__swap { display: inline-grid; min-width: 0; }
.ui-mac__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-mac-in 300ms ease backwards; }
.ui-mac__swap-item[data-out] { animation: ui-mac-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar, no card of its own – it sits in the card the bar sits in ----- */
.ui-mac__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 320ms ease 80ms; }
.ui-mac__clip { min-height: 0; overflow: hidden; margin: -3px; padding: 3px; }  /* the 3px keep hairlines and focus rings from being clipped */
.ui-mac__panel { padding: 10px 8px 8px; }
.ui-mac__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-mac__ask { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-strong); }
.ui-mac__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease; }
.ui-mac__close:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
/* Reasons: the tab-button look – a hairline, gray text; the picked one gets the gray fill */
.ui-mac__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 28px; padding: 4px 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-text); white-space: nowrap; transition: background-color 140ms ease, color 140ms ease, opacity 200ms ease; }
.ui-mac__chip:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chip[aria-pressed="true"], .ui-mac__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-mac-fill); color: var(--ui-mac-ink); }
.ui-mac__chip:disabled { cursor: default; }
.ui-mac__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
/* Send: the dark chip; once sent a soft green fill */
.ui-mac__send { display: inline-flex; align-items: center; justify-content: center; min-width: 60px; height: 28px; margin-left: auto; padding: 0 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); background: var(--ui-mac-solid); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-on-solid); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-mac__send:hover:not(:disabled):not([data-sent]) { background: var(--ui-mac-solid-hover); }
.ui-mac__send:disabled { cursor: default; opacity: 0.3; }
.ui-mac__send[data-sent] { cursor: default; background: var(--ui-mac-ok-bg); color: var(--ui-mac-ok); }
.ui-mac__send .ui-mac__glyph { width: 14px; height: 14px; stroke-width: 1.5; }
.ui-mac__input { display: block; width: 100%; height: 32px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: calc(var(--aui-radius, 7px) - 1px); background: var(--ui-mac-card); box-shadow: var(--ui-mac-shadow); font: inherit; font-size: 13px; line-height: 20px; color: var(--ui-mac-ink); outline: none; }
.ui-mac__input::placeholder { color: var(--aui-placeholder, var(--ui-mac-faint)); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-mac-text { overflow: hidden; transition: height 360ms var(--ui-mac-ease, var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1))); }
.ui-mac-text__swap { display: grid; }
.ui-mac-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-mac-text__swap > .ui-mac__swap-item { display: block; animation: ui-mac-text-in 420ms ease backwards; }
.ui-mac-text__swap > .ui-mac__swap-item[data-out] { animation: ui-mac-out 260ms ease both; }

@keyframes ui-mac-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-mac-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-mac-pop { 0% { transform: scale(1); } 40% { transform: scale(1.22) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-mac-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the reasons */
@container (max-width: 320px) {
  .ui-mac__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-mac[data-quiet] .ui-mac__bar { opacity: 1; }
  .ui-mac__btn { width: 36px; height: 36px; }
  .ui-mac__step { width: 28px; height: 36px; }
  .ui-mac__chip, .ui-mac__send { height: 34px; padding-top: 7px; padding-bottom: 7px; }
  .ui-mac__close { width: 32px; height: 32px; }
  .ui-mac__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-mac *, .ui-mac *::before, .ui-mac *::after, .ui-mac-text, .ui-mac-text * { animation: none !important; transition: none !important; }
  .ui-mac__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-mac__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mac {
  --ui-mac-card: var(--aui-surface, #1c1c1e);
  --ui-mac-strong: var(--aui-ink, #ffffff);
  --ui-mac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-mac-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-mac-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-mac-faint: rgba(255, 255, 255, 0.3);
  --ui-mac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-mac-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-mac-fill: rgba(255, 255, 255, 0.08);
  --ui-mac-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-mac-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-mac-solid-hover: rgba(255, 255, 255, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #1c1c1e);
  --ui-mac-accent: var(--aui-blue, #4fb0fe);
  --ui-mac-ok: var(--aui-green, #5fc88a);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
  --ui-mac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`,Ho=p=>typeof p=="number"?`${p}px`:p,Ey=()=>s.jsx("style",{href:"ui-shimmer-loader",precedence:"default",children:jy});function Di({width:p,height:x,radius:D,circle:k,className:B,style:I}){const z=Ho(p);return s.jsxs(s.Fragment,{children:[s.jsx(Ey,{}),s.jsx("span",{className:["ui-shm",B].filter(Boolean).join(" "),"aria-hidden":"true",style:{flexShrink:k||typeof p=="number"?0:void 0,width:z,height:k?z??Ho(x):Ho(x),borderRadius:k?"50%":Ho(D),...I}})]})}const jy=`
.ui-shm,
.ui-shm-text {
  --ui-shm-base: #ececec;
  --ui-shm-glow: rgba(255, 255, 255, 0.9);
  --ui-shm-text: #a3a3a3;
  --ui-shm-text-glow: #ffffff;
  --ui-shm-dur: 2.2s;
}

/* Skeleton: one fixed gradient for the whole viewport, so all blocks sweep together */
.ui-shm {
  display: block;
  /* Fixed sizes keep their size in a row; a % width shrinks to the room that's left */
  flex: 0 1 auto;
  min-width: 0;
  width: 100%;
  height: 12px;
  max-width: 100%;
  border-radius: 6px;
  background-color: var(--ui-shm-base);
  background-image: linear-gradient(
    100deg,
    transparent 0%,
    transparent 30%,
    var(--ui-shm-glow) 50%,
    transparent 70%,
    transparent 100%
  );
  background-size: 150vw 100%;
  background-repeat: repeat-x;
  background-attachment: fixed;
  animation: ui-shm-sweep var(--ui-shm-dur) linear infinite;
}
@keyframes ui-shm-sweep {
  from { background-position: -50vw 0; }
  to { background-position: 100vw 0; }
}

/* Text: a highlight band runs through the letters */
.ui-shm-text {
  display: inline-block;
  color: var(--ui-shm-text);
  background-image: linear-gradient(
    90deg,
    var(--ui-shm-text) 0%,
    var(--ui-shm-text) 40%,
    var(--ui-shm-text-glow) 50%,
    var(--ui-shm-text) 60%,
    var(--ui-shm-text) 100%
  );
  background-size: 300% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ui-shm-text var(--ui-shm-text-dur, 2s) linear infinite;
}
@keyframes ui-shm-text {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-shm { animation: none; background-image: none; }
  .ui-shm-text { animation: none; background-image: none; -webkit-text-fill-color: currentColor; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-shm,
:where(.dark, [data-theme="dark"]) .ui-shm-text {
  --ui-shm-base: #2f2f33;
  --ui-shm-glow: rgba(255, 255, 255, 0.08);
  --ui-shm-text: #6e6e73;
  --ui-shm-text-glow: #f5f5f5;
}
`,r0=["Thinking","Searching the web","Reading sources","Writing response"],Ty=Array.from({length:8},(p,x)=>x),My=p=>{if(p<60)return`${p}s`;const x=Math.floor(p/60);if(x<60)return`${x}m ${p%60}s`;const D=Math.floor(x/60);return D<24?`${D}h ${String(x%60).padStart(2,"0")}m`:`${Math.floor(D/24)}d ${D%24}h`};function Ay({phases:p=r0,interval:x=2200,phase:D,loop:k=!1,done:B=!1,doneLabel:I=m=>`Thought for ${My(m)}`,size:z="md",variant:c="pill",className:f}){const m=Array.isArray(p)?p.map(re=>String(re??"")):[],_=m.length?m:r0.slice(0,1),h=Number.isFinite(x)&&x>0?Math.max(x,200):2200,[v,w]=R.useState(0),[A,b]=R.useState(()=>Date.now()),[l,d]=R.useState(null),o=l??Math.max(1,Math.round((Date.now()-A)/1e3));B&&l===null&&d(o),!B&&l!==null&&(d(null),b(Date.now()),w(0)),R.useEffect(()=>{if(B||D!==void 0&&Number.isFinite(D)||_.length<2)return;const re=window.setInterval(()=>{w(Y=>Y+1<_.length?Y+1:k?0:Y)},h);return()=>window.clearInterval(re)},[B,D,_.length,h,k]);const u=D!==void 0&&Number.isFinite(D)?Math.floor(D):v,g=Math.min(Math.max(u,0),Math.max(_.length-1,0)),j=String((B?typeof I=="function"?I(o):I:_[g])??""),[E,S]=R.useState({key:0,text:j}),[y,M]=R.useState(null);j!==E.text&&(M(E),S({key:E.key+1,text:j}));const q=R.useRef(null),W=R.useRef(null),G=R.useRef(null),$=R.useRef(!1),ee=R.useRef(B).current&&B&&E.key===0,te=R.useRef(()=>{});return te.current=()=>{const re=q.current,Y=W.current,T=G.current;if(!re||!Y||!T)return;const O=T.scrollWidth+1,F=re.parentElement,Z={width:Y.style.width,transition:Y.style.transition};Y.style.transition="none",Y.style.width=`${O}px`;const ae=F?getComputedStyle(F):null,L=F&&ae?F.clientWidth-parseFloat(ae.paddingLeft)-parseFloat(ae.paddingRight):0,J=F?Math.floor(L-(re.offsetWidth-Y.offsetWidth)):O;Y.style.width=Z.width,Y.getBoundingClientRect(),Y.style.transition=Z.transition;const K=J>0&&O>J;re.toggleAttribute("data-cut",K),Y.style.width=`${K?J:O}px`},R.useLayoutEffect(()=>{const re=W.current;!re||ee||($.current||(re.style.transition="none"),te.current(),$.current||(re.getBoundingClientRect(),re.style.transition="",$.current=!0))},[E.key,ee]),R.useEffect(()=>{var T;const re=(T=q.current)==null?void 0:T.parentElement;if(ee||!re||typeof ResizeObserver>"u")return;const Y=new ResizeObserver(()=>te.current());return Y.observe(re),()=>Y.disconnect()},[ee]),s.jsxs("span",{ref:q,className:["ui-tlc",f].filter(Boolean).join(" "),"data-size":z,"data-variant":c,"data-done":B||void 0,"data-still":ee||void 0,role:"status","aria-live":"polite",children:[s.jsx("style",{href:"ui-thinking-loader-clean",precedence:"default",children:Dy}),s.jsxs("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[s.jsx("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:Ty.map(re=>s.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${re*45} 8 8)`,style:{animationDelay:`${(re-8)*100}ms`}},re))}),s.jsx("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:s.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),s.jsxs("span",{ref:W,className:"ui-tlc__text",children:[y&&s.jsx("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>M(null),children:y.text},y.key),s.jsx("span",{ref:G,className:["ui-tlc__label",E.key>0&&"ui-tlc__label--in",!B&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":E.text,title:E.text,dir:"auto",children:E.text},E.key)]})]})}const Dy=`
.ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tlc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tlc-accent: rgba(0, 96, 226, 0.765);
  --ui-tlc-bg: var(--aui-surface, #ffffff);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tlc-shine: rgba(255, 255, 255, 0.82);
  --ui-tlc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tlc-h: 32px;
  --ui-tlc-font: 13px;
  --ui-tlc-lh: 20px;
  --ui-tlc-icon: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--ui-tlc-h);
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  background: var(--ui-tlc-bg);
  box-shadow: var(--ui-tlc-shadow);
  color: var(--ui-tlc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tlc-font);
  font-weight: 500;
  line-height: var(--ui-tlc-lh);
  letter-spacing: -0.003em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tlc[data-size="sm"] {
  --ui-tlc-h: 26px;
  --ui-tlc-font: 12px;
  --ui-tlc-lh: 16px;
  --ui-tlc-icon: 14px;
  gap: 5px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
}
.ui-tlc[data-variant="plain"] {
  height: auto;
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tlc__icon {
  position: relative;
  flex: none;
  width: var(--ui-tlc-icon);
  height: var(--ui-tlc-icon);
}
.ui-tlc__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tlc-ease);
}
/* Thin rays in the accent blue – they fade one after another, so the spinner turns without rotating */
.ui-tlc__spinner line {
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.1;
  stroke-linecap: round;
  opacity: 0.2;
  animation: ui-tlc-ray 800ms linear infinite;
}
.ui-tlc__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tlc__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tlc[data-done] .ui-tlc__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tlc[data-done] .ui-tlc__check {
  opacity: 1;
  transform: none;
}
.ui-tlc[data-done] .ui-tlc__check path {
  animation: ui-tlc-draw 360ms var(--ui-tlc-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "…" */
.ui-tlc__text {
  position: relative;
  display: block;
  min-width: 0;
  height: var(--ui-tlc-lh);
  overflow: hidden;
  transition: width 460ms var(--ui-tlc-ease);
}
.ui-tlc__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: var(--ui-tlc-lh);
  white-space: nowrap;
}
/* Finished from the start: the label sits in the flow and CSS cuts it with "…" – no measuring */
.ui-tlc[data-still] .ui-tlc__text {
  width: auto;
  transition: none;
}
.ui-tlc[data-still] .ui-tlc__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-cut] .ui-tlc__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-done] .ui-tlc__label {
  color: var(--ui-tlc-ink);
}
.ui-tlc__label--in {
  animation: ui-tlc-in 460ms var(--ui-tlc-ease) both;
}
.ui-tlc__label--out {
  animation: ui-tlc-out 320ms var(--ui-tlc-ease) both;
}

/* A darker band sweeping through the gray label while it works */
.ui-tlc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tlc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tlc-sweep 1.6s linear infinite;
  pointer-events: none;
}

@keyframes ui-tlc-ray {
  0% { opacity: 1; }
  100% { opacity: 0.2; }
}
@keyframes ui-tlc-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tlc-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tlc-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tlc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tlc *,
  .ui-tlc *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tlc__spinner line { opacity: 0.6; }
  .ui-tlc__shine::after { display: none; }
  .ui-tlc__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tlc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tlc-accent: var(--aui-blue, #4fb0fe);
  --ui-tlc-bg: var(--aui-surface, #1c1c1e);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-tlc-shine: #ffffff;
}
`;function Ry({name:p,summary:x,icon:D,status:k,args:B,result:I,error:z,startedAt:c,duration:f,defaultOpen:m=!1,open:_,onOpenChange:h,openOnError:v=!0,onRetry:w,maxCodeHeight:A=220,className:b}){const l=R.useId(),[d,o]=R.useState(m),u=_??d,g=G=>{_===void 0&&o(G),h==null||h(G)},[j,E]=R.useState(k),[S,y]=R.useState(!1);k!==j&&(E(k),_===void 0&&v&&(k==="error"&&!d?(o(!0),y(!0)):j==="error"&&S&&(o(!1),y(!1))));const M=G0(k==="running",c,!1),q=k==="running"?M??0:f??M,W=k==="running"?`${p} running`:k==="success"?`${p} finished`:`${p} failed${z?`: ${z}`:""}`;return s.jsxs("div",{className:["ui-tclc",b].filter(Boolean).join(" "),"data-status":k,"data-open":u||void 0,children:[s.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:Y0}),s.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:W}),s.jsxs("button",{type:"button",className:"ui-tclc__head","aria-expanded":u,"aria-controls":`${l}-body`,onClick:()=>{y(!1),g(!u)},children:[s.jsx("span",{className:"ui-tclc__icon","aria-hidden":"true",children:D??s.jsx(P0,{})}),s.jsxs("span",{className:"ui-tclc__main",children:[s.jsx("code",{className:"ui-tclc__name",title:p,children:p}),x!=null&&s.jsx("span",{className:"ui-tclc__summary",dir:"auto",title:typeof x=="string"?x:void 0,children:x})]}),s.jsxs("span",{className:"ui-tclc__status",children:[k==="running"&&s.jsx(Oy,{}),k==="success"&&s.jsxs("svg",{className:"ui-tclc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("circle",{cx:"8",cy:"8",r:"7"}),s.jsx("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),k==="error"&&s.jsx(l0,{}),s.jsx("span",{className:"ui-tclc__time",children:k==="error"?"Failed":q!=null?K0(q,k==="running"):null})]},k),s.jsx(W0,{})]}),s.jsx("div",{className:"ui-tclc__body",id:`${l}-body`,inert:!u,children:s.jsx("div",{className:"ui-tclc__clip",children:s.jsxs("div",{className:"ui-tclc__sections",children:[k==="error"&&s.jsxs("div",{className:"ui-tclc__error",children:[s.jsx(l0,{}),s.jsx("p",{className:"ui-tclc__error-text",dir:"auto",children:z??"The tool call failed."}),w&&s.jsxs("button",{type:"button",className:"ui-tclc__retry",onClick:w,children:[s.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),s.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),B!==void 0&&s.jsx(o0,{label:"Arguments",value:B,cap:A}),I!==void 0?s.jsx(o0,{label:"Result",value:I,cap:A}):k==="running"?s.jsxs("div",{className:"ui-tclc__section",children:[s.jsx("div",{className:"ui-tclc__section-head",children:s.jsx("span",{className:"ui-tclc__label",children:"Result"})}),s.jsx("p",{className:"ui-tclc__pending",children:"Waiting for result…"})]}):null,B===void 0&&I===void 0&&k==="success"&&s.jsx("p",{className:"ui-tclc__pending",children:"No arguments or result."})]})})})]})}function Ny({children:p,label:x,runningLabel:D="Using tools…",duration:k,defaultOpen:B=!1,open:I,onOpenChange:z,className:c}){const f=R.useId(),[m,_]=R.useState(B),h=I??m,v=R.Children.toArray(p).filter(R.isValidElement).map(E=>E.props),w=v.some(E=>E.status==="running"),A=v.filter(E=>E.status==="error").length,b=v.reduce((E,S)=>S.status==="running"&&S.startedAt!=null&&(E==null||S.startedAt<E)?S.startedAt:E,void 0),l=G0(w,b,!0),d=v.length&&v.every(E=>E.duration!=null)?v.reduce((E,S)=>E+(S.duration??0),0):null,o=w?l:k??d??l,u=`Used ${v.length.toLocaleString("en-US")} ${v.length===1?"tool":"tools"}`,g=w?D:x??u,j=v.slice(-3);return s.jsxs("div",{className:["ui-tclc-group",c].filter(Boolean).join(" "),"data-running":w||void 0,"data-open":h||void 0,children:[s.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:Y0}),s.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:w?D:`${u}${A?`, ${A} failed`:""}`}),s.jsxs("button",{type:"button",className:"ui-tclc-group__head","aria-expanded":h,"aria-controls":`${f}-list`,onClick:()=>{I===void 0&&_(!h),z==null||z(!h)},children:[s.jsx("span",{className:"ui-tclc-group__stack","aria-hidden":"true",children:j.map((E,S)=>s.jsx("span",{className:"ui-tclc__icon",children:E.icon??s.jsx(P0,{})},v.length-j.length+S))}),s.jsxs("span",{className:"ui-tclc-group__title",children:[s.jsx("span",{className:w?"ui-tclc-group__label ui-tclc__shine":"ui-tclc-group__label","data-text":g,children:g}),!w&&A>0&&s.jsxs("span",{className:"ui-tclc-group__failed",children:["· ",A," failed"]}),o!=null&&s.jsxs("span",{className:"ui-tclc-group__time",children:["· ",K0(o,w)]})]},w?"busy":"done"),s.jsx(W0,{})]}),s.jsx("div",{className:"ui-tclc__body",id:`${f}-list`,inert:!h,children:s.jsx("div",{className:"ui-tclc__clip",children:s.jsx("div",{className:"ui-tclc-group__list",children:p})})})]})}const n0=640;function o0({label:p,value:x,cap:D}){const{text:k,json:B}=zy(x),I=R.useRef(null),[z,c]=R.useState(!1),[f,m]=R.useState(0);R.useLayoutEffect(()=>{const h=I.current,v=h==null?void 0:h.firstElementChild;if(!h||!v)return;const w=()=>m(h.scrollHeight);w();const A=new ResizeObserver(w);return A.observe(v),()=>A.disconnect()},[k]);const _=f>D+24;return s.jsxs("div",{className:"ui-tclc__section",children:[s.jsxs("div",{className:"ui-tclc__section-head",children:[s.jsx("span",{className:"ui-tclc__label",children:p}),s.jsx(Ly,{text:k,label:p.toLowerCase()})]}),s.jsx("pre",{ref:I,className:"ui-tclc__code","data-capped":_&&!z||void 0,"data-scroll":_&&z&&f>n0||void 0,style:_?{maxHeight:z?Math.min(f,n0):D}:void 0,children:s.jsx("code",{children:B?Hy(k):k})}),_&&s.jsx("button",{type:"button",className:"ui-tclc__more","aria-expanded":z,onClick:()=>c(!z),children:z?"Show less":"Show all"})]})}function Ly({text:p,label:x}){const[D,k]=R.useState(!1);return R.useEffect(()=>{if(!D)return;const B=window.setTimeout(()=>k(!1),1400);return()=>window.clearTimeout(B)},[D]),s.jsxs("button",{type:"button",className:"ui-tclc__copy","data-copied":D||void 0,"aria-label":D?"Copied":`Copy ${x}`,title:D?"Copied":`Copy ${x}`,onClick:()=>Uy(p).then(B=>B&&k(!0)),children:[s.jsxs("svg",{className:"ui-tclc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),s.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),s.jsx("svg",{className:"ui-tclc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:s.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function Oy(){return s.jsxs("svg",{className:"ui-tclc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("circle",{cx:"8",cy:"8",r:"6"}),s.jsx("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function l0(){return s.jsxs("svg",{className:"ui-tclc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("circle",{cx:"8",cy:"8",r:"7"}),s.jsx("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function W0(){return s.jsx("svg",{className:"ui-tclc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:s.jsx("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function P0(){return s.jsx("svg",{viewBox:"0 0 16 16",children:s.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function G0(p,x,D){const k=R.useRef(null),B=R.useRef(0),[I,z]=R.useState(null);return R.useEffect(()=>{if(!p){k.current!==null&&(B.current+=Date.now()-k.current,k.current=null,z(B.current));return}D||(B.current=0),k.current=x??Date.now();const c=()=>z(B.current+Date.now()-(k.current??Date.now()));c();const f=window.setInterval(c,100);return()=>window.clearInterval(f)},[p,x,D]),I}function K0(p,x){if(!x&&p<1e3)return`${Math.max(1,Math.round(p))}ms`;if(p<6e4)return`${(Math.floor(p/100)/10).toFixed(1)}s`;const D=Math.floor(p/1e3);if(D<3600)return`${Math.floor(D/60)}m ${String(D%60).padStart(2,"0")}s`;const k=Math.floor(D/3600);return k<24?`${k}h ${String(Math.floor(D/60)%60).padStart(2,"0")}m`:`${Math.floor(k/24)}d ${k%24}h`}function zy(p){if(typeof p=="string"){const x=p.trim();if(x.startsWith("{")||x.startsWith("["))try{return{text:JSON.stringify(JSON.parse(x),null,2),json:!0}}catch{}return{text:p,json:!1}}try{const x=JSON.stringify(p,null,2);return x===void 0?{text:String(p),json:!1}:{text:x,json:!0}}catch{return{text:String(p),json:!1}}}const By=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function Hy(p){const x=[],D=new RegExp(By.source,"g");let k=0,B;for(;B=D.exec(p);){if(B.index>k&&x.push(p.slice(k,B.index)),B[1]&&B[2])x.push(s.jsx("span",{className:"ui-tclc__t-key",children:B[1]},B.index),B[2]);else{const I=B[1]?"str":/^[tfn]/.test(B[0])?"lit":"num";x.push(s.jsx("span",{className:`ui-tclc__t-${I}`,children:B[0]},B.index))}k=B.index+B[0].length}return k<p.length&&x.push(p.slice(k)),x}async function Uy(p){try{return await navigator.clipboard.writeText(p),!0}catch{const x=document.createElement("textarea");x.value=p,x.style.cssText="position:fixed;opacity:0",document.body.appendChild(x),x.select();const D=document.execCommand("copy");return x.remove(),D}}const Y0=`
/* Colors and motion as variables – override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
  --ui-tclc-card: #ffffff;
  --ui-tclc-strong: var(--aui-ink, #000000);
  --ui-tclc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tclc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tclc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tclc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tclc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tclc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tclc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  /* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
  --ui-tclc-code: #fafafa;
  --ui-tclc-accent: rgba(0, 96, 226, 0.765);
  --ui-tclc-red: var(--aui-red, #f04438);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #f04438) 14%, transparent);
  --ui-tclc-key: rgba(0, 0, 0, 0.88);
  --ui-tclc-str: color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent);
  --ui-tclc-num: var(--aui-warning, #b25e00);
  --ui-tclc-lit: var(--aui-purple, #a651f0);
  --ui-tclc-shine: rgba(255, 255, 255, 0.82);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tclc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tclc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tclc-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  container-type: inline-size;
  min-width: 0;
  color: var(--ui-tclc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}
.ui-tclc *,
.ui-tclc-group * { box-sizing: border-box; }

.ui-tclc {
  position: relative;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tclc__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--aui-radius-lg, 10px);
  cursor: pointer;
  transition: background-color 160ms ease, border-radius 0ms linear 380ms;
}
.ui-tclc[data-open] .ui-tclc__head {
  border-radius: var(--aui-radius-lg, 10px) var(--aui-radius-lg, 10px) 0 0;
  transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
  outline: 2px solid var(--ui-tclc-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tclc__head:hover { background: var(--ui-tclc-wash-big); }
  .ui-tclc__head:hover .ui-tclc__chevron { stroke: var(--ui-tclc-ink); }
  .ui-tclc-group__head:hover { background: var(--ui-tclc-wash); color: var(--ui-tclc-ink); }
  .ui-tclc__copy:hover { background: var(--ui-tclc-wash-big); color: var(--ui-tclc-ink); }
  .ui-tclc__more:hover { color: var(--ui-tclc-ink); }
  .ui-tclc__retry:hover { background: var(--ui-tclc-wash-big); }
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-tclc-icon);
}
.ui-tclc__icon > svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tclc__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tclc__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tclc-strong);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tclc__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tclc-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tclc__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tclc-muted);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc[data-status="error"] .ui-tclc__status { color: var(--ui-tclc-red); font-weight: 500; }
.ui-tclc__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__spinner circle { stroke: var(--ui-tclc-line); stroke-width: 1.6; }
.ui-tclc__spinner path { stroke: var(--ui-tclc-accent); stroke-width: 1.6; }
.ui-tclc__spinner { animation: ui-tclc-spin 800ms linear infinite; }
/* Done: a solid blue dot whose white check draws itself */
.ui-tclc__ok { animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.ui-tclc__ok circle { fill: var(--ui-tclc-accent); }
.ui-tclc__ok path { stroke: #fff; stroke-width: 1.5; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards; }
.ui-tclc__err circle { fill: var(--ui-tclc-red); }
.ui-tclc__err path { stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }

.ui-tclc__chevron {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-tclc-icon);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tclc-ease), stroke 160ms ease;
}
.ui-tclc[data-open] > .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tclc-ease), opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tclc__clip { min-height: 0; overflow: hidden; }
.ui-tclc__sections {
  display: grid;
  gap: 14px;
  padding: 12px 14px 14px;
  border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section { display: grid; gap: 6px; min-width: 0; }
.ui-tclc__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
  color: var(--ui-tclc-muted);
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.ui-tclc__pending { margin: 0; color: var(--ui-tclc-muted); font-size: 12px; line-height: 16px; }

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-icon);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc__copy svg {
  position: absolute;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tclc-ease), filter 200ms ease;
}
.ui-tclc__copy-icon rect { fill: currentColor; stroke: none; }
.ui-tclc__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tclc__copy[data-copied] { color: var(--ui-tclc-accent); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-code);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
  color: var(--ui-tclc-muted);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code { display: block; font: inherit; }
.ui-tclc__code::after {
  content: "";
  position: absolute;
  left: 0.5px;
  right: 0.5px;
  bottom: 0.5px;
  height: 56px;
  border-radius: 0 0 calc(var(--aui-radius-sm, 5px) + 2.5px) calc(var(--aui-radius-sm, 5px) + 2.5px);
  background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tclc__code[data-capped]::after { opacity: 1; }
.ui-tclc__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tclc__t-key { color: var(--ui-tclc-key); }
.ui-tclc__t-str { color: var(--ui-tclc-str); }
.ui-tclc__t-num { color: var(--ui-tclc-num); }
.ui-tclc__t-lit { color: var(--ui-tclc-lit); }

.ui-tclc__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 6px;
  color: var(--ui-tclc-text);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 8px 8px 12px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-red-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err { flex: none; align-self: flex-start; width: 16px; height: 16px; margin-top: 6px; }
.ui-tclc__error-text {
  flex: 1;
  min-width: 0;
  /* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tclc-red);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ui-tclc__retry {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 28px;
  padding: 0 10px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-strong);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tclc__retry svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-tclc-icon); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tclc-ease); }

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group { display: grid; }
.ui-tclc-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  max-width: 100%;
  min-height: 32px;
  margin-left: -6px;
  padding: 4px 10px 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  color: var(--ui-tclc-ink);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc-group__stack { display: flex; flex: none; padding: 0.5px; }
.ui-tclc-group__stack .ui-tclc__icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--ui-tclc-card);
  box-shadow: var(--ui-tclc-shadow);
  animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon { margin-left: -4px; }
.ui-tclc-group__stack .ui-tclc__icon > svg { width: 12px; height: 12px; stroke-width: 1.5; }
.ui-tclc-group__title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine { color: var(--ui-tclc-muted); }
.ui-tclc-group__failed { flex: none; color: var(--ui-tclc-red); }
.ui-tclc-group__time { flex: none; color: var(--ui-tclc-faint); font-variant-numeric: tabular-nums; }
.ui-tclc-group__list { display: grid; gap: 8px; padding: 6px 0 2px; }

/* A soft light sweeping over "Using tools…" */
.ui-tclc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tclc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tclc-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tclc-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tclc-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tclc-spin { to { transform: rotate(360deg); } }
@keyframes ui-tclc-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tclc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
  .ui-tclc__head { gap: 8px; padding: 0 12px; }
  .ui-tclc__sections { padding: 12px 12px 12px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-tclc__head { min-height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tclc *,
  .ui-tclc-group *,
  .ui-tclc *::after,
  .ui-tclc-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tclc__shine::after { display: none; }
  .ui-tclc__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tclc,
:where(.dark, [data-theme="dark"]) .ui-tclc-group {
  --ui-tclc-card: #1c1c1e;
  --ui-tclc-strong: var(--aui-ink, #ffffff);
  --ui-tclc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tclc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tclc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tclc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tclc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tclc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tclc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-tclc-code: #212123;
  --ui-tclc-accent: var(--aui-blue, #4fb0fe);
  --ui-tclc-red: var(--aui-danger, #ff8a7a);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 7%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 18%, transparent);
  --ui-tclc-key: rgba(255, 255, 255, 0.9);
  --ui-tclc-str: var(--aui-cyan, #5cc6ee);
  --ui-tclc-num: var(--aui-orange, #f2a15c);
  --ui-tclc-lit: #cfaff5;
  --ui-tclc-shine: #ffffff;
  --ui-tclc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tclc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`,$y=({events:p,loading:x=!1,isRunning:D=!1,showThinking:k=!0,onApprove:B})=>{const I=R.useMemo(()=>qy(p),[p]);if(x&&p.length===0)return s.jsxs("div",{"aria-busy":"true","aria-label":"Loading conversation",style:{maxWidth:740,width:"100%",margin:"0 auto",display:"flex",flexDirection:"column",gap:18},children:[s.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:s.jsx(Di,{width:"42%",height:38,radius:14})}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[s.jsx(Di,{width:"88%",height:14}),s.jsx(Di,{width:"76%",height:14}),s.jsx(Di,{width:"64%",height:14})]}),s.jsx(Di,{width:"100%",height:42,radius:10}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[s.jsx(Di,{width:"92%",height:14}),s.jsx(Di,{width:"70%",height:14})]})]});const z=I[I.length-1],c=(z==null?void 0:z.type)==="tool_group"&&z.tools.some(_=>_.tool_status==="running"),f=(z==null?void 0:z.type)==="event"&&z.event.kind==="approval_request",m=k&&D&&!c&&!f;return s.jsxs("div",{style:{maxWidth:740,width:"100%",margin:"0 auto",display:"flex",flexDirection:"column",gap:16},children:[I.map((_,h)=>{if(_.type==="tool_group"){if(_.tools.length===1){const l=_.tools[0];return s.jsx(c0,{tool:l},`tc_${l.tool_id||h}`)}const A=_.tools.some(l=>l.tool_status==="running"),b=_.tools.some(l=>l.tool_status==="error");return s.jsx(Ny,{label:Wy(_.tools),runningLabel:"Working…",defaultOpen:A||b,children:_.tools.map((l,d)=>s.jsx(c0,{tool:l},`${l.tool_id||d}`))},`tg_${h}`)}const v=_.event;if(v.kind==="user")return s.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:s.jsx("div",{className:"user-bubble",children:v.content})},`u_${v.index}_${h}`);if(v.kind==="approval_request")return s.jsx(Iy,{event:v,events:p,onApprove:B},v.approval_id||`apr_${h}`);if(v.kind==="approval_resolved")return null;if(v.kind==="error")return s.jsx("div",{style:{alignSelf:"flex-start",maxWidth:"100%"},children:s.jsx(Qe,{tone:"danger",style:{whiteSpace:"pre-wrap",padding:"6px 10px",height:"auto"},children:v.content})},`err_${h}`);if(v.kind==="status")return s.jsx("div",{style:{fontSize:12,color:"var(--muted)"},children:v.content},`st_${h}`);const w=v.content||"";return s.jsxs("div",{"data-ui-message":!0,style:{display:"flex",flexDirection:"column",gap:6},children:[s.jsx($0,{content:w}),s.jsx(Cy,{text:w,actions:["copy"]})]},`a_${v.index}_${h}`)}),m&&s.jsx("div",{children:s.jsx(Ay,{phases:["Running agent","Streaming output"],size:"sm",variant:"pill"})})]})},c0=({tool:p})=>{const x=Fy(p.tool_status),D=p.tool_name||"tool",k=Z0(D,p.parsedArgs,x);return s.jsx(Ry,{name:D,summary:k,icon:Vy(D),status:x,args:p.parsedArgs,result:p.mergedOutput,error:p.parsedError,startedAt:x==="running"&&p.timestamp?p.timestamp*1e3:void 0})},Iy=({event:p,events:x,onApprove:D})=>{const k=x.find(v=>v.kind==="approval_resolved"&&v.approval_id===p.approval_id),[B,I]=R.useState(null),z=(k==null?void 0:k.approved)!==void 0?k.approved:B,c=z===null?"pending":z?"approved":"denied",f=X0(p.tool_args),m=[];if(f&&typeof f=="object")for(const[v,w]of Object.entries(f).slice(0,5))m.push({label:v,value:typeof w=="string"?w:JSON.stringify(w)});else typeof f=="string"&&f&&m.push({label:"Arguments",value:f});const _=p.tool_name||"tool",h=/bash|exec|command|shell|delete|remove|write|rm/i.test(_)?"high":"medium";return s.jsx(my,{title:`Approve ${_}`,description:Z0(_,f,"running"),risk:h,details:m.length>0?m:void 0,status:c,allowAlways:!1,actions:"card",label:"Human approval required",onApprove:async()=>{p.approval_id&&(I(!0),await D(p.approval_id,!0))},onDeny:async()=>{p.approval_id&&(I(!1),await D(p.approval_id,!1))}})};function qy(p){const x=[],D=new Map;let k=null;for(const B of p){if(B.kind==="tool_call"){const I=(B.tool_name||"").toLowerCase();if(I==="tool_result"||I==="tool_output"){const _=B.tool_id&&D.get(B.tool_id)||k,h=u0(B.tool_output||B.content);if(_&&h!==void 0){_.mergedOutput=h,B.tool_status==="error"?(_.tool_status="error",_.parsedError=typeof h=="string"?h:JSON.stringify(h)):_.tool_status==="running"&&(_.tool_status="success");continue}}const z=X0(B.tool_args),c=u0(B.tool_output),f={...B,parsedArgs:z,mergedOutput:c,parsedError:B.tool_status==="error"&&typeof c=="string"?c:void 0};B.tool_id&&D.set(B.tool_id,f),k=f;const m=x[x.length-1];m&&m.type==="tool_group"?m.tools.push(f):x.push({type:"tool_group",tools:[f]});continue}B.kind!=="thinking_summary"&&x.push({type:"event",event:B})}return x}function X0(p){if(!p)return;const x=p.trim();if(x)try{const D=JSON.parse(x);return D&&typeof D=="object"&&!Array.isArray(D)?D:x}catch{return x}}function u0(p){if(!p)return;const x=p.trim();if(x)try{return JSON.parse(x)}catch{return x}}function Fy(p){return p==="error"?"error":p==="success"?"success":"running"}function Vy(p){const x=p.toLowerCase();return/read|view|open|file|cat/.test(x)?s.jsx(er,{size:14}):/edit|write|patch|replace/.test(x)?s.jsx(k1,{size:14}):/run|cmd|bash|exec|shell|command|terminal/.test(x)?s.jsx(O0,{size:14}):/find|grep|search|list/.test(x)?s.jsx(Go,{size:14}):/web|url|fetch|browser|tavily/.test(x)?s.jsx(B1,{size:14}):s.jsx(yb,{size:14})}function Z0(p,x,D){if(!x)return D==="running"?void 0:p;if(typeof x=="string")return x.length>72?x.slice(0,69)+"…":x;const k=["CommandLine","command","cmd","AbsolutePath","TargetFile","Path","path","query","SearchPath","url"];for(const B of k){const I=x[B];if(typeof I=="string"&&I.trim()){const z=I.trim();return z.length>72?z.slice(0,69)+"…":z}}}function Wy(p){const x=p.length;return p.every(B=>/read|view|list|find|grep|search/i.test(B.tool_name||""))?`Inspected ${x} steps`:p.every(B=>/run|cmd|bash|exec|command|shell/i.test(B.tool_name||""))?`Ran ${x} commands`:`Worked through ${x} tool calls`}const Py=({open:p,onClose:x,sourceHarness:D,sourceSessionId:k,sourceScope:B,harnesses:I,scopes:z,roots:c,defaultRootId:f,onSubmit:m})=>{var W,G,$;const _=I.filter(V=>V.id!==D&&V.installed),[h,v]=R.useState(((W=_[0])==null?void 0:W.id)||"codex"),[w,A]=R.useState(((G=z[0])==null?void 0:G.name)||"wsl"),[b,l]=R.useState(f||(($=c[0])==null?void 0:$.id)||""),[d,o]=R.useState("review"),[u,g]=R.useState("Review recent changes and verify edge cases."),[j,E]=R.useState(!1);R.useEffect(()=>{f&&l(f)},[f]);const S=async V=>{V==null||V.preventDefault(),E(!0);try{await m({target_harness:h,target_scope:w,root_id:b,mode:d,instruction:u}),x()}finally{E(!1)}},y=I.map(V=>({value:V.id,label:V.name,description:V.installed?`Tier ${V.tier}`:"Not detected on host"})),M=z.map(V=>({value:V.name,label:V.display_name||V.name,description:V.os})),q=c.map(V=>({value:V.id,label:V.name,description:`${V.mode.toUpperCase()} · ${V.path}`}));return s.jsx(Ju,{open:p,onOpenChange:V=>{V||x()},title:"Cross-Harness Handoff",description:s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:["Transfers context & live Git diff from ",s.jsx(Qe,{tone:"purple",children:D}),s.jsx("span",{className:"mono",children:k.slice(0,8)}),s.jsx(Qe,{children:B})]}),footer:s.jsxs(s.Fragment,{children:[s.jsx(ot,{type:"button",variant:"ghost",onClick:x,children:"Cancel"}),s.jsx(ot,{type:"submit",form:"handoff-form",variant:"primary",loading:j,children:"Run Handoff"})]}),children:s.jsxs("form",{id:"handoff-form",onSubmit:S,style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[s.jsx(Si,{label:"Target Harness",options:y,value:h,onChange:V=>v(V)}),s.jsx(Si,{label:"Target Scope",options:M,value:w,onChange:V=>A(V)})]}),s.jsx(Si,{label:"Workspace Root",options:q,value:b,onChange:V=>l(V)}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[s.jsx("span",{style:{fontSize:12,fontWeight:500,color:"var(--text-2)"},children:"Handoff Mode"}),s.jsx(ed,{"aria-label":"Handoff Mode",value:d,onChange:V=>o(V),options:[{value:"review",label:"Review & Critique"},{value:"continue",label:"Continue Coding"}]})]}),s.jsxs("div",{children:[s.jsx("label",{htmlFor:"handoff-instruction",style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:5},children:"Instruction"}),s.jsx("textarea",{id:"handoff-instruction",className:"textarea",rows:3,style:{width:"100%",resize:"vertical"},value:u,onChange:V=>g(V.target.value)})]})]})})},ai=(p,x=14)=>s.jsx("svg",{width:x,height:x,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:p}),Gy={read:ai(s.jsxs(s.Fragment,{children:[s.jsx("path",{d:"M4 1.75h5.25L12 4.5v9.75H4z"}),s.jsx("path",{d:"M9 1.75V4.75h3M6.25 8h3.5M6.25 10.5h3.5"})]}),12),search:ai(s.jsxs(s.Fragment,{children:[s.jsx("circle",{cx:"7.25",cy:"7.25",r:"4.25"}),s.jsx("path",{d:"m10.5 10.5 3.25 3.25"})]}),12),edit:ai(s.jsxs(s.Fragment,{children:[s.jsx("path",{d:"M10.75 2.75 13.25 5.25 6 12.5H3.5V10z"}),s.jsx("path",{d:"m9.25 4.25 2.5 2.5"})]}),12),run:ai(s.jsxs(s.Fragment,{children:[s.jsx("rect",{x:"1.75",y:"2.75",width:"12.5",height:"10.5",rx:"2"}),s.jsx("path",{d:"m4.75 6.25 2 1.75-2 1.75M8.5 10h2.75"})]}),12),think:ai(s.jsx("path",{d:"M8 1.75c.4 3.1 1.6 4.4 4.75 4.75-3.15.35-4.35 1.65-4.75 4.75-.4-3.1-1.6-4.4-4.75-4.75C6.4 6.15 7.6 4.85 8 1.75z"}),12),web:ai(s.jsxs(s.Fragment,{children:[s.jsx("circle",{cx:"8",cy:"8",r:"6.25"}),s.jsx("path",{d:"M1.75 8h12.5M8 1.75c1.75 1.9 2.6 4 2.6 6.25S9.75 12.35 8 14.25C6.25 12.35 5.4 10.25 5.4 8S6.25 3.65 8 1.75z"})]}),12)},d0={read:"Read",search:"Search",edit:"Edit",run:"Terminal",think:"Thinking",web:"Web"},Ky=()=>ai(s.jsx("path",{d:"m5 3 3 3 3-3M5 13l3-3 3 3"}),12),Yy=()=>ai(s.jsx("path",{d:"M6 4v8M10 4v8"}),11),Xy=()=>ai(s.jsx("path",{d:"M5.5 3.75v8.5L12 8z"}),11),Lu=()=>ai(s.jsx("path",{d:"m5 5 6 6M11 5l-6 6"}),11),Zy=()=>ai(s.jsx("path",{d:"m3.75 8.25 2.75 2.75 5.75-6"}),11),Qy=()=>ai(s.jsxs(s.Fragment,{children:[s.jsx("path",{d:"M7.13 2.5a1 1 0 0 1 1.74 0l5.5 9.75a1 1 0 0 1-.87 1.5H2.5a1 1 0 0 1-.87-1.5z"}),s.jsx("path",{d:"M8 6.25v3M8 11.5v.25"})]}),11),Jy=()=>ai(s.jsx("path",{d:"M5.5 10.5 10.75 5.25M6 5h4.75v4.75"}),12),e2=()=>ai(s.jsx("path",{d:"M3.25 8a4.75 4.75 0 1 0 1.4-3.35M3.25 2.75v2.5h2.5"}),12),Ou=p=>{const x=Math.max(0,Math.floor(p/1e3)),D=Math.floor(x/3600),k=Math.floor(x%3600/60),B=I=>String(I).padStart(2,"0");return D?`${D}:${B(k)}:${B(x%60)}`:`${k}:${B(x%60)}`},en=p=>{const x=Math.max(0,Math.floor(p/1e3));return x<60?`${x}s`:`${Math.floor(x/60)}m ${String(x%60).padStart(2,"0")}s`},Xr=p=>p<1e4?`${(Math.max(0,p)/1e3).toFixed(1)}s`:en(p),h0=p=>p>0&&p<.001?"<$0.001":p<1?`$${p.toFixed(3)}`:`$${p.toFixed(2)}`,f0=new Intl.NumberFormat("en-US"),Zr={idle:"Idle",running:"Running",waiting:"Needs you",paused:"Paused",finished:"Finished",failed:"Failed",cancelled:"Cancelled"};function p0({id:p,className:x,children:D}){const k=R.useRef({id:p,node:D}),[B,I]=R.useState(null);return k.current.id!==p&&(B==null?void 0:B.id)!==k.current.id&&I(k.current),R.useLayoutEffect(()=>{k.current={id:p,node:D}}),s.jsxs("span",{className:["ui-agmc__roll",x].filter(Boolean).join(" "),children:[B&&s.jsx("span",{className:"ui-agmc__roll-layer","data-leaving":"","aria-hidden":"true",onAnimationEnd:z=>z.target===z.currentTarget&&I(null),children:B.node},`out-${B.id}`),s.jsx("span",{className:"ui-agmc__roll-layer","data-coming":B?"":void 0,children:D},p)]})}function zu({id:p,className:x,children:D}){const k=R.useRef({id:p,node:D}),[B,I]=R.useState(null);k.current.id!==p&&(B==null?void 0:B.id)!==k.current.id&&I(k.current),R.useLayoutEffect(()=>{k.current={id:p,node:D}});const z=R.useRef(null),[c,f]=R.useState();return R.useLayoutEffect(()=>{var _;const m=(_=z.current)==null?void 0:_.offsetWidth;m!=null&&m!==c&&f(m)}),s.jsxs("span",{className:["ui-agmc__morph",x].filter(Boolean).join(" "),style:{width:c},children:[B&&s.jsx("span",{className:"ui-agmc__morph-layer","data-leaving":"","aria-hidden":"true",inert:!0,onAnimationEnd:m=>m.target===m.currentTarget&&I(null),children:B.node},`out-${B.id}`),s.jsx("span",{ref:z,className:"ui-agmc__morph-layer","data-coming":B?"":void 0,children:D},p)]})}function t2({state:p="idle",agent:x={name:"Agent"},steps:D=[],current:k,since:B,until:I,pausedFor:z=0,cost:c,ask:f,outcome:m,error:_,defaultFolded:h=!1,onPause:v,onResume:w,onCancel:A,onAllow:b,onDecline:l,onRetry:d,onOpenLog:o,className:u}){const g=R.useId(),[j,E]=R.useState(h),S=R.useRef(null),y=R.useRef(null),M=R.useRef(!1);R.useEffect(()=>{var se;M.current&&(M.current=!1,(se=(j?S:y).current)==null||se.focus())},[j]);const q=se=>{M.current=!0,E(se)},[W,G]=R.useState(null),[$,V]=R.useState(null),ee=W??($==null?void 0:$.id)??null,te=R.useRef(null),re=R.useRef(null),Y=(se,we)=>V(je=>(je==null?void 0:je.id)===se?null:{id:se,from:we}),T=se=>{var je,Re;const we=$==null?void 0:$.id;V(null),we&&((Re=(je=te.current)==null?void 0:je.querySelector(`[data-id="${CSS.escape(we)}"] .ui-agmc__step-hit`))==null||Re.focus())};R.useEffect(()=>{var we,je;if(!$)return;(je=(we=re.current)==null?void 0:we.querySelector(".ui-agmc__info-close"))==null||je.focus({preventScroll:!0});const se=Re=>{var Be,Me;const Ke=Re.target;!((Be=re.current)!=null&&Be.contains(Ke))&&!((Me=Ke.closest)!=null&&Me.call(Ke,".ui-agmc__step, .ui-agmc__strip .ui-agmc__seg"))&&V(null)};return document.addEventListener("pointerdown",se),()=>document.removeEventListener("pointerdown",se)},[$==null?void 0:$.id]),R.useLayoutEffect(()=>{const se=te.current,we=re.current;if(!$||!se||!we)return;const je=$.from==="row"?se.querySelector(`[data-id="${CSS.escape($.id)}"]`):se.querySelector(".ui-agmc__strip-wrap");je&&(we.style.top=`${je.getBoundingClientRect().bottom-se.getBoundingClientRect().top+6}px`)});const O=R.useRef(null),F=R.useRef(0);R.useEffect(()=>()=>window.clearTimeout(F.current),[]);const Z=(se,we=!1)=>({onPointerEnter:()=>{window.clearTimeout(F.current),G(se);const je=O.current,Re=we?je==null?void 0:je.querySelector(`[data-id="${CSS.escape(se)}"]`):null;je&&Re&&(Re.offsetTop<je.scrollTop||Re.offsetTop+Re.offsetHeight>je.scrollTop+je.clientHeight)&&je.scrollTo({top:Re.offsetTop-je.clientHeight/2+Re.offsetHeight/2,behavior:"smooth"})},onPointerLeave:()=>{window.clearTimeout(F.current),F.current=window.setTimeout(()=>G(je=>je===se?null:je),70)}}),[ae,L]=R.useState({top:!1,bottom:!1}),J=()=>{const se=O.current;if(!se)return;const we={top:se.scrollTop>2,bottom:se.scrollTop+se.clientHeight<se.scrollHeight-2};L(je=>je.top===we.top&&je.bottom===we.bottom?je:we)},K=p==="running"||p==="waiting",[U,N]=R.useState(()=>Date.now());R.useEffect(()=>{if(!K)return;const se=window.setInterval(()=>N(Date.now()),100);return()=>window.clearInterval(se)},[K]);const oe=R.useRef(U);K&&(oe.current=U);const X=K?U:oe.current,ce=B?Math.max(0,(I??X)-B-z):0,P=se=>{p!=="waiting"||se.target!==se.currentTarget||(se.key==="Enter"&&b?(se.preventDefault(),b()):se.key==="Escape"&&l&&(se.preventDefault(),l()))},fe=D.find(se=>se.state==="running"),ue=Math.min(D.length,D.filter(se=>se.state!=="queued").length),xe=k??(fe?{label:fe.label,kind:fe.kind,icon:fe.icon}:void 0),_e=se=>(se==null?void 0:se.icon)??Gy[(se==null?void 0:se.kind)??"think"],Ee=se=>se.state==="running"?se.since?Math.max(0,X-se.since):0:se.took??0,Ve=m&&(m.added!=null||m.removed!=null),Je=`${x.name}: ${Zr[p]}${p==="running"&&xe?` – ${xe.label}`:""}${p==="waiting"&&f?` – ${f.title}`:""}`,He=D.filter(se=>se.state!=="queued"),it=He.reduce((se,we)=>se+Math.max(Ee(we),1),0),We=He.filter(se=>se.state!=="running").reverse(),Oe=$?He.find(se=>se.id===$.id):void 0,Ce=Oe?Oe.since!=null&&B!=null?Math.max(0,Oe.since-B):He.slice(0,He.indexOf(Oe)).reduce((se,we)=>se+Ee(we),0):0;R.useEffect(()=>{$&&!Oe&&V(null)},[$,Oe]),R.useEffect(J,[We.length,j]);const Ue=[],dt=new Map,rt=(se,we,je,Re)=>{const Ke=R.isValidElement(we.icon)?we.icon.type:we.icon??`kind-${we.kind??"think"}`,Be=dt.get(Ke);if(Be!=null){Ue[Be]={...Ue[Be],live:Re??Ue[Be].live,tip:je};return}dt.set(Ke,Ue.length),Ue.push({id:se,icon:_e(we),live:Re,tip:je})};He.forEach(se=>rt(se.id,se,{title:se.label,sub:[se.tool??d0[se.kind??"think"],se.state==="failed"?"Failed":Xr(Ee(se))].join(" · ")},se.state==="running"&&p==="running"?"run":void 0)),p==="waiting"&&(f!=null&&f.icon)&&rt("ask",{icon:f.icon},{title:f.title,sub:"Waiting on you"},"ask");const ye=Ue.slice(-4),ke=(se,we)=>s.jsxs("span",{className:se,"aria-hidden":"true",children:[He.map(je=>s.jsx("span",{className:"ui-agmc__seg","data-state":je.state,"data-hot":ee===je.id?"":void 0,style:{flexGrow:Math.max(Ee(je),1)/it},title:`${je.label} · ${Xr(Ee(je))}`,...Z(je.id,!0),onClick:()=>Y(je.id,"bar")},je.id)),p==="waiting"&&s.jsx("span",{className:"ui-agmc__seg","data-state":"waiting"})]}),Ae=p==="running"&&xe?{id:`r-${xe.label}`,node:s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"ui-agmc__tile",children:_e(xe)}),s.jsx("span",{className:"ui-agmc__task ui-agmc__shine",children:xe.label})]})}:p==="waiting"?{id:`w-${(f==null?void 0:f.title)??""}-${(f==null?void 0:f.command)??""}`,node:s.jsxs(s.Fragment,{children:[(f==null?void 0:f.icon)&&s.jsx("span",{className:"ui-agmc__tile",children:f.icon}),s.jsx("span",{className:"ui-agmc__task",children:(f==null?void 0:f.title)??"Waiting on you"}),(f==null?void 0:f.command)&&s.jsx("code",{className:"ui-agmc__code",title:f.command,children:f.command})]})}:p==="paused"?{id:"p",node:s.jsxs("span",{className:"ui-agmc__task ui-agmc__task--quiet",children:["Paused",xe?` · ${xe.label}`:""]})}:p==="finished"?{id:"f",node:s.jsxs(s.Fragment,{children:[s.jsxs("span",{className:"ui-agmc__task",children:["Finished in ",en(ce)]}),Ve&&s.jsxs("span",{className:"ui-agmc__diff",children:[s.jsxs("span",{className:"ui-agmc__add",children:["+",f0.format(m.added??0)]}),s.jsxs("span",{className:"ui-agmc__del",children:["−",f0.format(m.removed??0)]})]}),(m==null?void 0:m.files)!=null&&s.jsx("span",{className:"ui-agmc__note",children:m.files===1?"1 file":`${m.files} files`}),(m==null?void 0:m.note)&&s.jsx("span",{className:"ui-agmc__note",children:m.note})]})}:p==="failed"?{id:`x-${_??""}`,node:s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"ui-agmc__flag","aria-hidden":"true"}),s.jsx("span",{className:"ui-agmc__task",children:_??"Something went wrong"})]})}:p==="cancelled"?{id:"c",node:s.jsxs("span",{className:"ui-agmc__task ui-agmc__task--quiet",children:["Cancelled after ",en(ce)]})}:{id:"i",node:s.jsx("span",{className:"ui-agmc__task ui-agmc__task--quiet",children:"No task yet"})},De=x.mark??x.name.trim().slice(0,1).toUpperCase(),st=B!=null&&(p==="running"||p==="paused"||p==="waiting"||p==="failed");return s.jsxs("div",{className:["ui-agmc",u].filter(Boolean).join(" "),"data-status":p,"data-folded":j?"":void 0,"data-pointing":ee?"":void 0,onKeyDown:se=>{se.key==="Escape"&&$&&(se.stopPropagation(),T())},children:[s.jsx("style",{href:"ui-agent-monitor-clean",precedence:"default",children:i2}),j?s.jsxs("button",{ref:S,type:"button",className:"ui-agmc__icon",title:Je,"aria-label":`${Je} – open`,"aria-expanded":!1,"aria-controls":g,onClick:()=>q(!1),children:[s.jsx("span",{className:"ui-agmc__face","aria-hidden":"true",children:De}),s.jsx("span",{className:"ui-agmc__icon-name",children:x.name}),ye.length>0&&s.jsxs("span",{className:"ui-agmc__tools","aria-hidden":"true",children:[Ue.length>ye.length&&s.jsxs("span",{className:"ui-agmc__tools-more",children:["+",Ue.length-ye.length]}),ye.map(se=>s.jsxs("span",{className:"ui-agmc__tool","data-live":se.live,children:[se.icon,s.jsxs("span",{className:"ui-agmc__tip",children:[s.jsx("span",{className:"ui-agmc__tip-title",children:se.tip.title}),se.tip.sub&&s.jsx("span",{className:"ui-agmc__tip-sub",children:se.tip.sub})]})]},se.id))]}),s.jsx(zu,{id:p==="running"||p==="paused"?"clock":p,className:"ui-agmc__icon-end",children:p==="finished"?s.jsxs("span",{className:"ui-agmc__done-tag","data-tone":"done",children:[s.jsx(Zy,{}),en(ce)]}):p==="waiting"?s.jsxs("span",{className:"ui-agmc__done-tag","data-tone":"ask",children:[s.jsx(Qy,{}),Zr[p]]}):p==="failed"?s.jsxs("span",{className:"ui-agmc__done-tag","data-tone":"fail",children:[s.jsx(Lu,{}),Zr[p]]}):s.jsx("span",{className:["ui-agmc__icon-meta",p==="running"?"ui-agmc__shine":""].filter(Boolean).join(" "),"data-status":p,children:p==="running"||p==="paused"?Ou(ce):Zr[p]})})]}):s.jsxs("section",{ref:te,id:g,className:"ui-agmc__card","aria-label":Je,tabIndex:p==="waiting"?0:void 0,onKeyDown:P,children:[s.jsxs("div",{className:"ui-agmc__top",children:[s.jsx("span",{className:"ui-agmc__face","aria-hidden":"true",children:De}),s.jsxs("span",{className:"ui-agmc__who",children:[s.jsx("span",{className:"ui-agmc__name",children:x.name}),x.role&&s.jsx("span",{className:"ui-agmc__role",children:x.role})]}),c!=null&&p!=="idle"&&s.jsx("span",{className:"ui-agmc__cost","data-live":K?"":void 0,"aria-label":`Cost so far ${h0(c)}`,children:h0(c)}),s.jsxs("span",{className:"ui-agmc__state","data-status":p,children:[s.jsx("span",{className:"ui-agmc__dot"}),s.jsx(p0,{id:p,children:Zr[p]})]}),s.jsx("button",{ref:y,type:"button",className:"ui-agmc__fold","aria-label":"Fold away",title:"Fold away","aria-expanded":!0,"aria-controls":g,onClick:()=>q(!0),children:s.jsx(Ky,{})})]}),s.jsxs("div",{className:"ui-agmc__well","data-status":p,children:[s.jsx(p0,{id:Ae.id,className:"ui-agmc__well-line",children:Ae.node}),st&&s.jsx("span",{className:"ui-agmc__clock","aria-label":`Running for ${en(ce)}`,children:Ou(ce)})]}),He.length>0&&s.jsx("div",{className:"ui-agmc__strip-wrap",role:"img","aria-label":He.map(se=>`${se.label}, ${Xr(Ee(se))}`).join("; "),children:ke("ui-agmc__strip")}),We.length>0&&s.jsx("ol",{ref:O,className:"ui-agmc__steps",style:{"--ui-agmc-shown":Math.min(We.length,3)},"data-fade-top":ae.top?"":void 0,"data-fade-bottom":ae.bottom?"":void 0,tabIndex:We.length>3?0:void 0,"aria-label":We.length>3?"Finished steps":void 0,onScroll:J,children:We.map(se=>s.jsxs("li",{className:"ui-agmc__step","data-id":se.id,"data-state":se.state,"data-hot":ee===se.id?"":void 0,...Z(se.id),children:[s.jsx("button",{type:"button",className:"ui-agmc__step-hit","aria-label":`${se.label} – details`,"aria-expanded":($==null?void 0:$.id)===se.id,onClick:()=>Y(se.id,"row")}),s.jsx("span",{className:"ui-agmc__step-icon",children:_e(se)}),s.jsx("span",{className:"ui-agmc__step-label",title:se.label,children:se.label}),s.jsx("span",{className:"ui-agmc__step-time",children:se.state==="failed"?"Failed":Xr(Ee(se))})]},se.id))}),Oe&&s.jsxs("div",{ref:re,className:"ui-agmc__info",role:"dialog","aria-label":Oe.label,"data-state":Oe.state,children:[s.jsxs("div",{className:"ui-agmc__info-head",children:[s.jsx("span",{className:"ui-agmc__tile",children:_e(Oe)}),s.jsxs("span",{className:"ui-agmc__info-title",children:[s.jsx("span",{className:"ui-agmc__info-label",children:Oe.label}),s.jsx("span",{className:"ui-agmc__info-sub",children:Oe.tool??d0[Oe.kind??"think"]})]}),s.jsx("button",{type:"button",className:"ui-agmc__info-close","aria-label":"Close",onClick:()=>T(),children:s.jsx(Lu,{})})]}),s.jsxs("dl",{className:"ui-agmc__info-facts",children:[s.jsxs("div",{children:[s.jsx("dt",{children:"Started"}),s.jsxs("dd",{children:["+",Ou(Ce)]})]}),s.jsxs("div",{children:[s.jsx("dt",{children:"Took"}),s.jsx("dd",{children:Xr(Ee(Oe))})]}),s.jsxs("div",{children:[s.jsx("dt",{children:"Share"}),s.jsxs("dd",{children:[Math.max(1,Math.round(Math.max(Ee(Oe),1)/it*100)),"%"]})]}),s.jsxs("div",{children:[s.jsx("dt",{children:"State"}),s.jsx("dd",{"data-state":Oe.state,children:Oe.state==="running"?"Running":Oe.state==="failed"?"Failed":"Done"})]})]}),Oe.detail&&s.jsx("p",{className:"ui-agmc__info-detail",children:Oe.detail}),Oe.output&&s.jsx("code",{className:"ui-agmc__info-output",title:Oe.output,children:Oe.output})]},Oe.id),s.jsxs("div",{className:"ui-agmc__foot",children:[s.jsx(zu,{id:p==="waiting"?"answer":p==="failed"&&d?"retry":p==="running"||p==="paused"?"steer":"none",className:"ui-agmc__controls",children:p==="waiting"?s.jsxs(s.Fragment,{children:[l&&s.jsxs("button",{type:"button",className:"ui-agmc__btn",onClick:l,children:["Decline ",s.jsx("kbd",{children:"Esc"})]}),b&&s.jsxs("button",{type:"button",className:"ui-agmc__btn ui-agmc__btn--go",onClick:b,children:["Allow ",s.jsx("kbd",{children:"⏎"})]})]}):p==="failed"&&d?s.jsxs("button",{type:"button",className:"ui-agmc__btn ui-agmc__btn--go",onClick:d,children:[s.jsx(e2,{})," Try again"]}):(p==="running"||p==="paused")&&(v||w||A)&&s.jsxs("span",{className:"ui-agmc__group",children:[(p==="running"?v:w)&&s.jsx("button",{type:"button",className:"ui-agmc__seg-btn",onClick:p==="running"?v:w,children:s.jsxs(zu,{id:p,className:"ui-agmc__seg-label",children:[p==="running"?s.jsx(Yy,{}):s.jsx(Xy,{}),p==="running"?"Pause":"Resume"]})}),A&&s.jsxs("button",{type:"button",className:"ui-agmc__seg-btn",onClick:A,children:[s.jsx(Lu,{})," Cancel"]})]})}),s.jsx("span",{className:"ui-agmc__where",children:D.length>0&&p!=="idle"?`${ue}/${D.length}`:""}),o&&s.jsxs("button",{type:"button",className:"ui-agmc__btn ui-agmc__btn--quiet",onClick:o,children:["Log ",s.jsx(Jy,{})]})]})]})]})}const i2=`
/* Colors, sizes and motion as variables – override them on .ui-agmc */
.ui-agmc {
  --ui-agmc-card: #ffffff;
  --ui-agmc-strong: #000000;
  --ui-agmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-agmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-agmc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-agmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-agmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-agmc-edge: var(--aui-border, #efeeee);
  --ui-agmc-lane: var(--aui-subtle, #f4f4f5);
  --ui-agmc-well: var(--aui-subtle, rgba(0, 0, 0, 0.025));
  --ui-agmc-fill: var(--aui-subtle, rgba(0, 0, 0, 0.05));
  --ui-agmc-accent: var(--aui-info, #0070d6);
  --ui-agmc-accent-bg: rgba(0, 96, 226, 0.08);
  --ui-agmc-green: var(--aui-success, #1e8a4f);
  --ui-agmc-green-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 9%, transparent);
  --ui-agmc-red: var(--aui-danger, #c4320a);
  --ui-agmc-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 7%, transparent);
  --ui-agmc-amber: var(--aui-warning, #b25e00);
  --ui-agmc-amber-bg: color-mix(in srgb, var(--aui-amber, #e8b000) 13%, transparent);
  --ui-agmc-shine: rgba(0, 0, 0, 0.22);
  --ui-agmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* The time strip: quiet gray steps, the running one in the accent (as r, g, b) */
  --ui-agmc-seg: rgba(0, 0, 0, 0.08);
  --ui-agmc-live: 0, 96, 226;
  --ui-agmc-hot: rgba(0, 0, 0, 0.3);
  /* Soft, layered – like the cards in Agent Handoff */
  --ui-agmc-lift: 0 10px 6px rgba(0, 0, 0, 0.02), 0 5px 5px rgba(0, 0, 0, 0.03), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-agmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-agmc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  position: relative;
  display: inline-block;
  max-width: 100%;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-agmc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-agmc *, .ui-agmc *::before, .ui-agmc *::after { box-sizing: border-box; }
:where(.ui-agmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
.ui-agmc :is(button, .ui-agmc__card, .ui-agmc__steps):focus-visible { outline: 2px solid var(--ui-agmc-focus); outline-offset: 2px; }
.ui-agmc :is(ol, ul) { margin: 0; padding: 0; list-style: none; }

/* ----- The card ----- */
.ui-agmc__card {
  position: relative;
  display: grid;
  gap: 10px;
  width: 340px;
  max-width: 100%;
  padding: 14px 14px 10px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--aui-surface, var(--ui-agmc-card));
  box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-agmc-edge), var(--ui-agmc-lift));
  transform-origin: 22px 22px;
  animation: ui-agmc-open 340ms var(--ui-agmc-ease) both;
  transition: box-shadow 300ms ease;
}
.ui-agmc__top { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-agmc__face { display: grid; flex: none; place-items: center; width: 26px; height: 26px; border-radius: 7px; background: var(--ui-agmc-card); box-shadow: var(--ui-agmc-shadow); font-size: 11px; font-weight: 500; color: var(--ui-agmc-ink); }
.ui-agmc__face > svg { width: 14px; height: 14px; }
.ui-agmc__face > img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
.ui-agmc__who { display: grid; flex: 1; min-width: 3em; }
.ui-agmc__name { overflow: hidden; font-weight: 500; line-height: 16px; color: var(--aui-ink, var(--ui-agmc-strong)); white-space: nowrap; text-overflow: ellipsis; }
.ui-agmc__role { overflow: hidden; font-size: 11px; line-height: 14px; color: var(--ui-agmc-muted); white-space: nowrap; text-overflow: ellipsis; }
.ui-agmc__cost { animation: ui-agmc-morph-in 380ms var(--ui-agmc-ease) both; flex: none; font-size: 11px; line-height: 14px; font-variant-numeric: tabular-nums; color: var(--ui-agmc-muted); }
.ui-agmc__cost[data-live] { background: linear-gradient(90deg, var(--ui-agmc-ink) 0%, var(--ui-agmc-ink) 38%, var(--ui-agmc-shine) 50%, var(--ui-agmc-ink) 62%, var(--ui-agmc-ink) 100%) 0 0 / 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: ui-agmc-shine 1500ms linear infinite; }
/* The state, as a small tag: blue while it runs, amber when it needs you, green finished, red failed */
.ui-agmc__state { display: inline-flex; flex: none; align-items: center; gap: 5px; height: 18px; padding: 0 6px; overflow: hidden; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); background: var(--ui-agmc-well); font-size: 11px; font-weight: 500; line-height: 18px; color: var(--ui-agmc-muted); transition: background-color 300ms ease, color 300ms ease; }
.ui-agmc__dot { flex: none; width: 6px; height: 6px; border-radius: 2px; background: currentColor; opacity: 0.55; }
.ui-agmc__state:is([data-status="running"], [data-status="waiting"]) .ui-agmc__dot { opacity: 1; animation: ui-agmc-breathe 1400ms ease-in-out infinite; }
.ui-agmc__state .ui-agmc__roll { flex: none; height: 18px; }
.ui-agmc__state[data-status="running"] { background: var(--ui-agmc-accent-bg); color: var(--ui-agmc-accent); }
.ui-agmc__state[data-status="waiting"] { background: var(--ui-agmc-amber-bg); color: var(--ui-agmc-amber); }
.ui-agmc__state[data-status="finished"] { background: var(--ui-agmc-green-bg); color: var(--ui-agmc-green); }
.ui-agmc__state[data-status="failed"] { background: var(--ui-agmc-red-bg); color: var(--ui-agmc-red); }
.ui-agmc__fold { display: grid; flex: none; place-items: center; width: 22px; height: 22px; margin: -2px -4px -2px -2px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-agmc-faint); transition: background-color 150ms ease, color 150ms ease; }
.ui-agmc__fold:hover { background: var(--ui-agmc-fill); color: var(--ui-agmc-ink); }

/* The well: what it's doing now – one line, rolled in whenever it changes */
.ui-agmc__well { display: flex; align-items: center; gap: 8px; min-width: 0; height: 36px; padding: 0 10px 0 6px; border-radius: 8px; background: var(--ui-agmc-lane); font-size: 12px; transition: background-color 300ms ease; }
.ui-agmc__well[data-status="waiting"] { background: var(--ui-agmc-amber-bg); }
.ui-agmc__well:not([data-status="running"]):not(:has(.ui-agmc__tile)) { padding-left: 10px; }
.ui-agmc__roll { display: inline-grid; flex: 1; grid-template-columns: minmax(0, 1fr); align-items: center; min-width: 0; height: 36px; overflow: hidden; }
.ui-agmc__roll-layer { grid-area: 1 / 1; display: flex; align-items: center; gap: 7px; min-width: 0; }
.ui-agmc__roll-layer[data-leaving] { animation: ui-agmc-out 380ms var(--ui-agmc-ease) both; pointer-events: none; }
.ui-agmc__roll-layer[data-coming] { animation: ui-agmc-in 380ms var(--ui-agmc-ease) both; }
.ui-agmc__tile { display: grid; flex: none; place-items: center; width: 24px; height: 24px; border-radius: 6px; background: var(--ui-agmc-card); box-shadow: var(--ui-agmc-shadow); color: var(--ui-agmc-text); }
.ui-agmc__tile > svg { width: 14px; height: 14px; }
.ui-agmc__task { min-width: 0; overflow: hidden; font-weight: 500; color: var(--ui-agmc-ink); white-space: nowrap; text-overflow: ellipsis; }
/* Waiting on you: the title stays whole, the command gives way */
.ui-agmc__well[data-status="waiting"] .ui-agmc__task { flex: none; }
.ui-agmc__task--quiet { font-weight: 400; color: var(--ui-agmc-faint); }
.ui-agmc__flag { flex: none; width: 6px; height: 6px; border-radius: 2px; background: var(--ui-agmc-red); }
.ui-agmc__shine { background: linear-gradient(90deg, var(--ui-agmc-ink) 0%, var(--ui-agmc-ink) 38%, var(--ui-agmc-shine) 50%, var(--ui-agmc-ink) 62%, var(--ui-agmc-ink) 100%) 0 0 / 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: ui-agmc-shine 1500ms linear infinite; }
.ui-agmc__code { flex: 0 1 auto; min-width: 0; overflow: hidden; padding: 0 6px; border-radius: var(--aui-radius-sm, 5px); background: var(--ui-agmc-card); box-shadow: var(--ui-agmc-shadow); font-family: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace); font-size: 11px; line-height: 20px; color: var(--ui-agmc-ink); white-space: nowrap; text-overflow: ellipsis; }
.ui-agmc__diff { display: inline-flex; flex: none; gap: 5px; font-weight: 500; font-variant-numeric: tabular-nums; }
.ui-agmc__add { color: var(--ui-agmc-green); }
.ui-agmc__del { color: var(--ui-agmc-red); }
.ui-agmc__note { flex: none; color: var(--ui-agmc-muted); }
.ui-agmc__clock { animation: ui-agmc-morph-in 380ms var(--ui-agmc-ease) both; flex: none; font-variant-numeric: tabular-nums; color: var(--ui-agmc-muted); }

/* The time strip: a step as wide as it took; the running one grows in the accent with a soft sheen */
.ui-agmc__strip-wrap { margin: 2px 0; }
.ui-agmc__strip { display: flex; gap: 2px; height: 6px; }
.ui-agmc__seg {
  position: relative;
  min-width: 3px;
  border-radius: 3px;
  background: var(--ui-agmc-seg);
  transition: flex-grow 300ms linear, background-color 400ms ease, opacity 200ms ease;
  animation: ui-agmc-grow 420ms var(--ui-agmc-ease) backwards;
}
/* A taller, invisible target, so a 6px bar is easy to point at */
.ui-agmc__strip .ui-agmc__seg::after { content: ""; position: absolute; inset: -7px -1px; }
.ui-agmc__seg[data-state="running"] { background: rgba(var(--ui-agmc-live), 0.28); }
.ui-agmc__seg[data-state="running"]::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.75) 50%, transparent 100%) 0 0 / 50% 100% no-repeat; animation: ui-agmc-sheen 1600ms ease-in-out infinite; }
.ui-agmc__seg[data-state="failed"] { background: repeating-linear-gradient(-45deg, var(--ui-agmc-red-bg) 0 2px, transparent 2px 4px), var(--ui-agmc-seg); }
/* Waiting on you: a short amber step at the end that breathes */
.ui-agmc__seg[data-state="waiting"] { flex: 0 0 12px; background: var(--ui-agmc-amber); opacity: 0.6; animation: ui-agmc-grow 420ms var(--ui-agmc-ease) backwards, ui-agmc-breathe 1600ms ease-in-out infinite; }
.ui-agmc:not([data-status="running"]) .ui-agmc__seg[data-state="running"]::before { animation: none; opacity: 0; }
.ui-agmc[data-status="finished"] .ui-agmc__seg:not([data-state="failed"]) { background: var(--ui-agmc-green-bg); }
/* Paused: the running bar stands still and steps back */
.ui-agmc[data-status="paused"] .ui-agmc__seg[data-state="running"] { opacity: 0.45; }

/* Pointing at a bar or a row: the pair stays, the rest fade back */
.ui-agmc[data-pointing] .ui-agmc__strip .ui-agmc__seg:not([data-hot]),
.ui-agmc[data-pointing] .ui-agmc__step:not([data-hot]) { opacity: 0.35; }
.ui-agmc__strip .ui-agmc__seg[data-hot]:not([data-state="running"]) { background: var(--ui-agmc-hot); }

/* The finished steps, newest first, three rows tall and scrollable: each with its tool's logo – a finished one drops in from the top */
.ui-agmc__steps::-webkit-scrollbar { display: none; }
.ui-agmc__steps[data-fade-top] { --ui-agmc-fade-top: transparent; }
.ui-agmc__steps[data-fade-bottom] { --ui-agmc-fade-bottom: transparent; }
.ui-agmc__steps { position: relative; display: grid; align-content: start; height: calc(var(--ui-agmc-shown, 0) * 26px); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; margin: -2px -6px 0; --ui-agmc-fade-top: #000; --ui-agmc-fade-bottom: #000; -webkit-mask-image: linear-gradient(to bottom, var(--ui-agmc-fade-top), #000 14px, #000 calc(100% - 14px), var(--ui-agmc-fade-bottom)); mask-image: linear-gradient(to bottom, var(--ui-agmc-fade-top), #000 14px, #000 calc(100% - 14px), var(--ui-agmc-fade-bottom)); transition: height 420ms var(--ui-agmc-ease); }
.ui-agmc__step { display: flex; align-items: center; gap: 8px; height: 26px; padding: 0 8px; border-radius: calc(var(--aui-radius-sm, 5px) + 2px); font-size: 12px; cursor: default; transition: opacity 200ms ease, background-color 200ms ease; animation: ui-agmc-drop 460ms var(--ui-agmc-ease) backwards; }
.ui-agmc__step[data-hot] { background: var(--ui-agmc-lane); }
.ui-agmc__step { position: relative; cursor: pointer; }
.ui-agmc__strip .ui-agmc__seg { cursor: pointer; }
/* The whole row is the button; its content sits on top, untouched by it */
.ui-agmc__step-hit { position: absolute; inset: 0; border-radius: inherit; }
.ui-agmc .ui-agmc__step-hit:focus-visible { outline-offset: -2px; }
.ui-agmc__step > :not(.ui-agmc__step-hit) { position: relative; pointer-events: none; }

/* The info card: a step's details, floating under the row or the time strip that was clicked */
.ui-agmc__info { position: absolute; z-index: 2; right: 10px; left: 10px; display: grid; gap: 10px; padding: 12px; border-radius: calc(var(--aui-radius-lg, 10px) + 2px); background: var(--aui-overlay, var(--ui-agmc-card)); box-shadow: var(--aui-shadow-popover, 0 0 0 1px var(--ui-agmc-edge), 0 12px 24px -8px rgba(0, 0, 0, 0.14), 0 4px 8px -4px rgba(0, 0, 0, 0.06)); transform-origin: 50% 0; animation: ui-agmc-pop 260ms var(--ui-agmc-ease) both; }
.ui-agmc__info-head { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ui-agmc__info-title { display: grid; flex: 1; min-width: 0; }
.ui-agmc__info-label { overflow: hidden; font-size: 13px; font-weight: 500; line-height: 18px; color: var(--aui-ink, var(--ui-agmc-strong)); white-space: nowrap; text-overflow: ellipsis; }
.ui-agmc__info-sub { font-size: 11px; line-height: 14px; color: var(--ui-agmc-muted); }
.ui-agmc__info-close { display: grid; flex: none; place-items: center; width: 22px; height: 22px; margin: -2px -4px 0 0; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-agmc-faint); transition: background-color 150ms ease, color 150ms ease; }
.ui-agmc__info-close:hover { background: var(--ui-agmc-fill); color: var(--ui-agmc-ink); }
.ui-agmc__info-facts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; margin: 0; overflow: hidden; border-radius: 8px; background: var(--ui-agmc-line); box-shadow: 0 0 0 1px var(--ui-agmc-line); }
.ui-agmc__info-facts > div { display: grid; gap: 1px; padding: 6px 8px; background: var(--ui-agmc-card); }
.ui-agmc__info-facts dt { font-size: 10.5px; line-height: 14px; color: var(--ui-agmc-muted); }
.ui-agmc__info-facts dd { margin: 0; font-size: 12px; font-weight: 500; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-agmc-ink); }
.ui-agmc__info-facts dd[data-state="failed"] { color: var(--ui-agmc-red); }
.ui-agmc__info-facts dd[data-state="running"] { color: var(--ui-agmc-accent); }
.ui-agmc__info-detail { margin: 0; font-size: 12px; line-height: 18px; color: var(--ui-agmc-text); }
.ui-agmc__info-output { display: block; overflow: hidden; padding: 5px 8px; border-radius: 6px; background: var(--ui-agmc-lane); font-family: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace); font-size: 11px; line-height: 16px; color: var(--ui-agmc-ink); white-space: nowrap; text-overflow: ellipsis; }
.ui-agmc__step-icon { display: grid; flex: none; place-items: center; width: 18px; height: 18px; border-radius: 5px; background: var(--ui-agmc-card); box-shadow: var(--ui-agmc-shadow); color: var(--ui-agmc-muted); }
.ui-agmc__step-icon > svg { width: 11px; height: 11px; }
.ui-agmc__step-label { flex: 1; min-width: 0; overflow: hidden; color: var(--ui-agmc-text); white-space: nowrap; text-overflow: ellipsis; }
.ui-agmc__step-time { flex: none; font-variant-numeric: tabular-nums; color: var(--ui-agmc-faint); }
.ui-agmc__step[data-state="failed"] .ui-agmc__step-time { color: var(--ui-agmc-red); }

/* The controls: small, at the foot */
.ui-agmc__foot { display: flex; align-items: center; gap: 4px; min-height: 28px; margin: 0 -4px; }
.ui-agmc__where { flex: 1; padding-right: 4px; font-size: 11px; font-variant-numeric: tabular-nums; color: var(--ui-agmc-faint); text-align: right; }
/* Swapping content: the old fades and shrinks away, the new fades and grows in, the width eases between them */
.ui-agmc__morph { display: inline-grid; flex: none; align-items: center; transition: width 380ms var(--ui-agmc-ease); }
.ui-agmc__morph-layer { grid-area: 1 / 1; justify-self: start; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
.ui-agmc__morph-layer[data-leaving] { animation: ui-agmc-morph-out 240ms ease both; pointer-events: none; }
.ui-agmc__morph-layer[data-coming] { animation: ui-agmc-morph-in 380ms var(--ui-agmc-ease) both; }
.ui-agmc__icon-end { overflow: hidden; }
.ui-agmc__icon-meta.ui-agmc__shine { color: transparent; }
.ui-agmc__seg-label .ui-agmc__morph-layer > svg { color: var(--ui-agmc-muted); }
.ui-agmc__icon-end .ui-agmc__morph-layer { transform-origin: 0 50%; }
.ui-agmc__controls .ui-agmc__morph-layer { transform-origin: 0 50%; }
/* Pause / Resume and Cancel: two small gray buttons side by side */
.ui-agmc__group { display: inline-flex; gap: 4px; margin-left: 4px; }
.ui-agmc__seg-btn { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 9px 0 7px; border-radius: var(--aui-radius, 7px); background: var(--ui-agmc-lane); font-size: 11.5px; font-weight: 500; color: var(--ui-agmc-text); white-space: nowrap; transition: background-color 150ms ease, box-shadow 150ms ease, color 150ms ease, transform 150ms ease; }
.ui-agmc__seg-btn > svg { color: var(--ui-agmc-muted); }
.ui-agmc__seg-btn:hover { background: var(--ui-agmc-seg); color: var(--ui-agmc-ink); }
.ui-agmc__seg-btn:active { transform: scale(0.96); }
.ui-agmc__btn { display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 8px; border-radius: var(--aui-radius, 7px); font-size: 12px; font-weight: 500; color: var(--ui-agmc-text); white-space: nowrap; transition: background-color 150ms ease, color 150ms ease, transform 150ms ease; }
.ui-agmc__btn:hover { background: var(--ui-agmc-fill); color: var(--ui-agmc-ink); }
.ui-agmc__btn:active { transform: scale(0.97); }
.ui-agmc__btn--go { padding: 0 10px; background: var(--aui-primary, var(--ui-agmc-strong)); color: var(--aui-on-primary, var(--ui-agmc-card)); }
.ui-agmc__btn--go:hover { background: var(--aui-primary, var(--ui-agmc-strong)); color: var(--aui-on-primary, var(--ui-agmc-card)); opacity: 0.86; }
.ui-agmc__btn--quiet { color: var(--ui-agmc-muted); }
.ui-agmc__btn kbd { padding: 0 4px; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); background: var(--ui-agmc-fill); font-family: inherit; font-size: 10px; line-height: 15px; color: var(--ui-agmc-muted); }
.ui-agmc__btn--go kbd { background: rgba(255, 255, 255, 0.18); color: rgba(255, 255, 255, 0.8); }

/* ----- Folded away: a small bar – the mark and name, the tools used so far, the clock or state ----- */
.ui-agmc__icon { position: relative; display: inline-flex; align-items: center; gap: 12px; height: 44px; padding: 0 12px 0 9px; border-radius: calc(var(--aui-radius-lg, 10px) + 3px); background: var(--aui-surface, var(--ui-agmc-card)); box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-agmc-edge), var(--ui-agmc-lift)); text-align: left; transform-origin: 22px 50%; animation: ui-agmc-open 300ms var(--ui-agmc-ease) both; }
/* The bar itself stays put on hover – only a tool tile lifts */
.ui-agmc__icon-name { max-width: 140px; margin-left: -4px; overflow: hidden; font-size: 12.5px; font-weight: 500; color: var(--aui-ink, var(--ui-agmc-strong)); white-space: nowrap; text-overflow: ellipsis; }
/* The tools, slightly stacked – each tile opaque with a ring in the card's color, so the overlap stays clean */
.ui-agmc__tools { display: flex; align-items: center; }
.ui-agmc__tool { position: relative; display: grid; flex: none; place-items: center; width: 24px; height: 24px; border-radius: 7px; background: var(--ui-agmc-card); box-shadow: inset 0 0 0 1px var(--ui-agmc-edge), 0 0 0 2px var(--ui-agmc-card), 0 1px 3px 1px rgba(0, 0, 0, 0.06); color: var(--ui-agmc-muted); animation: ui-agmc-join 480ms var(--ui-agmc-ease) backwards; transition: transform 220ms var(--ui-agmc-ease); }
.ui-agmc__tool + .ui-agmc__tool { margin-left: -6px; }
.ui-agmc__tool > svg { width: 12px; height: 12px; opacity: 0.4; filter: grayscale(1); transition: opacity 300ms ease, filter 300ms ease; }
/* Used before: faded back; the one in use – or the one it asks to use – in full color */
.ui-agmc__tool[data-live] { z-index: 1; }
/* Pointing at a tool: its tile lifts above the stack, and its card fades in above it */
.ui-agmc__tool:hover { z-index: 3; transform: translateY(-4px); box-shadow: inset 0 0 0 1px var(--ui-agmc-edge), 0 0 0 2px var(--ui-agmc-card), 0 6px 12px -2px rgba(0, 0, 0, 0.14); }
.ui-agmc__tool:hover > svg { opacity: 1; filter: none; }
.ui-agmc__tool > svg { pointer-events: none; }
.ui-agmc__tip { position: absolute; bottom: calc(100% + 10px); left: 50%; display: grid; gap: 1px; width: max-content; max-width: 220px; padding: 7px 10px; border-radius: calc(var(--aui-radius-lg, 10px) - 1px); background: var(--aui-overlay, var(--ui-agmc-card)); box-shadow: var(--aui-shadow-popover, 0 0 0 1px var(--ui-agmc-edge), 0 12px 24px -8px rgba(0, 0, 0, 0.16), 0 4px 8px -4px rgba(0, 0, 0, 0.06)); font-weight: 400; text-align: left; white-space: normal; opacity: 0; transform: translate(-50%, 4px) scale(0.97); transform-origin: 50% 100%; pointer-events: none; transition: opacity 160ms ease, transform 220ms var(--ui-agmc-ease); }
.ui-agmc__tool:hover .ui-agmc__tip { opacity: 1; transform: translate(-50%, 0); }
.ui-agmc__tip-title { overflow: hidden; font-size: 12px; font-weight: 500; line-height: 16px; color: var(--aui-ink, var(--ui-agmc-strong)); white-space: nowrap; text-overflow: ellipsis; }
.ui-agmc__tip-sub { font-size: 11px; line-height: 14px; font-variant-numeric: tabular-nums; color: var(--ui-agmc-muted); }
.ui-agmc__tool[data-live] > svg, .ui-agmc[data-status="finished"] .ui-agmc__tool > svg { opacity: 1; filter: none; }
.ui-agmc__tool[data-live="ask"] { background: linear-gradient(var(--ui-agmc-amber-bg), var(--ui-agmc-amber-bg)), var(--ui-agmc-card); }
.ui-agmc__tools-more { flex: none; margin-right: 4px; font-size: 10px; font-weight: 500; color: var(--ui-agmc-faint); }
.ui-agmc__icon-meta { flex: none; min-width: 34px; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: var(--ui-agmc-ink); white-space: nowrap; }
.ui-agmc__done-tag { display: inline-flex; flex: none; align-items: center; gap: 4px; height: 22px; padding: 0 8px 0 6px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); background: var(--ui-agmc-green-bg); font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: var(--ui-agmc-green); white-space: nowrap; }
.ui-agmc__done-tag > svg { stroke-width: 1.8; }
.ui-agmc__done-tag[data-tone="ask"] { background: var(--ui-agmc-amber-bg); color: var(--ui-agmc-amber); }
.ui-agmc__done-tag[data-tone="ask"] > svg { stroke-width: 1.5; }
.ui-agmc__done-tag[data-tone="fail"] { background: var(--ui-agmc-red-bg); color: var(--ui-agmc-red); }
.ui-agmc__icon-meta:is([data-status="idle"], [data-status="paused"], [data-status="cancelled"]) { color: var(--ui-agmc-muted); }
@keyframes ui-agmc-breathe { 50% { opacity: 0.35; } }
@keyframes ui-agmc-pop { from { opacity: 0; transform: translateY(-4px) scale(0.97); } }
/* A new tool opens its own room – the bar grows with it – while the tile scales in */
@keyframes ui-agmc-morph-in { from { opacity: 0; transform: scale(0.88); filter: blur(3px); } }
@keyframes ui-agmc-morph-out { to { opacity: 0; transform: scale(0.88); filter: blur(3px); } }
@keyframes ui-agmc-join { from { width: 0; margin-left: 0; opacity: 0; transform: scale(0.5); } 40% { opacity: 0; } }
@keyframes ui-agmc-drop { from { margin-top: -26px; opacity: 0; filter: blur(2px); } }
@keyframes ui-agmc-open { from { opacity: 0; transform: scale(0.92); } }
@keyframes ui-agmc-in { from { opacity: 0; transform: translateY(70%); filter: blur(2px); } }
@keyframes ui-agmc-out { to { opacity: 0; transform: translateY(-70%); filter: blur(2px); } }
@keyframes ui-agmc-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-agmc-grow { from { clip-path: inset(0 100% 0 0 round 3px); } to { clip-path: inset(0 0 0 0 round 3px); } }
@keyframes ui-agmc-sheen { from { background-position: -100% 0; } to { background-position: 200% 0; } }
@media (prefers-reduced-motion: reduce) {
  .ui-agmc *, .ui-agmc *::before, .ui-agmc *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-agmc {
  --ui-agmc-card: #1c1c1f;
  --ui-agmc-strong: #ffffff;
  --ui-agmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-agmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-agmc-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-agmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-agmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-agmc-edge: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-agmc-lane: var(--aui-subtle, #161618);
  --ui-agmc-well: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-agmc-fill: var(--aui-subtle, rgba(255, 255, 255, 0.07));
  --ui-agmc-accent: var(--aui-info, #4fb0fe);
  --ui-agmc-accent-bg: color-mix(in srgb, var(--aui-blue, #4fb0fe) 16%, transparent);
  --ui-agmc-green: var(--aui-green, #5fc88a);
  --ui-agmc-green-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-agmc-red: var(--aui-red, #ff6b5f);
  --ui-agmc-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 12%, transparent);
  --ui-agmc-amber: var(--aui-amber, #e6c24d);
  --ui-agmc-amber-bg: color-mix(in srgb, var(--aui-amber, #e6c24d) 14%, transparent);
  --ui-agmc-shine: rgba(255, 255, 255, 0.95);
  --ui-agmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-agmc-seg: rgba(255, 255, 255, 0.09);
  --ui-agmc-live: 91, 154, 255;
  --ui-agmc-hot: rgba(255, 255, 255, 0.4);
  --ui-agmc-lift: 0 10px 16px -6px rgba(0, 0, 0, 0.5);
  --ui-agmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-agmc__btn--go { color: var(--aui-on-primary, #111113); }
:where(.dark, [data-theme="dark"]) .ui-agmc__btn--go kbd { background: rgba(0, 0, 0, 0.1); color: rgba(0, 0, 0, 0.6); }
:where(.dark, [data-theme="dark"]) .ui-agmc__seg[data-state="running"]::before { background-image: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.22) 50%, transparent 100%); }
`,Uo={antigravity:"Antigravity","claude-code":"Claude Code",codex:"OpenAI Codex",dsh:"DeepSeek Harness",opencode:"OpenCode",codebuddy:"WorkBuddy",trae:"Trae",qoder:"Qoder"},m0=["antigravity","claude-code","codex","dsh","codebuddy","opencode","trae","qoder"],a2=({rpc:p,hostInfo:x,queuedPrompt:D})=>{var Ce,Ue,dt,rt;const[k,B]=R.useState([]),[I,z]=R.useState([]),[c,f]=R.useState([]),[m,_]=R.useState({}),[h,v]=R.useState(!1),[w,A]=R.useState(!1),[b,l]=R.useState(!1),[d,o]=R.useState(""),[u,g]=R.useState("all"),[j,E]=R.useState({}),[S,y]=R.useState({}),[M,q]=R.useState(null),[W,G]=R.useState(""),[$,V]=R.useState([]),[ee,te]=R.useState("antigravity"),[re,Y]=R.useState(((Ce=x==null?void 0:x.scopes[0])==null?void 0:Ce.name)||"wsl"),[T,O]=R.useState(((Ue=x==null?void 0:x.roots[0])==null?void 0:Ue.id)||""),[F,Z]=R.useState(!1),[ae,L]=R.useState(""),[J,K]=R.useState(!1);R.useEffect(()=>{var ye,ke;(ye=x==null?void 0:x.scopes)!=null&&ye.length&&!x.scopes.some(Ae=>Ae.name===re)&&Y(x.scopes[0].name),(ke=x==null?void 0:x.roots)!=null&&ke.length&&!x.roots.some(Ae=>Ae.id===T)&&O(x.roots[0].id)},[x]);const U=async(ye=!1)=>{p&&(v(!0),A(!0),p.call("harness.sessions",{limit:120}).then(ke=>f(ke.sessions||[])).catch(ke=>L(ke.message||"Failed to list sessions")).finally(()=>v(!1)),p.call("harness.catalog",{}).then(ke=>z(ke.catalogs||[])).catch(()=>{}),p.call("harness.active_runs",{}).then(ke=>{const Ae={};for(const De of ke.runs||[])Ae[De.run_id]=De;_(Ae)}).catch(()=>{}),p.call("harness.probe",{refresh:ye}).then(ke=>B(ke.harnesses||[])).catch(()=>{}).finally(()=>A(!1)))};R.useEffect(()=>{U(!1)},[p]),R.useEffect(()=>{if(p)return p.onNotification(ye=>{if(ye.method==="harness.event"){const ke=ye.params;_(Ae=>{var se;const De=Ae[ke.run_id]||{run_id:ke.run_id,harness:ke.harness,scope:ke.scope,session_id:ke.session_id,status:ke.status||"running",events:[],started_at:Math.floor(Date.now()/1e3)},st=(se=ke.event)!=null&&se.kind?[...De.events,ke.event]:De.events;return{...Ae,[ke.run_id]:{...De,session_id:ke.session_id||De.session_id,status:ke.status||De.status,events:st}}})}})},[p]);const N=ye=>{te(ye);const ke=I.find(Ae=>Ae.harness===ye);ke!=null&&ke.locked_scope&&Y(ke.locked_scope)},oe=async ye=>{if(!p)return;G(""),q(ye),N(ye.harness),ye.scope&&Y(ye.scope);const ke=_0(ye.cwd,(x==null?void 0:x.roots)||[]);ke&&O(ke.id),L(""),V([]),l(!0);try{const Ae=await p.call("harness.transcript",{harness:ye.harness,scope:ye.scope,session_id:ye.id});V(Ae.events||[])}catch(Ae){V([]),L(Ae.message||"Failed to load transcript")}finally{l(!1)}},X=(ye,ke,Ae)=>{G(""),q(null),V([]),N(ye),Ae&&Y(Ae);const De=_0(ke,(x==null?void 0:x.roots)||[]);De&&O(De.id)},ie=async ye=>{if(p){L(""),Z(!0);try{const ke=await p.call("harness.run",{harness:ee,scope:re,root_id:T,session_id:(M==null?void 0:M.harness)===ee?M.id:"",prompt:ye.prompt,model:ye.model,effort:ye.effort,permission_mode:ye.permissionMode,attachments:ye.attachments.map(Ae=>({name:Ae.name,mime_type:Ae.mime_type,data_b64:Ae.data_b64,rel_path:Ae.rel_path}))});_(Ae=>({...Ae,[ke.run.run_id]:ke.run})),G(ke.run.run_id),q(null)}catch(ke){L(ke.message||"Failed to launch harness run")}finally{Z(!1)}}},ce=async(ye,ke)=>{p&&await p.call("harness.approve",{approval_id:ye,approved:ke}).catch(()=>{})},P=async ye=>{p&&await p.call("harness.cancel",{run_id:ye}).catch(()=>{})},fe=W?m[W]:null,ue=fe?fe.events:$,xe=fe?fe.status==="running"||fe.status==="waiting_approval":!1,_e=Object.values(m).sort((ye,ke)=>ke.started_at-ye.started_at),Ee=R.useMemo(()=>fe?s2(fe):null,[fe]),Ve=d.trim().toLowerCase(),Je=R.useMemo(()=>Ve?c.filter(ye=>{const ke=Js(ye.cwd);return ye.title.toLowerCase().includes(Ve)||ye.harness.toLowerCase().includes(Ve)||ke.label.toLowerCase().includes(Ve)||ke.hint.toLowerCase().includes(Ve)}):c,[c,Ve]),He=R.useMemo(()=>Je.filter(ye=>ye.scope!=="windows").length,[Je]),it=R.useMemo(()=>Je.filter(ye=>ye.scope==="windows").length,[Je]),We=R.useMemo(()=>{const ye=Je.filter(De=>u==="wsl"?De.scope!=="windows":u==="windows"?De.scope==="windows":!0),ke=new Map;for(const De of ye){const st=ke.get(De.harness)||[];st.push(De),ke.set(De.harness,st)}return Array.from(ke.keys()).sort((De,st)=>{const se=m0.indexOf(De),we=m0.indexOf(st);return se>=0&&we>=0?se-we:se>=0?-1:we>=0?1:De.localeCompare(st)}).map(De=>{const st=ke.get(De)||[],se=new Map;for(const Re of st){const Ke=Js(Re.cwd),Be=se.get(Ke.key);Be?(Be.sessions.push(Re),Re.updated_at>Be.latestAt&&(Be.latestAt=Re.updated_at)):se.set(Ke.key,{key:Ke.key,label:Ke.label,hint:Ke.hint,rawCwd:Re.cwd||"",sessions:[Re],latestAt:Re.updated_at})}const we=Array.from(se.values()).sort((Re,Ke)=>Re.key==="__general__"?1:Ke.key==="__general__"?-1:Ke.latestAt-Re.latestAt);for(const Re of we)Re.sessions.sort((Ke,Be)=>Be.updated_at-Ke.updated_at);const je=k.find(Re=>Re.id===De);return{id:De,label:Uo[De]||(je==null?void 0:je.name)||De,total:st.length,running:!!(je!=null&&je.running)||st.some(Re=>Re.status==="running"),workspaces:we}})},[Je,u,k]),Oe=M?Js(M.cwd):null;return s.jsxs("div",{className:"workbench-split",children:[s.jsxs("div",{className:"tree-pane",style:{width:330,minWidth:265},children:[s.jsxs("div",{className:"tree-header",children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[s.jsx("span",{style:{fontWeight:650,fontSize:13},children:"Conversations"}),s.jsx(Qe,{count:c.length,max:999,tone:"neutral"})]}),s.jsxs("div",{style:{display:"flex",gap:4},children:[s.jsx(ot,{variant:"secondary",size:"sm",icon:s.jsx(ha,{size:12}),onClick:()=>{G(""),q(null),V([])},children:"New"}),s.jsx(Bt,{content:"Refresh sessions & probes",children:s.jsx(ot,{variant:"ghost",size:"sm",icon:s.jsx(Po,{size:12,className:h?"spin":""}),"aria-label":"Refresh sessions",onClick:()=>U(!0)})})]})]}),s.jsxs("div",{style:{position:"relative"},children:[s.jsx(Go,{size:13,style:{position:"absolute",left:9,top:"50%",transform:"translateY(-50%)",color:"var(--muted)",pointerEvents:"none"}}),s.jsx("input",{className:"input","aria-label":"Filter sessions or workspaces",placeholder:"Filter title or project…",value:d,onChange:ye=>o(ye.target.value),style:{width:"100%",height:29,paddingLeft:28,fontSize:12}})]}),s.jsx(ed,{"aria-label":"Filter sessions by scope",size:"sm",fullWidth:!0,value:u,onChange:ye=>g(ye),options:[{value:"all",label:"All",count:Je.length},{value:"wsl",label:"WSL",count:He},{value:"windows",label:"Win",count:it}]})]}),s.jsxs("div",{className:"tree-scroll",children:[_e.length>0&&s.jsxs("div",{style:{marginBottom:12},children:[s.jsx("div",{style:{fontSize:11,fontWeight:600,color:"var(--muted)",padding:"2px 8px 4px"},children:"Live Runs"}),_e.map(ye=>{var Ae;const ke=ye.status==="running"||ye.status==="waiting_approval";return s.jsxs("button",{className:`tree-row ${W===ye.run_id?"active":""}`,onClick:()=>{G(ye.run_id),q(null)},style:{flexDirection:"column",alignItems:"flex-start",gap:4,padding:"7px 9px"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,width:"100%"},children:[s.jsx("span",{className:"mono",style:{fontSize:11.5,fontWeight:600},children:Uo[ye.harness]||ye.harness}),s.jsx("span",{style:{marginLeft:"auto"},children:s.jsx(Qe,{tone:g0(ye.status),live:ke,dot:!ke,children:ye.status})})]}),s.jsx("div",{style:{fontSize:12,color:"var(--text-2)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",width:"100%"},children:((Ae=ye.events[0])==null?void 0:Ae.content)||ye.run_id})]},ye.run_id)})]}),h&&c.length===0?s.jsx("div",{"aria-busy":"true","aria-label":"Loading sessions",style:{padding:"8px 6px",display:"flex",flexDirection:"column",gap:10},children:[70,56,84,62,78,52].map((ye,ke)=>s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,padding:"4px 4px"},children:[s.jsx(Di,{width:`${ye}%`,height:11}),s.jsx(Di,{width:"90%",height:9})]},ke))}):We.length===0?s.jsx(sn,{bare:!0,title:d?"No matches":"No sessions yet",text:d?"Try another keyword or clear filters.":"Start a new conversation below."}):We.map(ye=>{const ke=Ve?!0:!j[ye.id];return s.jsxs("div",{className:"session-tree-harness",children:[s.jsxs("button",{type:"button",className:"session-tree-harness-btn","aria-expanded":ke,onClick:()=>E(Ae=>({...Ae,[ye.id]:ke})),children:[ke?s.jsx(an,{size:13,style:{color:"var(--muted)"}}):s.jsx(tn,{size:13,style:{color:"var(--muted)"}}),s.jsx(Vo,{size:13,style:{color:"var(--accent)",flexShrink:0}}),s.jsx("span",{style:{flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:ye.label}),ye.running&&s.jsx(Qe,{tone:"info",live:!0,children:"Live"}),s.jsx("span",{className:"tabular",style:{fontSize:11,color:"var(--muted)",fontWeight:500},children:ye.total})]}),ke&&ye.workspaces.map((Ae,De)=>{const st=`${ye.id}::${Ae.key}`,se=M?Ae.sessions.some(Re=>Re.id===M.id&&Re.harness===M.harness):!1,we=!!Ve||se||De<2,je=S[st]??we;return s.jsxs("div",{children:[s.jsxs("div",{className:"session-tree-ws-row",children:[s.jsxs("button",{type:"button",className:"session-tree-ws-btn","aria-expanded":je,title:Ae.rawCwd||Ae.label,onClick:()=>y(Re=>({...Re,[st]:!je})),children:[je?s.jsx(an,{size:12,style:{color:"var(--muted)",flexShrink:0}}):s.jsx(tn,{size:12,style:{color:"var(--muted)",flexShrink:0}}),s.jsx(Wo,{size:12,style:{color:"var(--muted)",flexShrink:0}}),s.jsx("span",{style:{fontWeight:550,color:"var(--text)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:Ae.label}),Ae.hint&&s.jsx("span",{className:"mono",style:{fontSize:10.5,color:"var(--muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",flexShrink:2},children:Ae.hint}),s.jsx("span",{className:"tabular",style:{marginLeft:"auto",fontSize:10.5,color:"var(--muted)",flexShrink:0},children:Ae.sessions.length})]}),s.jsx(Bt,{content:`New ${ye.label} chat in ${Ae.label}`,children:s.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:22,height:22,flexShrink:0},"aria-label":`New ${ye.label} session in ${Ae.label}`,onClick:()=>{var Re;return X(ye.id,Ae.rawCwd,((Re=Ae.sessions[0])==null?void 0:Re.scope)||re)},children:s.jsx(ha,{size:11})})})]}),je&&Ae.sessions.map(Re=>{const Ke=!W&&(M==null?void 0:M.id)===Re.id&&(M==null?void 0:M.harness)===Re.harness;return s.jsxs("button",{type:"button",className:`session-tree-conv ${Ke?"active":""}`,onClick:()=>oe(Re),children:[s.jsx("div",{style:{minWidth:0,flex:1},children:s.jsx("div",{style:{fontSize:12,lineHeight:1.4,color:Ke?"var(--text)":"var(--text-2)",fontWeight:Ke?550:450,overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"},children:Re.title})}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:2,flexShrink:0},children:[s.jsx("span",{className:"tabular",style:{fontSize:10.5,color:"var(--muted)"},children:r2(Re.updated_at)}),s.jsx("span",{className:"mono",style:{fontSize:9.5,color:"var(--muted)"},children:Re.scope==="windows"?"win":Re.scope})]})]},`${Re.harness}:${Re.id}`)})]},st)})]},ye.id)})]})]}),s.jsxs("div",{className:"editor-pane",children:[s.jsxs("div",{className:"pane-toolbar",children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,minWidth:0},children:[s.jsx("span",{style:{fontWeight:600,fontSize:13.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:fe?`${Uo[fe.harness]||fe.harness} · ${fe.run_id}`:M?M.title:"New Conversation"}),Oe&&Oe.label!=="General"&&s.jsx(Qe,{tone:"neutral",title:M==null?void 0:M.cwd,children:Oe.label}),M&&s.jsx(Qe,{tone:"neutral",children:M.scope}),fe&&s.jsx(Qe,{tone:g0(fe.status),live:xe,dot:!xe,children:fe.status})]}),s.jsxs("div",{style:{display:"flex",gap:6,flexShrink:0},children:[fe&&xe&&s.jsx(ot,{variant:"destructive",size:"sm",icon:s.jsx(N0,{size:12}),onClick:()=>P(fe.run_id),children:"Stop"}),(M||fe)&&s.jsx(ot,{variant:"secondary",size:"sm",icon:s.jsx(u1,{size:13}),onClick:()=>K(!0),children:"Handoff"})]})]}),s.jsxs("div",{style:{flex:1,overflowY:"auto",padding:"22px 24px"},children:[ae&&s.jsx("div",{style:{marginBottom:14},children:s.jsx(Qe,{tone:"danger",children:ae})}),Ee&&s.jsx("div",{style:{maxWidth:740,margin:"0 auto 18px"},children:s.jsx(t2,{state:Ee.state,agent:{name:Uo[fe.harness]||fe.harness,role:fe.scope},since:fe.started_at?fe.started_at*1e3:void 0,steps:Ee.steps,ask:Ee.pending?{title:`Approve ${Ee.pending.tool_name||"tool"}`,command:Ee.pending.tool_args}:void 0,defaultFolded:Ee.state==="finished",onCancel:xe?()=>P(fe.run_id):void 0,onAllow:(dt=Ee.pending)!=null&&dt.approval_id?()=>ce(Ee.pending.approval_id,!0):void 0,onDecline:(rt=Ee.pending)!=null&&rt.approval_id?()=>ce(Ee.pending.approval_id,!1):void 0})}),ue.length===0&&!b?s.jsxs("div",{style:{maxWidth:740,margin:"18px auto",display:"flex",flexDirection:"column",gap:18},children:[s.jsxs("div",{children:[s.jsx("div",{style:{fontWeight:650,fontSize:16,letterSpacing:"-0.015em"},children:"AI Coding Harnesses"}),s.jsx("div",{style:{fontSize:13,color:"var(--muted)",marginTop:4},children:"Pick any conversation on the left, or click a harness below to start a parallel session across WSL or Windows."})]}),w&&k.length===0?s.jsx("div",{className:"card-grid","aria-busy":"true",children:[0,1,2,3].map(ye=>s.jsxs("div",{className:"card",style:{padding:14,display:"flex",flexDirection:"column",gap:10},children:[s.jsx(Di,{width:"50%",height:14}),s.jsx(Di,{width:"80%",height:11})]},ye))}):s.jsx("div",{className:"card-grid",children:k.map(ye=>{const ke=ee===ye.id;return s.jsxs("button",{type:"button",className:"card",onClick:()=>N(ye.id),style:{padding:14,display:"flex",flexDirection:"column",gap:10,justifyContent:"space-between",textAlign:"left",borderColor:ke?"var(--accent)":void 0},children:[s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,width:"100%"},children:[s.jsx("span",{style:{fontWeight:600,fontSize:13.5},children:ye.name}),s.jsx(Qe,{tone:ye.running?"info":ye.installed?"success":"neutral",live:ye.running,children:ye.running?"Running":ye.installed?`Tier ${ye.tier}`:"Missing"})]}),s.jsx("div",{className:"scope-chips",children:ye.scopes.map((Ae,De)=>s.jsxs(Qe,{tone:"neutral",children:["[",Ae.scope,"] ",Ae.session_count]},De))})]},ye.id)})})]}):s.jsx($y,{events:ue,loading:b,isRunning:xe,showThinking:!Ee,onApprove:ce})]}),s.jsx(dy,{rpc:p,catalogs:I,probes:k,harness:ee,scope:re,rootId:T,scopes:(x==null?void 0:x.scopes)||[{name:"wsl",os:"linux",shell:"/bin/bash",home_dir:"",available:!0,display_name:"WSL"}],roots:(x==null?void 0:x.roots)||[],selectedSession:M,isRunning:xe,submitting:F,prefillPrompt:D,onChangeHarness:N,onChangeScope:Y,onChangeRoot:O,onSubmitRun:ie,onCancelRun:()=>fe&&P(fe.run_id)})]}),s.jsx(Py,{open:J,onClose:()=>K(!1),sourceHarness:(fe==null?void 0:fe.harness)||(M==null?void 0:M.harness)||ee,sourceSessionId:(fe==null?void 0:fe.session_id)||(M==null?void 0:M.id)||"",sourceScope:(fe==null?void 0:fe.scope)||(M==null?void 0:M.scope)||re,harnesses:k,scopes:(x==null?void 0:x.scopes)||[],roots:(x==null?void 0:x.roots)||[],defaultRootId:T,onSubmit:async ye=>{if(!p)return;const ke=await p.call("harness.handoff",{source_harness:(fe==null?void 0:fe.harness)||(M==null?void 0:M.harness)||ee,source_session_id:(fe==null?void 0:fe.session_id)||(M==null?void 0:M.id)||"",source_scope:(fe==null?void 0:fe.scope)||(M==null?void 0:M.scope)||re,...ye});_(Ae=>({...Ae,[ke.run.run_id]:ke.run})),G(ke.run.run_id)}})]})};function g0(p){switch(p){case"running":return"info";case"waiting_approval":return"warning";case"completed":return"success";case"error":return"danger";default:return"neutral"}}function s2(p){let x="running";p.status==="waiting_approval"?x="waiting":p.status==="completed"?x="finished":p.status==="error"?x="failed":p.status==="cancelled"&&(x="cancelled");const D=[];let k;const B=new Set(p.events.filter(I=>I.kind==="approval_resolved"&&I.approval_id).map(I=>I.approval_id));for(const I of p.events)if(I.kind==="tool_call"){const z=I.tool_name||"tool";if(z.toLowerCase()==="tool_result"||z.toLowerCase()==="tool_output")continue;let c="run";/read|view|open|list/i.test(z)?c="read":/find|grep|search/i.test(z)?c="search":/edit|write|patch/i.test(z)?c="edit":/web|fetch|browser|tavily/i.test(z)&&(c="web");const f=I.tool_status==="error"?"failed":I.tool_status==="success"?"done":"running";D.push({id:I.tool_id||`step_${I.index}`,label:z,kind:c,tool:z,detail:I.tool_args,output:I.tool_output,state:f,since:I.timestamp?I.timestamp*1e3:void 0})}else I.kind==="approval_request"&&I.approval_id&&!B.has(I.approval_id)&&(k=I);return{state:x,steps:D,pending:k}}function Js(p){const x=(p||"").trim();if(!x)return{key:"__general__",label:"General",hint:""};let D=x.replace(/^file:\/\//i,"");try{D=decodeURIComponent(D)}catch{}D=D.replace(/\\/g,"/").replace(/\/+$/,""),/^\/[a-zA-Z]:\//.test(D)&&(D=D.slice(1));let k=D.toLowerCase(),B=D.match(/^\/mnt\/([a-zA-Z])\/(.*)$/);B?k=`drv:${B[1].toLowerCase()}/${B[2].toLowerCase()}`:(B=D.match(/^([a-zA-Z]):\/(.*)$/))&&(k=`drv:${B[1].toLowerCase()}/${B[2].toLowerCase()}`);const I=D.split("/").filter(Boolean),z=I[I.length-1]||D,c=I.slice(0,-1),f=c.length>2?c.slice(-2).join("/"):c.join("/");return{key:k,label:z,hint:f}}function _0(p,x){if(!p||x.length===0)return;const D=Js(p).key;return x.find(k=>{const B=Js(k.path).key,I=Js(k.alt_path).key;return B!=="__general__"&&(D===B||D.startsWith(B+"/"))||I!=="__general__"&&(D===I||D.startsWith(I+"/"))})}function r2(p){if(!p)return"";const x=Math.max(0,Math.floor(Date.now()/1e3)-p);if(x<60)return"now";if(x<3600)return`${Math.floor(x/60)}m`;if(x<86400)return`${Math.floor(x/3600)}h`;const D=Math.floor(x/86400);if(D===1)return"1d";if(D<7)return`${D}d`;const k=new Date(p*1e3);return`${k.getMonth()+1}/${k.getDate()}`}const v0=new Intl.NumberFormat("en");function n2({title:p="Setup guide",groups:x,onEdit:D,onClose:k,onChange:B,className:I}){const[z,c]=R.useState(()=>new Set(x.flatMap(d=>d.tasks.filter(o=>o.done).map(o=>o.id)))),f=x.find(d=>d.tasks.some(o=>!z.has(o.id))),[m,_]=R.useState((f==null?void 0:f.id)??null),[h,v]=R.useState(!1),w=x.reduce((d,o)=>d+o.tasks.length,0),A=x.reduce((d,o)=>d+o.tasks.filter(u=>z.has(u.id)).length,0),b=w?Math.min(1,A/w):0,l=(d,o)=>{const u=new Set(z);if(u.has(o)?u.delete(o):u.add(o),c(u),B==null||B([...u]),d.tasks.every(g=>u.has(g.id))){const g=x.find(j=>j.tasks.some(E=>!u.has(E.id)));window.setTimeout(()=>_((g==null?void 0:g.id)??null),420)}};return s.jsxs(s.Fragment,{children:[s.jsx("style",{href:"ui-setup-guide-clean",precedence:"default",children:f2}),s.jsxs("section",{className:["ui-sgdc",I].filter(Boolean).join(" "),"aria-label":p,children:[s.jsxs("header",{className:"ui-sgdc__head",children:[s.jsx("h3",{className:"ui-sgdc__title",title:p,dir:"auto",children:p}),s.jsxs("div",{className:"ui-sgdc__actions",children:[D&&s.jsx("button",{type:"button",className:"ui-sgdc__edit",onClick:D,children:"Edit"}),s.jsx("button",{type:"button",className:"ui-sgdc__icon-btn","aria-label":h?"Expand setup guide":"Minimize setup guide","aria-expanded":!h,onClick:()=>v(d=>!d),children:h?s.jsx(c2,{}):s.jsx(l2,{})}),k&&s.jsx("button",{type:"button",className:"ui-sgdc__icon-btn","aria-label":"Close setup guide",onClick:k,children:s.jsx(u2,{})})]})]}),s.jsxs("div",{className:"ui-sgdc__progress",children:[s.jsx("span",{className:"ui-sgdc__track",role:"progressbar","aria-label":`${p} progress`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(b*100),children:s.jsx("span",{className:"ui-sgdc__fill",style:{transform:`scaleX(${b})`}})}),s.jsxs("span",{className:"ui-sgdc__count","aria-hidden":"true",children:[v0.format(A),"/",v0.format(w)]})]}),s.jsx("div",{className:"ui-sgdc__body","data-hidden":h||void 0,children:s.jsx("div",{className:"ui-sgdc__groups",children:x.map((d,o)=>{var y;const u=m===d.id,g=d.tasks.every(M=>z.has(M.id)),j=(y=d.tasks.find(M=>!z.has(M.id)))==null?void 0:y.id,E=d.tasks.findIndex(M=>M.id===j),S=`ui-sgdc-${d.id}`;return s.jsxs("div",{className:"ui-sgdc__group","data-open":u||void 0,children:[s.jsxs("button",{type:"button",className:"ui-sgdc__group-head","aria-expanded":u,"aria-controls":S,onClick:()=>_(u?null:d.id),children:[s.jsx("span",{className:"ui-sgdc__group-title","data-done":g||void 0,dir:"auto",children:d.title}),s.jsx(o2,{})]}),s.jsx("div",{className:"ui-sgdc__panel",id:S,inert:!u,children:s.jsx("ul",{className:"ui-sgdc__tasks",children:d.tasks.map((M,q)=>{const W=z.has(M.id),G=!W&&E!==-1&&q>E,$=W?"done":G?"locked":"current";return s.jsx("li",{children:s.jsxs("button",{type:"button",className:"ui-sgdc__task","data-state":$,disabled:G,"aria-pressed":W,onClick:()=>l(d,M.id),children:[s.jsx("span",{className:"ui-sgdc__mark","aria-hidden":"true",children:$==="done"?s.jsx(d2,{}):$==="locked"?s.jsx(h2,{}):null}),s.jsx("span",{className:"ui-sgdc__task-label",dir:"auto",children:M.label})]})},`${q}-${M.id}`)})})})]},`${o}-${d.id}`)})})})]})]})}const o2=()=>s.jsx("svg",{className:"ui-sgdc__chevron",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"m4.5 6.25 3.5 3.5 3.5-3.5"})}),l2=()=>s.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"M9.5 2.5v4h4M9.5 6.5l4.5-4.5M6.5 13.5v-4h-4M6.5 9.5 2 14"})}),c2=()=>s.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"M10 2h4v4M14 2 9.5 6.5M6 14H2v-4M2 14l4.5-4.5"})}),u2=()=>s.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round","aria-hidden":"true",children:s.jsx("path",{d:"m4 4 8 8M12 4l-8 8"})}),d2=()=>s.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[s.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),s.jsx("path",{d:"m5.2 8.2 1.9 1.9 3.7-3.9",fill:"none",stroke:"var(--ui-sgdc-on-accent)",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})]}),h2=()=>s.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.1","aria-hidden":"true",children:s.jsx("circle",{cx:"8",cy:"8",r:"6.5",strokeDasharray:"2 2"})}),f2=`
/* Colors and motion as variables – override them on .ui-sgdc */
.ui-sgdc {
  --ui-sgdc-card: var(--aui-surface, #ffffff);
  --ui-sgdc-strong: var(--aui-ink, #000000);
  --ui-sgdc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-sgdc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-sgdc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-sgdc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-sgdc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-sgdc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-sgdc-fill: rgba(0, 0, 0, 0.06);
  --ui-sgdc-ring: var(--aui-border-strong, rgba(0, 0, 0, 0.2));
  --ui-sgdc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-sgdc-open: rgba(0, 0, 0, 0.025);
  --ui-sgdc-accent: rgba(0, 96, 226, 0.765);
  --ui-sgdc-on-accent: #ffffff;
  --ui-sgdc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-sgdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-sgdc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 320px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-sgdc-card);
  box-shadow: var(--ui-sgdc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-sgdc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-sgdc *, .ui-sgdc *::before, .ui-sgdc *::after { box-sizing: border-box; }
:where(.ui-sgdc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-sgdc) svg { display: block; flex: none; }
.ui-sgdc button:focus-visible { outline: 2px solid var(--ui-sgdc-focus); outline-offset: 2px; }

/* ---- Header: title, Edit and the two ghost icon buttons ---- */
.ui-sgdc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 10px 0 16px;
}
.ui-sgdc__title {
  overflow: hidden;
  min-width: 0;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-sgdc-strong);
  text-align: start;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-sgdc__actions { display: flex; flex: none; align-items: center; gap: 2px; }
.ui-sgdc__edit {
  height: 28px;
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-sgdc-text);
  transition: background-color 100ms ease, color 100ms ease;
}
.ui-sgdc__edit:hover { background: var(--ui-sgdc-wash); color: var(--ui-sgdc-ink); }
.ui-sgdc__icon-btn {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-sgdc-icon);
  transition: background-color 100ms ease, color 100ms ease;
}
.ui-sgdc__icon-btn:hover { background: var(--ui-sgdc-wash); color: var(--ui-sgdc-ink); }
.ui-sgdc__icon-btn svg { width: 16px; height: 16px; }

/* ---- One thin blue line for all tasks, with the count next to it ---- */
.ui-sgdc__progress {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px 12px;
}
.ui-sgdc__track {
  display: block;
  flex: 1;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--ui-sgdc-fill);
}
.ui-sgdc__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--ui-sgdc-accent);
  transform-origin: left center;
  transition: transform 700ms var(--ui-sgdc-ease);
}
.ui-sgdc__count {
  flex: none;
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-sgdc-muted);
}

/* ---- Minimize folds the whole list away (the hairline above it too) ---- */
.ui-sgdc__body {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 420ms var(--ui-sgdc-ease), opacity 260ms ease;
}
.ui-sgdc__body[data-hidden] { grid-template-rows: 0fr; opacity: 0; }
.ui-sgdc__groups {
  display: grid;
  gap: 2px;
  min-height: 0;
  overflow: hidden;
  padding: 0 4px;
  border-top: 0.5px solid var(--ui-sgdc-line);
}
/* Inner padding as a spacer, so focus rings aren't cut and the fold can still close to 0 */
.ui-sgdc__groups::before, .ui-sgdc__groups::after { content: ""; display: block; height: 2px; }

.ui-sgdc__group {
  border-radius: calc(var(--aui-radius-lg, 10px) - 2px);
  transition: background-color 200ms ease;
}
.ui-sgdc__group[data-open] { background: var(--ui-sgdc-open); }
.ui-sgdc__group-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 8px 8px 8px 12px;
  border-radius: calc(var(--aui-radius-lg, 10px) - 2px);
  text-align: left;
  transition: background-color 100ms ease;
}
.ui-sgdc__group-head:hover { background: var(--ui-sgdc-wash); }
.ui-sgdc__group[data-open] .ui-sgdc__group-head:hover { background: none; }
.ui-sgdc__group-title {
  position: relative;
  min-width: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-sgdc-strong);
  text-align: start;
  overflow-wrap: anywhere;
  transition: color 300ms ease;
}
.ui-sgdc__group-title[data-done] { color: var(--ui-sgdc-muted); }
/* Finished: a hairline draws through the title */
.ui-sgdc__group-title::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 52%;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 420ms var(--ui-sgdc-ease);
}
.ui-sgdc__group-title[data-done]::after { transform: scaleX(1); }
.ui-sgdc__chevron {
  width: 16px;
  height: 16px;
  margin-top: 2px;
  color: var(--ui-sgdc-icon);
  transition: transform 320ms var(--ui-sgdc-ease);
}
.ui-sgdc__group[data-open] .ui-sgdc__chevron { transform: rotate(180deg); }

/* ---- Each group is a dropdown ---- */
.ui-sgdc__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 380ms var(--ui-sgdc-ease);
}
.ui-sgdc__group[data-open] .ui-sgdc__panel { grid-template-rows: 1fr; }
.ui-sgdc__tasks {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 4px;
  list-style: none;
}
.ui-sgdc__tasks li:last-child { padding-bottom: 6px; }
.ui-sgdc__task {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  padding: 6px 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  text-align: left;
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 260ms ease, transform 320ms var(--ui-sgdc-ease), color 260ms ease, background-color 100ms ease;
}
.ui-sgdc__group[data-open] .ui-sgdc__task { opacity: 1; transform: none; transition-delay: 80ms, 80ms, 0ms, 0ms; }
.ui-sgdc__task:not(:disabled):hover { background: var(--ui-sgdc-wash); }
.ui-sgdc__task[data-state="current"] { color: var(--ui-sgdc-ink); }
.ui-sgdc__task[data-state="locked"] { color: var(--ui-sgdc-muted); cursor: default; }
.ui-sgdc__task[data-state="done"] { color: var(--ui-sgdc-muted); }

/* The mark: an open ring for the current task, a dashed faint ring while locked, a blue check when done */
.ui-sgdc__mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  border-radius: 50%;
  transition: box-shadow 160ms ease;
}
.ui-sgdc__task[data-state="current"] .ui-sgdc__mark { box-shadow: inset 0 0 0 1px var(--ui-sgdc-ring); }
.ui-sgdc__task[data-state="current"]:hover .ui-sgdc__mark { box-shadow: inset 0 0 0 1px var(--ui-sgdc-accent); }
.ui-sgdc__task[data-state="locked"] .ui-sgdc__mark { color: var(--ui-sgdc-faint); }
.ui-sgdc__task[data-state="done"] .ui-sgdc__mark { color: var(--ui-sgdc-accent); }
.ui-sgdc__mark svg { width: 16px; height: 16px; }
.ui-sgdc__task[data-state="done"] .ui-sgdc__mark svg { animation: ui-sgdc-pop 420ms var(--ui-sgdc-ease); }
.ui-sgdc__task-label {
  min-width: 0;
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  white-space: pre-line;
  overflow-wrap: anywhere;
  text-decoration-line: line-through;
  text-decoration-color: transparent;
  text-decoration-thickness: 1px;
  transition: text-decoration-color 260ms ease;
}
.ui-sgdc__task[data-state="done"] .ui-sgdc__task-label { text-decoration-color: currentColor; }

@keyframes ui-sgdc-pop {
  from { transform: scale(0.5); opacity: 0; }
}

/* Narrow: a little less side padding */
@container (max-width: 300px) {
  .ui-sgdc__head { padding-left: 12px; }
  .ui-sgdc__progress { padding-inline: 12px; }
  .ui-sgdc__group-head { padding-left: 10px; }
}

/* Touch: taller targets */
@media (pointer: coarse) {
  .ui-sgdc__icon-btn { width: 36px; height: 36px; }
  .ui-sgdc__edit { height: 36px; }
  .ui-sgdc__group-head { padding-block: 12px; }
  .ui-sgdc__task { padding-block: 9px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sgdc__fill, .ui-sgdc__body, .ui-sgdc__panel, .ui-sgdc__task, .ui-sgdc__chevron, .ui-sgdc__group, .ui-sgdc__group-title::after { transition: none; }
  .ui-sgdc__mark svg { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sgdc {
  --ui-sgdc-card: var(--aui-surface, #1c1c1e);
  --ui-sgdc-strong: var(--aui-ink, #ffffff);
  --ui-sgdc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-sgdc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-sgdc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-sgdc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-sgdc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-sgdc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-sgdc-fill: rgba(255, 255, 255, 0.08);
  --ui-sgdc-ring: var(--aui-border-strong, rgba(255, 255, 255, 0.26));
  --ui-sgdc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-sgdc-open: rgba(255, 255, 255, 0.03);
  --ui-sgdc-accent: var(--aui-blue, #4fb0fe);
  --ui-sgdc-on-accent: #ffffff;
  --ui-sgdc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-sgdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
`,p2=[{id:"feishu-app",title:"1. Create a dedicated Feishu App (open.feishu.cn/app)",tasks:[{id:"new-app",label:"Create a separate Self-Built App for OpenReins (avoid sharing an App ID already bridged elsewhere)"},{id:"bot-cap",label:"Enable Bot capability & add im:message permissions"}]},{id:"feishu-ws",title:"2. Enable Outbound WebSocket Long Connection",tasks:[{id:"ws-events",label:"In Events & Callbacks, switch both Event & Callback mode to Long Connection (长连接)"},{id:"ws-subs",label:"Subscribe to im.message.receive_v1 & card.action.trigger, then publish a version"}]},{id:"feishu-bind",title:"3. Connect & Enable in OpenReins",tasks:[{id:"fill-creds",label:"Paste App ID (cli_...) + App Secret below; leave optional fields blank to start"},{id:"toggle-on",label:"Click Create Connection, then flip the status switch to Enabled in Configured Connections"}]}],m2=({hosts:p,activeHostId:x,hostInfo:D})=>{var X,ie,ce;const[k,B]=R.useState([]),[I,z]=R.useState([]),[c,f]=R.useState("feishu"),[m,_]=R.useState(""),[h,v]=R.useState(x||((X=p[0])==null?void 0:X.id)||""),[w,A]=R.useState(((ie=D==null?void 0:D.roots[0])==null?void 0:ie.id)||""),[b,l]=R.useState(((ce=D==null?void 0:D.scopes[0])==null?void 0:ce.name)||"wsl"),[d,o]=R.useState("antigravity"),[u,g]=R.useState({}),[j,E]=R.useState(""),[S,y]=R.useState(""),[M,q]=R.useState(null),[W,G]=R.useState([]),[$,V]=R.useState([]),[ee,te]=R.useState("/reins help"),[re,Y]=R.useState(null),[T,O]=R.useState("");R.useEffect(()=>{var P;!h&&(x||(P=p[0])!=null&&P.id)&&v(x||p[0].id)},[x,p]);const F=async()=>{try{const[P,fe]=await Promise.all([ii("/api/entries/schemas"),ii("/api/entries")]);B(P.schemas||[]),z(fe.entries||[])}catch(P){O(P.message||"Failed to load entry points")}};R.useEffect(()=>{F()},[]);const Z=k.find(P=>P.name===c)||k[0];R.useEffect(()=>{if(!Z)return;const P={};for(const fe of Z.fields)fe.default!==void 0&&(P[fe.name]=fe.default);g(P)},[Z==null?void 0:Z.name]);const ae=async P=>{if(P.preventDefault(),!(!m.trim()||!h)){O("");try{const fe=await ii("/api/entries",{method:"POST",body:JSON.stringify({kind:c,name:m.trim(),host_id:h,root_id:w,scope:b,harness:d,config:u})});_(""),c==="webhook"?(E(fe.secret),y("")):y(c==="feishu"?"Feishu connection created (Disabled). Enable its switch in the table below to start the outbound WebSocket.":"Connection created (Disabled). Enable it below when ready."),await F()}catch(fe){O(fe.message||"Failed to create entry")}}},L=async(P,fe)=>{await ii(`/api/entries/${P.id}`,{method:"PATCH",body:JSON.stringify({enabled:fe})}),await F()},J=async P=>{const fe=await ii(`/api/entries/${P}/rotate-secret`,{method:"POST"});E(fe.secret)},K=async P=>{await ii(`/api/entries/${P}`,{method:"DELETE"}),(M==null?void 0:M.id)===P&&q(null),await F()},U=async P=>{q(P),Y(null);const fe=await ii(`/api/entries/${P.id}/triggers`);G(fe.triggers||[]),V(fe.deliveries||[])},N=async()=>{if(!M)return;const P=await ii(`/api/entries/${M.id}/simulate`,{method:"POST",body:JSON.stringify({text:ee})});Y(P)},oe=async(P,fe)=>{await ii(`/api/entries/${P}/deliveries/${fe}/replay`,{method:"POST"}),M&&await U(M)};return s.jsxs("div",{className:"page-scroll",children:[s.jsxs("div",{className:"page-container",children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[s.jsxs("div",{children:[s.jsx("h2",{style:{margin:0,fontSize:17},children:"Configurable Entry Points"}),s.jsx("div",{style:{fontSize:12.5,color:"var(--muted)"},children:"Schema-driven external triggers (Feishu Card 2.0 WebSocket/Webhook, CI Webhooks, Telegram, Slack)"})]}),s.jsx(ot,{variant:"secondary",size:"sm",icon:s.jsx(Po,{size:13}),onClick:F,children:"Refresh"})]}),T&&s.jsx(Qe,{tone:"danger",children:T}),S&&s.jsx(Qe,{tone:"success",children:S}),s.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:14},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600},children:[s.jsx(ha,{size:15,style:{color:"var(--accent)"}}),"New Entry Point Connection"]}),s.jsxs("form",{onSubmit:ae,style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:10},children:[s.jsx(Si,{label:"Provider Kind",options:k.map(P=>({value:P.name,label:P.label})),value:c,onChange:P=>f(P)}),s.jsxs("div",{children:[s.jsx("label",{style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:4},children:"Connection Name"}),s.jsx("input",{className:"input",style:{width:"100%"},placeholder:"e.g. Lab Feishu Console",value:m,onChange:P=>_(P.target.value)})]}),s.jsx(Si,{label:"Target Workstation",options:p.map(P=>({value:P.id,label:P.name,description:P.online?"Online":"Offline"})),value:h,onChange:P=>v(P)})]}),s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:10},children:[s.jsx(Si,{label:"Default Root",options:[{value:"",label:"(First host root)"},...((D==null?void 0:D.roots)||[]).map(P=>({value:P.id,label:`[${P.mode.toUpperCase()}] ${P.name}`,description:P.path}))],value:w,onChange:P=>A(P)}),s.jsx(Si,{label:"Default Scope",options:((D==null?void 0:D.scopes)||[{name:"wsl",display_name:"WSL"}]).map(P=>({value:P.name,label:`[${P.name}]`})),value:b,onChange:P=>l(P)}),s.jsx(Si,{label:"Default Harness",options:[{value:"antigravity",label:"Antigravity"},{value:"claude-code",label:"Claude Code"},{value:"codex",label:"OpenAI Codex"},{value:"dsh",label:"DeepSeek Harness"},{value:"opencode",label:"OpenCode"},{value:"codebuddy",label:"WorkBuddy"}],value:d,onChange:P=>o(P)})]}),Z&&s.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(250px, 1fr))",gap:12,paddingTop:10,borderTop:"1px solid var(--line)"},children:Z.fields.filter(P=>!(c==="feishu"&&P.name==="verification_token"&&u.channel_mode!=="webhook")).map(P=>s.jsx("div",{children:P.type==="select"?s.jsx(Si,{label:`${P.label}${P.required?" *":""}`,hint:P.help,options:(P.options||[]).map(fe=>({value:fe,label:fe})),value:String(u[P.name]??P.default??""),onChange:fe=>g(ue=>({...ue,[P.name]:fe}))}):s.jsxs(s.Fragment,{children:[s.jsxs("label",{style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:4},children:[P.label," ",P.required?"*":""]}),P.type==="textarea"?s.jsx("textarea",{className:"textarea",rows:2,style:{width:"100%"},placeholder:P.placeholder,value:String(u[P.name]??""),onChange:fe=>g(ue=>({...ue,[P.name]:fe.target.value}))}):s.jsx("input",{className:"input",style:{width:"100%"},type:P.type==="password"?"password":P.type==="number"?"number":"text",placeholder:P.placeholder,value:String(u[P.name]??""),onChange:fe=>g(ue=>({...ue,[P.name]:P.type==="number"?Number(fe.target.value):fe.target.value}))}),P.help&&s.jsx("div",{style:{fontSize:11,color:"var(--muted)",marginTop:3},children:P.help})]})},P.name))}),s.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:s.jsx(ot,{variant:"primary",type:"submit",disabled:!m.trim()||!h,children:"Create Connection"})})]})]}),c==="feishu"&&s.jsx(n2,{title:"Feishu Bot Setup Guide (WebSocket Recommended)",groups:p2}),s.jsxs("div",{className:"card",children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600,marginBottom:12},children:[s.jsx(Zu,{size:16,style:{color:"var(--accent)"}}),"Configured Connections",s.jsx(Qe,{count:I.length,tone:"neutral"})]}),I.length===0?s.jsx(sn,{bare:!0,title:"No entry points created yet",text:"Add a Feishu bot or Webhook trigger above to dispatch tasks remotely."}):s.jsxs("table",{className:"data-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Name"}),s.jsx("th",{children:"Kind"}),s.jsx("th",{children:"Route"}),s.jsx("th",{children:"Transport / Endpoint"}),s.jsx("th",{children:"Enabled"}),s.jsx("th",{children:"Actions"})]})}),s.jsx("tbody",{children:I.map(P=>{var fe;return s.jsxs("tr",{children:[s.jsx("td",{style:{fontWeight:550},children:P.name}),s.jsx("td",{children:s.jsx(Qe,{tone:"neutral",children:P.kind})}),s.jsxs("td",{className:"mono",style:{fontSize:11.5},children:[P.harness||"antigravity"," · [",P.scope||"wsl","]"]}),s.jsx("td",{className:"mono",style:{fontSize:11.5,color:"var(--muted)",maxWidth:260,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:P.kind==="feishu"&&((fe=P.config)==null?void 0:fe.channel_mode)!=="webhook"?"WebSocket Outbound":P.webhook_url}),s.jsx("td",{children:s.jsx(Wu,{size:"sm","aria-label":`Toggle ${P.name}`,checked:P.enabled,onChange:ue=>L(P,ue.target.checked)})}),s.jsx("td",{children:s.jsxs("div",{style:{display:"flex",gap:4},children:[s.jsx(Bt,{content:"Inspect & Simulate",children:s.jsx(ot,{variant:"ghost",size:"sm","aria-label":`Inspect ${P.name}`,icon:s.jsx(k0,{size:13}),onClick:()=>U(P)})}),P.kind!=="feishu"&&s.jsx(Bt,{content:"Rotate Webhook Bearer Secret",children:s.jsx(ot,{variant:"ghost",size:"sm","aria-label":`Rotate secret for ${P.name}`,icon:s.jsx(T0,{size:13}),onClick:()=>J(P.id)})}),s.jsx(Bt,{content:"Delete connection",children:s.jsx(ot,{variant:"destructive",size:"sm","aria-label":`Delete ${P.name}`,icon:s.jsx(z0,{size:13}),onClick:()=>K(P.id)})})]})})]},P.id)})})]})]}),M&&s.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600},children:["Inspector · ",M.name,s.jsx(Qe,{tone:"neutral",children:M.kind})]}),s.jsx(ot,{variant:"ghost",size:"sm","aria-label":"Close inspector",icon:s.jsx(Io,{size:15}),onClick:()=>q(null)})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("input",{className:"input mono",style:{flex:1},value:ee,onChange:P=>te(P.target.value)}),s.jsx(ot,{variant:"primary",size:"sm",icon:s.jsx(tb,{size:13}),onClick:N,children:"Simulate & Preview Card 2.0"})]}),re&&s.jsx(Qu,{language:"json",filename:"Simulated Dispatch & Card 2.0 Payload",code:JSON.stringify(re,null,2),maxHeight:260}),s.jsxs("div",{style:{fontSize:12,fontWeight:600},children:["Recent Triggers (",W.length,") & Deliveries (",$.length,")"]}),W.length===0?s.jsx("div",{style:{fontSize:12,color:"var(--muted)"},children:"No triggers recorded yet."}):s.jsxs("table",{className:"data-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Trigger"}),s.jsx("th",{children:"State"}),s.jsx("th",{children:"Source"}),s.jsx("th",{children:"Reason"})]})}),s.jsx("tbody",{children:W.map(P=>s.jsxs("tr",{children:[s.jsx("td",{className:"mono",children:P.id}),s.jsx("td",{children:s.jsx(Qe,{tone:"neutral",children:P.state})}),s.jsx("td",{className:"mono",children:P.source_ref}),s.jsx("td",{style:{color:"var(--muted)"},children:P.reason||"—"})]},P.id))})]}),$.length>0&&s.jsxs("table",{className:"data-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Delivery"}),s.jsx("th",{children:"Phase"}),s.jsx("th",{children:"State"}),s.jsx("th",{children:"Replay"})]})}),s.jsx("tbody",{children:$.map(P=>s.jsxs("tr",{children:[s.jsx("td",{className:"mono",children:P.id}),s.jsx("td",{className:"mono",children:P.phase}),s.jsx("td",{children:s.jsx(Qe,{tone:"neutral",children:P.state})}),s.jsx("td",{children:s.jsx(ot,{variant:"secondary",size:"sm",icon:s.jsx(A0,{size:11}),onClick:()=>oe(M.id,P.id),children:"Replay"})})]},P.id))})]})]})]}),s.jsx(Ju,{open:!!j,onOpenChange:P=>{P||E("")},title:"One-Time Webhook Bearer Secret",description:"Copy this secret now. For security, it will never be shown again.",footer:s.jsx(ot,{variant:"primary",onClick:()=>E(""),children:"Done"}),children:s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("input",{className:"input mono",readOnly:!0,value:j,style:{flex:1}}),s.jsx(ot,{variant:"secondary",icon:s.jsx(S0,{size:13}),onClick:()=>{var P;return(P=navigator.clipboard)==null?void 0:P.writeText(j)},children:"Copy"})]})})]})};var Bu={exports:{}},b0;function g2(){return b0||(b0=1,(function(p,x){(function(D,k){p.exports=k()})(globalThis,(()=>(()=>{var D={4567:function(z,c,f){var m=this&&this.__decorate||function(o,u,g,j){var E,S=arguments.length,y=S<3?u:j===null?j=Object.getOwnPropertyDescriptor(u,g):j;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")y=Reflect.decorate(o,u,g,j);else for(var M=o.length-1;M>=0;M--)(E=o[M])&&(y=(S<3?E(y):S>3?E(u,g,y):E(u,g))||y);return S>3&&y&&Object.defineProperty(u,g,y),y},_=this&&this.__param||function(o,u){return function(g,j){u(g,j,o)}};Object.defineProperty(c,"__esModule",{value:!0}),c.AccessibilityManager=void 0;const h=f(9042),v=f(9924),w=f(844),A=f(4725),b=f(2585),l=f(3656);let d=c.AccessibilityManager=class extends w.Disposable{constructor(o,u,g,j){super(),this._terminal=o,this._coreBrowserService=g,this._renderService=j,this._rowColumns=new WeakMap,this._liveRegionLineCount=0,this._charsToConsume=[],this._charsToAnnounce="",this._accessibilityContainer=this._coreBrowserService.mainDocument.createElement("div"),this._accessibilityContainer.classList.add("xterm-accessibility"),this._rowContainer=this._coreBrowserService.mainDocument.createElement("div"),this._rowContainer.setAttribute("role","list"),this._rowContainer.classList.add("xterm-accessibility-tree"),this._rowElements=[];for(let E=0;E<this._terminal.rows;E++)this._rowElements[E]=this._createAccessibilityTreeNode(),this._rowContainer.appendChild(this._rowElements[E]);if(this._topBoundaryFocusListener=E=>this._handleBoundaryFocus(E,0),this._bottomBoundaryFocusListener=E=>this._handleBoundaryFocus(E,1),this._rowElements[0].addEventListener("focus",this._topBoundaryFocusListener),this._rowElements[this._rowElements.length-1].addEventListener("focus",this._bottomBoundaryFocusListener),this._refreshRowsDimensions(),this._accessibilityContainer.appendChild(this._rowContainer),this._liveRegion=this._coreBrowserService.mainDocument.createElement("div"),this._liveRegion.classList.add("live-region"),this._liveRegion.setAttribute("aria-live","assertive"),this._accessibilityContainer.appendChild(this._liveRegion),this._liveRegionDebouncer=this.register(new v.TimeBasedDebouncer(this._renderRows.bind(this))),!this._terminal.element)throw new Error("Cannot enable accessibility before Terminal.open");this._terminal.element.insertAdjacentElement("afterbegin",this._accessibilityContainer),this.register(this._terminal.onResize((E=>this._handleResize(E.rows)))),this.register(this._terminal.onRender((E=>this._refreshRows(E.start,E.end)))),this.register(this._terminal.onScroll((()=>this._refreshRows()))),this.register(this._terminal.onA11yChar((E=>this._handleChar(E)))),this.register(this._terminal.onLineFeed((()=>this._handleChar(`
`)))),this.register(this._terminal.onA11yTab((E=>this._handleTab(E)))),this.register(this._terminal.onKey((E=>this._handleKey(E.key)))),this.register(this._terminal.onBlur((()=>this._clearLiveRegion()))),this.register(this._renderService.onDimensionsChange((()=>this._refreshRowsDimensions()))),this.register((0,l.addDisposableDomListener)(document,"selectionchange",(()=>this._handleSelectionChange()))),this.register(this._coreBrowserService.onDprChange((()=>this._refreshRowsDimensions()))),this._refreshRows(),this.register((0,w.toDisposable)((()=>{this._accessibilityContainer.remove(),this._rowElements.length=0})))}_handleTab(o){for(let u=0;u<o;u++)this._handleChar(" ")}_handleChar(o){this._liveRegionLineCount<21&&(this._charsToConsume.length>0?this._charsToConsume.shift()!==o&&(this._charsToAnnounce+=o):this._charsToAnnounce+=o,o===`
`&&(this._liveRegionLineCount++,this._liveRegionLineCount===21&&(this._liveRegion.textContent+=h.tooMuchOutput)))}_clearLiveRegion(){this._liveRegion.textContent="",this._liveRegionLineCount=0}_handleKey(o){this._clearLiveRegion(),new RegExp("\\p{Control}","u").test(o)||this._charsToConsume.push(o)}_refreshRows(o,u){this._liveRegionDebouncer.refresh(o,u,this._terminal.rows)}_renderRows(o,u){const g=this._terminal.buffer,j=g.lines.length.toString();for(let E=o;E<=u;E++){const S=g.lines.get(g.ydisp+E),y=[],M=(S==null?void 0:S.translateToString(!0,void 0,void 0,y))||"",q=(g.ydisp+E+1).toString(),W=this._rowElements[E];W&&(M.length===0?(W.innerText=" ",this._rowColumns.set(W,[0,1])):(W.textContent=M,this._rowColumns.set(W,y)),W.setAttribute("aria-posinset",q),W.setAttribute("aria-setsize",j))}this._announceCharacters()}_announceCharacters(){this._charsToAnnounce.length!==0&&(this._liveRegion.textContent+=this._charsToAnnounce,this._charsToAnnounce="")}_handleBoundaryFocus(o,u){const g=o.target,j=this._rowElements[u===0?1:this._rowElements.length-2];if(g.getAttribute("aria-posinset")===(u===0?"1":`${this._terminal.buffer.lines.length}`)||o.relatedTarget!==j)return;let E,S;if(u===0?(E=g,S=this._rowElements.pop(),this._rowContainer.removeChild(S)):(E=this._rowElements.shift(),S=g,this._rowContainer.removeChild(E)),E.removeEventListener("focus",this._topBoundaryFocusListener),S.removeEventListener("focus",this._bottomBoundaryFocusListener),u===0){const y=this._createAccessibilityTreeNode();this._rowElements.unshift(y),this._rowContainer.insertAdjacentElement("afterbegin",y)}else{const y=this._createAccessibilityTreeNode();this._rowElements.push(y),this._rowContainer.appendChild(y)}this._rowElements[0].addEventListener("focus",this._topBoundaryFocusListener),this._rowElements[this._rowElements.length-1].addEventListener("focus",this._bottomBoundaryFocusListener),this._terminal.scrollLines(u===0?-1:1),this._rowElements[u===0?1:this._rowElements.length-2].focus(),o.preventDefault(),o.stopImmediatePropagation()}_handleSelectionChange(){var M;if(this._rowElements.length===0)return;const o=document.getSelection();if(!o)return;if(o.isCollapsed)return void(this._rowContainer.contains(o.anchorNode)&&this._terminal.clearSelection());if(!o.anchorNode||!o.focusNode)return void console.error("anchorNode and/or focusNode are null");let u={node:o.anchorNode,offset:o.anchorOffset},g={node:o.focusNode,offset:o.focusOffset};if((u.node.compareDocumentPosition(g.node)&Node.DOCUMENT_POSITION_PRECEDING||u.node===g.node&&u.offset>g.offset)&&([u,g]=[g,u]),u.node.compareDocumentPosition(this._rowElements[0])&(Node.DOCUMENT_POSITION_CONTAINED_BY|Node.DOCUMENT_POSITION_FOLLOWING)&&(u={node:this._rowElements[0].childNodes[0],offset:0}),!this._rowContainer.contains(u.node))return;const j=this._rowElements.slice(-1)[0];if(g.node.compareDocumentPosition(j)&(Node.DOCUMENT_POSITION_CONTAINED_BY|Node.DOCUMENT_POSITION_PRECEDING)&&(g={node:j,offset:((M=j.textContent)==null?void 0:M.length)??0}),!this._rowContainer.contains(g.node))return;const E=({node:q,offset:W})=>{const G=q instanceof Text?q.parentNode:q;let $=parseInt(G==null?void 0:G.getAttribute("aria-posinset"),10)-1;if(isNaN($))return console.warn("row is invalid. Race condition?"),null;const V=this._rowColumns.get(G);if(!V)return console.warn("columns is null. Race condition?"),null;let ee=W<V.length?V[W]:V.slice(-1)[0]+1;return ee>=this._terminal.cols&&(++$,ee=0),{row:$,column:ee}},S=E(u),y=E(g);if(S&&y){if(S.row>y.row||S.row===y.row&&S.column>=y.column)throw new Error("invalid range");this._terminal.select(S.column,S.row,(y.row-S.row)*this._terminal.cols-S.column+y.column)}}_handleResize(o){this._rowElements[this._rowElements.length-1].removeEventListener("focus",this._bottomBoundaryFocusListener);for(let u=this._rowContainer.children.length;u<this._terminal.rows;u++)this._rowElements[u]=this._createAccessibilityTreeNode(),this._rowContainer.appendChild(this._rowElements[u]);for(;this._rowElements.length>o;)this._rowContainer.removeChild(this._rowElements.pop());this._rowElements[this._rowElements.length-1].addEventListener("focus",this._bottomBoundaryFocusListener),this._refreshRowsDimensions()}_createAccessibilityTreeNode(){const o=this._coreBrowserService.mainDocument.createElement("div");return o.setAttribute("role","listitem"),o.tabIndex=-1,this._refreshRowDimensions(o),o}_refreshRowsDimensions(){if(this._renderService.dimensions.css.cell.height){this._accessibilityContainer.style.width=`${this._renderService.dimensions.css.canvas.width}px`,this._rowElements.length!==this._terminal.rows&&this._handleResize(this._terminal.rows);for(let o=0;o<this._terminal.rows;o++)this._refreshRowDimensions(this._rowElements[o])}}_refreshRowDimensions(o){o.style.height=`${this._renderService.dimensions.css.cell.height}px`}};c.AccessibilityManager=d=m([_(1,b.IInstantiationService),_(2,A.ICoreBrowserService),_(3,A.IRenderService)],d)},3614:(z,c)=>{function f(v){return v.replace(/\r?\n/g,"\r")}function m(v,w){return w?"\x1B[200~"+v+"\x1B[201~":v}function _(v,w,A,b){v=m(v=f(v),A.decPrivateModes.bracketedPasteMode&&b.rawOptions.ignoreBracketedPasteMode!==!0),A.triggerDataEvent(v,!0),w.value=""}function h(v,w,A){const b=A.getBoundingClientRect(),l=v.clientX-b.left-10,d=v.clientY-b.top-10;w.style.width="20px",w.style.height="20px",w.style.left=`${l}px`,w.style.top=`${d}px`,w.style.zIndex="1000",w.focus()}Object.defineProperty(c,"__esModule",{value:!0}),c.rightClickHandler=c.moveTextAreaUnderMouseCursor=c.paste=c.handlePasteEvent=c.copyHandler=c.bracketTextForPaste=c.prepareTextForTerminal=void 0,c.prepareTextForTerminal=f,c.bracketTextForPaste=m,c.copyHandler=function(v,w){v.clipboardData&&v.clipboardData.setData("text/plain",w.selectionText),v.preventDefault()},c.handlePasteEvent=function(v,w,A,b){v.stopPropagation(),v.clipboardData&&_(v.clipboardData.getData("text/plain"),w,A,b)},c.paste=_,c.moveTextAreaUnderMouseCursor=h,c.rightClickHandler=function(v,w,A,b,l){h(v,w,A),l&&b.rightClickSelect(v),w.value=b.selectionText,w.select()}},7239:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ColorContrastCache=void 0;const m=f(1505);c.ColorContrastCache=class{constructor(){this._color=new m.TwoKeyMap,this._css=new m.TwoKeyMap}setCss(_,h,v){this._css.set(_,h,v)}getCss(_,h){return this._css.get(_,h)}setColor(_,h,v){this._color.set(_,h,v)}getColor(_,h){return this._color.get(_,h)}clear(){this._color.clear(),this._css.clear()}}},3656:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.addDisposableDomListener=void 0,c.addDisposableDomListener=function(f,m,_,h){f.addEventListener(m,_,h);let v=!1;return{dispose:()=>{v||(v=!0,f.removeEventListener(m,_,h))}}}},3551:function(z,c,f){var m=this&&this.__decorate||function(d,o,u,g){var j,E=arguments.length,S=E<3?o:g===null?g=Object.getOwnPropertyDescriptor(o,u):g;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")S=Reflect.decorate(d,o,u,g);else for(var y=d.length-1;y>=0;y--)(j=d[y])&&(S=(E<3?j(S):E>3?j(o,u,S):j(o,u))||S);return E>3&&S&&Object.defineProperty(o,u,S),S},_=this&&this.__param||function(d,o){return function(u,g){o(u,g,d)}};Object.defineProperty(c,"__esModule",{value:!0}),c.Linkifier=void 0;const h=f(3656),v=f(8460),w=f(844),A=f(2585),b=f(4725);let l=c.Linkifier=class extends w.Disposable{get currentLink(){return this._currentLink}constructor(d,o,u,g,j){super(),this._element=d,this._mouseService=o,this._renderService=u,this._bufferService=g,this._linkProviderService=j,this._linkCacheDisposables=[],this._isMouseOut=!0,this._wasResized=!1,this._activeLine=-1,this._onShowLinkUnderline=this.register(new v.EventEmitter),this.onShowLinkUnderline=this._onShowLinkUnderline.event,this._onHideLinkUnderline=this.register(new v.EventEmitter),this.onHideLinkUnderline=this._onHideLinkUnderline.event,this.register((0,w.getDisposeArrayDisposable)(this._linkCacheDisposables)),this.register((0,w.toDisposable)((()=>{var E;this._lastMouseEvent=void 0,(E=this._activeProviderReplies)==null||E.clear()}))),this.register(this._bufferService.onResize((()=>{this._clearCurrentLink(),this._wasResized=!0}))),this.register((0,h.addDisposableDomListener)(this._element,"mouseleave",(()=>{this._isMouseOut=!0,this._clearCurrentLink()}))),this.register((0,h.addDisposableDomListener)(this._element,"mousemove",this._handleMouseMove.bind(this))),this.register((0,h.addDisposableDomListener)(this._element,"mousedown",this._handleMouseDown.bind(this))),this.register((0,h.addDisposableDomListener)(this._element,"mouseup",this._handleMouseUp.bind(this)))}_handleMouseMove(d){this._lastMouseEvent=d;const o=this._positionFromMouseEvent(d,this._element,this._mouseService);if(!o)return;this._isMouseOut=!1;const u=d.composedPath();for(let g=0;g<u.length;g++){const j=u[g];if(j.classList.contains("xterm"))break;if(j.classList.contains("xterm-hover"))return}this._lastBufferCell&&o.x===this._lastBufferCell.x&&o.y===this._lastBufferCell.y||(this._handleHover(o),this._lastBufferCell=o)}_handleHover(d){if(this._activeLine!==d.y||this._wasResized)return this._clearCurrentLink(),this._askForLink(d,!1),void(this._wasResized=!1);this._currentLink&&this._linkAtPosition(this._currentLink.link,d)||(this._clearCurrentLink(),this._askForLink(d,!0))}_askForLink(d,o){var g,j;this._activeProviderReplies&&o||((g=this._activeProviderReplies)==null||g.forEach((E=>{E==null||E.forEach((S=>{S.link.dispose&&S.link.dispose()}))})),this._activeProviderReplies=new Map,this._activeLine=d.y);let u=!1;for(const[E,S]of this._linkProviderService.linkProviders.entries())o?(j=this._activeProviderReplies)!=null&&j.get(E)&&(u=this._checkLinkProviderResult(E,d,u)):S.provideLinks(d.y,(y=>{var q,W;if(this._isMouseOut)return;const M=y==null?void 0:y.map((G=>({link:G})));(q=this._activeProviderReplies)==null||q.set(E,M),u=this._checkLinkProviderResult(E,d,u),((W=this._activeProviderReplies)==null?void 0:W.size)===this._linkProviderService.linkProviders.length&&this._removeIntersectingLinks(d.y,this._activeProviderReplies)}))}_removeIntersectingLinks(d,o){const u=new Set;for(let g=0;g<o.size;g++){const j=o.get(g);if(j)for(let E=0;E<j.length;E++){const S=j[E],y=S.link.range.start.y<d?0:S.link.range.start.x,M=S.link.range.end.y>d?this._bufferService.cols:S.link.range.end.x;for(let q=y;q<=M;q++){if(u.has(q)){j.splice(E--,1);break}u.add(q)}}}}_checkLinkProviderResult(d,o,u){var E;if(!this._activeProviderReplies)return u;const g=this._activeProviderReplies.get(d);let j=!1;for(let S=0;S<d;S++)this._activeProviderReplies.has(S)&&!this._activeProviderReplies.get(S)||(j=!0);if(!j&&g){const S=g.find((y=>this._linkAtPosition(y.link,o)));S&&(u=!0,this._handleNewLink(S))}if(this._activeProviderReplies.size===this._linkProviderService.linkProviders.length&&!u)for(let S=0;S<this._activeProviderReplies.size;S++){const y=(E=this._activeProviderReplies.get(S))==null?void 0:E.find((M=>this._linkAtPosition(M.link,o)));if(y){u=!0,this._handleNewLink(y);break}}return u}_handleMouseDown(){this._mouseDownLink=this._currentLink}_handleMouseUp(d){if(!this._currentLink)return;const o=this._positionFromMouseEvent(d,this._element,this._mouseService);o&&this._mouseDownLink===this._currentLink&&this._linkAtPosition(this._currentLink.link,o)&&this._currentLink.link.activate(d,this._currentLink.link.text)}_clearCurrentLink(d,o){this._currentLink&&this._lastMouseEvent&&(!d||!o||this._currentLink.link.range.start.y>=d&&this._currentLink.link.range.end.y<=o)&&(this._linkLeave(this._element,this._currentLink.link,this._lastMouseEvent),this._currentLink=void 0,(0,w.disposeArray)(this._linkCacheDisposables))}_handleNewLink(d){if(!this._lastMouseEvent)return;const o=this._positionFromMouseEvent(this._lastMouseEvent,this._element,this._mouseService);o&&this._linkAtPosition(d.link,o)&&(this._currentLink=d,this._currentLink.state={decorations:{underline:d.link.decorations===void 0||d.link.decorations.underline,pointerCursor:d.link.decorations===void 0||d.link.decorations.pointerCursor},isHovered:!0},this._linkHover(this._element,d.link,this._lastMouseEvent),d.link.decorations={},Object.defineProperties(d.link.decorations,{pointerCursor:{get:()=>{var u,g;return(g=(u=this._currentLink)==null?void 0:u.state)==null?void 0:g.decorations.pointerCursor},set:u=>{var g;(g=this._currentLink)!=null&&g.state&&this._currentLink.state.decorations.pointerCursor!==u&&(this._currentLink.state.decorations.pointerCursor=u,this._currentLink.state.isHovered&&this._element.classList.toggle("xterm-cursor-pointer",u))}},underline:{get:()=>{var u,g;return(g=(u=this._currentLink)==null?void 0:u.state)==null?void 0:g.decorations.underline},set:u=>{var g,j,E;(g=this._currentLink)!=null&&g.state&&((E=(j=this._currentLink)==null?void 0:j.state)==null?void 0:E.decorations.underline)!==u&&(this._currentLink.state.decorations.underline=u,this._currentLink.state.isHovered&&this._fireUnderlineEvent(d.link,u))}}}),this._linkCacheDisposables.push(this._renderService.onRenderedViewportChange((u=>{if(!this._currentLink)return;const g=u.start===0?0:u.start+1+this._bufferService.buffer.ydisp,j=this._bufferService.buffer.ydisp+1+u.end;if(this._currentLink.link.range.start.y>=g&&this._currentLink.link.range.end.y<=j&&(this._clearCurrentLink(g,j),this._lastMouseEvent)){const E=this._positionFromMouseEvent(this._lastMouseEvent,this._element,this._mouseService);E&&this._askForLink(E,!1)}}))))}_linkHover(d,o,u){var g;(g=this._currentLink)!=null&&g.state&&(this._currentLink.state.isHovered=!0,this._currentLink.state.decorations.underline&&this._fireUnderlineEvent(o,!0),this._currentLink.state.decorations.pointerCursor&&d.classList.add("xterm-cursor-pointer")),o.hover&&o.hover(u,o.text)}_fireUnderlineEvent(d,o){const u=d.range,g=this._bufferService.buffer.ydisp,j=this._createLinkUnderlineEvent(u.start.x-1,u.start.y-g-1,u.end.x,u.end.y-g-1,void 0);(o?this._onShowLinkUnderline:this._onHideLinkUnderline).fire(j)}_linkLeave(d,o,u){var g;(g=this._currentLink)!=null&&g.state&&(this._currentLink.state.isHovered=!1,this._currentLink.state.decorations.underline&&this._fireUnderlineEvent(o,!1),this._currentLink.state.decorations.pointerCursor&&d.classList.remove("xterm-cursor-pointer")),o.leave&&o.leave(u,o.text)}_linkAtPosition(d,o){const u=d.range.start.y*this._bufferService.cols+d.range.start.x,g=d.range.end.y*this._bufferService.cols+d.range.end.x,j=o.y*this._bufferService.cols+o.x;return u<=j&&j<=g}_positionFromMouseEvent(d,o,u){const g=u.getCoords(d,o,this._bufferService.cols,this._bufferService.rows);if(g)return{x:g[0],y:g[1]+this._bufferService.buffer.ydisp}}_createLinkUnderlineEvent(d,o,u,g,j){return{x1:d,y1:o,x2:u,y2:g,cols:this._bufferService.cols,fg:j}}};c.Linkifier=l=m([_(1,b.IMouseService),_(2,b.IRenderService),_(3,A.IBufferService),_(4,b.ILinkProviderService)],l)},9042:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.tooMuchOutput=c.promptLabel=void 0,c.promptLabel="Terminal input",c.tooMuchOutput="Too much output to announce, navigate to rows manually to read"},3730:function(z,c,f){var m=this&&this.__decorate||function(b,l,d,o){var u,g=arguments.length,j=g<3?l:o===null?o=Object.getOwnPropertyDescriptor(l,d):o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")j=Reflect.decorate(b,l,d,o);else for(var E=b.length-1;E>=0;E--)(u=b[E])&&(j=(g<3?u(j):g>3?u(l,d,j):u(l,d))||j);return g>3&&j&&Object.defineProperty(l,d,j),j},_=this&&this.__param||function(b,l){return function(d,o){l(d,o,b)}};Object.defineProperty(c,"__esModule",{value:!0}),c.OscLinkProvider=void 0;const h=f(511),v=f(2585);let w=c.OscLinkProvider=class{constructor(b,l,d){this._bufferService=b,this._optionsService=l,this._oscLinkService=d}provideLinks(b,l){var M;const d=this._bufferService.buffer.lines.get(b-1);if(!d)return void l(void 0);const o=[],u=this._optionsService.rawOptions.linkHandler,g=new h.CellData,j=d.getTrimmedLength();let E=-1,S=-1,y=!1;for(let q=0;q<j;q++)if(S!==-1||d.hasContent(q)){if(d.loadCell(q,g),g.hasExtendedAttrs()&&g.extended.urlId){if(S===-1){S=q,E=g.extended.urlId;continue}y=g.extended.urlId!==E}else S!==-1&&(y=!0);if(y||S!==-1&&q===j-1){const W=(M=this._oscLinkService.getLinkData(E))==null?void 0:M.uri;if(W){const G={start:{x:S+1,y:b},end:{x:q+(y||q!==j-1?0:1),y:b}};let $=!1;if(!(u!=null&&u.allowNonHttpProtocols))try{const V=new URL(W);["http:","https:"].includes(V.protocol)||($=!0)}catch{$=!0}$||o.push({text:W,range:G,activate:(V,ee)=>u?u.activate(V,ee,G):A(0,ee),hover:(V,ee)=>{var te;return(te=u==null?void 0:u.hover)==null?void 0:te.call(u,V,ee,G)},leave:(V,ee)=>{var te;return(te=u==null?void 0:u.leave)==null?void 0:te.call(u,V,ee,G)}})}y=!1,g.hasExtendedAttrs()&&g.extended.urlId?(S=q,E=g.extended.urlId):(S=-1,E=-1)}}l(o)}};function A(b,l){if(confirm(`Do you want to navigate to ${l}?

WARNING: This link could potentially be dangerous`)){const d=window.open();if(d){try{d.opener=null}catch{}d.location.href=l}else console.warn("Opening link blocked as opener could not be cleared")}}c.OscLinkProvider=w=m([_(0,v.IBufferService),_(1,v.IOptionsService),_(2,v.IOscLinkService)],w)},6193:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.RenderDebouncer=void 0,c.RenderDebouncer=class{constructor(f,m){this._renderCallback=f,this._coreBrowserService=m,this._refreshCallbacks=[]}dispose(){this._animationFrame&&(this._coreBrowserService.window.cancelAnimationFrame(this._animationFrame),this._animationFrame=void 0)}addRefreshCallback(f){return this._refreshCallbacks.push(f),this._animationFrame||(this._animationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>this._innerRefresh()))),this._animationFrame}refresh(f,m,_){this._rowCount=_,f=f!==void 0?f:0,m=m!==void 0?m:this._rowCount-1,this._rowStart=this._rowStart!==void 0?Math.min(this._rowStart,f):f,this._rowEnd=this._rowEnd!==void 0?Math.max(this._rowEnd,m):m,this._animationFrame||(this._animationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>this._innerRefresh())))}_innerRefresh(){if(this._animationFrame=void 0,this._rowStart===void 0||this._rowEnd===void 0||this._rowCount===void 0)return void this._runRefreshCallbacks();const f=Math.max(this._rowStart,0),m=Math.min(this._rowEnd,this._rowCount-1);this._rowStart=void 0,this._rowEnd=void 0,this._renderCallback(f,m),this._runRefreshCallbacks()}_runRefreshCallbacks(){for(const f of this._refreshCallbacks)f(0);this._refreshCallbacks=[]}}},3236:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Terminal=void 0;const m=f(3614),_=f(3656),h=f(3551),v=f(9042),w=f(3730),A=f(1680),b=f(3107),l=f(5744),d=f(2950),o=f(1296),u=f(428),g=f(4269),j=f(5114),E=f(8934),S=f(3230),y=f(9312),M=f(4725),q=f(6731),W=f(8055),G=f(8969),$=f(8460),V=f(844),ee=f(6114),te=f(8437),re=f(2584),Y=f(7399),T=f(5941),O=f(9074),F=f(2585),Z=f(5435),ae=f(4567),L=f(779);class J extends G.CoreTerminal{get onFocus(){return this._onFocus.event}get onBlur(){return this._onBlur.event}get onA11yChar(){return this._onA11yCharEmitter.event}get onA11yTab(){return this._onA11yTabEmitter.event}get onWillOpen(){return this._onWillOpen.event}constructor(U={}){super(U),this.browser=ee,this._keyDownHandled=!1,this._keyDownSeen=!1,this._keyPressHandled=!1,this._unprocessedDeadKey=!1,this._accessibilityManager=this.register(new V.MutableDisposable),this._onCursorMove=this.register(new $.EventEmitter),this.onCursorMove=this._onCursorMove.event,this._onKey=this.register(new $.EventEmitter),this.onKey=this._onKey.event,this._onRender=this.register(new $.EventEmitter),this.onRender=this._onRender.event,this._onSelectionChange=this.register(new $.EventEmitter),this.onSelectionChange=this._onSelectionChange.event,this._onTitleChange=this.register(new $.EventEmitter),this.onTitleChange=this._onTitleChange.event,this._onBell=this.register(new $.EventEmitter),this.onBell=this._onBell.event,this._onFocus=this.register(new $.EventEmitter),this._onBlur=this.register(new $.EventEmitter),this._onA11yCharEmitter=this.register(new $.EventEmitter),this._onA11yTabEmitter=this.register(new $.EventEmitter),this._onWillOpen=this.register(new $.EventEmitter),this._setup(),this._decorationService=this._instantiationService.createInstance(O.DecorationService),this._instantiationService.setService(F.IDecorationService,this._decorationService),this._linkProviderService=this._instantiationService.createInstance(L.LinkProviderService),this._instantiationService.setService(M.ILinkProviderService,this._linkProviderService),this._linkProviderService.registerLinkProvider(this._instantiationService.createInstance(w.OscLinkProvider)),this.register(this._inputHandler.onRequestBell((()=>this._onBell.fire()))),this.register(this._inputHandler.onRequestRefreshRows(((N,oe)=>this.refresh(N,oe)))),this.register(this._inputHandler.onRequestSendFocus((()=>this._reportFocus()))),this.register(this._inputHandler.onRequestReset((()=>this.reset()))),this.register(this._inputHandler.onRequestWindowsOptionsReport((N=>this._reportWindowsOptions(N)))),this.register(this._inputHandler.onColor((N=>this._handleColorEvent(N)))),this.register((0,$.forwardEvent)(this._inputHandler.onCursorMove,this._onCursorMove)),this.register((0,$.forwardEvent)(this._inputHandler.onTitleChange,this._onTitleChange)),this.register((0,$.forwardEvent)(this._inputHandler.onA11yChar,this._onA11yCharEmitter)),this.register((0,$.forwardEvent)(this._inputHandler.onA11yTab,this._onA11yTabEmitter)),this.register(this._bufferService.onResize((N=>this._afterResize(N.cols,N.rows)))),this.register((0,V.toDisposable)((()=>{var N,oe;this._customKeyEventHandler=void 0,(oe=(N=this.element)==null?void 0:N.parentNode)==null||oe.removeChild(this.element)})))}_handleColorEvent(U){if(this._themeService)for(const N of U){let oe,X="";switch(N.index){case 256:oe="foreground",X="10";break;case 257:oe="background",X="11";break;case 258:oe="cursor",X="12";break;default:oe="ansi",X="4;"+N.index}switch(N.type){case 0:const ie=W.color.toColorRGB(oe==="ansi"?this._themeService.colors.ansi[N.index]:this._themeService.colors[oe]);this.coreService.triggerDataEvent(`${re.C0.ESC}]${X};${(0,T.toRgbString)(ie)}${re.C1_ESCAPED.ST}`);break;case 1:if(oe==="ansi")this._themeService.modifyColors((ce=>ce.ansi[N.index]=W.channels.toColor(...N.color)));else{const ce=oe;this._themeService.modifyColors((P=>P[ce]=W.channels.toColor(...N.color)))}break;case 2:this._themeService.restoreColor(N.index)}}}_setup(){super._setup(),this._customKeyEventHandler=void 0}get buffer(){return this.buffers.active}focus(){this.textarea&&this.textarea.focus({preventScroll:!0})}_handleScreenReaderModeOptionChange(U){U?!this._accessibilityManager.value&&this._renderService&&(this._accessibilityManager.value=this._instantiationService.createInstance(ae.AccessibilityManager,this)):this._accessibilityManager.clear()}_handleTextAreaFocus(U){this.coreService.decPrivateModes.sendFocus&&this.coreService.triggerDataEvent(re.C0.ESC+"[I"),this.element.classList.add("focus"),this._showCursor(),this._onFocus.fire()}blur(){var U;return(U=this.textarea)==null?void 0:U.blur()}_handleTextAreaBlur(){this.textarea.value="",this.refresh(this.buffer.y,this.buffer.y),this.coreService.decPrivateModes.sendFocus&&this.coreService.triggerDataEvent(re.C0.ESC+"[O"),this.element.classList.remove("focus"),this._onBlur.fire()}_syncTextArea(){if(!this.textarea||!this.buffer.isCursorInViewport||this._compositionHelper.isComposing||!this._renderService)return;const U=this.buffer.ybase+this.buffer.y,N=this.buffer.lines.get(U);if(!N)return;const oe=Math.min(this.buffer.x,this.cols-1),X=this._renderService.dimensions.css.cell.height,ie=N.getWidth(oe),ce=this._renderService.dimensions.css.cell.width*ie,P=this.buffer.y*this._renderService.dimensions.css.cell.height,fe=oe*this._renderService.dimensions.css.cell.width;this.textarea.style.left=fe+"px",this.textarea.style.top=P+"px",this.textarea.style.width=ce+"px",this.textarea.style.height=X+"px",this.textarea.style.lineHeight=X+"px",this.textarea.style.zIndex="-5"}_initGlobal(){this._bindKeys(),this.register((0,_.addDisposableDomListener)(this.element,"copy",(N=>{this.hasSelection()&&(0,m.copyHandler)(N,this._selectionService)})));const U=N=>(0,m.handlePasteEvent)(N,this.textarea,this.coreService,this.optionsService);this.register((0,_.addDisposableDomListener)(this.textarea,"paste",U)),this.register((0,_.addDisposableDomListener)(this.element,"paste",U)),ee.isFirefox?this.register((0,_.addDisposableDomListener)(this.element,"mousedown",(N=>{N.button===2&&(0,m.rightClickHandler)(N,this.textarea,this.screenElement,this._selectionService,this.options.rightClickSelectsWord)}))):this.register((0,_.addDisposableDomListener)(this.element,"contextmenu",(N=>{(0,m.rightClickHandler)(N,this.textarea,this.screenElement,this._selectionService,this.options.rightClickSelectsWord)}))),ee.isLinux&&this.register((0,_.addDisposableDomListener)(this.element,"auxclick",(N=>{N.button===1&&(0,m.moveTextAreaUnderMouseCursor)(N,this.textarea,this.screenElement)})))}_bindKeys(){this.register((0,_.addDisposableDomListener)(this.textarea,"keyup",(U=>this._keyUp(U)),!0)),this.register((0,_.addDisposableDomListener)(this.textarea,"keydown",(U=>this._keyDown(U)),!0)),this.register((0,_.addDisposableDomListener)(this.textarea,"keypress",(U=>this._keyPress(U)),!0)),this.register((0,_.addDisposableDomListener)(this.textarea,"compositionstart",(()=>this._compositionHelper.compositionstart()))),this.register((0,_.addDisposableDomListener)(this.textarea,"compositionupdate",(U=>this._compositionHelper.compositionupdate(U)))),this.register((0,_.addDisposableDomListener)(this.textarea,"compositionend",(()=>this._compositionHelper.compositionend()))),this.register((0,_.addDisposableDomListener)(this.textarea,"input",(U=>this._inputEvent(U)),!0)),this.register(this.onRender((()=>this._compositionHelper.updateCompositionElements())))}open(U){var oe;if(!U)throw new Error("Terminal requires a parent element.");if(U.isConnected||this._logService.debug("Terminal.open was called on an element that was not attached to the DOM"),((oe=this.element)==null?void 0:oe.ownerDocument.defaultView)&&this._coreBrowserService)return void(this.element.ownerDocument.defaultView!==this._coreBrowserService.window&&(this._coreBrowserService.window=this.element.ownerDocument.defaultView));this._document=U.ownerDocument,this.options.documentOverride&&this.options.documentOverride instanceof Document&&(this._document=this.optionsService.rawOptions.documentOverride),this.element=this._document.createElement("div"),this.element.dir="ltr",this.element.classList.add("terminal"),this.element.classList.add("xterm"),U.appendChild(this.element);const N=this._document.createDocumentFragment();this._viewportElement=this._document.createElement("div"),this._viewportElement.classList.add("xterm-viewport"),N.appendChild(this._viewportElement),this._viewportScrollArea=this._document.createElement("div"),this._viewportScrollArea.classList.add("xterm-scroll-area"),this._viewportElement.appendChild(this._viewportScrollArea),this.screenElement=this._document.createElement("div"),this.screenElement.classList.add("xterm-screen"),this.register((0,_.addDisposableDomListener)(this.screenElement,"mousemove",(X=>this.updateCursorStyle(X)))),this._helperContainer=this._document.createElement("div"),this._helperContainer.classList.add("xterm-helpers"),this.screenElement.appendChild(this._helperContainer),N.appendChild(this.screenElement),this.textarea=this._document.createElement("textarea"),this.textarea.classList.add("xterm-helper-textarea"),this.textarea.setAttribute("aria-label",v.promptLabel),ee.isChromeOS||this.textarea.setAttribute("aria-multiline","false"),this.textarea.setAttribute("autocorrect","off"),this.textarea.setAttribute("autocapitalize","off"),this.textarea.setAttribute("spellcheck","false"),this.textarea.tabIndex=0,this._coreBrowserService=this.register(this._instantiationService.createInstance(j.CoreBrowserService,this.textarea,U.ownerDocument.defaultView??window,this._document??typeof window<"u"?window.document:null)),this._instantiationService.setService(M.ICoreBrowserService,this._coreBrowserService),this.register((0,_.addDisposableDomListener)(this.textarea,"focus",(X=>this._handleTextAreaFocus(X)))),this.register((0,_.addDisposableDomListener)(this.textarea,"blur",(()=>this._handleTextAreaBlur()))),this._helperContainer.appendChild(this.textarea),this._charSizeService=this._instantiationService.createInstance(u.CharSizeService,this._document,this._helperContainer),this._instantiationService.setService(M.ICharSizeService,this._charSizeService),this._themeService=this._instantiationService.createInstance(q.ThemeService),this._instantiationService.setService(M.IThemeService,this._themeService),this._characterJoinerService=this._instantiationService.createInstance(g.CharacterJoinerService),this._instantiationService.setService(M.ICharacterJoinerService,this._characterJoinerService),this._renderService=this.register(this._instantiationService.createInstance(S.RenderService,this.rows,this.screenElement)),this._instantiationService.setService(M.IRenderService,this._renderService),this.register(this._renderService.onRenderedViewportChange((X=>this._onRender.fire(X)))),this.onResize((X=>this._renderService.resize(X.cols,X.rows))),this._compositionView=this._document.createElement("div"),this._compositionView.classList.add("composition-view"),this._compositionHelper=this._instantiationService.createInstance(d.CompositionHelper,this.textarea,this._compositionView),this._helperContainer.appendChild(this._compositionView),this._mouseService=this._instantiationService.createInstance(E.MouseService),this._instantiationService.setService(M.IMouseService,this._mouseService),this.linkifier=this.register(this._instantiationService.createInstance(h.Linkifier,this.screenElement)),this.element.appendChild(N);try{this._onWillOpen.fire(this.element)}catch{}this._renderService.hasRenderer()||this._renderService.setRenderer(this._createRenderer()),this.viewport=this._instantiationService.createInstance(A.Viewport,this._viewportElement,this._viewportScrollArea),this.viewport.onRequestScrollLines((X=>this.scrollLines(X.amount,X.suppressScrollEvent,1))),this.register(this._inputHandler.onRequestSyncScrollBar((()=>this.viewport.syncScrollArea()))),this.register(this.viewport),this.register(this.onCursorMove((()=>{this._renderService.handleCursorMove(),this._syncTextArea()}))),this.register(this.onResize((()=>this._renderService.handleResize(this.cols,this.rows)))),this.register(this.onBlur((()=>this._renderService.handleBlur()))),this.register(this.onFocus((()=>this._renderService.handleFocus()))),this.register(this._renderService.onDimensionsChange((()=>this.viewport.syncScrollArea()))),this._selectionService=this.register(this._instantiationService.createInstance(y.SelectionService,this.element,this.screenElement,this.linkifier)),this._instantiationService.setService(M.ISelectionService,this._selectionService),this.register(this._selectionService.onRequestScrollLines((X=>this.scrollLines(X.amount,X.suppressScrollEvent)))),this.register(this._selectionService.onSelectionChange((()=>this._onSelectionChange.fire()))),this.register(this._selectionService.onRequestRedraw((X=>this._renderService.handleSelectionChanged(X.start,X.end,X.columnSelectMode)))),this.register(this._selectionService.onLinuxMouseSelection((X=>{this.textarea.value=X,this.textarea.focus(),this.textarea.select()}))),this.register(this._onScroll.event((X=>{this.viewport.syncScrollArea(),this._selectionService.refresh()}))),this.register((0,_.addDisposableDomListener)(this._viewportElement,"scroll",(()=>this._selectionService.refresh()))),this.register(this._instantiationService.createInstance(b.BufferDecorationRenderer,this.screenElement)),this.register((0,_.addDisposableDomListener)(this.element,"mousedown",(X=>this._selectionService.handleMouseDown(X)))),this.coreMouseService.areMouseEventsActive?(this._selectionService.disable(),this.element.classList.add("enable-mouse-events")):this._selectionService.enable(),this.options.screenReaderMode&&(this._accessibilityManager.value=this._instantiationService.createInstance(ae.AccessibilityManager,this)),this.register(this.optionsService.onSpecificOptionChange("screenReaderMode",(X=>this._handleScreenReaderModeOptionChange(X)))),this.options.overviewRulerWidth&&(this._overviewRulerRenderer=this.register(this._instantiationService.createInstance(l.OverviewRulerRenderer,this._viewportElement,this.screenElement))),this.optionsService.onSpecificOptionChange("overviewRulerWidth",(X=>{!this._overviewRulerRenderer&&X&&this._viewportElement&&this.screenElement&&(this._overviewRulerRenderer=this.register(this._instantiationService.createInstance(l.OverviewRulerRenderer,this._viewportElement,this.screenElement)))})),this._charSizeService.measure(),this.refresh(0,this.rows-1),this._initGlobal(),this.bindMouse()}_createRenderer(){return this._instantiationService.createInstance(o.DomRenderer,this,this._document,this.element,this.screenElement,this._viewportElement,this._helperContainer,this.linkifier)}bindMouse(){const U=this,N=this.element;function oe(ce){const P=U._mouseService.getMouseReportCoords(ce,U.screenElement);if(!P)return!1;let fe,ue;switch(ce.overrideType||ce.type){case"mousemove":ue=32,ce.buttons===void 0?(fe=3,ce.button!==void 0&&(fe=ce.button<3?ce.button:3)):fe=1&ce.buttons?0:4&ce.buttons?1:2&ce.buttons?2:3;break;case"mouseup":ue=0,fe=ce.button<3?ce.button:3;break;case"mousedown":ue=1,fe=ce.button<3?ce.button:3;break;case"wheel":if(U._customWheelEventHandler&&U._customWheelEventHandler(ce)===!1||U.viewport.getLinesScrolled(ce)===0)return!1;ue=ce.deltaY<0?0:1,fe=4;break;default:return!1}return!(ue===void 0||fe===void 0||fe>4)&&U.coreMouseService.triggerMouseEvent({col:P.col,row:P.row,x:P.x,y:P.y,button:fe,action:ue,ctrl:ce.ctrlKey,alt:ce.altKey,shift:ce.shiftKey})}const X={mouseup:null,wheel:null,mousedrag:null,mousemove:null},ie={mouseup:ce=>(oe(ce),ce.buttons||(this._document.removeEventListener("mouseup",X.mouseup),X.mousedrag&&this._document.removeEventListener("mousemove",X.mousedrag)),this.cancel(ce)),wheel:ce=>(oe(ce),this.cancel(ce,!0)),mousedrag:ce=>{ce.buttons&&oe(ce)},mousemove:ce=>{ce.buttons||oe(ce)}};this.register(this.coreMouseService.onProtocolChange((ce=>{ce?(this.optionsService.rawOptions.logLevel==="debug"&&this._logService.debug("Binding to mouse events:",this.coreMouseService.explainEvents(ce)),this.element.classList.add("enable-mouse-events"),this._selectionService.disable()):(this._logService.debug("Unbinding from mouse events."),this.element.classList.remove("enable-mouse-events"),this._selectionService.enable()),8&ce?X.mousemove||(N.addEventListener("mousemove",ie.mousemove),X.mousemove=ie.mousemove):(N.removeEventListener("mousemove",X.mousemove),X.mousemove=null),16&ce?X.wheel||(N.addEventListener("wheel",ie.wheel,{passive:!1}),X.wheel=ie.wheel):(N.removeEventListener("wheel",X.wheel),X.wheel=null),2&ce?X.mouseup||(X.mouseup=ie.mouseup):(this._document.removeEventListener("mouseup",X.mouseup),X.mouseup=null),4&ce?X.mousedrag||(X.mousedrag=ie.mousedrag):(this._document.removeEventListener("mousemove",X.mousedrag),X.mousedrag=null)}))),this.coreMouseService.activeProtocol=this.coreMouseService.activeProtocol,this.register((0,_.addDisposableDomListener)(N,"mousedown",(ce=>{if(ce.preventDefault(),this.focus(),this.coreMouseService.areMouseEventsActive&&!this._selectionService.shouldForceSelection(ce))return oe(ce),X.mouseup&&this._document.addEventListener("mouseup",X.mouseup),X.mousedrag&&this._document.addEventListener("mousemove",X.mousedrag),this.cancel(ce)}))),this.register((0,_.addDisposableDomListener)(N,"wheel",(ce=>{if(!X.wheel){if(this._customWheelEventHandler&&this._customWheelEventHandler(ce)===!1)return!1;if(!this.buffer.hasScrollback){const P=this.viewport.getLinesScrolled(ce);if(P===0)return;const fe=re.C0.ESC+(this.coreService.decPrivateModes.applicationCursorKeys?"O":"[")+(ce.deltaY<0?"A":"B");let ue="";for(let xe=0;xe<Math.abs(P);xe++)ue+=fe;return this.coreService.triggerDataEvent(ue,!0),this.cancel(ce,!0)}return this.viewport.handleWheel(ce)?this.cancel(ce):void 0}}),{passive:!1})),this.register((0,_.addDisposableDomListener)(N,"touchstart",(ce=>{if(!this.coreMouseService.areMouseEventsActive)return this.viewport.handleTouchStart(ce),this.cancel(ce)}),{passive:!0})),this.register((0,_.addDisposableDomListener)(N,"touchmove",(ce=>{if(!this.coreMouseService.areMouseEventsActive)return this.viewport.handleTouchMove(ce)?void 0:this.cancel(ce)}),{passive:!1}))}refresh(U,N){var oe;(oe=this._renderService)==null||oe.refreshRows(U,N)}updateCursorStyle(U){var N;(N=this._selectionService)!=null&&N.shouldColumnSelect(U)?this.element.classList.add("column-select"):this.element.classList.remove("column-select")}_showCursor(){this.coreService.isCursorInitialized||(this.coreService.isCursorInitialized=!0,this.refresh(this.buffer.y,this.buffer.y))}scrollLines(U,N,oe=0){var X;oe===1?(super.scrollLines(U,N,oe),this.refresh(0,this.rows-1)):(X=this.viewport)==null||X.scrollLines(U)}paste(U){(0,m.paste)(U,this.textarea,this.coreService,this.optionsService)}attachCustomKeyEventHandler(U){this._customKeyEventHandler=U}attachCustomWheelEventHandler(U){this._customWheelEventHandler=U}registerLinkProvider(U){return this._linkProviderService.registerLinkProvider(U)}registerCharacterJoiner(U){if(!this._characterJoinerService)throw new Error("Terminal must be opened first");const N=this._characterJoinerService.register(U);return this.refresh(0,this.rows-1),N}deregisterCharacterJoiner(U){if(!this._characterJoinerService)throw new Error("Terminal must be opened first");this._characterJoinerService.deregister(U)&&this.refresh(0,this.rows-1)}get markers(){return this.buffer.markers}registerMarker(U){return this.buffer.addMarker(this.buffer.ybase+this.buffer.y+U)}registerDecoration(U){return this._decorationService.registerDecoration(U)}hasSelection(){return!!this._selectionService&&this._selectionService.hasSelection}select(U,N,oe){this._selectionService.setSelection(U,N,oe)}getSelection(){return this._selectionService?this._selectionService.selectionText:""}getSelectionPosition(){if(this._selectionService&&this._selectionService.hasSelection)return{start:{x:this._selectionService.selectionStart[0],y:this._selectionService.selectionStart[1]},end:{x:this._selectionService.selectionEnd[0],y:this._selectionService.selectionEnd[1]}}}clearSelection(){var U;(U=this._selectionService)==null||U.clearSelection()}selectAll(){var U;(U=this._selectionService)==null||U.selectAll()}selectLines(U,N){var oe;(oe=this._selectionService)==null||oe.selectLines(U,N)}_keyDown(U){if(this._keyDownHandled=!1,this._keyDownSeen=!0,this._customKeyEventHandler&&this._customKeyEventHandler(U)===!1)return!1;const N=this.browser.isMac&&this.options.macOptionIsMeta&&U.altKey;if(!N&&!this._compositionHelper.keydown(U))return this.options.scrollOnUserInput&&this.buffer.ybase!==this.buffer.ydisp&&this.scrollToBottom(),!1;N||U.key!=="Dead"&&U.key!=="AltGraph"||(this._unprocessedDeadKey=!0);const oe=(0,Y.evaluateKeyboardEvent)(U,this.coreService.decPrivateModes.applicationCursorKeys,this.browser.isMac,this.options.macOptionIsMeta);if(this.updateCursorStyle(U),oe.type===3||oe.type===2){const X=this.rows-1;return this.scrollLines(oe.type===2?-X:X),this.cancel(U,!0)}return oe.type===1&&this.selectAll(),!!this._isThirdLevelShift(this.browser,U)||(oe.cancel&&this.cancel(U,!0),!oe.key||!!(U.key&&!U.ctrlKey&&!U.altKey&&!U.metaKey&&U.key.length===1&&U.key.charCodeAt(0)>=65&&U.key.charCodeAt(0)<=90)||(this._unprocessedDeadKey?(this._unprocessedDeadKey=!1,!0):(oe.key!==re.C0.ETX&&oe.key!==re.C0.CR||(this.textarea.value=""),this._onKey.fire({key:oe.key,domEvent:U}),this._showCursor(),this.coreService.triggerDataEvent(oe.key,!0),!this.optionsService.rawOptions.screenReaderMode||U.altKey||U.ctrlKey?this.cancel(U,!0):void(this._keyDownHandled=!0))))}_isThirdLevelShift(U,N){const oe=U.isMac&&!this.options.macOptionIsMeta&&N.altKey&&!N.ctrlKey&&!N.metaKey||U.isWindows&&N.altKey&&N.ctrlKey&&!N.metaKey||U.isWindows&&N.getModifierState("AltGraph");return N.type==="keypress"?oe:oe&&(!N.keyCode||N.keyCode>47)}_keyUp(U){this._keyDownSeen=!1,this._customKeyEventHandler&&this._customKeyEventHandler(U)===!1||((function(N){return N.keyCode===16||N.keyCode===17||N.keyCode===18})(U)||this.focus(),this.updateCursorStyle(U),this._keyPressHandled=!1)}_keyPress(U){let N;if(this._keyPressHandled=!1,this._keyDownHandled||this._customKeyEventHandler&&this._customKeyEventHandler(U)===!1)return!1;if(this.cancel(U),U.charCode)N=U.charCode;else if(U.which===null||U.which===void 0)N=U.keyCode;else{if(U.which===0||U.charCode===0)return!1;N=U.which}return!(!N||(U.altKey||U.ctrlKey||U.metaKey)&&!this._isThirdLevelShift(this.browser,U)||(N=String.fromCharCode(N),this._onKey.fire({key:N,domEvent:U}),this._showCursor(),this.coreService.triggerDataEvent(N,!0),this._keyPressHandled=!0,this._unprocessedDeadKey=!1,0))}_inputEvent(U){if(U.data&&U.inputType==="insertText"&&(!U.composed||!this._keyDownSeen)&&!this.optionsService.rawOptions.screenReaderMode){if(this._keyPressHandled)return!1;this._unprocessedDeadKey=!1;const N=U.data;return this.coreService.triggerDataEvent(N,!0),this.cancel(U),!0}return!1}resize(U,N){U!==this.cols||N!==this.rows?super.resize(U,N):this._charSizeService&&!this._charSizeService.hasValidSize&&this._charSizeService.measure()}_afterResize(U,N){var oe,X;(oe=this._charSizeService)==null||oe.measure(),(X=this.viewport)==null||X.syncScrollArea(!0)}clear(){var U;if(this.buffer.ybase!==0||this.buffer.y!==0){this.buffer.clearAllMarkers(),this.buffer.lines.set(0,this.buffer.lines.get(this.buffer.ybase+this.buffer.y)),this.buffer.lines.length=1,this.buffer.ydisp=0,this.buffer.ybase=0,this.buffer.y=0;for(let N=1;N<this.rows;N++)this.buffer.lines.push(this.buffer.getBlankLine(te.DEFAULT_ATTR_DATA));this._onScroll.fire({position:this.buffer.ydisp,source:0}),(U=this.viewport)==null||U.reset(),this.refresh(0,this.rows-1)}}reset(){var N,oe;this.options.rows=this.rows,this.options.cols=this.cols;const U=this._customKeyEventHandler;this._setup(),super.reset(),(N=this._selectionService)==null||N.reset(),this._decorationService.reset(),(oe=this.viewport)==null||oe.reset(),this._customKeyEventHandler=U,this.refresh(0,this.rows-1)}clearTextureAtlas(){var U;(U=this._renderService)==null||U.clearTextureAtlas()}_reportFocus(){var U;(U=this.element)!=null&&U.classList.contains("focus")?this.coreService.triggerDataEvent(re.C0.ESC+"[I"):this.coreService.triggerDataEvent(re.C0.ESC+"[O")}_reportWindowsOptions(U){if(this._renderService)switch(U){case Z.WindowsOptionsReportType.GET_WIN_SIZE_PIXELS:const N=this._renderService.dimensions.css.canvas.width.toFixed(0),oe=this._renderService.dimensions.css.canvas.height.toFixed(0);this.coreService.triggerDataEvent(`${re.C0.ESC}[4;${oe};${N}t`);break;case Z.WindowsOptionsReportType.GET_CELL_SIZE_PIXELS:const X=this._renderService.dimensions.css.cell.width.toFixed(0),ie=this._renderService.dimensions.css.cell.height.toFixed(0);this.coreService.triggerDataEvent(`${re.C0.ESC}[6;${ie};${X}t`)}}cancel(U,N){if(this.options.cancelEvents||N)return U.preventDefault(),U.stopPropagation(),!1}}c.Terminal=J},9924:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.TimeBasedDebouncer=void 0,c.TimeBasedDebouncer=class{constructor(f,m=1e3){this._renderCallback=f,this._debounceThresholdMS=m,this._lastRefreshMs=0,this._additionalRefreshRequested=!1}dispose(){this._refreshTimeoutID&&clearTimeout(this._refreshTimeoutID)}refresh(f,m,_){this._rowCount=_,f=f!==void 0?f:0,m=m!==void 0?m:this._rowCount-1,this._rowStart=this._rowStart!==void 0?Math.min(this._rowStart,f):f,this._rowEnd=this._rowEnd!==void 0?Math.max(this._rowEnd,m):m;const h=Date.now();if(h-this._lastRefreshMs>=this._debounceThresholdMS)this._lastRefreshMs=h,this._innerRefresh();else if(!this._additionalRefreshRequested){const v=h-this._lastRefreshMs,w=this._debounceThresholdMS-v;this._additionalRefreshRequested=!0,this._refreshTimeoutID=window.setTimeout((()=>{this._lastRefreshMs=Date.now(),this._innerRefresh(),this._additionalRefreshRequested=!1,this._refreshTimeoutID=void 0}),w)}}_innerRefresh(){if(this._rowStart===void 0||this._rowEnd===void 0||this._rowCount===void 0)return;const f=Math.max(this._rowStart,0),m=Math.min(this._rowEnd,this._rowCount-1);this._rowStart=void 0,this._rowEnd=void 0,this._renderCallback(f,m)}}},1680:function(z,c,f){var m=this&&this.__decorate||function(d,o,u,g){var j,E=arguments.length,S=E<3?o:g===null?g=Object.getOwnPropertyDescriptor(o,u):g;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")S=Reflect.decorate(d,o,u,g);else for(var y=d.length-1;y>=0;y--)(j=d[y])&&(S=(E<3?j(S):E>3?j(o,u,S):j(o,u))||S);return E>3&&S&&Object.defineProperty(o,u,S),S},_=this&&this.__param||function(d,o){return function(u,g){o(u,g,d)}};Object.defineProperty(c,"__esModule",{value:!0}),c.Viewport=void 0;const h=f(3656),v=f(4725),w=f(8460),A=f(844),b=f(2585);let l=c.Viewport=class extends A.Disposable{constructor(d,o,u,g,j,E,S,y){super(),this._viewportElement=d,this._scrollArea=o,this._bufferService=u,this._optionsService=g,this._charSizeService=j,this._renderService=E,this._coreBrowserService=S,this.scrollBarWidth=0,this._currentRowHeight=0,this._currentDeviceCellHeight=0,this._lastRecordedBufferLength=0,this._lastRecordedViewportHeight=0,this._lastRecordedBufferHeight=0,this._lastTouchY=0,this._lastScrollTop=0,this._wheelPartialScroll=0,this._refreshAnimationFrame=null,this._ignoreNextScrollEvent=!1,this._smoothScrollState={startTime:0,origin:-1,target:-1},this._onRequestScrollLines=this.register(new w.EventEmitter),this.onRequestScrollLines=this._onRequestScrollLines.event,this.scrollBarWidth=this._viewportElement.offsetWidth-this._scrollArea.offsetWidth||15,this.register((0,h.addDisposableDomListener)(this._viewportElement,"scroll",this._handleScroll.bind(this))),this._activeBuffer=this._bufferService.buffer,this.register(this._bufferService.buffers.onBufferActivate((M=>this._activeBuffer=M.activeBuffer))),this._renderDimensions=this._renderService.dimensions,this.register(this._renderService.onDimensionsChange((M=>this._renderDimensions=M))),this._handleThemeChange(y.colors),this.register(y.onChangeColors((M=>this._handleThemeChange(M)))),this.register(this._optionsService.onSpecificOptionChange("scrollback",(()=>this.syncScrollArea()))),setTimeout((()=>this.syncScrollArea()))}_handleThemeChange(d){this._viewportElement.style.backgroundColor=d.background.css}reset(){this._currentRowHeight=0,this._currentDeviceCellHeight=0,this._lastRecordedBufferLength=0,this._lastRecordedViewportHeight=0,this._lastRecordedBufferHeight=0,this._lastTouchY=0,this._lastScrollTop=0,this._coreBrowserService.window.requestAnimationFrame((()=>this.syncScrollArea()))}_refresh(d){if(d)return this._innerRefresh(),void(this._refreshAnimationFrame!==null&&this._coreBrowserService.window.cancelAnimationFrame(this._refreshAnimationFrame));this._refreshAnimationFrame===null&&(this._refreshAnimationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>this._innerRefresh())))}_innerRefresh(){if(this._charSizeService.height>0){this._currentRowHeight=this._renderDimensions.device.cell.height/this._coreBrowserService.dpr,this._currentDeviceCellHeight=this._renderDimensions.device.cell.height,this._lastRecordedViewportHeight=this._viewportElement.offsetHeight;const o=Math.round(this._currentRowHeight*this._lastRecordedBufferLength)+(this._lastRecordedViewportHeight-this._renderDimensions.css.canvas.height);this._lastRecordedBufferHeight!==o&&(this._lastRecordedBufferHeight=o,this._scrollArea.style.height=this._lastRecordedBufferHeight+"px")}const d=this._bufferService.buffer.ydisp*this._currentRowHeight;this._viewportElement.scrollTop!==d&&(this._ignoreNextScrollEvent=!0,this._viewportElement.scrollTop=d),this._refreshAnimationFrame=null}syncScrollArea(d=!1){if(this._lastRecordedBufferLength!==this._bufferService.buffer.lines.length)return this._lastRecordedBufferLength=this._bufferService.buffer.lines.length,void this._refresh(d);this._lastRecordedViewportHeight===this._renderService.dimensions.css.canvas.height&&this._lastScrollTop===this._activeBuffer.ydisp*this._currentRowHeight&&this._renderDimensions.device.cell.height===this._currentDeviceCellHeight||this._refresh(d)}_handleScroll(d){if(this._lastScrollTop=this._viewportElement.scrollTop,!this._viewportElement.offsetParent)return;if(this._ignoreNextScrollEvent)return this._ignoreNextScrollEvent=!1,void this._onRequestScrollLines.fire({amount:0,suppressScrollEvent:!0});const o=Math.round(this._lastScrollTop/this._currentRowHeight)-this._bufferService.buffer.ydisp;this._onRequestScrollLines.fire({amount:o,suppressScrollEvent:!0})}_smoothScroll(){if(this._isDisposed||this._smoothScrollState.origin===-1||this._smoothScrollState.target===-1)return;const d=this._smoothScrollPercent();this._viewportElement.scrollTop=this._smoothScrollState.origin+Math.round(d*(this._smoothScrollState.target-this._smoothScrollState.origin)),d<1?this._coreBrowserService.window.requestAnimationFrame((()=>this._smoothScroll())):this._clearSmoothScrollState()}_smoothScrollPercent(){return this._optionsService.rawOptions.smoothScrollDuration&&this._smoothScrollState.startTime?Math.max(Math.min((Date.now()-this._smoothScrollState.startTime)/this._optionsService.rawOptions.smoothScrollDuration,1),0):1}_clearSmoothScrollState(){this._smoothScrollState.startTime=0,this._smoothScrollState.origin=-1,this._smoothScrollState.target=-1}_bubbleScroll(d,o){const u=this._viewportElement.scrollTop+this._lastRecordedViewportHeight;return!(o<0&&this._viewportElement.scrollTop!==0||o>0&&u<this._lastRecordedBufferHeight)||(d.cancelable&&d.preventDefault(),!1)}handleWheel(d){const o=this._getPixelsScrolled(d);return o!==0&&(this._optionsService.rawOptions.smoothScrollDuration?(this._smoothScrollState.startTime=Date.now(),this._smoothScrollPercent()<1?(this._smoothScrollState.origin=this._viewportElement.scrollTop,this._smoothScrollState.target===-1?this._smoothScrollState.target=this._viewportElement.scrollTop+o:this._smoothScrollState.target+=o,this._smoothScrollState.target=Math.max(Math.min(this._smoothScrollState.target,this._viewportElement.scrollHeight),0),this._smoothScroll()):this._clearSmoothScrollState()):this._viewportElement.scrollTop+=o,this._bubbleScroll(d,o))}scrollLines(d){if(d!==0)if(this._optionsService.rawOptions.smoothScrollDuration){const o=d*this._currentRowHeight;this._smoothScrollState.startTime=Date.now(),this._smoothScrollPercent()<1?(this._smoothScrollState.origin=this._viewportElement.scrollTop,this._smoothScrollState.target=this._smoothScrollState.origin+o,this._smoothScrollState.target=Math.max(Math.min(this._smoothScrollState.target,this._viewportElement.scrollHeight),0),this._smoothScroll()):this._clearSmoothScrollState()}else this._onRequestScrollLines.fire({amount:d,suppressScrollEvent:!1})}_getPixelsScrolled(d){if(d.deltaY===0||d.shiftKey)return 0;let o=this._applyScrollModifier(d.deltaY,d);return d.deltaMode===WheelEvent.DOM_DELTA_LINE?o*=this._currentRowHeight:d.deltaMode===WheelEvent.DOM_DELTA_PAGE&&(o*=this._currentRowHeight*this._bufferService.rows),o}getBufferElements(d,o){var y;let u,g="";const j=[],E=o??this._bufferService.buffer.lines.length,S=this._bufferService.buffer.lines;for(let M=d;M<E;M++){const q=S.get(M);if(!q)continue;const W=(y=S.get(M+1))==null?void 0:y.isWrapped;if(g+=q.translateToString(!W),!W||M===S.length-1){const G=document.createElement("div");G.textContent=g,j.push(G),g.length>0&&(u=G),g=""}}return{bufferElements:j,cursorElement:u}}getLinesScrolled(d){if(d.deltaY===0||d.shiftKey)return 0;let o=this._applyScrollModifier(d.deltaY,d);return d.deltaMode===WheelEvent.DOM_DELTA_PIXEL?(o/=this._currentRowHeight+0,this._wheelPartialScroll+=o,o=Math.floor(Math.abs(this._wheelPartialScroll))*(this._wheelPartialScroll>0?1:-1),this._wheelPartialScroll%=1):d.deltaMode===WheelEvent.DOM_DELTA_PAGE&&(o*=this._bufferService.rows),o}_applyScrollModifier(d,o){const u=this._optionsService.rawOptions.fastScrollModifier;return u==="alt"&&o.altKey||u==="ctrl"&&o.ctrlKey||u==="shift"&&o.shiftKey?d*this._optionsService.rawOptions.fastScrollSensitivity*this._optionsService.rawOptions.scrollSensitivity:d*this._optionsService.rawOptions.scrollSensitivity}handleTouchStart(d){this._lastTouchY=d.touches[0].pageY}handleTouchMove(d){const o=this._lastTouchY-d.touches[0].pageY;return this._lastTouchY=d.touches[0].pageY,o!==0&&(this._viewportElement.scrollTop+=o,this._bubbleScroll(d,o))}};c.Viewport=l=m([_(2,b.IBufferService),_(3,b.IOptionsService),_(4,v.ICharSizeService),_(5,v.IRenderService),_(6,v.ICoreBrowserService),_(7,v.IThemeService)],l)},3107:function(z,c,f){var m=this&&this.__decorate||function(b,l,d,o){var u,g=arguments.length,j=g<3?l:o===null?o=Object.getOwnPropertyDescriptor(l,d):o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")j=Reflect.decorate(b,l,d,o);else for(var E=b.length-1;E>=0;E--)(u=b[E])&&(j=(g<3?u(j):g>3?u(l,d,j):u(l,d))||j);return g>3&&j&&Object.defineProperty(l,d,j),j},_=this&&this.__param||function(b,l){return function(d,o){l(d,o,b)}};Object.defineProperty(c,"__esModule",{value:!0}),c.BufferDecorationRenderer=void 0;const h=f(4725),v=f(844),w=f(2585);let A=c.BufferDecorationRenderer=class extends v.Disposable{constructor(b,l,d,o,u){super(),this._screenElement=b,this._bufferService=l,this._coreBrowserService=d,this._decorationService=o,this._renderService=u,this._decorationElements=new Map,this._altBufferIsActive=!1,this._dimensionsChanged=!1,this._container=document.createElement("div"),this._container.classList.add("xterm-decoration-container"),this._screenElement.appendChild(this._container),this.register(this._renderService.onRenderedViewportChange((()=>this._doRefreshDecorations()))),this.register(this._renderService.onDimensionsChange((()=>{this._dimensionsChanged=!0,this._queueRefresh()}))),this.register(this._coreBrowserService.onDprChange((()=>this._queueRefresh()))),this.register(this._bufferService.buffers.onBufferActivate((()=>{this._altBufferIsActive=this._bufferService.buffer===this._bufferService.buffers.alt}))),this.register(this._decorationService.onDecorationRegistered((()=>this._queueRefresh()))),this.register(this._decorationService.onDecorationRemoved((g=>this._removeDecoration(g)))),this.register((0,v.toDisposable)((()=>{this._container.remove(),this._decorationElements.clear()})))}_queueRefresh(){this._animationFrame===void 0&&(this._animationFrame=this._renderService.addRefreshCallback((()=>{this._doRefreshDecorations(),this._animationFrame=void 0})))}_doRefreshDecorations(){for(const b of this._decorationService.decorations)this._renderDecoration(b);this._dimensionsChanged=!1}_renderDecoration(b){this._refreshStyle(b),this._dimensionsChanged&&this._refreshXPosition(b)}_createElement(b){var o;const l=this._coreBrowserService.mainDocument.createElement("div");l.classList.add("xterm-decoration"),l.classList.toggle("xterm-decoration-top-layer",((o=b==null?void 0:b.options)==null?void 0:o.layer)==="top"),l.style.width=`${Math.round((b.options.width||1)*this._renderService.dimensions.css.cell.width)}px`,l.style.height=(b.options.height||1)*this._renderService.dimensions.css.cell.height+"px",l.style.top=(b.marker.line-this._bufferService.buffers.active.ydisp)*this._renderService.dimensions.css.cell.height+"px",l.style.lineHeight=`${this._renderService.dimensions.css.cell.height}px`;const d=b.options.x??0;return d&&d>this._bufferService.cols&&(l.style.display="none"),this._refreshXPosition(b,l),l}_refreshStyle(b){const l=b.marker.line-this._bufferService.buffers.active.ydisp;if(l<0||l>=this._bufferService.rows)b.element&&(b.element.style.display="none",b.onRenderEmitter.fire(b.element));else{let d=this._decorationElements.get(b);d||(d=this._createElement(b),b.element=d,this._decorationElements.set(b,d),this._container.appendChild(d),b.onDispose((()=>{this._decorationElements.delete(b),d.remove()}))),d.style.top=l*this._renderService.dimensions.css.cell.height+"px",d.style.display=this._altBufferIsActive?"none":"block",b.onRenderEmitter.fire(d)}}_refreshXPosition(b,l=b.element){if(!l)return;const d=b.options.x??0;(b.options.anchor||"left")==="right"?l.style.right=d?d*this._renderService.dimensions.css.cell.width+"px":"":l.style.left=d?d*this._renderService.dimensions.css.cell.width+"px":""}_removeDecoration(b){var l;(l=this._decorationElements.get(b))==null||l.remove(),this._decorationElements.delete(b),b.dispose()}};c.BufferDecorationRenderer=A=m([_(1,w.IBufferService),_(2,h.ICoreBrowserService),_(3,w.IDecorationService),_(4,h.IRenderService)],A)},5871:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ColorZoneStore=void 0,c.ColorZoneStore=class{constructor(){this._zones=[],this._zonePool=[],this._zonePoolIndex=0,this._linePadding={full:0,left:0,center:0,right:0}}get zones(){return this._zonePool.length=Math.min(this._zonePool.length,this._zones.length),this._zones}clear(){this._zones.length=0,this._zonePoolIndex=0}addDecoration(f){if(f.options.overviewRulerOptions){for(const m of this._zones)if(m.color===f.options.overviewRulerOptions.color&&m.position===f.options.overviewRulerOptions.position){if(this._lineIntersectsZone(m,f.marker.line))return;if(this._lineAdjacentToZone(m,f.marker.line,f.options.overviewRulerOptions.position))return void this._addLineToZone(m,f.marker.line)}if(this._zonePoolIndex<this._zonePool.length)return this._zonePool[this._zonePoolIndex].color=f.options.overviewRulerOptions.color,this._zonePool[this._zonePoolIndex].position=f.options.overviewRulerOptions.position,this._zonePool[this._zonePoolIndex].startBufferLine=f.marker.line,this._zonePool[this._zonePoolIndex].endBufferLine=f.marker.line,void this._zones.push(this._zonePool[this._zonePoolIndex++]);this._zones.push({color:f.options.overviewRulerOptions.color,position:f.options.overviewRulerOptions.position,startBufferLine:f.marker.line,endBufferLine:f.marker.line}),this._zonePool.push(this._zones[this._zones.length-1]),this._zonePoolIndex++}}setPadding(f){this._linePadding=f}_lineIntersectsZone(f,m){return m>=f.startBufferLine&&m<=f.endBufferLine}_lineAdjacentToZone(f,m,_){return m>=f.startBufferLine-this._linePadding[_||"full"]&&m<=f.endBufferLine+this._linePadding[_||"full"]}_addLineToZone(f,m){f.startBufferLine=Math.min(f.startBufferLine,m),f.endBufferLine=Math.max(f.endBufferLine,m)}}},5744:function(z,c,f){var m=this&&this.__decorate||function(u,g,j,E){var S,y=arguments.length,M=y<3?g:E===null?E=Object.getOwnPropertyDescriptor(g,j):E;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")M=Reflect.decorate(u,g,j,E);else for(var q=u.length-1;q>=0;q--)(S=u[q])&&(M=(y<3?S(M):y>3?S(g,j,M):S(g,j))||M);return y>3&&M&&Object.defineProperty(g,j,M),M},_=this&&this.__param||function(u,g){return function(j,E){g(j,E,u)}};Object.defineProperty(c,"__esModule",{value:!0}),c.OverviewRulerRenderer=void 0;const h=f(5871),v=f(4725),w=f(844),A=f(2585),b={full:0,left:0,center:0,right:0},l={full:0,left:0,center:0,right:0},d={full:0,left:0,center:0,right:0};let o=c.OverviewRulerRenderer=class extends w.Disposable{get _width(){return this._optionsService.options.overviewRulerWidth||0}constructor(u,g,j,E,S,y,M){var W;super(),this._viewportElement=u,this._screenElement=g,this._bufferService=j,this._decorationService=E,this._renderService=S,this._optionsService=y,this._coreBrowserService=M,this._colorZoneStore=new h.ColorZoneStore,this._shouldUpdateDimensions=!0,this._shouldUpdateAnchor=!0,this._lastKnownBufferLength=0,this._canvas=this._coreBrowserService.mainDocument.createElement("canvas"),this._canvas.classList.add("xterm-decoration-overview-ruler"),this._refreshCanvasDimensions(),(W=this._viewportElement.parentElement)==null||W.insertBefore(this._canvas,this._viewportElement);const q=this._canvas.getContext("2d");if(!q)throw new Error("Ctx cannot be null");this._ctx=q,this._registerDecorationListeners(),this._registerBufferChangeListeners(),this._registerDimensionChangeListeners(),this.register((0,w.toDisposable)((()=>{var G;(G=this._canvas)==null||G.remove()})))}_registerDecorationListeners(){this.register(this._decorationService.onDecorationRegistered((()=>this._queueRefresh(void 0,!0)))),this.register(this._decorationService.onDecorationRemoved((()=>this._queueRefresh(void 0,!0))))}_registerBufferChangeListeners(){this.register(this._renderService.onRenderedViewportChange((()=>this._queueRefresh()))),this.register(this._bufferService.buffers.onBufferActivate((()=>{this._canvas.style.display=this._bufferService.buffer===this._bufferService.buffers.alt?"none":"block"}))),this.register(this._bufferService.onScroll((()=>{this._lastKnownBufferLength!==this._bufferService.buffers.normal.lines.length&&(this._refreshDrawHeightConstants(),this._refreshColorZonePadding())})))}_registerDimensionChangeListeners(){this.register(this._renderService.onRender((()=>{this._containerHeight&&this._containerHeight===this._screenElement.clientHeight||(this._queueRefresh(!0),this._containerHeight=this._screenElement.clientHeight)}))),this.register(this._optionsService.onSpecificOptionChange("overviewRulerWidth",(()=>this._queueRefresh(!0)))),this.register(this._coreBrowserService.onDprChange((()=>this._queueRefresh(!0)))),this._queueRefresh(!0)}_refreshDrawConstants(){const u=Math.floor(this._canvas.width/3),g=Math.ceil(this._canvas.width/3);l.full=this._canvas.width,l.left=u,l.center=g,l.right=u,this._refreshDrawHeightConstants(),d.full=0,d.left=0,d.center=l.left,d.right=l.left+l.center}_refreshDrawHeightConstants(){b.full=Math.round(2*this._coreBrowserService.dpr);const u=this._canvas.height/this._bufferService.buffer.lines.length,g=Math.round(Math.max(Math.min(u,12),6)*this._coreBrowserService.dpr);b.left=g,b.center=g,b.right=g}_refreshColorZonePadding(){this._colorZoneStore.setPadding({full:Math.floor(this._bufferService.buffers.active.lines.length/(this._canvas.height-1)*b.full),left:Math.floor(this._bufferService.buffers.active.lines.length/(this._canvas.height-1)*b.left),center:Math.floor(this._bufferService.buffers.active.lines.length/(this._canvas.height-1)*b.center),right:Math.floor(this._bufferService.buffers.active.lines.length/(this._canvas.height-1)*b.right)}),this._lastKnownBufferLength=this._bufferService.buffers.normal.lines.length}_refreshCanvasDimensions(){this._canvas.style.width=`${this._width}px`,this._canvas.width=Math.round(this._width*this._coreBrowserService.dpr),this._canvas.style.height=`${this._screenElement.clientHeight}px`,this._canvas.height=Math.round(this._screenElement.clientHeight*this._coreBrowserService.dpr),this._refreshDrawConstants(),this._refreshColorZonePadding()}_refreshDecorations(){this._shouldUpdateDimensions&&this._refreshCanvasDimensions(),this._ctx.clearRect(0,0,this._canvas.width,this._canvas.height),this._colorZoneStore.clear();for(const g of this._decorationService.decorations)this._colorZoneStore.addDecoration(g);this._ctx.lineWidth=1;const u=this._colorZoneStore.zones;for(const g of u)g.position!=="full"&&this._renderColorZone(g);for(const g of u)g.position==="full"&&this._renderColorZone(g);this._shouldUpdateDimensions=!1,this._shouldUpdateAnchor=!1}_renderColorZone(u){this._ctx.fillStyle=u.color,this._ctx.fillRect(d[u.position||"full"],Math.round((this._canvas.height-1)*(u.startBufferLine/this._bufferService.buffers.active.lines.length)-b[u.position||"full"]/2),l[u.position||"full"],Math.round((this._canvas.height-1)*((u.endBufferLine-u.startBufferLine)/this._bufferService.buffers.active.lines.length)+b[u.position||"full"]))}_queueRefresh(u,g){this._shouldUpdateDimensions=u||this._shouldUpdateDimensions,this._shouldUpdateAnchor=g||this._shouldUpdateAnchor,this._animationFrame===void 0&&(this._animationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>{this._refreshDecorations(),this._animationFrame=void 0})))}};c.OverviewRulerRenderer=o=m([_(2,A.IBufferService),_(3,A.IDecorationService),_(4,v.IRenderService),_(5,A.IOptionsService),_(6,v.ICoreBrowserService)],o)},2950:function(z,c,f){var m=this&&this.__decorate||function(b,l,d,o){var u,g=arguments.length,j=g<3?l:o===null?o=Object.getOwnPropertyDescriptor(l,d):o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")j=Reflect.decorate(b,l,d,o);else for(var E=b.length-1;E>=0;E--)(u=b[E])&&(j=(g<3?u(j):g>3?u(l,d,j):u(l,d))||j);return g>3&&j&&Object.defineProperty(l,d,j),j},_=this&&this.__param||function(b,l){return function(d,o){l(d,o,b)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CompositionHelper=void 0;const h=f(4725),v=f(2585),w=f(2584);let A=c.CompositionHelper=class{get isComposing(){return this._isComposing}constructor(b,l,d,o,u,g){this._textarea=b,this._compositionView=l,this._bufferService=d,this._optionsService=o,this._coreService=u,this._renderService=g,this._isComposing=!1,this._isSendingComposition=!1,this._compositionPosition={start:0,end:0},this._dataAlreadySent=""}compositionstart(){this._isComposing=!0,this._compositionPosition.start=this._textarea.value.length,this._compositionView.textContent="",this._dataAlreadySent="",this._compositionView.classList.add("active")}compositionupdate(b){this._compositionView.textContent=b.data,this.updateCompositionElements(),setTimeout((()=>{this._compositionPosition.end=this._textarea.value.length}),0)}compositionend(){this._finalizeComposition(!0)}keydown(b){if(this._isComposing||this._isSendingComposition){if(b.keyCode===229||b.keyCode===16||b.keyCode===17||b.keyCode===18)return!1;this._finalizeComposition(!1)}return b.keyCode!==229||(this._handleAnyTextareaChanges(),!1)}_finalizeComposition(b){if(this._compositionView.classList.remove("active"),this._isComposing=!1,b){const l={start:this._compositionPosition.start,end:this._compositionPosition.end};this._isSendingComposition=!0,setTimeout((()=>{if(this._isSendingComposition){let d;this._isSendingComposition=!1,l.start+=this._dataAlreadySent.length,d=this._isComposing?this._textarea.value.substring(l.start,l.end):this._textarea.value.substring(l.start),d.length>0&&this._coreService.triggerDataEvent(d,!0)}}),0)}else{this._isSendingComposition=!1;const l=this._textarea.value.substring(this._compositionPosition.start,this._compositionPosition.end);this._coreService.triggerDataEvent(l,!0)}}_handleAnyTextareaChanges(){const b=this._textarea.value;setTimeout((()=>{if(!this._isComposing){const l=this._textarea.value,d=l.replace(b,"");this._dataAlreadySent=d,l.length>b.length?this._coreService.triggerDataEvent(d,!0):l.length<b.length?this._coreService.triggerDataEvent(`${w.C0.DEL}`,!0):l.length===b.length&&l!==b&&this._coreService.triggerDataEvent(l,!0)}}),0)}updateCompositionElements(b){if(this._isComposing){if(this._bufferService.buffer.isCursorInViewport){const l=Math.min(this._bufferService.buffer.x,this._bufferService.cols-1),d=this._renderService.dimensions.css.cell.height,o=this._bufferService.buffer.y*this._renderService.dimensions.css.cell.height,u=l*this._renderService.dimensions.css.cell.width;this._compositionView.style.left=u+"px",this._compositionView.style.top=o+"px",this._compositionView.style.height=d+"px",this._compositionView.style.lineHeight=d+"px",this._compositionView.style.fontFamily=this._optionsService.rawOptions.fontFamily,this._compositionView.style.fontSize=this._optionsService.rawOptions.fontSize+"px";const g=this._compositionView.getBoundingClientRect();this._textarea.style.left=u+"px",this._textarea.style.top=o+"px",this._textarea.style.width=Math.max(g.width,1)+"px",this._textarea.style.height=Math.max(g.height,1)+"px",this._textarea.style.lineHeight=g.height+"px"}b||setTimeout((()=>this.updateCompositionElements(!0)),0)}}};c.CompositionHelper=A=m([_(2,v.IBufferService),_(3,v.IOptionsService),_(4,v.ICoreService),_(5,h.IRenderService)],A)},9806:(z,c)=>{function f(m,_,h){const v=h.getBoundingClientRect(),w=m.getComputedStyle(h),A=parseInt(w.getPropertyValue("padding-left")),b=parseInt(w.getPropertyValue("padding-top"));return[_.clientX-v.left-A,_.clientY-v.top-b]}Object.defineProperty(c,"__esModule",{value:!0}),c.getCoords=c.getCoordsRelativeToElement=void 0,c.getCoordsRelativeToElement=f,c.getCoords=function(m,_,h,v,w,A,b,l,d){if(!A)return;const o=f(m,_,h);return o?(o[0]=Math.ceil((o[0]+(d?b/2:0))/b),o[1]=Math.ceil(o[1]/l),o[0]=Math.min(Math.max(o[0],1),v+(d?1:0)),o[1]=Math.min(Math.max(o[1],1),w),o):void 0}},9504:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.moveToCellSequence=void 0;const m=f(2584);function _(l,d,o,u){const g=l-h(l,o),j=d-h(d,o),E=Math.abs(g-j)-(function(S,y,M){let q=0;const W=S-h(S,M),G=y-h(y,M);for(let $=0;$<Math.abs(W-G);$++){const V=v(S,y)==="A"?-1:1,ee=M.buffer.lines.get(W+V*$);ee!=null&&ee.isWrapped&&q++}return q})(l,d,o);return b(E,A(v(l,d),u))}function h(l,d){let o=0,u=d.buffer.lines.get(l),g=u==null?void 0:u.isWrapped;for(;g&&l>=0&&l<d.rows;)o++,u=d.buffer.lines.get(--l),g=u==null?void 0:u.isWrapped;return o}function v(l,d){return l>d?"A":"B"}function w(l,d,o,u,g,j){let E=l,S=d,y="";for(;E!==o||S!==u;)E+=g?1:-1,g&&E>j.cols-1?(y+=j.buffer.translateBufferLineToString(S,!1,l,E),E=0,l=0,S++):!g&&E<0&&(y+=j.buffer.translateBufferLineToString(S,!1,0,l+1),E=j.cols-1,l=E,S--);return y+j.buffer.translateBufferLineToString(S,!1,l,E)}function A(l,d){const o=d?"O":"[";return m.C0.ESC+o+l}function b(l,d){l=Math.floor(l);let o="";for(let u=0;u<l;u++)o+=d;return o}c.moveToCellSequence=function(l,d,o,u){const g=o.buffer.x,j=o.buffer.y;if(!o.buffer.hasScrollback)return(function(y,M,q,W,G,$){return _(M,W,G,$).length===0?"":b(w(y,M,y,M-h(M,G),!1,G).length,A("D",$))})(g,j,0,d,o,u)+_(j,d,o,u)+(function(y,M,q,W,G,$){let V;V=_(M,W,G,$).length>0?W-h(W,G):M;const ee=W,te=(function(re,Y,T,O,F,Z){let ae;return ae=_(T,O,F,Z).length>0?O-h(O,F):Y,re<T&&ae<=O||re>=T&&ae<O?"C":"D"})(y,M,q,W,G,$);return b(w(y,V,q,ee,te==="C",G).length,A(te,$))})(g,j,l,d,o,u);let E;if(j===d)return E=g>l?"D":"C",b(Math.abs(g-l),A(E,u));E=j>d?"D":"C";const S=Math.abs(j-d);return b((function(y,M){return M.cols-y})(j>d?l:g,o)+(S-1)*o.cols+1+((j>d?g:l)-1),A(E,u))}},1296:function(z,c,f){var m=this&&this.__decorate||function($,V,ee,te){var re,Y=arguments.length,T=Y<3?V:te===null?te=Object.getOwnPropertyDescriptor(V,ee):te;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")T=Reflect.decorate($,V,ee,te);else for(var O=$.length-1;O>=0;O--)(re=$[O])&&(T=(Y<3?re(T):Y>3?re(V,ee,T):re(V,ee))||T);return Y>3&&T&&Object.defineProperty(V,ee,T),T},_=this&&this.__param||function($,V){return function(ee,te){V(ee,te,$)}};Object.defineProperty(c,"__esModule",{value:!0}),c.DomRenderer=void 0;const h=f(3787),v=f(2550),w=f(2223),A=f(6171),b=f(6052),l=f(4725),d=f(8055),o=f(8460),u=f(844),g=f(2585),j="xterm-dom-renderer-owner-",E="xterm-rows",S="xterm-fg-",y="xterm-bg-",M="xterm-focus",q="xterm-selection";let W=1,G=c.DomRenderer=class extends u.Disposable{constructor($,V,ee,te,re,Y,T,O,F,Z,ae,L,J){super(),this._terminal=$,this._document=V,this._element=ee,this._screenElement=te,this._viewportElement=re,this._helperContainer=Y,this._linkifier2=T,this._charSizeService=F,this._optionsService=Z,this._bufferService=ae,this._coreBrowserService=L,this._themeService=J,this._terminalClass=W++,this._rowElements=[],this._selectionRenderModel=(0,b.createSelectionRenderModel)(),this.onRequestRedraw=this.register(new o.EventEmitter).event,this._rowContainer=this._document.createElement("div"),this._rowContainer.classList.add(E),this._rowContainer.style.lineHeight="normal",this._rowContainer.setAttribute("aria-hidden","true"),this._refreshRowElements(this._bufferService.cols,this._bufferService.rows),this._selectionContainer=this._document.createElement("div"),this._selectionContainer.classList.add(q),this._selectionContainer.setAttribute("aria-hidden","true"),this.dimensions=(0,A.createRenderDimensions)(),this._updateDimensions(),this.register(this._optionsService.onOptionChange((()=>this._handleOptionsChanged()))),this.register(this._themeService.onChangeColors((K=>this._injectCss(K)))),this._injectCss(this._themeService.colors),this._rowFactory=O.createInstance(h.DomRendererRowFactory,document),this._element.classList.add(j+this._terminalClass),this._screenElement.appendChild(this._rowContainer),this._screenElement.appendChild(this._selectionContainer),this.register(this._linkifier2.onShowLinkUnderline((K=>this._handleLinkHover(K)))),this.register(this._linkifier2.onHideLinkUnderline((K=>this._handleLinkLeave(K)))),this.register((0,u.toDisposable)((()=>{this._element.classList.remove(j+this._terminalClass),this._rowContainer.remove(),this._selectionContainer.remove(),this._widthCache.dispose(),this._themeStyleElement.remove(),this._dimensionsStyleElement.remove()}))),this._widthCache=new v.WidthCache(this._document,this._helperContainer),this._widthCache.setFont(this._optionsService.rawOptions.fontFamily,this._optionsService.rawOptions.fontSize,this._optionsService.rawOptions.fontWeight,this._optionsService.rawOptions.fontWeightBold),this._setDefaultSpacing()}_updateDimensions(){const $=this._coreBrowserService.dpr;this.dimensions.device.char.width=this._charSizeService.width*$,this.dimensions.device.char.height=Math.ceil(this._charSizeService.height*$),this.dimensions.device.cell.width=this.dimensions.device.char.width+Math.round(this._optionsService.rawOptions.letterSpacing),this.dimensions.device.cell.height=Math.floor(this.dimensions.device.char.height*this._optionsService.rawOptions.lineHeight),this.dimensions.device.char.left=0,this.dimensions.device.char.top=0,this.dimensions.device.canvas.width=this.dimensions.device.cell.width*this._bufferService.cols,this.dimensions.device.canvas.height=this.dimensions.device.cell.height*this._bufferService.rows,this.dimensions.css.canvas.width=Math.round(this.dimensions.device.canvas.width/$),this.dimensions.css.canvas.height=Math.round(this.dimensions.device.canvas.height/$),this.dimensions.css.cell.width=this.dimensions.css.canvas.width/this._bufferService.cols,this.dimensions.css.cell.height=this.dimensions.css.canvas.height/this._bufferService.rows;for(const ee of this._rowElements)ee.style.width=`${this.dimensions.css.canvas.width}px`,ee.style.height=`${this.dimensions.css.cell.height}px`,ee.style.lineHeight=`${this.dimensions.css.cell.height}px`,ee.style.overflow="hidden";this._dimensionsStyleElement||(this._dimensionsStyleElement=this._document.createElement("style"),this._screenElement.appendChild(this._dimensionsStyleElement));const V=`${this._terminalSelector} .${E} span { display: inline-block; height: 100%; vertical-align: top;}`;this._dimensionsStyleElement.textContent=V,this._selectionContainer.style.height=this._viewportElement.style.height,this._screenElement.style.width=`${this.dimensions.css.canvas.width}px`,this._screenElement.style.height=`${this.dimensions.css.canvas.height}px`}_injectCss($){this._themeStyleElement||(this._themeStyleElement=this._document.createElement("style"),this._screenElement.appendChild(this._themeStyleElement));let V=`${this._terminalSelector} .${E} { color: ${$.foreground.css}; font-family: ${this._optionsService.rawOptions.fontFamily}; font-size: ${this._optionsService.rawOptions.fontSize}px; font-kerning: none; white-space: pre}`;V+=`${this._terminalSelector} .${E} .xterm-dim { color: ${d.color.multiplyOpacity($.foreground,.5).css};}`,V+=`${this._terminalSelector} span:not(.xterm-bold) { font-weight: ${this._optionsService.rawOptions.fontWeight};}${this._terminalSelector} span.xterm-bold { font-weight: ${this._optionsService.rawOptions.fontWeightBold};}${this._terminalSelector} span.xterm-italic { font-style: italic;}`;const ee=`blink_underline_${this._terminalClass}`,te=`blink_bar_${this._terminalClass}`,re=`blink_block_${this._terminalClass}`;V+=`@keyframes ${ee} { 50% {  border-bottom-style: hidden; }}`,V+=`@keyframes ${te} { 50% {  box-shadow: none; }}`,V+=`@keyframes ${re} { 0% {  background-color: ${$.cursor.css};  color: ${$.cursorAccent.css}; } 50% {  background-color: inherit;  color: ${$.cursor.css}; }}`,V+=`${this._terminalSelector} .${E}.${M} .xterm-cursor.xterm-cursor-blink.xterm-cursor-underline { animation: ${ee} 1s step-end infinite;}${this._terminalSelector} .${E}.${M} .xterm-cursor.xterm-cursor-blink.xterm-cursor-bar { animation: ${te} 1s step-end infinite;}${this._terminalSelector} .${E}.${M} .xterm-cursor.xterm-cursor-blink.xterm-cursor-block { animation: ${re} 1s step-end infinite;}${this._terminalSelector} .${E} .xterm-cursor.xterm-cursor-block { background-color: ${$.cursor.css}; color: ${$.cursorAccent.css};}${this._terminalSelector} .${E} .xterm-cursor.xterm-cursor-block:not(.xterm-cursor-blink) { background-color: ${$.cursor.css} !important; color: ${$.cursorAccent.css} !important;}${this._terminalSelector} .${E} .xterm-cursor.xterm-cursor-outline { outline: 1px solid ${$.cursor.css}; outline-offset: -1px;}${this._terminalSelector} .${E} .xterm-cursor.xterm-cursor-bar { box-shadow: ${this._optionsService.rawOptions.cursorWidth}px 0 0 ${$.cursor.css} inset;}${this._terminalSelector} .${E} .xterm-cursor.xterm-cursor-underline { border-bottom: 1px ${$.cursor.css}; border-bottom-style: solid; height: calc(100% - 1px);}`,V+=`${this._terminalSelector} .${q} { position: absolute; top: 0; left: 0; z-index: 1; pointer-events: none;}${this._terminalSelector}.focus .${q} div { position: absolute; background-color: ${$.selectionBackgroundOpaque.css};}${this._terminalSelector} .${q} div { position: absolute; background-color: ${$.selectionInactiveBackgroundOpaque.css};}`;for(const[Y,T]of $.ansi.entries())V+=`${this._terminalSelector} .${S}${Y} { color: ${T.css}; }${this._terminalSelector} .${S}${Y}.xterm-dim { color: ${d.color.multiplyOpacity(T,.5).css}; }${this._terminalSelector} .${y}${Y} { background-color: ${T.css}; }`;V+=`${this._terminalSelector} .${S}${w.INVERTED_DEFAULT_COLOR} { color: ${d.color.opaque($.background).css}; }${this._terminalSelector} .${S}${w.INVERTED_DEFAULT_COLOR}.xterm-dim { color: ${d.color.multiplyOpacity(d.color.opaque($.background),.5).css}; }${this._terminalSelector} .${y}${w.INVERTED_DEFAULT_COLOR} { background-color: ${$.foreground.css}; }`,this._themeStyleElement.textContent=V}_setDefaultSpacing(){const $=this.dimensions.css.cell.width-this._widthCache.get("W",!1,!1);this._rowContainer.style.letterSpacing=`${$}px`,this._rowFactory.defaultSpacing=$}handleDevicePixelRatioChange(){this._updateDimensions(),this._widthCache.clear(),this._setDefaultSpacing()}_refreshRowElements($,V){for(let ee=this._rowElements.length;ee<=V;ee++){const te=this._document.createElement("div");this._rowContainer.appendChild(te),this._rowElements.push(te)}for(;this._rowElements.length>V;)this._rowContainer.removeChild(this._rowElements.pop())}handleResize($,V){this._refreshRowElements($,V),this._updateDimensions(),this.handleSelectionChanged(this._selectionRenderModel.selectionStart,this._selectionRenderModel.selectionEnd,this._selectionRenderModel.columnSelectMode)}handleCharSizeChanged(){this._updateDimensions(),this._widthCache.clear(),this._setDefaultSpacing()}handleBlur(){this._rowContainer.classList.remove(M),this.renderRows(0,this._bufferService.rows-1)}handleFocus(){this._rowContainer.classList.add(M),this.renderRows(this._bufferService.buffer.y,this._bufferService.buffer.y)}handleSelectionChanged($,V,ee){if(this._selectionContainer.replaceChildren(),this._rowFactory.handleSelectionChanged($,V,ee),this.renderRows(0,this._bufferService.rows-1),!$||!V)return;this._selectionRenderModel.update(this._terminal,$,V,ee);const te=this._selectionRenderModel.viewportStartRow,re=this._selectionRenderModel.viewportEndRow,Y=this._selectionRenderModel.viewportCappedStartRow,T=this._selectionRenderModel.viewportCappedEndRow;if(Y>=this._bufferService.rows||T<0)return;const O=this._document.createDocumentFragment();if(ee){const F=$[0]>V[0];O.appendChild(this._createSelectionElement(Y,F?V[0]:$[0],F?$[0]:V[0],T-Y+1))}else{const F=te===Y?$[0]:0,Z=Y===re?V[0]:this._bufferService.cols;O.appendChild(this._createSelectionElement(Y,F,Z));const ae=T-Y-1;if(O.appendChild(this._createSelectionElement(Y+1,0,this._bufferService.cols,ae)),Y!==T){const L=re===T?V[0]:this._bufferService.cols;O.appendChild(this._createSelectionElement(T,0,L))}}this._selectionContainer.appendChild(O)}_createSelectionElement($,V,ee,te=1){const re=this._document.createElement("div"),Y=V*this.dimensions.css.cell.width;let T=this.dimensions.css.cell.width*(ee-V);return Y+T>this.dimensions.css.canvas.width&&(T=this.dimensions.css.canvas.width-Y),re.style.height=te*this.dimensions.css.cell.height+"px",re.style.top=$*this.dimensions.css.cell.height+"px",re.style.left=`${Y}px`,re.style.width=`${T}px`,re}handleCursorMove(){}_handleOptionsChanged(){this._updateDimensions(),this._injectCss(this._themeService.colors),this._widthCache.setFont(this._optionsService.rawOptions.fontFamily,this._optionsService.rawOptions.fontSize,this._optionsService.rawOptions.fontWeight,this._optionsService.rawOptions.fontWeightBold),this._setDefaultSpacing()}clear(){for(const $ of this._rowElements)$.replaceChildren()}renderRows($,V){const ee=this._bufferService.buffer,te=ee.ybase+ee.y,re=Math.min(ee.x,this._bufferService.cols-1),Y=this._optionsService.rawOptions.cursorBlink,T=this._optionsService.rawOptions.cursorStyle,O=this._optionsService.rawOptions.cursorInactiveStyle;for(let F=$;F<=V;F++){const Z=F+ee.ydisp,ae=this._rowElements[F],L=ee.lines.get(Z);if(!ae||!L)break;ae.replaceChildren(...this._rowFactory.createRow(L,Z,Z===te,T,O,re,Y,this.dimensions.css.cell.width,this._widthCache,-1,-1))}}get _terminalSelector(){return`.${j}${this._terminalClass}`}_handleLinkHover($){this._setCellUnderline($.x1,$.x2,$.y1,$.y2,$.cols,!0)}_handleLinkLeave($){this._setCellUnderline($.x1,$.x2,$.y1,$.y2,$.cols,!1)}_setCellUnderline($,V,ee,te,re,Y){ee<0&&($=0),te<0&&(V=0);const T=this._bufferService.rows-1;ee=Math.max(Math.min(ee,T),0),te=Math.max(Math.min(te,T),0),re=Math.min(re,this._bufferService.cols);const O=this._bufferService.buffer,F=O.ybase+O.y,Z=Math.min(O.x,re-1),ae=this._optionsService.rawOptions.cursorBlink,L=this._optionsService.rawOptions.cursorStyle,J=this._optionsService.rawOptions.cursorInactiveStyle;for(let K=ee;K<=te;++K){const U=K+O.ydisp,N=this._rowElements[K],oe=O.lines.get(U);if(!N||!oe)break;N.replaceChildren(...this._rowFactory.createRow(oe,U,U===F,L,J,Z,ae,this.dimensions.css.cell.width,this._widthCache,Y?K===ee?$:0:-1,Y?(K===te?V:re)-1:-1))}}};c.DomRenderer=G=m([_(7,g.IInstantiationService),_(8,l.ICharSizeService),_(9,g.IOptionsService),_(10,g.IBufferService),_(11,l.ICoreBrowserService),_(12,l.IThemeService)],G)},3787:function(z,c,f){var m=this&&this.__decorate||function(E,S,y,M){var q,W=arguments.length,G=W<3?S:M===null?M=Object.getOwnPropertyDescriptor(S,y):M;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")G=Reflect.decorate(E,S,y,M);else for(var $=E.length-1;$>=0;$--)(q=E[$])&&(G=(W<3?q(G):W>3?q(S,y,G):q(S,y))||G);return W>3&&G&&Object.defineProperty(S,y,G),G},_=this&&this.__param||function(E,S){return function(y,M){S(y,M,E)}};Object.defineProperty(c,"__esModule",{value:!0}),c.DomRendererRowFactory=void 0;const h=f(2223),v=f(643),w=f(511),A=f(2585),b=f(8055),l=f(4725),d=f(4269),o=f(6171),u=f(3734);let g=c.DomRendererRowFactory=class{constructor(E,S,y,M,q,W,G){this._document=E,this._characterJoinerService=S,this._optionsService=y,this._coreBrowserService=M,this._coreService=q,this._decorationService=W,this._themeService=G,this._workCell=new w.CellData,this._columnSelectMode=!1,this.defaultSpacing=0}handleSelectionChanged(E,S,y){this._selectionStart=E,this._selectionEnd=S,this._columnSelectMode=y}createRow(E,S,y,M,q,W,G,$,V,ee,te){const re=[],Y=this._characterJoinerService.getJoinedCharacters(S),T=this._themeService.colors;let O,F=E.getNoBgTrimmedLength();y&&F<W+1&&(F=W+1);let Z=0,ae="",L=0,J=0,K=0,U=!1,N=0,oe=!1,X=0;const ie=[],ce=ee!==-1&&te!==-1;for(let P=0;P<F;P++){E.loadCell(P,this._workCell);let fe=this._workCell.getWidth();if(fe===0)continue;let ue=!1,xe=P,_e=this._workCell;if(Y.length>0&&P===Y[0][0]){ue=!0;const De=Y.shift();_e=new d.JoinedCellData(this._workCell,E.translateToString(!0,De[0],De[1]),De[1]-De[0]),xe=De[1]-1,fe=_e.getWidth()}const Ee=this._isCellInSelection(P,S),Ve=y&&P===W,Je=ce&&P>=ee&&P<=te;let He=!1;this._decorationService.forEachDecorationAtCell(P,S,void 0,(De=>{He=!0}));let it=_e.getChars()||v.WHITESPACE_CELL_CHAR;if(it===" "&&(_e.isUnderline()||_e.isOverline())&&(it=" "),X=fe*$-V.get(it,_e.isBold(),_e.isItalic()),O){if(Z&&(Ee&&oe||!Ee&&!oe&&_e.bg===L)&&(Ee&&oe&&T.selectionForeground||_e.fg===J)&&_e.extended.ext===K&&Je===U&&X===N&&!Ve&&!ue&&!He){_e.isInvisible()?ae+=v.WHITESPACE_CELL_CHAR:ae+=it,Z++;continue}Z&&(O.textContent=ae),O=this._document.createElement("span"),Z=0,ae=""}else O=this._document.createElement("span");if(L=_e.bg,J=_e.fg,K=_e.extended.ext,U=Je,N=X,oe=Ee,ue&&W>=P&&W<=xe&&(W=P),!this._coreService.isCursorHidden&&Ve&&this._coreService.isCursorInitialized){if(ie.push("xterm-cursor"),this._coreBrowserService.isFocused)G&&ie.push("xterm-cursor-blink"),ie.push(M==="bar"?"xterm-cursor-bar":M==="underline"?"xterm-cursor-underline":"xterm-cursor-block");else if(q)switch(q){case"outline":ie.push("xterm-cursor-outline");break;case"block":ie.push("xterm-cursor-block");break;case"bar":ie.push("xterm-cursor-bar");break;case"underline":ie.push("xterm-cursor-underline")}}if(_e.isBold()&&ie.push("xterm-bold"),_e.isItalic()&&ie.push("xterm-italic"),_e.isDim()&&ie.push("xterm-dim"),ae=_e.isInvisible()?v.WHITESPACE_CELL_CHAR:_e.getChars()||v.WHITESPACE_CELL_CHAR,_e.isUnderline()&&(ie.push(`xterm-underline-${_e.extended.underlineStyle}`),ae===" "&&(ae=" "),!_e.isUnderlineColorDefault()))if(_e.isUnderlineColorRGB())O.style.textDecorationColor=`rgb(${u.AttributeData.toColorRGB(_e.getUnderlineColor()).join(",")})`;else{let De=_e.getUnderlineColor();this._optionsService.rawOptions.drawBoldTextInBrightColors&&_e.isBold()&&De<8&&(De+=8),O.style.textDecorationColor=T.ansi[De].css}_e.isOverline()&&(ie.push("xterm-overline"),ae===" "&&(ae=" ")),_e.isStrikethrough()&&ie.push("xterm-strikethrough"),Je&&(O.style.textDecoration="underline");let We=_e.getFgColor(),Oe=_e.getFgColorMode(),Ce=_e.getBgColor(),Ue=_e.getBgColorMode();const dt=!!_e.isInverse();if(dt){const De=We;We=Ce,Ce=De;const st=Oe;Oe=Ue,Ue=st}let rt,ye,ke,Ae=!1;switch(this._decorationService.forEachDecorationAtCell(P,S,void 0,(De=>{De.options.layer!=="top"&&Ae||(De.backgroundColorRGB&&(Ue=50331648,Ce=De.backgroundColorRGB.rgba>>8&16777215,rt=De.backgroundColorRGB),De.foregroundColorRGB&&(Oe=50331648,We=De.foregroundColorRGB.rgba>>8&16777215,ye=De.foregroundColorRGB),Ae=De.options.layer==="top")})),!Ae&&Ee&&(rt=this._coreBrowserService.isFocused?T.selectionBackgroundOpaque:T.selectionInactiveBackgroundOpaque,Ce=rt.rgba>>8&16777215,Ue=50331648,Ae=!0,T.selectionForeground&&(Oe=50331648,We=T.selectionForeground.rgba>>8&16777215,ye=T.selectionForeground)),Ae&&ie.push("xterm-decoration-top"),Ue){case 16777216:case 33554432:ke=T.ansi[Ce],ie.push(`xterm-bg-${Ce}`);break;case 50331648:ke=b.channels.toColor(Ce>>16,Ce>>8&255,255&Ce),this._addStyle(O,`background-color:#${j((Ce>>>0).toString(16),"0",6)}`);break;default:dt?(ke=T.foreground,ie.push(`xterm-bg-${h.INVERTED_DEFAULT_COLOR}`)):ke=T.background}switch(rt||_e.isDim()&&(rt=b.color.multiplyOpacity(ke,.5)),Oe){case 16777216:case 33554432:_e.isBold()&&We<8&&this._optionsService.rawOptions.drawBoldTextInBrightColors&&(We+=8),this._applyMinimumContrast(O,ke,T.ansi[We],_e,rt,void 0)||ie.push(`xterm-fg-${We}`);break;case 50331648:const De=b.channels.toColor(We>>16&255,We>>8&255,255&We);this._applyMinimumContrast(O,ke,De,_e,rt,ye)||this._addStyle(O,`color:#${j(We.toString(16),"0",6)}`);break;default:this._applyMinimumContrast(O,ke,T.foreground,_e,rt,ye)||dt&&ie.push(`xterm-fg-${h.INVERTED_DEFAULT_COLOR}`)}ie.length&&(O.className=ie.join(" "),ie.length=0),Ve||ue||He?O.textContent=ae:Z++,X!==this.defaultSpacing&&(O.style.letterSpacing=`${X}px`),re.push(O),P=xe}return O&&Z&&(O.textContent=ae),re}_applyMinimumContrast(E,S,y,M,q,W){if(this._optionsService.rawOptions.minimumContrastRatio===1||(0,o.treatGlyphAsBackgroundColor)(M.getCode()))return!1;const G=this._getContrastCache(M);let $;if(q||W||($=G.getColor(S.rgba,y.rgba)),$===void 0){const V=this._optionsService.rawOptions.minimumContrastRatio/(M.isDim()?2:1);$=b.color.ensureContrastRatio(q||S,W||y,V),G.setColor((q||S).rgba,(W||y).rgba,$??null)}return!!$&&(this._addStyle(E,`color:${$.css}`),!0)}_getContrastCache(E){return E.isDim()?this._themeService.colors.halfContrastCache:this._themeService.colors.contrastCache}_addStyle(E,S){E.setAttribute("style",`${E.getAttribute("style")||""}${S};`)}_isCellInSelection(E,S){const y=this._selectionStart,M=this._selectionEnd;return!(!y||!M)&&(this._columnSelectMode?y[0]<=M[0]?E>=y[0]&&S>=y[1]&&E<M[0]&&S<=M[1]:E<y[0]&&S>=y[1]&&E>=M[0]&&S<=M[1]:S>y[1]&&S<M[1]||y[1]===M[1]&&S===y[1]&&E>=y[0]&&E<M[0]||y[1]<M[1]&&S===M[1]&&E<M[0]||y[1]<M[1]&&S===y[1]&&E>=y[0])}};function j(E,S,y){for(;E.length<y;)E=S+E;return E}c.DomRendererRowFactory=g=m([_(1,l.ICharacterJoinerService),_(2,A.IOptionsService),_(3,l.ICoreBrowserService),_(4,A.ICoreService),_(5,A.IDecorationService),_(6,l.IThemeService)],g)},2550:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.WidthCache=void 0,c.WidthCache=class{constructor(f,m){this._flat=new Float32Array(256),this._font="",this._fontSize=0,this._weight="normal",this._weightBold="bold",this._measureElements=[],this._container=f.createElement("div"),this._container.classList.add("xterm-width-cache-measure-container"),this._container.setAttribute("aria-hidden","true"),this._container.style.whiteSpace="pre",this._container.style.fontKerning="none";const _=f.createElement("span");_.classList.add("xterm-char-measure-element");const h=f.createElement("span");h.classList.add("xterm-char-measure-element"),h.style.fontWeight="bold";const v=f.createElement("span");v.classList.add("xterm-char-measure-element"),v.style.fontStyle="italic";const w=f.createElement("span");w.classList.add("xterm-char-measure-element"),w.style.fontWeight="bold",w.style.fontStyle="italic",this._measureElements=[_,h,v,w],this._container.appendChild(_),this._container.appendChild(h),this._container.appendChild(v),this._container.appendChild(w),m.appendChild(this._container),this.clear()}dispose(){this._container.remove(),this._measureElements.length=0,this._holey=void 0}clear(){this._flat.fill(-9999),this._holey=new Map}setFont(f,m,_,h){f===this._font&&m===this._fontSize&&_===this._weight&&h===this._weightBold||(this._font=f,this._fontSize=m,this._weight=_,this._weightBold=h,this._container.style.fontFamily=this._font,this._container.style.fontSize=`${this._fontSize}px`,this._measureElements[0].style.fontWeight=`${_}`,this._measureElements[1].style.fontWeight=`${h}`,this._measureElements[2].style.fontWeight=`${_}`,this._measureElements[3].style.fontWeight=`${h}`,this.clear())}get(f,m,_){let h=0;if(!m&&!_&&f.length===1&&(h=f.charCodeAt(0))<256){if(this._flat[h]!==-9999)return this._flat[h];const A=this._measure(f,0);return A>0&&(this._flat[h]=A),A}let v=f;m&&(v+="B"),_&&(v+="I");let w=this._holey.get(v);if(w===void 0){let A=0;m&&(A|=1),_&&(A|=2),w=this._measure(f,A),w>0&&this._holey.set(v,w)}return w}_measure(f,m){const _=this._measureElements[m];return _.textContent=f.repeat(32),_.offsetWidth/32}}},2223:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.TEXT_BASELINE=c.DIM_OPACITY=c.INVERTED_DEFAULT_COLOR=void 0;const m=f(6114);c.INVERTED_DEFAULT_COLOR=257,c.DIM_OPACITY=.5,c.TEXT_BASELINE=m.isFirefox||m.isLegacyEdge?"bottom":"ideographic"},6171:(z,c)=>{function f(_){return 57508<=_&&_<=57558}function m(_){return _>=128512&&_<=128591||_>=127744&&_<=128511||_>=128640&&_<=128767||_>=9728&&_<=9983||_>=9984&&_<=10175||_>=65024&&_<=65039||_>=129280&&_<=129535||_>=127462&&_<=127487}Object.defineProperty(c,"__esModule",{value:!0}),c.computeNextVariantOffset=c.createRenderDimensions=c.treatGlyphAsBackgroundColor=c.allowRescaling=c.isEmoji=c.isRestrictedPowerlineGlyph=c.isPowerlineGlyph=c.throwIfFalsy=void 0,c.throwIfFalsy=function(_){if(!_)throw new Error("value must not be falsy");return _},c.isPowerlineGlyph=f,c.isRestrictedPowerlineGlyph=function(_){return 57520<=_&&_<=57527},c.isEmoji=m,c.allowRescaling=function(_,h,v,w){return h===1&&v>Math.ceil(1.5*w)&&_!==void 0&&_>255&&!m(_)&&!f(_)&&!(function(A){return 57344<=A&&A<=63743})(_)},c.treatGlyphAsBackgroundColor=function(_){return f(_)||(function(h){return 9472<=h&&h<=9631})(_)},c.createRenderDimensions=function(){return{css:{canvas:{width:0,height:0},cell:{width:0,height:0}},device:{canvas:{width:0,height:0},cell:{width:0,height:0},char:{width:0,height:0,left:0,top:0}}}},c.computeNextVariantOffset=function(_,h,v=0){return(_-(2*Math.round(h)-v))%(2*Math.round(h))}},6052:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.createSelectionRenderModel=void 0;class f{constructor(){this.clear()}clear(){this.hasSelection=!1,this.columnSelectMode=!1,this.viewportStartRow=0,this.viewportEndRow=0,this.viewportCappedStartRow=0,this.viewportCappedEndRow=0,this.startCol=0,this.endCol=0,this.selectionStart=void 0,this.selectionEnd=void 0}update(_,h,v,w=!1){if(this.selectionStart=h,this.selectionEnd=v,!h||!v||h[0]===v[0]&&h[1]===v[1])return void this.clear();const A=_.buffers.active.ydisp,b=h[1]-A,l=v[1]-A,d=Math.max(b,0),o=Math.min(l,_.rows-1);d>=_.rows||o<0?this.clear():(this.hasSelection=!0,this.columnSelectMode=w,this.viewportStartRow=b,this.viewportEndRow=l,this.viewportCappedStartRow=d,this.viewportCappedEndRow=o,this.startCol=h[0],this.endCol=v[0])}isCellSelected(_,h,v){return!!this.hasSelection&&(v-=_.buffer.active.viewportY,this.columnSelectMode?this.startCol<=this.endCol?h>=this.startCol&&v>=this.viewportCappedStartRow&&h<this.endCol&&v<=this.viewportCappedEndRow:h<this.startCol&&v>=this.viewportCappedStartRow&&h>=this.endCol&&v<=this.viewportCappedEndRow:v>this.viewportStartRow&&v<this.viewportEndRow||this.viewportStartRow===this.viewportEndRow&&v===this.viewportStartRow&&h>=this.startCol&&h<this.endCol||this.viewportStartRow<this.viewportEndRow&&v===this.viewportEndRow&&h<this.endCol||this.viewportStartRow<this.viewportEndRow&&v===this.viewportStartRow&&h>=this.startCol)}}c.createSelectionRenderModel=function(){return new f}},456:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.SelectionModel=void 0,c.SelectionModel=class{constructor(f){this._bufferService=f,this.isSelectAllActive=!1,this.selectionStartLength=0}clearSelection(){this.selectionStart=void 0,this.selectionEnd=void 0,this.isSelectAllActive=!1,this.selectionStartLength=0}get finalSelectionStart(){return this.isSelectAllActive?[0,0]:this.selectionEnd&&this.selectionStart&&this.areSelectionValuesReversed()?this.selectionEnd:this.selectionStart}get finalSelectionEnd(){if(this.isSelectAllActive)return[this._bufferService.cols,this._bufferService.buffer.ybase+this._bufferService.rows-1];if(this.selectionStart){if(!this.selectionEnd||this.areSelectionValuesReversed()){const f=this.selectionStart[0]+this.selectionStartLength;return f>this._bufferService.cols?f%this._bufferService.cols==0?[this._bufferService.cols,this.selectionStart[1]+Math.floor(f/this._bufferService.cols)-1]:[f%this._bufferService.cols,this.selectionStart[1]+Math.floor(f/this._bufferService.cols)]:[f,this.selectionStart[1]]}if(this.selectionStartLength&&this.selectionEnd[1]===this.selectionStart[1]){const f=this.selectionStart[0]+this.selectionStartLength;return f>this._bufferService.cols?[f%this._bufferService.cols,this.selectionStart[1]+Math.floor(f/this._bufferService.cols)]:[Math.max(f,this.selectionEnd[0]),this.selectionEnd[1]]}return this.selectionEnd}}areSelectionValuesReversed(){const f=this.selectionStart,m=this.selectionEnd;return!(!f||!m)&&(f[1]>m[1]||f[1]===m[1]&&f[0]>m[0])}handleTrim(f){return this.selectionStart&&(this.selectionStart[1]-=f),this.selectionEnd&&(this.selectionEnd[1]-=f),this.selectionEnd&&this.selectionEnd[1]<0?(this.clearSelection(),!0):(this.selectionStart&&this.selectionStart[1]<0&&(this.selectionStart[1]=0),!1)}}},428:function(z,c,f){var m=this&&this.__decorate||function(o,u,g,j){var E,S=arguments.length,y=S<3?u:j===null?j=Object.getOwnPropertyDescriptor(u,g):j;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")y=Reflect.decorate(o,u,g,j);else for(var M=o.length-1;M>=0;M--)(E=o[M])&&(y=(S<3?E(y):S>3?E(u,g,y):E(u,g))||y);return S>3&&y&&Object.defineProperty(u,g,y),y},_=this&&this.__param||function(o,u){return function(g,j){u(g,j,o)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CharSizeService=void 0;const h=f(2585),v=f(8460),w=f(844);let A=c.CharSizeService=class extends w.Disposable{get hasValidSize(){return this.width>0&&this.height>0}constructor(o,u,g){super(),this._optionsService=g,this.width=0,this.height=0,this._onCharSizeChange=this.register(new v.EventEmitter),this.onCharSizeChange=this._onCharSizeChange.event;try{this._measureStrategy=this.register(new d(this._optionsService))}catch{this._measureStrategy=this.register(new l(o,u,this._optionsService))}this.register(this._optionsService.onMultipleOptionChange(["fontFamily","fontSize"],(()=>this.measure())))}measure(){const o=this._measureStrategy.measure();o.width===this.width&&o.height===this.height||(this.width=o.width,this.height=o.height,this._onCharSizeChange.fire())}};c.CharSizeService=A=m([_(2,h.IOptionsService)],A);class b extends w.Disposable{constructor(){super(...arguments),this._result={width:0,height:0}}_validateAndSet(u,g){u!==void 0&&u>0&&g!==void 0&&g>0&&(this._result.width=u,this._result.height=g)}}class l extends b{constructor(u,g,j){super(),this._document=u,this._parentElement=g,this._optionsService=j,this._measureElement=this._document.createElement("span"),this._measureElement.classList.add("xterm-char-measure-element"),this._measureElement.textContent="W".repeat(32),this._measureElement.setAttribute("aria-hidden","true"),this._measureElement.style.whiteSpace="pre",this._measureElement.style.fontKerning="none",this._parentElement.appendChild(this._measureElement)}measure(){return this._measureElement.style.fontFamily=this._optionsService.rawOptions.fontFamily,this._measureElement.style.fontSize=`${this._optionsService.rawOptions.fontSize}px`,this._validateAndSet(Number(this._measureElement.offsetWidth)/32,Number(this._measureElement.offsetHeight)),this._result}}class d extends b{constructor(u){super(),this._optionsService=u,this._canvas=new OffscreenCanvas(100,100),this._ctx=this._canvas.getContext("2d");const g=this._ctx.measureText("W");if(!("width"in g&&"fontBoundingBoxAscent"in g&&"fontBoundingBoxDescent"in g))throw new Error("Required font metrics not supported")}measure(){this._ctx.font=`${this._optionsService.rawOptions.fontSize}px ${this._optionsService.rawOptions.fontFamily}`;const u=this._ctx.measureText("W");return this._validateAndSet(u.width,u.fontBoundingBoxAscent+u.fontBoundingBoxDescent),this._result}}},4269:function(z,c,f){var m=this&&this.__decorate||function(d,o,u,g){var j,E=arguments.length,S=E<3?o:g===null?g=Object.getOwnPropertyDescriptor(o,u):g;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")S=Reflect.decorate(d,o,u,g);else for(var y=d.length-1;y>=0;y--)(j=d[y])&&(S=(E<3?j(S):E>3?j(o,u,S):j(o,u))||S);return E>3&&S&&Object.defineProperty(o,u,S),S},_=this&&this.__param||function(d,o){return function(u,g){o(u,g,d)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CharacterJoinerService=c.JoinedCellData=void 0;const h=f(3734),v=f(643),w=f(511),A=f(2585);class b extends h.AttributeData{constructor(o,u,g){super(),this.content=0,this.combinedData="",this.fg=o.fg,this.bg=o.bg,this.combinedData=u,this._width=g}isCombined(){return 2097152}getWidth(){return this._width}getChars(){return this.combinedData}getCode(){return 2097151}setFromCharData(o){throw new Error("not implemented")}getAsCharData(){return[this.fg,this.getChars(),this.getWidth(),this.getCode()]}}c.JoinedCellData=b;let l=c.CharacterJoinerService=class Q0{constructor(o){this._bufferService=o,this._characterJoiners=[],this._nextCharacterJoinerId=0,this._workCell=new w.CellData}register(o){const u={id:this._nextCharacterJoinerId++,handler:o};return this._characterJoiners.push(u),u.id}deregister(o){for(let u=0;u<this._characterJoiners.length;u++)if(this._characterJoiners[u].id===o)return this._characterJoiners.splice(u,1),!0;return!1}getJoinedCharacters(o){if(this._characterJoiners.length===0)return[];const u=this._bufferService.buffer.lines.get(o);if(!u||u.length===0)return[];const g=[],j=u.translateToString(!0);let E=0,S=0,y=0,M=u.getFg(0),q=u.getBg(0);for(let W=0;W<u.getTrimmedLength();W++)if(u.loadCell(W,this._workCell),this._workCell.getWidth()!==0){if(this._workCell.fg!==M||this._workCell.bg!==q){if(W-E>1){const G=this._getJoinedRanges(j,y,S,u,E);for(let $=0;$<G.length;$++)g.push(G[$])}E=W,y=S,M=this._workCell.fg,q=this._workCell.bg}S+=this._workCell.getChars().length||v.WHITESPACE_CELL_CHAR.length}if(this._bufferService.cols-E>1){const W=this._getJoinedRanges(j,y,S,u,E);for(let G=0;G<W.length;G++)g.push(W[G])}return g}_getJoinedRanges(o,u,g,j,E){const S=o.substring(u,g);let y=[];try{y=this._characterJoiners[0].handler(S)}catch(M){console.error(M)}for(let M=1;M<this._characterJoiners.length;M++)try{const q=this._characterJoiners[M].handler(S);for(let W=0;W<q.length;W++)Q0._mergeRanges(y,q[W])}catch(q){console.error(q)}return this._stringRangesToCellRanges(y,j,E),y}_stringRangesToCellRanges(o,u,g){let j=0,E=!1,S=0,y=o[j];if(y){for(let M=g;M<this._bufferService.cols;M++){const q=u.getWidth(M),W=u.getString(M).length||v.WHITESPACE_CELL_CHAR.length;if(q!==0){if(!E&&y[0]<=S&&(y[0]=M,E=!0),y[1]<=S){if(y[1]=M,y=o[++j],!y)break;y[0]<=S?(y[0]=M,E=!0):E=!1}S+=W}}y&&(y[1]=this._bufferService.cols)}}static _mergeRanges(o,u){let g=!1;for(let j=0;j<o.length;j++){const E=o[j];if(g){if(u[1]<=E[0])return o[j-1][1]=u[1],o;if(u[1]<=E[1])return o[j-1][1]=Math.max(u[1],E[1]),o.splice(j,1),o;o.splice(j,1),j--}else{if(u[1]<=E[0])return o.splice(j,0,u),o;if(u[1]<=E[1])return E[0]=Math.min(u[0],E[0]),o;u[0]<E[1]&&(E[0]=Math.min(u[0],E[0]),g=!0)}}return g?o[o.length-1][1]=u[1]:o.push(u),o}};c.CharacterJoinerService=l=m([_(0,A.IBufferService)],l)},5114:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CoreBrowserService=void 0;const m=f(844),_=f(8460),h=f(3656);class v extends m.Disposable{constructor(b,l,d){super(),this._textarea=b,this._window=l,this.mainDocument=d,this._isFocused=!1,this._cachedIsFocused=void 0,this._screenDprMonitor=new w(this._window),this._onDprChange=this.register(new _.EventEmitter),this.onDprChange=this._onDprChange.event,this._onWindowChange=this.register(new _.EventEmitter),this.onWindowChange=this._onWindowChange.event,this.register(this.onWindowChange((o=>this._screenDprMonitor.setWindow(o)))),this.register((0,_.forwardEvent)(this._screenDprMonitor.onDprChange,this._onDprChange)),this._textarea.addEventListener("focus",(()=>this._isFocused=!0)),this._textarea.addEventListener("blur",(()=>this._isFocused=!1))}get window(){return this._window}set window(b){this._window!==b&&(this._window=b,this._onWindowChange.fire(this._window))}get dpr(){return this.window.devicePixelRatio}get isFocused(){return this._cachedIsFocused===void 0&&(this._cachedIsFocused=this._isFocused&&this._textarea.ownerDocument.hasFocus(),queueMicrotask((()=>this._cachedIsFocused=void 0))),this._cachedIsFocused}}c.CoreBrowserService=v;class w extends m.Disposable{constructor(b){super(),this._parentWindow=b,this._windowResizeListener=this.register(new m.MutableDisposable),this._onDprChange=this.register(new _.EventEmitter),this.onDprChange=this._onDprChange.event,this._outerListener=()=>this._setDprAndFireIfDiffers(),this._currentDevicePixelRatio=this._parentWindow.devicePixelRatio,this._updateDpr(),this._setWindowResizeListener(),this.register((0,m.toDisposable)((()=>this.clearListener())))}setWindow(b){this._parentWindow=b,this._setWindowResizeListener(),this._setDprAndFireIfDiffers()}_setWindowResizeListener(){this._windowResizeListener.value=(0,h.addDisposableDomListener)(this._parentWindow,"resize",(()=>this._setDprAndFireIfDiffers()))}_setDprAndFireIfDiffers(){this._parentWindow.devicePixelRatio!==this._currentDevicePixelRatio&&this._onDprChange.fire(this._parentWindow.devicePixelRatio),this._updateDpr()}_updateDpr(){var b;this._outerListener&&((b=this._resolutionMediaMatchList)==null||b.removeListener(this._outerListener),this._currentDevicePixelRatio=this._parentWindow.devicePixelRatio,this._resolutionMediaMatchList=this._parentWindow.matchMedia(`screen and (resolution: ${this._parentWindow.devicePixelRatio}dppx)`),this._resolutionMediaMatchList.addListener(this._outerListener))}clearListener(){this._resolutionMediaMatchList&&this._outerListener&&(this._resolutionMediaMatchList.removeListener(this._outerListener),this._resolutionMediaMatchList=void 0,this._outerListener=void 0)}}},779:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.LinkProviderService=void 0;const m=f(844);class _ extends m.Disposable{constructor(){super(),this.linkProviders=[],this.register((0,m.toDisposable)((()=>this.linkProviders.length=0)))}registerLinkProvider(v){return this.linkProviders.push(v),{dispose:()=>{const w=this.linkProviders.indexOf(v);w!==-1&&this.linkProviders.splice(w,1)}}}}c.LinkProviderService=_},8934:function(z,c,f){var m=this&&this.__decorate||function(A,b,l,d){var o,u=arguments.length,g=u<3?b:d===null?d=Object.getOwnPropertyDescriptor(b,l):d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")g=Reflect.decorate(A,b,l,d);else for(var j=A.length-1;j>=0;j--)(o=A[j])&&(g=(u<3?o(g):u>3?o(b,l,g):o(b,l))||g);return u>3&&g&&Object.defineProperty(b,l,g),g},_=this&&this.__param||function(A,b){return function(l,d){b(l,d,A)}};Object.defineProperty(c,"__esModule",{value:!0}),c.MouseService=void 0;const h=f(4725),v=f(9806);let w=c.MouseService=class{constructor(A,b){this._renderService=A,this._charSizeService=b}getCoords(A,b,l,d,o){return(0,v.getCoords)(window,A,b,l,d,this._charSizeService.hasValidSize,this._renderService.dimensions.css.cell.width,this._renderService.dimensions.css.cell.height,o)}getMouseReportCoords(A,b){const l=(0,v.getCoordsRelativeToElement)(window,A,b);if(this._charSizeService.hasValidSize)return l[0]=Math.min(Math.max(l[0],0),this._renderService.dimensions.css.canvas.width-1),l[1]=Math.min(Math.max(l[1],0),this._renderService.dimensions.css.canvas.height-1),{col:Math.floor(l[0]/this._renderService.dimensions.css.cell.width),row:Math.floor(l[1]/this._renderService.dimensions.css.cell.height),x:Math.floor(l[0]),y:Math.floor(l[1])}}};c.MouseService=w=m([_(0,h.IRenderService),_(1,h.ICharSizeService)],w)},3230:function(z,c,f){var m=this&&this.__decorate||function(o,u,g,j){var E,S=arguments.length,y=S<3?u:j===null?j=Object.getOwnPropertyDescriptor(u,g):j;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")y=Reflect.decorate(o,u,g,j);else for(var M=o.length-1;M>=0;M--)(E=o[M])&&(y=(S<3?E(y):S>3?E(u,g,y):E(u,g))||y);return S>3&&y&&Object.defineProperty(u,g,y),y},_=this&&this.__param||function(o,u){return function(g,j){u(g,j,o)}};Object.defineProperty(c,"__esModule",{value:!0}),c.RenderService=void 0;const h=f(6193),v=f(4725),w=f(8460),A=f(844),b=f(7226),l=f(2585);let d=c.RenderService=class extends A.Disposable{get dimensions(){return this._renderer.value.dimensions}constructor(o,u,g,j,E,S,y,M){super(),this._rowCount=o,this._charSizeService=j,this._renderer=this.register(new A.MutableDisposable),this._pausedResizeTask=new b.DebouncedIdleTask,this._observerDisposable=this.register(new A.MutableDisposable),this._isPaused=!1,this._needsFullRefresh=!1,this._isNextRenderRedrawOnly=!0,this._needsSelectionRefresh=!1,this._canvasWidth=0,this._canvasHeight=0,this._selectionState={start:void 0,end:void 0,columnSelectMode:!1},this._onDimensionsChange=this.register(new w.EventEmitter),this.onDimensionsChange=this._onDimensionsChange.event,this._onRenderedViewportChange=this.register(new w.EventEmitter),this.onRenderedViewportChange=this._onRenderedViewportChange.event,this._onRender=this.register(new w.EventEmitter),this.onRender=this._onRender.event,this._onRefreshRequest=this.register(new w.EventEmitter),this.onRefreshRequest=this._onRefreshRequest.event,this._renderDebouncer=new h.RenderDebouncer(((q,W)=>this._renderRows(q,W)),y),this.register(this._renderDebouncer),this.register(y.onDprChange((()=>this.handleDevicePixelRatioChange()))),this.register(S.onResize((()=>this._fullRefresh()))),this.register(S.buffers.onBufferActivate((()=>{var q;return(q=this._renderer.value)==null?void 0:q.clear()}))),this.register(g.onOptionChange((()=>this._handleOptionsChanged()))),this.register(this._charSizeService.onCharSizeChange((()=>this.handleCharSizeChanged()))),this.register(E.onDecorationRegistered((()=>this._fullRefresh()))),this.register(E.onDecorationRemoved((()=>this._fullRefresh()))),this.register(g.onMultipleOptionChange(["customGlyphs","drawBoldTextInBrightColors","letterSpacing","lineHeight","fontFamily","fontSize","fontWeight","fontWeightBold","minimumContrastRatio","rescaleOverlappingGlyphs"],(()=>{this.clear(),this.handleResize(S.cols,S.rows),this._fullRefresh()}))),this.register(g.onMultipleOptionChange(["cursorBlink","cursorStyle"],(()=>this.refreshRows(S.buffer.y,S.buffer.y,!0)))),this.register(M.onChangeColors((()=>this._fullRefresh()))),this._registerIntersectionObserver(y.window,u),this.register(y.onWindowChange((q=>this._registerIntersectionObserver(q,u))))}_registerIntersectionObserver(o,u){if("IntersectionObserver"in o){const g=new o.IntersectionObserver((j=>this._handleIntersectionChange(j[j.length-1])),{threshold:0});g.observe(u),this._observerDisposable.value=(0,A.toDisposable)((()=>g.disconnect()))}}_handleIntersectionChange(o){this._isPaused=o.isIntersecting===void 0?o.intersectionRatio===0:!o.isIntersecting,this._isPaused||this._charSizeService.hasValidSize||this._charSizeService.measure(),!this._isPaused&&this._needsFullRefresh&&(this._pausedResizeTask.flush(),this.refreshRows(0,this._rowCount-1),this._needsFullRefresh=!1)}refreshRows(o,u,g=!1){this._isPaused?this._needsFullRefresh=!0:(g||(this._isNextRenderRedrawOnly=!1),this._renderDebouncer.refresh(o,u,this._rowCount))}_renderRows(o,u){this._renderer.value&&(o=Math.min(o,this._rowCount-1),u=Math.min(u,this._rowCount-1),this._renderer.value.renderRows(o,u),this._needsSelectionRefresh&&(this._renderer.value.handleSelectionChanged(this._selectionState.start,this._selectionState.end,this._selectionState.columnSelectMode),this._needsSelectionRefresh=!1),this._isNextRenderRedrawOnly||this._onRenderedViewportChange.fire({start:o,end:u}),this._onRender.fire({start:o,end:u}),this._isNextRenderRedrawOnly=!0)}resize(o,u){this._rowCount=u,this._fireOnCanvasResize()}_handleOptionsChanged(){this._renderer.value&&(this.refreshRows(0,this._rowCount-1),this._fireOnCanvasResize())}_fireOnCanvasResize(){this._renderer.value&&(this._renderer.value.dimensions.css.canvas.width===this._canvasWidth&&this._renderer.value.dimensions.css.canvas.height===this._canvasHeight||this._onDimensionsChange.fire(this._renderer.value.dimensions))}hasRenderer(){return!!this._renderer.value}setRenderer(o){this._renderer.value=o,this._renderer.value&&(this._renderer.value.onRequestRedraw((u=>this.refreshRows(u.start,u.end,!0))),this._needsSelectionRefresh=!0,this._fullRefresh())}addRefreshCallback(o){return this._renderDebouncer.addRefreshCallback(o)}_fullRefresh(){this._isPaused?this._needsFullRefresh=!0:this.refreshRows(0,this._rowCount-1)}clearTextureAtlas(){var o,u;this._renderer.value&&((u=(o=this._renderer.value).clearTextureAtlas)==null||u.call(o),this._fullRefresh())}handleDevicePixelRatioChange(){this._charSizeService.measure(),this._renderer.value&&(this._renderer.value.handleDevicePixelRatioChange(),this.refreshRows(0,this._rowCount-1))}handleResize(o,u){this._renderer.value&&(this._isPaused?this._pausedResizeTask.set((()=>{var g;return(g=this._renderer.value)==null?void 0:g.handleResize(o,u)})):this._renderer.value.handleResize(o,u),this._fullRefresh())}handleCharSizeChanged(){var o;(o=this._renderer.value)==null||o.handleCharSizeChanged()}handleBlur(){var o;(o=this._renderer.value)==null||o.handleBlur()}handleFocus(){var o;(o=this._renderer.value)==null||o.handleFocus()}handleSelectionChanged(o,u,g){var j;this._selectionState.start=o,this._selectionState.end=u,this._selectionState.columnSelectMode=g,(j=this._renderer.value)==null||j.handleSelectionChanged(o,u,g)}handleCursorMove(){var o;(o=this._renderer.value)==null||o.handleCursorMove()}clear(){var o;(o=this._renderer.value)==null||o.clear()}};c.RenderService=d=m([_(2,l.IOptionsService),_(3,v.ICharSizeService),_(4,l.IDecorationService),_(5,l.IBufferService),_(6,v.ICoreBrowserService),_(7,v.IThemeService)],d)},9312:function(z,c,f){var m=this&&this.__decorate||function(y,M,q,W){var G,$=arguments.length,V=$<3?M:W===null?W=Object.getOwnPropertyDescriptor(M,q):W;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")V=Reflect.decorate(y,M,q,W);else for(var ee=y.length-1;ee>=0;ee--)(G=y[ee])&&(V=($<3?G(V):$>3?G(M,q,V):G(M,q))||V);return $>3&&V&&Object.defineProperty(M,q,V),V},_=this&&this.__param||function(y,M){return function(q,W){M(q,W,y)}};Object.defineProperty(c,"__esModule",{value:!0}),c.SelectionService=void 0;const h=f(9806),v=f(9504),w=f(456),A=f(4725),b=f(8460),l=f(844),d=f(6114),o=f(4841),u=f(511),g=f(2585),j=" ",E=new RegExp(j,"g");let S=c.SelectionService=class extends l.Disposable{constructor(y,M,q,W,G,$,V,ee,te){super(),this._element=y,this._screenElement=M,this._linkifier=q,this._bufferService=W,this._coreService=G,this._mouseService=$,this._optionsService=V,this._renderService=ee,this._coreBrowserService=te,this._dragScrollAmount=0,this._enabled=!0,this._workCell=new u.CellData,this._mouseDownTimeStamp=0,this._oldHasSelection=!1,this._oldSelectionStart=void 0,this._oldSelectionEnd=void 0,this._onLinuxMouseSelection=this.register(new b.EventEmitter),this.onLinuxMouseSelection=this._onLinuxMouseSelection.event,this._onRedrawRequest=this.register(new b.EventEmitter),this.onRequestRedraw=this._onRedrawRequest.event,this._onSelectionChange=this.register(new b.EventEmitter),this.onSelectionChange=this._onSelectionChange.event,this._onRequestScrollLines=this.register(new b.EventEmitter),this.onRequestScrollLines=this._onRequestScrollLines.event,this._mouseMoveListener=re=>this._handleMouseMove(re),this._mouseUpListener=re=>this._handleMouseUp(re),this._coreService.onUserInput((()=>{this.hasSelection&&this.clearSelection()})),this._trimListener=this._bufferService.buffer.lines.onTrim((re=>this._handleTrim(re))),this.register(this._bufferService.buffers.onBufferActivate((re=>this._handleBufferActivate(re)))),this.enable(),this._model=new w.SelectionModel(this._bufferService),this._activeSelectionMode=0,this.register((0,l.toDisposable)((()=>{this._removeMouseDownListeners()})))}reset(){this.clearSelection()}disable(){this.clearSelection(),this._enabled=!1}enable(){this._enabled=!0}get selectionStart(){return this._model.finalSelectionStart}get selectionEnd(){return this._model.finalSelectionEnd}get hasSelection(){const y=this._model.finalSelectionStart,M=this._model.finalSelectionEnd;return!(!y||!M||y[0]===M[0]&&y[1]===M[1])}get selectionText(){const y=this._model.finalSelectionStart,M=this._model.finalSelectionEnd;if(!y||!M)return"";const q=this._bufferService.buffer,W=[];if(this._activeSelectionMode===3){if(y[0]===M[0])return"";const G=y[0]<M[0]?y[0]:M[0],$=y[0]<M[0]?M[0]:y[0];for(let V=y[1];V<=M[1];V++){const ee=q.translateBufferLineToString(V,!0,G,$);W.push(ee)}}else{const G=y[1]===M[1]?M[0]:void 0;W.push(q.translateBufferLineToString(y[1],!0,y[0],G));for(let $=y[1]+1;$<=M[1]-1;$++){const V=q.lines.get($),ee=q.translateBufferLineToString($,!0);V!=null&&V.isWrapped?W[W.length-1]+=ee:W.push(ee)}if(y[1]!==M[1]){const $=q.lines.get(M[1]),V=q.translateBufferLineToString(M[1],!0,0,M[0]);$&&$.isWrapped?W[W.length-1]+=V:W.push(V)}}return W.map((G=>G.replace(E," "))).join(d.isWindows?`\r
`:`
`)}clearSelection(){this._model.clearSelection(),this._removeMouseDownListeners(),this.refresh(),this._onSelectionChange.fire()}refresh(y){this._refreshAnimationFrame||(this._refreshAnimationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>this._refresh()))),d.isLinux&&y&&this.selectionText.length&&this._onLinuxMouseSelection.fire(this.selectionText)}_refresh(){this._refreshAnimationFrame=void 0,this._onRedrawRequest.fire({start:this._model.finalSelectionStart,end:this._model.finalSelectionEnd,columnSelectMode:this._activeSelectionMode===3})}_isClickInSelection(y){const M=this._getMouseBufferCoords(y),q=this._model.finalSelectionStart,W=this._model.finalSelectionEnd;return!!(q&&W&&M)&&this._areCoordsInSelection(M,q,W)}isCellInSelection(y,M){const q=this._model.finalSelectionStart,W=this._model.finalSelectionEnd;return!(!q||!W)&&this._areCoordsInSelection([y,M],q,W)}_areCoordsInSelection(y,M,q){return y[1]>M[1]&&y[1]<q[1]||M[1]===q[1]&&y[1]===M[1]&&y[0]>=M[0]&&y[0]<q[0]||M[1]<q[1]&&y[1]===q[1]&&y[0]<q[0]||M[1]<q[1]&&y[1]===M[1]&&y[0]>=M[0]}_selectWordAtCursor(y,M){var G,$;const q=($=(G=this._linkifier.currentLink)==null?void 0:G.link)==null?void 0:$.range;if(q)return this._model.selectionStart=[q.start.x-1,q.start.y-1],this._model.selectionStartLength=(0,o.getRangeLength)(q,this._bufferService.cols),this._model.selectionEnd=void 0,!0;const W=this._getMouseBufferCoords(y);return!!W&&(this._selectWordAt(W,M),this._model.selectionEnd=void 0,!0)}selectAll(){this._model.isSelectAllActive=!0,this.refresh(),this._onSelectionChange.fire()}selectLines(y,M){this._model.clearSelection(),y=Math.max(y,0),M=Math.min(M,this._bufferService.buffer.lines.length-1),this._model.selectionStart=[0,y],this._model.selectionEnd=[this._bufferService.cols,M],this.refresh(),this._onSelectionChange.fire()}_handleTrim(y){this._model.handleTrim(y)&&this.refresh()}_getMouseBufferCoords(y){const M=this._mouseService.getCoords(y,this._screenElement,this._bufferService.cols,this._bufferService.rows,!0);if(M)return M[0]--,M[1]--,M[1]+=this._bufferService.buffer.ydisp,M}_getMouseEventScrollAmount(y){let M=(0,h.getCoordsRelativeToElement)(this._coreBrowserService.window,y,this._screenElement)[1];const q=this._renderService.dimensions.css.canvas.height;return M>=0&&M<=q?0:(M>q&&(M-=q),M=Math.min(Math.max(M,-50),50),M/=50,M/Math.abs(M)+Math.round(14*M))}shouldForceSelection(y){return d.isMac?y.altKey&&this._optionsService.rawOptions.macOptionClickForcesSelection:y.shiftKey}handleMouseDown(y){if(this._mouseDownTimeStamp=y.timeStamp,(y.button!==2||!this.hasSelection)&&y.button===0){if(!this._enabled){if(!this.shouldForceSelection(y))return;y.stopPropagation()}y.preventDefault(),this._dragScrollAmount=0,this._enabled&&y.shiftKey?this._handleIncrementalClick(y):y.detail===1?this._handleSingleClick(y):y.detail===2?this._handleDoubleClick(y):y.detail===3&&this._handleTripleClick(y),this._addMouseDownListeners(),this.refresh(!0)}}_addMouseDownListeners(){this._screenElement.ownerDocument&&(this._screenElement.ownerDocument.addEventListener("mousemove",this._mouseMoveListener),this._screenElement.ownerDocument.addEventListener("mouseup",this._mouseUpListener)),this._dragScrollIntervalTimer=this._coreBrowserService.window.setInterval((()=>this._dragScroll()),50)}_removeMouseDownListeners(){this._screenElement.ownerDocument&&(this._screenElement.ownerDocument.removeEventListener("mousemove",this._mouseMoveListener),this._screenElement.ownerDocument.removeEventListener("mouseup",this._mouseUpListener)),this._coreBrowserService.window.clearInterval(this._dragScrollIntervalTimer),this._dragScrollIntervalTimer=void 0}_handleIncrementalClick(y){this._model.selectionStart&&(this._model.selectionEnd=this._getMouseBufferCoords(y))}_handleSingleClick(y){if(this._model.selectionStartLength=0,this._model.isSelectAllActive=!1,this._activeSelectionMode=this.shouldColumnSelect(y)?3:0,this._model.selectionStart=this._getMouseBufferCoords(y),!this._model.selectionStart)return;this._model.selectionEnd=void 0;const M=this._bufferService.buffer.lines.get(this._model.selectionStart[1]);M&&M.length!==this._model.selectionStart[0]&&M.hasWidth(this._model.selectionStart[0])===0&&this._model.selectionStart[0]++}_handleDoubleClick(y){this._selectWordAtCursor(y,!0)&&(this._activeSelectionMode=1)}_handleTripleClick(y){const M=this._getMouseBufferCoords(y);M&&(this._activeSelectionMode=2,this._selectLineAt(M[1]))}shouldColumnSelect(y){return y.altKey&&!(d.isMac&&this._optionsService.rawOptions.macOptionClickForcesSelection)}_handleMouseMove(y){if(y.stopImmediatePropagation(),!this._model.selectionStart)return;const M=this._model.selectionEnd?[this._model.selectionEnd[0],this._model.selectionEnd[1]]:null;if(this._model.selectionEnd=this._getMouseBufferCoords(y),!this._model.selectionEnd)return void this.refresh(!0);this._activeSelectionMode===2?this._model.selectionEnd[1]<this._model.selectionStart[1]?this._model.selectionEnd[0]=0:this._model.selectionEnd[0]=this._bufferService.cols:this._activeSelectionMode===1&&this._selectToWordAt(this._model.selectionEnd),this._dragScrollAmount=this._getMouseEventScrollAmount(y),this._activeSelectionMode!==3&&(this._dragScrollAmount>0?this._model.selectionEnd[0]=this._bufferService.cols:this._dragScrollAmount<0&&(this._model.selectionEnd[0]=0));const q=this._bufferService.buffer;if(this._model.selectionEnd[1]<q.lines.length){const W=q.lines.get(this._model.selectionEnd[1]);W&&W.hasWidth(this._model.selectionEnd[0])===0&&this._model.selectionEnd[0]<this._bufferService.cols&&this._model.selectionEnd[0]++}M&&M[0]===this._model.selectionEnd[0]&&M[1]===this._model.selectionEnd[1]||this.refresh(!0)}_dragScroll(){if(this._model.selectionEnd&&this._model.selectionStart&&this._dragScrollAmount){this._onRequestScrollLines.fire({amount:this._dragScrollAmount,suppressScrollEvent:!1});const y=this._bufferService.buffer;this._dragScrollAmount>0?(this._activeSelectionMode!==3&&(this._model.selectionEnd[0]=this._bufferService.cols),this._model.selectionEnd[1]=Math.min(y.ydisp+this._bufferService.rows,y.lines.length-1)):(this._activeSelectionMode!==3&&(this._model.selectionEnd[0]=0),this._model.selectionEnd[1]=y.ydisp),this.refresh()}}_handleMouseUp(y){const M=y.timeStamp-this._mouseDownTimeStamp;if(this._removeMouseDownListeners(),this.selectionText.length<=1&&M<500&&y.altKey&&this._optionsService.rawOptions.altClickMovesCursor){if(this._bufferService.buffer.ybase===this._bufferService.buffer.ydisp){const q=this._mouseService.getCoords(y,this._element,this._bufferService.cols,this._bufferService.rows,!1);if(q&&q[0]!==void 0&&q[1]!==void 0){const W=(0,v.moveToCellSequence)(q[0]-1,q[1]-1,this._bufferService,this._coreService.decPrivateModes.applicationCursorKeys);this._coreService.triggerDataEvent(W,!0)}}}else this._fireEventIfSelectionChanged()}_fireEventIfSelectionChanged(){const y=this._model.finalSelectionStart,M=this._model.finalSelectionEnd,q=!(!y||!M||y[0]===M[0]&&y[1]===M[1]);q?y&&M&&(this._oldSelectionStart&&this._oldSelectionEnd&&y[0]===this._oldSelectionStart[0]&&y[1]===this._oldSelectionStart[1]&&M[0]===this._oldSelectionEnd[0]&&M[1]===this._oldSelectionEnd[1]||this._fireOnSelectionChange(y,M,q)):this._oldHasSelection&&this._fireOnSelectionChange(y,M,q)}_fireOnSelectionChange(y,M,q){this._oldSelectionStart=y,this._oldSelectionEnd=M,this._oldHasSelection=q,this._onSelectionChange.fire()}_handleBufferActivate(y){this.clearSelection(),this._trimListener.dispose(),this._trimListener=y.activeBuffer.lines.onTrim((M=>this._handleTrim(M)))}_convertViewportColToCharacterIndex(y,M){let q=M;for(let W=0;M>=W;W++){const G=y.loadCell(W,this._workCell).getChars().length;this._workCell.getWidth()===0?q--:G>1&&M!==W&&(q+=G-1)}return q}setSelection(y,M,q){this._model.clearSelection(),this._removeMouseDownListeners(),this._model.selectionStart=[y,M],this._model.selectionStartLength=q,this.refresh(),this._fireEventIfSelectionChanged()}rightClickSelect(y){this._isClickInSelection(y)||(this._selectWordAtCursor(y,!1)&&this.refresh(!0),this._fireEventIfSelectionChanged())}_getWordAt(y,M,q=!0,W=!0){if(y[0]>=this._bufferService.cols)return;const G=this._bufferService.buffer,$=G.lines.get(y[1]);if(!$)return;const V=G.translateBufferLineToString(y[1],!1);let ee=this._convertViewportColToCharacterIndex($,y[0]),te=ee;const re=y[0]-ee;let Y=0,T=0,O=0,F=0;if(V.charAt(ee)===" "){for(;ee>0&&V.charAt(ee-1)===" ";)ee--;for(;te<V.length&&V.charAt(te+1)===" ";)te++}else{let L=y[0],J=y[0];$.getWidth(L)===0&&(Y++,L--),$.getWidth(J)===2&&(T++,J++);const K=$.getString(J).length;for(K>1&&(F+=K-1,te+=K-1);L>0&&ee>0&&!this._isCharWordSeparator($.loadCell(L-1,this._workCell));){$.loadCell(L-1,this._workCell);const U=this._workCell.getChars().length;this._workCell.getWidth()===0?(Y++,L--):U>1&&(O+=U-1,ee-=U-1),ee--,L--}for(;J<$.length&&te+1<V.length&&!this._isCharWordSeparator($.loadCell(J+1,this._workCell));){$.loadCell(J+1,this._workCell);const U=this._workCell.getChars().length;this._workCell.getWidth()===2?(T++,J++):U>1&&(F+=U-1,te+=U-1),te++,J++}}te++;let Z=ee+re-Y+O,ae=Math.min(this._bufferService.cols,te-ee+Y+T-O-F);if(M||V.slice(ee,te).trim()!==""){if(q&&Z===0&&$.getCodePoint(0)!==32){const L=G.lines.get(y[1]-1);if(L&&$.isWrapped&&L.getCodePoint(this._bufferService.cols-1)!==32){const J=this._getWordAt([this._bufferService.cols-1,y[1]-1],!1,!0,!1);if(J){const K=this._bufferService.cols-J.start;Z-=K,ae+=K}}}if(W&&Z+ae===this._bufferService.cols&&$.getCodePoint(this._bufferService.cols-1)!==32){const L=G.lines.get(y[1]+1);if(L!=null&&L.isWrapped&&L.getCodePoint(0)!==32){const J=this._getWordAt([0,y[1]+1],!1,!1,!0);J&&(ae+=J.length)}}return{start:Z,length:ae}}}_selectWordAt(y,M){const q=this._getWordAt(y,M);if(q){for(;q.start<0;)q.start+=this._bufferService.cols,y[1]--;this._model.selectionStart=[q.start,y[1]],this._model.selectionStartLength=q.length}}_selectToWordAt(y){const M=this._getWordAt(y,!0);if(M){let q=y[1];for(;M.start<0;)M.start+=this._bufferService.cols,q--;if(!this._model.areSelectionValuesReversed())for(;M.start+M.length>this._bufferService.cols;)M.length-=this._bufferService.cols,q++;this._model.selectionEnd=[this._model.areSelectionValuesReversed()?M.start:M.start+M.length,q]}}_isCharWordSeparator(y){return y.getWidth()!==0&&this._optionsService.rawOptions.wordSeparator.indexOf(y.getChars())>=0}_selectLineAt(y){const M=this._bufferService.buffer.getWrappedRangeForLine(y),q={start:{x:0,y:M.first},end:{x:this._bufferService.cols-1,y:M.last}};this._model.selectionStart=[0,M.first],this._model.selectionEnd=void 0,this._model.selectionStartLength=(0,o.getRangeLength)(q,this._bufferService.cols)}};c.SelectionService=S=m([_(3,g.IBufferService),_(4,g.ICoreService),_(5,A.IMouseService),_(6,g.IOptionsService),_(7,A.IRenderService),_(8,A.ICoreBrowserService)],S)},4725:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ILinkProviderService=c.IThemeService=c.ICharacterJoinerService=c.ISelectionService=c.IRenderService=c.IMouseService=c.ICoreBrowserService=c.ICharSizeService=void 0;const m=f(8343);c.ICharSizeService=(0,m.createDecorator)("CharSizeService"),c.ICoreBrowserService=(0,m.createDecorator)("CoreBrowserService"),c.IMouseService=(0,m.createDecorator)("MouseService"),c.IRenderService=(0,m.createDecorator)("RenderService"),c.ISelectionService=(0,m.createDecorator)("SelectionService"),c.ICharacterJoinerService=(0,m.createDecorator)("CharacterJoinerService"),c.IThemeService=(0,m.createDecorator)("ThemeService"),c.ILinkProviderService=(0,m.createDecorator)("LinkProviderService")},6731:function(z,c,f){var m=this&&this.__decorate||function(S,y,M,q){var W,G=arguments.length,$=G<3?y:q===null?q=Object.getOwnPropertyDescriptor(y,M):q;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")$=Reflect.decorate(S,y,M,q);else for(var V=S.length-1;V>=0;V--)(W=S[V])&&($=(G<3?W($):G>3?W(y,M,$):W(y,M))||$);return G>3&&$&&Object.defineProperty(y,M,$),$},_=this&&this.__param||function(S,y){return function(M,q){y(M,q,S)}};Object.defineProperty(c,"__esModule",{value:!0}),c.ThemeService=c.DEFAULT_ANSI_COLORS=void 0;const h=f(7239),v=f(8055),w=f(8460),A=f(844),b=f(2585),l=v.css.toColor("#ffffff"),d=v.css.toColor("#000000"),o=v.css.toColor("#ffffff"),u=v.css.toColor("#000000"),g={css:"rgba(255, 255, 255, 0.3)",rgba:4294967117};c.DEFAULT_ANSI_COLORS=Object.freeze((()=>{const S=[v.css.toColor("#2e3436"),v.css.toColor("#cc0000"),v.css.toColor("#4e9a06"),v.css.toColor("#c4a000"),v.css.toColor("#3465a4"),v.css.toColor("#75507b"),v.css.toColor("#06989a"),v.css.toColor("#d3d7cf"),v.css.toColor("#555753"),v.css.toColor("#ef2929"),v.css.toColor("#8ae234"),v.css.toColor("#fce94f"),v.css.toColor("#729fcf"),v.css.toColor("#ad7fa8"),v.css.toColor("#34e2e2"),v.css.toColor("#eeeeec")],y=[0,95,135,175,215,255];for(let M=0;M<216;M++){const q=y[M/36%6|0],W=y[M/6%6|0],G=y[M%6];S.push({css:v.channels.toCss(q,W,G),rgba:v.channels.toRgba(q,W,G)})}for(let M=0;M<24;M++){const q=8+10*M;S.push({css:v.channels.toCss(q,q,q),rgba:v.channels.toRgba(q,q,q)})}return S})());let j=c.ThemeService=class extends A.Disposable{get colors(){return this._colors}constructor(S){super(),this._optionsService=S,this._contrastCache=new h.ColorContrastCache,this._halfContrastCache=new h.ColorContrastCache,this._onChangeColors=this.register(new w.EventEmitter),this.onChangeColors=this._onChangeColors.event,this._colors={foreground:l,background:d,cursor:o,cursorAccent:u,selectionForeground:void 0,selectionBackgroundTransparent:g,selectionBackgroundOpaque:v.color.blend(d,g),selectionInactiveBackgroundTransparent:g,selectionInactiveBackgroundOpaque:v.color.blend(d,g),ansi:c.DEFAULT_ANSI_COLORS.slice(),contrastCache:this._contrastCache,halfContrastCache:this._halfContrastCache},this._updateRestoreColors(),this._setTheme(this._optionsService.rawOptions.theme),this.register(this._optionsService.onSpecificOptionChange("minimumContrastRatio",(()=>this._contrastCache.clear()))),this.register(this._optionsService.onSpecificOptionChange("theme",(()=>this._setTheme(this._optionsService.rawOptions.theme))))}_setTheme(S={}){const y=this._colors;if(y.foreground=E(S.foreground,l),y.background=E(S.background,d),y.cursor=E(S.cursor,o),y.cursorAccent=E(S.cursorAccent,u),y.selectionBackgroundTransparent=E(S.selectionBackground,g),y.selectionBackgroundOpaque=v.color.blend(y.background,y.selectionBackgroundTransparent),y.selectionInactiveBackgroundTransparent=E(S.selectionInactiveBackground,y.selectionBackgroundTransparent),y.selectionInactiveBackgroundOpaque=v.color.blend(y.background,y.selectionInactiveBackgroundTransparent),y.selectionForeground=S.selectionForeground?E(S.selectionForeground,v.NULL_COLOR):void 0,y.selectionForeground===v.NULL_COLOR&&(y.selectionForeground=void 0),v.color.isOpaque(y.selectionBackgroundTransparent)&&(y.selectionBackgroundTransparent=v.color.opacity(y.selectionBackgroundTransparent,.3)),v.color.isOpaque(y.selectionInactiveBackgroundTransparent)&&(y.selectionInactiveBackgroundTransparent=v.color.opacity(y.selectionInactiveBackgroundTransparent,.3)),y.ansi=c.DEFAULT_ANSI_COLORS.slice(),y.ansi[0]=E(S.black,c.DEFAULT_ANSI_COLORS[0]),y.ansi[1]=E(S.red,c.DEFAULT_ANSI_COLORS[1]),y.ansi[2]=E(S.green,c.DEFAULT_ANSI_COLORS[2]),y.ansi[3]=E(S.yellow,c.DEFAULT_ANSI_COLORS[3]),y.ansi[4]=E(S.blue,c.DEFAULT_ANSI_COLORS[4]),y.ansi[5]=E(S.magenta,c.DEFAULT_ANSI_COLORS[5]),y.ansi[6]=E(S.cyan,c.DEFAULT_ANSI_COLORS[6]),y.ansi[7]=E(S.white,c.DEFAULT_ANSI_COLORS[7]),y.ansi[8]=E(S.brightBlack,c.DEFAULT_ANSI_COLORS[8]),y.ansi[9]=E(S.brightRed,c.DEFAULT_ANSI_COLORS[9]),y.ansi[10]=E(S.brightGreen,c.DEFAULT_ANSI_COLORS[10]),y.ansi[11]=E(S.brightYellow,c.DEFAULT_ANSI_COLORS[11]),y.ansi[12]=E(S.brightBlue,c.DEFAULT_ANSI_COLORS[12]),y.ansi[13]=E(S.brightMagenta,c.DEFAULT_ANSI_COLORS[13]),y.ansi[14]=E(S.brightCyan,c.DEFAULT_ANSI_COLORS[14]),y.ansi[15]=E(S.brightWhite,c.DEFAULT_ANSI_COLORS[15]),S.extendedAnsi){const M=Math.min(y.ansi.length-16,S.extendedAnsi.length);for(let q=0;q<M;q++)y.ansi[q+16]=E(S.extendedAnsi[q],c.DEFAULT_ANSI_COLORS[q+16])}this._contrastCache.clear(),this._halfContrastCache.clear(),this._updateRestoreColors(),this._onChangeColors.fire(this.colors)}restoreColor(S){this._restoreColor(S),this._onChangeColors.fire(this.colors)}_restoreColor(S){if(S!==void 0)switch(S){case 256:this._colors.foreground=this._restoreColors.foreground;break;case 257:this._colors.background=this._restoreColors.background;break;case 258:this._colors.cursor=this._restoreColors.cursor;break;default:this._colors.ansi[S]=this._restoreColors.ansi[S]}else for(let y=0;y<this._restoreColors.ansi.length;++y)this._colors.ansi[y]=this._restoreColors.ansi[y]}modifyColors(S){S(this._colors),this._onChangeColors.fire(this.colors)}_updateRestoreColors(){this._restoreColors={foreground:this._colors.foreground,background:this._colors.background,cursor:this._colors.cursor,ansi:this._colors.ansi.slice()}}};function E(S,y){if(S!==void 0)try{return v.css.toColor(S)}catch{}return y}c.ThemeService=j=m([_(0,b.IOptionsService)],j)},6349:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CircularList=void 0;const m=f(8460),_=f(844);class h extends _.Disposable{constructor(w){super(),this._maxLength=w,this.onDeleteEmitter=this.register(new m.EventEmitter),this.onDelete=this.onDeleteEmitter.event,this.onInsertEmitter=this.register(new m.EventEmitter),this.onInsert=this.onInsertEmitter.event,this.onTrimEmitter=this.register(new m.EventEmitter),this.onTrim=this.onTrimEmitter.event,this._array=new Array(this._maxLength),this._startIndex=0,this._length=0}get maxLength(){return this._maxLength}set maxLength(w){if(this._maxLength===w)return;const A=new Array(w);for(let b=0;b<Math.min(w,this.length);b++)A[b]=this._array[this._getCyclicIndex(b)];this._array=A,this._maxLength=w,this._startIndex=0}get length(){return this._length}set length(w){if(w>this._length)for(let A=this._length;A<w;A++)this._array[A]=void 0;this._length=w}get(w){return this._array[this._getCyclicIndex(w)]}set(w,A){this._array[this._getCyclicIndex(w)]=A}push(w){this._array[this._getCyclicIndex(this._length)]=w,this._length===this._maxLength?(this._startIndex=++this._startIndex%this._maxLength,this.onTrimEmitter.fire(1)):this._length++}recycle(){if(this._length!==this._maxLength)throw new Error("Can only recycle when the buffer is full");return this._startIndex=++this._startIndex%this._maxLength,this.onTrimEmitter.fire(1),this._array[this._getCyclicIndex(this._length-1)]}get isFull(){return this._length===this._maxLength}pop(){return this._array[this._getCyclicIndex(this._length---1)]}splice(w,A,...b){if(A){for(let l=w;l<this._length-A;l++)this._array[this._getCyclicIndex(l)]=this._array[this._getCyclicIndex(l+A)];this._length-=A,this.onDeleteEmitter.fire({index:w,amount:A})}for(let l=this._length-1;l>=w;l--)this._array[this._getCyclicIndex(l+b.length)]=this._array[this._getCyclicIndex(l)];for(let l=0;l<b.length;l++)this._array[this._getCyclicIndex(w+l)]=b[l];if(b.length&&this.onInsertEmitter.fire({index:w,amount:b.length}),this._length+b.length>this._maxLength){const l=this._length+b.length-this._maxLength;this._startIndex+=l,this._length=this._maxLength,this.onTrimEmitter.fire(l)}else this._length+=b.length}trimStart(w){w>this._length&&(w=this._length),this._startIndex+=w,this._length-=w,this.onTrimEmitter.fire(w)}shiftElements(w,A,b){if(!(A<=0)){if(w<0||w>=this._length)throw new Error("start argument out of range");if(w+b<0)throw new Error("Cannot shift elements in list beyond index 0");if(b>0){for(let d=A-1;d>=0;d--)this.set(w+d+b,this.get(w+d));const l=w+A+b-this._length;if(l>0)for(this._length+=l;this._length>this._maxLength;)this._length--,this._startIndex++,this.onTrimEmitter.fire(1)}else for(let l=0;l<A;l++)this.set(w+l+b,this.get(w+l))}}_getCyclicIndex(w){return(this._startIndex+w)%this._maxLength}}c.CircularList=h},1439:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.clone=void 0,c.clone=function f(m,_=5){if(typeof m!="object")return m;const h=Array.isArray(m)?[]:{};for(const v in m)h[v]=_<=1?m[v]:m[v]&&f(m[v],_-1);return h}},8055:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.contrastRatio=c.toPaddedHex=c.rgba=c.rgb=c.css=c.color=c.channels=c.NULL_COLOR=void 0;let f=0,m=0,_=0,h=0;var v,w,A,b,l;function d(u){const g=u.toString(16);return g.length<2?"0"+g:g}function o(u,g){return u<g?(g+.05)/(u+.05):(u+.05)/(g+.05)}c.NULL_COLOR={css:"#00000000",rgba:0},(function(u){u.toCss=function(g,j,E,S){return S!==void 0?`#${d(g)}${d(j)}${d(E)}${d(S)}`:`#${d(g)}${d(j)}${d(E)}`},u.toRgba=function(g,j,E,S=255){return(g<<24|j<<16|E<<8|S)>>>0},u.toColor=function(g,j,E,S){return{css:u.toCss(g,j,E,S),rgba:u.toRgba(g,j,E,S)}}})(v||(c.channels=v={})),(function(u){function g(j,E){return h=Math.round(255*E),[f,m,_]=l.toChannels(j.rgba),{css:v.toCss(f,m,_,h),rgba:v.toRgba(f,m,_,h)}}u.blend=function(j,E){if(h=(255&E.rgba)/255,h===1)return{css:E.css,rgba:E.rgba};const S=E.rgba>>24&255,y=E.rgba>>16&255,M=E.rgba>>8&255,q=j.rgba>>24&255,W=j.rgba>>16&255,G=j.rgba>>8&255;return f=q+Math.round((S-q)*h),m=W+Math.round((y-W)*h),_=G+Math.round((M-G)*h),{css:v.toCss(f,m,_),rgba:v.toRgba(f,m,_)}},u.isOpaque=function(j){return(255&j.rgba)==255},u.ensureContrastRatio=function(j,E,S){const y=l.ensureContrastRatio(j.rgba,E.rgba,S);if(y)return v.toColor(y>>24&255,y>>16&255,y>>8&255)},u.opaque=function(j){const E=(255|j.rgba)>>>0;return[f,m,_]=l.toChannels(E),{css:v.toCss(f,m,_),rgba:E}},u.opacity=g,u.multiplyOpacity=function(j,E){return h=255&j.rgba,g(j,h*E/255)},u.toColorRGB=function(j){return[j.rgba>>24&255,j.rgba>>16&255,j.rgba>>8&255]}})(w||(c.color=w={})),(function(u){let g,j;try{const E=document.createElement("canvas");E.width=1,E.height=1;const S=E.getContext("2d",{willReadFrequently:!0});S&&(g=S,g.globalCompositeOperation="copy",j=g.createLinearGradient(0,0,1,1))}catch{}u.toColor=function(E){if(E.match(/#[\da-f]{3,8}/i))switch(E.length){case 4:return f=parseInt(E.slice(1,2).repeat(2),16),m=parseInt(E.slice(2,3).repeat(2),16),_=parseInt(E.slice(3,4).repeat(2),16),v.toColor(f,m,_);case 5:return f=parseInt(E.slice(1,2).repeat(2),16),m=parseInt(E.slice(2,3).repeat(2),16),_=parseInt(E.slice(3,4).repeat(2),16),h=parseInt(E.slice(4,5).repeat(2),16),v.toColor(f,m,_,h);case 7:return{css:E,rgba:(parseInt(E.slice(1),16)<<8|255)>>>0};case 9:return{css:E,rgba:parseInt(E.slice(1),16)>>>0}}const S=E.match(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*(0|1|\d?\.(\d+))\s*)?\)/);if(S)return f=parseInt(S[1]),m=parseInt(S[2]),_=parseInt(S[3]),h=Math.round(255*(S[5]===void 0?1:parseFloat(S[5]))),v.toColor(f,m,_,h);if(!g||!j)throw new Error("css.toColor: Unsupported css format");if(g.fillStyle=j,g.fillStyle=E,typeof g.fillStyle!="string")throw new Error("css.toColor: Unsupported css format");if(g.fillRect(0,0,1,1),[f,m,_,h]=g.getImageData(0,0,1,1).data,h!==255)throw new Error("css.toColor: Unsupported css format");return{rgba:v.toRgba(f,m,_,h),css:E}}})(A||(c.css=A={})),(function(u){function g(j,E,S){const y=j/255,M=E/255,q=S/255;return .2126*(y<=.03928?y/12.92:Math.pow((y+.055)/1.055,2.4))+.7152*(M<=.03928?M/12.92:Math.pow((M+.055)/1.055,2.4))+.0722*(q<=.03928?q/12.92:Math.pow((q+.055)/1.055,2.4))}u.relativeLuminance=function(j){return g(j>>16&255,j>>8&255,255&j)},u.relativeLuminance2=g})(b||(c.rgb=b={})),(function(u){function g(E,S,y){const M=E>>24&255,q=E>>16&255,W=E>>8&255;let G=S>>24&255,$=S>>16&255,V=S>>8&255,ee=o(b.relativeLuminance2(G,$,V),b.relativeLuminance2(M,q,W));for(;ee<y&&(G>0||$>0||V>0);)G-=Math.max(0,Math.ceil(.1*G)),$-=Math.max(0,Math.ceil(.1*$)),V-=Math.max(0,Math.ceil(.1*V)),ee=o(b.relativeLuminance2(G,$,V),b.relativeLuminance2(M,q,W));return(G<<24|$<<16|V<<8|255)>>>0}function j(E,S,y){const M=E>>24&255,q=E>>16&255,W=E>>8&255;let G=S>>24&255,$=S>>16&255,V=S>>8&255,ee=o(b.relativeLuminance2(G,$,V),b.relativeLuminance2(M,q,W));for(;ee<y&&(G<255||$<255||V<255);)G=Math.min(255,G+Math.ceil(.1*(255-G))),$=Math.min(255,$+Math.ceil(.1*(255-$))),V=Math.min(255,V+Math.ceil(.1*(255-V))),ee=o(b.relativeLuminance2(G,$,V),b.relativeLuminance2(M,q,W));return(G<<24|$<<16|V<<8|255)>>>0}u.blend=function(E,S){if(h=(255&S)/255,h===1)return S;const y=S>>24&255,M=S>>16&255,q=S>>8&255,W=E>>24&255,G=E>>16&255,$=E>>8&255;return f=W+Math.round((y-W)*h),m=G+Math.round((M-G)*h),_=$+Math.round((q-$)*h),v.toRgba(f,m,_)},u.ensureContrastRatio=function(E,S,y){const M=b.relativeLuminance(E>>8),q=b.relativeLuminance(S>>8);if(o(M,q)<y){if(q<M){const $=g(E,S,y),V=o(M,b.relativeLuminance($>>8));if(V<y){const ee=j(E,S,y);return V>o(M,b.relativeLuminance(ee>>8))?$:ee}return $}const W=j(E,S,y),G=o(M,b.relativeLuminance(W>>8));if(G<y){const $=g(E,S,y);return G>o(M,b.relativeLuminance($>>8))?W:$}return W}},u.reduceLuminance=g,u.increaseLuminance=j,u.toChannels=function(E){return[E>>24&255,E>>16&255,E>>8&255,255&E]}})(l||(c.rgba=l={})),c.toPaddedHex=d,c.contrastRatio=o},8969:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CoreTerminal=void 0;const m=f(844),_=f(2585),h=f(4348),v=f(7866),w=f(744),A=f(7302),b=f(6975),l=f(8460),d=f(1753),o=f(1480),u=f(7994),g=f(9282),j=f(5435),E=f(5981),S=f(2660);let y=!1;class M extends m.Disposable{get onScroll(){return this._onScrollApi||(this._onScrollApi=this.register(new l.EventEmitter),this._onScroll.event((W=>{var G;(G=this._onScrollApi)==null||G.fire(W.position)}))),this._onScrollApi.event}get cols(){return this._bufferService.cols}get rows(){return this._bufferService.rows}get buffers(){return this._bufferService.buffers}get options(){return this.optionsService.options}set options(W){for(const G in W)this.optionsService.options[G]=W[G]}constructor(W){super(),this._windowsWrappingHeuristics=this.register(new m.MutableDisposable),this._onBinary=this.register(new l.EventEmitter),this.onBinary=this._onBinary.event,this._onData=this.register(new l.EventEmitter),this.onData=this._onData.event,this._onLineFeed=this.register(new l.EventEmitter),this.onLineFeed=this._onLineFeed.event,this._onResize=this.register(new l.EventEmitter),this.onResize=this._onResize.event,this._onWriteParsed=this.register(new l.EventEmitter),this.onWriteParsed=this._onWriteParsed.event,this._onScroll=this.register(new l.EventEmitter),this._instantiationService=new h.InstantiationService,this.optionsService=this.register(new A.OptionsService(W)),this._instantiationService.setService(_.IOptionsService,this.optionsService),this._bufferService=this.register(this._instantiationService.createInstance(w.BufferService)),this._instantiationService.setService(_.IBufferService,this._bufferService),this._logService=this.register(this._instantiationService.createInstance(v.LogService)),this._instantiationService.setService(_.ILogService,this._logService),this.coreService=this.register(this._instantiationService.createInstance(b.CoreService)),this._instantiationService.setService(_.ICoreService,this.coreService),this.coreMouseService=this.register(this._instantiationService.createInstance(d.CoreMouseService)),this._instantiationService.setService(_.ICoreMouseService,this.coreMouseService),this.unicodeService=this.register(this._instantiationService.createInstance(o.UnicodeService)),this._instantiationService.setService(_.IUnicodeService,this.unicodeService),this._charsetService=this._instantiationService.createInstance(u.CharsetService),this._instantiationService.setService(_.ICharsetService,this._charsetService),this._oscLinkService=this._instantiationService.createInstance(S.OscLinkService),this._instantiationService.setService(_.IOscLinkService,this._oscLinkService),this._inputHandler=this.register(new j.InputHandler(this._bufferService,this._charsetService,this.coreService,this._logService,this.optionsService,this._oscLinkService,this.coreMouseService,this.unicodeService)),this.register((0,l.forwardEvent)(this._inputHandler.onLineFeed,this._onLineFeed)),this.register(this._inputHandler),this.register((0,l.forwardEvent)(this._bufferService.onResize,this._onResize)),this.register((0,l.forwardEvent)(this.coreService.onData,this._onData)),this.register((0,l.forwardEvent)(this.coreService.onBinary,this._onBinary)),this.register(this.coreService.onRequestScrollToBottom((()=>this.scrollToBottom()))),this.register(this.coreService.onUserInput((()=>this._writeBuffer.handleUserInput()))),this.register(this.optionsService.onMultipleOptionChange(["windowsMode","windowsPty"],(()=>this._handleWindowsPtyOptionChange()))),this.register(this._bufferService.onScroll((G=>{this._onScroll.fire({position:this._bufferService.buffer.ydisp,source:0}),this._inputHandler.markRangeDirty(this._bufferService.buffer.scrollTop,this._bufferService.buffer.scrollBottom)}))),this.register(this._inputHandler.onScroll((G=>{this._onScroll.fire({position:this._bufferService.buffer.ydisp,source:0}),this._inputHandler.markRangeDirty(this._bufferService.buffer.scrollTop,this._bufferService.buffer.scrollBottom)}))),this._writeBuffer=this.register(new E.WriteBuffer(((G,$)=>this._inputHandler.parse(G,$)))),this.register((0,l.forwardEvent)(this._writeBuffer.onWriteParsed,this._onWriteParsed))}write(W,G){this._writeBuffer.write(W,G)}writeSync(W,G){this._logService.logLevel<=_.LogLevelEnum.WARN&&!y&&(this._logService.warn("writeSync is unreliable and will be removed soon."),y=!0),this._writeBuffer.writeSync(W,G)}input(W,G=!0){this.coreService.triggerDataEvent(W,G)}resize(W,G){isNaN(W)||isNaN(G)||(W=Math.max(W,w.MINIMUM_COLS),G=Math.max(G,w.MINIMUM_ROWS),this._bufferService.resize(W,G))}scroll(W,G=!1){this._bufferService.scroll(W,G)}scrollLines(W,G,$){this._bufferService.scrollLines(W,G,$)}scrollPages(W){this.scrollLines(W*(this.rows-1))}scrollToTop(){this.scrollLines(-this._bufferService.buffer.ydisp)}scrollToBottom(){this.scrollLines(this._bufferService.buffer.ybase-this._bufferService.buffer.ydisp)}scrollToLine(W){const G=W-this._bufferService.buffer.ydisp;G!==0&&this.scrollLines(G)}registerEscHandler(W,G){return this._inputHandler.registerEscHandler(W,G)}registerDcsHandler(W,G){return this._inputHandler.registerDcsHandler(W,G)}registerCsiHandler(W,G){return this._inputHandler.registerCsiHandler(W,G)}registerOscHandler(W,G){return this._inputHandler.registerOscHandler(W,G)}_setup(){this._handleWindowsPtyOptionChange()}reset(){this._inputHandler.reset(),this._bufferService.reset(),this._charsetService.reset(),this.coreService.reset(),this.coreMouseService.reset()}_handleWindowsPtyOptionChange(){let W=!1;const G=this.optionsService.rawOptions.windowsPty;G&&G.buildNumber!==void 0&&G.buildNumber!==void 0?W=G.backend==="conpty"&&G.buildNumber<21376:this.optionsService.rawOptions.windowsMode&&(W=!0),W?this._enableWindowsWrappingHeuristics():this._windowsWrappingHeuristics.clear()}_enableWindowsWrappingHeuristics(){if(!this._windowsWrappingHeuristics.value){const W=[];W.push(this.onLineFeed(g.updateWindowsModeWrappedState.bind(null,this._bufferService))),W.push(this.registerCsiHandler({final:"H"},(()=>((0,g.updateWindowsModeWrappedState)(this._bufferService),!1)))),this._windowsWrappingHeuristics.value=(0,m.toDisposable)((()=>{for(const G of W)G.dispose()}))}}}c.CoreTerminal=M},8460:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.runAndSubscribe=c.forwardEvent=c.EventEmitter=void 0,c.EventEmitter=class{constructor(){this._listeners=[],this._disposed=!1}get event(){return this._event||(this._event=f=>(this._listeners.push(f),{dispose:()=>{if(!this._disposed){for(let m=0;m<this._listeners.length;m++)if(this._listeners[m]===f)return void this._listeners.splice(m,1)}}})),this._event}fire(f,m){const _=[];for(let h=0;h<this._listeners.length;h++)_.push(this._listeners[h]);for(let h=0;h<_.length;h++)_[h].call(void 0,f,m)}dispose(){this.clearListeners(),this._disposed=!0}clearListeners(){this._listeners&&(this._listeners.length=0)}},c.forwardEvent=function(f,m){return f((_=>m.fire(_)))},c.runAndSubscribe=function(f,m){return m(void 0),f((_=>m(_)))}},5435:function(z,c,f){var m=this&&this.__decorate||function(Y,T,O,F){var Z,ae=arguments.length,L=ae<3?T:F===null?F=Object.getOwnPropertyDescriptor(T,O):F;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")L=Reflect.decorate(Y,T,O,F);else for(var J=Y.length-1;J>=0;J--)(Z=Y[J])&&(L=(ae<3?Z(L):ae>3?Z(T,O,L):Z(T,O))||L);return ae>3&&L&&Object.defineProperty(T,O,L),L},_=this&&this.__param||function(Y,T){return function(O,F){T(O,F,Y)}};Object.defineProperty(c,"__esModule",{value:!0}),c.InputHandler=c.WindowsOptionsReportType=void 0;const h=f(2584),v=f(7116),w=f(2015),A=f(844),b=f(482),l=f(8437),d=f(8460),o=f(643),u=f(511),g=f(3734),j=f(2585),E=f(1480),S=f(6242),y=f(6351),M=f(5941),q={"(":0,")":1,"*":2,"+":3,"-":1,".":2},W=131072;function G(Y,T){if(Y>24)return T.setWinLines||!1;switch(Y){case 1:return!!T.restoreWin;case 2:return!!T.minimizeWin;case 3:return!!T.setWinPosition;case 4:return!!T.setWinSizePixels;case 5:return!!T.raiseWin;case 6:return!!T.lowerWin;case 7:return!!T.refreshWin;case 8:return!!T.setWinSizeChars;case 9:return!!T.maximizeWin;case 10:return!!T.fullscreenWin;case 11:return!!T.getWinState;case 13:return!!T.getWinPosition;case 14:return!!T.getWinSizePixels;case 15:return!!T.getScreenSizePixels;case 16:return!!T.getCellSizePixels;case 18:return!!T.getWinSizeChars;case 19:return!!T.getScreenSizeChars;case 20:return!!T.getIconTitle;case 21:return!!T.getWinTitle;case 22:return!!T.pushTitle;case 23:return!!T.popTitle;case 24:return!!T.setWinLines}return!1}var $;(function(Y){Y[Y.GET_WIN_SIZE_PIXELS=0]="GET_WIN_SIZE_PIXELS",Y[Y.GET_CELL_SIZE_PIXELS=1]="GET_CELL_SIZE_PIXELS"})($||(c.WindowsOptionsReportType=$={}));let V=0;class ee extends A.Disposable{getAttrData(){return this._curAttrData}constructor(T,O,F,Z,ae,L,J,K,U=new w.EscapeSequenceParser){super(),this._bufferService=T,this._charsetService=O,this._coreService=F,this._logService=Z,this._optionsService=ae,this._oscLinkService=L,this._coreMouseService=J,this._unicodeService=K,this._parser=U,this._parseBuffer=new Uint32Array(4096),this._stringDecoder=new b.StringToUtf32,this._utf8Decoder=new b.Utf8ToUtf32,this._workCell=new u.CellData,this._windowTitle="",this._iconName="",this._windowTitleStack=[],this._iconNameStack=[],this._curAttrData=l.DEFAULT_ATTR_DATA.clone(),this._eraseAttrDataInternal=l.DEFAULT_ATTR_DATA.clone(),this._onRequestBell=this.register(new d.EventEmitter),this.onRequestBell=this._onRequestBell.event,this._onRequestRefreshRows=this.register(new d.EventEmitter),this.onRequestRefreshRows=this._onRequestRefreshRows.event,this._onRequestReset=this.register(new d.EventEmitter),this.onRequestReset=this._onRequestReset.event,this._onRequestSendFocus=this.register(new d.EventEmitter),this.onRequestSendFocus=this._onRequestSendFocus.event,this._onRequestSyncScrollBar=this.register(new d.EventEmitter),this.onRequestSyncScrollBar=this._onRequestSyncScrollBar.event,this._onRequestWindowsOptionsReport=this.register(new d.EventEmitter),this.onRequestWindowsOptionsReport=this._onRequestWindowsOptionsReport.event,this._onA11yChar=this.register(new d.EventEmitter),this.onA11yChar=this._onA11yChar.event,this._onA11yTab=this.register(new d.EventEmitter),this.onA11yTab=this._onA11yTab.event,this._onCursorMove=this.register(new d.EventEmitter),this.onCursorMove=this._onCursorMove.event,this._onLineFeed=this.register(new d.EventEmitter),this.onLineFeed=this._onLineFeed.event,this._onScroll=this.register(new d.EventEmitter),this.onScroll=this._onScroll.event,this._onTitleChange=this.register(new d.EventEmitter),this.onTitleChange=this._onTitleChange.event,this._onColor=this.register(new d.EventEmitter),this.onColor=this._onColor.event,this._parseStack={paused:!1,cursorStartX:0,cursorStartY:0,decodedLength:0,position:0},this._specialColors=[256,257,258],this.register(this._parser),this._dirtyRowTracker=new te(this._bufferService),this._activeBuffer=this._bufferService.buffer,this.register(this._bufferService.buffers.onBufferActivate((N=>this._activeBuffer=N.activeBuffer))),this._parser.setCsiHandlerFallback(((N,oe)=>{this._logService.debug("Unknown CSI code: ",{identifier:this._parser.identToString(N),params:oe.toArray()})})),this._parser.setEscHandlerFallback((N=>{this._logService.debug("Unknown ESC code: ",{identifier:this._parser.identToString(N)})})),this._parser.setExecuteHandlerFallback((N=>{this._logService.debug("Unknown EXECUTE code: ",{code:N})})),this._parser.setOscHandlerFallback(((N,oe,X)=>{this._logService.debug("Unknown OSC code: ",{identifier:N,action:oe,data:X})})),this._parser.setDcsHandlerFallback(((N,oe,X)=>{oe==="HOOK"&&(X=X.toArray()),this._logService.debug("Unknown DCS code: ",{identifier:this._parser.identToString(N),action:oe,payload:X})})),this._parser.setPrintHandler(((N,oe,X)=>this.print(N,oe,X))),this._parser.registerCsiHandler({final:"@"},(N=>this.insertChars(N))),this._parser.registerCsiHandler({intermediates:" ",final:"@"},(N=>this.scrollLeft(N))),this._parser.registerCsiHandler({final:"A"},(N=>this.cursorUp(N))),this._parser.registerCsiHandler({intermediates:" ",final:"A"},(N=>this.scrollRight(N))),this._parser.registerCsiHandler({final:"B"},(N=>this.cursorDown(N))),this._parser.registerCsiHandler({final:"C"},(N=>this.cursorForward(N))),this._parser.registerCsiHandler({final:"D"},(N=>this.cursorBackward(N))),this._parser.registerCsiHandler({final:"E"},(N=>this.cursorNextLine(N))),this._parser.registerCsiHandler({final:"F"},(N=>this.cursorPrecedingLine(N))),this._parser.registerCsiHandler({final:"G"},(N=>this.cursorCharAbsolute(N))),this._parser.registerCsiHandler({final:"H"},(N=>this.cursorPosition(N))),this._parser.registerCsiHandler({final:"I"},(N=>this.cursorForwardTab(N))),this._parser.registerCsiHandler({final:"J"},(N=>this.eraseInDisplay(N,!1))),this._parser.registerCsiHandler({prefix:"?",final:"J"},(N=>this.eraseInDisplay(N,!0))),this._parser.registerCsiHandler({final:"K"},(N=>this.eraseInLine(N,!1))),this._parser.registerCsiHandler({prefix:"?",final:"K"},(N=>this.eraseInLine(N,!0))),this._parser.registerCsiHandler({final:"L"},(N=>this.insertLines(N))),this._parser.registerCsiHandler({final:"M"},(N=>this.deleteLines(N))),this._parser.registerCsiHandler({final:"P"},(N=>this.deleteChars(N))),this._parser.registerCsiHandler({final:"S"},(N=>this.scrollUp(N))),this._parser.registerCsiHandler({final:"T"},(N=>this.scrollDown(N))),this._parser.registerCsiHandler({final:"X"},(N=>this.eraseChars(N))),this._parser.registerCsiHandler({final:"Z"},(N=>this.cursorBackwardTab(N))),this._parser.registerCsiHandler({final:"`"},(N=>this.charPosAbsolute(N))),this._parser.registerCsiHandler({final:"a"},(N=>this.hPositionRelative(N))),this._parser.registerCsiHandler({final:"b"},(N=>this.repeatPrecedingCharacter(N))),this._parser.registerCsiHandler({final:"c"},(N=>this.sendDeviceAttributesPrimary(N))),this._parser.registerCsiHandler({prefix:">",final:"c"},(N=>this.sendDeviceAttributesSecondary(N))),this._parser.registerCsiHandler({final:"d"},(N=>this.linePosAbsolute(N))),this._parser.registerCsiHandler({final:"e"},(N=>this.vPositionRelative(N))),this._parser.registerCsiHandler({final:"f"},(N=>this.hVPosition(N))),this._parser.registerCsiHandler({final:"g"},(N=>this.tabClear(N))),this._parser.registerCsiHandler({final:"h"},(N=>this.setMode(N))),this._parser.registerCsiHandler({prefix:"?",final:"h"},(N=>this.setModePrivate(N))),this._parser.registerCsiHandler({final:"l"},(N=>this.resetMode(N))),this._parser.registerCsiHandler({prefix:"?",final:"l"},(N=>this.resetModePrivate(N))),this._parser.registerCsiHandler({final:"m"},(N=>this.charAttributes(N))),this._parser.registerCsiHandler({final:"n"},(N=>this.deviceStatus(N))),this._parser.registerCsiHandler({prefix:"?",final:"n"},(N=>this.deviceStatusPrivate(N))),this._parser.registerCsiHandler({intermediates:"!",final:"p"},(N=>this.softReset(N))),this._parser.registerCsiHandler({intermediates:" ",final:"q"},(N=>this.setCursorStyle(N))),this._parser.registerCsiHandler({final:"r"},(N=>this.setScrollRegion(N))),this._parser.registerCsiHandler({final:"s"},(N=>this.saveCursor(N))),this._parser.registerCsiHandler({final:"t"},(N=>this.windowOptions(N))),this._parser.registerCsiHandler({final:"u"},(N=>this.restoreCursor(N))),this._parser.registerCsiHandler({intermediates:"'",final:"}"},(N=>this.insertColumns(N))),this._parser.registerCsiHandler({intermediates:"'",final:"~"},(N=>this.deleteColumns(N))),this._parser.registerCsiHandler({intermediates:'"',final:"q"},(N=>this.selectProtected(N))),this._parser.registerCsiHandler({intermediates:"$",final:"p"},(N=>this.requestMode(N,!0))),this._parser.registerCsiHandler({prefix:"?",intermediates:"$",final:"p"},(N=>this.requestMode(N,!1))),this._parser.setExecuteHandler(h.C0.BEL,(()=>this.bell())),this._parser.setExecuteHandler(h.C0.LF,(()=>this.lineFeed())),this._parser.setExecuteHandler(h.C0.VT,(()=>this.lineFeed())),this._parser.setExecuteHandler(h.C0.FF,(()=>this.lineFeed())),this._parser.setExecuteHandler(h.C0.CR,(()=>this.carriageReturn())),this._parser.setExecuteHandler(h.C0.BS,(()=>this.backspace())),this._parser.setExecuteHandler(h.C0.HT,(()=>this.tab())),this._parser.setExecuteHandler(h.C0.SO,(()=>this.shiftOut())),this._parser.setExecuteHandler(h.C0.SI,(()=>this.shiftIn())),this._parser.setExecuteHandler(h.C1.IND,(()=>this.index())),this._parser.setExecuteHandler(h.C1.NEL,(()=>this.nextLine())),this._parser.setExecuteHandler(h.C1.HTS,(()=>this.tabSet())),this._parser.registerOscHandler(0,new S.OscHandler((N=>(this.setTitle(N),this.setIconName(N),!0)))),this._parser.registerOscHandler(1,new S.OscHandler((N=>this.setIconName(N)))),this._parser.registerOscHandler(2,new S.OscHandler((N=>this.setTitle(N)))),this._parser.registerOscHandler(4,new S.OscHandler((N=>this.setOrReportIndexedColor(N)))),this._parser.registerOscHandler(8,new S.OscHandler((N=>this.setHyperlink(N)))),this._parser.registerOscHandler(10,new S.OscHandler((N=>this.setOrReportFgColor(N)))),this._parser.registerOscHandler(11,new S.OscHandler((N=>this.setOrReportBgColor(N)))),this._parser.registerOscHandler(12,new S.OscHandler((N=>this.setOrReportCursorColor(N)))),this._parser.registerOscHandler(104,new S.OscHandler((N=>this.restoreIndexedColor(N)))),this._parser.registerOscHandler(110,new S.OscHandler((N=>this.restoreFgColor(N)))),this._parser.registerOscHandler(111,new S.OscHandler((N=>this.restoreBgColor(N)))),this._parser.registerOscHandler(112,new S.OscHandler((N=>this.restoreCursorColor(N)))),this._parser.registerEscHandler({final:"7"},(()=>this.saveCursor())),this._parser.registerEscHandler({final:"8"},(()=>this.restoreCursor())),this._parser.registerEscHandler({final:"D"},(()=>this.index())),this._parser.registerEscHandler({final:"E"},(()=>this.nextLine())),this._parser.registerEscHandler({final:"H"},(()=>this.tabSet())),this._parser.registerEscHandler({final:"M"},(()=>this.reverseIndex())),this._parser.registerEscHandler({final:"="},(()=>this.keypadApplicationMode())),this._parser.registerEscHandler({final:">"},(()=>this.keypadNumericMode())),this._parser.registerEscHandler({final:"c"},(()=>this.fullReset())),this._parser.registerEscHandler({final:"n"},(()=>this.setgLevel(2))),this._parser.registerEscHandler({final:"o"},(()=>this.setgLevel(3))),this._parser.registerEscHandler({final:"|"},(()=>this.setgLevel(3))),this._parser.registerEscHandler({final:"}"},(()=>this.setgLevel(2))),this._parser.registerEscHandler({final:"~"},(()=>this.setgLevel(1))),this._parser.registerEscHandler({intermediates:"%",final:"@"},(()=>this.selectDefaultCharset())),this._parser.registerEscHandler({intermediates:"%",final:"G"},(()=>this.selectDefaultCharset()));for(const N in v.CHARSETS)this._parser.registerEscHandler({intermediates:"(",final:N},(()=>this.selectCharset("("+N))),this._parser.registerEscHandler({intermediates:")",final:N},(()=>this.selectCharset(")"+N))),this._parser.registerEscHandler({intermediates:"*",final:N},(()=>this.selectCharset("*"+N))),this._parser.registerEscHandler({intermediates:"+",final:N},(()=>this.selectCharset("+"+N))),this._parser.registerEscHandler({intermediates:"-",final:N},(()=>this.selectCharset("-"+N))),this._parser.registerEscHandler({intermediates:".",final:N},(()=>this.selectCharset("."+N))),this._parser.registerEscHandler({intermediates:"/",final:N},(()=>this.selectCharset("/"+N)));this._parser.registerEscHandler({intermediates:"#",final:"8"},(()=>this.screenAlignmentPattern())),this._parser.setErrorHandler((N=>(this._logService.error("Parsing error: ",N),N))),this._parser.registerDcsHandler({intermediates:"$",final:"q"},new y.DcsHandler(((N,oe)=>this.requestStatusString(N,oe))))}_preserveStack(T,O,F,Z){this._parseStack.paused=!0,this._parseStack.cursorStartX=T,this._parseStack.cursorStartY=O,this._parseStack.decodedLength=F,this._parseStack.position=Z}_logSlowResolvingAsync(T){this._logService.logLevel<=j.LogLevelEnum.WARN&&Promise.race([T,new Promise(((O,F)=>setTimeout((()=>F("#SLOW_TIMEOUT")),5e3)))]).catch((O=>{if(O!=="#SLOW_TIMEOUT")throw O;console.warn("async parser handler taking longer than 5000 ms")}))}_getCurrentLinkId(){return this._curAttrData.extended.urlId}parse(T,O){let F,Z=this._activeBuffer.x,ae=this._activeBuffer.y,L=0;const J=this._parseStack.paused;if(J){if(F=this._parser.parse(this._parseBuffer,this._parseStack.decodedLength,O))return this._logSlowResolvingAsync(F),F;Z=this._parseStack.cursorStartX,ae=this._parseStack.cursorStartY,this._parseStack.paused=!1,T.length>W&&(L=this._parseStack.position+W)}if(this._logService.logLevel<=j.LogLevelEnum.DEBUG&&this._logService.debug("parsing data"+(typeof T=="string"?` "${T}"`:` "${Array.prototype.map.call(T,(N=>String.fromCharCode(N))).join("")}"`),typeof T=="string"?T.split("").map((N=>N.charCodeAt(0))):T),this._parseBuffer.length<T.length&&this._parseBuffer.length<W&&(this._parseBuffer=new Uint32Array(Math.min(T.length,W))),J||this._dirtyRowTracker.clearRange(),T.length>W)for(let N=L;N<T.length;N+=W){const oe=N+W<T.length?N+W:T.length,X=typeof T=="string"?this._stringDecoder.decode(T.substring(N,oe),this._parseBuffer):this._utf8Decoder.decode(T.subarray(N,oe),this._parseBuffer);if(F=this._parser.parse(this._parseBuffer,X))return this._preserveStack(Z,ae,X,N),this._logSlowResolvingAsync(F),F}else if(!J){const N=typeof T=="string"?this._stringDecoder.decode(T,this._parseBuffer):this._utf8Decoder.decode(T,this._parseBuffer);if(F=this._parser.parse(this._parseBuffer,N))return this._preserveStack(Z,ae,N,0),this._logSlowResolvingAsync(F),F}this._activeBuffer.x===Z&&this._activeBuffer.y===ae||this._onCursorMove.fire();const K=this._dirtyRowTracker.end+(this._bufferService.buffer.ybase-this._bufferService.buffer.ydisp),U=this._dirtyRowTracker.start+(this._bufferService.buffer.ybase-this._bufferService.buffer.ydisp);U<this._bufferService.rows&&this._onRequestRefreshRows.fire(Math.min(U,this._bufferService.rows-1),Math.min(K,this._bufferService.rows-1))}print(T,O,F){let Z,ae;const L=this._charsetService.charset,J=this._optionsService.rawOptions.screenReaderMode,K=this._bufferService.cols,U=this._coreService.decPrivateModes.wraparound,N=this._coreService.modes.insertMode,oe=this._curAttrData;let X=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);this._dirtyRowTracker.markDirty(this._activeBuffer.y),this._activeBuffer.x&&F-O>0&&X.getWidth(this._activeBuffer.x-1)===2&&X.setCellFromCodepoint(this._activeBuffer.x-1,0,1,oe);let ie=this._parser.precedingJoinState;for(let ce=O;ce<F;++ce){if(Z=T[ce],Z<127&&L){const xe=L[String.fromCharCode(Z)];xe&&(Z=xe.charCodeAt(0))}const P=this._unicodeService.charProperties(Z,ie);ae=E.UnicodeService.extractWidth(P);const fe=E.UnicodeService.extractShouldJoin(P),ue=fe?E.UnicodeService.extractWidth(ie):0;if(ie=P,J&&this._onA11yChar.fire((0,b.stringFromCodePoint)(Z)),this._getCurrentLinkId()&&this._oscLinkService.addLineToLink(this._getCurrentLinkId(),this._activeBuffer.ybase+this._activeBuffer.y),this._activeBuffer.x+ae-ue>K){if(U){const xe=X;let _e=this._activeBuffer.x-ue;for(this._activeBuffer.x=ue,this._activeBuffer.y++,this._activeBuffer.y===this._activeBuffer.scrollBottom+1?(this._activeBuffer.y--,this._bufferService.scroll(this._eraseAttrData(),!0)):(this._activeBuffer.y>=this._bufferService.rows&&(this._activeBuffer.y=this._bufferService.rows-1),this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y).isWrapped=!0),X=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y),ue>0&&X instanceof l.BufferLine&&X.copyCellsFrom(xe,_e,0,ue,!1);_e<K;)xe.setCellFromCodepoint(_e++,0,1,oe)}else if(this._activeBuffer.x=K-1,ae===2)continue}if(fe&&this._activeBuffer.x){const xe=X.getWidth(this._activeBuffer.x-1)?1:2;X.addCodepointToCell(this._activeBuffer.x-xe,Z,ae);for(let _e=ae-ue;--_e>=0;)X.setCellFromCodepoint(this._activeBuffer.x++,0,0,oe)}else if(N&&(X.insertCells(this._activeBuffer.x,ae-ue,this._activeBuffer.getNullCell(oe)),X.getWidth(K-1)===2&&X.setCellFromCodepoint(K-1,o.NULL_CELL_CODE,o.NULL_CELL_WIDTH,oe)),X.setCellFromCodepoint(this._activeBuffer.x++,Z,ae,oe),ae>0)for(;--ae;)X.setCellFromCodepoint(this._activeBuffer.x++,0,0,oe)}this._parser.precedingJoinState=ie,this._activeBuffer.x<K&&F-O>0&&X.getWidth(this._activeBuffer.x)===0&&!X.hasContent(this._activeBuffer.x)&&X.setCellFromCodepoint(this._activeBuffer.x,0,1,oe),this._dirtyRowTracker.markDirty(this._activeBuffer.y)}registerCsiHandler(T,O){return T.final!=="t"||T.prefix||T.intermediates?this._parser.registerCsiHandler(T,O):this._parser.registerCsiHandler(T,(F=>!G(F.params[0],this._optionsService.rawOptions.windowOptions)||O(F)))}registerDcsHandler(T,O){return this._parser.registerDcsHandler(T,new y.DcsHandler(O))}registerEscHandler(T,O){return this._parser.registerEscHandler(T,O)}registerOscHandler(T,O){return this._parser.registerOscHandler(T,new S.OscHandler(O))}bell(){return this._onRequestBell.fire(),!0}lineFeed(){return this._dirtyRowTracker.markDirty(this._activeBuffer.y),this._optionsService.rawOptions.convertEol&&(this._activeBuffer.x=0),this._activeBuffer.y++,this._activeBuffer.y===this._activeBuffer.scrollBottom+1?(this._activeBuffer.y--,this._bufferService.scroll(this._eraseAttrData())):this._activeBuffer.y>=this._bufferService.rows?this._activeBuffer.y=this._bufferService.rows-1:this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y).isWrapped=!1,this._activeBuffer.x>=this._bufferService.cols&&this._activeBuffer.x--,this._dirtyRowTracker.markDirty(this._activeBuffer.y),this._onLineFeed.fire(),!0}carriageReturn(){return this._activeBuffer.x=0,!0}backspace(){var T;if(!this._coreService.decPrivateModes.reverseWraparound)return this._restrictCursor(),this._activeBuffer.x>0&&this._activeBuffer.x--,!0;if(this._restrictCursor(this._bufferService.cols),this._activeBuffer.x>0)this._activeBuffer.x--;else if(this._activeBuffer.x===0&&this._activeBuffer.y>this._activeBuffer.scrollTop&&this._activeBuffer.y<=this._activeBuffer.scrollBottom&&((T=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y))!=null&&T.isWrapped)){this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y).isWrapped=!1,this._activeBuffer.y--,this._activeBuffer.x=this._bufferService.cols-1;const O=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);O.hasWidth(this._activeBuffer.x)&&!O.hasContent(this._activeBuffer.x)&&this._activeBuffer.x--}return this._restrictCursor(),!0}tab(){if(this._activeBuffer.x>=this._bufferService.cols)return!0;const T=this._activeBuffer.x;return this._activeBuffer.x=this._activeBuffer.nextStop(),this._optionsService.rawOptions.screenReaderMode&&this._onA11yTab.fire(this._activeBuffer.x-T),!0}shiftOut(){return this._charsetService.setgLevel(1),!0}shiftIn(){return this._charsetService.setgLevel(0),!0}_restrictCursor(T=this._bufferService.cols-1){this._activeBuffer.x=Math.min(T,Math.max(0,this._activeBuffer.x)),this._activeBuffer.y=this._coreService.decPrivateModes.origin?Math.min(this._activeBuffer.scrollBottom,Math.max(this._activeBuffer.scrollTop,this._activeBuffer.y)):Math.min(this._bufferService.rows-1,Math.max(0,this._activeBuffer.y)),this._dirtyRowTracker.markDirty(this._activeBuffer.y)}_setCursor(T,O){this._dirtyRowTracker.markDirty(this._activeBuffer.y),this._coreService.decPrivateModes.origin?(this._activeBuffer.x=T,this._activeBuffer.y=this._activeBuffer.scrollTop+O):(this._activeBuffer.x=T,this._activeBuffer.y=O),this._restrictCursor(),this._dirtyRowTracker.markDirty(this._activeBuffer.y)}_moveCursor(T,O){this._restrictCursor(),this._setCursor(this._activeBuffer.x+T,this._activeBuffer.y+O)}cursorUp(T){const O=this._activeBuffer.y-this._activeBuffer.scrollTop;return O>=0?this._moveCursor(0,-Math.min(O,T.params[0]||1)):this._moveCursor(0,-(T.params[0]||1)),!0}cursorDown(T){const O=this._activeBuffer.scrollBottom-this._activeBuffer.y;return O>=0?this._moveCursor(0,Math.min(O,T.params[0]||1)):this._moveCursor(0,T.params[0]||1),!0}cursorForward(T){return this._moveCursor(T.params[0]||1,0),!0}cursorBackward(T){return this._moveCursor(-(T.params[0]||1),0),!0}cursorNextLine(T){return this.cursorDown(T),this._activeBuffer.x=0,!0}cursorPrecedingLine(T){return this.cursorUp(T),this._activeBuffer.x=0,!0}cursorCharAbsolute(T){return this._setCursor((T.params[0]||1)-1,this._activeBuffer.y),!0}cursorPosition(T){return this._setCursor(T.length>=2?(T.params[1]||1)-1:0,(T.params[0]||1)-1),!0}charPosAbsolute(T){return this._setCursor((T.params[0]||1)-1,this._activeBuffer.y),!0}hPositionRelative(T){return this._moveCursor(T.params[0]||1,0),!0}linePosAbsolute(T){return this._setCursor(this._activeBuffer.x,(T.params[0]||1)-1),!0}vPositionRelative(T){return this._moveCursor(0,T.params[0]||1),!0}hVPosition(T){return this.cursorPosition(T),!0}tabClear(T){const O=T.params[0];return O===0?delete this._activeBuffer.tabs[this._activeBuffer.x]:O===3&&(this._activeBuffer.tabs={}),!0}cursorForwardTab(T){if(this._activeBuffer.x>=this._bufferService.cols)return!0;let O=T.params[0]||1;for(;O--;)this._activeBuffer.x=this._activeBuffer.nextStop();return!0}cursorBackwardTab(T){if(this._activeBuffer.x>=this._bufferService.cols)return!0;let O=T.params[0]||1;for(;O--;)this._activeBuffer.x=this._activeBuffer.prevStop();return!0}selectProtected(T){const O=T.params[0];return O===1&&(this._curAttrData.bg|=536870912),O!==2&&O!==0||(this._curAttrData.bg&=-536870913),!0}_eraseInBufferLine(T,O,F,Z=!1,ae=!1){const L=this._activeBuffer.lines.get(this._activeBuffer.ybase+T);L.replaceCells(O,F,this._activeBuffer.getNullCell(this._eraseAttrData()),ae),Z&&(L.isWrapped=!1)}_resetBufferLine(T,O=!1){const F=this._activeBuffer.lines.get(this._activeBuffer.ybase+T);F&&(F.fill(this._activeBuffer.getNullCell(this._eraseAttrData()),O),this._bufferService.buffer.clearMarkers(this._activeBuffer.ybase+T),F.isWrapped=!1)}eraseInDisplay(T,O=!1){let F;switch(this._restrictCursor(this._bufferService.cols),T.params[0]){case 0:for(F=this._activeBuffer.y,this._dirtyRowTracker.markDirty(F),this._eraseInBufferLine(F++,this._activeBuffer.x,this._bufferService.cols,this._activeBuffer.x===0,O);F<this._bufferService.rows;F++)this._resetBufferLine(F,O);this._dirtyRowTracker.markDirty(F);break;case 1:for(F=this._activeBuffer.y,this._dirtyRowTracker.markDirty(F),this._eraseInBufferLine(F,0,this._activeBuffer.x+1,!0,O),this._activeBuffer.x+1>=this._bufferService.cols&&(this._activeBuffer.lines.get(F+1).isWrapped=!1);F--;)this._resetBufferLine(F,O);this._dirtyRowTracker.markDirty(0);break;case 2:for(F=this._bufferService.rows,this._dirtyRowTracker.markDirty(F-1);F--;)this._resetBufferLine(F,O);this._dirtyRowTracker.markDirty(0);break;case 3:const Z=this._activeBuffer.lines.length-this._bufferService.rows;Z>0&&(this._activeBuffer.lines.trimStart(Z),this._activeBuffer.ybase=Math.max(this._activeBuffer.ybase-Z,0),this._activeBuffer.ydisp=Math.max(this._activeBuffer.ydisp-Z,0),this._onScroll.fire(0))}return!0}eraseInLine(T,O=!1){switch(this._restrictCursor(this._bufferService.cols),T.params[0]){case 0:this._eraseInBufferLine(this._activeBuffer.y,this._activeBuffer.x,this._bufferService.cols,this._activeBuffer.x===0,O);break;case 1:this._eraseInBufferLine(this._activeBuffer.y,0,this._activeBuffer.x+1,!1,O);break;case 2:this._eraseInBufferLine(this._activeBuffer.y,0,this._bufferService.cols,!0,O)}return this._dirtyRowTracker.markDirty(this._activeBuffer.y),!0}insertLines(T){this._restrictCursor();let O=T.params[0]||1;if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const F=this._activeBuffer.ybase+this._activeBuffer.y,Z=this._bufferService.rows-1-this._activeBuffer.scrollBottom,ae=this._bufferService.rows-1+this._activeBuffer.ybase-Z+1;for(;O--;)this._activeBuffer.lines.splice(ae-1,1),this._activeBuffer.lines.splice(F,0,this._activeBuffer.getBlankLine(this._eraseAttrData()));return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y,this._activeBuffer.scrollBottom),this._activeBuffer.x=0,!0}deleteLines(T){this._restrictCursor();let O=T.params[0]||1;if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const F=this._activeBuffer.ybase+this._activeBuffer.y;let Z;for(Z=this._bufferService.rows-1-this._activeBuffer.scrollBottom,Z=this._bufferService.rows-1+this._activeBuffer.ybase-Z;O--;)this._activeBuffer.lines.splice(F,1),this._activeBuffer.lines.splice(Z,0,this._activeBuffer.getBlankLine(this._eraseAttrData()));return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y,this._activeBuffer.scrollBottom),this._activeBuffer.x=0,!0}insertChars(T){this._restrictCursor();const O=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);return O&&(O.insertCells(this._activeBuffer.x,T.params[0]||1,this._activeBuffer.getNullCell(this._eraseAttrData())),this._dirtyRowTracker.markDirty(this._activeBuffer.y)),!0}deleteChars(T){this._restrictCursor();const O=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);return O&&(O.deleteCells(this._activeBuffer.x,T.params[0]||1,this._activeBuffer.getNullCell(this._eraseAttrData())),this._dirtyRowTracker.markDirty(this._activeBuffer.y)),!0}scrollUp(T){let O=T.params[0]||1;for(;O--;)this._activeBuffer.lines.splice(this._activeBuffer.ybase+this._activeBuffer.scrollTop,1),this._activeBuffer.lines.splice(this._activeBuffer.ybase+this._activeBuffer.scrollBottom,0,this._activeBuffer.getBlankLine(this._eraseAttrData()));return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}scrollDown(T){let O=T.params[0]||1;for(;O--;)this._activeBuffer.lines.splice(this._activeBuffer.ybase+this._activeBuffer.scrollBottom,1),this._activeBuffer.lines.splice(this._activeBuffer.ybase+this._activeBuffer.scrollTop,0,this._activeBuffer.getBlankLine(l.DEFAULT_ATTR_DATA));return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}scrollLeft(T){if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const O=T.params[0]||1;for(let F=this._activeBuffer.scrollTop;F<=this._activeBuffer.scrollBottom;++F){const Z=this._activeBuffer.lines.get(this._activeBuffer.ybase+F);Z.deleteCells(0,O,this._activeBuffer.getNullCell(this._eraseAttrData())),Z.isWrapped=!1}return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}scrollRight(T){if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const O=T.params[0]||1;for(let F=this._activeBuffer.scrollTop;F<=this._activeBuffer.scrollBottom;++F){const Z=this._activeBuffer.lines.get(this._activeBuffer.ybase+F);Z.insertCells(0,O,this._activeBuffer.getNullCell(this._eraseAttrData())),Z.isWrapped=!1}return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}insertColumns(T){if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const O=T.params[0]||1;for(let F=this._activeBuffer.scrollTop;F<=this._activeBuffer.scrollBottom;++F){const Z=this._activeBuffer.lines.get(this._activeBuffer.ybase+F);Z.insertCells(this._activeBuffer.x,O,this._activeBuffer.getNullCell(this._eraseAttrData())),Z.isWrapped=!1}return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}deleteColumns(T){if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const O=T.params[0]||1;for(let F=this._activeBuffer.scrollTop;F<=this._activeBuffer.scrollBottom;++F){const Z=this._activeBuffer.lines.get(this._activeBuffer.ybase+F);Z.deleteCells(this._activeBuffer.x,O,this._activeBuffer.getNullCell(this._eraseAttrData())),Z.isWrapped=!1}return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}eraseChars(T){this._restrictCursor();const O=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);return O&&(O.replaceCells(this._activeBuffer.x,this._activeBuffer.x+(T.params[0]||1),this._activeBuffer.getNullCell(this._eraseAttrData())),this._dirtyRowTracker.markDirty(this._activeBuffer.y)),!0}repeatPrecedingCharacter(T){const O=this._parser.precedingJoinState;if(!O)return!0;const F=T.params[0]||1,Z=E.UnicodeService.extractWidth(O),ae=this._activeBuffer.x-Z,L=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y).getString(ae),J=new Uint32Array(L.length*F);let K=0;for(let N=0;N<L.length;){const oe=L.codePointAt(N)||0;J[K++]=oe,N+=oe>65535?2:1}let U=K;for(let N=1;N<F;++N)J.copyWithin(U,0,K),U+=K;return this.print(J,0,U),!0}sendDeviceAttributesPrimary(T){return T.params[0]>0||(this._is("xterm")||this._is("rxvt-unicode")||this._is("screen")?this._coreService.triggerDataEvent(h.C0.ESC+"[?1;2c"):this._is("linux")&&this._coreService.triggerDataEvent(h.C0.ESC+"[?6c")),!0}sendDeviceAttributesSecondary(T){return T.params[0]>0||(this._is("xterm")?this._coreService.triggerDataEvent(h.C0.ESC+"[>0;276;0c"):this._is("rxvt-unicode")?this._coreService.triggerDataEvent(h.C0.ESC+"[>85;95;0c"):this._is("linux")?this._coreService.triggerDataEvent(T.params[0]+"c"):this._is("screen")&&this._coreService.triggerDataEvent(h.C0.ESC+"[>83;40003;0c")),!0}_is(T){return(this._optionsService.rawOptions.termName+"").indexOf(T)===0}setMode(T){for(let O=0;O<T.length;O++)switch(T.params[O]){case 4:this._coreService.modes.insertMode=!0;break;case 20:this._optionsService.options.convertEol=!0}return!0}setModePrivate(T){for(let O=0;O<T.length;O++)switch(T.params[O]){case 1:this._coreService.decPrivateModes.applicationCursorKeys=!0;break;case 2:this._charsetService.setgCharset(0,v.DEFAULT_CHARSET),this._charsetService.setgCharset(1,v.DEFAULT_CHARSET),this._charsetService.setgCharset(2,v.DEFAULT_CHARSET),this._charsetService.setgCharset(3,v.DEFAULT_CHARSET);break;case 3:this._optionsService.rawOptions.windowOptions.setWinLines&&(this._bufferService.resize(132,this._bufferService.rows),this._onRequestReset.fire());break;case 6:this._coreService.decPrivateModes.origin=!0,this._setCursor(0,0);break;case 7:this._coreService.decPrivateModes.wraparound=!0;break;case 12:this._optionsService.options.cursorBlink=!0;break;case 45:this._coreService.decPrivateModes.reverseWraparound=!0;break;case 66:this._logService.debug("Serial port requested application keypad."),this._coreService.decPrivateModes.applicationKeypad=!0,this._onRequestSyncScrollBar.fire();break;case 9:this._coreMouseService.activeProtocol="X10";break;case 1e3:this._coreMouseService.activeProtocol="VT200";break;case 1002:this._coreMouseService.activeProtocol="DRAG";break;case 1003:this._coreMouseService.activeProtocol="ANY";break;case 1004:this._coreService.decPrivateModes.sendFocus=!0,this._onRequestSendFocus.fire();break;case 1005:this._logService.debug("DECSET 1005 not supported (see #2507)");break;case 1006:this._coreMouseService.activeEncoding="SGR";break;case 1015:this._logService.debug("DECSET 1015 not supported (see #2507)");break;case 1016:this._coreMouseService.activeEncoding="SGR_PIXELS";break;case 25:this._coreService.isCursorHidden=!1;break;case 1048:this.saveCursor();break;case 1049:this.saveCursor();case 47:case 1047:this._bufferService.buffers.activateAltBuffer(this._eraseAttrData()),this._coreService.isCursorInitialized=!0,this._onRequestRefreshRows.fire(0,this._bufferService.rows-1),this._onRequestSyncScrollBar.fire();break;case 2004:this._coreService.decPrivateModes.bracketedPasteMode=!0}return!0}resetMode(T){for(let O=0;O<T.length;O++)switch(T.params[O]){case 4:this._coreService.modes.insertMode=!1;break;case 20:this._optionsService.options.convertEol=!1}return!0}resetModePrivate(T){for(let O=0;O<T.length;O++)switch(T.params[O]){case 1:this._coreService.decPrivateModes.applicationCursorKeys=!1;break;case 3:this._optionsService.rawOptions.windowOptions.setWinLines&&(this._bufferService.resize(80,this._bufferService.rows),this._onRequestReset.fire());break;case 6:this._coreService.decPrivateModes.origin=!1,this._setCursor(0,0);break;case 7:this._coreService.decPrivateModes.wraparound=!1;break;case 12:this._optionsService.options.cursorBlink=!1;break;case 45:this._coreService.decPrivateModes.reverseWraparound=!1;break;case 66:this._logService.debug("Switching back to normal keypad."),this._coreService.decPrivateModes.applicationKeypad=!1,this._onRequestSyncScrollBar.fire();break;case 9:case 1e3:case 1002:case 1003:this._coreMouseService.activeProtocol="NONE";break;case 1004:this._coreService.decPrivateModes.sendFocus=!1;break;case 1005:this._logService.debug("DECRST 1005 not supported (see #2507)");break;case 1006:case 1016:this._coreMouseService.activeEncoding="DEFAULT";break;case 1015:this._logService.debug("DECRST 1015 not supported (see #2507)");break;case 25:this._coreService.isCursorHidden=!0;break;case 1048:this.restoreCursor();break;case 1049:case 47:case 1047:this._bufferService.buffers.activateNormalBuffer(),T.params[O]===1049&&this.restoreCursor(),this._coreService.isCursorInitialized=!0,this._onRequestRefreshRows.fire(0,this._bufferService.rows-1),this._onRequestSyncScrollBar.fire();break;case 2004:this._coreService.decPrivateModes.bracketedPasteMode=!1}return!0}requestMode(T,O){const F=this._coreService.decPrivateModes,{activeProtocol:Z,activeEncoding:ae}=this._coreMouseService,L=this._coreService,{buffers:J,cols:K}=this._bufferService,{active:U,alt:N}=J,oe=this._optionsService.rawOptions,X=fe=>fe?1:2,ie=T.params[0];return ce=ie,P=O?ie===2?4:ie===4?X(L.modes.insertMode):ie===12?3:ie===20?X(oe.convertEol):0:ie===1?X(F.applicationCursorKeys):ie===3?oe.windowOptions.setWinLines?K===80?2:K===132?1:0:0:ie===6?X(F.origin):ie===7?X(F.wraparound):ie===8?3:ie===9?X(Z==="X10"):ie===12?X(oe.cursorBlink):ie===25?X(!L.isCursorHidden):ie===45?X(F.reverseWraparound):ie===66?X(F.applicationKeypad):ie===67?4:ie===1e3?X(Z==="VT200"):ie===1002?X(Z==="DRAG"):ie===1003?X(Z==="ANY"):ie===1004?X(F.sendFocus):ie===1005?4:ie===1006?X(ae==="SGR"):ie===1015?4:ie===1016?X(ae==="SGR_PIXELS"):ie===1048?1:ie===47||ie===1047||ie===1049?X(U===N):ie===2004?X(F.bracketedPasteMode):0,L.triggerDataEvent(`${h.C0.ESC}[${O?"":"?"}${ce};${P}$y`),!0;var ce,P}_updateAttrColor(T,O,F,Z,ae){return O===2?(T|=50331648,T&=-16777216,T|=g.AttributeData.fromColorRGB([F,Z,ae])):O===5&&(T&=-50331904,T|=33554432|255&F),T}_extractColor(T,O,F){const Z=[0,0,-1,0,0,0];let ae=0,L=0;do{if(Z[L+ae]=T.params[O+L],T.hasSubParams(O+L)){const J=T.getSubParams(O+L);let K=0;do Z[1]===5&&(ae=1),Z[L+K+1+ae]=J[K];while(++K<J.length&&K+L+1+ae<Z.length);break}if(Z[1]===5&&L+ae>=2||Z[1]===2&&L+ae>=5)break;Z[1]&&(ae=1)}while(++L+O<T.length&&L+ae<Z.length);for(let J=2;J<Z.length;++J)Z[J]===-1&&(Z[J]=0);switch(Z[0]){case 38:F.fg=this._updateAttrColor(F.fg,Z[1],Z[3],Z[4],Z[5]);break;case 48:F.bg=this._updateAttrColor(F.bg,Z[1],Z[3],Z[4],Z[5]);break;case 58:F.extended=F.extended.clone(),F.extended.underlineColor=this._updateAttrColor(F.extended.underlineColor,Z[1],Z[3],Z[4],Z[5])}return L}_processUnderline(T,O){O.extended=O.extended.clone(),(!~T||T>5)&&(T=1),O.extended.underlineStyle=T,O.fg|=268435456,T===0&&(O.fg&=-268435457),O.updateExtended()}_processSGR0(T){T.fg=l.DEFAULT_ATTR_DATA.fg,T.bg=l.DEFAULT_ATTR_DATA.bg,T.extended=T.extended.clone(),T.extended.underlineStyle=0,T.extended.underlineColor&=-67108864,T.updateExtended()}charAttributes(T){if(T.length===1&&T.params[0]===0)return this._processSGR0(this._curAttrData),!0;const O=T.length;let F;const Z=this._curAttrData;for(let ae=0;ae<O;ae++)F=T.params[ae],F>=30&&F<=37?(Z.fg&=-50331904,Z.fg|=16777216|F-30):F>=40&&F<=47?(Z.bg&=-50331904,Z.bg|=16777216|F-40):F>=90&&F<=97?(Z.fg&=-50331904,Z.fg|=16777224|F-90):F>=100&&F<=107?(Z.bg&=-50331904,Z.bg|=16777224|F-100):F===0?this._processSGR0(Z):F===1?Z.fg|=134217728:F===3?Z.bg|=67108864:F===4?(Z.fg|=268435456,this._processUnderline(T.hasSubParams(ae)?T.getSubParams(ae)[0]:1,Z)):F===5?Z.fg|=536870912:F===7?Z.fg|=67108864:F===8?Z.fg|=1073741824:F===9?Z.fg|=2147483648:F===2?Z.bg|=134217728:F===21?this._processUnderline(2,Z):F===22?(Z.fg&=-134217729,Z.bg&=-134217729):F===23?Z.bg&=-67108865:F===24?(Z.fg&=-268435457,this._processUnderline(0,Z)):F===25?Z.fg&=-536870913:F===27?Z.fg&=-67108865:F===28?Z.fg&=-1073741825:F===29?Z.fg&=2147483647:F===39?(Z.fg&=-67108864,Z.fg|=16777215&l.DEFAULT_ATTR_DATA.fg):F===49?(Z.bg&=-67108864,Z.bg|=16777215&l.DEFAULT_ATTR_DATA.bg):F===38||F===48||F===58?ae+=this._extractColor(T,ae,Z):F===53?Z.bg|=1073741824:F===55?Z.bg&=-1073741825:F===59?(Z.extended=Z.extended.clone(),Z.extended.underlineColor=-1,Z.updateExtended()):F===100?(Z.fg&=-67108864,Z.fg|=16777215&l.DEFAULT_ATTR_DATA.fg,Z.bg&=-67108864,Z.bg|=16777215&l.DEFAULT_ATTR_DATA.bg):this._logService.debug("Unknown SGR attribute: %d.",F);return!0}deviceStatus(T){switch(T.params[0]){case 5:this._coreService.triggerDataEvent(`${h.C0.ESC}[0n`);break;case 6:const O=this._activeBuffer.y+1,F=this._activeBuffer.x+1;this._coreService.triggerDataEvent(`${h.C0.ESC}[${O};${F}R`)}return!0}deviceStatusPrivate(T){if(T.params[0]===6){const O=this._activeBuffer.y+1,F=this._activeBuffer.x+1;this._coreService.triggerDataEvent(`${h.C0.ESC}[?${O};${F}R`)}return!0}softReset(T){return this._coreService.isCursorHidden=!1,this._onRequestSyncScrollBar.fire(),this._activeBuffer.scrollTop=0,this._activeBuffer.scrollBottom=this._bufferService.rows-1,this._curAttrData=l.DEFAULT_ATTR_DATA.clone(),this._coreService.reset(),this._charsetService.reset(),this._activeBuffer.savedX=0,this._activeBuffer.savedY=this._activeBuffer.ybase,this._activeBuffer.savedCurAttrData.fg=this._curAttrData.fg,this._activeBuffer.savedCurAttrData.bg=this._curAttrData.bg,this._activeBuffer.savedCharset=this._charsetService.charset,this._coreService.decPrivateModes.origin=!1,!0}setCursorStyle(T){const O=T.params[0]||1;switch(O){case 1:case 2:this._optionsService.options.cursorStyle="block";break;case 3:case 4:this._optionsService.options.cursorStyle="underline";break;case 5:case 6:this._optionsService.options.cursorStyle="bar"}const F=O%2==1;return this._optionsService.options.cursorBlink=F,!0}setScrollRegion(T){const O=T.params[0]||1;let F;return(T.length<2||(F=T.params[1])>this._bufferService.rows||F===0)&&(F=this._bufferService.rows),F>O&&(this._activeBuffer.scrollTop=O-1,this._activeBuffer.scrollBottom=F-1,this._setCursor(0,0)),!0}windowOptions(T){if(!G(T.params[0],this._optionsService.rawOptions.windowOptions))return!0;const O=T.length>1?T.params[1]:0;switch(T.params[0]){case 14:O!==2&&this._onRequestWindowsOptionsReport.fire($.GET_WIN_SIZE_PIXELS);break;case 16:this._onRequestWindowsOptionsReport.fire($.GET_CELL_SIZE_PIXELS);break;case 18:this._bufferService&&this._coreService.triggerDataEvent(`${h.C0.ESC}[8;${this._bufferService.rows};${this._bufferService.cols}t`);break;case 22:O!==0&&O!==2||(this._windowTitleStack.push(this._windowTitle),this._windowTitleStack.length>10&&this._windowTitleStack.shift()),O!==0&&O!==1||(this._iconNameStack.push(this._iconName),this._iconNameStack.length>10&&this._iconNameStack.shift());break;case 23:O!==0&&O!==2||this._windowTitleStack.length&&this.setTitle(this._windowTitleStack.pop()),O!==0&&O!==1||this._iconNameStack.length&&this.setIconName(this._iconNameStack.pop())}return!0}saveCursor(T){return this._activeBuffer.savedX=this._activeBuffer.x,this._activeBuffer.savedY=this._activeBuffer.ybase+this._activeBuffer.y,this._activeBuffer.savedCurAttrData.fg=this._curAttrData.fg,this._activeBuffer.savedCurAttrData.bg=this._curAttrData.bg,this._activeBuffer.savedCharset=this._charsetService.charset,!0}restoreCursor(T){return this._activeBuffer.x=this._activeBuffer.savedX||0,this._activeBuffer.y=Math.max(this._activeBuffer.savedY-this._activeBuffer.ybase,0),this._curAttrData.fg=this._activeBuffer.savedCurAttrData.fg,this._curAttrData.bg=this._activeBuffer.savedCurAttrData.bg,this._charsetService.charset=this._savedCharset,this._activeBuffer.savedCharset&&(this._charsetService.charset=this._activeBuffer.savedCharset),this._restrictCursor(),!0}setTitle(T){return this._windowTitle=T,this._onTitleChange.fire(T),!0}setIconName(T){return this._iconName=T,!0}setOrReportIndexedColor(T){const O=[],F=T.split(";");for(;F.length>1;){const Z=F.shift(),ae=F.shift();if(/^\d+$/.exec(Z)){const L=parseInt(Z);if(re(L))if(ae==="?")O.push({type:0,index:L});else{const J=(0,M.parseColor)(ae);J&&O.push({type:1,index:L,color:J})}}}return O.length&&this._onColor.fire(O),!0}setHyperlink(T){const O=T.split(";");return!(O.length<2)&&(O[1]?this._createHyperlink(O[0],O[1]):!O[0]&&this._finishHyperlink())}_createHyperlink(T,O){this._getCurrentLinkId()&&this._finishHyperlink();const F=T.split(":");let Z;const ae=F.findIndex((L=>L.startsWith("id=")));return ae!==-1&&(Z=F[ae].slice(3)||void 0),this._curAttrData.extended=this._curAttrData.extended.clone(),this._curAttrData.extended.urlId=this._oscLinkService.registerLink({id:Z,uri:O}),this._curAttrData.updateExtended(),!0}_finishHyperlink(){return this._curAttrData.extended=this._curAttrData.extended.clone(),this._curAttrData.extended.urlId=0,this._curAttrData.updateExtended(),!0}_setOrReportSpecialColor(T,O){const F=T.split(";");for(let Z=0;Z<F.length&&!(O>=this._specialColors.length);++Z,++O)if(F[Z]==="?")this._onColor.fire([{type:0,index:this._specialColors[O]}]);else{const ae=(0,M.parseColor)(F[Z]);ae&&this._onColor.fire([{type:1,index:this._specialColors[O],color:ae}])}return!0}setOrReportFgColor(T){return this._setOrReportSpecialColor(T,0)}setOrReportBgColor(T){return this._setOrReportSpecialColor(T,1)}setOrReportCursorColor(T){return this._setOrReportSpecialColor(T,2)}restoreIndexedColor(T){if(!T)return this._onColor.fire([{type:2}]),!0;const O=[],F=T.split(";");for(let Z=0;Z<F.length;++Z)if(/^\d+$/.exec(F[Z])){const ae=parseInt(F[Z]);re(ae)&&O.push({type:2,index:ae})}return O.length&&this._onColor.fire(O),!0}restoreFgColor(T){return this._onColor.fire([{type:2,index:256}]),!0}restoreBgColor(T){return this._onColor.fire([{type:2,index:257}]),!0}restoreCursorColor(T){return this._onColor.fire([{type:2,index:258}]),!0}nextLine(){return this._activeBuffer.x=0,this.index(),!0}keypadApplicationMode(){return this._logService.debug("Serial port requested application keypad."),this._coreService.decPrivateModes.applicationKeypad=!0,this._onRequestSyncScrollBar.fire(),!0}keypadNumericMode(){return this._logService.debug("Switching back to normal keypad."),this._coreService.decPrivateModes.applicationKeypad=!1,this._onRequestSyncScrollBar.fire(),!0}selectDefaultCharset(){return this._charsetService.setgLevel(0),this._charsetService.setgCharset(0,v.DEFAULT_CHARSET),!0}selectCharset(T){return T.length!==2?(this.selectDefaultCharset(),!0):(T[0]==="/"||this._charsetService.setgCharset(q[T[0]],v.CHARSETS[T[1]]||v.DEFAULT_CHARSET),!0)}index(){return this._restrictCursor(),this._activeBuffer.y++,this._activeBuffer.y===this._activeBuffer.scrollBottom+1?(this._activeBuffer.y--,this._bufferService.scroll(this._eraseAttrData())):this._activeBuffer.y>=this._bufferService.rows&&(this._activeBuffer.y=this._bufferService.rows-1),this._restrictCursor(),!0}tabSet(){return this._activeBuffer.tabs[this._activeBuffer.x]=!0,!0}reverseIndex(){if(this._restrictCursor(),this._activeBuffer.y===this._activeBuffer.scrollTop){const T=this._activeBuffer.scrollBottom-this._activeBuffer.scrollTop;this._activeBuffer.lines.shiftElements(this._activeBuffer.ybase+this._activeBuffer.y,T,1),this._activeBuffer.lines.set(this._activeBuffer.ybase+this._activeBuffer.y,this._activeBuffer.getBlankLine(this._eraseAttrData())),this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom)}else this._activeBuffer.y--,this._restrictCursor();return!0}fullReset(){return this._parser.reset(),this._onRequestReset.fire(),!0}reset(){this._curAttrData=l.DEFAULT_ATTR_DATA.clone(),this._eraseAttrDataInternal=l.DEFAULT_ATTR_DATA.clone()}_eraseAttrData(){return this._eraseAttrDataInternal.bg&=-67108864,this._eraseAttrDataInternal.bg|=67108863&this._curAttrData.bg,this._eraseAttrDataInternal}setgLevel(T){return this._charsetService.setgLevel(T),!0}screenAlignmentPattern(){const T=new u.CellData;T.content=4194373,T.fg=this._curAttrData.fg,T.bg=this._curAttrData.bg,this._setCursor(0,0);for(let O=0;O<this._bufferService.rows;++O){const F=this._activeBuffer.ybase+this._activeBuffer.y+O,Z=this._activeBuffer.lines.get(F);Z&&(Z.fill(T),Z.isWrapped=!1)}return this._dirtyRowTracker.markAllDirty(),this._setCursor(0,0),!0}requestStatusString(T,O){const F=this._bufferService.buffer,Z=this._optionsService.rawOptions;return(ae=>(this._coreService.triggerDataEvent(`${h.C0.ESC}${ae}${h.C0.ESC}\\`),!0))(T==='"q'?`P1$r${this._curAttrData.isProtected()?1:0}"q`:T==='"p'?'P1$r61;1"p':T==="r"?`P1$r${F.scrollTop+1};${F.scrollBottom+1}r`:T==="m"?"P1$r0m":T===" q"?`P1$r${{block:2,underline:4,bar:6}[Z.cursorStyle]-(Z.cursorBlink?1:0)} q`:"P0$r")}markRangeDirty(T,O){this._dirtyRowTracker.markRangeDirty(T,O)}}c.InputHandler=ee;let te=class{constructor(Y){this._bufferService=Y,this.clearRange()}clearRange(){this.start=this._bufferService.buffer.y,this.end=this._bufferService.buffer.y}markDirty(Y){Y<this.start?this.start=Y:Y>this.end&&(this.end=Y)}markRangeDirty(Y,T){Y>T&&(V=Y,Y=T,T=V),Y<this.start&&(this.start=Y),T>this.end&&(this.end=T)}markAllDirty(){this.markRangeDirty(0,this._bufferService.rows-1)}};function re(Y){return 0<=Y&&Y<256}te=m([_(0,j.IBufferService)],te)},844:(z,c)=>{function f(m){for(const _ of m)_.dispose();m.length=0}Object.defineProperty(c,"__esModule",{value:!0}),c.getDisposeArrayDisposable=c.disposeArray=c.toDisposable=c.MutableDisposable=c.Disposable=void 0,c.Disposable=class{constructor(){this._disposables=[],this._isDisposed=!1}dispose(){this._isDisposed=!0;for(const m of this._disposables)m.dispose();this._disposables.length=0}register(m){return this._disposables.push(m),m}unregister(m){const _=this._disposables.indexOf(m);_!==-1&&this._disposables.splice(_,1)}},c.MutableDisposable=class{constructor(){this._isDisposed=!1}get value(){return this._isDisposed?void 0:this._value}set value(m){var _;this._isDisposed||m===this._value||((_=this._value)==null||_.dispose(),this._value=m)}clear(){this.value=void 0}dispose(){var m;this._isDisposed=!0,(m=this._value)==null||m.dispose(),this._value=void 0}},c.toDisposable=function(m){return{dispose:m}},c.disposeArray=f,c.getDisposeArrayDisposable=function(m){return{dispose:()=>f(m)}}},1505:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.FourKeyMap=c.TwoKeyMap=void 0;class f{constructor(){this._data={}}set(_,h,v){this._data[_]||(this._data[_]={}),this._data[_][h]=v}get(_,h){return this._data[_]?this._data[_][h]:void 0}clear(){this._data={}}}c.TwoKeyMap=f,c.FourKeyMap=class{constructor(){this._data=new f}set(m,_,h,v,w){this._data.get(m,_)||this._data.set(m,_,new f),this._data.get(m,_).set(h,v,w)}get(m,_,h,v){var w;return(w=this._data.get(m,_))==null?void 0:w.get(h,v)}clear(){this._data.clear()}}},6114:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.isChromeOS=c.isLinux=c.isWindows=c.isIphone=c.isIpad=c.isMac=c.getSafariVersion=c.isSafari=c.isLegacyEdge=c.isFirefox=c.isNode=void 0,c.isNode=typeof process<"u"&&"title"in process;const f=c.isNode?"node":navigator.userAgent,m=c.isNode?"node":navigator.platform;c.isFirefox=f.includes("Firefox"),c.isLegacyEdge=f.includes("Edge"),c.isSafari=/^((?!chrome|android).)*safari/i.test(f),c.getSafariVersion=function(){if(!c.isSafari)return 0;const _=f.match(/Version\/(\d+)/);return _===null||_.length<2?0:parseInt(_[1])},c.isMac=["Macintosh","MacIntel","MacPPC","Mac68K"].includes(m),c.isIpad=m==="iPad",c.isIphone=m==="iPhone",c.isWindows=["Windows","Win16","Win32","WinCE"].includes(m),c.isLinux=m.indexOf("Linux")>=0,c.isChromeOS=/\bCrOS\b/.test(f)},6106:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.SortedList=void 0;let f=0;c.SortedList=class{constructor(m){this._getKey=m,this._array=[]}clear(){this._array.length=0}insert(m){this._array.length!==0?(f=this._search(this._getKey(m)),this._array.splice(f,0,m)):this._array.push(m)}delete(m){if(this._array.length===0)return!1;const _=this._getKey(m);if(_===void 0||(f=this._search(_),f===-1)||this._getKey(this._array[f])!==_)return!1;do if(this._array[f]===m)return this._array.splice(f,1),!0;while(++f<this._array.length&&this._getKey(this._array[f])===_);return!1}*getKeyIterator(m){if(this._array.length!==0&&(f=this._search(m),!(f<0||f>=this._array.length)&&this._getKey(this._array[f])===m))do yield this._array[f];while(++f<this._array.length&&this._getKey(this._array[f])===m)}forEachByKey(m,_){if(this._array.length!==0&&(f=this._search(m),!(f<0||f>=this._array.length)&&this._getKey(this._array[f])===m))do _(this._array[f]);while(++f<this._array.length&&this._getKey(this._array[f])===m)}values(){return[...this._array].values()}_search(m){let _=0,h=this._array.length-1;for(;h>=_;){let v=_+h>>1;const w=this._getKey(this._array[v]);if(w>m)h=v-1;else{if(!(w<m)){for(;v>0&&this._getKey(this._array[v-1])===m;)v--;return v}_=v+1}}return _}}},7226:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.DebouncedIdleTask=c.IdleTaskQueue=c.PriorityTaskQueue=void 0;const m=f(6114);class _{constructor(){this._tasks=[],this._i=0}enqueue(w){this._tasks.push(w),this._start()}flush(){for(;this._i<this._tasks.length;)this._tasks[this._i]()||this._i++;this.clear()}clear(){this._idleCallback&&(this._cancelCallback(this._idleCallback),this._idleCallback=void 0),this._i=0,this._tasks.length=0}_start(){this._idleCallback||(this._idleCallback=this._requestCallback(this._process.bind(this)))}_process(w){this._idleCallback=void 0;let A=0,b=0,l=w.timeRemaining(),d=0;for(;this._i<this._tasks.length;){if(A=Date.now(),this._tasks[this._i]()||this._i++,A=Math.max(1,Date.now()-A),b=Math.max(A,b),d=w.timeRemaining(),1.5*b>d)return l-A<-20&&console.warn(`task queue exceeded allotted deadline by ${Math.abs(Math.round(l-A))}ms`),void this._start();l=d}this.clear()}}class h extends _{_requestCallback(w){return setTimeout((()=>w(this._createDeadline(16))))}_cancelCallback(w){clearTimeout(w)}_createDeadline(w){const A=Date.now()+w;return{timeRemaining:()=>Math.max(0,A-Date.now())}}}c.PriorityTaskQueue=h,c.IdleTaskQueue=!m.isNode&&"requestIdleCallback"in window?class extends _{_requestCallback(v){return requestIdleCallback(v)}_cancelCallback(v){cancelIdleCallback(v)}}:h,c.DebouncedIdleTask=class{constructor(){this._queue=new c.IdleTaskQueue}set(v){this._queue.clear(),this._queue.enqueue(v)}flush(){this._queue.flush()}}},9282:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.updateWindowsModeWrappedState=void 0;const m=f(643);c.updateWindowsModeWrappedState=function(_){const h=_.buffer.lines.get(_.buffer.ybase+_.buffer.y-1),v=h==null?void 0:h.get(_.cols-1),w=_.buffer.lines.get(_.buffer.ybase+_.buffer.y);w&&v&&(w.isWrapped=v[m.CHAR_DATA_CODE_INDEX]!==m.NULL_CELL_CODE&&v[m.CHAR_DATA_CODE_INDEX]!==m.WHITESPACE_CELL_CODE)}},3734:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ExtendedAttrs=c.AttributeData=void 0;class f{constructor(){this.fg=0,this.bg=0,this.extended=new m}static toColorRGB(h){return[h>>>16&255,h>>>8&255,255&h]}static fromColorRGB(h){return(255&h[0])<<16|(255&h[1])<<8|255&h[2]}clone(){const h=new f;return h.fg=this.fg,h.bg=this.bg,h.extended=this.extended.clone(),h}isInverse(){return 67108864&this.fg}isBold(){return 134217728&this.fg}isUnderline(){return this.hasExtendedAttrs()&&this.extended.underlineStyle!==0?1:268435456&this.fg}isBlink(){return 536870912&this.fg}isInvisible(){return 1073741824&this.fg}isItalic(){return 67108864&this.bg}isDim(){return 134217728&this.bg}isStrikethrough(){return 2147483648&this.fg}isProtected(){return 536870912&this.bg}isOverline(){return 1073741824&this.bg}getFgColorMode(){return 50331648&this.fg}getBgColorMode(){return 50331648&this.bg}isFgRGB(){return(50331648&this.fg)==50331648}isBgRGB(){return(50331648&this.bg)==50331648}isFgPalette(){return(50331648&this.fg)==16777216||(50331648&this.fg)==33554432}isBgPalette(){return(50331648&this.bg)==16777216||(50331648&this.bg)==33554432}isFgDefault(){return(50331648&this.fg)==0}isBgDefault(){return(50331648&this.bg)==0}isAttributeDefault(){return this.fg===0&&this.bg===0}getFgColor(){switch(50331648&this.fg){case 16777216:case 33554432:return 255&this.fg;case 50331648:return 16777215&this.fg;default:return-1}}getBgColor(){switch(50331648&this.bg){case 16777216:case 33554432:return 255&this.bg;case 50331648:return 16777215&this.bg;default:return-1}}hasExtendedAttrs(){return 268435456&this.bg}updateExtended(){this.extended.isEmpty()?this.bg&=-268435457:this.bg|=268435456}getUnderlineColor(){if(268435456&this.bg&&~this.extended.underlineColor)switch(50331648&this.extended.underlineColor){case 16777216:case 33554432:return 255&this.extended.underlineColor;case 50331648:return 16777215&this.extended.underlineColor;default:return this.getFgColor()}return this.getFgColor()}getUnderlineColorMode(){return 268435456&this.bg&&~this.extended.underlineColor?50331648&this.extended.underlineColor:this.getFgColorMode()}isUnderlineColorRGB(){return 268435456&this.bg&&~this.extended.underlineColor?(50331648&this.extended.underlineColor)==50331648:this.isFgRGB()}isUnderlineColorPalette(){return 268435456&this.bg&&~this.extended.underlineColor?(50331648&this.extended.underlineColor)==16777216||(50331648&this.extended.underlineColor)==33554432:this.isFgPalette()}isUnderlineColorDefault(){return 268435456&this.bg&&~this.extended.underlineColor?(50331648&this.extended.underlineColor)==0:this.isFgDefault()}getUnderlineStyle(){return 268435456&this.fg?268435456&this.bg?this.extended.underlineStyle:1:0}getUnderlineVariantOffset(){return this.extended.underlineVariantOffset}}c.AttributeData=f;class m{get ext(){return this._urlId?-469762049&this._ext|this.underlineStyle<<26:this._ext}set ext(h){this._ext=h}get underlineStyle(){return this._urlId?5:(469762048&this._ext)>>26}set underlineStyle(h){this._ext&=-469762049,this._ext|=h<<26&469762048}get underlineColor(){return 67108863&this._ext}set underlineColor(h){this._ext&=-67108864,this._ext|=67108863&h}get urlId(){return this._urlId}set urlId(h){this._urlId=h}get underlineVariantOffset(){const h=(3758096384&this._ext)>>29;return h<0?4294967288^h:h}set underlineVariantOffset(h){this._ext&=536870911,this._ext|=h<<29&3758096384}constructor(h=0,v=0){this._ext=0,this._urlId=0,this._ext=h,this._urlId=v}clone(){return new m(this._ext,this._urlId)}isEmpty(){return this.underlineStyle===0&&this._urlId===0}}c.ExtendedAttrs=m},9092:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Buffer=c.MAX_BUFFER_SIZE=void 0;const m=f(6349),_=f(7226),h=f(3734),v=f(8437),w=f(4634),A=f(511),b=f(643),l=f(4863),d=f(7116);c.MAX_BUFFER_SIZE=4294967295,c.Buffer=class{constructor(o,u,g){this._hasScrollback=o,this._optionsService=u,this._bufferService=g,this.ydisp=0,this.ybase=0,this.y=0,this.x=0,this.tabs={},this.savedY=0,this.savedX=0,this.savedCurAttrData=v.DEFAULT_ATTR_DATA.clone(),this.savedCharset=d.DEFAULT_CHARSET,this.markers=[],this._nullCell=A.CellData.fromCharData([0,b.NULL_CELL_CHAR,b.NULL_CELL_WIDTH,b.NULL_CELL_CODE]),this._whitespaceCell=A.CellData.fromCharData([0,b.WHITESPACE_CELL_CHAR,b.WHITESPACE_CELL_WIDTH,b.WHITESPACE_CELL_CODE]),this._isClearing=!1,this._memoryCleanupQueue=new _.IdleTaskQueue,this._memoryCleanupPosition=0,this._cols=this._bufferService.cols,this._rows=this._bufferService.rows,this.lines=new m.CircularList(this._getCorrectBufferLength(this._rows)),this.scrollTop=0,this.scrollBottom=this._rows-1,this.setupTabStops()}getNullCell(o){return o?(this._nullCell.fg=o.fg,this._nullCell.bg=o.bg,this._nullCell.extended=o.extended):(this._nullCell.fg=0,this._nullCell.bg=0,this._nullCell.extended=new h.ExtendedAttrs),this._nullCell}getWhitespaceCell(o){return o?(this._whitespaceCell.fg=o.fg,this._whitespaceCell.bg=o.bg,this._whitespaceCell.extended=o.extended):(this._whitespaceCell.fg=0,this._whitespaceCell.bg=0,this._whitespaceCell.extended=new h.ExtendedAttrs),this._whitespaceCell}getBlankLine(o,u){return new v.BufferLine(this._bufferService.cols,this.getNullCell(o),u)}get hasScrollback(){return this._hasScrollback&&this.lines.maxLength>this._rows}get isCursorInViewport(){const o=this.ybase+this.y-this.ydisp;return o>=0&&o<this._rows}_getCorrectBufferLength(o){if(!this._hasScrollback)return o;const u=o+this._optionsService.rawOptions.scrollback;return u>c.MAX_BUFFER_SIZE?c.MAX_BUFFER_SIZE:u}fillViewportRows(o){if(this.lines.length===0){o===void 0&&(o=v.DEFAULT_ATTR_DATA);let u=this._rows;for(;u--;)this.lines.push(this.getBlankLine(o))}}clear(){this.ydisp=0,this.ybase=0,this.y=0,this.x=0,this.lines=new m.CircularList(this._getCorrectBufferLength(this._rows)),this.scrollTop=0,this.scrollBottom=this._rows-1,this.setupTabStops()}resize(o,u){const g=this.getNullCell(v.DEFAULT_ATTR_DATA);let j=0;const E=this._getCorrectBufferLength(u);if(E>this.lines.maxLength&&(this.lines.maxLength=E),this.lines.length>0){if(this._cols<o)for(let y=0;y<this.lines.length;y++)j+=+this.lines.get(y).resize(o,g);let S=0;if(this._rows<u)for(let y=this._rows;y<u;y++)this.lines.length<u+this.ybase&&(this._optionsService.rawOptions.windowsMode||this._optionsService.rawOptions.windowsPty.backend!==void 0||this._optionsService.rawOptions.windowsPty.buildNumber!==void 0?this.lines.push(new v.BufferLine(o,g)):this.ybase>0&&this.lines.length<=this.ybase+this.y+S+1?(this.ybase--,S++,this.ydisp>0&&this.ydisp--):this.lines.push(new v.BufferLine(o,g)));else for(let y=this._rows;y>u;y--)this.lines.length>u+this.ybase&&(this.lines.length>this.ybase+this.y+1?this.lines.pop():(this.ybase++,this.ydisp++));if(E<this.lines.maxLength){const y=this.lines.length-E;y>0&&(this.lines.trimStart(y),this.ybase=Math.max(this.ybase-y,0),this.ydisp=Math.max(this.ydisp-y,0),this.savedY=Math.max(this.savedY-y,0)),this.lines.maxLength=E}this.x=Math.min(this.x,o-1),this.y=Math.min(this.y,u-1),S&&(this.y+=S),this.savedX=Math.min(this.savedX,o-1),this.scrollTop=0}if(this.scrollBottom=u-1,this._isReflowEnabled&&(this._reflow(o,u),this._cols>o))for(let S=0;S<this.lines.length;S++)j+=+this.lines.get(S).resize(o,g);this._cols=o,this._rows=u,this._memoryCleanupQueue.clear(),j>.1*this.lines.length&&(this._memoryCleanupPosition=0,this._memoryCleanupQueue.enqueue((()=>this._batchedMemoryCleanup())))}_batchedMemoryCleanup(){let o=!0;this._memoryCleanupPosition>=this.lines.length&&(this._memoryCleanupPosition=0,o=!1);let u=0;for(;this._memoryCleanupPosition<this.lines.length;)if(u+=this.lines.get(this._memoryCleanupPosition++).cleanupMemory(),u>100)return!0;return o}get _isReflowEnabled(){const o=this._optionsService.rawOptions.windowsPty;return o&&o.buildNumber?this._hasScrollback&&o.backend==="conpty"&&o.buildNumber>=21376:this._hasScrollback&&!this._optionsService.rawOptions.windowsMode}_reflow(o,u){this._cols!==o&&(o>this._cols?this._reflowLarger(o,u):this._reflowSmaller(o,u))}_reflowLarger(o,u){const g=(0,w.reflowLargerGetLinesToRemove)(this.lines,this._cols,o,this.ybase+this.y,this.getNullCell(v.DEFAULT_ATTR_DATA));if(g.length>0){const j=(0,w.reflowLargerCreateNewLayout)(this.lines,g);(0,w.reflowLargerApplyNewLayout)(this.lines,j.layout),this._reflowLargerAdjustViewport(o,u,j.countRemoved)}}_reflowLargerAdjustViewport(o,u,g){const j=this.getNullCell(v.DEFAULT_ATTR_DATA);let E=g;for(;E-- >0;)this.ybase===0?(this.y>0&&this.y--,this.lines.length<u&&this.lines.push(new v.BufferLine(o,j))):(this.ydisp===this.ybase&&this.ydisp--,this.ybase--);this.savedY=Math.max(this.savedY-g,0)}_reflowSmaller(o,u){const g=this.getNullCell(v.DEFAULT_ATTR_DATA),j=[];let E=0;for(let S=this.lines.length-1;S>=0;S--){let y=this.lines.get(S);if(!y||!y.isWrapped&&y.getTrimmedLength()<=o)continue;const M=[y];for(;y.isWrapped&&S>0;)y=this.lines.get(--S),M.unshift(y);const q=this.ybase+this.y;if(q>=S&&q<S+M.length)continue;const W=M[M.length-1].getTrimmedLength(),G=(0,w.reflowSmallerGetNewLineLengths)(M,this._cols,o),$=G.length-M.length;let V;V=this.ybase===0&&this.y!==this.lines.length-1?Math.max(0,this.y-this.lines.maxLength+$):Math.max(0,this.lines.length-this.lines.maxLength+$);const ee=[];for(let F=0;F<$;F++){const Z=this.getBlankLine(v.DEFAULT_ATTR_DATA,!0);ee.push(Z)}ee.length>0&&(j.push({start:S+M.length+E,newLines:ee}),E+=ee.length),M.push(...ee);let te=G.length-1,re=G[te];re===0&&(te--,re=G[te]);let Y=M.length-$-1,T=W;for(;Y>=0;){const F=Math.min(T,re);if(M[te]===void 0)break;if(M[te].copyCellsFrom(M[Y],T-F,re-F,F,!0),re-=F,re===0&&(te--,re=G[te]),T-=F,T===0){Y--;const Z=Math.max(Y,0);T=(0,w.getWrappedLineTrimmedLength)(M,Z,this._cols)}}for(let F=0;F<M.length;F++)G[F]<o&&M[F].setCell(G[F],g);let O=$-V;for(;O-- >0;)this.ybase===0?this.y<u-1?(this.y++,this.lines.pop()):(this.ybase++,this.ydisp++):this.ybase<Math.min(this.lines.maxLength,this.lines.length+E)-u&&(this.ybase===this.ydisp&&this.ydisp++,this.ybase++);this.savedY=Math.min(this.savedY+$,this.ybase+u-1)}if(j.length>0){const S=[],y=[];for(let te=0;te<this.lines.length;te++)y.push(this.lines.get(te));const M=this.lines.length;let q=M-1,W=0,G=j[W];this.lines.length=Math.min(this.lines.maxLength,this.lines.length+E);let $=0;for(let te=Math.min(this.lines.maxLength-1,M+E-1);te>=0;te--)if(G&&G.start>q+$){for(let re=G.newLines.length-1;re>=0;re--)this.lines.set(te--,G.newLines[re]);te++,S.push({index:q+1,amount:G.newLines.length}),$+=G.newLines.length,G=j[++W]}else this.lines.set(te,y[q--]);let V=0;for(let te=S.length-1;te>=0;te--)S[te].index+=V,this.lines.onInsertEmitter.fire(S[te]),V+=S[te].amount;const ee=Math.max(0,M+E-this.lines.maxLength);ee>0&&this.lines.onTrimEmitter.fire(ee)}}translateBufferLineToString(o,u,g=0,j){const E=this.lines.get(o);return E?E.translateToString(u,g,j):""}getWrappedRangeForLine(o){let u=o,g=o;for(;u>0&&this.lines.get(u).isWrapped;)u--;for(;g+1<this.lines.length&&this.lines.get(g+1).isWrapped;)g++;return{first:u,last:g}}setupTabStops(o){for(o!=null?this.tabs[o]||(o=this.prevStop(o)):(this.tabs={},o=0);o<this._cols;o+=this._optionsService.rawOptions.tabStopWidth)this.tabs[o]=!0}prevStop(o){for(o==null&&(o=this.x);!this.tabs[--o]&&o>0;);return o>=this._cols?this._cols-1:o<0?0:o}nextStop(o){for(o==null&&(o=this.x);!this.tabs[++o]&&o<this._cols;);return o>=this._cols?this._cols-1:o<0?0:o}clearMarkers(o){this._isClearing=!0;for(let u=0;u<this.markers.length;u++)this.markers[u].line===o&&(this.markers[u].dispose(),this.markers.splice(u--,1));this._isClearing=!1}clearAllMarkers(){this._isClearing=!0;for(let o=0;o<this.markers.length;o++)this.markers[o].dispose(),this.markers.splice(o--,1);this._isClearing=!1}addMarker(o){const u=new l.Marker(o);return this.markers.push(u),u.register(this.lines.onTrim((g=>{u.line-=g,u.line<0&&u.dispose()}))),u.register(this.lines.onInsert((g=>{u.line>=g.index&&(u.line+=g.amount)}))),u.register(this.lines.onDelete((g=>{u.line>=g.index&&u.line<g.index+g.amount&&u.dispose(),u.line>g.index&&(u.line-=g.amount)}))),u.register(u.onDispose((()=>this._removeMarker(u)))),u}_removeMarker(o){this._isClearing||this.markers.splice(this.markers.indexOf(o),1)}}},8437:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferLine=c.DEFAULT_ATTR_DATA=void 0;const m=f(3734),_=f(511),h=f(643),v=f(482);c.DEFAULT_ATTR_DATA=Object.freeze(new m.AttributeData);let w=0;class A{constructor(l,d,o=!1){this.isWrapped=o,this._combined={},this._extendedAttrs={},this._data=new Uint32Array(3*l);const u=d||_.CellData.fromCharData([0,h.NULL_CELL_CHAR,h.NULL_CELL_WIDTH,h.NULL_CELL_CODE]);for(let g=0;g<l;++g)this.setCell(g,u);this.length=l}get(l){const d=this._data[3*l+0],o=2097151&d;return[this._data[3*l+1],2097152&d?this._combined[l]:o?(0,v.stringFromCodePoint)(o):"",d>>22,2097152&d?this._combined[l].charCodeAt(this._combined[l].length-1):o]}set(l,d){this._data[3*l+1]=d[h.CHAR_DATA_ATTR_INDEX],d[h.CHAR_DATA_CHAR_INDEX].length>1?(this._combined[l]=d[1],this._data[3*l+0]=2097152|l|d[h.CHAR_DATA_WIDTH_INDEX]<<22):this._data[3*l+0]=d[h.CHAR_DATA_CHAR_INDEX].charCodeAt(0)|d[h.CHAR_DATA_WIDTH_INDEX]<<22}getWidth(l){return this._data[3*l+0]>>22}hasWidth(l){return 12582912&this._data[3*l+0]}getFg(l){return this._data[3*l+1]}getBg(l){return this._data[3*l+2]}hasContent(l){return 4194303&this._data[3*l+0]}getCodePoint(l){const d=this._data[3*l+0];return 2097152&d?this._combined[l].charCodeAt(this._combined[l].length-1):2097151&d}isCombined(l){return 2097152&this._data[3*l+0]}getString(l){const d=this._data[3*l+0];return 2097152&d?this._combined[l]:2097151&d?(0,v.stringFromCodePoint)(2097151&d):""}isProtected(l){return 536870912&this._data[3*l+2]}loadCell(l,d){return w=3*l,d.content=this._data[w+0],d.fg=this._data[w+1],d.bg=this._data[w+2],2097152&d.content&&(d.combinedData=this._combined[l]),268435456&d.bg&&(d.extended=this._extendedAttrs[l]),d}setCell(l,d){2097152&d.content&&(this._combined[l]=d.combinedData),268435456&d.bg&&(this._extendedAttrs[l]=d.extended),this._data[3*l+0]=d.content,this._data[3*l+1]=d.fg,this._data[3*l+2]=d.bg}setCellFromCodepoint(l,d,o,u){268435456&u.bg&&(this._extendedAttrs[l]=u.extended),this._data[3*l+0]=d|o<<22,this._data[3*l+1]=u.fg,this._data[3*l+2]=u.bg}addCodepointToCell(l,d,o){let u=this._data[3*l+0];2097152&u?this._combined[l]+=(0,v.stringFromCodePoint)(d):2097151&u?(this._combined[l]=(0,v.stringFromCodePoint)(2097151&u)+(0,v.stringFromCodePoint)(d),u&=-2097152,u|=2097152):u=d|4194304,o&&(u&=-12582913,u|=o<<22),this._data[3*l+0]=u}insertCells(l,d,o){if((l%=this.length)&&this.getWidth(l-1)===2&&this.setCellFromCodepoint(l-1,0,1,o),d<this.length-l){const u=new _.CellData;for(let g=this.length-l-d-1;g>=0;--g)this.setCell(l+d+g,this.loadCell(l+g,u));for(let g=0;g<d;++g)this.setCell(l+g,o)}else for(let u=l;u<this.length;++u)this.setCell(u,o);this.getWidth(this.length-1)===2&&this.setCellFromCodepoint(this.length-1,0,1,o)}deleteCells(l,d,o){if(l%=this.length,d<this.length-l){const u=new _.CellData;for(let g=0;g<this.length-l-d;++g)this.setCell(l+g,this.loadCell(l+d+g,u));for(let g=this.length-d;g<this.length;++g)this.setCell(g,o)}else for(let u=l;u<this.length;++u)this.setCell(u,o);l&&this.getWidth(l-1)===2&&this.setCellFromCodepoint(l-1,0,1,o),this.getWidth(l)!==0||this.hasContent(l)||this.setCellFromCodepoint(l,0,1,o)}replaceCells(l,d,o,u=!1){if(u)for(l&&this.getWidth(l-1)===2&&!this.isProtected(l-1)&&this.setCellFromCodepoint(l-1,0,1,o),d<this.length&&this.getWidth(d-1)===2&&!this.isProtected(d)&&this.setCellFromCodepoint(d,0,1,o);l<d&&l<this.length;)this.isProtected(l)||this.setCell(l,o),l++;else for(l&&this.getWidth(l-1)===2&&this.setCellFromCodepoint(l-1,0,1,o),d<this.length&&this.getWidth(d-1)===2&&this.setCellFromCodepoint(d,0,1,o);l<d&&l<this.length;)this.setCell(l++,o)}resize(l,d){if(l===this.length)return 4*this._data.length*2<this._data.buffer.byteLength;const o=3*l;if(l>this.length){if(this._data.buffer.byteLength>=4*o)this._data=new Uint32Array(this._data.buffer,0,o);else{const u=new Uint32Array(o);u.set(this._data),this._data=u}for(let u=this.length;u<l;++u)this.setCell(u,d)}else{this._data=this._data.subarray(0,o);const u=Object.keys(this._combined);for(let j=0;j<u.length;j++){const E=parseInt(u[j],10);E>=l&&delete this._combined[E]}const g=Object.keys(this._extendedAttrs);for(let j=0;j<g.length;j++){const E=parseInt(g[j],10);E>=l&&delete this._extendedAttrs[E]}}return this.length=l,4*o*2<this._data.buffer.byteLength}cleanupMemory(){if(4*this._data.length*2<this._data.buffer.byteLength){const l=new Uint32Array(this._data.length);return l.set(this._data),this._data=l,1}return 0}fill(l,d=!1){if(d)for(let o=0;o<this.length;++o)this.isProtected(o)||this.setCell(o,l);else{this._combined={},this._extendedAttrs={};for(let o=0;o<this.length;++o)this.setCell(o,l)}}copyFrom(l){this.length!==l.length?this._data=new Uint32Array(l._data):this._data.set(l._data),this.length=l.length,this._combined={};for(const d in l._combined)this._combined[d]=l._combined[d];this._extendedAttrs={};for(const d in l._extendedAttrs)this._extendedAttrs[d]=l._extendedAttrs[d];this.isWrapped=l.isWrapped}clone(){const l=new A(0);l._data=new Uint32Array(this._data),l.length=this.length;for(const d in this._combined)l._combined[d]=this._combined[d];for(const d in this._extendedAttrs)l._extendedAttrs[d]=this._extendedAttrs[d];return l.isWrapped=this.isWrapped,l}getTrimmedLength(){for(let l=this.length-1;l>=0;--l)if(4194303&this._data[3*l+0])return l+(this._data[3*l+0]>>22);return 0}getNoBgTrimmedLength(){for(let l=this.length-1;l>=0;--l)if(4194303&this._data[3*l+0]||50331648&this._data[3*l+2])return l+(this._data[3*l+0]>>22);return 0}copyCellsFrom(l,d,o,u,g){const j=l._data;if(g)for(let S=u-1;S>=0;S--){for(let y=0;y<3;y++)this._data[3*(o+S)+y]=j[3*(d+S)+y];268435456&j[3*(d+S)+2]&&(this._extendedAttrs[o+S]=l._extendedAttrs[d+S])}else for(let S=0;S<u;S++){for(let y=0;y<3;y++)this._data[3*(o+S)+y]=j[3*(d+S)+y];268435456&j[3*(d+S)+2]&&(this._extendedAttrs[o+S]=l._extendedAttrs[d+S])}const E=Object.keys(l._combined);for(let S=0;S<E.length;S++){const y=parseInt(E[S],10);y>=d&&(this._combined[y-d+o]=l._combined[y])}}translateToString(l,d,o,u){d=d??0,o=o??this.length,l&&(o=Math.min(o,this.getTrimmedLength())),u&&(u.length=0);let g="";for(;d<o;){const j=this._data[3*d+0],E=2097151&j,S=2097152&j?this._combined[d]:E?(0,v.stringFromCodePoint)(E):h.WHITESPACE_CELL_CHAR;if(g+=S,u)for(let y=0;y<S.length;++y)u.push(d);d+=j>>22||1}return u&&u.push(d),g}}c.BufferLine=A},4841:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.getRangeLength=void 0,c.getRangeLength=function(f,m){if(f.start.y>f.end.y)throw new Error(`Buffer range end (${f.end.x}, ${f.end.y}) cannot be before start (${f.start.x}, ${f.start.y})`);return m*(f.end.y-f.start.y)+(f.end.x-f.start.x+1)}},4634:(z,c)=>{function f(m,_,h){if(_===m.length-1)return m[_].getTrimmedLength();const v=!m[_].hasContent(h-1)&&m[_].getWidth(h-1)===1,w=m[_+1].getWidth(0)===2;return v&&w?h-1:h}Object.defineProperty(c,"__esModule",{value:!0}),c.getWrappedLineTrimmedLength=c.reflowSmallerGetNewLineLengths=c.reflowLargerApplyNewLayout=c.reflowLargerCreateNewLayout=c.reflowLargerGetLinesToRemove=void 0,c.reflowLargerGetLinesToRemove=function(m,_,h,v,w){const A=[];for(let b=0;b<m.length-1;b++){let l=b,d=m.get(++l);if(!d.isWrapped)continue;const o=[m.get(b)];for(;l<m.length&&d.isWrapped;)o.push(d),d=m.get(++l);if(v>=b&&v<l){b+=o.length-1;continue}let u=0,g=f(o,u,_),j=1,E=0;for(;j<o.length;){const y=f(o,j,_),M=y-E,q=h-g,W=Math.min(M,q);o[u].copyCellsFrom(o[j],E,g,W,!1),g+=W,g===h&&(u++,g=0),E+=W,E===y&&(j++,E=0),g===0&&u!==0&&o[u-1].getWidth(h-1)===2&&(o[u].copyCellsFrom(o[u-1],h-1,g++,1,!1),o[u-1].setCell(h-1,w))}o[u].replaceCells(g,h,w);let S=0;for(let y=o.length-1;y>0&&(y>u||o[y].getTrimmedLength()===0);y--)S++;S>0&&(A.push(b+o.length-S),A.push(S)),b+=o.length-1}return A},c.reflowLargerCreateNewLayout=function(m,_){const h=[];let v=0,w=_[v],A=0;for(let b=0;b<m.length;b++)if(w===b){const l=_[++v];m.onDeleteEmitter.fire({index:b-A,amount:l}),b+=l-1,A+=l,w=_[++v]}else h.push(b);return{layout:h,countRemoved:A}},c.reflowLargerApplyNewLayout=function(m,_){const h=[];for(let v=0;v<_.length;v++)h.push(m.get(_[v]));for(let v=0;v<h.length;v++)m.set(v,h[v]);m.length=_.length},c.reflowSmallerGetNewLineLengths=function(m,_,h){const v=[],w=m.map(((d,o)=>f(m,o,_))).reduce(((d,o)=>d+o));let A=0,b=0,l=0;for(;l<w;){if(w-l<h){v.push(w-l);break}A+=h;const d=f(m,b,_);A>d&&(A-=d,b++);const o=m[b].getWidth(A-1)===2;o&&A--;const u=o?h-1:h;v.push(u),l+=u}return v},c.getWrappedLineTrimmedLength=f},5295:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferSet=void 0;const m=f(8460),_=f(844),h=f(9092);class v extends _.Disposable{constructor(A,b){super(),this._optionsService=A,this._bufferService=b,this._onBufferActivate=this.register(new m.EventEmitter),this.onBufferActivate=this._onBufferActivate.event,this.reset(),this.register(this._optionsService.onSpecificOptionChange("scrollback",(()=>this.resize(this._bufferService.cols,this._bufferService.rows)))),this.register(this._optionsService.onSpecificOptionChange("tabStopWidth",(()=>this.setupTabStops())))}reset(){this._normal=new h.Buffer(!0,this._optionsService,this._bufferService),this._normal.fillViewportRows(),this._alt=new h.Buffer(!1,this._optionsService,this._bufferService),this._activeBuffer=this._normal,this._onBufferActivate.fire({activeBuffer:this._normal,inactiveBuffer:this._alt}),this.setupTabStops()}get alt(){return this._alt}get active(){return this._activeBuffer}get normal(){return this._normal}activateNormalBuffer(){this._activeBuffer!==this._normal&&(this._normal.x=this._alt.x,this._normal.y=this._alt.y,this._alt.clearAllMarkers(),this._alt.clear(),this._activeBuffer=this._normal,this._onBufferActivate.fire({activeBuffer:this._normal,inactiveBuffer:this._alt}))}activateAltBuffer(A){this._activeBuffer!==this._alt&&(this._alt.fillViewportRows(A),this._alt.x=this._normal.x,this._alt.y=this._normal.y,this._activeBuffer=this._alt,this._onBufferActivate.fire({activeBuffer:this._alt,inactiveBuffer:this._normal}))}resize(A,b){this._normal.resize(A,b),this._alt.resize(A,b),this.setupTabStops(A)}setupTabStops(A){this._normal.setupTabStops(A),this._alt.setupTabStops(A)}}c.BufferSet=v},511:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CellData=void 0;const m=f(482),_=f(643),h=f(3734);class v extends h.AttributeData{constructor(){super(...arguments),this.content=0,this.fg=0,this.bg=0,this.extended=new h.ExtendedAttrs,this.combinedData=""}static fromCharData(A){const b=new v;return b.setFromCharData(A),b}isCombined(){return 2097152&this.content}getWidth(){return this.content>>22}getChars(){return 2097152&this.content?this.combinedData:2097151&this.content?(0,m.stringFromCodePoint)(2097151&this.content):""}getCode(){return this.isCombined()?this.combinedData.charCodeAt(this.combinedData.length-1):2097151&this.content}setFromCharData(A){this.fg=A[_.CHAR_DATA_ATTR_INDEX],this.bg=0;let b=!1;if(A[_.CHAR_DATA_CHAR_INDEX].length>2)b=!0;else if(A[_.CHAR_DATA_CHAR_INDEX].length===2){const l=A[_.CHAR_DATA_CHAR_INDEX].charCodeAt(0);if(55296<=l&&l<=56319){const d=A[_.CHAR_DATA_CHAR_INDEX].charCodeAt(1);56320<=d&&d<=57343?this.content=1024*(l-55296)+d-56320+65536|A[_.CHAR_DATA_WIDTH_INDEX]<<22:b=!0}else b=!0}else this.content=A[_.CHAR_DATA_CHAR_INDEX].charCodeAt(0)|A[_.CHAR_DATA_WIDTH_INDEX]<<22;b&&(this.combinedData=A[_.CHAR_DATA_CHAR_INDEX],this.content=2097152|A[_.CHAR_DATA_WIDTH_INDEX]<<22)}getAsCharData(){return[this.fg,this.getChars(),this.getWidth(),this.getCode()]}}c.CellData=v},643:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.WHITESPACE_CELL_CODE=c.WHITESPACE_CELL_WIDTH=c.WHITESPACE_CELL_CHAR=c.NULL_CELL_CODE=c.NULL_CELL_WIDTH=c.NULL_CELL_CHAR=c.CHAR_DATA_CODE_INDEX=c.CHAR_DATA_WIDTH_INDEX=c.CHAR_DATA_CHAR_INDEX=c.CHAR_DATA_ATTR_INDEX=c.DEFAULT_EXT=c.DEFAULT_ATTR=c.DEFAULT_COLOR=void 0,c.DEFAULT_COLOR=0,c.DEFAULT_ATTR=256|c.DEFAULT_COLOR<<9,c.DEFAULT_EXT=0,c.CHAR_DATA_ATTR_INDEX=0,c.CHAR_DATA_CHAR_INDEX=1,c.CHAR_DATA_WIDTH_INDEX=2,c.CHAR_DATA_CODE_INDEX=3,c.NULL_CELL_CHAR="",c.NULL_CELL_WIDTH=1,c.NULL_CELL_CODE=0,c.WHITESPACE_CELL_CHAR=" ",c.WHITESPACE_CELL_WIDTH=1,c.WHITESPACE_CELL_CODE=32},4863:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Marker=void 0;const m=f(8460),_=f(844);class h{get id(){return this._id}constructor(w){this.line=w,this.isDisposed=!1,this._disposables=[],this._id=h._nextId++,this._onDispose=this.register(new m.EventEmitter),this.onDispose=this._onDispose.event}dispose(){this.isDisposed||(this.isDisposed=!0,this.line=-1,this._onDispose.fire(),(0,_.disposeArray)(this._disposables),this._disposables.length=0)}register(w){return this._disposables.push(w),w}}c.Marker=h,h._nextId=1},7116:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.DEFAULT_CHARSET=c.CHARSETS=void 0,c.CHARSETS={},c.DEFAULT_CHARSET=c.CHARSETS.B,c.CHARSETS[0]={"`":"◆",a:"▒",b:"␉",c:"␌",d:"␍",e:"␊",f:"°",g:"±",h:"␤",i:"␋",j:"┘",k:"┐",l:"┌",m:"└",n:"┼",o:"⎺",p:"⎻",q:"─",r:"⎼",s:"⎽",t:"├",u:"┤",v:"┴",w:"┬",x:"│",y:"≤",z:"≥","{":"π","|":"≠","}":"£","~":"·"},c.CHARSETS.A={"#":"£"},c.CHARSETS.B=void 0,c.CHARSETS[4]={"#":"£","@":"¾","[":"ij","\\":"½","]":"|","{":"¨","|":"f","}":"¼","~":"´"},c.CHARSETS.C=c.CHARSETS[5]={"[":"Ä","\\":"Ö","]":"Å","^":"Ü","`":"é","{":"ä","|":"ö","}":"å","~":"ü"},c.CHARSETS.R={"#":"£","@":"à","[":"°","\\":"ç","]":"§","{":"é","|":"ù","}":"è","~":"¨"},c.CHARSETS.Q={"@":"à","[":"â","\\":"ç","]":"ê","^":"î","`":"ô","{":"é","|":"ù","}":"è","~":"û"},c.CHARSETS.K={"@":"§","[":"Ä","\\":"Ö","]":"Ü","{":"ä","|":"ö","}":"ü","~":"ß"},c.CHARSETS.Y={"#":"£","@":"§","[":"°","\\":"ç","]":"é","`":"ù","{":"à","|":"ò","}":"è","~":"ì"},c.CHARSETS.E=c.CHARSETS[6]={"@":"Ä","[":"Æ","\\":"Ø","]":"Å","^":"Ü","`":"ä","{":"æ","|":"ø","}":"å","~":"ü"},c.CHARSETS.Z={"#":"£","@":"§","[":"¡","\\":"Ñ","]":"¿","{":"°","|":"ñ","}":"ç"},c.CHARSETS.H=c.CHARSETS[7]={"@":"É","[":"Ä","\\":"Ö","]":"Å","^":"Ü","`":"é","{":"ä","|":"ö","}":"å","~":"ü"},c.CHARSETS["="]={"#":"ù","@":"à","[":"é","\\":"ç","]":"ê","^":"î",_:"è","`":"ô","{":"ä","|":"ö","}":"ü","~":"û"}},2584:(z,c)=>{var f,m,_;Object.defineProperty(c,"__esModule",{value:!0}),c.C1_ESCAPED=c.C1=c.C0=void 0,(function(h){h.NUL="\0",h.SOH="",h.STX="",h.ETX="",h.EOT="",h.ENQ="",h.ACK="",h.BEL="\x07",h.BS="\b",h.HT="	",h.LF=`
`,h.VT="\v",h.FF="\f",h.CR="\r",h.SO="",h.SI="",h.DLE="",h.DC1="",h.DC2="",h.DC3="",h.DC4="",h.NAK="",h.SYN="",h.ETB="",h.CAN="",h.EM="",h.SUB="",h.ESC="\x1B",h.FS="",h.GS="",h.RS="",h.US="",h.SP=" ",h.DEL=""})(f||(c.C0=f={})),(function(h){h.PAD="",h.HOP="",h.BPH="",h.NBH="",h.IND="",h.NEL="",h.SSA="",h.ESA="",h.HTS="",h.HTJ="",h.VTS="",h.PLD="",h.PLU="",h.RI="",h.SS2="",h.SS3="",h.DCS="",h.PU1="",h.PU2="",h.STS="",h.CCH="",h.MW="",h.SPA="",h.EPA="",h.SOS="",h.SGCI="",h.SCI="",h.CSI="",h.ST="",h.OSC="",h.PM="",h.APC=""})(m||(c.C1=m={})),(function(h){h.ST=`${f.ESC}\\`})(_||(c.C1_ESCAPED=_={}))},7399:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.evaluateKeyboardEvent=void 0;const m=f(2584),_={48:["0",")"],49:["1","!"],50:["2","@"],51:["3","#"],52:["4","$"],53:["5","%"],54:["6","^"],55:["7","&"],56:["8","*"],57:["9","("],186:[";",":"],187:["=","+"],188:[",","<"],189:["-","_"],190:[".",">"],191:["/","?"],192:["`","~"],219:["[","{"],220:["\\","|"],221:["]","}"],222:["'",'"']};c.evaluateKeyboardEvent=function(h,v,w,A){const b={type:0,cancel:!1,key:void 0},l=(h.shiftKey?1:0)|(h.altKey?2:0)|(h.ctrlKey?4:0)|(h.metaKey?8:0);switch(h.keyCode){case 0:h.key==="UIKeyInputUpArrow"?b.key=v?m.C0.ESC+"OA":m.C0.ESC+"[A":h.key==="UIKeyInputLeftArrow"?b.key=v?m.C0.ESC+"OD":m.C0.ESC+"[D":h.key==="UIKeyInputRightArrow"?b.key=v?m.C0.ESC+"OC":m.C0.ESC+"[C":h.key==="UIKeyInputDownArrow"&&(b.key=v?m.C0.ESC+"OB":m.C0.ESC+"[B");break;case 8:b.key=h.ctrlKey?"\b":m.C0.DEL,h.altKey&&(b.key=m.C0.ESC+b.key);break;case 9:if(h.shiftKey){b.key=m.C0.ESC+"[Z";break}b.key=m.C0.HT,b.cancel=!0;break;case 13:b.key=h.altKey?m.C0.ESC+m.C0.CR:m.C0.CR,b.cancel=!0;break;case 27:b.key=m.C0.ESC,h.altKey&&(b.key=m.C0.ESC+m.C0.ESC),b.cancel=!0;break;case 37:if(h.metaKey)break;l?(b.key=m.C0.ESC+"[1;"+(l+1)+"D",b.key===m.C0.ESC+"[1;3D"&&(b.key=m.C0.ESC+(w?"b":"[1;5D"))):b.key=v?m.C0.ESC+"OD":m.C0.ESC+"[D";break;case 39:if(h.metaKey)break;l?(b.key=m.C0.ESC+"[1;"+(l+1)+"C",b.key===m.C0.ESC+"[1;3C"&&(b.key=m.C0.ESC+(w?"f":"[1;5C"))):b.key=v?m.C0.ESC+"OC":m.C0.ESC+"[C";break;case 38:if(h.metaKey)break;l?(b.key=m.C0.ESC+"[1;"+(l+1)+"A",w||b.key!==m.C0.ESC+"[1;3A"||(b.key=m.C0.ESC+"[1;5A")):b.key=v?m.C0.ESC+"OA":m.C0.ESC+"[A";break;case 40:if(h.metaKey)break;l?(b.key=m.C0.ESC+"[1;"+(l+1)+"B",w||b.key!==m.C0.ESC+"[1;3B"||(b.key=m.C0.ESC+"[1;5B")):b.key=v?m.C0.ESC+"OB":m.C0.ESC+"[B";break;case 45:h.shiftKey||h.ctrlKey||(b.key=m.C0.ESC+"[2~");break;case 46:b.key=l?m.C0.ESC+"[3;"+(l+1)+"~":m.C0.ESC+"[3~";break;case 36:b.key=l?m.C0.ESC+"[1;"+(l+1)+"H":v?m.C0.ESC+"OH":m.C0.ESC+"[H";break;case 35:b.key=l?m.C0.ESC+"[1;"+(l+1)+"F":v?m.C0.ESC+"OF":m.C0.ESC+"[F";break;case 33:h.shiftKey?b.type=2:h.ctrlKey?b.key=m.C0.ESC+"[5;"+(l+1)+"~":b.key=m.C0.ESC+"[5~";break;case 34:h.shiftKey?b.type=3:h.ctrlKey?b.key=m.C0.ESC+"[6;"+(l+1)+"~":b.key=m.C0.ESC+"[6~";break;case 112:b.key=l?m.C0.ESC+"[1;"+(l+1)+"P":m.C0.ESC+"OP";break;case 113:b.key=l?m.C0.ESC+"[1;"+(l+1)+"Q":m.C0.ESC+"OQ";break;case 114:b.key=l?m.C0.ESC+"[1;"+(l+1)+"R":m.C0.ESC+"OR";break;case 115:b.key=l?m.C0.ESC+"[1;"+(l+1)+"S":m.C0.ESC+"OS";break;case 116:b.key=l?m.C0.ESC+"[15;"+(l+1)+"~":m.C0.ESC+"[15~";break;case 117:b.key=l?m.C0.ESC+"[17;"+(l+1)+"~":m.C0.ESC+"[17~";break;case 118:b.key=l?m.C0.ESC+"[18;"+(l+1)+"~":m.C0.ESC+"[18~";break;case 119:b.key=l?m.C0.ESC+"[19;"+(l+1)+"~":m.C0.ESC+"[19~";break;case 120:b.key=l?m.C0.ESC+"[20;"+(l+1)+"~":m.C0.ESC+"[20~";break;case 121:b.key=l?m.C0.ESC+"[21;"+(l+1)+"~":m.C0.ESC+"[21~";break;case 122:b.key=l?m.C0.ESC+"[23;"+(l+1)+"~":m.C0.ESC+"[23~";break;case 123:b.key=l?m.C0.ESC+"[24;"+(l+1)+"~":m.C0.ESC+"[24~";break;default:if(!h.ctrlKey||h.shiftKey||h.altKey||h.metaKey)if(w&&!A||!h.altKey||h.metaKey)!w||h.altKey||h.ctrlKey||h.shiftKey||!h.metaKey?h.key&&!h.ctrlKey&&!h.altKey&&!h.metaKey&&h.keyCode>=48&&h.key.length===1?b.key=h.key:h.key&&h.ctrlKey&&(h.key==="_"&&(b.key=m.C0.US),h.key==="@"&&(b.key=m.C0.NUL)):h.keyCode===65&&(b.type=1);else{const d=_[h.keyCode],o=d==null?void 0:d[h.shiftKey?1:0];if(o)b.key=m.C0.ESC+o;else if(h.keyCode>=65&&h.keyCode<=90){const u=h.ctrlKey?h.keyCode-64:h.keyCode+32;let g=String.fromCharCode(u);h.shiftKey&&(g=g.toUpperCase()),b.key=m.C0.ESC+g}else if(h.keyCode===32)b.key=m.C0.ESC+(h.ctrlKey?m.C0.NUL:" ");else if(h.key==="Dead"&&h.code.startsWith("Key")){let u=h.code.slice(3,4);h.shiftKey||(u=u.toLowerCase()),b.key=m.C0.ESC+u,b.cancel=!0}}else h.keyCode>=65&&h.keyCode<=90?b.key=String.fromCharCode(h.keyCode-64):h.keyCode===32?b.key=m.C0.NUL:h.keyCode>=51&&h.keyCode<=55?b.key=String.fromCharCode(h.keyCode-51+27):h.keyCode===56?b.key=m.C0.DEL:h.keyCode===219?b.key=m.C0.ESC:h.keyCode===220?b.key=m.C0.FS:h.keyCode===221&&(b.key=m.C0.GS)}return b}},482:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Utf8ToUtf32=c.StringToUtf32=c.utf32ToString=c.stringFromCodePoint=void 0,c.stringFromCodePoint=function(f){return f>65535?(f-=65536,String.fromCharCode(55296+(f>>10))+String.fromCharCode(f%1024+56320)):String.fromCharCode(f)},c.utf32ToString=function(f,m=0,_=f.length){let h="";for(let v=m;v<_;++v){let w=f[v];w>65535?(w-=65536,h+=String.fromCharCode(55296+(w>>10))+String.fromCharCode(w%1024+56320)):h+=String.fromCharCode(w)}return h},c.StringToUtf32=class{constructor(){this._interim=0}clear(){this._interim=0}decode(f,m){const _=f.length;if(!_)return 0;let h=0,v=0;if(this._interim){const w=f.charCodeAt(v++);56320<=w&&w<=57343?m[h++]=1024*(this._interim-55296)+w-56320+65536:(m[h++]=this._interim,m[h++]=w),this._interim=0}for(let w=v;w<_;++w){const A=f.charCodeAt(w);if(55296<=A&&A<=56319){if(++w>=_)return this._interim=A,h;const b=f.charCodeAt(w);56320<=b&&b<=57343?m[h++]=1024*(A-55296)+b-56320+65536:(m[h++]=A,m[h++]=b)}else A!==65279&&(m[h++]=A)}return h}},c.Utf8ToUtf32=class{constructor(){this.interim=new Uint8Array(3)}clear(){this.interim.fill(0)}decode(f,m){const _=f.length;if(!_)return 0;let h,v,w,A,b=0,l=0,d=0;if(this.interim[0]){let g=!1,j=this.interim[0];j&=(224&j)==192?31:(240&j)==224?15:7;let E,S=0;for(;(E=63&this.interim[++S])&&S<4;)j<<=6,j|=E;const y=(224&this.interim[0])==192?2:(240&this.interim[0])==224?3:4,M=y-S;for(;d<M;){if(d>=_)return 0;if(E=f[d++],(192&E)!=128){d--,g=!0;break}this.interim[S++]=E,j<<=6,j|=63&E}g||(y===2?j<128?d--:m[b++]=j:y===3?j<2048||j>=55296&&j<=57343||j===65279||(m[b++]=j):j<65536||j>1114111||(m[b++]=j)),this.interim.fill(0)}const o=_-4;let u=d;for(;u<_;){for(;!(!(u<o)||128&(h=f[u])||128&(v=f[u+1])||128&(w=f[u+2])||128&(A=f[u+3]));)m[b++]=h,m[b++]=v,m[b++]=w,m[b++]=A,u+=4;if(h=f[u++],h<128)m[b++]=h;else if((224&h)==192){if(u>=_)return this.interim[0]=h,b;if(v=f[u++],(192&v)!=128){u--;continue}if(l=(31&h)<<6|63&v,l<128){u--;continue}m[b++]=l}else if((240&h)==224){if(u>=_)return this.interim[0]=h,b;if(v=f[u++],(192&v)!=128){u--;continue}if(u>=_)return this.interim[0]=h,this.interim[1]=v,b;if(w=f[u++],(192&w)!=128){u--;continue}if(l=(15&h)<<12|(63&v)<<6|63&w,l<2048||l>=55296&&l<=57343||l===65279)continue;m[b++]=l}else if((248&h)==240){if(u>=_)return this.interim[0]=h,b;if(v=f[u++],(192&v)!=128){u--;continue}if(u>=_)return this.interim[0]=h,this.interim[1]=v,b;if(w=f[u++],(192&w)!=128){u--;continue}if(u>=_)return this.interim[0]=h,this.interim[1]=v,this.interim[2]=w,b;if(A=f[u++],(192&A)!=128){u--;continue}if(l=(7&h)<<18|(63&v)<<12|(63&w)<<6|63&A,l<65536||l>1114111)continue;m[b++]=l}}return b}}},225:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.UnicodeV6=void 0;const m=f(1480),_=[[768,879],[1155,1158],[1160,1161],[1425,1469],[1471,1471],[1473,1474],[1476,1477],[1479,1479],[1536,1539],[1552,1557],[1611,1630],[1648,1648],[1750,1764],[1767,1768],[1770,1773],[1807,1807],[1809,1809],[1840,1866],[1958,1968],[2027,2035],[2305,2306],[2364,2364],[2369,2376],[2381,2381],[2385,2388],[2402,2403],[2433,2433],[2492,2492],[2497,2500],[2509,2509],[2530,2531],[2561,2562],[2620,2620],[2625,2626],[2631,2632],[2635,2637],[2672,2673],[2689,2690],[2748,2748],[2753,2757],[2759,2760],[2765,2765],[2786,2787],[2817,2817],[2876,2876],[2879,2879],[2881,2883],[2893,2893],[2902,2902],[2946,2946],[3008,3008],[3021,3021],[3134,3136],[3142,3144],[3146,3149],[3157,3158],[3260,3260],[3263,3263],[3270,3270],[3276,3277],[3298,3299],[3393,3395],[3405,3405],[3530,3530],[3538,3540],[3542,3542],[3633,3633],[3636,3642],[3655,3662],[3761,3761],[3764,3769],[3771,3772],[3784,3789],[3864,3865],[3893,3893],[3895,3895],[3897,3897],[3953,3966],[3968,3972],[3974,3975],[3984,3991],[3993,4028],[4038,4038],[4141,4144],[4146,4146],[4150,4151],[4153,4153],[4184,4185],[4448,4607],[4959,4959],[5906,5908],[5938,5940],[5970,5971],[6002,6003],[6068,6069],[6071,6077],[6086,6086],[6089,6099],[6109,6109],[6155,6157],[6313,6313],[6432,6434],[6439,6440],[6450,6450],[6457,6459],[6679,6680],[6912,6915],[6964,6964],[6966,6970],[6972,6972],[6978,6978],[7019,7027],[7616,7626],[7678,7679],[8203,8207],[8234,8238],[8288,8291],[8298,8303],[8400,8431],[12330,12335],[12441,12442],[43014,43014],[43019,43019],[43045,43046],[64286,64286],[65024,65039],[65056,65059],[65279,65279],[65529,65531]],h=[[68097,68099],[68101,68102],[68108,68111],[68152,68154],[68159,68159],[119143,119145],[119155,119170],[119173,119179],[119210,119213],[119362,119364],[917505,917505],[917536,917631],[917760,917999]];let v;c.UnicodeV6=class{constructor(){if(this.version="6",!v){v=new Uint8Array(65536),v.fill(1),v[0]=0,v.fill(0,1,32),v.fill(0,127,160),v.fill(2,4352,4448),v[9001]=2,v[9002]=2,v.fill(2,11904,42192),v[12351]=1,v.fill(2,44032,55204),v.fill(2,63744,64256),v.fill(2,65040,65050),v.fill(2,65072,65136),v.fill(2,65280,65377),v.fill(2,65504,65511);for(let w=0;w<_.length;++w)v.fill(0,_[w][0],_[w][1]+1)}}wcwidth(w){return w<32?0:w<127?1:w<65536?v[w]:(function(A,b){let l,d=0,o=b.length-1;if(A<b[0][0]||A>b[o][1])return!1;for(;o>=d;)if(l=d+o>>1,A>b[l][1])d=l+1;else{if(!(A<b[l][0]))return!0;o=l-1}return!1})(w,h)?0:w>=131072&&w<=196605||w>=196608&&w<=262141?2:1}charProperties(w,A){let b=this.wcwidth(w),l=b===0&&A!==0;if(l){const d=m.UnicodeService.extractWidth(A);d===0?l=!1:d>b&&(b=d)}return m.UnicodeService.createPropertyValue(0,b,l)}}},5981:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.WriteBuffer=void 0;const m=f(8460),_=f(844);class h extends _.Disposable{constructor(w){super(),this._action=w,this._writeBuffer=[],this._callbacks=[],this._pendingData=0,this._bufferOffset=0,this._isSyncWriting=!1,this._syncCalls=0,this._didUserInput=!1,this._onWriteParsed=this.register(new m.EventEmitter),this.onWriteParsed=this._onWriteParsed.event}handleUserInput(){this._didUserInput=!0}writeSync(w,A){if(A!==void 0&&this._syncCalls>A)return void(this._syncCalls=0);if(this._pendingData+=w.length,this._writeBuffer.push(w),this._callbacks.push(void 0),this._syncCalls++,this._isSyncWriting)return;let b;for(this._isSyncWriting=!0;b=this._writeBuffer.shift();){this._action(b);const l=this._callbacks.shift();l&&l()}this._pendingData=0,this._bufferOffset=2147483647,this._isSyncWriting=!1,this._syncCalls=0}write(w,A){if(this._pendingData>5e7)throw new Error("write data discarded, use flow control to avoid losing data");if(!this._writeBuffer.length){if(this._bufferOffset=0,this._didUserInput)return this._didUserInput=!1,this._pendingData+=w.length,this._writeBuffer.push(w),this._callbacks.push(A),void this._innerWrite();setTimeout((()=>this._innerWrite()))}this._pendingData+=w.length,this._writeBuffer.push(w),this._callbacks.push(A)}_innerWrite(w=0,A=!0){const b=w||Date.now();for(;this._writeBuffer.length>this._bufferOffset;){const l=this._writeBuffer[this._bufferOffset],d=this._action(l,A);if(d){const u=g=>Date.now()-b>=12?setTimeout((()=>this._innerWrite(0,g))):this._innerWrite(b,g);return void d.catch((g=>(queueMicrotask((()=>{throw g})),Promise.resolve(!1)))).then(u)}const o=this._callbacks[this._bufferOffset];if(o&&o(),this._bufferOffset++,this._pendingData-=l.length,Date.now()-b>=12)break}this._writeBuffer.length>this._bufferOffset?(this._bufferOffset>50&&(this._writeBuffer=this._writeBuffer.slice(this._bufferOffset),this._callbacks=this._callbacks.slice(this._bufferOffset),this._bufferOffset=0),setTimeout((()=>this._innerWrite()))):(this._writeBuffer.length=0,this._callbacks.length=0,this._pendingData=0,this._bufferOffset=0),this._onWriteParsed.fire()}}c.WriteBuffer=h},5941:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.toRgbString=c.parseColor=void 0;const f=/^([\da-f])\/([\da-f])\/([\da-f])$|^([\da-f]{2})\/([\da-f]{2})\/([\da-f]{2})$|^([\da-f]{3})\/([\da-f]{3})\/([\da-f]{3})$|^([\da-f]{4})\/([\da-f]{4})\/([\da-f]{4})$/,m=/^[\da-f]+$/;function _(h,v){const w=h.toString(16),A=w.length<2?"0"+w:w;switch(v){case 4:return w[0];case 8:return A;case 12:return(A+A).slice(0,3);default:return A+A}}c.parseColor=function(h){if(!h)return;let v=h.toLowerCase();if(v.indexOf("rgb:")===0){v=v.slice(4);const w=f.exec(v);if(w){const A=w[1]?15:w[4]?255:w[7]?4095:65535;return[Math.round(parseInt(w[1]||w[4]||w[7]||w[10],16)/A*255),Math.round(parseInt(w[2]||w[5]||w[8]||w[11],16)/A*255),Math.round(parseInt(w[3]||w[6]||w[9]||w[12],16)/A*255)]}}else if(v.indexOf("#")===0&&(v=v.slice(1),m.exec(v)&&[3,6,9,12].includes(v.length))){const w=v.length/3,A=[0,0,0];for(let b=0;b<3;++b){const l=parseInt(v.slice(w*b,w*b+w),16);A[b]=w===1?l<<4:w===2?l:w===3?l>>4:l>>8}return A}},c.toRgbString=function(h,v=16){const[w,A,b]=h;return`rgb:${_(w,v)}/${_(A,v)}/${_(b,v)}`}},5770:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.PAYLOAD_LIMIT=void 0,c.PAYLOAD_LIMIT=1e7},6351:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.DcsHandler=c.DcsParser=void 0;const m=f(482),_=f(8742),h=f(5770),v=[];c.DcsParser=class{constructor(){this._handlers=Object.create(null),this._active=v,this._ident=0,this._handlerFb=()=>{},this._stack={paused:!1,loopPosition:0,fallThrough:!1}}dispose(){this._handlers=Object.create(null),this._handlerFb=()=>{},this._active=v}registerHandler(A,b){this._handlers[A]===void 0&&(this._handlers[A]=[]);const l=this._handlers[A];return l.push(b),{dispose:()=>{const d=l.indexOf(b);d!==-1&&l.splice(d,1)}}}clearHandler(A){this._handlers[A]&&delete this._handlers[A]}setHandlerFallback(A){this._handlerFb=A}reset(){if(this._active.length)for(let A=this._stack.paused?this._stack.loopPosition-1:this._active.length-1;A>=0;--A)this._active[A].unhook(!1);this._stack.paused=!1,this._active=v,this._ident=0}hook(A,b){if(this.reset(),this._ident=A,this._active=this._handlers[A]||v,this._active.length)for(let l=this._active.length-1;l>=0;l--)this._active[l].hook(b);else this._handlerFb(this._ident,"HOOK",b)}put(A,b,l){if(this._active.length)for(let d=this._active.length-1;d>=0;d--)this._active[d].put(A,b,l);else this._handlerFb(this._ident,"PUT",(0,m.utf32ToString)(A,b,l))}unhook(A,b=!0){if(this._active.length){let l=!1,d=this._active.length-1,o=!1;if(this._stack.paused&&(d=this._stack.loopPosition-1,l=b,o=this._stack.fallThrough,this._stack.paused=!1),!o&&l===!1){for(;d>=0&&(l=this._active[d].unhook(A),l!==!0);d--)if(l instanceof Promise)return this._stack.paused=!0,this._stack.loopPosition=d,this._stack.fallThrough=!1,l;d--}for(;d>=0;d--)if(l=this._active[d].unhook(!1),l instanceof Promise)return this._stack.paused=!0,this._stack.loopPosition=d,this._stack.fallThrough=!0,l}else this._handlerFb(this._ident,"UNHOOK",A);this._active=v,this._ident=0}};const w=new _.Params;w.addParam(0),c.DcsHandler=class{constructor(A){this._handler=A,this._data="",this._params=w,this._hitLimit=!1}hook(A){this._params=A.length>1||A.params[0]?A.clone():w,this._data="",this._hitLimit=!1}put(A,b,l){this._hitLimit||(this._data+=(0,m.utf32ToString)(A,b,l),this._data.length>h.PAYLOAD_LIMIT&&(this._data="",this._hitLimit=!0))}unhook(A){let b=!1;if(this._hitLimit)b=!1;else if(A&&(b=this._handler(this._data,this._params),b instanceof Promise))return b.then((l=>(this._params=w,this._data="",this._hitLimit=!1,l)));return this._params=w,this._data="",this._hitLimit=!1,b}}},2015:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.EscapeSequenceParser=c.VT500_TRANSITION_TABLE=c.TransitionTable=void 0;const m=f(844),_=f(8742),h=f(6242),v=f(6351);class w{constructor(d){this.table=new Uint8Array(d)}setDefault(d,o){this.table.fill(d<<4|o)}add(d,o,u,g){this.table[o<<8|d]=u<<4|g}addMany(d,o,u,g){for(let j=0;j<d.length;j++)this.table[o<<8|d[j]]=u<<4|g}}c.TransitionTable=w;const A=160;c.VT500_TRANSITION_TABLE=(function(){const l=new w(4095),d=Array.apply(null,Array(256)).map(((S,y)=>y)),o=(S,y)=>d.slice(S,y),u=o(32,127),g=o(0,24);g.push(25),g.push.apply(g,o(28,32));const j=o(0,14);let E;for(E in l.setDefault(1,0),l.addMany(u,0,2,0),j)l.addMany([24,26,153,154],E,3,0),l.addMany(o(128,144),E,3,0),l.addMany(o(144,152),E,3,0),l.add(156,E,0,0),l.add(27,E,11,1),l.add(157,E,4,8),l.addMany([152,158,159],E,0,7),l.add(155,E,11,3),l.add(144,E,11,9);return l.addMany(g,0,3,0),l.addMany(g,1,3,1),l.add(127,1,0,1),l.addMany(g,8,0,8),l.addMany(g,3,3,3),l.add(127,3,0,3),l.addMany(g,4,3,4),l.add(127,4,0,4),l.addMany(g,6,3,6),l.addMany(g,5,3,5),l.add(127,5,0,5),l.addMany(g,2,3,2),l.add(127,2,0,2),l.add(93,1,4,8),l.addMany(u,8,5,8),l.add(127,8,5,8),l.addMany([156,27,24,26,7],8,6,0),l.addMany(o(28,32),8,0,8),l.addMany([88,94,95],1,0,7),l.addMany(u,7,0,7),l.addMany(g,7,0,7),l.add(156,7,0,0),l.add(127,7,0,7),l.add(91,1,11,3),l.addMany(o(64,127),3,7,0),l.addMany(o(48,60),3,8,4),l.addMany([60,61,62,63],3,9,4),l.addMany(o(48,60),4,8,4),l.addMany(o(64,127),4,7,0),l.addMany([60,61,62,63],4,0,6),l.addMany(o(32,64),6,0,6),l.add(127,6,0,6),l.addMany(o(64,127),6,0,0),l.addMany(o(32,48),3,9,5),l.addMany(o(32,48),5,9,5),l.addMany(o(48,64),5,0,6),l.addMany(o(64,127),5,7,0),l.addMany(o(32,48),4,9,5),l.addMany(o(32,48),1,9,2),l.addMany(o(32,48),2,9,2),l.addMany(o(48,127),2,10,0),l.addMany(o(48,80),1,10,0),l.addMany(o(81,88),1,10,0),l.addMany([89,90,92],1,10,0),l.addMany(o(96,127),1,10,0),l.add(80,1,11,9),l.addMany(g,9,0,9),l.add(127,9,0,9),l.addMany(o(28,32),9,0,9),l.addMany(o(32,48),9,9,12),l.addMany(o(48,60),9,8,10),l.addMany([60,61,62,63],9,9,10),l.addMany(g,11,0,11),l.addMany(o(32,128),11,0,11),l.addMany(o(28,32),11,0,11),l.addMany(g,10,0,10),l.add(127,10,0,10),l.addMany(o(28,32),10,0,10),l.addMany(o(48,60),10,8,10),l.addMany([60,61,62,63],10,0,11),l.addMany(o(32,48),10,9,12),l.addMany(g,12,0,12),l.add(127,12,0,12),l.addMany(o(28,32),12,0,12),l.addMany(o(32,48),12,9,12),l.addMany(o(48,64),12,0,11),l.addMany(o(64,127),12,12,13),l.addMany(o(64,127),10,12,13),l.addMany(o(64,127),9,12,13),l.addMany(g,13,13,13),l.addMany(u,13,13,13),l.add(127,13,0,13),l.addMany([27,156,24,26],13,14,0),l.add(A,0,2,0),l.add(A,8,5,8),l.add(A,6,0,6),l.add(A,11,0,11),l.add(A,13,13,13),l})();class b extends m.Disposable{constructor(d=c.VT500_TRANSITION_TABLE){super(),this._transitions=d,this._parseStack={state:0,handlers:[],handlerPos:0,transition:0,chunkPos:0},this.initialState=0,this.currentState=this.initialState,this._params=new _.Params,this._params.addParam(0),this._collect=0,this.precedingJoinState=0,this._printHandlerFb=(o,u,g)=>{},this._executeHandlerFb=o=>{},this._csiHandlerFb=(o,u)=>{},this._escHandlerFb=o=>{},this._errorHandlerFb=o=>o,this._printHandler=this._printHandlerFb,this._executeHandlers=Object.create(null),this._csiHandlers=Object.create(null),this._escHandlers=Object.create(null),this.register((0,m.toDisposable)((()=>{this._csiHandlers=Object.create(null),this._executeHandlers=Object.create(null),this._escHandlers=Object.create(null)}))),this._oscParser=this.register(new h.OscParser),this._dcsParser=this.register(new v.DcsParser),this._errorHandler=this._errorHandlerFb,this.registerEscHandler({final:"\\"},(()=>!0))}_identifier(d,o=[64,126]){let u=0;if(d.prefix){if(d.prefix.length>1)throw new Error("only one byte as prefix supported");if(u=d.prefix.charCodeAt(0),u&&60>u||u>63)throw new Error("prefix must be in range 0x3c .. 0x3f")}if(d.intermediates){if(d.intermediates.length>2)throw new Error("only two bytes as intermediates are supported");for(let j=0;j<d.intermediates.length;++j){const E=d.intermediates.charCodeAt(j);if(32>E||E>47)throw new Error("intermediate must be in range 0x20 .. 0x2f");u<<=8,u|=E}}if(d.final.length!==1)throw new Error("final must be a single byte");const g=d.final.charCodeAt(0);if(o[0]>g||g>o[1])throw new Error(`final must be in range ${o[0]} .. ${o[1]}`);return u<<=8,u|=g,u}identToString(d){const o=[];for(;d;)o.push(String.fromCharCode(255&d)),d>>=8;return o.reverse().join("")}setPrintHandler(d){this._printHandler=d}clearPrintHandler(){this._printHandler=this._printHandlerFb}registerEscHandler(d,o){const u=this._identifier(d,[48,126]);this._escHandlers[u]===void 0&&(this._escHandlers[u]=[]);const g=this._escHandlers[u];return g.push(o),{dispose:()=>{const j=g.indexOf(o);j!==-1&&g.splice(j,1)}}}clearEscHandler(d){this._escHandlers[this._identifier(d,[48,126])]&&delete this._escHandlers[this._identifier(d,[48,126])]}setEscHandlerFallback(d){this._escHandlerFb=d}setExecuteHandler(d,o){this._executeHandlers[d.charCodeAt(0)]=o}clearExecuteHandler(d){this._executeHandlers[d.charCodeAt(0)]&&delete this._executeHandlers[d.charCodeAt(0)]}setExecuteHandlerFallback(d){this._executeHandlerFb=d}registerCsiHandler(d,o){const u=this._identifier(d);this._csiHandlers[u]===void 0&&(this._csiHandlers[u]=[]);const g=this._csiHandlers[u];return g.push(o),{dispose:()=>{const j=g.indexOf(o);j!==-1&&g.splice(j,1)}}}clearCsiHandler(d){this._csiHandlers[this._identifier(d)]&&delete this._csiHandlers[this._identifier(d)]}setCsiHandlerFallback(d){this._csiHandlerFb=d}registerDcsHandler(d,o){return this._dcsParser.registerHandler(this._identifier(d),o)}clearDcsHandler(d){this._dcsParser.clearHandler(this._identifier(d))}setDcsHandlerFallback(d){this._dcsParser.setHandlerFallback(d)}registerOscHandler(d,o){return this._oscParser.registerHandler(d,o)}clearOscHandler(d){this._oscParser.clearHandler(d)}setOscHandlerFallback(d){this._oscParser.setHandlerFallback(d)}setErrorHandler(d){this._errorHandler=d}clearErrorHandler(){this._errorHandler=this._errorHandlerFb}reset(){this.currentState=this.initialState,this._oscParser.reset(),this._dcsParser.reset(),this._params.reset(),this._params.addParam(0),this._collect=0,this.precedingJoinState=0,this._parseStack.state!==0&&(this._parseStack.state=2,this._parseStack.handlers=[])}_preserveStack(d,o,u,g,j){this._parseStack.state=d,this._parseStack.handlers=o,this._parseStack.handlerPos=u,this._parseStack.transition=g,this._parseStack.chunkPos=j}parse(d,o,u){let g,j=0,E=0,S=0;if(this._parseStack.state)if(this._parseStack.state===2)this._parseStack.state=0,S=this._parseStack.chunkPos+1;else{if(u===void 0||this._parseStack.state===1)throw this._parseStack.state=1,new Error("improper continuation due to previous async handler, giving up parsing");const y=this._parseStack.handlers;let M=this._parseStack.handlerPos-1;switch(this._parseStack.state){case 3:if(u===!1&&M>-1){for(;M>=0&&(g=y[M](this._params),g!==!0);M--)if(g instanceof Promise)return this._parseStack.handlerPos=M,g}this._parseStack.handlers=[];break;case 4:if(u===!1&&M>-1){for(;M>=0&&(g=y[M](),g!==!0);M--)if(g instanceof Promise)return this._parseStack.handlerPos=M,g}this._parseStack.handlers=[];break;case 6:if(j=d[this._parseStack.chunkPos],g=this._dcsParser.unhook(j!==24&&j!==26,u),g)return g;j===27&&(this._parseStack.transition|=1),this._params.reset(),this._params.addParam(0),this._collect=0;break;case 5:if(j=d[this._parseStack.chunkPos],g=this._oscParser.end(j!==24&&j!==26,u),g)return g;j===27&&(this._parseStack.transition|=1),this._params.reset(),this._params.addParam(0),this._collect=0}this._parseStack.state=0,S=this._parseStack.chunkPos+1,this.precedingJoinState=0,this.currentState=15&this._parseStack.transition}for(let y=S;y<o;++y){switch(j=d[y],E=this._transitions.table[this.currentState<<8|(j<160?j:A)],E>>4){case 2:for(let $=y+1;;++$){if($>=o||(j=d[$])<32||j>126&&j<A){this._printHandler(d,y,$),y=$-1;break}if(++$>=o||(j=d[$])<32||j>126&&j<A){this._printHandler(d,y,$),y=$-1;break}if(++$>=o||(j=d[$])<32||j>126&&j<A){this._printHandler(d,y,$),y=$-1;break}if(++$>=o||(j=d[$])<32||j>126&&j<A){this._printHandler(d,y,$),y=$-1;break}}break;case 3:this._executeHandlers[j]?this._executeHandlers[j]():this._executeHandlerFb(j),this.precedingJoinState=0;break;case 0:break;case 1:if(this._errorHandler({position:y,code:j,currentState:this.currentState,collect:this._collect,params:this._params,abort:!1}).abort)return;break;case 7:const M=this._csiHandlers[this._collect<<8|j];let q=M?M.length-1:-1;for(;q>=0&&(g=M[q](this._params),g!==!0);q--)if(g instanceof Promise)return this._preserveStack(3,M,q,E,y),g;q<0&&this._csiHandlerFb(this._collect<<8|j,this._params),this.precedingJoinState=0;break;case 8:do switch(j){case 59:this._params.addParam(0);break;case 58:this._params.addSubParam(-1);break;default:this._params.addDigit(j-48)}while(++y<o&&(j=d[y])>47&&j<60);y--;break;case 9:this._collect<<=8,this._collect|=j;break;case 10:const W=this._escHandlers[this._collect<<8|j];let G=W?W.length-1:-1;for(;G>=0&&(g=W[G](),g!==!0);G--)if(g instanceof Promise)return this._preserveStack(4,W,G,E,y),g;G<0&&this._escHandlerFb(this._collect<<8|j),this.precedingJoinState=0;break;case 11:this._params.reset(),this._params.addParam(0),this._collect=0;break;case 12:this._dcsParser.hook(this._collect<<8|j,this._params);break;case 13:for(let $=y+1;;++$)if($>=o||(j=d[$])===24||j===26||j===27||j>127&&j<A){this._dcsParser.put(d,y,$),y=$-1;break}break;case 14:if(g=this._dcsParser.unhook(j!==24&&j!==26),g)return this._preserveStack(6,[],0,E,y),g;j===27&&(E|=1),this._params.reset(),this._params.addParam(0),this._collect=0,this.precedingJoinState=0;break;case 4:this._oscParser.start();break;case 5:for(let $=y+1;;$++)if($>=o||(j=d[$])<32||j>127&&j<A){this._oscParser.put(d,y,$),y=$-1;break}break;case 6:if(g=this._oscParser.end(j!==24&&j!==26),g)return this._preserveStack(5,[],0,E,y),g;j===27&&(E|=1),this._params.reset(),this._params.addParam(0),this._collect=0,this.precedingJoinState=0}this.currentState=15&E}}}c.EscapeSequenceParser=b},6242:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.OscHandler=c.OscParser=void 0;const m=f(5770),_=f(482),h=[];c.OscParser=class{constructor(){this._state=0,this._active=h,this._id=-1,this._handlers=Object.create(null),this._handlerFb=()=>{},this._stack={paused:!1,loopPosition:0,fallThrough:!1}}registerHandler(v,w){this._handlers[v]===void 0&&(this._handlers[v]=[]);const A=this._handlers[v];return A.push(w),{dispose:()=>{const b=A.indexOf(w);b!==-1&&A.splice(b,1)}}}clearHandler(v){this._handlers[v]&&delete this._handlers[v]}setHandlerFallback(v){this._handlerFb=v}dispose(){this._handlers=Object.create(null),this._handlerFb=()=>{},this._active=h}reset(){if(this._state===2)for(let v=this._stack.paused?this._stack.loopPosition-1:this._active.length-1;v>=0;--v)this._active[v].end(!1);this._stack.paused=!1,this._active=h,this._id=-1,this._state=0}_start(){if(this._active=this._handlers[this._id]||h,this._active.length)for(let v=this._active.length-1;v>=0;v--)this._active[v].start();else this._handlerFb(this._id,"START")}_put(v,w,A){if(this._active.length)for(let b=this._active.length-1;b>=0;b--)this._active[b].put(v,w,A);else this._handlerFb(this._id,"PUT",(0,_.utf32ToString)(v,w,A))}start(){this.reset(),this._state=1}put(v,w,A){if(this._state!==3){if(this._state===1)for(;w<A;){const b=v[w++];if(b===59){this._state=2,this._start();break}if(b<48||57<b)return void(this._state=3);this._id===-1&&(this._id=0),this._id=10*this._id+b-48}this._state===2&&A-w>0&&this._put(v,w,A)}}end(v,w=!0){if(this._state!==0){if(this._state!==3)if(this._state===1&&this._start(),this._active.length){let A=!1,b=this._active.length-1,l=!1;if(this._stack.paused&&(b=this._stack.loopPosition-1,A=w,l=this._stack.fallThrough,this._stack.paused=!1),!l&&A===!1){for(;b>=0&&(A=this._active[b].end(v),A!==!0);b--)if(A instanceof Promise)return this._stack.paused=!0,this._stack.loopPosition=b,this._stack.fallThrough=!1,A;b--}for(;b>=0;b--)if(A=this._active[b].end(!1),A instanceof Promise)return this._stack.paused=!0,this._stack.loopPosition=b,this._stack.fallThrough=!0,A}else this._handlerFb(this._id,"END",v);this._active=h,this._id=-1,this._state=0}}},c.OscHandler=class{constructor(v){this._handler=v,this._data="",this._hitLimit=!1}start(){this._data="",this._hitLimit=!1}put(v,w,A){this._hitLimit||(this._data+=(0,_.utf32ToString)(v,w,A),this._data.length>m.PAYLOAD_LIMIT&&(this._data="",this._hitLimit=!0))}end(v){let w=!1;if(this._hitLimit)w=!1;else if(v&&(w=this._handler(this._data),w instanceof Promise))return w.then((A=>(this._data="",this._hitLimit=!1,A)));return this._data="",this._hitLimit=!1,w}}},8742:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Params=void 0;const f=2147483647;class m{static fromArray(h){const v=new m;if(!h.length)return v;for(let w=Array.isArray(h[0])?1:0;w<h.length;++w){const A=h[w];if(Array.isArray(A))for(let b=0;b<A.length;++b)v.addSubParam(A[b]);else v.addParam(A)}return v}constructor(h=32,v=32){if(this.maxLength=h,this.maxSubParamsLength=v,v>256)throw new Error("maxSubParamsLength must not be greater than 256");this.params=new Int32Array(h),this.length=0,this._subParams=new Int32Array(v),this._subParamsLength=0,this._subParamsIdx=new Uint16Array(h),this._rejectDigits=!1,this._rejectSubDigits=!1,this._digitIsSub=!1}clone(){const h=new m(this.maxLength,this.maxSubParamsLength);return h.params.set(this.params),h.length=this.length,h._subParams.set(this._subParams),h._subParamsLength=this._subParamsLength,h._subParamsIdx.set(this._subParamsIdx),h._rejectDigits=this._rejectDigits,h._rejectSubDigits=this._rejectSubDigits,h._digitIsSub=this._digitIsSub,h}toArray(){const h=[];for(let v=0;v<this.length;++v){h.push(this.params[v]);const w=this._subParamsIdx[v]>>8,A=255&this._subParamsIdx[v];A-w>0&&h.push(Array.prototype.slice.call(this._subParams,w,A))}return h}reset(){this.length=0,this._subParamsLength=0,this._rejectDigits=!1,this._rejectSubDigits=!1,this._digitIsSub=!1}addParam(h){if(this._digitIsSub=!1,this.length>=this.maxLength)this._rejectDigits=!0;else{if(h<-1)throw new Error("values lesser than -1 are not allowed");this._subParamsIdx[this.length]=this._subParamsLength<<8|this._subParamsLength,this.params[this.length++]=h>f?f:h}}addSubParam(h){if(this._digitIsSub=!0,this.length)if(this._rejectDigits||this._subParamsLength>=this.maxSubParamsLength)this._rejectSubDigits=!0;else{if(h<-1)throw new Error("values lesser than -1 are not allowed");this._subParams[this._subParamsLength++]=h>f?f:h,this._subParamsIdx[this.length-1]++}}hasSubParams(h){return(255&this._subParamsIdx[h])-(this._subParamsIdx[h]>>8)>0}getSubParams(h){const v=this._subParamsIdx[h]>>8,w=255&this._subParamsIdx[h];return w-v>0?this._subParams.subarray(v,w):null}getSubParamsAll(){const h={};for(let v=0;v<this.length;++v){const w=this._subParamsIdx[v]>>8,A=255&this._subParamsIdx[v];A-w>0&&(h[v]=this._subParams.slice(w,A))}return h}addDigit(h){let v;if(this._rejectDigits||!(v=this._digitIsSub?this._subParamsLength:this.length)||this._digitIsSub&&this._rejectSubDigits)return;const w=this._digitIsSub?this._subParams:this.params,A=w[v-1];w[v-1]=~A?Math.min(10*A+h,f):h}}c.Params=m},5741:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.AddonManager=void 0,c.AddonManager=class{constructor(){this._addons=[]}dispose(){for(let f=this._addons.length-1;f>=0;f--)this._addons[f].instance.dispose()}loadAddon(f,m){const _={instance:m,dispose:m.dispose,isDisposed:!1};this._addons.push(_),m.dispose=()=>this._wrappedAddonDispose(_),m.activate(f)}_wrappedAddonDispose(f){if(f.isDisposed)return;let m=-1;for(let _=0;_<this._addons.length;_++)if(this._addons[_]===f){m=_;break}if(m===-1)throw new Error("Could not dispose an addon that has not been loaded");f.isDisposed=!0,f.dispose.apply(f.instance),this._addons.splice(m,1)}}},8771:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferApiView=void 0;const m=f(3785),_=f(511);c.BufferApiView=class{constructor(h,v){this._buffer=h,this.type=v}init(h){return this._buffer=h,this}get cursorY(){return this._buffer.y}get cursorX(){return this._buffer.x}get viewportY(){return this._buffer.ydisp}get baseY(){return this._buffer.ybase}get length(){return this._buffer.lines.length}getLine(h){const v=this._buffer.lines.get(h);if(v)return new m.BufferLineApiView(v)}getNullCell(){return new _.CellData}}},3785:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferLineApiView=void 0;const m=f(511);c.BufferLineApiView=class{constructor(_){this._line=_}get isWrapped(){return this._line.isWrapped}get length(){return this._line.length}getCell(_,h){if(!(_<0||_>=this._line.length))return h?(this._line.loadCell(_,h),h):this._line.loadCell(_,new m.CellData)}translateToString(_,h,v){return this._line.translateToString(_,h,v)}}},8285:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferNamespaceApi=void 0;const m=f(8771),_=f(8460),h=f(844);class v extends h.Disposable{constructor(A){super(),this._core=A,this._onBufferChange=this.register(new _.EventEmitter),this.onBufferChange=this._onBufferChange.event,this._normal=new m.BufferApiView(this._core.buffers.normal,"normal"),this._alternate=new m.BufferApiView(this._core.buffers.alt,"alternate"),this._core.buffers.onBufferActivate((()=>this._onBufferChange.fire(this.active)))}get active(){if(this._core.buffers.active===this._core.buffers.normal)return this.normal;if(this._core.buffers.active===this._core.buffers.alt)return this.alternate;throw new Error("Active buffer is neither normal nor alternate")}get normal(){return this._normal.init(this._core.buffers.normal)}get alternate(){return this._alternate.init(this._core.buffers.alt)}}c.BufferNamespaceApi=v},7975:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ParserApi=void 0,c.ParserApi=class{constructor(f){this._core=f}registerCsiHandler(f,m){return this._core.registerCsiHandler(f,(_=>m(_.toArray())))}addCsiHandler(f,m){return this.registerCsiHandler(f,m)}registerDcsHandler(f,m){return this._core.registerDcsHandler(f,((_,h)=>m(_,h.toArray())))}addDcsHandler(f,m){return this.registerDcsHandler(f,m)}registerEscHandler(f,m){return this._core.registerEscHandler(f,m)}addEscHandler(f,m){return this.registerEscHandler(f,m)}registerOscHandler(f,m){return this._core.registerOscHandler(f,m)}addOscHandler(f,m){return this.registerOscHandler(f,m)}}},7090:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.UnicodeApi=void 0,c.UnicodeApi=class{constructor(f){this._core=f}register(f){this._core.unicodeService.register(f)}get versions(){return this._core.unicodeService.versions}get activeVersion(){return this._core.unicodeService.activeVersion}set activeVersion(f){this._core.unicodeService.activeVersion=f}}},744:function(z,c,f){var m=this&&this.__decorate||function(l,d,o,u){var g,j=arguments.length,E=j<3?d:u===null?u=Object.getOwnPropertyDescriptor(d,o):u;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")E=Reflect.decorate(l,d,o,u);else for(var S=l.length-1;S>=0;S--)(g=l[S])&&(E=(j<3?g(E):j>3?g(d,o,E):g(d,o))||E);return j>3&&E&&Object.defineProperty(d,o,E),E},_=this&&this.__param||function(l,d){return function(o,u){d(o,u,l)}};Object.defineProperty(c,"__esModule",{value:!0}),c.BufferService=c.MINIMUM_ROWS=c.MINIMUM_COLS=void 0;const h=f(8460),v=f(844),w=f(5295),A=f(2585);c.MINIMUM_COLS=2,c.MINIMUM_ROWS=1;let b=c.BufferService=class extends v.Disposable{get buffer(){return this.buffers.active}constructor(l){super(),this.isUserScrolling=!1,this._onResize=this.register(new h.EventEmitter),this.onResize=this._onResize.event,this._onScroll=this.register(new h.EventEmitter),this.onScroll=this._onScroll.event,this.cols=Math.max(l.rawOptions.cols||0,c.MINIMUM_COLS),this.rows=Math.max(l.rawOptions.rows||0,c.MINIMUM_ROWS),this.buffers=this.register(new w.BufferSet(l,this))}resize(l,d){this.cols=l,this.rows=d,this.buffers.resize(l,d),this._onResize.fire({cols:l,rows:d})}reset(){this.buffers.reset(),this.isUserScrolling=!1}scroll(l,d=!1){const o=this.buffer;let u;u=this._cachedBlankLine,u&&u.length===this.cols&&u.getFg(0)===l.fg&&u.getBg(0)===l.bg||(u=o.getBlankLine(l,d),this._cachedBlankLine=u),u.isWrapped=d;const g=o.ybase+o.scrollTop,j=o.ybase+o.scrollBottom;if(o.scrollTop===0){const E=o.lines.isFull;j===o.lines.length-1?E?o.lines.recycle().copyFrom(u):o.lines.push(u.clone()):o.lines.splice(j+1,0,u.clone()),E?this.isUserScrolling&&(o.ydisp=Math.max(o.ydisp-1,0)):(o.ybase++,this.isUserScrolling||o.ydisp++)}else{const E=j-g+1;o.lines.shiftElements(g+1,E-1,-1),o.lines.set(j,u.clone())}this.isUserScrolling||(o.ydisp=o.ybase),this._onScroll.fire(o.ydisp)}scrollLines(l,d,o){const u=this.buffer;if(l<0){if(u.ydisp===0)return;this.isUserScrolling=!0}else l+u.ydisp>=u.ybase&&(this.isUserScrolling=!1);const g=u.ydisp;u.ydisp=Math.max(Math.min(u.ydisp+l,u.ybase),0),g!==u.ydisp&&(d||this._onScroll.fire(u.ydisp))}};c.BufferService=b=m([_(0,A.IOptionsService)],b)},7994:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CharsetService=void 0,c.CharsetService=class{constructor(){this.glevel=0,this._charsets=[]}reset(){this.charset=void 0,this._charsets=[],this.glevel=0}setgLevel(f){this.glevel=f,this.charset=this._charsets[f]}setgCharset(f,m){this._charsets[f]=m,this.glevel===f&&(this.charset=m)}}},1753:function(z,c,f){var m=this&&this.__decorate||function(u,g,j,E){var S,y=arguments.length,M=y<3?g:E===null?E=Object.getOwnPropertyDescriptor(g,j):E;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")M=Reflect.decorate(u,g,j,E);else for(var q=u.length-1;q>=0;q--)(S=u[q])&&(M=(y<3?S(M):y>3?S(g,j,M):S(g,j))||M);return y>3&&M&&Object.defineProperty(g,j,M),M},_=this&&this.__param||function(u,g){return function(j,E){g(j,E,u)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CoreMouseService=void 0;const h=f(2585),v=f(8460),w=f(844),A={NONE:{events:0,restrict:()=>!1},X10:{events:1,restrict:u=>u.button!==4&&u.action===1&&(u.ctrl=!1,u.alt=!1,u.shift=!1,!0)},VT200:{events:19,restrict:u=>u.action!==32},DRAG:{events:23,restrict:u=>u.action!==32||u.button!==3},ANY:{events:31,restrict:u=>!0}};function b(u,g){let j=(u.ctrl?16:0)|(u.shift?4:0)|(u.alt?8:0);return u.button===4?(j|=64,j|=u.action):(j|=3&u.button,4&u.button&&(j|=64),8&u.button&&(j|=128),u.action===32?j|=32:u.action!==0||g||(j|=3)),j}const l=String.fromCharCode,d={DEFAULT:u=>{const g=[b(u,!1)+32,u.col+32,u.row+32];return g[0]>255||g[1]>255||g[2]>255?"":`\x1B[M${l(g[0])}${l(g[1])}${l(g[2])}`},SGR:u=>{const g=u.action===0&&u.button!==4?"m":"M";return`\x1B[<${b(u,!0)};${u.col};${u.row}${g}`},SGR_PIXELS:u=>{const g=u.action===0&&u.button!==4?"m":"M";return`\x1B[<${b(u,!0)};${u.x};${u.y}${g}`}};let o=c.CoreMouseService=class extends w.Disposable{constructor(u,g){super(),this._bufferService=u,this._coreService=g,this._protocols={},this._encodings={},this._activeProtocol="",this._activeEncoding="",this._lastEvent=null,this._onProtocolChange=this.register(new v.EventEmitter),this.onProtocolChange=this._onProtocolChange.event;for(const j of Object.keys(A))this.addProtocol(j,A[j]);for(const j of Object.keys(d))this.addEncoding(j,d[j]);this.reset()}addProtocol(u,g){this._protocols[u]=g}addEncoding(u,g){this._encodings[u]=g}get activeProtocol(){return this._activeProtocol}get areMouseEventsActive(){return this._protocols[this._activeProtocol].events!==0}set activeProtocol(u){if(!this._protocols[u])throw new Error(`unknown protocol "${u}"`);this._activeProtocol=u,this._onProtocolChange.fire(this._protocols[u].events)}get activeEncoding(){return this._activeEncoding}set activeEncoding(u){if(!this._encodings[u])throw new Error(`unknown encoding "${u}"`);this._activeEncoding=u}reset(){this.activeProtocol="NONE",this.activeEncoding="DEFAULT",this._lastEvent=null}triggerMouseEvent(u){if(u.col<0||u.col>=this._bufferService.cols||u.row<0||u.row>=this._bufferService.rows||u.button===4&&u.action===32||u.button===3&&u.action!==32||u.button!==4&&(u.action===2||u.action===3)||(u.col++,u.row++,u.action===32&&this._lastEvent&&this._equalEvents(this._lastEvent,u,this._activeEncoding==="SGR_PIXELS"))||!this._protocols[this._activeProtocol].restrict(u))return!1;const g=this._encodings[this._activeEncoding](u);return g&&(this._activeEncoding==="DEFAULT"?this._coreService.triggerBinaryEvent(g):this._coreService.triggerDataEvent(g,!0)),this._lastEvent=u,!0}explainEvents(u){return{down:!!(1&u),up:!!(2&u),drag:!!(4&u),move:!!(8&u),wheel:!!(16&u)}}_equalEvents(u,g,j){if(j){if(u.x!==g.x||u.y!==g.y)return!1}else if(u.col!==g.col||u.row!==g.row)return!1;return u.button===g.button&&u.action===g.action&&u.ctrl===g.ctrl&&u.alt===g.alt&&u.shift===g.shift}};c.CoreMouseService=o=m([_(0,h.IBufferService),_(1,h.ICoreService)],o)},6975:function(z,c,f){var m=this&&this.__decorate||function(o,u,g,j){var E,S=arguments.length,y=S<3?u:j===null?j=Object.getOwnPropertyDescriptor(u,g):j;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")y=Reflect.decorate(o,u,g,j);else for(var M=o.length-1;M>=0;M--)(E=o[M])&&(y=(S<3?E(y):S>3?E(u,g,y):E(u,g))||y);return S>3&&y&&Object.defineProperty(u,g,y),y},_=this&&this.__param||function(o,u){return function(g,j){u(g,j,o)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CoreService=void 0;const h=f(1439),v=f(8460),w=f(844),A=f(2585),b=Object.freeze({insertMode:!1}),l=Object.freeze({applicationCursorKeys:!1,applicationKeypad:!1,bracketedPasteMode:!1,origin:!1,reverseWraparound:!1,sendFocus:!1,wraparound:!0});let d=c.CoreService=class extends w.Disposable{constructor(o,u,g){super(),this._bufferService=o,this._logService=u,this._optionsService=g,this.isCursorInitialized=!1,this.isCursorHidden=!1,this._onData=this.register(new v.EventEmitter),this.onData=this._onData.event,this._onUserInput=this.register(new v.EventEmitter),this.onUserInput=this._onUserInput.event,this._onBinary=this.register(new v.EventEmitter),this.onBinary=this._onBinary.event,this._onRequestScrollToBottom=this.register(new v.EventEmitter),this.onRequestScrollToBottom=this._onRequestScrollToBottom.event,this.modes=(0,h.clone)(b),this.decPrivateModes=(0,h.clone)(l)}reset(){this.modes=(0,h.clone)(b),this.decPrivateModes=(0,h.clone)(l)}triggerDataEvent(o,u=!1){if(this._optionsService.rawOptions.disableStdin)return;const g=this._bufferService.buffer;u&&this._optionsService.rawOptions.scrollOnUserInput&&g.ybase!==g.ydisp&&this._onRequestScrollToBottom.fire(),u&&this._onUserInput.fire(),this._logService.debug(`sending data "${o}"`,(()=>o.split("").map((j=>j.charCodeAt(0))))),this._onData.fire(o)}triggerBinaryEvent(o){this._optionsService.rawOptions.disableStdin||(this._logService.debug(`sending binary "${o}"`,(()=>o.split("").map((u=>u.charCodeAt(0))))),this._onBinary.fire(o))}};c.CoreService=d=m([_(0,A.IBufferService),_(1,A.ILogService),_(2,A.IOptionsService)],d)},9074:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.DecorationService=void 0;const m=f(8055),_=f(8460),h=f(844),v=f(6106);let w=0,A=0;class b extends h.Disposable{get decorations(){return this._decorations.values()}constructor(){super(),this._decorations=new v.SortedList((o=>o==null?void 0:o.marker.line)),this._onDecorationRegistered=this.register(new _.EventEmitter),this.onDecorationRegistered=this._onDecorationRegistered.event,this._onDecorationRemoved=this.register(new _.EventEmitter),this.onDecorationRemoved=this._onDecorationRemoved.event,this.register((0,h.toDisposable)((()=>this.reset())))}registerDecoration(o){if(o.marker.isDisposed)return;const u=new l(o);if(u){const g=u.marker.onDispose((()=>u.dispose()));u.onDispose((()=>{u&&(this._decorations.delete(u)&&this._onDecorationRemoved.fire(u),g.dispose())})),this._decorations.insert(u),this._onDecorationRegistered.fire(u)}return u}reset(){for(const o of this._decorations.values())o.dispose();this._decorations.clear()}*getDecorationsAtCell(o,u,g){let j=0,E=0;for(const S of this._decorations.getKeyIterator(u))j=S.options.x??0,E=j+(S.options.width??1),o>=j&&o<E&&(!g||(S.options.layer??"bottom")===g)&&(yield S)}forEachDecorationAtCell(o,u,g,j){this._decorations.forEachByKey(u,(E=>{w=E.options.x??0,A=w+(E.options.width??1),o>=w&&o<A&&(!g||(E.options.layer??"bottom")===g)&&j(E)}))}}c.DecorationService=b;class l extends h.Disposable{get isDisposed(){return this._isDisposed}get backgroundColorRGB(){return this._cachedBg===null&&(this.options.backgroundColor?this._cachedBg=m.css.toColor(this.options.backgroundColor):this._cachedBg=void 0),this._cachedBg}get foregroundColorRGB(){return this._cachedFg===null&&(this.options.foregroundColor?this._cachedFg=m.css.toColor(this.options.foregroundColor):this._cachedFg=void 0),this._cachedFg}constructor(o){super(),this.options=o,this.onRenderEmitter=this.register(new _.EventEmitter),this.onRender=this.onRenderEmitter.event,this._onDispose=this.register(new _.EventEmitter),this.onDispose=this._onDispose.event,this._cachedBg=null,this._cachedFg=null,this.marker=o.marker,this.options.overviewRulerOptions&&!this.options.overviewRulerOptions.position&&(this.options.overviewRulerOptions.position="full")}dispose(){this._onDispose.fire(),super.dispose()}}},4348:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.InstantiationService=c.ServiceCollection=void 0;const m=f(2585),_=f(8343);class h{constructor(...w){this._entries=new Map;for(const[A,b]of w)this.set(A,b)}set(w,A){const b=this._entries.get(w);return this._entries.set(w,A),b}forEach(w){for(const[A,b]of this._entries.entries())w(A,b)}has(w){return this._entries.has(w)}get(w){return this._entries.get(w)}}c.ServiceCollection=h,c.InstantiationService=class{constructor(){this._services=new h,this._services.set(m.IInstantiationService,this)}setService(v,w){this._services.set(v,w)}getService(v){return this._services.get(v)}createInstance(v,...w){const A=(0,_.getServiceDependencies)(v).sort(((d,o)=>d.index-o.index)),b=[];for(const d of A){const o=this._services.get(d.id);if(!o)throw new Error(`[createInstance] ${v.name} depends on UNKNOWN service ${d.id}.`);b.push(o)}const l=A.length>0?A[0].index:w.length;if(w.length!==l)throw new Error(`[createInstance] First service dependency of ${v.name} at position ${l+1} conflicts with ${w.length} static arguments`);return new v(...w,...b)}}},7866:function(z,c,f){var m=this&&this.__decorate||function(l,d,o,u){var g,j=arguments.length,E=j<3?d:u===null?u=Object.getOwnPropertyDescriptor(d,o):u;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")E=Reflect.decorate(l,d,o,u);else for(var S=l.length-1;S>=0;S--)(g=l[S])&&(E=(j<3?g(E):j>3?g(d,o,E):g(d,o))||E);return j>3&&E&&Object.defineProperty(d,o,E),E},_=this&&this.__param||function(l,d){return function(o,u){d(o,u,l)}};Object.defineProperty(c,"__esModule",{value:!0}),c.traceCall=c.setTraceLogger=c.LogService=void 0;const h=f(844),v=f(2585),w={trace:v.LogLevelEnum.TRACE,debug:v.LogLevelEnum.DEBUG,info:v.LogLevelEnum.INFO,warn:v.LogLevelEnum.WARN,error:v.LogLevelEnum.ERROR,off:v.LogLevelEnum.OFF};let A,b=c.LogService=class extends h.Disposable{get logLevel(){return this._logLevel}constructor(l){super(),this._optionsService=l,this._logLevel=v.LogLevelEnum.OFF,this._updateLogLevel(),this.register(this._optionsService.onSpecificOptionChange("logLevel",(()=>this._updateLogLevel()))),A=this}_updateLogLevel(){this._logLevel=w[this._optionsService.rawOptions.logLevel]}_evalLazyOptionalParams(l){for(let d=0;d<l.length;d++)typeof l[d]=="function"&&(l[d]=l[d]())}_log(l,d,o){this._evalLazyOptionalParams(o),l.call(console,(this._optionsService.options.logger?"":"xterm.js: ")+d,...o)}trace(l,...d){var o;this._logLevel<=v.LogLevelEnum.TRACE&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.trace.bind(this._optionsService.options.logger))??console.log,l,d)}debug(l,...d){var o;this._logLevel<=v.LogLevelEnum.DEBUG&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.debug.bind(this._optionsService.options.logger))??console.log,l,d)}info(l,...d){var o;this._logLevel<=v.LogLevelEnum.INFO&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.info.bind(this._optionsService.options.logger))??console.info,l,d)}warn(l,...d){var o;this._logLevel<=v.LogLevelEnum.WARN&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.warn.bind(this._optionsService.options.logger))??console.warn,l,d)}error(l,...d){var o;this._logLevel<=v.LogLevelEnum.ERROR&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.error.bind(this._optionsService.options.logger))??console.error,l,d)}};c.LogService=b=m([_(0,v.IOptionsService)],b),c.setTraceLogger=function(l){A=l},c.traceCall=function(l,d,o){if(typeof o.value!="function")throw new Error("not supported");const u=o.value;o.value=function(...g){if(A.logLevel!==v.LogLevelEnum.TRACE)return u.apply(this,g);A.trace(`GlyphRenderer#${u.name}(${g.map((E=>JSON.stringify(E))).join(", ")})`);const j=u.apply(this,g);return A.trace(`GlyphRenderer#${u.name} return`,j),j}}},7302:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.OptionsService=c.DEFAULT_OPTIONS=void 0;const m=f(8460),_=f(844),h=f(6114);c.DEFAULT_OPTIONS={cols:80,rows:24,cursorBlink:!1,cursorStyle:"block",cursorWidth:1,cursorInactiveStyle:"outline",customGlyphs:!0,drawBoldTextInBrightColors:!0,documentOverride:null,fastScrollModifier:"alt",fastScrollSensitivity:5,fontFamily:"courier-new, courier, monospace",fontSize:15,fontWeight:"normal",fontWeightBold:"bold",ignoreBracketedPasteMode:!1,lineHeight:1,letterSpacing:0,linkHandler:null,logLevel:"info",logger:null,scrollback:1e3,scrollOnUserInput:!0,scrollSensitivity:1,screenReaderMode:!1,smoothScrollDuration:0,macOptionIsMeta:!1,macOptionClickForcesSelection:!1,minimumContrastRatio:1,disableStdin:!1,allowProposedApi:!1,allowTransparency:!1,tabStopWidth:8,theme:{},rescaleOverlappingGlyphs:!1,rightClickSelectsWord:h.isMac,windowOptions:{},windowsMode:!1,windowsPty:{},wordSeparator:" ()[]{}',\"`",altClickMovesCursor:!0,convertEol:!1,termName:"xterm",cancelEvents:!1,overviewRulerWidth:0};const v=["normal","bold","100","200","300","400","500","600","700","800","900"];class w extends _.Disposable{constructor(b){super(),this._onOptionChange=this.register(new m.EventEmitter),this.onOptionChange=this._onOptionChange.event;const l={...c.DEFAULT_OPTIONS};for(const d in b)if(d in l)try{const o=b[d];l[d]=this._sanitizeAndValidateOption(d,o)}catch(o){console.error(o)}this.rawOptions=l,this.options={...l},this._setupOptions(),this.register((0,_.toDisposable)((()=>{this.rawOptions.linkHandler=null,this.rawOptions.documentOverride=null})))}onSpecificOptionChange(b,l){return this.onOptionChange((d=>{d===b&&l(this.rawOptions[b])}))}onMultipleOptionChange(b,l){return this.onOptionChange((d=>{b.indexOf(d)!==-1&&l()}))}_setupOptions(){const b=d=>{if(!(d in c.DEFAULT_OPTIONS))throw new Error(`No option with key "${d}"`);return this.rawOptions[d]},l=(d,o)=>{if(!(d in c.DEFAULT_OPTIONS))throw new Error(`No option with key "${d}"`);o=this._sanitizeAndValidateOption(d,o),this.rawOptions[d]!==o&&(this.rawOptions[d]=o,this._onOptionChange.fire(d))};for(const d in this.rawOptions){const o={get:b.bind(this,d),set:l.bind(this,d)};Object.defineProperty(this.options,d,o)}}_sanitizeAndValidateOption(b,l){switch(b){case"cursorStyle":if(l||(l=c.DEFAULT_OPTIONS[b]),!(function(d){return d==="block"||d==="underline"||d==="bar"})(l))throw new Error(`"${l}" is not a valid value for ${b}`);break;case"wordSeparator":l||(l=c.DEFAULT_OPTIONS[b]);break;case"fontWeight":case"fontWeightBold":if(typeof l=="number"&&1<=l&&l<=1e3)break;l=v.includes(l)?l:c.DEFAULT_OPTIONS[b];break;case"cursorWidth":l=Math.floor(l);case"lineHeight":case"tabStopWidth":if(l<1)throw new Error(`${b} cannot be less than 1, value: ${l}`);break;case"minimumContrastRatio":l=Math.max(1,Math.min(21,Math.round(10*l)/10));break;case"scrollback":if((l=Math.min(l,4294967295))<0)throw new Error(`${b} cannot be less than 0, value: ${l}`);break;case"fastScrollSensitivity":case"scrollSensitivity":if(l<=0)throw new Error(`${b} cannot be less than or equal to 0, value: ${l}`);break;case"rows":case"cols":if(!l&&l!==0)throw new Error(`${b} must be numeric, value: ${l}`);break;case"windowsPty":l=l??{}}return l}}c.OptionsService=w},2660:function(z,c,f){var m=this&&this.__decorate||function(w,A,b,l){var d,o=arguments.length,u=o<3?A:l===null?l=Object.getOwnPropertyDescriptor(A,b):l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")u=Reflect.decorate(w,A,b,l);else for(var g=w.length-1;g>=0;g--)(d=w[g])&&(u=(o<3?d(u):o>3?d(A,b,u):d(A,b))||u);return o>3&&u&&Object.defineProperty(A,b,u),u},_=this&&this.__param||function(w,A){return function(b,l){A(b,l,w)}};Object.defineProperty(c,"__esModule",{value:!0}),c.OscLinkService=void 0;const h=f(2585);let v=c.OscLinkService=class{constructor(w){this._bufferService=w,this._nextId=1,this._entriesWithId=new Map,this._dataByLinkId=new Map}registerLink(w){const A=this._bufferService.buffer;if(w.id===void 0){const g=A.addMarker(A.ybase+A.y),j={data:w,id:this._nextId++,lines:[g]};return g.onDispose((()=>this._removeMarkerFromLink(j,g))),this._dataByLinkId.set(j.id,j),j.id}const b=w,l=this._getEntryIdKey(b),d=this._entriesWithId.get(l);if(d)return this.addLineToLink(d.id,A.ybase+A.y),d.id;const o=A.addMarker(A.ybase+A.y),u={id:this._nextId++,key:this._getEntryIdKey(b),data:b,lines:[o]};return o.onDispose((()=>this._removeMarkerFromLink(u,o))),this._entriesWithId.set(u.key,u),this._dataByLinkId.set(u.id,u),u.id}addLineToLink(w,A){const b=this._dataByLinkId.get(w);if(b&&b.lines.every((l=>l.line!==A))){const l=this._bufferService.buffer.addMarker(A);b.lines.push(l),l.onDispose((()=>this._removeMarkerFromLink(b,l)))}}getLinkData(w){var A;return(A=this._dataByLinkId.get(w))==null?void 0:A.data}_getEntryIdKey(w){return`${w.id};;${w.uri}`}_removeMarkerFromLink(w,A){const b=w.lines.indexOf(A);b!==-1&&(w.lines.splice(b,1),w.lines.length===0&&(w.data.id!==void 0&&this._entriesWithId.delete(w.key),this._dataByLinkId.delete(w.id)))}};c.OscLinkService=v=m([_(0,h.IBufferService)],v)},8343:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.createDecorator=c.getServiceDependencies=c.serviceRegistry=void 0;const f="di$target",m="di$dependencies";c.serviceRegistry=new Map,c.getServiceDependencies=function(_){return _[m]||[]},c.createDecorator=function(_){if(c.serviceRegistry.has(_))return c.serviceRegistry.get(_);const h=function(v,w,A){if(arguments.length!==3)throw new Error("@IServiceName-decorator can only be used to decorate a parameter");(function(b,l,d){l[f]===l?l[m].push({id:b,index:d}):(l[m]=[{id:b,index:d}],l[f]=l)})(h,v,A)};return h.toString=()=>_,c.serviceRegistry.set(_,h),h}},2585:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.IDecorationService=c.IUnicodeService=c.IOscLinkService=c.IOptionsService=c.ILogService=c.LogLevelEnum=c.IInstantiationService=c.ICharsetService=c.ICoreService=c.ICoreMouseService=c.IBufferService=void 0;const m=f(8343);var _;c.IBufferService=(0,m.createDecorator)("BufferService"),c.ICoreMouseService=(0,m.createDecorator)("CoreMouseService"),c.ICoreService=(0,m.createDecorator)("CoreService"),c.ICharsetService=(0,m.createDecorator)("CharsetService"),c.IInstantiationService=(0,m.createDecorator)("InstantiationService"),(function(h){h[h.TRACE=0]="TRACE",h[h.DEBUG=1]="DEBUG",h[h.INFO=2]="INFO",h[h.WARN=3]="WARN",h[h.ERROR=4]="ERROR",h[h.OFF=5]="OFF"})(_||(c.LogLevelEnum=_={})),c.ILogService=(0,m.createDecorator)("LogService"),c.IOptionsService=(0,m.createDecorator)("OptionsService"),c.IOscLinkService=(0,m.createDecorator)("OscLinkService"),c.IUnicodeService=(0,m.createDecorator)("UnicodeService"),c.IDecorationService=(0,m.createDecorator)("DecorationService")},1480:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.UnicodeService=void 0;const m=f(8460),_=f(225);class h{static extractShouldJoin(w){return(1&w)!=0}static extractWidth(w){return w>>1&3}static extractCharKind(w){return w>>3}static createPropertyValue(w,A,b=!1){return(16777215&w)<<3|(3&A)<<1|(b?1:0)}constructor(){this._providers=Object.create(null),this._active="",this._onChange=new m.EventEmitter,this.onChange=this._onChange.event;const w=new _.UnicodeV6;this.register(w),this._active=w.version,this._activeProvider=w}dispose(){this._onChange.dispose()}get versions(){return Object.keys(this._providers)}get activeVersion(){return this._active}set activeVersion(w){if(!this._providers[w])throw new Error(`unknown Unicode version "${w}"`);this._active=w,this._activeProvider=this._providers[w],this._onChange.fire(w)}register(w){this._providers[w.version]=w}wcwidth(w){return this._activeProvider.wcwidth(w)}getStringCellWidth(w){let A=0,b=0;const l=w.length;for(let d=0;d<l;++d){let o=w.charCodeAt(d);if(55296<=o&&o<=56319){if(++d>=l)return A+this.wcwidth(o);const j=w.charCodeAt(d);56320<=j&&j<=57343?o=1024*(o-55296)+j-56320+65536:A+=this.wcwidth(j)}const u=this.charProperties(o,b);let g=h.extractWidth(u);h.extractShouldJoin(u)&&(g-=h.extractWidth(b)),A+=g,b=u}return A}charProperties(w,A){return this._activeProvider.charProperties(w,A)}}c.UnicodeService=h}},k={};function B(z){var c=k[z];if(c!==void 0)return c.exports;var f=k[z]={exports:{}};return D[z].call(f.exports,f,f.exports,B),f.exports}var I={};return(()=>{var z=I;Object.defineProperty(z,"__esModule",{value:!0}),z.Terminal=void 0;const c=B(9042),f=B(3236),m=B(844),_=B(5741),h=B(8285),v=B(7975),w=B(7090),A=["cols","rows"];class b extends m.Disposable{constructor(d){super(),this._core=this.register(new f.Terminal(d)),this._addonManager=this.register(new _.AddonManager),this._publicOptions={...this._core.options};const o=g=>this._core.options[g],u=(g,j)=>{this._checkReadonlyOptions(g),this._core.options[g]=j};for(const g in this._core.options){const j={get:o.bind(this,g),set:u.bind(this,g)};Object.defineProperty(this._publicOptions,g,j)}}_checkReadonlyOptions(d){if(A.includes(d))throw new Error(`Option "${d}" can only be set in the constructor`)}_checkProposedApi(){if(!this._core.optionsService.rawOptions.allowProposedApi)throw new Error("You must set the allowProposedApi option to true to use proposed API")}get onBell(){return this._core.onBell}get onBinary(){return this._core.onBinary}get onCursorMove(){return this._core.onCursorMove}get onData(){return this._core.onData}get onKey(){return this._core.onKey}get onLineFeed(){return this._core.onLineFeed}get onRender(){return this._core.onRender}get onResize(){return this._core.onResize}get onScroll(){return this._core.onScroll}get onSelectionChange(){return this._core.onSelectionChange}get onTitleChange(){return this._core.onTitleChange}get onWriteParsed(){return this._core.onWriteParsed}get element(){return this._core.element}get parser(){return this._parser||(this._parser=new v.ParserApi(this._core)),this._parser}get unicode(){return this._checkProposedApi(),new w.UnicodeApi(this._core)}get textarea(){return this._core.textarea}get rows(){return this._core.rows}get cols(){return this._core.cols}get buffer(){return this._buffer||(this._buffer=this.register(new h.BufferNamespaceApi(this._core))),this._buffer}get markers(){return this._checkProposedApi(),this._core.markers}get modes(){const d=this._core.coreService.decPrivateModes;let o="none";switch(this._core.coreMouseService.activeProtocol){case"X10":o="x10";break;case"VT200":o="vt200";break;case"DRAG":o="drag";break;case"ANY":o="any"}return{applicationCursorKeysMode:d.applicationCursorKeys,applicationKeypadMode:d.applicationKeypad,bracketedPasteMode:d.bracketedPasteMode,insertMode:this._core.coreService.modes.insertMode,mouseTrackingMode:o,originMode:d.origin,reverseWraparoundMode:d.reverseWraparound,sendFocusMode:d.sendFocus,wraparoundMode:d.wraparound}}get options(){return this._publicOptions}set options(d){for(const o in d)this._publicOptions[o]=d[o]}blur(){this._core.blur()}focus(){this._core.focus()}input(d,o=!0){this._core.input(d,o)}resize(d,o){this._verifyIntegers(d,o),this._core.resize(d,o)}open(d){this._core.open(d)}attachCustomKeyEventHandler(d){this._core.attachCustomKeyEventHandler(d)}attachCustomWheelEventHandler(d){this._core.attachCustomWheelEventHandler(d)}registerLinkProvider(d){return this._core.registerLinkProvider(d)}registerCharacterJoiner(d){return this._checkProposedApi(),this._core.registerCharacterJoiner(d)}deregisterCharacterJoiner(d){this._checkProposedApi(),this._core.deregisterCharacterJoiner(d)}registerMarker(d=0){return this._verifyIntegers(d),this._core.registerMarker(d)}registerDecoration(d){return this._checkProposedApi(),this._verifyPositiveIntegers(d.x??0,d.width??0,d.height??0),this._core.registerDecoration(d)}hasSelection(){return this._core.hasSelection()}select(d,o,u){this._verifyIntegers(d,o,u),this._core.select(d,o,u)}getSelection(){return this._core.getSelection()}getSelectionPosition(){return this._core.getSelectionPosition()}clearSelection(){this._core.clearSelection()}selectAll(){this._core.selectAll()}selectLines(d,o){this._verifyIntegers(d,o),this._core.selectLines(d,o)}dispose(){super.dispose()}scrollLines(d){this._verifyIntegers(d),this._core.scrollLines(d)}scrollPages(d){this._verifyIntegers(d),this._core.scrollPages(d)}scrollToTop(){this._core.scrollToTop()}scrollToBottom(){this._core.scrollToBottom()}scrollToLine(d){this._verifyIntegers(d),this._core.scrollToLine(d)}clear(){this._core.clear()}write(d,o){this._core.write(d,o)}writeln(d,o){this._core.write(d),this._core.write(`\r
`,o)}paste(d){this._core.paste(d)}refresh(d,o){this._verifyIntegers(d,o),this._core.refresh(d,o)}reset(){this._core.reset()}clearTextureAtlas(){this._core.clearTextureAtlas()}loadAddon(d){this._addonManager.loadAddon(this,d)}static get strings(){return c}_verifyIntegers(...d){for(const o of d)if(o===1/0||isNaN(o)||o%1!=0)throw new Error("This API only accepts integers")}_verifyPositiveIntegers(...d){for(const o of d)if(o&&(o===1/0||isNaN(o)||o%1!=0||o<0))throw new Error("This API only accepts positive integers")}}z.Terminal=b})(),I})()))})(Bu)),Bu.exports}var _2=g2(),Hu={exports:{}},x0;function v2(){return x0||(x0=1,(function(p,x){(function(D,k){p.exports=k()})(self,(()=>(()=>{var D={};return(()=>{var k=D;Object.defineProperty(k,"__esModule",{value:!0}),k.FitAddon=void 0,k.FitAddon=class{activate(B){this._terminal=B}dispose(){}fit(){const B=this.proposeDimensions();if(!B||!this._terminal||isNaN(B.cols)||isNaN(B.rows))return;const I=this._terminal._core;this._terminal.rows===B.rows&&this._terminal.cols===B.cols||(I._renderService.clear(),this._terminal.resize(B.cols,B.rows))}proposeDimensions(){if(!this._terminal||!this._terminal.element||!this._terminal.element.parentElement)return;const B=this._terminal._core,I=B._renderService.dimensions;if(I.css.cell.width===0||I.css.cell.height===0)return;const z=this._terminal.options.scrollback===0?0:B.viewport.scrollBarWidth,c=window.getComputedStyle(this._terminal.element.parentElement),f=parseInt(c.getPropertyValue("height")),m=Math.max(0,parseInt(c.getPropertyValue("width"))),_=window.getComputedStyle(this._terminal.element),h=f-(parseInt(_.getPropertyValue("padding-top"))+parseInt(_.getPropertyValue("padding-bottom"))),v=m-(parseInt(_.getPropertyValue("padding-right"))+parseInt(_.getPropertyValue("padding-left")))-z;return{cols:Math.max(2,Math.floor(v/I.css.cell.width)),rows:Math.max(1,Math.floor(h/I.css.cell.height))}}}})(),D})()))})(Hu)),Hu.exports}var b2=v2();const x2=({rpc:p,allowPTY:x,scopes:D,activeRootId:k})=>{const[B,I]=R.useState(!1),[z,c]=R.useState([]),[f,m]=R.useState(""),[_,h]=R.useState(""),v=R.useRef(null),w=R.useRef(new Map);R.useEffect(()=>{if(p)return p.onNotification(l=>{if(l.method==="pty.output"){const{session_id:d,data_b64:o}=l.params||{},u=w.current.get(d);if(u&&o){const g=atob(o),j=new Uint8Array(g.length);for(let E=0;E<g.length;E++)j[E]=g.charCodeAt(E);u.term.write(j)}}else if(l.method==="pty.exit"){const{session_id:d,exit_code:o}=l.params||{},u=w.current.get(d);u&&u.term.writeln(`\r
[process exited with code ${o??0}]`)}})},[p]),R.useEffect(()=>{if(!B||!f||!v.current)return;const l=w.current.get(f);if(!l)return;const d=v.current;d.innerHTML="",l.term.open(d),l.fit.fit(),l.term.focus();const o=new ResizeObserver(()=>{l.fit.fit(),p==null||p.call("pty.resize",{session_id:f,cols:l.term.cols,rows:l.term.rows}).catch(()=>{})});return o.observe(d),()=>o.disconnect()},[B,f,p]);const A=async l=>{if(p){h(""),I(!0);try{const d=await p.call("pty.open",{scope:l,root_id:k,cols:110,rows:22}),o=new _2.Terminal({fontFamily:'"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',fontSize:12.5,cursorBlink:!0,theme:{background:"#0d0e11",foreground:"#eceef2",cursor:"#d97757"}}),u=new b2.FitAddon;o.loadAddon(u),o.onData(j=>{const E=new TextEncoder().encode(j);let S="";for(let y=0;y<E.length;y++)S+=String.fromCharCode(E[y]);p.call("pty.input",{session_id:d.session_id,data_b64:btoa(S)}).catch(()=>{})}),w.current.set(d.session_id,{term:o,fit:u});const g=l==="windows"?"Windows: PowerShell":`${l.toUpperCase()}: bash`;c(j=>[...j,{sessionId:d.session_id,scope:d.scope,label:g}]),m(d.session_id)}catch(d){h(d.message||"Failed to open terminal")}}},b=async l=>{await(p==null?void 0:p.call("pty.close",{session_id:l}).catch(()=>{}));const d=w.current.get(l);d==null||d.term.dispose(),w.current.delete(l),c(o=>{var g;const u=o.filter(j=>j.sessionId!==l);return f===l&&m(((g=u[0])==null?void 0:g.sessionId)||""),u})};return s.jsxs("div",{className:"terminal-drawer",children:[s.jsxs("div",{className:"terminal-header",children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,overflowX:"auto"},children:[s.jsxs("button",{className:"btn ghost",onClick:()=>I(l=>!l),style:{height:26},children:[s.jsx(O0,{size:13}),"Terminal",B?s.jsx(an,{size:13}):s.jsx(b1,{size:13})]}),z.map(l=>s.jsxs("div",{className:`chip ${f===l.sessionId?"accent":""}`,style:{cursor:"pointer",paddingRight:4},onClick:()=>{m(l.sessionId),I(!0)},children:[s.jsx("span",{className:"mono",children:l.label}),s.jsx("button",{className:"btn ghost icon-only",style:{width:18,height:18},onClick:d=>{d.stopPropagation(),b(l.sessionId)},"aria-label":"Close terminal",children:s.jsx(Io,{size:11})})]},l.sessionId))]}),s.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:x?D.map(l=>s.jsxs("button",{className:"btn",style:{height:24,fontSize:11.5},onClick:()=>A(l.name),children:[s.jsx(ha,{size:12}),l.name==="windows"?"Windows: PowerShell":`${l.name.toUpperCase()}: Shell`]},l.name)):s.jsx("span",{className:"chip warn",children:"PTY disabled by host policy"})})]}),B&&s.jsx("div",{className:"terminal-body",children:_?s.jsx("div",{style:{padding:12,color:"var(--err)",fontSize:12.5},children:_}):z.length===0?s.jsx("div",{style:{padding:16,color:"var(--muted)",fontSize:12.5},children:"Click a scope button above to launch an interactive remote shell."}):s.jsx("div",{ref:v,style:{width:"100%",height:"100%"}})})]})},y2=()=>{var J;const[p,x]=R.useState(()=>localStorage.getItem("reins_theme")==="dark"?"dark":"light"),[D,k]=R.useState({checked:!1,authenticated:!1,localMode:!1,userName:"",oauth:[]}),[B,I]=R.useState([]),[z,c]=R.useState(""),[f,m]=R.useState(null),[_,h]=R.useState(null),[v,w]=R.useState([]),[A,b]=R.useState(!1),[l,d]=R.useState("harnesses"),[o,u]=R.useState(""),[g,j]=R.useState(!1),[E,S]=R.useState(!1),[y,M]=R.useState(!1),[q,W]=R.useState(null),[G,$]=R.useState(null),V=R.useRef(null),[ee,te]=R.useState(null);R.useEffect(()=>{document.documentElement.setAttribute("data-theme",p),document.documentElement.classList.toggle("dark",p==="dark"),localStorage.setItem("reins_theme",p)},[p]),R.useEffect(()=>{const K=U=>{(U.metaKey||U.ctrlKey)&&U.key.toLowerCase()==="k"&&(U.preventDefault(),S(N=>!N))};return window.addEventListener("keydown",K),()=>window.removeEventListener("keydown",K)},[]);const re=K=>{var ie;h(K);const U=(ie=K.gpus)==null?void 0:ie[0],N=U&&U.vram_total_mb>0?Math.round(U.vram_used_mb/U.vram_total_mb*100):0,oe=new Date((K.timestamp||Math.floor(Date.now()/1e3))*1e3),X=`${oe.getHours().toString().padStart(2,"0")}:${oe.getMinutes().toString().padStart(2,"0")}:${oe.getSeconds().toString().padStart(2,"0")}`;w(ce=>[...ce.slice(-19),{label:X,cpu:K.cpu_pct,vram:N}])},Y=async()=>{var K;try{const U=await ii("/api/auth/me");k({checked:!0,authenticated:U.authenticated,localMode:U.local_mode,userName:((K=U.user)==null?void 0:K.name)||"Owner",oauth:U.oauth||[]}),U.authenticated&&await T()}catch{k({checked:!0,authenticated:!1,localMode:!1,userName:"",oauth:[]})}},T=async K=>{const N=(await ii("/api/hosts")).hosts||[];if(I(N),K)c(K);else if(!z&&N.length>0){const oe=N.find(X=>X.online)||N[0];c(oe.id)}};R.useEffect(()=>{if(window.location.hash.startsWith("#token=")){const K=decodeURIComponent(window.location.hash.slice(7));K&&localStorage.setItem("reins_token",K),window.history.replaceState(null,"",window.location.pathname)}Y()},[]),R.useEffect(()=>{var oe;if(!D.authenticated||!z)return;w([]),(oe=V.current)==null||oe.close();const K=new Cb(z);V.current=K,te(K);const U=K.onConnectionChange(X=>{b(X),X&&(K.call("host.info",{}).then(ie=>{var ce;m(ie),((ce=ie.roots)==null?void 0:ce.length)>0&&u(P=>ie.roots.some(fe=>fe.id===P)?P:ie.roots[0].id)}).catch(()=>{}),K.call("telemetry.snapshot",{}).then(ie=>re(ie)).catch(()=>{}))}),N=K.onNotification(X=>{var ie,ce;if(X.method==="telemetry.tick")re(X.params);else if(X.method==="relay.host_status"){const{online:P,host_info:fe}=X.params||{};fe&&(m(fe),((ie=fe.roots)==null?void 0:ie.length)>0&&u(ue=>fe.roots.some(xe=>xe.id===ue)?ue:fe.roots[0].id)),I(ue=>ue.map(xe=>xe.id===z?{...xe,online:!!P}:xe))}else if(X.method==="roots.changed"){const P=((ce=X.params)==null?void 0:ce.roots)||[];m(fe=>fe&&{...fe,roots:P})}});return()=>{U(),N(),K.close()}},[D.authenticated,z]);const O=async()=>{await ii("/api/auth/logout",{method:"POST"}).catch(()=>{}),localStorage.removeItem("reins_token"),k(K=>({...K,authenticated:!1}))};if(!D.checked)return s.jsx("div",{style:{display:"grid",placeItems:"center",height:"100%",color:"var(--muted)",fontSize:13},children:"Initializing OpenReins…"});if(!D.authenticated)return s.jsx(zb,{oauthProviders:D.oauth,onAuthenticated:Y});const F=B.find(K=>K.id===z),Z=(J=_==null?void 0:_.gpus)==null?void 0:J[0],ae=!!(F!=null&&F.online&&A),L=K=>{d(K),M(!1)};return s.jsxs("div",{className:"app-shell",children:[s.jsx("div",{className:`sidebar-backdrop ${y?"open":""}`,onClick:()=>M(!1)}),s.jsxs("aside",{className:`sidebar ${y?"mobile-open":""}`,children:[s.jsxs("div",{className:"sidebar-brand",children:[s.jsxs("div",{className:"brand-mark",children:[s.jsx("span",{style:{width:24,height:24,borderRadius:7,background:"var(--accent)",color:"#fff",display:"grid",placeItems:"center",fontWeight:750,fontSize:13},children:"R"}),"OpenReins"]}),s.jsx(Qe,{tone:"neutral",children:"v1"})]}),s.jsxs("div",{className:"sidebar-section-label",children:[s.jsx("span",{children:"Workstations"}),s.jsx(Bt,{content:"Pair Workstation",side:"right",children:s.jsx("button",{className:"btn ghost icon-only",style:{width:22,height:22},onClick:()=>j(!0),"aria-label":"Pair Device",children:s.jsx(ha,{size:14})})})]}),s.jsxs("div",{className:"host-list",children:[B.length===0&&s.jsx(ot,{variant:"primary",size:"sm",style:{margin:"4px 6px"},icon:s.jsx(ha,{size:13}),onClick:()=>j(!0),children:"Pair First Device"}),B.map(K=>s.jsxs("button",{className:`host-item ${K.id===z?"active":""}`,onClick:()=>{c(K.id),M(!1)},children:[s.jsxs("div",{className:"host-row",children:[s.jsx("span",{className:`status-dot ${K.online?"online":""}`}),s.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:K.name})]}),s.jsx("div",{className:"scope-chips",children:(K.scopes||[]).map(U=>s.jsx("span",{className:"mono",style:{fontSize:10.5,color:"var(--muted)"},children:U.name},U.name))})]},K.id))]}),s.jsx("div",{className:"sidebar-section-label",children:"Workspace"}),s.jsxs("nav",{className:"nav-list",children:[s.jsxs("button",{className:`nav-item ${l==="harnesses"?"active":""}`,onClick:()=>L("harnesses"),children:[s.jsx(Vo,{size:15})," AI Harnesses"]}),s.jsxs("button",{className:`nav-item ${l==="workbench"?"active":""}`,onClick:()=>L("workbench"),children:[s.jsx(Wo,{size:15})," Files & Git"]}),s.jsxs("button",{className:`nav-item ${l==="entries"?"active":""}`,onClick:()=>L("entries"),children:[s.jsx(Zu,{size:15})," Entry Points"]}),s.jsxs("button",{className:`nav-item ${l==="roots"?"active":""}`,onClick:()=>L("roots"),children:[s.jsx(Yu,{size:15})," Host & Roots"]})]}),s.jsxs("div",{className:"sidebar-footer",children:[s.jsxs("div",{style:{minWidth:0},children:[s.jsx("div",{style:{fontSize:12.5,fontWeight:550,overflow:"hidden",textOverflow:"ellipsis"},children:D.userName}),s.jsx("div",{style:{fontSize:11,color:"var(--muted)"},children:D.localMode?"Local Mode":"Cloud Hub"})]}),s.jsxs("div",{style:{display:"flex",gap:4},children:[s.jsx(Bt,{content:p==="dark"?"Light theme":"Dark theme",side:"top",children:s.jsx("button",{className:"btn ghost icon-only",onClick:()=>x(K=>K==="dark"?"light":"dark"),"aria-label":"Toggle theme",children:p==="dark"?s.jsx(L0,{size:15}):s.jsx(M0,{size:15})})}),!D.localMode&&s.jsx(Bt,{content:"Sign out",side:"top",children:s.jsx("button",{className:"btn ghost icon-only",onClick:O,"aria-label":"Sign out",children:s.jsx(V1,{size:15})})})]})]})]}),s.jsxs("div",{className:"main-area",children:[s.jsxs("header",{className:"topbar",children:[s.jsxs("div",{className:"topbar-left",children:[s.jsx("button",{className:"btn ghost icon-only mobile-only",onClick:()=>M(!0),"aria-label":"Open navigation",children:s.jsx(K1,{size:16})}),s.jsx("span",{style:{fontWeight:600,fontSize:13.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(F==null?void 0:F.name)||"No Host Selected"}),s.jsx(Qe,{tone:ae?"success":"neutral",live:ae,dot:!ae,children:ae?"Online":"Offline"}),f&&s.jsxs("span",{className:"mono",style:{fontSize:11,color:"var(--muted)"},children:[f.os,"/",f.arch]})]}),s.jsxs("div",{className:"topbar-right",children:[_&&s.jsxs("div",{className:"telemetry-strip tabular mono",children:[s.jsxs("span",{children:[s.jsx(C0,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),_.cpu_pct.toFixed(0),"%"]}),s.jsxs("span",{children:[_.mem_used_mb,"/",_.mem_total_mb,"M"]}),Z&&s.jsxs("span",{children:[Z.name.replace("NVIDIA GeForce ","")," ",Z.vram_used_mb,"/",Z.vram_total_mb,"M (",Z.util_pct,"% · ",Z.temp_c,"°C)"]})]}),s.jsx(Bt,{content:"Command Menu",shortcut:"⌘K",children:s.jsx(ot,{variant:"secondary",size:"sm",icon:s.jsx(Go,{size:13}),onClick:()=>S(!0),children:s.jsx("span",{className:"mono",style:{fontSize:11},children:"⌘K"})})})]})]}),s.jsxs("div",{className:"workspace-body",children:[l==="workbench"&&s.jsx(qx,{rpc:ee,hostInfo:f,activeRootId:o,onSelectRoot:u,onOpenSearch:()=>S(!0),selectedJumpPath:q}),l==="harnesses"&&s.jsx(a2,{rpc:ee,hostInfo:f,queuedPrompt:G}),l==="entries"&&s.jsx(m2,{hosts:B,activeHostId:z,hostInfo:f}),l==="roots"&&s.jsx(Jx,{rpc:ee,hostInfo:f,telemetry:_,telemetryHistory:v,onHostUpdated:K=>m(K)}),s.jsx(x2,{rpc:ee,allowPTY:(f==null?void 0:f.allow_pty)??!0,scopes:(f==null?void 0:f.scopes)||[],activeRootId:o})]})]}),s.jsx(tx,{open:g,onClose:()=>j(!1),onPaired:K=>T(K)}),s.jsx(fx,{open:E,onClose:()=>S(!1),rpc:ee,rootId:o,theme:p,onNavigateTab:K=>L(K),onOpenPair:()=>j(!0),onToggleTheme:()=>x(K=>K==="dark"?"light":"dark"),onSelectPath:(K,U)=>{L("workbench"),W({path:K,isDir:U})},onAskAssistant:K=>{L("harnesses"),$({id:Date.now(),text:K})}})]})};t1.createRoot(document.getElementById("root")).render(s.jsx(Gv.StrictMode,{children:s.jsx(y2,{})}));
