var a1=Object.defineProperty;var r1=(p,x,A)=>x in p?a1(p,x,{enumerable:!0,configurable:!0,writable:!0,value:A}):p[x]=A;var Vi=(p,x,A)=>r1(p,typeof x!="symbol"?x+"":x,A);(function(){const x=document.createElement("link").relList;if(x&&x.supports&&x.supports("modulepreload"))return;for(const O of document.querySelectorAll('link[rel="modulepreload"]'))E(O);new MutationObserver(O=>{for(const I of O)if(I.type==="childList")for(const z of I.addedNodes)z.tagName==="LINK"&&z.rel==="modulepreload"&&E(z)}).observe(document,{childList:!0,subtree:!0});function A(O){const I={};return O.integrity&&(I.integrity=O.integrity),O.referrerPolicy&&(I.referrerPolicy=O.referrerPolicy),O.crossOrigin==="use-credentials"?I.credentials="include":O.crossOrigin==="anonymous"?I.credentials="omit":I.credentials="same-origin",I}function E(O){if(O.ep)return;O.ep=!0;const I=A(O);fetch(O.href,I)}})();function N0(p){return p&&p.__esModule&&Object.prototype.hasOwnProperty.call(p,"default")?p.default:p}var Cu={exports:{}},Xr={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Am;function n1(){if(Am)return Xr;Am=1;var p=Symbol.for("react.transitional.element"),x=Symbol.for("react.fragment");function A(E,O,I){var z=null;if(I!==void 0&&(z=""+I),O.key!==void 0&&(z=""+O.key),"key"in O){I={};for(var c in O)c!=="key"&&(I[c]=O[c])}else I=O;return O=I.ref,{$$typeof:p,type:E,key:z,ref:O!==void 0?O:null,props:I}}return Xr.Fragment=x,Xr.jsx=A,Xr.jsxs=A,Xr}var Dm;function o1(){return Dm||(Dm=1,Cu.exports=n1()),Cu.exports}var a=o1(),ku={exports:{}},Ve={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm;function l1(){if(Rm)return Ve;Rm=1;var p=Symbol.for("react.transitional.element"),x=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),O=Symbol.for("react.profiler"),I=Symbol.for("react.consumer"),z=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),u=Symbol.for("react.activity"),g=Symbol.for("react.view_transition"),w=Symbol.iterator;function M(H){return H===null||typeof H!="object"?null:(H=w&&H[w]||H["@@iterator"],typeof H=="function"?H:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},d=Object.assign,l={};function o(H,J,Y){this.props=H,this.context=J,this.refs=l,this.updater=Y||b}o.prototype.isReactComponent={},o.prototype.setState=function(H,J){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,J,"setState")},o.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function h(){}h.prototype=o.prototype;function v(H,J,Y){this.props=H,this.context=J,this.refs=l,this.updater=Y||b}var T=v.prototype=new h;T.constructor=v,d(T,o.prototype),T.isPureReactComponent=!0;var S=Array.isArray;function C(){}var y={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function $(H,J,Y){var P=Y.ref;return{$$typeof:p,type:H,key:J,ref:P!==void 0?P:null,props:Y}}function q(H,J){return $(H.type,J,H.props)}function V(H){return typeof H=="object"&&H!==null&&H.$$typeof===p}function B(H){var J={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(Y){return J[Y]})}var G=/\/+/g;function Q(H,J){return typeof H=="object"&&H!==null&&H.key!=null?B(""+H.key):J.toString(36)}function te(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(C,C):(H.status="pending",H.then(function(J){H.status==="pending"&&(H.status="fulfilled",H.value=J)},function(J){H.status==="pending"&&(H.status="rejected",H.reason=J)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function le(H,J,Y,P,N){var ce=typeof H;(ce==="undefined"||ce==="boolean")&&(H=null);var Z=!1;if(H===null)Z=!0;else switch(ce){case"bigint":case"string":case"number":Z=!0;break;case"object":switch(H.$$typeof){case p:case x:Z=!0;break;case _:return Z=H._init,le(Z(H._payload),J,Y,P,N)}}if(Z)return N=N(H),Z=P===""?"."+Q(H,0):P,S(N)?(Y="",Z!=null&&(Y=Z.replace(G,"$&/")+"/"),le(N,J,Y,"",function(W){return W})):N!=null&&(V(N)&&(N=q(N,Y+(N.key==null||H&&H.key===N.key?"":(""+N.key).replace(G,"$&/")+"/")+Z)),J.push(N)),1;Z=0;var se=P===""?".":P+":";if(S(H))for(var fe=0;fe<H.length;fe++)P=H[fe],ce=se+Q(P,fe),Z+=le(P,J,Y,ce,N);else if(fe=M(H),typeof fe=="function")for(H=fe.call(H),fe=0;!(P=H.next()).done;)P=P.value,ce=se+Q(P,fe++),Z+=le(P,J,Y,ce,N);else if(ce==="object"){if(typeof H.then=="function")return le(te(H),J,Y,P,N);throw J=String(H),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Z}function K(H,J,Y){if(H==null)return H;var P=[],N=0;return le(H,P,"","",function(ce){return J.call(Y,ce,N++)}),P}function k(H){if(H._status===-1){var J=H._result,Y=J();Y.then(function(P){(H._status===0||H._status===-1)&&(H._status=1,H._result=P,Y.status===void 0&&(Y.status="fulfilled",Y.value=P))},function(P){(H._status===0||H._status===-1)&&(H._status=2,H._result=P,Y.status===void 0&&(Y.status="rejected",Y.reason=P))}),H._status===-1&&(H._status=0,H._result=Y)}if(H._status===1)return H._result.default;throw H._result}var L=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function F(H){var J=y.T,Y={};Y.types=J!==null?J.types:null,y.T=Y;try{var P=H(),N=y.S;N!==null&&N(Y,P),typeof P=="object"&&P!==null&&typeof P.then=="function"&&P.then(C,L)}catch(ce){L(ce)}finally{J!==null&&Y.types!==null&&(J.types=Y.types),y.T=J}}function X(H){var J=y.T;if(J!==null){var Y=J.types;Y===null?J.types=[H]:Y.indexOf(H)===-1&&Y.push(H)}else F(X.bind(null,H))}var ie={map:K,forEach:function(H,J,Y){K(H,function(){J.apply(this,arguments)},Y)},count:function(H){var J=0;return K(H,function(){J++}),J},toArray:function(H){return K(H,function(J){return J})||[]},only:function(H){if(!V(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return Ve.Activity=u,Ve.Children=ie,Ve.Component=o,Ve.Fragment=A,Ve.Profiler=O,Ve.PureComponent=v,Ve.StrictMode=E,Ve.Suspense=f,Ve.ViewTransition=g,Ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=y,Ve.__COMPILER_RUNTIME={__proto__:null,c:function(H){return y.H.useMemoCache(H)}},Ve.addTransitionType=X,Ve.cache=function(H){return function(){return H.apply(null,arguments)}},Ve.cacheSignal=function(){return null},Ve.cloneElement=function(H,J,Y){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var P=d({},H.props),N=H.key;if(J!=null)for(ce in J.key!==void 0&&(N=""+J.key),J)!D.call(J,ce)||ce==="key"||ce==="__self"||ce==="__source"||ce==="ref"&&J.ref===void 0||(P[ce]=J[ce]);var ce=arguments.length-2;if(ce===1)P.children=Y;else if(1<ce){for(var Z=Array(ce),se=0;se<ce;se++)Z[se]=arguments[se+2];P.children=Z}return $(H.type,N,P)},Ve.createContext=function(H){return H={$$typeof:z,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:I,_context:H},H},Ve.createElement=function(H,J,Y){var P,N={},ce=null;if(J!=null)for(P in J.key!==void 0&&(ce=""+J.key),J)D.call(J,P)&&P!=="key"&&P!=="__self"&&P!=="__source"&&(N[P]=J[P]);var Z=arguments.length-2;if(Z===1)N.children=Y;else if(1<Z){for(var se=Array(Z),fe=0;fe<Z;fe++)se[fe]=arguments[fe+2];N.children=se}if(H&&H.defaultProps)for(P in Z=H.defaultProps,Z)N[P]===void 0&&(N[P]=Z[P]);return $(H,ce,N)},Ve.createRef=function(){return{current:null}},Ve.forwardRef=function(H){return{$$typeof:c,render:H}},Ve.isValidElement=V,Ve.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:k}},Ve.memo=function(H,J){return{$$typeof:m,type:H,compare:J===void 0?null:J}},Ve.startTransition=F,Ve.unstable_useCacheRefresh=function(){return y.H.useCacheRefresh()},Ve.use=function(H){return y.H.use(H)},Ve.useActionState=function(H,J,Y){return y.H.useActionState(H,J,Y)},Ve.useCallback=function(H,J){return y.H.useCallback(H,J)},Ve.useContext=function(H){return y.H.useContext(H)},Ve.useDebugValue=function(){},Ve.useDeferredValue=function(H,J){return y.H.useDeferredValue(H,J)},Ve.useEffect=function(H,J){return y.H.useEffect(H,J)},Ve.useEffectEvent=function(H){return y.H.useEffectEvent(H)},Ve.useId=function(){return y.H.useId()},Ve.useImperativeHandle=function(H,J,Y){return y.H.useImperativeHandle(H,J,Y)},Ve.useInsertionEffect=function(H,J){return y.H.useInsertionEffect(H,J)},Ve.useLayoutEffect=function(H,J){return y.H.useLayoutEffect(H,J)},Ve.useMemo=function(H,J){return y.H.useMemo(H,J)},Ve.useOptimistic=function(H,J){return y.H.useOptimistic(H,J)},Ve.useReducer=function(H,J,Y){return y.H.useReducer(H,J,Y)},Ve.useRef=function(H){return y.H.useRef(H)},Ve.useState=function(H){return y.H.useState(H)},Ve.useSyncExternalStore=function(H,J,Y){return y.H.useSyncExternalStore(H,J,Y)},Ve.useTransition=function(){return y.H.useTransition()},Ve.version="19.3.1",Ve}var Nm;function Ju(){return Nm||(Nm=1,ku.exports=l1()),ku.exports}var R=Ju();const c1=N0(R);var Eu={exports:{}},Zr={},ju={exports:{}},Tu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lm;function u1(){return Lm||(Lm=1,(function(p){function x(te,le){var K=te.length;te.push(le);e:for(;0<K;){var k=K-1>>>1,L=te[k];if(0<O(L,le))te[k]=le,te[K]=L,K=k;else break e}}function A(te){return te.length===0?null:te[0]}function E(te){if(te.length===0)return null;var le=te[0],K=te.pop();if(K!==le){te[0]=K;e:for(var k=0,L=te.length,F=L>>>1;k<F;){var X=2*(k+1)-1,ie=te[X],H=X+1,J=te[H];if(0>O(ie,K))H<L&&0>O(J,ie)?(te[k]=J,te[H]=K,k=H):(te[k]=ie,te[X]=K,k=X);else if(H<L&&0>O(J,K))te[k]=J,te[H]=K,k=H;else break e}}return le}function O(te,le){var K=te.sortIndex-le.sortIndex;return K!==0?K:te.id-le.id}if(p.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var I=performance;p.unstable_now=function(){return I.now()}}else{var z=Date,c=z.now();p.unstable_now=function(){return z.now()-c}}var f=[],m=[],_=1,u=null,g=3,w=!1,M=!1,b=!1,d=!1,l=typeof setTimeout=="function"?setTimeout:null,o=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;function v(te){for(var le=A(m);le!==null;){if(le.callback===null)E(m);else if(le.startTime<=te)E(m),le.sortIndex=le.expirationTime,x(f,le);else break;le=A(m)}}function T(te){if(b=!1,v(te),!M)if(A(f)!==null)M=!0,S||(S=!0,V());else{var le=A(m);le!==null&&Q(T,le.startTime-te)}}var S=!1,C=-1,y=5,D=-1;function $(){return d?!0:!(p.unstable_now()-D<y)}function q(){if(d=!1,S){var te=p.unstable_now();D=te;var le=!0;try{e:{M=!1,b&&(b=!1,o(C),C=-1),w=!0;var K=g;try{t:{for(v(te),u=A(f);u!==null&&!(u.expirationTime>te&&$());){var k=u.callback;if(typeof k=="function"){u.callback=null,g=u.priorityLevel;var L=k(u.expirationTime<=te);if(te=p.unstable_now(),typeof L=="function"){u.callback=L,v(te),le=!0;break t}u===A(f)&&E(f),v(te)}else E(f);u=A(f)}if(u!==null)le=!0;else{var F=A(m);F!==null&&Q(T,F.startTime-te),le=!1}}break e}finally{u=null,g=K,w=!1}le=void 0}}finally{le?V():S=!1}}}var V;if(typeof h=="function")V=function(){h(q)};else if(typeof MessageChannel<"u"){var B=new MessageChannel,G=B.port2;B.port1.onmessage=q,V=function(){G.postMessage(null)}}else V=function(){l(q,0)};function Q(te,le){C=l(function(){te(p.unstable_now())},le)}p.unstable_IdlePriority=5,p.unstable_ImmediatePriority=1,p.unstable_LowPriority=4,p.unstable_NormalPriority=3,p.unstable_Profiling=null,p.unstable_UserBlockingPriority=2,p.unstable_cancelCallback=function(te){te.callback=null},p.unstable_forceFrameRate=function(te){0>te||125<te?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<te?Math.floor(1e3/te):5},p.unstable_getCurrentPriorityLevel=function(){return g},p.unstable_next=function(te){switch(g){case 1:case 2:case 3:var le=3;break;default:le=g}var K=g;g=le;try{return te()}finally{g=K}},p.unstable_requestPaint=function(){d=!0},p.unstable_runWithPriority=function(te,le){switch(te){case 1:case 2:case 3:case 4:case 5:break;default:te=3}var K=g;g=te;try{return le()}finally{g=K}},p.unstable_scheduleCallback=function(te,le,K){var k=p.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?k+K:k):K=k,te){case 1:var L=-1;break;case 2:L=250;break;case 5:L=1073741823;break;case 4:L=1e4;break;default:L=5e3}return L=K+L,te={id:_++,callback:le,priorityLevel:te,startTime:K,expirationTime:L,sortIndex:-1},K>k?(te.sortIndex=K,x(m,te),A(f)===null&&te===A(m)&&(b?(o(C),C=-1):b=!0,Q(T,K-k))):(te.sortIndex=L,x(f,te),M||w||(M=!0,S||(S=!0,V()))),te},p.unstable_shouldYield=$,p.unstable_wrapCallback=function(te){var le=g;return function(){var K=g;g=le;try{return te.apply(this,arguments)}finally{g=K}}}})(Tu)),Tu}var zm;function d1(){return zm||(zm=1,ju.exports=u1()),ju.exports}var Mu={exports:{}},Vt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Om;function h1(){if(Om)return Vt;Om=1;var p=Ju();function x(_){var u="https://react.dev/errors/"+_;if(1<arguments.length){u+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)u+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+_+"; visit "+u+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function A(){}var E={d:{f:A,r:function(){throw Error(x(522))},D:A,C:A,L:A,m:A,X:A,S:A,M:A},p:0,findDOMNode:null},O=Symbol.for("react.portal"),I=Symbol.for("react.recoverable"),z=Symbol.for("react.optimistic_key");function c(_,u,g){var w=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:w==null?null:w===z?z:""+w,children:_,containerInfo:u,implementation:g}}var f=p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,u){if(_==="font")return"";if(typeof u=="string")return u==="use-credentials"?u:""}return Vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=E,Vt.browser=function(_){return{$$typeof:I,_reason:_}},Vt.createPortal=function(_,u){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!u||u.nodeType!==1&&u.nodeType!==9&&u.nodeType!==11)throw Error(x(299));return c(_,u,null,g)},Vt.flushSync=function(_){var u=f.T,g=E.p;try{if(f.T=null,E.p=2,_)return _()}finally{f.T=u,E.p=g,E.d.f()}},Vt.preconnect=function(_,u){typeof _=="string"&&(u?(u=u.crossOrigin,u=typeof u=="string"?u==="use-credentials"?u:"":void 0):u=null,E.d.C(_,u))},Vt.prefetchDNS=function(_){typeof _=="string"&&E.d.D(_)},Vt.preinit=function(_,u){if(typeof _=="string"&&u&&typeof u.as=="string"){var g=u.as,w=m(g,u.crossOrigin),M=typeof u.integrity=="string"?u.integrity:void 0,b=typeof u.fetchPriority=="string"?u.fetchPriority:void 0;g==="style"?E.d.S(_,typeof u.precedence=="string"?u.precedence:void 0,{crossOrigin:w,integrity:M,fetchPriority:b}):g==="script"&&E.d.X(_,{crossOrigin:w,integrity:M,fetchPriority:b,nonce:typeof u.nonce=="string"?u.nonce:void 0})}},Vt.preinitModule=function(_,u){if(typeof _=="string")if(typeof u=="object"&&u!==null){if(u.as==null||u.as==="script"){var g=m(u.as,u.crossOrigin);E.d.M(_,{crossOrigin:g,integrity:typeof u.integrity=="string"?u.integrity:void 0,nonce:typeof u.nonce=="string"?u.nonce:void 0,fetchPriority:typeof u.fetchPriority=="string"?u.fetchPriority:void 0})}}else u==null&&E.d.M(_)},Vt.preload=function(_,u){if(typeof _=="string"&&typeof u=="object"&&u!==null&&typeof u.as=="string"){var g=u.as,w=m(g,u.crossOrigin);E.d.L(_,g,{crossOrigin:w,integrity:typeof u.integrity=="string"?u.integrity:void 0,nonce:typeof u.nonce=="string"?u.nonce:void 0,type:typeof u.type=="string"?u.type:void 0,fetchPriority:typeof u.fetchPriority=="string"?u.fetchPriority:void 0,referrerPolicy:typeof u.referrerPolicy=="string"?u.referrerPolicy:void 0,imageSrcSet:typeof u.imageSrcSet=="string"?u.imageSrcSet:void 0,imageSizes:typeof u.imageSizes=="string"?u.imageSizes:void 0,media:typeof u.media=="string"?u.media:void 0})}},Vt.preloadModule=function(_,u){if(typeof _=="string")if(u){var g=m(u.as,u.crossOrigin);E.d.m(_,{as:typeof u.as=="string"&&u.as!=="script"?u.as:void 0,crossOrigin:g,integrity:typeof u.integrity=="string"?u.integrity:void 0,nonce:typeof u.nonce=="string"?u.nonce:void 0,fetchPriority:typeof u.fetchPriority=="string"?u.fetchPriority:void 0})}else E.d.m(_)},Vt.requestFormReset=function(_){E.d.r(_)},Vt.unstable_batchedUpdates=function(_,u){return _(u)},Vt.useFormState=function(_,u,g){return f.H.useFormState(_,u,g)},Vt.useFormStatus=function(){return f.H.useHostTransitionStatus()},Vt.version="19.3.1",Vt}var Bm;function f1(){if(Bm)return Mu.exports;Bm=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(x){console.error(x)}}return p(),Mu.exports=h1(),Mu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hm;function p1(){if(Hm)return Zr;Hm=1;var p=d1(),x=Ju(),A=f1();function E(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function O(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function I(e){for(var t=e,i=t;i&&!i.alternate;)t=i,(t.flags&4098)!==0&&(e=t.return),i=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function z(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(I(e)!==e)throw Error(E(188))}function m(e){var t=e.alternate;if(!t){if(t=I(e),t===null)throw Error(E(188));return t!==e?null:e}for(var i=e,s=t;;){var r=i.return;if(r===null)break;var n=r.alternate;if(n===null){if(s=r.return,s!==null){i=s;continue}break}if(r.child===n.child){for(n=r.child;n;){if(n===i)return f(r),e;if(n===s)return f(r),t;n=n.sibling}throw Error(E(188))}if(i.return!==s.return)i=r,s=n;else{for(var j=!1,U=r.child;U;){if(U===i){j=!0,i=r,s=n;break}if(U===s){j=!0,s=r,i=n;break}U=U.sibling}if(!j){for(U=n.child;U;){if(U===i){j=!0,i=n,s=r;break}if(U===s){j=!0,s=n,i=r;break}U=U.sibling}if(!j)throw Error(E(189))}}if(i.alternate!==s)throw Error(E(190))}if(i.tag!==3)throw Error(E(188));return i.stateNode.current===i?e:t}function _(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=_(e),t!==null)return t;e=e.sibling}return null}function u(e,t,i,s,r,n){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&i(e,s,r,n)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&u(e.child,t,i,s,r,n))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function w(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function M(e){var t=[null,null],i=g(e);return i===null||b(t,e,i.child,{foundSelf:!1}),t}function b(e,t,i,s){for(;i!==null;){if(i===t)s.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(s.foundSelf)return e[1]=i,!0;e[0]=i}else if((i.tag!==22||i.memoizedState===null)&&b(e,t,i.child,s))return!0;i=i.sibling}return!1}function d(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(E(559))}}var l=null,o=null;function h(e,t,i){return e===i?!0:e===t?(l=e,!0):!1}function v(e,t,i){return e===i?(o=e,!1):e===t?(o!==null&&(l=e),!0):!1}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function S(e,t,i){for(var s=0,r=e;r;r=i(r))s++;r=0;for(var n=t;n;n=i(n))r++;for(;0<s-r;)e=i(e),s--;for(;0<r-s;)t=i(t),r--;for(;s--;){if(e===t||t!==null&&e===t.alternate)return e;e=i(e),t=i(t)}return null}var C=Object.assign,y=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),$=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),Q=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),k=Symbol.for("react.memo"),L=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),X=Symbol.for("react.legacy_hidden"),ie=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),Y=Symbol.iterator;function P(e){return e===null||typeof e!="object"?null:(e=Y&&e[Y]||e["@@iterator"],typeof e=="function"?e:null)}var N=Symbol.for("react.client.reference");function ce(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===N?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case B:return"Profiler";case V:return"StrictMode";case le:return"Suspense";case K:return"SuspenseList";case F:return"Activity";case H:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case $:return"Portal";case Q:return e.displayName||"Context";case G:return(e._context.displayName||"Context")+".Consumer";case te:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case k:return t=e.displayName||null,t!==null?t:ce(e.type)||"Memo";case L:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var Z=Array.isArray,se=x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe=A.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W={pending:!1,data:null,method:null,action:null},ne=[],ae=-1;function be(e){return{current:e}}function ve(e){0>ae||(e.current=ne[ae],ne[ae]=null,ae--)}function Ee(e,t){ae++,ne[ae]=e.current,e.current=t}var Ue=be(null),Me=be(null),Oe=be(null),Ie=be(null);function Fe(e,t){switch(Ee(Oe,t),Ee(Me,e),Ee(Ue,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Up(t),e=$p(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ve(Ue),Ee(Ue,e)}function Re(){ve(Ue),ve(Me),ve(Oe)}function ke(e){var t=e.memoizedState;t!==null&&(Za._currentValue=t.memoizedState,Ee(Ie,e)),t=Ue.current;var i=$p(t,e.type);t!==i&&(Ee(Me,e),Ee(Ue,i))}function Be(e){Me.current===e&&(ve(Ue),ve(Me)),Ie.current===e&&(ve(Ie),Za._currentValue=W)}var ut,rt;function st(e){if(ut===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);ut=t&&t[1]||"",rt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ut+e+rt}var mt=!1;function _t(e,t){if(!e||mt)return"";mt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(t){var ye=function(){throw Error()};if(Object.defineProperty(ye.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ye,[])}catch(De){var ue=De}Reflect.construct(e,[],ye)}else{try{ye.call()}catch(De){ue=De}ye=!1;try{var ge=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ye=!0,new e}finally{ye&&(ge!==void 0?Object.defineProperty(e.prototype,"props",ge):delete e.prototype.props)}}}else{try{throw Error()}catch(De){ue=De}(ye=e())&&typeof ye.catch=="function"&&ye.catch(function(){})}}catch(De){if(De&&ue&&typeof De.stack=="string")return[De.stack,ue.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=s.DetermineComponentFrameRoot(),j=n[0],U=n[1];if(j&&U){var ee=j.split(`
`),he=U.split(`
`);for(r=s=0;s<ee.length&&!ee[s].includes("DetermineComponentFrameRoot");)s++;for(;r<he.length&&!he[r].includes("DetermineComponentFrameRoot");)r++;if(s===ee.length||r===he.length)for(s=ee.length-1,r=he.length-1;1<=s&&0<=r&&ee[s]!==he[r];)r--;for(;1<=s&&0<=r;s--,r--)if(ee[s]!==he[r]){if(s!==1||r!==1)do if(s--,r--,0>r||ee[s]!==he[r]){var _e=`
`+ee[s].replace(" at new "," at ");return e.displayName&&_e.includes("<anonymous>")&&(_e=_e.replace("<anonymous>",e.displayName)),_e}while(1<=s&&0<=r);break}}}finally{mt=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?st(i):""}function Ke(e,t){switch(e.tag){case 26:case 27:case 5:return st(e.type);case 16:return st("Lazy");case 13:return e.child!==t&&t!==null?st("Suspense Fallback"):st("Suspense");case 19:return st("SuspenseList");case 0:case 15:return _t(e.type,!1);case 11:return _t(e.type.render,!1);case 1:return _t(e.type,!0);case 31:return st("Activity");case 30:return st("ViewTransition");default:return""}}function jt(e){try{var t="",i=null;do t+=Ke(e,i),i=e,e=e.return;while(e);return t}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var oe=Object.prototype.hasOwnProperty,Se=p.unstable_scheduleCallback,pe=p.unstable_cancelCallback,Ce=p.unstable_shouldYield,Ne=p.unstable_requestPaint,Ae=p.unstable_now,je=p.unstable_getCurrentPriorityLevel,Ye=p.unstable_ImmediatePriority,lt=p.unstable_UserBlockingPriority,we=p.unstable_NormalPriority,Te=p.unstable_LowPriority,Pe=p.unstable_IdlePriority,xt=p.log,Wi=p.unstable_setDisableYieldValue,ai=null,Nt=null;function ki(e){if(typeof xt=="function"&&Wi(e),Nt&&typeof Nt.setStrictMode=="function")try{Nt.setStrictMode(ai,e)}catch{}}var ri=Math.clz32?Math.clz32:_g,mg=Math.log,gg=Math.LN2;function _g(e){return e>>>=0,e===0?32:31-(mg(e)/gg|0)|0}var cn=256,un=262144,dn=4194304;function Is(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function hn(e,t,i){var s=e.pendingLanes;if(s===0)return 0;var r=0,n=e.suspendedLanes,j=e.pingedLanes;e=e.warmLanes;var U=s&134217727;return U!==0?(s=U&~n,s!==0?r=Is(s):(j&=U,j!==0?r=Is(j):i||(i=U&~e,i!==0&&(r=Is(i))))):(U=s&~n,U!==0?r=Is(U):j!==0?r=Is(j):i||(i=s&~e,i!==0&&(r=Is(i)))),r===0?0:t!==0&&t!==r&&(t&n)===0&&(n=r&-r,i=t&-t,n>=i||n===32&&(i&4194048)!==0)?t:r}function ar(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ud(e,t){(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-ri(i),r=1<<s;t|=e[s],i&=~r}return t}function vg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dd(){var e=dn;return dn<<=1,(dn&62914560)===0&&(dn=4194304),e}function Zo(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function rr(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function bg(e,t,i,s,r,n){var j=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var U=e.entanglements,ee=e.expirationTimes,he=e.hiddenUpdates;for(i=j&~i;0<i;){var _e=31-ri(i),ye=1<<_e;U[_e]=0,ee[_e]=-1;var ue=he[_e];if(ue!==null)for(he[_e]=null,_e=0;_e<ue.length;_e++){var ge=ue[_e];ge!==null&&(ge.lane&=-536870913)}i&=~ye}s!==0&&hd(e,s,0),n!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=n&~(j&~t))}function hd(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var s=31-ri(t);e.entangledLanes|=t,e.entanglements[s]=e.entanglements[s]|1073741824|i&261930}function fd(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var s=31-ri(i),r=1<<s;r&t|e[s]&t&&(e[s]|=t),i&=~r}}function pd(e,t){var i=t&-t;return i=(i&42)!==0?1:Qo(i),(i&(e.suspendedLanes|t))!==0?0:i}function Qo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Jo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function md(){var e=fe.p;return e!==0?e:(e=window.event,e===void 0?32:Sm(e.type))}function gd(e,t){var i=fe.p;try{return fe.p=e,t()}finally{fe.p=i}}var Gi=Math.random().toString(36).slice(2),Ht="__reactFiber$"+Gi,Xt="__reactProps$"+Gi,da="__reactContainer$"+Gi,_d="__reactEvents$"+Gi,xg="__reactListeners$"+Gi,yg="__reactHandles$"+Gi,vd="__reactResources$"+Gi,nr="__reactMarker$"+Gi,fn="__reactLoad$"+Gi;function pn(e){delete e[Ht],delete e[Xt],delete e[xg],delete e[yg]}function qs(e){var t;if(t=e[Ht])return t;for(var i=e.parentNode;i;){if(t=i[da]||i[Ht]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=sm(e);e!==null;){if(i=e[Ht])return i;e=sm(e)}return t}e=i,i=e.parentNode}return null}function ha(e){if(e=e[Ht]||e[da]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function or(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(E(33))}function fa(e){var t=e[vd];return t||(t=e[vd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Lt(e){e[nr]=!0}function bd(e){e[fn]=void 0}var xd=new Set,yd={};function Fs(e,t){pa(e,t),pa(e+"Capture",t)}function pa(e,t){for(yd[e]=t,e=0;e<t.length;e++)xd.add(t[e])}var wg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wd={},Sd={};function Sg(e){return oe.call(Sd,e)?!0:oe.call(wd,e)?!1:wg.test(e)?Sd[e]=!0:(wd[e]=!0,!1)}var nt=!1;function Cd(){var e=nt;return nt=!1,e}function mn(e,t,i){if(Sg(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var s=t.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,i)}}function gn(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,i)}}function Ki(e,t,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,s)}}function ni(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function kd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Cg(e,t,i){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var r=s.get,n=s.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(j){i=""+j,n.call(this,j)}}),Object.defineProperty(e,t,{enumerable:s.enumerable}),{getValue:function(){return i},setValue:function(j){i=""+j},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function el(e){if(!e._valueTracker){var t=kd(e)?"checked":"value";e._valueTracker=Cg(e,t,""+e[t])}}function Ed(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),s="";return e&&(s=kd(e)?e.checked?"true":"false":e.value),e=s,e!==i?(t.setValue(e),!0):!1}var kg=/[\n"\\]/g;function pi(e){return e.replace(kg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function tl(e,t,i,s,r,n,j,U){e.name="",j!=null&&typeof j!="function"&&typeof j!="symbol"&&typeof j!="boolean"?e.type=j:e.removeAttribute("type"),t!=null?j==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ni(t)):e.value!==""+ni(t)&&(e.value=""+ni(t)):j!=="submit"&&j!=="reset"||e.removeAttribute("value"),t!=null?j==="number"&&e.value==t?il(e,ni(e.value)):il(e,ni(t)):i!=null?il(e,ni(i)):s!=null&&e.removeAttribute("value"),r==null&&n!=null&&(e.defaultChecked=!!n),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),U!=null&&typeof U!="function"&&typeof U!="symbol"&&typeof U!="boolean"?e.name=""+ni(U):e.removeAttribute("name")}function jd(e,t,i,s,r,n,j,U){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.type=n),t!=null||i!=null){if(!(n!=="submit"&&n!=="reset"||t!=null)){el(e);return}i=i!=null?""+ni(i):"",t=t!=null?""+ni(t):i,U||t===e.value||(e.value=t),e.defaultValue=t}s=s??r,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=U?e.checked:!!s,e.defaultChecked=!!s,j!=null&&typeof j!="function"&&typeof j!="symbol"&&typeof j!="boolean"&&(e.name=j),el(e)}function il(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ma(e,t,i,s){if(e=e.options,t){t={};for(var r=0;r<i.length;r++)t["$"+i[r]]=!0;for(i=0;i<e.length;i++)r=t.hasOwnProperty("$"+e[i].value),e[i].selected!==r&&(e[i].selected=r),r&&s&&(e[i].defaultSelected=!0)}else{for(i=""+ni(i),t=null,r=0;r<e.length;r++){if(e[r].value===i){e[r].selected=!0,s&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Td(e,t,i){if(t!=null&&(t=""+ni(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+ni(i):""}function Md(e,t,i,s){if(t==null){if(s!=null){if(i!=null)throw Error(E(92));if(Z(s)){if(1<s.length)throw Error(E(93));s=s[0]}i=s}i==null&&(i=""),t=i}i=ni(t),e.defaultValue=i,s=e.textContent,s===i&&s!==""&&s!==null&&(e.value=s),el(e)}function ga(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var Eg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ad(e,t,i){var s=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?s?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":s?e.setProperty(t,i):typeof i!="number"||i===0||Eg.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function Dd(e,t,i){if(t!=null&&typeof t!="object")throw Error(E(62));if(e=e.style,i!=null){for(var s in i)!i.hasOwnProperty(s)||t!=null&&t.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="",nt=!0);for(var r in t)s=t[r],t.hasOwnProperty(r)&&i[r]!==s&&(Ad(e,r,s),nt=!0)}else for(var n in t)t.hasOwnProperty(n)&&Ad(e,n,t[n])}function sl(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var jg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Tg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _n(e){return Tg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ni(){}var al=null;function rl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _a=null,va=null;function Rd(e){var t=ha(e);if(t&&(e=t.stateNode)){var i=e[Xt]||null;e:switch(e=t.stateNode,t.type){case"input":if(tl(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+pi(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var s=i[t];if(s!==e&&s.form===e.form){var r=s[Xt]||null;if(!r)throw Error(E(90));tl(s,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<i.length;t++)s=i[t],s.form===e.form&&Ed(s)}break e;case"textarea":Td(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&ma(e,!!i.multiple,t,!1)}}}var nl=!1;function Nd(e,t,i){if(nl)return e(t,i);nl=!0;try{var s=e(t);return s}finally{if(nl=!1,(_a!==null||va!==null)&&(vo(),_a&&(t=_a,e=va,va=_a=null,Rd(t),e)))for(t=0;t<e.length;t++)Rd(e[t])}}function lr(e,t){var i=e.stateNode;if(i===null)return null;var s=i[Xt]||null;if(s===null)return null;i=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(E(231,t,typeof i));return i}var Yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ol=!1;if(Yi)try{var cr={};Object.defineProperty(cr,"passive",{get:function(){ol=!0}}),window.addEventListener("test",cr,cr),window.removeEventListener("test",cr,cr)}catch{ol=!1}var ps=null,ll=null,vn=null;function Ld(){if(vn)return vn;var e,t=ll,i=t.length,s,r="value"in ps?ps.value:ps.textContent,n=r.length;for(e=0;e<i&&t[e]===r[e];e++);var j=i-e;for(s=1;s<=j&&t[i-s]===r[n-s];s++);return vn=r.slice(e,1<s?1-s:void 0)}function bn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function xn(){return!0}function zd(){return!1}function Wt(e){function t(i,s,r,n,j){this._reactName=i,this._targetInst=r,this.type=s,this.nativeEvent=n,this.target=j,this.currentTarget=null;for(var U in e)e.hasOwnProperty(U)&&(i=e[U],this[U]=i?i(n):n[U]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?xn:zd,this.isPropagationStopped=zd,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=xn)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=xn)},persist:function(){},isPersistent:xn}),t}var ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yn=Wt(ms),ur=C({},ms,{view:0,detail:0}),Mg=Wt(ur),cl,ul,dr,wn=C({},ur,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==dr&&(dr&&e.type==="mousemove"?(cl=e.screenX-dr.screenX,ul=e.screenY-dr.screenY):ul=cl=0,dr=e),cl)},movementY:function(e){return"movementY"in e?e.movementY:ul}}),Od=Wt(wn),Ag=C({},wn,{dataTransfer:0}),Dg=Wt(Ag),Rg=C({},ur,{relatedTarget:0}),dl=Wt(Rg),Ng=C({},ms,{animationName:0,elapsedTime:0,pseudoElement:0}),Lg=Wt(Ng),zg=C({},ms,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Og=Wt(zg),Bg=C({},ms,{data:0}),Bd=Wt(Bg),Hg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ug={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$g={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ig(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=$g[e])?!!t[e]:!1}function hl(){return Ig}var qg=C({},ur,{key:function(e){if(e.key){var t=Hg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=bn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ug[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hl,charCode:function(e){return e.type==="keypress"?bn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?bn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Fg=Wt(qg),Vg=C({},wn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hd=Wt(Vg),Pg=C({},ms,{submitter:0}),Wg=Wt(Pg),Gg=C({},ur,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hl}),Kg=Wt(Gg),Yg=C({},ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xg=Wt(Yg),Zg=C({},wn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qg=Wt(Zg),Jg=C({},ms,{newState:0,oldState:0,source:0}),e_=Wt(Jg),t_=[9,13,27,32],fl=Yi&&"CompositionEvent"in window,hr=null;Yi&&"documentMode"in document&&(hr=document.documentMode);var i_=Yi&&"TextEvent"in window&&!hr,Ud=Yi&&(!fl||hr&&8<hr&&11>=hr),$d=" ",Id=!1;function qd(e,t){switch(e){case"keyup":return t_.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ba=!1;function s_(e,t){switch(e){case"compositionend":return Fd(t);case"keypress":return t.which!==32?null:(Id=!0,$d);case"textInput":return e=t.data,e===$d&&Id?null:e;default:return null}}function a_(e,t){if(ba)return e==="compositionend"||!fl&&qd(e,t)?(e=Ld(),vn=ll=ps=null,ba=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ud&&t.locale!=="ko"?null:t.data;default:return null}}var r_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!r_[e.type]:t==="textarea"}function Pd(e,t,i,s){_a?va?va.push(s):va=[s]:_a=s,t=Co(t,"onChange"),0<t.length&&(i=new yn("onChange","change",null,i,s),e.push({event:i,listeners:t}))}var fr=null,pr=null;function n_(e){Np(e,0)}function Sn(e){var t=or(e);if(Ed(t))return e}function Wd(e,t){if(e==="change")return t}var Gd=!1;if(Yi){var pl;if(Yi){var ml="oninput"in document;if(!ml){var Kd=document.createElement("div");Kd.setAttribute("oninput","return;"),ml=typeof Kd.oninput=="function"}pl=ml}else pl=!1;Gd=pl&&(!document.documentMode||9<document.documentMode)}function Yd(){fr&&(fr.detachEvent("onpropertychange",Xd),pr=fr=null)}function Xd(e){if(e.propertyName==="value"&&Sn(pr)){var t=[];Pd(t,pr,e,rl(e)),Nd(n_,t)}}function o_(e,t,i){e==="focusin"?(Yd(),fr=t,pr=i,fr.attachEvent("onpropertychange",Xd)):e==="focusout"&&Yd()}function l_(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Sn(pr)}function c_(e,t){if(e==="click")return Sn(t)}function u_(e,t){if(e==="input"||e==="change")return Sn(t)}function d_(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var oi=typeof Object.is=="function"?Object.is:d_;function mr(e,t){if(oi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),s=Object.keys(t);if(i.length!==s.length)return!1;for(s=0;s<i.length;s++){var r=i[s];if(!oe.call(t,r)||!oi(e[r],t[r]))return!1}return!0}function gl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qd(e,t){var i=Zd(e);e=0;for(var s;i;){if(i.nodeType===3){if(s=e+i.textContent.length,e<=t&&s>=t)return{node:i,offset:t-e};e=s}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Zd(i)}}function Jd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Jd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function eh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=gl(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=gl(e.document)}return t}function _l(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var h_=Yi&&"documentMode"in document&&11>=document.documentMode,xa=null,vl=null,gr=null,bl=!1;function th(e,t,i){var s=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;bl||xa==null||xa!==gl(s)||(s=xa,"selectionStart"in s&&_l(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),gr&&mr(gr,s)||(gr=s,s=Co(vl,"onSelect"),0<s.length&&(t=new yn("onSelect","select",null,t,i),e.push({event:t,listeners:s}),t.target=xa)))}function Vs(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var ya={animationend:Vs("Animation","AnimationEnd"),animationiteration:Vs("Animation","AnimationIteration"),animationstart:Vs("Animation","AnimationStart"),transitionrun:Vs("Transition","TransitionRun"),transitionstart:Vs("Transition","TransitionStart"),transitioncancel:Vs("Transition","TransitionCancel"),transitionend:Vs("Transition","TransitionEnd")},xl={},ih={};Yi&&(ih=document.createElement("div").style,"AnimationEvent"in window||(delete ya.animationend.animation,delete ya.animationiteration.animation,delete ya.animationstart.animation),"TransitionEvent"in window||delete ya.transitionend.transition);function Ps(e){if(xl[e])return xl[e];if(!ya[e])return e;var t=ya[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in ih)return xl[e]=t[i];return e}var sh=Ps("animationend"),ah=Ps("animationiteration"),rh=Ps("animationstart"),f_=Ps("transitionrun"),p_=Ps("transitionstart"),m_=Ps("transitioncancel"),nh=Ps("transitionend"),oh=new Map,yl="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yl.push("scrollEnd");function Ei(e,t){oh.set(e,t),Fs(t,[e])}var g_=0;function Xi(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ai.identifierPrefix;var i=g_++;return e="_"+e+"t_"+i.toString(32)+"_",t.autoName=e}function lh(e){if(e==null||typeof e=="string")return e;var t=null,i=Ia;if(i!==null)for(var s=0;s<i.length;s++){var r=e[i[s]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function Zi(e,t){return e=lh(e),t=lh(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Cn=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},mi=[],wa=0,wl=0;function kn(){for(var e=wa,t=wl=wa=0;t<e;){var i=mi[t];mi[t++]=null;var s=mi[t];mi[t++]=null;var r=mi[t];mi[t++]=null;var n=mi[t];if(mi[t++]=null,s!==null&&r!==null){var j=s.pending;j===null?r.next=r:(r.next=j.next,j.next=r),s.pending=r}n!==0&&ch(i,r,n)}}function En(e,t,i,s){mi[wa++]=e,mi[wa++]=t,mi[wa++]=i,mi[wa++]=s,wl|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function Sl(e,t,i,s){return En(e,t,i,s),jn(e)}function Ws(e,t){return En(e,null,null,t),jn(e)}function ch(e,t,i){e.lanes|=i;var s=e.alternate;s!==null&&(s.lanes|=i);for(var r=!1,n=e.return;n!==null;)n.childLanes|=i,s=n.alternate,s!==null&&(s.childLanes|=i),n.tag===22&&(e=n.stateNode,e===null||e._visibility&1||(r=!0)),e=n,n=n.return;return e.tag===3?(n=e.stateNode,r&&t!==null&&(r=31-ri(i),e=n.hiddenUpdates,s=e[r],s===null?e[r]=[t]:s.push(t),t.lane=i|536870912),n):null}function jn(e){if(50<Hr)throw Hr=0,_o=null,Error(E(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Sa={};function __(e,t,i,s){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zt(e,t,i,s){return new __(e,t,i,s)}function Cl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qi(e,t){var i=e.alternate;return i===null?(i=Zt(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&1206910976,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function uh(e,t){e.flags&=1206910978;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Tn(e,t,i,s,r,n){var j=0;if(s=e,typeof s=="function")Cl(s)&&(j=1);else if(typeof s=="string")j=Pv(e,i,Ue.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(s){case F:return e=Zt(31,i,t,r),e.elementType=F,e.lanes=n,e;case q:return Gs(i.children,r,n,t);case V:j=8,r|=24;break;case B:return e=Zt(12,i,t,r|2),e.elementType=B,e.lanes=n,e;case le:return e=Zt(13,i,t,r),e.elementType=le,e.lanes=n,e;case K:return e=Zt(19,i,t,r),e.elementType=K,e.lanes=n,e;case X:case H:return e=r|32,e=Zt(30,i,t,e),e.elementType=H,e.lanes=n,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case Q:j=10;break e;case G:j=9;break e;case te:j=11;break e;case k:j=14;break e;case L:j=16,s=null;break e}j=29,i=Error(E(130,e===null?"null":typeof e,"")),s=null}return t=Zt(j,i,t,r),t.elementType=e,t.type=s,t.lanes=n,t}function Gs(e,t,i,s){return e=Zt(7,e,s,t),e.lanes=i,e}function kl(e,t,i){return e=Zt(6,e,null,t),e.lanes=i,e}function dh(e){var t=Zt(18,null,null,0);return t.stateNode=e,t}function El(e,t,i){return t=Zt(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var hh=new WeakMap;function gi(e,t){if(typeof e=="object"&&e!==null){var i=hh.get(e);return i!==void 0?i:(t={value:e,source:t,stack:jt(t)},hh.set(e,t),t)}return{value:e,source:t,stack:jt(t)}}var Ca=[],ka=0,Mn=null,_r=0,_i=[],vi=0,gs=null,Li=1,zi="";function Ji(e,t){Ca[ka++]=_r,Ca[ka++]=Mn,Mn=e,_r=t}function fh(e,t,i){_i[vi++]=Li,_i[vi++]=zi,_i[vi++]=gs,gs=e;var s=Li;e=zi;var r=32-ri(s)-1;s&=~(1<<r),i+=1;var n=32-ri(t)+r;if(30<n){var j=r-r%5;n=(s&(1<<j)-1).toString(32),s>>=j,r-=j,Li=1<<32-ri(t)+r|i<<r|s,zi=n+e}else Li=1<<n|i<<r|s,zi=e}function An(e){e.return!==null&&(Ji(e,1),fh(e,1,0))}function jl(e){for(;e===Mn;)Mn=Ca[--ka],Ca[ka]=null,_r=Ca[--ka],Ca[ka]=null;for(;e===gs;)gs=_i[--vi],_i[vi]=null,zi=_i[--vi],_i[vi]=null,Li=_i[--vi],_i[vi]=null}function ph(e,t){_i[vi++]=Li,_i[vi++]=zi,_i[vi++]=gs,Li=t.id,zi=t.overflow,gs=e}var zt=null,vt=null,Xe=!1,_s=null,bi=!1,Tl=Error(E(519));function vs(e){var t=Error(E(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw vr(gi(t,e)),Tl}function mh(e){var t=e.stateNode,i=e.type,s=e.memoizedProps;switch(t[Ht]=e,t[Xt]=s,i){case"dialog":Qe("cancel",t),Qe("close",t);break;case"iframe":case"object":case"embed":Qe("load",t);break;case"video":case"audio":for(i=0;i<$r.length;i++)Qe($r[i],t);break;case"source":Qe("error",t);break;case"img":case"image":case"link":Qe("error",t),Qe("load",t);break;case"details":Qe("toggle",t);break;case"input":Qe("invalid",t),jd(t,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Qe("invalid",t);break;case"textarea":Qe("invalid",t),Md(t,s.value,s.defaultValue,s.children)}i=s.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||s.suppressHydrationWarning===!0||Bp(t.textContent,i)?(s.popover!=null&&(Qe("beforetoggle",t),Qe("toggle",t)),s.onScroll!=null&&Qe("scroll",t),s.onScrollEnd!=null&&Qe("scrollend",t),s.onClick!=null&&(t.onclick=Ni),t=!0):t=!1,t||vs(e,!0)}function Dn(e){for(zt=e.return;zt;)switch(zt.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:zt=zt.return}}function Ea(e){if(e!==zt)return!1;if(!Xe)return Dn(e),Xe=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||au(e.type,e.memoizedProps)),i=!i),i&&vt&&vs(e),Dn(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));vt=im(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));vt=im(e)}else t===27?(t=vt,Ls(e.type)?(e=fu,fu=null,vt=e):vt=t):vt=zt?yi(e.stateNode.nextSibling):null;return!0}function Ks(){vt=zt=null,Xe=!1}function Ml(){var e=_s;return e!==null&&(ei===null?ei=e:ei.push.apply(ei,e),_s=null),e}function vr(e){_s===null?_s=[e]:_s.push(e)}var Al=be(null),Ys=null,es=null;function bs(e,t,i){Ee(Al,t._currentValue),t._currentValue=i}function ts(e){e._currentValue=Al.current,ve(Al)}function Rn(e,t,i){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===i)break;e=e.return}}function Dl(e,t,i,s){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var n=r.dependencies;if(n!==null){var j=r.child;n=n.firstContext;e:for(;n!==null;){var U=n;n=r;for(var ee=0;ee<t.length;ee++)if(U.context===t[ee]){n.lanes|=i,U=n.alternate,U!==null&&(U.lanes|=i),Rn(n.return,i,e),s||(j=null);break e}n=U.next}}else if(r.tag===18){if(j=r.return,j===null)throw Error(E(341));j.lanes|=i,n=j.alternate,n!==null&&(n.lanes|=i),Rn(j,i,e),j=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=i,j=r.alternate,j!==null&&(j.lanes|=i),Rn(r.return,i,e),j=r.child,j=j!==null?j.sibling:null):j=r.child;if(j!==null)j.return=r;else for(j=r;j!==null;){if(j===e){j=null;break}if(r=j.sibling,r!==null){r.return=j.return,j=r;break}j=j.return}r=j}}function Xs(e,t,i,s){e=null;for(var r=t,n=!1;r!==null;){if(!n){if((r.flags&524288)!==0)n=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var j=r.alternate;if(j===null)throw Error(E(387));if(j=j.memoizedProps,j!==null){var U=r.type;oi(r.pendingProps.value,j.value)||(e!==null?e.push(U):e=[U])}}else if(r===Ie.current){if(j=r.alternate,j===null)throw Error(E(387));j.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Za):e=[Za])}r=r.return}return e!==null&&Dl(t,e,i,s),t.flags|=262144,e!==null}function Nn(e){for(e=e.firstContext;e!==null;){if(!oi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Zs(e){Ys=e,es=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ut(e){return gh(Ys,e)}function Ln(e,t){return Ys===null&&Zs(e),gh(e,t)}function gh(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},es===null){if(e===null)throw Error(E(308));es=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else es=es.next=t;return i}var v_=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,s){e.push(s)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},b_=p.unstable_scheduleCallback,x_=p.unstable_NormalPriority,Tt={$$typeof:Q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Rl(){return{controller:new v_,data:new Map,refCount:0}}function br(e){e.refCount--,e.refCount===0&&b_(x_,function(){e.controller.abort()})}function _h(e,t){if((e.pendingLanes&4194048)!==0){var i=e.transitionTypes;for(i===null&&(i=e.transitionTypes=[]),e=0;e<t.length;e++){var s=t[e];i.indexOf(s)===-1&&i.push(s)}}}var xr=null;function y_(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var yr=null,Nl=0,Qs=0,ja=null;function w_(e,t){if(yr===null){var i=yr=[];Nl=0,Qs=Yc(),ja={status:"pending",value:void 0,then:function(s){i.push(s)}}}return Nl++,t.then(vh,vh),t}function vh(){if(--Nl===0&&(xr=null,yr!==null)){ja!==null&&(ja.status="fulfilled");var e=yr;yr=null,Qs=0,ja=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function S_(e,t){var i=[],s={status:"pending",value:null,reason:null,then:function(r){i.push(r)}};return e.then(function(){s.status="fulfilled",s.value=t;for(var r=0;r<i.length;r++)(0,i[r])(t)},function(r){for(s.status="rejected",s.reason=r,r=0;r<i.length;r++)(0,i[r])(void 0)}),s}var bh=se.S;se.S=function(e,t){if(hp=Ae(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&w_(e,t),xr!==null)for(var i=Pa;i!==null;)_h(i,xr),i=i.next;if(i=e.types,i!==null){for(var s=Pa;s!==null;)_h(s,i),s=s.next;if(Qs!==0){s=xr,s===null&&(s=xr=[]);for(var r=0;r<i.length;r++){var n=i[r];s.indexOf(n)===-1&&s.push(n)}}}bh!==null&&bh(e,t)};var Js=be(null);function Ll(){var e=Js.current;return e!==null?e:gt.pooledCache}function zn(e,t){t===null?Ee(Js,Js.current):Ee(Js,t.pool)}function xh(){var e=Ll();return e===null?null:{parent:Tt._currentValue,pool:e}}var Ta=Error(E(460)),zl=Error(E(474)),On=Error(E(542)),Bn={then:function(){}};function yh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function wh(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(Ni,Ni),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ch(e),e===void 0&&!("reason"in t)?Error(E(600)):e;default:if(typeof t.status=="string")t.then(Ni,Ni);else{if(e=gt,e!==null&&100<e.shellSuspendCounter)throw Error(E(482));e=t,e.status="pending",e.then(function(s){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=s}},function(s){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=s}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ch(e),e}throw ta=t,Ta}}function ea(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(ta=i,Ta):i}}var ta=null;function Sh(){if(ta===null)throw Error(E(459));var e=ta;return ta=null,e}function Ch(e){if(e===Ta||e===On)throw Error(E(483))}var Ma=null,wr=0;function Hn(e){var t=wr;return wr+=1,Ma===null&&(Ma=[]),wh(Ma,e,t)}function xs(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Un(e,t){throw t.$$typeof===y?Error(E(525)):(e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function kh(e){function t(de,re){if(e){var me=de.deletions;me===null?(de.deletions=[re],de.flags|=16):me.push(re)}}function i(de,re){if(!e)return null;for(;re!==null;)t(de,re),re=re.sibling;return null}function s(de){for(var re=new Map;de!==null;)de.key===null?re.set(de.index,de):re.set(de.key,de),de=de.sibling;return re}function r(de,re){return de=Qi(de,re),de.index=0,de.sibling=null,de}function n(de,re,me){return de.index=me,e?(me=de.alternate,me!==null?(me=me.index,me<re?(de.flags|=2,re):me):(de.flags|=134217730,re)):(de.flags|=1048576,re)}function j(de){return e&&de.alternate===null&&(de.flags|=134217730),de}function U(de,re,me,xe){return re===null||re.tag!==6?(re=kl(me,de.mode,xe),re.return=de,re):(re=r(re,me),re.return=de,re)}function ee(de,re,me,xe){var Le=me.type;return Le===q?(de=_e(de,re,me.props.children,xe,me.key),xs(de,me),de):re!==null&&(re.elementType===Le||typeof Le=="object"&&Le!==null&&Le.$$typeof===L&&ea(Le)===re.type)?(re=r(re,me.props),xs(re,me),re.return=de,re):(re=Tn(me.type,me.key,me.props,null,de.mode,xe),xs(re,me),re.return=de,re)}function he(de,re,me,xe){return re===null||re.tag!==4||re.stateNode.containerInfo!==me.containerInfo||re.stateNode.implementation!==me.implementation?(re=El(me,de.mode,xe),re.return=de,re):(re=r(re,me.children||[]),re.return=de,re)}function _e(de,re,me,xe,Le){return re===null||re.tag!==7?(re=Gs(me,de.mode,xe,Le),re.return=de,re):(re=r(re,me),re.return=de,re)}function ye(de,re,me){if(typeof re=="string"&&re!==""||typeof re=="number"||typeof re=="bigint")return re=kl(""+re,de.mode,me),re.return=de,re;if(typeof re=="object"&&re!==null){switch(re.$$typeof){case D:return me=Tn(re.type,re.key,re.props,null,de.mode,me),xs(me,re),me.return=de,me;case $:return re=El(re,de.mode,me),re.return=de,re;case L:return re=ea(re),ye(de,re,me)}if(Z(re)||P(re))return re=Gs(re,de.mode,me,null),re.return=de,re;if(typeof re.then=="function")return ye(de,Hn(re),me);if(re.$$typeof===Q)return ye(de,Ln(de,re),me);Un(de,re)}return null}function ue(de,re,me,xe){var Le=re!==null?re.key:null;if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return Le!==null?null:U(de,re,""+me,xe);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case D:return me.key===Le?ee(de,re,me,xe):null;case $:return me.key===Le?he(de,re,me,xe):null;case L:return me=ea(me),ue(de,re,me,xe)}if(Z(me)||P(me))return Le!==null?null:_e(de,re,me,xe,null);if(typeof me.then=="function")return ue(de,re,Hn(me),xe);if(me.$$typeof===Q)return ue(de,re,Ln(de,me),xe);Un(de,me)}return null}function ge(de,re,me,xe,Le){if(typeof xe=="string"&&xe!==""||typeof xe=="number"||typeof xe=="bigint")return de=de.get(me)||null,U(re,de,""+xe,Le);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case D:return de=de.get(xe.key===null?me:xe.key)||null,ee(re,de,xe,Le);case $:return de=de.get(xe.key===null?me:xe.key)||null,he(re,de,xe,Le);case L:return xe=ea(xe),ge(de,re,me,xe,Le)}if(Z(xe)||P(xe))return de=de.get(me)||null,_e(re,de,xe,Le,null);if(typeof xe.then=="function")return ge(de,re,me,Hn(xe),Le);if(xe.$$typeof===Q)return ge(de,re,me,Ln(re,xe),Le);Un(re,xe)}return null}function De(de,re,me,xe){for(var Le=null,et=null,He=re,qe=re=0,Dt=null;He!==null&&qe<me.length;qe++){He.index>qe?(Dt=He,He=null):Dt=He.sibling;var it=ue(de,He,me[qe],xe);if(it===null){He===null&&(He=Dt);break}e&&He&&it.alternate===null&&t(de,He),re=n(it,re,qe),et===null?Le=it:et.sibling=it,et=it,He=Dt}if(qe===me.length)return i(de,He),Xe&&Ji(de,qe),Le;if(He===null){for(;qe<me.length;qe++)He=ye(de,me[qe],xe),He!==null&&(re=n(He,re,qe),et===null?Le=He:et.sibling=He,et=He);return Xe&&Ji(de,qe),Le}for(He=s(He);qe<me.length;qe++)Dt=ge(He,de,qe,me[qe],xe),Dt!==null&&(e&&(it=Dt.alternate,it!==null&&He.delete(it.key===null?qe:it.key)),re=n(Dt,re,qe),et===null?Le=Dt:et.sibling=Dt,et=Dt);return e&&He.forEach(function(Us){return t(de,Us)}),Xe&&Ji(de,qe),Le}function ze(de,re,me,xe){if(me==null)throw Error(E(151));for(var Le=null,et=null,He=re,qe=re=0,Dt=null,it=me.next();He!==null&&!it.done;qe++,it=me.next()){He.index>qe?(Dt=He,He=null):Dt=He.sibling;var Us=ue(de,He,it.value,xe);if(Us===null){He===null&&(He=Dt);break}e&&He&&Us.alternate===null&&t(de,He),re=n(Us,re,qe),et===null?Le=Us:et.sibling=Us,et=Us,He=Dt}if(it.done)return i(de,He),Xe&&Ji(de,qe),Le;if(He===null){for(;!it.done;qe++,it=me.next())it=ye(de,it.value,xe),it!==null&&(re=n(it,re,qe),et===null?Le=it:et.sibling=it,et=it);return Xe&&Ji(de,qe),Le}for(He=s(He);!it.done;qe++,it=me.next())it=ge(He,de,qe,it.value,xe),it!==null&&(e&&(Dt=it.alternate,Dt!==null&&He.delete(Dt.key===null?qe:Dt.key)),re=n(it,re,qe),et===null?Le=it:et.sibling=it,et=it);return e&&He.forEach(function(s1){return t(de,s1)}),Xe&&Ji(de,qe),Le}function Ge(de,re,me,xe){if(typeof me=="object"&&me!==null&&me.type===q&&me.key===null&&me.props.ref===void 0&&(me=me.props.children),typeof me=="object"&&me!==null){switch(me.$$typeof){case D:e:{for(var Le=me.key;re!==null;){if(re.key===Le){if(Le=me.type,Le===q){if(re.tag===7){i(de,re.sibling),xe=r(re,me.props.children),xs(xe,me),xe.return=de,de=xe;break e}}else if(re.elementType===Le||typeof Le=="object"&&Le!==null&&Le.$$typeof===L&&ea(Le)===re.type){i(de,re.sibling),xe=r(re,me.props),xs(xe,me),xe.return=de,de=xe;break e}i(de,re);break}else t(de,re);re=re.sibling}me.type===q?(xe=Gs(me.props.children,de.mode,xe,me.key),xs(xe,me),xe.return=de,de=xe):(xe=Tn(me.type,me.key,me.props,null,de.mode,xe),xs(xe,me),xe.return=de,de=xe)}return j(de);case $:e:{for(Le=me.key;re!==null;){if(re.key===Le)if(re.tag===4&&re.stateNode.containerInfo===me.containerInfo&&re.stateNode.implementation===me.implementation){i(de,re.sibling),xe=r(re,me.children||[]),xe.return=de,de=xe;break e}else{i(de,re);break}else t(de,re);re=re.sibling}xe=El(me,de.mode,xe),xe.return=de,de=xe}return j(de);case L:return me=ea(me),Ge(de,re,me,xe)}if(Z(me))return De(de,re,me,xe);if(P(me)){if(Le=P(me),typeof Le!="function")throw Error(E(150));return me=Le.call(me),ze(de,re,me,xe)}if(typeof me.then=="function")return Ge(de,re,Hn(me),xe);if(me.$$typeof===Q)return Ge(de,re,Ln(de,me),xe);Un(de,me)}return typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint"?(me=""+me,re!==null&&re.tag===6?(i(de,re.sibling),xe=r(re,me),xe.return=de,de=xe):(i(de,re),xe=kl(me,de.mode,xe),xe.return=de,de=xe),j(de)):i(de,re)}return function(de,re,me,xe){try{wr=0;var Le=Ge(de,re,me,xe);return Ma=null,Le}catch(He){if(He===Ta||He===On)throw He;var et=Zt(29,He,null,de.mode);return et.lanes=xe,et.return=de,et}finally{}}}var ia=kh(!0),Eh=kh(!1),ys=!1;function Ol(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Bl(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ws(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ss(e,t,i){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(ot&2)!==0){var r=s.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),s.pending=t,t=jn(e),ch(e,null,i),t}return En(e,s,t,i),jn(e)}function Sr(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var s=t.lanes;s&=e.pendingLanes,i|=s,t.lanes=i,fd(e,i)}}function Hl(e,t){var i=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,i===s)){var r=null,n=null;if(i=i.firstBaseUpdate,i!==null){do{var j={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};n===null?r=n=j:n=n.next=j,i=i.next}while(i!==null);n===null?r=n=t:n=n.next=t}else r=n=t;i={baseState:s.baseState,firstBaseUpdate:r,lastBaseUpdate:n,shared:s.shared,callbacks:s.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var Ul=!1;function Cr(){if(Ul){var e=ja;if(e!==null)throw e}}function kr(e,t,i,s){Ul=!1;var r=e.updateQueue;ys=!1;var n=r.firstBaseUpdate,j=r.lastBaseUpdate,U=r.shared.pending;if(U!==null){r.shared.pending=null;var ee=U,he=ee.next;ee.next=null,j===null?n=he:j.next=he,j=ee;var _e=e.alternate;_e!==null&&(_e=_e.updateQueue,U=_e.lastBaseUpdate,U!==j&&(U===null?_e.firstBaseUpdate=he:U.next=he,_e.lastBaseUpdate=ee))}if(n!==null){var ye=r.baseState;j=0,_e=he=ee=null,U=n;do{var ue=U.lane&-536870913,ge=ue!==U.lane;if(ge?(Je&ue)===ue:(s&ue)===ue){ue!==0&&ue===Qs&&(Ul=!0),_e!==null&&(_e=_e.next={lane:0,tag:U.tag,payload:U.payload,callback:null,next:null});e:{var De=e,ze=U;ue=t;var Ge=i;switch(ze.tag){case 1:if(De=ze.payload,typeof De=="function"){ye=De.call(Ge,ye,ue);break e}ye=De;break e;case 3:De.flags=De.flags&-65537|128;case 0:if(De=ze.payload,ue=typeof De=="function"?De.call(Ge,ye,ue):De,ue==null)break e;ye=C({},ye,ue);break e;case 2:ys=!0}}ue=U.callback,ue!==null&&(e.flags|=64,ge&&(e.flags|=8192),ge=r.callbacks,ge===null?r.callbacks=[ue]:ge.push(ue))}else ge={lane:ue,tag:U.tag,payload:U.payload,callback:U.callback,next:null},_e===null?(he=_e=ge,ee=ye):_e=_e.next=ge,j|=ue;if(U=U.next,U===null){if(U=r.shared.pending,U===null)break;ge=U,U=ge.next,ge.next=null,r.lastBaseUpdate=ge,r.shared.pending=null}}while(!0);_e===null&&(ee=ye),r.baseState=ee,r.firstBaseUpdate=he,r.lastBaseUpdate=_e,n===null&&(r.shared.lanes=0),As|=j,e.lanes=j,e.memoizedState=ye}}function jh(e,t){if(typeof e!="function")throw Error(E(191,e));e.call(t)}function Th(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)jh(i[e],t)}var Cs=be(null),$n=be(0);function Mh(e,t){e=ns,Ee($n,e),Ee(Cs,t),ns=e|t.baseLanes}function $l(){Ee($n,ns),Ee(Cs,Cs.current)}function Il(){ns=$n.current,ve(Cs),ve($n)}var $t=be(null),Pt=null;function ks(e){var t=e.alternate;Ee(It,It.current&1),Ee($t,e),Pt===null&&(t===null||Cs.current!==null||t.memoizedState!==null)&&(Pt=e)}function ql(e){Ee(It,It.current),Ee($t,e),Pt===null&&(Pt=e)}function Ah(e){e.tag===22?(Ee(It,It.current),Ee($t,e),Pt===null&&(Pt=e)):Es()}function Es(){Ee(It,It.current),Ee($t,$t.current)}function li(e){ve($t),Pt===e&&(Pt=null),ve(It)}var It=be(0);function Er(e,t){Ee($t,$t.current),Ee(It,t)}function Fl(e){ve(It),ve($t),Pt===e&&(Pt=null)}function In(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||du(i)||hu(i)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var is=0,We=null,pt=null,Mt=null,qn=!1,Aa=!1,sa=!1,Fn=0,jr=0,Da=null,C_=0;function Ct(){throw Error(E(321))}function Vl(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!oi(e[i],t[i]))return!1;return!0}function Pl(e,t,i,s,r,n){return is=n,We=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,se.H=e===null||e.memoizedState===null?pf:mf,sa=!1,n=i(s,r),sa=!1,Aa&&(n=Rh(t,i,s,r)),Dh(e),n}function Dh(e){se.H=Xn;var t=pt!==null&&pt.next!==null;if(is=0,Mt=pt=We=null,qn=!1,jr=0,Da=null,t)throw Error(E(300));e===null||At||(e=e.dependencies,e!==null&&Nn(e)&&(At=!0))}function Rh(e,t,i,s){We=e;var r=0;do{if(Aa&&(Da=null),jr=0,Aa=!1,25<=r)throw Error(E(301));if(r+=1,Mt=pt=null,e.updateQueue!=null){var n=e.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}se.H=R_,n=t(i,s)}while(Aa);return n}function k_(){var e=se.H,t=e.useState()[0];return t=typeof t.then=="function"?Tr(t):t,e=e.useState()[0],(pt!==null?pt.memoizedState:null)!==e&&(We.flags|=1024),t}function Wl(){var e=Fn!==0;return Fn=0,e}function Gl(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function Kl(e){if(qn){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qn=!1}is=0,Mt=pt=We=null,Aa=!1,jr=Fn=0,Da=null}function Gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Mt===null?We.memoizedState=Mt=e:Mt=Mt.next=e,Mt}function Et(){if(pt===null){var e=We.alternate;e=e!==null?e.memoizedState:null}else e=pt.next;var t=Mt===null?We.memoizedState:Mt.next;if(t!==null)Mt=t,pt=e;else{if(e===null)throw We.alternate===null?Error(E(467)):Error(E(310));pt=e,e={memoizedState:pt.memoizedState,baseState:pt.baseState,baseQueue:pt.baseQueue,queue:pt.queue,next:null},Mt===null?We.memoizedState=Mt=e:Mt=Mt.next=e}return Mt}function Vn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tr(e){var t=jr;return jr+=1,Da===null&&(Da=[]),e=wh(Da,e,t),t=We,(Mt===null?t.memoizedState:Mt.next)===null&&(t=t.alternate,se.H=t===null||t.memoizedState===null?pf:mf),e}function Pn(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Tr(e);if(e.$$typeof===J)return;if(e.$$typeof===Q)return Ut(e)}throw Error(E(438,String(e)))}function Yl(e){var t=null,i=We.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var s=We.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(t={data:s.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=Vn(),We.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),s=0;s<e;s++)i[s]=ie;return t.index++,i}function ss(e,t){return typeof t=="function"?t(e):t}function Wn(e){var t=Et();return Xl(t,pt,e)}function Xl(e,t,i){var s=e.queue;if(s===null)throw Error(E(311));s.lastRenderedReducer=i;var r=e.baseQueue,n=s.pending;if(n!==null){if(r!==null){var j=r.next;r.next=n.next,n.next=j}t.baseQueue=r=n,s.pending=null}if(n=e.baseState,r===null)e.memoizedState=n;else{t=r.next;var U=j=null,ee=null,he=t,_e=!1;do{var ye=he.lane&-536870913;if(ye!==he.lane?(Je&ye)===ye:(is&ye)===ye){var ue=he.revertLane;if(ue===0)ee!==null&&(ee=ee.next={lane:0,revertLane:0,gesture:null,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),ye===Qs&&(_e=!0);else if((is&ue)===ue){he=he.next,ue===Qs&&(_e=!0);continue}else ye={lane:0,revertLane:he.revertLane,gesture:null,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null},ee===null?(U=ee=ye,j=n):ee=ee.next=ye,We.lanes|=ue,As|=ue;ye=he.action,sa&&i(n,ye),n=he.hasEagerState?he.eagerState:i(n,ye)}else ue={lane:ye,revertLane:he.revertLane,gesture:he.gesture,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null},ee===null?(U=ee=ue,j=n):ee=ee.next=ue,We.lanes|=ye,As|=ye;he=he.next}while(he!==null&&he!==t);if(ee===null?j=n:ee.next=U,!oi(n,e.memoizedState)&&(At=!0,_e&&(i=ja,i!==null)))throw i;e.memoizedState=n,e.baseState=j,e.baseQueue=ee,s.lastRenderedState=n}return r===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function Zl(e){var t=Et(),i=t.queue;if(i===null)throw Error(E(311));i.lastRenderedReducer=e;var s=i.dispatch,r=i.pending,n=t.memoizedState;if(r!==null){i.pending=null;var j=r=r.next;do n=e(n,j.action),j=j.next;while(j!==r);oi(n,t.memoizedState)||(At=!0),t.memoizedState=n,t.baseQueue===null&&(t.baseState=n),i.lastRenderedState=n}return[n,s]}function Nh(e,t,i){var s=We,r=Et(),n=Xe;if(n){if(i===void 0)throw Error(E(407));i=i()}else i=t();var j=!oi((pt||r).memoizedState,i);if(j&&(r.memoizedState=i,At=!0),r=r.queue,ec(Oh.bind(null,s,r,e),[e]),e=r.getSnapshot!==t||j||Mt!==null&&(Mt.memoizedState.tag&1)!==0,Ra(e?9:8,{destroy:void 0},zh.bind(null,s,r,i,t),null),e){if(s.flags|=2048,gt===null)throw Error(E(349));n||(is&127)!==0||Lh(s,t,i)}return i}function Lh(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=We.updateQueue,t===null?(t=Vn(),We.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function zh(e,t,i,s){t.value=i,t.getSnapshot=s,Bh(t)&&Hh(e)}function Oh(e,t,i){return i(function(){Bh(t)&&Hh(e)})}function Bh(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!oi(e,i)}catch{return!0}}function Hh(e){var t=Ws(e,2);t!==null&&ti(t,e,2)}function Ql(e){var t=Gt();if(typeof e=="function"){var i=e;if(e=i(),sa){ki(!0);try{i()}finally{ki(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:e},t}function Uh(e,t,i,s){return e.baseState=i,Xl(e,pt,typeof s=="function"?s:ss)}function E_(e,t,i,s,r){if(Yn(e))throw Error(E(485));if(e=t.action,e!==null){var n={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(j){n.listeners.push(j)}};se.T!==null?i(!0):n.isTransition=!1,s(n),i=t.pending,i===null?(n.next=t.pending=n,$h(t,n)):(n.next=i.next,t.pending=i.next=n)}}function $h(e,t){var i=t.action,s=t.payload,r=e.state;if(t.isTransition){var n=se.T,j={};j.types=n!==null?n.types:null,se.T=j;try{var U=i(r,s),ee=se.S;ee!==null&&ee(j,U),Ih(e,t,U)}catch(he){Jl(e,t,he)}finally{n!==null&&j.types!==null&&(n.types=j.types),se.T=n}}else try{n=i(r,s),Ih(e,t,n)}catch(he){Jl(e,t,he)}}function Ih(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(s){qh(e,t,s)},function(s){return Jl(e,t,s)}):qh(e,t,i)}function qh(e,t,i){t.status="fulfilled",t.value=i,Fh(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,$h(e,i)))}function Jl(e,t,i){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do t.status="rejected",t.reason=i,Fh(t),t=t.next;while(t!==s)}e.action=null}function Fh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Vh(e,t){return t}function Ph(e,t){if(Xe){var i=gt.formState;if(i!==null){e:{var s=We;if(Xe){if(vt){t:{for(var r=vt,n=bi;r.nodeType!==8;){if(!n){r=null;break t}if(r=yi(r.nextSibling),r===null){r=null;break t}}n=r.data,r=n==="F!"||n==="F"?r:null}if(r){vt=yi(r.nextSibling),s=r.data==="F!";break e}}vs(s)}s=!1}s&&(t=i[0])}}return i=Gt(),i.memoizedState=i.baseState=t,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vh,lastRenderedState:t},i.queue=s,i=df.bind(null,We,s),s.dispatch=i,s=Ql(!1),n=rc.bind(null,We,!1,s.queue),s=Gt(),r={state:t,dispatch:null,action:e,pending:null},s.queue=r,i=E_.bind(null,We,r,n,i),r.dispatch=i,s.memoizedState=e,[t,i,!1]}function Wh(e){var t=Et();return Gh(t,pt,e)}function Gh(e,t,i){if(t=Xl(e,t,Vh)[0],e=Wn(ss)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var s=Tr(t)}catch(j){throw j===Ta?On:j}else s=t;t=Et();var r=t.queue,n=r.dispatch;return i!==t.memoizedState&&(We.flags|=2048,Ra(9,{destroy:void 0},j_.bind(null,r,i),null)),[s,n,e]}function j_(e,t){e.action=t}function Kh(e){var t=Et(),i=pt;if(i!==null)return Gh(t,i,e);Et(),t=t.memoizedState,i=Et();var s=i.queue.dispatch;return i.memoizedState=e,[t,s,!1]}function Ra(e,t,i,s){return e={tag:e,create:i,deps:s,inst:t,next:null},t=We.updateQueue,t===null&&(t=Vn(),We.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(s=i.next,i.next=e,e.next=s,t.lastEffect=e),e}function Yh(){return Et().memoizedState}function Gn(e,t,i,s){var r=Gt();We.flags|=e,r.memoizedState=Ra(1|t,{destroy:void 0},i,s===void 0?null:s)}function Kn(e,t,i,s){var r=Et();s=s===void 0?null:s;var n=r.memoizedState.inst;pt!==null&&s!==null&&Vl(s,pt.memoizedState.deps)?r.memoizedState=Ra(t,n,i,s):(We.flags|=e,r.memoizedState=Ra(1|t,n,i,s))}function Xh(e,t){Gn(8390656,8,e,t)}function ec(e,t){Kn(2048,8,e,t)}function T_(e){We.flags|=4;var t=We.updateQueue;if(t===null)t=Vn(),We.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function Zh(e){var t=Et().memoizedState;return T_({ref:t,nextImpl:e}),function(){if((ot&2)!==0)throw Error(E(440));return t.impl.apply(void 0,arguments)}}function Qh(e,t){return Kn(4,2,e,t)}function Jh(e,t){return Kn(4,4,e,t)}function ef(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function tf(e,t,i){i=i!=null?i.concat([e]):null,Kn(4,4,ef.bind(null,t,e),i)}function tc(){}function sf(e,t){var i=Et();t=t===void 0?null:t;var s=i.memoizedState;return t!==null&&Vl(t,s[1])?s[0]:(i.memoizedState=[e,t],e)}function af(e,t){var i=Et();t=t===void 0?null:t;var s=i.memoizedState;if(t!==null&&Vl(t,s[1]))return s[0];if(s=e(),sa){ki(!0);try{e()}finally{ki(!1)}}return i.memoizedState=[s,t],s}function ic(e,t,i){return i===void 0||(is&1073741824)!==0&&(Je&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=pp(),We.lanes|=e,As|=e,i)}function rf(e,t,i,s){return oi(i,t)?i:Cs.current!==null?(e=ic(e,i,s),oi(e,t)||(At=!0),e):(is&106)===0||(is&1073741824)!==0&&(Je&261930)===0?(At=!0,e.memoizedState=i):(e=pp(),We.lanes|=e,As|=e,t)}function nf(e,t,i,s,r){var n=fe.p;fe.p=n!==0&&8>n?n:8;var j=se.T,U={};U.types=j!==null?j.types:null,se.T=U,rc(e,!1,t,i);try{var ee=r(),he=se.S;if(he!==null&&he(U,ee),ee!==null&&typeof ee=="object"&&typeof ee.then=="function"){var _e=S_(ee,s);Mr(e,t,_e,hi(e))}else Mr(e,t,s,hi(e))}catch(ye){Mr(e,t,{then:function(){},status:"rejected",reason:ye},hi())}finally{fe.p=n,j!==null&&U.types!==null&&(j.types=U.types),se.T=j}}function M_(){}function sc(e,t,i,s){if(e.tag!==5)throw Error(E(476));var r=of(e).queue;nf(e,r,t,W,i===null?M_:function(){return lf(e),i(s)})}function of(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:W,baseState:W,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:W},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function lf(e){var t=of(e);t.next===null&&(t=e.alternate.memoizedState),Mr(e,t.next.queue,{},hi())}function ac(){return Ut(Za)}function cf(){return Et().memoizedState}function uf(){return Et().memoizedState}function A_(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=hi();e=ws(i);var s=Ss(t,e,i);s!==null&&(ti(s,t,i),Sr(s,t,i)),t={cache:Rl()},e.payload=t;return}t=t.return}}function D_(e,t,i){var s=hi();i={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Yn(e)?hf(t,i):(i=Sl(e,t,i,s),i!==null&&(ti(i,e,s),ff(i,t,s)))}function df(e,t,i){var s=hi();Mr(e,t,i,s)}function Mr(e,t,i,s){var r={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Yn(e))hf(t,r);else{var n=e.alternate;if(e.lanes===0&&(n===null||n.lanes===0)&&(n=t.lastRenderedReducer,n!==null))try{var j=t.lastRenderedState,U=n(j,i);if(r.hasEagerState=!0,r.eagerState=U,oi(U,j))return En(e,t,r,0),gt===null&&kn(),!1}catch{}finally{}if(i=Sl(e,t,r,s),i!==null)return ti(i,e,s),ff(i,t,s),!0}return!1}function rc(e,t,i,s){if(s={lane:2,revertLane:Yc(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Yn(e)){if(t)throw Error(E(479))}else t=Sl(e,i,s,2),t!==null&&ti(t,e,2)}function Yn(e){var t=e.alternate;return e===We||t!==null&&t===We}function hf(e,t){Aa=qn=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function ff(e,t,i){if((i&4194048)!==0){var s=t.lanes;s&=e.pendingLanes,i|=s,t.lanes=i,fd(e,i)}}var Xn={readContext:Ut,use:Pn,useCallback:Ct,useContext:Ct,useEffect:Ct,useImperativeHandle:Ct,useLayoutEffect:Ct,useInsertionEffect:Ct,useMemo:Ct,useReducer:Ct,useRef:Ct,useState:Ct,useDebugValue:Ct,useDeferredValue:Ct,useTransition:Ct,useSyncExternalStore:Ct,useId:Ct,useHostTransitionStatus:Ct,useFormState:Ct,useActionState:Ct,useOptimistic:Ct,useMemoCache:Ct,useCacheRefresh:Ct,useEffectEvent:Ct},pf={readContext:Ut,use:Pn,useCallback:function(e,t){return Gt().memoizedState=[e,t===void 0?null:t],e},useContext:Ut,useEffect:Xh,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,Gn(4194308,4,ef.bind(null,t,e),i)},useLayoutEffect:function(e,t){return Gn(4194308,4,e,t)},useInsertionEffect:function(e,t){Gn(4,2,e,t)},useMemo:function(e,t){var i=Gt();t=t===void 0?null:t;var s=e();if(sa){ki(!0);try{e()}finally{ki(!1)}}return i.memoizedState=[s,t],s},useReducer:function(e,t,i){var s=Gt();if(i!==void 0){var r=i(t);if(sa){ki(!0);try{i(t)}finally{ki(!1)}}}else r=t;return s.memoizedState=s.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},s.queue=e,e=e.dispatch=D_.bind(null,We,e),[s.memoizedState,e]},useRef:function(e){var t=Gt();return e={current:e},t.memoizedState=e},useState:function(e){e=Ql(e);var t=e.queue,i=df.bind(null,We,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:tc,useDeferredValue:function(e,t){var i=Gt();return ic(i,e,t)},useTransition:function(){var e=Ql(!1);return e=nf.bind(null,We,e.queue,!0,!1),Gt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var s=We,r=Gt();if(Xe){if(i===void 0)throw Error(E(407));i=i()}else{if(i=t(),gt===null)throw Error(E(349));(Je&127)!==0||Lh(s,t,i)}r.memoizedState=i;var n={value:i,getSnapshot:t};return r.queue=n,Xh(Oh.bind(null,s,n,e),[e]),s.flags|=2048,Ra(9,{destroy:void 0},zh.bind(null,s,n,i,t),null),i},useId:function(){var e=Gt(),t=gt.identifierPrefix;if(Xe){var i=zi,s=Li;i=(s&~(1<<32-ri(s)-1)).toString(32)+i,t="_"+t+"R_"+i,i=Fn++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=C_++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ph,useActionState:Ph,useOptimistic:function(e){var t=Gt();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=rc.bind(null,We,!0,i),i.dispatch=t,[e,t]},useMemoCache:Yl,useCacheRefresh:function(){return Gt().memoizedState=A_.bind(null,We)},useEffectEvent:function(e){var t=Gt(),i={impl:e};return t.memoizedState=i,function(){if((ot&2)!==0)throw Error(E(440));return i.impl.apply(void 0,arguments)}}},mf={readContext:Ut,use:Pn,useCallback:sf,useContext:Ut,useEffect:ec,useImperativeHandle:tf,useInsertionEffect:Qh,useLayoutEffect:Jh,useMemo:af,useReducer:Wn,useRef:Yh,useState:function(){return Wn(ss)},useDebugValue:tc,useDeferredValue:function(e,t){var i=Et();return rf(i,pt.memoizedState,e,t)},useTransition:function(){var e=Wn(ss)[0],t=Et().memoizedState;return[typeof e=="boolean"?e:Tr(e),t]},useSyncExternalStore:Nh,useId:cf,useHostTransitionStatus:ac,useFormState:Wh,useActionState:Wh,useOptimistic:function(e,t){var i=Et();return Uh(i,pt,e,t)},useMemoCache:Yl,useCacheRefresh:uf,useEffectEvent:Zh},R_={readContext:Ut,use:Pn,useCallback:sf,useContext:Ut,useEffect:ec,useImperativeHandle:tf,useInsertionEffect:Qh,useLayoutEffect:Jh,useMemo:af,useReducer:Zl,useRef:Yh,useState:function(){return Zl(ss)},useDebugValue:tc,useDeferredValue:function(e,t){var i=Et();return pt===null?ic(i,e,t):rf(i,pt.memoizedState,e,t)},useTransition:function(){var e=Zl(ss)[0],t=Et().memoizedState;return[typeof e=="boolean"?e:Tr(e),t]},useSyncExternalStore:Nh,useId:cf,useHostTransitionStatus:ac,useFormState:Kh,useActionState:Kh,useOptimistic:function(e,t){var i=Et();return pt!==null?Uh(i,pt,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:Yl,useCacheRefresh:uf,useEffectEvent:Zh};function nc(e,t,i,s){t=e.memoizedState,i=i(s,t),i=i==null?t:C({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var oc={enqueueSetState:function(e,t,i){e=e._reactInternals;var s=hi(),r=ws(s);r.payload=t,i!=null&&(r.callback=i),t=Ss(e,r,s),t!==null&&(ti(t,e,s),Sr(t,e,s))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var s=hi(),r=ws(s);r.tag=1,r.payload=t,i!=null&&(r.callback=i),t=Ss(e,r,s),t!==null&&(ti(t,e,s),Sr(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=hi(),s=ws(i);s.tag=2,t!=null&&(s.callback=t),t=Ss(e,s,i),t!==null&&(ti(t,e,i),Sr(t,e,i))}};function gf(e,t,i,s,r,n,j){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,n,j):t.prototype&&t.prototype.isPureReactComponent?!mr(i,s)||!mr(r,n):!0}function _f(e,t,i,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,s),t.state!==e&&oc.enqueueReplaceState(t,t.state,null)}function aa(e,t){var i=t;if("ref"in t){i={};for(var s in t)s!=="ref"&&(i[s]=t[s])}if(e=e.defaultProps){i===t&&(i=C({},i));for(var r in e)i[r]===void 0&&(i[r]=e[r])}return i}function vf(e){Cn(e)}function bf(e){console.error(e)}function xf(e){Cn(e)}function Zn(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(s){setTimeout(function(){throw s})}}function yf(e,t,i){try{var s=e.onCaughtError;s(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function lc(e,t,i){return i=ws(i),i.tag=3,i.payload={element:null},i.callback=function(){Zn(e,t)},i}function wf(e){return e=ws(e),e.tag=3,e}function Sf(e,t,i,s){var r=i.type.getDerivedStateFromError;if(typeof r=="function"){var n=s.value;e.payload=function(){return r(n)},e.callback=function(){yf(t,i,s)}}var j=i.stateNode;j!==null&&typeof j.componentDidCatch=="function"&&(e.callback=function(){yf(t,i,s),typeof r!="function"&&(Ds===null?Ds=new Set([this]):Ds.add(this));var U=s.stack;this.componentDidCatch(s.value,{componentStack:U!==null?U:""})})}function N_(e,t,i,s,r){if(i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(t=i.alternate,t!==null&&Xs(t,i,r,!0),i=$t.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Pt===null?bo():i.alternate===null&&kt===0&&(kt=3),i.flags&=-257,i.flags|=65536,i.lanes=r,s===Bn?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([s]):t.add(s),Wc(e,s,r)),!1;case 22:return i.flags|=65536,s===Bn?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([s])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([s]):i.add(s)),Wc(e,s,r)),!1}throw Error(E(435,i.tag))}return Wc(e,s,r),bo(),!1}if(Xe)return t=$t.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,s!==Tl&&(e=Error(E(422),{cause:s}),vr(gi(e,i)))):(s!==Tl&&(t=Error(E(423),{cause:s}),vr(gi(t,i))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,s=gi(s,i),r=lc(e.stateNode,s,r),Hl(e,r),kt!==4&&(kt=2)),!1;var n=Error(E(520),{cause:s});if(n=gi(n,i),Br===null?Br=[n]:Br.push(n),kt!==4&&(kt=2),t===null)return!0;s=gi(s,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=r&-r,i.lanes|=e,e=lc(i.stateNode,s,e),Hl(i,e),!1;case 1:if(t=i.type,n=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(Ds===null||!Ds.has(n))))return i.flags|=65536,r&=-r,i.lanes|=r,r=wf(r),Sf(r,e,i,s),Hl(i,r),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var cc=Error(E(461)),At=!1;function Rt(e,t,i,s){t.child=e===null?Eh(t,null,i,s):ia(t,e.child,i,s)}function Cf(e,t,i,s,r){i=i.render;var n=t.ref;if("ref"in s){var j={};for(var U in s)U!=="ref"&&(j[U]=s[U])}else j=s;return Zs(t),s=Pl(e,t,i,j,n,r),U=Wl(),e!==null&&!At?(Gl(e,t,r),as(e,t,r)):(Xe&&U&&An(t),t.flags|=1,Rt(e,t,s,r),t.child)}function kf(e,t,i,s,r){if(e===null){var n=i.type;return typeof n=="function"&&!Cl(n)&&n.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=n,Ef(e,t,n,s,r)):(e=Tn(i.type,null,s,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(n=e.child,!_c(e,r)){var j=n.memoizedProps;if(i=i.compare,i=i!==null?i:mr,i(j,s)&&e.ref===t.ref)return as(e,t,r)}return t.flags|=1,e=Qi(n,s),e.ref=t.ref,e.return=t,t.child=e}function Ef(e,t,i,s,r){if(e!==null){var n=e.memoizedProps;if(mr(n,s)&&e.ref===t.ref)if(At=!1,t.pendingProps=s=n,_c(e,r))(e.flags&131072)!==0&&(At=!0);else return t.lanes=e.lanes,as(e,t,r)}return uc(e,t,i,s,r)}function jf(e,t,i,s){var r=s.children,n=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((t.flags&128)!==0){if(n=n!==null?n.baseLanes|i:i,e!==null){for(s=t.child=e.child,r=0;s!==null;)r=r|s.lanes|s.childLanes,s=s.sibling;s=r&~n}else s=0,t.child=null;return Tf(e,t,n,i,s)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&zn(t,n!==null?n.cachePool:null),n!==null?Mh(t,n):$l(),Ah(t);else return s=t.lanes=536870912,Tf(e,t,n!==null?n.baseLanes|i:i,i,s)}else n!==null?(zn(t,n.cachePool),Mh(t,n),Es(),t.memoizedState=null):(e!==null&&zn(t,null),$l(),Es());return Rt(e,t,r,i),t.child}function Ar(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Tf(e,t,i,s,r){var n=Ll();return n=n===null?null:{parent:Tt._currentValue,pool:n},t.memoizedState={baseLanes:i,cachePool:n},e!==null&&zn(t,null),$l(),Ah(t),e!==null&&Xs(e,t,s,!0),t.childLanes=r,null}function Qn(e,t){return t=Jn({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Mf(e,t,i){return ia(t,e.child,null,i),e=Qn(t,t.pendingProps),e.flags|=2,li(t),t.memoizedState=null,e}function L_(e,t,i){var s=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Xe){if(s.mode==="hidden")return e=Qn(t,s),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ar(null,e);if(ql(t),(e=vt)?(e=tm(e,bi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:gs!==null?{id:Li,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=dh(e),i.return=t,t.child=i,zt=t,vt=null)):e=null,e===null)throw vs(t);return t.lanes=536870912,null}return Qn(t,s)}var n=e.memoizedState;if(n!==null){var j=n.dehydrated;if(ql(t),r)if(t.flags&256)t.flags&=-257,t=Mf(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(E(558));else if(At||Xs(e,t,i,!1),r=(i&e.childLanes)!==0,At||r){if(Cs.current===null){if(s=gt,s!==null&&(j=pd(s,i),j!==0&&j!==n.retryLane))throw n.retryLane=j,Ws(e,j),ti(s,e,j),cc;bo()}t=Mf(e,t,i)}else e=n.treeContext,vt=yi(j.nextSibling),zt=t,Xe=!0,_s=null,bi=!1,e!==null&&ph(t,e),t=Qn(t,s),t.flags|=134221824;return t}return e=Qi(e.child,{mode:s.mode,children:s.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Na(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(E(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function uc(e,t,i,s,r){return Zs(t),i=Pl(e,t,i,s,void 0,r),s=Wl(),e!==null&&!At?(Gl(e,t,r),as(e,t,r)):(Xe&&s&&An(t),t.flags|=1,Rt(e,t,i,r),t.child)}function Af(e,t,i,s,r,n){return Zs(t),t.updateQueue=null,i=Rh(t,s,i,r),Dh(e),s=Wl(),e!==null&&!At?(Gl(e,t,n),as(e,t,n)):(Xe&&s&&An(t),t.flags|=1,Rt(e,t,i,n),t.child)}function Df(e,t,i,s,r){if(Zs(t),t.stateNode===null){var n=Sa,j=i.contextType;typeof j=="object"&&j!==null&&(n=Ut(j)),n=new i(s,n),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=oc,t.stateNode=n,n._reactInternals=t,n=t.stateNode,n.props=s,n.state=t.memoizedState,n.refs={},Ol(t),j=i.contextType,n.context=typeof j=="object"&&j!==null?Ut(j):Sa,n.state=t.memoizedState,j=i.getDerivedStateFromProps,typeof j=="function"&&(nc(t,i,j,s),n.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(j=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),j!==n.state&&oc.enqueueReplaceState(n,n.state,null),kr(t,s,n,r),Cr(),n.state=t.memoizedState),typeof n.componentDidMount=="function"&&(t.flags|=4194308),s=!0}else if(e===null){n=t.stateNode;var U=t.memoizedProps,ee=aa(i,U);n.props=ee;var he=n.context,_e=i.contextType;j=Sa,typeof _e=="object"&&_e!==null&&(j=Ut(_e));var ye=i.getDerivedStateFromProps;_e=typeof ye=="function"||typeof n.getSnapshotBeforeUpdate=="function",U=t.pendingProps!==U,_e||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(U||he!==j)&&_f(t,n,s,j),ys=!1;var ue=t.memoizedState;n.state=ue,kr(t,s,n,r),Cr(),he=t.memoizedState,U||ue!==he||ys?(typeof ye=="function"&&(nc(t,i,ye,s),he=t.memoizedState),(ee=ys||gf(t,i,ee,s,ue,he,j))?(_e||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(t.flags|=4194308)):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=he),n.props=s,n.state=he,n.context=j,s=ee):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{n=t.stateNode,Bl(e,t),j=t.memoizedProps,_e=aa(i,j),n.props=_e,ye=t.pendingProps,ue=n.context,he=i.contextType,ee=Sa,typeof he=="object"&&he!==null&&(ee=Ut(he)),U=i.getDerivedStateFromProps,(he=typeof U=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(j!==ye||ue!==ee)&&_f(t,n,s,ee),ys=!1,ue=t.memoizedState,n.state=ue,kr(t,s,n,r),Cr();var ge=t.memoizedState;j!==ye||ue!==ge||ys||e!==null&&e.dependencies!==null&&Nn(e.dependencies)?(typeof U=="function"&&(nc(t,i,U,s),ge=t.memoizedState),(_e=ys||gf(t,i,_e,s,ue,ge,ee)||e!==null&&e.dependencies!==null&&Nn(e.dependencies))?(he||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(s,ge,ee),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(s,ge,ee)),typeof n.componentDidUpdate=="function"&&(t.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof n.componentDidUpdate!="function"||j===e.memoizedProps&&ue===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||j===e.memoizedProps&&ue===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=ge),n.props=s,n.state=ge,n.context=ee,s=_e):(typeof n.componentDidUpdate!="function"||j===e.memoizedProps&&ue===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||j===e.memoizedProps&&ue===e.memoizedState||(t.flags|=1024),s=!1)}return n=s,Na(e,t),s=(t.flags&128)!==0,n||s?(n=t.stateNode,i=s&&typeof i.getDerivedStateFromError!="function"?null:n.render(),t.flags|=1,e!==null&&s?(t.child=ia(t,e.child,null,r),t.child=ia(t,null,i,r)):Rt(e,t,i,r),t.memoizedState=n.state,e=t.child):e=as(e,t,r),e}function Rf(e,t,i,s){return Ks(),t.flags|=256,Rt(e,t,i,s),t.child}var dc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hc(e){return{baseLanes:e,cachePool:xh()}}function fc(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=di),e}function Nf(e,t,i){var s=t.pendingProps,r=!1,n=(t.flags&128)!==0,j;if((j=n)||(j=e!==null&&e.memoizedState===null?!1:(It.current&2)!==0),j&&(r=!0,t.flags&=-129),j=(t.flags&32)!==0,t.flags&=-33,e===null){if(Xe){if(r?ks(t):Es(),(e=vt)?(e=tm(e,bi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:gs!==null?{id:Li,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=dh(e),i.return=t,t.child=i,zt=t,vt=null)):e=null,e===null)throw vs(t);return hu(e)?t.lanes=32:t.lanes=536870912,null}return n=s.children,s=s.fallback,r?(Es(),r=t.mode,n=Jn({mode:"hidden",children:n},r),s=Gs(s,r,i,null),n.return=t,s.return=t,n.sibling=s,t.child=n,s=t.child,s.memoizedState=hc(i),s.childLanes=fc(e,j,i),t.memoizedState=dc,Ar(null,s)):(ks(t),pc(t,n))}var U=e.memoizedState;if(U!==null){var ee=U.dehydrated;if(ee!==null)return z_(e,t,n,j,s,ee,U,i)}return r?(Es(),r=s.fallback,n=t.mode,U=e.child,ee=U.sibling,s=Qi(U,{mode:"hidden",children:s.children}),s.subtreeFlags=U.subtreeFlags&1206910976,ee!==null?r=Qi(ee,r):(r=Gs(r,n,i,null),r.flags|=2),r.return=t,s.return=t,s.sibling=r,t.child=s,Ar(null,s),s=t.child,r=e.child.memoizedState,r===null?r=hc(i):(n=r.cachePool,n!==null?(U=Tt._currentValue,n=n.parent!==U?{parent:U,pool:U}:n):n=xh(),r={baseLanes:r.baseLanes|i,cachePool:n}),s.memoizedState=r,s.childLanes=fc(e,j,i),t.memoizedState=dc,Ar(e.child,s)):(ks(t),i=e.child,e=i.sibling,i=Qi(i,{mode:"visible",children:s.children}),i.return=t,i.sibling=null,e!==null&&(j=t.deletions,j===null?(t.deletions=[e],t.flags|=16):j.push(e)),t.child=i,t.memoizedState=null,i)}function pc(e,t){return t=Jn({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Jn(e,t){return e=Zt(22,e,null,t),e.lanes=0,e}function eo(e,t,i){return ia(t,e.child,null,i),e=pc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function z_(e,t,i,s,r,n,j,U){if(i)return t.flags&256?(ks(t),t.flags&=-257,eo(e,t,U)):t.memoizedState!==null?(Es(),t.child=e.child,t.flags|=128,null):(Es(),n=r.fallback,j=t.mode,r=Jn({mode:"visible",children:r.children},j),n=Gs(n,j,U,null),n.flags|=2,r.return=t,n.return=t,r.sibling=n,t.child=r,ia(t,e.child,null,U),r=t.child,r.memoizedState=hc(U),r.childLanes=fc(e,s,U),t.memoizedState=dc,Ar(null,r));if(ks(t),hu(n)){if(s=n.nextSibling&&n.nextSibling.dataset,s)var ee=s.dgst;return s=ee,s!==""&&(r=Error(E(419)),r.stack="",r.digest=s,vr({value:r,source:null,stack:null})),eo(e,t,U)}if(At||Xs(e,t,U,!1),s=(U&e.childLanes)!==0,At||s){if(Cs.current!==null)return eo(e,t,U);if(s=gt,s!==null&&(r=pd(s,U),r!==0&&r!==j.retryLane))throw j.retryLane=r,Ws(e,r),ti(s,e,r),cc;return du(n)||bo(),eo(e,t,U)}return du(n)?(t.flags|=192,t.child=e.child,null):(e=j.treeContext,vt=yi(n.nextSibling),zt=t,Xe=!0,_s=null,bi=!1,e!==null&&ph(t,e),t=pc(t,r.children),t.flags|=134221824,t)}function Lf(e,t,i){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),Rn(e.return,t,i)}function zf(e){for(var t=null;e!==null;){var i=e.alternate;i!==null&&In(i)===null&&(t=e),e=e.sibling}return t}function to(e,t,i,s,r,n){var j=e.memoizedState;j===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:i,tailMode:r,treeForkCount:n}:(j.isBackwards=t,j.rendering=null,j.renderingStartTime=0,j.last=s,j.tail=i,j.tailMode=r,j.treeForkCount=n)}function mc(e){var t=e.child;for(e.child=null;t!==null;){var i=t.sibling;t.sibling=e.child,e.child=t,t=i}}function gc(e,t,i){var s=t.pendingProps,r=s.revealOrder,n=s.tail;s=s.children;var j=It.current;if(t.flags&128)return Er(t,j),null;var U=(j&2)!==0;if(U?(j=j&1|2,t.flags|=128):j&=1,Er(t,j),r==="backwards"&&e!==null?(mc(e),Rt(e,t,s,i),mc(e)):Rt(e,t,s,i),s=Xe?_r:0,!U&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Lf(e,i,t);else if(e.tag===19)Lf(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":i=zf(t.child),i===null?(r=t.child,t.child=null):(r=i.sibling,i.sibling=null,mc(t)),to(t,!0,r,null,n,s);break;case"unstable_legacy-backwards":for(i=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&In(e)===null){t.child=r;break}e=r.sibling,r.sibling=i,i=r,r=e}to(t,!0,i,null,n,s);break;case"together":to(t,!1,null,null,void 0,s);break;case"independent":t.memoizedState=null;break;default:i=zf(t.child),i===null?(r=t.child,t.child=null):(r=i.sibling,i.sibling=null),to(t,!1,r,i,n,s)}return t.child}function Of(e,t,i){var s=t.pendingProps;return bs(t,t.type,s.value),Rt(e,t,s.children,i),t.child}function as(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),As|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(Xs(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,i=Qi(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=Qi(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function _c(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Nn(e)))}function O_(e,t,i){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),bs(t,Tt,e.memoizedState.cache),Ks();break;case 27:case 5:ke(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:bs(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ql(t),null;break;case 13:var s=t.memoizedState;if(s!==null){if(s.dehydrated!==null)return ks(t),t.flags|=128,null;s=Xs(e,t,i,!1);var r=t.child.childLanes;return s||(i&r)!==0?Nf(e,t,i):(ks(t),e=as(e,t,i),e!==null?e.sibling:null)}ks(t);break;case 19:if(t.flags&128)return gc(e,t,i);if(r=(e.flags&128)!==0,s=(i&t.childLanes)!==0,s||(Xs(e,t,i,!1),s=(i&t.childLanes)!==0),r){if(s)return gc(e,t,i);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Er(t,It.current),s)break;return null;case 22:return t.lanes=0,jf(e,t,i,t.pendingProps);case 24:bs(t,Tt,e.memoizedState.cache)}return as(e,t,i)}function Bf(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)At=!0;else{if(!_c(e,i)&&(t.flags&128)===0)return At=!1,O_(e,t,i);At=(e.flags&131072)!==0}else At=!1,Xe&&(t.flags&1048576)!==0&&fh(t,_r,t.index);switch(t.lanes=0,t.tag){case 16:e:{var s=t.pendingProps;if(e=ea(t.elementType),t.type=e,typeof e=="function")Cl(e)?(s=aa(e,s),t.tag=1,t=Df(null,t,e,s,i)):(t.tag=0,t=uc(null,t,e,s,i));else{if(e!=null){var r=e.$$typeof;if(r===te){t.tag=11,t=Cf(null,t,e,s,i);break e}else if(r===k){t.tag=14,t=kf(null,t,e,s,i);break e}else if(r===Q){t.tag=10,t.type=e,t=Of(null,t,i);break e}}throw t=ce(e)||e,Error(E(306,t,""))}}return t;case 0:return uc(e,t,t.type,t.pendingProps,i);case 1:return s=t.type,r=aa(s,t.pendingProps),Df(e,t,s,r,i);case 3:e:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(E(387));s=t.pendingProps;var n=t.memoizedState;r=n.element,Bl(e,t),kr(t,s,null,i);var j=t.memoizedState;if(s=j.cache,bs(t,Tt,s),s!==n.cache&&Dl(t,[Tt],i,!0),Cr(),s=j.element,n.isDehydrated)if(n={element:s,isDehydrated:!1,cache:j.cache},t.updateQueue.baseState=n,t.memoizedState=n,t.flags&256){t=Rf(e,t,s,i);break e}else if(s!==r){r=gi(Error(E(424)),t),vr(r),t=Rf(e,t,s,i);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(vt=yi(e.firstChild),zt=t,Xe=!0,_s=null,bi=!0,i=Eh(t,null,s,i),t.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Ks(),s===r){t=as(e,t,i);break e}Rt(e,t,s,i)}t=t.child}return t;case 26:return Na(e,t),e===null?(i=lm(t.type,null,t.pendingProps,null))?t.memoizedState=i:Xe||(t.stateNode=Ip(t.type,t.pendingProps,Oe.current,t)):t.memoizedState=lm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ke(t),e===null&&Xe&&(s=t.stateNode=am(t.type,t.pendingProps,Oe.current),zt=t,bi=!0,r=vt,Ls(t.type)?(fu=r,vt=yi(s.firstChild)):vt=r),Rt(e,t,t.pendingProps.children,i),Na(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Xe&&((r=s=vt)&&(s=Av(s,t.type,t.pendingProps,bi),s!==null?(t.stateNode=s,zt=t,vt=yi(s.firstChild),bi=!1,r=!0):r=!1),r||vs(t)),ke(t),r=t.type,n=t.pendingProps,j=e!==null?e.memoizedProps:null,s=n.children,au(r,n)?s=null:j!==null&&au(r,j)&&(t.flags|=32),t.memoizedState!==null&&(r=Pl(e,t,k_,null,null,i),Za._currentValue=r),Na(e,t),Rt(e,t,s,i),t.child;case 6:return e===null&&Xe&&((e=i=vt)&&(i=Dv(i,t.pendingProps,bi),i!==null?(t.stateNode=i,zt=t,vt=null,e=!0):e=!1),e||vs(t)),null;case 13:return Nf(e,t,i);case 4:return Fe(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=ia(t,null,s,i):Rt(e,t,s,i),t.child;case 11:return Cf(e,t,t.type,t.pendingProps,i);case 7:return s=t.pendingProps,Na(e,t),Rt(e,t,s,i),t.child;case 8:return Rt(e,t,t.pendingProps.children,i),t.child;case 12:return Rt(e,t,t.pendingProps.children,i),t.child;case 10:return Of(e,t,i);case 9:return r=t.type._context,s=t.pendingProps.children,Zs(t),r=Ut(r),s=s(r),t.flags|=1,Rt(e,t,s,i),t.child;case 14:return kf(e,t,t.type,t.pendingProps,i);case 15:return Ef(e,t,t.type,t.pendingProps,i);case 19:return gc(e,t,i);case 31:return L_(e,t,i);case 22:return jf(e,t,i,t.pendingProps);case 24:return Zs(t),s=Ut(Tt),e===null?(r=Ll(),r===null&&(r=gt,n=Rl(),r.pooledCache=n,n.refCount++,n!==null&&(r.pooledCacheLanes|=i),r=n),t.memoizedState={parent:s,cache:r},Ol(t),bs(t,Tt,r)):((e.lanes&i)!==0&&(Bl(e,t),kr(t,null,null,i),Cr()),r=e.memoizedState,n=t.memoizedState,r.parent!==s?(r={parent:s,cache:s},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),bs(t,Tt,s)):(s=n.cache,bs(t,Tt,s),s!==r.cache&&Dl(t,[Tt],i,!0))),Rt(e,t,t.pendingProps.children,i),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=t.pendingProps,s.name!=null&&s.name!=="auto"?t.flags|=e===null?18882560:18874368:Xe&&An(t),e!==null&&e.memoizedProps.name!==s.name?t.flags|=4194816:Na(e,t),Rt(e,t,s.children,i),t.child;case 29:throw t.pendingProps}throw Error(E(156,t.tag))}function rs(e){e.flags|=4}function vc(e,t,i,s,r){var n;if((n=(e.mode&32)!==0)&&(n=i===null?hm(t,s):hm(t,s)&&(s.src!==i.src||s.srcSet!==i.srcSet)),n){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(vp())e.flags|=8192;else throw ta=Bn,zl}else e.flags&=-16777217}function Hf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!fm(t))if(vp())e.flags|=8192;else throw ta=Bn,zl}function io(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?dd():536870912,e.lanes|=t,Ha|=t)}function Dr(e,t){if(!Xe)switch(e.tailMode){case"visible":break;case"collapsed":for(var i=e.tail,s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null;break;default:for(t=e.tail,i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null}}function bt(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,s=0;if(t)for(var r=e.child;r!==null;)i|=r.lanes|r.childLanes,s|=r.subtreeFlags&1206910976,s|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)i|=r.lanes|r.childLanes,s|=r.subtreeFlags,s|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=s,e.childLanes=i,t}function B_(e,t,i){var s=t.pendingProps;switch(jl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bt(t),null;case 1:return bt(t),null;case 3:return i=t.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),t.memoizedState.cache!==s&&(t.flags|=2048),ts(Tt),Re(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(Ea(t)?rs(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ml())),bt(t),null;case 26:var r=t.type,n=t.memoizedState;return e===null?(rs(t),n!==null?(bt(t),Hf(t,n)):(bt(t),vc(t,r,null,s,i))):n?n!==e.memoizedState?(rs(t),bt(t),Hf(t,n)):(bt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==s&&rs(t),bt(t),vc(t,r,e,s,i)),null;case 27:if(Be(t),i=Oe.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==s&&rs(t);else{if(!s){if(t.stateNode===null)throw Error(E(166));return bt(t),t.subtreeFlags&=-33554433,null}e=Ue.current,Ea(t)?mh(t):(e=am(r,s,i),t.stateNode=e,rs(t))}return bt(t),t.subtreeFlags&=-33554433,null;case 5:if(Be(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==s&&rs(t);else{if(!s){if(t.stateNode===null)throw Error(E(166));return bt(t),t.subtreeFlags&=-33554433,null}if(n=Ue.current,Ea(t))mh(t);else{var j=qr(Oe.current);switch(n){case 1:n=j.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:n=j.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":n=j.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":n=j.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":n=j.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof s.is=="string"?j.createElement("select",{is:s.is}):j.createElement("select"),s.multiple?n.multiple=!0:s.size&&(n.size=s.size);break;default:n=typeof s.is=="string"?j.createElement(r,{is:s.is}):j.createElement(r)}}n[Ht]=t,n[Xt]=s;e:for(j=t.child;j!==null;){if(j.tag===5||j.tag===6)n.appendChild(j.stateNode);else if(j.tag!==4&&j.tag!==27&&j.child!==null){j.child.return=j,j=j.child;continue}if(j===t)break e;for(;j.sibling===null;){if(j.return===null||j.return===t)break e;j=j.return}j.sibling.return=j.return,j=j.sibling}t.stateNode=n;e:switch(Ft(n,r,s),r){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&rs(t)}}return bt(t),t.subtreeFlags&=-33554433,vc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==s&&rs(t);else{if(typeof s!="string"&&t.stateNode===null)throw Error(E(166));if(e=Oe.current,Ea(t)){if(e=t.stateNode,i=t.memoizedProps,s=null,r=zt,r!==null)switch(r.tag){case 27:case 5:s=r.memoizedProps}e[Ht]=t,e=!!(e.nodeValue===i||s!==null&&s.suppressHydrationWarning===!0||Bp(e.nodeValue,i)),e||vs(t,!0)}else e=qr(e).createTextNode(s),e[Ht]=t,t.stateNode=e}return bt(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(s=Ea(t),i!==null){if(e===null){if(!s)throw Error(E(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(557));e[Ht]=t}else Ks(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;bt(t),e=!1}else i=Ml(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?(li(t),t):(li(t),null);if((t.flags&128)!==0)throw Error(E(558))}return bt(t),null;case 13:if(s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Ea(t),s!==null&&s.dehydrated!==null){if(e===null){if(!r)throw Error(E(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(E(317));r[Ht]=t}else Ks(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;bt(t),r=!1}else r=Ml(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(li(t),t):(li(t),null)}return li(t),(t.flags&128)!==0?(t.lanes=i,t):(i=s!==null,e=e!==null&&e.memoizedState!==null,i&&(s=t.child,r=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(r=s.alternate.memoizedState.cachePool.pool),n=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(n=s.memoizedState.cachePool.pool),n!==r&&(s.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),io(t,t.updateQueue),bt(t),null);case 4:return Re(),e===null&&Jc(t.stateNode.containerInfo),t.flags|=67108864,bt(t),null;case 10:return ts(t.type),bt(t),null;case 19:if(Fl(t),s=t.memoizedState,s===null)return bt(t),null;if(r=(t.flags&128)!==0,n=s.rendering,n===null)if(r)Dr(s,!1);else{if(kt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(n=In(e),n!==null){for(t.flags|=128,Dr(s,!1),e=n.updateQueue,t.updateQueue=e,io(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)uh(i,e),i=i.sibling;return Er(t,It.current&1|2),Xe&&Ji(t,s.treeForkCount),t.child}e=e.sibling}s.tail!==null&&Ae()>mo&&(t.flags|=128,r=!0,Dr(s,!1),t.lanes=4194304)}else{if(!r)if(e=In(n),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,io(t,e),Dr(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!n.alternate&&!Xe)return bt(t),null}else 2*Ae()-s.renderingStartTime>mo&&i!==536870912&&(t.flags|=128,r=!0,Dr(s,!1),t.lanes=4194304);s.isBackwards?(n.sibling=t.child,t.child=n):(e=s.last,e!==null?e.sibling=n:t.child=n,s.last=n)}if(s.tail!==null){e=s.tail;e:{for(i=e;i!==null;){if(i.alternate!==null){i=!1;break e}i=i.sibling}i=!0}return s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ae(),e.sibling=null,n=It.current,n=r?n&1|2:n&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!i||Xe?Er(t,n):(i=n,Ee($t,t),Ee(It,i),Pt===null&&(Pt=t)),Xe&&Ji(t,s.treeForkCount),e}return bt(t),null;case 22:case 23:return li(t),Il(),s=t.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(t.flags|=8192):s&&(t.flags|=8192),s?(i&536870912)!==0&&(t.flags&128)===0&&(bt(t),t.subtreeFlags&6&&(t.flags|=8192)):bt(t),i=t.updateQueue,i!==null&&io(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),s=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),s!==i&&(t.flags|=2048),e!==null&&ve(Js),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ts(Tt),bt(t),null;case 25:return null;case 30:return t.flags|=33554432,bt(t),null}throw Error(E(156,t.tag))}function H_(e,t){switch(jl(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ts(Tt),Re(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Be(t),null;case 31:if(t.memoizedState!==null){if(li(t),t.alternate===null)throw Error(E(340));Ks()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(li(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));Ks()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Fl(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Re(),null;case 10:return ts(t.type),null;case 22:case 23:return li(t),Il(),e!==null&&ve(Js),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ts(Tt),null;case 25:return null;default:return null}}function Uf(e,t){switch(jl(t),t.tag){case 3:ts(Tt),Re();break;case 26:case 27:case 5:Be(t);break;case 4:Re();break;case 31:t.memoizedState!==null&&li(t);break;case 13:li(t);break;case 19:Fl(t);break;case 10:ts(t.type);break;case 22:case 23:li(t),Il(),e!==null&&ve(Js);break;case 24:ts(Tt)}}function Rr(e,t){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var r=s.next;i=r;do{if((i.tag&e)===e){s=void 0;var n=i.create,j=i.inst;s=n(),j.destroy=s}i=i.next}while(i!==r)}}catch(U){ht(t,t.return,U)}}function js(e,t,i){try{var s=t.updateQueue,r=s!==null?s.lastEffect:null;if(r!==null){var n=r.next;s=n;do{if((s.tag&e)===e){var j=s.inst,U=j.destroy;if(U!==void 0){j.destroy=void 0,r=t;var ee=i,he=U;try{he()}catch(_e){ht(r,ee,_e)}}}s=s.next}while(s!==n)}}catch(_e){ht(t,t.return,_e)}}function $f(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{Th(t,i)}catch(s){ht(e,e.return,s)}}}function If(e,t,i){i.props=aa(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(s){ht(e,t,s)}}function Oi(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:var r=e.stateNode,n=Xi(e.memoizedProps,r);(r.ref===null||r.ref.name!==n)&&(r.ref=Kp(n)),s=r.ref;break;case 7:if(e.stateNode===null){var j=new fi(e);u(e.child,!1,Tv,j,void 0,void 0),e.stateNode=j}s=e.stateNode;break;default:s=e.stateNode}typeof i=="function"?e.refCleanup=i(s):i.current=s}}catch(U){ht(e,t,U)}}function qt(e,t){var i=e.ref,s=e.refCleanup;if(i!==null)if(typeof s=="function")try{s()}catch(r){ht(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(r){ht(e,t,r)}else i.current=null}function so(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var i=0;i<t.length;i++)em(e.stateNode,t[i])}function qf(e){for(var t=e.return;t!==null&&(xc(t)&&em(e.stateNode,t.stateNode),!bc(t));)t=t.return}function Nr(e){for(var t=e.return;t!==null&&(xc(t)&&Mv(e.stateNode,t.stateNode),!bc(t));)t=t.return}function bc(e){return e.tag===5||e.tag===3||e.tag===27}function xc(e){return e&&e.tag===7&&e.stateNode!==null}function yc(e){var t=e.type,i=e.memoizedProps,s=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&s.focus();break e;case"img":i.src?s.src=i.src:i.srcSet&&(s.srcset=i.srcSet)}}catch(r){ht(e,e.return,r)}}function wc(e,t,i){try{var s=e.stateNode;uv(s,e.type,i,t),s[Xt]=t}catch(r){ht(e,e.return,r)}}function Ff(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ls(e.type)||e.tag===4}function Sc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ff(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ls(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cc(e,t,i,s){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(r,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(r),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Ni)),so(e,s),nt=!0;else if(r!==4&&(r===27&&(so(e,s),s=null,Ls(e.type)&&(i=e.stateNode,t=null)),e=e.child,e!==null))for(Cc(e,t,i,s),e=e.sibling;e!==null;)Cc(e,t,i,s),e=e.sibling}function ao(e,t,i,s){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?i.insertBefore(r,t):i.appendChild(r),so(e,s),nt=!0;else if(r!==4&&(r===27&&(so(e,s),s=null,Ls(e.type)&&(i=e.stateNode)),e=e.child,e!==null))for(ao(e,t,i,s),e=e.sibling;e!==null;)ao(e,t,i,s),e=e.sibling}function Vf(e){var t=e.stateNode,i=e.memoizedProps;try{for(var s=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);Ft(t,s,i),t[Ht]=e,t[Xt]=i}catch(n){ht(e,e.return,n)}}var ro=!1,ci=null;function Pf(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(ro=!0)}var Bi=null;function Wf(){var e=Bi;return Bi=null,e}var Qt=0;function La(e,t,i,s,r){return Qt=0,Gf(e.child,t,i,s,r)}function Gf(e,t,i,s,r){for(var n=!1;e!==null;){if(e.tag===5){var j=e.stateNode;if(s!==null){var U=ou(j);s.push(U),U.view&&(n=!0)}else n||ou(j).view&&(n=!0);ro=!0,Wp(j,Qt===0?t:t+"_"+Qt,i),Qt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Gf(e.child,t,i,s,r)&&(n=!0));e=e.sibling}return n}function Hi(e,t){for(;e!==null;)e.tag===5?Gp(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Hi(e.child,t)),e=e.sibling}function no(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(no(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(E(544));var i=t.name;t=Zi(t.default,t.share),t!=="none"&&(La(e,i,t,null,!1)||Hi(e.child,!1))}e=e.sibling}}function kc(e,t){if(e.tag===30){var i=e.stateNode,s=e.memoizedProps,r=Xi(s,i),n=Zi(s.default,i.paired?s.share:s.enter);n!=="none"?La(e,r,n,null,!1)?(no(e),i.paired||t||qa(e,s.onEnter)):Hi(e.child,!1):no(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)kc(e,t),e=e.sibling;else no(e)}function Ec(e){if(ci!==null&&ci.size!==0){var t=ci;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var i=e.memoizedProps,s=i.name;if(s!=null&&s!=="auto"){var r=t.get(s);if(r!==void 0){var n=Zi(i.default,i.share);if(n!=="none"&&(La(e,s,n,null,!1)?(n=e.stateNode,r.paired=n,n.paired=r,qa(e,i.onShare)):Hi(e.child,!1)),t.delete(s),t.size===0)break}}}Ec(e)}e=e.sibling}}}function jc(e){if(e.tag===30){var t=e.memoizedProps,i=Xi(t,e.stateNode),s=ci!==null?ci.get(i):void 0,r=Zi(t.default,s!==void 0?t.share:t.exit);r!=="none"&&(La(e,i,r,null,!1)?s!==void 0?(r=e.stateNode,s.paired=r,r.paired=s,ci.delete(i),qa(e,t.onShare)):qa(e,t.onExit):Hi(e.child,!1)),ci!==null&&Ec(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)jc(e),e=e.sibling;else ci!==null&&Ec(e)}function Kf(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,i=Xi(t,e.stateNode);t=Zi(t.default,t.update),e.flags&=-5,t!=="none"&&La(e,i,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Kf(e);e=e.sibling}}function Tc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Hi(e.child,!1))}Tc(e)}e=e.sibling}}function oo(e){if(e.tag===30)e.stateNode.paired=null,Hi(e.child,!1),Tc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)oo(e),e=e.sibling;else Tc(e)}function Yf(e){for(e=e.child;e!==null;)e.tag===30?Hi(e.child,!1):(e.subtreeFlags&33554432)!==0&&Yf(e),e=e.sibling}function Mc(e,t,i,s,r,n,j){for(var U=!1;t!==null;){if(t.tag===5){var ee=t.stateNode;if(n!==null&&Qt<n.length){var he=n[Qt],_e=ou(ee);(he.view||_e.view)&&(U=!0);var ye;if(ye=(e.flags&4)===0)if(_e.clip)ye=!0;else{ye=he.rect;var ue=_e.rect;ye=ye.y!==ue.y||ye.x!==ue.x||ye.height!==ue.height||ye.width!==ue.width}ye&&(e.flags|=4),_e.abs?_e=!he.abs:(he=he.rect,_e=_e.rect,_e=he.height!==_e.height||he.width!==_e.width),_e&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Wp(ee,Qt===0?i:i+"_"+Qt,r),U&&(e.flags&4)!==0||(Bi===null&&(Bi=[]),Bi.push(ee,Qt===0?s:s+"_"+Qt,t.memoizedProps)),Qt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&j?e.flags|=t.flags&32:Mc(e,t.child,i,s,r,n,j)&&(U=!0));t=t.sibling}return U}function Xf(e,t){for(e=e.child;e!==null;){if(e.tag===30){var i=e.memoizedProps,s=e.stateNode,r=Xi(i,s),n=Zi(i.default,i.update),j;j=e.memoizedState,e.memoizedState=null,s=e;var U=e.child;Qt=0,r=Mc(s,U,r,r,n,j,!1),(e.flags&4)!==0&&r&&qa(e,i.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Xf(e);e=e.sibling}}var Ot=!1,ct=!1,Ui=!1,Ac=!1,Zf=typeof WeakSet=="function"?WeakSet:Set,Bt=null,$i=!1,Lr=!1,lo=!1,Dc=!1;function U_(e,t,i){if(e=e.containerInfo,iu=Qa,e=eh(e),_l(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else e:{s=(s=e.ownerDocument)&&s.defaultView||window;var r=s.getSelection&&s.getSelection();if(r&&r.rangeCount!==0){s=r.anchorNode;var n=r.anchorOffset,j=r.focusNode;r=r.focusOffset;try{s.nodeType,j.nodeType}catch{s=null;break e}var U=0,ee=-1,he=-1,_e=0,ye=0,ue=e,ge=null;t:for(;;){for(var De;ue!==s||n!==0&&ue.nodeType!==3||(ee=U+n),ue!==j||r!==0&&ue.nodeType!==3||(he=U+r),ue.nodeType===3&&(U+=ue.nodeValue.length),(De=ue.firstChild)!==null;)ge=ue,ue=De;for(;;){if(ue===e)break t;if(ge===s&&++_e===n&&(ee=U),ge===j&&++ye===r&&(he=U),(De=ue.nextSibling)!==null)break;ue=ge,ge=ue.parentNode}ue=De}s=ee===-1||he===-1?null:{start:ee,end:he}}else s=null}s=s||{start:0,end:0}}else s=null;for(su={focusedElem:e,selectionRange:s},Qa=!1,i=(i&335544064)===i,Bt=t,t=i?9270:1024;Bt!==null;){if(e=Bt,i&&(s=e.deletions,s!==null))for(n=0;n<s.length;n++)i&&jc(s[n]);if(e.alternate===null&&(e.flags&2)!==0)i&&Pf(e),co(i);else{if(e.tag===22){if(s=e.alternate,e.memoizedState!==null){s!==null&&s.memoizedState===null&&i&&jc(s),co(i);continue}else if(s!==null&&s.memoizedState!==null){i&&Pf(e),co(i);continue}}s=e.child,(e.subtreeFlags&t)!==0&&s!==null?(s.return=e,Bt=s):(i&&Kf(e),co(i))}}ci=null}function co(e){for(;Bt!==null;){var t=Bt,i=e,s=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&s!==null){i=void 0,r=s.memoizedProps,s=s.memoizedState;var n=t.stateNode;try{var j=aa(t.type,r);i=n.getSnapshotBeforeUpdate(j,s),n.__reactInternalSnapshotBeforeUpdate=i}catch(U){ht(t,t.return,U)}}break;case 3:if((r&1024)!==0){if(s=t.stateNode.containerInfo,i=s.nodeType,i===9)uu(s);else if(i===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":uu(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&s!==null&&(i=Xi(s.memoizedProps,s.stateNode),r=t.memoizedProps,r=Zi(r.default,r.update),r!=="none"&&La(s,i,r,s.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(E(163))}if(s=t.sibling,s!==null){s.return=t.return,Bt=s;break}Bt=t.return}}function Qf(e,t,i){var s=i.flags;switch(i.tag){case 0:case 11:case 15:Ii(e,i),s&4&&Rr(5,i);break;case 1:if(Ii(e,i),s&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(j){ht(i,i.return,j)}else{var r=aa(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(j){ht(i,i.return,j)}}s&64&&$f(i),s&512&&Oi(i,i.return);break;case 3:if(Ii(e,i),s&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{Th(e,t)}catch(j){ht(i,i.return,j)}}break;case 27:t===null&&s&4&&Vf(i);case 26:case 5:Ii(e,i),t===null&&s&4&&yc(i),s&512&&Oi(i,i.return);break;case 12:Ii(e,i);break;case 31:Ii(e,i),s&4&&ip(e,i);break;case 13:Ii(e,i),s&4&&sp(e,i),s&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=Z_.bind(null,i),Rv(e,i))));break;case 22:if(s=i.memoizedState!==null||Ot,!s){var n=t!==null&&t.memoizedState!==null||ct;t=Ot,r=ct,Ot=s,(ct=n)&&!r?(s=2,(i.subtreeFlags&8772)!==0&&(s|=1),Mi(e,i,s)):Ii(e,i),Ot=t,ct=r}break;case 30:Ii(e,i),s&512&&Oi(i,i.return);break;case 7:s&512&&Oi(i,i.return);default:Ii(e,i)}}function Rc(e,t){for(e=e.child;e!==null;)Jf(e,t),e=e.sibling}function Jf(e,t){switch(e.tag){case 5:case 26:try{var i=e.stateNode;if(t){var s=i.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var r=e.stateNode,n=e.memoizedProps.style,j=n!=null&&n.hasOwnProperty("display")?n.display:null;r.style.display=j==null||typeof j=="boolean"?"":(""+j).trim()}}catch(ee){ht(e,e.return,ee)}Nc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,nt=!0}catch(ee){ht(e,e.return,ee)}break;case 18:try{var U=e.stateNode;t?Pp(U,!0):Pp(e.stateNode,!1)}catch(ee){ht(e,e.return,ee)}break;case 22:case 23:e.memoizedState===null&&Rc(e,t);break;default:Rc(e,t)}}function Nc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var i=e,s=t;switch(i.tag){case 4:Jf(i,s);break e;case 22:i.memoizedState===null&&Nc(i,s);break e;default:Nc(i,s)}}e=e.sibling}}function ep(e){var t=e.alternate;t!==null&&(e.alternate=null,ep(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&pn(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var yt=null,Jt=!1;function ji(e,t,i){for(i=i.child;i!==null;)tp(e,t,i),i=i.sibling}function tp(e,t,i){if(Nt&&typeof Nt.onCommitFiberUnmount=="function")try{Nt.onCommitFiberUnmount(ai,i)}catch{}switch(i.tag){case 26:ct||qt(i,t),ji(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!ct&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:ct||qt(i,t),Nr(i);var s=yt,r=Jt;Ls(i.type)&&(yt=i.stateNode,Jt=!1),ji(e,t,i),rm(i.stateNode,i.type,i.memoizedProps),yt=s,Jt=r;break;case 5:ct||qt(i,t),Nr(i);case 6:if(i.tag===6&&Nr(i),s=yt,r=Jt,yt=null,ji(e,t,i),yt=s,Jt=r,yt!==null)if(Jt)try{(yt.nodeType===9?yt.body:yt.nodeName==="HTML"?yt.ownerDocument.body:yt).removeChild(i.stateNode),nt=!0}catch(n){ht(i,t,n)}else try{yt.removeChild(i.stateNode),nt=!0}catch(n){ht(i,t,n)}break;case 18:yt!==null&&(Jt?(e=yt,Vp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Ja(e)):Vp(yt,i.stateNode));break;case 4:s=yt,r=Jt,yt=i.stateNode.containerInfo,Jt=!0,ji(e,t,i),yt=s,Jt=r;break;case 0:case 11:case 14:case 15:js(2,i,t),ct||js(4,i,t),ji(e,t,i);break;case 1:ct||(qt(i,t),s=i.stateNode,typeof s.componentWillUnmount=="function"&&If(i,t,s)),ji(e,t,i);break;case 21:ji(e,t,i);break;case 22:ct=(s=ct)||i.memoizedState!==null,ji(e,t,i),ct=s;break;case 30:qt(i,t),ji(e,t,i);break;case 7:ct||qt(i,t),ji(e,t,i);break;default:ji(e,t,i)}}function ip(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ja(e)}catch(i){ht(t,t.return,i)}}}function sp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ja(e)}catch(i){ht(t,t.return,i)}}function $_(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Zf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Zf),t;default:throw Error(E(435,e.tag))}}function uo(e,t){var i=$_(e);t.forEach(function(s){if(!i.has(s)){i.add(s);var r=Q_.bind(null,e,s);s.then(r,r)}})}function Kt(e,t,i){var s=t.deletions;if(s!==null)for(var r=0;r<s.length;r++){var n=s[r],j=e,U=t,ee=U;e:for(;ee!==null;){switch(ee.tag){case 27:if(Ls(ee.type)){yt=ee.stateNode,Jt=!1;break e}break;case 5:yt=ee.stateNode,Jt=!1;break e;case 3:case 4:yt=ee.stateNode.containerInfo,Jt=!0;break e}ee=ee.return}if(yt===null)throw Error(E(160));tp(j,U,n),yt=null,Jt=!1,j=n.alternate,j!==null&&(j.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ap(t,e,i),t=t.sibling}var Ti=null;function ap(e,t,i){var s=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(s=e.updateQueue,s=s!==null?s.events:null,s!==null))for(var n=0;n<s.length;n++){var j=s[n];j.ref.impl=j.nextImpl}Kt(t,e,i),Yt(e),r&4&&(js(3,e,e.return),Rr(3,e),js(5,e,e.return));break;case 1:Kt(t,e,i),Yt(e),r&512&&(ct||s===null||qt(s,s.return)),r&64&&Ot&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?t:i.concat(t))));break;case 26:if(n=Ti,Kt(t,e,i),Yt(e),r&512&&(ct||s===null||qt(s,s.return)),r&4)if(r=s!==null?s.memoizedState:null,i=e.memoizedState,s===null)if(i===null)if(e.stateNode===null)if(Ot)e.stateNode=Ip(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,i=e.memoizedProps,r=n.ownerDocument||n;t:switch(t){case"title":s=r.getElementsByTagName("title")[0],(!s||s[nr]||s[Ht]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=r.createElement(t),r.head.insertBefore(s,r.querySelector("head > title"))),Ft(s,t,i),s[Ht]=e,Lt(s),t=s;break e;case"link":if(n=dm("link","href",r).get(t+(i.href||""))){for(j=0;j<n.length;j++)if(s=n[j],s.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&s.getAttribute("rel")===(i.rel==null?null:i.rel)&&s.getAttribute("title")===(i.title==null?null:i.title)&&s.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){n.splice(j,1);break t}}s=r.createElement(t),Ft(s,t,i),r.head.appendChild(s);break;case"meta":if(n=dm("meta","content",r).get(t+(i.content||""))){for(j=0;j<n.length;j++)if(s=n[j],s.getAttribute("content")===(i.content==null?null:""+i.content)&&s.getAttribute("name")===(i.name==null?null:i.name)&&s.getAttribute("property")===(i.property==null?null:i.property)&&s.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&s.getAttribute("charset")===(i.charSet==null?null:i.charSet)){n.splice(j,1);break t}}s=r.createElement(t),Ft(s,t,i),r.head.appendChild(s);break;default:throw Error(E(468,t))}s[Ht]=e,Lt(s),t=s}e.stateNode=t}else Ot||_u(n,e.type,e.stateNode);else e.stateNode=um(n,i,e.memoizedProps);else r!==i?(r===null?(t=s.stateNode,t===null||ct||t.parentNode.removeChild(t)):r.count--,i===null?Ot||_u(n,e.type,e.stateNode):um(n,i,e.memoizedProps)):i===null&&e.stateNode!==null&&wc(e,e.memoizedProps,s.memoizedProps);break;case 27:Kt(t,e,i),Yt(e),r&512&&(ct||s===null||qt(s,s.return)),s!==null&&r&4&&wc(e,e.memoizedProps,s.memoizedProps);break;case 5:if(n=Ui,Ui=!1,Kt(t,e,i),Ui=n,Yt(e),r&512&&(ct||s===null||qt(s,s.return)),e.flags&32){t=e.stateNode;try{ga(t,""),nt=!0}catch(_e){ht(e,e.return,_e)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,wc(e,t,s!==null?s.memoizedProps:t)),r&1024&&(Ac=!0);break;case 6:if(Kt(t,e,i),Yt(e),r&4){if(e.stateNode===null)throw Error(E(162));t=e.memoizedProps,i=e.stateNode;try{i.nodeValue=t,nt=!0}catch(_e){ht(e,e.return,_e)}}break;case 3:if(nt=!1,Eo=null,n=Ti,Ti=Fr(t.containerInfo),Kt(t,e,i),Ti=n,Yt(e),r&4&&s!==null&&s.memoizedState.isDehydrated)try{Ja(t.containerInfo)}catch(_e){ht(e,e.return,_e)}Ac&&(Ac=!1,rp(e)),nt=!1;break;case 4:r=Ui,Ui=Ot,s=Cd(),n=Ti,Ti=Fr(e.stateNode.containerInfo),Kt(t,e,i),Yt(e),Ti=n,nt&&Lr&&(lo=!0),nt=s,Ui=r;break;case 12:Kt(t,e,i),Yt(e);break;case 31:Kt(t,e,i),Yt(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,uo(e,t)));break;case 13:Kt(t,e,i),Yt(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(po=Ae()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,uo(e,t)));break;case 22:n=e.memoizedState!==null,j=s!==null&&s.memoizedState!==null;var U=Ot,ee=ct,he=Ui;Ot=U||n,Ui=he||n,ct=ee||j,Kt(t,e,i),ct=ee,Ui=he,Ot=U,Yt(e),r&8192&&(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,!n||s===null||j||Ot||ct||(t=j||ct,i=Ot,s=ct,Ot=n||Ot,ct=t,Ts(e,2),Ot=i,ct=s),!n&&Ui||Rc(e,n)),r&4&&(t=e.updateQueue,t!==null&&(i=t.retryQueue,i!==null&&(t.retryQueue=null,uo(e,i))));break;case 19:Kt(t,e,i),Yt(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,uo(e,t)));break;case 30:r&512&&(ct||s===null||qt(s,s.return)),r=Cd(),n=Lr,j=(i&335544064)===i,U=e.memoizedProps,Lr=j&&Zi(U.default,U.update)!=="none",Kt(t,e,i),Yt(e),j&&s!==null&&nt&&(e.flags|=4),Lr=n,nt=r;break;case 21:break;case 7:r&512&&(ct||s===null||qt(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=e);default:Kt(t,e,i),Yt(e)}}function Yt(e){var t=e.flags;if(t&2){try{for(var i,s=e.return;s!==null;){if(Ff(s)){i=s;break}s=s.return}s=null;for(var r=e.return;r!==null;){if(xc(r)){var n=r.stateNode;s===null?s=[n]:s.push(n)}if(bc(r))break;r=r.return}var j=s;if(i==null)throw Error(E(160));switch(i.tag){case 27:var U=i.stateNode,ee=Sc(e);ao(e,ee,U,j);break;case 5:var he=i.stateNode;i.flags&32&&(ga(he,""),i.flags&=-33);var _e=Sc(e);ao(e,_e,he,j);break;case 3:case 4:var ye=i.stateNode.containerInfo,ue=Sc(e);Cc(e,ue,ye,j);break;default:throw Error(E(161))}}catch(ge){ht(e,e.return,ge)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function rp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;rp(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Qa=!0,t.reset(),Qa=!1),e=e.sibling}}function za(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)np(t,e),t=t.sibling;else Xf(t)}function np(e,t){var i=e.alternate;if(i===null)kc(e,!1);else switch(e.tag){case 3:if(Dc=$i=!1,Wf(),za(t,e),!$i&&!lo){if(e=Bi,e!==null)for(var s=0;s<e.length;s+=3){i=e[s];var r=e[s+1];Gp(i,e[s+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Dc=!0}Bi=null;break;case 5:za(t,e);break;case 4:s=$i,$i=!1,za(t,e),$i&&(lo=!0),$i=s;break;case 22:e.memoizedState===null&&(i.memoizedState!==null?kc(e,!1):za(t,e));break;case 30:s=$i,r=Wf(),$i=!1,za(t,e),$i&&(e.flags|=4);var n=e.memoizedProps,j=e.stateNode;t=Xi(n,j),j=Xi(i.memoizedProps,j);var U=Zi(n.default,n.update);U==="none"?t=!1:(n=i.memoizedState,i.memoizedState=null,i=e.child,Qt=0,t=Mc(e,i,t,j,U,n,!0),Qt!==(n===null?0:n.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(qa(e,e.memoizedProps.onUpdate),Bi=r):r!==null&&(r.push.apply(r,Bi),Bi=r),$i=(e.flags&32)!==0?!0:s;break;default:za(t,e)}}function Ii(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Qf(e,t.alternate,t),t=t.sibling}function Ts(e,t){for(e=e.child;e!==null;){var i=e,s=t;switch(i.tag){case 0:case 11:case 14:case 15:js(4,i,i.return),Ts(i,s);break;case 1:qt(i,i.return);var r=i.stateNode;typeof r.componentWillUnmount=="function"&&If(i,i.return,r),Ts(i,s);break;case 27:(s&2)!==0&&rm(i.stateNode,i.type,i.memoizedProps);case 5:qt(i,i.return),i.tag!==5&&i.tag!==27||Nr(i),Ts(i,s);break;case 6:Nr(i);break;case 26:qt(i,i.return),r=i.stateNode,i.memoizedState!==null||r===null||ct||r.parentNode.removeChild(r),Ts(i,s);break;case 22:i.memoizedState===null&&Ts(i,s);break;case 30:qt(i,i.return),Ts(i,s);break;case 7:qt(i,i.return);default:Ts(i,s)}e=e.sibling}}function Mi(e,t,i){for(i=(t.subtreeFlags&8772)!==0?i:i&-2,t=t.child;t!==null;){var s=t.alternate,r=e,n=t,j=n.flags,U=(i&1)!==0;switch(n.tag){case 0:case 11:case 15:Mi(r,n,i),Rr(4,n);break;case 1:if(Mi(r,n,i),s=n,r=s.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(_e){ht(s,s.return,_e)}if(s=n,r=s.updateQueue,r!==null){var ee=s.stateNode;try{var he=r.shared.hiddenCallbacks;if(he!==null)for(r.shared.hiddenCallbacks=null,r=0;r<he.length;r++)jh(he[r],ee)}catch(_e){ht(s,s.return,_e)}}U&&j&64&&$f(n),Oi(n,n.return);break;case 27:(i&2)!==0&&Vf(n);case 5:n.tag!==5&&n.tag!==27||qf(n),Mi(r,n,i),U&&s===null&&j&4&&yc(n),Oi(n,n.return);break;case 6:qf(n);break;case 26:ee=n.stateNode,n.memoizedState!==null||ee===null||Ot||_u(Fr(ee.ownerDocument),n.type,ee),Mi(r,n,i),U&&s===null&&j&4&&yc(n),Oi(n,n.return);break;case 12:Mi(r,n,i);break;case 31:Mi(r,n,i),U&&j&4&&ip(r,n);break;case 13:Mi(r,n,i),U&&j&4&&sp(r,n);break;case 22:n.memoizedState===null&&Mi(r,n,i),Oi(n,n.return);break;case 30:Mi(r,n,i),Oi(n,n.return);break;case 7:Oi(n,n.return);default:Mi(r,n,i)}t=t.sibling}}function Lc(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&br(i))}function zc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&br(e))}function xi(e,t,i,s){var r=(i&335544064)===i;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)op(e,t,i,s),t=t.sibling;else r&&Yf(t)}function op(e,t,i,s){var r=(i&335544064)===i;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&oo(t);var n=t.flags;switch(t.tag){case 0:case 11:case 15:xi(e,t,i,s),n&2048&&Rr(9,t);break;case 1:xi(e,t,i,s);break;case 3:xi(e,t,i,s),r&&Dc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),n&2048&&(n=null,t.alternate!==null&&(n=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==n&&(t.refCount++,n!=null&&br(n)));break;case 12:if(n&2048){xi(e,t,i,s),n=t.stateNode;try{var j=t.memoizedProps,U=j.id,ee=j.onPostCommit;typeof ee=="function"&&ee(U,t.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(he){ht(t,t.return,he)}}else xi(e,t,i,s);break;case 31:xi(e,t,i,s);break;case 13:xi(e,t,i,s);break;case 23:break;case 22:j=t.stateNode,U=t.alternate,t.memoizedState!==null?(r&&U!==null&&U.memoizedState===null&&oo(U),j._visibility&2?xi(e,t,i,s):zr(e,t)):(r&&U!==null&&U.memoizedState!==null&&oo(t),j._visibility&2?xi(e,t,i,s):(j._visibility|=2,Oa(e,t,i,s,(t.subtreeFlags&10256)!==0||!1))),n&2048&&Lc(U,t);break;case 24:xi(e,t,i,s),n&2048&&zc(t.alternate,t);break;case 30:r&&(n=t.alternate,n!==null&&(Hi(n.child,!0),Hi(t.child,!0))),xi(e,t,i,s);break;default:xi(e,t,i,s)}}function Oa(e,t,i,s,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var n=e,j=t,U=i,ee=s,he=j.flags;switch(j.tag){case 0:case 11:case 15:Oa(n,j,U,ee,r),Rr(8,j);break;case 23:break;case 22:var _e=j.stateNode;j.memoizedState!==null?_e._visibility&2?Oa(n,j,U,ee,r):zr(n,j):(_e._visibility|=2,Oa(n,j,U,ee,r)),r&&he&2048&&Lc(j.alternate,j);break;case 24:Oa(n,j,U,ee,r),r&&he&2048&&zc(j.alternate,j);break;default:Oa(n,j,U,ee,r)}t=t.sibling}}function zr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,s=t,r=s.flags;switch(s.tag){case 22:zr(i,s),r&2048&&Lc(s.alternate,s);break;case 24:zr(i,s),r&2048&&zc(s.alternate,s);break;default:zr(i,s)}t=t.sibling}}var ra=8192;function na(e,t,i){if(e.subtreeFlags&ra)for(e=e.child;e!==null;)lp(e,t,i),e=e.sibling}function lp(e,t,i){switch(e.tag){case 26:na(e,t,i),e.flags&ra&&(e.memoizedState!==null?Wv(i,Ti,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&mm(i,e)));break;case 5:na(e,t,i),e.flags&ra&&(e=e.stateNode,(t&335544128)===t&&mm(i,e));break;case 3:case 4:var s=Ti;Ti=Fr(e.stateNode.containerInfo),na(e,t,i),Ti=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=ra,ra=16777216,na(e,t,i),ra=s):na(e,t,i));break;case 30:if((e.flags&ra)!==0&&(s=e.memoizedProps.name,s!=null&&s!=="auto")){var r=e.stateNode;r.paired=null,ci===null&&(ci=new Map),ci.set(s,r)}na(e,t,i);break;default:na(e,t,i)}}function cp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Or(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var s=t[i];Bt=s,dp(s,e)}cp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)up(e),e=e.sibling}function up(e){switch(e.tag){case 0:case 11:case 15:Or(e),e.flags&2048&&js(9,e,e.return);break;case 3:Or(e);break;case 12:Or(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ho(e)):Or(e);break;default:Or(e)}}function ho(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var s=t[i];Bt=s,dp(s,e)}cp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:js(8,t,t.return),ho(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,ho(t));break;default:ho(t)}e=e.sibling}}function dp(e,t){for(;Bt!==null;){var i=Bt;switch(i.tag){case 0:case 11:case 15:js(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var s=i.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:br(i.memoizedState.cache)}if(s=i.child,s!==null)s.return=i,Bt=s;else e:for(i=e;Bt!==null;){s=Bt;var r=s.sibling,n=s.return;if(ep(s),s===i){Bt=null;break e}if(r!==null){r.return=n,Bt=r;break e}Bt=n}}}var I_={getCacheForType:function(e){var t=Ut(Tt),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return Ut(Tt).controller.signal}},q_=typeof WeakMap=="function"?WeakMap:Map,ot=0,gt=null,Ze=null,Je=0,dt=0,ui=null,Ms=!1,Ba=!1,Oc=!1,ns=0,kt=0,As=0,oa=0,fo=0,di=0,Ha=0,Br=null,ei=null,Bc=!1,po=0,hp=0,mo=1/0,go=null,Ds=null,wt=0,Ai=null,la=null,qi=0,Hc=0,Uc=null,fp=null,Ua=null,$a=null,Ia=null,Hr=0,_o=null;function hi(){return(ot&2)!==0&&Je!==0?Je&-Je:se.T!==null?Yc():md()}function pp(){if(di===0)if((Je&536870912)===0||Xe){var e=un;un<<=1,(un&3932160)===0&&(un=262144),di=e}else di=536870912;return e=$t.current,e!==null&&(e.flags|=32),di}function qa(e,t){if(t!=null){var i=e.stateNode,s=i.ref;s===null&&(s=i.ref=Kp(Xi(e.memoizedProps,i))),$a===null&&($a=[]),$a.push(t.bind(null,s))}}function ti(e,t,i){(e===gt&&(dt===2||dt===9)||e.cancelPendingCommit!==null)&&(Fa(e,0),Rs(e,Je,di,!1)),rr(e,i),((ot&2)===0||e!==gt)&&(e===gt&&((ot&2)===0&&(oa|=i),kt===4&&Rs(e,Je,di,!1)),Fi(e))}function mp(e,t,i){if((ot&6)!==0)throw Error(E(327));var s=!i&&(t&127)===0&&(t&e.expiredLanes)===0||ar(e,t),r=s?P_(e,t):Ic(e,t,!0),n=s;do{if(r===0){Ba&&!s&&Rs(e,t,0,!1);break}else{if(i=e.current.alternate,n&&!F_(i)){r=Ic(e,t,!1),n=!1;continue}if(r===2){if(n=t,e.errorRecoveryDisabledLanes&n)var j=0;else j=e.pendingLanes&-536870913,j=j!==0?j:j&536870912?536870912:0;if(j!==0){t=j;e:{var U=e;r=Br;var ee=U.current.memoizedState.isDehydrated;if(ee&&(Fa(U,j).flags|=256),j=Ic(U,j,!1),j!==2&&j!==6){if(Oc&&!ee){U.errorRecoveryDisabledLanes|=n,oa|=n,r=4;break e}n=ei,ei=r,n!==null&&(ei===null?ei=n:ei.push.apply(ei,n))}r=j}if(n=!1,r!==2)continue}}if(r===1){Fa(e,0),Rs(e,t,0,!0);break}e:{switch(s=e,n=r,n){case 0:case 1:throw Error(E(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rs(s,t,di,!Ms);break e;case 2:ei=null;break;case 3:case 5:break;default:throw Error(E(329))}if((t&62914560)===t&&(r=po+300-Ae(),10<r)){if(Rs(s,t,di,!Ms),hn(s,0,!0)!==0)break e;qi=t,s.timeoutHandle=nu(gp.bind(null,s,i,ei,go,Bc,t,di,oa,Ha,Ms,n,"Throttled",-0,0),r);break e}gp(s,i,ei,go,Bc,t,di,oa,Ha,Ms,n,null,-0,0)}}break}while(!0);Fi(e)}function gp(e,t,i,s,r,n,j,U,ee,he,_e,ye,ue,ge){e.timeoutHandle=-1;var De=t.subtreeFlags,ze=(n&335544064)===n;if(ye=null,(ze||De&8192||(De&16785408)===16785408)&&(ye={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ni},ci=null,lp(t,n,ye),ze&&(De=ye,ze=e.containerInfo,ze=(ze.nodeType===9?ze:ze.ownerDocument).__reactViewTransition,ze!=null&&(De.count++,De.waitingForViewTransition=!0,De=Wr.bind(De),ze.finished.then(De,De))),De=(n&62914560)===n?po-Ae():(n&4194048)===n?hp-Ae():0,De=Gv(ye,De),De!==null)){qi=n,e.cancelPendingCommit=De(Cp.bind(null,e,t,n,i,s,r,j,U,ee,he,_e,ye,null,ue,ge)),Rs(e,n,j,!he);return}Cp(e,t,n,i,s,r,j,U,ee,he,_e,ye)}function F_(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var s=0;s<i.length;s++){var r=i[s],n=r.getSnapshot;r=r.value;try{if(!oi(n(),r))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rs(e,t,i,s){t=ud(e,t),t&=~fo,t&=~oa,e.suspendedLanes|=t,e.pingedLanes&=~t,s&&(e.warmLanes|=t),s=e.expirationTimes;for(var r=t;0<r;){var n=31-ri(r),j=1<<n;s[n]=-1,r&=~j}i!==0&&hd(e,i,t)}function vo(){return(ot&6)===0?(Ur(0),!1):!0}function $c(){if(Ze!==null){if(dt===0)var e=Ze.return;else e=Ze,es=Ys=null,Kl(e),Ma=null,wr=0,e=Ze;for(;e!==null;)Uf(e.alternate,e),e=e.return;Ze=null}}function Fa(e,t){var i=e.timeoutHandle;return i!==-1&&(e.timeoutHandle=-1,fv(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),qi=0,$c(),gt=e,Ze=i=Qi(e.current,null),Je=t,dt=0,ui=null,Ms=!1,Ba=ar(e,t),Oc=!1,Ha=di=fo=oa=As=kt=0,ei=Br=null,Bc=!1,ns=ud(e,t),kn(),i}function _p(e,t){We=null,se.H=Xn,t===Ta||t===On?(t=Sh(),dt=3):t===zl?(t=Sh(),dt=4):dt=t===cc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ui=t,Ze===null&&(kt=1,Zn(e,gi(t,e.current)))}function vp(){var e=$t.current;return e===null?!0:(Je&4194048)===Je?Pt===null:(Je&62914560)===Je||(Je&536870912)!==0?e===Pt:!1}function bp(){var e=se.H;return se.H=Xn,e===null?Xn:e}function xp(){var e=se.A;return se.A=I_,e}function bo(){kt=4,Ms||(Je&4194048)!==Je&&$t.current!==null||(Ba=!0),(As&134217727)===0&&(oa&134217727)===0||gt===null||Rs(gt,Je,di,!1)}function Ic(e,t,i){var s=ot;ot|=2;var r=bp(),n=xp();(gt!==e||Je!==t)&&(go=null,Fa(e,t)),t=!1;var j=kt;e:do try{if(dt!==0&&Ze!==null){var U=Ze,ee=ui;switch(dt){case 8:$c(),j=6;break e;case 3:case 2:case 9:case 6:$t.current===null&&(t=!0);var he=dt;if(dt=0,ui=null,Va(e,U,ee,he),i&&Ba){j=0;break e}break;default:he=dt,dt=0,ui=null,Va(e,U,ee,he)}}V_(),j=kt;break}catch(_e){_p(e,_e)}while(!0);return t&&e.shellSuspendCounter++,es=Ys=null,ot=s,se.H=r,se.A=n,Ze===null&&(gt=null,Je=0,kn()),j}function V_(){for(;Ze!==null;)yp(Ze)}function P_(e,t){var i=ot;ot|=2;var s=bp(),r=xp();gt!==e||Je!==t?(go=null,mo=Ae()+500,Fa(e,t)):Ba=ar(e,t);e:do try{if(dt!==0&&Ze!==null){t=Ze;var n=ui;t:switch(dt){case 1:dt=0,ui=null,Va(e,t,n,1);break;case 2:case 9:if(yh(n)){dt=0,ui=null,wp(t);break}t=function(){dt!==2&&dt!==9||gt!==e||(dt=7),Fi(e)},n.then(t,t);break e;case 3:dt=7;break e;case 4:dt=5;break e;case 7:yh(n)?(dt=0,ui=null,wp(t)):(dt=0,ui=null,Va(e,t,n,7));break;case 5:var j=null;switch(Ze.tag){case 26:j=Ze.memoizedState;case 5:case 27:var U=Ze;if(j?fm(j):U.stateNode.complete){dt=0,ui=null;var ee=U.sibling;if(ee!==null)Ze=ee;else{var he=U.return;he!==null?(Ze=he,xo(he)):Ze=null}break t}}dt=0,ui=null,Va(e,t,n,5);break;case 6:dt=0,ui=null,Va(e,t,n,6);break;case 8:$c(),kt=6;break e;default:throw Error(E(462))}}W_();break}catch(_e){_p(e,_e)}while(!0);return es=Ys=null,se.H=s,se.A=r,ot=i,Ze!==null?0:(gt=null,Je=0,kn(),kt)}function W_(){for(;Ze!==null&&!Ce();)yp(Ze)}function yp(e){var t=Bf(e.alternate,e,ns);e.memoizedProps=e.pendingProps,t===null?xo(e):Ze=t}function wp(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=Af(i,t,t.pendingProps,t.type,void 0,Je);break;case 11:t=Af(i,t,t.pendingProps,t.type.render,t.ref,Je);break;case 5:Kl(t);var s=t;s===zt&&(Xe?(Dn(s),s.tag===5&&s.stateNode!=null&&(vt=s.stateNode)):(Dn(s),Xe=!0));default:Uf(i,t),t=Ze=uh(t,ns),t=Bf(i,t,ns)}e.memoizedProps=e.pendingProps,t===null?xo(e):Ze=t}function Va(e,t,i,s){es=Ys=null,Kl(t),Ma=null,wr=0;var r=t.return;try{if(N_(e,r,t,i,Je)){kt=1,Zn(e,gi(i,e.current)),Ze=null;return}}catch(n){if(r!==null)throw Ze=r,n;kt=1,Zn(e,gi(i,e.current)),Ze=null;return}t.flags&32768?(Xe||s===1?e=!0:Ba||(Je&536870912)!==0?e=!1:(Ms=e=!0,(s===2||s===9||s===3||s===6)&&(s=$t.current,s!==null&&s.tag===13&&(s.flags|=16384))),Sp(t,e)):xo(t)}function xo(e){var t=e;do{if((t.flags&32768)!==0){Sp(t,Ms);return}e=t.return;var i=B_(t.alternate,t,ns);if(i!==null){Ze=i;return}if(t=t.sibling,t!==null){Ze=t;return}Ze=t=e}while(t!==null);kt===0&&(kt=5)}function Sp(e,t){do{var i=H_(e.alternate,e);if(i!==null){i.flags&=32767,Ze=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){Ze=e;return}Ze=e=i}while(e!==null);kt=6,Ze=null}function Cp(e,t,i,s,r,n,j,U,ee,he,_e,ye){e.cancelPendingCommit=null;do yo();while(wt!==0);if((ot&6)!==0)throw Error(E(327));if(t!==null){if(t===e.current)throw Error(E(177));e===gt&&(Ze=gt=null,Je=0),la=t,Ai=e,qi=i,Uc=r,fp=s,G_(e,t,i,j,U,ee,ye)}}function G_(e,t,i,s,r,n,j){var U=t.lanes|t.childLanes;if(Hc=U,U|=wl,bg(e,i,U,s,r,n),$a=null,(i&335544064)===i?(Ia=y_(e),s=10262):(Ia=null,s=10256),(t.subtreeFlags&s)!==0||(t.flags&s)!==0?(e.callbackNode=null,e.callbackPriority=0,J_(we,function(){return Pc(),null})):(e.callbackNode=null,e.callbackPriority=0),ro=!1,s=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||s){s=se.T,se.T=null,r=fe.p,fe.p=2,n=ot,ot|=4;try{U_(e,t,i)}finally{ot=n,fe.p=r,se.T=s}}wt=1,ro?Ua=bv(j,e.containerInfo,Ia,qc,Fc,Y_,Vc,Pc,K_):(qc(),Fc(),Vc())}function K_(e){if(wt!==0){var t=Ai.onRecoverableError;t(e,{componentStack:null})}}function Y_(){wt===3&&(wt=0,np(la,Ai),wt=4)}function qc(){if(wt===1){wt=0;var e=Ai,t=la,i=qi,s=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||s){s=se.T,se.T=null;var r=fe.p;fe.p=2;var n=ot;ot|=4;try{Lr=lo=!1,ap(t,e,i),i=su;var j=eh(e.containerInfo),U=i.focusedElem,ee=i.selectionRange;if(j!==U&&U&&U.ownerDocument&&Jd(U.ownerDocument.documentElement,U)){if(ee!==null&&_l(U)){var he=ee.start,_e=ee.end;if(_e===void 0&&(_e=he),"selectionStart"in U)U.selectionStart=he,U.selectionEnd=Math.min(_e,U.value.length);else{var ye=U.ownerDocument||document,ue=ye&&ye.defaultView||window;if(ue.getSelection){var ge=ue.getSelection(),De=U.textContent.length,ze=Math.min(ee.start,De),Ge=ee.end===void 0?ze:Math.min(ee.end,De);!ge.extend&&ze>Ge&&(j=Ge,Ge=ze,ze=j);var de=Qd(U,ze),re=Qd(U,Ge);if(de&&re&&(ge.rangeCount!==1||ge.anchorNode!==de.node||ge.anchorOffset!==de.offset||ge.focusNode!==re.node||ge.focusOffset!==re.offset)){var me=ye.createRange();me.setStart(de.node,de.offset),ge.removeAllRanges(),ze>Ge?(ge.addRange(me),ge.extend(re.node,re.offset)):(me.setEnd(re.node,re.offset),ge.addRange(me))}}}}for(ye=[],ge=U;ge=ge.parentNode;)ge.nodeType===1&&ye.push({element:ge,left:ge.scrollLeft,top:ge.scrollTop});for(typeof U.focus=="function"&&U.focus(),U=0;U<ye.length;U++){var xe=ye[U];xe.element.scrollLeft=xe.left,xe.element.scrollTop=xe.top}}Qa=!!iu,su=iu=null}finally{ot=n,fe.p=r,se.T=s}}e.current=t,wt=2}}function Fc(){if(wt===2){wt=0;var e=Ai,t=la,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=se.T,se.T=null;var s=fe.p;fe.p=2;var r=ot;ot|=4;try{Qf(e,t.alternate,t)}finally{ot=r,fe.p=s,se.T=i}}wt=3}}function Vc(){if(wt===4||wt===3){wt=0;var e=Ua;Ua=null,Ne();var t=Ai,i=la,s=qi,r=fp,n=(s&335544064)===s?10262:10256;if((i.subtreeFlags&n)!==0||(i.flags&n)!==0?wt=5:(wt=0,la=Ai=null,kp(t,t.pendingLanes)),n=t.pendingLanes,n===0&&(Ds=null),Jo(s),i=i.stateNode,Nt&&typeof Nt.onCommitFiberRoot=="function")try{Nt.onCommitFiberRoot(ai,i,void 0,(i.current.flags&128)===128)}catch{}if(r!==null){i=se.T,n=fe.p,fe.p=2,se.T=null;try{for(var j=t.onRecoverableError,U=0;U<r.length;U++){var ee=r[U];j(ee.value,{componentStack:ee.stack})}}finally{se.T=i,fe.p=n}}if(r=$a,j=Ia,Ia=null,r!==null&&($a=null,j===null&&(j=[]),e!==null))for(ee=0;ee<r.length;ee++)i=(0,r[ee])(j),i!==void 0&&e.finished.finally(i);(qi&3)!==0&&yo(),Fi(t),n=t.pendingLanes,(s&261930)!==0&&(n&42)!==0?t===_o?Hr++:(Hr=0,_o=t):(Hr=0,_o=null),Ur(0)}}function kp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,br(t)))}function yo(){return Ua!==null&&(Ua.skipTransition(),Ua=null),qc(),Fc(),Vc(),Pc()}function Pc(){if(wt!==5)return!1;var e=Ai,t=Hc;Hc=0;var i=Jo(qi),s=se.T,r=fe.p;try{fe.p=32>i?32:i,se.T=null,i=Uc,Uc=null;var n=Ai,j=qi;if(wt=0,la=Ai=null,qi=0,(ot&6)!==0)throw Error(E(331));var U=ot;if(ot|=4,up(n.current),op(n,n.current,j,i),ot=U,Ur(0,!1),Nt&&typeof Nt.onPostCommitFiberRoot=="function")try{Nt.onPostCommitFiberRoot(ai,n)}catch{}return!0}finally{fe.p=r,se.T=s,kp(e,t)}}function Ep(e,t,i){t=gi(i,t),t=lc(e.stateNode,t,2),e=Ss(e,t,2),e!==null&&(rr(e,2),Fi(e))}function ht(e,t,i){if(e.tag===3)Ep(e,e,i);else for(;t!==null;){if(t.tag===3){Ep(t,e,i);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ds===null||!Ds.has(s))){e=gi(i,e),i=wf(2),s=Ss(t,i,2),s!==null&&(Sf(i,s,t,e),rr(s,2),Fi(s));break}}t=t.return}}function Wc(e,t,i){var s=e.pingCache;if(s===null){s=e.pingCache=new q_;var r=new Set;s.set(t,r)}else r=s.get(t),r===void 0&&(r=new Set,s.set(t,r));r.has(i)||(Oc=!0,r.add(i),e=X_.bind(null,e,t,i),t.then(e,e))}function X_(e,t,i){var s=e.pingCache;s!==null&&s.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,gt===e&&(Je&i)===i&&((kt===4||kt===3&&(Je&62914560)===Je&&300>Ae()-po)&&(ot&2)===0?Fa(e,0):fo|=i,Ha===Je&&(Ha=0)),Fi(e)}function jp(e,t){t===0&&(t=dd()),e=Ws(e,t),e!==null&&(rr(e,t),Fi(e))}function Z_(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),jp(e,i)}function Q_(e,t){var i=0;switch(e.tag){case 31:case 13:var s=e.stateNode,r=e.memoizedState;r!==null&&(i=r.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(E(314))}s!==null&&s.delete(t),jp(e,i)}function J_(e,t){return Se(e,t)}var Pa=null,Wa=null,Gc=!1,wo=!1,Kc=!1,Ns=0;function Fi(e){e!==Wa&&e.next===null&&(Wa===null?Pa=Wa=e:Wa=Wa.next=e),wo=!0,Gc||(Gc=!0,tv())}function Ur(e,t){if(!Kc&&wo){Kc=!0;do for(var i=!1,s=Pa;s!==null;){if(e!==0){var r=s.pendingLanes;if(r===0)var n=0;else{var j=s.suspendedLanes,U=s.pingedLanes;n=(1<<31-ri(42|e)+1)-1,n&=r&~(j&~U),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(i=!0,Dp(s,n))}else n=Je,n=hn(s,s===gt?n:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(n&3)===0||ar(s,n)||(i=!0,Dp(s,n));s=s.next}while(i);Kc=!1}}function ev(){Tp()}function Tp(){wo=Gc=!1;var e=0;Ns!==0&&hv()&&(e=Ns);for(var t=Ae(),i=null,s=Pa;s!==null;){var r=s.next,n=Mp(s,t);n===0?(s.next=null,i===null?Pa=r:i.next=r,r===null&&(Wa=i)):(i=s,(e!==0||(n&3)!==0)&&(wo=!0)),s=r}wt!==0&&wt!==5||Ur(e),Ns!==0&&(Ns=0)}function Mp(e,t){for(var i=e.suspendedLanes,s=e.pingedLanes,r=e.expirationTimes,n=e.pendingLanes&-62914561;0<n;){var j=31-ri(n),U=1<<j,ee=r[j];ee===-1?((U&i)===0||(U&s)!==0)&&(r[j]=vg(U,t)):ee<=t&&(e.expiredLanes|=U),n&=~U}if(t=gt,i=Je,i=hn(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,i===0||e===t&&(dt===2||dt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&pe(s),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||ar(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(s!==null&&pe(s),Jo(i)){case 2:case 8:i=lt;break;case 32:i=we;break;case 268435456:i=Pe;break;default:i=we}return s=Ap.bind(null,e),i=Se(i,s),e.callbackPriority=t,e.callbackNode=i,t}return s!==null&&s!==null&&pe(s),e.callbackPriority=2,e.callbackNode=null,2}function Ap(e,t){if(wt!==0&&wt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(yo()&&e.callbackNode!==i)return null;var s=Je;return s=hn(e,e===gt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(mp(e,s,t),Mp(e,Ae()),e.callbackNode!=null&&e.callbackNode===i?Ap.bind(null,e):null)}function Dp(e,t){if(yo())return null;mp(e,t,!0)}function tv(){pv(function(){(ot&6)!==0?Se(Ye,ev):Tp()})}function Yc(){if(Ns===0){var e=Qs;e===0&&(e=cn,cn<<=1,(cn&261888)===0&&(cn=256)),Ns=e}return Ns}function Rp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:_n(e)}function iv(e,t,i,s,r){if(t==="submit"&&i&&i.stateNode===r){var n=Rp((r[Xt]||null).action),j=s.submitter;j&&(t=(t=j[Xt]||null)?Rp(t.formAction):j.getAttribute("formAction"),t!==null&&(n=t,j=null));var U=new yn("action","action",null,s,r);e.push({event:U,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ns!==0){var ee=new FormData(r,j);sc(i,{pending:!0,data:ee,method:r.method,action:n},null,ee)}}else typeof n=="function"&&(U.preventDefault(),ee=new FormData(r,j),sc(i,{pending:!0,data:ee,method:r.method,action:n},n,ee))},currentTarget:r}]})}}for(var Xc=0;Xc<yl.length;Xc++){var Zc=yl[Xc],sv=Zc.toLowerCase(),av=Zc[0].toUpperCase()+Zc.slice(1);Ei(sv,"on"+av)}Ei(sh,"onAnimationEnd"),Ei(ah,"onAnimationIteration"),Ei(rh,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(f_,"onTransitionRun"),Ei(p_,"onTransitionStart"),Ei(m_,"onTransitionCancel"),Ei(nh,"onTransitionEnd"),pa("onMouseEnter",["mouseout","mouseover"]),pa("onMouseLeave",["mouseout","mouseover"]),pa("onPointerEnter",["pointerout","pointerover"]),pa("onPointerLeave",["pointerout","pointerover"]),Fs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Fs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Fs("onBeforeInput",["compositionend","keypress","textInput","paste"]),Fs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Fs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Fs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $r="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($r));function Np(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var s=e[i],r=s.event;s=s.listeners;e:{var n=void 0;if(t)for(var j=s.length-1;0<=j;j--){var U=s[j],ee=U.instance,he=U.currentTarget;if(U=U.listener,ee!==n&&r.isPropagationStopped())break e;n=U,r.currentTarget=he;try{n(r)}catch(_e){Cn(_e)}r.currentTarget=null,n=ee}else for(j=0;j<s.length;j++){if(U=s[j],ee=U.instance,he=U.currentTarget,U=U.listener,ee!==n&&r.isPropagationStopped())break e;n=U,r.currentTarget=he;try{n(r)}catch(_e){Cn(_e)}r.currentTarget=null,n=ee}}}}function Qe(e,t){var i=t[_d];i===void 0&&(i=t[_d]=new Set);var s=e+"__bubble";i.has(s)||(Lp(t,e,2,!1),i.add(s))}function Qc(e,t,i){var s=0;t&&(s|=4),Lp(i,e,s,t)}var So="_reactListening"+Math.random().toString(36).slice(2);function Jc(e){if(!e[So]){e[So]=!0,xd.forEach(function(i){i!=="selectionchange"&&(rv.has(i)||Qc(i,!1,e),Qc(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[So]||(t[So]=!0,Qc("selectionchange",!1,t))}}function Lp(e,t,i,s){switch(Sm(t)){case 2:var r=Zv;break;case 8:r=Qv;break;default:r=bu}i=r.bind(null,t,i,e),r=void 0,!ol||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),s?r!==void 0?e.addEventListener(t,i,{capture:!0,passive:r}):e.addEventListener(t,i,!0):r!==void 0?e.addEventListener(t,i,{passive:r}):e.addEventListener(t,i,!1)}function eu(e,t,i,s,r){var n=s;if((t&1)===0&&(t&2)===0&&s!==null)e:for(;;){if(s===null)return;var j=s.tag;if(j===3||j===4){var U=s.stateNode.containerInfo;if(U===r)break;if(j===4)for(j=s.return;j!==null;){var ee=j.tag;if((ee===3||ee===4)&&j.stateNode.containerInfo===r)return;j=j.return}for(;U!==null;){if(j=qs(U),j===null)return;if(ee=j.tag,ee===5||ee===6||ee===26||ee===27){s=n=j;continue e}U=U.parentNode}}s=s.return}Nd(function(){var he=n,_e=rl(i),ye=[];e:{var ue=oh.get(e);if(ue!==void 0){var ge=yn,De=e;switch(e){case"keypress":if(bn(i)===0)break e;case"keydown":case"keyup":ge=Fg;break;case"focusin":De="focus",ge=dl;break;case"focusout":De="blur",ge=dl;break;case"beforeblur":case"afterblur":ge=dl;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ge=Od;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ge=Dg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ge=Kg;break;case sh:case ah:case rh:ge=Lg;break;case nh:ge=Xg;break;case"scroll":case"scrollend":ge=Mg;break;case"wheel":ge=Qg;break;case"copy":case"cut":case"paste":ge=Og;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ge=Hd;break;case"submit":ge=Wg;break;case"toggle":case"beforetoggle":ge=e_}var ze=(t&4)!==0,Ge=!ze&&(e==="scroll"||e==="scrollend"),de=ze?ue!==null?ue+"Capture":null:ue;ze=[];for(var re=he,me;re!==null;){var xe=re;if(me=xe.stateNode,xe=xe.tag,xe!==5&&xe!==26&&xe!==27||me===null||de===null||(xe=lr(re,de),xe!=null&&ze.push(Ir(re,xe,me))),Ge)break;re=re.return}0<ze.length&&(ue=new ge(ue,De,null,i,_e),ye.push({event:ue,listeners:ze}))}}if((t&7)===0){e:{if(ge=e==="mouseover"||e==="pointerover",ue=e==="mouseout"||e==="pointerout",ge&&i!==al&&(De=i.relatedTarget||i.fromElement)&&(qs(De)||De[da]))break e;(ue||ge)&&(De=_e.window===_e?_e:(ge=_e.ownerDocument)?ge.defaultView||ge.parentWindow:window,ue?(ge=i.relatedTarget||i.toElement,ue=he,ge=ge?qs(ge):null,ge!==null&&(Ge=I(ge),ze=ge.tag,ge!==Ge||ze!==5&&ze!==27&&ze!==6)&&(ge=null)):(ue=null,ge=he),ue!==ge&&(ze=Od,xe="onMouseLeave",de="onMouseEnter",re="mouse",(e==="pointerout"||e==="pointerover")&&(ze=Hd,xe="onPointerLeave",de="onPointerEnter",re="pointer"),Ge=ue==null?De:or(ue),me=ge==null?De:or(ge),De=new ze(xe,re+"leave",ue,i,_e),De.target=Ge,De.relatedTarget=me,xe=null,qs(_e)===he&&(ze=new ze(de,re+"enter",ge,i,_e),ze.target=me,ze.relatedTarget=Ge,xe=ze),Ge=xe,ze=ue&&ge?S(ue,ge,nv):null,ue!==null&&zp(ye,De,ue,ze,!1),ge!==null&&Ge!==null&&zp(ye,Ge,ge,ze,!0)))}e:{if(ue=he?or(he):window,ge=ue.nodeName&&ue.nodeName.toLowerCase(),ge==="select"||ge==="input"&&ue.type==="file")var Le=Wd;else if(Vd(ue))if(Gd)Le=u_;else{Le=l_;var et=o_}else ge=ue.nodeName,!ge||ge.toLowerCase()!=="input"||ue.type!=="checkbox"&&ue.type!=="radio"?he&&sl(he.elementType)&&(Le=Wd):Le=c_;if(Le&&(Le=Le(e,he))){Pd(ye,Le,i,_e);break e}et&&et(e,ue,he)}switch(et=he?or(he):window,e){case"focusin":(Vd(et)||et.contentEditable==="true")&&(xa=et,vl=he,gr=null);break;case"focusout":gr=vl=xa=null;break;case"mousedown":bl=!0;break;case"contextmenu":case"mouseup":case"dragend":bl=!1,th(ye,i,_e);break;case"selectionchange":if(h_)break;case"keydown":case"keyup":th(ye,i,_e)}var He;if(fl)e:{switch(e){case"compositionstart":var qe="onCompositionStart";break e;case"compositionend":qe="onCompositionEnd";break e;case"compositionupdate":qe="onCompositionUpdate";break e}qe=void 0}else ba?qd(e,i)&&(qe="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(qe="onCompositionStart");qe&&(Ud&&i.locale!=="ko"&&(ba||qe!=="onCompositionStart"?qe==="onCompositionEnd"&&ba&&(He=Ld()):(ps=_e,ll="value"in ps?ps.value:ps.textContent,ba=!0)),et=Co(he,qe),0<et.length&&(qe=new Bd(qe,e,null,i,_e),ye.push({event:qe,listeners:et}),He?qe.data=He:(He=Fd(i),He!==null&&(qe.data=He)))),(He=i_?s_(e,i):a_(e,i))&&(qe=Co(he,"onBeforeInput"),0<qe.length&&(et=new Bd("onBeforeInput","beforeinput",null,i,_e),ye.push({event:et,listeners:qe}),et.data=He)),iv(ye,e,he,i,_e)}Np(ye,t)})}function Ir(e,t,i){return{instance:e,listener:t,currentTarget:i}}function Co(e,t){for(var i=t+"Capture",s=[];e!==null;){var r=e,n=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||n===null||(r=lr(e,i),r!=null&&s.unshift(Ir(e,r,n)),r=lr(e,t),r!=null&&s.push(Ir(e,r,n))),e.tag===3)return s;e=e.return}return[]}function nv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function zp(e,t,i,s,r){for(var n=t._reactName,j=[];i!==null&&i!==s;){var U=i,ee=U.alternate,he=U.stateNode;if(U=U.tag,ee!==null&&ee===s)break;U!==5&&U!==26&&U!==27||he===null||(ee=he,r?(he=lr(i,n),he!=null&&j.unshift(Ir(i,he,ee))):r||(he=lr(i,n),he!=null&&j.push(Ir(i,he,ee)))),i=i.return}j.length!==0&&e.push({event:t,listeners:j})}var ov=/\r\n?/g,lv=/\u0000|\uFFFD/g;function Op(e){return(typeof e=="string"?e:""+e).replace(ov,`
`).replace(lv,"")}function Bp(e,t){return t=Op(t),Op(e)===t}function ft(e,t,i,s,r,n){switch(i){case"children":if(typeof s=="string")t==="body"||t==="textarea"&&s===""||ga(e,s);else if(typeof s=="number"||typeof s=="bigint")t!=="body"&&ga(e,""+s);else return;break;case"className":gn(e,"class",s);break;case"tabIndex":gn(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":gn(e,i,s);break;case"style":Dd(e,s,n);return;case"data":if(t!=="object"){gn(e,"data",s);break}case"src":case"href":if(s===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(i);break}s=_n(s),e.setAttribute(i,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(i==="formAction"?(t!=="input"&&ft(e,t,"name",r.name,r,null),ft(e,t,"formEncType",r.formEncType,r,null),ft(e,t,"formMethod",r.formMethod,r,null),ft(e,t,"formTarget",r.formTarget,r,null)):(ft(e,t,"encType",r.encType,r,null),ft(e,t,"method",r.method,r,null),ft(e,t,"target",r.target,r,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(i);break}s=_n(s),e.setAttribute(i,s);break;case"onClick":s!=null&&(e.onclick=Ni);return;case"onScroll":s!=null&&Qe("scroll",e);return;case"onScrollEnd":s!=null&&Qe("scrollend",e);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(E(61));if(i=s.__html,i!=null){if(r.children!=null)throw Error(E(60));(n!=null?n.__html:void 0)!==i&&(e.innerHTML=i)}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}i=_n(s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,s):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":s===!0?e.setAttribute(i,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,s):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(i,s):e.removeAttribute(i);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(i):e.setAttribute(i,s);break;case"popover":Qe("beforetoggle",e),Qe("toggle",e),mn(e,"popover",s);break;case"xlinkActuate":Ki(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Ki(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Ki(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Ki(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Ki(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Ki(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Ki(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Ki(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Ki(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":mn(e,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=jg.get(i)||i,mn(e,i,s);else return}nt=!0}function tu(e,t,i,s,r,n){switch(i){case"style":Dd(e,s,n);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(E(61));if(i=s.__html,i!=null){if(r.children!=null)throw Error(E(60));(n!=null?n.__html:void 0)!==i&&(e.innerHTML=i)}}break;case"children":if(typeof s=="string")ga(e,s);else if(typeof s=="number"||typeof s=="bigint")ga(e,""+s);else return;break;case"onScroll":s!=null&&Qe("scroll",e);return;case"onScrollEnd":s!=null&&Qe("scrollend",e);return;case"onClick":s!=null&&(e.onclick=Ni);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!yd.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(r=i.endsWith("Capture"),n=i.slice(2,r?i.length-7:void 0),t=e[Xt]||null,t=t!=null?t[i]:null,typeof t=="function"&&e.removeEventListener(n,t,r),typeof s=="function")){typeof t!="function"&&t!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(n,s,r);break e}nt=!0,i in e?e[i]=s:s===!0?e.setAttribute(i,""):mn(e,i,s)}return}nt=!0}function Ft(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Qe("error",e),Qe("load",e);var s=!1,r=!1,n;for(n in i)if(i.hasOwnProperty(n)){var j=i[n];if(j!=null)switch(n){case"src":s=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:ft(e,t,n,j,i,null)}}r&&ft(e,t,"srcSet",i.srcSet,i,null),s&&ft(e,t,"src",i.src,i,null);return;case"input":Qe("invalid",e);var U=n=j=r=null,ee=null,he=null;for(s in i)if(i.hasOwnProperty(s)){var _e=i[s];if(_e!=null)switch(s){case"name":r=_e;break;case"type":j=_e;break;case"checked":ee=_e;break;case"defaultChecked":he=_e;break;case"value":n=_e;break;case"defaultValue":U=_e;break;case"children":case"dangerouslySetInnerHTML":if(_e!=null)throw Error(E(137,t));break;default:ft(e,t,s,_e,i,null)}}jd(e,n,U,ee,he,j,r,!1);return;case"select":Qe("invalid",e),s=j=n=null;for(r in i)if(i.hasOwnProperty(r)&&(U=i[r],U!=null))switch(r){case"value":n=U;break;case"defaultValue":j=U;break;case"multiple":s=U;default:ft(e,t,r,U,i,null)}t=n,i=j,e.multiple=!!s,t!=null?ma(e,!!s,t,!1):i!=null&&ma(e,!!s,i,!0);return;case"textarea":Qe("invalid",e),n=r=s=null;for(j in i)if(i.hasOwnProperty(j)&&(U=i[j],U!=null))switch(j){case"value":s=U;break;case"defaultValue":r=U;break;case"children":n=U;break;case"dangerouslySetInnerHTML":if(U!=null)throw Error(E(91));break;default:ft(e,t,j,U,i,null)}Md(e,s,r,n);return;case"option":for(ee in i)if(i.hasOwnProperty(ee)&&(s=i[ee],s!=null))switch(ee){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:ft(e,t,ee,s,i,null)}return;case"dialog":Qe("beforetoggle",e),Qe("toggle",e),Qe("cancel",e),Qe("close",e);break;case"iframe":case"object":Qe("load",e);break;case"video":case"audio":for(s=0;s<$r.length;s++)Qe($r[s],e);break;case"image":Qe("error",e),Qe("load",e);break;case"details":Qe("toggle",e);break;case"embed":case"source":case"link":Qe("error",e),Qe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(he in i)if(i.hasOwnProperty(he)&&(s=i[he],s!=null))switch(he){case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:ft(e,t,he,s,i,null)}return;default:if(sl(t)){for(_e in i)i.hasOwnProperty(_e)&&(s=i[_e],s!==void 0&&tu(e,t,_e,s,i,void 0));return}}for(U in i)i.hasOwnProperty(U)&&(s=i[U],s!=null&&ft(e,t,U,s,i,null))}var cv={};function uv(e,t,i,s){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,n=null,j=null,U=null,ee=null,he=null,_e=null;for(ge in i){var ye=i[ge];if(i.hasOwnProperty(ge)&&ye!=null)switch(ge){case"checked":break;case"value":break;case"defaultValue":ee=ye;default:s.hasOwnProperty(ge)||ft(e,t,ge,null,s,ye)}}for(var ue in s){var ge=s[ue];if(ye=i[ue],s.hasOwnProperty(ue)&&(ge!=null||ye!=null))switch(ue){case"type":ge!==ye&&(nt=!0),n=ge;break;case"name":ge!==ye&&(nt=!0),r=ge;break;case"checked":ge!==ye&&(nt=!0),he=ge;break;case"defaultChecked":ge!==ye&&(nt=!0),_e=ge;break;case"value":ge!==ye&&(nt=!0),j=ge;break;case"defaultValue":ge!==ye&&(nt=!0),U=ge;break;case"children":case"dangerouslySetInnerHTML":if(ge!=null)throw Error(E(137,t));break;default:ge!==ye&&ft(e,t,ue,ge,s,ye)}}tl(e,j,U,ee,he,_e,n,r);return;case"select":ge=j=U=ue=null;for(n in i)if(ee=i[n],i.hasOwnProperty(n)&&ee!=null)switch(n){case"value":break;case"multiple":ge=ee;default:s.hasOwnProperty(n)||ft(e,t,n,null,s,ee)}for(r in s)if(n=s[r],ee=i[r],s.hasOwnProperty(r)&&(n!=null||ee!=null))switch(r){case"value":n!==ee&&(nt=!0),ue=n;break;case"defaultValue":n!==ee&&(nt=!0),U=n;break;case"multiple":n!==ee&&(nt=!0),j=n;default:n!==ee&&ft(e,t,r,n,s,ee)}t=U,i=j,s=ge,ue!=null?ma(e,!!i,ue,!1):!!s!=!!i&&(t!=null?ma(e,!!i,t,!0):ma(e,!!i,i?[]:"",!1));return;case"textarea":ge=ue=null;for(U in i)if(r=i[U],i.hasOwnProperty(U)&&r!=null&&!s.hasOwnProperty(U))switch(U){case"value":break;case"children":break;default:ft(e,t,U,null,s,r)}for(j in s)if(r=s[j],n=i[j],s.hasOwnProperty(j)&&(r!=null||n!=null))switch(j){case"value":r!==n&&(nt=!0),ue=r;break;case"defaultValue":r!==n&&(nt=!0),ge=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(E(91));break;default:r!==n&&ft(e,t,j,r,s,n)}Td(e,ue,ge);return;case"option":for(var De in i)if(ue=i[De],i.hasOwnProperty(De)&&ue!=null&&!s.hasOwnProperty(De))switch(De){case"selected":e.selected=!1;break;default:ft(e,t,De,null,s,ue)}for(ee in s)if(ue=s[ee],ge=i[ee],s.hasOwnProperty(ee)&&ue!==ge&&(ue!=null||ge!=null))switch(ee){case"selected":ue!==ge&&(nt=!0),e.selected=ue&&typeof ue!="function"&&typeof ue!="symbol";break;default:ft(e,t,ee,ue,s,ge)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ze in i)ue=i[ze],i.hasOwnProperty(ze)&&ue!=null&&!s.hasOwnProperty(ze)&&ft(e,t,ze,null,s,ue);for(he in s)if(ue=s[he],ge=i[he],s.hasOwnProperty(he)&&ue!==ge&&(ue!=null||ge!=null))switch(he){case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(E(137,t));break;default:ft(e,t,he,ue,s,ge)}return;default:if(sl(t)){for(var Ge in i)ue=i[Ge],i.hasOwnProperty(Ge)&&ue!==void 0&&!s.hasOwnProperty(Ge)&&tu(e,t,Ge,void 0,s,ue);for(_e in s)ue=s[_e],ge=i[_e],!s.hasOwnProperty(_e)||ue===ge||ue===void 0&&ge===void 0||tu(e,t,_e,ue,s,ge);return}}for(var de in i)ue=i[de],i.hasOwnProperty(de)&&ue!=null&&!s.hasOwnProperty(de)&&ft(e,t,de,null,s,ue);for(ye in s)ue=s[ye],ge=i[ye],!s.hasOwnProperty(ye)||ue===ge||ue==null&&ge==null||ft(e,t,ye,ue,s,ge)}function Hp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function dv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),s=0;s<i.length;s++){var r=i[s],n=r.transferSize,j=r.initiatorType,U=r.duration;if(n&&U&&Hp(j)){for(j=0,U=r.responseEnd,s+=1;s<i.length;s++){var ee=i[s],he=ee.startTime;if(he>U)break;var _e=ee.transferSize,ye=ee.initiatorType;_e&&Hp(ye)&&(ee=ee.responseEnd,j+=_e*(ee<U?1:(U-he)/(ee-he)))}if(--s,t+=8*(n+j)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var iu=null,su=null;function qr(e){return e.nodeType===9?e:e.ownerDocument}function Up(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $p(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Ip(e,t,i,s){return i=qr(i).createElement(e),i[Ht]=s,i[Xt]=t,Ft(i,e,t),Lt(i),i}function au(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ru=null;function hv(){var e=window.event;return e&&e.type==="popstate"?e===ru?!1:(ru=e,!0):(ru=null,!1)}var nu=typeof setTimeout=="function"?setTimeout:void 0,fv=typeof clearTimeout=="function"?clearTimeout:void 0,qp=typeof Promise=="function"?Promise:void 0,Fp=typeof requestAnimationFrame=="function"?requestAnimationFrame:nu,pv=typeof queueMicrotask=="function"?queueMicrotask:typeof qp<"u"?function(e){return qp.resolve(null).then(e).catch(mv)}:nu;function mv(e){setTimeout(function(){throw e})}function Ls(e){return e==="head"}function Vp(e,t){var i=t,s=0;do{var r=i.nextSibling;if(e.removeChild(i),r&&r.nodeType===8)if(i=r.data,i==="/$"||i==="/&"){if(s===0){e.removeChild(r),Ja(t);return}s--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")s++;else if(i==="html")pu(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,pu(i);for(var n=i.firstChild;n;){var j=n.nextSibling,U=n.nodeName;n[nr]||U==="SCRIPT"||U==="STYLE"||U==="LINK"&&n.rel.toLowerCase()==="stylesheet"||i.removeChild(n),n=j}}else i==="body"&&pu(e.ownerDocument.body);i=r}while(i);Ja(t)}function Pp(e,t){var i=e;e=0;do{var s=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),s&&s.nodeType===8)if(i=s.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=s}while(i)}function Wp(e,t,i){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,i!=null&&(e.style.viewTransitionClass=i),i=getComputedStyle(e),i.display==="inline"){if(t=e.getClientRects(),t.length===1)var s=1;else for(var r=s=0;r<t.length;r++){var n=t[r];0<n.width&&0<n.height&&s++}s===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+i.paddingTop,e.marginBottom="-"+i.paddingBottom)}}function Gp(e,t){e=e.style,t=t.style;var i=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(i=t.display,e.display=i==null||typeof i=="boolean"?"":i,i=t.margin,i!=null?e.margin=i:(i=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=i==null||typeof i=="boolean"?"":i,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function gv(e,t,i){return i=i.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=i.innerHeight&&e.left<=i.innerWidth}}function ou(e){var t=e.getBoundingClientRect(),i=getComputedStyle(e);return gv(t,i,e)}function _v(e){return e.documentElement.clientHeight}function vv(e){this.addEventListener("load",e),this.addEventListener("error",e)}function bv(e,t,i,s,r,n,j,U,ee){var he=t.nodeType===9?t:t.ownerDocument;try{var _e=he.startViewTransition({update:function(){var ue=he.defaultView,ge=ue.navigation&&ue.navigation.transition,De=he.fonts.status;s();var ze=[];if(De==="loaded"&&(_v(he),he.fonts.status==="loading"&&ze.push(he.fonts.ready)),De=ze.length,e!==null)for(var Ge=e.suspenseyImages,de=0,re=0;re<Ge.length;re++){var me=Ge[re];if(!me.complete){var xe=me.getBoundingClientRect();if(0<xe.bottom&&0<xe.right&&xe.top<ue.innerHeight&&xe.left<ue.innerWidth){if(de+=pm(me),de>jo){ze.length=De;break}me=new Promise(vv.bind(me)),ze.push(me)}}}if(0<ze.length)return ue=Promise.race([Promise.all(ze),new Promise(function(Le){return setTimeout(Le,500)})]).then(r,r),(ge?Promise.allSettled([ge.finished,ue]):ue).then(n,n);if(r(),ge)return ge.finished.then(n,n);n()},types:i});he.__reactViewTransition=_e;var ye=[];return _e.ready.then(function(){for(var ue=he.documentElement.getAnimations({subtree:!0}),ge=0;ge<ue.length;ge++){var De=ue[ge],ze=De.effect,Ge=ze.pseudoElement;if(Ge!=null&&Ge.startsWith("::view-transition")){ye.push(De),De=ze.getKeyframes();for(var de=Ge=void 0,re=!0,me=0;me<De.length;me++){var xe=De[me],Le=xe.width;if(Ge===void 0)Ge=Le;else if(Ge!==Le){re=!1;break}if(Le=xe.height,de===void 0)de=Le;else if(de!==Le){re=!1;break}delete xe.width,delete xe.height,xe.transform==="none"&&delete xe.transform}re&&Ge!==void 0&&de!==void 0&&(ze.setKeyframes(De),re=getComputedStyle(ze.target,ze.pseudoElement),re.width!==Ge||re.height!==de)&&(re=De[0],re.width=Ge,re.height=de,re=De[De.length-1],re.width=Ge,re.height=de,ze.setKeyframes(De))}}j()},function(ue){he.__reactViewTransition===_e&&(he.__reactViewTransition=null);try{if(typeof ue=="object"&&ue!==null)switch(ue.name){case"InvalidStateError":(ue.message==="View transition was skipped because document visibility state is hidden."||ue.message==="Skipping view transition because document visibility state has become hidden."||ue.message==="Skipping view transition because viewport size changed."||ue.message==="Transition was aborted because of invalid state")&&(ue=null)}ue!==null&&ee(ue)}finally{s(),r(),j()}}),_e.finished.finally(function(){for(var ue=0;ue<ye.length;ue++)ye[ue].cancel();he.__reactViewTransition===_e&&(he.__reactViewTransition=null),U()}),_e}catch{return s(),r(),j(),null}}function ca(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}ca.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ca.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,i=e.getAnimations({subtree:!0}),s=[],r=0;r<i.length;r++){var n=i[r].effect;n!==null&&n.target===e&&n.pseudoElement===t&&s.push(i[r])}return s},ca.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Kp(e){return{name:e,group:new ca("group",e),imagePair:new ca("image-pair",e),old:new ca("old",e),new:new ca("new",e)}}function fi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(e,t,i){var s=null,r=null;if(!(i!=null&&typeof i!="boolean"&&(s=i.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this._eventListeners;if(Xp(n,e,t,i)===-1){var j=this,U=t;i!=null&&typeof i!="boolean"&&i.once===!0&&(U=function(ee){j.removeEventListener(e,t,i),typeof t=="function"?t.call(this,ee):t.handleEvent(ee)}),s!==null&&(r=j.removeEventListener.bind(j,e,t,i),s.addEventListener("abort",r,{once:!0}),r=s.removeEventListener.bind(s,"abort",r)),s=Ga(i),n.push({type:e,listener:t,optionsOrUseCapture:i,attachedListener:U,cleanup:r}),u(this._fragmentFiber.child,!1,xv,e,U,s)}this._eventListeners=n}};function xv(e,t,i,s){return d(e).addEventListener(t,i,s),!1}fi.prototype.removeEventListener=function(e,t,i){var s=this._eventListeners;if(s!==null&&(t=Xp(s,e,t,i),t!==-1)){var r=s[t];i=r.attachedListener;var n=r.cleanup;r=Ga(r.optionsOrUseCapture),u(this._fragmentFiber.child,!1,yv,e,i,r),s.splice(t,1),n!==null&&n()}};function yv(e,t,i,s){return d(e).removeEventListener(t,i,s),!1}function Ga(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Yp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Xp(e,t,i,s){if(e.length===0)return-1;s=Yp(s);for(var r=0;r<e.length;r++){var n=e[r];if(n.type===t&&n.listener===i&&Yp(n.optionsOrUseCapture)===s)return r}return-1}fi.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=d(t);var i=this._eventListeners;if(i!==null&&0<i.length||!e.bubbles){var s=t.nodeType===9?t.createComment(""):document.createTextNode("");if(i)for(var r=0;r<i.length;r++){var n=i[r];s.addEventListener(n.type,n.attachedListener,Ga(n.optionsOrUseCapture))}if(t.appendChild(s),e=s.dispatchEvent(e),i)for(r=0;r<i.length;r++)n=i[r],s.removeEventListener(n.type,n.attachedListener,Ga(n.optionsOrUseCapture));return t.removeChild(s),e}return t.dispatchEvent(e)},fi.prototype.focus=function(e){u(this._fragmentFiber.child,!0,Zp,e,void 0,void 0)};function Zp(e,t){return e.tag===6?!1:(e=d(e),Nv(e,t))}fi.prototype.focusLast=function(e){var t=[];u(this._fragmentFiber.child,!0,lu,t,void 0,void 0);for(var i=t.length-1;0<=i&&!Zp(t[i],e);i--);};function lu(e,t){return t.push(e),!1}fi.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=d(e),e=qr(e).activeElement,e!==null&&u(this._fragmentFiber.child,!1,wv,e,void 0,void 0))};function wv(e,t){return e.tag===6?!1:(e=d(e),e===t||e.contains(t)?(t.blur(),!0):!1)}fi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),u(this._fragmentFiber.child,!1,Sv,e,void 0,void 0)};function Sv(e,t){return e.tag===6||(e=d(e),t.observe(e)),!1}fi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),u(this._fragmentFiber.child,!1,Cv,e,void 0,void 0);for(var i=t=0;i<Di.length;i++){var s=Di[i];s.fragmentInstance===this&&s.observer===e?e.unobserve(s.instance):Di[t++]=s}Di.length=t}};function Cv(e,t){return e.tag===6||(e=d(e),t.unobserve(e)),!1}var Di=[],cu=!1;function kv(e,t,i){Di.push({fragmentInstance:e,observer:t,instance:i}),cu||(cu=!0,Lv(function(){cu=!1;var s=Di;Di=[];for(var r=0;r<s.length;r++){var n=s[r];n.observer.unobserve(n.instance)}}))}fi.prototype.getClientRects=function(){var e=[];return u(this._fragmentFiber.child,!1,Ev,e,void 0,void 0),e};function Ev(e,t){if(e.tag===6){e=e.stateNode;var i=e.ownerDocument.createRange();i.selectNodeContents(e),t.push.apply(t,i.getClientRects())}else e=d(e),t.push.apply(t,e.getClientRects());return!1}fi.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:d(t).getRootNode(e)},fi.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];u(this._fragmentFiber.child,!1,lu,i,void 0,void 0);var s=d(t);if(i.length===0){if(i=s,w(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(i=t)}t=this._fragmentFiber;var r=s=i.compareDocumentPosition(e);return i===e?r=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=M(t)[1],i===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=d(i).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=d(i[0]),r=d(i[i.length-1]);var n=w(this._fragmentFiber)?t.parentElement:s;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=n.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var j=t.compareDocumentPosition(e),U=r.compareDocumentPosition(e),ee=j&Node.DOCUMENT_POSITION_CONTAINED_BY||U&Node.DOCUMENT_POSITION_CONTAINED_BY;return U=s&&n&&j&Node.DOCUMENT_POSITION_FOLLOWING&&U&Node.DOCUMENT_POSITION_PRECEDING,t=s&&t===e||n&&r===e||ee||U?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&t===e||!n&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:j,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||jv(t,this._fragmentFiber,i[0],i[i.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function jv(e,t,i,s,r){var n=qs(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!n)e:{for(;n!==null;){if(n.tag===7&&(n===t||n.alternate===t)){i=!0;break e}n=n.return}i=!1}return i}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=r.ownerDocument,r===n||r===n.documentElement||r===n.body;e:{for(n=t,t=g(t);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==t&&n.alternate!==t)){n=!0;break e}n=n.return}n=!1}return n}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!n)&&!(t=n===i)&&(t=S(i,n,T),t===null?t=!1:(u(t,!0,h,n,i),n=l,l=null,t=n!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!n)&&!(t=n===s)&&(t=S(s,n,T),t===null?t=!1:(u(t,!0,v,n,s),n=l,o=l=null,t=n!==null)),t):!1}function Qp(e,t){var i=e.ownerDocument.createRange();i.selectNodeContents(e),e=i.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(E(566));var t=[];u(this._fragmentFiber.child,!1,lu,t,void 0,void 0);var i=e!==!1;if(t.length===0){var s=M(this._fragmentFiber);if(s=i?s[1]||s[0]||g(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){e=d(s),Qp(e,i);return}if(s=d(s),s.nodeType!==9){if(s.nodeType===11){i="host"in s?s.host:null,i!==null&&i.scrollIntoView(e);return}s.scrollIntoView(e)}}for(s=i?t.length-1:0;s!==(i?-1:t.length);){var r=t[s];r.tag===6?(r=d(r),Qp(r,i)):d(r).scrollIntoView(e),s+=i?-1:1}};function Tv(e,t){return e=d(e),Jp(e,t),!1}function Jp(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function em(e,t){var i=t._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var r=i[s];e.addEventListener(r.type,r.attachedListener,Ga(r.optionsOrUseCapture))}e.nodeType!==3&&(i=t._observers,i!==null&&i.forEach(function(n){for(var j=0,U=0;U<Di.length;U++){var ee=Di[U];(ee.fragmentInstance!==t||ee.observer!==n||ee.instance!==e)&&(Di[j++]=ee)}Di.length=j,n.observe(e)}),Jp(e,t))}function Mv(e,t){var i=t._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var r=i[s];e.removeEventListener(r.type,r.attachedListener,Ga(r.optionsOrUseCapture))}e.nodeType!==3&&(i=t._observers,i!==null&&i.forEach(function(n){typeof n.rootMargin=="string"?kv(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function uu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":uu(i),pn(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function Av(e,t,i,s){for(;e.nodeType===1;){var r=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[nr])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(n=e.getAttribute("rel"),n==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(n!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(n=e.getAttribute("src"),(n!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&n&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var n=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===n)return e}else return e;if(e=yi(e.nextSibling),e===null)break}return null}function Dv(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=yi(e.nextSibling),e===null))return null;return e}function tm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=yi(e.nextSibling),e===null))return null;return e}function du(e){return e.data==="$?"||e.data==="$~"}function hu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Rv(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var s=function(){t(),i.removeEventListener("DOMContentLoaded",s)};i.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function yi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var fu=null;function im(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return yi(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function sm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function Nv(e,t){function i(){s=!0}if(e.ownerDocument.activeElement===e)return!0;var s=!1;try{e.ownerDocument.addEventListener("focus",i,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",i,!0)}return s}function Lv(e){Fp(function(){Fp(function(t){return e(t)})})}function am(e,t,i){switch(t=qr(i),e){case"html":if(e=t.documentElement,!e)throw Error(E(452));return e;case"head":if(e=t.head,!e)throw Error(E(453));return e;case"body":if(e=t.body,!e)throw Error(E(454));return e;default:throw Error(E(451))}}function rm(e,t,i){for(var s in i){var r=i[s];i.hasOwnProperty(s)&&r!=null&&ft(e,t,s,null,cv,r)}i.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ni&&(e.onclick=null),pn(e)}function pu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);pn(e)}var wi=new Map,nm=new Set;function Fr(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var os=fe.d;fe.d={f:zv,r:Ov,D:Bv,C:Hv,L:Uv,m:$v,X:qv,S:Iv,M:Fv};function zv(){var e=os.f(),t=vo();return e||t}function Ov(e){var t=ha(e);t!==null&&t.tag===5&&t.type==="form"?lf(t):os.r(e)}var Ka=typeof document>"u"?null:document;function om(e,t,i){var s=Ka;if(s&&typeof t=="string"&&t){var r=pi(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof i=="string"&&(r+='[crossorigin="'+i+'"]'),nm.has(r)||(nm.add(r),e={rel:e,crossOrigin:i,href:t},s.querySelector(r)===null&&(t=s.createElement("link"),Ft(t,"link",e),Lt(t),s.head.appendChild(t)))}}function Bv(e){os.D(e),om("dns-prefetch",e,null)}function Hv(e,t){os.C(e,t),om("preconnect",e,t)}function Uv(e,t,i){os.L(e,t,i);var s=Ka;if(s&&e&&t){var r='link[rel="preload"][as="'+pi(t)+'"]';t==="image"&&i&&i.imageSrcSet?(r+='[imagesrcset="'+pi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(r+='[imagesizes="'+pi(i.imageSizes)+'"]')):r+='[href="'+pi(e)+'"]';var n=r;switch(t){case"style":n=Ya(e);break;case"script":n=Xa(e)}if(!(wi.has(n)||(e=C({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),wi.set(n,e),s.querySelector(r)!==null||t==="style"&&s.querySelector(Vr(n))||t==="script"&&s.querySelector(Pr(n))))){var j=s.createElement("link");Ft(j,"link",e),t==="style"&&(j[fn]=!0,j.onload=j.onerror=function(){bd(j)}),Lt(j),s.head.appendChild(j)}}}function $v(e,t){os.m(e,t);var i=Ka;if(i&&e){var s=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(e)+'"]',n=r;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=Xa(e)}if(!wi.has(n)&&(e=C({rel:"modulepreload",href:e},t),wi.set(n,e),i.querySelector(r)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Pr(n)))return}s=i.createElement("link"),Ft(s,"link",e),Lt(s),i.head.appendChild(s)}}}function Iv(e,t,i){os.S(e,t,i);var s=Ka;if(s&&e){var r=fa(s).hoistableStyles,n=Ya(e);t=t||"default";var j=r.get(n);if(!j){var U={loading:0,preload:null};if(j=s.querySelector(Vr(n)))U.loading=5;else{e=C({rel:"stylesheet",href:e,"data-precedence":t},i),(i=wi.get(n))&&mu(e,i);var ee=j=s.createElement("link");Lt(ee),Ft(ee,"link",e),ee._p=new Promise(function(he,_e){ee.onload=he,ee.onerror=_e}),ee.addEventListener("load",function(){U.loading|=1}),ee.addEventListener("error",function(){U.loading|=2}),U.loading|=4,ko(j,t,s)}j={type:"stylesheet",instance:j,count:1,state:U},r.set(n,j)}}}function qv(e,t){os.X(e,t);var i=Ka;if(i&&e){var s=fa(i).hoistableScripts,r=Xa(e),n=s.get(r);n||(n=i.querySelector(Pr(r)),n||(e=C({src:e,async:!0},t),(t=wi.get(r))&&gu(e,t),n=i.createElement("script"),Lt(n),Ft(n,"link",e),i.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},s.set(r,n))}}function Fv(e,t){os.M(e,t);var i=Ka;if(i&&e){var s=fa(i).hoistableScripts,r=Xa(e),n=s.get(r);n||(n=i.querySelector(Pr(r)),n||(e=C({src:e,async:!0,type:"module"},t),(t=wi.get(r))&&gu(e,t),n=i.createElement("script"),Lt(n),Ft(n,"link",e),i.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},s.set(r,n))}}function lm(e,t,i,s){var r=(r=Oe.current)?Fr(r):null;if(!r)throw Error(E(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ya(i.href),t=fa(r).hoistableStyles,s=t.get(i),s||(s={type:"style",instance:null,count:0,state:null},t.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Ya(i.href);var n=fa(r).hoistableStyles,j=n.get(e);if(j||(r=r.ownerDocument||r,j={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(e,j),(n=r.querySelector(Vr(e)))?n._p||(j.instance=n,j.state.loading=5):(n=wi.get(e),n||(n={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},wi.set(e,n)),Vv(r,e,n,j.state))),t&&s===null)throw Error(E(528,""));return j}if(t&&s!==null)throw Error(E(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(i=Xa(i),t=fa(r).hoistableScripts,s=t.get(i),s||(s={type:"script",instance:null,count:0,state:null},t.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(E(444,e))}}function Ya(e){return'href="'+pi(e)+'"'}function Vr(e){return'link[rel="stylesheet"]['+e+"]"}function cm(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Vv(e,t,i,s){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[fn]!==!0){s.loading=1;return}}else t=e.createElement("link"),t[fn]=!0,t.onload=t.onerror=bd.bind(null,t),Ft(t,"link",i),Lt(t),e.head.appendChild(t);s.preload=t,t.addEventListener("load",function(){return s.loading|=1}),t.addEventListener("error",function(){return s.loading|=2})}function Xa(e){return'[src="'+pi(e)+'"]'}function Pr(e){return"script[async]"+e}function um(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var s=e.querySelector('style[data-href~="'+pi(i.href)+'"]');if(s)return t.instance=s,Lt(s),s;var r=C({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Lt(s),Ft(s,"style",r),ko(s,i.precedence,e),t.instance=s;case"stylesheet":r=Ya(i.href);var n=e.querySelector(Vr(r));if(n)return t.state.loading|=4,t.instance=n,Lt(n),n;s=cm(i),(r=wi.get(r))&&mu(s,r),n=(e.ownerDocument||e).createElement("link"),Lt(n);var j=n;return j._p=new Promise(function(U,ee){j.onload=U,j.onerror=ee}),Ft(n,"link",s),t.state.loading|=4,ko(n,i.precedence,e),t.instance=n;case"script":return n=Xa(i.src),(r=e.querySelector(Pr(n)))?(t.instance=r,Lt(r),r):(s=i,(r=wi.get(n))&&(s=C({},i),gu(s,r)),e=e.ownerDocument||e,r=e.createElement("script"),Lt(r),Ft(r,"link",s),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(E(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(s=t.instance,t.state.loading|=4,ko(s,i.precedence,e));return t.instance}function ko(e,t,i){for(var s=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=s.length?s[s.length-1]:null,n=r,j=0;j<s.length;j++){var U=s[j];if(U.dataset.precedence===t)n=U;else if(n!==r)break}n?n.parentNode.insertBefore(e,n.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function mu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function gu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Eo=null;function dm(e,t,i){if(Eo===null){var s=new Map,r=Eo=new Map;r.set(i,s)}else r=Eo,s=r.get(i),s||(s=new Map,r.set(i,s));if(s.has(e))return s;for(s.set(e,null),i=i.getElementsByTagName(e),r=0;r<i.length;r++){var n=i[r];if(!(n[nr]||n[Ht]||e==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var j=n.getAttribute(t)||"";j=e+j;var U=s.get(j);U?U.push(n):s.set(j,[n])}}return s}function _u(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function Pv(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function hm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function fm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function pm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function mm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=pm(t),e.suspenseyImages.push(t)),e=Kv.bind(e),t.decode().then(e,e))}function Wv(e,t,i,s){if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var r=Ya(s.href),n=t.querySelector(Vr(r));if(n){t=n._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Wr.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=n,Lt(n);return}n=t.ownerDocument||t,s=cm(s),(r=wi.get(r))&&mu(s,r),n=n.createElement("link"),Lt(n);var j=n;j._p=new Promise(function(U,ee){j.onload=U,j.onerror=ee}),Ft(n,"link",s),i.instance=n}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=Wr.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var jo=0;function Gv(e,t){return e.stylesheets&&e.count===0&&Mo(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var s=setTimeout(function(){if(e.stylesheets&&Mo(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4+t);0<e.imgBytes&&jo===0&&(jo=62500*dv());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Mo(e,e.stylesheets),e.unsuspend)){var n=e.unsuspend;e.unsuspend=null,n()}},(e.imgBytes>jo?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(r)}}:null}function gm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Mo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Wr(){this.count--,gm(this)}function Kv(){this.imgCount--,gm(this)}var To=null;function Mo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,To=new Map,t.forEach(Yv,e),To=null,Wr.call(e))}function Yv(e,t){if(!(t.state.loading&4)){var i=To.get(e);if(i)var s=i.get(null);else{i=new Map,To.set(e,i);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<r.length;n++){var j=r[n];(j.nodeName==="LINK"||j.getAttribute("media")!=="not all")&&(i.set(j.dataset.precedence,j),s=j)}s&&i.set(null,s)}r=t.instance,j=r.getAttribute("data-precedence"),n=i.get(j)||s,n===s&&i.set(null,r),i.set(j,r),this.count++,s=Wr.bind(this),r.addEventListener("load",s),r.addEventListener("error",s),n?n.parentNode.insertBefore(r,n.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Za={$$typeof:Q,Provider:null,Consumer:null,_currentValue:W,_currentValue2:W,_threadCount:0};function Xv(e,t,i,s,r,n,j,U,ee){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Zo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zo(0),this.hiddenUpdates=Zo(null),this.identifierPrefix=s,this.onUncaughtError=r,this.onCaughtError=n,this.onRecoverableError=j,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=ee,this.transitionTypes=null,this.incompleteTransitions=new Map}function _m(e,t,i,s,r,n,j,U,ee,he,_e,ye){return e=new Xv(e,t,i,j,ee,he,_e,ye,U),t=1,n===!0&&(t|=24),n=Zt(3,null,null,t),e.current=n,n.stateNode=e,t=Rl(),t.refCount++,e.pooledCache=t,t.refCount++,n.memoizedState={element:s,isDehydrated:i,cache:t},Ol(n),e}function vm(e){return e?(e=Sa,e):Sa}function bm(e,t,i,s,r,n){r=vm(r),s.context===null?s.context=r:s.pendingContext=r,s=ws(t),s.payload={element:i},n=n===void 0?null:n,n!==null&&(s.callback=n),i=Ss(e,s,t),i!==null&&(ti(i,e,t),Sr(i,e,t))}function xm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function vu(e,t){xm(e,t),(e=e.alternate)&&xm(e,t)}function ym(e){if(e.tag===13||e.tag===31){var t=Ws(e,67108864);t!==null&&ti(t,e,67108864),vu(e,67108864)}}function wm(e){if(e.tag===13||e.tag===31){var t=hi();t=Qo(t);var i=Ws(e,t);i!==null&&ti(i,e,t),vu(e,t)}}var Qa=!0;function Zv(e,t,i,s){var r=se.T;se.T=null;var n=fe.p;try{fe.p=2,bu(e,t,i,s)}finally{fe.p=n,se.T=r}}function Qv(e,t,i,s){var r=se.T;se.T=null;var n=fe.p;try{fe.p=8,bu(e,t,i,s)}finally{fe.p=n,se.T=r}}function bu(e,t,i,s){if(Qa){var r=xu(s);if(r===null)eu(e,t,s,Ao,i),Cm(e,s);else if(e1(r,e,t,i,s))s.stopPropagation();else if(Cm(e,s),t&4&&-1<Jv.indexOf(e)){for(;r!==null;){var n=ha(r);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var j=Is(n.pendingLanes);if(j!==0){var U=n;for(U.pendingLanes|=2,U.entangledLanes|=2;j;){var ee=1<<31-ri(j);U.entanglements[1]|=ee,j&=~ee}Fi(n),(ot&6)===0&&(mo=Ae()+500,Ur(0))}}break;case 31:case 13:U=Ws(n,2),U!==null&&ti(U,n,2),vo(),vu(n,2)}if(n=xu(s),n===null&&eu(e,t,s,Ao,i),n===r)break;r=n}r!==null&&s.stopPropagation()}else eu(e,t,s,null,i)}}function xu(e){return e=rl(e),yu(e)}var Ao=null;function yu(e){if(Ao=null,e=qs(e),e!==null){var t=I(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=z(t),e!==null)return e;e=null}else if(i===31){if(e=c(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ao=e,null}function Sm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(je()){case Ye:return 2;case lt:return 8;case we:case Te:return 32;case Pe:return 268435456;default:return 32}default:return 32}}var wu=!1,zs=null,Os=null,Bs=null,Gr=new Map,Kr=new Map,Hs=[],Jv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cm(e,t){switch(e){case"focusin":case"focusout":zs=null;break;case"dragenter":case"dragleave":Os=null;break;case"mouseover":case"mouseout":Bs=null;break;case"pointerover":case"pointerout":Gr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Kr.delete(t.pointerId)}}function Yr(e,t,i,s,r,n){return e===null||e.nativeEvent!==n?(e={blockedOn:t,domEventName:i,eventSystemFlags:s,nativeEvent:n,targetContainers:[r]},t!==null&&(t=ha(t),t!==null&&ym(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function e1(e,t,i,s,r){switch(t){case"focusin":return zs=Yr(zs,e,t,i,s,r),!0;case"dragenter":return Os=Yr(Os,e,t,i,s,r),!0;case"mouseover":return Bs=Yr(Bs,e,t,i,s,r),!0;case"pointerover":var n=r.pointerId;return Gr.set(n,Yr(Gr.get(n)||null,e,t,i,s,r)),!0;case"gotpointercapture":return n=r.pointerId,Kr.set(n,Yr(Kr.get(n)||null,e,t,i,s,r)),!0}return!1}function km(e){var t=qs(e.target);if(t!==null){var i=I(t);if(i!==null){if(t=i.tag,t===13){if(t=z(i),t!==null){e.blockedOn=t,gd(e.priority,function(){wm(i)});return}}else if(t===31){if(t=c(i),t!==null){e.blockedOn=t,gd(e.priority,function(){wm(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Do(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=xu(e.nativeEvent);if(i===null){i=e.nativeEvent;var s=new i.constructor(i.type,i);al=s,i.target.dispatchEvent(s),al=null}else return t=ha(i),t!==null&&ym(t),e.blockedOn=i,!1;t.shift()}return!0}function Em(e,t,i){Do(e)&&i.delete(t)}function t1(){wu=!1,zs!==null&&Do(zs)&&(zs=null),Os!==null&&Do(Os)&&(Os=null),Bs!==null&&Do(Bs)&&(Bs=null),Gr.forEach(Em),Kr.forEach(Em)}function Ro(e,t){e.blockedOn===t&&(e.blockedOn=null,wu||(wu=!0,p.unstable_scheduleCallback(p.unstable_NormalPriority,t1)))}var No=null;function jm(e){No!==e&&(No=e,p.unstable_scheduleCallback(p.unstable_NormalPriority,function(){No===e&&(No=null);for(var t=0;t<e.length;t+=3){var i=e[t],s=e[t+1],r=e[t+2];if(typeof s!="function"){if(yu(s||i)===null)continue;break}var n=ha(i);n!==null&&(e.splice(t,3),t-=3,sc(n,{pending:!0,data:r,method:i.method,action:s},s,r))}}))}function Ja(e){function t(ee){return Ro(ee,e)}zs!==null&&Ro(zs,e),Os!==null&&Ro(Os,e),Bs!==null&&Ro(Bs,e),Gr.forEach(t),Kr.forEach(t);for(var i=0;i<Hs.length;i++){var s=Hs[i];s.blockedOn===e&&(s.blockedOn=null)}for(;0<Hs.length&&(i=Hs[0],i.blockedOn===null);)km(i),i.blockedOn===null&&Hs.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(s=0;s<i.length;s+=3){var r=i[s],n=i[s+1],j=r[Xt]||null;if(typeof n=="function")j||jm(i);else if(j){var U=null;if(n&&n.hasAttribute("formAction")){if(r=n,j=n[Xt]||null)U=j.formAction;else if(yu(r)!==null)continue}else U=j.action;typeof U=="function"?i[s+1]=U:(i.splice(s,3),s-=3),jm(i)}}}function Tm(){function e(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(j){return r=j})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),s||setTimeout(i,20)}function i(){if(!s&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function Su(e){this._internalRoot=e}Lo.prototype.render=Su.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));var i=t.current,s=hi();bm(i,s,e,t,null,null)},Lo.prototype.unmount=Su.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bm(e.current,2,null,e,null,null),vo(),t[da]=null}};function Lo(e){this._internalRoot=e}Lo.prototype.unstable_scheduleHydration=function(e){if(e){var t=md();e={blockedOn:null,target:e,priority:t};for(var i=0;i<Hs.length&&t!==0&&t<Hs[i].priority;i++);Hs.splice(i,0,e),i===0&&km(e)}};var Mm=x.version;if(Mm!=="19.3.1")throw Error(E(527,Mm,"19.3.1"));fe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=m(t),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var i1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:se,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zo.isDisabled&&zo.supportsFiber)try{ai=zo.inject(i1),Nt=zo}catch{}}return Zr.createRoot=function(e,t){if(!O(e))throw Error(E(299));var i=!1,s="",r=vf,n=bf,j=xf;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(j=t.onRecoverableError)),t=_m(e,1,!1,null,null,i,s,null,r,n,j,Tm),e[da]=t.current,Jc(e),new Su(t)},Zr.hydrateRoot=function(e,t,i){if(!O(e))throw Error(E(299));var s=!1,r="",n=vf,j=bf,U=xf,ee=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(r=i.identifierPrefix),i.onUncaughtError!==void 0&&(n=i.onUncaughtError),i.onCaughtError!==void 0&&(j=i.onCaughtError),i.onRecoverableError!==void 0&&(U=i.onRecoverableError),i.formState!==void 0&&(ee=i.formState)),t=_m(e,1,!0,t,i??null,s,r,ee,n,j,U,Tm),t.context=vm(null),i=t.current,s=hi(),s=Qo(s),r=ws(s),r.callback=null,Ss(i,r,s),i=s,t.current.lanes=i,rr(t,i),Fi(t),e[da]=t.current,Jc(e),new Lo(t)},Zr.version="19.3.1",Zr}var Um;function m1(){if(Um)return Eu.exports;Um=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(x){console.error(x)}}return p(),Eu.exports=p1(),Eu.exports}var g1=m1();const _1=N0(g1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=p=>p.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),b1=p=>p.replace(/^([A-Z])|[\s-_]+(\w)/g,(x,A,E)=>E?E.toUpperCase():A.toLowerCase()),$m=p=>{const x=b1(p);return x.charAt(0).toUpperCase()+x.slice(1)},L0=(...p)=>p.filter((x,A,E)=>!!x&&x.trim()!==""&&E.indexOf(x)===A).join(" ").trim(),x1=p=>{for(const x in p)if(x.startsWith("aria-")||x==="role"||x==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=R.forwardRef(({color:p="currentColor",size:x=24,strokeWidth:A=2,absoluteStrokeWidth:E,className:O="",children:I,iconNode:z,...c},f)=>R.createElement("svg",{ref:f,...y1,width:x,height:x,stroke:p,strokeWidth:E?Number(A)*24/Number(x):A,className:L0("lucide",O),...!I&&!x1(c)&&{"aria-hidden":"true"},...c},[...z.map(([m,_])=>R.createElement(m,_)),...Array.isArray(I)?I:[I]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=(p,x)=>{const A=R.forwardRef(({className:E,...O},I)=>R.createElement(w1,{ref:I,iconNode:x,className:L0(`lucide-${v1($m(p))}`,`lucide-${p}`,E),...O}));return A.displayName=$m(p),A};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],C1=$e("activity",S1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"m16 3 4 4-4 4",key:"1x1c3m"}],["path",{d:"M20 7H4",key:"zbl0bi"}],["path",{d:"m8 21-4-4 4-4",key:"h9nckh"}],["path",{d:"M4 17h16",key:"g4d7ey"}]],E1=$e("arrow-right-left",k1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],T1=$e("arrow-right",j1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",key:"7n84p3"}]],Im=$e("at-sign",M1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],ed=$e("bot",A1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],tn=$e("check",D1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Wo=$e("chevron-down",R1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Fo=$e("chevron-right",N1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],z1=$e("chevron-up",L1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],z0=$e("copy",O1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],O0=$e("cpu",B1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],qm=$e("download",H1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],B0=$e("eye",U1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=[["path",{d:"M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5",key:"1couwa"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"1y4qbx"}]],I1=$e("file-pen",$1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q1=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M9 15h6",key:"cctwl0"}],["path",{d:"M12 18v-6",key:"17g6i2"}]],F1=$e("file-plus",q1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],sr=$e("file-text",V1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=[["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5",key:"1w6njk"}],["circle",{cx:"13",cy:"12",r:"2",key:"1j92g6"}],["path",{d:"M18 19c-2.8 0-5-2.2-5-5v8",key:"pkpw2h"}],["circle",{cx:"20",cy:"19",r:"2",key:"1obnsp"}]],td=$e("folder-git-2",P1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]],H0=$e("folder-open",W1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],U0=$e("folder-plus",G1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]],id=$e("folder",K1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],X1=$e("git-branch",Y1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Q1=$e("globe",Z1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J1=[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]],sd=$e("hard-drive",J1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],$0=$e("key-round",eb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",key:"1pdavp"}],["path",{d:"M20.054 15.987H3.946",key:"14rxg9"}]],ib=$e("laptop",tb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],ad=$e("lock",sb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],rb=$e("log-out",ab);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M6 19v-3",key:"1nvgqn"}],["path",{d:"M10 19v-3",key:"iu8nkm"}],["path",{d:"M14 19v-3",key:"kcehxu"}],["path",{d:"M18 19v-3",key:"1vh91z"}],["path",{d:"M8 11V9",key:"63erz4"}],["path",{d:"M16 11V9",key:"fru6f3"}],["path",{d:"M12 11V9",key:"ha00sb"}],["path",{d:"M2 15h20",key:"16ne18"}],["path",{d:"M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z",key:"lhddv3"}]],ob=$e("memory-stick",nb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],cb=$e("menu",lb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M5 12h14",key:"1ays0h"}]],db=$e("minus",ub);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],I0=$e("moon",hb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]],q0=$e("panel-left-close",fb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m14 9 3 3-3 3",key:"8010ee"}]],F0=$e("panel-left-open",pb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M13.234 20.252 21 12.3",key:"1cbrk9"}],["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",key:"1pkts6"}]],gb=$e("paperclip",mb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],vb=$e("play",_b);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],fs=$e("plus",bb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Xo=$e("refresh-cw",xb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],V0=$e("rotate-ccw",yb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Sb=$e("save",wb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],nn=$e("search",Cb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],P0=$e("shield-alert",kb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],jb=$e("shield-check",Eb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],W0=$e("shield",Tb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],G0=$e("square",Mb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],K0=$e("sun",Ab);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Y0=$e("terminal",Db);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],X0=$e("trash-2",Rb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],Lb=$e("upload",Nb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",key:"q3hayz"}],["path",{d:"m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06",key:"1go1hn"}],["path",{d:"m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8",key:"qlwsc0"}]],rd=$e("webhook",zb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Go=$e("x",Ob);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],Hb=$e("wrench",Bb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],$b=$e("zap",Ub);class Ib{constructor(x){Vi(this,"ws",null);Vi(this,"seq",1);Vi(this,"pending",new Map);Vi(this,"openQueue",[]);Vi(this,"listeners",new Set);Vi(this,"statusListeners",new Set);Vi(this,"closed",!1);Vi(this,"reconnectTimer",null);Vi(this,"hostId");this.hostId=x,this.connect()}connect(){if(this.closed)return;const x=window.location.protocol==="https:"?"wss:":"ws:",A=localStorage.getItem("reins_token")||"",E=new URLSearchParams({host_id:this.hostId});A&&E.set("token",A);const O=`${x}//${window.location.host}/api/ws/client?${E.toString()}`,I=new WebSocket(O);this.ws=I,I.onopen=()=>{this.statusListeners.forEach(c=>c(!0));const z=this.openQueue.splice(0,this.openQueue.length);for(const c of z)c.send()},I.onmessage=z=>{try{const c=JSON.parse(z.data);if(c.method&&!c.id){this.listeners.forEach(f=>f(c));return}if(c.id!==void 0&&c.id!==null){const f=String(c.id),m=this.pending.get(f);m&&(window.clearTimeout(m.timer),this.pending.delete(f),c.error?m.reject(new Error(c.error.message||`RPC error ${c.error.code}`)):m.resolve(c.result))}}catch{}},I.onclose=()=>{this.ws=null,this.statusListeners.forEach(c=>c(!1));const z=this.openQueue.splice(0,this.openQueue.length);for(const c of z)c.reject(new Error("WebSocket disconnected before opening"));this.pending.forEach(c=>{window.clearTimeout(c.timer),c.reject(new Error("WebSocket disconnected"))}),this.pending.clear(),this.closed||(this.reconnectTimer=window.setTimeout(()=>this.connect(),1800))}}onNotification(x){return this.listeners.add(x),()=>this.listeners.delete(x)}onConnectionChange(x){return this.statusListeners.add(x),()=>this.statusListeners.delete(x)}call(x,A={},E=3e4){return new Promise((O,I)=>{if(this.closed){I(new Error("Relay WebSocket closed"));return}const z=()=>{if(!this.ws||this.ws.readyState!==WebSocket.OPEN){I(new Error("Relay WebSocket not connected"));return}const c=`r_${this.seq++}`,f=window.setTimeout(()=>{this.pending.delete(c),I(new Error(`RPC timeout: ${x}`))},E);this.pending.set(c,{resolve:O,reject:I,timer:f}),this.ws.send(JSON.stringify({jsonrpc:"2.0",id:c,method:x,params:A}))};if(this.ws&&this.ws.readyState===WebSocket.OPEN){z();return}if(!this.ws||this.ws.readyState===WebSocket.CONNECTING){const c=window.setTimeout(()=>{const m=this.openQueue.findIndex(_=>_===f);m>=0&&(this.openQueue.splice(m,1),I(new Error(`RPC timeout waiting for WebSocket: ${x}`)))},E),f={send:()=>{window.clearTimeout(c),z()},reject:m=>{window.clearTimeout(c),I(m)}};this.openQueue.push(f);return}I(new Error("Relay WebSocket not connected"))})}close(){var x;this.closed=!0,this.reconnectTimer!==null&&window.clearTimeout(this.reconnectTimer),(x=this.ws)==null||x.close(),this.ws=null}}async function ii(p,x={}){const A=new Headers(x.headers),E=localStorage.getItem("reins_token");E&&!A.has("Authorization")&&A.set("Authorization",`Bearer ${E}`),x.body&&!A.has("Content-Type")&&A.set("Content-Type","application/json");const O=await fetch(p,{...x,headers:A,credentials:"include"}),I=await O.text();let z={};try{z=I?JSON.parse(I):{}}catch{z={error:I}}if(!O.ok)throw new Error(z.error||`HTTP ${O.status}`);return z}function at({tone:p="neutral",size:x="sm",dot:A,live:E,icon:O,count:I,max:z=99,className:c,children:f,...m}){const _=qb.includes(p)?p:"neutral",u=x==="md"?"md":"sm",g=typeof I=="number"&&Number.isFinite(I),w=g?null:E||A?"dot":O!=null&&O!==!1?"icon":null;return!g&&!w&&(f==null||f===!1||f==="")?null:a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-badge-clean",precedence:"default",children:Gb}),a.jsxs("span",{className:["ui-bdgc",c].filter(Boolean).join(" "),"data-tone":_,"data-size":u,"data-count":g?"":void 0,"data-lead":w??void 0,...m,children:[w==="dot"&&a.jsx("span",{className:"ui-bdgc__dot","data-live":E?"":void 0,"aria-hidden":"true"}),w==="icon"&&a.jsx("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:a.jsx(Pb,{icon:O})}),g?Fb(I,z):a.jsx("span",{className:"ui-bdgc__label",children:f})]})]})}const qb=["neutral","info","success","warning","danger","purple"],Fb=(p,x)=>{const A=Math.max(0,Math.floor(p)),E=Math.max(0,Math.floor(Number.isFinite(x)?x:99)),O=I=>new Intl.NumberFormat().format(I);return A>E?`${O(E)}+`:O(A)},Vb=p=>Array.isArray(p)&&p.length>0&&p.every(x=>Array.isArray(x)&&typeof x[0]=="string");function Pb({icon:p}){return Vb(p)?a.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:p.map(([x,{key:A,...E}],O)=>R.createElement(x,{...E,key:String(A??O),..."strokeWidth"in E?{strokeWidth:Wb}:null}))}):a.jsx(a.Fragment,{children:p})}const Wb=2,Gb=`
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
`;function tt({variant:p="primary",size:x="md",loading:A=!1,icon:E,iconRight:O,children:I,className:z,disabled:c,onClick:f,onPointerEnter:m,type:_="button",ref:u,...g}){const w=typeof I=="string"?I:void 0,M=I!=null&&I!==!1&&I!=="",b=!M&&!!(E||O),d=Kb.includes(p)?p:"primary",l=Yb.includes(x)?x:"md",o=R.useRef(null),h=R.useRef(0),[v,T]=R.useState(!1);R.useEffect(()=>T(!0),[]);const S=w??"label",C=A&&E?"spinner":Vm(E),y=Vm(O),D=`${S}|${C}|${y}`,$=R.useRef(D);return R.useLayoutEffect(()=>{const q=o.current;if(!q)return;const V=q.getBoundingClientRect().width,B=h.current,G=$.current!==D;h.current=V,$.current=D,!(!G||!B||Math.abs(B-V)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||q.animate([{width:`${B}px`},{width:`${V}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-button-clean",precedence:"default",children:Qb}),a.jsxs("button",{type:_,className:["ui-buttonc",z].filter(Boolean).join(" "),"data-variant":d,"data-size":l,"data-loading":A||void 0,"data-icon-only":b||void 0,"data-icon-left":!b&&!!E||void 0,"data-icon-right":!b&&!!O||void 0,"data-ready":v||void 0,ref:q=>{o.current=q,typeof u=="function"?u(q):u&&(u.current=q)},disabled:c,"aria-busy":A||void 0,"aria-disabled":A||void 0,onClick:q=>{if(A){q.preventDefault();return}f==null||f(q)},onPointerEnter:q=>{const V=q.currentTarget.querySelector(".ui-buttonc__label");V&&w&&!g.title&&(V.title=V.scrollWidth>V.clientWidth+1?w:""),m==null||m(q)},...g,children:[E&&a.jsx("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Fm,children:A?a.jsx(Xb,{}):E},`icon-${C}`),M&&a.jsx("span",{className:"ui-buttonc__label","data-text":w,dir:"auto",children:I},`label-${S}`),O&&a.jsx("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Fm,children:O},`icon-right-${y}`)]})]})}const Kb=["primary","secondary","ghost","destructive"],Yb=["sm","md","lg"],Fm=p=>{p.target instanceof HTMLImageElement&&(p.target.style.visibility="hidden")},Xb=()=>a.jsxs("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[a.jsx("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),a.jsx("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),Au=new WeakMap;let Zb=1;function Vm(p){if(!R.isValidElement(p)||typeof p.type=="string")return 0;const x=p.type;return Au.has(x)||Au.set(x,Zb++),Au.get(x)}const Qb=`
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
`,Jb=({oauthProviders:p,onAuthenticated:x})=>{const[A,E]=R.useState(""),[O,I]=R.useState(!1),[z,c]=R.useState(""),f=async m=>{if(m.preventDefault(),!!A.trim()){I(!0),c("");try{const _=await ii("/api/auth/login",{method:"POST",body:JSON.stringify({access_key:A.trim()})});_.token&&localStorage.setItem("reins_token",_.token),x()}catch(_){c(_.message||"Authentication failed")}finally{I(!1)}}};return a.jsx("div",{style:{display:"grid",placeItems:"center",height:"100%",padding:24},children:a.jsxs("div",{className:"card",style:{width:"100%",maxWidth:420,display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[a.jsx("div",{style:{width:38,height:38,borderRadius:10,background:"var(--accent-soft)",color:"var(--accent)",display:"grid",placeItems:"center",flexShrink:0},children:a.jsx(jb,{size:20})}),a.jsxs("div",{children:[a.jsx("div",{style:{fontWeight:650,fontSize:16},children:"OpenReins Control Plane"}),a.jsx("div",{style:{fontSize:12,color:"var(--muted)"},children:"Zero-persistence encrypted relay for AI coding harnesses"})]})]}),a.jsxs("form",{onSubmit:f,style:{display:"flex",flexDirection:"column",gap:10},children:[a.jsx("label",{style:{fontSize:12,color:"var(--text-2)"},htmlFor:"reins-access-key",children:"Access Key"}),a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("input",{id:"reins-access-key",className:"input",type:"password",autoFocus:!0,"aria-label":"Enter REINS_ACCESS_KEY",placeholder:"Enter REINS_ACCESS_KEY",value:A,onChange:m=>E(m.target.value),style:{flex:1}}),a.jsx(tt,{variant:"primary",type:"submit",loading:O,disabled:!A.trim(),icon:a.jsx($0,{size:14}),children:"Sign in"})]}),z&&a.jsx("div",{children:a.jsx(at,{tone:"danger",children:z})})]}),p.length>0&&a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,paddingTop:10,borderTop:"1px solid var(--line)"},children:[a.jsx("div",{style:{fontSize:11.5,color:"var(--muted)"},children:"Or sign in with OAuth"}),a.jsxs("div",{style:{display:"flex",gap:8},children:[p.includes("github")&&a.jsx("a",{className:"btn",href:"/api/auth/oauth/github/start",style:{flex:1,textDecoration:"none"},children:"GitHub"}),p.includes("google")&&a.jsx("a",{className:"btn",href:"/api/auth/oauth/google/start",style:{flex:1,textDecoration:"none"},children:"Google"})]})]})]})})};function nd({code:p,language:x,filename:A,showLineNumbers:E=!1,highlightLines:O,wrap:I=!1,maxHeight:z,copyable:c=!0,onCopy:f,className:m,style:_}){const u=typeof p=="string"?p:p==null?"":String(p),g=u.replace(/\r\n?/g,`
`).replace(/\n$/,""),w=ix(x),M=R.useMemo(()=>ox(nx(g,w)),[g,w]),b=R.useMemo(()=>new Set(Array.isArray(O)?O:[]),[O]),d=A||sx(x),l=R.useRef(null),[o,h]=R.useState(!1),[v,T]=R.useState(!1);R.useLayoutEffect(()=>{const D=l.current;if(!D)return;const $=()=>h(D.scrollWidth>D.clientWidth+1||D.scrollHeight>D.clientHeight+1);$();const q=new ResizeObserver($);return q.observe(D),D.firstElementChild&&q.observe(D.firstElementChild),()=>q.disconnect()},[g,I,z,E]),R.useEffect(()=>{if(!v)return;const D=window.setTimeout(()=>T(!1),1400);return()=>window.clearTimeout(D)},[v]);const S=()=>lx(u).then(D=>{D&&(T(!0),f==null||f(u))}),C=!!d||c,y=String(M.length).length;return a.jsxs("figure",{className:["ui-codec",m].filter(Boolean).join(" "),"data-wrap":I||void 0,"data-numbers":E||void 0,style:{..._,"--ui-codec-digits":y},children:[a.jsx("style",{href:"ui-code-block-clean",precedence:"default",children:cx}),C&&a.jsxs("figcaption",{className:"ui-codec__head",children:[a.jsx("span",{className:"ui-codec__label",dir:"auto",title:d||void 0,children:d}),c&&a.jsxs("button",{type:"button",className:"ui-codec__copy","data-copied":v||void 0,"aria-label":v?"Copied":"Copy code",title:v?"Copied":"Copy code",onClick:S,children:[a.jsxs("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),a.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),a.jsx("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),c&&a.jsx("span",{className:"ui-codec__sr",role:"status",children:v?"Copied":""}),a.jsx("div",{ref:l,className:"ui-codec__scroll",style:z!=null?{maxHeight:z}:void 0,tabIndex:o?0:void 0,role:o?"region":void 0,"aria-label":o?`${d||"Code"}, code`:void 0,children:a.jsx("pre",{className:"ui-codec__pre",dir:"ltr",children:a.jsx("code",{className:"ui-codec__code",children:M.map((D,$)=>a.jsxs("span",{className:"ui-codec__line","data-marked":b.has($+1)||void 0,children:[E&&a.jsx("span",{className:"ui-codec__ln","aria-hidden":"true",children:$+1}),a.jsx("span",{className:"ui-codec__text",children:D.map(([q,V],B)=>q?a.jsx("span",{className:`ui-codec__t-${q}`,children:V},B):V)})]},$))})})})]})}const ex={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},tx={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},ix=p=>p?ex[p.toLowerCase()]??null:null,sx=p=>p?tx[p.toLowerCase()]??p:"",Fu="(?![\\s\\S])",Pm=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Fu})`,ax={js:[["com",`\\/\\/[^\\n]*|${Pm}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Pm}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Fu})|'''[\\s\\S]*?(?:'''|${Fu})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Wm=new Map;function rx(p){let x=Wm.get(p);if(!x){const A=ax[p];x={re:new RegExp(A.map(([,E])=>`(${E})`).join("|"),"gm"),kinds:A.map(([E])=>E)},Wm.set(p,x)}return x}function nx(p,x){if(!x||!p)return[[null,p]];const{re:A,kinds:E}=rx(x);A.lastIndex=0;const O=[];let I=0,z;for(;z=A.exec(p);){if(!z[0]){A.lastIndex++;continue}z.index>I&&O.push([null,p.slice(I,z.index)]);const c=z.findIndex((f,m)=>m>0&&f!==void 0);O.push([E[c-1]??null,z[0]]),I=z.index+z[0].length}return I<p.length&&O.push([null,p.slice(I)]),O}function ox(p){const x=[[]];for(const[A,E]of p)E.split(`
`).forEach((O,I)=>{I&&x.push([]),O&&x[x.length-1].push([A,O])});return x}async function lx(p){try{return await navigator.clipboard.writeText(p),!0}catch{const x=document.createElement("textarea");x.value=p,x.setAttribute("readonly",""),x.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(x),x.select();let A=!1;try{A=document.execCommand("copy")}catch{A=!1}return x.remove(),A}}const cx=`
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
`;function od({open:p,defaultOpen:x,onOpenChange:A,trigger:E,title:O,description:I,size:z="md",width:c,initialFocus:f,contained:m,children:_,footer:u,closeOnBackdrop:g=!0,closeButton:w=!0,closeLabel:M="Close",...b}){const[d,l,o]=dx(p,x,A);return a.jsxs(a.Fragment,{children:[hx(E,d,l,o),a.jsx(ux,{...b,open:d,onDismiss:()=>l(!1),title:O,description:I,size:z,width:c,initialFocus:f,contained:m,closeOnBackdrop:g,opener:o,close:w?{label:M,onClick:()=>l(!1)}:void 0,footer:u,children:_})]})}const Vu=200;function ux({open:p,onDismiss:x,title:A,description:E,size:O="md",width:I,initialFocus:z,contained:c,closeOnBackdrop:f,opener:m,alert:_,busy:u,close:g,footer:w,children:M,className:b,style:d,...l}){const o=R.useId(),h=`${o}-title`,v=`${o}-desc`,T=R.useRef(null),S=R.useRef(null),C=R.useRef(x);C.current=x;const y=R.useRef(u);y.current=u;const D=R.useRef(p),[$,q]=R.useState(p),[V,B]=R.useState(!1),[G,Q]=R.useState(p);p!==G&&(Q(p),p?(q(!0),B(!1)):$&&B(!0)),R.useEffect(()=>{if(!V)return;const k=window.setTimeout(()=>{q(!1),B(!1)},Gm()?0:Vu);return()=>window.clearTimeout(k)},[V]),R.useLayoutEffect(()=>{const k=T.current;if(!$||!k)return;const L=m.current??document.activeElement;m.current=null;const F=!c;if(k.open||(F?k.showModal():k.show()),F&&mx(),F||!D.current){const J=(z==null?void 0:z.current)??k.querySelector("[data-autofocus]")??Du(k.querySelector(".ui-dlgc__body"))??Du(k.querySelector(".ui-dlgc__foot"))??Du(k)??S.current;J==null||J.focus({preventScroll:!0})}D.current=!1;const X=J=>{J.preventDefault(),y.current||C.current()},ie=()=>{if(!k.open){if(!y.current)return C.current();F?k.showModal():k.show()}},H=J=>{J.key==="Escape"&&(J.stopPropagation(),!F&&!J.defaultPrevented&&X(J)),J.key==="Tab"&&!F&&px(J,k)};return k.addEventListener("cancel",X),k.addEventListener("close",ie),k.addEventListener("keydown",H),()=>{k.removeEventListener("cancel",X),k.removeEventListener("close",ie),k.removeEventListener("keydown",H);const J=k.contains(document.activeElement);k.open&&k.close(),F&&gx();const Y=document.activeElement;L!=null&&L.isConnected&&(J||!Y||Y===document.body)&&L.focus({preventScroll:!0})}},[$]);const te=R.useRef(!1),le=k=>{var F;const L=te.current&&k.target===k.currentTarget;if(te.current=!1,!(!L||V)){if(f&&!u)return C.current();Gm()||(F=S.current)==null||F.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!$)return null;const K=I!=null?{"--ui-dlgc-w":typeof I=="number"?`${I}px`:I}:void 0;return a.jsxs("dialog",{...l,ref:T,className:["ui-dlgc",b].filter(Boolean).join(" "),style:d,role:_?"alertdialog":l.role,"aria-modal":c?!0:void 0,"aria-labelledby":h,"aria-describedby":Oo(E)?v:l["aria-describedby"],"aria-busy":u||void 0,"data-contained":c||void 0,"data-leaving":V||void 0,onPointerDown:k=>te.current=k.target===k.currentTarget,onClick:le,children:[a.jsx("style",{href:"ui-dialog-clean",precedence:"default",children:_x}),a.jsxs("div",{ref:S,className:"ui-dlgc__panel","data-size":O,"data-alert":_||void 0,tabIndex:-1,style:K,children:[a.jsxs("div",{className:"ui-dlgc__head",children:[a.jsxs("div",{className:"ui-dlgc__heading",children:[a.jsx("h2",{className:"ui-dlgc__title",id:h,children:A}),Oo(E)&&a.jsx("p",{className:"ui-dlgc__desc",id:v,children:E})]}),g&&a.jsx("button",{type:"button",className:"ui-dlgc__close","aria-label":g.label,title:g.label,onClick:g.onClick,children:a.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:a.jsx("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),Oo(M)&&a.jsx("div",{className:"ui-dlgc__body",children:M}),Oo(w)&&a.jsx("div",{className:"ui-dlgc__foot",children:w})]})]})}function dx(p,x,A){const[E,O]=R.useState(x??!1),I=R.useRef(null),z=p!==void 0,c=z?p:E;return[c,m=>{m!==c&&(z||O(m),A==null||A(m))},I]}function hx(p,x,A,E){return R.isValidElement(p)?R.cloneElement(p,{"aria-haspopup":"dialog","aria-expanded":x,onClick:O=>{var I,z;(z=(I=p.props).onClick)==null||z.call(I,O),!O.defaultPrevented&&(E.current=O.currentTarget,A(!0))}}):null}const Oo=p=>p!=null&&typeof p!="boolean"&&p!=="",Gm=()=>{var p;return typeof window<"u"&&((p=window.matchMedia)==null?void 0:p.call(window,"(prefers-reduced-motion: reduce)").matches)},fx="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",Z0=p=>p?[...p.querySelectorAll(fx)].filter(x=>x.tabIndex>=0&&!x.disabled&&x.getClientRects().length>0):[],Du=p=>Z0(p)[0]??null;function px(p,x){const A=Z0(x);if(!A.length)return p.preventDefault();const E=A[0],O=A[A.length-1],I=document.activeElement,z=!I||!A.includes(I);p.shiftKey&&(I===E||z)?(p.preventDefault(),O.focus()):!p.shiftKey&&(I===O||z)&&(p.preventDefault(),E.focus())}let Pu=0,sn=null;function mx(){if(Pu++>0)return;const p=document.documentElement,x=window.innerWidth-p.clientWidth;sn={overflow:p.style.overflow,gutter:p.style.scrollbarGutter},p.style.overflow="hidden",x>0&&(p.style.scrollbarGutter="stable")}function gx(){if(--Pu>0||!sn)return;Pu=0;const p=document.documentElement;p.style.overflow=sn.overflow,p.style.scrollbarGutter=sn.gutter,sn=null}const _x=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${Vu}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${Vu}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`,vx=({open:p,onClose:x,onPaired:A})=>{const[E,O]=R.useState(""),[I,z]=R.useState(""),[c,f]=R.useState(!1),[m,_]=R.useState(""),u=async g=>{g==null||g.preventDefault();const w=E.replace(/\s+/g,"");if(!/^\d{6}$/.test(w)){_("Enter the 6-digit numeric pairing code shown by `reins up`.");return}f(!0),_("");try{const M=await ii("/api/pair/claim",{method:"POST",body:JSON.stringify({code:w,name:I.trim()||void 0})});O(""),z(""),A(M.host.id),x()}catch(M){_(M.message||"Pairing failed")}finally{f(!1)}};return a.jsx(od,{open:p,onOpenChange:g=>{g||x()},title:"Pair Workstation",description:"Run the OpenReins bridge daemon on your workstation to receive a 6-digit one-time pairing code.",footer:a.jsxs(a.Fragment,{children:[a.jsx(tt,{type:"button",variant:"ghost",onClick:x,children:"Cancel"}),a.jsx(tt,{type:"submit",form:"pair-host-form",variant:"primary",loading:c,children:"Bind Device"})]}),children:a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsx(nd,{language:"bash",filename:"Terminal",code:`reins up --hub ${window.location.origin}`}),a.jsxs("form",{id:"pair-host-form",onSubmit:u,style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{children:[a.jsx("label",{htmlFor:"pair-code-input",style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:5},children:"6-Digit Pairing Code"}),a.jsx("input",{id:"pair-code-input",className:"input mono tabular",autoFocus:!0,maxLength:6,placeholder:"123456",value:E,onChange:g=>O(g.target.value),style:{width:"100%",letterSpacing:"0.22em",fontSize:16,height:38}})]}),a.jsxs("div",{children:[a.jsxs("label",{htmlFor:"pair-name-input",style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:5},children:["Device Label ",a.jsx("span",{style:{color:"var(--muted)"},children:"(optional)"})]}),a.jsx("input",{id:"pair-name-input",className:"input",placeholder:"e.g. Lab-RTX4080-WSL",value:I,onChange:g=>z(g.target.value),style:{width:"100%"}})]}),m&&a.jsx("div",{children:a.jsx(at,{tone:"danger",children:m})})]})]})})},ls=({d:p})=>a.jsx("svg",{viewBox:"0 0 24 24",className:"ui-cmc__glyph","aria-hidden":"true",children:a.jsx("path",{d:p})}),cs={doc:"M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4",person:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0M19 8v4M17 10h4",inbox:"M4 13l2.5-8h11L20 13v6H4zM4 13h4.5a3.5 3.5 0 0 0 7 0H20",home:"M4 11l8-7 8 7v9h-5v-6H9v6H4z",gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 13.5l1.6 1.2-2 3.4-1.9-.7a7 7 0 0 1-1.7 1L15 20.5h-4l-.4-2.1a7 7 0 0 1-1.7-1l-1.9.7-2-3.4 1.6-1.2a7 7 0 0 1 0-3l-1.6-1.2 2-3.4 1.9.7a7 7 0 0 1 1.7-1L11 3.5h4l.4 2.1a7 7 0 0 1 1.7 1l1.9-.7 2 3.4-1.6 1.2a7 7 0 0 1 0 3z",moon:"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01",upload:"M12 16V4M7 9l5-5 5 5M5 20h14",chart:"M5 20V10M12 20V4M19 20v-7"},Q0=()=>a.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[a.jsx("defs",{children:a.jsxs("linearGradient",{id:"ui-cmc-spark",x1:"0",y1:"0",x2:"1",y2:"1",children:[a.jsx("stop",{stopColor:"#7C5CFF"}),a.jsx("stop",{offset:"1",stopColor:"#2F9BFF"})]})}),a.jsx("path",{fill:"url(#ui-cmc-spark)",d:"M12 2.5c.6 3.9 2.1 6.4 4.4 7.6 1.1.6 2.4.9 4.1 1.1v1.6c-4.6.6-7.3 3-8.5 8.7h-1.6c-.6-3.9-2.1-6.4-4.4-7.6-1.1-.6-2.4-.9-4.1-1.1v-1.6c4.6-.6 7.3-3 8.5-8.7z"})]}),J0=()=>"lg"+R.useId().replace(/[^a-zA-Z0-9_-]/g,""),bx=()=>{const p=J0();return a.jsxs("svg",{viewBox:"0 0 56.4108 44.8722",fill:"none","aria-hidden":"true",children:[a.jsx("path",{d:"M44.2255 5.76727H56.4051V41.0239C56.4051 43.148 54.683 44.8701 52.5589 44.8701H46.1486C45.8961 44.8701 45.646 44.8204 45.4127 44.7237C45.1794 44.6271 44.9674 44.4854 44.7888 44.3069C44.6102 44.1283 44.4686 43.9163 44.3719 43.683C44.2753 43.4497 44.2255 43.1996 44.2255 42.947V5.76727Z",fill:`url(#${p}-0)`}),a.jsx("path",{d:"M12.1796 5.76727H0V41.0239C0 43.148 1.72213 44.8701 3.84618 44.8701H10.2565C10.509 44.8701 10.7591 44.8204 10.9924 44.7237C11.2257 44.6271 11.4377 44.4854 11.6163 44.3069C11.7949 44.1283 11.9365 43.9163 12.0332 43.683C12.1298 43.4497 12.1796 43.1996 12.1796 42.947V5.76727Z",fill:"#FC413D"}),a.jsx("path",{d:"M10.0085 1.42778C7.43377 -0.736342 3.5924 -0.403647 1.42828 2.17105C-0.735843 4.74543 -0.403148 8.58681 2.17155 10.7512L26.5557 31.2479C27.0178 31.6362 27.602 31.8492 28.2056 31.8492C28.8091 31.8492 29.3934 31.6362 29.8554 31.2479L54.2396 10.7509C56.814 8.58681 57.1467 4.74543 54.9825 2.17073C52.8184 -0.403648 48.977 -0.736342 46.4027 1.42778L28.2054 16.724L10.0085 1.42778Z",fill:`url(#${p}-1)`}),a.jsxs("defs",{children:[a.jsxs("linearGradient",{id:`${p}-0`,x1:"50.3153",y1:"5.76727",x2:"50.3153",y2:"44.8701",gradientUnits:"userSpaceOnUse",children:[a.jsx("stop",{stopColor:"#60D673"}),a.jsx("stop",{offset:"0.17",stopColor:"#42C868"}),a.jsx("stop",{offset:"0.39",stopColor:"#0EBC5F"}),a.jsx("stop",{offset:"0.62",stopColor:"#00A9BB"}),a.jsx("stop",{offset:"0.86",stopColor:"#3C90FF"}),a.jsx("stop",{offset:"1",stopColor:"#3186FF"})]}),a.jsxs("linearGradient",{id:`${p}-1`,x1:"6.04194e-05",y1:"6.45153",x2:"56.4107",y2:"6.45153",gradientUnits:"userSpaceOnUse",children:[a.jsx("stop",{offset:"0.08",stopColor:"#FF63A0"}),a.jsx("stop",{offset:"0.3",stopColor:"#FC413D"}),a.jsx("stop",{offset:"0.5",stopColor:"#FC413D"}),a.jsx("stop",{offset:"0.65",stopColor:"#FC413D"}),a.jsx("stop",{offset:"0.72",stopColor:"#FC5C30"}),a.jsx("stop",{offset:"0.86",stopColor:"#FEB10C"}),a.jsx("stop",{offset:"0.91",stopColor:"#FEC700"}),a.jsx("stop",{offset:"0.96",stopColor:"#FFDB0F"})]})]})]})},xx=()=>a.jsxs("svg",{viewBox:"0 0 49.883 49.877",fill:"none","aria-hidden":"true",children:[a.jsxs("g",{transform:"translate(0 0)",children:[a.jsx("path",{d:"M18.3549 10.4784C15.4713 10.4784 13.1157 8.12279 13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V10.4784H18.3549Z",fill:"#36C5F0"}),a.jsx("path",{d:"M18.3575 13.12C21.2411 13.12 23.5967 15.4756 23.5967 18.3592C23.5967 21.2428 21.2411 23.5984 18.3575 23.5984H5.2392C2.35561 23.5984 0 21.2428 0 18.3592C0 15.4756 2.35561 13.12 5.2392 13.12H18.3575Z",fill:"#36C5F0"})]}),a.jsxs("g",{transform:"translate(26.28 0)",children:[a.jsx("path",{d:"M13.1244 18.3592C13.1244 15.4756 15.48 13.12 18.3636 13.12C21.2472 13.12 23.6028 15.4756 23.6028 18.3592C23.6028 21.2428 21.2472 23.5984 18.3636 23.5984H13.1244V18.3592Z",fill:"#2EB67D"}),a.jsx("path",{d:"M10.4785 18.3575C10.4785 21.2411 8.12286 23.5967 5.23927 23.5967C2.35568 23.5967 7.4362e-05 21.2411 7.4362e-05 18.3575V5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0C8.12286 0 10.4785 2.35561 10.4785 5.2392V18.3575Z",fill:"#2EB67D"})]}),a.jsxs("g",{transform:"translate(0 26.28)",children:[a.jsx("path",{d:"M10.4784 5.2392C10.4784 8.12279 8.12279 10.4784 5.2392 10.4784C2.35561 10.4784 0 8.12279 0 5.2392C0 2.35561 2.35561 0 5.2392 0H10.4784V5.2392Z",fill:"#E01E5A"}),a.jsx("path",{d:"M13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V18.3575C23.5941 21.2411 21.2385 23.5967 18.3549 23.5967C15.4713 23.5967 13.1157 21.2411 13.1157 18.3575V5.2392Z",fill:"#E01E5A"})]}),a.jsxs("g",{transform:"translate(26.28 26.28)",children:[a.jsx("path",{d:"M5.23927 13.1157C8.12286 13.1157 10.4785 15.4713 10.4785 18.3549C10.4785 21.2385 8.12286 23.5941 5.23927 23.5941C2.35568 23.5941 7.4362e-05 21.2385 7.4362e-05 18.3549V13.1157H5.23927Z",fill:"#ECB22E"}),a.jsx("path",{d:"M5.23927 10.4784C2.35568 10.4784 7.4362e-05 8.12279 7.4362e-05 5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0H18.3576C21.2412 0 23.5968 2.35561 23.5968 5.2392C23.5968 8.12279 21.2412 10.4784 18.3576 10.4784H5.23927Z",fill:"#ECB22E"})]})]}),yx=()=>{const p=J0();return a.jsxs("svg",{viewBox:"0 0 49.7096 59.6884",fill:"none","aria-hidden":"true",children:[a.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M0 45.9002L9.1618 38.8247C14.0602 45.1745 19.2307 48.1679 24.9455 48.1679C30.6603 48.1679 35.7401 45.2652 40.3663 38.9154L49.7096 45.8094C42.997 54.8805 34.6516 59.6882 24.9455 59.6882C15.3301 59.6882 6.89403 54.8805 0 45.9002Z",fill:`url(#${p}-0)`}),a.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M24.9535 15.3301L8.62558 29.3903L1.09657 20.5914L25.0442 0L48.8105 20.5914L41.1908 29.2996L24.9535 15.3301Z",fill:`url(#${p}-1)`}),a.jsxs("defs",{children:[a.jsxs("linearGradient",{id:`${p}-0`,x1:"0",y1:"49.2666",x2:"49.75",y2:"49.2666",gradientUnits:"userSpaceOnUse",children:[a.jsx("stop",{stopColor:"#8930FD"}),a.jsx("stop",{offset:"1",stopColor:"#49CCF9"})]}),a.jsxs("linearGradient",{id:`${p}-1`,x1:"1.09231",y1:"14.6901",x2:"48.7603",y2:"14.6901",gradientUnits:"userSpaceOnUse",children:[a.jsx("stop",{stopColor:"#FF02F0"}),a.jsx("stop",{offset:"1",stopColor:"#FFC800"})]})]})]})},wx=()=>a.jsx("svg",{viewBox:"0 0 24 24",fill:"#FF7A59","aria-hidden":"true",children:a.jsx("path",{d:"M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"})}),Sx=()=>a.jsx("svg",{viewBox:"0 0 24 24",fill:"#4285F4","aria-hidden":"true",children:a.jsx("path",{d:"M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z"})}),Cx=()=>a.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:a.jsx("path",{d:"M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"})}),kx=[{id:"suggestions",label:"Suggestions",commands:[{id:"email",label:"Write an email",hint:"Gmail",logo:a.jsx(bx,{}),keywords:"mail send compose"},{id:"ask",label:"Ask assistant",hint:"Summaries, drafts, answers",logo:a.jsx(Q0,{}),keywords:"ai chat question"},{id:"task",label:"Create a task",hint:"ClickUp",logo:a.jsx(yx,{}),keywords:"todo issue"},{id:"crm",label:"Add contact to CRM",hint:"HubSpot",logo:a.jsx(wx,{}),keywords:"lead deal company"},{id:"meet",label:"Schedule a meeting",hint:"Google Calendar",logo:a.jsx(Sx,{}),keywords:"call invite event"}]},{id:"share",label:"Share",commands:[{id:"slack",label:"Post an update",hint:"#team-updates",logo:a.jsx(xx,{}),keywords:"message channel"},{id:"notion",label:"Save as page",hint:"Notion · Meeting notes",logo:a.jsx(Cx,{}),keywords:"doc wiki"}]},{id:"general",label:"General",commands:[{id:"new-doc",label:"New document",icon:a.jsx(ls,{d:cs.doc}),keys:["N"]},{id:"invite",label:"Invite teammates",icon:a.jsx(ls,{d:cs.person}),keys:["I"]},{id:"upload",label:"Upload files",icon:a.jsx(ls,{d:cs.upload}),keys:["U"]},{id:"theme",label:"Switch to dark mode",icon:a.jsx(ls,{d:cs.moon}),keywords:"theme appearance light",keys:["⇧","D"]}]},{id:"go",label:"Go to",commands:[{id:"home",label:"Home",icon:a.jsx(ls,{d:cs.home}),keys:["G","H"]},{id:"inbox",label:"Inbox",icon:a.jsx(ls,{d:cs.inbox}),keys:["G","I"]},{id:"reports",label:"Reports",icon:a.jsx(ls,{d:cs.chart}),keys:["G","R"]},{id:"settings",label:"Settings",icon:a.jsx(ls,{d:cs.gear}),keys:["G","S"]},{id:"help",label:"Help & feedback",icon:a.jsx(ls,{d:cs.help}),keys:["?"]}]}],Ko=p=>p.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase(),Km=p=>{var x;return(((x=p.match(/[\p{L}\p{N}]/u))==null?void 0:x[0])??"").toUpperCase()};function Ym({text:p,query:x}){const A=Ko(p),E=Ko(x),O=E&&A.length===p.length?A.indexOf(E):-1;return O<0?a.jsx(a.Fragment,{children:p}):a.jsxs(a.Fragment,{children:[p.slice(0,O),a.jsx("mark",{children:p.slice(O,O+E.length)}),p.slice(O+E.length)]})}const Xm=p=>{p.currentTarget.dataset.broken=""},Ex=R.memo(function({cmd:x,domId:A,selected:E,ran:O,mod:I,q:z,on:c}){const f=x.n?[I,String(x.n)]:x.keys;return a.jsxs("button",{id:A,"data-key":x.key,type:"button",role:"option","aria-selected":E,"data-ran":O||void 0,className:"ui-cmc__item",tabIndex:-1,onMouseMove:()=>c.current.move(x),onClick:()=>c.current.run(x),children:[x.logo?a.jsx("span",{className:"ui-cmc__logo","data-letter":Km(x.label),onErrorCapture:Xm,children:x.logo}):a.jsx("span",{className:"ui-cmc__icon","data-letter":Km(x.label),onErrorCapture:Xm,children:x.icon}),a.jsxs("span",{className:"ui-cmc__text",children:[a.jsx("span",{className:"ui-cmc__name",dir:"auto",title:x.label,children:a.jsx(Ym,{text:x.label,query:z})}),x.hint&&a.jsx("span",{className:"ui-cmc__hint",dir:"auto",title:x.hint,children:a.jsx(Ym,{text:x.hint,query:z})})]}),f&&a.jsx("span",{className:"ui-cmc__keys","aria-hidden":"true",children:f.map((m,_)=>a.jsx("kbd",{children:m},_))})]})}),jx=()=>typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform);function Tx({groups:p=kx,placeholder:x="Type a command or search…",onRun:A,onClose:E,autoFocus:O,className:I}){const z="ui-cmc"+R.useId().replace(/[^a-zA-Z0-9_-]/g,""),c=R.useRef(null),f=R.useRef(null),m=R.useRef(null),[_,u]=R.useState(0),[g,w]=R.useState(""),[M,b]=R.useState(null),[d,l]=R.useState(null),[o,h]=R.useState(null),[v,T]=R.useState(!0),S=jx()?"⌘":"Ctrl",C=R.useMemo(()=>(p??[]).filter(Boolean).map((K,k)=>({key:`g${k}`,id:K.id,label:String(K.label??""),commands:(Array.isArray(K.commands)?K.commands:[]).filter(Boolean).map((L,F)=>{const X=String(L.label??""),ie=L.hint==null||L.hint===""?void 0:String(L.hint);return{row:{...L,label:X,hint:ie,key:`${k}-${F}`,n:0},text:Ko(`${X} ${ie??""} ${L.keywords??""}`)}})})),[p]),y=g.trim(),D=R.useMemo(()=>{const K=Ko(y),k=C.map(L=>({...L,commands:L.commands.filter(F=>!K||F.text.includes(K)).map((F,X)=>L.id==="suggestions"&&X<5?{...F.row,n:X+1}:F.row)})).filter(L=>L.commands.length);return K&&k.unshift({key:"ask",id:"ask-about",label:"Assistant",commands:[{key:"ask",n:0,id:"ask-about",label:`Ask assistant about “${y}”`,logo:a.jsx(Q0,{})}]}),k},[C,y]),$=R.useMemo(()=>D.flatMap(K=>K.commands),[D]),q=$.filter(K=>K.n),V=$.find(K=>K.key===M)??$[0],B=R.useRef(!1);R.useLayoutEffect(()=>{var H;const K=f.current,k=K==null?void 0:K.querySelector(`[data-key="${V==null?void 0:V.key}"]`);if(!K||!k)return h(null);if(h({y:k.offsetTop,h:k.offsetHeight}),!B.current)return;B.current=!1;const L=8,F=(H=k.previousElementSibling)!=null&&H.classList.contains("ui-cmc__label")?k.previousElementSibling.offsetHeight:0,X=k.offsetTop-L-F,ie=k.offsetTop+k.offsetHeight+L;X<K.scrollTop?K.scrollTop=X:ie>K.scrollTop+K.clientHeight&&(K.scrollTop=ie-K.clientHeight)},[V==null?void 0:V.key,$.length]),R.useLayoutEffect(()=>{const K=f.current,k=m.current;if(!K||!k)return;const L=()=>{const X=getComputedStyle(K),ie=parseFloat(X.paddingTop)+parseFloat(X.paddingBottom),H=parseFloat(X.maxHeight)||1/0;u(Math.min(k.offsetHeight+ie,H))};L();const F=new ResizeObserver(L);return F.observe(k),()=>F.disconnect()},[]),R.useEffect(()=>{const K=k=>{var L,F;(k.metaKey||k.ctrlKey)&&k.key.toLowerCase()==="k"&&(k.preventDefault(),(L=c.current)==null||L.focus(),(F=c.current)==null||F.select())};return window.addEventListener("keydown",K),()=>window.removeEventListener("keydown",K)},[]),R.useEffect(()=>{var K;O&&((K=c.current)==null||K.focus())},[O]),R.useEffect(()=>{if(!d)return;const K=window.setTimeout(()=>l(null),1800);return()=>window.clearTimeout(K)},[d]);const G=K=>{b(K.key),l({id:K.key,label:K.key==="ask"?`Asked the assistant about “${y}”`:K.label}),K.key==="ask"?A==null||A("ask",y):A==null||A(K.id)},Q=R.useRef({move:K=>{},run:K=>{}});Q.current={move:K=>{T(!0),K.key!==(V==null?void 0:V.key)&&b(K.key)},run:K=>{var k;G(K),(k=c.current)==null||k.focus({preventScroll:!0})}};const te=K=>{if(!$.length||!V)return;B.current=!0,T(!0);const k=$.findIndex(L=>L.key===V.key);b($[(k+K+$.length)%$.length].key)},le=K=>{if(K.key==="ArrowDown"||K.key==="ArrowUp")K.preventDefault(),te(K.key==="ArrowDown"?1:-1);else if(K.key==="Enter"&&V)K.preventDefault(),G(V);else if(K.key==="Tab"&&D.length>1){K.preventDefault();const k=D.findIndex(F=>F.commands.some(X=>X.key===(V==null?void 0:V.key))),L=K.shiftKey?k<=0?D.length-1:k-1:(k+1)%D.length;B.current=!0,T(!0),b(D[L].commands[0].key)}else if(K.key==="Escape")g?w(""):E==null||E();else if((K.metaKey||K.ctrlKey)&&/^[1-5]$/.test(K.key)){const k=q[Number(K.key)-1];k&&(K.preventDefault(),G(k))}};return a.jsxs("div",{className:["ui-cmc",I].filter(Boolean).join(" "),children:[a.jsx("style",{href:"ui-command-menu-clean",precedence:"default",children:Mx}),a.jsxs("div",{className:"ui-cmc__card",children:[a.jsxs("label",{className:"ui-cmc__search",children:[a.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"7.25",cy:"7.25",r:"4.75"}),a.jsx("path",{d:"m13.5 13.5-2.9-2.9"})]}),a.jsx("input",{ref:c,value:g,dir:"auto",placeholder:x,"aria-label":"Command",role:"combobox","aria-expanded":"true","aria-controls":`${z}-list`,"aria-activedescendant":V?`${z}-${V.key}`:void 0,onChange:K=>{w(K.target.value),b(null)},onKeyDown:le}),a.jsx("kbd",{className:"ui-cmc__enter","aria-hidden":"true",children:a.jsx("svg",{viewBox:"0 0 16 16",children:a.jsx("path",{d:"M12.5 4v3a2 2 0 0 1-2 2h-7M6 6.5 3.5 9 6 11.5"})})})]}),a.jsxs("div",{ref:f,id:`${z}-list`,className:"ui-cmc__list",role:"listbox","aria-label":"Commands",style:_?{height:_}:void 0,onMouseLeave:()=>T(!1),children:[o&&a.jsx("span",{className:"ui-cmc__pill","data-lit":v||void 0,style:{transform:`translateY(${o.y}px)`,height:o.h},"aria-hidden":"true"}),a.jsx("div",{ref:m,className:"ui-cmc__inner",children:D.map(K=>a.jsxs("div",{role:"group","aria-label":K.label,className:"ui-cmc__group",children:[K.key!=="ask"&&K.label&&a.jsx("span",{className:"ui-cmc__label",dir:"auto",children:K.label}),K.commands.map(k=>a.jsx(Ex,{cmd:k,domId:`${z}-${k.key}`,selected:k.key===(V==null?void 0:V.key),ran:(d==null?void 0:d.id)===k.key,mod:S,q:y,on:Q},k.key))]},K.key))})]}),a.jsxs("footer",{className:"ui-cmc__foot","aria-live":"polite",children:[d?a.jsxs("span",{className:"ui-cmc__done",children:[a.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsx("path",{d:"m3.5 8.5 3 3 6-7"})}),a.jsx("span",{className:"ui-cmc__done-text",children:d.label})]},d.label):a.jsxs("span",{className:"ui-cmc__tip",children:[a.jsx("kbd",{children:"Tab"})," to jump between sections"]}),a.jsxs("span",{className:"ui-cmc__foot-right",children:[a.jsxs("span",{className:"ui-cmc__keys",children:[a.jsx("kbd",{children:S}),a.jsx("kbd",{children:"K"})]}),"to open"]})]})]})]})}const Mx=`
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
`,Ax=({open:p,onClose:x,rpc:A,rootId:E,theme:O,onSelectPath:I,onNavigateTab:z,onOpenPair:c,onToggleTheme:f,onAskAssistant:m})=>{const[_,u]=R.useState([]);R.useEffect(()=>{if(!p||!A||!E)return;let w=!1;return A.call("fs.search",{root_id:E,query:"",limit:80}).then(M=>{w||u(M.hits||[])}).catch(()=>{w||u([])}),()=>{w=!0}},[p,A,E]);const g=R.useMemo(()=>{const w=[{id:"suggestions",label:"Quick Switch",commands:[{id:"nav:harnesses",label:"AI Harnesses & Sessions",hint:"View",icon:a.jsx(ed,{size:15}),keywords:"agent chat antigravity claude codex"},{id:"nav:workbench",label:"Files & Git Workbench",hint:"View",icon:a.jsx(td,{size:15}),keywords:"code editor diff explorer"},{id:"nav:entries",label:"Entry Points & Feishu Bot",hint:"View",icon:a.jsx(rd,{size:15}),keywords:"feishu webhook bot"},{id:"nav:roots",label:"Host Telemetry & Roots",hint:"View",icon:a.jsx(sd,{size:15}),keywords:"gpu vram cpu ram roots"},{id:"act:pair",label:"Pair New Workstation",hint:"Device",icon:a.jsx(ib,{size:15}),keywords:"device add host code"}]},{id:"general",label:"Workspace",commands:[{id:"act:theme",label:O==="dark"?"Switch to Light Mode":"Switch to Dark Mode",hint:"Appearance",icon:O==="dark"?a.jsx(K0,{size:15}):a.jsx(I0,{size:15}),keywords:"dark light theme appearance"}]}];return _.length>0&&w.push({id:"files",label:"Workspace Files",commands:_.map(M=>({id:`file:${M.is_dir?"d":"f"}:${M.path}`,label:M.name||M.path,hint:M.is_dir?"Folder":`${M.path} · ${Wu(M.size)}`,icon:M.is_dir?a.jsx(id,{size:15}):a.jsx(sr,{size:15}),keywords:M.path}))}),w},[_,O]);return p?a.jsx("div",{className:"modal-backdrop",onClick:x,role:"presentation",children:a.jsx("div",{style:{width:"100%",maxWidth:600},onClick:w=>w.stopPropagation(),children:a.jsx(Tx,{autoFocus:!0,groups:g,placeholder:"Search files, switch views, or ask an agent…",onClose:x,onRun:(w,M)=>{if(w==="ask-about"&&M){m==null||m(M),x();return}if(w==="nav:workbench")z("workbench");else if(w==="nav:harnesses")z("harnesses");else if(w==="nav:entries")z("entries");else if(w==="nav:roots")z("roots");else if(w==="act:pair")c();else if(w==="act:theme")f();else if(w.startsWith("file:")){const b=w.slice(5,6),d=w.slice(7);I(d,b==="d")}x()}})})}):null};function Wu(p){return p<1024?`${p} B`:p<1024*1024?`${(p/1024).toFixed(1)} KiB`:`${(p/(1024*1024)).toFixed(2)} MiB`}const eg=({content:p,className:x})=>{const A=Gu(p||"");return a.jsx("div",{className:x?`md-prose ${x}`:"md-prose",children:A})},Zm={NOTE:{cls:"note",title:"Note"},TIP:{cls:"tip",title:"Tip"},IMPORTANT:{cls:"important",title:"Important"},WARNING:{cls:"warning",title:"Warning"},CAUTION:{cls:"caution",title:"Caution"}},Dx=({lang:p,code:x})=>{const[A,E]=R.useState(!1),O=()=>{var c;(c=navigator.clipboard)==null||c.writeText(x).catch(()=>{}),E(!0),window.setTimeout(()=>E(!1),1400)},I=p.toLowerCase()==="diff"||p.toLowerCase()==="patch",z=x.split(`
`);return a.jsxs("div",{className:"md-codeblock",children:[a.jsxs("div",{className:"md-codeblock-head",children:[a.jsx("span",{className:"mono",children:p||"code"}),a.jsxs("button",{type:"button",className:"btn ghost",style:{height:22,padding:"0 7px",fontSize:11},onClick:O,children:[A?a.jsx(tn,{size:11}):a.jsx(z0,{size:11}),A?"Copied":"Copy"]})]}),a.jsx("pre",{className:"md-codeblock-pre",children:a.jsx("code",{children:I?z.map((c,f)=>c.startsWith("+")&&!c.startsWith("+++")?a.jsx("span",{className:"md-code-diff-add",children:c},f):c.startsWith("-")&&!c.startsWith("---")?a.jsx("span",{className:"md-code-diff-del",children:c},f):a.jsx(R.Fragment,{children:c+(f<z.length-1?`
`:"")},f)):x})})]})};function Gu(p){var O;const x=p.replace(/\r\n/g,`
`).split(`
`),A=[];let E=0;for(;E<x.length;){const I=x[E],z=I.trim();if(z===""){E++;continue}const c=I.match(/^\s*(`{3,})\s*([A-Za-z0-9_+.-]*)\s*$/);if(c){const _=c[1],u=c[2]||"";E++;const g=[];for(;E<x.length&&!x[E].trim().startsWith(_);)g.push(x[E]),E++;E<x.length&&E++,A.push(a.jsx(Dx,{lang:u,code:g.join(`
`)},`cb_${E}_${A.length}`));continue}const f=I.match(/^(#{1,4})\s+(.+)$/);if(f){const _=f[1].length,u=hs(f[2].trim(),`h_${E}`);_===1?A.push(a.jsx("h1",{children:u},`h_${E}`)):_===2?A.push(a.jsx("h2",{children:u},`h_${E}`)):_===3?A.push(a.jsx("h3",{children:u},`h_${E}`)):A.push(a.jsx("h4",{children:u},`h_${E}`)),E++;continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(z)){A.push(a.jsx("hr",{},`hr_${E}`)),E++;continue}if(I.includes("|")&&E+1<x.length&&Qm(x[E+1])){const _=Yo(I),u=Rx(x[E+1],_.length);E+=2;const g=[];for(;E<x.length&&x[E].includes("|")&&x[E].trim()!=="";)g.push(Yo(x[E])),E++;A.push(a.jsx("div",{className:"md-table-wrap",children:a.jsxs("table",{className:"md-table",children:[a.jsx("thead",{children:a.jsx("tr",{children:_.map((w,M)=>a.jsx("th",{style:{textAlign:u[M]||"left"},children:hs(w,`th_${E}_${M}`)},M))})}),a.jsx("tbody",{children:g.map((w,M)=>a.jsx("tr",{children:_.map((b,d)=>a.jsx("td",{style:{textAlign:u[d]||"left"},children:hs(w[d]??"",`td_${E}_${M}_${d}`)},d))},M))})]})},`tbl_${E}`));continue}if(z.startsWith(">")){const _=[];for(;E<x.length&&x[E].trim().startsWith(">");)_.push(x[E].replace(/^\s*>\s?/,"")),E++;const u=(O=_[0])==null?void 0:O.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(u){const g=Zm[u[1].toUpperCase()]||Zm.NOTE,w=[u[2],..._.slice(1)].filter((M,b)=>b>0||M!=="");A.push(a.jsxs("div",{className:`md-alert ${g.cls}`,children:[a.jsx("div",{className:"md-alert-title",children:g.title}),a.jsx("div",{children:Gu(w.join(`
`))})]},`al_${E}`))}else A.push(a.jsx("blockquote",{children:Gu(_.join(`
`))},`bq_${E}`));continue}if(Ku(I)){const{node:_,nextIdx:u}=tg(x,E,`lst_${E}`);A.push(_),E=u;continue}const m=[];for(;E<x.length;){const _=x[E],u=_.trim();if(u===""||/^\s*(`{3,})/.test(_)||/^#{1,4}\s+/.test(_)||/^(-{3,}|\*{3,}|_{3,})$/.test(u)||u.startsWith(">")||Ku(_)||_.includes("|")&&E+1<x.length&&Qm(x[E+1]))break;m.push(_),E++}A.push(a.jsx("p",{children:m.map((_,u)=>a.jsxs(R.Fragment,{children:[u>0&&a.jsx("br",{}),hs(_,`p_${E}_${u}`)]},u))},`p_${E}`))}return A}function Ku(p){return/^\s*(?:[-*+]\s+|\d+[.)]\s+)/.test(p)}function tg(p,x,A){const E=p[x].match(/^(\s*)(?:([-*+])|(\d+[.)]))\s+(.*)$/),O=E?E[1].length:0,I=!!(E&&E[3]),z=[];let c=x;for(;c<p.length;){const m=p[c].match(/^(\s*)(?:([-*+])|(\d+[.)]))\s+(.*)$/);if(!m)break;const _=m[1].length;if(_<O)break;if(_>O&&z.length>0){const M=tg(p,c,`${A}_sub_${c}`),b=z[z.length-1];z[z.length-1]=a.jsxs(R.Fragment,{children:[b,M.node]},`${A}_wrap_${c}`),c=M.nextIdx;continue}if(!!m[3]!==I)break;let g=m[4];const w=g.match(/^\[( |x|X)\]\s+(.*)$/);for(c++;c<p.length&&p[c].trim()!==""&&!Ku(p[c])&&/^\s{2,}/.test(p[c]);)g+=" "+p[c].trim(),c++;if(w){const M=w[1].toLowerCase()==="x";z.push(a.jsxs("li",{style:{listStyle:"none",marginLeft:-16},children:[a.jsx("input",{type:"checkbox",checked:M,readOnly:!0,style:{marginRight:6,verticalAlign:"-2px"}}),hs(w[2],`${A}_t_${c}`)]},`${A}_${c}`))}else z.push(a.jsx("li",{children:hs(g,`${A}_li_${c}`)},`${A}_${c}`))}const f=I?"ol":"ul";return{node:a.jsx(f,{children:z},A),nextIdx:c}}function Qm(p){const x=p.trim();if(!x.includes("-"))return!1;const A=Yo(x);return A.length>0&&A.every(E=>/^:?-{2,}:?$/.test(E.trim()))}function Yo(p){let x=p.trim();return x.startsWith("|")&&(x=x.slice(1)),x.endsWith("|")&&(x=x.slice(0,-1)),x.split("|").map(A=>A.trim())}function Rx(p,x){const A=Yo(p);return Array.from({length:x},(E,O)=>{const I=(A[O]||"").trim();return I.startsWith(":")&&I.endsWith(":")?"center":I.endsWith(":")?"right":"left"})}function Nx(p){const x=p.replace(/^file:\/\//i,"");try{return decodeURIComponent(x)}catch{return x}}function hs(p,x){const A=[],E=/(`[^`]+`)|(\[[^\]]+\]\([^)]+\))|(\*\*(.+?)\*\*)|(\*([^*]+?)\*)|(~~(.+?)~~)|(https?:\/\/[^\s<>()]+)/g;let O=0,I,z=0;for(;(I=E.exec(p))!==null;){I.index>O&&A.push(p.slice(O,I.index));const c=`${x}_${z++}`;if(I[1])A.push(a.jsx("code",{children:I[1].slice(1,-1)},c));else if(I[2]){const f=I[2].match(/^\[([^\]]+)\]\(([^)]+)\)$/);if(f){const m=f[1],_=f[2].trim();if(_.startsWith("file://")){const u=Nx(_);A.push(a.jsxs("span",{className:"file-pill",title:u,children:[a.jsx(sr,{size:11,style:{color:"var(--muted)",flexShrink:0}}),m]},c))}else _.startsWith("http://")||_.startsWith("https://")?A.push(a.jsx("a",{href:_,target:"_blank",rel:"noopener noreferrer",children:m},c)):A.push(a.jsxs("span",{className:"file-pill",title:_,children:[a.jsx(sr,{size:11,style:{color:"var(--muted)",flexShrink:0}}),m]},c))}else A.push(I[2])}else I[3]?A.push(a.jsx("strong",{children:hs(I[4],`${c}_b`)},c)):I[5]?A.push(a.jsx("em",{children:hs(I[6],`${c}_i`)},c)):I[7]?A.push(a.jsx("del",{children:hs(I[8],`${c}_s`)},c)):I[9]&&A.push(a.jsx("a",{href:I[9],target:"_blank",rel:"noopener noreferrer",children:I[9]},c));O=E.lastIndex}return O<p.length&&A.push(p.slice(O)),A}function on({title:p,text:x,action:A,icon:E=Bx,bare:O,tall:I,className:z,...c}){return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-empty-state-clean",precedence:"default",children:Hx}),a.jsxs("div",{className:["ui-estc",z].filter(Boolean).join(" "),"data-bare":O||void 0,"data-tall":I||void 0,...c,children:[E!=null&&E!==!1&&a.jsx("span",{className:"ui-estc__icon","aria-hidden":"true",children:a.jsx(zx,{icon:E})}),a.jsx("p",{className:"ui-estc__title",children:p}),x!=null&&x!==!1&&a.jsx("p",{className:"ui-estc__text",children:x}),A!=null&&A!==!1&&a.jsx("div",{className:"ui-estc__action",children:A})]})]})}const Lx=p=>Array.isArray(p)&&p.length>0&&p.every(x=>Array.isArray(x)&&typeof x[0]=="string");function zx({icon:p}){return Lx(p)?a.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:p.map(([x,{key:A,...E}],O)=>R.createElement(x,{...E,key:String(A??O),..."strokeWidth"in E?{strokeWidth:Ox}:null}))}):a.jsx(a.Fragment,{children:p})}const Ox=1.9,Ru={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Bx=[["path",{d:"M8 17H16",...Ru}],["path",{d:"M8 13H12",...Ru}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Ru}]],Hx=`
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
`;function ld({options:p,value:x,defaultValue:A,onChange:E,size:O="md",variant:I="buttons",fullWidth:z=!1,kind:c="radio",disabled:f=!1,"aria-label":m,"aria-labelledby":_,className:u}){const g=R.useMemo(()=>{const Y=new Set;return(Array.isArray(p)?p:[]).filter(P=>!P||P.value==null||Y.has(String(P.value))?!1:(Y.add(String(P.value)),!0))},[p]),w=O==="sm"||O==="lg"?O:"md",M=I==="tray"||I==="underline"?I:"buttons",[b,d]=R.useState(()=>{var Y;return A??((Y=g.find(P=>!P.disabled))==null?void 0:Y.value)}),l=x!==void 0?x:b,o=R.useRef(null),h=R.useRef(null),v=R.useRef(null),T=R.useRef(null),S=R.useRef(l);S.current=l;const C=R.useRef(!1),y=R.useRef(0),D=R.useRef(void 0),$=R.useRef(null),q=()=>{var Y;return Array.from(((Y=v.current)==null?void 0:Y.querySelectorAll(":scope > .ui-segc__opt"))??[])},V=g.findIndex(Y=>Y.value===l),B=V>=0?V:g.findIndex(Y=>!Y.disabled),G=Y=>{const P=g.find(N=>N.value===Y);!P||P.disabled||f||Y===S.current||(S.current=Y,x===void 0&&d(Y),E==null||E(Y))},Q=()=>{const Y=q();if(!Y.length||!v.current)return;const P=getComputedStyle(Y[0]),N=parseFloat(P.paddingLeft)+parseFloat(P.paddingRight),ce=Y.map(Z=>Z.firstElementChild.offsetWidth+N);z?(v.current.style.setProperty("--ui-segc-min",`${Math.max(...ce)}px`),Y.forEach(Z=>Z.style.width="")):Y.forEach((Z,se)=>Z.style.width=`${ce[se]}px`)},te=Y=>{const P=v.current,N=T.current;if(!P||!N)return;const ce=P.querySelector(":scope > .ui-segc__opt[data-active]");if(!ce||!ce.offsetWidth){N.style.opacity="0";return}let Z=ce.offsetLeft,se=ce.offsetWidth;if(M==="underline"){const ne=ce.firstElementChild;Z+=ne.offsetLeft,se=ne.offsetWidth}const fe=!N.dataset.ready||!Y&&!C.current,W=parseFloat(N.style.left)||0;!fe&&Z!==W&&(N.dataset.dir=Z>W?"right":"left"),fe&&(N.style.transition="none"),N.style.opacity="1",N.style.left=`${Z}px`,N.style.right=`${P.clientWidth-Z-se}px`,fe&&(N.dataset.ready="1",N.offsetWidth,N.style.transition="")},le=()=>{var N;const Y=h.current;if(!Y)return;const P=Y.scrollWidth-Y.clientWidth;(N=o.current)==null||N.toggleAttribute("data-overflow",P>1),Y.style.setProperty("--ui-segc-fade-l",Y.scrollLeft>1?"24px":"0px"),Y.style.setProperty("--ui-segc-fade-r",Y.scrollLeft<P-1?"24px":"0px")},K=Y=>{const P=h.current,N=v.current,ce=N==null?void 0:N.querySelector(":scope > .ui-segc__opt[data-active]");if(!P||!N||!ce||P.scrollWidth<=P.clientWidth+1)return;const Z=N.offsetLeft+ce.offsetLeft-(P.clientWidth-ce.offsetWidth)/2;P.scrollTo({left:Math.max(0,Z),behavior:Y?"smooth":"auto"})};R.useLayoutEffect(()=>{const Y=v.current,P=h.current;if(!Y||!P)return;const N=()=>{Q(),te(!1),le()};N();const ce=requestAnimationFrame(()=>{var fe;return(fe=o.current)==null?void 0:fe.setAttribute("data-ready","")});let Z=0;const se=new ResizeObserver(()=>{cancelAnimationFrame(Z),Z=requestAnimationFrame(N)});return se.observe(P),se.observe(Y),Y.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(fe=>se.observe(fe)),()=>{se.disconnect(),cancelAnimationFrame(Z),cancelAnimationFrame(ce)}},[g.length,z,M,w]),R.useLayoutEffect(()=>{var N;if(D.current===l)return;const Y=D.current===void 0;D.current=l,Y||(C.current=!0,clearTimeout(y.current),y.current=window.setTimeout(()=>C.current=!1,240)),te(!Y),K(!Y);const P=v.current;!Y&&P&&P.contains(document.activeElement)&&((N=q()[V])==null||N.focus({preventScroll:!0}))},[l]),R.useEffect(()=>()=>clearTimeout(y.current),[]);const k=Y=>{var fe;const P=g.filter(W=>!W.disabled);if(!P.length||f)return;const N=c==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],ce=c==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],Z=P.findIndex(W=>W.value===S.current);let se;N.includes(Y.key)?se=P[(Z-1+P.length)%P.length]:ce.includes(Y.key)?se=P[(Z+1)%P.length]:Y.key==="Home"?se=P[0]:Y.key==="End"&&(se=P[P.length-1]),se&&(Y.preventDefault(),G(se.value),(fe=q()[g.indexOf(se)])==null||fe.focus())},L=Y=>{let P=-1,N=1/0;return q().forEach((ce,Z)=>{const se=ce.getBoundingClientRect(),fe=Y<se.left?se.left-Y:Y>se.right?Y-se.right:0;fe<N&&(N=fe,P=Z)}),g[P]},F=()=>{var Y;$.current=null,(Y=o.current)==null||Y.removeAttribute("data-pressed")},X=Y=>{var Z;if(f||Y.button!==0)return;const P=L(Y.clientX);if(!P||P.disabled)return;const N=Y.pointerType==="touch",ce=!N||P.value===S.current;if($.current={id:Y.pointerId,touch:N,drag:ce,x:Y.clientX,moved:!1},ce&&((Z=o.current)==null||Z.setAttribute("data-pressed","")),!N){G(P.value);try{Y.currentTarget.setPointerCapture(Y.pointerId)}catch{}}},ie=Y=>{const P=$.current;if(!P||P.id!==Y.pointerId||!P.moved&&Math.abs(Y.clientX-P.x)<(P.touch?8:3)||(P.moved=!0,!P.drag))return;const N=L(Y.clientX);N&&!N.disabled&&G(N.value)},H=Y=>{const P=$.current;if(!(!P||P.id!==Y.pointerId)){if(P.touch&&!P.moved){const N=L(Y.clientX);N&&G(N.value)}F()}},J=c==="tabs";return a.jsxs("div",{ref:o,className:["ui-segc",u].filter(Boolean).join(" "),"data-size":w,"data-variant":M,"data-full":z||void 0,"data-disabled":f||void 0,children:[a.jsx("style",{href:"ui-segmented-control-clean",precedence:"default",children:$x}),a.jsx("div",{ref:h,className:"ui-segc__scroller",onScroll:le,children:a.jsxs("div",{ref:v,className:"ui-segc__track",role:J?"tablist":"radiogroup","aria-label":m,"aria-labelledby":_,"aria-disabled":f||void 0,"aria-orientation":J?"horizontal":void 0,onKeyDown:k,onPointerDown:X,onPointerMove:ie,onPointerUp:H,onPointerCancel:F,onLostPointerCapture:F,children:[a.jsx("span",{ref:T,className:"ui-segc__pill","aria-hidden":"true"}),g.map((Y,P)=>{const N=P===V,ce=Y.label??(Y.icon?null:String(Y.value)),Z=Ux(Y.count);return a.jsx("button",{type:"button",className:"ui-segc__opt",role:J?"tab":"radio","aria-checked":J?void 0:N,"aria-selected":J?N:void 0,"aria-controls":J?Y.controls:void 0,"aria-label":Y.ariaLabel,"data-active":N||void 0,disabled:Y.disabled||f,tabIndex:P===B?0:-1,onClick:()=>G(Y.value),children:a.jsxs("span",{className:"ui-segc__content",children:[Y.icon&&a.jsx("span",{className:"ui-segc__icon",onErrorCapture:se=>se.target.style.visibility="hidden",children:Y.icon}),ce!=null&&a.jsx("span",{className:"ui-segc__label",dir:"auto",children:ce}),Z!=null&&Z!==""&&a.jsx("span",{className:"ui-segc__count",children:Z},String(Z)),Y.badge!=null&&a.jsx("span",{className:"ui-segc__badge",children:Y.badge})]})},String(Y.value))})]})})]})}const Ux=p=>typeof p=="number"?Number.isFinite(p)?p.toLocaleString("en-US"):null:p,$x=`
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
`,Ix=({rpc:p,rootId:x,file:A,errorMsg:E,onSaved:O,filesOpen:I=!0,onToggleFiles:z,gitOpen:c=!0,onToggleGit:f})=>{const[m,_]=R.useState(""),[u,g]=R.useState("primary"),[w,M]=R.useState(!1),[b,d]=R.useState("");R.useEffect(()=>{_((A==null?void 0:A.content)??""),d(""),(A==null?void 0:A.kind)==="markdown"||(A==null?void 0:A.kind)==="csv"||(A==null?void 0:A.kind)==="json"?g("primary"):g("raw")},[A==null?void 0:A.path,A==null?void 0:A.sha256]);const l=(A==null?void 0:A.encoding)==="utf8"&&m!==(A.content??""),o=async()=>{if(!(!p||!A||!A.writable||!l)){M(!0),d("");try{const S=await p.call("fs.write",{root_id:x,path:A.path,content:m,encoding:"utf8",expected_sha256:A.sha256});O({...A,content:m,sha256:S.sha256,size:S.size,mtime:S.mtime}),d("Saved")}catch(S){d(S.message||"Save failed")}finally{M(!1)}}},h=async()=>{if(!p||!A)return;const S=await p.call("fs.download",{root_id:x,path:A.path}),C=atob(S.data_b64),y=new Uint8Array(C.length);for(let V=0;V<C.length;V++)y[V]=C.charCodeAt(V);const D=new Blob([y],{type:S.mime_type||"application/octet-stream"}),$=URL.createObjectURL(D),q=document.createElement("a");q.href=$,q.download=S.filename,q.click(),URL.revokeObjectURL($)},v=R.useMemo(()=>{if(!A||A.encoding!=="utf8")return null;if(A.kind==="csv")return Fx(m,A.language==="tsv"?"	":",");if(A.kind==="json")try{const S=JSON.parse(m);if(Array.isArray(S)&&S.length>0&&typeof S[0]=="object"&&S[0]!==null){const C=Array.from(new Set(S.slice(0,50).flatMap(D=>Object.keys(D)))),y=S.slice(0,300).map(D=>C.map($=>qx(D[$])));return{headers:C,rows:y}}}catch{return null}return null},[A,m]);if(E)return a.jsxs("div",{className:"editor-pane",children:[(z||f)&&a.jsxs("div",{className:"pane-toolbar",children:[a.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:z&&a.jsx(tt,{variant:"ghost",size:"sm",onClick:z,children:I?"Hide Files":"Show Files"})}),a.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:f&&a.jsx(tt,{variant:"ghost",size:"sm",onClick:f,children:c?"Hide Git":"Show Git"})})]}),a.jsx("div",{style:{flex:1,display:"grid",placeItems:"center",padding:24},children:a.jsxs("div",{className:"card",style:{maxWidth:460,display:"flex",flexDirection:"column",gap:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,color:"var(--err)",fontWeight:600},children:[a.jsx(P0,{size:18}),"Access Restricted"]}),a.jsx("div",{className:"mono",style:{fontSize:12.5,color:"var(--text-2)"},children:E})]})})]});if(!A)return a.jsxs("div",{className:"editor-pane",children:[(z||f)&&a.jsxs("div",{className:"pane-toolbar",children:[a.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:z&&a.jsx(tt,{variant:"ghost",size:"sm",onClick:z,children:I?"Hide Files":"Show Files"})}),a.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:f&&a.jsx(tt,{variant:"ghost",size:"sm",onClick:f,children:c?"Hide Git":"Show Git"})})]}),a.jsx("div",{style:{flex:1,display:"grid",placeItems:"center"},children:a.jsx(on,{bare:!0,title:"Select a file to inspect",text:"Browse the workspace tree on the left or press ⌘K to jump directly to any file."})})]});const T=m.split(`
`);return a.jsxs("div",{className:"editor-pane",children:[a.jsxs("div",{className:"pane-toolbar",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,minWidth:0},children:[z&&a.jsx(tt,{variant:"ghost",size:"sm",onClick:z,title:I?"Hide files sidebar":"Show files sidebar",children:I?"Files ◀":"Files ▶"}),a.jsx("span",{className:"mono",style:{fontSize:12.5,fontWeight:550,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:A.path}),a.jsx(at,{tone:"neutral",children:Wu(A.size)}),!A.writable&&A.encoding==="utf8"&&a.jsx(at,{tone:"warning",icon:a.jsx(ad,{size:10}),children:"Read-only"}),l&&a.jsx(at,{tone:"info",children:"Modified"}),b&&a.jsx(at,{tone:b==="Saved"?"success":"danger",children:b})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[(A.kind==="markdown"||v)&&a.jsx(ld,{size:"sm","aria-label":"File view mode",value:u,onChange:S=>g(S),options:[{value:"primary",label:A.kind==="markdown"?"Preview":"Table"},{value:"raw",label:"Source"}]}),A.writable&&A.encoding==="utf8"&&a.jsx(tt,{variant:"primary",size:"sm",loading:w,disabled:!l,icon:a.jsx(Sb,{size:13}),onClick:o,children:"Save"}),a.jsx(tt,{variant:"secondary",size:"sm",icon:a.jsx(qm,{size:13}),onClick:h,children:"Download"}),f&&a.jsx(tt,{variant:"ghost",size:"sm",onClick:f,title:c?"Hide git panel":"Show git panel",children:c?"Git ▶":"Git ◀"})]})]}),a.jsx("div",{className:"code-surface",children:A.kind==="image"&&A.encoding==="base64"?a.jsx("div",{style:{display:"grid",placeItems:"center",height:"100%",padding:24},children:a.jsx("img",{src:`data:${A.mime_type};base64,${A.content}`,alt:A.name,style:{maxWidth:"100%",maxHeight:"100%",borderRadius:12,border:"1px solid var(--line)",background:"var(--surface)"}})}):A.encoding==="none"?a.jsx("div",{style:{display:"grid",placeItems:"center",height:"100%",padding:24},children:a.jsxs("div",{className:"card",style:{maxWidth:440,width:"100%",display:"flex",flexDirection:"column",gap:10},children:[a.jsx("div",{style:{fontWeight:600},children:A.name}),a.jsx("div",{children:a.jsxs(at,{tone:"neutral",children:[A.kind.toUpperCase()," · ",A.mime_type]})}),a.jsxs("div",{className:"mono tabular",style:{fontSize:12,color:"var(--text-2)"},children:["Size: ",Wu(A.size),a.jsx("br",{}),"SHA-256: ",A.sha256.slice(0,16),"…"]}),a.jsx("div",{children:a.jsx(tt,{variant:"primary",size:"sm",icon:a.jsx(qm,{size:13}),onClick:h,children:"Download File"})})]})}):A.kind==="markdown"&&u==="primary"?a.jsx("div",{style:{maxWidth:820,margin:"0 auto",padding:"22px 28px"},children:a.jsx(eg,{content:m})}):v&&u==="primary"?a.jsx("div",{style:{overflow:"auto",height:"100%"},children:a.jsxs("table",{className:"data-table tabular",children:[a.jsx("thead",{children:a.jsx("tr",{children:v.headers.map((S,C)=>a.jsx("th",{className:"mono",children:S},C))})}),a.jsx("tbody",{children:v.rows.map((S,C)=>a.jsx("tr",{children:S.map((y,D)=>a.jsx("td",{className:"mono",children:y},D))},C))})]})}):A.writable?a.jsxs("div",{className:"code-editor-wrap",children:[a.jsx("div",{className:"line-gutter tabular","aria-hidden":"true",children:T.map((S,C)=>a.jsx("div",{children:C+1},C))}),a.jsx("textarea",{className:"code-textarea",spellCheck:!1,value:m,onChange:S=>_(S.target.value),onKeyDown:S=>{(S.metaKey||S.ctrlKey)&&S.key.toLowerCase()==="s"&&(S.preventDefault(),o())}})]}):a.jsx("div",{style:{padding:16},children:a.jsx(nd,{filename:A.path,language:A.language||A.path.split(".").pop(),code:m,showLineNumbers:!0})})})]})};function qx(p){return p==null?"":typeof p=="object"?JSON.stringify(p):String(p)}function Fx(p,x){const A=p.split(/\r?\n/).filter(z=>z.length>0).slice(0,300);if(A.length===0)return{headers:["(empty)"],rows:[]};const E=z=>{const c=[];let f="",m=!1;for(let _=0;_<z.length;_++){const u=z[_];u==='"'?m=!m:u===x&&!m?(c.push(f),f=""):f+=u}return c.push(f),c},O=E(A[0]),I=A.slice(1).map(E);return{headers:O,rows:I}}const Vx=({rpc:p,rootId:x,subPath:A})=>{const[E,O]=R.useState(null),[I,z]=R.useState(null),[c,f]=R.useState(""),[m,_]=R.useState(""),[u,g]=R.useState(!1),[w,M]=R.useState(""),[b,d]=R.useState(null),l=async()=>{if(!(!p||!x)){g(!0),M("");try{const C=await p.call("git.status",{root_id:x,sub_path:A});O(C)}catch(C){M(C.message||"Failed to load git status"),O(null)}finally{g(!1)}}};R.useEffect(()=>{z(null),f(""),l()},[p,x,A]);const o=async(C,y)=>{if(p){z({path:C,staged:y});try{const D=await p.call("git.diff",{root_id:x,sub_path:A,file_path:C,staged:y});f(D.diff||"(no diff output)")}catch(D){f(D.message||"Failed to load diff")}}},h=async C=>{p&&(await p.call("git.stage",{root_id:x,sub_path:A,paths:[C]}),await l())},v=async C=>{p&&(await p.call("git.unstage",{root_id:x,sub_path:A,paths:[C]}),await l())},T=async()=>{!p||!b||(await p.call("git.discard",{root_id:x,sub_path:A,file_path:b.path,untracked:b.status==="?"}),d(null),f(""),await l())},S=async C=>{if(C.preventDefault(),!(!p||!m.trim()))try{await p.call("git.commit",{root_id:x,sub_path:A,message:m.trim()}),_(""),f(""),await l()}catch(y){M(y.message||"Commit failed")}};return a.jsxs("div",{className:"git-pane",children:[a.jsxs("div",{className:"pane-toolbar",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0},children:[a.jsx(X1,{size:14,style:{color:"var(--accent)"}}),a.jsx("span",{className:"mono",style:{fontSize:12,fontWeight:600},children:E!=null&&E.is_repo?E.branch||"HEAD":"Git"}),(E==null?void 0:E.is_repo)&&(E.ahead>0||E.behind>0)&&a.jsxs("span",{className:"chip tabular mono",children:["↑",E.ahead," ↓",E.behind]})]}),a.jsx("button",{className:"btn ghost icon-only",onClick:l,title:"Refresh Git status",children:a.jsx(Xo,{size:13})})]}),w&&a.jsx("div",{style:{padding:10},children:a.jsx("div",{className:"chip err",children:w})}),E!=null&&E.is_repo?a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{overflowY:"auto",maxHeight:"48%",borderBottom:"1px solid var(--line)",padding:8},children:[a.jsx(Nu,{title:"Staged",files:E.staged,writable:E.writable,selected:I,onSelect:C=>o(C.path,!0),actionIcon:a.jsx(db,{size:12}),actionTitle:"Unstage",onAction:C=>v(C.path)}),a.jsx(Nu,{title:"Unstaged",files:E.unstaged,writable:E.writable,selected:I,onSelect:C=>o(C.path,!1),actionIcon:a.jsx(fs,{size:12}),actionTitle:"Stage",onAction:C=>h(C.path),onDiscard:C=>d(C)}),a.jsx(Nu,{title:"Untracked",files:E.untracked,writable:E.writable,selected:I,onSelect:C=>o(C.path,!1),actionIcon:a.jsx(fs,{size:12}),actionTitle:"Stage",onAction:C=>h(C.path),onDiscard:C=>d(C)}),E.staged.length===0&&E.unstaged.length===0&&E.untracked.length===0&&a.jsx("div",{style:{padding:8,fontSize:12,color:"var(--muted)"},children:"Working tree clean."})]}),a.jsxs("form",{onSubmit:S,style:{padding:8,borderBottom:"1px solid var(--line)",display:"flex",gap:6},children:[a.jsx("input",{className:"input",placeholder:E.writable?"Commit staged changes...":"Read-only root",disabled:!E.writable,value:m,onChange:C=>_(C.target.value),style:{flex:1,height:30,fontSize:12}}),a.jsx("button",{className:"btn primary",type:"submit",disabled:!E.writable||!m.trim()||E.staged.length===0,children:"Commit"})]}),a.jsx("div",{className:"diff-view",children:c?c.split(`
`).map((C,y)=>{let D="diff-line";return C.startsWith("+")&&!C.startsWith("+++")?D+=" add":C.startsWith("-")&&!C.startsWith("---")?D+=" del":C.startsWith("@@")&&(D+=" hunk"),a.jsx("div",{className:D,children:C||" "},y)}):a.jsx("div",{style:{padding:12,color:"var(--muted)",fontFamily:"var(--font-sans)",fontSize:12},children:"Click a changed file above to inspect unified diff."})})]}):a.jsx("div",{style:{padding:14,fontSize:12.5,color:"var(--muted)"},children:u?"Inspecting repository...":"Current folder is not inside a Git repository."}),b&&a.jsx("div",{className:"modal-backdrop",onClick:()=>d(null),children:a.jsxs("div",{className:"modal-card",onClick:C=>C.stopPropagation(),children:[a.jsx("div",{style:{fontWeight:650,fontSize:15},children:"Discard changes?"}),a.jsxs("div",{style:{fontSize:12.5,color:"var(--text-2)"},children:["This will permanently discard local changes to"," ",a.jsx("span",{className:"mono",children:b.path}),"."]}),a.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[a.jsx("button",{className:"btn",onClick:()=>d(null),children:"Cancel"}),a.jsx("button",{className:"btn danger",onClick:T,children:"Discard"})]})]})})]})},Nu=({title:p,files:x,writable:A,selected:E,onSelect:O,actionIcon:I,actionTitle:z,onAction:c,onDiscard:f})=>x.length===0?null:a.jsxs("div",{style:{marginBottom:8},children:[a.jsxs("div",{style:{fontSize:11,fontWeight:600,color:"var(--muted)",padding:"2px 6px"},children:[p," ",a.jsxs("span",{className:"tabular",children:["(",x.length,")"]})]}),x.map(m=>{const _=(E==null?void 0:E.path)===m.path&&(E==null?void 0:E.staged)===m.staged;return a.jsxs("div",{className:`tree-row ${_?"active":""}`,style:{justifyContent:"space-between",padding:"3px 6px"},children:[a.jsxs("button",{type:"button",onClick:()=>O(m),style:{flex:1,border:"none",background:"transparent",textAlign:"left",display:"flex",alignItems:"center",gap:6,minWidth:0},children:[a.jsx("span",{className:"chip mono",style:{padding:"0 4px",fontSize:10},children:m.status}),a.jsx("span",{className:"mono",style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:12},children:m.path})]}),A&&a.jsxs("div",{style:{display:"flex",gap:2},children:[a.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:22,height:22},title:z,onClick:()=>c(m),children:I}),f&&a.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:22,height:22,color:"var(--err)"},title:"Discard",onClick:()=>f(m),children:a.jsx(V0,{size:11})})]})]},`${p}:${m.path}`)})]}),cd=R.createContext(null),Si=.01,$s="data-rszc-panel";function ig({direction:p="horizontal",onLayout:x,keyboardStep:A=5,className:E,style:O,children:I,ref:z,...c}){const f=R.useRef(null),m=R.useRef(new Map).current,[_,u]=R.useState({}),g=R.useRef(_);g.current=_;const[w,M]=R.useState(0),b=R.useRef(x);b.current=x;const d=R.useRef(0),l=R.useCallback(()=>f.current?[...f.current.children].filter(T=>T.hasAttribute($s)).map(T=>T.getAttribute($s)):[],[]);R.useLayoutEffect(()=>{const T=l(),S=g.current;if(!T.length)return;for(const B of[...m.keys()])T.includes(B)||m.delete(B);const C=T.filter(B=>{var G;return S[B]!=null||((G=m.get(B))==null?void 0:G.initial)!=null}),y=C.reduce((B,G)=>B+(S[G]??m.get(G).initial),0),D=T.length>C.length?Math.max(0,100-y)/(T.length-C.length):0;let $=T.map(B=>{var G;return S[B]??((G=m.get(B))==null?void 0:G.initial)??D});const q=$.reduce((B,G)=>B+G,0)||1;$=$.map(B=>B*100/q),T.length===Object.keys(S).length&&T.every((B,G)=>Math.abs((S[B]??-1)-$[G])<Si)||u(Object.fromEntries(T.map((B,G)=>[B,$[G]])))},[w,l,m]);const o=R.useCallback(()=>(M(T=>T+1),()=>M(T=>T+1)),[]),h=R.useMemo(()=>({direction:p,sizes:_,configs:m,step:A,register:o,read:()=>l().map(T=>g.current[T]??0),dragging:T=>{var S;return(S=f.current)==null?void 0:S.toggleAttribute("data-resizing",T)},resize:(T,S,C)=>{var Q;const y=l(),D=sg(T),$=D?y.indexOf(D):-1;if($<0||$>=y.length-1)return;const q=y.map(te=>g.current[te]??0),V=S(q,y.map(te=>m.get(te)??{min:0,max:100,collapsible:!1,collapsed:0}),$);if(!V||V.every((te,le)=>Math.abs(te-q[le])<Si))return;const B=f.current;B&&C&&(B.setAttribute("data-snap",""),window.clearTimeout(d.current),d.current=window.setTimeout(()=>B.removeAttribute("data-snap"),240));const G=Object.fromEntries(y.map((te,le)=>[te,V[le]]));g.current=G,u(G),(Q=b.current)==null||Q.call(b,V.map(te=>Math.round(te*100)/100))}}),[p,_,m,A,o,l]),v=R.useCallback(T=>{f.current=T,Wx(z,T)},[z]);return a.jsxs(cd.Provider,{value:h,children:[a.jsx("style",{href:"ui-resizable-clean",precedence:"default",children:Gx}),a.jsx("div",{ref:v,className:["ui-rszc",E].filter(Boolean).join(" "),"data-direction":p,style:O,...c,children:I})]})}function rn({defaultSize:p,minSize:x=0,maxSize:A=100,collapsible:E=!1,collapsedSize:O=0,id:I,className:z,style:c,children:f,...m}){const _=R.useContext(cd),u=R.useId(),g=I??u,w=Vo(x,0,100);_==null||_.configs.set(g,{min:w,max:Vo(A,w,100),collapsible:E,collapsed:Vo(O,0,w),initial:p}),R.useLayoutEffect(()=>{if(_)return _.register()},[g]);const M=(_==null?void 0:_.sizes[g])??p,b=_==null?void 0:_.configs.get(g),d=!!(b!=null&&b.collapsible)&&M!=null&&M<=b.collapsed+Si,l=d&&M<=Si;return a.jsx("div",{id:g,className:["ui-rszc__panel",z].filter(Boolean).join(" "),[$s]:g,"data-collapsed":d?"":void 0,inert:l||void 0,style:{flex:`${M??1} 1 0px`,...c},...m,children:f})}function Yu({withHandle:p=!1,className:x,"aria-label":A,...E}){const O=R.useContext(cd),I=R.useRef(null),z=R.useRef(null),c=R.useRef({}),[f,m]=R.useState({}),[_,u]=R.useState(!1),g=((O==null?void 0:O.direction)??"horizontal")==="horizontal";if(R.useLayoutEffect(()=>{const S=I.current;if(!S)return;const C=sg(S)??void 0,y=Px(S)??void 0;(C!==f.before||y!==f.after)&&m({before:C,after:y})}),!O)return null;const w=f.before?O.configs.get(f.before):void 0,M=f.before?O.sizes[f.before]:void 0,b=()=>g&&!!I.current&&getComputedStyle(I.current).direction==="rtl",d=S=>{const C=I.current,y=C==null?void 0:C.parentElement;if(S.button!==0||!C||!y)return;S.preventDefault(),C.focus({preventScroll:!0});const D=y.getBoundingClientRect(),$=g?D.width/(y.offsetWidth||1):D.height/(y.offsetHeight||1),q=[...y.children].filter(V=>V.hasAttribute($s)).reduce((V,B)=>V+(g?B.offsetWidth:B.offsetHeight),0)*($||1);z.current={pos:g?S.clientX:S.clientY,px:Math.max(1,q),sizes:O.read(),sign:b()?-1:1},C.setPointerCapture(S.pointerId),u(!0),O.dragging(!0)},l=S=>{const C=z.current;if(!C||!I.current||!C.sizes.length)return;const y=((g?S.clientX:S.clientY)-C.pos)/C.px*100*C.sign;O.resize(I.current,(D,$,q)=>er(C.sizes,$,q,y))},o=()=>{z.current&&(z.current=null,u(!1),O.dragging(!1))},h=()=>{const S=I.current;S&&O.resize(S,(C,y,D)=>{const $=y[D].collapsible?D:y[D+1].collapsible?D+1:-1;if($<0)return null;const q=y[$],V=$===D?f.before:f.after,B=$===D?1:-1;if(C[$]<=q.collapsed+Si){const G=Vo(c.current[V??""]??q.initial??q.min,q.min,q.max);return er(C,y,D,(G-C[$])*B,!0)}return V&&(c.current[V]=C[$]),er(C,y,D,(q.collapsed-C[$])*B)},!0)},v=S=>{const C=I.current;if(!C)return;const y=O.step*(S.shiftKey?2:1),D=g?b()?"ArrowRight":"ArrowLeft":"ArrowUp",$=g?b()?"ArrowLeft":"ArrowRight":"ArrowDown";S.key===D||S.key===$?(S.preventDefault(),O.resize(C,(q,V,B)=>er(q,V,B,S.key===$?y:-y,!0),!0)):S.key==="Home"||S.key==="End"?(S.preventDefault(),O.resize(C,(q,V,B)=>er(q,V,B,(S.key==="Home"?V[B].min:V[B].max)-q[B],!0),!0)):S.key==="Enter"&&(S.preventDefault(),h())},T=()=>{const S=I.current;S&&O.resize(S,(C,y,D)=>y[D].initial==null?null:er(C,y,D,y[D].initial-C[D],!0),!0)};return a.jsx("div",{ref:I,className:["ui-rszc__handle",x].filter(Boolean).join(" "),role:"separator",tabIndex:0,"aria-orientation":g?"vertical":"horizontal","aria-label":A??"Resize","aria-controls":f.before,"aria-valuenow":M!=null?Math.round(M):void 0,"aria-valuemin":w?Math.round(w.collapsible?w.collapsed:w.min):0,"aria-valuemax":w?Math.round(w.max):100,"data-dragging":_||void 0,onPointerDown:d,onPointerMove:l,onPointerUp:o,onPointerCancel:o,onLostPointerCapture:o,onDoubleClick:T,onKeyDown:v,...E,children:p&&a.jsx("span",{className:"ui-rszc__grip","aria-hidden":"true"})})}const Vo=(p,x,A)=>Math.min(A,Math.max(x,p));function sg(p){let x=p.previousElementSibling;for(;x&&!x.hasAttribute($s);)x=x.previousElementSibling;return(x==null?void 0:x.getAttribute($s))??null}function Px(p){let x=p.nextElementSibling;for(;x&&!x.hasAttribute($s);)x=x.nextElementSibling;return(x==null?void 0:x.getAttribute($s))??null}function er(p,x,A,E,O=!1){const I=p.slice();if(Math.abs(E)<Si)return I;const z=E>0?A:A+1,c=[];if(E>0)for(let g=A+1;g<p.length;g++)c.push(g);else for(let g=A;g>=0;g--)c.push(g);const f=x[z];let m=Math.abs(E);const _=f.collapsible&&p[z]<=f.collapsed+Si&&f.min>f.collapsed;if(_){if(!O&&m<(f.min-f.collapsed)/2)return I;m=Math.max(m,f.min-f.collapsed)}if(m=Math.min(m,f.max-p[z]),m<=Si)return I;let u=0;for(const g of c){const w=x[g],M=m-u;if(M<=Si)break;const b=Math.max(0,p[g]-w.min),d=!(w.collapsible&&p[g]<=w.collapsed+Si);if(g===c[0]&&w.collapsible&&d&&M>b+(w.min-w.collapsed)/2&&p[z]+(p[g]-w.collapsed)<=f.max+Si){u+=p[g]-w.collapsed,I[g]=w.collapsed;break}if(!d)continue;const l=Math.min(b,M);I[g]=p[g]-l,u+=l}return _&&u<f.min-f.collapsed-Si?p.slice():(I[z]=p[z]+u,I)}function Wx(p,x){typeof p=="function"?p(x):p&&(p.current=x)}const Gx=`
/* Colors as variables – override them on .ui-rszc (see Theming in the docs) */
.ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-rszc-line-active: rgba(0, 0, 0, 0.22);
  --ui-rszc-grip: var(--aui-surface, #ffffff);
  --ui-rszc-grip-edge: rgba(0, 0, 0, 0.1);
  --ui-rszc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rszc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* Fills what it is put in; the panes share it by their sizes */
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-rszc[data-direction="vertical"] { flex-direction: column; }
.ui-rszc *, .ui-rszc *::before, .ui-rszc *::after { box-sizing: border-box; }
.ui-rszc[data-resizing] { user-select: none; -webkit-user-select: none; }
.ui-rszc[data-direction="horizontal"][data-resizing] { cursor: col-resize; }
.ui-rszc[data-direction="vertical"][data-resizing] { cursor: row-resize; }
/* While dragging, iframes and text under the pointer don't catch it */
.ui-rszc[data-resizing] > .ui-rszc__panel { pointer-events: none; }

/* A pane: its share of the room, never pushed wider by its content; it scrolls when the content doesn't fit */
.ui-rszc__panel { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.ui-rszc[data-snap] > .ui-rszc__panel { transition: flex-grow 220ms var(--ui-rszc-ease); }

/* The handle: a 0.5px hairline in the layout, a 12px grab strip over it */
.ui-rszc__handle {
  position: relative;
  z-index: 1;
  flex: none;
  outline: none;
  touch-action: none;
  user-select: none;
  border: 0 solid var(--ui-rszc-line);
  transition: border-color 150ms ease;
}
/* A border, so it stays one crisp device pixel on any screen */
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle { width: 0; border-inline-start-width: 0.5px; cursor: col-resize; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle { height: 0; border-top-width: 0.5px; cursor: row-resize; }
.ui-rszc__handle::after { content: ""; position: absolute; border-radius: 4px; }
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { top: 0; bottom: 0; left: -6px; right: -6px; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { left: 0; right: 0; top: -6px; bottom: -6px; }
/* The line firms up under the pointer (after a short rest, so passing over it stays calm) and while dragging */
.ui-rszc__handle:hover { border-color: var(--ui-rszc-line-active); transition-delay: 120ms; }
.ui-rszc__handle[data-dragging], .ui-rszc__handle:focus-visible { border-color: var(--ui-rszc-line-active); transition-delay: 0ms; }
/* Keyboard focus: the ring around the grab strip, inside it, so the panes' edges never cut it */
.ui-rszc__handle:focus-visible::after { outline: 2px solid var(--ui-rszc-focus); outline-offset: -2px; }

/* The grip: a small white pill on the line */
.ui-rszc__grip {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--ui-rszc-grip);
  box-shadow: 0 0 0 0.5px var(--ui-rszc-grip-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 6px; height: 24px; }
.ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 24px; height: 6px; }

/* Touch screens: a wider strip for the finger and a bigger grip */
@media (pointer: coarse) {
  .ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { left: -12px; right: -12px; }
  .ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { top: -12px; bottom: -12px; }
  .ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 8px; height: 32px; }
  .ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 32px; height: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rszc[data-snap] > .ui-rszc__panel { transition: none; }
  .ui-rszc__handle { transition: none; }
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-rszc__handle { border-color: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-rszc-line-active: rgba(255, 255, 255, 0.3);
  --ui-rszc-grip: var(--aui-surface, #1f1f22);
  --ui-rszc-grip-edge: rgba(255, 255, 255, 0.16);
  --ui-rszc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;function Ci({options:p,value:x,defaultValue:A=null,onChange:E,placeholder:O="Choose…",label:I,hint:z,error:c,optional:f=!1,size:m="md",disabled:_=!1,name:u,required:g,id:w,className:M,"aria-label":b,ref:d}){const l=R.useId(),o=w??`${l}-trigger`,h=`${l}-list`,v=`${l}-label`,T=`${l}-message`,S=ae=>`${l}-option-${ae}`,[C,y]=R.useState(A),D=x!==void 0?x:C,$=p.find(ae=>ae.value===D)??null,[q,V]=R.useState(!1),[B,G]=R.useState(-1),[Q,te]=R.useState(null),[le,K]=R.useState(null),k=R.useRef(null),L=R.useRef(null),F=R.useRef({text:"",at:0}),X=!!c,ie=Bo(c)?c:Bo(z)?z:null,H=Kx.includes(m)?m:"md",J=ae=>ae>=0&&ae<p.length&&!p[ae].disabled,Y=()=>p.findIndex(ae=>!ae.disabled),P=()=>{for(let ae=p.length-1;ae>=0;ae--)if(!p[ae].disabled)return ae;return-1},N=(ae,be)=>{for(let ve=ae+be;ve>=0&&ve<p.length;ve+=be)if(!p[ve].disabled)return ve;return ae},ce=ae=>{if(_||!p.length)return;const be=p.findIndex(ve=>ve.value===D);G(J(be)?be:Y()),V(!0)},Z=(ae=!0)=>{var be;V(!1),K(null),te(null),ae&&((be=k.current)==null||be.focus({preventScroll:!0}))},se=ae=>{if(!J(ae))return;const be=p[ae];x===void 0&&y(be.value),be.value!==D&&(E==null||E(be.value,be)),Z()},fe=()=>{var ke;const ae=k.current;if(!ae)return;const be=ae.getBoundingClientRect(),ve=4,Ee=8,Ue=window.innerHeight-be.bottom-ve-Ee,Me=be.top-ve-Ee,Oe=Math.min(((ke=L.current)==null?void 0:ke.scrollHeight)??280,288),Ie=Ue<Math.min(Oe,160)&&Me>Ue,Fe=Math.max(be.width,180),Re=Math.min(Math.max(Ee,be.left),window.innerWidth-Fe-Ee);te({top:Ie?be.top-ve:be.bottom+ve,left:Re,width:Fe,maxHeight:Math.max(120,Math.min(288,Ie?Me:Ue)),up:Ie})};R.useLayoutEffect(()=>{if(!q)return;const ae=L.current;ae&&"showPopover"in ae&&!ae.matches(":popover-open")&&ae.showPopover(),fe();const be=()=>fe();return window.addEventListener("resize",be),window.addEventListener("scroll",be,!0),()=>{window.removeEventListener("resize",be),window.removeEventListener("scroll",be,!0),ae&&"hidePopover"in ae&&ae.matches(":popover-open")&&ae.hidePopover()}},[q]),R.useEffect(()=>{if(!q)return;const ae=be=>{var Ee,Ue;const ve=be.target;(Ee=k.current)!=null&&Ee.contains(ve)||(Ue=L.current)!=null&&Ue.contains(ve)||Z(!1)};return document.addEventListener("pointerdown",ae,!0),()=>document.removeEventListener("pointerdown",ae,!0)},[q]),R.useLayoutEffect(()=>{var be;if(!q||B<0)return;const ae=(be=L.current)==null?void 0:be.querySelector(`[data-index="${B}"]`);ae&&(K({top:ae.offsetTop,height:ae.offsetHeight}),ae.scrollIntoView({block:"nearest"}))},[B,q,Q]);const W=ae=>{const be=Date.now();F.current.text=be-F.current.at>700?ae:F.current.text+ae,F.current.at=be;const ve=F.current.text.toLowerCase(),Ee=q?B:p.findIndex(Oe=>Oe.value===D),Me=[...p.keys()].map(Oe=>(Oe+Ee+(ve.length===1?1:0)+p.length)%p.length).find(Oe=>J(Oe)&&p[Oe].label.toLowerCase().startsWith(ve));Me!==void 0&&(q?G(Me):se(Me))},ne=ae=>{if(!_){if(!q){ae.key==="ArrowDown"||ae.key==="ArrowUp"||ae.key==="Enter"||ae.key===" "?(ae.preventDefault(),ce()):ae.key.length===1&&!ae.metaKey&&!ae.ctrlKey&&!ae.altKey&&W(ae.key);return}switch(ae.key){case"ArrowDown":ae.preventDefault(),G(be=>N(be,1));break;case"ArrowUp":ae.preventDefault(),G(be=>N(be,-1));break;case"Home":case"PageUp":ae.preventDefault(),G(Y());break;case"End":case"PageDown":ae.preventDefault(),G(P());break;case"Enter":case" ":ae.preventDefault(),ae.key===" "&&Date.now()-F.current.at<700?W(" "):se(B);break;case"Escape":ae.preventDefault(),Z();break;case"Tab":Z(!1);break;default:ae.key.length===1&&!ae.metaKey&&!ae.ctrlKey&&!ae.altKey&&W(ae.key)}}};return a.jsxs("div",{className:["ui-selc",M].filter(Boolean).join(" "),"data-size":H,"data-open":q||void 0,"data-invalid":X||void 0,"data-disabled":_||void 0,children:[a.jsx("style",{href:"ui-select-clean",precedence:"default",children:Zx}),I!=null&&a.jsxs("div",{className:"ui-selc__head",children:[a.jsx("label",{className:"ui-selc__label",id:v,htmlFor:o,children:I}),f&&a.jsx("span",{className:"ui-selc__optional",children:"Optional"})]}),a.jsxs("button",{ref:ae=>{k.current=ae,typeof d=="function"?d(ae):d&&(d.current=ae)},id:o,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":q,"aria-controls":h,"aria-activedescendant":q&&B>=0?S(B):void 0,"aria-label":b,"aria-labelledby":b?void 0:I!=null?`${v} ${o}`:void 0,"aria-describedby":ie?T:void 0,"aria-invalid":X||void 0,"aria-required":g||void 0,disabled:_,onClick:()=>q?Z():ce(),onKeyDown:ne,children:[($==null?void 0:$.icon)&&a.jsx("span",{className:"ui-selc__icon","aria-hidden":"true",children:$.icon}),a.jsx("span",{className:"ui-selc__value","data-empty":$?void 0:"",title:$==null?void 0:$.label,children:$?$.label:O}),a.jsx("span",{className:"ui-selc__chevron","aria-hidden":"true",children:a.jsx(Yx,{})})]}),u&&a.jsx("input",{type:"hidden",name:u,value:D??""}),q&&a.jsxs("div",{ref:L,id:h,className:"ui-selc__list",role:"listbox","aria-labelledby":I!=null?v:void 0,"aria-label":I==null?b??O:void 0,popover:"manual","data-up":(Q==null?void 0:Q.up)||void 0,style:Q?{top:Q.up?void 0:Q.top,bottom:Q.up?window.innerHeight-Q.top:void 0,left:Q.left,width:Q.width,maxHeight:Q.maxHeight}:void 0,onPointerLeave:()=>G(-1),children:[le&&a.jsx("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${le.top}px)`,height:le.height}}),p.map((ae,be)=>a.jsxs("div",{id:S(be),className:"ui-selc__option",role:"option","data-index":be,"aria-selected":ae.value===D,"aria-disabled":ae.disabled||void 0,"data-active":be===B||void 0,onPointerMove:()=>ae.disabled||be===B||G(be),onPointerDown:ve=>ve.preventDefault(),onClick:()=>se(be),children:[ae.icon&&a.jsx("span",{className:"ui-selc__icon","aria-hidden":"true",children:ae.icon}),a.jsxs("span",{className:"ui-selc__text",children:[a.jsx("span",{className:"ui-selc__option-label",children:ae.label}),ae.description&&a.jsx("span",{className:"ui-selc__option-hint",children:ae.description})]}),a.jsx("span",{className:"ui-selc__check","aria-hidden":"true",children:ae.value===D&&a.jsx(Xx,{})})]},ae.value))]}),ie&&a.jsx("p",{className:"ui-selc__message",id:T,"aria-live":Bo(c)?"polite":void 0,children:ie},Bo(c)?"error":"hint")]})}const Kx=["sm","md","lg"],Bo=p=>p!=null&&typeof p!="boolean"&&p!=="";function Yx(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"m7 10 5 5 5-5"})})}function Xx(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const Zx=`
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
`,Qx=300,Jx=120,Pi={current:null,warmUntil:0};function St({content:p,shortcut:x,children:A,side:E="top",align:O="center",offset:I=6,delay:z=500,disabled:c,open:f,onOpenChange:m,className:_}){const u=R.useId(),g=`${u}-tip`,w=`${u}-keys`,M=R.useRef(null),b=R.useRef(null),d=R.useRef(0),l=R.useRef(!1),[o,h]=R.useState(!1),[v,T]=R.useState(!1),[S,C]=R.useState(!1),y=p==null||typeof p=="boolean"||p==="",D=!c&&!y&&(f??o),$=R.useRef(()=>{});$.current=k=>{window.clearTimeout(d.current),f===void 0&&h(k),k!==D&&(m==null||m(k))};const q=R.useRef({close:()=>$.current(!1)}),V=k=>{window.clearTimeout(d.current);const L=M.current;if(c||y||l.current||!L||L.getAttribute("aria-expanded")==="true")return;const F=Pi.current&&Pi.current!==q.current||Date.now()<Pi.warmUntil;k||F?(T(!!F),$.current(!0)):d.current=window.setTimeout(()=>{T(!1),$.current(!0)},Math.max(0,z))},B=(k=!1)=>{window.clearTimeout(d.current),k?d.current=window.setTimeout(()=>$.current(!1),Jx):$.current(!1)};if(R.useEffect(()=>{if(!D)return;const k=q.current;Pi.current&&Pi.current!==k&&Pi.current.close(),Pi.current=k;const L=M.current,F=((L==null?void 0:L.getAttribute("aria-label"))||(L==null?void 0:L.textContent)||"").trim();return C(typeof p=="string"&&p.trim()===F),()=>{Pi.current===k&&(Pi.current=null,Pi.warmUntil=Date.now()+Qx)}},[D]),R.useEffect(()=>()=>window.clearTimeout(d.current),[]),R.useLayoutEffect(()=>{const k=b.current;if(!D||!k)return;ey(k);const L=()=>{const X=M.current;X&&iy(k,X,E,O,I)};L(),window.addEventListener("resize",L),window.addEventListener("scroll",L,!0);const F=typeof ResizeObserver>"u"?null:new ResizeObserver(L);return F==null||F.observe(k),()=>{window.removeEventListener("resize",L),window.removeEventListener("scroll",L,!0),F==null||F.disconnect(),ty(k)}},[D,E,O,I]),R.useEffect(()=>{if(!D)return;const k=L=>{L.key!=="Escape"||L.defaultPrevented||(L.preventDefault(),L.stopPropagation(),l.current=!0,$.current(!1))};return window.addEventListener("keydown",k,!0),()=>window.removeEventListener("keydown",k,!0)},[D]),!R.isValidElement(A))return a.jsx(a.Fragment,{children:A});const G=A.props,Q=(k,L)=>{var F;return(F=G[k])==null?void 0:F.call(G,L)},te=(k,L)=>F=>{Q(k,F),F.defaultPrevented||L(F)},le=[G["aria-describedby"],D&&(S?x?w:null:g)].filter(Boolean).join(" ")||void 0,K=R.cloneElement(A,{ref:k=>{M.current=k;const L=G.ref;typeof L=="function"?L(k):L&&(L.current=k)},"aria-describedby":le,onPointerEnter:te("onPointerEnter",k=>{k.pointerType!=="touch"&&V(!1)}),onPointerLeave:te("onPointerLeave",k=>{l.current=!1,k.pointerType!=="touch"&&B(!0)}),onPointerDown:te("onPointerDown",()=>{l.current=!0,B()}),onClick:te("onClick",()=>{l.current=!0,B()}),onFocus:te("onFocus",k=>{let L=!0;try{L=k.currentTarget.matches(":focus-visible")}catch{}L&&V(!0)}),onBlur:te("onBlur",()=>{l.current=!1,B()})});return a.jsxs(a.Fragment,{children:[K,D&&a.jsxs("span",{ref:b,id:g,role:"tooltip",className:["ui-tipc",_].filter(Boolean).join(" "),popover:"manual","data-side":E,"data-instant":v||void 0,onPointerEnter:()=>window.clearTimeout(d.current),onPointerLeave:()=>B(!0),children:[a.jsx("style",{href:"ui-tooltip-clean",precedence:"default",children:sy}),a.jsx("span",{className:"ui-tipc__text",dir:"auto",children:p}),x&&a.jsx("kbd",{className:"ui-tipc__keys",id:w,children:x})]})]})}function ey(p){"showPopover"in p&&!p.matches(":popover-open")&&p.showPopover()}function ty(p){"hidePopover"in p&&p.isConnected&&p.matches(":popover-open")&&p.hidePopover()}function iy(p,x,A,E,O){const z=x.getBoundingClientRect(),c=document.documentElement.clientWidth||window.innerWidth,f=window.innerHeight,m=p.offsetWidth,_=p.offsetHeight,u={bottom:f-z.bottom-O-8,top:z.top-O-8,right:c-z.right-O-8,left:z.left-O-8},g={top:"bottom",bottom:"top",left:"right",right:"left"};let w=A;u[w]<(w==="top"||w==="bottom"?_:m)&&u[g[w]]>u[w]&&(w=g[w]),(w==="left"||w==="right")&&u[w]<m&&(w=u.top>=_||u.top>=u.bottom?"top":"bottom");const M=getComputedStyle(x).direction==="rtl",b=(w==="top"||w==="bottom")&&M&&E!=="center"?E==="start"?"end":"start":E;let d,l;w==="top"||w==="bottom"?(d=w==="bottom"?z.bottom+O:z.top-O-_,l=b==="start"?z.left:b==="end"?z.right-m:z.left+z.width/2-m/2,l=Math.min(Math.max(8,l),c-8-m)):(l=w==="right"?z.right+O:z.left-O-m,d=b==="start"?z.top:b==="end"?z.bottom-_:z.top+z.height/2-_/2,d=Math.min(Math.max(8,d),Math.max(8,f-8-_))),p.style.top=`${Math.round(d)}px`,p.style.left=`${Math.round(l)}px`,p.dataset.side=w}const sy=`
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
`;function ay({items:p,expanded:x,defaultExpanded:A,onExpandedChange:E,selected:O,defaultSelected:I=null,onSelect:z,guides:c=!0,emptyText:f="Empty","aria-label":m,"aria-labelledby":_,className:u}){var X;const g=R.useId(),w=R.useRef(null),M=R.useRef(new Map),{roots:b,byId:d}=R.useMemo(()=>ry(p),[p]),[l,o]=R.useState(()=>Array.isArray(A)?A:[]),h=x!==void 0?Array.isArray(x)?x:[]:l,v=R.useMemo(()=>new Set(h.map(String)),[h]),[T,S]=R.useState(I),C=O!==void 0?O:T,[y,D]=R.useState(null),$=R.useRef(new Set),q=R.useMemo(()=>{const ie=[],H=J=>{for(const Y of J)ie.push(Y),Y.kids&&v.has(Y.id)&&H(Y.kids)};return H(b),ie},[b,v]),V=q.filter(ie=>!ie.node.disabled),B=(ie,H)=>{if(v.has(ie)===H)return;const J=H?[...h,ie]:h.filter(Y=>String(Y)!==ie);x===void 0&&o(J),E==null||E(J)},G=ie=>{const H=ie.filter(Y=>!v.has(Y));if(!H.length)return;const J=[...h,...H];x===void 0&&o(J),E==null||E(J)},Q=ie=>{ie.node.disabled||(O===void 0&&S(ie.id),z==null||z(ie.id,ie.node))},te=ie=>{var H;ie&&((H=M.current.get(ie))==null||H.focus())},le=(X=V.find(ie=>ie.id===y)??V.find(ie=>ie.id===C)??V[0])==null?void 0:X.id;R.useEffect(()=>{var Y,P;const ie=document.activeElement;if(!ie||!((Y=w.current)!=null&&Y.contains(ie))||ie.getAttribute("role")!=="treeitem")return;let H=ie.dataset.id;const J=new Set(q.map(N=>N.id));if(!(H&&J.has(H))){for(;H&&!J.has(H);)H=(P=d.get(H))==null?void 0:P.parent;H&&te(H)}},[q,d]);const K=R.useRef({text:"",at:0}),k=(ie,H)=>{const J=Date.now(),Y=K.current;Y.text=J-Y.at>700?ie:Y.text+ie,Y.at=J;const P=Y.text.toLocaleLowerCase(),N=[...P].every(se=>se===P[0]),ce=N?P[0]:P,Z=N?H+1:H;for(let se=0;se<V.length;se++){const fe=V[(Z+se+V.length)%V.length];if(String(fe.node.label??"").trimStart().toLocaleLowerCase().startsWith(ce))return te(fe.id)}},L=ie=>{var fe,W,ne,ae,be;const H=ie.target;if(H.getAttribute("role")!=="treeitem"||ie.ctrlKey||ie.metaKey||ie.altKey)return;const J=d.get(H.dataset.id??"");if(!J)return;const Y=V.indexOf(J),P=w.current?getComputedStyle(w.current).direction==="rtl":!1,N=P?"ArrowLeft":"ArrowRight",ce=P?"ArrowRight":"ArrowLeft",Z=J.kids!==null&&v.has(J.id);let se=!0;switch(ie.key){case"ArrowDown":te((fe=V[Y+1])==null?void 0:fe.id);break;case"ArrowUp":te(Y>0?V[Y-1].id:void 0);break;case"Home":te((W=V[0])==null?void 0:W.id);break;case"End":te((ne=V[V.length-1])==null?void 0:ne.id);break;case N:J.kids&&!J.node.disabled&&(Z?te((ae=J.kids.find(ve=>!ve.node.disabled))==null?void 0:ae.id):B(J.id,!0));break;case ce:Z?B(J.id,!1):te(J.parent??void 0);break;case"Enter":Q(J),J.kids&&!J.node.disabled&&B(J.id,!Z);break;case" ":Q(J);break;case"*":{const ve=J.parent?((be=d.get(J.parent))==null?void 0:be.kids)??[]:b;G(ve.filter(Ee=>Ee.kids&&!Ee.node.disabled).map(Ee=>Ee.id));break}default:ie.key.length===1&&/\S/.test(ie.key)?k(ie.key,Y):se=!1}se&&ie.preventDefault()},F=ie=>ie.map(H=>{const J=H.kids!==null,Y=J&&v.has(H.id);Y&&$.current.add(H.id);const P=!!H.node.disabled,N=`${g}-l${H.n}`,ce=`${g}-m${H.n}`,Z=Y&&H.node.openIcon!=null?H.node.openIcon:H.node.icon;return a.jsxs("li",{ref:se=>{se?M.current.set(H.id,se):M.current.delete(H.id)},role:"treeitem",className:"ui-tvc__item","data-id":H.id,"aria-level":H.depth+1,"aria-posinset":H.pos,"aria-setsize":H.size,"aria-expanded":J?Y:void 0,"aria-selected":H.id===C,"aria-disabled":P||void 0,"aria-labelledby":N,"aria-describedby":H.node.meta!=null?ce:void 0,tabIndex:H.id===le?0:-1,onFocus:se=>{se.target===se.currentTarget&&D(H.id)},children:[a.jsxs("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":H.depth},onMouseDown:P?se=>se.preventDefault():void 0,onClick:()=>{P||(Q(H),J&&B(H.id,!Y))},children:[a.jsx("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:J?se=>{se.stopPropagation(),P||B(H.id,!Y)}:void 0,children:J&&a.jsx(ny,{})}),Z!=null&&a.jsx("span",{className:"ui-tvc__icon","aria-hidden":"true",children:Z}),a.jsx("span",{className:"ui-tvc__label",id:N,dir:"auto",title:H.node.label,children:H.node.label}),H.node.meta!=null&&a.jsx("span",{className:"ui-tvc__meta",id:ce,dir:"auto",children:H.node.meta})]}),J&&a.jsx("div",{className:"ui-tvc__fold","data-open":Y||void 0,children:a.jsx("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":H.depth+1},children:(Y||$.current.has(H.id))&&(H.kids.length?F(H.kids):a.jsx("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":H.depth+1},children:f}))})})]},H.id)});return a.jsxs("ul",{ref:w,role:"tree","aria-label":m,"aria-labelledby":_,className:["ui-tvc",u].filter(Boolean).join(" "),"data-guides":c||void 0,onKeyDown:L,children:[a.jsx("style",{href:"ui-tree-view-clean",precedence:"default",children:oy}),F(b)]})}function ry(p){const x=new Map;let A=0;const E=(O,I,z)=>{const c=[];for(const f of Array.isArray(O)?O:[]){if(!f||f.id==null)continue;const m=String(f.id);if(x.has(m))continue;const _={node:f,id:m,n:A++,depth:I,parent:z,pos:0,size:0,kids:null};x.set(m,_),c.push(_)}return c.forEach((f,m)=>{f.pos=m+1,f.size=c.length,f.kids=Array.isArray(f.node.children)?E(f.node.children,I+1,f.id):null}),c};return{roots:E(p,0,null),byId:x}}const ny=()=>a.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:a.jsx("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),oy=`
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
`,ly=({rpc:p,hostInfo:x,activeRootId:A,onSelectRoot:E,onOpenSearch:O,selectedJumpPath:I})=>{const z=(x==null?void 0:x.roots)||[],c=z.find(k=>k.id===A)||z[0],[f,m]=R.useState({}),[_,u]=R.useState([]),[g,w]=R.useState("."),[M,b]=R.useState(null),[d,l]=R.useState(""),[o,h]=R.useState(null),[v,T]=R.useState(""),[S,C]=R.useState(!0),[y,D]=R.useState(!0),$=R.useRef(null),q=async k=>{if(!(!p||!c))try{const L=await p.call("fs.list",{root_id:c.id,path:k});m(F=>({...F,[k]:L.entries||[]}))}catch{}};R.useEffect(()=>{m({}),u([]),w("."),b(null),l(""),p&&c&&q(".")},[p,c==null?void 0:c.id]);const V=async k=>{if(!(!p||!c)){l("");try{const L=await p.call("fs.read",{root_id:c.id,path:k});b(L)}catch(L){b(null),l(L.message||"Failed to read file")}}};R.useEffect(()=>{if(!(!I||!c))if(I.isDir)w(I.path),u(k=>k.includes(I.path)?k:[...k,I.path]),q(I.path);else{const k=I.path.includes("/")?I.path.slice(0,I.path.lastIndexOf("/")):".";w(k),V(I.path)}},[I]);const B=async k=>{if(k.preventDefault(),!p||!c||!o||!v.trim())return;const F=(g==="."?"":g+"/")+v.trim().replace(/^\/+/,"");o==="dir"?await p.call("fs.mkdir",{root_id:c.id,path:F}):(await p.call("fs.write",{root_id:c.id,path:F,content:"",encoding:"utf8"}),await V(F)),h(null),T(""),await q(g)},G=async k=>{if(!p||!c||!k||k.length===0)return;const L=k[0],F=await L.arrayBuffer(),X=new Uint8Array(F);let ie="";for(let J=0;J<X.length;J++)ie+=String.fromCharCode(X[J]);const H=g==="."?"":g+"/";await p.call("fs.write",{root_id:c.id,path:H+L.name,content:btoa(ie),encoding:"base64"}),await q(g)},Q=R.useMemo(()=>{const k=L=>(f[L]||[]).map(X=>X.is_dir?{id:X.path,label:X.name,icon:a.jsx(id,{size:14,style:{color:"var(--accent)"}}),openIcon:a.jsx(H0,{size:14,style:{color:"var(--accent)"}}),children:k(X.path)}:{id:X.path,label:X.name,icon:X.sensitive?a.jsx(ad,{size:13,style:{color:"var(--warn)"}}):a.jsx(sr,{size:13})});return k(".")},[f]);if(!c)return a.jsx("div",{className:"page-scroll",children:a.jsx(on,{tall:!0,title:"No workspace roots configured",text:"Authorize a project folder in Host & Roots to browse files, edit code, and inspect Git diffs."})});const te=c.mode==="rw",le=z.map(k=>({value:k.id,label:k.name,description:`${k.mode.toUpperCase()} · ${k.path}`})),K=100-(S?22:0)-(y?26:0);return a.jsx("div",{className:"workbench-split",children:a.jsxs(ig,{direction:"horizontal",children:[S&&a.jsxs(a.Fragment,{children:[a.jsx(rn,{defaultSize:22,minSize:15,maxSize:38,collapsible:!0,style:{overflow:"hidden"},children:a.jsxs("div",{className:"tree-pane",children:[a.jsxs("div",{className:"tree-header",children:[a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[a.jsx("div",{style:{flex:1,minWidth:0},children:a.jsx(Ci,{size:"sm","aria-label":"Workspace root",options:le,value:c.id,onChange:k=>E(k)})}),a.jsx(at,{tone:te?"success":"warning",children:c.mode.toUpperCase()})]}),a.jsx("div",{className:"mono",style:{fontSize:11,color:"var(--muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:c.path,children:c.path}),a.jsxs("div",{style:{display:"flex",gap:4},children:[a.jsxs(tt,{variant:"secondary",size:"sm",style:{flex:1},icon:a.jsx(nn,{size:12}),onClick:O,children:["Search ",a.jsx("span",{className:"mono",style:{fontSize:10.5,opacity:.7},children:"⌘K"})]}),a.jsx(St,{content:"New file",children:a.jsx(tt,{variant:"ghost",size:"sm",icon:a.jsx(F1,{size:13}),disabled:!te,"aria-label":"New file",onClick:()=>h("file")})}),a.jsx(St,{content:"New folder",children:a.jsx(tt,{variant:"ghost",size:"sm",icon:a.jsx(U0,{size:13}),disabled:!te,"aria-label":"New folder",onClick:()=>h("dir")})}),a.jsx(St,{content:"Upload file",children:a.jsx(tt,{variant:"ghost",size:"sm",icon:a.jsx(Lb,{size:13}),disabled:!te,"aria-label":"Upload file",onClick:()=>{var k;return(k=$.current)==null?void 0:k.click()}})}),a.jsx(St,{content:"Refresh tree",children:a.jsx(tt,{variant:"ghost",size:"sm",icon:a.jsx(Xo,{size:12}),"aria-label":"Refresh tree",onClick:()=>q(g)})}),a.jsx("input",{ref:$,type:"file",style:{display:"none"},onChange:k=>G(k.target.files)})]}),o&&a.jsxs("form",{onSubmit:B,style:{display:"flex",gap:4},children:[a.jsx("input",{className:"input mono",autoFocus:!0,placeholder:o==="dir"?"folder-name":"file.ts",value:v,onChange:k=>T(k.target.value),style:{flex:1,height:26,fontSize:12}}),a.jsx(tt,{variant:"primary",size:"sm",type:"submit",children:"Add"})]})]}),a.jsx("div",{className:"tree-scroll",children:Q.length===0?a.jsx(on,{bare:!0,title:"Empty directory",text:"No files visible in this root."}):a.jsx(ay,{"aria-label":"Workspace files",items:Q,expanded:_,onExpandedChange:k=>{u(k),k.forEach(L=>{f[L]||q(L)})},selected:(M==null?void 0:M.path)??null,onSelect:(k,L)=>{L.children!==void 0?(w(k),f[k]||q(k)):V(k)},emptyText:"Loading…"})})]})}),a.jsx(Yu,{withHandle:!0,"aria-label":"Resize workspace files sidebar"})]}),a.jsx(rn,{defaultSize:K,minSize:30,style:{overflow:"hidden"},children:a.jsx(Ix,{rpc:p,rootId:c.id,file:M,errorMsg:d,onSaved:k=>b(k),filesOpen:S,onToggleFiles:()=>C(k=>!k),gitOpen:y,onToggleGit:()=>D(k=>!k)})}),y&&a.jsxs(a.Fragment,{children:[a.jsx(Yu,{withHandle:!0,"aria-label":"Resize git panel"}),a.jsx(rn,{defaultSize:26,minSize:18,maxSize:42,collapsible:!0,style:{overflow:"hidden"},children:a.jsx(Vx,{rpc:p,rootId:c.id,subPath:g})})]})]},`${S?"f":""}-${y?"g":""}`)})},Jm=p=>typeof p=="number"&&Number.isFinite(p),e0=()=>{var p;return typeof window<"u"&&!!((p=window.matchMedia)!=null&&p.call(window,"(prefers-reduced-motion: reduce)").matches)},cy=p=>1-(1-p)**4,ag=p=>Math.abs(p)>=1e6?new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}).format(p):new Intl.NumberFormat("en-US",{maximumFractionDigits:Math.abs(p)<10?2:0}).format(p),t0=p=>`${new Intl.NumberFormat("en-US",{maximumFractionDigits:p>=100?0:p<1?2:1}).format(p)}%`,Lu=(p,x,A=ag)=>{try{const E=p(x);return E==null||E===""?A(x):String(E)}catch{return A(x)}};function uy(p,x=720){const[A,E]=R.useState(()=>p===null||e0()?p:0),O=R.useRef(A??0),I=R.useRef(A);return I.current=A,R.useEffect(()=>{if(p===null||e0())return E(p);if(O.current=I.current??0,O.current===p)return;const z=performance.now();let c=0;const f=m=>{const _=Math.min(1,(m-z)/x);E(O.current+(p-O.current)*cy(_)),_<1&&(c=requestAnimationFrame(f))};return c=requestAnimationFrame(f),()=>cancelAnimationFrame(c)},[p,x]),A}const dy=({up:p})=>a.jsx("svg",{width:"8",height:"8",viewBox:"0 0 8 8","aria-hidden":"true",style:p?void 0:{transform:"scaleY(-1)"},children:a.jsx("path",{d:"M4 1.2 7.2 6.4H.8L4 1.2Z",fill:"currentColor"})});function zu({label:p,value:x,format:A=ag,change:E,changeFormat:O=t0,changeLabel:I,lowerIsBetter:z=!1,icon:c,chart:f,layout:m="stacked",footer:_,loading:u=!1,href:g,onClick:w,hitProps:M,action:b,selected:d,className:l,style:o}){const h=Jm(x)?x:null,v=uy(u?null:h),T=h!==null?Lu(A,v??h):typeof x!="string"||x===""?"—":x,S=h!==null?Lu(A,h):T,C=Jm(E),y=C?E>0?"up":E<0?"down":"flat":null,D=y==="flat"||y===null?null:y==="up"!==z,$=C?Lu(O,Math.abs(E),t0):"",q=C?y==="flat"?`unchanged ${I??""}`:`${y==="up"?"up":"down"} ${$} ${I??""}`:"",V=g?"a":w?"button":null;return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-stat-card-clean",precedence:"default",children:hy}),a.jsxs("section",{className:["ui-statc",l].filter(Boolean).join(" "),"data-layout":m,"data-link":V?"":void 0,"data-loading":u||void 0,"data-dim":d===!1||void 0,style:o,"aria-busy":u||void 0,children:[V&&a.jsx(V,{className:"ui-statc__hit",...M,...g?{href:g}:{type:"button",onClick:w},"aria-label":`${p}: ${u?"loading":`${S}${q?`, ${q}`:""}`}`}),a.jsxs("div",{className:"ui-statc__body",children:[a.jsxs("div",{className:"ui-statc__text",children:[b&&a.jsx("div",{className:"ui-statc__action",children:b}),a.jsxs("p",{className:"ui-statc__label",title:p,dir:"auto",children:[c&&a.jsx("span",{className:"ui-statc__icon","aria-hidden":"true",children:c}),a.jsx("span",{children:p})]}),u?a.jsxs(a.Fragment,{children:[a.jsx("p",{className:"ui-statc__value",children:a.jsx("span",{className:"ui-statc__skel ui-statc__skel--value"})}),(E!==void 0||I)&&a.jsx("p",{className:"ui-statc__meta",children:a.jsx("span",{className:"ui-statc__skel ui-statc__skel--change"})})]}):a.jsxs(a.Fragment,{children:[a.jsxs("p",{className:"ui-statc__value",children:[a.jsx("span",{"aria-hidden":h!==null||void 0,children:T}),h!==null&&a.jsx("span",{className:"ui-statc__sr",children:S})]}),(C||I)&&a.jsxs("p",{className:"ui-statc__meta",children:[C&&a.jsxs("span",{className:"ui-statc__change","data-good":D===null?void 0:D?"":"no",children:[y!=="flat"&&a.jsx(dy,{up:y==="up"}),a.jsx("span",{"aria-hidden":"true",children:$}),a.jsx("span",{className:"ui-statc__sr",children:q})]}),I&&a.jsx("span",{className:"ui-statc__vs",title:I,dir:"auto","aria-hidden":C||void 0,children:I})]})]})]}),(f||u)&&a.jsx("div",{className:"ui-statc__chart",children:u?a.jsx("span",{className:"ui-statc__skel ui-statc__skel--chart"}):f})]}),_&&a.jsx("div",{className:"ui-statc__footer",dir:"auto",children:_})]})]})}const hy=`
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
`;function Xu({label:p,description:x,placement:A="start",size:E="md",className:O,id:I,disabled:z,ref:c,"aria-describedby":f,...m}){const _=R.useId(),u=I??`${_}-input`,g=`${_}-desc`;return a.jsxs("div",{className:["ui-swc",O].filter(Boolean).join(" "),"data-placement":A==="end"?"end":"start","data-size":E==="sm"?"sm":"md","data-disabled":z||void 0,children:[a.jsx("style",{href:"ui-switch-clean",precedence:"default",children:fy}),a.jsxs("label",{className:"ui-swc__row",htmlFor:u,children:[a.jsxs("span",{className:"ui-swc__control",children:[a.jsx("input",{...m,ref:c,id:u,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:z,"aria-describedby":[f,x?g:null].filter(Boolean).join(" ")||void 0}),a.jsx("span",{className:"ui-swc__track","aria-hidden":"true",children:a.jsx("span",{className:"ui-swc__thumb"})})]}),(p!=null||x!=null)&&a.jsxs("span",{className:"ui-swc__text",children:[p!=null&&a.jsx("span",{className:"ui-swc__label",children:p}),x!=null&&a.jsx("span",{className:"ui-swc__desc",id:g,children:x})]})]})]})}const fy=`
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
`,i0=["var(--aui-blue, #0190fe)","var(--aui-purple, #a651f0)","var(--aui-teal, #13b3a0)","var(--aui-amber, #e8b000)","var(--aui-pink, #ee3e9e)","var(--aui-green, #5fc88a)"],Po=p=>typeof p=="number"&&Number.isFinite(p),py=()=>{var p;return typeof window<"u"&&!!((p=window.matchMedia)!=null&&p.call(window,"(prefers-reduced-motion: reduce)").matches)},my=p=>1-(1-p)**4,Zu=p=>{const x=Math.abs(p);return x>=1e12?`${+(p/1e12).toFixed(x>=1e13?0:1)}T`:x>=1e9?`${+(p/1e9).toFixed(x>=1e10?0:1)}B`:x>=1e6?`${+(p/1e6).toFixed(x>=1e7?0:1)}M`:x>=1e3?`${+(p/1e3).toFixed(x>=1e4?0:1)}k`:x>0&&x<1?`${+p.toPrecision(2)}`:`${Math.round(p)}`},s0=(p,x)=>{try{const A=p(x);return A==null||A===""?Zu(x):String(A)}catch{return Zu(x)}};function Ho(p){if(!Po(p)||p<=0)return 1;const x=p/2,A=10**Math.floor(Math.log10(x));return([1,1.5,2,2.5,3,4,5,6,8,10].find(O=>O*A>=x)??10)*A*2}function gy(p,x){const A=x-p||Math.abs(x)||1;let E=p-A*.2;const O=x+A*.2;p>=0&&E<0&&(E=0);const I=(O-E)/2,z=10**Math.floor(Math.log10(I));for(const c of[1,1.5,2,2.5,3,4,5,6,8,10,15,20]){const f=c*z,m=Math.floor(E/f)*f;if(m+2*f>=O)return[m,m+2*f]}return[E,O]}function _y(p,x,A=640){const E=R.useRef(null),O=R.useRef(null),I=R.useRef(null),[z,c]=R.useState({key:x,t:1});I.current!==x&&(O.current=I.current===null?null:E.current,I.current=x),R.useEffect(()=>{if(!O.current||py())return c({key:x,t:1});const u=performance.now();let g=0;const w=M=>{const b=Math.min(1,(M-u)/A);c({key:x,t:my(b)}),b<1&&(g=requestAnimationFrame(w))};return g=requestAnimationFrame(w),()=>cancelAnimationFrame(g)},[x,A]);const f=z.key===x?z.t:O.current?0:1,m=O.current,_=f>=1||!m?p:{zero:m.zero+(p.zero-m.zero)*f,ys:p.ys.map((u,g)=>u.map((w,M)=>{if(w===null)return null;const b=m.ys[g],d=b&&b.length>1&&u.length>1?Math.round(M/(u.length-1)*(b.length-1)):0,l=(b==null?void 0:b[d])??m.zero;return l+(w-l)*f}))};return E.current=_,_}function a0({labels:p=[],tooltipLabels:x,series:A=[],variant:E="line",format:O=Zu,axisFormat:I,height:z,axis:c,tooltip:f=!0,zero:m=!0,index:_,onIndexChange:u,defaultIndex:g,label:w="Chart",emptyText:M="No data yet",fill:b,className:d}){const l=R.useId().replace(/:/g,""),o=E==="sparkline",h=E==="bar",v=c===void 0?!o:c===!0,T=c===void 0?!o:c===!0||c==="x",S=o||!T&&!v,C=p.length,y=oe=>s0(O,oe),D=oe=>s0(I??O,oe),$=R.useMemo(()=>A.map(oe=>Array.from({length:C},(Se,pe)=>{var Ce;return Po((Ce=oe.values)==null?void 0:Ce[pe])?oe.values[pe]:null})),[A,C]),q=R.useMemo(()=>{let oe=0;return A.map(Se=>Se.color||(Se.previous?"var(--ui-trc-soft)":i0[oe++%i0.length]))},[A]),V=$.flat().filter(Po),B=V.length===0||!o&&V.every(oe=>oe===0),G=Math.max(0,...V),Q=Math.min(0,...V),te=G>0&&Q<0?Math.max(Ho(G),Ho(-Q)):0,le=V.length?Math.min(...V):0,K=V.length?Math.max(...V):1,k=!m&&!h&&!o&&V.length>0?gy(le,K):null,L=k?k[1]:te||(G>0||Q===0?Ho(G):0),F=k?k[0]:te?-te:Q<0?-Ho(-Q):0,X=oe=>o?K===le?50:10+(K-oe)/(K-le)*80:(L-oe)/(L-F)*100,ie=oe=>h?(oe+.5)/Math.max(1,C)*100:C>1?oe/(C-1)*100:50,H={ys:$.map(oe=>oe.map(Se=>Se===null?null:X(Se))),zero:o?100:Math.min(100,Math.max(0,X(0)))},J=JSON.stringify([E,C,$,L,F]),Y=_y(H,J),P=oe=>oe==null||!Po(oe)||C===0?null:Math.min(C-1,Math.max(0,Math.round(oe))),[N,ce]=R.useState(null),Z=_!==void 0,se=oe=>{Z||ce(oe),oe!==(Z?P(_):N)&&(u==null||u(oe))},fe=B?null:Z?P(_):N??P(g),[W,ne]=R.useState(fe??0);fe!==null&&fe!==W&&ne(fe);const ae=Math.min(W,Math.max(0,C-1)),be=oe=>{const Se=oe.currentTarget.getBoundingClientRect(),pe=Math.min(1,Math.max(0,(oe.clientX-Se.left)/(Se.width||1)));return P(h?Math.min(C-1,Math.floor(pe*C)):pe*(C-1))},ve=oe=>{if(C===0||B)return;const Se=fe??(oe.key==="ArrowLeft"?C:-1);if(oe.key==="ArrowRight")se(Math.min(C-1,Se+1));else if(oe.key==="ArrowLeft")se(Math.max(0,Se-1));else if(oe.key==="Home")se(0);else if(oe.key==="End")se(C-1);else if(oe.key==="Escape")se(null);else return;oe.preventDefault()},Ee=Y.ys.map(oe=>{const Se=[];oe.forEach((Ae,je)=>{Ae!==null&&((je===0||oe[je-1]===null||!Se.length)&&Se.push([]),Se[Se.length-1].push([ie(je),Ae]))});const pe=Se.map(Ae=>Ae.map(([je,Ye],lt)=>`${lt?"L":"M"}${je.toFixed(2)},${Ye.toFixed(2)}`).join("")).join(""),Ce=Se.filter(Ae=>Ae.length>1).map(Ae=>`${Ae.map(([je,Ye],lt)=>`${lt?"L":"M"}${je.toFixed(2)},${Ye.toFixed(2)}`).join("")}L${Ae[Ae.length-1][0].toFixed(2)},${Y.zero.toFixed(2)}L${Ae[0][0].toFixed(2)},${Y.zero.toFixed(2)}Z`).join(""),Ne=Se.filter(Ae=>Ae.length===1).map(Ae=>Ae[0]);return{line:pe,area:Ce,lone:Ne}}),Ue=100/Math.max(1,C),Ie=`min(${Ue*(C>24?.72:C>12?.62:.5)/Math.max(1,A.length)}%, 28px)`,Fe=A.map((oe,Se)=>({label:oe.label,previous:!!oe.previous,color:q[Se],key:Se,value:$[Se][ae]??null})).sort((oe,Se)=>Number(oe.previous)-Number(Se.previous)||(Se.value??-1/0)-(oe.value??-1/0)),Re=Fe.find(oe=>!oe.previous&&oe.value!==null)??Fe.find(oe=>oe.value!==null),ke=ie(ae)>50,Be=R.useRef(null),ut=R.useRef(null),rt=R.useRef(null),[st,mt]=R.useState(0);R.useLayoutEffect(()=>{const oe=Be.current,Se=ut.current,pe=rt.current;if(!oe||!Se||!pe)return;const Ce=oe.getBoundingClientRect(),Ne=Se.getBoundingClientRect(),Ae=pe.offsetWidth,je=Ne.left+ie(ae)/100*Ne.width,Ye=S?8:14,lt=ke?je-Ye-Ae:je+Ye,we=Ce.left+(S?0:4),Te=Ce.right-(S?0:4)-Ae,Pe=Math.round(lt<we?we-lt:lt>Te?Math.max(we,Te)-lt:0);Pe!==st&&mt(Pe)});const _t=[0,Math.round(C/2-.5),C-1].filter((oe,Se,pe)=>oe>=0&&pe.indexOf(oe)===Se),Ke=(x??p)[ae]??p[ae]??"",jt=fe!==null||void 0;return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-trend-chart-clean",precedence:"default",children:vy}),a.jsxs("div",{className:["ui-trc",d].filter(Boolean).join(" "),"data-variant":E,"data-axis":v?"both":T?"x":void 0,style:z?{"--ui-trc-h":`${Math.max(16,z)}px`}:void 0,ref:Be,children:[v&&a.jsx("div",{className:"ui-trc__yaxis","aria-hidden":"true",children:!B&&a.jsxs(a.Fragment,{children:[a.jsx("span",{children:D(L)}),a.jsx("span",{children:D((L+F)/2)}),a.jsx("span",{children:D(F)})]})}),a.jsxs("div",{className:"ui-trc__plot",tabIndex:B?void 0:0,role:"group","aria-label":B?`${w} – ${M}`:`${w} – use the arrow keys to read the values`,"data-empty":B||void 0,ref:ut,onPointerMove:oe=>se(be(oe)),onPointerDown:oe=>se(be(oe)),onPointerLeave:oe=>oe.pointerType==="mouse"&&se(null),onBlur:()=>se(null),onKeyDown:ve,children:[!o&&(T||v)&&a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"ui-trc__grid",style:{top:"0%"}}),a.jsx("span",{className:"ui-trc__grid",style:{top:"50%"}}),a.jsx("span",{className:"ui-trc__grid",style:{top:"100%"}})]}),!o&&F<0&&L>0&&a.jsx("span",{className:"ui-trc__grid","data-zero":"",style:{top:`${Y.zero}%`}}),B&&a.jsx("p",{className:"ui-trc__empty",title:M,children:M}),h?a.jsx("div",{className:"ui-trc__bars","aria-hidden":"true",children:Y.ys.map((oe,Se)=>oe.map((pe,Ce)=>pe===null?null:a.jsx("span",{className:"ui-trc__bar","data-previous":A[Se].previous||void 0,"data-neg":pe>Y.zero||void 0,"data-dim":fe!==null&&fe!==Ce||void 0,style:{left:`calc(${(Ce+.5)*Ue}% + ${Se-A.length/2} * ${Ie} + 1px)`,width:`calc(${Ie} - 2px)`,top:`${Math.min(pe,Y.zero)}%`,height:`${Math.abs(Y.zero-pe)}%`,background:q[Se],animationDelay:`${Math.min(Ce,30)*18}ms`}},`${Se}-${Ce}`)))}):a.jsxs("svg",{className:"ui-trc__lines",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:[(E==="area"||o)&&a.jsx("defs",{children:A.map((oe,Se)=>a.jsxs("linearGradient",{id:`${l}-f${Se}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[a.jsx("stop",{offset:"0",stopColor:q[Se],stopOpacity:(b==null?void 0:b.opacity)??(o?.16:.2)}),a.jsx("stop",{offset:Math.min(1,Math.max(.05,(b==null?void 0:b.fade)??1)),stopColor:q[Se],stopOpacity:"0"})]},Se))}),(E==="area"||o)&&A.map((oe,Se)=>oe.previous?null:a.jsx("path",{className:"ui-trc__fill",d:Ee[Se].area,fill:`url(#${l}-f${Se})`},`a${Se}`)),A.map((oe,Se)=>a.jsx("path",{className:"ui-trc__line","data-previous":oe.previous||void 0,d:Ee[Se].line,stroke:q[Se],vectorEffect:"non-scaling-stroke"},Se))]}),!h&&Ee.flatMap((oe,Se)=>oe.lone.map(([pe,Ce])=>a.jsx("span",{className:"ui-trc__point",style:{left:`${pe}%`,top:`${Ce}%`,background:q[Se]},"aria-hidden":"true"},`p${Se}-${pe}`))),!h&&a.jsxs("div",{className:"ui-trc__marker","data-open":jt,"aria-hidden":"true",children:[!o&&a.jsx("span",{className:"ui-trc__guide",style:{left:`${ie(ae)}%`}}),A.map((oe,Se)=>Y.ys[Se][ae]==null?null:a.jsx("span",{className:"ui-trc__dot","data-previous":oe.previous||void 0,style:{left:`${ie(ae)}%`,top:`${Y.ys[Se][ae]}%`,background:q[Se]}},Se))]}),f?S?a.jsxs("div",{className:"ui-trc__tag","data-open":jt,"data-side":ke?"left":"right",ref:rt,style:{left:`${ie(ae)}%`,top:`${Re&&Y.ys[Re.key][ae]!=null?Y.ys[Re.key][ae]:50}%`,"--ui-trc-nudge":`${st}px`},role:"status","aria-live":"polite",children:[Re&&Re.value!==null&&a.jsx("b",{children:y(Re.value)}),a.jsx("span",{dir:"auto",children:Ke})]}):a.jsxs("div",{className:"ui-trc__tooltip","data-open":jt,"data-side":ke?"left":"right",ref:rt,style:{left:`${ie(ae)}%`,"--ui-trc-nudge":`${st}px`},role:"status","aria-live":"polite",children:[a.jsx("p",{className:"ui-trc__date",dir:"auto",children:Ke}),a.jsx("ul",{children:Fe.map(oe=>a.jsxs("li",{children:[a.jsx("span",{className:"ui-trc__swatch","data-previous":oe.previous||void 0,style:{"--ui-trc-c":oe.color}}),a.jsx("span",{className:"ui-trc__label",dir:"auto",children:oe.label}),a.jsx("span",{className:"ui-trc__num",children:oe.value===null?"—":y(oe.value)})]},oe.key))})]}):null]}),T&&a.jsx("div",{className:"ui-trc__xaxis","aria-hidden":"true",children:_t.map(oe=>a.jsx("span",{style:{left:`${ie(oe)}%`},"data-edge":!h&&C>1?oe===0?"start":oe===C-1?"end":void 0:void 0,"data-mid":oe!==0&&oe!==C-1||void 0,children:p[oe]},oe))})]})]})}const vy=`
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
`,by=({rpc:p,hostInfo:x,telemetry:A,telemetryHistory:E,onHostUpdated:O})=>{var V,B;const[I,z]=R.useState(""),[c,f]=R.useState(""),[m,_]=R.useState(((V=x==null?void 0:x.scopes[0])==null?void 0:V.name)||"wsl"),[u,g]=R.useState("ro"),[w,M]=R.useState(!1),[b,d]=R.useState(""),[l,o]=R.useState(!1),h=async G=>{if(G.preventDefault(),!(!p||!I.trim())){o(!0),d("");try{const Q=await p.call("roots.upsert",{path:I.trim(),name:c.trim(),scope:m,mode:u,allow_sensitive:w});x&&O({...x,roots:Q.roots}),z(""),f("")}catch(Q){d(Q.message||"Failed to add workspace root")}finally{o(!1)}}},v=async G=>{if(!p||!x)return;const Q=G.mode==="rw"?"ro":"rw",te=await p.call("roots.upsert",{...G,mode:Q});O({...x,roots:te.roots})},T=async G=>{if(!p||!x)return;const Q=await p.call("roots.remove",{id:G});O({...x,roots:Q.roots})},S=async G=>{if(!p||!x)return;const Q=await p.call("host.set_policy",{allow_pty:G});O(Q)},C=(B=A==null?void 0:A.gpus)==null?void 0:B[0],y=E.length>0?E.map(G=>G.label):["now"],D=E.length>0?E.map(G=>G.cpu):[(A==null?void 0:A.cpu_pct)??0],$=E.length>0?E.map(G=>G.vram):[0],q=A&&A.mem_total_mb>0?Math.round(A.mem_used_mb/A.mem_total_mb*100):0;return a.jsx("div",{className:"page-scroll",children:a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:14},children:[a.jsx(zu,{label:"Host CPU Load",icon:a.jsx(O0,{size:15}),loading:!A,value:A?`${A.cpu_pct.toFixed(1)}%`:"0%",footer:a.jsx("span",{className:"mono",style:{fontSize:11.5,color:"var(--muted)"},children:x?`${x.os}/${x.arch}`:"Connecting…"}),chart:E.length>=2?a.jsx(a0,{variant:"sparkline",labels:y,series:[{label:"CPU %",values:D}]}):void 0}),a.jsx(zu,{label:"System Memory",icon:a.jsx(ob,{size:15}),loading:!A,value:A?`${q}%`:"0%",footer:a.jsx("span",{className:"mono tabular",style:{fontSize:11.5,color:"var(--muted)"},children:A?`${A.mem_used_mb} / ${A.mem_total_mb} MiB`:"Sampling…"})}),C&&a.jsx(zu,{label:C.name.replace("NVIDIA GeForce ",""),icon:a.jsx(C1,{size:15}),value:`${C.vram_used_mb} MiB`,footer:a.jsxs("span",{className:"mono tabular",style:{fontSize:11.5,color:"var(--muted)"},children:["VRAM ",C.vram_used_mb,"/",C.vram_total_mb,"M · Util ",C.util_pct,"% · ",C.temp_c,"°C"]}),chart:E.length>=2?a.jsx(a0,{variant:"sparkline",labels:y,series:[{label:"VRAM %",values:$}]}):void 0})]}),a.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600},children:[a.jsx(W0,{size:16,style:{color:"var(--accent)"}}),"Host Security Policy & Scopes"]}),x&&a.jsxs(at,{tone:"neutral",children:[x.scopes.length," scopes"]})]}),a.jsx(Xu,{placement:"end",label:"Remote Web PTY",description:"Allow interactive bash / PowerShell terminals inside the browser drawer",checked:!!(x!=null&&x.allow_pty),onChange:G=>S(G.target.checked)}),a.jsx("div",{className:"scope-chips",children:((x==null?void 0:x.scopes)||[]).map(G=>a.jsxs(at,{tone:G.available?"info":"neutral",dot:G.available,children:["[",G.name,"] ",G.display_name," · ",G.home_dir]},G.name))})]}),a.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600},children:[a.jsx(sd,{size:16,style:{color:"var(--accent)"}}),"Authorized Workspace Roots"]}),a.jsxs("form",{onSubmit:h,style:{display:"grid",gridTemplateColumns:"minmax(180px, 2fr) minmax(120px, 1fr) 125px 100px auto",gap:8,alignItems:"end"},children:[a.jsx("input",{className:"input mono","aria-label":"Directory path",placeholder:"Directory path (/mnt/e/workspace or E:\\data)",value:I,onChange:G=>z(G.target.value)}),a.jsx("input",{className:"input","aria-label":"Label",placeholder:"Label (optional)",value:c,onChange:G=>f(G.target.value)}),a.jsx(Ci,{"aria-label":"Scope",options:((x==null?void 0:x.scopes)||[{name:"wsl",display_name:"WSL"}]).map(G=>({value:G.name,label:`[${G.name}]`})),value:m,onChange:G=>_(G)}),a.jsx(Ci,{"aria-label":"Access mode",options:[{value:"ro",label:"RO"},{value:"rw",label:"RW"}],value:u,onChange:G=>g(G)}),a.jsx(tt,{variant:"primary",type:"submit",loading:l,disabled:!I.trim(),icon:a.jsx(U0,{size:14}),children:"Add Root"})]}),a.jsx(Xu,{size:"sm",label:"Allow reading sensitive files (.env / keys) in this root",checked:w,onChange:G=>M(G.target.checked)}),b&&a.jsx("div",{children:a.jsx(at,{tone:"danger",children:b})}),a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Name"}),a.jsx("th",{children:"Scope"}),a.jsx("th",{children:"Primary Path"}),a.jsx("th",{children:"Counterpart Path"}),a.jsx("th",{children:"Mode"}),a.jsx("th",{children:"Actions"})]})}),a.jsx("tbody",{children:((x==null?void 0:x.roots)||[]).map(G=>a.jsxs("tr",{children:[a.jsx("td",{style:{fontWeight:550},children:G.name}),a.jsx("td",{children:a.jsxs(at,{tone:"neutral",children:["[",G.scope,"]"]})}),a.jsx("td",{className:"mono",children:G.path}),a.jsx("td",{className:"mono",style:{color:"var(--muted)"},children:G.alt_path||"—"}),a.jsx("td",{children:a.jsx(St,{content:"Click to toggle RW / RO",children:a.jsx("button",{type:"button",onClick:()=>v(G),style:{border:"none",background:"transparent",padding:0},children:a.jsx(at,{tone:G.mode==="rw"?"success":"warning",children:G.mode.toUpperCase()})})})}),a.jsx("td",{children:a.jsx(St,{content:"Remove root",children:a.jsx(tt,{variant:"destructive",size:"sm","aria-label":`Remove ${G.name}`,icon:a.jsx(X0,{size:13}),onClick:()=>T(G.id)})})})]},G.id))})]})]})]})})},Qr=[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],xy={low:1.6,medium:2.5,high:4},rg=[{key:"speed",label:"Speed"},{key:"quality",label:"Quality"},{key:"cost",label:"Cost"}],yy=p=>1-Math.pow(1-p,4),wy=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Uo=p=>Number.isFinite(p)?Math.max(0,Math.min(5,Math.round(p))):0,r0=p=>String(p).padStart(2,"0"),n0=p=>{const x=Math.max(0,p)/1e3;if(x<60)return`${x.toFixed(1)}s`;const A=Math.floor(x/60);return A<60?`${A}m ${r0(Math.floor(x%60))}s`:`${Math.floor(A/60)}h ${r0(A%60)}m`},o0=(p,x)=>{if(x>0&&x<.01)return"<$0.01";const A=Number.isInteger(x)?0:2;return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:A,maximumFractionDigits:A}).format(p)},l0=p=>p!==void 0&&Number.isFinite(p)?p:void 0,Sy=p=>{var x;return(((x=p.match(/[\p{L}\p{N}]/u))==null?void 0:x[0])??"").toUpperCase()};function Cy(p,x){const[A,E]=R.useState(p),O=R.useRef(p),I=JSON.stringify(p);return R.useEffect(()=>{const z=JSON.parse(I),c={...O.current};if(wy()||Object.keys(z).every(u=>c[u]===z[u])){O.current=z,E(z);return}const f=performance.now();let m=0;const _=u=>{const g=Math.min(1,(u-f)/x),w=yy(g),M={};for(const b in z)M[b]=(c[b]??z[b])+(z[b]-(c[b]??z[b]))*w;O.current=M,E(M),g<1&&(m=requestAnimationFrame(_))};return m=requestAnimationFrame(_),()=>cancelAnimationFrame(m)},[I,x]),A}function c0({id:p,children:x}){const A=R.useRef({id:p,node:x}),[E,O]=R.useState(p),[I,z]=R.useState(null);return E!==p&&(O(p),z(A.current)),A.current={id:p,node:x},R.useEffect(()=>{if(!I)return;const c=window.setTimeout(()=>z(null),260);return()=>window.clearTimeout(c)},[I]),a.jsxs("span",{className:"ui-mdpc__swap",children:[I&&a.jsx("span",{className:"ui-mdpc__swap-item","data-out":"","aria-hidden":"true",children:I.node},`out-${I.id}`),a.jsx("span",{className:"ui-mdpc__swap-item",dir:"auto",children:x},p)]})}const ln={stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round"},ky=()=>a.jsx("svg",{className:"ui-mdpc__chevron",width:"14",height:"14",viewBox:"0 0 12 12",fill:"none","aria-hidden":"true",children:a.jsx("path",{d:"m3 4.5 3 3 3-3",...ln})}),Ey=()=>a.jsx("svg",{className:"ui-mdpc__check",width:"16",height:"16",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:a.jsx("path",{d:"m3.4 7.3 2.4 2.4 4.8-5.2",...ln,strokeWidth:1.3})}),u0=()=>a.jsx("svg",{width:"16",height:"16",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:a.jsx("path",{d:"M5.3 10.6h3.4M5.8 12.3h2.4M7 1.7a3.9 3.9 0 0 0-2.3 7c.4.3.6.7.6 1.1v.1h3.4v-.1c0-.4.2-.8.6-1.1A3.9 3.9 0 0 0 7 1.7Z",...ln})}),jy=()=>a.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:[a.jsx("circle",{cx:"7",cy:"7",r:"5.3",...ln}),a.jsx("path",{d:"M1.9 7h10.2M7 1.7c1.4 1.5 2 3.3 2 5.3s-.6 3.8-2 5.3c-1.4-1.5-2-3.3-2-5.3s.6-3.8 2-5.3Z",...ln})]});function ng({model:p}){return a.jsx("span",{className:"ui-mdpc__glyph","aria-hidden":"true",children:p.icon??Sy(p.name)})}const Ty=R.memo(function({model:x,index:A,optionId:E,selected:O,active:I,lit:z,onPoint:c,onPick:f}){const m=x.speed!==void 0||x.quality!==void 0||x.cost!==void 0;return a.jsxs("div",{id:E,role:"option","aria-selected":O,"aria-label":`${x.name}${x.description?`, ${x.description}`:""}${m?`. Speed ${Uo(x.speed??0)}, quality ${Uo(x.quality??0)}, cost ${Uo(x.cost??0)} of 5`:""}`,className:"ui-mdpc__option","data-active":I?"":void 0,"data-lit":z?"":void 0,onPointerEnter:_=>{_.pointerType==="mouse"&&c(A)},onClick:()=>f(A),children:[a.jsx(ng,{model:x}),a.jsxs("span",{className:"ui-mdpc__text",children:[a.jsxs("span",{className:"ui-mdpc__title",children:[a.jsx("span",{className:"ui-mdpc__title-name",dir:"auto",title:x.name,children:x.name}),O&&a.jsx(Ey,{})]}),x.description&&a.jsx("span",{className:"ui-mdpc__desc",dir:"auto",title:x.description,children:x.description})]}),m?a.jsx("span",{className:"ui-mdpc__bars","aria-hidden":"true",children:rg.map((_,u)=>{const g=Uo(x[_.key]??0);return a.jsx("span",{className:"ui-mdpc__meter",style:{"--c":u},children:[0,1,2,3,4].map(w=>a.jsx("span",{className:"ui-mdpc__seg","data-on":w<g?"":void 0,style:{"--s":w}},w))},_.key)})}):a.jsx("span",{className:"ui-mdpc__varies","aria-hidden":"true",children:"Varies"})]})});function My({models:p,value:x,defaultValue:A,onChange:E,thinking:O,defaultThinking:I=!1,onThinkingChange:z,webSearch:c,defaultWebSearch:f=!1,onWebSearchChange:m,effort:_,defaultEffort:u="medium",onEffortChange:g,open:w,defaultOpen:M=!1,onOpenChange:b,align:d="start",side:l="bottom",className:o}){var lt;const h=R.useId(),v=R.useRef(null),T=R.useRef(null),S=R.useRef(null),[C,y]=R.useState(A??((lt=p[0])==null?void 0:lt.id)),[D,$]=R.useState(I),[q,V]=R.useState(f),[B,G]=R.useState(u),[Q,te]=R.useState(M),le=x??C,K=O??D,k=c??q,L=_??B,F=w??Q,X=Math.max(0,p.findIndex(we=>we.id===le)),ie=p[X],[H,J]=R.useState(X),[Y,P]=R.useState(!1),[N,ce]=R.useState(null),Z=p[Y?H:X]??ie,se=(we,Te)=>{var Pe;we!==F&&(we?(J(X),P(!1)):ce(null),te(we),b==null||b(we)),Te==="list"&&requestAnimationFrame(()=>{var xt;return(xt=S.current)==null?void 0:xt.focus({preventScroll:!0})}),Te==="trigger"&&((Pe=T.current)==null||Pe.focus({preventScroll:!0}))},fe=R.useRef(F);R.useEffect(()=>{F&&!fe.current&&(J(X),P(!1)),fe.current=F},[F,X]);const W=R.useRef(null),[ne,ae]=R.useState(0);R.useLayoutEffect(()=>{if(!F)return;const we=()=>{var Nt,ki;const Te=(Nt=T.current)==null?void 0:Nt.getBoundingClientRect(),Pe=((ki=W.current)==null?void 0:ki.offsetWidth)??0;if(!Te||!Pe)return;const xt=document.documentElement.clientWidth,Wi=d==="end"?Te.right-Pe:Te.left,ai=12;ae(Wi<ai?ai-Wi:Wi+Pe>xt-ai?Math.min(0,xt-ai-(Wi+Pe)):0)};return we(),window.addEventListener("resize",we),()=>window.removeEventListener("resize",we)},[F,d]),R.useEffect(()=>{if(!F)return;const we=Te=>{var Pe;(Pe=v.current)!=null&&Pe.contains(Te.target)||se(!1)};return document.addEventListener("pointerdown",we),()=>document.removeEventListener("pointerdown",we)});const be=()=>{var we;return((we=v.current)==null?void 0:we.contains(document.activeElement))??!1},ve=we=>{const Te=p[we];Te&&(y(Te.id),Te.id!==le&&(E==null||E(Te.id)),se(!1,be()?"trigger":void 0))},Ee=()=>{$(!K),z==null||z(!K)},Ue=()=>{V(!k),m==null||m(!k)},Me=we=>{G(we),we!==L&&(g==null||g(we))},Oe=R.useRef({point:we=>{},pick:we=>{}});Oe.current.point=we=>{J(we),P(!0)},Oe.current.pick=we=>ve(we);const Ie=R.useCallback(we=>Oe.current.point(we),[]),Fe=R.useCallback(we=>Oe.current.pick(we),[]);R.useEffect(()=>{const we=S.current,Te=we==null?void 0:we.children[H];!F||!we||!Te||(Te.offsetTop<we.scrollTop?we.scrollTop=Te.offsetTop:Te.offsetTop+Te.offsetHeight>we.scrollTop+we.clientHeight&&(we.scrollTop=Te.offsetTop+Te.offsetHeight-we.clientHeight))},[H,F]);const Re=we=>{(we.key==="ArrowDown"||we.key==="ArrowUp")&&(we.preventDefault(),se(!0,"list"))},ke=we=>{const Te=p.length;if(!Te)return;const Pe=xt=>{we.preventDefault(),J((xt%Te+Te)%Te),P(!0)};we.key==="ArrowDown"?Pe(H+1):we.key==="ArrowUp"?Pe(H-1):we.key==="Home"?Pe(0):we.key==="End"?Pe(Te-1):(we.key==="Enter"||we.key===" ")&&(we.preventDefault(),ve(H))},Be=R.useRef(null),[ut,rt]=R.useState(null);R.useLayoutEffect(()=>{var Te;const we=(Te=Be.current)==null?void 0:Te.querySelector(`[data-effort="${L}"]`);we&&rt({x:we.offsetLeft,w:we.offsetWidth})},[L,F,K]);const st=we=>{var Wi,ai;const Te=Qr.findIndex(Nt=>Nt.id===L),Pe=we.key==="ArrowRight"||we.key==="ArrowDown"?1:we.key==="ArrowLeft"||we.key==="ArrowUp"?-1:0;if(!Pe)return;we.preventDefault();const xt=Qr[(Te+Pe+Qr.length)%Qr.length];Me(xt.id),(ai=(Wi=v.current)==null?void 0:Wi.querySelector(`[data-effort="${xt.id}"]`))==null||ai.focus()},mt=we=>{we.key!=="Escape"||!F||(we.stopPropagation(),se(!1,"trigger"))},_t=K?xy[L]:1,Ke=l0(Z==null?void 0:Z.latencyMs),jt=l0(Z==null?void 0:Z.pricePerM),oe=(Ke??0)*_t,Se=jt??0,pe=Cy({latency:oe,price:Se},560),Ce=Ke!==void 0||jt!==void 0;let Ne,Ae,je;if(N==="search")Ne=k?"Looks things up on the web when it helps":"Answers from what it already knows",Ae=`search-${k}`,je=Ne;else if(!Ce)Ne=(Z==null?void 0:Z.description)??(Z==null?void 0:Z.name)??"",Ae=`plain-${Z==null?void 0:Z.id}`,je=`${(Z==null?void 0:Z.name)??""}: ${Ne}`;else{const we=[],Te=[];Ke!==void 0&&(we.push(a.jsxs("span",{children:["~",a.jsx("b",{children:n0(pe.latency??oe)})," first token"]},"l")),Te.push(`about ${n0(oe)} to the first token`)),jt!==void 0&&(we.push(a.jsxs("span",{children:[a.jsx("b",{children:o0(pe.price??Se,Se)})," / M tokens"]},"p")),Te.push(`${o0(Se,Se)} per million tokens`)),Ne=we.flatMap((Pe,xt)=>xt?[a.jsx("span",{className:"ui-mdpc__dot",children:" · "},`d${xt}`),Pe]:[Pe]),Ae="stats",je=`${Z.name}: ${Te.join(", ")}`}const Ye=p[H]?`${h}-opt-${H}`:void 0;return a.jsxs("div",{ref:v,className:["ui-mdpc",o].filter(Boolean).join(" "),"data-open":F?"":void 0,"data-align":d,"data-side":l,onKeyDown:mt,onBlur:we=>{var Te;F&&we.relatedTarget&&!((Te=v.current)!=null&&Te.contains(we.relatedTarget))&&se(!1)},children:[a.jsx("style",{href:"ui-model-picker-clean",precedence:"default",children:Ay}),a.jsxs("button",{ref:T,type:"button",className:"ui-mdpc__trigger","aria-haspopup":"dialog","aria-expanded":F,"aria-controls":`${h}-menu`,"aria-label":`Model: ${(ie==null?void 0:ie.name)??"none"}${K?", extended thinking":""}`,onClick:()=>se(!F,F?void 0:"list"),onKeyDown:Re,children:[ie&&a.jsx(ng,{model:ie}),a.jsx("span",{className:"ui-mdpc__name",title:ie==null?void 0:ie.name,children:a.jsx(c0,{id:(ie==null?void 0:ie.id)??"none",children:(ie==null?void 0:ie.name)??"Choose a model"})}),a.jsx("span",{className:"ui-mdpc__flag","data-on":K?"":void 0,"aria-hidden":"true",children:a.jsx("span",{children:a.jsx(u0,{})})}),a.jsx(ky,{})]}),a.jsxs("div",{id:`${h}-menu`,ref:W,className:"ui-mdpc__pop",style:ne?{translate:`${ne}px 0`}:void 0,role:"dialog","aria-label":"Model settings",inert:!F,children:[a.jsxs("div",{className:"ui-mdpc__card",children:[a.jsxs("div",{className:"ui-mdpc__head","aria-hidden":"true",children:[a.jsx("span",{children:"Model"}),a.jsx("span",{className:"ui-mdpc__cols",children:rg.map(we=>a.jsx("span",{children:we.label},we.key))})]}),p.length===0&&a.jsx("div",{className:"ui-mdpc__empty",children:"No models available"}),a.jsx("div",{ref:S,className:"ui-mdpc__list",role:"listbox","aria-label":"Model",tabIndex:0,"aria-activedescendant":F?Ye:void 0,"data-pointing":Y?"":void 0,onKeyDown:ke,onPointerLeave:()=>P(!1),children:p.map((we,Te)=>a.jsx(Ty,{model:we,index:Te,optionId:`${h}-opt-${Te}`,selected:Te===X,active:Te===H,lit:we.id===(Z==null?void 0:Z.id),onPoint:Ie,onPick:Fe},we.id))}),a.jsxs("div",{className:"ui-mdpc__settings",children:[a.jsxs("button",{type:"button",role:"switch","aria-checked":K,className:"ui-mdpc__toggle",onClick:Ee,children:[a.jsx("span",{className:"ui-mdpc__toggle-icon",children:a.jsx(u0,{})}),a.jsx("span",{className:"ui-mdpc__toggle-label",children:"Extended thinking"}),a.jsx("span",{className:"ui-mdpc__switch","aria-hidden":"true"})]}),a.jsx("div",{className:"ui-mdpc__fold","data-open":K?"":void 0,inert:!K,children:a.jsx("div",{className:"ui-mdpc__clip",children:a.jsxs("div",{className:"ui-mdpc__effort",children:[a.jsx("span",{className:"ui-mdpc__effort-label",id:`${h}-effort`,children:"Effort"}),a.jsxs("div",{ref:Be,className:"ui-mdpc__segmented",role:"radiogroup","aria-labelledby":`${h}-effort`,style:ut?{"--x":`${ut.x}px`,"--w":`${ut.w}px`}:void 0,onKeyDown:st,children:[a.jsx("span",{className:"ui-mdpc__thumb","aria-hidden":"true"}),Qr.map(we=>a.jsx("button",{type:"button",role:"radio","aria-checked":we.id===L,tabIndex:we.id===L?0:-1,"data-effort":we.id,className:"ui-mdpc__seg-btn",onClick:()=>Me(we.id),children:we.label},we.id))]})]})})}),a.jsxs("button",{type:"button",role:"switch","aria-checked":k,className:"ui-mdpc__toggle",onClick:Ue,onPointerEnter:we=>we.pointerType==="mouse"&&ce("search"),onPointerLeave:()=>ce(null),onFocus:()=>ce("search"),onBlur:()=>ce(null),children:[a.jsx("span",{className:"ui-mdpc__toggle-icon",children:a.jsx(jy,{})}),a.jsx("span",{className:"ui-mdpc__toggle-label",children:"Web search"}),a.jsx("span",{className:"ui-mdpc__switch","aria-hidden":"true"})]})]})]}),a.jsxs("div",{className:"ui-mdpc__foot",children:[a.jsx("span",{className:"ui-mdpc__caption","aria-hidden":"true",children:a.jsx(c0,{id:Ae,children:Ne})}),a.jsxs("span",{className:"ui-mdpc__keys","aria-hidden":"true",children:[a.jsx("kbd",{children:"↑↓"}),a.jsx("kbd",{children:"↵"})]}),a.jsx("span",{className:"ui-mdpc__sr","aria-live":"polite",children:F?je:""})]})]})]})}const Ay=`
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
`,ua={antigravity:"Antigravity","claude-code":"Claude Code",codex:"OpenAI Codex",dsh:"DeepSeek Harness",opencode:"OpenCode",codebuddy:"WorkBuddy",trae:"Trae",qoder:"Qoder"},d0={harness:"default",models:[{id:"",label:"Default"}],default_model:"",permissions:[{id:"plan",label:"Plan Mode",description:"Read-only inspection and planning.",icon:"eye"},{id:"hitl",label:"Default",description:"Ask before sensitive tool calls.",badge:"Default",icon:"lock"},{id:"auto",label:"Auto",description:"Execute tools automatically.",icon:"shield-alert"}],default_permission:"hitl",actions:[]},Dy=({rpc:p,catalogs:x,probes:A,harness:E,scope:O,rootId:I,scopes:z,roots:c,selectedSession:f,isRunning:m,submitting:_,prefillPrompt:u,onChangeHarness:g,onChangeScope:w,onChangeRoot:M,onSubmitRun:b,onCancelRun:d})=>{var fe;const l=R.useMemo(()=>x.find(W=>W.harness===E)||d0,[x,E]),o=R.useMemo(()=>Ny(l.models),[l.models]),[h,v]=R.useState(""),[T,S]=R.useState([]),[C,y]=R.useState(l.default_model||((fe=o[0])==null?void 0:fe.id)||""),[D,$]=R.useState(!0),[q,V]=R.useState(f0(l.default_effort)),[B,G]=R.useState(l.default_permission||"hitl"),[Q,te]=R.useState(null),[le,K]=R.useState(null),[k,L]=R.useState(""),[F,X]=R.useState([]),ie=R.useRef(null),H=R.useRef(null),J=R.useRef(null);R.useEffect(()=>{var be,ve;const W=((be=o[0])==null?void 0:be.id)??"",ne=l.default_model||W;y(o.some(Ee=>Ee.id===ne)?ne:W);const ae=f0(l.default_effort);V(ae),$(l.default_effort!=="low"),G(l.default_permission||((ve=l.permissions[0])==null?void 0:ve.id)||"hitl"),l.locked_scope&&l.locked_scope!==O&&w(l.locked_scope)},[E,l.harness,l.default_model,l.default_permission]),R.useEffect(()=>{u!=null&&u.text&&(v(u.text),requestAnimationFrame(()=>{var W;return(W=H.current)==null?void 0:W.focus()}))},[u==null?void 0:u.id]),R.useEffect(()=>{if(!Q)return;const W=ae=>{ie.current&&!ie.current.contains(ae.target)&&(te(null),K(null))},ne=ae=>{var be;ae.key==="Escape"&&(te(null),K(null),(be=H.current)==null||be.focus())};return document.addEventListener("mousedown",W),document.addEventListener("keydown",ne),()=>{document.removeEventListener("mousedown",W),document.removeEventListener("keydown",ne)}},[Q]),R.useEffect(()=>{if(Q!=="context"||le!=="mentions"||!p||!I)return;const W=window.setTimeout(()=>{p.call("fs.search",{root_id:I,query:k.trim(),limit:12}).then(ne=>X(ne.hits||[])).catch(()=>X([]))},150);return()=>window.clearTimeout(W)},[Q,le,k,p,I]);const Y=W=>{Array.from(W).forEach(ne=>{const ae=new FileReader;ae.onload=()=>{const be=typeof ae.result=="string"?ae.result:"",ve=ne.type.startsWith("image/");S(Ee=>[...Ee,{id:`att_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,name:ne.name||(ve?"screenshot.png":"file"),mime_type:ne.type||"application/octet-stream",data_b64:be,preview_url:ve?be:void 0}])},ae.readAsDataURL(ne)})},P=W=>{var be;const ne=(be=W.clipboardData)==null?void 0:be.items;if(!ne)return;const ae=[];for(let ve=0;ve<ne.length;ve++)if(ne[ve].kind==="file"){const Ee=ne[ve].getAsFile();Ee&&ae.push(Ee)}ae.length>0&&(W.preventDefault(),Y(ae))},N=W=>{var ne;S(ae=>ae.some(be=>be.rel_path===W)?ae:[...ae,{id:`mnt_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,name:W,rel_path:W}]),te(null),K(null),(ne=H.current)==null||ne.focus()},ce=async W=>{if(W.preventDefault(),_||!h.trim()&&T.length===0)return;const ne=D?q:"low";await b({prompt:h.trim(),model:C,effort:ne,permissionMode:B,attachments:T}),v(""),S([]),H.current&&(H.current.style.height="auto")},Z=l.permissions.find(W=>W.id===B)||l.permissions[0]||d0.permissions[1],se=c.find(W=>W.id===I);return a.jsxs("div",{className:"ag-composer-wrap",ref:ie,children:[a.jsx("input",{ref:J,type:"file",multiple:!0,style:{display:"none"},onChange:W=>{W.target.files&&W.target.files.length>0&&(Y(W.target.files),W.target.value="")}}),a.jsxs("form",{className:"ag-composer",onSubmit:ce,children:[T.length>0&&a.jsx("div",{className:"ag-composer-attachments",children:T.map(W=>W.preview_url?a.jsxs("div",{className:"ag-thumb",title:W.name,children:[a.jsx("img",{src:W.preview_url,alt:W.name}),a.jsx("button",{type:"button",className:"ag-thumb-rm","aria-label":`Remove ${W.name}`,onClick:()=>S(ne=>ne.filter(ae=>ae.id!==W.id)),children:a.jsx(Go,{size:10})})]},W.id):a.jsxs("span",{className:"ag-att-chip mono",title:W.rel_path||W.name,children:[W.rel_path?a.jsx(Im,{size:11}):a.jsx(sr,{size:11}),a.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:W.name}),a.jsx("button",{type:"button","aria-label":`Remove ${W.name}`,onClick:()=>S(ne=>ne.filter(ae=>ae.id!==W.id)),style:{border:"none",background:"transparent",padding:0,color:"var(--muted)",display:"inline-grid"},children:a.jsx(Go,{size:11})})]},W.id))}),a.jsx("div",{className:"ag-composer-body",children:a.jsx("textarea",{ref:H,className:"ag-composer-input",rows:2,"aria-label":"Prompt input",placeholder:f?`Continue ${ua[f.harness]||f.harness} session ${f.id.slice(0,8)}… (@ to mention, / for actions)`:"Ask anything, @ to mention, / for actions",value:h,onPaste:P,onChange:W=>{v(W.target.value);const ne=W.target;ne.style.height="auto",ne.style.height=Math.min(ne.scrollHeight,200)+"px"},onKeyDown:W=>{W.nativeEvent.isComposing||W.key==="Enter"&&!W.shiftKey&&(W.preventDefault(),ce(W))}})}),a.jsxs("div",{className:"ag-composer-bar",children:[a.jsxs("div",{className:"ag-bar-left",children:[a.jsxs("div",{className:"ag-anchor",children:[a.jsx(St,{content:"Add context, folder, @mention or /action",side:"top",children:a.jsx("button",{type:"button",className:"ag-plus-btn","aria-label":"Add context","aria-expanded":Q==="context",onClick:()=>{K(null),te(W=>W==="context"?null:"context")},children:a.jsx(fs,{size:14})})}),Q==="context"&&a.jsxs("div",{className:"ag-popover",style:{minWidth:215},children:[a.jsx("div",{className:"ag-menu-header",children:"Add Context"}),a.jsx("button",{type:"button",className:"ag-menu-row",onMouseEnter:()=>K(null),onClick:()=>{var W;te(null),(W=J.current)==null||W.click()},children:a.jsxs("span",{className:"ag-menu-row-main",children:[a.jsx(gb,{size:13,style:{color:"var(--muted)"}}),"Files & Images"]})}),a.jsxs("div",{className:"ag-menu-item-wrap",onMouseEnter:()=>K("folder"),children:[a.jsxs("button",{type:"button",className:`ag-menu-row ${le==="folder"?"active-hover":""}`,onClick:()=>K(W=>W==="folder"?null:"folder"),children:[a.jsxs("span",{className:"ag-menu-row-main",children:[a.jsx(td,{size:13,style:{color:"var(--muted)"}}),"Folder & Scope"]}),a.jsx(Fo,{size:13,style:{color:"var(--muted)"}})]}),le==="folder"&&a.jsxs("div",{className:"ag-flyout",style:{minWidth:245},children:[a.jsx("div",{className:"ag-menu-header",children:"Workspace Root"}),c.map(W=>a.jsxs("button",{type:"button",className:"ag-menu-row",onClick:()=>{M(W.id),te(null),K(null)},children:[a.jsxs("span",{className:"ag-menu-row-main",children:[a.jsx(at,{tone:W.mode==="rw"?"success":"warning",children:W.mode.toUpperCase()}),a.jsx("span",{className:"mono",children:W.name})]}),W.id===I&&a.jsx(tn,{size:13})]},W.id)),a.jsx("div",{className:"ag-menu-divider"}),a.jsx("div",{className:"ag-menu-header",children:"Execution Scope"}),z.map(W=>{const ne=!!(l.locked_scope&&l.locked_scope!==W.name);return a.jsxs("button",{type:"button",disabled:ne,className:"ag-menu-row",style:{opacity:ne?.45:1},onClick:()=>{w(W.name),te(null),K(null)},children:[a.jsxs("span",{className:"mono",children:["[",W.name,"] ",W.display_name]}),W.name===O&&a.jsx(tn,{size:13})]},W.name)})]})]}),a.jsxs("div",{className:"ag-menu-item-wrap",onMouseEnter:()=>K("mentions"),children:[a.jsxs("button",{type:"button",className:`ag-menu-row ${le==="mentions"?"active-hover":""}`,onClick:()=>K(W=>W==="mentions"?null:"mentions"),children:[a.jsxs("span",{className:"ag-menu-row-main",children:[a.jsx(Im,{size:13,style:{color:"var(--muted)"}}),"Mentions"]}),a.jsx(Fo,{size:13,style:{color:"var(--muted)"}})]}),le==="mentions"&&a.jsxs("div",{className:"ag-flyout",style:{minWidth:270,maxHeight:280,overflowY:"auto"},children:[a.jsx("div",{style:{padding:"2px 4px 6px"},children:a.jsx("input",{className:"input mono",autoFocus:!0,placeholder:"Search workspace file…",value:k,onChange:W=>L(W.target.value),style:{width:"100%",height:28,fontSize:12}})}),F.length===0?a.jsxs("div",{style:{padding:"6px 9px",fontSize:11.5,color:"var(--muted)"},children:["Type to filter files in ",(se==null?void 0:se.name)||"workspace"]}):F.map(W=>a.jsx("button",{type:"button",className:"ag-menu-row",onClick:()=>N(W.path),children:a.jsx("span",{className:"mono",style:{fontSize:11.5,overflow:"hidden",textOverflow:"ellipsis"},children:W.path})},W.path))]})]}),l.actions.length>0&&a.jsxs("div",{className:"ag-menu-item-wrap",onMouseEnter:()=>K("actions"),children:[a.jsxs("button",{type:"button",className:`ag-menu-row ${le==="actions"?"active-hover":""}`,onClick:()=>K(W=>W==="actions"?null:"actions"),children:[a.jsxs("span",{className:"ag-menu-row-main",children:[a.jsx($b,{size:13,style:{color:"var(--muted)"}}),"Actions"]}),a.jsx(Fo,{size:13,style:{color:"var(--muted)"}})]}),le==="actions"&&a.jsxs("div",{className:"ag-flyout",style:{minWidth:260},children:[a.jsxs("div",{className:"ag-menu-header",children:[ua[E]||E," Actions"]}),l.actions.map(W=>a.jsx("button",{type:"button",className:"ag-perm-row",onClick:()=>{var ne;v(ae=>ae.startsWith(W.command)?ae:`${W.command} ${ae}`.trimStart()),te(null),K(null),(ne=H.current)==null||ne.focus()},children:a.jsxs("div",{children:[a.jsxs("div",{className:"mono",style:{fontSize:12,fontWeight:600},children:[W.command," ",a.jsxs("span",{style:{fontWeight:500,fontFamily:"var(--font-sans)",color:"var(--text-2)"},children:["· ",W.label]})]}),a.jsx("div",{className:"ag-perm-desc",children:W.description})]})},W.command))]})]})]})]}),a.jsxs("div",{className:"ag-anchor",children:[a.jsxs("button",{type:"button",className:"ag-ghost-trigger","aria-expanded":Q==="agent",onClick:()=>te(W=>W==="agent"?null:"agent"),title:`Harness: ${ua[E]||E} · [${O}] · ${(se==null?void 0:se.name)||"root"}`,children:[a.jsx(ed,{size:13,style:{color:"var(--accent)",flexShrink:0}}),a.jsx("span",{style:{fontWeight:550},children:ua[E]||E}),se&&a.jsx("span",{className:"mono",style:{fontSize:11,color:"var(--muted)"},children:se.name}),a.jsx(Wo,{size:12,style:{color:"var(--muted)"}})]}),Q==="agent"&&a.jsxs("div",{className:"ag-popover",style:{minWidth:250},children:[a.jsx("div",{className:"ag-menu-header",children:"Agent Harness"}),(A.length>0?A:Object.keys(ua).map(W=>({id:W,name:ua[W],installed:!0,running:!1,tier:1,scopes:[],capabilities:[]}))).map(W=>a.jsxs("button",{type:"button",className:"ag-menu-row",onClick:()=>{g(W.id),te(null)},children:[a.jsxs("span",{className:"ag-menu-row-main",children:[a.jsx("span",{children:ua[W.id]||W.name}),!W.installed&&a.jsx(at,{tone:"neutral",children:"Missing"})]}),W.id===E&&a.jsx(tn,{size:13})]},W.id))]})]}),o.length>0&&a.jsx(My,{side:"top",align:"start",models:o,value:C,onChange:W=>y(W),thinking:D,onThinkingChange:W=>$(W),effort:q,onEffortChange:W=>V(W)})]}),a.jsxs("div",{className:"ag-bar-right",children:[a.jsxs("div",{className:"ag-anchor",children:[a.jsxs("button",{type:"button",className:"ag-perm-btn","aria-expanded":Q==="perm",onClick:()=>te(W=>W==="perm"?null:"perm"),children:[a.jsx(h0,{name:Z.icon,size:13}),a.jsx("span",{children:Z.label}),a.jsx(Wo,{size:12,style:{color:"var(--muted)"}})]}),Q==="perm"&&a.jsxs("div",{className:"ag-popover right",style:{width:296},children:[a.jsx("div",{className:"ag-menu-header",children:"Local Permissions"}),l.permissions.map(W=>{const ne=W.id===B;return a.jsxs("button",{type:"button",className:"ag-perm-row",onClick:()=>{G(W.id),te(null)},children:[a.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:9,minWidth:0},children:[a.jsx("span",{style:{marginTop:2,color:ne?"var(--text)":"var(--muted)",flexShrink:0},children:a.jsx(h0,{name:W.icon,size:14})}),a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12.5,fontWeight:550},children:[a.jsx("span",{children:W.label}),W.badge&&a.jsx(at,{tone:"neutral",children:W.badge})]}),a.jsx("div",{className:"ag-perm-desc",children:W.description})]})]}),ne&&a.jsx(tn,{size:14,style:{marginTop:2,flexShrink:0}})]},W.id)})]})]}),m?a.jsx(St,{content:"Stop agent",side:"top",children:a.jsx("button",{type:"button",className:"ag-send-btn stop","aria-label":"Stop running agent",onClick:d,children:a.jsx(G0,{size:13})})}):a.jsx(St,{content:"Run",shortcut:"Enter",side:"top",children:a.jsx("button",{type:"submit",className:"ag-send-btn","aria-label":"Send prompt",disabled:_||!h.trim()&&T.length===0,children:a.jsx(T1,{size:15})})})]})]})]})]})};function h0({name:p,size:x}){switch(p){case"eye":return a.jsx(B0,{size:x});case"lock":return a.jsx(ad,{size:x});case"shield-alert":return a.jsx(P0,{size:x});default:return a.jsx(W0,{size:x})}}function f0(p){const x=(p||"").toLowerCase();return x==="low"||x==="medium"||x==="high"?x:"high"}function Ry(p){const x=p.toLowerCase();return!x||x==="auto"?{desc:"Workspace profile default"}:x.includes("lite")?{desc:"Fastest light replies",speed:5,quality:3,cost:1}:x.includes("flash")||x.includes("haiku")||x.includes("mini")?{desc:"Quick daily tasks",speed:5,quality:4,cost:2}:x.includes("sonnet")||x.includes("hydrogen")?{desc:"Balanced reasoning & code",speed:4,quality:5,cost:3}:x.includes("opus")||x.includes("astra")||x.includes("reasoner")?{desc:"Deepest architecture & debug",speed:2,quality:5,cost:5}:{desc:"Host model",speed:4,quality:4,cost:3}}function Ny(p){const x=new Set,A=[],E=O=>{const I=O.id.startsWith("orchestrator:")?O.id.slice(13):O.id;if(x.has(I))return;x.add(I);const z=Ry(I);A.push({id:I,name:O.label||I||"Default",description:z.desc,speed:z.speed,quality:z.quality,cost:z.cost})};for(const O of p)O.submodels&&O.submodels.length>0?O.submodels.forEach(E):E(O);return A}const Ly={low:"Low",medium:"Medium",high:"High"};function zy({title:p,description:x,risk:A,icon:E,details:O,preview:I,children:z,status:c,defaultStatus:f="pending",onApprove:m,onDeny:_,onEdit:u,expiresIn:g,onExpire:w,allowAlways:M=!0,alwaysLabel:b="Always allow this action",approveLabel:d="Approve",denyLabel:l="Deny",editLabel:o="Edit",shortcuts:h=!0,label:v,actions:T="card",className:S}){const C=R.useId(),[y,D]=R.useState(f),$=c??y,q=$!=="pending",[V,B]=R.useState(!1),[G,Q]=R.useState(!1),[te,le]=R.useState("user"),[K,k]=R.useState(()=>q?Date.now():null),[L,F]=R.useState(""),[X,ie]=R.useState(!1),[H,J]=R.useState(!1),[Y,P]=R.useState("⌘"),[N,ce]=R.useState($),[Z,se]=R.useState(!1),[fe,W]=R.useState(!1);N!==$&&(ce($),$==="pending"?(se(!1),W(!0),B(!1),Q(!1),le("user"),k(null),F("")):(se(N==="pending"),W(!1),k(Date.now()),F(`${$==="approved"?"Approved":te==="timeout"?"Expired":"Denied"}: ${p}`)));const ne=R.useRef(null),ae=R.useRef(null),be=R.useRef(null),ve=R.useRef(!1);R.useEffect(()=>{var Ye;const je=((Ye=navigator.userAgentData)==null?void 0:Ye.platform)??navigator.platform??"";/mac|iphone|ipad|ipod/i.test(je||navigator.userAgent)||P("Ctrl")},[]);const Ee=async()=>{if(q||G)return;const je=m==null?void 0:m({always:V});if(je&&typeof je.then=="function"){Q(!0);try{await je}catch{Q(!1);return}Q(!1)}c===void 0&&D("approved")},Ue=(je="user")=>{q||G&&je==="user"||(le(je),je==="timeout"&&(w==null||w()),_==null||_({reason:je}),c===void 0&&D("denied"))},Me=je=>{q||G||je.defaultPrevented||(je.key==="Enter"&&(je.metaKey||je.ctrlKey)?(je.preventDefault(),Ee()):je.key==="Escape"&&(je.preventDefault(),Ue("user")))},Oe=typeof g=="number"&&Number.isFinite(g)&&g>0?g*1e3:0,Ie=R.useRef(Oe),[Fe,Re]=R.useState(Math.ceil(Oe/1e3)),ke=R.useRef(()=>{});R.useLayoutEffect(()=>{ke.current=()=>Ue("timeout")}),R.useEffect(()=>{$==="pending"&&(Ie.current=Oe,Re(Math.ceil(Oe/1e3)))},[$,Oe]);const Be=X||H||G;R.useEffect(()=>{if(!Oe||q||Be)return;let je=performance.now(),Ye=0;const lt=we=>{if(Ie.current-=we-je,je=we,Re(Math.max(0,Math.ceil(Ie.current/1e3))),Ie.current<=0){ke.current();return}Ye=requestAnimationFrame(lt)};return Ye=requestAnimationFrame(lt),()=>cancelAnimationFrame(Ye)},[Oe,q,Be]);const ut=R.useRef(0),rt=R.useRef(!1),st=R.useRef(!1);R.useEffect(()=>{const je=ne.current;if(!je||typeof ResizeObserver>"u")return;const Ye=new ResizeObserver(()=>{rt.current||(ut.current=je.offsetHeight)});return Ye.observe(je),()=>Ye.disconnect()},[]),R.useLayoutEffect(()=>{var Pe,xt;const je=ne.current;if(!je)return;if(!st.current){st.current=!0,ut.current=je.offsetHeight;return}const Ye=document.activeElement;q&&Ye&&je.contains(Ye)&&((Pe=ae.current)==null||Pe.focus({preventScroll:!0})),!q&&ve.current&&((xt=be.current)==null||xt.focus({preventScroll:!0})),ve.current=!1;const lt=ut.current;je.style.height="";const we=je.offsetHeight;if(!lt||lt===we)return;rt.current=!0,je.style.height=`${lt}px`,je.offsetHeight,je.style.height=`${we}px`;const Te=window.setTimeout(()=>{je.style.height="",rt.current=!1,ut.current=je.offsetHeight},560);return()=>{window.clearTimeout(Te),je.style.height="",rt.current=!1}},[q]);const[,mt]=R.useState(0);R.useEffect(()=>{if(!q)return;const je=window.setInterval(()=>mt(Ye=>Ye+1),3e4);return()=>window.clearInterval(je)},[q]);const _t=`${C}-title`,Ke=`${C}-row`,jt=`${C}-desc`,oe=`${C}-timer`,Se=I??z,pe=$==="approved"?"Approved":te==="timeout"?"Expired":"Denied",Ce=[x?jt:null,Oe&&!q?oe:null].filter(Boolean).join(" "),Ne=M&&a.jsxs("label",{className:"ui-apc__always",children:[a.jsxs("span",{className:"ui-apc__box",children:[a.jsx("input",{type:"checkbox",checked:V,disabled:G,onChange:je=>B(je.target.checked)}),a.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsx("path",{d:"M4 8.3 6.8 11 12 5.2"})})]}),a.jsx("span",{className:"ui-apc__always-label",children:b})]}),Ae=a.jsxs("div",{className:"ui-apc__foot",children:[T==="card"&&Ne,Oe>0&&a.jsxs("span",{className:"ui-apc__expires","data-paused":Be||void 0,"data-low":Fe<=10||void 0,"aria-hidden":"true",children:[a.jsxs("svg",{viewBox:"0 0 16 16",children:[a.jsx("circle",{cx:"8",cy:"8",r:"6"}),a.jsx("path",{d:"M8 5v3.2l2 1.3"})]}),"Expires in ",Oy(Fe)]}),a.jsxs("div",{className:"ui-apc__actions",children:[u&&a.jsx("button",{type:"button",className:"ui-apc__btn ui-apc__btn--ghost","aria-disabled":G||void 0,onClick:()=>!G&&u(),children:o}),a.jsxs("button",{type:"button",className:"ui-apc__btn ui-apc__btn--quiet ui-apc__deny","aria-keyshortcuts":"Escape","aria-disabled":G||void 0,onClick:()=>Ue("user"),children:[l,h&&a.jsx("kbd",{className:"ui-apc__kbd","aria-hidden":"true",children:"Esc"})]}),a.jsxs("button",{ref:be,type:"button",className:"ui-apc__btn ui-apc__btn--primary ui-apc__approve","aria-keyshortcuts":"Meta+Enter Control+Enter","aria-disabled":G||void 0,onClick:()=>void Ee(),children:[d,G?a.jsx("svg",{className:"ui-apc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsx("circle",{cx:"8",cy:"8",r:"6"})}):h&&a.jsx("kbd",{className:"ui-apc__kbd","aria-hidden":"true",children:Y==="⌘"?"⌘↵":"Ctrl ↵"})]})]})]});return a.jsxs("div",{ref:ne,className:["ui-apc",S].filter(Boolean).join(" "),role:"group","aria-labelledby":q?Ke:_t,"aria-describedby":Ce||void 0,"aria-busy":G||void 0,"data-status":$,"data-busy":G||void 0,"data-label":v?"":void 0,"data-actions":T,onKeyDown:Me,onPointerEnter:()=>ie(!0),onPointerLeave:()=>ie(!1),onFocus:()=>J(!0),onBlur:je=>{je.currentTarget.contains(je.relatedTarget)||J(!1)},children:[a.jsx("style",{href:"ui-approval-card-clean",precedence:"default",children:Uy}),v&&a.jsx("div",{className:"ui-apc__label",title:typeof v=="string"?v:void 0,children:v}),(!q||Z)&&a.jsxs("div",{className:"ui-apc__pending","data-leaving":Z||void 0,"data-entering":fe||void 0,inert:Z,"aria-hidden":Z||void 0,onAnimationEnd:je=>{je.target===je.currentTarget&&(Z&&se(!1),fe&&W(!1))},children:[a.jsxs("div",{className:"ui-apc__card",children:[a.jsxs("div",{className:"ui-apc__head",children:[a.jsx("span",{className:"ui-apc__icon","aria-hidden":"true",children:E??a.jsxs("svg",{viewBox:"0 0 24 24",children:[a.jsx("path",{d:"M12 3 5 5.8v5.4c0 4.3 2.9 8.2 7 9.8 4.1-1.6 7-5.5 7-9.8V5.8L12 3Z"}),a.jsx("path",{d:"m9.2 12.2 2 2 3.8-4"})]})}),a.jsxs("div",{className:"ui-apc__titles",children:[a.jsx("h3",{className:"ui-apc__title",dir:"auto",title:p,id:Z?void 0:_t,children:p}),x&&a.jsx("p",{className:"ui-apc__desc",dir:"auto",title:typeof x=="string"?x:void 0,id:Z?void 0:jt,children:x})]}),A&&a.jsxs("span",{className:"ui-apc__risk","data-risk":A,children:[a.jsx("span",{className:"ui-apc__risk-dot","aria-hidden":"true"}),Ly[A],a.jsx("span",{className:"ui-apc__risk-word",children:" risk"})]})]}),(Se||(O==null?void 0:O.length))&&a.jsxs("div",{className:"ui-apc__preview",children:[Se&&a.jsx("div",{className:"ui-apc__custom",children:Se}),O!=null&&O.length?a.jsx("dl",{className:"ui-apc__details",children:O.map((je,Ye)=>a.jsxs("div",{className:"ui-apc__detail",children:[a.jsx("dt",{dir:"auto",title:je.label,children:je.label}),a.jsx("dd",{dir:"auto",children:je.value})]},je.label+Ye))}):null]}),T==="tray"&&Ne,T==="card"&&Ae]}),T==="tray"&&Ae,Oe>0&&a.jsx("span",{className:"ui-apc__sr",id:Z?void 0:oe,children:`Expires in ${By(Fe)} unless approved. The timer pauses while the card is hovered or focused.`})]}),q&&a.jsxs("div",{ref:ae,className:"ui-apc__card ui-apc__resolved",tabIndex:-1,"data-status":$,onFocus:()=>ve.current=!0,onBlur:je=>{(je.relatedTarget||je.currentTarget.isConnected)&&(ve.current=!1)},children:[a.jsx("span",{className:"ui-apc__mark","aria-hidden":"true",children:a.jsx("svg",{viewBox:"0 0 16 16",children:$==="approved"?a.jsx("path",{d:"M4.2 8.4 6.9 11 11.8 5.6",pathLength:1}):a.jsx("path",{d:"M5.2 5.2 10.8 10.8M10.8 5.2 5.2 10.8",pathLength:1})})}),a.jsx("span",{className:"ui-apc__row-title",dir:"auto",title:p,id:Ke,children:p}),a.jsxs("span",{className:"ui-apc__row-status",children:[pe,$==="approved"&&V&&a.jsx("span",{className:"ui-apc__row-extra",children:" · Always"}),K!==null&&a.jsxs("span",{className:"ui-apc__row-time",children:[" · ",Hy(K)]})]})]}),a.jsx("span",{className:"ui-apc__sr",role:"status","aria-live":"polite",children:L})]})}function Oy(p){const x=A=>String(A).padStart(2,"0");return p<3600?`${Math.floor(p/60)}:${x(p%60)}`:`${Math.floor(p/3600)}:${x(Math.floor(p/60)%60)}:${x(p%60)}`}function By(p){const[x,A]=p<120?[p,"second"]:p<7200?[Math.round(p/60),"minute"]:[Math.round(p/3600),"hour"];return`${x} ${A}${x===1?"":"s"}`}function Hy(p){const x=Math.floor((Date.now()-p)/1e3);return x<60?"just now":x<3600?`${Math.floor(x/60)} min ago`:x<86400?`${Math.floor(x/3600)} h ago`:`${Math.floor(x/86400)} d ago`}const Uy=`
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
`,$y=()=>{var p;return typeof window<"u"&&((p=window.matchMedia)==null?void 0:p.call(window,"(prefers-reduced-motion: reduce)").matches)};function $o({id:p,children:x,className:A}){const E=R.useRef({id:p,node:x}),[O,I]=R.useState(p),[z,c]=R.useState(null);return O!==p&&(I(p),c(E.current)),E.current={id:p,node:x},R.useEffect(()=>{if(!z)return;const f=window.setTimeout(()=>c(null),300);return()=>window.clearTimeout(f)},[z]),a.jsxs("span",{className:["ui-mac__swap",A].filter(Boolean).join(" "),children:[z&&a.jsx("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:z.node},`out-${z.id}`),a.jsx("span",{className:"ui-mac__swap-item",children:x},p)]})}const us=({d:p,solid:x})=>a.jsx("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":x||void 0,"aria-hidden":"true",children:a.jsx("path",{d:p})}),Iy=()=>a.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[a.jsx("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),a.jsx("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),ds={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},Qu=["copy","regenerate","feedback","speak"],qy=p=>Array.isArray(p)?[...new Set(p)].filter(x=>Qu.includes(x)):Qu,Ou=(p,x)=>typeof p=="number"&&Number.isFinite(p)?Math.floor(p):x,tr=p=>p.toLocaleString("en-US"),Fy=["Not accurate","Too long","Didn't follow instructions","Other"];function Vy({text:p,actions:x=Qu,versions:A,version:E,defaultVersion:O,onVersionChange:I,onCopy:z,onRegenerate:c,regenerating:f=!1,onFeedback:m,reasons:_=Fy,onSpeak:u,speaking:g,speakDuration:w,quiet:M=!0,label:b="Message actions",className:d}){const l=R.useId(),o=qy(x),h=R.useRef(null);R.useEffect(()=>{const ke=h.current,Be=M?ke==null?void 0:ke.closest("[data-ui-message]"):null;if(!ke||!Be)return;let ut=!1;const rt=()=>ke.toggleAttribute("data-hot",ut||Be.contains(document.activeElement)),st=()=>(ut=!0,rt()),mt=()=>(ut=!1,rt()),_t=()=>requestAnimationFrame(rt);return Be.addEventListener("pointerenter",st),Be.addEventListener("pointerleave",mt),Be.addEventListener("focusin",_t),Be.addEventListener("focusout",_t),()=>{Be.removeEventListener("pointerenter",st),Be.removeEventListener("pointerleave",mt),Be.removeEventListener("focusin",_t),Be.removeEventListener("focusout",_t),ke.removeAttribute("data-hot")}},[M]);const v=Math.max(1,Ou(typeof A=="number"?A:Array.isArray(A)?A.length:1,1)),[T,S]=R.useState(()=>Math.min(v-1,Math.max(0,Ou(O,v-1)))),[C,y]=R.useState(v),[D,$]=R.useState(null),[q,V]=R.useState(!1),[B,G]=R.useState(null),[Q,te]=R.useState(""),[le,K]=R.useState(!1);C!==v&&(v>C&&(S(v-1),$(null),V(!1)),y(v));const k=Math.min(v-1,Math.max(0,Ou(E,T))),L=ke=>{const Be=Math.min(v-1,Math.max(0,ke));Be!==k&&(E===void 0&&S(Be),I==null||I(Be),ie(`Version ${tr(Be+1)} of ${tr(v)}`))},[F,X]=R.useState(""),ie=ke=>X(Be=>Be===ke?`${ke} `:ke),[H,J]=R.useState(0);R.useEffect(()=>{if(!H)return;const ke=window.setTimeout(()=>J(0),1600);return()=>window.clearTimeout(ke)},[H]);const Y=()=>{var ke;try{p!==void 0&&((ke=navigator.clipboard)==null||ke.writeText(p).catch(()=>{}))}catch{}z==null||z(p),J(Date.now()),ie("Copied")},[P,N]=R.useState(0),ce=()=>{N(ke=>ke+1),c==null||c(),ie("Regenerating")},Z=()=>{if(D==="up"){$(null),m==null||m(null);return}$("up"),V(!1),m==null||m("up"),ie("Marked as good response")},se=()=>{if(D==="down"){$(null),V(!1),m==null||m(null);return}$("down"),V(!0),K(!1),G(null),te(""),m==null||m("down"),ie("Marked as bad response. Tell us what went wrong below")},fe=()=>{!B||le||(m==null||m("down",B==="Other"?Q.trim()||"Other":B),K(!0),ie("Thanks for the feedback"))};R.useEffect(()=>{if(!le)return;const ke=window.setTimeout(()=>V(!1),$y()?1200:1500);return()=>window.clearTimeout(ke)},[le]);const W=R.useRef(null),ne=()=>{var ke;V(!1),(ke=W.current)==null||ke.focus()},[ae,be]=R.useState(!1),ve=g??ae,Ee=p?p.trim().split(/\s+/).length:0,Ue=typeof w=="number"&&w>0?w:Math.max(2600,Ee*380);R.useEffect(()=>{if(g!==void 0||!ae)return;const ke=window.setTimeout(()=>{be(!1),u==null||u(!1),ie("Finished reading")},Ue);return()=>window.clearTimeout(ke)},[ae,g,Ue]);const Me=()=>{const ke=!ve;g===void 0&&be(ke),u==null||u(ke),ie(ke?"Reading aloud":"Stopped reading")},Oe=!!H||q||ve||f,Ie=ke=>a.jsxs("span",{className:"ui-mac__item","data-flash":ke.flash?"":void 0,children:[a.jsx("button",{ref:ke.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${ke.key}`,"aria-label":ke.labelText,"aria-pressed":ke.pressed,"aria-expanded":ke.expanded,"aria-controls":ke.controls,onClick:ke.onClick,...ke.extra,children:ke.children}),a.jsx("span",{className:"ui-mac__tip","aria-hidden":"true",children:a.jsx($o,{id:ke.tip,children:ke.tip})})]},ke.key),Fe=o.map(ke=>ke==="copy"?Ie({key:"copy",tip:H?"Copied":"Copy",labelText:H?"Copied":"Copy message",onClick:Y,flash:!!H,extra:{"data-done":H?"":void 0},children:a.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[a.jsx("span",{className:"ui-mac__layer","data-on":H?void 0:"",children:a.jsx(us,{d:ds.copy,solid:!0})}),a.jsx("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":H?"":void 0,children:a.jsx(us,{d:ds.check,solid:!0})})]})}):ke==="regenerate"?a.jsxs("span",{className:"ui-mac__regen",children:[Ie({key:"regenerate",tip:f?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:ce,extra:{"data-busy":f?"":void 0},children:a.jsx("span",{className:"ui-mac__icon",children:a.jsx("span",{className:"ui-mac__spin","data-spin":P?"":void 0,children:a.jsx(us,{d:ds.redo})},P)})}),a.jsx("span",{className:"ui-mac__versions","data-open":v>1?"":void 0,inert:v<2,children:a.jsxs("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[a.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:k===0,onClick:()=>L(k-1),children:a.jsx(us,{d:ds.next,solid:!0})}),a.jsxs("span",{className:"ui-mac__count","aria-label":`Version ${tr(k+1)} of ${tr(v)}`,children:[a.jsx($o,{id:String(k),className:"ui-mac__count-now",children:tr(k+1)}),a.jsx("span",{"aria-hidden":"true",children:"/"}),a.jsx($o,{id:String(v),children:tr(v)})]}),a.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:k>=v-1,onClick:()=>L(k+1),children:a.jsx(us,{d:ds.next,solid:!0})})]})})]},"regenerate"):ke==="feedback"?a.jsxs(R.Fragment,{children:[Ie({key:"up",tip:D==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:D==="up",onClick:Z,children:a.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:a.jsx(us,{d:ds.thumb,solid:!0})})}),Ie({key:"down",tip:"Bad response",labelText:"Bad response",pressed:D==="down",expanded:q,controls:`${l}-feedback`,onClick:se,refEl:W,children:a.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:a.jsx(us,{d:ds.thumb,solid:!0})})})]},"feedback"):Ie({key:"speak",tip:ve?"Stop":"Read aloud",labelText:ve?"Stop reading":"Read aloud",pressed:ve,onClick:Me,children:a.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[a.jsx("span",{className:"ui-mac__layer","data-on":ve?void 0:"",children:a.jsx(Iy,{})}),a.jsxs("span",{className:"ui-mac__layer ui-mac__eq","data-on":ve?"":void 0,children:[a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{})]})]})})),Re=ke=>{ke.key==="Escape"&&(ke.stopPropagation(),ne())};return a.jsxs("div",{ref:h,className:["ui-mac",d].filter(Boolean).join(" "),"data-quiet":M?"":void 0,"data-active":Oe?"":void 0,children:[a.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:Py}),a.jsx("div",{className:"ui-mac__bar",role:"group","aria-label":b,children:Fe}),o.includes("feedback")&&a.jsx("div",{id:`${l}-feedback`,className:"ui-mac__fold","data-open":q?"":void 0,inert:!q,children:a.jsx("div",{className:"ui-mac__clip",children:a.jsxs("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${l}-ask`,onKeyDown:Re,children:[a.jsxs("div",{className:"ui-mac__panel-head",children:[a.jsx("span",{id:`${l}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),a.jsx("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:ne,children:a.jsx(us,{d:ds.close})})]}),a.jsxs("div",{className:"ui-mac__chips",children:[(Array.isArray(_)?_:[]).map((ke,Be)=>a.jsx("button",{type:"button",className:"ui-mac__chip","aria-pressed":B===ke,disabled:le,onClick:()=>G(B===ke?null:ke),title:ke,dir:"auto",children:ke},`${ke}-${Be}`)),a.jsx("button",{type:"button",className:"ui-mac__send","data-sent":le?"":void 0,disabled:!B,"aria-disabled":le||void 0,onClick:fe,children:a.jsx($o,{id:le?"sent":"send",children:le?a.jsxs(a.Fragment,{children:[a.jsx(us,{d:ds.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(_)&&_.includes("Other")&&a.jsx("div",{className:"ui-mac__fold","data-open":B==="Other"&&!le?"":void 0,inert:B!=="Other"||le,children:a.jsx("div",{className:"ui-mac__clip",children:a.jsx("input",{className:"ui-mac__input",value:Q,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:ke=>te(ke.target.value),onKeyDown:ke=>{ke.key==="Enter"&&fe()}})})})]})})}),a.jsx("span",{className:"ui-mac__sr","aria-live":"polite",children:F})]})}const Py=`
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
`,Io=p=>typeof p=="number"?`${p}px`:p,Wy=()=>a.jsx("style",{href:"ui-shimmer-loader",precedence:"default",children:Gy});function Ri({width:p,height:x,radius:A,circle:E,className:O,style:I}){const z=Io(p);return a.jsxs(a.Fragment,{children:[a.jsx(Wy,{}),a.jsx("span",{className:["ui-shm",O].filter(Boolean).join(" "),"aria-hidden":"true",style:{flexShrink:E||typeof p=="number"?0:void 0,width:z,height:E?z??Io(x):Io(x),borderRadius:E?"50%":Io(A),...I}})]})}const Gy=`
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
`,p0=["Thinking","Searching the web","Reading sources","Writing response"],Ky=Array.from({length:8},(p,x)=>x),Yy=p=>{if(p<60)return`${p}s`;const x=Math.floor(p/60);if(x<60)return`${x}m ${p%60}s`;const A=Math.floor(x/60);return A<24?`${A}h ${String(x%60).padStart(2,"0")}m`:`${Math.floor(A/24)}d ${A%24}h`};function Xy({phases:p=p0,interval:x=2200,phase:A,loop:E=!1,done:O=!1,doneLabel:I=m=>`Thought for ${Yy(m)}`,size:z="md",variant:c="pill",className:f}){const m=Array.isArray(p)?p.map(le=>String(le??"")):[],_=m.length?m:p0.slice(0,1),u=Number.isFinite(x)&&x>0?Math.max(x,200):2200,[g,w]=R.useState(0),[M,b]=R.useState(()=>Date.now()),[d,l]=R.useState(null),o=d??Math.max(1,Math.round((Date.now()-M)/1e3));O&&d===null&&l(o),!O&&d!==null&&(l(null),b(Date.now()),w(0)),R.useEffect(()=>{if(O||A!==void 0&&Number.isFinite(A)||_.length<2)return;const le=window.setInterval(()=>{w(K=>K+1<_.length?K+1:E?0:K)},u);return()=>window.clearInterval(le)},[O,A,_.length,u,E]);const h=A!==void 0&&Number.isFinite(A)?Math.floor(A):g,v=Math.min(Math.max(h,0),Math.max(_.length-1,0)),T=String((O?typeof I=="function"?I(o):I:_[v])??""),[S,C]=R.useState({key:0,text:T}),[y,D]=R.useState(null);T!==S.text&&(D(S),C({key:S.key+1,text:T}));const $=R.useRef(null),q=R.useRef(null),V=R.useRef(null),B=R.useRef(!1),Q=R.useRef(O).current&&O&&S.key===0,te=R.useRef(()=>{});return te.current=()=>{const le=$.current,K=q.current,k=V.current;if(!le||!K||!k)return;const L=k.scrollWidth+1,F=le.parentElement,X={width:K.style.width,transition:K.style.transition};K.style.transition="none",K.style.width=`${L}px`;const ie=F?getComputedStyle(F):null,H=F&&ie?F.clientWidth-parseFloat(ie.paddingLeft)-parseFloat(ie.paddingRight):0,J=F?Math.floor(H-(le.offsetWidth-K.offsetWidth)):L;K.style.width=X.width,K.getBoundingClientRect(),K.style.transition=X.transition;const Y=J>0&&L>J;le.toggleAttribute("data-cut",Y),K.style.width=`${Y?J:L}px`},R.useLayoutEffect(()=>{const le=q.current;!le||Q||(B.current||(le.style.transition="none"),te.current(),B.current||(le.getBoundingClientRect(),le.style.transition="",B.current=!0))},[S.key,Q]),R.useEffect(()=>{var k;const le=(k=$.current)==null?void 0:k.parentElement;if(Q||!le||typeof ResizeObserver>"u")return;const K=new ResizeObserver(()=>te.current());return K.observe(le),()=>K.disconnect()},[Q]),a.jsxs("span",{ref:$,className:["ui-tlc",f].filter(Boolean).join(" "),"data-size":z,"data-variant":c,"data-done":O||void 0,"data-still":Q||void 0,role:"status","aria-live":"polite",children:[a.jsx("style",{href:"ui-thinking-loader-clean",precedence:"default",children:Zy}),a.jsxs("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[a.jsx("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:Ky.map(le=>a.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${le*45} 8 8)`,style:{animationDelay:`${(le-8)*100}ms`}},le))}),a.jsx("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:a.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),a.jsxs("span",{ref:q,className:"ui-tlc__text",children:[y&&a.jsx("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>D(null),children:y.text},y.key),a.jsx("span",{ref:V,className:["ui-tlc__label",S.key>0&&"ui-tlc__label--in",!O&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":S.text,title:S.text,dir:"auto",children:S.text},S.key)]})]})}const Zy=`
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
`;function Qy({name:p,summary:x,icon:A,status:E,args:O,result:I,error:z,startedAt:c,duration:f,defaultOpen:m=!1,open:_,onOpenChange:u,openOnError:g=!0,onRetry:w,maxCodeHeight:M=220,className:b}){const d=R.useId(),[l,o]=R.useState(m),h=_??l,v=V=>{_===void 0&&o(V),u==null||u(V)},[T,S]=R.useState(E),[C,y]=R.useState(!1);E!==T&&(S(E),_===void 0&&g&&(E==="error"&&!l?(o(!0),y(!0)):T==="error"&&C&&(o(!1),y(!1))));const D=cg(E==="running",c,!1),$=E==="running"?D??0:f??D,q=E==="running"?`${p} running`:E==="success"?`${p} finished`:`${p} failed${z?`: ${z}`:""}`;return a.jsxs("div",{className:["ui-tclc",b].filter(Boolean).join(" "),"data-status":E,"data-open":h||void 0,children:[a.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:dg}),a.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:q}),a.jsxs("button",{type:"button",className:"ui-tclc__head","aria-expanded":h,"aria-controls":`${d}-body`,onClick:()=>{y(!1),v(!h)},children:[a.jsx("span",{className:"ui-tclc__icon","aria-hidden":"true",children:A??a.jsx(lg,{})}),a.jsxs("span",{className:"ui-tclc__main",children:[a.jsx("code",{className:"ui-tclc__name",title:p,children:p}),x!=null&&a.jsx("span",{className:"ui-tclc__summary",dir:"auto",title:typeof x=="string"?x:void 0,children:x})]}),a.jsxs("span",{className:"ui-tclc__status",children:[E==="running"&&a.jsx(t2,{}),E==="success"&&a.jsxs("svg",{className:"ui-tclc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"7"}),a.jsx("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),E==="error"&&a.jsx(_0,{}),a.jsx("span",{className:"ui-tclc__time",children:E==="error"?"Failed":$!=null?ug($,E==="running"):null})]},E),a.jsx(og,{})]}),a.jsx("div",{className:"ui-tclc__body",id:`${d}-body`,inert:!h,children:a.jsx("div",{className:"ui-tclc__clip",children:a.jsxs("div",{className:"ui-tclc__sections",children:[E==="error"&&a.jsxs("div",{className:"ui-tclc__error",children:[a.jsx(_0,{}),a.jsx("p",{className:"ui-tclc__error-text",dir:"auto",children:z??"The tool call failed."}),w&&a.jsxs("button",{type:"button",className:"ui-tclc__retry",onClick:w,children:[a.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),a.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),O!==void 0&&a.jsx(g0,{label:"Arguments",value:O,cap:M}),I!==void 0?a.jsx(g0,{label:"Result",value:I,cap:M}):E==="running"?a.jsxs("div",{className:"ui-tclc__section",children:[a.jsx("div",{className:"ui-tclc__section-head",children:a.jsx("span",{className:"ui-tclc__label",children:"Result"})}),a.jsx("p",{className:"ui-tclc__pending",children:"Waiting for result…"})]}):null,O===void 0&&I===void 0&&E==="success"&&a.jsx("p",{className:"ui-tclc__pending",children:"No arguments or result."})]})})})]})}function Jy({children:p,label:x,runningLabel:A="Using tools…",duration:E,defaultOpen:O=!1,open:I,onOpenChange:z,className:c}){const f=R.useId(),[m,_]=R.useState(O),u=I??m,g=R.Children.toArray(p).filter(R.isValidElement).map(S=>S.props),w=g.some(S=>S.status==="running"),M=g.filter(S=>S.status==="error").length,b=g.reduce((S,C)=>C.status==="running"&&C.startedAt!=null&&(S==null||C.startedAt<S)?C.startedAt:S,void 0),d=cg(w,b,!0),l=g.length&&g.every(S=>S.duration!=null)?g.reduce((S,C)=>S+(C.duration??0),0):null,o=w?d:E??l??d,h=`Used ${g.length.toLocaleString("en-US")} ${g.length===1?"tool":"tools"}`,v=w?A:x??h,T=g.slice(-3);return a.jsxs("div",{className:["ui-tclc-group",c].filter(Boolean).join(" "),"data-running":w||void 0,"data-open":u||void 0,children:[a.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:dg}),a.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:w?A:`${h}${M?`, ${M} failed`:""}`}),a.jsxs("button",{type:"button",className:"ui-tclc-group__head","aria-expanded":u,"aria-controls":`${f}-list`,onClick:()=>{I===void 0&&_(!u),z==null||z(!u)},children:[a.jsx("span",{className:"ui-tclc-group__stack","aria-hidden":"true",children:T.map((S,C)=>a.jsx("span",{className:"ui-tclc__icon",children:S.icon??a.jsx(lg,{})},g.length-T.length+C))}),a.jsxs("span",{className:"ui-tclc-group__title",children:[a.jsx("span",{className:w?"ui-tclc-group__label ui-tclc__shine":"ui-tclc-group__label","data-text":v,children:v}),!w&&M>0&&a.jsxs("span",{className:"ui-tclc-group__failed",children:["· ",M," failed"]}),o!=null&&a.jsxs("span",{className:"ui-tclc-group__time",children:["· ",ug(o,w)]})]},w?"busy":"done"),a.jsx(og,{})]}),a.jsx("div",{className:"ui-tclc__body",id:`${f}-list`,inert:!u,children:a.jsx("div",{className:"ui-tclc__clip",children:a.jsx("div",{className:"ui-tclc-group__list",children:p})})})]})}const m0=640;function g0({label:p,value:x,cap:A}){const{text:E,json:O}=i2(x),I=R.useRef(null),[z,c]=R.useState(!1),[f,m]=R.useState(0);R.useLayoutEffect(()=>{const u=I.current,g=u==null?void 0:u.firstElementChild;if(!u||!g)return;const w=()=>m(u.scrollHeight);w();const M=new ResizeObserver(w);return M.observe(g),()=>M.disconnect()},[E]);const _=f>A+24;return a.jsxs("div",{className:"ui-tclc__section",children:[a.jsxs("div",{className:"ui-tclc__section-head",children:[a.jsx("span",{className:"ui-tclc__label",children:p}),a.jsx(e2,{text:E,label:p.toLowerCase()})]}),a.jsx("pre",{ref:I,className:"ui-tclc__code","data-capped":_&&!z||void 0,"data-scroll":_&&z&&f>m0||void 0,style:_?{maxHeight:z?Math.min(f,m0):A}:void 0,children:a.jsx("code",{children:O?a2(E):E})}),_&&a.jsx("button",{type:"button",className:"ui-tclc__more","aria-expanded":z,onClick:()=>c(!z),children:z?"Show less":"Show all"})]})}function e2({text:p,label:x}){const[A,E]=R.useState(!1);return R.useEffect(()=>{if(!A)return;const O=window.setTimeout(()=>E(!1),1400);return()=>window.clearTimeout(O)},[A]),a.jsxs("button",{type:"button",className:"ui-tclc__copy","data-copied":A||void 0,"aria-label":A?"Copied":`Copy ${x}`,title:A?"Copied":`Copy ${x}`,onClick:()=>r2(p).then(O=>O&&E(!0)),children:[a.jsxs("svg",{className:"ui-tclc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),a.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),a.jsx("svg",{className:"ui-tclc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function t2(){return a.jsxs("svg",{className:"ui-tclc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"6"}),a.jsx("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function _0(){return a.jsxs("svg",{className:"ui-tclc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"7"}),a.jsx("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function og(){return a.jsx("svg",{className:"ui-tclc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:a.jsx("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function lg(){return a.jsx("svg",{viewBox:"0 0 16 16",children:a.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function cg(p,x,A){const E=R.useRef(null),O=R.useRef(0),[I,z]=R.useState(null);return R.useEffect(()=>{if(!p){E.current!==null&&(O.current+=Date.now()-E.current,E.current=null,z(O.current));return}A||(O.current=0),E.current=x??Date.now();const c=()=>z(O.current+Date.now()-(E.current??Date.now()));c();const f=window.setInterval(c,100);return()=>window.clearInterval(f)},[p,x,A]),I}function ug(p,x){if(!x&&p<1e3)return`${Math.max(1,Math.round(p))}ms`;if(p<6e4)return`${(Math.floor(p/100)/10).toFixed(1)}s`;const A=Math.floor(p/1e3);if(A<3600)return`${Math.floor(A/60)}m ${String(A%60).padStart(2,"0")}s`;const E=Math.floor(A/3600);return E<24?`${E}h ${String(Math.floor(A/60)%60).padStart(2,"0")}m`:`${Math.floor(E/24)}d ${E%24}h`}function i2(p){if(typeof p=="string"){const x=p.trim();if(x.startsWith("{")||x.startsWith("["))try{return{text:JSON.stringify(JSON.parse(x),null,2),json:!0}}catch{}return{text:p,json:!1}}try{const x=JSON.stringify(p,null,2);return x===void 0?{text:String(p),json:!1}:{text:x,json:!0}}catch{return{text:String(p),json:!1}}}const s2=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function a2(p){const x=[],A=new RegExp(s2.source,"g");let E=0,O;for(;O=A.exec(p);){if(O.index>E&&x.push(p.slice(E,O.index)),O[1]&&O[2])x.push(a.jsx("span",{className:"ui-tclc__t-key",children:O[1]},O.index),O[2]);else{const I=O[1]?"str":/^[tfn]/.test(O[0])?"lit":"num";x.push(a.jsx("span",{className:`ui-tclc__t-${I}`,children:O[0]},O.index))}E=O.index+O[0].length}return E<p.length&&x.push(p.slice(E)),x}async function r2(p){try{return await navigator.clipboard.writeText(p),!0}catch{const x=document.createElement("textarea");x.value=p,x.style.cssText="position:fixed;opacity:0",document.body.appendChild(x),x.select();const A=document.execCommand("copy");return x.remove(),A}}const dg=`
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
`,n2=({events:p,loading:x=!1,isRunning:A=!1,showThinking:E=!0,onApprove:O})=>{const I=R.useMemo(()=>l2(p),[p]);if(x&&p.length===0)return a.jsxs("div",{"aria-busy":"true","aria-label":"Loading conversation",style:{maxWidth:740,width:"100%",margin:"0 auto",display:"flex",flexDirection:"column",gap:18},children:[a.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:a.jsx(Ri,{width:"42%",height:38,radius:14})}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[a.jsx(Ri,{width:"88%",height:14}),a.jsx(Ri,{width:"76%",height:14}),a.jsx(Ri,{width:"64%",height:14})]}),a.jsx(Ri,{width:"100%",height:42,radius:10}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[a.jsx(Ri,{width:"92%",height:14}),a.jsx(Ri,{width:"70%",height:14})]})]});const z=I[I.length-1],c=(z==null?void 0:z.type)==="tool_group"&&z.tools.some(_=>_.tool_status==="running"),f=(z==null?void 0:z.type)==="event"&&z.event.kind==="approval_request",m=E&&A&&!c&&!f;return a.jsxs("div",{style:{maxWidth:740,width:"100%",margin:"0 auto",display:"flex",flexDirection:"column",gap:16},children:[I.map((_,u)=>{if(_.type==="tool_group"){if(_.tools.length===1){const d=_.tools[0];return a.jsx(v0,{tool:d},`tc_${d.tool_id||u}`)}const M=_.tools.some(d=>d.tool_status==="running"),b=_.tools.some(d=>d.tool_status==="error");return a.jsx(Jy,{label:d2(_.tools),runningLabel:"Working…",defaultOpen:M||b,children:_.tools.map((d,l)=>a.jsx(v0,{tool:d},`${d.tool_id||l}`))},`tg_${u}`)}const g=_.event;if(g.kind==="user")return a.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:a.jsx("div",{className:"user-bubble",children:g.content})},`u_${g.index}_${u}`);if(g.kind==="approval_request")return a.jsx(o2,{event:g,events:p,onApprove:O},g.approval_id||`apr_${u}`);if(g.kind==="approval_resolved")return null;if(g.kind==="error")return a.jsx("div",{style:{alignSelf:"flex-start",maxWidth:"100%"},children:a.jsx(at,{tone:"danger",style:{whiteSpace:"pre-wrap",padding:"6px 10px",height:"auto"},children:g.content})},`err_${u}`);if(g.kind==="status")return a.jsx("div",{style:{fontSize:12,color:"var(--muted)"},children:g.content},`st_${u}`);const w=g.content||"";return a.jsxs("div",{"data-ui-message":!0,style:{display:"flex",flexDirection:"column",gap:6},children:[a.jsx(eg,{content:w}),a.jsx(Vy,{text:w,actions:["copy"]})]},`a_${g.index}_${u}`)}),m&&a.jsx("div",{children:a.jsx(Xy,{phases:["Running agent","Streaming output"],size:"sm",variant:"pill"})})]})},v0=({tool:p})=>{const x=c2(p.tool_status),A=p.tool_name||"tool",E=fg(A,p.parsedArgs,x);return a.jsx(Qy,{name:A,summary:E,icon:u2(A),status:x,args:p.parsedArgs,result:p.mergedOutput,error:p.parsedError,startedAt:x==="running"&&p.timestamp?p.timestamp*1e3:void 0})},o2=({event:p,events:x,onApprove:A})=>{const E=x.find(g=>g.kind==="approval_resolved"&&g.approval_id===p.approval_id),[O,I]=R.useState(null),z=(E==null?void 0:E.approved)!==void 0?E.approved:O,c=z===null?"pending":z?"approved":"denied",f=hg(p.tool_args),m=[];if(f&&typeof f=="object")for(const[g,w]of Object.entries(f).slice(0,5))m.push({label:g,value:typeof w=="string"?w:JSON.stringify(w)});else typeof f=="string"&&f&&m.push({label:"Arguments",value:f});const _=p.tool_name||"tool",u=/bash|exec|command|shell|delete|remove|write|rm/i.test(_)?"high":"medium";return a.jsx(zy,{title:`Approve ${_}`,description:fg(_,f,"running"),risk:u,details:m.length>0?m:void 0,status:c,allowAlways:!1,actions:"card",label:"Human approval required",onApprove:async()=>{p.approval_id&&(I(!0),await A(p.approval_id,!0))},onDeny:async()=>{p.approval_id&&(I(!1),await A(p.approval_id,!1))}})};function l2(p){const x=[],A=new Map;let E=null;for(const O of p){if(O.kind==="tool_call"){const I=(O.tool_name||"").toLowerCase();if(I==="tool_result"||I==="tool_output"){const _=O.tool_id&&A.get(O.tool_id)||E,u=b0(O.tool_output||O.content);if(_&&u!==void 0){_.mergedOutput=u,O.tool_status==="error"?(_.tool_status="error",_.parsedError=typeof u=="string"?u:JSON.stringify(u)):_.tool_status==="running"&&(_.tool_status="success");continue}}const z=hg(O.tool_args),c=b0(O.tool_output),f={...O,parsedArgs:z,mergedOutput:c,parsedError:O.tool_status==="error"&&typeof c=="string"?c:void 0};O.tool_id&&A.set(O.tool_id,f),E=f;const m=x[x.length-1];m&&m.type==="tool_group"?m.tools.push(f):x.push({type:"tool_group",tools:[f]});continue}O.kind!=="thinking_summary"&&x.push({type:"event",event:O})}return x}function hg(p){if(!p)return;const x=p.trim();if(x)try{const A=JSON.parse(x);return A&&typeof A=="object"&&!Array.isArray(A)?A:x}catch{return x}}function b0(p){if(!p)return;const x=p.trim();if(x)try{return JSON.parse(x)}catch{return x}}function c2(p){return p==="error"?"error":p==="success"?"success":"running"}function u2(p){const x=p.toLowerCase();return/read|view|open|file|cat/.test(x)?a.jsx(sr,{size:14}):/edit|write|patch|replace/.test(x)?a.jsx(I1,{size:14}):/run|cmd|bash|exec|shell|command|terminal/.test(x)?a.jsx(Y0,{size:14}):/find|grep|search|list/.test(x)?a.jsx(nn,{size:14}):/web|url|fetch|browser|tavily/.test(x)?a.jsx(Q1,{size:14}):a.jsx(Hb,{size:14})}function fg(p,x,A){if(!x)return A==="running"?void 0:p;if(typeof x=="string")return x.length>72?x.slice(0,69)+"…":x;const E=["CommandLine","command","cmd","AbsolutePath","TargetFile","Path","path","query","SearchPath","url"];for(const O of E){const I=x[O];if(typeof I=="string"&&I.trim()){const z=I.trim();return z.length>72?z.slice(0,69)+"…":z}}}function d2(p){const x=p.length;return p.every(O=>/read|view|list|find|grep|search/i.test(O.tool_name||""))?`Inspected ${x} steps`:p.every(O=>/run|cmd|bash|exec|command|shell/i.test(O.tool_name||""))?`Ran ${x} commands`:`Worked through ${x} tool calls`}const h2=({open:p,onClose:x,sourceHarness:A,sourceSessionId:E,sourceScope:O,harnesses:I,scopes:z,roots:c,defaultRootId:f,onSubmit:m})=>{var q,V,B;const _=I.filter(G=>G.id!==A&&G.installed),[u,g]=R.useState(((q=_[0])==null?void 0:q.id)||"codex"),[w,M]=R.useState(((V=z[0])==null?void 0:V.name)||"wsl"),[b,d]=R.useState(f||((B=c[0])==null?void 0:B.id)||""),[l,o]=R.useState("review"),[h,v]=R.useState("Review recent changes and verify edge cases."),[T,S]=R.useState(!1);R.useEffect(()=>{f&&d(f)},[f]);const C=async G=>{G==null||G.preventDefault(),S(!0);try{await m({target_harness:u,target_scope:w,root_id:b,mode:l,instruction:h}),x()}finally{S(!1)}},y=I.map(G=>({value:G.id,label:G.name,description:G.installed?`Tier ${G.tier}`:"Not detected on host"})),D=z.map(G=>({value:G.name,label:G.display_name||G.name,description:G.os})),$=c.map(G=>({value:G.id,label:G.name,description:`${G.mode.toUpperCase()} · ${G.path}`}));return a.jsx(od,{open:p,onOpenChange:G=>{G||x()},title:"Cross-Harness Handoff",description:a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:["Transfers context & live Git diff from ",a.jsx(at,{tone:"purple",children:A}),a.jsx("span",{className:"mono",children:E.slice(0,8)}),a.jsx(at,{children:O})]}),footer:a.jsxs(a.Fragment,{children:[a.jsx(tt,{type:"button",variant:"ghost",onClick:x,children:"Cancel"}),a.jsx(tt,{type:"submit",form:"handoff-form",variant:"primary",loading:T,children:"Run Handoff"})]}),children:a.jsxs("form",{id:"handoff-form",onSubmit:C,style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[a.jsx(Ci,{label:"Target Harness",options:y,value:u,onChange:G=>g(G)}),a.jsx(Ci,{label:"Target Scope",options:D,value:w,onChange:G=>M(G)})]}),a.jsx(Ci,{label:"Workspace Root",options:$,value:b,onChange:G=>d(G)}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[a.jsx("span",{style:{fontSize:12,fontWeight:500,color:"var(--text-2)"},children:"Handoff Mode"}),a.jsx(ld,{"aria-label":"Handoff Mode",value:l,onChange:G=>o(G),options:[{value:"review",label:"Review & Critique"},{value:"continue",label:"Continue Coding"}]})]}),a.jsxs("div",{children:[a.jsx("label",{htmlFor:"handoff-instruction",style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:5},children:"Instruction"}),a.jsx("textarea",{id:"handoff-instruction",className:"textarea",rows:3,style:{width:"100%",resize:"vertical"},value:h,onChange:G=>v(G.target.value)})]})]})})},si=(p,x=14)=>a.jsx("svg",{width:x,height:x,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:p}),f2={read:si(a.jsxs(a.Fragment,{children:[a.jsx("path",{d:"M4 1.75h5.25L12 4.5v9.75H4z"}),a.jsx("path",{d:"M9 1.75V4.75h3M6.25 8h3.5M6.25 10.5h3.5"})]}),12),search:si(a.jsxs(a.Fragment,{children:[a.jsx("circle",{cx:"7.25",cy:"7.25",r:"4.25"}),a.jsx("path",{d:"m10.5 10.5 3.25 3.25"})]}),12),edit:si(a.jsxs(a.Fragment,{children:[a.jsx("path",{d:"M10.75 2.75 13.25 5.25 6 12.5H3.5V10z"}),a.jsx("path",{d:"m9.25 4.25 2.5 2.5"})]}),12),run:si(a.jsxs(a.Fragment,{children:[a.jsx("rect",{x:"1.75",y:"2.75",width:"12.5",height:"10.5",rx:"2"}),a.jsx("path",{d:"m4.75 6.25 2 1.75-2 1.75M8.5 10h2.75"})]}),12),think:si(a.jsx("path",{d:"M8 1.75c.4 3.1 1.6 4.4 4.75 4.75-3.15.35-4.35 1.65-4.75 4.75-.4-3.1-1.6-4.4-4.75-4.75C6.4 6.15 7.6 4.85 8 1.75z"}),12),web:si(a.jsxs(a.Fragment,{children:[a.jsx("circle",{cx:"8",cy:"8",r:"6.25"}),a.jsx("path",{d:"M1.75 8h12.5M8 1.75c1.75 1.9 2.6 4 2.6 6.25S9.75 12.35 8 14.25C6.25 12.35 5.4 10.25 5.4 8S6.25 3.65 8 1.75z"})]}),12)},x0={read:"Read",search:"Search",edit:"Edit",run:"Terminal",think:"Thinking",web:"Web"},p2=()=>si(a.jsx("path",{d:"m5 3 3 3 3-3M5 13l3-3 3 3"}),12),m2=()=>si(a.jsx("path",{d:"M6 4v8M10 4v8"}),11),g2=()=>si(a.jsx("path",{d:"M5.5 3.75v8.5L12 8z"}),11),Bu=()=>si(a.jsx("path",{d:"m5 5 6 6M11 5l-6 6"}),11),_2=()=>si(a.jsx("path",{d:"m3.75 8.25 2.75 2.75 5.75-6"}),11),v2=()=>si(a.jsxs(a.Fragment,{children:[a.jsx("path",{d:"M7.13 2.5a1 1 0 0 1 1.74 0l5.5 9.75a1 1 0 0 1-.87 1.5H2.5a1 1 0 0 1-.87-1.5z"}),a.jsx("path",{d:"M8 6.25v3M8 11.5v.25"})]}),11),b2=()=>si(a.jsx("path",{d:"M5.5 10.5 10.75 5.25M6 5h4.75v4.75"}),12),x2=()=>si(a.jsx("path",{d:"M3.25 8a4.75 4.75 0 1 0 1.4-3.35M3.25 2.75v2.5h2.5"}),12),Hu=p=>{const x=Math.max(0,Math.floor(p/1e3)),A=Math.floor(x/3600),E=Math.floor(x%3600/60),O=I=>String(I).padStart(2,"0");return A?`${A}:${O(E)}:${O(x%60)}`:`${E}:${O(x%60)}`},an=p=>{const x=Math.max(0,Math.floor(p/1e3));return x<60?`${x}s`:`${Math.floor(x/60)}m ${String(x%60).padStart(2,"0")}s`},Jr=p=>p<1e4?`${(Math.max(0,p)/1e3).toFixed(1)}s`:an(p),y0=p=>p>0&&p<.001?"<$0.001":p<1?`$${p.toFixed(3)}`:`$${p.toFixed(2)}`,w0=new Intl.NumberFormat("en-US"),en={idle:"Idle",running:"Running",waiting:"Needs you",paused:"Paused",finished:"Finished",failed:"Failed",cancelled:"Cancelled"};function S0({id:p,className:x,children:A}){const E=R.useRef({id:p,node:A}),[O,I]=R.useState(null);return E.current.id!==p&&(O==null?void 0:O.id)!==E.current.id&&I(E.current),R.useLayoutEffect(()=>{E.current={id:p,node:A}}),a.jsxs("span",{className:["ui-agmc__roll",x].filter(Boolean).join(" "),children:[O&&a.jsx("span",{className:"ui-agmc__roll-layer","data-leaving":"","aria-hidden":"true",onAnimationEnd:z=>z.target===z.currentTarget&&I(null),children:O.node},`out-${O.id}`),a.jsx("span",{className:"ui-agmc__roll-layer","data-coming":O?"":void 0,children:A},p)]})}function Uu({id:p,className:x,children:A}){const E=R.useRef({id:p,node:A}),[O,I]=R.useState(null);E.current.id!==p&&(O==null?void 0:O.id)!==E.current.id&&I(E.current),R.useLayoutEffect(()=>{E.current={id:p,node:A}});const z=R.useRef(null),[c,f]=R.useState();return R.useLayoutEffect(()=>{var _;const m=(_=z.current)==null?void 0:_.offsetWidth;m!=null&&m!==c&&f(m)}),a.jsxs("span",{className:["ui-agmc__morph",x].filter(Boolean).join(" "),style:{width:c},children:[O&&a.jsx("span",{className:"ui-agmc__morph-layer","data-leaving":"","aria-hidden":"true",inert:!0,onAnimationEnd:m=>m.target===m.currentTarget&&I(null),children:O.node},`out-${O.id}`),a.jsx("span",{ref:z,className:"ui-agmc__morph-layer","data-coming":O?"":void 0,children:A},p)]})}function y2({state:p="idle",agent:x={name:"Agent"},steps:A=[],current:E,since:O,until:I,pausedFor:z=0,cost:c,ask:f,outcome:m,error:_,defaultFolded:u=!1,onPause:g,onResume:w,onCancel:M,onAllow:b,onDecline:d,onRetry:l,onOpenLog:o,className:h}){const v=R.useId(),[T,S]=R.useState(u),C=R.useRef(null),y=R.useRef(null),D=R.useRef(!1);R.useEffect(()=>{var oe;D.current&&(D.current=!1,(oe=(T?C:y).current)==null||oe.focus())},[T]);const $=oe=>{D.current=!0,S(oe)},[q,V]=R.useState(null),[B,G]=R.useState(null),Q=q??(B==null?void 0:B.id)??null,te=R.useRef(null),le=R.useRef(null),K=(oe,Se)=>G(pe=>(pe==null?void 0:pe.id)===oe?null:{id:oe,from:Se}),k=oe=>{var pe,Ce;const Se=B==null?void 0:B.id;G(null),Se&&((Ce=(pe=te.current)==null?void 0:pe.querySelector(`[data-id="${CSS.escape(Se)}"] .ui-agmc__step-hit`))==null||Ce.focus())};R.useEffect(()=>{var Se,pe;if(!B)return;(pe=(Se=le.current)==null?void 0:Se.querySelector(".ui-agmc__info-close"))==null||pe.focus({preventScroll:!0});const oe=Ce=>{var Ae,je;const Ne=Ce.target;!((Ae=le.current)!=null&&Ae.contains(Ne))&&!((je=Ne.closest)!=null&&je.call(Ne,".ui-agmc__step, .ui-agmc__strip .ui-agmc__seg"))&&G(null)};return document.addEventListener("pointerdown",oe),()=>document.removeEventListener("pointerdown",oe)},[B==null?void 0:B.id]),R.useLayoutEffect(()=>{const oe=te.current,Se=le.current;if(!B||!oe||!Se)return;const pe=B.from==="row"?oe.querySelector(`[data-id="${CSS.escape(B.id)}"]`):oe.querySelector(".ui-agmc__strip-wrap");pe&&(Se.style.top=`${pe.getBoundingClientRect().bottom-oe.getBoundingClientRect().top+6}px`)});const L=R.useRef(null),F=R.useRef(0);R.useEffect(()=>()=>window.clearTimeout(F.current),[]);const X=(oe,Se=!1)=>({onPointerEnter:()=>{window.clearTimeout(F.current),V(oe);const pe=L.current,Ce=Se?pe==null?void 0:pe.querySelector(`[data-id="${CSS.escape(oe)}"]`):null;pe&&Ce&&(Ce.offsetTop<pe.scrollTop||Ce.offsetTop+Ce.offsetHeight>pe.scrollTop+pe.clientHeight)&&pe.scrollTo({top:Ce.offsetTop-pe.clientHeight/2+Ce.offsetHeight/2,behavior:"smooth"})},onPointerLeave:()=>{window.clearTimeout(F.current),F.current=window.setTimeout(()=>V(pe=>pe===oe?null:pe),70)}}),[ie,H]=R.useState({top:!1,bottom:!1}),J=()=>{const oe=L.current;if(!oe)return;const Se={top:oe.scrollTop>2,bottom:oe.scrollTop+oe.clientHeight<oe.scrollHeight-2};H(pe=>pe.top===Se.top&&pe.bottom===Se.bottom?pe:Se)},Y=p==="running"||p==="waiting",[P,N]=R.useState(()=>Date.now());R.useEffect(()=>{if(!Y)return;const oe=window.setInterval(()=>N(Date.now()),100);return()=>window.clearInterval(oe)},[Y]);const ce=R.useRef(P);Y&&(ce.current=P);const Z=Y?P:ce.current,fe=O?Math.max(0,(I??Z)-O-z):0,W=oe=>{p!=="waiting"||oe.target!==oe.currentTarget||(oe.key==="Enter"&&b?(oe.preventDefault(),b()):oe.key==="Escape"&&d&&(oe.preventDefault(),d()))},ne=A.find(oe=>oe.state==="running"),ae=Math.min(A.length,A.filter(oe=>oe.state!=="queued").length),be=E??(ne?{label:ne.label,kind:ne.kind,icon:ne.icon}:void 0),ve=oe=>(oe==null?void 0:oe.icon)??f2[(oe==null?void 0:oe.kind)??"think"],Ee=oe=>oe.state==="running"?oe.since?Math.max(0,Z-oe.since):0:oe.took??0,Ue=m&&(m.added!=null||m.removed!=null),Me=`${x.name}: ${en[p]}${p==="running"&&be?` – ${be.label}`:""}${p==="waiting"&&f?` – ${f.title}`:""}`,Oe=A.filter(oe=>oe.state!=="queued"),Ie=Oe.reduce((oe,Se)=>oe+Math.max(Ee(Se),1),0),Fe=Oe.filter(oe=>oe.state!=="running").reverse(),Re=B?Oe.find(oe=>oe.id===B.id):void 0,ke=Re?Re.since!=null&&O!=null?Math.max(0,Re.since-O):Oe.slice(0,Oe.indexOf(Re)).reduce((oe,Se)=>oe+Ee(Se),0):0;R.useEffect(()=>{B&&!Re&&G(null)},[B,Re]),R.useEffect(J,[Fe.length,T]);const Be=[],ut=new Map,rt=(oe,Se,pe,Ce)=>{const Ne=R.isValidElement(Se.icon)?Se.icon.type:Se.icon??`kind-${Se.kind??"think"}`,Ae=ut.get(Ne);if(Ae!=null){Be[Ae]={...Be[Ae],live:Ce??Be[Ae].live,tip:pe};return}ut.set(Ne,Be.length),Be.push({id:oe,icon:ve(Se),live:Ce,tip:pe})};Oe.forEach(oe=>rt(oe.id,oe,{title:oe.label,sub:[oe.tool??x0[oe.kind??"think"],oe.state==="failed"?"Failed":Jr(Ee(oe))].join(" · ")},oe.state==="running"&&p==="running"?"run":void 0)),p==="waiting"&&(f!=null&&f.icon)&&rt("ask",{icon:f.icon},{title:f.title,sub:"Waiting on you"},"ask");const st=Be.slice(-4),mt=(oe,Se)=>a.jsxs("span",{className:oe,"aria-hidden":"true",children:[Oe.map(pe=>a.jsx("span",{className:"ui-agmc__seg","data-state":pe.state,"data-hot":Q===pe.id?"":void 0,style:{flexGrow:Math.max(Ee(pe),1)/Ie},title:`${pe.label} · ${Jr(Ee(pe))}`,...X(pe.id,!0),onClick:()=>K(pe.id,"bar")},pe.id)),p==="waiting"&&a.jsx("span",{className:"ui-agmc__seg","data-state":"waiting"})]}),_t=p==="running"&&be?{id:`r-${be.label}`,node:a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"ui-agmc__tile",children:ve(be)}),a.jsx("span",{className:"ui-agmc__task ui-agmc__shine",children:be.label})]})}:p==="waiting"?{id:`w-${(f==null?void 0:f.title)??""}-${(f==null?void 0:f.command)??""}`,node:a.jsxs(a.Fragment,{children:[(f==null?void 0:f.icon)&&a.jsx("span",{className:"ui-agmc__tile",children:f.icon}),a.jsx("span",{className:"ui-agmc__task",children:(f==null?void 0:f.title)??"Waiting on you"}),(f==null?void 0:f.command)&&a.jsx("code",{className:"ui-agmc__code",title:f.command,children:f.command})]})}:p==="paused"?{id:"p",node:a.jsxs("span",{className:"ui-agmc__task ui-agmc__task--quiet",children:["Paused",be?` · ${be.label}`:""]})}:p==="finished"?{id:"f",node:a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"ui-agmc__task",children:["Finished in ",an(fe)]}),Ue&&a.jsxs("span",{className:"ui-agmc__diff",children:[a.jsxs("span",{className:"ui-agmc__add",children:["+",w0.format(m.added??0)]}),a.jsxs("span",{className:"ui-agmc__del",children:["−",w0.format(m.removed??0)]})]}),(m==null?void 0:m.files)!=null&&a.jsx("span",{className:"ui-agmc__note",children:m.files===1?"1 file":`${m.files} files`}),(m==null?void 0:m.note)&&a.jsx("span",{className:"ui-agmc__note",children:m.note})]})}:p==="failed"?{id:`x-${_??""}`,node:a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"ui-agmc__flag","aria-hidden":"true"}),a.jsx("span",{className:"ui-agmc__task",children:_??"Something went wrong"})]})}:p==="cancelled"?{id:"c",node:a.jsxs("span",{className:"ui-agmc__task ui-agmc__task--quiet",children:["Cancelled after ",an(fe)]})}:{id:"i",node:a.jsx("span",{className:"ui-agmc__task ui-agmc__task--quiet",children:"No task yet"})},Ke=x.mark??x.name.trim().slice(0,1).toUpperCase(),jt=O!=null&&(p==="running"||p==="paused"||p==="waiting"||p==="failed");return a.jsxs("div",{className:["ui-agmc",h].filter(Boolean).join(" "),"data-status":p,"data-folded":T?"":void 0,"data-pointing":Q?"":void 0,onKeyDown:oe=>{oe.key==="Escape"&&B&&(oe.stopPropagation(),k())},children:[a.jsx("style",{href:"ui-agent-monitor-clean",precedence:"default",children:w2}),T?a.jsxs("button",{ref:C,type:"button",className:"ui-agmc__icon",title:Me,"aria-label":`${Me} – open`,"aria-expanded":!1,"aria-controls":v,onClick:()=>$(!1),children:[a.jsx("span",{className:"ui-agmc__face","aria-hidden":"true",children:Ke}),a.jsx("span",{className:"ui-agmc__icon-name",children:x.name}),st.length>0&&a.jsxs("span",{className:"ui-agmc__tools","aria-hidden":"true",children:[Be.length>st.length&&a.jsxs("span",{className:"ui-agmc__tools-more",children:["+",Be.length-st.length]}),st.map(oe=>a.jsxs("span",{className:"ui-agmc__tool","data-live":oe.live,children:[oe.icon,a.jsxs("span",{className:"ui-agmc__tip",children:[a.jsx("span",{className:"ui-agmc__tip-title",children:oe.tip.title}),oe.tip.sub&&a.jsx("span",{className:"ui-agmc__tip-sub",children:oe.tip.sub})]})]},oe.id))]}),a.jsx(Uu,{id:p==="running"||p==="paused"?"clock":p,className:"ui-agmc__icon-end",children:p==="finished"?a.jsxs("span",{className:"ui-agmc__done-tag","data-tone":"done",children:[a.jsx(_2,{}),an(fe)]}):p==="waiting"?a.jsxs("span",{className:"ui-agmc__done-tag","data-tone":"ask",children:[a.jsx(v2,{}),en[p]]}):p==="failed"?a.jsxs("span",{className:"ui-agmc__done-tag","data-tone":"fail",children:[a.jsx(Bu,{}),en[p]]}):a.jsx("span",{className:["ui-agmc__icon-meta",p==="running"?"ui-agmc__shine":""].filter(Boolean).join(" "),"data-status":p,children:p==="running"||p==="paused"?Hu(fe):en[p]})})]}):a.jsxs("section",{ref:te,id:v,className:"ui-agmc__card","aria-label":Me,tabIndex:p==="waiting"?0:void 0,onKeyDown:W,children:[a.jsxs("div",{className:"ui-agmc__top",children:[a.jsx("span",{className:"ui-agmc__face","aria-hidden":"true",children:Ke}),a.jsxs("span",{className:"ui-agmc__who",children:[a.jsx("span",{className:"ui-agmc__name",children:x.name}),x.role&&a.jsx("span",{className:"ui-agmc__role",children:x.role})]}),c!=null&&p!=="idle"&&a.jsx("span",{className:"ui-agmc__cost","data-live":Y?"":void 0,"aria-label":`Cost so far ${y0(c)}`,children:y0(c)}),a.jsxs("span",{className:"ui-agmc__state","data-status":p,children:[a.jsx("span",{className:"ui-agmc__dot"}),a.jsx(S0,{id:p,children:en[p]})]}),a.jsx("button",{ref:y,type:"button",className:"ui-agmc__fold","aria-label":"Fold away",title:"Fold away","aria-expanded":!0,"aria-controls":v,onClick:()=>$(!0),children:a.jsx(p2,{})})]}),a.jsxs("div",{className:"ui-agmc__well","data-status":p,children:[a.jsx(S0,{id:_t.id,className:"ui-agmc__well-line",children:_t.node}),jt&&a.jsx("span",{className:"ui-agmc__clock","aria-label":`Running for ${an(fe)}`,children:Hu(fe)})]}),Oe.length>0&&a.jsx("div",{className:"ui-agmc__strip-wrap",role:"img","aria-label":Oe.map(oe=>`${oe.label}, ${Jr(Ee(oe))}`).join("; "),children:mt("ui-agmc__strip")}),Fe.length>0&&a.jsx("ol",{ref:L,className:"ui-agmc__steps",style:{"--ui-agmc-shown":Math.min(Fe.length,3)},"data-fade-top":ie.top?"":void 0,"data-fade-bottom":ie.bottom?"":void 0,tabIndex:Fe.length>3?0:void 0,"aria-label":Fe.length>3?"Finished steps":void 0,onScroll:J,children:Fe.map(oe=>a.jsxs("li",{className:"ui-agmc__step","data-id":oe.id,"data-state":oe.state,"data-hot":Q===oe.id?"":void 0,...X(oe.id),children:[a.jsx("button",{type:"button",className:"ui-agmc__step-hit","aria-label":`${oe.label} – details`,"aria-expanded":(B==null?void 0:B.id)===oe.id,onClick:()=>K(oe.id,"row")}),a.jsx("span",{className:"ui-agmc__step-icon",children:ve(oe)}),a.jsx("span",{className:"ui-agmc__step-label",title:oe.label,children:oe.label}),a.jsx("span",{className:"ui-agmc__step-time",children:oe.state==="failed"?"Failed":Jr(Ee(oe))})]},oe.id))}),Re&&a.jsxs("div",{ref:le,className:"ui-agmc__info",role:"dialog","aria-label":Re.label,"data-state":Re.state,children:[a.jsxs("div",{className:"ui-agmc__info-head",children:[a.jsx("span",{className:"ui-agmc__tile",children:ve(Re)}),a.jsxs("span",{className:"ui-agmc__info-title",children:[a.jsx("span",{className:"ui-agmc__info-label",children:Re.label}),a.jsx("span",{className:"ui-agmc__info-sub",children:Re.tool??x0[Re.kind??"think"]})]}),a.jsx("button",{type:"button",className:"ui-agmc__info-close","aria-label":"Close",onClick:()=>k(),children:a.jsx(Bu,{})})]}),a.jsxs("dl",{className:"ui-agmc__info-facts",children:[a.jsxs("div",{children:[a.jsx("dt",{children:"Started"}),a.jsxs("dd",{children:["+",Hu(ke)]})]}),a.jsxs("div",{children:[a.jsx("dt",{children:"Took"}),a.jsx("dd",{children:Jr(Ee(Re))})]}),a.jsxs("div",{children:[a.jsx("dt",{children:"Share"}),a.jsxs("dd",{children:[Math.max(1,Math.round(Math.max(Ee(Re),1)/Ie*100)),"%"]})]}),a.jsxs("div",{children:[a.jsx("dt",{children:"State"}),a.jsx("dd",{"data-state":Re.state,children:Re.state==="running"?"Running":Re.state==="failed"?"Failed":"Done"})]})]}),Re.detail&&a.jsx("p",{className:"ui-agmc__info-detail",children:Re.detail}),Re.output&&a.jsx("code",{className:"ui-agmc__info-output",title:Re.output,children:Re.output})]},Re.id),a.jsxs("div",{className:"ui-agmc__foot",children:[a.jsx(Uu,{id:p==="waiting"?"answer":p==="failed"&&l?"retry":p==="running"||p==="paused"?"steer":"none",className:"ui-agmc__controls",children:p==="waiting"?a.jsxs(a.Fragment,{children:[d&&a.jsxs("button",{type:"button",className:"ui-agmc__btn",onClick:d,children:["Decline ",a.jsx("kbd",{children:"Esc"})]}),b&&a.jsxs("button",{type:"button",className:"ui-agmc__btn ui-agmc__btn--go",onClick:b,children:["Allow ",a.jsx("kbd",{children:"⏎"})]})]}):p==="failed"&&l?a.jsxs("button",{type:"button",className:"ui-agmc__btn ui-agmc__btn--go",onClick:l,children:[a.jsx(x2,{})," Try again"]}):(p==="running"||p==="paused")&&(g||w||M)&&a.jsxs("span",{className:"ui-agmc__group",children:[(p==="running"?g:w)&&a.jsx("button",{type:"button",className:"ui-agmc__seg-btn",onClick:p==="running"?g:w,children:a.jsxs(Uu,{id:p,className:"ui-agmc__seg-label",children:[p==="running"?a.jsx(m2,{}):a.jsx(g2,{}),p==="running"?"Pause":"Resume"]})}),M&&a.jsxs("button",{type:"button",className:"ui-agmc__seg-btn",onClick:M,children:[a.jsx(Bu,{})," Cancel"]})]})}),a.jsx("span",{className:"ui-agmc__where",children:A.length>0&&p!=="idle"?`${ae}/${A.length}`:""}),o&&a.jsxs("button",{type:"button",className:"ui-agmc__btn ui-agmc__btn--quiet",onClick:o,children:["Log ",a.jsx(b2,{})]})]})]})]})}const w2=`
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
`,qo={antigravity:"Antigravity","claude-code":"Claude Code",codex:"OpenAI Codex",dsh:"DeepSeek Harness",opencode:"OpenCode",codebuddy:"WorkBuddy",trae:"Trae",qoder:"Qoder"},C0=["antigravity","claude-code","codex","dsh","codebuddy","opencode","trae","qoder"],S2=({rpc:p,hostInfo:x,queuedPrompt:A})=>{var Ke,jt,oe,Se;const[E,O]=R.useState([]),[I,z]=R.useState([]),[c,f]=R.useState([]),[m,_]=R.useState({}),[u,g]=R.useState(!1),[w,M]=R.useState(!1),[b,d]=R.useState(!1),[l,o]=R.useState(""),[h,v]=R.useState(!1),[T,S]=R.useState("all"),[C,y]=R.useState(()=>localStorage.getItem("reins_chat_rail_open")!=="0"),[D,$]=R.useState(()=>{try{const pe=JSON.parse(localStorage.getItem("reins_chat_rail_sizes")||"");if(Array.isArray(pe)&&pe.length===2&&pe[0]>0&&pe[1]>0)return pe}catch{}return[25,75]}),[q,V]=R.useState({}),[B,G]=R.useState({});R.useEffect(()=>{localStorage.setItem("reins_chat_rail_open",C?"1":"0")},[C]);const[Q,te]=R.useState(null),[le,K]=R.useState(""),[k,L]=R.useState([]),[F,X]=R.useState("antigravity"),[ie,H]=R.useState(((Ke=x==null?void 0:x.scopes[0])==null?void 0:Ke.name)||"wsl"),[J,Y]=R.useState(((jt=x==null?void 0:x.roots[0])==null?void 0:jt.id)||""),[P,N]=R.useState(!1),[ce,Z]=R.useState(""),[se,fe]=R.useState(!1);R.useEffect(()=>{var pe,Ce;(pe=x==null?void 0:x.scopes)!=null&&pe.length&&!x.scopes.some(Ne=>Ne.name===ie)&&H(x.scopes[0].name),(Ce=x==null?void 0:x.roots)!=null&&Ce.length&&!x.roots.some(Ne=>Ne.id===J)&&Y(x.roots[0].id)},[x]);const W=async(pe=!1)=>{p&&(g(!0),M(!0),p.call("harness.sessions",{limit:120}).then(Ce=>f(Ce.sessions||[])).catch(Ce=>Z(Ce.message||"Failed to list sessions")).finally(()=>g(!1)),p.call("harness.catalog",{}).then(Ce=>z(Ce.catalogs||[])).catch(()=>{}),p.call("harness.active_runs",{}).then(Ce=>{const Ne={};for(const Ae of Ce.runs||[])Ne[Ae.run_id]=Ae;_(Ne)}).catch(()=>{}),p.call("harness.probe",{refresh:pe}).then(Ce=>O(Ce.harnesses||[])).catch(()=>{}).finally(()=>M(!1)))};R.useEffect(()=>{W(!1)},[p]),R.useEffect(()=>{if(p)return p.onNotification(pe=>{if(pe.method==="harness.event"){const Ce=pe.params;_(Ne=>{var Ye;const Ae=Ne[Ce.run_id]||{run_id:Ce.run_id,harness:Ce.harness,scope:Ce.scope,session_id:Ce.session_id,status:Ce.status||"running",events:[],started_at:Math.floor(Date.now()/1e3)},je=(Ye=Ce.event)!=null&&Ye.kind?[...Ae.events,Ce.event]:Ae.events;return{...Ne,[Ce.run_id]:{...Ae,session_id:Ce.session_id||Ae.session_id,status:Ce.status||Ae.status,events:je}}})}})},[p]);const ne=pe=>{X(pe);const Ce=I.find(Ne=>Ne.harness===pe);Ce!=null&&Ce.locked_scope&&H(Ce.locked_scope)},ae=async pe=>{if(!p)return;K(""),te(pe),ne(pe.harness),pe.scope&&H(pe.scope);const Ce=k0(pe.cwd,(x==null?void 0:x.roots)||[]);Ce&&Y(Ce.id),Z(""),L([]),d(!0);try{const Ne=await p.call("harness.transcript",{harness:pe.harness,scope:pe.scope,session_id:pe.id});L(Ne.events||[])}catch(Ne){L([]),Z(Ne.message||"Failed to load transcript")}finally{d(!1)}},be=(pe,Ce,Ne)=>{K(""),te(null),L([]),ne(pe),Ne&&H(Ne);const Ae=k0(Ce,(x==null?void 0:x.roots)||[]);Ae&&Y(Ae.id)},ve=async pe=>{if(p){Z(""),N(!0);try{const Ce=await p.call("harness.run",{harness:F,scope:ie,root_id:J,session_id:(Q==null?void 0:Q.harness)===F?Q.id:"",prompt:pe.prompt,model:pe.model,effort:pe.effort,permission_mode:pe.permissionMode,attachments:pe.attachments.map(Ne=>({name:Ne.name,mime_type:Ne.mime_type,data_b64:Ne.data_b64,rel_path:Ne.rel_path}))});_(Ne=>({...Ne,[Ce.run.run_id]:Ce.run})),K(Ce.run.run_id),te(null)}catch(Ce){Z(Ce.message||"Failed to launch harness run")}finally{N(!1)}}},Ee=async(pe,Ce)=>{p&&await p.call("harness.approve",{approval_id:pe,approved:Ce}).catch(()=>{})},Ue=async pe=>{p&&await p.call("harness.cancel",{run_id:pe}).catch(()=>{})},Me=le?m[le]:null,Oe=Me?Me.events:k,Ie=Me?Me.status==="running"||Me.status==="waiting_approval":!1,Fe=Object.values(m).sort((pe,Ce)=>Ce.started_at-pe.started_at),Re=R.useMemo(()=>Me?k2(Me):null,[Me]),ke=l.trim().toLowerCase(),Be=R.useMemo(()=>ke?c.filter(pe=>{const Ce=ir(pe.cwd);return pe.title.toLowerCase().includes(ke)||pe.harness.toLowerCase().includes(ke)||Ce.label.toLowerCase().includes(ke)||Ce.hint.toLowerCase().includes(ke)}):c,[c,ke]),ut=R.useMemo(()=>Be.filter(pe=>pe.scope!=="windows").length,[Be]),rt=R.useMemo(()=>Be.filter(pe=>pe.scope==="windows").length,[Be]),st=R.useMemo(()=>{const pe=Be.filter(Ae=>T==="wsl"?Ae.scope!=="windows":T==="windows"?Ae.scope==="windows":!0),Ce=new Map;for(const Ae of pe){const je=Ce.get(Ae.harness)||[];je.push(Ae),Ce.set(Ae.harness,je)}return Array.from(Ce.keys()).sort((Ae,je)=>{const Ye=C0.indexOf(Ae),lt=C0.indexOf(je);return Ye>=0&&lt>=0?Ye-lt:Ye>=0?-1:lt>=0?1:Ae.localeCompare(je)}).map(Ae=>{const je=Ce.get(Ae)||[],Ye=new Map;for(const Te of je){const Pe=ir(Te.cwd),xt=Ye.get(Pe.key);xt?(xt.sessions.push(Te),Te.updated_at>xt.latestAt&&(xt.latestAt=Te.updated_at)):Ye.set(Pe.key,{key:Pe.key,label:Pe.label,hint:Pe.hint,rawCwd:Te.cwd||"",sessions:[Te],latestAt:Te.updated_at})}const lt=Array.from(Ye.values()).sort((Te,Pe)=>Te.key==="__general__"?1:Pe.key==="__general__"?-1:Pe.latestAt-Te.latestAt);for(const Te of lt)Te.sessions.sort((Pe,xt)=>xt.updated_at-Pe.updated_at);const we=E.find(Te=>Te.id===Ae);return{id:Ae,label:qo[Ae]||(we==null?void 0:we.name)||Ae,total:je.length,running:!!(we!=null&&we.running)||je.some(Te=>Te.status==="running"),workspaces:lt}})},[Be,T,E]),mt=Q?ir(Q.cwd):null,_t=ut>0&&rt>0;return a.jsxs("div",{className:"workbench-split",children:[a.jsxs(ig,{direction:"horizontal",onLayout:pe=>{C&&pe.length===2&&pe[0]>0&&pe[1]>0&&($(pe),localStorage.setItem("reins_chat_rail_sizes",JSON.stringify(pe)))},children:[C&&a.jsxs(a.Fragment,{children:[a.jsx(rn,{defaultSize:D[0],minSize:17,maxSize:42,collapsible:!0,style:{overflow:"hidden"},children:a.jsxs("div",{className:"tree-pane",children:[a.jsxs("div",{className:"rail-top",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[a.jsxs("button",{type:"button",className:"rail-new-btn",onClick:()=>{K(""),te(null),L([])},children:[a.jsx(fs,{size:14,style:{color:"var(--muted)",flexShrink:0}}),a.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:"New Conversation"})]}),a.jsx(St,{content:"Search sessions",side:"bottom",children:a.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:30,height:30},"aria-label":"Toggle session search","aria-pressed":h,onClick:()=>v(pe=>!pe),children:a.jsx(nn,{size:14})})}),a.jsx(St,{content:"Refresh sessions & probes",side:"bottom",children:a.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:30,height:30},"aria-label":"Refresh sessions",onClick:()=>W(!0),children:a.jsx(Xo,{size:13,className:u?"spin":""})})})]}),(h||l!=="")&&a.jsxs("div",{style:{position:"relative"},children:[a.jsx(nn,{size:13,style:{position:"absolute",left:9,top:"50%",transform:"translateY(-50%)",color:"var(--muted)",pointerEvents:"none"}}),a.jsx("input",{className:"input",autoFocus:!0,"aria-label":"Filter sessions or workspaces",placeholder:"Filter title or project…",value:l,onChange:pe=>o(pe.target.value),style:{width:"100%",height:29,paddingLeft:28,fontSize:12}})]}),(_t||T!=="all")&&a.jsxs("div",{className:"rail-scope-pills",role:"group","aria-label":"Filter sessions by scope",children:[a.jsxs("button",{type:"button",className:`rail-scope-pill ${T==="all"?"active":""}`,onClick:()=>S("all"),children:["All ",a.jsx("span",{className:"tabular",children:Be.length})]}),a.jsxs("button",{type:"button",className:`rail-scope-pill ${T==="wsl"?"active":""}`,onClick:()=>S("wsl"),children:["WSL ",a.jsx("span",{className:"tabular",children:ut})]}),a.jsxs("button",{type:"button",className:`rail-scope-pill ${T==="windows"?"active":""}`,onClick:()=>S("windows"),children:["Win ",a.jsx("span",{className:"tabular",children:rt})]})]})]}),a.jsxs("div",{className:"tree-scroll",style:{paddingTop:2},children:[Fe.length>0&&a.jsxs("div",{style:{marginBottom:8},children:[a.jsxs("div",{className:"rail-section-hdr",style:{cursor:"default"},children:[a.jsx("span",{children:"Live Runs"}),a.jsx("span",{className:"tabular",style:{marginLeft:"auto"},children:Fe.length})]}),Fe.map(pe=>{var Ae,je;const Ce=pe.status==="running"||pe.status==="waiting_approval",Ne=le===pe.run_id;return a.jsxs("button",{type:"button",className:`rail-conv-row ${Ne?"active":""}`,title:((Ae=pe.events[0])==null?void 0:Ae.content)||pe.run_id,onClick:()=>{K(pe.run_id),te(null)},children:[a.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0},children:[a.jsx("span",{className:`status-dot ${Ce?"online":""}`}),a.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:((je=pe.events[0])==null?void 0:je.content)||`${qo[pe.harness]||pe.harness} · ${pe.run_id}`})]}),a.jsx("span",{className:"tabular",style:{fontSize:11,color:"var(--muted)",flexShrink:0},children:pe.status==="completed"?"done":pe.status})]},pe.run_id)})]}),u&&c.length===0?a.jsx("div",{"aria-busy":"true","aria-label":"Loading sessions",style:{padding:"8px 6px",display:"flex",flexDirection:"column",gap:10},children:[70,56,84,62,78,52].map((pe,Ce)=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,padding:"4px 4px"},children:[a.jsx(Ri,{width:`${pe}%`,height:11}),a.jsx(Ri,{width:"90%",height:9})]},Ce))}):st.length===0?a.jsx(on,{bare:!0,title:l?"No matches":"No sessions yet",text:l?"Try another keyword or clear filters.":"Start a new conversation below."}):st.map(pe=>{const Ce=ke?!0:!q[pe.id];return a.jsxs("div",{style:{marginBottom:4},children:[a.jsxs("button",{type:"button",className:"rail-section-hdr","aria-expanded":Ce,onClick:()=>V(Ne=>({...Ne,[pe.id]:Ce})),children:[Ce?a.jsx(Wo,{size:11}):a.jsx(Fo,{size:11}),a.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:pe.label}),pe.running&&a.jsx("span",{className:"status-dot online",title:"Running"}),a.jsx("span",{className:"tabular",style:{marginLeft:"auto"},children:pe.total})]}),Ce&&pe.workspaces.map((Ne,Ae)=>{const je=`${pe.id}::${Ne.key}`,Ye=Q?Ne.sessions.some(Te=>Te.id===Q.id&&Te.harness===Q.harness):!1,lt=!!ke||Ye||Ae<2,we=B[je]??lt;return a.jsxs("div",{children:[a.jsxs("div",{className:"rail-ws-row",children:[a.jsxs("button",{type:"button",className:"rail-ws-btn","aria-expanded":we,title:Ne.rawCwd||Ne.label,onClick:()=>G(Te=>({...Te,[je]:!we})),children:[we?a.jsx(H0,{size:13,style:{color:"var(--muted)",flexShrink:0}}):a.jsx(id,{size:13,style:{color:"var(--muted)",flexShrink:0}}),a.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:Ne.label}),a.jsx("span",{className:"tabular",style:{marginLeft:"auto",fontSize:11,color:"var(--muted)",fontWeight:400,flexShrink:0},children:Ne.sessions.length})]}),a.jsx(St,{content:`New ${pe.label} chat in ${Ne.label}`,children:a.jsx("button",{type:"button",className:"btn ghost icon-only rail-ws-add",style:{width:22,height:22,flexShrink:0},"aria-label":`New ${pe.label} session in ${Ne.label}`,onClick:()=>{var Te;return be(pe.id,Ne.rawCwd,((Te=Ne.sessions[0])==null?void 0:Te.scope)||ie)},children:a.jsx(fs,{size:12})})})]}),we&&a.jsx("div",{className:"rail-conv-group",children:Ne.sessions.map(Te=>{const Pe=!le&&(Q==null?void 0:Q.id)===Te.id&&(Q==null?void 0:Q.harness)===Te.harness;return a.jsxs("button",{type:"button",className:`rail-conv-row ${Pe?"active":""}`,title:`${Te.title} (${Te.scope})`,onClick:()=>ae(Te),children:[a.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0},children:[Te.status==="running"&&a.jsx("span",{className:"status-dot online"}),a.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:Te.title})]}),a.jsx("span",{className:"tabular",style:{fontSize:11,color:"var(--muted)",fontWeight:400,flexShrink:0},children:E2(Te.updated_at)})]},`${Te.harness}:${Te.id}`)})})]},je)})]},pe.id)})]})]})}),a.jsx(Yu,{withHandle:!0,"aria-label":"Resize conversations sidebar"})]}),a.jsx(rn,{defaultSize:C?D[1]:100,minSize:45,style:{overflow:"hidden"},children:a.jsxs("div",{className:"editor-pane",children:[a.jsxs("div",{className:"pane-toolbar",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,minWidth:0},children:[a.jsx(St,{content:C?"Collapse conversations sidebar":"Expand conversations sidebar",side:"bottom",children:a.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:26,height:26,flexShrink:0},"aria-label":C?"Collapse conversations sidebar":"Expand conversations sidebar",onClick:()=>y(pe=>!pe),children:C?a.jsx(q0,{size:14}):a.jsx(F0,{size:14})})}),a.jsx("span",{style:{fontWeight:600,fontSize:13.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:Me?`${qo[Me.harness]||Me.harness} · ${Me.run_id}`:Q?Q.title:"New Conversation"}),mt&&mt.label!=="General"&&a.jsx(at,{tone:"neutral",title:Q==null?void 0:Q.cwd,children:mt.label}),Q&&a.jsx(at,{tone:"neutral",children:Q.scope}),Me&&a.jsx(at,{tone:C2(Me.status),live:Ie,dot:!Ie,children:Me.status})]}),a.jsxs("div",{style:{display:"flex",gap:6,flexShrink:0},children:[Me&&Ie&&a.jsx(tt,{variant:"destructive",size:"sm",icon:a.jsx(G0,{size:12}),onClick:()=>Ue(Me.run_id),children:"Stop"}),(Q||Me)&&a.jsx(tt,{variant:"secondary",size:"sm",icon:a.jsx(E1,{size:13}),onClick:()=>fe(!0),children:"Handoff"})]})]}),a.jsxs("div",{style:{flex:1,overflowY:"auto",padding:"22px 24px"},children:[ce&&a.jsx("div",{style:{marginBottom:14},children:a.jsx(at,{tone:"danger",children:ce})}),Re&&a.jsx("div",{style:{maxWidth:740,margin:"0 auto 18px"},children:a.jsx(y2,{state:Re.state,agent:{name:qo[Me.harness]||Me.harness,role:Me.scope},since:Me.started_at?Me.started_at*1e3:void 0,steps:Re.steps,ask:Re.pending?{title:`Approve ${Re.pending.tool_name||"tool"}`,command:Re.pending.tool_args}:void 0,defaultFolded:Re.state==="finished",onCancel:Ie?()=>Ue(Me.run_id):void 0,onAllow:(oe=Re.pending)!=null&&oe.approval_id?()=>Ee(Re.pending.approval_id,!0):void 0,onDecline:(Se=Re.pending)!=null&&Se.approval_id?()=>Ee(Re.pending.approval_id,!1):void 0})}),Oe.length===0&&!b?a.jsxs("div",{style:{maxWidth:740,margin:"18px auto",display:"flex",flexDirection:"column",gap:18},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontWeight:650,fontSize:16,letterSpacing:"-0.015em"},children:"AI Coding Harnesses"}),a.jsx("div",{style:{fontSize:13,color:"var(--muted)",marginTop:4},children:"Pick any conversation on the left, or click a harness below to start a parallel session across WSL or Windows."})]}),w&&E.length===0?a.jsx("div",{className:"card-grid","aria-busy":"true",children:[0,1,2,3].map(pe=>a.jsxs("div",{className:"card",style:{padding:14,display:"flex",flexDirection:"column",gap:10},children:[a.jsx(Ri,{width:"50%",height:14}),a.jsx(Ri,{width:"80%",height:11})]},pe))}):a.jsx("div",{className:"card-grid",children:E.map(pe=>{const Ce=F===pe.id;return a.jsxs("button",{type:"button",className:"card",onClick:()=>ne(pe.id),style:{padding:14,display:"flex",flexDirection:"column",gap:10,justifyContent:"space-between",textAlign:"left",borderColor:Ce?"var(--accent)":void 0},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,width:"100%"},children:[a.jsx("span",{style:{fontWeight:600,fontSize:13.5},children:pe.name}),a.jsx(at,{tone:pe.running?"info":pe.installed?"success":"neutral",live:pe.running,children:pe.running?"Running":pe.installed?`Tier ${pe.tier}`:"Missing"})]}),a.jsx("div",{className:"scope-chips",children:pe.scopes.map((Ne,Ae)=>a.jsxs(at,{tone:"neutral",children:["[",Ne.scope,"] ",Ne.session_count]},Ae))})]},pe.id)})})]}):a.jsx(n2,{events:Oe,loading:b,isRunning:Ie,showThinking:!Re,onApprove:Ee})]}),a.jsx(Dy,{rpc:p,catalogs:I,probes:E,harness:F,scope:ie,rootId:J,scopes:(x==null?void 0:x.scopes)||[{name:"wsl",os:"linux",shell:"/bin/bash",home_dir:"",available:!0,display_name:"WSL"}],roots:(x==null?void 0:x.roots)||[],selectedSession:Q,isRunning:Ie,submitting:P,prefillPrompt:A,onChangeHarness:ne,onChangeScope:H,onChangeRoot:Y,onSubmitRun:ve,onCancelRun:()=>Me&&Ue(Me.run_id)})]})})]},C?"open":"closed"),a.jsx(h2,{open:se,onClose:()=>fe(!1),sourceHarness:(Me==null?void 0:Me.harness)||(Q==null?void 0:Q.harness)||F,sourceSessionId:(Me==null?void 0:Me.session_id)||(Q==null?void 0:Q.id)||"",sourceScope:(Me==null?void 0:Me.scope)||(Q==null?void 0:Q.scope)||ie,harnesses:E,scopes:(x==null?void 0:x.scopes)||[],roots:(x==null?void 0:x.roots)||[],defaultRootId:J,onSubmit:async pe=>{if(!p)return;const Ce=await p.call("harness.handoff",{source_harness:(Me==null?void 0:Me.harness)||(Q==null?void 0:Q.harness)||F,source_session_id:(Me==null?void 0:Me.session_id)||(Q==null?void 0:Q.id)||"",source_scope:(Me==null?void 0:Me.scope)||(Q==null?void 0:Q.scope)||ie,...pe});_(Ne=>({...Ne,[Ce.run.run_id]:Ce.run})),K(Ce.run.run_id)}})]})};function C2(p){switch(p){case"running":return"info";case"waiting_approval":return"warning";case"completed":return"success";case"error":return"danger";default:return"neutral"}}function k2(p){let x="running";p.status==="waiting_approval"?x="waiting":p.status==="completed"?x="finished":p.status==="error"?x="failed":p.status==="cancelled"&&(x="cancelled");const A=[];let E;const O=new Set(p.events.filter(I=>I.kind==="approval_resolved"&&I.approval_id).map(I=>I.approval_id));for(const I of p.events)if(I.kind==="tool_call"){const z=I.tool_name||"tool";if(z.toLowerCase()==="tool_result"||z.toLowerCase()==="tool_output")continue;let c="run";/read|view|open|list/i.test(z)?c="read":/find|grep|search/i.test(z)?c="search":/edit|write|patch/i.test(z)?c="edit":/web|fetch|browser|tavily/i.test(z)&&(c="web");const f=I.tool_status==="error"?"failed":I.tool_status==="success"?"done":"running";A.push({id:I.tool_id||`step_${I.index}`,label:z,kind:c,tool:z,detail:I.tool_args,output:I.tool_output,state:f,since:I.timestamp?I.timestamp*1e3:void 0})}else I.kind==="approval_request"&&I.approval_id&&!O.has(I.approval_id)&&(E=I);return{state:x,steps:A,pending:E}}function ir(p){const x=(p||"").trim();if(!x)return{key:"__general__",label:"General",hint:""};let A=x.replace(/^file:\/\//i,"");try{A=decodeURIComponent(A)}catch{}A=A.replace(/\\/g,"/").replace(/\/+$/,""),/^\/[a-zA-Z]:\//.test(A)&&(A=A.slice(1));let E=A.toLowerCase(),O=A.match(/^\/mnt\/([a-zA-Z])\/(.*)$/);O?E=`drv:${O[1].toLowerCase()}/${O[2].toLowerCase()}`:(O=A.match(/^([a-zA-Z]):\/(.*)$/))&&(E=`drv:${O[1].toLowerCase()}/${O[2].toLowerCase()}`);const I=A.split("/").filter(Boolean),z=I[I.length-1]||A,c=I.slice(0,-1),f=c.length>2?c.slice(-2).join("/"):c.join("/");return{key:E,label:z,hint:f}}function k0(p,x){if(!p||x.length===0)return;const A=ir(p).key;return x.find(E=>{const O=ir(E.path).key,I=ir(E.alt_path).key;return O!=="__general__"&&(A===O||A.startsWith(O+"/"))||I!=="__general__"&&(A===I||A.startsWith(I+"/"))})}function E2(p){if(!p)return"";const x=Math.max(0,Math.floor(Date.now()/1e3)-p);if(x<60)return"now";if(x<3600)return`${Math.floor(x/60)}m`;if(x<86400)return`${Math.floor(x/3600)}h`;const A=Math.floor(x/86400);if(A===1)return"1d";if(A<7)return`${A}d`;const E=new Date(p*1e3);return`${E.getMonth()+1}/${E.getDate()}`}const E0=new Intl.NumberFormat("en");function j2({title:p="Setup guide",groups:x,onEdit:A,onClose:E,onChange:O,className:I}){const[z,c]=R.useState(()=>new Set(x.flatMap(l=>l.tasks.filter(o=>o.done).map(o=>o.id)))),f=x.find(l=>l.tasks.some(o=>!z.has(o.id))),[m,_]=R.useState((f==null?void 0:f.id)??null),[u,g]=R.useState(!1),w=x.reduce((l,o)=>l+o.tasks.length,0),M=x.reduce((l,o)=>l+o.tasks.filter(h=>z.has(h.id)).length,0),b=w?Math.min(1,M/w):0,d=(l,o)=>{const h=new Set(z);if(h.has(o)?h.delete(o):h.add(o),c(h),O==null||O([...h]),l.tasks.every(v=>h.has(v.id))){const v=x.find(T=>T.tasks.some(S=>!h.has(S.id)));window.setTimeout(()=>_((v==null?void 0:v.id)??null),420)}};return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-setup-guide-clean",precedence:"default",children:L2}),a.jsxs("section",{className:["ui-sgdc",I].filter(Boolean).join(" "),"aria-label":p,children:[a.jsxs("header",{className:"ui-sgdc__head",children:[a.jsx("h3",{className:"ui-sgdc__title",title:p,dir:"auto",children:p}),a.jsxs("div",{className:"ui-sgdc__actions",children:[A&&a.jsx("button",{type:"button",className:"ui-sgdc__edit",onClick:A,children:"Edit"}),a.jsx("button",{type:"button",className:"ui-sgdc__icon-btn","aria-label":u?"Expand setup guide":"Minimize setup guide","aria-expanded":!u,onClick:()=>g(l=>!l),children:u?a.jsx(A2,{}):a.jsx(M2,{})}),E&&a.jsx("button",{type:"button",className:"ui-sgdc__icon-btn","aria-label":"Close setup guide",onClick:E,children:a.jsx(D2,{})})]})]}),a.jsxs("div",{className:"ui-sgdc__progress",children:[a.jsx("span",{className:"ui-sgdc__track",role:"progressbar","aria-label":`${p} progress`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(b*100),children:a.jsx("span",{className:"ui-sgdc__fill",style:{transform:`scaleX(${b})`}})}),a.jsxs("span",{className:"ui-sgdc__count","aria-hidden":"true",children:[E0.format(M),"/",E0.format(w)]})]}),a.jsx("div",{className:"ui-sgdc__body","data-hidden":u||void 0,children:a.jsx("div",{className:"ui-sgdc__groups",children:x.map((l,o)=>{var y;const h=m===l.id,v=l.tasks.every(D=>z.has(D.id)),T=(y=l.tasks.find(D=>!z.has(D.id)))==null?void 0:y.id,S=l.tasks.findIndex(D=>D.id===T),C=`ui-sgdc-${l.id}`;return a.jsxs("div",{className:"ui-sgdc__group","data-open":h||void 0,children:[a.jsxs("button",{type:"button",className:"ui-sgdc__group-head","aria-expanded":h,"aria-controls":C,onClick:()=>_(h?null:l.id),children:[a.jsx("span",{className:"ui-sgdc__group-title","data-done":v||void 0,dir:"auto",children:l.title}),a.jsx(T2,{})]}),a.jsx("div",{className:"ui-sgdc__panel",id:C,inert:!h,children:a.jsx("ul",{className:"ui-sgdc__tasks",children:l.tasks.map((D,$)=>{const q=z.has(D.id),V=!q&&S!==-1&&$>S,B=q?"done":V?"locked":"current";return a.jsx("li",{children:a.jsxs("button",{type:"button",className:"ui-sgdc__task","data-state":B,disabled:V,"aria-pressed":q,onClick:()=>d(l,D.id),children:[a.jsx("span",{className:"ui-sgdc__mark","aria-hidden":"true",children:B==="done"?a.jsx(R2,{}):B==="locked"?a.jsx(N2,{}):null}),a.jsx("span",{className:"ui-sgdc__task-label",dir:"auto",children:D.label})]})},`${$}-${D.id}`)})})})]},`${o}-${l.id}`)})})})]})]})}const T2=()=>a.jsx("svg",{className:"ui-sgdc__chevron",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"m4.5 6.25 3.5 3.5 3.5-3.5"})}),M2=()=>a.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"M9.5 2.5v4h4M9.5 6.5l4.5-4.5M6.5 13.5v-4h-4M6.5 9.5 2 14"})}),A2=()=>a.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"M10 2h4v4M14 2 9.5 6.5M6 14H2v-4M2 14l4.5-4.5"})}),D2=()=>a.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round","aria-hidden":"true",children:a.jsx("path",{d:"m4 4 8 8M12 4l-8 8"})}),R2=()=>a.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),a.jsx("path",{d:"m5.2 8.2 1.9 1.9 3.7-3.9",fill:"none",stroke:"var(--ui-sgdc-on-accent)",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})]}),N2=()=>a.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.1","aria-hidden":"true",children:a.jsx("circle",{cx:"8",cy:"8",r:"6.5",strokeDasharray:"2 2"})}),L2=`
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
`,z2=[{id:"feishu-app",title:"1. Create a dedicated Feishu App (open.feishu.cn/app)",tasks:[{id:"new-app",label:"Create a separate Self-Built App for OpenReins (avoid sharing an App ID already bridged elsewhere)"},{id:"bot-cap",label:"Enable Bot capability & add im:message permissions"}]},{id:"feishu-ws",title:"2. Enable Outbound WebSocket Long Connection",tasks:[{id:"ws-events",label:"In Events & Callbacks, switch both Event & Callback mode to Long Connection (长连接)"},{id:"ws-subs",label:"Subscribe to im.message.receive_v1 & card.action.trigger, then publish a version"}]},{id:"feishu-bind",title:"3. Connect & Enable in OpenReins",tasks:[{id:"fill-creds",label:"Paste App ID (cli_...) + App Secret below; leave optional fields blank to start"},{id:"toggle-on",label:"Click Create Connection, then flip the status switch to Enabled in Configured Connections"}]}],O2=({hosts:p,activeHostId:x,hostInfo:A})=>{var Z,se,fe;const[E,O]=R.useState([]),[I,z]=R.useState([]),[c,f]=R.useState("feishu"),[m,_]=R.useState(""),[u,g]=R.useState(x||((Z=p[0])==null?void 0:Z.id)||""),[w,M]=R.useState(((se=A==null?void 0:A.roots[0])==null?void 0:se.id)||""),[b,d]=R.useState(((fe=A==null?void 0:A.scopes[0])==null?void 0:fe.name)||"wsl"),[l,o]=R.useState("antigravity"),[h,v]=R.useState({}),[T,S]=R.useState(""),[C,y]=R.useState(""),[D,$]=R.useState(null),[q,V]=R.useState([]),[B,G]=R.useState([]),[Q,te]=R.useState("/reins help"),[le,K]=R.useState(null),[k,L]=R.useState("");R.useEffect(()=>{var W;!u&&(x||(W=p[0])!=null&&W.id)&&g(x||p[0].id)},[x,p]);const F=async()=>{try{const[W,ne]=await Promise.all([ii("/api/entries/schemas"),ii("/api/entries")]);O(W.schemas||[]),z(ne.entries||[])}catch(W){L(W.message||"Failed to load entry points")}};R.useEffect(()=>{F()},[]);const X=E.find(W=>W.name===c)||E[0];R.useEffect(()=>{if(!X)return;const W={};for(const ne of X.fields)ne.default!==void 0&&(W[ne.name]=ne.default);v(W)},[X==null?void 0:X.name]);const ie=async W=>{if(W.preventDefault(),!(!m.trim()||!u)){L("");try{const ne=await ii("/api/entries",{method:"POST",body:JSON.stringify({kind:c,name:m.trim(),host_id:u,root_id:w,scope:b,harness:l,config:h})});_(""),c==="webhook"?(S(ne.secret),y("")):y(c==="feishu"?"Feishu connection created (Disabled). Enable its switch in the table below to start the outbound WebSocket.":"Connection created (Disabled). Enable it below when ready."),await F()}catch(ne){L(ne.message||"Failed to create entry")}}},H=async(W,ne)=>{await ii(`/api/entries/${W.id}`,{method:"PATCH",body:JSON.stringify({enabled:ne})}),await F()},J=async W=>{const ne=await ii(`/api/entries/${W}/rotate-secret`,{method:"POST"});S(ne.secret)},Y=async W=>{await ii(`/api/entries/${W}`,{method:"DELETE"}),(D==null?void 0:D.id)===W&&$(null),await F()},P=async W=>{$(W),K(null);const ne=await ii(`/api/entries/${W.id}/triggers`);V(ne.triggers||[]),G(ne.deliveries||[])},N=async()=>{if(!D)return;const W=await ii(`/api/entries/${D.id}/simulate`,{method:"POST",body:JSON.stringify({text:Q})});K(W)},ce=async(W,ne)=>{await ii(`/api/entries/${W}/deliveries/${ne}/replay`,{method:"POST"}),D&&await P(D)};return a.jsxs("div",{className:"page-scroll",children:[a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("div",{children:[a.jsx("h2",{style:{margin:0,fontSize:17},children:"Configurable Entry Points"}),a.jsx("div",{style:{fontSize:12.5,color:"var(--muted)"},children:"Schema-driven external triggers (Feishu Card 2.0 WebSocket/Webhook, CI Webhooks, Telegram, Slack)"})]}),a.jsx(tt,{variant:"secondary",size:"sm",icon:a.jsx(Xo,{size:13}),onClick:F,children:"Refresh"})]}),k&&a.jsx(at,{tone:"danger",children:k}),C&&a.jsx(at,{tone:"success",children:C}),a.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600},children:[a.jsx(fs,{size:15,style:{color:"var(--accent)"}}),"New Entry Point Connection"]}),a.jsxs("form",{onSubmit:ie,style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:10},children:[a.jsx(Ci,{label:"Provider Kind",options:E.map(W=>({value:W.name,label:W.label})),value:c,onChange:W=>f(W)}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:4},children:"Connection Name"}),a.jsx("input",{className:"input",style:{width:"100%"},placeholder:"e.g. Lab Feishu Console",value:m,onChange:W=>_(W.target.value)})]}),a.jsx(Ci,{label:"Target Workstation",options:p.map(W=>({value:W.id,label:W.name,description:W.online?"Online":"Offline"})),value:u,onChange:W=>g(W)})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:10},children:[a.jsx(Ci,{label:"Default Root",options:[{value:"",label:"(First host root)"},...((A==null?void 0:A.roots)||[]).map(W=>({value:W.id,label:`[${W.mode.toUpperCase()}] ${W.name}`,description:W.path}))],value:w,onChange:W=>M(W)}),a.jsx(Ci,{label:"Default Scope",options:((A==null?void 0:A.scopes)||[{name:"wsl",display_name:"WSL"}]).map(W=>({value:W.name,label:`[${W.name}]`})),value:b,onChange:W=>d(W)}),a.jsx(Ci,{label:"Default Harness",options:[{value:"antigravity",label:"Antigravity"},{value:"claude-code",label:"Claude Code"},{value:"codex",label:"OpenAI Codex"},{value:"dsh",label:"DeepSeek Harness"},{value:"opencode",label:"OpenCode"},{value:"codebuddy",label:"WorkBuddy"}],value:l,onChange:W=>o(W)})]}),X&&a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(250px, 1fr))",gap:12,paddingTop:10,borderTop:"1px solid var(--line)"},children:X.fields.filter(W=>!(c==="feishu"&&W.name==="verification_token"&&h.channel_mode!=="webhook")).map(W=>a.jsx("div",{children:W.type==="select"?a.jsx(Ci,{label:`${W.label}${W.required?" *":""}`,hint:W.help,options:(W.options||[]).map(ne=>({value:ne,label:ne})),value:String(h[W.name]??W.default??""),onChange:ne=>v(ae=>({...ae,[W.name]:ne}))}):a.jsxs(a.Fragment,{children:[a.jsxs("label",{style:{fontSize:12,color:"var(--text-2)",display:"block",marginBottom:4},children:[W.label," ",W.required?"*":""]}),W.type==="textarea"?a.jsx("textarea",{className:"textarea",rows:2,style:{width:"100%"},placeholder:W.placeholder,value:String(h[W.name]??""),onChange:ne=>v(ae=>({...ae,[W.name]:ne.target.value}))}):a.jsx("input",{className:"input",style:{width:"100%"},type:W.type==="password"?"password":W.type==="number"?"number":"text",placeholder:W.placeholder,value:String(h[W.name]??""),onChange:ne=>v(ae=>({...ae,[W.name]:W.type==="number"?Number(ne.target.value):ne.target.value}))}),W.help&&a.jsx("div",{style:{fontSize:11,color:"var(--muted)",marginTop:3},children:W.help})]})},W.name))}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:a.jsx(tt,{variant:"primary",type:"submit",disabled:!m.trim()||!u,children:"Create Connection"})})]})]}),c==="feishu"&&a.jsx(j2,{title:"Feishu Bot Setup Guide (WebSocket Recommended)",groups:z2}),a.jsxs("div",{className:"card",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600,marginBottom:12},children:[a.jsx(rd,{size:16,style:{color:"var(--accent)"}}),"Configured Connections",a.jsx(at,{count:I.length,tone:"neutral"})]}),I.length===0?a.jsx(on,{bare:!0,title:"No entry points created yet",text:"Add a Feishu bot or Webhook trigger above to dispatch tasks remotely."}):a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Name"}),a.jsx("th",{children:"Kind"}),a.jsx("th",{children:"Route"}),a.jsx("th",{children:"Transport / Endpoint"}),a.jsx("th",{children:"Enabled"}),a.jsx("th",{children:"Actions"})]})}),a.jsx("tbody",{children:I.map(W=>{var ne;return a.jsxs("tr",{children:[a.jsx("td",{style:{fontWeight:550},children:W.name}),a.jsx("td",{children:a.jsx(at,{tone:"neutral",children:W.kind})}),a.jsxs("td",{className:"mono",style:{fontSize:11.5},children:[W.harness||"antigravity"," · [",W.scope||"wsl","]"]}),a.jsx("td",{className:"mono",style:{fontSize:11.5,color:"var(--muted)",maxWidth:260,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:W.kind==="feishu"&&((ne=W.config)==null?void 0:ne.channel_mode)!=="webhook"?"WebSocket Outbound":W.webhook_url}),a.jsx("td",{children:a.jsx(Xu,{size:"sm","aria-label":`Toggle ${W.name}`,checked:W.enabled,onChange:ae=>H(W,ae.target.checked)})}),a.jsx("td",{children:a.jsxs("div",{style:{display:"flex",gap:4},children:[a.jsx(St,{content:"Inspect & Simulate",children:a.jsx(tt,{variant:"ghost",size:"sm","aria-label":`Inspect ${W.name}`,icon:a.jsx(B0,{size:13}),onClick:()=>P(W)})}),W.kind!=="feishu"&&a.jsx(St,{content:"Rotate Webhook Bearer Secret",children:a.jsx(tt,{variant:"ghost",size:"sm","aria-label":`Rotate secret for ${W.name}`,icon:a.jsx($0,{size:13}),onClick:()=>J(W.id)})}),a.jsx(St,{content:"Delete connection",children:a.jsx(tt,{variant:"destructive",size:"sm","aria-label":`Delete ${W.name}`,icon:a.jsx(X0,{size:13}),onClick:()=>Y(W.id)})})]})})]},W.id)})})]})]}),D&&a.jsxs("div",{className:"card",style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:600},children:["Inspector · ",D.name,a.jsx(at,{tone:"neutral",children:D.kind})]}),a.jsx(tt,{variant:"ghost",size:"sm","aria-label":"Close inspector",icon:a.jsx(Go,{size:15}),onClick:()=>$(null)})]}),a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("input",{className:"input mono",style:{flex:1},value:Q,onChange:W=>te(W.target.value)}),a.jsx(tt,{variant:"primary",size:"sm",icon:a.jsx(vb,{size:13}),onClick:N,children:"Simulate & Preview Card 2.0"})]}),le&&a.jsx(nd,{language:"json",filename:"Simulated Dispatch & Card 2.0 Payload",code:JSON.stringify(le,null,2),maxHeight:260}),a.jsxs("div",{style:{fontSize:12,fontWeight:600},children:["Recent Triggers (",q.length,") & Deliveries (",B.length,")"]}),q.length===0?a.jsx("div",{style:{fontSize:12,color:"var(--muted)"},children:"No triggers recorded yet."}):a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Trigger"}),a.jsx("th",{children:"State"}),a.jsx("th",{children:"Source"}),a.jsx("th",{children:"Reason"})]})}),a.jsx("tbody",{children:q.map(W=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",children:W.id}),a.jsx("td",{children:a.jsx(at,{tone:"neutral",children:W.state})}),a.jsx("td",{className:"mono",children:W.source_ref}),a.jsx("td",{style:{color:"var(--muted)"},children:W.reason||"—"})]},W.id))})]}),B.length>0&&a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Delivery"}),a.jsx("th",{children:"Phase"}),a.jsx("th",{children:"State"}),a.jsx("th",{children:"Replay"})]})}),a.jsx("tbody",{children:B.map(W=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",children:W.id}),a.jsx("td",{className:"mono",children:W.phase}),a.jsx("td",{children:a.jsx(at,{tone:"neutral",children:W.state})}),a.jsx("td",{children:a.jsx(tt,{variant:"secondary",size:"sm",icon:a.jsx(V0,{size:11}),onClick:()=>ce(D.id,W.id),children:"Replay"})})]},W.id))})]})]})]}),a.jsx(od,{open:!!T,onOpenChange:W=>{W||S("")},title:"One-Time Webhook Bearer Secret",description:"Copy this secret now. For security, it will never be shown again.",footer:a.jsx(tt,{variant:"primary",onClick:()=>S(""),children:"Done"}),children:a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("input",{className:"input mono",readOnly:!0,value:T,style:{flex:1}}),a.jsx(tt,{variant:"secondary",icon:a.jsx(z0,{size:13}),onClick:()=>{var W;return(W=navigator.clipboard)==null?void 0:W.writeText(T)},children:"Copy"})]})})]})};var $u={exports:{}},j0;function B2(){return j0||(j0=1,(function(p,x){(function(A,E){p.exports=E()})(globalThis,(()=>(()=>{var A={4567:function(z,c,f){var m=this&&this.__decorate||function(o,h,v,T){var S,C=arguments.length,y=C<3?h:T===null?T=Object.getOwnPropertyDescriptor(h,v):T;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")y=Reflect.decorate(o,h,v,T);else for(var D=o.length-1;D>=0;D--)(S=o[D])&&(y=(C<3?S(y):C>3?S(h,v,y):S(h,v))||y);return C>3&&y&&Object.defineProperty(h,v,y),y},_=this&&this.__param||function(o,h){return function(v,T){h(v,T,o)}};Object.defineProperty(c,"__esModule",{value:!0}),c.AccessibilityManager=void 0;const u=f(9042),g=f(9924),w=f(844),M=f(4725),b=f(2585),d=f(3656);let l=c.AccessibilityManager=class extends w.Disposable{constructor(o,h,v,T){super(),this._terminal=o,this._coreBrowserService=v,this._renderService=T,this._rowColumns=new WeakMap,this._liveRegionLineCount=0,this._charsToConsume=[],this._charsToAnnounce="",this._accessibilityContainer=this._coreBrowserService.mainDocument.createElement("div"),this._accessibilityContainer.classList.add("xterm-accessibility"),this._rowContainer=this._coreBrowserService.mainDocument.createElement("div"),this._rowContainer.setAttribute("role","list"),this._rowContainer.classList.add("xterm-accessibility-tree"),this._rowElements=[];for(let S=0;S<this._terminal.rows;S++)this._rowElements[S]=this._createAccessibilityTreeNode(),this._rowContainer.appendChild(this._rowElements[S]);if(this._topBoundaryFocusListener=S=>this._handleBoundaryFocus(S,0),this._bottomBoundaryFocusListener=S=>this._handleBoundaryFocus(S,1),this._rowElements[0].addEventListener("focus",this._topBoundaryFocusListener),this._rowElements[this._rowElements.length-1].addEventListener("focus",this._bottomBoundaryFocusListener),this._refreshRowsDimensions(),this._accessibilityContainer.appendChild(this._rowContainer),this._liveRegion=this._coreBrowserService.mainDocument.createElement("div"),this._liveRegion.classList.add("live-region"),this._liveRegion.setAttribute("aria-live","assertive"),this._accessibilityContainer.appendChild(this._liveRegion),this._liveRegionDebouncer=this.register(new g.TimeBasedDebouncer(this._renderRows.bind(this))),!this._terminal.element)throw new Error("Cannot enable accessibility before Terminal.open");this._terminal.element.insertAdjacentElement("afterbegin",this._accessibilityContainer),this.register(this._terminal.onResize((S=>this._handleResize(S.rows)))),this.register(this._terminal.onRender((S=>this._refreshRows(S.start,S.end)))),this.register(this._terminal.onScroll((()=>this._refreshRows()))),this.register(this._terminal.onA11yChar((S=>this._handleChar(S)))),this.register(this._terminal.onLineFeed((()=>this._handleChar(`
`)))),this.register(this._terminal.onA11yTab((S=>this._handleTab(S)))),this.register(this._terminal.onKey((S=>this._handleKey(S.key)))),this.register(this._terminal.onBlur((()=>this._clearLiveRegion()))),this.register(this._renderService.onDimensionsChange((()=>this._refreshRowsDimensions()))),this.register((0,d.addDisposableDomListener)(document,"selectionchange",(()=>this._handleSelectionChange()))),this.register(this._coreBrowserService.onDprChange((()=>this._refreshRowsDimensions()))),this._refreshRows(),this.register((0,w.toDisposable)((()=>{this._accessibilityContainer.remove(),this._rowElements.length=0})))}_handleTab(o){for(let h=0;h<o;h++)this._handleChar(" ")}_handleChar(o){this._liveRegionLineCount<21&&(this._charsToConsume.length>0?this._charsToConsume.shift()!==o&&(this._charsToAnnounce+=o):this._charsToAnnounce+=o,o===`
`&&(this._liveRegionLineCount++,this._liveRegionLineCount===21&&(this._liveRegion.textContent+=u.tooMuchOutput)))}_clearLiveRegion(){this._liveRegion.textContent="",this._liveRegionLineCount=0}_handleKey(o){this._clearLiveRegion(),new RegExp("\\p{Control}","u").test(o)||this._charsToConsume.push(o)}_refreshRows(o,h){this._liveRegionDebouncer.refresh(o,h,this._terminal.rows)}_renderRows(o,h){const v=this._terminal.buffer,T=v.lines.length.toString();for(let S=o;S<=h;S++){const C=v.lines.get(v.ydisp+S),y=[],D=(C==null?void 0:C.translateToString(!0,void 0,void 0,y))||"",$=(v.ydisp+S+1).toString(),q=this._rowElements[S];q&&(D.length===0?(q.innerText=" ",this._rowColumns.set(q,[0,1])):(q.textContent=D,this._rowColumns.set(q,y)),q.setAttribute("aria-posinset",$),q.setAttribute("aria-setsize",T))}this._announceCharacters()}_announceCharacters(){this._charsToAnnounce.length!==0&&(this._liveRegion.textContent+=this._charsToAnnounce,this._charsToAnnounce="")}_handleBoundaryFocus(o,h){const v=o.target,T=this._rowElements[h===0?1:this._rowElements.length-2];if(v.getAttribute("aria-posinset")===(h===0?"1":`${this._terminal.buffer.lines.length}`)||o.relatedTarget!==T)return;let S,C;if(h===0?(S=v,C=this._rowElements.pop(),this._rowContainer.removeChild(C)):(S=this._rowElements.shift(),C=v,this._rowContainer.removeChild(S)),S.removeEventListener("focus",this._topBoundaryFocusListener),C.removeEventListener("focus",this._bottomBoundaryFocusListener),h===0){const y=this._createAccessibilityTreeNode();this._rowElements.unshift(y),this._rowContainer.insertAdjacentElement("afterbegin",y)}else{const y=this._createAccessibilityTreeNode();this._rowElements.push(y),this._rowContainer.appendChild(y)}this._rowElements[0].addEventListener("focus",this._topBoundaryFocusListener),this._rowElements[this._rowElements.length-1].addEventListener("focus",this._bottomBoundaryFocusListener),this._terminal.scrollLines(h===0?-1:1),this._rowElements[h===0?1:this._rowElements.length-2].focus(),o.preventDefault(),o.stopImmediatePropagation()}_handleSelectionChange(){var D;if(this._rowElements.length===0)return;const o=document.getSelection();if(!o)return;if(o.isCollapsed)return void(this._rowContainer.contains(o.anchorNode)&&this._terminal.clearSelection());if(!o.anchorNode||!o.focusNode)return void console.error("anchorNode and/or focusNode are null");let h={node:o.anchorNode,offset:o.anchorOffset},v={node:o.focusNode,offset:o.focusOffset};if((h.node.compareDocumentPosition(v.node)&Node.DOCUMENT_POSITION_PRECEDING||h.node===v.node&&h.offset>v.offset)&&([h,v]=[v,h]),h.node.compareDocumentPosition(this._rowElements[0])&(Node.DOCUMENT_POSITION_CONTAINED_BY|Node.DOCUMENT_POSITION_FOLLOWING)&&(h={node:this._rowElements[0].childNodes[0],offset:0}),!this._rowContainer.contains(h.node))return;const T=this._rowElements.slice(-1)[0];if(v.node.compareDocumentPosition(T)&(Node.DOCUMENT_POSITION_CONTAINED_BY|Node.DOCUMENT_POSITION_PRECEDING)&&(v={node:T,offset:((D=T.textContent)==null?void 0:D.length)??0}),!this._rowContainer.contains(v.node))return;const S=({node:$,offset:q})=>{const V=$ instanceof Text?$.parentNode:$;let B=parseInt(V==null?void 0:V.getAttribute("aria-posinset"),10)-1;if(isNaN(B))return console.warn("row is invalid. Race condition?"),null;const G=this._rowColumns.get(V);if(!G)return console.warn("columns is null. Race condition?"),null;let Q=q<G.length?G[q]:G.slice(-1)[0]+1;return Q>=this._terminal.cols&&(++B,Q=0),{row:B,column:Q}},C=S(h),y=S(v);if(C&&y){if(C.row>y.row||C.row===y.row&&C.column>=y.column)throw new Error("invalid range");this._terminal.select(C.column,C.row,(y.row-C.row)*this._terminal.cols-C.column+y.column)}}_handleResize(o){this._rowElements[this._rowElements.length-1].removeEventListener("focus",this._bottomBoundaryFocusListener);for(let h=this._rowContainer.children.length;h<this._terminal.rows;h++)this._rowElements[h]=this._createAccessibilityTreeNode(),this._rowContainer.appendChild(this._rowElements[h]);for(;this._rowElements.length>o;)this._rowContainer.removeChild(this._rowElements.pop());this._rowElements[this._rowElements.length-1].addEventListener("focus",this._bottomBoundaryFocusListener),this._refreshRowsDimensions()}_createAccessibilityTreeNode(){const o=this._coreBrowserService.mainDocument.createElement("div");return o.setAttribute("role","listitem"),o.tabIndex=-1,this._refreshRowDimensions(o),o}_refreshRowsDimensions(){if(this._renderService.dimensions.css.cell.height){this._accessibilityContainer.style.width=`${this._renderService.dimensions.css.canvas.width}px`,this._rowElements.length!==this._terminal.rows&&this._handleResize(this._terminal.rows);for(let o=0;o<this._terminal.rows;o++)this._refreshRowDimensions(this._rowElements[o])}}_refreshRowDimensions(o){o.style.height=`${this._renderService.dimensions.css.cell.height}px`}};c.AccessibilityManager=l=m([_(1,b.IInstantiationService),_(2,M.ICoreBrowserService),_(3,M.IRenderService)],l)},3614:(z,c)=>{function f(g){return g.replace(/\r?\n/g,"\r")}function m(g,w){return w?"\x1B[200~"+g+"\x1B[201~":g}function _(g,w,M,b){g=m(g=f(g),M.decPrivateModes.bracketedPasteMode&&b.rawOptions.ignoreBracketedPasteMode!==!0),M.triggerDataEvent(g,!0),w.value=""}function u(g,w,M){const b=M.getBoundingClientRect(),d=g.clientX-b.left-10,l=g.clientY-b.top-10;w.style.width="20px",w.style.height="20px",w.style.left=`${d}px`,w.style.top=`${l}px`,w.style.zIndex="1000",w.focus()}Object.defineProperty(c,"__esModule",{value:!0}),c.rightClickHandler=c.moveTextAreaUnderMouseCursor=c.paste=c.handlePasteEvent=c.copyHandler=c.bracketTextForPaste=c.prepareTextForTerminal=void 0,c.prepareTextForTerminal=f,c.bracketTextForPaste=m,c.copyHandler=function(g,w){g.clipboardData&&g.clipboardData.setData("text/plain",w.selectionText),g.preventDefault()},c.handlePasteEvent=function(g,w,M,b){g.stopPropagation(),g.clipboardData&&_(g.clipboardData.getData("text/plain"),w,M,b)},c.paste=_,c.moveTextAreaUnderMouseCursor=u,c.rightClickHandler=function(g,w,M,b,d){u(g,w,M),d&&b.rightClickSelect(g),w.value=b.selectionText,w.select()}},7239:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ColorContrastCache=void 0;const m=f(1505);c.ColorContrastCache=class{constructor(){this._color=new m.TwoKeyMap,this._css=new m.TwoKeyMap}setCss(_,u,g){this._css.set(_,u,g)}getCss(_,u){return this._css.get(_,u)}setColor(_,u,g){this._color.set(_,u,g)}getColor(_,u){return this._color.get(_,u)}clear(){this._color.clear(),this._css.clear()}}},3656:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.addDisposableDomListener=void 0,c.addDisposableDomListener=function(f,m,_,u){f.addEventListener(m,_,u);let g=!1;return{dispose:()=>{g||(g=!0,f.removeEventListener(m,_,u))}}}},3551:function(z,c,f){var m=this&&this.__decorate||function(l,o,h,v){var T,S=arguments.length,C=S<3?o:v===null?v=Object.getOwnPropertyDescriptor(o,h):v;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")C=Reflect.decorate(l,o,h,v);else for(var y=l.length-1;y>=0;y--)(T=l[y])&&(C=(S<3?T(C):S>3?T(o,h,C):T(o,h))||C);return S>3&&C&&Object.defineProperty(o,h,C),C},_=this&&this.__param||function(l,o){return function(h,v){o(h,v,l)}};Object.defineProperty(c,"__esModule",{value:!0}),c.Linkifier=void 0;const u=f(3656),g=f(8460),w=f(844),M=f(2585),b=f(4725);let d=c.Linkifier=class extends w.Disposable{get currentLink(){return this._currentLink}constructor(l,o,h,v,T){super(),this._element=l,this._mouseService=o,this._renderService=h,this._bufferService=v,this._linkProviderService=T,this._linkCacheDisposables=[],this._isMouseOut=!0,this._wasResized=!1,this._activeLine=-1,this._onShowLinkUnderline=this.register(new g.EventEmitter),this.onShowLinkUnderline=this._onShowLinkUnderline.event,this._onHideLinkUnderline=this.register(new g.EventEmitter),this.onHideLinkUnderline=this._onHideLinkUnderline.event,this.register((0,w.getDisposeArrayDisposable)(this._linkCacheDisposables)),this.register((0,w.toDisposable)((()=>{var S;this._lastMouseEvent=void 0,(S=this._activeProviderReplies)==null||S.clear()}))),this.register(this._bufferService.onResize((()=>{this._clearCurrentLink(),this._wasResized=!0}))),this.register((0,u.addDisposableDomListener)(this._element,"mouseleave",(()=>{this._isMouseOut=!0,this._clearCurrentLink()}))),this.register((0,u.addDisposableDomListener)(this._element,"mousemove",this._handleMouseMove.bind(this))),this.register((0,u.addDisposableDomListener)(this._element,"mousedown",this._handleMouseDown.bind(this))),this.register((0,u.addDisposableDomListener)(this._element,"mouseup",this._handleMouseUp.bind(this)))}_handleMouseMove(l){this._lastMouseEvent=l;const o=this._positionFromMouseEvent(l,this._element,this._mouseService);if(!o)return;this._isMouseOut=!1;const h=l.composedPath();for(let v=0;v<h.length;v++){const T=h[v];if(T.classList.contains("xterm"))break;if(T.classList.contains("xterm-hover"))return}this._lastBufferCell&&o.x===this._lastBufferCell.x&&o.y===this._lastBufferCell.y||(this._handleHover(o),this._lastBufferCell=o)}_handleHover(l){if(this._activeLine!==l.y||this._wasResized)return this._clearCurrentLink(),this._askForLink(l,!1),void(this._wasResized=!1);this._currentLink&&this._linkAtPosition(this._currentLink.link,l)||(this._clearCurrentLink(),this._askForLink(l,!0))}_askForLink(l,o){var v,T;this._activeProviderReplies&&o||((v=this._activeProviderReplies)==null||v.forEach((S=>{S==null||S.forEach((C=>{C.link.dispose&&C.link.dispose()}))})),this._activeProviderReplies=new Map,this._activeLine=l.y);let h=!1;for(const[S,C]of this._linkProviderService.linkProviders.entries())o?(T=this._activeProviderReplies)!=null&&T.get(S)&&(h=this._checkLinkProviderResult(S,l,h)):C.provideLinks(l.y,(y=>{var $,q;if(this._isMouseOut)return;const D=y==null?void 0:y.map((V=>({link:V})));($=this._activeProviderReplies)==null||$.set(S,D),h=this._checkLinkProviderResult(S,l,h),((q=this._activeProviderReplies)==null?void 0:q.size)===this._linkProviderService.linkProviders.length&&this._removeIntersectingLinks(l.y,this._activeProviderReplies)}))}_removeIntersectingLinks(l,o){const h=new Set;for(let v=0;v<o.size;v++){const T=o.get(v);if(T)for(let S=0;S<T.length;S++){const C=T[S],y=C.link.range.start.y<l?0:C.link.range.start.x,D=C.link.range.end.y>l?this._bufferService.cols:C.link.range.end.x;for(let $=y;$<=D;$++){if(h.has($)){T.splice(S--,1);break}h.add($)}}}}_checkLinkProviderResult(l,o,h){var S;if(!this._activeProviderReplies)return h;const v=this._activeProviderReplies.get(l);let T=!1;for(let C=0;C<l;C++)this._activeProviderReplies.has(C)&&!this._activeProviderReplies.get(C)||(T=!0);if(!T&&v){const C=v.find((y=>this._linkAtPosition(y.link,o)));C&&(h=!0,this._handleNewLink(C))}if(this._activeProviderReplies.size===this._linkProviderService.linkProviders.length&&!h)for(let C=0;C<this._activeProviderReplies.size;C++){const y=(S=this._activeProviderReplies.get(C))==null?void 0:S.find((D=>this._linkAtPosition(D.link,o)));if(y){h=!0,this._handleNewLink(y);break}}return h}_handleMouseDown(){this._mouseDownLink=this._currentLink}_handleMouseUp(l){if(!this._currentLink)return;const o=this._positionFromMouseEvent(l,this._element,this._mouseService);o&&this._mouseDownLink===this._currentLink&&this._linkAtPosition(this._currentLink.link,o)&&this._currentLink.link.activate(l,this._currentLink.link.text)}_clearCurrentLink(l,o){this._currentLink&&this._lastMouseEvent&&(!l||!o||this._currentLink.link.range.start.y>=l&&this._currentLink.link.range.end.y<=o)&&(this._linkLeave(this._element,this._currentLink.link,this._lastMouseEvent),this._currentLink=void 0,(0,w.disposeArray)(this._linkCacheDisposables))}_handleNewLink(l){if(!this._lastMouseEvent)return;const o=this._positionFromMouseEvent(this._lastMouseEvent,this._element,this._mouseService);o&&this._linkAtPosition(l.link,o)&&(this._currentLink=l,this._currentLink.state={decorations:{underline:l.link.decorations===void 0||l.link.decorations.underline,pointerCursor:l.link.decorations===void 0||l.link.decorations.pointerCursor},isHovered:!0},this._linkHover(this._element,l.link,this._lastMouseEvent),l.link.decorations={},Object.defineProperties(l.link.decorations,{pointerCursor:{get:()=>{var h,v;return(v=(h=this._currentLink)==null?void 0:h.state)==null?void 0:v.decorations.pointerCursor},set:h=>{var v;(v=this._currentLink)!=null&&v.state&&this._currentLink.state.decorations.pointerCursor!==h&&(this._currentLink.state.decorations.pointerCursor=h,this._currentLink.state.isHovered&&this._element.classList.toggle("xterm-cursor-pointer",h))}},underline:{get:()=>{var h,v;return(v=(h=this._currentLink)==null?void 0:h.state)==null?void 0:v.decorations.underline},set:h=>{var v,T,S;(v=this._currentLink)!=null&&v.state&&((S=(T=this._currentLink)==null?void 0:T.state)==null?void 0:S.decorations.underline)!==h&&(this._currentLink.state.decorations.underline=h,this._currentLink.state.isHovered&&this._fireUnderlineEvent(l.link,h))}}}),this._linkCacheDisposables.push(this._renderService.onRenderedViewportChange((h=>{if(!this._currentLink)return;const v=h.start===0?0:h.start+1+this._bufferService.buffer.ydisp,T=this._bufferService.buffer.ydisp+1+h.end;if(this._currentLink.link.range.start.y>=v&&this._currentLink.link.range.end.y<=T&&(this._clearCurrentLink(v,T),this._lastMouseEvent)){const S=this._positionFromMouseEvent(this._lastMouseEvent,this._element,this._mouseService);S&&this._askForLink(S,!1)}}))))}_linkHover(l,o,h){var v;(v=this._currentLink)!=null&&v.state&&(this._currentLink.state.isHovered=!0,this._currentLink.state.decorations.underline&&this._fireUnderlineEvent(o,!0),this._currentLink.state.decorations.pointerCursor&&l.classList.add("xterm-cursor-pointer")),o.hover&&o.hover(h,o.text)}_fireUnderlineEvent(l,o){const h=l.range,v=this._bufferService.buffer.ydisp,T=this._createLinkUnderlineEvent(h.start.x-1,h.start.y-v-1,h.end.x,h.end.y-v-1,void 0);(o?this._onShowLinkUnderline:this._onHideLinkUnderline).fire(T)}_linkLeave(l,o,h){var v;(v=this._currentLink)!=null&&v.state&&(this._currentLink.state.isHovered=!1,this._currentLink.state.decorations.underline&&this._fireUnderlineEvent(o,!1),this._currentLink.state.decorations.pointerCursor&&l.classList.remove("xterm-cursor-pointer")),o.leave&&o.leave(h,o.text)}_linkAtPosition(l,o){const h=l.range.start.y*this._bufferService.cols+l.range.start.x,v=l.range.end.y*this._bufferService.cols+l.range.end.x,T=o.y*this._bufferService.cols+o.x;return h<=T&&T<=v}_positionFromMouseEvent(l,o,h){const v=h.getCoords(l,o,this._bufferService.cols,this._bufferService.rows);if(v)return{x:v[0],y:v[1]+this._bufferService.buffer.ydisp}}_createLinkUnderlineEvent(l,o,h,v,T){return{x1:l,y1:o,x2:h,y2:v,cols:this._bufferService.cols,fg:T}}};c.Linkifier=d=m([_(1,b.IMouseService),_(2,b.IRenderService),_(3,M.IBufferService),_(4,b.ILinkProviderService)],d)},9042:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.tooMuchOutput=c.promptLabel=void 0,c.promptLabel="Terminal input",c.tooMuchOutput="Too much output to announce, navigate to rows manually to read"},3730:function(z,c,f){var m=this&&this.__decorate||function(b,d,l,o){var h,v=arguments.length,T=v<3?d:o===null?o=Object.getOwnPropertyDescriptor(d,l):o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")T=Reflect.decorate(b,d,l,o);else for(var S=b.length-1;S>=0;S--)(h=b[S])&&(T=(v<3?h(T):v>3?h(d,l,T):h(d,l))||T);return v>3&&T&&Object.defineProperty(d,l,T),T},_=this&&this.__param||function(b,d){return function(l,o){d(l,o,b)}};Object.defineProperty(c,"__esModule",{value:!0}),c.OscLinkProvider=void 0;const u=f(511),g=f(2585);let w=c.OscLinkProvider=class{constructor(b,d,l){this._bufferService=b,this._optionsService=d,this._oscLinkService=l}provideLinks(b,d){var D;const l=this._bufferService.buffer.lines.get(b-1);if(!l)return void d(void 0);const o=[],h=this._optionsService.rawOptions.linkHandler,v=new u.CellData,T=l.getTrimmedLength();let S=-1,C=-1,y=!1;for(let $=0;$<T;$++)if(C!==-1||l.hasContent($)){if(l.loadCell($,v),v.hasExtendedAttrs()&&v.extended.urlId){if(C===-1){C=$,S=v.extended.urlId;continue}y=v.extended.urlId!==S}else C!==-1&&(y=!0);if(y||C!==-1&&$===T-1){const q=(D=this._oscLinkService.getLinkData(S))==null?void 0:D.uri;if(q){const V={start:{x:C+1,y:b},end:{x:$+(y||$!==T-1?0:1),y:b}};let B=!1;if(!(h!=null&&h.allowNonHttpProtocols))try{const G=new URL(q);["http:","https:"].includes(G.protocol)||(B=!0)}catch{B=!0}B||o.push({text:q,range:V,activate:(G,Q)=>h?h.activate(G,Q,V):M(0,Q),hover:(G,Q)=>{var te;return(te=h==null?void 0:h.hover)==null?void 0:te.call(h,G,Q,V)},leave:(G,Q)=>{var te;return(te=h==null?void 0:h.leave)==null?void 0:te.call(h,G,Q,V)}})}y=!1,v.hasExtendedAttrs()&&v.extended.urlId?(C=$,S=v.extended.urlId):(C=-1,S=-1)}}d(o)}};function M(b,d){if(confirm(`Do you want to navigate to ${d}?

WARNING: This link could potentially be dangerous`)){const l=window.open();if(l){try{l.opener=null}catch{}l.location.href=d}else console.warn("Opening link blocked as opener could not be cleared")}}c.OscLinkProvider=w=m([_(0,g.IBufferService),_(1,g.IOptionsService),_(2,g.IOscLinkService)],w)},6193:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.RenderDebouncer=void 0,c.RenderDebouncer=class{constructor(f,m){this._renderCallback=f,this._coreBrowserService=m,this._refreshCallbacks=[]}dispose(){this._animationFrame&&(this._coreBrowserService.window.cancelAnimationFrame(this._animationFrame),this._animationFrame=void 0)}addRefreshCallback(f){return this._refreshCallbacks.push(f),this._animationFrame||(this._animationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>this._innerRefresh()))),this._animationFrame}refresh(f,m,_){this._rowCount=_,f=f!==void 0?f:0,m=m!==void 0?m:this._rowCount-1,this._rowStart=this._rowStart!==void 0?Math.min(this._rowStart,f):f,this._rowEnd=this._rowEnd!==void 0?Math.max(this._rowEnd,m):m,this._animationFrame||(this._animationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>this._innerRefresh())))}_innerRefresh(){if(this._animationFrame=void 0,this._rowStart===void 0||this._rowEnd===void 0||this._rowCount===void 0)return void this._runRefreshCallbacks();const f=Math.max(this._rowStart,0),m=Math.min(this._rowEnd,this._rowCount-1);this._rowStart=void 0,this._rowEnd=void 0,this._renderCallback(f,m),this._runRefreshCallbacks()}_runRefreshCallbacks(){for(const f of this._refreshCallbacks)f(0);this._refreshCallbacks=[]}}},3236:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Terminal=void 0;const m=f(3614),_=f(3656),u=f(3551),g=f(9042),w=f(3730),M=f(1680),b=f(3107),d=f(5744),l=f(2950),o=f(1296),h=f(428),v=f(4269),T=f(5114),S=f(8934),C=f(3230),y=f(9312),D=f(4725),$=f(6731),q=f(8055),V=f(8969),B=f(8460),G=f(844),Q=f(6114),te=f(8437),le=f(2584),K=f(7399),k=f(5941),L=f(9074),F=f(2585),X=f(5435),ie=f(4567),H=f(779);class J extends V.CoreTerminal{get onFocus(){return this._onFocus.event}get onBlur(){return this._onBlur.event}get onA11yChar(){return this._onA11yCharEmitter.event}get onA11yTab(){return this._onA11yTabEmitter.event}get onWillOpen(){return this._onWillOpen.event}constructor(P={}){super(P),this.browser=Q,this._keyDownHandled=!1,this._keyDownSeen=!1,this._keyPressHandled=!1,this._unprocessedDeadKey=!1,this._accessibilityManager=this.register(new G.MutableDisposable),this._onCursorMove=this.register(new B.EventEmitter),this.onCursorMove=this._onCursorMove.event,this._onKey=this.register(new B.EventEmitter),this.onKey=this._onKey.event,this._onRender=this.register(new B.EventEmitter),this.onRender=this._onRender.event,this._onSelectionChange=this.register(new B.EventEmitter),this.onSelectionChange=this._onSelectionChange.event,this._onTitleChange=this.register(new B.EventEmitter),this.onTitleChange=this._onTitleChange.event,this._onBell=this.register(new B.EventEmitter),this.onBell=this._onBell.event,this._onFocus=this.register(new B.EventEmitter),this._onBlur=this.register(new B.EventEmitter),this._onA11yCharEmitter=this.register(new B.EventEmitter),this._onA11yTabEmitter=this.register(new B.EventEmitter),this._onWillOpen=this.register(new B.EventEmitter),this._setup(),this._decorationService=this._instantiationService.createInstance(L.DecorationService),this._instantiationService.setService(F.IDecorationService,this._decorationService),this._linkProviderService=this._instantiationService.createInstance(H.LinkProviderService),this._instantiationService.setService(D.ILinkProviderService,this._linkProviderService),this._linkProviderService.registerLinkProvider(this._instantiationService.createInstance(w.OscLinkProvider)),this.register(this._inputHandler.onRequestBell((()=>this._onBell.fire()))),this.register(this._inputHandler.onRequestRefreshRows(((N,ce)=>this.refresh(N,ce)))),this.register(this._inputHandler.onRequestSendFocus((()=>this._reportFocus()))),this.register(this._inputHandler.onRequestReset((()=>this.reset()))),this.register(this._inputHandler.onRequestWindowsOptionsReport((N=>this._reportWindowsOptions(N)))),this.register(this._inputHandler.onColor((N=>this._handleColorEvent(N)))),this.register((0,B.forwardEvent)(this._inputHandler.onCursorMove,this._onCursorMove)),this.register((0,B.forwardEvent)(this._inputHandler.onTitleChange,this._onTitleChange)),this.register((0,B.forwardEvent)(this._inputHandler.onA11yChar,this._onA11yCharEmitter)),this.register((0,B.forwardEvent)(this._inputHandler.onA11yTab,this._onA11yTabEmitter)),this.register(this._bufferService.onResize((N=>this._afterResize(N.cols,N.rows)))),this.register((0,G.toDisposable)((()=>{var N,ce;this._customKeyEventHandler=void 0,(ce=(N=this.element)==null?void 0:N.parentNode)==null||ce.removeChild(this.element)})))}_handleColorEvent(P){if(this._themeService)for(const N of P){let ce,Z="";switch(N.index){case 256:ce="foreground",Z="10";break;case 257:ce="background",Z="11";break;case 258:ce="cursor",Z="12";break;default:ce="ansi",Z="4;"+N.index}switch(N.type){case 0:const se=q.color.toColorRGB(ce==="ansi"?this._themeService.colors.ansi[N.index]:this._themeService.colors[ce]);this.coreService.triggerDataEvent(`${le.C0.ESC}]${Z};${(0,k.toRgbString)(se)}${le.C1_ESCAPED.ST}`);break;case 1:if(ce==="ansi")this._themeService.modifyColors((fe=>fe.ansi[N.index]=q.channels.toColor(...N.color)));else{const fe=ce;this._themeService.modifyColors((W=>W[fe]=q.channels.toColor(...N.color)))}break;case 2:this._themeService.restoreColor(N.index)}}}_setup(){super._setup(),this._customKeyEventHandler=void 0}get buffer(){return this.buffers.active}focus(){this.textarea&&this.textarea.focus({preventScroll:!0})}_handleScreenReaderModeOptionChange(P){P?!this._accessibilityManager.value&&this._renderService&&(this._accessibilityManager.value=this._instantiationService.createInstance(ie.AccessibilityManager,this)):this._accessibilityManager.clear()}_handleTextAreaFocus(P){this.coreService.decPrivateModes.sendFocus&&this.coreService.triggerDataEvent(le.C0.ESC+"[I"),this.element.classList.add("focus"),this._showCursor(),this._onFocus.fire()}blur(){var P;return(P=this.textarea)==null?void 0:P.blur()}_handleTextAreaBlur(){this.textarea.value="",this.refresh(this.buffer.y,this.buffer.y),this.coreService.decPrivateModes.sendFocus&&this.coreService.triggerDataEvent(le.C0.ESC+"[O"),this.element.classList.remove("focus"),this._onBlur.fire()}_syncTextArea(){if(!this.textarea||!this.buffer.isCursorInViewport||this._compositionHelper.isComposing||!this._renderService)return;const P=this.buffer.ybase+this.buffer.y,N=this.buffer.lines.get(P);if(!N)return;const ce=Math.min(this.buffer.x,this.cols-1),Z=this._renderService.dimensions.css.cell.height,se=N.getWidth(ce),fe=this._renderService.dimensions.css.cell.width*se,W=this.buffer.y*this._renderService.dimensions.css.cell.height,ne=ce*this._renderService.dimensions.css.cell.width;this.textarea.style.left=ne+"px",this.textarea.style.top=W+"px",this.textarea.style.width=fe+"px",this.textarea.style.height=Z+"px",this.textarea.style.lineHeight=Z+"px",this.textarea.style.zIndex="-5"}_initGlobal(){this._bindKeys(),this.register((0,_.addDisposableDomListener)(this.element,"copy",(N=>{this.hasSelection()&&(0,m.copyHandler)(N,this._selectionService)})));const P=N=>(0,m.handlePasteEvent)(N,this.textarea,this.coreService,this.optionsService);this.register((0,_.addDisposableDomListener)(this.textarea,"paste",P)),this.register((0,_.addDisposableDomListener)(this.element,"paste",P)),Q.isFirefox?this.register((0,_.addDisposableDomListener)(this.element,"mousedown",(N=>{N.button===2&&(0,m.rightClickHandler)(N,this.textarea,this.screenElement,this._selectionService,this.options.rightClickSelectsWord)}))):this.register((0,_.addDisposableDomListener)(this.element,"contextmenu",(N=>{(0,m.rightClickHandler)(N,this.textarea,this.screenElement,this._selectionService,this.options.rightClickSelectsWord)}))),Q.isLinux&&this.register((0,_.addDisposableDomListener)(this.element,"auxclick",(N=>{N.button===1&&(0,m.moveTextAreaUnderMouseCursor)(N,this.textarea,this.screenElement)})))}_bindKeys(){this.register((0,_.addDisposableDomListener)(this.textarea,"keyup",(P=>this._keyUp(P)),!0)),this.register((0,_.addDisposableDomListener)(this.textarea,"keydown",(P=>this._keyDown(P)),!0)),this.register((0,_.addDisposableDomListener)(this.textarea,"keypress",(P=>this._keyPress(P)),!0)),this.register((0,_.addDisposableDomListener)(this.textarea,"compositionstart",(()=>this._compositionHelper.compositionstart()))),this.register((0,_.addDisposableDomListener)(this.textarea,"compositionupdate",(P=>this._compositionHelper.compositionupdate(P)))),this.register((0,_.addDisposableDomListener)(this.textarea,"compositionend",(()=>this._compositionHelper.compositionend()))),this.register((0,_.addDisposableDomListener)(this.textarea,"input",(P=>this._inputEvent(P)),!0)),this.register(this.onRender((()=>this._compositionHelper.updateCompositionElements())))}open(P){var ce;if(!P)throw new Error("Terminal requires a parent element.");if(P.isConnected||this._logService.debug("Terminal.open was called on an element that was not attached to the DOM"),((ce=this.element)==null?void 0:ce.ownerDocument.defaultView)&&this._coreBrowserService)return void(this.element.ownerDocument.defaultView!==this._coreBrowserService.window&&(this._coreBrowserService.window=this.element.ownerDocument.defaultView));this._document=P.ownerDocument,this.options.documentOverride&&this.options.documentOverride instanceof Document&&(this._document=this.optionsService.rawOptions.documentOverride),this.element=this._document.createElement("div"),this.element.dir="ltr",this.element.classList.add("terminal"),this.element.classList.add("xterm"),P.appendChild(this.element);const N=this._document.createDocumentFragment();this._viewportElement=this._document.createElement("div"),this._viewportElement.classList.add("xterm-viewport"),N.appendChild(this._viewportElement),this._viewportScrollArea=this._document.createElement("div"),this._viewportScrollArea.classList.add("xterm-scroll-area"),this._viewportElement.appendChild(this._viewportScrollArea),this.screenElement=this._document.createElement("div"),this.screenElement.classList.add("xterm-screen"),this.register((0,_.addDisposableDomListener)(this.screenElement,"mousemove",(Z=>this.updateCursorStyle(Z)))),this._helperContainer=this._document.createElement("div"),this._helperContainer.classList.add("xterm-helpers"),this.screenElement.appendChild(this._helperContainer),N.appendChild(this.screenElement),this.textarea=this._document.createElement("textarea"),this.textarea.classList.add("xterm-helper-textarea"),this.textarea.setAttribute("aria-label",g.promptLabel),Q.isChromeOS||this.textarea.setAttribute("aria-multiline","false"),this.textarea.setAttribute("autocorrect","off"),this.textarea.setAttribute("autocapitalize","off"),this.textarea.setAttribute("spellcheck","false"),this.textarea.tabIndex=0,this._coreBrowserService=this.register(this._instantiationService.createInstance(T.CoreBrowserService,this.textarea,P.ownerDocument.defaultView??window,this._document??typeof window<"u"?window.document:null)),this._instantiationService.setService(D.ICoreBrowserService,this._coreBrowserService),this.register((0,_.addDisposableDomListener)(this.textarea,"focus",(Z=>this._handleTextAreaFocus(Z)))),this.register((0,_.addDisposableDomListener)(this.textarea,"blur",(()=>this._handleTextAreaBlur()))),this._helperContainer.appendChild(this.textarea),this._charSizeService=this._instantiationService.createInstance(h.CharSizeService,this._document,this._helperContainer),this._instantiationService.setService(D.ICharSizeService,this._charSizeService),this._themeService=this._instantiationService.createInstance($.ThemeService),this._instantiationService.setService(D.IThemeService,this._themeService),this._characterJoinerService=this._instantiationService.createInstance(v.CharacterJoinerService),this._instantiationService.setService(D.ICharacterJoinerService,this._characterJoinerService),this._renderService=this.register(this._instantiationService.createInstance(C.RenderService,this.rows,this.screenElement)),this._instantiationService.setService(D.IRenderService,this._renderService),this.register(this._renderService.onRenderedViewportChange((Z=>this._onRender.fire(Z)))),this.onResize((Z=>this._renderService.resize(Z.cols,Z.rows))),this._compositionView=this._document.createElement("div"),this._compositionView.classList.add("composition-view"),this._compositionHelper=this._instantiationService.createInstance(l.CompositionHelper,this.textarea,this._compositionView),this._helperContainer.appendChild(this._compositionView),this._mouseService=this._instantiationService.createInstance(S.MouseService),this._instantiationService.setService(D.IMouseService,this._mouseService),this.linkifier=this.register(this._instantiationService.createInstance(u.Linkifier,this.screenElement)),this.element.appendChild(N);try{this._onWillOpen.fire(this.element)}catch{}this._renderService.hasRenderer()||this._renderService.setRenderer(this._createRenderer()),this.viewport=this._instantiationService.createInstance(M.Viewport,this._viewportElement,this._viewportScrollArea),this.viewport.onRequestScrollLines((Z=>this.scrollLines(Z.amount,Z.suppressScrollEvent,1))),this.register(this._inputHandler.onRequestSyncScrollBar((()=>this.viewport.syncScrollArea()))),this.register(this.viewport),this.register(this.onCursorMove((()=>{this._renderService.handleCursorMove(),this._syncTextArea()}))),this.register(this.onResize((()=>this._renderService.handleResize(this.cols,this.rows)))),this.register(this.onBlur((()=>this._renderService.handleBlur()))),this.register(this.onFocus((()=>this._renderService.handleFocus()))),this.register(this._renderService.onDimensionsChange((()=>this.viewport.syncScrollArea()))),this._selectionService=this.register(this._instantiationService.createInstance(y.SelectionService,this.element,this.screenElement,this.linkifier)),this._instantiationService.setService(D.ISelectionService,this._selectionService),this.register(this._selectionService.onRequestScrollLines((Z=>this.scrollLines(Z.amount,Z.suppressScrollEvent)))),this.register(this._selectionService.onSelectionChange((()=>this._onSelectionChange.fire()))),this.register(this._selectionService.onRequestRedraw((Z=>this._renderService.handleSelectionChanged(Z.start,Z.end,Z.columnSelectMode)))),this.register(this._selectionService.onLinuxMouseSelection((Z=>{this.textarea.value=Z,this.textarea.focus(),this.textarea.select()}))),this.register(this._onScroll.event((Z=>{this.viewport.syncScrollArea(),this._selectionService.refresh()}))),this.register((0,_.addDisposableDomListener)(this._viewportElement,"scroll",(()=>this._selectionService.refresh()))),this.register(this._instantiationService.createInstance(b.BufferDecorationRenderer,this.screenElement)),this.register((0,_.addDisposableDomListener)(this.element,"mousedown",(Z=>this._selectionService.handleMouseDown(Z)))),this.coreMouseService.areMouseEventsActive?(this._selectionService.disable(),this.element.classList.add("enable-mouse-events")):this._selectionService.enable(),this.options.screenReaderMode&&(this._accessibilityManager.value=this._instantiationService.createInstance(ie.AccessibilityManager,this)),this.register(this.optionsService.onSpecificOptionChange("screenReaderMode",(Z=>this._handleScreenReaderModeOptionChange(Z)))),this.options.overviewRulerWidth&&(this._overviewRulerRenderer=this.register(this._instantiationService.createInstance(d.OverviewRulerRenderer,this._viewportElement,this.screenElement))),this.optionsService.onSpecificOptionChange("overviewRulerWidth",(Z=>{!this._overviewRulerRenderer&&Z&&this._viewportElement&&this.screenElement&&(this._overviewRulerRenderer=this.register(this._instantiationService.createInstance(d.OverviewRulerRenderer,this._viewportElement,this.screenElement)))})),this._charSizeService.measure(),this.refresh(0,this.rows-1),this._initGlobal(),this.bindMouse()}_createRenderer(){return this._instantiationService.createInstance(o.DomRenderer,this,this._document,this.element,this.screenElement,this._viewportElement,this._helperContainer,this.linkifier)}bindMouse(){const P=this,N=this.element;function ce(fe){const W=P._mouseService.getMouseReportCoords(fe,P.screenElement);if(!W)return!1;let ne,ae;switch(fe.overrideType||fe.type){case"mousemove":ae=32,fe.buttons===void 0?(ne=3,fe.button!==void 0&&(ne=fe.button<3?fe.button:3)):ne=1&fe.buttons?0:4&fe.buttons?1:2&fe.buttons?2:3;break;case"mouseup":ae=0,ne=fe.button<3?fe.button:3;break;case"mousedown":ae=1,ne=fe.button<3?fe.button:3;break;case"wheel":if(P._customWheelEventHandler&&P._customWheelEventHandler(fe)===!1||P.viewport.getLinesScrolled(fe)===0)return!1;ae=fe.deltaY<0?0:1,ne=4;break;default:return!1}return!(ae===void 0||ne===void 0||ne>4)&&P.coreMouseService.triggerMouseEvent({col:W.col,row:W.row,x:W.x,y:W.y,button:ne,action:ae,ctrl:fe.ctrlKey,alt:fe.altKey,shift:fe.shiftKey})}const Z={mouseup:null,wheel:null,mousedrag:null,mousemove:null},se={mouseup:fe=>(ce(fe),fe.buttons||(this._document.removeEventListener("mouseup",Z.mouseup),Z.mousedrag&&this._document.removeEventListener("mousemove",Z.mousedrag)),this.cancel(fe)),wheel:fe=>(ce(fe),this.cancel(fe,!0)),mousedrag:fe=>{fe.buttons&&ce(fe)},mousemove:fe=>{fe.buttons||ce(fe)}};this.register(this.coreMouseService.onProtocolChange((fe=>{fe?(this.optionsService.rawOptions.logLevel==="debug"&&this._logService.debug("Binding to mouse events:",this.coreMouseService.explainEvents(fe)),this.element.classList.add("enable-mouse-events"),this._selectionService.disable()):(this._logService.debug("Unbinding from mouse events."),this.element.classList.remove("enable-mouse-events"),this._selectionService.enable()),8&fe?Z.mousemove||(N.addEventListener("mousemove",se.mousemove),Z.mousemove=se.mousemove):(N.removeEventListener("mousemove",Z.mousemove),Z.mousemove=null),16&fe?Z.wheel||(N.addEventListener("wheel",se.wheel,{passive:!1}),Z.wheel=se.wheel):(N.removeEventListener("wheel",Z.wheel),Z.wheel=null),2&fe?Z.mouseup||(Z.mouseup=se.mouseup):(this._document.removeEventListener("mouseup",Z.mouseup),Z.mouseup=null),4&fe?Z.mousedrag||(Z.mousedrag=se.mousedrag):(this._document.removeEventListener("mousemove",Z.mousedrag),Z.mousedrag=null)}))),this.coreMouseService.activeProtocol=this.coreMouseService.activeProtocol,this.register((0,_.addDisposableDomListener)(N,"mousedown",(fe=>{if(fe.preventDefault(),this.focus(),this.coreMouseService.areMouseEventsActive&&!this._selectionService.shouldForceSelection(fe))return ce(fe),Z.mouseup&&this._document.addEventListener("mouseup",Z.mouseup),Z.mousedrag&&this._document.addEventListener("mousemove",Z.mousedrag),this.cancel(fe)}))),this.register((0,_.addDisposableDomListener)(N,"wheel",(fe=>{if(!Z.wheel){if(this._customWheelEventHandler&&this._customWheelEventHandler(fe)===!1)return!1;if(!this.buffer.hasScrollback){const W=this.viewport.getLinesScrolled(fe);if(W===0)return;const ne=le.C0.ESC+(this.coreService.decPrivateModes.applicationCursorKeys?"O":"[")+(fe.deltaY<0?"A":"B");let ae="";for(let be=0;be<Math.abs(W);be++)ae+=ne;return this.coreService.triggerDataEvent(ae,!0),this.cancel(fe,!0)}return this.viewport.handleWheel(fe)?this.cancel(fe):void 0}}),{passive:!1})),this.register((0,_.addDisposableDomListener)(N,"touchstart",(fe=>{if(!this.coreMouseService.areMouseEventsActive)return this.viewport.handleTouchStart(fe),this.cancel(fe)}),{passive:!0})),this.register((0,_.addDisposableDomListener)(N,"touchmove",(fe=>{if(!this.coreMouseService.areMouseEventsActive)return this.viewport.handleTouchMove(fe)?void 0:this.cancel(fe)}),{passive:!1}))}refresh(P,N){var ce;(ce=this._renderService)==null||ce.refreshRows(P,N)}updateCursorStyle(P){var N;(N=this._selectionService)!=null&&N.shouldColumnSelect(P)?this.element.classList.add("column-select"):this.element.classList.remove("column-select")}_showCursor(){this.coreService.isCursorInitialized||(this.coreService.isCursorInitialized=!0,this.refresh(this.buffer.y,this.buffer.y))}scrollLines(P,N,ce=0){var Z;ce===1?(super.scrollLines(P,N,ce),this.refresh(0,this.rows-1)):(Z=this.viewport)==null||Z.scrollLines(P)}paste(P){(0,m.paste)(P,this.textarea,this.coreService,this.optionsService)}attachCustomKeyEventHandler(P){this._customKeyEventHandler=P}attachCustomWheelEventHandler(P){this._customWheelEventHandler=P}registerLinkProvider(P){return this._linkProviderService.registerLinkProvider(P)}registerCharacterJoiner(P){if(!this._characterJoinerService)throw new Error("Terminal must be opened first");const N=this._characterJoinerService.register(P);return this.refresh(0,this.rows-1),N}deregisterCharacterJoiner(P){if(!this._characterJoinerService)throw new Error("Terminal must be opened first");this._characterJoinerService.deregister(P)&&this.refresh(0,this.rows-1)}get markers(){return this.buffer.markers}registerMarker(P){return this.buffer.addMarker(this.buffer.ybase+this.buffer.y+P)}registerDecoration(P){return this._decorationService.registerDecoration(P)}hasSelection(){return!!this._selectionService&&this._selectionService.hasSelection}select(P,N,ce){this._selectionService.setSelection(P,N,ce)}getSelection(){return this._selectionService?this._selectionService.selectionText:""}getSelectionPosition(){if(this._selectionService&&this._selectionService.hasSelection)return{start:{x:this._selectionService.selectionStart[0],y:this._selectionService.selectionStart[1]},end:{x:this._selectionService.selectionEnd[0],y:this._selectionService.selectionEnd[1]}}}clearSelection(){var P;(P=this._selectionService)==null||P.clearSelection()}selectAll(){var P;(P=this._selectionService)==null||P.selectAll()}selectLines(P,N){var ce;(ce=this._selectionService)==null||ce.selectLines(P,N)}_keyDown(P){if(this._keyDownHandled=!1,this._keyDownSeen=!0,this._customKeyEventHandler&&this._customKeyEventHandler(P)===!1)return!1;const N=this.browser.isMac&&this.options.macOptionIsMeta&&P.altKey;if(!N&&!this._compositionHelper.keydown(P))return this.options.scrollOnUserInput&&this.buffer.ybase!==this.buffer.ydisp&&this.scrollToBottom(),!1;N||P.key!=="Dead"&&P.key!=="AltGraph"||(this._unprocessedDeadKey=!0);const ce=(0,K.evaluateKeyboardEvent)(P,this.coreService.decPrivateModes.applicationCursorKeys,this.browser.isMac,this.options.macOptionIsMeta);if(this.updateCursorStyle(P),ce.type===3||ce.type===2){const Z=this.rows-1;return this.scrollLines(ce.type===2?-Z:Z),this.cancel(P,!0)}return ce.type===1&&this.selectAll(),!!this._isThirdLevelShift(this.browser,P)||(ce.cancel&&this.cancel(P,!0),!ce.key||!!(P.key&&!P.ctrlKey&&!P.altKey&&!P.metaKey&&P.key.length===1&&P.key.charCodeAt(0)>=65&&P.key.charCodeAt(0)<=90)||(this._unprocessedDeadKey?(this._unprocessedDeadKey=!1,!0):(ce.key!==le.C0.ETX&&ce.key!==le.C0.CR||(this.textarea.value=""),this._onKey.fire({key:ce.key,domEvent:P}),this._showCursor(),this.coreService.triggerDataEvent(ce.key,!0),!this.optionsService.rawOptions.screenReaderMode||P.altKey||P.ctrlKey?this.cancel(P,!0):void(this._keyDownHandled=!0))))}_isThirdLevelShift(P,N){const ce=P.isMac&&!this.options.macOptionIsMeta&&N.altKey&&!N.ctrlKey&&!N.metaKey||P.isWindows&&N.altKey&&N.ctrlKey&&!N.metaKey||P.isWindows&&N.getModifierState("AltGraph");return N.type==="keypress"?ce:ce&&(!N.keyCode||N.keyCode>47)}_keyUp(P){this._keyDownSeen=!1,this._customKeyEventHandler&&this._customKeyEventHandler(P)===!1||((function(N){return N.keyCode===16||N.keyCode===17||N.keyCode===18})(P)||this.focus(),this.updateCursorStyle(P),this._keyPressHandled=!1)}_keyPress(P){let N;if(this._keyPressHandled=!1,this._keyDownHandled||this._customKeyEventHandler&&this._customKeyEventHandler(P)===!1)return!1;if(this.cancel(P),P.charCode)N=P.charCode;else if(P.which===null||P.which===void 0)N=P.keyCode;else{if(P.which===0||P.charCode===0)return!1;N=P.which}return!(!N||(P.altKey||P.ctrlKey||P.metaKey)&&!this._isThirdLevelShift(this.browser,P)||(N=String.fromCharCode(N),this._onKey.fire({key:N,domEvent:P}),this._showCursor(),this.coreService.triggerDataEvent(N,!0),this._keyPressHandled=!0,this._unprocessedDeadKey=!1,0))}_inputEvent(P){if(P.data&&P.inputType==="insertText"&&(!P.composed||!this._keyDownSeen)&&!this.optionsService.rawOptions.screenReaderMode){if(this._keyPressHandled)return!1;this._unprocessedDeadKey=!1;const N=P.data;return this.coreService.triggerDataEvent(N,!0),this.cancel(P),!0}return!1}resize(P,N){P!==this.cols||N!==this.rows?super.resize(P,N):this._charSizeService&&!this._charSizeService.hasValidSize&&this._charSizeService.measure()}_afterResize(P,N){var ce,Z;(ce=this._charSizeService)==null||ce.measure(),(Z=this.viewport)==null||Z.syncScrollArea(!0)}clear(){var P;if(this.buffer.ybase!==0||this.buffer.y!==0){this.buffer.clearAllMarkers(),this.buffer.lines.set(0,this.buffer.lines.get(this.buffer.ybase+this.buffer.y)),this.buffer.lines.length=1,this.buffer.ydisp=0,this.buffer.ybase=0,this.buffer.y=0;for(let N=1;N<this.rows;N++)this.buffer.lines.push(this.buffer.getBlankLine(te.DEFAULT_ATTR_DATA));this._onScroll.fire({position:this.buffer.ydisp,source:0}),(P=this.viewport)==null||P.reset(),this.refresh(0,this.rows-1)}}reset(){var N,ce;this.options.rows=this.rows,this.options.cols=this.cols;const P=this._customKeyEventHandler;this._setup(),super.reset(),(N=this._selectionService)==null||N.reset(),this._decorationService.reset(),(ce=this.viewport)==null||ce.reset(),this._customKeyEventHandler=P,this.refresh(0,this.rows-1)}clearTextureAtlas(){var P;(P=this._renderService)==null||P.clearTextureAtlas()}_reportFocus(){var P;(P=this.element)!=null&&P.classList.contains("focus")?this.coreService.triggerDataEvent(le.C0.ESC+"[I"):this.coreService.triggerDataEvent(le.C0.ESC+"[O")}_reportWindowsOptions(P){if(this._renderService)switch(P){case X.WindowsOptionsReportType.GET_WIN_SIZE_PIXELS:const N=this._renderService.dimensions.css.canvas.width.toFixed(0),ce=this._renderService.dimensions.css.canvas.height.toFixed(0);this.coreService.triggerDataEvent(`${le.C0.ESC}[4;${ce};${N}t`);break;case X.WindowsOptionsReportType.GET_CELL_SIZE_PIXELS:const Z=this._renderService.dimensions.css.cell.width.toFixed(0),se=this._renderService.dimensions.css.cell.height.toFixed(0);this.coreService.triggerDataEvent(`${le.C0.ESC}[6;${se};${Z}t`)}}cancel(P,N){if(this.options.cancelEvents||N)return P.preventDefault(),P.stopPropagation(),!1}}c.Terminal=J},9924:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.TimeBasedDebouncer=void 0,c.TimeBasedDebouncer=class{constructor(f,m=1e3){this._renderCallback=f,this._debounceThresholdMS=m,this._lastRefreshMs=0,this._additionalRefreshRequested=!1}dispose(){this._refreshTimeoutID&&clearTimeout(this._refreshTimeoutID)}refresh(f,m,_){this._rowCount=_,f=f!==void 0?f:0,m=m!==void 0?m:this._rowCount-1,this._rowStart=this._rowStart!==void 0?Math.min(this._rowStart,f):f,this._rowEnd=this._rowEnd!==void 0?Math.max(this._rowEnd,m):m;const u=Date.now();if(u-this._lastRefreshMs>=this._debounceThresholdMS)this._lastRefreshMs=u,this._innerRefresh();else if(!this._additionalRefreshRequested){const g=u-this._lastRefreshMs,w=this._debounceThresholdMS-g;this._additionalRefreshRequested=!0,this._refreshTimeoutID=window.setTimeout((()=>{this._lastRefreshMs=Date.now(),this._innerRefresh(),this._additionalRefreshRequested=!1,this._refreshTimeoutID=void 0}),w)}}_innerRefresh(){if(this._rowStart===void 0||this._rowEnd===void 0||this._rowCount===void 0)return;const f=Math.max(this._rowStart,0),m=Math.min(this._rowEnd,this._rowCount-1);this._rowStart=void 0,this._rowEnd=void 0,this._renderCallback(f,m)}}},1680:function(z,c,f){var m=this&&this.__decorate||function(l,o,h,v){var T,S=arguments.length,C=S<3?o:v===null?v=Object.getOwnPropertyDescriptor(o,h):v;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")C=Reflect.decorate(l,o,h,v);else for(var y=l.length-1;y>=0;y--)(T=l[y])&&(C=(S<3?T(C):S>3?T(o,h,C):T(o,h))||C);return S>3&&C&&Object.defineProperty(o,h,C),C},_=this&&this.__param||function(l,o){return function(h,v){o(h,v,l)}};Object.defineProperty(c,"__esModule",{value:!0}),c.Viewport=void 0;const u=f(3656),g=f(4725),w=f(8460),M=f(844),b=f(2585);let d=c.Viewport=class extends M.Disposable{constructor(l,o,h,v,T,S,C,y){super(),this._viewportElement=l,this._scrollArea=o,this._bufferService=h,this._optionsService=v,this._charSizeService=T,this._renderService=S,this._coreBrowserService=C,this.scrollBarWidth=0,this._currentRowHeight=0,this._currentDeviceCellHeight=0,this._lastRecordedBufferLength=0,this._lastRecordedViewportHeight=0,this._lastRecordedBufferHeight=0,this._lastTouchY=0,this._lastScrollTop=0,this._wheelPartialScroll=0,this._refreshAnimationFrame=null,this._ignoreNextScrollEvent=!1,this._smoothScrollState={startTime:0,origin:-1,target:-1},this._onRequestScrollLines=this.register(new w.EventEmitter),this.onRequestScrollLines=this._onRequestScrollLines.event,this.scrollBarWidth=this._viewportElement.offsetWidth-this._scrollArea.offsetWidth||15,this.register((0,u.addDisposableDomListener)(this._viewportElement,"scroll",this._handleScroll.bind(this))),this._activeBuffer=this._bufferService.buffer,this.register(this._bufferService.buffers.onBufferActivate((D=>this._activeBuffer=D.activeBuffer))),this._renderDimensions=this._renderService.dimensions,this.register(this._renderService.onDimensionsChange((D=>this._renderDimensions=D))),this._handleThemeChange(y.colors),this.register(y.onChangeColors((D=>this._handleThemeChange(D)))),this.register(this._optionsService.onSpecificOptionChange("scrollback",(()=>this.syncScrollArea()))),setTimeout((()=>this.syncScrollArea()))}_handleThemeChange(l){this._viewportElement.style.backgroundColor=l.background.css}reset(){this._currentRowHeight=0,this._currentDeviceCellHeight=0,this._lastRecordedBufferLength=0,this._lastRecordedViewportHeight=0,this._lastRecordedBufferHeight=0,this._lastTouchY=0,this._lastScrollTop=0,this._coreBrowserService.window.requestAnimationFrame((()=>this.syncScrollArea()))}_refresh(l){if(l)return this._innerRefresh(),void(this._refreshAnimationFrame!==null&&this._coreBrowserService.window.cancelAnimationFrame(this._refreshAnimationFrame));this._refreshAnimationFrame===null&&(this._refreshAnimationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>this._innerRefresh())))}_innerRefresh(){if(this._charSizeService.height>0){this._currentRowHeight=this._renderDimensions.device.cell.height/this._coreBrowserService.dpr,this._currentDeviceCellHeight=this._renderDimensions.device.cell.height,this._lastRecordedViewportHeight=this._viewportElement.offsetHeight;const o=Math.round(this._currentRowHeight*this._lastRecordedBufferLength)+(this._lastRecordedViewportHeight-this._renderDimensions.css.canvas.height);this._lastRecordedBufferHeight!==o&&(this._lastRecordedBufferHeight=o,this._scrollArea.style.height=this._lastRecordedBufferHeight+"px")}const l=this._bufferService.buffer.ydisp*this._currentRowHeight;this._viewportElement.scrollTop!==l&&(this._ignoreNextScrollEvent=!0,this._viewportElement.scrollTop=l),this._refreshAnimationFrame=null}syncScrollArea(l=!1){if(this._lastRecordedBufferLength!==this._bufferService.buffer.lines.length)return this._lastRecordedBufferLength=this._bufferService.buffer.lines.length,void this._refresh(l);this._lastRecordedViewportHeight===this._renderService.dimensions.css.canvas.height&&this._lastScrollTop===this._activeBuffer.ydisp*this._currentRowHeight&&this._renderDimensions.device.cell.height===this._currentDeviceCellHeight||this._refresh(l)}_handleScroll(l){if(this._lastScrollTop=this._viewportElement.scrollTop,!this._viewportElement.offsetParent)return;if(this._ignoreNextScrollEvent)return this._ignoreNextScrollEvent=!1,void this._onRequestScrollLines.fire({amount:0,suppressScrollEvent:!0});const o=Math.round(this._lastScrollTop/this._currentRowHeight)-this._bufferService.buffer.ydisp;this._onRequestScrollLines.fire({amount:o,suppressScrollEvent:!0})}_smoothScroll(){if(this._isDisposed||this._smoothScrollState.origin===-1||this._smoothScrollState.target===-1)return;const l=this._smoothScrollPercent();this._viewportElement.scrollTop=this._smoothScrollState.origin+Math.round(l*(this._smoothScrollState.target-this._smoothScrollState.origin)),l<1?this._coreBrowserService.window.requestAnimationFrame((()=>this._smoothScroll())):this._clearSmoothScrollState()}_smoothScrollPercent(){return this._optionsService.rawOptions.smoothScrollDuration&&this._smoothScrollState.startTime?Math.max(Math.min((Date.now()-this._smoothScrollState.startTime)/this._optionsService.rawOptions.smoothScrollDuration,1),0):1}_clearSmoothScrollState(){this._smoothScrollState.startTime=0,this._smoothScrollState.origin=-1,this._smoothScrollState.target=-1}_bubbleScroll(l,o){const h=this._viewportElement.scrollTop+this._lastRecordedViewportHeight;return!(o<0&&this._viewportElement.scrollTop!==0||o>0&&h<this._lastRecordedBufferHeight)||(l.cancelable&&l.preventDefault(),!1)}handleWheel(l){const o=this._getPixelsScrolled(l);return o!==0&&(this._optionsService.rawOptions.smoothScrollDuration?(this._smoothScrollState.startTime=Date.now(),this._smoothScrollPercent()<1?(this._smoothScrollState.origin=this._viewportElement.scrollTop,this._smoothScrollState.target===-1?this._smoothScrollState.target=this._viewportElement.scrollTop+o:this._smoothScrollState.target+=o,this._smoothScrollState.target=Math.max(Math.min(this._smoothScrollState.target,this._viewportElement.scrollHeight),0),this._smoothScroll()):this._clearSmoothScrollState()):this._viewportElement.scrollTop+=o,this._bubbleScroll(l,o))}scrollLines(l){if(l!==0)if(this._optionsService.rawOptions.smoothScrollDuration){const o=l*this._currentRowHeight;this._smoothScrollState.startTime=Date.now(),this._smoothScrollPercent()<1?(this._smoothScrollState.origin=this._viewportElement.scrollTop,this._smoothScrollState.target=this._smoothScrollState.origin+o,this._smoothScrollState.target=Math.max(Math.min(this._smoothScrollState.target,this._viewportElement.scrollHeight),0),this._smoothScroll()):this._clearSmoothScrollState()}else this._onRequestScrollLines.fire({amount:l,suppressScrollEvent:!1})}_getPixelsScrolled(l){if(l.deltaY===0||l.shiftKey)return 0;let o=this._applyScrollModifier(l.deltaY,l);return l.deltaMode===WheelEvent.DOM_DELTA_LINE?o*=this._currentRowHeight:l.deltaMode===WheelEvent.DOM_DELTA_PAGE&&(o*=this._currentRowHeight*this._bufferService.rows),o}getBufferElements(l,o){var y;let h,v="";const T=[],S=o??this._bufferService.buffer.lines.length,C=this._bufferService.buffer.lines;for(let D=l;D<S;D++){const $=C.get(D);if(!$)continue;const q=(y=C.get(D+1))==null?void 0:y.isWrapped;if(v+=$.translateToString(!q),!q||D===C.length-1){const V=document.createElement("div");V.textContent=v,T.push(V),v.length>0&&(h=V),v=""}}return{bufferElements:T,cursorElement:h}}getLinesScrolled(l){if(l.deltaY===0||l.shiftKey)return 0;let o=this._applyScrollModifier(l.deltaY,l);return l.deltaMode===WheelEvent.DOM_DELTA_PIXEL?(o/=this._currentRowHeight+0,this._wheelPartialScroll+=o,o=Math.floor(Math.abs(this._wheelPartialScroll))*(this._wheelPartialScroll>0?1:-1),this._wheelPartialScroll%=1):l.deltaMode===WheelEvent.DOM_DELTA_PAGE&&(o*=this._bufferService.rows),o}_applyScrollModifier(l,o){const h=this._optionsService.rawOptions.fastScrollModifier;return h==="alt"&&o.altKey||h==="ctrl"&&o.ctrlKey||h==="shift"&&o.shiftKey?l*this._optionsService.rawOptions.fastScrollSensitivity*this._optionsService.rawOptions.scrollSensitivity:l*this._optionsService.rawOptions.scrollSensitivity}handleTouchStart(l){this._lastTouchY=l.touches[0].pageY}handleTouchMove(l){const o=this._lastTouchY-l.touches[0].pageY;return this._lastTouchY=l.touches[0].pageY,o!==0&&(this._viewportElement.scrollTop+=o,this._bubbleScroll(l,o))}};c.Viewport=d=m([_(2,b.IBufferService),_(3,b.IOptionsService),_(4,g.ICharSizeService),_(5,g.IRenderService),_(6,g.ICoreBrowserService),_(7,g.IThemeService)],d)},3107:function(z,c,f){var m=this&&this.__decorate||function(b,d,l,o){var h,v=arguments.length,T=v<3?d:o===null?o=Object.getOwnPropertyDescriptor(d,l):o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")T=Reflect.decorate(b,d,l,o);else for(var S=b.length-1;S>=0;S--)(h=b[S])&&(T=(v<3?h(T):v>3?h(d,l,T):h(d,l))||T);return v>3&&T&&Object.defineProperty(d,l,T),T},_=this&&this.__param||function(b,d){return function(l,o){d(l,o,b)}};Object.defineProperty(c,"__esModule",{value:!0}),c.BufferDecorationRenderer=void 0;const u=f(4725),g=f(844),w=f(2585);let M=c.BufferDecorationRenderer=class extends g.Disposable{constructor(b,d,l,o,h){super(),this._screenElement=b,this._bufferService=d,this._coreBrowserService=l,this._decorationService=o,this._renderService=h,this._decorationElements=new Map,this._altBufferIsActive=!1,this._dimensionsChanged=!1,this._container=document.createElement("div"),this._container.classList.add("xterm-decoration-container"),this._screenElement.appendChild(this._container),this.register(this._renderService.onRenderedViewportChange((()=>this._doRefreshDecorations()))),this.register(this._renderService.onDimensionsChange((()=>{this._dimensionsChanged=!0,this._queueRefresh()}))),this.register(this._coreBrowserService.onDprChange((()=>this._queueRefresh()))),this.register(this._bufferService.buffers.onBufferActivate((()=>{this._altBufferIsActive=this._bufferService.buffer===this._bufferService.buffers.alt}))),this.register(this._decorationService.onDecorationRegistered((()=>this._queueRefresh()))),this.register(this._decorationService.onDecorationRemoved((v=>this._removeDecoration(v)))),this.register((0,g.toDisposable)((()=>{this._container.remove(),this._decorationElements.clear()})))}_queueRefresh(){this._animationFrame===void 0&&(this._animationFrame=this._renderService.addRefreshCallback((()=>{this._doRefreshDecorations(),this._animationFrame=void 0})))}_doRefreshDecorations(){for(const b of this._decorationService.decorations)this._renderDecoration(b);this._dimensionsChanged=!1}_renderDecoration(b){this._refreshStyle(b),this._dimensionsChanged&&this._refreshXPosition(b)}_createElement(b){var o;const d=this._coreBrowserService.mainDocument.createElement("div");d.classList.add("xterm-decoration"),d.classList.toggle("xterm-decoration-top-layer",((o=b==null?void 0:b.options)==null?void 0:o.layer)==="top"),d.style.width=`${Math.round((b.options.width||1)*this._renderService.dimensions.css.cell.width)}px`,d.style.height=(b.options.height||1)*this._renderService.dimensions.css.cell.height+"px",d.style.top=(b.marker.line-this._bufferService.buffers.active.ydisp)*this._renderService.dimensions.css.cell.height+"px",d.style.lineHeight=`${this._renderService.dimensions.css.cell.height}px`;const l=b.options.x??0;return l&&l>this._bufferService.cols&&(d.style.display="none"),this._refreshXPosition(b,d),d}_refreshStyle(b){const d=b.marker.line-this._bufferService.buffers.active.ydisp;if(d<0||d>=this._bufferService.rows)b.element&&(b.element.style.display="none",b.onRenderEmitter.fire(b.element));else{let l=this._decorationElements.get(b);l||(l=this._createElement(b),b.element=l,this._decorationElements.set(b,l),this._container.appendChild(l),b.onDispose((()=>{this._decorationElements.delete(b),l.remove()}))),l.style.top=d*this._renderService.dimensions.css.cell.height+"px",l.style.display=this._altBufferIsActive?"none":"block",b.onRenderEmitter.fire(l)}}_refreshXPosition(b,d=b.element){if(!d)return;const l=b.options.x??0;(b.options.anchor||"left")==="right"?d.style.right=l?l*this._renderService.dimensions.css.cell.width+"px":"":d.style.left=l?l*this._renderService.dimensions.css.cell.width+"px":""}_removeDecoration(b){var d;(d=this._decorationElements.get(b))==null||d.remove(),this._decorationElements.delete(b),b.dispose()}};c.BufferDecorationRenderer=M=m([_(1,w.IBufferService),_(2,u.ICoreBrowserService),_(3,w.IDecorationService),_(4,u.IRenderService)],M)},5871:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ColorZoneStore=void 0,c.ColorZoneStore=class{constructor(){this._zones=[],this._zonePool=[],this._zonePoolIndex=0,this._linePadding={full:0,left:0,center:0,right:0}}get zones(){return this._zonePool.length=Math.min(this._zonePool.length,this._zones.length),this._zones}clear(){this._zones.length=0,this._zonePoolIndex=0}addDecoration(f){if(f.options.overviewRulerOptions){for(const m of this._zones)if(m.color===f.options.overviewRulerOptions.color&&m.position===f.options.overviewRulerOptions.position){if(this._lineIntersectsZone(m,f.marker.line))return;if(this._lineAdjacentToZone(m,f.marker.line,f.options.overviewRulerOptions.position))return void this._addLineToZone(m,f.marker.line)}if(this._zonePoolIndex<this._zonePool.length)return this._zonePool[this._zonePoolIndex].color=f.options.overviewRulerOptions.color,this._zonePool[this._zonePoolIndex].position=f.options.overviewRulerOptions.position,this._zonePool[this._zonePoolIndex].startBufferLine=f.marker.line,this._zonePool[this._zonePoolIndex].endBufferLine=f.marker.line,void this._zones.push(this._zonePool[this._zonePoolIndex++]);this._zones.push({color:f.options.overviewRulerOptions.color,position:f.options.overviewRulerOptions.position,startBufferLine:f.marker.line,endBufferLine:f.marker.line}),this._zonePool.push(this._zones[this._zones.length-1]),this._zonePoolIndex++}}setPadding(f){this._linePadding=f}_lineIntersectsZone(f,m){return m>=f.startBufferLine&&m<=f.endBufferLine}_lineAdjacentToZone(f,m,_){return m>=f.startBufferLine-this._linePadding[_||"full"]&&m<=f.endBufferLine+this._linePadding[_||"full"]}_addLineToZone(f,m){f.startBufferLine=Math.min(f.startBufferLine,m),f.endBufferLine=Math.max(f.endBufferLine,m)}}},5744:function(z,c,f){var m=this&&this.__decorate||function(h,v,T,S){var C,y=arguments.length,D=y<3?v:S===null?S=Object.getOwnPropertyDescriptor(v,T):S;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")D=Reflect.decorate(h,v,T,S);else for(var $=h.length-1;$>=0;$--)(C=h[$])&&(D=(y<3?C(D):y>3?C(v,T,D):C(v,T))||D);return y>3&&D&&Object.defineProperty(v,T,D),D},_=this&&this.__param||function(h,v){return function(T,S){v(T,S,h)}};Object.defineProperty(c,"__esModule",{value:!0}),c.OverviewRulerRenderer=void 0;const u=f(5871),g=f(4725),w=f(844),M=f(2585),b={full:0,left:0,center:0,right:0},d={full:0,left:0,center:0,right:0},l={full:0,left:0,center:0,right:0};let o=c.OverviewRulerRenderer=class extends w.Disposable{get _width(){return this._optionsService.options.overviewRulerWidth||0}constructor(h,v,T,S,C,y,D){var q;super(),this._viewportElement=h,this._screenElement=v,this._bufferService=T,this._decorationService=S,this._renderService=C,this._optionsService=y,this._coreBrowserService=D,this._colorZoneStore=new u.ColorZoneStore,this._shouldUpdateDimensions=!0,this._shouldUpdateAnchor=!0,this._lastKnownBufferLength=0,this._canvas=this._coreBrowserService.mainDocument.createElement("canvas"),this._canvas.classList.add("xterm-decoration-overview-ruler"),this._refreshCanvasDimensions(),(q=this._viewportElement.parentElement)==null||q.insertBefore(this._canvas,this._viewportElement);const $=this._canvas.getContext("2d");if(!$)throw new Error("Ctx cannot be null");this._ctx=$,this._registerDecorationListeners(),this._registerBufferChangeListeners(),this._registerDimensionChangeListeners(),this.register((0,w.toDisposable)((()=>{var V;(V=this._canvas)==null||V.remove()})))}_registerDecorationListeners(){this.register(this._decorationService.onDecorationRegistered((()=>this._queueRefresh(void 0,!0)))),this.register(this._decorationService.onDecorationRemoved((()=>this._queueRefresh(void 0,!0))))}_registerBufferChangeListeners(){this.register(this._renderService.onRenderedViewportChange((()=>this._queueRefresh()))),this.register(this._bufferService.buffers.onBufferActivate((()=>{this._canvas.style.display=this._bufferService.buffer===this._bufferService.buffers.alt?"none":"block"}))),this.register(this._bufferService.onScroll((()=>{this._lastKnownBufferLength!==this._bufferService.buffers.normal.lines.length&&(this._refreshDrawHeightConstants(),this._refreshColorZonePadding())})))}_registerDimensionChangeListeners(){this.register(this._renderService.onRender((()=>{this._containerHeight&&this._containerHeight===this._screenElement.clientHeight||(this._queueRefresh(!0),this._containerHeight=this._screenElement.clientHeight)}))),this.register(this._optionsService.onSpecificOptionChange("overviewRulerWidth",(()=>this._queueRefresh(!0)))),this.register(this._coreBrowserService.onDprChange((()=>this._queueRefresh(!0)))),this._queueRefresh(!0)}_refreshDrawConstants(){const h=Math.floor(this._canvas.width/3),v=Math.ceil(this._canvas.width/3);d.full=this._canvas.width,d.left=h,d.center=v,d.right=h,this._refreshDrawHeightConstants(),l.full=0,l.left=0,l.center=d.left,l.right=d.left+d.center}_refreshDrawHeightConstants(){b.full=Math.round(2*this._coreBrowserService.dpr);const h=this._canvas.height/this._bufferService.buffer.lines.length,v=Math.round(Math.max(Math.min(h,12),6)*this._coreBrowserService.dpr);b.left=v,b.center=v,b.right=v}_refreshColorZonePadding(){this._colorZoneStore.setPadding({full:Math.floor(this._bufferService.buffers.active.lines.length/(this._canvas.height-1)*b.full),left:Math.floor(this._bufferService.buffers.active.lines.length/(this._canvas.height-1)*b.left),center:Math.floor(this._bufferService.buffers.active.lines.length/(this._canvas.height-1)*b.center),right:Math.floor(this._bufferService.buffers.active.lines.length/(this._canvas.height-1)*b.right)}),this._lastKnownBufferLength=this._bufferService.buffers.normal.lines.length}_refreshCanvasDimensions(){this._canvas.style.width=`${this._width}px`,this._canvas.width=Math.round(this._width*this._coreBrowserService.dpr),this._canvas.style.height=`${this._screenElement.clientHeight}px`,this._canvas.height=Math.round(this._screenElement.clientHeight*this._coreBrowserService.dpr),this._refreshDrawConstants(),this._refreshColorZonePadding()}_refreshDecorations(){this._shouldUpdateDimensions&&this._refreshCanvasDimensions(),this._ctx.clearRect(0,0,this._canvas.width,this._canvas.height),this._colorZoneStore.clear();for(const v of this._decorationService.decorations)this._colorZoneStore.addDecoration(v);this._ctx.lineWidth=1;const h=this._colorZoneStore.zones;for(const v of h)v.position!=="full"&&this._renderColorZone(v);for(const v of h)v.position==="full"&&this._renderColorZone(v);this._shouldUpdateDimensions=!1,this._shouldUpdateAnchor=!1}_renderColorZone(h){this._ctx.fillStyle=h.color,this._ctx.fillRect(l[h.position||"full"],Math.round((this._canvas.height-1)*(h.startBufferLine/this._bufferService.buffers.active.lines.length)-b[h.position||"full"]/2),d[h.position||"full"],Math.round((this._canvas.height-1)*((h.endBufferLine-h.startBufferLine)/this._bufferService.buffers.active.lines.length)+b[h.position||"full"]))}_queueRefresh(h,v){this._shouldUpdateDimensions=h||this._shouldUpdateDimensions,this._shouldUpdateAnchor=v||this._shouldUpdateAnchor,this._animationFrame===void 0&&(this._animationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>{this._refreshDecorations(),this._animationFrame=void 0})))}};c.OverviewRulerRenderer=o=m([_(2,M.IBufferService),_(3,M.IDecorationService),_(4,g.IRenderService),_(5,M.IOptionsService),_(6,g.ICoreBrowserService)],o)},2950:function(z,c,f){var m=this&&this.__decorate||function(b,d,l,o){var h,v=arguments.length,T=v<3?d:o===null?o=Object.getOwnPropertyDescriptor(d,l):o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")T=Reflect.decorate(b,d,l,o);else for(var S=b.length-1;S>=0;S--)(h=b[S])&&(T=(v<3?h(T):v>3?h(d,l,T):h(d,l))||T);return v>3&&T&&Object.defineProperty(d,l,T),T},_=this&&this.__param||function(b,d){return function(l,o){d(l,o,b)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CompositionHelper=void 0;const u=f(4725),g=f(2585),w=f(2584);let M=c.CompositionHelper=class{get isComposing(){return this._isComposing}constructor(b,d,l,o,h,v){this._textarea=b,this._compositionView=d,this._bufferService=l,this._optionsService=o,this._coreService=h,this._renderService=v,this._isComposing=!1,this._isSendingComposition=!1,this._compositionPosition={start:0,end:0},this._dataAlreadySent=""}compositionstart(){this._isComposing=!0,this._compositionPosition.start=this._textarea.value.length,this._compositionView.textContent="",this._dataAlreadySent="",this._compositionView.classList.add("active")}compositionupdate(b){this._compositionView.textContent=b.data,this.updateCompositionElements(),setTimeout((()=>{this._compositionPosition.end=this._textarea.value.length}),0)}compositionend(){this._finalizeComposition(!0)}keydown(b){if(this._isComposing||this._isSendingComposition){if(b.keyCode===229||b.keyCode===16||b.keyCode===17||b.keyCode===18)return!1;this._finalizeComposition(!1)}return b.keyCode!==229||(this._handleAnyTextareaChanges(),!1)}_finalizeComposition(b){if(this._compositionView.classList.remove("active"),this._isComposing=!1,b){const d={start:this._compositionPosition.start,end:this._compositionPosition.end};this._isSendingComposition=!0,setTimeout((()=>{if(this._isSendingComposition){let l;this._isSendingComposition=!1,d.start+=this._dataAlreadySent.length,l=this._isComposing?this._textarea.value.substring(d.start,d.end):this._textarea.value.substring(d.start),l.length>0&&this._coreService.triggerDataEvent(l,!0)}}),0)}else{this._isSendingComposition=!1;const d=this._textarea.value.substring(this._compositionPosition.start,this._compositionPosition.end);this._coreService.triggerDataEvent(d,!0)}}_handleAnyTextareaChanges(){const b=this._textarea.value;setTimeout((()=>{if(!this._isComposing){const d=this._textarea.value,l=d.replace(b,"");this._dataAlreadySent=l,d.length>b.length?this._coreService.triggerDataEvent(l,!0):d.length<b.length?this._coreService.triggerDataEvent(`${w.C0.DEL}`,!0):d.length===b.length&&d!==b&&this._coreService.triggerDataEvent(d,!0)}}),0)}updateCompositionElements(b){if(this._isComposing){if(this._bufferService.buffer.isCursorInViewport){const d=Math.min(this._bufferService.buffer.x,this._bufferService.cols-1),l=this._renderService.dimensions.css.cell.height,o=this._bufferService.buffer.y*this._renderService.dimensions.css.cell.height,h=d*this._renderService.dimensions.css.cell.width;this._compositionView.style.left=h+"px",this._compositionView.style.top=o+"px",this._compositionView.style.height=l+"px",this._compositionView.style.lineHeight=l+"px",this._compositionView.style.fontFamily=this._optionsService.rawOptions.fontFamily,this._compositionView.style.fontSize=this._optionsService.rawOptions.fontSize+"px";const v=this._compositionView.getBoundingClientRect();this._textarea.style.left=h+"px",this._textarea.style.top=o+"px",this._textarea.style.width=Math.max(v.width,1)+"px",this._textarea.style.height=Math.max(v.height,1)+"px",this._textarea.style.lineHeight=v.height+"px"}b||setTimeout((()=>this.updateCompositionElements(!0)),0)}}};c.CompositionHelper=M=m([_(2,g.IBufferService),_(3,g.IOptionsService),_(4,g.ICoreService),_(5,u.IRenderService)],M)},9806:(z,c)=>{function f(m,_,u){const g=u.getBoundingClientRect(),w=m.getComputedStyle(u),M=parseInt(w.getPropertyValue("padding-left")),b=parseInt(w.getPropertyValue("padding-top"));return[_.clientX-g.left-M,_.clientY-g.top-b]}Object.defineProperty(c,"__esModule",{value:!0}),c.getCoords=c.getCoordsRelativeToElement=void 0,c.getCoordsRelativeToElement=f,c.getCoords=function(m,_,u,g,w,M,b,d,l){if(!M)return;const o=f(m,_,u);return o?(o[0]=Math.ceil((o[0]+(l?b/2:0))/b),o[1]=Math.ceil(o[1]/d),o[0]=Math.min(Math.max(o[0],1),g+(l?1:0)),o[1]=Math.min(Math.max(o[1],1),w),o):void 0}},9504:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.moveToCellSequence=void 0;const m=f(2584);function _(d,l,o,h){const v=d-u(d,o),T=l-u(l,o),S=Math.abs(v-T)-(function(C,y,D){let $=0;const q=C-u(C,D),V=y-u(y,D);for(let B=0;B<Math.abs(q-V);B++){const G=g(C,y)==="A"?-1:1,Q=D.buffer.lines.get(q+G*B);Q!=null&&Q.isWrapped&&$++}return $})(d,l,o);return b(S,M(g(d,l),h))}function u(d,l){let o=0,h=l.buffer.lines.get(d),v=h==null?void 0:h.isWrapped;for(;v&&d>=0&&d<l.rows;)o++,h=l.buffer.lines.get(--d),v=h==null?void 0:h.isWrapped;return o}function g(d,l){return d>l?"A":"B"}function w(d,l,o,h,v,T){let S=d,C=l,y="";for(;S!==o||C!==h;)S+=v?1:-1,v&&S>T.cols-1?(y+=T.buffer.translateBufferLineToString(C,!1,d,S),S=0,d=0,C++):!v&&S<0&&(y+=T.buffer.translateBufferLineToString(C,!1,0,d+1),S=T.cols-1,d=S,C--);return y+T.buffer.translateBufferLineToString(C,!1,d,S)}function M(d,l){const o=l?"O":"[";return m.C0.ESC+o+d}function b(d,l){d=Math.floor(d);let o="";for(let h=0;h<d;h++)o+=l;return o}c.moveToCellSequence=function(d,l,o,h){const v=o.buffer.x,T=o.buffer.y;if(!o.buffer.hasScrollback)return(function(y,D,$,q,V,B){return _(D,q,V,B).length===0?"":b(w(y,D,y,D-u(D,V),!1,V).length,M("D",B))})(v,T,0,l,o,h)+_(T,l,o,h)+(function(y,D,$,q,V,B){let G;G=_(D,q,V,B).length>0?q-u(q,V):D;const Q=q,te=(function(le,K,k,L,F,X){let ie;return ie=_(k,L,F,X).length>0?L-u(L,F):K,le<k&&ie<=L||le>=k&&ie<L?"C":"D"})(y,D,$,q,V,B);return b(w(y,G,$,Q,te==="C",V).length,M(te,B))})(v,T,d,l,o,h);let S;if(T===l)return S=v>d?"D":"C",b(Math.abs(v-d),M(S,h));S=T>l?"D":"C";const C=Math.abs(T-l);return b((function(y,D){return D.cols-y})(T>l?d:v,o)+(C-1)*o.cols+1+((T>l?v:d)-1),M(S,h))}},1296:function(z,c,f){var m=this&&this.__decorate||function(B,G,Q,te){var le,K=arguments.length,k=K<3?G:te===null?te=Object.getOwnPropertyDescriptor(G,Q):te;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")k=Reflect.decorate(B,G,Q,te);else for(var L=B.length-1;L>=0;L--)(le=B[L])&&(k=(K<3?le(k):K>3?le(G,Q,k):le(G,Q))||k);return K>3&&k&&Object.defineProperty(G,Q,k),k},_=this&&this.__param||function(B,G){return function(Q,te){G(Q,te,B)}};Object.defineProperty(c,"__esModule",{value:!0}),c.DomRenderer=void 0;const u=f(3787),g=f(2550),w=f(2223),M=f(6171),b=f(6052),d=f(4725),l=f(8055),o=f(8460),h=f(844),v=f(2585),T="xterm-dom-renderer-owner-",S="xterm-rows",C="xterm-fg-",y="xterm-bg-",D="xterm-focus",$="xterm-selection";let q=1,V=c.DomRenderer=class extends h.Disposable{constructor(B,G,Q,te,le,K,k,L,F,X,ie,H,J){super(),this._terminal=B,this._document=G,this._element=Q,this._screenElement=te,this._viewportElement=le,this._helperContainer=K,this._linkifier2=k,this._charSizeService=F,this._optionsService=X,this._bufferService=ie,this._coreBrowserService=H,this._themeService=J,this._terminalClass=q++,this._rowElements=[],this._selectionRenderModel=(0,b.createSelectionRenderModel)(),this.onRequestRedraw=this.register(new o.EventEmitter).event,this._rowContainer=this._document.createElement("div"),this._rowContainer.classList.add(S),this._rowContainer.style.lineHeight="normal",this._rowContainer.setAttribute("aria-hidden","true"),this._refreshRowElements(this._bufferService.cols,this._bufferService.rows),this._selectionContainer=this._document.createElement("div"),this._selectionContainer.classList.add($),this._selectionContainer.setAttribute("aria-hidden","true"),this.dimensions=(0,M.createRenderDimensions)(),this._updateDimensions(),this.register(this._optionsService.onOptionChange((()=>this._handleOptionsChanged()))),this.register(this._themeService.onChangeColors((Y=>this._injectCss(Y)))),this._injectCss(this._themeService.colors),this._rowFactory=L.createInstance(u.DomRendererRowFactory,document),this._element.classList.add(T+this._terminalClass),this._screenElement.appendChild(this._rowContainer),this._screenElement.appendChild(this._selectionContainer),this.register(this._linkifier2.onShowLinkUnderline((Y=>this._handleLinkHover(Y)))),this.register(this._linkifier2.onHideLinkUnderline((Y=>this._handleLinkLeave(Y)))),this.register((0,h.toDisposable)((()=>{this._element.classList.remove(T+this._terminalClass),this._rowContainer.remove(),this._selectionContainer.remove(),this._widthCache.dispose(),this._themeStyleElement.remove(),this._dimensionsStyleElement.remove()}))),this._widthCache=new g.WidthCache(this._document,this._helperContainer),this._widthCache.setFont(this._optionsService.rawOptions.fontFamily,this._optionsService.rawOptions.fontSize,this._optionsService.rawOptions.fontWeight,this._optionsService.rawOptions.fontWeightBold),this._setDefaultSpacing()}_updateDimensions(){const B=this._coreBrowserService.dpr;this.dimensions.device.char.width=this._charSizeService.width*B,this.dimensions.device.char.height=Math.ceil(this._charSizeService.height*B),this.dimensions.device.cell.width=this.dimensions.device.char.width+Math.round(this._optionsService.rawOptions.letterSpacing),this.dimensions.device.cell.height=Math.floor(this.dimensions.device.char.height*this._optionsService.rawOptions.lineHeight),this.dimensions.device.char.left=0,this.dimensions.device.char.top=0,this.dimensions.device.canvas.width=this.dimensions.device.cell.width*this._bufferService.cols,this.dimensions.device.canvas.height=this.dimensions.device.cell.height*this._bufferService.rows,this.dimensions.css.canvas.width=Math.round(this.dimensions.device.canvas.width/B),this.dimensions.css.canvas.height=Math.round(this.dimensions.device.canvas.height/B),this.dimensions.css.cell.width=this.dimensions.css.canvas.width/this._bufferService.cols,this.dimensions.css.cell.height=this.dimensions.css.canvas.height/this._bufferService.rows;for(const Q of this._rowElements)Q.style.width=`${this.dimensions.css.canvas.width}px`,Q.style.height=`${this.dimensions.css.cell.height}px`,Q.style.lineHeight=`${this.dimensions.css.cell.height}px`,Q.style.overflow="hidden";this._dimensionsStyleElement||(this._dimensionsStyleElement=this._document.createElement("style"),this._screenElement.appendChild(this._dimensionsStyleElement));const G=`${this._terminalSelector} .${S} span { display: inline-block; height: 100%; vertical-align: top;}`;this._dimensionsStyleElement.textContent=G,this._selectionContainer.style.height=this._viewportElement.style.height,this._screenElement.style.width=`${this.dimensions.css.canvas.width}px`,this._screenElement.style.height=`${this.dimensions.css.canvas.height}px`}_injectCss(B){this._themeStyleElement||(this._themeStyleElement=this._document.createElement("style"),this._screenElement.appendChild(this._themeStyleElement));let G=`${this._terminalSelector} .${S} { color: ${B.foreground.css}; font-family: ${this._optionsService.rawOptions.fontFamily}; font-size: ${this._optionsService.rawOptions.fontSize}px; font-kerning: none; white-space: pre}`;G+=`${this._terminalSelector} .${S} .xterm-dim { color: ${l.color.multiplyOpacity(B.foreground,.5).css};}`,G+=`${this._terminalSelector} span:not(.xterm-bold) { font-weight: ${this._optionsService.rawOptions.fontWeight};}${this._terminalSelector} span.xterm-bold { font-weight: ${this._optionsService.rawOptions.fontWeightBold};}${this._terminalSelector} span.xterm-italic { font-style: italic;}`;const Q=`blink_underline_${this._terminalClass}`,te=`blink_bar_${this._terminalClass}`,le=`blink_block_${this._terminalClass}`;G+=`@keyframes ${Q} { 50% {  border-bottom-style: hidden; }}`,G+=`@keyframes ${te} { 50% {  box-shadow: none; }}`,G+=`@keyframes ${le} { 0% {  background-color: ${B.cursor.css};  color: ${B.cursorAccent.css}; } 50% {  background-color: inherit;  color: ${B.cursor.css}; }}`,G+=`${this._terminalSelector} .${S}.${D} .xterm-cursor.xterm-cursor-blink.xterm-cursor-underline { animation: ${Q} 1s step-end infinite;}${this._terminalSelector} .${S}.${D} .xterm-cursor.xterm-cursor-blink.xterm-cursor-bar { animation: ${te} 1s step-end infinite;}${this._terminalSelector} .${S}.${D} .xterm-cursor.xterm-cursor-blink.xterm-cursor-block { animation: ${le} 1s step-end infinite;}${this._terminalSelector} .${S} .xterm-cursor.xterm-cursor-block { background-color: ${B.cursor.css}; color: ${B.cursorAccent.css};}${this._terminalSelector} .${S} .xterm-cursor.xterm-cursor-block:not(.xterm-cursor-blink) { background-color: ${B.cursor.css} !important; color: ${B.cursorAccent.css} !important;}${this._terminalSelector} .${S} .xterm-cursor.xterm-cursor-outline { outline: 1px solid ${B.cursor.css}; outline-offset: -1px;}${this._terminalSelector} .${S} .xterm-cursor.xterm-cursor-bar { box-shadow: ${this._optionsService.rawOptions.cursorWidth}px 0 0 ${B.cursor.css} inset;}${this._terminalSelector} .${S} .xterm-cursor.xterm-cursor-underline { border-bottom: 1px ${B.cursor.css}; border-bottom-style: solid; height: calc(100% - 1px);}`,G+=`${this._terminalSelector} .${$} { position: absolute; top: 0; left: 0; z-index: 1; pointer-events: none;}${this._terminalSelector}.focus .${$} div { position: absolute; background-color: ${B.selectionBackgroundOpaque.css};}${this._terminalSelector} .${$} div { position: absolute; background-color: ${B.selectionInactiveBackgroundOpaque.css};}`;for(const[K,k]of B.ansi.entries())G+=`${this._terminalSelector} .${C}${K} { color: ${k.css}; }${this._terminalSelector} .${C}${K}.xterm-dim { color: ${l.color.multiplyOpacity(k,.5).css}; }${this._terminalSelector} .${y}${K} { background-color: ${k.css}; }`;G+=`${this._terminalSelector} .${C}${w.INVERTED_DEFAULT_COLOR} { color: ${l.color.opaque(B.background).css}; }${this._terminalSelector} .${C}${w.INVERTED_DEFAULT_COLOR}.xterm-dim { color: ${l.color.multiplyOpacity(l.color.opaque(B.background),.5).css}; }${this._terminalSelector} .${y}${w.INVERTED_DEFAULT_COLOR} { background-color: ${B.foreground.css}; }`,this._themeStyleElement.textContent=G}_setDefaultSpacing(){const B=this.dimensions.css.cell.width-this._widthCache.get("W",!1,!1);this._rowContainer.style.letterSpacing=`${B}px`,this._rowFactory.defaultSpacing=B}handleDevicePixelRatioChange(){this._updateDimensions(),this._widthCache.clear(),this._setDefaultSpacing()}_refreshRowElements(B,G){for(let Q=this._rowElements.length;Q<=G;Q++){const te=this._document.createElement("div");this._rowContainer.appendChild(te),this._rowElements.push(te)}for(;this._rowElements.length>G;)this._rowContainer.removeChild(this._rowElements.pop())}handleResize(B,G){this._refreshRowElements(B,G),this._updateDimensions(),this.handleSelectionChanged(this._selectionRenderModel.selectionStart,this._selectionRenderModel.selectionEnd,this._selectionRenderModel.columnSelectMode)}handleCharSizeChanged(){this._updateDimensions(),this._widthCache.clear(),this._setDefaultSpacing()}handleBlur(){this._rowContainer.classList.remove(D),this.renderRows(0,this._bufferService.rows-1)}handleFocus(){this._rowContainer.classList.add(D),this.renderRows(this._bufferService.buffer.y,this._bufferService.buffer.y)}handleSelectionChanged(B,G,Q){if(this._selectionContainer.replaceChildren(),this._rowFactory.handleSelectionChanged(B,G,Q),this.renderRows(0,this._bufferService.rows-1),!B||!G)return;this._selectionRenderModel.update(this._terminal,B,G,Q);const te=this._selectionRenderModel.viewportStartRow,le=this._selectionRenderModel.viewportEndRow,K=this._selectionRenderModel.viewportCappedStartRow,k=this._selectionRenderModel.viewportCappedEndRow;if(K>=this._bufferService.rows||k<0)return;const L=this._document.createDocumentFragment();if(Q){const F=B[0]>G[0];L.appendChild(this._createSelectionElement(K,F?G[0]:B[0],F?B[0]:G[0],k-K+1))}else{const F=te===K?B[0]:0,X=K===le?G[0]:this._bufferService.cols;L.appendChild(this._createSelectionElement(K,F,X));const ie=k-K-1;if(L.appendChild(this._createSelectionElement(K+1,0,this._bufferService.cols,ie)),K!==k){const H=le===k?G[0]:this._bufferService.cols;L.appendChild(this._createSelectionElement(k,0,H))}}this._selectionContainer.appendChild(L)}_createSelectionElement(B,G,Q,te=1){const le=this._document.createElement("div"),K=G*this.dimensions.css.cell.width;let k=this.dimensions.css.cell.width*(Q-G);return K+k>this.dimensions.css.canvas.width&&(k=this.dimensions.css.canvas.width-K),le.style.height=te*this.dimensions.css.cell.height+"px",le.style.top=B*this.dimensions.css.cell.height+"px",le.style.left=`${K}px`,le.style.width=`${k}px`,le}handleCursorMove(){}_handleOptionsChanged(){this._updateDimensions(),this._injectCss(this._themeService.colors),this._widthCache.setFont(this._optionsService.rawOptions.fontFamily,this._optionsService.rawOptions.fontSize,this._optionsService.rawOptions.fontWeight,this._optionsService.rawOptions.fontWeightBold),this._setDefaultSpacing()}clear(){for(const B of this._rowElements)B.replaceChildren()}renderRows(B,G){const Q=this._bufferService.buffer,te=Q.ybase+Q.y,le=Math.min(Q.x,this._bufferService.cols-1),K=this._optionsService.rawOptions.cursorBlink,k=this._optionsService.rawOptions.cursorStyle,L=this._optionsService.rawOptions.cursorInactiveStyle;for(let F=B;F<=G;F++){const X=F+Q.ydisp,ie=this._rowElements[F],H=Q.lines.get(X);if(!ie||!H)break;ie.replaceChildren(...this._rowFactory.createRow(H,X,X===te,k,L,le,K,this.dimensions.css.cell.width,this._widthCache,-1,-1))}}get _terminalSelector(){return`.${T}${this._terminalClass}`}_handleLinkHover(B){this._setCellUnderline(B.x1,B.x2,B.y1,B.y2,B.cols,!0)}_handleLinkLeave(B){this._setCellUnderline(B.x1,B.x2,B.y1,B.y2,B.cols,!1)}_setCellUnderline(B,G,Q,te,le,K){Q<0&&(B=0),te<0&&(G=0);const k=this._bufferService.rows-1;Q=Math.max(Math.min(Q,k),0),te=Math.max(Math.min(te,k),0),le=Math.min(le,this._bufferService.cols);const L=this._bufferService.buffer,F=L.ybase+L.y,X=Math.min(L.x,le-1),ie=this._optionsService.rawOptions.cursorBlink,H=this._optionsService.rawOptions.cursorStyle,J=this._optionsService.rawOptions.cursorInactiveStyle;for(let Y=Q;Y<=te;++Y){const P=Y+L.ydisp,N=this._rowElements[Y],ce=L.lines.get(P);if(!N||!ce)break;N.replaceChildren(...this._rowFactory.createRow(ce,P,P===F,H,J,X,ie,this.dimensions.css.cell.width,this._widthCache,K?Y===Q?B:0:-1,K?(Y===te?G:le)-1:-1))}}};c.DomRenderer=V=m([_(7,v.IInstantiationService),_(8,d.ICharSizeService),_(9,v.IOptionsService),_(10,v.IBufferService),_(11,d.ICoreBrowserService),_(12,d.IThemeService)],V)},3787:function(z,c,f){var m=this&&this.__decorate||function(S,C,y,D){var $,q=arguments.length,V=q<3?C:D===null?D=Object.getOwnPropertyDescriptor(C,y):D;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")V=Reflect.decorate(S,C,y,D);else for(var B=S.length-1;B>=0;B--)($=S[B])&&(V=(q<3?$(V):q>3?$(C,y,V):$(C,y))||V);return q>3&&V&&Object.defineProperty(C,y,V),V},_=this&&this.__param||function(S,C){return function(y,D){C(y,D,S)}};Object.defineProperty(c,"__esModule",{value:!0}),c.DomRendererRowFactory=void 0;const u=f(2223),g=f(643),w=f(511),M=f(2585),b=f(8055),d=f(4725),l=f(4269),o=f(6171),h=f(3734);let v=c.DomRendererRowFactory=class{constructor(S,C,y,D,$,q,V){this._document=S,this._characterJoinerService=C,this._optionsService=y,this._coreBrowserService=D,this._coreService=$,this._decorationService=q,this._themeService=V,this._workCell=new w.CellData,this._columnSelectMode=!1,this.defaultSpacing=0}handleSelectionChanged(S,C,y){this._selectionStart=S,this._selectionEnd=C,this._columnSelectMode=y}createRow(S,C,y,D,$,q,V,B,G,Q,te){const le=[],K=this._characterJoinerService.getJoinedCharacters(C),k=this._themeService.colors;let L,F=S.getNoBgTrimmedLength();y&&F<q+1&&(F=q+1);let X=0,ie="",H=0,J=0,Y=0,P=!1,N=0,ce=!1,Z=0;const se=[],fe=Q!==-1&&te!==-1;for(let W=0;W<F;W++){S.loadCell(W,this._workCell);let ne=this._workCell.getWidth();if(ne===0)continue;let ae=!1,be=W,ve=this._workCell;if(K.length>0&&W===K[0][0]){ae=!0;const Ke=K.shift();ve=new l.JoinedCellData(this._workCell,S.translateToString(!0,Ke[0],Ke[1]),Ke[1]-Ke[0]),be=Ke[1]-1,ne=ve.getWidth()}const Ee=this._isCellInSelection(W,C),Ue=y&&W===q,Me=fe&&W>=Q&&W<=te;let Oe=!1;this._decorationService.forEachDecorationAtCell(W,C,void 0,(Ke=>{Oe=!0}));let Ie=ve.getChars()||g.WHITESPACE_CELL_CHAR;if(Ie===" "&&(ve.isUnderline()||ve.isOverline())&&(Ie=" "),Z=ne*B-G.get(Ie,ve.isBold(),ve.isItalic()),L){if(X&&(Ee&&ce||!Ee&&!ce&&ve.bg===H)&&(Ee&&ce&&k.selectionForeground||ve.fg===J)&&ve.extended.ext===Y&&Me===P&&Z===N&&!Ue&&!ae&&!Oe){ve.isInvisible()?ie+=g.WHITESPACE_CELL_CHAR:ie+=Ie,X++;continue}X&&(L.textContent=ie),L=this._document.createElement("span"),X=0,ie=""}else L=this._document.createElement("span");if(H=ve.bg,J=ve.fg,Y=ve.extended.ext,P=Me,N=Z,ce=Ee,ae&&q>=W&&q<=be&&(q=W),!this._coreService.isCursorHidden&&Ue&&this._coreService.isCursorInitialized){if(se.push("xterm-cursor"),this._coreBrowserService.isFocused)V&&se.push("xterm-cursor-blink"),se.push(D==="bar"?"xterm-cursor-bar":D==="underline"?"xterm-cursor-underline":"xterm-cursor-block");else if($)switch($){case"outline":se.push("xterm-cursor-outline");break;case"block":se.push("xterm-cursor-block");break;case"bar":se.push("xterm-cursor-bar");break;case"underline":se.push("xterm-cursor-underline")}}if(ve.isBold()&&se.push("xterm-bold"),ve.isItalic()&&se.push("xterm-italic"),ve.isDim()&&se.push("xterm-dim"),ie=ve.isInvisible()?g.WHITESPACE_CELL_CHAR:ve.getChars()||g.WHITESPACE_CELL_CHAR,ve.isUnderline()&&(se.push(`xterm-underline-${ve.extended.underlineStyle}`),ie===" "&&(ie=" "),!ve.isUnderlineColorDefault()))if(ve.isUnderlineColorRGB())L.style.textDecorationColor=`rgb(${h.AttributeData.toColorRGB(ve.getUnderlineColor()).join(",")})`;else{let Ke=ve.getUnderlineColor();this._optionsService.rawOptions.drawBoldTextInBrightColors&&ve.isBold()&&Ke<8&&(Ke+=8),L.style.textDecorationColor=k.ansi[Ke].css}ve.isOverline()&&(se.push("xterm-overline"),ie===" "&&(ie=" ")),ve.isStrikethrough()&&se.push("xterm-strikethrough"),Me&&(L.style.textDecoration="underline");let Fe=ve.getFgColor(),Re=ve.getFgColorMode(),ke=ve.getBgColor(),Be=ve.getBgColorMode();const ut=!!ve.isInverse();if(ut){const Ke=Fe;Fe=ke,ke=Ke;const jt=Re;Re=Be,Be=jt}let rt,st,mt,_t=!1;switch(this._decorationService.forEachDecorationAtCell(W,C,void 0,(Ke=>{Ke.options.layer!=="top"&&_t||(Ke.backgroundColorRGB&&(Be=50331648,ke=Ke.backgroundColorRGB.rgba>>8&16777215,rt=Ke.backgroundColorRGB),Ke.foregroundColorRGB&&(Re=50331648,Fe=Ke.foregroundColorRGB.rgba>>8&16777215,st=Ke.foregroundColorRGB),_t=Ke.options.layer==="top")})),!_t&&Ee&&(rt=this._coreBrowserService.isFocused?k.selectionBackgroundOpaque:k.selectionInactiveBackgroundOpaque,ke=rt.rgba>>8&16777215,Be=50331648,_t=!0,k.selectionForeground&&(Re=50331648,Fe=k.selectionForeground.rgba>>8&16777215,st=k.selectionForeground)),_t&&se.push("xterm-decoration-top"),Be){case 16777216:case 33554432:mt=k.ansi[ke],se.push(`xterm-bg-${ke}`);break;case 50331648:mt=b.channels.toColor(ke>>16,ke>>8&255,255&ke),this._addStyle(L,`background-color:#${T((ke>>>0).toString(16),"0",6)}`);break;default:ut?(mt=k.foreground,se.push(`xterm-bg-${u.INVERTED_DEFAULT_COLOR}`)):mt=k.background}switch(rt||ve.isDim()&&(rt=b.color.multiplyOpacity(mt,.5)),Re){case 16777216:case 33554432:ve.isBold()&&Fe<8&&this._optionsService.rawOptions.drawBoldTextInBrightColors&&(Fe+=8),this._applyMinimumContrast(L,mt,k.ansi[Fe],ve,rt,void 0)||se.push(`xterm-fg-${Fe}`);break;case 50331648:const Ke=b.channels.toColor(Fe>>16&255,Fe>>8&255,255&Fe);this._applyMinimumContrast(L,mt,Ke,ve,rt,st)||this._addStyle(L,`color:#${T(Fe.toString(16),"0",6)}`);break;default:this._applyMinimumContrast(L,mt,k.foreground,ve,rt,st)||ut&&se.push(`xterm-fg-${u.INVERTED_DEFAULT_COLOR}`)}se.length&&(L.className=se.join(" "),se.length=0),Ue||ae||Oe?L.textContent=ie:X++,Z!==this.defaultSpacing&&(L.style.letterSpacing=`${Z}px`),le.push(L),W=be}return L&&X&&(L.textContent=ie),le}_applyMinimumContrast(S,C,y,D,$,q){if(this._optionsService.rawOptions.minimumContrastRatio===1||(0,o.treatGlyphAsBackgroundColor)(D.getCode()))return!1;const V=this._getContrastCache(D);let B;if($||q||(B=V.getColor(C.rgba,y.rgba)),B===void 0){const G=this._optionsService.rawOptions.minimumContrastRatio/(D.isDim()?2:1);B=b.color.ensureContrastRatio($||C,q||y,G),V.setColor(($||C).rgba,(q||y).rgba,B??null)}return!!B&&(this._addStyle(S,`color:${B.css}`),!0)}_getContrastCache(S){return S.isDim()?this._themeService.colors.halfContrastCache:this._themeService.colors.contrastCache}_addStyle(S,C){S.setAttribute("style",`${S.getAttribute("style")||""}${C};`)}_isCellInSelection(S,C){const y=this._selectionStart,D=this._selectionEnd;return!(!y||!D)&&(this._columnSelectMode?y[0]<=D[0]?S>=y[0]&&C>=y[1]&&S<D[0]&&C<=D[1]:S<y[0]&&C>=y[1]&&S>=D[0]&&C<=D[1]:C>y[1]&&C<D[1]||y[1]===D[1]&&C===y[1]&&S>=y[0]&&S<D[0]||y[1]<D[1]&&C===D[1]&&S<D[0]||y[1]<D[1]&&C===y[1]&&S>=y[0])}};function T(S,C,y){for(;S.length<y;)S=C+S;return S}c.DomRendererRowFactory=v=m([_(1,d.ICharacterJoinerService),_(2,M.IOptionsService),_(3,d.ICoreBrowserService),_(4,M.ICoreService),_(5,M.IDecorationService),_(6,d.IThemeService)],v)},2550:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.WidthCache=void 0,c.WidthCache=class{constructor(f,m){this._flat=new Float32Array(256),this._font="",this._fontSize=0,this._weight="normal",this._weightBold="bold",this._measureElements=[],this._container=f.createElement("div"),this._container.classList.add("xterm-width-cache-measure-container"),this._container.setAttribute("aria-hidden","true"),this._container.style.whiteSpace="pre",this._container.style.fontKerning="none";const _=f.createElement("span");_.classList.add("xterm-char-measure-element");const u=f.createElement("span");u.classList.add("xterm-char-measure-element"),u.style.fontWeight="bold";const g=f.createElement("span");g.classList.add("xterm-char-measure-element"),g.style.fontStyle="italic";const w=f.createElement("span");w.classList.add("xterm-char-measure-element"),w.style.fontWeight="bold",w.style.fontStyle="italic",this._measureElements=[_,u,g,w],this._container.appendChild(_),this._container.appendChild(u),this._container.appendChild(g),this._container.appendChild(w),m.appendChild(this._container),this.clear()}dispose(){this._container.remove(),this._measureElements.length=0,this._holey=void 0}clear(){this._flat.fill(-9999),this._holey=new Map}setFont(f,m,_,u){f===this._font&&m===this._fontSize&&_===this._weight&&u===this._weightBold||(this._font=f,this._fontSize=m,this._weight=_,this._weightBold=u,this._container.style.fontFamily=this._font,this._container.style.fontSize=`${this._fontSize}px`,this._measureElements[0].style.fontWeight=`${_}`,this._measureElements[1].style.fontWeight=`${u}`,this._measureElements[2].style.fontWeight=`${_}`,this._measureElements[3].style.fontWeight=`${u}`,this.clear())}get(f,m,_){let u=0;if(!m&&!_&&f.length===1&&(u=f.charCodeAt(0))<256){if(this._flat[u]!==-9999)return this._flat[u];const M=this._measure(f,0);return M>0&&(this._flat[u]=M),M}let g=f;m&&(g+="B"),_&&(g+="I");let w=this._holey.get(g);if(w===void 0){let M=0;m&&(M|=1),_&&(M|=2),w=this._measure(f,M),w>0&&this._holey.set(g,w)}return w}_measure(f,m){const _=this._measureElements[m];return _.textContent=f.repeat(32),_.offsetWidth/32}}},2223:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.TEXT_BASELINE=c.DIM_OPACITY=c.INVERTED_DEFAULT_COLOR=void 0;const m=f(6114);c.INVERTED_DEFAULT_COLOR=257,c.DIM_OPACITY=.5,c.TEXT_BASELINE=m.isFirefox||m.isLegacyEdge?"bottom":"ideographic"},6171:(z,c)=>{function f(_){return 57508<=_&&_<=57558}function m(_){return _>=128512&&_<=128591||_>=127744&&_<=128511||_>=128640&&_<=128767||_>=9728&&_<=9983||_>=9984&&_<=10175||_>=65024&&_<=65039||_>=129280&&_<=129535||_>=127462&&_<=127487}Object.defineProperty(c,"__esModule",{value:!0}),c.computeNextVariantOffset=c.createRenderDimensions=c.treatGlyphAsBackgroundColor=c.allowRescaling=c.isEmoji=c.isRestrictedPowerlineGlyph=c.isPowerlineGlyph=c.throwIfFalsy=void 0,c.throwIfFalsy=function(_){if(!_)throw new Error("value must not be falsy");return _},c.isPowerlineGlyph=f,c.isRestrictedPowerlineGlyph=function(_){return 57520<=_&&_<=57527},c.isEmoji=m,c.allowRescaling=function(_,u,g,w){return u===1&&g>Math.ceil(1.5*w)&&_!==void 0&&_>255&&!m(_)&&!f(_)&&!(function(M){return 57344<=M&&M<=63743})(_)},c.treatGlyphAsBackgroundColor=function(_){return f(_)||(function(u){return 9472<=u&&u<=9631})(_)},c.createRenderDimensions=function(){return{css:{canvas:{width:0,height:0},cell:{width:0,height:0}},device:{canvas:{width:0,height:0},cell:{width:0,height:0},char:{width:0,height:0,left:0,top:0}}}},c.computeNextVariantOffset=function(_,u,g=0){return(_-(2*Math.round(u)-g))%(2*Math.round(u))}},6052:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.createSelectionRenderModel=void 0;class f{constructor(){this.clear()}clear(){this.hasSelection=!1,this.columnSelectMode=!1,this.viewportStartRow=0,this.viewportEndRow=0,this.viewportCappedStartRow=0,this.viewportCappedEndRow=0,this.startCol=0,this.endCol=0,this.selectionStart=void 0,this.selectionEnd=void 0}update(_,u,g,w=!1){if(this.selectionStart=u,this.selectionEnd=g,!u||!g||u[0]===g[0]&&u[1]===g[1])return void this.clear();const M=_.buffers.active.ydisp,b=u[1]-M,d=g[1]-M,l=Math.max(b,0),o=Math.min(d,_.rows-1);l>=_.rows||o<0?this.clear():(this.hasSelection=!0,this.columnSelectMode=w,this.viewportStartRow=b,this.viewportEndRow=d,this.viewportCappedStartRow=l,this.viewportCappedEndRow=o,this.startCol=u[0],this.endCol=g[0])}isCellSelected(_,u,g){return!!this.hasSelection&&(g-=_.buffer.active.viewportY,this.columnSelectMode?this.startCol<=this.endCol?u>=this.startCol&&g>=this.viewportCappedStartRow&&u<this.endCol&&g<=this.viewportCappedEndRow:u<this.startCol&&g>=this.viewportCappedStartRow&&u>=this.endCol&&g<=this.viewportCappedEndRow:g>this.viewportStartRow&&g<this.viewportEndRow||this.viewportStartRow===this.viewportEndRow&&g===this.viewportStartRow&&u>=this.startCol&&u<this.endCol||this.viewportStartRow<this.viewportEndRow&&g===this.viewportEndRow&&u<this.endCol||this.viewportStartRow<this.viewportEndRow&&g===this.viewportStartRow&&u>=this.startCol)}}c.createSelectionRenderModel=function(){return new f}},456:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.SelectionModel=void 0,c.SelectionModel=class{constructor(f){this._bufferService=f,this.isSelectAllActive=!1,this.selectionStartLength=0}clearSelection(){this.selectionStart=void 0,this.selectionEnd=void 0,this.isSelectAllActive=!1,this.selectionStartLength=0}get finalSelectionStart(){return this.isSelectAllActive?[0,0]:this.selectionEnd&&this.selectionStart&&this.areSelectionValuesReversed()?this.selectionEnd:this.selectionStart}get finalSelectionEnd(){if(this.isSelectAllActive)return[this._bufferService.cols,this._bufferService.buffer.ybase+this._bufferService.rows-1];if(this.selectionStart){if(!this.selectionEnd||this.areSelectionValuesReversed()){const f=this.selectionStart[0]+this.selectionStartLength;return f>this._bufferService.cols?f%this._bufferService.cols==0?[this._bufferService.cols,this.selectionStart[1]+Math.floor(f/this._bufferService.cols)-1]:[f%this._bufferService.cols,this.selectionStart[1]+Math.floor(f/this._bufferService.cols)]:[f,this.selectionStart[1]]}if(this.selectionStartLength&&this.selectionEnd[1]===this.selectionStart[1]){const f=this.selectionStart[0]+this.selectionStartLength;return f>this._bufferService.cols?[f%this._bufferService.cols,this.selectionStart[1]+Math.floor(f/this._bufferService.cols)]:[Math.max(f,this.selectionEnd[0]),this.selectionEnd[1]]}return this.selectionEnd}}areSelectionValuesReversed(){const f=this.selectionStart,m=this.selectionEnd;return!(!f||!m)&&(f[1]>m[1]||f[1]===m[1]&&f[0]>m[0])}handleTrim(f){return this.selectionStart&&(this.selectionStart[1]-=f),this.selectionEnd&&(this.selectionEnd[1]-=f),this.selectionEnd&&this.selectionEnd[1]<0?(this.clearSelection(),!0):(this.selectionStart&&this.selectionStart[1]<0&&(this.selectionStart[1]=0),!1)}}},428:function(z,c,f){var m=this&&this.__decorate||function(o,h,v,T){var S,C=arguments.length,y=C<3?h:T===null?T=Object.getOwnPropertyDescriptor(h,v):T;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")y=Reflect.decorate(o,h,v,T);else for(var D=o.length-1;D>=0;D--)(S=o[D])&&(y=(C<3?S(y):C>3?S(h,v,y):S(h,v))||y);return C>3&&y&&Object.defineProperty(h,v,y),y},_=this&&this.__param||function(o,h){return function(v,T){h(v,T,o)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CharSizeService=void 0;const u=f(2585),g=f(8460),w=f(844);let M=c.CharSizeService=class extends w.Disposable{get hasValidSize(){return this.width>0&&this.height>0}constructor(o,h,v){super(),this._optionsService=v,this.width=0,this.height=0,this._onCharSizeChange=this.register(new g.EventEmitter),this.onCharSizeChange=this._onCharSizeChange.event;try{this._measureStrategy=this.register(new l(this._optionsService))}catch{this._measureStrategy=this.register(new d(o,h,this._optionsService))}this.register(this._optionsService.onMultipleOptionChange(["fontFamily","fontSize"],(()=>this.measure())))}measure(){const o=this._measureStrategy.measure();o.width===this.width&&o.height===this.height||(this.width=o.width,this.height=o.height,this._onCharSizeChange.fire())}};c.CharSizeService=M=m([_(2,u.IOptionsService)],M);class b extends w.Disposable{constructor(){super(...arguments),this._result={width:0,height:0}}_validateAndSet(h,v){h!==void 0&&h>0&&v!==void 0&&v>0&&(this._result.width=h,this._result.height=v)}}class d extends b{constructor(h,v,T){super(),this._document=h,this._parentElement=v,this._optionsService=T,this._measureElement=this._document.createElement("span"),this._measureElement.classList.add("xterm-char-measure-element"),this._measureElement.textContent="W".repeat(32),this._measureElement.setAttribute("aria-hidden","true"),this._measureElement.style.whiteSpace="pre",this._measureElement.style.fontKerning="none",this._parentElement.appendChild(this._measureElement)}measure(){return this._measureElement.style.fontFamily=this._optionsService.rawOptions.fontFamily,this._measureElement.style.fontSize=`${this._optionsService.rawOptions.fontSize}px`,this._validateAndSet(Number(this._measureElement.offsetWidth)/32,Number(this._measureElement.offsetHeight)),this._result}}class l extends b{constructor(h){super(),this._optionsService=h,this._canvas=new OffscreenCanvas(100,100),this._ctx=this._canvas.getContext("2d");const v=this._ctx.measureText("W");if(!("width"in v&&"fontBoundingBoxAscent"in v&&"fontBoundingBoxDescent"in v))throw new Error("Required font metrics not supported")}measure(){this._ctx.font=`${this._optionsService.rawOptions.fontSize}px ${this._optionsService.rawOptions.fontFamily}`;const h=this._ctx.measureText("W");return this._validateAndSet(h.width,h.fontBoundingBoxAscent+h.fontBoundingBoxDescent),this._result}}},4269:function(z,c,f){var m=this&&this.__decorate||function(l,o,h,v){var T,S=arguments.length,C=S<3?o:v===null?v=Object.getOwnPropertyDescriptor(o,h):v;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")C=Reflect.decorate(l,o,h,v);else for(var y=l.length-1;y>=0;y--)(T=l[y])&&(C=(S<3?T(C):S>3?T(o,h,C):T(o,h))||C);return S>3&&C&&Object.defineProperty(o,h,C),C},_=this&&this.__param||function(l,o){return function(h,v){o(h,v,l)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CharacterJoinerService=c.JoinedCellData=void 0;const u=f(3734),g=f(643),w=f(511),M=f(2585);class b extends u.AttributeData{constructor(o,h,v){super(),this.content=0,this.combinedData="",this.fg=o.fg,this.bg=o.bg,this.combinedData=h,this._width=v}isCombined(){return 2097152}getWidth(){return this._width}getChars(){return this.combinedData}getCode(){return 2097151}setFromCharData(o){throw new Error("not implemented")}getAsCharData(){return[this.fg,this.getChars(),this.getWidth(),this.getCode()]}}c.JoinedCellData=b;let d=c.CharacterJoinerService=class pg{constructor(o){this._bufferService=o,this._characterJoiners=[],this._nextCharacterJoinerId=0,this._workCell=new w.CellData}register(o){const h={id:this._nextCharacterJoinerId++,handler:o};return this._characterJoiners.push(h),h.id}deregister(o){for(let h=0;h<this._characterJoiners.length;h++)if(this._characterJoiners[h].id===o)return this._characterJoiners.splice(h,1),!0;return!1}getJoinedCharacters(o){if(this._characterJoiners.length===0)return[];const h=this._bufferService.buffer.lines.get(o);if(!h||h.length===0)return[];const v=[],T=h.translateToString(!0);let S=0,C=0,y=0,D=h.getFg(0),$=h.getBg(0);for(let q=0;q<h.getTrimmedLength();q++)if(h.loadCell(q,this._workCell),this._workCell.getWidth()!==0){if(this._workCell.fg!==D||this._workCell.bg!==$){if(q-S>1){const V=this._getJoinedRanges(T,y,C,h,S);for(let B=0;B<V.length;B++)v.push(V[B])}S=q,y=C,D=this._workCell.fg,$=this._workCell.bg}C+=this._workCell.getChars().length||g.WHITESPACE_CELL_CHAR.length}if(this._bufferService.cols-S>1){const q=this._getJoinedRanges(T,y,C,h,S);for(let V=0;V<q.length;V++)v.push(q[V])}return v}_getJoinedRanges(o,h,v,T,S){const C=o.substring(h,v);let y=[];try{y=this._characterJoiners[0].handler(C)}catch(D){console.error(D)}for(let D=1;D<this._characterJoiners.length;D++)try{const $=this._characterJoiners[D].handler(C);for(let q=0;q<$.length;q++)pg._mergeRanges(y,$[q])}catch($){console.error($)}return this._stringRangesToCellRanges(y,T,S),y}_stringRangesToCellRanges(o,h,v){let T=0,S=!1,C=0,y=o[T];if(y){for(let D=v;D<this._bufferService.cols;D++){const $=h.getWidth(D),q=h.getString(D).length||g.WHITESPACE_CELL_CHAR.length;if($!==0){if(!S&&y[0]<=C&&(y[0]=D,S=!0),y[1]<=C){if(y[1]=D,y=o[++T],!y)break;y[0]<=C?(y[0]=D,S=!0):S=!1}C+=q}}y&&(y[1]=this._bufferService.cols)}}static _mergeRanges(o,h){let v=!1;for(let T=0;T<o.length;T++){const S=o[T];if(v){if(h[1]<=S[0])return o[T-1][1]=h[1],o;if(h[1]<=S[1])return o[T-1][1]=Math.max(h[1],S[1]),o.splice(T,1),o;o.splice(T,1),T--}else{if(h[1]<=S[0])return o.splice(T,0,h),o;if(h[1]<=S[1])return S[0]=Math.min(h[0],S[0]),o;h[0]<S[1]&&(S[0]=Math.min(h[0],S[0]),v=!0)}}return v?o[o.length-1][1]=h[1]:o.push(h),o}};c.CharacterJoinerService=d=m([_(0,M.IBufferService)],d)},5114:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CoreBrowserService=void 0;const m=f(844),_=f(8460),u=f(3656);class g extends m.Disposable{constructor(b,d,l){super(),this._textarea=b,this._window=d,this.mainDocument=l,this._isFocused=!1,this._cachedIsFocused=void 0,this._screenDprMonitor=new w(this._window),this._onDprChange=this.register(new _.EventEmitter),this.onDprChange=this._onDprChange.event,this._onWindowChange=this.register(new _.EventEmitter),this.onWindowChange=this._onWindowChange.event,this.register(this.onWindowChange((o=>this._screenDprMonitor.setWindow(o)))),this.register((0,_.forwardEvent)(this._screenDprMonitor.onDprChange,this._onDprChange)),this._textarea.addEventListener("focus",(()=>this._isFocused=!0)),this._textarea.addEventListener("blur",(()=>this._isFocused=!1))}get window(){return this._window}set window(b){this._window!==b&&(this._window=b,this._onWindowChange.fire(this._window))}get dpr(){return this.window.devicePixelRatio}get isFocused(){return this._cachedIsFocused===void 0&&(this._cachedIsFocused=this._isFocused&&this._textarea.ownerDocument.hasFocus(),queueMicrotask((()=>this._cachedIsFocused=void 0))),this._cachedIsFocused}}c.CoreBrowserService=g;class w extends m.Disposable{constructor(b){super(),this._parentWindow=b,this._windowResizeListener=this.register(new m.MutableDisposable),this._onDprChange=this.register(new _.EventEmitter),this.onDprChange=this._onDprChange.event,this._outerListener=()=>this._setDprAndFireIfDiffers(),this._currentDevicePixelRatio=this._parentWindow.devicePixelRatio,this._updateDpr(),this._setWindowResizeListener(),this.register((0,m.toDisposable)((()=>this.clearListener())))}setWindow(b){this._parentWindow=b,this._setWindowResizeListener(),this._setDprAndFireIfDiffers()}_setWindowResizeListener(){this._windowResizeListener.value=(0,u.addDisposableDomListener)(this._parentWindow,"resize",(()=>this._setDprAndFireIfDiffers()))}_setDprAndFireIfDiffers(){this._parentWindow.devicePixelRatio!==this._currentDevicePixelRatio&&this._onDprChange.fire(this._parentWindow.devicePixelRatio),this._updateDpr()}_updateDpr(){var b;this._outerListener&&((b=this._resolutionMediaMatchList)==null||b.removeListener(this._outerListener),this._currentDevicePixelRatio=this._parentWindow.devicePixelRatio,this._resolutionMediaMatchList=this._parentWindow.matchMedia(`screen and (resolution: ${this._parentWindow.devicePixelRatio}dppx)`),this._resolutionMediaMatchList.addListener(this._outerListener))}clearListener(){this._resolutionMediaMatchList&&this._outerListener&&(this._resolutionMediaMatchList.removeListener(this._outerListener),this._resolutionMediaMatchList=void 0,this._outerListener=void 0)}}},779:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.LinkProviderService=void 0;const m=f(844);class _ extends m.Disposable{constructor(){super(),this.linkProviders=[],this.register((0,m.toDisposable)((()=>this.linkProviders.length=0)))}registerLinkProvider(g){return this.linkProviders.push(g),{dispose:()=>{const w=this.linkProviders.indexOf(g);w!==-1&&this.linkProviders.splice(w,1)}}}}c.LinkProviderService=_},8934:function(z,c,f){var m=this&&this.__decorate||function(M,b,d,l){var o,h=arguments.length,v=h<3?b:l===null?l=Object.getOwnPropertyDescriptor(b,d):l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")v=Reflect.decorate(M,b,d,l);else for(var T=M.length-1;T>=0;T--)(o=M[T])&&(v=(h<3?o(v):h>3?o(b,d,v):o(b,d))||v);return h>3&&v&&Object.defineProperty(b,d,v),v},_=this&&this.__param||function(M,b){return function(d,l){b(d,l,M)}};Object.defineProperty(c,"__esModule",{value:!0}),c.MouseService=void 0;const u=f(4725),g=f(9806);let w=c.MouseService=class{constructor(M,b){this._renderService=M,this._charSizeService=b}getCoords(M,b,d,l,o){return(0,g.getCoords)(window,M,b,d,l,this._charSizeService.hasValidSize,this._renderService.dimensions.css.cell.width,this._renderService.dimensions.css.cell.height,o)}getMouseReportCoords(M,b){const d=(0,g.getCoordsRelativeToElement)(window,M,b);if(this._charSizeService.hasValidSize)return d[0]=Math.min(Math.max(d[0],0),this._renderService.dimensions.css.canvas.width-1),d[1]=Math.min(Math.max(d[1],0),this._renderService.dimensions.css.canvas.height-1),{col:Math.floor(d[0]/this._renderService.dimensions.css.cell.width),row:Math.floor(d[1]/this._renderService.dimensions.css.cell.height),x:Math.floor(d[0]),y:Math.floor(d[1])}}};c.MouseService=w=m([_(0,u.IRenderService),_(1,u.ICharSizeService)],w)},3230:function(z,c,f){var m=this&&this.__decorate||function(o,h,v,T){var S,C=arguments.length,y=C<3?h:T===null?T=Object.getOwnPropertyDescriptor(h,v):T;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")y=Reflect.decorate(o,h,v,T);else for(var D=o.length-1;D>=0;D--)(S=o[D])&&(y=(C<3?S(y):C>3?S(h,v,y):S(h,v))||y);return C>3&&y&&Object.defineProperty(h,v,y),y},_=this&&this.__param||function(o,h){return function(v,T){h(v,T,o)}};Object.defineProperty(c,"__esModule",{value:!0}),c.RenderService=void 0;const u=f(6193),g=f(4725),w=f(8460),M=f(844),b=f(7226),d=f(2585);let l=c.RenderService=class extends M.Disposable{get dimensions(){return this._renderer.value.dimensions}constructor(o,h,v,T,S,C,y,D){super(),this._rowCount=o,this._charSizeService=T,this._renderer=this.register(new M.MutableDisposable),this._pausedResizeTask=new b.DebouncedIdleTask,this._observerDisposable=this.register(new M.MutableDisposable),this._isPaused=!1,this._needsFullRefresh=!1,this._isNextRenderRedrawOnly=!0,this._needsSelectionRefresh=!1,this._canvasWidth=0,this._canvasHeight=0,this._selectionState={start:void 0,end:void 0,columnSelectMode:!1},this._onDimensionsChange=this.register(new w.EventEmitter),this.onDimensionsChange=this._onDimensionsChange.event,this._onRenderedViewportChange=this.register(new w.EventEmitter),this.onRenderedViewportChange=this._onRenderedViewportChange.event,this._onRender=this.register(new w.EventEmitter),this.onRender=this._onRender.event,this._onRefreshRequest=this.register(new w.EventEmitter),this.onRefreshRequest=this._onRefreshRequest.event,this._renderDebouncer=new u.RenderDebouncer((($,q)=>this._renderRows($,q)),y),this.register(this._renderDebouncer),this.register(y.onDprChange((()=>this.handleDevicePixelRatioChange()))),this.register(C.onResize((()=>this._fullRefresh()))),this.register(C.buffers.onBufferActivate((()=>{var $;return($=this._renderer.value)==null?void 0:$.clear()}))),this.register(v.onOptionChange((()=>this._handleOptionsChanged()))),this.register(this._charSizeService.onCharSizeChange((()=>this.handleCharSizeChanged()))),this.register(S.onDecorationRegistered((()=>this._fullRefresh()))),this.register(S.onDecorationRemoved((()=>this._fullRefresh()))),this.register(v.onMultipleOptionChange(["customGlyphs","drawBoldTextInBrightColors","letterSpacing","lineHeight","fontFamily","fontSize","fontWeight","fontWeightBold","minimumContrastRatio","rescaleOverlappingGlyphs"],(()=>{this.clear(),this.handleResize(C.cols,C.rows),this._fullRefresh()}))),this.register(v.onMultipleOptionChange(["cursorBlink","cursorStyle"],(()=>this.refreshRows(C.buffer.y,C.buffer.y,!0)))),this.register(D.onChangeColors((()=>this._fullRefresh()))),this._registerIntersectionObserver(y.window,h),this.register(y.onWindowChange(($=>this._registerIntersectionObserver($,h))))}_registerIntersectionObserver(o,h){if("IntersectionObserver"in o){const v=new o.IntersectionObserver((T=>this._handleIntersectionChange(T[T.length-1])),{threshold:0});v.observe(h),this._observerDisposable.value=(0,M.toDisposable)((()=>v.disconnect()))}}_handleIntersectionChange(o){this._isPaused=o.isIntersecting===void 0?o.intersectionRatio===0:!o.isIntersecting,this._isPaused||this._charSizeService.hasValidSize||this._charSizeService.measure(),!this._isPaused&&this._needsFullRefresh&&(this._pausedResizeTask.flush(),this.refreshRows(0,this._rowCount-1),this._needsFullRefresh=!1)}refreshRows(o,h,v=!1){this._isPaused?this._needsFullRefresh=!0:(v||(this._isNextRenderRedrawOnly=!1),this._renderDebouncer.refresh(o,h,this._rowCount))}_renderRows(o,h){this._renderer.value&&(o=Math.min(o,this._rowCount-1),h=Math.min(h,this._rowCount-1),this._renderer.value.renderRows(o,h),this._needsSelectionRefresh&&(this._renderer.value.handleSelectionChanged(this._selectionState.start,this._selectionState.end,this._selectionState.columnSelectMode),this._needsSelectionRefresh=!1),this._isNextRenderRedrawOnly||this._onRenderedViewportChange.fire({start:o,end:h}),this._onRender.fire({start:o,end:h}),this._isNextRenderRedrawOnly=!0)}resize(o,h){this._rowCount=h,this._fireOnCanvasResize()}_handleOptionsChanged(){this._renderer.value&&(this.refreshRows(0,this._rowCount-1),this._fireOnCanvasResize())}_fireOnCanvasResize(){this._renderer.value&&(this._renderer.value.dimensions.css.canvas.width===this._canvasWidth&&this._renderer.value.dimensions.css.canvas.height===this._canvasHeight||this._onDimensionsChange.fire(this._renderer.value.dimensions))}hasRenderer(){return!!this._renderer.value}setRenderer(o){this._renderer.value=o,this._renderer.value&&(this._renderer.value.onRequestRedraw((h=>this.refreshRows(h.start,h.end,!0))),this._needsSelectionRefresh=!0,this._fullRefresh())}addRefreshCallback(o){return this._renderDebouncer.addRefreshCallback(o)}_fullRefresh(){this._isPaused?this._needsFullRefresh=!0:this.refreshRows(0,this._rowCount-1)}clearTextureAtlas(){var o,h;this._renderer.value&&((h=(o=this._renderer.value).clearTextureAtlas)==null||h.call(o),this._fullRefresh())}handleDevicePixelRatioChange(){this._charSizeService.measure(),this._renderer.value&&(this._renderer.value.handleDevicePixelRatioChange(),this.refreshRows(0,this._rowCount-1))}handleResize(o,h){this._renderer.value&&(this._isPaused?this._pausedResizeTask.set((()=>{var v;return(v=this._renderer.value)==null?void 0:v.handleResize(o,h)})):this._renderer.value.handleResize(o,h),this._fullRefresh())}handleCharSizeChanged(){var o;(o=this._renderer.value)==null||o.handleCharSizeChanged()}handleBlur(){var o;(o=this._renderer.value)==null||o.handleBlur()}handleFocus(){var o;(o=this._renderer.value)==null||o.handleFocus()}handleSelectionChanged(o,h,v){var T;this._selectionState.start=o,this._selectionState.end=h,this._selectionState.columnSelectMode=v,(T=this._renderer.value)==null||T.handleSelectionChanged(o,h,v)}handleCursorMove(){var o;(o=this._renderer.value)==null||o.handleCursorMove()}clear(){var o;(o=this._renderer.value)==null||o.clear()}};c.RenderService=l=m([_(2,d.IOptionsService),_(3,g.ICharSizeService),_(4,d.IDecorationService),_(5,d.IBufferService),_(6,g.ICoreBrowserService),_(7,g.IThemeService)],l)},9312:function(z,c,f){var m=this&&this.__decorate||function(y,D,$,q){var V,B=arguments.length,G=B<3?D:q===null?q=Object.getOwnPropertyDescriptor(D,$):q;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")G=Reflect.decorate(y,D,$,q);else for(var Q=y.length-1;Q>=0;Q--)(V=y[Q])&&(G=(B<3?V(G):B>3?V(D,$,G):V(D,$))||G);return B>3&&G&&Object.defineProperty(D,$,G),G},_=this&&this.__param||function(y,D){return function($,q){D($,q,y)}};Object.defineProperty(c,"__esModule",{value:!0}),c.SelectionService=void 0;const u=f(9806),g=f(9504),w=f(456),M=f(4725),b=f(8460),d=f(844),l=f(6114),o=f(4841),h=f(511),v=f(2585),T=" ",S=new RegExp(T,"g");let C=c.SelectionService=class extends d.Disposable{constructor(y,D,$,q,V,B,G,Q,te){super(),this._element=y,this._screenElement=D,this._linkifier=$,this._bufferService=q,this._coreService=V,this._mouseService=B,this._optionsService=G,this._renderService=Q,this._coreBrowserService=te,this._dragScrollAmount=0,this._enabled=!0,this._workCell=new h.CellData,this._mouseDownTimeStamp=0,this._oldHasSelection=!1,this._oldSelectionStart=void 0,this._oldSelectionEnd=void 0,this._onLinuxMouseSelection=this.register(new b.EventEmitter),this.onLinuxMouseSelection=this._onLinuxMouseSelection.event,this._onRedrawRequest=this.register(new b.EventEmitter),this.onRequestRedraw=this._onRedrawRequest.event,this._onSelectionChange=this.register(new b.EventEmitter),this.onSelectionChange=this._onSelectionChange.event,this._onRequestScrollLines=this.register(new b.EventEmitter),this.onRequestScrollLines=this._onRequestScrollLines.event,this._mouseMoveListener=le=>this._handleMouseMove(le),this._mouseUpListener=le=>this._handleMouseUp(le),this._coreService.onUserInput((()=>{this.hasSelection&&this.clearSelection()})),this._trimListener=this._bufferService.buffer.lines.onTrim((le=>this._handleTrim(le))),this.register(this._bufferService.buffers.onBufferActivate((le=>this._handleBufferActivate(le)))),this.enable(),this._model=new w.SelectionModel(this._bufferService),this._activeSelectionMode=0,this.register((0,d.toDisposable)((()=>{this._removeMouseDownListeners()})))}reset(){this.clearSelection()}disable(){this.clearSelection(),this._enabled=!1}enable(){this._enabled=!0}get selectionStart(){return this._model.finalSelectionStart}get selectionEnd(){return this._model.finalSelectionEnd}get hasSelection(){const y=this._model.finalSelectionStart,D=this._model.finalSelectionEnd;return!(!y||!D||y[0]===D[0]&&y[1]===D[1])}get selectionText(){const y=this._model.finalSelectionStart,D=this._model.finalSelectionEnd;if(!y||!D)return"";const $=this._bufferService.buffer,q=[];if(this._activeSelectionMode===3){if(y[0]===D[0])return"";const V=y[0]<D[0]?y[0]:D[0],B=y[0]<D[0]?D[0]:y[0];for(let G=y[1];G<=D[1];G++){const Q=$.translateBufferLineToString(G,!0,V,B);q.push(Q)}}else{const V=y[1]===D[1]?D[0]:void 0;q.push($.translateBufferLineToString(y[1],!0,y[0],V));for(let B=y[1]+1;B<=D[1]-1;B++){const G=$.lines.get(B),Q=$.translateBufferLineToString(B,!0);G!=null&&G.isWrapped?q[q.length-1]+=Q:q.push(Q)}if(y[1]!==D[1]){const B=$.lines.get(D[1]),G=$.translateBufferLineToString(D[1],!0,0,D[0]);B&&B.isWrapped?q[q.length-1]+=G:q.push(G)}}return q.map((V=>V.replace(S," "))).join(l.isWindows?`\r
`:`
`)}clearSelection(){this._model.clearSelection(),this._removeMouseDownListeners(),this.refresh(),this._onSelectionChange.fire()}refresh(y){this._refreshAnimationFrame||(this._refreshAnimationFrame=this._coreBrowserService.window.requestAnimationFrame((()=>this._refresh()))),l.isLinux&&y&&this.selectionText.length&&this._onLinuxMouseSelection.fire(this.selectionText)}_refresh(){this._refreshAnimationFrame=void 0,this._onRedrawRequest.fire({start:this._model.finalSelectionStart,end:this._model.finalSelectionEnd,columnSelectMode:this._activeSelectionMode===3})}_isClickInSelection(y){const D=this._getMouseBufferCoords(y),$=this._model.finalSelectionStart,q=this._model.finalSelectionEnd;return!!($&&q&&D)&&this._areCoordsInSelection(D,$,q)}isCellInSelection(y,D){const $=this._model.finalSelectionStart,q=this._model.finalSelectionEnd;return!(!$||!q)&&this._areCoordsInSelection([y,D],$,q)}_areCoordsInSelection(y,D,$){return y[1]>D[1]&&y[1]<$[1]||D[1]===$[1]&&y[1]===D[1]&&y[0]>=D[0]&&y[0]<$[0]||D[1]<$[1]&&y[1]===$[1]&&y[0]<$[0]||D[1]<$[1]&&y[1]===D[1]&&y[0]>=D[0]}_selectWordAtCursor(y,D){var V,B;const $=(B=(V=this._linkifier.currentLink)==null?void 0:V.link)==null?void 0:B.range;if($)return this._model.selectionStart=[$.start.x-1,$.start.y-1],this._model.selectionStartLength=(0,o.getRangeLength)($,this._bufferService.cols),this._model.selectionEnd=void 0,!0;const q=this._getMouseBufferCoords(y);return!!q&&(this._selectWordAt(q,D),this._model.selectionEnd=void 0,!0)}selectAll(){this._model.isSelectAllActive=!0,this.refresh(),this._onSelectionChange.fire()}selectLines(y,D){this._model.clearSelection(),y=Math.max(y,0),D=Math.min(D,this._bufferService.buffer.lines.length-1),this._model.selectionStart=[0,y],this._model.selectionEnd=[this._bufferService.cols,D],this.refresh(),this._onSelectionChange.fire()}_handleTrim(y){this._model.handleTrim(y)&&this.refresh()}_getMouseBufferCoords(y){const D=this._mouseService.getCoords(y,this._screenElement,this._bufferService.cols,this._bufferService.rows,!0);if(D)return D[0]--,D[1]--,D[1]+=this._bufferService.buffer.ydisp,D}_getMouseEventScrollAmount(y){let D=(0,u.getCoordsRelativeToElement)(this._coreBrowserService.window,y,this._screenElement)[1];const $=this._renderService.dimensions.css.canvas.height;return D>=0&&D<=$?0:(D>$&&(D-=$),D=Math.min(Math.max(D,-50),50),D/=50,D/Math.abs(D)+Math.round(14*D))}shouldForceSelection(y){return l.isMac?y.altKey&&this._optionsService.rawOptions.macOptionClickForcesSelection:y.shiftKey}handleMouseDown(y){if(this._mouseDownTimeStamp=y.timeStamp,(y.button!==2||!this.hasSelection)&&y.button===0){if(!this._enabled){if(!this.shouldForceSelection(y))return;y.stopPropagation()}y.preventDefault(),this._dragScrollAmount=0,this._enabled&&y.shiftKey?this._handleIncrementalClick(y):y.detail===1?this._handleSingleClick(y):y.detail===2?this._handleDoubleClick(y):y.detail===3&&this._handleTripleClick(y),this._addMouseDownListeners(),this.refresh(!0)}}_addMouseDownListeners(){this._screenElement.ownerDocument&&(this._screenElement.ownerDocument.addEventListener("mousemove",this._mouseMoveListener),this._screenElement.ownerDocument.addEventListener("mouseup",this._mouseUpListener)),this._dragScrollIntervalTimer=this._coreBrowserService.window.setInterval((()=>this._dragScroll()),50)}_removeMouseDownListeners(){this._screenElement.ownerDocument&&(this._screenElement.ownerDocument.removeEventListener("mousemove",this._mouseMoveListener),this._screenElement.ownerDocument.removeEventListener("mouseup",this._mouseUpListener)),this._coreBrowserService.window.clearInterval(this._dragScrollIntervalTimer),this._dragScrollIntervalTimer=void 0}_handleIncrementalClick(y){this._model.selectionStart&&(this._model.selectionEnd=this._getMouseBufferCoords(y))}_handleSingleClick(y){if(this._model.selectionStartLength=0,this._model.isSelectAllActive=!1,this._activeSelectionMode=this.shouldColumnSelect(y)?3:0,this._model.selectionStart=this._getMouseBufferCoords(y),!this._model.selectionStart)return;this._model.selectionEnd=void 0;const D=this._bufferService.buffer.lines.get(this._model.selectionStart[1]);D&&D.length!==this._model.selectionStart[0]&&D.hasWidth(this._model.selectionStart[0])===0&&this._model.selectionStart[0]++}_handleDoubleClick(y){this._selectWordAtCursor(y,!0)&&(this._activeSelectionMode=1)}_handleTripleClick(y){const D=this._getMouseBufferCoords(y);D&&(this._activeSelectionMode=2,this._selectLineAt(D[1]))}shouldColumnSelect(y){return y.altKey&&!(l.isMac&&this._optionsService.rawOptions.macOptionClickForcesSelection)}_handleMouseMove(y){if(y.stopImmediatePropagation(),!this._model.selectionStart)return;const D=this._model.selectionEnd?[this._model.selectionEnd[0],this._model.selectionEnd[1]]:null;if(this._model.selectionEnd=this._getMouseBufferCoords(y),!this._model.selectionEnd)return void this.refresh(!0);this._activeSelectionMode===2?this._model.selectionEnd[1]<this._model.selectionStart[1]?this._model.selectionEnd[0]=0:this._model.selectionEnd[0]=this._bufferService.cols:this._activeSelectionMode===1&&this._selectToWordAt(this._model.selectionEnd),this._dragScrollAmount=this._getMouseEventScrollAmount(y),this._activeSelectionMode!==3&&(this._dragScrollAmount>0?this._model.selectionEnd[0]=this._bufferService.cols:this._dragScrollAmount<0&&(this._model.selectionEnd[0]=0));const $=this._bufferService.buffer;if(this._model.selectionEnd[1]<$.lines.length){const q=$.lines.get(this._model.selectionEnd[1]);q&&q.hasWidth(this._model.selectionEnd[0])===0&&this._model.selectionEnd[0]<this._bufferService.cols&&this._model.selectionEnd[0]++}D&&D[0]===this._model.selectionEnd[0]&&D[1]===this._model.selectionEnd[1]||this.refresh(!0)}_dragScroll(){if(this._model.selectionEnd&&this._model.selectionStart&&this._dragScrollAmount){this._onRequestScrollLines.fire({amount:this._dragScrollAmount,suppressScrollEvent:!1});const y=this._bufferService.buffer;this._dragScrollAmount>0?(this._activeSelectionMode!==3&&(this._model.selectionEnd[0]=this._bufferService.cols),this._model.selectionEnd[1]=Math.min(y.ydisp+this._bufferService.rows,y.lines.length-1)):(this._activeSelectionMode!==3&&(this._model.selectionEnd[0]=0),this._model.selectionEnd[1]=y.ydisp),this.refresh()}}_handleMouseUp(y){const D=y.timeStamp-this._mouseDownTimeStamp;if(this._removeMouseDownListeners(),this.selectionText.length<=1&&D<500&&y.altKey&&this._optionsService.rawOptions.altClickMovesCursor){if(this._bufferService.buffer.ybase===this._bufferService.buffer.ydisp){const $=this._mouseService.getCoords(y,this._element,this._bufferService.cols,this._bufferService.rows,!1);if($&&$[0]!==void 0&&$[1]!==void 0){const q=(0,g.moveToCellSequence)($[0]-1,$[1]-1,this._bufferService,this._coreService.decPrivateModes.applicationCursorKeys);this._coreService.triggerDataEvent(q,!0)}}}else this._fireEventIfSelectionChanged()}_fireEventIfSelectionChanged(){const y=this._model.finalSelectionStart,D=this._model.finalSelectionEnd,$=!(!y||!D||y[0]===D[0]&&y[1]===D[1]);$?y&&D&&(this._oldSelectionStart&&this._oldSelectionEnd&&y[0]===this._oldSelectionStart[0]&&y[1]===this._oldSelectionStart[1]&&D[0]===this._oldSelectionEnd[0]&&D[1]===this._oldSelectionEnd[1]||this._fireOnSelectionChange(y,D,$)):this._oldHasSelection&&this._fireOnSelectionChange(y,D,$)}_fireOnSelectionChange(y,D,$){this._oldSelectionStart=y,this._oldSelectionEnd=D,this._oldHasSelection=$,this._onSelectionChange.fire()}_handleBufferActivate(y){this.clearSelection(),this._trimListener.dispose(),this._trimListener=y.activeBuffer.lines.onTrim((D=>this._handleTrim(D)))}_convertViewportColToCharacterIndex(y,D){let $=D;for(let q=0;D>=q;q++){const V=y.loadCell(q,this._workCell).getChars().length;this._workCell.getWidth()===0?$--:V>1&&D!==q&&($+=V-1)}return $}setSelection(y,D,$){this._model.clearSelection(),this._removeMouseDownListeners(),this._model.selectionStart=[y,D],this._model.selectionStartLength=$,this.refresh(),this._fireEventIfSelectionChanged()}rightClickSelect(y){this._isClickInSelection(y)||(this._selectWordAtCursor(y,!1)&&this.refresh(!0),this._fireEventIfSelectionChanged())}_getWordAt(y,D,$=!0,q=!0){if(y[0]>=this._bufferService.cols)return;const V=this._bufferService.buffer,B=V.lines.get(y[1]);if(!B)return;const G=V.translateBufferLineToString(y[1],!1);let Q=this._convertViewportColToCharacterIndex(B,y[0]),te=Q;const le=y[0]-Q;let K=0,k=0,L=0,F=0;if(G.charAt(Q)===" "){for(;Q>0&&G.charAt(Q-1)===" ";)Q--;for(;te<G.length&&G.charAt(te+1)===" ";)te++}else{let H=y[0],J=y[0];B.getWidth(H)===0&&(K++,H--),B.getWidth(J)===2&&(k++,J++);const Y=B.getString(J).length;for(Y>1&&(F+=Y-1,te+=Y-1);H>0&&Q>0&&!this._isCharWordSeparator(B.loadCell(H-1,this._workCell));){B.loadCell(H-1,this._workCell);const P=this._workCell.getChars().length;this._workCell.getWidth()===0?(K++,H--):P>1&&(L+=P-1,Q-=P-1),Q--,H--}for(;J<B.length&&te+1<G.length&&!this._isCharWordSeparator(B.loadCell(J+1,this._workCell));){B.loadCell(J+1,this._workCell);const P=this._workCell.getChars().length;this._workCell.getWidth()===2?(k++,J++):P>1&&(F+=P-1,te+=P-1),te++,J++}}te++;let X=Q+le-K+L,ie=Math.min(this._bufferService.cols,te-Q+K+k-L-F);if(D||G.slice(Q,te).trim()!==""){if($&&X===0&&B.getCodePoint(0)!==32){const H=V.lines.get(y[1]-1);if(H&&B.isWrapped&&H.getCodePoint(this._bufferService.cols-1)!==32){const J=this._getWordAt([this._bufferService.cols-1,y[1]-1],!1,!0,!1);if(J){const Y=this._bufferService.cols-J.start;X-=Y,ie+=Y}}}if(q&&X+ie===this._bufferService.cols&&B.getCodePoint(this._bufferService.cols-1)!==32){const H=V.lines.get(y[1]+1);if(H!=null&&H.isWrapped&&H.getCodePoint(0)!==32){const J=this._getWordAt([0,y[1]+1],!1,!1,!0);J&&(ie+=J.length)}}return{start:X,length:ie}}}_selectWordAt(y,D){const $=this._getWordAt(y,D);if($){for(;$.start<0;)$.start+=this._bufferService.cols,y[1]--;this._model.selectionStart=[$.start,y[1]],this._model.selectionStartLength=$.length}}_selectToWordAt(y){const D=this._getWordAt(y,!0);if(D){let $=y[1];for(;D.start<0;)D.start+=this._bufferService.cols,$--;if(!this._model.areSelectionValuesReversed())for(;D.start+D.length>this._bufferService.cols;)D.length-=this._bufferService.cols,$++;this._model.selectionEnd=[this._model.areSelectionValuesReversed()?D.start:D.start+D.length,$]}}_isCharWordSeparator(y){return y.getWidth()!==0&&this._optionsService.rawOptions.wordSeparator.indexOf(y.getChars())>=0}_selectLineAt(y){const D=this._bufferService.buffer.getWrappedRangeForLine(y),$={start:{x:0,y:D.first},end:{x:this._bufferService.cols-1,y:D.last}};this._model.selectionStart=[0,D.first],this._model.selectionEnd=void 0,this._model.selectionStartLength=(0,o.getRangeLength)($,this._bufferService.cols)}};c.SelectionService=C=m([_(3,v.IBufferService),_(4,v.ICoreService),_(5,M.IMouseService),_(6,v.IOptionsService),_(7,M.IRenderService),_(8,M.ICoreBrowserService)],C)},4725:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ILinkProviderService=c.IThemeService=c.ICharacterJoinerService=c.ISelectionService=c.IRenderService=c.IMouseService=c.ICoreBrowserService=c.ICharSizeService=void 0;const m=f(8343);c.ICharSizeService=(0,m.createDecorator)("CharSizeService"),c.ICoreBrowserService=(0,m.createDecorator)("CoreBrowserService"),c.IMouseService=(0,m.createDecorator)("MouseService"),c.IRenderService=(0,m.createDecorator)("RenderService"),c.ISelectionService=(0,m.createDecorator)("SelectionService"),c.ICharacterJoinerService=(0,m.createDecorator)("CharacterJoinerService"),c.IThemeService=(0,m.createDecorator)("ThemeService"),c.ILinkProviderService=(0,m.createDecorator)("LinkProviderService")},6731:function(z,c,f){var m=this&&this.__decorate||function(C,y,D,$){var q,V=arguments.length,B=V<3?y:$===null?$=Object.getOwnPropertyDescriptor(y,D):$;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")B=Reflect.decorate(C,y,D,$);else for(var G=C.length-1;G>=0;G--)(q=C[G])&&(B=(V<3?q(B):V>3?q(y,D,B):q(y,D))||B);return V>3&&B&&Object.defineProperty(y,D,B),B},_=this&&this.__param||function(C,y){return function(D,$){y(D,$,C)}};Object.defineProperty(c,"__esModule",{value:!0}),c.ThemeService=c.DEFAULT_ANSI_COLORS=void 0;const u=f(7239),g=f(8055),w=f(8460),M=f(844),b=f(2585),d=g.css.toColor("#ffffff"),l=g.css.toColor("#000000"),o=g.css.toColor("#ffffff"),h=g.css.toColor("#000000"),v={css:"rgba(255, 255, 255, 0.3)",rgba:4294967117};c.DEFAULT_ANSI_COLORS=Object.freeze((()=>{const C=[g.css.toColor("#2e3436"),g.css.toColor("#cc0000"),g.css.toColor("#4e9a06"),g.css.toColor("#c4a000"),g.css.toColor("#3465a4"),g.css.toColor("#75507b"),g.css.toColor("#06989a"),g.css.toColor("#d3d7cf"),g.css.toColor("#555753"),g.css.toColor("#ef2929"),g.css.toColor("#8ae234"),g.css.toColor("#fce94f"),g.css.toColor("#729fcf"),g.css.toColor("#ad7fa8"),g.css.toColor("#34e2e2"),g.css.toColor("#eeeeec")],y=[0,95,135,175,215,255];for(let D=0;D<216;D++){const $=y[D/36%6|0],q=y[D/6%6|0],V=y[D%6];C.push({css:g.channels.toCss($,q,V),rgba:g.channels.toRgba($,q,V)})}for(let D=0;D<24;D++){const $=8+10*D;C.push({css:g.channels.toCss($,$,$),rgba:g.channels.toRgba($,$,$)})}return C})());let T=c.ThemeService=class extends M.Disposable{get colors(){return this._colors}constructor(C){super(),this._optionsService=C,this._contrastCache=new u.ColorContrastCache,this._halfContrastCache=new u.ColorContrastCache,this._onChangeColors=this.register(new w.EventEmitter),this.onChangeColors=this._onChangeColors.event,this._colors={foreground:d,background:l,cursor:o,cursorAccent:h,selectionForeground:void 0,selectionBackgroundTransparent:v,selectionBackgroundOpaque:g.color.blend(l,v),selectionInactiveBackgroundTransparent:v,selectionInactiveBackgroundOpaque:g.color.blend(l,v),ansi:c.DEFAULT_ANSI_COLORS.slice(),contrastCache:this._contrastCache,halfContrastCache:this._halfContrastCache},this._updateRestoreColors(),this._setTheme(this._optionsService.rawOptions.theme),this.register(this._optionsService.onSpecificOptionChange("minimumContrastRatio",(()=>this._contrastCache.clear()))),this.register(this._optionsService.onSpecificOptionChange("theme",(()=>this._setTheme(this._optionsService.rawOptions.theme))))}_setTheme(C={}){const y=this._colors;if(y.foreground=S(C.foreground,d),y.background=S(C.background,l),y.cursor=S(C.cursor,o),y.cursorAccent=S(C.cursorAccent,h),y.selectionBackgroundTransparent=S(C.selectionBackground,v),y.selectionBackgroundOpaque=g.color.blend(y.background,y.selectionBackgroundTransparent),y.selectionInactiveBackgroundTransparent=S(C.selectionInactiveBackground,y.selectionBackgroundTransparent),y.selectionInactiveBackgroundOpaque=g.color.blend(y.background,y.selectionInactiveBackgroundTransparent),y.selectionForeground=C.selectionForeground?S(C.selectionForeground,g.NULL_COLOR):void 0,y.selectionForeground===g.NULL_COLOR&&(y.selectionForeground=void 0),g.color.isOpaque(y.selectionBackgroundTransparent)&&(y.selectionBackgroundTransparent=g.color.opacity(y.selectionBackgroundTransparent,.3)),g.color.isOpaque(y.selectionInactiveBackgroundTransparent)&&(y.selectionInactiveBackgroundTransparent=g.color.opacity(y.selectionInactiveBackgroundTransparent,.3)),y.ansi=c.DEFAULT_ANSI_COLORS.slice(),y.ansi[0]=S(C.black,c.DEFAULT_ANSI_COLORS[0]),y.ansi[1]=S(C.red,c.DEFAULT_ANSI_COLORS[1]),y.ansi[2]=S(C.green,c.DEFAULT_ANSI_COLORS[2]),y.ansi[3]=S(C.yellow,c.DEFAULT_ANSI_COLORS[3]),y.ansi[4]=S(C.blue,c.DEFAULT_ANSI_COLORS[4]),y.ansi[5]=S(C.magenta,c.DEFAULT_ANSI_COLORS[5]),y.ansi[6]=S(C.cyan,c.DEFAULT_ANSI_COLORS[6]),y.ansi[7]=S(C.white,c.DEFAULT_ANSI_COLORS[7]),y.ansi[8]=S(C.brightBlack,c.DEFAULT_ANSI_COLORS[8]),y.ansi[9]=S(C.brightRed,c.DEFAULT_ANSI_COLORS[9]),y.ansi[10]=S(C.brightGreen,c.DEFAULT_ANSI_COLORS[10]),y.ansi[11]=S(C.brightYellow,c.DEFAULT_ANSI_COLORS[11]),y.ansi[12]=S(C.brightBlue,c.DEFAULT_ANSI_COLORS[12]),y.ansi[13]=S(C.brightMagenta,c.DEFAULT_ANSI_COLORS[13]),y.ansi[14]=S(C.brightCyan,c.DEFAULT_ANSI_COLORS[14]),y.ansi[15]=S(C.brightWhite,c.DEFAULT_ANSI_COLORS[15]),C.extendedAnsi){const D=Math.min(y.ansi.length-16,C.extendedAnsi.length);for(let $=0;$<D;$++)y.ansi[$+16]=S(C.extendedAnsi[$],c.DEFAULT_ANSI_COLORS[$+16])}this._contrastCache.clear(),this._halfContrastCache.clear(),this._updateRestoreColors(),this._onChangeColors.fire(this.colors)}restoreColor(C){this._restoreColor(C),this._onChangeColors.fire(this.colors)}_restoreColor(C){if(C!==void 0)switch(C){case 256:this._colors.foreground=this._restoreColors.foreground;break;case 257:this._colors.background=this._restoreColors.background;break;case 258:this._colors.cursor=this._restoreColors.cursor;break;default:this._colors.ansi[C]=this._restoreColors.ansi[C]}else for(let y=0;y<this._restoreColors.ansi.length;++y)this._colors.ansi[y]=this._restoreColors.ansi[y]}modifyColors(C){C(this._colors),this._onChangeColors.fire(this.colors)}_updateRestoreColors(){this._restoreColors={foreground:this._colors.foreground,background:this._colors.background,cursor:this._colors.cursor,ansi:this._colors.ansi.slice()}}};function S(C,y){if(C!==void 0)try{return g.css.toColor(C)}catch{}return y}c.ThemeService=T=m([_(0,b.IOptionsService)],T)},6349:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CircularList=void 0;const m=f(8460),_=f(844);class u extends _.Disposable{constructor(w){super(),this._maxLength=w,this.onDeleteEmitter=this.register(new m.EventEmitter),this.onDelete=this.onDeleteEmitter.event,this.onInsertEmitter=this.register(new m.EventEmitter),this.onInsert=this.onInsertEmitter.event,this.onTrimEmitter=this.register(new m.EventEmitter),this.onTrim=this.onTrimEmitter.event,this._array=new Array(this._maxLength),this._startIndex=0,this._length=0}get maxLength(){return this._maxLength}set maxLength(w){if(this._maxLength===w)return;const M=new Array(w);for(let b=0;b<Math.min(w,this.length);b++)M[b]=this._array[this._getCyclicIndex(b)];this._array=M,this._maxLength=w,this._startIndex=0}get length(){return this._length}set length(w){if(w>this._length)for(let M=this._length;M<w;M++)this._array[M]=void 0;this._length=w}get(w){return this._array[this._getCyclicIndex(w)]}set(w,M){this._array[this._getCyclicIndex(w)]=M}push(w){this._array[this._getCyclicIndex(this._length)]=w,this._length===this._maxLength?(this._startIndex=++this._startIndex%this._maxLength,this.onTrimEmitter.fire(1)):this._length++}recycle(){if(this._length!==this._maxLength)throw new Error("Can only recycle when the buffer is full");return this._startIndex=++this._startIndex%this._maxLength,this.onTrimEmitter.fire(1),this._array[this._getCyclicIndex(this._length-1)]}get isFull(){return this._length===this._maxLength}pop(){return this._array[this._getCyclicIndex(this._length---1)]}splice(w,M,...b){if(M){for(let d=w;d<this._length-M;d++)this._array[this._getCyclicIndex(d)]=this._array[this._getCyclicIndex(d+M)];this._length-=M,this.onDeleteEmitter.fire({index:w,amount:M})}for(let d=this._length-1;d>=w;d--)this._array[this._getCyclicIndex(d+b.length)]=this._array[this._getCyclicIndex(d)];for(let d=0;d<b.length;d++)this._array[this._getCyclicIndex(w+d)]=b[d];if(b.length&&this.onInsertEmitter.fire({index:w,amount:b.length}),this._length+b.length>this._maxLength){const d=this._length+b.length-this._maxLength;this._startIndex+=d,this._length=this._maxLength,this.onTrimEmitter.fire(d)}else this._length+=b.length}trimStart(w){w>this._length&&(w=this._length),this._startIndex+=w,this._length-=w,this.onTrimEmitter.fire(w)}shiftElements(w,M,b){if(!(M<=0)){if(w<0||w>=this._length)throw new Error("start argument out of range");if(w+b<0)throw new Error("Cannot shift elements in list beyond index 0");if(b>0){for(let l=M-1;l>=0;l--)this.set(w+l+b,this.get(w+l));const d=w+M+b-this._length;if(d>0)for(this._length+=d;this._length>this._maxLength;)this._length--,this._startIndex++,this.onTrimEmitter.fire(1)}else for(let d=0;d<M;d++)this.set(w+d+b,this.get(w+d))}}_getCyclicIndex(w){return(this._startIndex+w)%this._maxLength}}c.CircularList=u},1439:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.clone=void 0,c.clone=function f(m,_=5){if(typeof m!="object")return m;const u=Array.isArray(m)?[]:{};for(const g in m)u[g]=_<=1?m[g]:m[g]&&f(m[g],_-1);return u}},8055:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.contrastRatio=c.toPaddedHex=c.rgba=c.rgb=c.css=c.color=c.channels=c.NULL_COLOR=void 0;let f=0,m=0,_=0,u=0;var g,w,M,b,d;function l(h){const v=h.toString(16);return v.length<2?"0"+v:v}function o(h,v){return h<v?(v+.05)/(h+.05):(h+.05)/(v+.05)}c.NULL_COLOR={css:"#00000000",rgba:0},(function(h){h.toCss=function(v,T,S,C){return C!==void 0?`#${l(v)}${l(T)}${l(S)}${l(C)}`:`#${l(v)}${l(T)}${l(S)}`},h.toRgba=function(v,T,S,C=255){return(v<<24|T<<16|S<<8|C)>>>0},h.toColor=function(v,T,S,C){return{css:h.toCss(v,T,S,C),rgba:h.toRgba(v,T,S,C)}}})(g||(c.channels=g={})),(function(h){function v(T,S){return u=Math.round(255*S),[f,m,_]=d.toChannels(T.rgba),{css:g.toCss(f,m,_,u),rgba:g.toRgba(f,m,_,u)}}h.blend=function(T,S){if(u=(255&S.rgba)/255,u===1)return{css:S.css,rgba:S.rgba};const C=S.rgba>>24&255,y=S.rgba>>16&255,D=S.rgba>>8&255,$=T.rgba>>24&255,q=T.rgba>>16&255,V=T.rgba>>8&255;return f=$+Math.round((C-$)*u),m=q+Math.round((y-q)*u),_=V+Math.round((D-V)*u),{css:g.toCss(f,m,_),rgba:g.toRgba(f,m,_)}},h.isOpaque=function(T){return(255&T.rgba)==255},h.ensureContrastRatio=function(T,S,C){const y=d.ensureContrastRatio(T.rgba,S.rgba,C);if(y)return g.toColor(y>>24&255,y>>16&255,y>>8&255)},h.opaque=function(T){const S=(255|T.rgba)>>>0;return[f,m,_]=d.toChannels(S),{css:g.toCss(f,m,_),rgba:S}},h.opacity=v,h.multiplyOpacity=function(T,S){return u=255&T.rgba,v(T,u*S/255)},h.toColorRGB=function(T){return[T.rgba>>24&255,T.rgba>>16&255,T.rgba>>8&255]}})(w||(c.color=w={})),(function(h){let v,T;try{const S=document.createElement("canvas");S.width=1,S.height=1;const C=S.getContext("2d",{willReadFrequently:!0});C&&(v=C,v.globalCompositeOperation="copy",T=v.createLinearGradient(0,0,1,1))}catch{}h.toColor=function(S){if(S.match(/#[\da-f]{3,8}/i))switch(S.length){case 4:return f=parseInt(S.slice(1,2).repeat(2),16),m=parseInt(S.slice(2,3).repeat(2),16),_=parseInt(S.slice(3,4).repeat(2),16),g.toColor(f,m,_);case 5:return f=parseInt(S.slice(1,2).repeat(2),16),m=parseInt(S.slice(2,3).repeat(2),16),_=parseInt(S.slice(3,4).repeat(2),16),u=parseInt(S.slice(4,5).repeat(2),16),g.toColor(f,m,_,u);case 7:return{css:S,rgba:(parseInt(S.slice(1),16)<<8|255)>>>0};case 9:return{css:S,rgba:parseInt(S.slice(1),16)>>>0}}const C=S.match(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*(0|1|\d?\.(\d+))\s*)?\)/);if(C)return f=parseInt(C[1]),m=parseInt(C[2]),_=parseInt(C[3]),u=Math.round(255*(C[5]===void 0?1:parseFloat(C[5]))),g.toColor(f,m,_,u);if(!v||!T)throw new Error("css.toColor: Unsupported css format");if(v.fillStyle=T,v.fillStyle=S,typeof v.fillStyle!="string")throw new Error("css.toColor: Unsupported css format");if(v.fillRect(0,0,1,1),[f,m,_,u]=v.getImageData(0,0,1,1).data,u!==255)throw new Error("css.toColor: Unsupported css format");return{rgba:g.toRgba(f,m,_,u),css:S}}})(M||(c.css=M={})),(function(h){function v(T,S,C){const y=T/255,D=S/255,$=C/255;return .2126*(y<=.03928?y/12.92:Math.pow((y+.055)/1.055,2.4))+.7152*(D<=.03928?D/12.92:Math.pow((D+.055)/1.055,2.4))+.0722*($<=.03928?$/12.92:Math.pow(($+.055)/1.055,2.4))}h.relativeLuminance=function(T){return v(T>>16&255,T>>8&255,255&T)},h.relativeLuminance2=v})(b||(c.rgb=b={})),(function(h){function v(S,C,y){const D=S>>24&255,$=S>>16&255,q=S>>8&255;let V=C>>24&255,B=C>>16&255,G=C>>8&255,Q=o(b.relativeLuminance2(V,B,G),b.relativeLuminance2(D,$,q));for(;Q<y&&(V>0||B>0||G>0);)V-=Math.max(0,Math.ceil(.1*V)),B-=Math.max(0,Math.ceil(.1*B)),G-=Math.max(0,Math.ceil(.1*G)),Q=o(b.relativeLuminance2(V,B,G),b.relativeLuminance2(D,$,q));return(V<<24|B<<16|G<<8|255)>>>0}function T(S,C,y){const D=S>>24&255,$=S>>16&255,q=S>>8&255;let V=C>>24&255,B=C>>16&255,G=C>>8&255,Q=o(b.relativeLuminance2(V,B,G),b.relativeLuminance2(D,$,q));for(;Q<y&&(V<255||B<255||G<255);)V=Math.min(255,V+Math.ceil(.1*(255-V))),B=Math.min(255,B+Math.ceil(.1*(255-B))),G=Math.min(255,G+Math.ceil(.1*(255-G))),Q=o(b.relativeLuminance2(V,B,G),b.relativeLuminance2(D,$,q));return(V<<24|B<<16|G<<8|255)>>>0}h.blend=function(S,C){if(u=(255&C)/255,u===1)return C;const y=C>>24&255,D=C>>16&255,$=C>>8&255,q=S>>24&255,V=S>>16&255,B=S>>8&255;return f=q+Math.round((y-q)*u),m=V+Math.round((D-V)*u),_=B+Math.round(($-B)*u),g.toRgba(f,m,_)},h.ensureContrastRatio=function(S,C,y){const D=b.relativeLuminance(S>>8),$=b.relativeLuminance(C>>8);if(o(D,$)<y){if($<D){const B=v(S,C,y),G=o(D,b.relativeLuminance(B>>8));if(G<y){const Q=T(S,C,y);return G>o(D,b.relativeLuminance(Q>>8))?B:Q}return B}const q=T(S,C,y),V=o(D,b.relativeLuminance(q>>8));if(V<y){const B=v(S,C,y);return V>o(D,b.relativeLuminance(B>>8))?q:B}return q}},h.reduceLuminance=v,h.increaseLuminance=T,h.toChannels=function(S){return[S>>24&255,S>>16&255,S>>8&255,255&S]}})(d||(c.rgba=d={})),c.toPaddedHex=l,c.contrastRatio=o},8969:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CoreTerminal=void 0;const m=f(844),_=f(2585),u=f(4348),g=f(7866),w=f(744),M=f(7302),b=f(6975),d=f(8460),l=f(1753),o=f(1480),h=f(7994),v=f(9282),T=f(5435),S=f(5981),C=f(2660);let y=!1;class D extends m.Disposable{get onScroll(){return this._onScrollApi||(this._onScrollApi=this.register(new d.EventEmitter),this._onScroll.event((q=>{var V;(V=this._onScrollApi)==null||V.fire(q.position)}))),this._onScrollApi.event}get cols(){return this._bufferService.cols}get rows(){return this._bufferService.rows}get buffers(){return this._bufferService.buffers}get options(){return this.optionsService.options}set options(q){for(const V in q)this.optionsService.options[V]=q[V]}constructor(q){super(),this._windowsWrappingHeuristics=this.register(new m.MutableDisposable),this._onBinary=this.register(new d.EventEmitter),this.onBinary=this._onBinary.event,this._onData=this.register(new d.EventEmitter),this.onData=this._onData.event,this._onLineFeed=this.register(new d.EventEmitter),this.onLineFeed=this._onLineFeed.event,this._onResize=this.register(new d.EventEmitter),this.onResize=this._onResize.event,this._onWriteParsed=this.register(new d.EventEmitter),this.onWriteParsed=this._onWriteParsed.event,this._onScroll=this.register(new d.EventEmitter),this._instantiationService=new u.InstantiationService,this.optionsService=this.register(new M.OptionsService(q)),this._instantiationService.setService(_.IOptionsService,this.optionsService),this._bufferService=this.register(this._instantiationService.createInstance(w.BufferService)),this._instantiationService.setService(_.IBufferService,this._bufferService),this._logService=this.register(this._instantiationService.createInstance(g.LogService)),this._instantiationService.setService(_.ILogService,this._logService),this.coreService=this.register(this._instantiationService.createInstance(b.CoreService)),this._instantiationService.setService(_.ICoreService,this.coreService),this.coreMouseService=this.register(this._instantiationService.createInstance(l.CoreMouseService)),this._instantiationService.setService(_.ICoreMouseService,this.coreMouseService),this.unicodeService=this.register(this._instantiationService.createInstance(o.UnicodeService)),this._instantiationService.setService(_.IUnicodeService,this.unicodeService),this._charsetService=this._instantiationService.createInstance(h.CharsetService),this._instantiationService.setService(_.ICharsetService,this._charsetService),this._oscLinkService=this._instantiationService.createInstance(C.OscLinkService),this._instantiationService.setService(_.IOscLinkService,this._oscLinkService),this._inputHandler=this.register(new T.InputHandler(this._bufferService,this._charsetService,this.coreService,this._logService,this.optionsService,this._oscLinkService,this.coreMouseService,this.unicodeService)),this.register((0,d.forwardEvent)(this._inputHandler.onLineFeed,this._onLineFeed)),this.register(this._inputHandler),this.register((0,d.forwardEvent)(this._bufferService.onResize,this._onResize)),this.register((0,d.forwardEvent)(this.coreService.onData,this._onData)),this.register((0,d.forwardEvent)(this.coreService.onBinary,this._onBinary)),this.register(this.coreService.onRequestScrollToBottom((()=>this.scrollToBottom()))),this.register(this.coreService.onUserInput((()=>this._writeBuffer.handleUserInput()))),this.register(this.optionsService.onMultipleOptionChange(["windowsMode","windowsPty"],(()=>this._handleWindowsPtyOptionChange()))),this.register(this._bufferService.onScroll((V=>{this._onScroll.fire({position:this._bufferService.buffer.ydisp,source:0}),this._inputHandler.markRangeDirty(this._bufferService.buffer.scrollTop,this._bufferService.buffer.scrollBottom)}))),this.register(this._inputHandler.onScroll((V=>{this._onScroll.fire({position:this._bufferService.buffer.ydisp,source:0}),this._inputHandler.markRangeDirty(this._bufferService.buffer.scrollTop,this._bufferService.buffer.scrollBottom)}))),this._writeBuffer=this.register(new S.WriteBuffer(((V,B)=>this._inputHandler.parse(V,B)))),this.register((0,d.forwardEvent)(this._writeBuffer.onWriteParsed,this._onWriteParsed))}write(q,V){this._writeBuffer.write(q,V)}writeSync(q,V){this._logService.logLevel<=_.LogLevelEnum.WARN&&!y&&(this._logService.warn("writeSync is unreliable and will be removed soon."),y=!0),this._writeBuffer.writeSync(q,V)}input(q,V=!0){this.coreService.triggerDataEvent(q,V)}resize(q,V){isNaN(q)||isNaN(V)||(q=Math.max(q,w.MINIMUM_COLS),V=Math.max(V,w.MINIMUM_ROWS),this._bufferService.resize(q,V))}scroll(q,V=!1){this._bufferService.scroll(q,V)}scrollLines(q,V,B){this._bufferService.scrollLines(q,V,B)}scrollPages(q){this.scrollLines(q*(this.rows-1))}scrollToTop(){this.scrollLines(-this._bufferService.buffer.ydisp)}scrollToBottom(){this.scrollLines(this._bufferService.buffer.ybase-this._bufferService.buffer.ydisp)}scrollToLine(q){const V=q-this._bufferService.buffer.ydisp;V!==0&&this.scrollLines(V)}registerEscHandler(q,V){return this._inputHandler.registerEscHandler(q,V)}registerDcsHandler(q,V){return this._inputHandler.registerDcsHandler(q,V)}registerCsiHandler(q,V){return this._inputHandler.registerCsiHandler(q,V)}registerOscHandler(q,V){return this._inputHandler.registerOscHandler(q,V)}_setup(){this._handleWindowsPtyOptionChange()}reset(){this._inputHandler.reset(),this._bufferService.reset(),this._charsetService.reset(),this.coreService.reset(),this.coreMouseService.reset()}_handleWindowsPtyOptionChange(){let q=!1;const V=this.optionsService.rawOptions.windowsPty;V&&V.buildNumber!==void 0&&V.buildNumber!==void 0?q=V.backend==="conpty"&&V.buildNumber<21376:this.optionsService.rawOptions.windowsMode&&(q=!0),q?this._enableWindowsWrappingHeuristics():this._windowsWrappingHeuristics.clear()}_enableWindowsWrappingHeuristics(){if(!this._windowsWrappingHeuristics.value){const q=[];q.push(this.onLineFeed(v.updateWindowsModeWrappedState.bind(null,this._bufferService))),q.push(this.registerCsiHandler({final:"H"},(()=>((0,v.updateWindowsModeWrappedState)(this._bufferService),!1)))),this._windowsWrappingHeuristics.value=(0,m.toDisposable)((()=>{for(const V of q)V.dispose()}))}}}c.CoreTerminal=D},8460:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.runAndSubscribe=c.forwardEvent=c.EventEmitter=void 0,c.EventEmitter=class{constructor(){this._listeners=[],this._disposed=!1}get event(){return this._event||(this._event=f=>(this._listeners.push(f),{dispose:()=>{if(!this._disposed){for(let m=0;m<this._listeners.length;m++)if(this._listeners[m]===f)return void this._listeners.splice(m,1)}}})),this._event}fire(f,m){const _=[];for(let u=0;u<this._listeners.length;u++)_.push(this._listeners[u]);for(let u=0;u<_.length;u++)_[u].call(void 0,f,m)}dispose(){this.clearListeners(),this._disposed=!0}clearListeners(){this._listeners&&(this._listeners.length=0)}},c.forwardEvent=function(f,m){return f((_=>m.fire(_)))},c.runAndSubscribe=function(f,m){return m(void 0),f((_=>m(_)))}},5435:function(z,c,f){var m=this&&this.__decorate||function(K,k,L,F){var X,ie=arguments.length,H=ie<3?k:F===null?F=Object.getOwnPropertyDescriptor(k,L):F;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")H=Reflect.decorate(K,k,L,F);else for(var J=K.length-1;J>=0;J--)(X=K[J])&&(H=(ie<3?X(H):ie>3?X(k,L,H):X(k,L))||H);return ie>3&&H&&Object.defineProperty(k,L,H),H},_=this&&this.__param||function(K,k){return function(L,F){k(L,F,K)}};Object.defineProperty(c,"__esModule",{value:!0}),c.InputHandler=c.WindowsOptionsReportType=void 0;const u=f(2584),g=f(7116),w=f(2015),M=f(844),b=f(482),d=f(8437),l=f(8460),o=f(643),h=f(511),v=f(3734),T=f(2585),S=f(1480),C=f(6242),y=f(6351),D=f(5941),$={"(":0,")":1,"*":2,"+":3,"-":1,".":2},q=131072;function V(K,k){if(K>24)return k.setWinLines||!1;switch(K){case 1:return!!k.restoreWin;case 2:return!!k.minimizeWin;case 3:return!!k.setWinPosition;case 4:return!!k.setWinSizePixels;case 5:return!!k.raiseWin;case 6:return!!k.lowerWin;case 7:return!!k.refreshWin;case 8:return!!k.setWinSizeChars;case 9:return!!k.maximizeWin;case 10:return!!k.fullscreenWin;case 11:return!!k.getWinState;case 13:return!!k.getWinPosition;case 14:return!!k.getWinSizePixels;case 15:return!!k.getScreenSizePixels;case 16:return!!k.getCellSizePixels;case 18:return!!k.getWinSizeChars;case 19:return!!k.getScreenSizeChars;case 20:return!!k.getIconTitle;case 21:return!!k.getWinTitle;case 22:return!!k.pushTitle;case 23:return!!k.popTitle;case 24:return!!k.setWinLines}return!1}var B;(function(K){K[K.GET_WIN_SIZE_PIXELS=0]="GET_WIN_SIZE_PIXELS",K[K.GET_CELL_SIZE_PIXELS=1]="GET_CELL_SIZE_PIXELS"})(B||(c.WindowsOptionsReportType=B={}));let G=0;class Q extends M.Disposable{getAttrData(){return this._curAttrData}constructor(k,L,F,X,ie,H,J,Y,P=new w.EscapeSequenceParser){super(),this._bufferService=k,this._charsetService=L,this._coreService=F,this._logService=X,this._optionsService=ie,this._oscLinkService=H,this._coreMouseService=J,this._unicodeService=Y,this._parser=P,this._parseBuffer=new Uint32Array(4096),this._stringDecoder=new b.StringToUtf32,this._utf8Decoder=new b.Utf8ToUtf32,this._workCell=new h.CellData,this._windowTitle="",this._iconName="",this._windowTitleStack=[],this._iconNameStack=[],this._curAttrData=d.DEFAULT_ATTR_DATA.clone(),this._eraseAttrDataInternal=d.DEFAULT_ATTR_DATA.clone(),this._onRequestBell=this.register(new l.EventEmitter),this.onRequestBell=this._onRequestBell.event,this._onRequestRefreshRows=this.register(new l.EventEmitter),this.onRequestRefreshRows=this._onRequestRefreshRows.event,this._onRequestReset=this.register(new l.EventEmitter),this.onRequestReset=this._onRequestReset.event,this._onRequestSendFocus=this.register(new l.EventEmitter),this.onRequestSendFocus=this._onRequestSendFocus.event,this._onRequestSyncScrollBar=this.register(new l.EventEmitter),this.onRequestSyncScrollBar=this._onRequestSyncScrollBar.event,this._onRequestWindowsOptionsReport=this.register(new l.EventEmitter),this.onRequestWindowsOptionsReport=this._onRequestWindowsOptionsReport.event,this._onA11yChar=this.register(new l.EventEmitter),this.onA11yChar=this._onA11yChar.event,this._onA11yTab=this.register(new l.EventEmitter),this.onA11yTab=this._onA11yTab.event,this._onCursorMove=this.register(new l.EventEmitter),this.onCursorMove=this._onCursorMove.event,this._onLineFeed=this.register(new l.EventEmitter),this.onLineFeed=this._onLineFeed.event,this._onScroll=this.register(new l.EventEmitter),this.onScroll=this._onScroll.event,this._onTitleChange=this.register(new l.EventEmitter),this.onTitleChange=this._onTitleChange.event,this._onColor=this.register(new l.EventEmitter),this.onColor=this._onColor.event,this._parseStack={paused:!1,cursorStartX:0,cursorStartY:0,decodedLength:0,position:0},this._specialColors=[256,257,258],this.register(this._parser),this._dirtyRowTracker=new te(this._bufferService),this._activeBuffer=this._bufferService.buffer,this.register(this._bufferService.buffers.onBufferActivate((N=>this._activeBuffer=N.activeBuffer))),this._parser.setCsiHandlerFallback(((N,ce)=>{this._logService.debug("Unknown CSI code: ",{identifier:this._parser.identToString(N),params:ce.toArray()})})),this._parser.setEscHandlerFallback((N=>{this._logService.debug("Unknown ESC code: ",{identifier:this._parser.identToString(N)})})),this._parser.setExecuteHandlerFallback((N=>{this._logService.debug("Unknown EXECUTE code: ",{code:N})})),this._parser.setOscHandlerFallback(((N,ce,Z)=>{this._logService.debug("Unknown OSC code: ",{identifier:N,action:ce,data:Z})})),this._parser.setDcsHandlerFallback(((N,ce,Z)=>{ce==="HOOK"&&(Z=Z.toArray()),this._logService.debug("Unknown DCS code: ",{identifier:this._parser.identToString(N),action:ce,payload:Z})})),this._parser.setPrintHandler(((N,ce,Z)=>this.print(N,ce,Z))),this._parser.registerCsiHandler({final:"@"},(N=>this.insertChars(N))),this._parser.registerCsiHandler({intermediates:" ",final:"@"},(N=>this.scrollLeft(N))),this._parser.registerCsiHandler({final:"A"},(N=>this.cursorUp(N))),this._parser.registerCsiHandler({intermediates:" ",final:"A"},(N=>this.scrollRight(N))),this._parser.registerCsiHandler({final:"B"},(N=>this.cursorDown(N))),this._parser.registerCsiHandler({final:"C"},(N=>this.cursorForward(N))),this._parser.registerCsiHandler({final:"D"},(N=>this.cursorBackward(N))),this._parser.registerCsiHandler({final:"E"},(N=>this.cursorNextLine(N))),this._parser.registerCsiHandler({final:"F"},(N=>this.cursorPrecedingLine(N))),this._parser.registerCsiHandler({final:"G"},(N=>this.cursorCharAbsolute(N))),this._parser.registerCsiHandler({final:"H"},(N=>this.cursorPosition(N))),this._parser.registerCsiHandler({final:"I"},(N=>this.cursorForwardTab(N))),this._parser.registerCsiHandler({final:"J"},(N=>this.eraseInDisplay(N,!1))),this._parser.registerCsiHandler({prefix:"?",final:"J"},(N=>this.eraseInDisplay(N,!0))),this._parser.registerCsiHandler({final:"K"},(N=>this.eraseInLine(N,!1))),this._parser.registerCsiHandler({prefix:"?",final:"K"},(N=>this.eraseInLine(N,!0))),this._parser.registerCsiHandler({final:"L"},(N=>this.insertLines(N))),this._parser.registerCsiHandler({final:"M"},(N=>this.deleteLines(N))),this._parser.registerCsiHandler({final:"P"},(N=>this.deleteChars(N))),this._parser.registerCsiHandler({final:"S"},(N=>this.scrollUp(N))),this._parser.registerCsiHandler({final:"T"},(N=>this.scrollDown(N))),this._parser.registerCsiHandler({final:"X"},(N=>this.eraseChars(N))),this._parser.registerCsiHandler({final:"Z"},(N=>this.cursorBackwardTab(N))),this._parser.registerCsiHandler({final:"`"},(N=>this.charPosAbsolute(N))),this._parser.registerCsiHandler({final:"a"},(N=>this.hPositionRelative(N))),this._parser.registerCsiHandler({final:"b"},(N=>this.repeatPrecedingCharacter(N))),this._parser.registerCsiHandler({final:"c"},(N=>this.sendDeviceAttributesPrimary(N))),this._parser.registerCsiHandler({prefix:">",final:"c"},(N=>this.sendDeviceAttributesSecondary(N))),this._parser.registerCsiHandler({final:"d"},(N=>this.linePosAbsolute(N))),this._parser.registerCsiHandler({final:"e"},(N=>this.vPositionRelative(N))),this._parser.registerCsiHandler({final:"f"},(N=>this.hVPosition(N))),this._parser.registerCsiHandler({final:"g"},(N=>this.tabClear(N))),this._parser.registerCsiHandler({final:"h"},(N=>this.setMode(N))),this._parser.registerCsiHandler({prefix:"?",final:"h"},(N=>this.setModePrivate(N))),this._parser.registerCsiHandler({final:"l"},(N=>this.resetMode(N))),this._parser.registerCsiHandler({prefix:"?",final:"l"},(N=>this.resetModePrivate(N))),this._parser.registerCsiHandler({final:"m"},(N=>this.charAttributes(N))),this._parser.registerCsiHandler({final:"n"},(N=>this.deviceStatus(N))),this._parser.registerCsiHandler({prefix:"?",final:"n"},(N=>this.deviceStatusPrivate(N))),this._parser.registerCsiHandler({intermediates:"!",final:"p"},(N=>this.softReset(N))),this._parser.registerCsiHandler({intermediates:" ",final:"q"},(N=>this.setCursorStyle(N))),this._parser.registerCsiHandler({final:"r"},(N=>this.setScrollRegion(N))),this._parser.registerCsiHandler({final:"s"},(N=>this.saveCursor(N))),this._parser.registerCsiHandler({final:"t"},(N=>this.windowOptions(N))),this._parser.registerCsiHandler({final:"u"},(N=>this.restoreCursor(N))),this._parser.registerCsiHandler({intermediates:"'",final:"}"},(N=>this.insertColumns(N))),this._parser.registerCsiHandler({intermediates:"'",final:"~"},(N=>this.deleteColumns(N))),this._parser.registerCsiHandler({intermediates:'"',final:"q"},(N=>this.selectProtected(N))),this._parser.registerCsiHandler({intermediates:"$",final:"p"},(N=>this.requestMode(N,!0))),this._parser.registerCsiHandler({prefix:"?",intermediates:"$",final:"p"},(N=>this.requestMode(N,!1))),this._parser.setExecuteHandler(u.C0.BEL,(()=>this.bell())),this._parser.setExecuteHandler(u.C0.LF,(()=>this.lineFeed())),this._parser.setExecuteHandler(u.C0.VT,(()=>this.lineFeed())),this._parser.setExecuteHandler(u.C0.FF,(()=>this.lineFeed())),this._parser.setExecuteHandler(u.C0.CR,(()=>this.carriageReturn())),this._parser.setExecuteHandler(u.C0.BS,(()=>this.backspace())),this._parser.setExecuteHandler(u.C0.HT,(()=>this.tab())),this._parser.setExecuteHandler(u.C0.SO,(()=>this.shiftOut())),this._parser.setExecuteHandler(u.C0.SI,(()=>this.shiftIn())),this._parser.setExecuteHandler(u.C1.IND,(()=>this.index())),this._parser.setExecuteHandler(u.C1.NEL,(()=>this.nextLine())),this._parser.setExecuteHandler(u.C1.HTS,(()=>this.tabSet())),this._parser.registerOscHandler(0,new C.OscHandler((N=>(this.setTitle(N),this.setIconName(N),!0)))),this._parser.registerOscHandler(1,new C.OscHandler((N=>this.setIconName(N)))),this._parser.registerOscHandler(2,new C.OscHandler((N=>this.setTitle(N)))),this._parser.registerOscHandler(4,new C.OscHandler((N=>this.setOrReportIndexedColor(N)))),this._parser.registerOscHandler(8,new C.OscHandler((N=>this.setHyperlink(N)))),this._parser.registerOscHandler(10,new C.OscHandler((N=>this.setOrReportFgColor(N)))),this._parser.registerOscHandler(11,new C.OscHandler((N=>this.setOrReportBgColor(N)))),this._parser.registerOscHandler(12,new C.OscHandler((N=>this.setOrReportCursorColor(N)))),this._parser.registerOscHandler(104,new C.OscHandler((N=>this.restoreIndexedColor(N)))),this._parser.registerOscHandler(110,new C.OscHandler((N=>this.restoreFgColor(N)))),this._parser.registerOscHandler(111,new C.OscHandler((N=>this.restoreBgColor(N)))),this._parser.registerOscHandler(112,new C.OscHandler((N=>this.restoreCursorColor(N)))),this._parser.registerEscHandler({final:"7"},(()=>this.saveCursor())),this._parser.registerEscHandler({final:"8"},(()=>this.restoreCursor())),this._parser.registerEscHandler({final:"D"},(()=>this.index())),this._parser.registerEscHandler({final:"E"},(()=>this.nextLine())),this._parser.registerEscHandler({final:"H"},(()=>this.tabSet())),this._parser.registerEscHandler({final:"M"},(()=>this.reverseIndex())),this._parser.registerEscHandler({final:"="},(()=>this.keypadApplicationMode())),this._parser.registerEscHandler({final:">"},(()=>this.keypadNumericMode())),this._parser.registerEscHandler({final:"c"},(()=>this.fullReset())),this._parser.registerEscHandler({final:"n"},(()=>this.setgLevel(2))),this._parser.registerEscHandler({final:"o"},(()=>this.setgLevel(3))),this._parser.registerEscHandler({final:"|"},(()=>this.setgLevel(3))),this._parser.registerEscHandler({final:"}"},(()=>this.setgLevel(2))),this._parser.registerEscHandler({final:"~"},(()=>this.setgLevel(1))),this._parser.registerEscHandler({intermediates:"%",final:"@"},(()=>this.selectDefaultCharset())),this._parser.registerEscHandler({intermediates:"%",final:"G"},(()=>this.selectDefaultCharset()));for(const N in g.CHARSETS)this._parser.registerEscHandler({intermediates:"(",final:N},(()=>this.selectCharset("("+N))),this._parser.registerEscHandler({intermediates:")",final:N},(()=>this.selectCharset(")"+N))),this._parser.registerEscHandler({intermediates:"*",final:N},(()=>this.selectCharset("*"+N))),this._parser.registerEscHandler({intermediates:"+",final:N},(()=>this.selectCharset("+"+N))),this._parser.registerEscHandler({intermediates:"-",final:N},(()=>this.selectCharset("-"+N))),this._parser.registerEscHandler({intermediates:".",final:N},(()=>this.selectCharset("."+N))),this._parser.registerEscHandler({intermediates:"/",final:N},(()=>this.selectCharset("/"+N)));this._parser.registerEscHandler({intermediates:"#",final:"8"},(()=>this.screenAlignmentPattern())),this._parser.setErrorHandler((N=>(this._logService.error("Parsing error: ",N),N))),this._parser.registerDcsHandler({intermediates:"$",final:"q"},new y.DcsHandler(((N,ce)=>this.requestStatusString(N,ce))))}_preserveStack(k,L,F,X){this._parseStack.paused=!0,this._parseStack.cursorStartX=k,this._parseStack.cursorStartY=L,this._parseStack.decodedLength=F,this._parseStack.position=X}_logSlowResolvingAsync(k){this._logService.logLevel<=T.LogLevelEnum.WARN&&Promise.race([k,new Promise(((L,F)=>setTimeout((()=>F("#SLOW_TIMEOUT")),5e3)))]).catch((L=>{if(L!=="#SLOW_TIMEOUT")throw L;console.warn("async parser handler taking longer than 5000 ms")}))}_getCurrentLinkId(){return this._curAttrData.extended.urlId}parse(k,L){let F,X=this._activeBuffer.x,ie=this._activeBuffer.y,H=0;const J=this._parseStack.paused;if(J){if(F=this._parser.parse(this._parseBuffer,this._parseStack.decodedLength,L))return this._logSlowResolvingAsync(F),F;X=this._parseStack.cursorStartX,ie=this._parseStack.cursorStartY,this._parseStack.paused=!1,k.length>q&&(H=this._parseStack.position+q)}if(this._logService.logLevel<=T.LogLevelEnum.DEBUG&&this._logService.debug("parsing data"+(typeof k=="string"?` "${k}"`:` "${Array.prototype.map.call(k,(N=>String.fromCharCode(N))).join("")}"`),typeof k=="string"?k.split("").map((N=>N.charCodeAt(0))):k),this._parseBuffer.length<k.length&&this._parseBuffer.length<q&&(this._parseBuffer=new Uint32Array(Math.min(k.length,q))),J||this._dirtyRowTracker.clearRange(),k.length>q)for(let N=H;N<k.length;N+=q){const ce=N+q<k.length?N+q:k.length,Z=typeof k=="string"?this._stringDecoder.decode(k.substring(N,ce),this._parseBuffer):this._utf8Decoder.decode(k.subarray(N,ce),this._parseBuffer);if(F=this._parser.parse(this._parseBuffer,Z))return this._preserveStack(X,ie,Z,N),this._logSlowResolvingAsync(F),F}else if(!J){const N=typeof k=="string"?this._stringDecoder.decode(k,this._parseBuffer):this._utf8Decoder.decode(k,this._parseBuffer);if(F=this._parser.parse(this._parseBuffer,N))return this._preserveStack(X,ie,N,0),this._logSlowResolvingAsync(F),F}this._activeBuffer.x===X&&this._activeBuffer.y===ie||this._onCursorMove.fire();const Y=this._dirtyRowTracker.end+(this._bufferService.buffer.ybase-this._bufferService.buffer.ydisp),P=this._dirtyRowTracker.start+(this._bufferService.buffer.ybase-this._bufferService.buffer.ydisp);P<this._bufferService.rows&&this._onRequestRefreshRows.fire(Math.min(P,this._bufferService.rows-1),Math.min(Y,this._bufferService.rows-1))}print(k,L,F){let X,ie;const H=this._charsetService.charset,J=this._optionsService.rawOptions.screenReaderMode,Y=this._bufferService.cols,P=this._coreService.decPrivateModes.wraparound,N=this._coreService.modes.insertMode,ce=this._curAttrData;let Z=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);this._dirtyRowTracker.markDirty(this._activeBuffer.y),this._activeBuffer.x&&F-L>0&&Z.getWidth(this._activeBuffer.x-1)===2&&Z.setCellFromCodepoint(this._activeBuffer.x-1,0,1,ce);let se=this._parser.precedingJoinState;for(let fe=L;fe<F;++fe){if(X=k[fe],X<127&&H){const be=H[String.fromCharCode(X)];be&&(X=be.charCodeAt(0))}const W=this._unicodeService.charProperties(X,se);ie=S.UnicodeService.extractWidth(W);const ne=S.UnicodeService.extractShouldJoin(W),ae=ne?S.UnicodeService.extractWidth(se):0;if(se=W,J&&this._onA11yChar.fire((0,b.stringFromCodePoint)(X)),this._getCurrentLinkId()&&this._oscLinkService.addLineToLink(this._getCurrentLinkId(),this._activeBuffer.ybase+this._activeBuffer.y),this._activeBuffer.x+ie-ae>Y){if(P){const be=Z;let ve=this._activeBuffer.x-ae;for(this._activeBuffer.x=ae,this._activeBuffer.y++,this._activeBuffer.y===this._activeBuffer.scrollBottom+1?(this._activeBuffer.y--,this._bufferService.scroll(this._eraseAttrData(),!0)):(this._activeBuffer.y>=this._bufferService.rows&&(this._activeBuffer.y=this._bufferService.rows-1),this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y).isWrapped=!0),Z=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y),ae>0&&Z instanceof d.BufferLine&&Z.copyCellsFrom(be,ve,0,ae,!1);ve<Y;)be.setCellFromCodepoint(ve++,0,1,ce)}else if(this._activeBuffer.x=Y-1,ie===2)continue}if(ne&&this._activeBuffer.x){const be=Z.getWidth(this._activeBuffer.x-1)?1:2;Z.addCodepointToCell(this._activeBuffer.x-be,X,ie);for(let ve=ie-ae;--ve>=0;)Z.setCellFromCodepoint(this._activeBuffer.x++,0,0,ce)}else if(N&&(Z.insertCells(this._activeBuffer.x,ie-ae,this._activeBuffer.getNullCell(ce)),Z.getWidth(Y-1)===2&&Z.setCellFromCodepoint(Y-1,o.NULL_CELL_CODE,o.NULL_CELL_WIDTH,ce)),Z.setCellFromCodepoint(this._activeBuffer.x++,X,ie,ce),ie>0)for(;--ie;)Z.setCellFromCodepoint(this._activeBuffer.x++,0,0,ce)}this._parser.precedingJoinState=se,this._activeBuffer.x<Y&&F-L>0&&Z.getWidth(this._activeBuffer.x)===0&&!Z.hasContent(this._activeBuffer.x)&&Z.setCellFromCodepoint(this._activeBuffer.x,0,1,ce),this._dirtyRowTracker.markDirty(this._activeBuffer.y)}registerCsiHandler(k,L){return k.final!=="t"||k.prefix||k.intermediates?this._parser.registerCsiHandler(k,L):this._parser.registerCsiHandler(k,(F=>!V(F.params[0],this._optionsService.rawOptions.windowOptions)||L(F)))}registerDcsHandler(k,L){return this._parser.registerDcsHandler(k,new y.DcsHandler(L))}registerEscHandler(k,L){return this._parser.registerEscHandler(k,L)}registerOscHandler(k,L){return this._parser.registerOscHandler(k,new C.OscHandler(L))}bell(){return this._onRequestBell.fire(),!0}lineFeed(){return this._dirtyRowTracker.markDirty(this._activeBuffer.y),this._optionsService.rawOptions.convertEol&&(this._activeBuffer.x=0),this._activeBuffer.y++,this._activeBuffer.y===this._activeBuffer.scrollBottom+1?(this._activeBuffer.y--,this._bufferService.scroll(this._eraseAttrData())):this._activeBuffer.y>=this._bufferService.rows?this._activeBuffer.y=this._bufferService.rows-1:this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y).isWrapped=!1,this._activeBuffer.x>=this._bufferService.cols&&this._activeBuffer.x--,this._dirtyRowTracker.markDirty(this._activeBuffer.y),this._onLineFeed.fire(),!0}carriageReturn(){return this._activeBuffer.x=0,!0}backspace(){var k;if(!this._coreService.decPrivateModes.reverseWraparound)return this._restrictCursor(),this._activeBuffer.x>0&&this._activeBuffer.x--,!0;if(this._restrictCursor(this._bufferService.cols),this._activeBuffer.x>0)this._activeBuffer.x--;else if(this._activeBuffer.x===0&&this._activeBuffer.y>this._activeBuffer.scrollTop&&this._activeBuffer.y<=this._activeBuffer.scrollBottom&&((k=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y))!=null&&k.isWrapped)){this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y).isWrapped=!1,this._activeBuffer.y--,this._activeBuffer.x=this._bufferService.cols-1;const L=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);L.hasWidth(this._activeBuffer.x)&&!L.hasContent(this._activeBuffer.x)&&this._activeBuffer.x--}return this._restrictCursor(),!0}tab(){if(this._activeBuffer.x>=this._bufferService.cols)return!0;const k=this._activeBuffer.x;return this._activeBuffer.x=this._activeBuffer.nextStop(),this._optionsService.rawOptions.screenReaderMode&&this._onA11yTab.fire(this._activeBuffer.x-k),!0}shiftOut(){return this._charsetService.setgLevel(1),!0}shiftIn(){return this._charsetService.setgLevel(0),!0}_restrictCursor(k=this._bufferService.cols-1){this._activeBuffer.x=Math.min(k,Math.max(0,this._activeBuffer.x)),this._activeBuffer.y=this._coreService.decPrivateModes.origin?Math.min(this._activeBuffer.scrollBottom,Math.max(this._activeBuffer.scrollTop,this._activeBuffer.y)):Math.min(this._bufferService.rows-1,Math.max(0,this._activeBuffer.y)),this._dirtyRowTracker.markDirty(this._activeBuffer.y)}_setCursor(k,L){this._dirtyRowTracker.markDirty(this._activeBuffer.y),this._coreService.decPrivateModes.origin?(this._activeBuffer.x=k,this._activeBuffer.y=this._activeBuffer.scrollTop+L):(this._activeBuffer.x=k,this._activeBuffer.y=L),this._restrictCursor(),this._dirtyRowTracker.markDirty(this._activeBuffer.y)}_moveCursor(k,L){this._restrictCursor(),this._setCursor(this._activeBuffer.x+k,this._activeBuffer.y+L)}cursorUp(k){const L=this._activeBuffer.y-this._activeBuffer.scrollTop;return L>=0?this._moveCursor(0,-Math.min(L,k.params[0]||1)):this._moveCursor(0,-(k.params[0]||1)),!0}cursorDown(k){const L=this._activeBuffer.scrollBottom-this._activeBuffer.y;return L>=0?this._moveCursor(0,Math.min(L,k.params[0]||1)):this._moveCursor(0,k.params[0]||1),!0}cursorForward(k){return this._moveCursor(k.params[0]||1,0),!0}cursorBackward(k){return this._moveCursor(-(k.params[0]||1),0),!0}cursorNextLine(k){return this.cursorDown(k),this._activeBuffer.x=0,!0}cursorPrecedingLine(k){return this.cursorUp(k),this._activeBuffer.x=0,!0}cursorCharAbsolute(k){return this._setCursor((k.params[0]||1)-1,this._activeBuffer.y),!0}cursorPosition(k){return this._setCursor(k.length>=2?(k.params[1]||1)-1:0,(k.params[0]||1)-1),!0}charPosAbsolute(k){return this._setCursor((k.params[0]||1)-1,this._activeBuffer.y),!0}hPositionRelative(k){return this._moveCursor(k.params[0]||1,0),!0}linePosAbsolute(k){return this._setCursor(this._activeBuffer.x,(k.params[0]||1)-1),!0}vPositionRelative(k){return this._moveCursor(0,k.params[0]||1),!0}hVPosition(k){return this.cursorPosition(k),!0}tabClear(k){const L=k.params[0];return L===0?delete this._activeBuffer.tabs[this._activeBuffer.x]:L===3&&(this._activeBuffer.tabs={}),!0}cursorForwardTab(k){if(this._activeBuffer.x>=this._bufferService.cols)return!0;let L=k.params[0]||1;for(;L--;)this._activeBuffer.x=this._activeBuffer.nextStop();return!0}cursorBackwardTab(k){if(this._activeBuffer.x>=this._bufferService.cols)return!0;let L=k.params[0]||1;for(;L--;)this._activeBuffer.x=this._activeBuffer.prevStop();return!0}selectProtected(k){const L=k.params[0];return L===1&&(this._curAttrData.bg|=536870912),L!==2&&L!==0||(this._curAttrData.bg&=-536870913),!0}_eraseInBufferLine(k,L,F,X=!1,ie=!1){const H=this._activeBuffer.lines.get(this._activeBuffer.ybase+k);H.replaceCells(L,F,this._activeBuffer.getNullCell(this._eraseAttrData()),ie),X&&(H.isWrapped=!1)}_resetBufferLine(k,L=!1){const F=this._activeBuffer.lines.get(this._activeBuffer.ybase+k);F&&(F.fill(this._activeBuffer.getNullCell(this._eraseAttrData()),L),this._bufferService.buffer.clearMarkers(this._activeBuffer.ybase+k),F.isWrapped=!1)}eraseInDisplay(k,L=!1){let F;switch(this._restrictCursor(this._bufferService.cols),k.params[0]){case 0:for(F=this._activeBuffer.y,this._dirtyRowTracker.markDirty(F),this._eraseInBufferLine(F++,this._activeBuffer.x,this._bufferService.cols,this._activeBuffer.x===0,L);F<this._bufferService.rows;F++)this._resetBufferLine(F,L);this._dirtyRowTracker.markDirty(F);break;case 1:for(F=this._activeBuffer.y,this._dirtyRowTracker.markDirty(F),this._eraseInBufferLine(F,0,this._activeBuffer.x+1,!0,L),this._activeBuffer.x+1>=this._bufferService.cols&&(this._activeBuffer.lines.get(F+1).isWrapped=!1);F--;)this._resetBufferLine(F,L);this._dirtyRowTracker.markDirty(0);break;case 2:for(F=this._bufferService.rows,this._dirtyRowTracker.markDirty(F-1);F--;)this._resetBufferLine(F,L);this._dirtyRowTracker.markDirty(0);break;case 3:const X=this._activeBuffer.lines.length-this._bufferService.rows;X>0&&(this._activeBuffer.lines.trimStart(X),this._activeBuffer.ybase=Math.max(this._activeBuffer.ybase-X,0),this._activeBuffer.ydisp=Math.max(this._activeBuffer.ydisp-X,0),this._onScroll.fire(0))}return!0}eraseInLine(k,L=!1){switch(this._restrictCursor(this._bufferService.cols),k.params[0]){case 0:this._eraseInBufferLine(this._activeBuffer.y,this._activeBuffer.x,this._bufferService.cols,this._activeBuffer.x===0,L);break;case 1:this._eraseInBufferLine(this._activeBuffer.y,0,this._activeBuffer.x+1,!1,L);break;case 2:this._eraseInBufferLine(this._activeBuffer.y,0,this._bufferService.cols,!0,L)}return this._dirtyRowTracker.markDirty(this._activeBuffer.y),!0}insertLines(k){this._restrictCursor();let L=k.params[0]||1;if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const F=this._activeBuffer.ybase+this._activeBuffer.y,X=this._bufferService.rows-1-this._activeBuffer.scrollBottom,ie=this._bufferService.rows-1+this._activeBuffer.ybase-X+1;for(;L--;)this._activeBuffer.lines.splice(ie-1,1),this._activeBuffer.lines.splice(F,0,this._activeBuffer.getBlankLine(this._eraseAttrData()));return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y,this._activeBuffer.scrollBottom),this._activeBuffer.x=0,!0}deleteLines(k){this._restrictCursor();let L=k.params[0]||1;if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const F=this._activeBuffer.ybase+this._activeBuffer.y;let X;for(X=this._bufferService.rows-1-this._activeBuffer.scrollBottom,X=this._bufferService.rows-1+this._activeBuffer.ybase-X;L--;)this._activeBuffer.lines.splice(F,1),this._activeBuffer.lines.splice(X,0,this._activeBuffer.getBlankLine(this._eraseAttrData()));return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y,this._activeBuffer.scrollBottom),this._activeBuffer.x=0,!0}insertChars(k){this._restrictCursor();const L=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);return L&&(L.insertCells(this._activeBuffer.x,k.params[0]||1,this._activeBuffer.getNullCell(this._eraseAttrData())),this._dirtyRowTracker.markDirty(this._activeBuffer.y)),!0}deleteChars(k){this._restrictCursor();const L=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);return L&&(L.deleteCells(this._activeBuffer.x,k.params[0]||1,this._activeBuffer.getNullCell(this._eraseAttrData())),this._dirtyRowTracker.markDirty(this._activeBuffer.y)),!0}scrollUp(k){let L=k.params[0]||1;for(;L--;)this._activeBuffer.lines.splice(this._activeBuffer.ybase+this._activeBuffer.scrollTop,1),this._activeBuffer.lines.splice(this._activeBuffer.ybase+this._activeBuffer.scrollBottom,0,this._activeBuffer.getBlankLine(this._eraseAttrData()));return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}scrollDown(k){let L=k.params[0]||1;for(;L--;)this._activeBuffer.lines.splice(this._activeBuffer.ybase+this._activeBuffer.scrollBottom,1),this._activeBuffer.lines.splice(this._activeBuffer.ybase+this._activeBuffer.scrollTop,0,this._activeBuffer.getBlankLine(d.DEFAULT_ATTR_DATA));return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}scrollLeft(k){if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const L=k.params[0]||1;for(let F=this._activeBuffer.scrollTop;F<=this._activeBuffer.scrollBottom;++F){const X=this._activeBuffer.lines.get(this._activeBuffer.ybase+F);X.deleteCells(0,L,this._activeBuffer.getNullCell(this._eraseAttrData())),X.isWrapped=!1}return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}scrollRight(k){if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const L=k.params[0]||1;for(let F=this._activeBuffer.scrollTop;F<=this._activeBuffer.scrollBottom;++F){const X=this._activeBuffer.lines.get(this._activeBuffer.ybase+F);X.insertCells(0,L,this._activeBuffer.getNullCell(this._eraseAttrData())),X.isWrapped=!1}return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}insertColumns(k){if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const L=k.params[0]||1;for(let F=this._activeBuffer.scrollTop;F<=this._activeBuffer.scrollBottom;++F){const X=this._activeBuffer.lines.get(this._activeBuffer.ybase+F);X.insertCells(this._activeBuffer.x,L,this._activeBuffer.getNullCell(this._eraseAttrData())),X.isWrapped=!1}return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}deleteColumns(k){if(this._activeBuffer.y>this._activeBuffer.scrollBottom||this._activeBuffer.y<this._activeBuffer.scrollTop)return!0;const L=k.params[0]||1;for(let F=this._activeBuffer.scrollTop;F<=this._activeBuffer.scrollBottom;++F){const X=this._activeBuffer.lines.get(this._activeBuffer.ybase+F);X.deleteCells(this._activeBuffer.x,L,this._activeBuffer.getNullCell(this._eraseAttrData())),X.isWrapped=!1}return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom),!0}eraseChars(k){this._restrictCursor();const L=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y);return L&&(L.replaceCells(this._activeBuffer.x,this._activeBuffer.x+(k.params[0]||1),this._activeBuffer.getNullCell(this._eraseAttrData())),this._dirtyRowTracker.markDirty(this._activeBuffer.y)),!0}repeatPrecedingCharacter(k){const L=this._parser.precedingJoinState;if(!L)return!0;const F=k.params[0]||1,X=S.UnicodeService.extractWidth(L),ie=this._activeBuffer.x-X,H=this._activeBuffer.lines.get(this._activeBuffer.ybase+this._activeBuffer.y).getString(ie),J=new Uint32Array(H.length*F);let Y=0;for(let N=0;N<H.length;){const ce=H.codePointAt(N)||0;J[Y++]=ce,N+=ce>65535?2:1}let P=Y;for(let N=1;N<F;++N)J.copyWithin(P,0,Y),P+=Y;return this.print(J,0,P),!0}sendDeviceAttributesPrimary(k){return k.params[0]>0||(this._is("xterm")||this._is("rxvt-unicode")||this._is("screen")?this._coreService.triggerDataEvent(u.C0.ESC+"[?1;2c"):this._is("linux")&&this._coreService.triggerDataEvent(u.C0.ESC+"[?6c")),!0}sendDeviceAttributesSecondary(k){return k.params[0]>0||(this._is("xterm")?this._coreService.triggerDataEvent(u.C0.ESC+"[>0;276;0c"):this._is("rxvt-unicode")?this._coreService.triggerDataEvent(u.C0.ESC+"[>85;95;0c"):this._is("linux")?this._coreService.triggerDataEvent(k.params[0]+"c"):this._is("screen")&&this._coreService.triggerDataEvent(u.C0.ESC+"[>83;40003;0c")),!0}_is(k){return(this._optionsService.rawOptions.termName+"").indexOf(k)===0}setMode(k){for(let L=0;L<k.length;L++)switch(k.params[L]){case 4:this._coreService.modes.insertMode=!0;break;case 20:this._optionsService.options.convertEol=!0}return!0}setModePrivate(k){for(let L=0;L<k.length;L++)switch(k.params[L]){case 1:this._coreService.decPrivateModes.applicationCursorKeys=!0;break;case 2:this._charsetService.setgCharset(0,g.DEFAULT_CHARSET),this._charsetService.setgCharset(1,g.DEFAULT_CHARSET),this._charsetService.setgCharset(2,g.DEFAULT_CHARSET),this._charsetService.setgCharset(3,g.DEFAULT_CHARSET);break;case 3:this._optionsService.rawOptions.windowOptions.setWinLines&&(this._bufferService.resize(132,this._bufferService.rows),this._onRequestReset.fire());break;case 6:this._coreService.decPrivateModes.origin=!0,this._setCursor(0,0);break;case 7:this._coreService.decPrivateModes.wraparound=!0;break;case 12:this._optionsService.options.cursorBlink=!0;break;case 45:this._coreService.decPrivateModes.reverseWraparound=!0;break;case 66:this._logService.debug("Serial port requested application keypad."),this._coreService.decPrivateModes.applicationKeypad=!0,this._onRequestSyncScrollBar.fire();break;case 9:this._coreMouseService.activeProtocol="X10";break;case 1e3:this._coreMouseService.activeProtocol="VT200";break;case 1002:this._coreMouseService.activeProtocol="DRAG";break;case 1003:this._coreMouseService.activeProtocol="ANY";break;case 1004:this._coreService.decPrivateModes.sendFocus=!0,this._onRequestSendFocus.fire();break;case 1005:this._logService.debug("DECSET 1005 not supported (see #2507)");break;case 1006:this._coreMouseService.activeEncoding="SGR";break;case 1015:this._logService.debug("DECSET 1015 not supported (see #2507)");break;case 1016:this._coreMouseService.activeEncoding="SGR_PIXELS";break;case 25:this._coreService.isCursorHidden=!1;break;case 1048:this.saveCursor();break;case 1049:this.saveCursor();case 47:case 1047:this._bufferService.buffers.activateAltBuffer(this._eraseAttrData()),this._coreService.isCursorInitialized=!0,this._onRequestRefreshRows.fire(0,this._bufferService.rows-1),this._onRequestSyncScrollBar.fire();break;case 2004:this._coreService.decPrivateModes.bracketedPasteMode=!0}return!0}resetMode(k){for(let L=0;L<k.length;L++)switch(k.params[L]){case 4:this._coreService.modes.insertMode=!1;break;case 20:this._optionsService.options.convertEol=!1}return!0}resetModePrivate(k){for(let L=0;L<k.length;L++)switch(k.params[L]){case 1:this._coreService.decPrivateModes.applicationCursorKeys=!1;break;case 3:this._optionsService.rawOptions.windowOptions.setWinLines&&(this._bufferService.resize(80,this._bufferService.rows),this._onRequestReset.fire());break;case 6:this._coreService.decPrivateModes.origin=!1,this._setCursor(0,0);break;case 7:this._coreService.decPrivateModes.wraparound=!1;break;case 12:this._optionsService.options.cursorBlink=!1;break;case 45:this._coreService.decPrivateModes.reverseWraparound=!1;break;case 66:this._logService.debug("Switching back to normal keypad."),this._coreService.decPrivateModes.applicationKeypad=!1,this._onRequestSyncScrollBar.fire();break;case 9:case 1e3:case 1002:case 1003:this._coreMouseService.activeProtocol="NONE";break;case 1004:this._coreService.decPrivateModes.sendFocus=!1;break;case 1005:this._logService.debug("DECRST 1005 not supported (see #2507)");break;case 1006:case 1016:this._coreMouseService.activeEncoding="DEFAULT";break;case 1015:this._logService.debug("DECRST 1015 not supported (see #2507)");break;case 25:this._coreService.isCursorHidden=!0;break;case 1048:this.restoreCursor();break;case 1049:case 47:case 1047:this._bufferService.buffers.activateNormalBuffer(),k.params[L]===1049&&this.restoreCursor(),this._coreService.isCursorInitialized=!0,this._onRequestRefreshRows.fire(0,this._bufferService.rows-1),this._onRequestSyncScrollBar.fire();break;case 2004:this._coreService.decPrivateModes.bracketedPasteMode=!1}return!0}requestMode(k,L){const F=this._coreService.decPrivateModes,{activeProtocol:X,activeEncoding:ie}=this._coreMouseService,H=this._coreService,{buffers:J,cols:Y}=this._bufferService,{active:P,alt:N}=J,ce=this._optionsService.rawOptions,Z=ne=>ne?1:2,se=k.params[0];return fe=se,W=L?se===2?4:se===4?Z(H.modes.insertMode):se===12?3:se===20?Z(ce.convertEol):0:se===1?Z(F.applicationCursorKeys):se===3?ce.windowOptions.setWinLines?Y===80?2:Y===132?1:0:0:se===6?Z(F.origin):se===7?Z(F.wraparound):se===8?3:se===9?Z(X==="X10"):se===12?Z(ce.cursorBlink):se===25?Z(!H.isCursorHidden):se===45?Z(F.reverseWraparound):se===66?Z(F.applicationKeypad):se===67?4:se===1e3?Z(X==="VT200"):se===1002?Z(X==="DRAG"):se===1003?Z(X==="ANY"):se===1004?Z(F.sendFocus):se===1005?4:se===1006?Z(ie==="SGR"):se===1015?4:se===1016?Z(ie==="SGR_PIXELS"):se===1048?1:se===47||se===1047||se===1049?Z(P===N):se===2004?Z(F.bracketedPasteMode):0,H.triggerDataEvent(`${u.C0.ESC}[${L?"":"?"}${fe};${W}$y`),!0;var fe,W}_updateAttrColor(k,L,F,X,ie){return L===2?(k|=50331648,k&=-16777216,k|=v.AttributeData.fromColorRGB([F,X,ie])):L===5&&(k&=-50331904,k|=33554432|255&F),k}_extractColor(k,L,F){const X=[0,0,-1,0,0,0];let ie=0,H=0;do{if(X[H+ie]=k.params[L+H],k.hasSubParams(L+H)){const J=k.getSubParams(L+H);let Y=0;do X[1]===5&&(ie=1),X[H+Y+1+ie]=J[Y];while(++Y<J.length&&Y+H+1+ie<X.length);break}if(X[1]===5&&H+ie>=2||X[1]===2&&H+ie>=5)break;X[1]&&(ie=1)}while(++H+L<k.length&&H+ie<X.length);for(let J=2;J<X.length;++J)X[J]===-1&&(X[J]=0);switch(X[0]){case 38:F.fg=this._updateAttrColor(F.fg,X[1],X[3],X[4],X[5]);break;case 48:F.bg=this._updateAttrColor(F.bg,X[1],X[3],X[4],X[5]);break;case 58:F.extended=F.extended.clone(),F.extended.underlineColor=this._updateAttrColor(F.extended.underlineColor,X[1],X[3],X[4],X[5])}return H}_processUnderline(k,L){L.extended=L.extended.clone(),(!~k||k>5)&&(k=1),L.extended.underlineStyle=k,L.fg|=268435456,k===0&&(L.fg&=-268435457),L.updateExtended()}_processSGR0(k){k.fg=d.DEFAULT_ATTR_DATA.fg,k.bg=d.DEFAULT_ATTR_DATA.bg,k.extended=k.extended.clone(),k.extended.underlineStyle=0,k.extended.underlineColor&=-67108864,k.updateExtended()}charAttributes(k){if(k.length===1&&k.params[0]===0)return this._processSGR0(this._curAttrData),!0;const L=k.length;let F;const X=this._curAttrData;for(let ie=0;ie<L;ie++)F=k.params[ie],F>=30&&F<=37?(X.fg&=-50331904,X.fg|=16777216|F-30):F>=40&&F<=47?(X.bg&=-50331904,X.bg|=16777216|F-40):F>=90&&F<=97?(X.fg&=-50331904,X.fg|=16777224|F-90):F>=100&&F<=107?(X.bg&=-50331904,X.bg|=16777224|F-100):F===0?this._processSGR0(X):F===1?X.fg|=134217728:F===3?X.bg|=67108864:F===4?(X.fg|=268435456,this._processUnderline(k.hasSubParams(ie)?k.getSubParams(ie)[0]:1,X)):F===5?X.fg|=536870912:F===7?X.fg|=67108864:F===8?X.fg|=1073741824:F===9?X.fg|=2147483648:F===2?X.bg|=134217728:F===21?this._processUnderline(2,X):F===22?(X.fg&=-134217729,X.bg&=-134217729):F===23?X.bg&=-67108865:F===24?(X.fg&=-268435457,this._processUnderline(0,X)):F===25?X.fg&=-536870913:F===27?X.fg&=-67108865:F===28?X.fg&=-1073741825:F===29?X.fg&=2147483647:F===39?(X.fg&=-67108864,X.fg|=16777215&d.DEFAULT_ATTR_DATA.fg):F===49?(X.bg&=-67108864,X.bg|=16777215&d.DEFAULT_ATTR_DATA.bg):F===38||F===48||F===58?ie+=this._extractColor(k,ie,X):F===53?X.bg|=1073741824:F===55?X.bg&=-1073741825:F===59?(X.extended=X.extended.clone(),X.extended.underlineColor=-1,X.updateExtended()):F===100?(X.fg&=-67108864,X.fg|=16777215&d.DEFAULT_ATTR_DATA.fg,X.bg&=-67108864,X.bg|=16777215&d.DEFAULT_ATTR_DATA.bg):this._logService.debug("Unknown SGR attribute: %d.",F);return!0}deviceStatus(k){switch(k.params[0]){case 5:this._coreService.triggerDataEvent(`${u.C0.ESC}[0n`);break;case 6:const L=this._activeBuffer.y+1,F=this._activeBuffer.x+1;this._coreService.triggerDataEvent(`${u.C0.ESC}[${L};${F}R`)}return!0}deviceStatusPrivate(k){if(k.params[0]===6){const L=this._activeBuffer.y+1,F=this._activeBuffer.x+1;this._coreService.triggerDataEvent(`${u.C0.ESC}[?${L};${F}R`)}return!0}softReset(k){return this._coreService.isCursorHidden=!1,this._onRequestSyncScrollBar.fire(),this._activeBuffer.scrollTop=0,this._activeBuffer.scrollBottom=this._bufferService.rows-1,this._curAttrData=d.DEFAULT_ATTR_DATA.clone(),this._coreService.reset(),this._charsetService.reset(),this._activeBuffer.savedX=0,this._activeBuffer.savedY=this._activeBuffer.ybase,this._activeBuffer.savedCurAttrData.fg=this._curAttrData.fg,this._activeBuffer.savedCurAttrData.bg=this._curAttrData.bg,this._activeBuffer.savedCharset=this._charsetService.charset,this._coreService.decPrivateModes.origin=!1,!0}setCursorStyle(k){const L=k.params[0]||1;switch(L){case 1:case 2:this._optionsService.options.cursorStyle="block";break;case 3:case 4:this._optionsService.options.cursorStyle="underline";break;case 5:case 6:this._optionsService.options.cursorStyle="bar"}const F=L%2==1;return this._optionsService.options.cursorBlink=F,!0}setScrollRegion(k){const L=k.params[0]||1;let F;return(k.length<2||(F=k.params[1])>this._bufferService.rows||F===0)&&(F=this._bufferService.rows),F>L&&(this._activeBuffer.scrollTop=L-1,this._activeBuffer.scrollBottom=F-1,this._setCursor(0,0)),!0}windowOptions(k){if(!V(k.params[0],this._optionsService.rawOptions.windowOptions))return!0;const L=k.length>1?k.params[1]:0;switch(k.params[0]){case 14:L!==2&&this._onRequestWindowsOptionsReport.fire(B.GET_WIN_SIZE_PIXELS);break;case 16:this._onRequestWindowsOptionsReport.fire(B.GET_CELL_SIZE_PIXELS);break;case 18:this._bufferService&&this._coreService.triggerDataEvent(`${u.C0.ESC}[8;${this._bufferService.rows};${this._bufferService.cols}t`);break;case 22:L!==0&&L!==2||(this._windowTitleStack.push(this._windowTitle),this._windowTitleStack.length>10&&this._windowTitleStack.shift()),L!==0&&L!==1||(this._iconNameStack.push(this._iconName),this._iconNameStack.length>10&&this._iconNameStack.shift());break;case 23:L!==0&&L!==2||this._windowTitleStack.length&&this.setTitle(this._windowTitleStack.pop()),L!==0&&L!==1||this._iconNameStack.length&&this.setIconName(this._iconNameStack.pop())}return!0}saveCursor(k){return this._activeBuffer.savedX=this._activeBuffer.x,this._activeBuffer.savedY=this._activeBuffer.ybase+this._activeBuffer.y,this._activeBuffer.savedCurAttrData.fg=this._curAttrData.fg,this._activeBuffer.savedCurAttrData.bg=this._curAttrData.bg,this._activeBuffer.savedCharset=this._charsetService.charset,!0}restoreCursor(k){return this._activeBuffer.x=this._activeBuffer.savedX||0,this._activeBuffer.y=Math.max(this._activeBuffer.savedY-this._activeBuffer.ybase,0),this._curAttrData.fg=this._activeBuffer.savedCurAttrData.fg,this._curAttrData.bg=this._activeBuffer.savedCurAttrData.bg,this._charsetService.charset=this._savedCharset,this._activeBuffer.savedCharset&&(this._charsetService.charset=this._activeBuffer.savedCharset),this._restrictCursor(),!0}setTitle(k){return this._windowTitle=k,this._onTitleChange.fire(k),!0}setIconName(k){return this._iconName=k,!0}setOrReportIndexedColor(k){const L=[],F=k.split(";");for(;F.length>1;){const X=F.shift(),ie=F.shift();if(/^\d+$/.exec(X)){const H=parseInt(X);if(le(H))if(ie==="?")L.push({type:0,index:H});else{const J=(0,D.parseColor)(ie);J&&L.push({type:1,index:H,color:J})}}}return L.length&&this._onColor.fire(L),!0}setHyperlink(k){const L=k.split(";");return!(L.length<2)&&(L[1]?this._createHyperlink(L[0],L[1]):!L[0]&&this._finishHyperlink())}_createHyperlink(k,L){this._getCurrentLinkId()&&this._finishHyperlink();const F=k.split(":");let X;const ie=F.findIndex((H=>H.startsWith("id=")));return ie!==-1&&(X=F[ie].slice(3)||void 0),this._curAttrData.extended=this._curAttrData.extended.clone(),this._curAttrData.extended.urlId=this._oscLinkService.registerLink({id:X,uri:L}),this._curAttrData.updateExtended(),!0}_finishHyperlink(){return this._curAttrData.extended=this._curAttrData.extended.clone(),this._curAttrData.extended.urlId=0,this._curAttrData.updateExtended(),!0}_setOrReportSpecialColor(k,L){const F=k.split(";");for(let X=0;X<F.length&&!(L>=this._specialColors.length);++X,++L)if(F[X]==="?")this._onColor.fire([{type:0,index:this._specialColors[L]}]);else{const ie=(0,D.parseColor)(F[X]);ie&&this._onColor.fire([{type:1,index:this._specialColors[L],color:ie}])}return!0}setOrReportFgColor(k){return this._setOrReportSpecialColor(k,0)}setOrReportBgColor(k){return this._setOrReportSpecialColor(k,1)}setOrReportCursorColor(k){return this._setOrReportSpecialColor(k,2)}restoreIndexedColor(k){if(!k)return this._onColor.fire([{type:2}]),!0;const L=[],F=k.split(";");for(let X=0;X<F.length;++X)if(/^\d+$/.exec(F[X])){const ie=parseInt(F[X]);le(ie)&&L.push({type:2,index:ie})}return L.length&&this._onColor.fire(L),!0}restoreFgColor(k){return this._onColor.fire([{type:2,index:256}]),!0}restoreBgColor(k){return this._onColor.fire([{type:2,index:257}]),!0}restoreCursorColor(k){return this._onColor.fire([{type:2,index:258}]),!0}nextLine(){return this._activeBuffer.x=0,this.index(),!0}keypadApplicationMode(){return this._logService.debug("Serial port requested application keypad."),this._coreService.decPrivateModes.applicationKeypad=!0,this._onRequestSyncScrollBar.fire(),!0}keypadNumericMode(){return this._logService.debug("Switching back to normal keypad."),this._coreService.decPrivateModes.applicationKeypad=!1,this._onRequestSyncScrollBar.fire(),!0}selectDefaultCharset(){return this._charsetService.setgLevel(0),this._charsetService.setgCharset(0,g.DEFAULT_CHARSET),!0}selectCharset(k){return k.length!==2?(this.selectDefaultCharset(),!0):(k[0]==="/"||this._charsetService.setgCharset($[k[0]],g.CHARSETS[k[1]]||g.DEFAULT_CHARSET),!0)}index(){return this._restrictCursor(),this._activeBuffer.y++,this._activeBuffer.y===this._activeBuffer.scrollBottom+1?(this._activeBuffer.y--,this._bufferService.scroll(this._eraseAttrData())):this._activeBuffer.y>=this._bufferService.rows&&(this._activeBuffer.y=this._bufferService.rows-1),this._restrictCursor(),!0}tabSet(){return this._activeBuffer.tabs[this._activeBuffer.x]=!0,!0}reverseIndex(){if(this._restrictCursor(),this._activeBuffer.y===this._activeBuffer.scrollTop){const k=this._activeBuffer.scrollBottom-this._activeBuffer.scrollTop;this._activeBuffer.lines.shiftElements(this._activeBuffer.ybase+this._activeBuffer.y,k,1),this._activeBuffer.lines.set(this._activeBuffer.ybase+this._activeBuffer.y,this._activeBuffer.getBlankLine(this._eraseAttrData())),this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop,this._activeBuffer.scrollBottom)}else this._activeBuffer.y--,this._restrictCursor();return!0}fullReset(){return this._parser.reset(),this._onRequestReset.fire(),!0}reset(){this._curAttrData=d.DEFAULT_ATTR_DATA.clone(),this._eraseAttrDataInternal=d.DEFAULT_ATTR_DATA.clone()}_eraseAttrData(){return this._eraseAttrDataInternal.bg&=-67108864,this._eraseAttrDataInternal.bg|=67108863&this._curAttrData.bg,this._eraseAttrDataInternal}setgLevel(k){return this._charsetService.setgLevel(k),!0}screenAlignmentPattern(){const k=new h.CellData;k.content=4194373,k.fg=this._curAttrData.fg,k.bg=this._curAttrData.bg,this._setCursor(0,0);for(let L=0;L<this._bufferService.rows;++L){const F=this._activeBuffer.ybase+this._activeBuffer.y+L,X=this._activeBuffer.lines.get(F);X&&(X.fill(k),X.isWrapped=!1)}return this._dirtyRowTracker.markAllDirty(),this._setCursor(0,0),!0}requestStatusString(k,L){const F=this._bufferService.buffer,X=this._optionsService.rawOptions;return(ie=>(this._coreService.triggerDataEvent(`${u.C0.ESC}${ie}${u.C0.ESC}\\`),!0))(k==='"q'?`P1$r${this._curAttrData.isProtected()?1:0}"q`:k==='"p'?'P1$r61;1"p':k==="r"?`P1$r${F.scrollTop+1};${F.scrollBottom+1}r`:k==="m"?"P1$r0m":k===" q"?`P1$r${{block:2,underline:4,bar:6}[X.cursorStyle]-(X.cursorBlink?1:0)} q`:"P0$r")}markRangeDirty(k,L){this._dirtyRowTracker.markRangeDirty(k,L)}}c.InputHandler=Q;let te=class{constructor(K){this._bufferService=K,this.clearRange()}clearRange(){this.start=this._bufferService.buffer.y,this.end=this._bufferService.buffer.y}markDirty(K){K<this.start?this.start=K:K>this.end&&(this.end=K)}markRangeDirty(K,k){K>k&&(G=K,K=k,k=G),K<this.start&&(this.start=K),k>this.end&&(this.end=k)}markAllDirty(){this.markRangeDirty(0,this._bufferService.rows-1)}};function le(K){return 0<=K&&K<256}te=m([_(0,T.IBufferService)],te)},844:(z,c)=>{function f(m){for(const _ of m)_.dispose();m.length=0}Object.defineProperty(c,"__esModule",{value:!0}),c.getDisposeArrayDisposable=c.disposeArray=c.toDisposable=c.MutableDisposable=c.Disposable=void 0,c.Disposable=class{constructor(){this._disposables=[],this._isDisposed=!1}dispose(){this._isDisposed=!0;for(const m of this._disposables)m.dispose();this._disposables.length=0}register(m){return this._disposables.push(m),m}unregister(m){const _=this._disposables.indexOf(m);_!==-1&&this._disposables.splice(_,1)}},c.MutableDisposable=class{constructor(){this._isDisposed=!1}get value(){return this._isDisposed?void 0:this._value}set value(m){var _;this._isDisposed||m===this._value||((_=this._value)==null||_.dispose(),this._value=m)}clear(){this.value=void 0}dispose(){var m;this._isDisposed=!0,(m=this._value)==null||m.dispose(),this._value=void 0}},c.toDisposable=function(m){return{dispose:m}},c.disposeArray=f,c.getDisposeArrayDisposable=function(m){return{dispose:()=>f(m)}}},1505:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.FourKeyMap=c.TwoKeyMap=void 0;class f{constructor(){this._data={}}set(_,u,g){this._data[_]||(this._data[_]={}),this._data[_][u]=g}get(_,u){return this._data[_]?this._data[_][u]:void 0}clear(){this._data={}}}c.TwoKeyMap=f,c.FourKeyMap=class{constructor(){this._data=new f}set(m,_,u,g,w){this._data.get(m,_)||this._data.set(m,_,new f),this._data.get(m,_).set(u,g,w)}get(m,_,u,g){var w;return(w=this._data.get(m,_))==null?void 0:w.get(u,g)}clear(){this._data.clear()}}},6114:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.isChromeOS=c.isLinux=c.isWindows=c.isIphone=c.isIpad=c.isMac=c.getSafariVersion=c.isSafari=c.isLegacyEdge=c.isFirefox=c.isNode=void 0,c.isNode=typeof process<"u"&&"title"in process;const f=c.isNode?"node":navigator.userAgent,m=c.isNode?"node":navigator.platform;c.isFirefox=f.includes("Firefox"),c.isLegacyEdge=f.includes("Edge"),c.isSafari=/^((?!chrome|android).)*safari/i.test(f),c.getSafariVersion=function(){if(!c.isSafari)return 0;const _=f.match(/Version\/(\d+)/);return _===null||_.length<2?0:parseInt(_[1])},c.isMac=["Macintosh","MacIntel","MacPPC","Mac68K"].includes(m),c.isIpad=m==="iPad",c.isIphone=m==="iPhone",c.isWindows=["Windows","Win16","Win32","WinCE"].includes(m),c.isLinux=m.indexOf("Linux")>=0,c.isChromeOS=/\bCrOS\b/.test(f)},6106:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.SortedList=void 0;let f=0;c.SortedList=class{constructor(m){this._getKey=m,this._array=[]}clear(){this._array.length=0}insert(m){this._array.length!==0?(f=this._search(this._getKey(m)),this._array.splice(f,0,m)):this._array.push(m)}delete(m){if(this._array.length===0)return!1;const _=this._getKey(m);if(_===void 0||(f=this._search(_),f===-1)||this._getKey(this._array[f])!==_)return!1;do if(this._array[f]===m)return this._array.splice(f,1),!0;while(++f<this._array.length&&this._getKey(this._array[f])===_);return!1}*getKeyIterator(m){if(this._array.length!==0&&(f=this._search(m),!(f<0||f>=this._array.length)&&this._getKey(this._array[f])===m))do yield this._array[f];while(++f<this._array.length&&this._getKey(this._array[f])===m)}forEachByKey(m,_){if(this._array.length!==0&&(f=this._search(m),!(f<0||f>=this._array.length)&&this._getKey(this._array[f])===m))do _(this._array[f]);while(++f<this._array.length&&this._getKey(this._array[f])===m)}values(){return[...this._array].values()}_search(m){let _=0,u=this._array.length-1;for(;u>=_;){let g=_+u>>1;const w=this._getKey(this._array[g]);if(w>m)u=g-1;else{if(!(w<m)){for(;g>0&&this._getKey(this._array[g-1])===m;)g--;return g}_=g+1}}return _}}},7226:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.DebouncedIdleTask=c.IdleTaskQueue=c.PriorityTaskQueue=void 0;const m=f(6114);class _{constructor(){this._tasks=[],this._i=0}enqueue(w){this._tasks.push(w),this._start()}flush(){for(;this._i<this._tasks.length;)this._tasks[this._i]()||this._i++;this.clear()}clear(){this._idleCallback&&(this._cancelCallback(this._idleCallback),this._idleCallback=void 0),this._i=0,this._tasks.length=0}_start(){this._idleCallback||(this._idleCallback=this._requestCallback(this._process.bind(this)))}_process(w){this._idleCallback=void 0;let M=0,b=0,d=w.timeRemaining(),l=0;for(;this._i<this._tasks.length;){if(M=Date.now(),this._tasks[this._i]()||this._i++,M=Math.max(1,Date.now()-M),b=Math.max(M,b),l=w.timeRemaining(),1.5*b>l)return d-M<-20&&console.warn(`task queue exceeded allotted deadline by ${Math.abs(Math.round(d-M))}ms`),void this._start();d=l}this.clear()}}class u extends _{_requestCallback(w){return setTimeout((()=>w(this._createDeadline(16))))}_cancelCallback(w){clearTimeout(w)}_createDeadline(w){const M=Date.now()+w;return{timeRemaining:()=>Math.max(0,M-Date.now())}}}c.PriorityTaskQueue=u,c.IdleTaskQueue=!m.isNode&&"requestIdleCallback"in window?class extends _{_requestCallback(g){return requestIdleCallback(g)}_cancelCallback(g){cancelIdleCallback(g)}}:u,c.DebouncedIdleTask=class{constructor(){this._queue=new c.IdleTaskQueue}set(g){this._queue.clear(),this._queue.enqueue(g)}flush(){this._queue.flush()}}},9282:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.updateWindowsModeWrappedState=void 0;const m=f(643);c.updateWindowsModeWrappedState=function(_){const u=_.buffer.lines.get(_.buffer.ybase+_.buffer.y-1),g=u==null?void 0:u.get(_.cols-1),w=_.buffer.lines.get(_.buffer.ybase+_.buffer.y);w&&g&&(w.isWrapped=g[m.CHAR_DATA_CODE_INDEX]!==m.NULL_CELL_CODE&&g[m.CHAR_DATA_CODE_INDEX]!==m.WHITESPACE_CELL_CODE)}},3734:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ExtendedAttrs=c.AttributeData=void 0;class f{constructor(){this.fg=0,this.bg=0,this.extended=new m}static toColorRGB(u){return[u>>>16&255,u>>>8&255,255&u]}static fromColorRGB(u){return(255&u[0])<<16|(255&u[1])<<8|255&u[2]}clone(){const u=new f;return u.fg=this.fg,u.bg=this.bg,u.extended=this.extended.clone(),u}isInverse(){return 67108864&this.fg}isBold(){return 134217728&this.fg}isUnderline(){return this.hasExtendedAttrs()&&this.extended.underlineStyle!==0?1:268435456&this.fg}isBlink(){return 536870912&this.fg}isInvisible(){return 1073741824&this.fg}isItalic(){return 67108864&this.bg}isDim(){return 134217728&this.bg}isStrikethrough(){return 2147483648&this.fg}isProtected(){return 536870912&this.bg}isOverline(){return 1073741824&this.bg}getFgColorMode(){return 50331648&this.fg}getBgColorMode(){return 50331648&this.bg}isFgRGB(){return(50331648&this.fg)==50331648}isBgRGB(){return(50331648&this.bg)==50331648}isFgPalette(){return(50331648&this.fg)==16777216||(50331648&this.fg)==33554432}isBgPalette(){return(50331648&this.bg)==16777216||(50331648&this.bg)==33554432}isFgDefault(){return(50331648&this.fg)==0}isBgDefault(){return(50331648&this.bg)==0}isAttributeDefault(){return this.fg===0&&this.bg===0}getFgColor(){switch(50331648&this.fg){case 16777216:case 33554432:return 255&this.fg;case 50331648:return 16777215&this.fg;default:return-1}}getBgColor(){switch(50331648&this.bg){case 16777216:case 33554432:return 255&this.bg;case 50331648:return 16777215&this.bg;default:return-1}}hasExtendedAttrs(){return 268435456&this.bg}updateExtended(){this.extended.isEmpty()?this.bg&=-268435457:this.bg|=268435456}getUnderlineColor(){if(268435456&this.bg&&~this.extended.underlineColor)switch(50331648&this.extended.underlineColor){case 16777216:case 33554432:return 255&this.extended.underlineColor;case 50331648:return 16777215&this.extended.underlineColor;default:return this.getFgColor()}return this.getFgColor()}getUnderlineColorMode(){return 268435456&this.bg&&~this.extended.underlineColor?50331648&this.extended.underlineColor:this.getFgColorMode()}isUnderlineColorRGB(){return 268435456&this.bg&&~this.extended.underlineColor?(50331648&this.extended.underlineColor)==50331648:this.isFgRGB()}isUnderlineColorPalette(){return 268435456&this.bg&&~this.extended.underlineColor?(50331648&this.extended.underlineColor)==16777216||(50331648&this.extended.underlineColor)==33554432:this.isFgPalette()}isUnderlineColorDefault(){return 268435456&this.bg&&~this.extended.underlineColor?(50331648&this.extended.underlineColor)==0:this.isFgDefault()}getUnderlineStyle(){return 268435456&this.fg?268435456&this.bg?this.extended.underlineStyle:1:0}getUnderlineVariantOffset(){return this.extended.underlineVariantOffset}}c.AttributeData=f;class m{get ext(){return this._urlId?-469762049&this._ext|this.underlineStyle<<26:this._ext}set ext(u){this._ext=u}get underlineStyle(){return this._urlId?5:(469762048&this._ext)>>26}set underlineStyle(u){this._ext&=-469762049,this._ext|=u<<26&469762048}get underlineColor(){return 67108863&this._ext}set underlineColor(u){this._ext&=-67108864,this._ext|=67108863&u}get urlId(){return this._urlId}set urlId(u){this._urlId=u}get underlineVariantOffset(){const u=(3758096384&this._ext)>>29;return u<0?4294967288^u:u}set underlineVariantOffset(u){this._ext&=536870911,this._ext|=u<<29&3758096384}constructor(u=0,g=0){this._ext=0,this._urlId=0,this._ext=u,this._urlId=g}clone(){return new m(this._ext,this._urlId)}isEmpty(){return this.underlineStyle===0&&this._urlId===0}}c.ExtendedAttrs=m},9092:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Buffer=c.MAX_BUFFER_SIZE=void 0;const m=f(6349),_=f(7226),u=f(3734),g=f(8437),w=f(4634),M=f(511),b=f(643),d=f(4863),l=f(7116);c.MAX_BUFFER_SIZE=4294967295,c.Buffer=class{constructor(o,h,v){this._hasScrollback=o,this._optionsService=h,this._bufferService=v,this.ydisp=0,this.ybase=0,this.y=0,this.x=0,this.tabs={},this.savedY=0,this.savedX=0,this.savedCurAttrData=g.DEFAULT_ATTR_DATA.clone(),this.savedCharset=l.DEFAULT_CHARSET,this.markers=[],this._nullCell=M.CellData.fromCharData([0,b.NULL_CELL_CHAR,b.NULL_CELL_WIDTH,b.NULL_CELL_CODE]),this._whitespaceCell=M.CellData.fromCharData([0,b.WHITESPACE_CELL_CHAR,b.WHITESPACE_CELL_WIDTH,b.WHITESPACE_CELL_CODE]),this._isClearing=!1,this._memoryCleanupQueue=new _.IdleTaskQueue,this._memoryCleanupPosition=0,this._cols=this._bufferService.cols,this._rows=this._bufferService.rows,this.lines=new m.CircularList(this._getCorrectBufferLength(this._rows)),this.scrollTop=0,this.scrollBottom=this._rows-1,this.setupTabStops()}getNullCell(o){return o?(this._nullCell.fg=o.fg,this._nullCell.bg=o.bg,this._nullCell.extended=o.extended):(this._nullCell.fg=0,this._nullCell.bg=0,this._nullCell.extended=new u.ExtendedAttrs),this._nullCell}getWhitespaceCell(o){return o?(this._whitespaceCell.fg=o.fg,this._whitespaceCell.bg=o.bg,this._whitespaceCell.extended=o.extended):(this._whitespaceCell.fg=0,this._whitespaceCell.bg=0,this._whitespaceCell.extended=new u.ExtendedAttrs),this._whitespaceCell}getBlankLine(o,h){return new g.BufferLine(this._bufferService.cols,this.getNullCell(o),h)}get hasScrollback(){return this._hasScrollback&&this.lines.maxLength>this._rows}get isCursorInViewport(){const o=this.ybase+this.y-this.ydisp;return o>=0&&o<this._rows}_getCorrectBufferLength(o){if(!this._hasScrollback)return o;const h=o+this._optionsService.rawOptions.scrollback;return h>c.MAX_BUFFER_SIZE?c.MAX_BUFFER_SIZE:h}fillViewportRows(o){if(this.lines.length===0){o===void 0&&(o=g.DEFAULT_ATTR_DATA);let h=this._rows;for(;h--;)this.lines.push(this.getBlankLine(o))}}clear(){this.ydisp=0,this.ybase=0,this.y=0,this.x=0,this.lines=new m.CircularList(this._getCorrectBufferLength(this._rows)),this.scrollTop=0,this.scrollBottom=this._rows-1,this.setupTabStops()}resize(o,h){const v=this.getNullCell(g.DEFAULT_ATTR_DATA);let T=0;const S=this._getCorrectBufferLength(h);if(S>this.lines.maxLength&&(this.lines.maxLength=S),this.lines.length>0){if(this._cols<o)for(let y=0;y<this.lines.length;y++)T+=+this.lines.get(y).resize(o,v);let C=0;if(this._rows<h)for(let y=this._rows;y<h;y++)this.lines.length<h+this.ybase&&(this._optionsService.rawOptions.windowsMode||this._optionsService.rawOptions.windowsPty.backend!==void 0||this._optionsService.rawOptions.windowsPty.buildNumber!==void 0?this.lines.push(new g.BufferLine(o,v)):this.ybase>0&&this.lines.length<=this.ybase+this.y+C+1?(this.ybase--,C++,this.ydisp>0&&this.ydisp--):this.lines.push(new g.BufferLine(o,v)));else for(let y=this._rows;y>h;y--)this.lines.length>h+this.ybase&&(this.lines.length>this.ybase+this.y+1?this.lines.pop():(this.ybase++,this.ydisp++));if(S<this.lines.maxLength){const y=this.lines.length-S;y>0&&(this.lines.trimStart(y),this.ybase=Math.max(this.ybase-y,0),this.ydisp=Math.max(this.ydisp-y,0),this.savedY=Math.max(this.savedY-y,0)),this.lines.maxLength=S}this.x=Math.min(this.x,o-1),this.y=Math.min(this.y,h-1),C&&(this.y+=C),this.savedX=Math.min(this.savedX,o-1),this.scrollTop=0}if(this.scrollBottom=h-1,this._isReflowEnabled&&(this._reflow(o,h),this._cols>o))for(let C=0;C<this.lines.length;C++)T+=+this.lines.get(C).resize(o,v);this._cols=o,this._rows=h,this._memoryCleanupQueue.clear(),T>.1*this.lines.length&&(this._memoryCleanupPosition=0,this._memoryCleanupQueue.enqueue((()=>this._batchedMemoryCleanup())))}_batchedMemoryCleanup(){let o=!0;this._memoryCleanupPosition>=this.lines.length&&(this._memoryCleanupPosition=0,o=!1);let h=0;for(;this._memoryCleanupPosition<this.lines.length;)if(h+=this.lines.get(this._memoryCleanupPosition++).cleanupMemory(),h>100)return!0;return o}get _isReflowEnabled(){const o=this._optionsService.rawOptions.windowsPty;return o&&o.buildNumber?this._hasScrollback&&o.backend==="conpty"&&o.buildNumber>=21376:this._hasScrollback&&!this._optionsService.rawOptions.windowsMode}_reflow(o,h){this._cols!==o&&(o>this._cols?this._reflowLarger(o,h):this._reflowSmaller(o,h))}_reflowLarger(o,h){const v=(0,w.reflowLargerGetLinesToRemove)(this.lines,this._cols,o,this.ybase+this.y,this.getNullCell(g.DEFAULT_ATTR_DATA));if(v.length>0){const T=(0,w.reflowLargerCreateNewLayout)(this.lines,v);(0,w.reflowLargerApplyNewLayout)(this.lines,T.layout),this._reflowLargerAdjustViewport(o,h,T.countRemoved)}}_reflowLargerAdjustViewport(o,h,v){const T=this.getNullCell(g.DEFAULT_ATTR_DATA);let S=v;for(;S-- >0;)this.ybase===0?(this.y>0&&this.y--,this.lines.length<h&&this.lines.push(new g.BufferLine(o,T))):(this.ydisp===this.ybase&&this.ydisp--,this.ybase--);this.savedY=Math.max(this.savedY-v,0)}_reflowSmaller(o,h){const v=this.getNullCell(g.DEFAULT_ATTR_DATA),T=[];let S=0;for(let C=this.lines.length-1;C>=0;C--){let y=this.lines.get(C);if(!y||!y.isWrapped&&y.getTrimmedLength()<=o)continue;const D=[y];for(;y.isWrapped&&C>0;)y=this.lines.get(--C),D.unshift(y);const $=this.ybase+this.y;if($>=C&&$<C+D.length)continue;const q=D[D.length-1].getTrimmedLength(),V=(0,w.reflowSmallerGetNewLineLengths)(D,this._cols,o),B=V.length-D.length;let G;G=this.ybase===0&&this.y!==this.lines.length-1?Math.max(0,this.y-this.lines.maxLength+B):Math.max(0,this.lines.length-this.lines.maxLength+B);const Q=[];for(let F=0;F<B;F++){const X=this.getBlankLine(g.DEFAULT_ATTR_DATA,!0);Q.push(X)}Q.length>0&&(T.push({start:C+D.length+S,newLines:Q}),S+=Q.length),D.push(...Q);let te=V.length-1,le=V[te];le===0&&(te--,le=V[te]);let K=D.length-B-1,k=q;for(;K>=0;){const F=Math.min(k,le);if(D[te]===void 0)break;if(D[te].copyCellsFrom(D[K],k-F,le-F,F,!0),le-=F,le===0&&(te--,le=V[te]),k-=F,k===0){K--;const X=Math.max(K,0);k=(0,w.getWrappedLineTrimmedLength)(D,X,this._cols)}}for(let F=0;F<D.length;F++)V[F]<o&&D[F].setCell(V[F],v);let L=B-G;for(;L-- >0;)this.ybase===0?this.y<h-1?(this.y++,this.lines.pop()):(this.ybase++,this.ydisp++):this.ybase<Math.min(this.lines.maxLength,this.lines.length+S)-h&&(this.ybase===this.ydisp&&this.ydisp++,this.ybase++);this.savedY=Math.min(this.savedY+B,this.ybase+h-1)}if(T.length>0){const C=[],y=[];for(let te=0;te<this.lines.length;te++)y.push(this.lines.get(te));const D=this.lines.length;let $=D-1,q=0,V=T[q];this.lines.length=Math.min(this.lines.maxLength,this.lines.length+S);let B=0;for(let te=Math.min(this.lines.maxLength-1,D+S-1);te>=0;te--)if(V&&V.start>$+B){for(let le=V.newLines.length-1;le>=0;le--)this.lines.set(te--,V.newLines[le]);te++,C.push({index:$+1,amount:V.newLines.length}),B+=V.newLines.length,V=T[++q]}else this.lines.set(te,y[$--]);let G=0;for(let te=C.length-1;te>=0;te--)C[te].index+=G,this.lines.onInsertEmitter.fire(C[te]),G+=C[te].amount;const Q=Math.max(0,D+S-this.lines.maxLength);Q>0&&this.lines.onTrimEmitter.fire(Q)}}translateBufferLineToString(o,h,v=0,T){const S=this.lines.get(o);return S?S.translateToString(h,v,T):""}getWrappedRangeForLine(o){let h=o,v=o;for(;h>0&&this.lines.get(h).isWrapped;)h--;for(;v+1<this.lines.length&&this.lines.get(v+1).isWrapped;)v++;return{first:h,last:v}}setupTabStops(o){for(o!=null?this.tabs[o]||(o=this.prevStop(o)):(this.tabs={},o=0);o<this._cols;o+=this._optionsService.rawOptions.tabStopWidth)this.tabs[o]=!0}prevStop(o){for(o==null&&(o=this.x);!this.tabs[--o]&&o>0;);return o>=this._cols?this._cols-1:o<0?0:o}nextStop(o){for(o==null&&(o=this.x);!this.tabs[++o]&&o<this._cols;);return o>=this._cols?this._cols-1:o<0?0:o}clearMarkers(o){this._isClearing=!0;for(let h=0;h<this.markers.length;h++)this.markers[h].line===o&&(this.markers[h].dispose(),this.markers.splice(h--,1));this._isClearing=!1}clearAllMarkers(){this._isClearing=!0;for(let o=0;o<this.markers.length;o++)this.markers[o].dispose(),this.markers.splice(o--,1);this._isClearing=!1}addMarker(o){const h=new d.Marker(o);return this.markers.push(h),h.register(this.lines.onTrim((v=>{h.line-=v,h.line<0&&h.dispose()}))),h.register(this.lines.onInsert((v=>{h.line>=v.index&&(h.line+=v.amount)}))),h.register(this.lines.onDelete((v=>{h.line>=v.index&&h.line<v.index+v.amount&&h.dispose(),h.line>v.index&&(h.line-=v.amount)}))),h.register(h.onDispose((()=>this._removeMarker(h)))),h}_removeMarker(o){this._isClearing||this.markers.splice(this.markers.indexOf(o),1)}}},8437:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferLine=c.DEFAULT_ATTR_DATA=void 0;const m=f(3734),_=f(511),u=f(643),g=f(482);c.DEFAULT_ATTR_DATA=Object.freeze(new m.AttributeData);let w=0;class M{constructor(d,l,o=!1){this.isWrapped=o,this._combined={},this._extendedAttrs={},this._data=new Uint32Array(3*d);const h=l||_.CellData.fromCharData([0,u.NULL_CELL_CHAR,u.NULL_CELL_WIDTH,u.NULL_CELL_CODE]);for(let v=0;v<d;++v)this.setCell(v,h);this.length=d}get(d){const l=this._data[3*d+0],o=2097151&l;return[this._data[3*d+1],2097152&l?this._combined[d]:o?(0,g.stringFromCodePoint)(o):"",l>>22,2097152&l?this._combined[d].charCodeAt(this._combined[d].length-1):o]}set(d,l){this._data[3*d+1]=l[u.CHAR_DATA_ATTR_INDEX],l[u.CHAR_DATA_CHAR_INDEX].length>1?(this._combined[d]=l[1],this._data[3*d+0]=2097152|d|l[u.CHAR_DATA_WIDTH_INDEX]<<22):this._data[3*d+0]=l[u.CHAR_DATA_CHAR_INDEX].charCodeAt(0)|l[u.CHAR_DATA_WIDTH_INDEX]<<22}getWidth(d){return this._data[3*d+0]>>22}hasWidth(d){return 12582912&this._data[3*d+0]}getFg(d){return this._data[3*d+1]}getBg(d){return this._data[3*d+2]}hasContent(d){return 4194303&this._data[3*d+0]}getCodePoint(d){const l=this._data[3*d+0];return 2097152&l?this._combined[d].charCodeAt(this._combined[d].length-1):2097151&l}isCombined(d){return 2097152&this._data[3*d+0]}getString(d){const l=this._data[3*d+0];return 2097152&l?this._combined[d]:2097151&l?(0,g.stringFromCodePoint)(2097151&l):""}isProtected(d){return 536870912&this._data[3*d+2]}loadCell(d,l){return w=3*d,l.content=this._data[w+0],l.fg=this._data[w+1],l.bg=this._data[w+2],2097152&l.content&&(l.combinedData=this._combined[d]),268435456&l.bg&&(l.extended=this._extendedAttrs[d]),l}setCell(d,l){2097152&l.content&&(this._combined[d]=l.combinedData),268435456&l.bg&&(this._extendedAttrs[d]=l.extended),this._data[3*d+0]=l.content,this._data[3*d+1]=l.fg,this._data[3*d+2]=l.bg}setCellFromCodepoint(d,l,o,h){268435456&h.bg&&(this._extendedAttrs[d]=h.extended),this._data[3*d+0]=l|o<<22,this._data[3*d+1]=h.fg,this._data[3*d+2]=h.bg}addCodepointToCell(d,l,o){let h=this._data[3*d+0];2097152&h?this._combined[d]+=(0,g.stringFromCodePoint)(l):2097151&h?(this._combined[d]=(0,g.stringFromCodePoint)(2097151&h)+(0,g.stringFromCodePoint)(l),h&=-2097152,h|=2097152):h=l|4194304,o&&(h&=-12582913,h|=o<<22),this._data[3*d+0]=h}insertCells(d,l,o){if((d%=this.length)&&this.getWidth(d-1)===2&&this.setCellFromCodepoint(d-1,0,1,o),l<this.length-d){const h=new _.CellData;for(let v=this.length-d-l-1;v>=0;--v)this.setCell(d+l+v,this.loadCell(d+v,h));for(let v=0;v<l;++v)this.setCell(d+v,o)}else for(let h=d;h<this.length;++h)this.setCell(h,o);this.getWidth(this.length-1)===2&&this.setCellFromCodepoint(this.length-1,0,1,o)}deleteCells(d,l,o){if(d%=this.length,l<this.length-d){const h=new _.CellData;for(let v=0;v<this.length-d-l;++v)this.setCell(d+v,this.loadCell(d+l+v,h));for(let v=this.length-l;v<this.length;++v)this.setCell(v,o)}else for(let h=d;h<this.length;++h)this.setCell(h,o);d&&this.getWidth(d-1)===2&&this.setCellFromCodepoint(d-1,0,1,o),this.getWidth(d)!==0||this.hasContent(d)||this.setCellFromCodepoint(d,0,1,o)}replaceCells(d,l,o,h=!1){if(h)for(d&&this.getWidth(d-1)===2&&!this.isProtected(d-1)&&this.setCellFromCodepoint(d-1,0,1,o),l<this.length&&this.getWidth(l-1)===2&&!this.isProtected(l)&&this.setCellFromCodepoint(l,0,1,o);d<l&&d<this.length;)this.isProtected(d)||this.setCell(d,o),d++;else for(d&&this.getWidth(d-1)===2&&this.setCellFromCodepoint(d-1,0,1,o),l<this.length&&this.getWidth(l-1)===2&&this.setCellFromCodepoint(l,0,1,o);d<l&&d<this.length;)this.setCell(d++,o)}resize(d,l){if(d===this.length)return 4*this._data.length*2<this._data.buffer.byteLength;const o=3*d;if(d>this.length){if(this._data.buffer.byteLength>=4*o)this._data=new Uint32Array(this._data.buffer,0,o);else{const h=new Uint32Array(o);h.set(this._data),this._data=h}for(let h=this.length;h<d;++h)this.setCell(h,l)}else{this._data=this._data.subarray(0,o);const h=Object.keys(this._combined);for(let T=0;T<h.length;T++){const S=parseInt(h[T],10);S>=d&&delete this._combined[S]}const v=Object.keys(this._extendedAttrs);for(let T=0;T<v.length;T++){const S=parseInt(v[T],10);S>=d&&delete this._extendedAttrs[S]}}return this.length=d,4*o*2<this._data.buffer.byteLength}cleanupMemory(){if(4*this._data.length*2<this._data.buffer.byteLength){const d=new Uint32Array(this._data.length);return d.set(this._data),this._data=d,1}return 0}fill(d,l=!1){if(l)for(let o=0;o<this.length;++o)this.isProtected(o)||this.setCell(o,d);else{this._combined={},this._extendedAttrs={};for(let o=0;o<this.length;++o)this.setCell(o,d)}}copyFrom(d){this.length!==d.length?this._data=new Uint32Array(d._data):this._data.set(d._data),this.length=d.length,this._combined={};for(const l in d._combined)this._combined[l]=d._combined[l];this._extendedAttrs={};for(const l in d._extendedAttrs)this._extendedAttrs[l]=d._extendedAttrs[l];this.isWrapped=d.isWrapped}clone(){const d=new M(0);d._data=new Uint32Array(this._data),d.length=this.length;for(const l in this._combined)d._combined[l]=this._combined[l];for(const l in this._extendedAttrs)d._extendedAttrs[l]=this._extendedAttrs[l];return d.isWrapped=this.isWrapped,d}getTrimmedLength(){for(let d=this.length-1;d>=0;--d)if(4194303&this._data[3*d+0])return d+(this._data[3*d+0]>>22);return 0}getNoBgTrimmedLength(){for(let d=this.length-1;d>=0;--d)if(4194303&this._data[3*d+0]||50331648&this._data[3*d+2])return d+(this._data[3*d+0]>>22);return 0}copyCellsFrom(d,l,o,h,v){const T=d._data;if(v)for(let C=h-1;C>=0;C--){for(let y=0;y<3;y++)this._data[3*(o+C)+y]=T[3*(l+C)+y];268435456&T[3*(l+C)+2]&&(this._extendedAttrs[o+C]=d._extendedAttrs[l+C])}else for(let C=0;C<h;C++){for(let y=0;y<3;y++)this._data[3*(o+C)+y]=T[3*(l+C)+y];268435456&T[3*(l+C)+2]&&(this._extendedAttrs[o+C]=d._extendedAttrs[l+C])}const S=Object.keys(d._combined);for(let C=0;C<S.length;C++){const y=parseInt(S[C],10);y>=l&&(this._combined[y-l+o]=d._combined[y])}}translateToString(d,l,o,h){l=l??0,o=o??this.length,d&&(o=Math.min(o,this.getTrimmedLength())),h&&(h.length=0);let v="";for(;l<o;){const T=this._data[3*l+0],S=2097151&T,C=2097152&T?this._combined[l]:S?(0,g.stringFromCodePoint)(S):u.WHITESPACE_CELL_CHAR;if(v+=C,h)for(let y=0;y<C.length;++y)h.push(l);l+=T>>22||1}return h&&h.push(l),v}}c.BufferLine=M},4841:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.getRangeLength=void 0,c.getRangeLength=function(f,m){if(f.start.y>f.end.y)throw new Error(`Buffer range end (${f.end.x}, ${f.end.y}) cannot be before start (${f.start.x}, ${f.start.y})`);return m*(f.end.y-f.start.y)+(f.end.x-f.start.x+1)}},4634:(z,c)=>{function f(m,_,u){if(_===m.length-1)return m[_].getTrimmedLength();const g=!m[_].hasContent(u-1)&&m[_].getWidth(u-1)===1,w=m[_+1].getWidth(0)===2;return g&&w?u-1:u}Object.defineProperty(c,"__esModule",{value:!0}),c.getWrappedLineTrimmedLength=c.reflowSmallerGetNewLineLengths=c.reflowLargerApplyNewLayout=c.reflowLargerCreateNewLayout=c.reflowLargerGetLinesToRemove=void 0,c.reflowLargerGetLinesToRemove=function(m,_,u,g,w){const M=[];for(let b=0;b<m.length-1;b++){let d=b,l=m.get(++d);if(!l.isWrapped)continue;const o=[m.get(b)];for(;d<m.length&&l.isWrapped;)o.push(l),l=m.get(++d);if(g>=b&&g<d){b+=o.length-1;continue}let h=0,v=f(o,h,_),T=1,S=0;for(;T<o.length;){const y=f(o,T,_),D=y-S,$=u-v,q=Math.min(D,$);o[h].copyCellsFrom(o[T],S,v,q,!1),v+=q,v===u&&(h++,v=0),S+=q,S===y&&(T++,S=0),v===0&&h!==0&&o[h-1].getWidth(u-1)===2&&(o[h].copyCellsFrom(o[h-1],u-1,v++,1,!1),o[h-1].setCell(u-1,w))}o[h].replaceCells(v,u,w);let C=0;for(let y=o.length-1;y>0&&(y>h||o[y].getTrimmedLength()===0);y--)C++;C>0&&(M.push(b+o.length-C),M.push(C)),b+=o.length-1}return M},c.reflowLargerCreateNewLayout=function(m,_){const u=[];let g=0,w=_[g],M=0;for(let b=0;b<m.length;b++)if(w===b){const d=_[++g];m.onDeleteEmitter.fire({index:b-M,amount:d}),b+=d-1,M+=d,w=_[++g]}else u.push(b);return{layout:u,countRemoved:M}},c.reflowLargerApplyNewLayout=function(m,_){const u=[];for(let g=0;g<_.length;g++)u.push(m.get(_[g]));for(let g=0;g<u.length;g++)m.set(g,u[g]);m.length=_.length},c.reflowSmallerGetNewLineLengths=function(m,_,u){const g=[],w=m.map(((l,o)=>f(m,o,_))).reduce(((l,o)=>l+o));let M=0,b=0,d=0;for(;d<w;){if(w-d<u){g.push(w-d);break}M+=u;const l=f(m,b,_);M>l&&(M-=l,b++);const o=m[b].getWidth(M-1)===2;o&&M--;const h=o?u-1:u;g.push(h),d+=h}return g},c.getWrappedLineTrimmedLength=f},5295:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferSet=void 0;const m=f(8460),_=f(844),u=f(9092);class g extends _.Disposable{constructor(M,b){super(),this._optionsService=M,this._bufferService=b,this._onBufferActivate=this.register(new m.EventEmitter),this.onBufferActivate=this._onBufferActivate.event,this.reset(),this.register(this._optionsService.onSpecificOptionChange("scrollback",(()=>this.resize(this._bufferService.cols,this._bufferService.rows)))),this.register(this._optionsService.onSpecificOptionChange("tabStopWidth",(()=>this.setupTabStops())))}reset(){this._normal=new u.Buffer(!0,this._optionsService,this._bufferService),this._normal.fillViewportRows(),this._alt=new u.Buffer(!1,this._optionsService,this._bufferService),this._activeBuffer=this._normal,this._onBufferActivate.fire({activeBuffer:this._normal,inactiveBuffer:this._alt}),this.setupTabStops()}get alt(){return this._alt}get active(){return this._activeBuffer}get normal(){return this._normal}activateNormalBuffer(){this._activeBuffer!==this._normal&&(this._normal.x=this._alt.x,this._normal.y=this._alt.y,this._alt.clearAllMarkers(),this._alt.clear(),this._activeBuffer=this._normal,this._onBufferActivate.fire({activeBuffer:this._normal,inactiveBuffer:this._alt}))}activateAltBuffer(M){this._activeBuffer!==this._alt&&(this._alt.fillViewportRows(M),this._alt.x=this._normal.x,this._alt.y=this._normal.y,this._activeBuffer=this._alt,this._onBufferActivate.fire({activeBuffer:this._alt,inactiveBuffer:this._normal}))}resize(M,b){this._normal.resize(M,b),this._alt.resize(M,b),this.setupTabStops(M)}setupTabStops(M){this._normal.setupTabStops(M),this._alt.setupTabStops(M)}}c.BufferSet=g},511:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CellData=void 0;const m=f(482),_=f(643),u=f(3734);class g extends u.AttributeData{constructor(){super(...arguments),this.content=0,this.fg=0,this.bg=0,this.extended=new u.ExtendedAttrs,this.combinedData=""}static fromCharData(M){const b=new g;return b.setFromCharData(M),b}isCombined(){return 2097152&this.content}getWidth(){return this.content>>22}getChars(){return 2097152&this.content?this.combinedData:2097151&this.content?(0,m.stringFromCodePoint)(2097151&this.content):""}getCode(){return this.isCombined()?this.combinedData.charCodeAt(this.combinedData.length-1):2097151&this.content}setFromCharData(M){this.fg=M[_.CHAR_DATA_ATTR_INDEX],this.bg=0;let b=!1;if(M[_.CHAR_DATA_CHAR_INDEX].length>2)b=!0;else if(M[_.CHAR_DATA_CHAR_INDEX].length===2){const d=M[_.CHAR_DATA_CHAR_INDEX].charCodeAt(0);if(55296<=d&&d<=56319){const l=M[_.CHAR_DATA_CHAR_INDEX].charCodeAt(1);56320<=l&&l<=57343?this.content=1024*(d-55296)+l-56320+65536|M[_.CHAR_DATA_WIDTH_INDEX]<<22:b=!0}else b=!0}else this.content=M[_.CHAR_DATA_CHAR_INDEX].charCodeAt(0)|M[_.CHAR_DATA_WIDTH_INDEX]<<22;b&&(this.combinedData=M[_.CHAR_DATA_CHAR_INDEX],this.content=2097152|M[_.CHAR_DATA_WIDTH_INDEX]<<22)}getAsCharData(){return[this.fg,this.getChars(),this.getWidth(),this.getCode()]}}c.CellData=g},643:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.WHITESPACE_CELL_CODE=c.WHITESPACE_CELL_WIDTH=c.WHITESPACE_CELL_CHAR=c.NULL_CELL_CODE=c.NULL_CELL_WIDTH=c.NULL_CELL_CHAR=c.CHAR_DATA_CODE_INDEX=c.CHAR_DATA_WIDTH_INDEX=c.CHAR_DATA_CHAR_INDEX=c.CHAR_DATA_ATTR_INDEX=c.DEFAULT_EXT=c.DEFAULT_ATTR=c.DEFAULT_COLOR=void 0,c.DEFAULT_COLOR=0,c.DEFAULT_ATTR=256|c.DEFAULT_COLOR<<9,c.DEFAULT_EXT=0,c.CHAR_DATA_ATTR_INDEX=0,c.CHAR_DATA_CHAR_INDEX=1,c.CHAR_DATA_WIDTH_INDEX=2,c.CHAR_DATA_CODE_INDEX=3,c.NULL_CELL_CHAR="",c.NULL_CELL_WIDTH=1,c.NULL_CELL_CODE=0,c.WHITESPACE_CELL_CHAR=" ",c.WHITESPACE_CELL_WIDTH=1,c.WHITESPACE_CELL_CODE=32},4863:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Marker=void 0;const m=f(8460),_=f(844);class u{get id(){return this._id}constructor(w){this.line=w,this.isDisposed=!1,this._disposables=[],this._id=u._nextId++,this._onDispose=this.register(new m.EventEmitter),this.onDispose=this._onDispose.event}dispose(){this.isDisposed||(this.isDisposed=!0,this.line=-1,this._onDispose.fire(),(0,_.disposeArray)(this._disposables),this._disposables.length=0)}register(w){return this._disposables.push(w),w}}c.Marker=u,u._nextId=1},7116:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.DEFAULT_CHARSET=c.CHARSETS=void 0,c.CHARSETS={},c.DEFAULT_CHARSET=c.CHARSETS.B,c.CHARSETS[0]={"`":"◆",a:"▒",b:"␉",c:"␌",d:"␍",e:"␊",f:"°",g:"±",h:"␤",i:"␋",j:"┘",k:"┐",l:"┌",m:"└",n:"┼",o:"⎺",p:"⎻",q:"─",r:"⎼",s:"⎽",t:"├",u:"┤",v:"┴",w:"┬",x:"│",y:"≤",z:"≥","{":"π","|":"≠","}":"£","~":"·"},c.CHARSETS.A={"#":"£"},c.CHARSETS.B=void 0,c.CHARSETS[4]={"#":"£","@":"¾","[":"ij","\\":"½","]":"|","{":"¨","|":"f","}":"¼","~":"´"},c.CHARSETS.C=c.CHARSETS[5]={"[":"Ä","\\":"Ö","]":"Å","^":"Ü","`":"é","{":"ä","|":"ö","}":"å","~":"ü"},c.CHARSETS.R={"#":"£","@":"à","[":"°","\\":"ç","]":"§","{":"é","|":"ù","}":"è","~":"¨"},c.CHARSETS.Q={"@":"à","[":"â","\\":"ç","]":"ê","^":"î","`":"ô","{":"é","|":"ù","}":"è","~":"û"},c.CHARSETS.K={"@":"§","[":"Ä","\\":"Ö","]":"Ü","{":"ä","|":"ö","}":"ü","~":"ß"},c.CHARSETS.Y={"#":"£","@":"§","[":"°","\\":"ç","]":"é","`":"ù","{":"à","|":"ò","}":"è","~":"ì"},c.CHARSETS.E=c.CHARSETS[6]={"@":"Ä","[":"Æ","\\":"Ø","]":"Å","^":"Ü","`":"ä","{":"æ","|":"ø","}":"å","~":"ü"},c.CHARSETS.Z={"#":"£","@":"§","[":"¡","\\":"Ñ","]":"¿","{":"°","|":"ñ","}":"ç"},c.CHARSETS.H=c.CHARSETS[7]={"@":"É","[":"Ä","\\":"Ö","]":"Å","^":"Ü","`":"é","{":"ä","|":"ö","}":"å","~":"ü"},c.CHARSETS["="]={"#":"ù","@":"à","[":"é","\\":"ç","]":"ê","^":"î",_:"è","`":"ô","{":"ä","|":"ö","}":"ü","~":"û"}},2584:(z,c)=>{var f,m,_;Object.defineProperty(c,"__esModule",{value:!0}),c.C1_ESCAPED=c.C1=c.C0=void 0,(function(u){u.NUL="\0",u.SOH="",u.STX="",u.ETX="",u.EOT="",u.ENQ="",u.ACK="",u.BEL="\x07",u.BS="\b",u.HT="	",u.LF=`
`,u.VT="\v",u.FF="\f",u.CR="\r",u.SO="",u.SI="",u.DLE="",u.DC1="",u.DC2="",u.DC3="",u.DC4="",u.NAK="",u.SYN="",u.ETB="",u.CAN="",u.EM="",u.SUB="",u.ESC="\x1B",u.FS="",u.GS="",u.RS="",u.US="",u.SP=" ",u.DEL=""})(f||(c.C0=f={})),(function(u){u.PAD="",u.HOP="",u.BPH="",u.NBH="",u.IND="",u.NEL="",u.SSA="",u.ESA="",u.HTS="",u.HTJ="",u.VTS="",u.PLD="",u.PLU="",u.RI="",u.SS2="",u.SS3="",u.DCS="",u.PU1="",u.PU2="",u.STS="",u.CCH="",u.MW="",u.SPA="",u.EPA="",u.SOS="",u.SGCI="",u.SCI="",u.CSI="",u.ST="",u.OSC="",u.PM="",u.APC=""})(m||(c.C1=m={})),(function(u){u.ST=`${f.ESC}\\`})(_||(c.C1_ESCAPED=_={}))},7399:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.evaluateKeyboardEvent=void 0;const m=f(2584),_={48:["0",")"],49:["1","!"],50:["2","@"],51:["3","#"],52:["4","$"],53:["5","%"],54:["6","^"],55:["7","&"],56:["8","*"],57:["9","("],186:[";",":"],187:["=","+"],188:[",","<"],189:["-","_"],190:[".",">"],191:["/","?"],192:["`","~"],219:["[","{"],220:["\\","|"],221:["]","}"],222:["'",'"']};c.evaluateKeyboardEvent=function(u,g,w,M){const b={type:0,cancel:!1,key:void 0},d=(u.shiftKey?1:0)|(u.altKey?2:0)|(u.ctrlKey?4:0)|(u.metaKey?8:0);switch(u.keyCode){case 0:u.key==="UIKeyInputUpArrow"?b.key=g?m.C0.ESC+"OA":m.C0.ESC+"[A":u.key==="UIKeyInputLeftArrow"?b.key=g?m.C0.ESC+"OD":m.C0.ESC+"[D":u.key==="UIKeyInputRightArrow"?b.key=g?m.C0.ESC+"OC":m.C0.ESC+"[C":u.key==="UIKeyInputDownArrow"&&(b.key=g?m.C0.ESC+"OB":m.C0.ESC+"[B");break;case 8:b.key=u.ctrlKey?"\b":m.C0.DEL,u.altKey&&(b.key=m.C0.ESC+b.key);break;case 9:if(u.shiftKey){b.key=m.C0.ESC+"[Z";break}b.key=m.C0.HT,b.cancel=!0;break;case 13:b.key=u.altKey?m.C0.ESC+m.C0.CR:m.C0.CR,b.cancel=!0;break;case 27:b.key=m.C0.ESC,u.altKey&&(b.key=m.C0.ESC+m.C0.ESC),b.cancel=!0;break;case 37:if(u.metaKey)break;d?(b.key=m.C0.ESC+"[1;"+(d+1)+"D",b.key===m.C0.ESC+"[1;3D"&&(b.key=m.C0.ESC+(w?"b":"[1;5D"))):b.key=g?m.C0.ESC+"OD":m.C0.ESC+"[D";break;case 39:if(u.metaKey)break;d?(b.key=m.C0.ESC+"[1;"+(d+1)+"C",b.key===m.C0.ESC+"[1;3C"&&(b.key=m.C0.ESC+(w?"f":"[1;5C"))):b.key=g?m.C0.ESC+"OC":m.C0.ESC+"[C";break;case 38:if(u.metaKey)break;d?(b.key=m.C0.ESC+"[1;"+(d+1)+"A",w||b.key!==m.C0.ESC+"[1;3A"||(b.key=m.C0.ESC+"[1;5A")):b.key=g?m.C0.ESC+"OA":m.C0.ESC+"[A";break;case 40:if(u.metaKey)break;d?(b.key=m.C0.ESC+"[1;"+(d+1)+"B",w||b.key!==m.C0.ESC+"[1;3B"||(b.key=m.C0.ESC+"[1;5B")):b.key=g?m.C0.ESC+"OB":m.C0.ESC+"[B";break;case 45:u.shiftKey||u.ctrlKey||(b.key=m.C0.ESC+"[2~");break;case 46:b.key=d?m.C0.ESC+"[3;"+(d+1)+"~":m.C0.ESC+"[3~";break;case 36:b.key=d?m.C0.ESC+"[1;"+(d+1)+"H":g?m.C0.ESC+"OH":m.C0.ESC+"[H";break;case 35:b.key=d?m.C0.ESC+"[1;"+(d+1)+"F":g?m.C0.ESC+"OF":m.C0.ESC+"[F";break;case 33:u.shiftKey?b.type=2:u.ctrlKey?b.key=m.C0.ESC+"[5;"+(d+1)+"~":b.key=m.C0.ESC+"[5~";break;case 34:u.shiftKey?b.type=3:u.ctrlKey?b.key=m.C0.ESC+"[6;"+(d+1)+"~":b.key=m.C0.ESC+"[6~";break;case 112:b.key=d?m.C0.ESC+"[1;"+(d+1)+"P":m.C0.ESC+"OP";break;case 113:b.key=d?m.C0.ESC+"[1;"+(d+1)+"Q":m.C0.ESC+"OQ";break;case 114:b.key=d?m.C0.ESC+"[1;"+(d+1)+"R":m.C0.ESC+"OR";break;case 115:b.key=d?m.C0.ESC+"[1;"+(d+1)+"S":m.C0.ESC+"OS";break;case 116:b.key=d?m.C0.ESC+"[15;"+(d+1)+"~":m.C0.ESC+"[15~";break;case 117:b.key=d?m.C0.ESC+"[17;"+(d+1)+"~":m.C0.ESC+"[17~";break;case 118:b.key=d?m.C0.ESC+"[18;"+(d+1)+"~":m.C0.ESC+"[18~";break;case 119:b.key=d?m.C0.ESC+"[19;"+(d+1)+"~":m.C0.ESC+"[19~";break;case 120:b.key=d?m.C0.ESC+"[20;"+(d+1)+"~":m.C0.ESC+"[20~";break;case 121:b.key=d?m.C0.ESC+"[21;"+(d+1)+"~":m.C0.ESC+"[21~";break;case 122:b.key=d?m.C0.ESC+"[23;"+(d+1)+"~":m.C0.ESC+"[23~";break;case 123:b.key=d?m.C0.ESC+"[24;"+(d+1)+"~":m.C0.ESC+"[24~";break;default:if(!u.ctrlKey||u.shiftKey||u.altKey||u.metaKey)if(w&&!M||!u.altKey||u.metaKey)!w||u.altKey||u.ctrlKey||u.shiftKey||!u.metaKey?u.key&&!u.ctrlKey&&!u.altKey&&!u.metaKey&&u.keyCode>=48&&u.key.length===1?b.key=u.key:u.key&&u.ctrlKey&&(u.key==="_"&&(b.key=m.C0.US),u.key==="@"&&(b.key=m.C0.NUL)):u.keyCode===65&&(b.type=1);else{const l=_[u.keyCode],o=l==null?void 0:l[u.shiftKey?1:0];if(o)b.key=m.C0.ESC+o;else if(u.keyCode>=65&&u.keyCode<=90){const h=u.ctrlKey?u.keyCode-64:u.keyCode+32;let v=String.fromCharCode(h);u.shiftKey&&(v=v.toUpperCase()),b.key=m.C0.ESC+v}else if(u.keyCode===32)b.key=m.C0.ESC+(u.ctrlKey?m.C0.NUL:" ");else if(u.key==="Dead"&&u.code.startsWith("Key")){let h=u.code.slice(3,4);u.shiftKey||(h=h.toLowerCase()),b.key=m.C0.ESC+h,b.cancel=!0}}else u.keyCode>=65&&u.keyCode<=90?b.key=String.fromCharCode(u.keyCode-64):u.keyCode===32?b.key=m.C0.NUL:u.keyCode>=51&&u.keyCode<=55?b.key=String.fromCharCode(u.keyCode-51+27):u.keyCode===56?b.key=m.C0.DEL:u.keyCode===219?b.key=m.C0.ESC:u.keyCode===220?b.key=m.C0.FS:u.keyCode===221&&(b.key=m.C0.GS)}return b}},482:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Utf8ToUtf32=c.StringToUtf32=c.utf32ToString=c.stringFromCodePoint=void 0,c.stringFromCodePoint=function(f){return f>65535?(f-=65536,String.fromCharCode(55296+(f>>10))+String.fromCharCode(f%1024+56320)):String.fromCharCode(f)},c.utf32ToString=function(f,m=0,_=f.length){let u="";for(let g=m;g<_;++g){let w=f[g];w>65535?(w-=65536,u+=String.fromCharCode(55296+(w>>10))+String.fromCharCode(w%1024+56320)):u+=String.fromCharCode(w)}return u},c.StringToUtf32=class{constructor(){this._interim=0}clear(){this._interim=0}decode(f,m){const _=f.length;if(!_)return 0;let u=0,g=0;if(this._interim){const w=f.charCodeAt(g++);56320<=w&&w<=57343?m[u++]=1024*(this._interim-55296)+w-56320+65536:(m[u++]=this._interim,m[u++]=w),this._interim=0}for(let w=g;w<_;++w){const M=f.charCodeAt(w);if(55296<=M&&M<=56319){if(++w>=_)return this._interim=M,u;const b=f.charCodeAt(w);56320<=b&&b<=57343?m[u++]=1024*(M-55296)+b-56320+65536:(m[u++]=M,m[u++]=b)}else M!==65279&&(m[u++]=M)}return u}},c.Utf8ToUtf32=class{constructor(){this.interim=new Uint8Array(3)}clear(){this.interim.fill(0)}decode(f,m){const _=f.length;if(!_)return 0;let u,g,w,M,b=0,d=0,l=0;if(this.interim[0]){let v=!1,T=this.interim[0];T&=(224&T)==192?31:(240&T)==224?15:7;let S,C=0;for(;(S=63&this.interim[++C])&&C<4;)T<<=6,T|=S;const y=(224&this.interim[0])==192?2:(240&this.interim[0])==224?3:4,D=y-C;for(;l<D;){if(l>=_)return 0;if(S=f[l++],(192&S)!=128){l--,v=!0;break}this.interim[C++]=S,T<<=6,T|=63&S}v||(y===2?T<128?l--:m[b++]=T:y===3?T<2048||T>=55296&&T<=57343||T===65279||(m[b++]=T):T<65536||T>1114111||(m[b++]=T)),this.interim.fill(0)}const o=_-4;let h=l;for(;h<_;){for(;!(!(h<o)||128&(u=f[h])||128&(g=f[h+1])||128&(w=f[h+2])||128&(M=f[h+3]));)m[b++]=u,m[b++]=g,m[b++]=w,m[b++]=M,h+=4;if(u=f[h++],u<128)m[b++]=u;else if((224&u)==192){if(h>=_)return this.interim[0]=u,b;if(g=f[h++],(192&g)!=128){h--;continue}if(d=(31&u)<<6|63&g,d<128){h--;continue}m[b++]=d}else if((240&u)==224){if(h>=_)return this.interim[0]=u,b;if(g=f[h++],(192&g)!=128){h--;continue}if(h>=_)return this.interim[0]=u,this.interim[1]=g,b;if(w=f[h++],(192&w)!=128){h--;continue}if(d=(15&u)<<12|(63&g)<<6|63&w,d<2048||d>=55296&&d<=57343||d===65279)continue;m[b++]=d}else if((248&u)==240){if(h>=_)return this.interim[0]=u,b;if(g=f[h++],(192&g)!=128){h--;continue}if(h>=_)return this.interim[0]=u,this.interim[1]=g,b;if(w=f[h++],(192&w)!=128){h--;continue}if(h>=_)return this.interim[0]=u,this.interim[1]=g,this.interim[2]=w,b;if(M=f[h++],(192&M)!=128){h--;continue}if(d=(7&u)<<18|(63&g)<<12|(63&w)<<6|63&M,d<65536||d>1114111)continue;m[b++]=d}}return b}}},225:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.UnicodeV6=void 0;const m=f(1480),_=[[768,879],[1155,1158],[1160,1161],[1425,1469],[1471,1471],[1473,1474],[1476,1477],[1479,1479],[1536,1539],[1552,1557],[1611,1630],[1648,1648],[1750,1764],[1767,1768],[1770,1773],[1807,1807],[1809,1809],[1840,1866],[1958,1968],[2027,2035],[2305,2306],[2364,2364],[2369,2376],[2381,2381],[2385,2388],[2402,2403],[2433,2433],[2492,2492],[2497,2500],[2509,2509],[2530,2531],[2561,2562],[2620,2620],[2625,2626],[2631,2632],[2635,2637],[2672,2673],[2689,2690],[2748,2748],[2753,2757],[2759,2760],[2765,2765],[2786,2787],[2817,2817],[2876,2876],[2879,2879],[2881,2883],[2893,2893],[2902,2902],[2946,2946],[3008,3008],[3021,3021],[3134,3136],[3142,3144],[3146,3149],[3157,3158],[3260,3260],[3263,3263],[3270,3270],[3276,3277],[3298,3299],[3393,3395],[3405,3405],[3530,3530],[3538,3540],[3542,3542],[3633,3633],[3636,3642],[3655,3662],[3761,3761],[3764,3769],[3771,3772],[3784,3789],[3864,3865],[3893,3893],[3895,3895],[3897,3897],[3953,3966],[3968,3972],[3974,3975],[3984,3991],[3993,4028],[4038,4038],[4141,4144],[4146,4146],[4150,4151],[4153,4153],[4184,4185],[4448,4607],[4959,4959],[5906,5908],[5938,5940],[5970,5971],[6002,6003],[6068,6069],[6071,6077],[6086,6086],[6089,6099],[6109,6109],[6155,6157],[6313,6313],[6432,6434],[6439,6440],[6450,6450],[6457,6459],[6679,6680],[6912,6915],[6964,6964],[6966,6970],[6972,6972],[6978,6978],[7019,7027],[7616,7626],[7678,7679],[8203,8207],[8234,8238],[8288,8291],[8298,8303],[8400,8431],[12330,12335],[12441,12442],[43014,43014],[43019,43019],[43045,43046],[64286,64286],[65024,65039],[65056,65059],[65279,65279],[65529,65531]],u=[[68097,68099],[68101,68102],[68108,68111],[68152,68154],[68159,68159],[119143,119145],[119155,119170],[119173,119179],[119210,119213],[119362,119364],[917505,917505],[917536,917631],[917760,917999]];let g;c.UnicodeV6=class{constructor(){if(this.version="6",!g){g=new Uint8Array(65536),g.fill(1),g[0]=0,g.fill(0,1,32),g.fill(0,127,160),g.fill(2,4352,4448),g[9001]=2,g[9002]=2,g.fill(2,11904,42192),g[12351]=1,g.fill(2,44032,55204),g.fill(2,63744,64256),g.fill(2,65040,65050),g.fill(2,65072,65136),g.fill(2,65280,65377),g.fill(2,65504,65511);for(let w=0;w<_.length;++w)g.fill(0,_[w][0],_[w][1]+1)}}wcwidth(w){return w<32?0:w<127?1:w<65536?g[w]:(function(M,b){let d,l=0,o=b.length-1;if(M<b[0][0]||M>b[o][1])return!1;for(;o>=l;)if(d=l+o>>1,M>b[d][1])l=d+1;else{if(!(M<b[d][0]))return!0;o=d-1}return!1})(w,u)?0:w>=131072&&w<=196605||w>=196608&&w<=262141?2:1}charProperties(w,M){let b=this.wcwidth(w),d=b===0&&M!==0;if(d){const l=m.UnicodeService.extractWidth(M);l===0?d=!1:l>b&&(b=l)}return m.UnicodeService.createPropertyValue(0,b,d)}}},5981:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.WriteBuffer=void 0;const m=f(8460),_=f(844);class u extends _.Disposable{constructor(w){super(),this._action=w,this._writeBuffer=[],this._callbacks=[],this._pendingData=0,this._bufferOffset=0,this._isSyncWriting=!1,this._syncCalls=0,this._didUserInput=!1,this._onWriteParsed=this.register(new m.EventEmitter),this.onWriteParsed=this._onWriteParsed.event}handleUserInput(){this._didUserInput=!0}writeSync(w,M){if(M!==void 0&&this._syncCalls>M)return void(this._syncCalls=0);if(this._pendingData+=w.length,this._writeBuffer.push(w),this._callbacks.push(void 0),this._syncCalls++,this._isSyncWriting)return;let b;for(this._isSyncWriting=!0;b=this._writeBuffer.shift();){this._action(b);const d=this._callbacks.shift();d&&d()}this._pendingData=0,this._bufferOffset=2147483647,this._isSyncWriting=!1,this._syncCalls=0}write(w,M){if(this._pendingData>5e7)throw new Error("write data discarded, use flow control to avoid losing data");if(!this._writeBuffer.length){if(this._bufferOffset=0,this._didUserInput)return this._didUserInput=!1,this._pendingData+=w.length,this._writeBuffer.push(w),this._callbacks.push(M),void this._innerWrite();setTimeout((()=>this._innerWrite()))}this._pendingData+=w.length,this._writeBuffer.push(w),this._callbacks.push(M)}_innerWrite(w=0,M=!0){const b=w||Date.now();for(;this._writeBuffer.length>this._bufferOffset;){const d=this._writeBuffer[this._bufferOffset],l=this._action(d,M);if(l){const h=v=>Date.now()-b>=12?setTimeout((()=>this._innerWrite(0,v))):this._innerWrite(b,v);return void l.catch((v=>(queueMicrotask((()=>{throw v})),Promise.resolve(!1)))).then(h)}const o=this._callbacks[this._bufferOffset];if(o&&o(),this._bufferOffset++,this._pendingData-=d.length,Date.now()-b>=12)break}this._writeBuffer.length>this._bufferOffset?(this._bufferOffset>50&&(this._writeBuffer=this._writeBuffer.slice(this._bufferOffset),this._callbacks=this._callbacks.slice(this._bufferOffset),this._bufferOffset=0),setTimeout((()=>this._innerWrite()))):(this._writeBuffer.length=0,this._callbacks.length=0,this._pendingData=0,this._bufferOffset=0),this._onWriteParsed.fire()}}c.WriteBuffer=u},5941:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.toRgbString=c.parseColor=void 0;const f=/^([\da-f])\/([\da-f])\/([\da-f])$|^([\da-f]{2})\/([\da-f]{2})\/([\da-f]{2})$|^([\da-f]{3})\/([\da-f]{3})\/([\da-f]{3})$|^([\da-f]{4})\/([\da-f]{4})\/([\da-f]{4})$/,m=/^[\da-f]+$/;function _(u,g){const w=u.toString(16),M=w.length<2?"0"+w:w;switch(g){case 4:return w[0];case 8:return M;case 12:return(M+M).slice(0,3);default:return M+M}}c.parseColor=function(u){if(!u)return;let g=u.toLowerCase();if(g.indexOf("rgb:")===0){g=g.slice(4);const w=f.exec(g);if(w){const M=w[1]?15:w[4]?255:w[7]?4095:65535;return[Math.round(parseInt(w[1]||w[4]||w[7]||w[10],16)/M*255),Math.round(parseInt(w[2]||w[5]||w[8]||w[11],16)/M*255),Math.round(parseInt(w[3]||w[6]||w[9]||w[12],16)/M*255)]}}else if(g.indexOf("#")===0&&(g=g.slice(1),m.exec(g)&&[3,6,9,12].includes(g.length))){const w=g.length/3,M=[0,0,0];for(let b=0;b<3;++b){const d=parseInt(g.slice(w*b,w*b+w),16);M[b]=w===1?d<<4:w===2?d:w===3?d>>4:d>>8}return M}},c.toRgbString=function(u,g=16){const[w,M,b]=u;return`rgb:${_(w,g)}/${_(M,g)}/${_(b,g)}`}},5770:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.PAYLOAD_LIMIT=void 0,c.PAYLOAD_LIMIT=1e7},6351:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.DcsHandler=c.DcsParser=void 0;const m=f(482),_=f(8742),u=f(5770),g=[];c.DcsParser=class{constructor(){this._handlers=Object.create(null),this._active=g,this._ident=0,this._handlerFb=()=>{},this._stack={paused:!1,loopPosition:0,fallThrough:!1}}dispose(){this._handlers=Object.create(null),this._handlerFb=()=>{},this._active=g}registerHandler(M,b){this._handlers[M]===void 0&&(this._handlers[M]=[]);const d=this._handlers[M];return d.push(b),{dispose:()=>{const l=d.indexOf(b);l!==-1&&d.splice(l,1)}}}clearHandler(M){this._handlers[M]&&delete this._handlers[M]}setHandlerFallback(M){this._handlerFb=M}reset(){if(this._active.length)for(let M=this._stack.paused?this._stack.loopPosition-1:this._active.length-1;M>=0;--M)this._active[M].unhook(!1);this._stack.paused=!1,this._active=g,this._ident=0}hook(M,b){if(this.reset(),this._ident=M,this._active=this._handlers[M]||g,this._active.length)for(let d=this._active.length-1;d>=0;d--)this._active[d].hook(b);else this._handlerFb(this._ident,"HOOK",b)}put(M,b,d){if(this._active.length)for(let l=this._active.length-1;l>=0;l--)this._active[l].put(M,b,d);else this._handlerFb(this._ident,"PUT",(0,m.utf32ToString)(M,b,d))}unhook(M,b=!0){if(this._active.length){let d=!1,l=this._active.length-1,o=!1;if(this._stack.paused&&(l=this._stack.loopPosition-1,d=b,o=this._stack.fallThrough,this._stack.paused=!1),!o&&d===!1){for(;l>=0&&(d=this._active[l].unhook(M),d!==!0);l--)if(d instanceof Promise)return this._stack.paused=!0,this._stack.loopPosition=l,this._stack.fallThrough=!1,d;l--}for(;l>=0;l--)if(d=this._active[l].unhook(!1),d instanceof Promise)return this._stack.paused=!0,this._stack.loopPosition=l,this._stack.fallThrough=!0,d}else this._handlerFb(this._ident,"UNHOOK",M);this._active=g,this._ident=0}};const w=new _.Params;w.addParam(0),c.DcsHandler=class{constructor(M){this._handler=M,this._data="",this._params=w,this._hitLimit=!1}hook(M){this._params=M.length>1||M.params[0]?M.clone():w,this._data="",this._hitLimit=!1}put(M,b,d){this._hitLimit||(this._data+=(0,m.utf32ToString)(M,b,d),this._data.length>u.PAYLOAD_LIMIT&&(this._data="",this._hitLimit=!0))}unhook(M){let b=!1;if(this._hitLimit)b=!1;else if(M&&(b=this._handler(this._data,this._params),b instanceof Promise))return b.then((d=>(this._params=w,this._data="",this._hitLimit=!1,d)));return this._params=w,this._data="",this._hitLimit=!1,b}}},2015:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.EscapeSequenceParser=c.VT500_TRANSITION_TABLE=c.TransitionTable=void 0;const m=f(844),_=f(8742),u=f(6242),g=f(6351);class w{constructor(l){this.table=new Uint8Array(l)}setDefault(l,o){this.table.fill(l<<4|o)}add(l,o,h,v){this.table[o<<8|l]=h<<4|v}addMany(l,o,h,v){for(let T=0;T<l.length;T++)this.table[o<<8|l[T]]=h<<4|v}}c.TransitionTable=w;const M=160;c.VT500_TRANSITION_TABLE=(function(){const d=new w(4095),l=Array.apply(null,Array(256)).map(((C,y)=>y)),o=(C,y)=>l.slice(C,y),h=o(32,127),v=o(0,24);v.push(25),v.push.apply(v,o(28,32));const T=o(0,14);let S;for(S in d.setDefault(1,0),d.addMany(h,0,2,0),T)d.addMany([24,26,153,154],S,3,0),d.addMany(o(128,144),S,3,0),d.addMany(o(144,152),S,3,0),d.add(156,S,0,0),d.add(27,S,11,1),d.add(157,S,4,8),d.addMany([152,158,159],S,0,7),d.add(155,S,11,3),d.add(144,S,11,9);return d.addMany(v,0,3,0),d.addMany(v,1,3,1),d.add(127,1,0,1),d.addMany(v,8,0,8),d.addMany(v,3,3,3),d.add(127,3,0,3),d.addMany(v,4,3,4),d.add(127,4,0,4),d.addMany(v,6,3,6),d.addMany(v,5,3,5),d.add(127,5,0,5),d.addMany(v,2,3,2),d.add(127,2,0,2),d.add(93,1,4,8),d.addMany(h,8,5,8),d.add(127,8,5,8),d.addMany([156,27,24,26,7],8,6,0),d.addMany(o(28,32),8,0,8),d.addMany([88,94,95],1,0,7),d.addMany(h,7,0,7),d.addMany(v,7,0,7),d.add(156,7,0,0),d.add(127,7,0,7),d.add(91,1,11,3),d.addMany(o(64,127),3,7,0),d.addMany(o(48,60),3,8,4),d.addMany([60,61,62,63],3,9,4),d.addMany(o(48,60),4,8,4),d.addMany(o(64,127),4,7,0),d.addMany([60,61,62,63],4,0,6),d.addMany(o(32,64),6,0,6),d.add(127,6,0,6),d.addMany(o(64,127),6,0,0),d.addMany(o(32,48),3,9,5),d.addMany(o(32,48),5,9,5),d.addMany(o(48,64),5,0,6),d.addMany(o(64,127),5,7,0),d.addMany(o(32,48),4,9,5),d.addMany(o(32,48),1,9,2),d.addMany(o(32,48),2,9,2),d.addMany(o(48,127),2,10,0),d.addMany(o(48,80),1,10,0),d.addMany(o(81,88),1,10,0),d.addMany([89,90,92],1,10,0),d.addMany(o(96,127),1,10,0),d.add(80,1,11,9),d.addMany(v,9,0,9),d.add(127,9,0,9),d.addMany(o(28,32),9,0,9),d.addMany(o(32,48),9,9,12),d.addMany(o(48,60),9,8,10),d.addMany([60,61,62,63],9,9,10),d.addMany(v,11,0,11),d.addMany(o(32,128),11,0,11),d.addMany(o(28,32),11,0,11),d.addMany(v,10,0,10),d.add(127,10,0,10),d.addMany(o(28,32),10,0,10),d.addMany(o(48,60),10,8,10),d.addMany([60,61,62,63],10,0,11),d.addMany(o(32,48),10,9,12),d.addMany(v,12,0,12),d.add(127,12,0,12),d.addMany(o(28,32),12,0,12),d.addMany(o(32,48),12,9,12),d.addMany(o(48,64),12,0,11),d.addMany(o(64,127),12,12,13),d.addMany(o(64,127),10,12,13),d.addMany(o(64,127),9,12,13),d.addMany(v,13,13,13),d.addMany(h,13,13,13),d.add(127,13,0,13),d.addMany([27,156,24,26],13,14,0),d.add(M,0,2,0),d.add(M,8,5,8),d.add(M,6,0,6),d.add(M,11,0,11),d.add(M,13,13,13),d})();class b extends m.Disposable{constructor(l=c.VT500_TRANSITION_TABLE){super(),this._transitions=l,this._parseStack={state:0,handlers:[],handlerPos:0,transition:0,chunkPos:0},this.initialState=0,this.currentState=this.initialState,this._params=new _.Params,this._params.addParam(0),this._collect=0,this.precedingJoinState=0,this._printHandlerFb=(o,h,v)=>{},this._executeHandlerFb=o=>{},this._csiHandlerFb=(o,h)=>{},this._escHandlerFb=o=>{},this._errorHandlerFb=o=>o,this._printHandler=this._printHandlerFb,this._executeHandlers=Object.create(null),this._csiHandlers=Object.create(null),this._escHandlers=Object.create(null),this.register((0,m.toDisposable)((()=>{this._csiHandlers=Object.create(null),this._executeHandlers=Object.create(null),this._escHandlers=Object.create(null)}))),this._oscParser=this.register(new u.OscParser),this._dcsParser=this.register(new g.DcsParser),this._errorHandler=this._errorHandlerFb,this.registerEscHandler({final:"\\"},(()=>!0))}_identifier(l,o=[64,126]){let h=0;if(l.prefix){if(l.prefix.length>1)throw new Error("only one byte as prefix supported");if(h=l.prefix.charCodeAt(0),h&&60>h||h>63)throw new Error("prefix must be in range 0x3c .. 0x3f")}if(l.intermediates){if(l.intermediates.length>2)throw new Error("only two bytes as intermediates are supported");for(let T=0;T<l.intermediates.length;++T){const S=l.intermediates.charCodeAt(T);if(32>S||S>47)throw new Error("intermediate must be in range 0x20 .. 0x2f");h<<=8,h|=S}}if(l.final.length!==1)throw new Error("final must be a single byte");const v=l.final.charCodeAt(0);if(o[0]>v||v>o[1])throw new Error(`final must be in range ${o[0]} .. ${o[1]}`);return h<<=8,h|=v,h}identToString(l){const o=[];for(;l;)o.push(String.fromCharCode(255&l)),l>>=8;return o.reverse().join("")}setPrintHandler(l){this._printHandler=l}clearPrintHandler(){this._printHandler=this._printHandlerFb}registerEscHandler(l,o){const h=this._identifier(l,[48,126]);this._escHandlers[h]===void 0&&(this._escHandlers[h]=[]);const v=this._escHandlers[h];return v.push(o),{dispose:()=>{const T=v.indexOf(o);T!==-1&&v.splice(T,1)}}}clearEscHandler(l){this._escHandlers[this._identifier(l,[48,126])]&&delete this._escHandlers[this._identifier(l,[48,126])]}setEscHandlerFallback(l){this._escHandlerFb=l}setExecuteHandler(l,o){this._executeHandlers[l.charCodeAt(0)]=o}clearExecuteHandler(l){this._executeHandlers[l.charCodeAt(0)]&&delete this._executeHandlers[l.charCodeAt(0)]}setExecuteHandlerFallback(l){this._executeHandlerFb=l}registerCsiHandler(l,o){const h=this._identifier(l);this._csiHandlers[h]===void 0&&(this._csiHandlers[h]=[]);const v=this._csiHandlers[h];return v.push(o),{dispose:()=>{const T=v.indexOf(o);T!==-1&&v.splice(T,1)}}}clearCsiHandler(l){this._csiHandlers[this._identifier(l)]&&delete this._csiHandlers[this._identifier(l)]}setCsiHandlerFallback(l){this._csiHandlerFb=l}registerDcsHandler(l,o){return this._dcsParser.registerHandler(this._identifier(l),o)}clearDcsHandler(l){this._dcsParser.clearHandler(this._identifier(l))}setDcsHandlerFallback(l){this._dcsParser.setHandlerFallback(l)}registerOscHandler(l,o){return this._oscParser.registerHandler(l,o)}clearOscHandler(l){this._oscParser.clearHandler(l)}setOscHandlerFallback(l){this._oscParser.setHandlerFallback(l)}setErrorHandler(l){this._errorHandler=l}clearErrorHandler(){this._errorHandler=this._errorHandlerFb}reset(){this.currentState=this.initialState,this._oscParser.reset(),this._dcsParser.reset(),this._params.reset(),this._params.addParam(0),this._collect=0,this.precedingJoinState=0,this._parseStack.state!==0&&(this._parseStack.state=2,this._parseStack.handlers=[])}_preserveStack(l,o,h,v,T){this._parseStack.state=l,this._parseStack.handlers=o,this._parseStack.handlerPos=h,this._parseStack.transition=v,this._parseStack.chunkPos=T}parse(l,o,h){let v,T=0,S=0,C=0;if(this._parseStack.state)if(this._parseStack.state===2)this._parseStack.state=0,C=this._parseStack.chunkPos+1;else{if(h===void 0||this._parseStack.state===1)throw this._parseStack.state=1,new Error("improper continuation due to previous async handler, giving up parsing");const y=this._parseStack.handlers;let D=this._parseStack.handlerPos-1;switch(this._parseStack.state){case 3:if(h===!1&&D>-1){for(;D>=0&&(v=y[D](this._params),v!==!0);D--)if(v instanceof Promise)return this._parseStack.handlerPos=D,v}this._parseStack.handlers=[];break;case 4:if(h===!1&&D>-1){for(;D>=0&&(v=y[D](),v!==!0);D--)if(v instanceof Promise)return this._parseStack.handlerPos=D,v}this._parseStack.handlers=[];break;case 6:if(T=l[this._parseStack.chunkPos],v=this._dcsParser.unhook(T!==24&&T!==26,h),v)return v;T===27&&(this._parseStack.transition|=1),this._params.reset(),this._params.addParam(0),this._collect=0;break;case 5:if(T=l[this._parseStack.chunkPos],v=this._oscParser.end(T!==24&&T!==26,h),v)return v;T===27&&(this._parseStack.transition|=1),this._params.reset(),this._params.addParam(0),this._collect=0}this._parseStack.state=0,C=this._parseStack.chunkPos+1,this.precedingJoinState=0,this.currentState=15&this._parseStack.transition}for(let y=C;y<o;++y){switch(T=l[y],S=this._transitions.table[this.currentState<<8|(T<160?T:M)],S>>4){case 2:for(let B=y+1;;++B){if(B>=o||(T=l[B])<32||T>126&&T<M){this._printHandler(l,y,B),y=B-1;break}if(++B>=o||(T=l[B])<32||T>126&&T<M){this._printHandler(l,y,B),y=B-1;break}if(++B>=o||(T=l[B])<32||T>126&&T<M){this._printHandler(l,y,B),y=B-1;break}if(++B>=o||(T=l[B])<32||T>126&&T<M){this._printHandler(l,y,B),y=B-1;break}}break;case 3:this._executeHandlers[T]?this._executeHandlers[T]():this._executeHandlerFb(T),this.precedingJoinState=0;break;case 0:break;case 1:if(this._errorHandler({position:y,code:T,currentState:this.currentState,collect:this._collect,params:this._params,abort:!1}).abort)return;break;case 7:const D=this._csiHandlers[this._collect<<8|T];let $=D?D.length-1:-1;for(;$>=0&&(v=D[$](this._params),v!==!0);$--)if(v instanceof Promise)return this._preserveStack(3,D,$,S,y),v;$<0&&this._csiHandlerFb(this._collect<<8|T,this._params),this.precedingJoinState=0;break;case 8:do switch(T){case 59:this._params.addParam(0);break;case 58:this._params.addSubParam(-1);break;default:this._params.addDigit(T-48)}while(++y<o&&(T=l[y])>47&&T<60);y--;break;case 9:this._collect<<=8,this._collect|=T;break;case 10:const q=this._escHandlers[this._collect<<8|T];let V=q?q.length-1:-1;for(;V>=0&&(v=q[V](),v!==!0);V--)if(v instanceof Promise)return this._preserveStack(4,q,V,S,y),v;V<0&&this._escHandlerFb(this._collect<<8|T),this.precedingJoinState=0;break;case 11:this._params.reset(),this._params.addParam(0),this._collect=0;break;case 12:this._dcsParser.hook(this._collect<<8|T,this._params);break;case 13:for(let B=y+1;;++B)if(B>=o||(T=l[B])===24||T===26||T===27||T>127&&T<M){this._dcsParser.put(l,y,B),y=B-1;break}break;case 14:if(v=this._dcsParser.unhook(T!==24&&T!==26),v)return this._preserveStack(6,[],0,S,y),v;T===27&&(S|=1),this._params.reset(),this._params.addParam(0),this._collect=0,this.precedingJoinState=0;break;case 4:this._oscParser.start();break;case 5:for(let B=y+1;;B++)if(B>=o||(T=l[B])<32||T>127&&T<M){this._oscParser.put(l,y,B),y=B-1;break}break;case 6:if(v=this._oscParser.end(T!==24&&T!==26),v)return this._preserveStack(5,[],0,S,y),v;T===27&&(S|=1),this._params.reset(),this._params.addParam(0),this._collect=0,this.precedingJoinState=0}this.currentState=15&S}}}c.EscapeSequenceParser=b},6242:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.OscHandler=c.OscParser=void 0;const m=f(5770),_=f(482),u=[];c.OscParser=class{constructor(){this._state=0,this._active=u,this._id=-1,this._handlers=Object.create(null),this._handlerFb=()=>{},this._stack={paused:!1,loopPosition:0,fallThrough:!1}}registerHandler(g,w){this._handlers[g]===void 0&&(this._handlers[g]=[]);const M=this._handlers[g];return M.push(w),{dispose:()=>{const b=M.indexOf(w);b!==-1&&M.splice(b,1)}}}clearHandler(g){this._handlers[g]&&delete this._handlers[g]}setHandlerFallback(g){this._handlerFb=g}dispose(){this._handlers=Object.create(null),this._handlerFb=()=>{},this._active=u}reset(){if(this._state===2)for(let g=this._stack.paused?this._stack.loopPosition-1:this._active.length-1;g>=0;--g)this._active[g].end(!1);this._stack.paused=!1,this._active=u,this._id=-1,this._state=0}_start(){if(this._active=this._handlers[this._id]||u,this._active.length)for(let g=this._active.length-1;g>=0;g--)this._active[g].start();else this._handlerFb(this._id,"START")}_put(g,w,M){if(this._active.length)for(let b=this._active.length-1;b>=0;b--)this._active[b].put(g,w,M);else this._handlerFb(this._id,"PUT",(0,_.utf32ToString)(g,w,M))}start(){this.reset(),this._state=1}put(g,w,M){if(this._state!==3){if(this._state===1)for(;w<M;){const b=g[w++];if(b===59){this._state=2,this._start();break}if(b<48||57<b)return void(this._state=3);this._id===-1&&(this._id=0),this._id=10*this._id+b-48}this._state===2&&M-w>0&&this._put(g,w,M)}}end(g,w=!0){if(this._state!==0){if(this._state!==3)if(this._state===1&&this._start(),this._active.length){let M=!1,b=this._active.length-1,d=!1;if(this._stack.paused&&(b=this._stack.loopPosition-1,M=w,d=this._stack.fallThrough,this._stack.paused=!1),!d&&M===!1){for(;b>=0&&(M=this._active[b].end(g),M!==!0);b--)if(M instanceof Promise)return this._stack.paused=!0,this._stack.loopPosition=b,this._stack.fallThrough=!1,M;b--}for(;b>=0;b--)if(M=this._active[b].end(!1),M instanceof Promise)return this._stack.paused=!0,this._stack.loopPosition=b,this._stack.fallThrough=!0,M}else this._handlerFb(this._id,"END",g);this._active=u,this._id=-1,this._state=0}}},c.OscHandler=class{constructor(g){this._handler=g,this._data="",this._hitLimit=!1}start(){this._data="",this._hitLimit=!1}put(g,w,M){this._hitLimit||(this._data+=(0,_.utf32ToString)(g,w,M),this._data.length>m.PAYLOAD_LIMIT&&(this._data="",this._hitLimit=!0))}end(g){let w=!1;if(this._hitLimit)w=!1;else if(g&&(w=this._handler(this._data),w instanceof Promise))return w.then((M=>(this._data="",this._hitLimit=!1,M)));return this._data="",this._hitLimit=!1,w}}},8742:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.Params=void 0;const f=2147483647;class m{static fromArray(u){const g=new m;if(!u.length)return g;for(let w=Array.isArray(u[0])?1:0;w<u.length;++w){const M=u[w];if(Array.isArray(M))for(let b=0;b<M.length;++b)g.addSubParam(M[b]);else g.addParam(M)}return g}constructor(u=32,g=32){if(this.maxLength=u,this.maxSubParamsLength=g,g>256)throw new Error("maxSubParamsLength must not be greater than 256");this.params=new Int32Array(u),this.length=0,this._subParams=new Int32Array(g),this._subParamsLength=0,this._subParamsIdx=new Uint16Array(u),this._rejectDigits=!1,this._rejectSubDigits=!1,this._digitIsSub=!1}clone(){const u=new m(this.maxLength,this.maxSubParamsLength);return u.params.set(this.params),u.length=this.length,u._subParams.set(this._subParams),u._subParamsLength=this._subParamsLength,u._subParamsIdx.set(this._subParamsIdx),u._rejectDigits=this._rejectDigits,u._rejectSubDigits=this._rejectSubDigits,u._digitIsSub=this._digitIsSub,u}toArray(){const u=[];for(let g=0;g<this.length;++g){u.push(this.params[g]);const w=this._subParamsIdx[g]>>8,M=255&this._subParamsIdx[g];M-w>0&&u.push(Array.prototype.slice.call(this._subParams,w,M))}return u}reset(){this.length=0,this._subParamsLength=0,this._rejectDigits=!1,this._rejectSubDigits=!1,this._digitIsSub=!1}addParam(u){if(this._digitIsSub=!1,this.length>=this.maxLength)this._rejectDigits=!0;else{if(u<-1)throw new Error("values lesser than -1 are not allowed");this._subParamsIdx[this.length]=this._subParamsLength<<8|this._subParamsLength,this.params[this.length++]=u>f?f:u}}addSubParam(u){if(this._digitIsSub=!0,this.length)if(this._rejectDigits||this._subParamsLength>=this.maxSubParamsLength)this._rejectSubDigits=!0;else{if(u<-1)throw new Error("values lesser than -1 are not allowed");this._subParams[this._subParamsLength++]=u>f?f:u,this._subParamsIdx[this.length-1]++}}hasSubParams(u){return(255&this._subParamsIdx[u])-(this._subParamsIdx[u]>>8)>0}getSubParams(u){const g=this._subParamsIdx[u]>>8,w=255&this._subParamsIdx[u];return w-g>0?this._subParams.subarray(g,w):null}getSubParamsAll(){const u={};for(let g=0;g<this.length;++g){const w=this._subParamsIdx[g]>>8,M=255&this._subParamsIdx[g];M-w>0&&(u[g]=this._subParams.slice(w,M))}return u}addDigit(u){let g;if(this._rejectDigits||!(g=this._digitIsSub?this._subParamsLength:this.length)||this._digitIsSub&&this._rejectSubDigits)return;const w=this._digitIsSub?this._subParams:this.params,M=w[g-1];w[g-1]=~M?Math.min(10*M+u,f):u}}c.Params=m},5741:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.AddonManager=void 0,c.AddonManager=class{constructor(){this._addons=[]}dispose(){for(let f=this._addons.length-1;f>=0;f--)this._addons[f].instance.dispose()}loadAddon(f,m){const _={instance:m,dispose:m.dispose,isDisposed:!1};this._addons.push(_),m.dispose=()=>this._wrappedAddonDispose(_),m.activate(f)}_wrappedAddonDispose(f){if(f.isDisposed)return;let m=-1;for(let _=0;_<this._addons.length;_++)if(this._addons[_]===f){m=_;break}if(m===-1)throw new Error("Could not dispose an addon that has not been loaded");f.isDisposed=!0,f.dispose.apply(f.instance),this._addons.splice(m,1)}}},8771:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferApiView=void 0;const m=f(3785),_=f(511);c.BufferApiView=class{constructor(u,g){this._buffer=u,this.type=g}init(u){return this._buffer=u,this}get cursorY(){return this._buffer.y}get cursorX(){return this._buffer.x}get viewportY(){return this._buffer.ydisp}get baseY(){return this._buffer.ybase}get length(){return this._buffer.lines.length}getLine(u){const g=this._buffer.lines.get(u);if(g)return new m.BufferLineApiView(g)}getNullCell(){return new _.CellData}}},3785:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferLineApiView=void 0;const m=f(511);c.BufferLineApiView=class{constructor(_){this._line=_}get isWrapped(){return this._line.isWrapped}get length(){return this._line.length}getCell(_,u){if(!(_<0||_>=this._line.length))return u?(this._line.loadCell(_,u),u):this._line.loadCell(_,new m.CellData)}translateToString(_,u,g){return this._line.translateToString(_,u,g)}}},8285:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.BufferNamespaceApi=void 0;const m=f(8771),_=f(8460),u=f(844);class g extends u.Disposable{constructor(M){super(),this._core=M,this._onBufferChange=this.register(new _.EventEmitter),this.onBufferChange=this._onBufferChange.event,this._normal=new m.BufferApiView(this._core.buffers.normal,"normal"),this._alternate=new m.BufferApiView(this._core.buffers.alt,"alternate"),this._core.buffers.onBufferActivate((()=>this._onBufferChange.fire(this.active)))}get active(){if(this._core.buffers.active===this._core.buffers.normal)return this.normal;if(this._core.buffers.active===this._core.buffers.alt)return this.alternate;throw new Error("Active buffer is neither normal nor alternate")}get normal(){return this._normal.init(this._core.buffers.normal)}get alternate(){return this._alternate.init(this._core.buffers.alt)}}c.BufferNamespaceApi=g},7975:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.ParserApi=void 0,c.ParserApi=class{constructor(f){this._core=f}registerCsiHandler(f,m){return this._core.registerCsiHandler(f,(_=>m(_.toArray())))}addCsiHandler(f,m){return this.registerCsiHandler(f,m)}registerDcsHandler(f,m){return this._core.registerDcsHandler(f,((_,u)=>m(_,u.toArray())))}addDcsHandler(f,m){return this.registerDcsHandler(f,m)}registerEscHandler(f,m){return this._core.registerEscHandler(f,m)}addEscHandler(f,m){return this.registerEscHandler(f,m)}registerOscHandler(f,m){return this._core.registerOscHandler(f,m)}addOscHandler(f,m){return this.registerOscHandler(f,m)}}},7090:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.UnicodeApi=void 0,c.UnicodeApi=class{constructor(f){this._core=f}register(f){this._core.unicodeService.register(f)}get versions(){return this._core.unicodeService.versions}get activeVersion(){return this._core.unicodeService.activeVersion}set activeVersion(f){this._core.unicodeService.activeVersion=f}}},744:function(z,c,f){var m=this&&this.__decorate||function(d,l,o,h){var v,T=arguments.length,S=T<3?l:h===null?h=Object.getOwnPropertyDescriptor(l,o):h;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")S=Reflect.decorate(d,l,o,h);else for(var C=d.length-1;C>=0;C--)(v=d[C])&&(S=(T<3?v(S):T>3?v(l,o,S):v(l,o))||S);return T>3&&S&&Object.defineProperty(l,o,S),S},_=this&&this.__param||function(d,l){return function(o,h){l(o,h,d)}};Object.defineProperty(c,"__esModule",{value:!0}),c.BufferService=c.MINIMUM_ROWS=c.MINIMUM_COLS=void 0;const u=f(8460),g=f(844),w=f(5295),M=f(2585);c.MINIMUM_COLS=2,c.MINIMUM_ROWS=1;let b=c.BufferService=class extends g.Disposable{get buffer(){return this.buffers.active}constructor(d){super(),this.isUserScrolling=!1,this._onResize=this.register(new u.EventEmitter),this.onResize=this._onResize.event,this._onScroll=this.register(new u.EventEmitter),this.onScroll=this._onScroll.event,this.cols=Math.max(d.rawOptions.cols||0,c.MINIMUM_COLS),this.rows=Math.max(d.rawOptions.rows||0,c.MINIMUM_ROWS),this.buffers=this.register(new w.BufferSet(d,this))}resize(d,l){this.cols=d,this.rows=l,this.buffers.resize(d,l),this._onResize.fire({cols:d,rows:l})}reset(){this.buffers.reset(),this.isUserScrolling=!1}scroll(d,l=!1){const o=this.buffer;let h;h=this._cachedBlankLine,h&&h.length===this.cols&&h.getFg(0)===d.fg&&h.getBg(0)===d.bg||(h=o.getBlankLine(d,l),this._cachedBlankLine=h),h.isWrapped=l;const v=o.ybase+o.scrollTop,T=o.ybase+o.scrollBottom;if(o.scrollTop===0){const S=o.lines.isFull;T===o.lines.length-1?S?o.lines.recycle().copyFrom(h):o.lines.push(h.clone()):o.lines.splice(T+1,0,h.clone()),S?this.isUserScrolling&&(o.ydisp=Math.max(o.ydisp-1,0)):(o.ybase++,this.isUserScrolling||o.ydisp++)}else{const S=T-v+1;o.lines.shiftElements(v+1,S-1,-1),o.lines.set(T,h.clone())}this.isUserScrolling||(o.ydisp=o.ybase),this._onScroll.fire(o.ydisp)}scrollLines(d,l,o){const h=this.buffer;if(d<0){if(h.ydisp===0)return;this.isUserScrolling=!0}else d+h.ydisp>=h.ybase&&(this.isUserScrolling=!1);const v=h.ydisp;h.ydisp=Math.max(Math.min(h.ydisp+d,h.ybase),0),v!==h.ydisp&&(l||this._onScroll.fire(h.ydisp))}};c.BufferService=b=m([_(0,M.IOptionsService)],b)},7994:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.CharsetService=void 0,c.CharsetService=class{constructor(){this.glevel=0,this._charsets=[]}reset(){this.charset=void 0,this._charsets=[],this.glevel=0}setgLevel(f){this.glevel=f,this.charset=this._charsets[f]}setgCharset(f,m){this._charsets[f]=m,this.glevel===f&&(this.charset=m)}}},1753:function(z,c,f){var m=this&&this.__decorate||function(h,v,T,S){var C,y=arguments.length,D=y<3?v:S===null?S=Object.getOwnPropertyDescriptor(v,T):S;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")D=Reflect.decorate(h,v,T,S);else for(var $=h.length-1;$>=0;$--)(C=h[$])&&(D=(y<3?C(D):y>3?C(v,T,D):C(v,T))||D);return y>3&&D&&Object.defineProperty(v,T,D),D},_=this&&this.__param||function(h,v){return function(T,S){v(T,S,h)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CoreMouseService=void 0;const u=f(2585),g=f(8460),w=f(844),M={NONE:{events:0,restrict:()=>!1},X10:{events:1,restrict:h=>h.button!==4&&h.action===1&&(h.ctrl=!1,h.alt=!1,h.shift=!1,!0)},VT200:{events:19,restrict:h=>h.action!==32},DRAG:{events:23,restrict:h=>h.action!==32||h.button!==3},ANY:{events:31,restrict:h=>!0}};function b(h,v){let T=(h.ctrl?16:0)|(h.shift?4:0)|(h.alt?8:0);return h.button===4?(T|=64,T|=h.action):(T|=3&h.button,4&h.button&&(T|=64),8&h.button&&(T|=128),h.action===32?T|=32:h.action!==0||v||(T|=3)),T}const d=String.fromCharCode,l={DEFAULT:h=>{const v=[b(h,!1)+32,h.col+32,h.row+32];return v[0]>255||v[1]>255||v[2]>255?"":`\x1B[M${d(v[0])}${d(v[1])}${d(v[2])}`},SGR:h=>{const v=h.action===0&&h.button!==4?"m":"M";return`\x1B[<${b(h,!0)};${h.col};${h.row}${v}`},SGR_PIXELS:h=>{const v=h.action===0&&h.button!==4?"m":"M";return`\x1B[<${b(h,!0)};${h.x};${h.y}${v}`}};let o=c.CoreMouseService=class extends w.Disposable{constructor(h,v){super(),this._bufferService=h,this._coreService=v,this._protocols={},this._encodings={},this._activeProtocol="",this._activeEncoding="",this._lastEvent=null,this._onProtocolChange=this.register(new g.EventEmitter),this.onProtocolChange=this._onProtocolChange.event;for(const T of Object.keys(M))this.addProtocol(T,M[T]);for(const T of Object.keys(l))this.addEncoding(T,l[T]);this.reset()}addProtocol(h,v){this._protocols[h]=v}addEncoding(h,v){this._encodings[h]=v}get activeProtocol(){return this._activeProtocol}get areMouseEventsActive(){return this._protocols[this._activeProtocol].events!==0}set activeProtocol(h){if(!this._protocols[h])throw new Error(`unknown protocol "${h}"`);this._activeProtocol=h,this._onProtocolChange.fire(this._protocols[h].events)}get activeEncoding(){return this._activeEncoding}set activeEncoding(h){if(!this._encodings[h])throw new Error(`unknown encoding "${h}"`);this._activeEncoding=h}reset(){this.activeProtocol="NONE",this.activeEncoding="DEFAULT",this._lastEvent=null}triggerMouseEvent(h){if(h.col<0||h.col>=this._bufferService.cols||h.row<0||h.row>=this._bufferService.rows||h.button===4&&h.action===32||h.button===3&&h.action!==32||h.button!==4&&(h.action===2||h.action===3)||(h.col++,h.row++,h.action===32&&this._lastEvent&&this._equalEvents(this._lastEvent,h,this._activeEncoding==="SGR_PIXELS"))||!this._protocols[this._activeProtocol].restrict(h))return!1;const v=this._encodings[this._activeEncoding](h);return v&&(this._activeEncoding==="DEFAULT"?this._coreService.triggerBinaryEvent(v):this._coreService.triggerDataEvent(v,!0)),this._lastEvent=h,!0}explainEvents(h){return{down:!!(1&h),up:!!(2&h),drag:!!(4&h),move:!!(8&h),wheel:!!(16&h)}}_equalEvents(h,v,T){if(T){if(h.x!==v.x||h.y!==v.y)return!1}else if(h.col!==v.col||h.row!==v.row)return!1;return h.button===v.button&&h.action===v.action&&h.ctrl===v.ctrl&&h.alt===v.alt&&h.shift===v.shift}};c.CoreMouseService=o=m([_(0,u.IBufferService),_(1,u.ICoreService)],o)},6975:function(z,c,f){var m=this&&this.__decorate||function(o,h,v,T){var S,C=arguments.length,y=C<3?h:T===null?T=Object.getOwnPropertyDescriptor(h,v):T;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")y=Reflect.decorate(o,h,v,T);else for(var D=o.length-1;D>=0;D--)(S=o[D])&&(y=(C<3?S(y):C>3?S(h,v,y):S(h,v))||y);return C>3&&y&&Object.defineProperty(h,v,y),y},_=this&&this.__param||function(o,h){return function(v,T){h(v,T,o)}};Object.defineProperty(c,"__esModule",{value:!0}),c.CoreService=void 0;const u=f(1439),g=f(8460),w=f(844),M=f(2585),b=Object.freeze({insertMode:!1}),d=Object.freeze({applicationCursorKeys:!1,applicationKeypad:!1,bracketedPasteMode:!1,origin:!1,reverseWraparound:!1,sendFocus:!1,wraparound:!0});let l=c.CoreService=class extends w.Disposable{constructor(o,h,v){super(),this._bufferService=o,this._logService=h,this._optionsService=v,this.isCursorInitialized=!1,this.isCursorHidden=!1,this._onData=this.register(new g.EventEmitter),this.onData=this._onData.event,this._onUserInput=this.register(new g.EventEmitter),this.onUserInput=this._onUserInput.event,this._onBinary=this.register(new g.EventEmitter),this.onBinary=this._onBinary.event,this._onRequestScrollToBottom=this.register(new g.EventEmitter),this.onRequestScrollToBottom=this._onRequestScrollToBottom.event,this.modes=(0,u.clone)(b),this.decPrivateModes=(0,u.clone)(d)}reset(){this.modes=(0,u.clone)(b),this.decPrivateModes=(0,u.clone)(d)}triggerDataEvent(o,h=!1){if(this._optionsService.rawOptions.disableStdin)return;const v=this._bufferService.buffer;h&&this._optionsService.rawOptions.scrollOnUserInput&&v.ybase!==v.ydisp&&this._onRequestScrollToBottom.fire(),h&&this._onUserInput.fire(),this._logService.debug(`sending data "${o}"`,(()=>o.split("").map((T=>T.charCodeAt(0))))),this._onData.fire(o)}triggerBinaryEvent(o){this._optionsService.rawOptions.disableStdin||(this._logService.debug(`sending binary "${o}"`,(()=>o.split("").map((h=>h.charCodeAt(0))))),this._onBinary.fire(o))}};c.CoreService=l=m([_(0,M.IBufferService),_(1,M.ILogService),_(2,M.IOptionsService)],l)},9074:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.DecorationService=void 0;const m=f(8055),_=f(8460),u=f(844),g=f(6106);let w=0,M=0;class b extends u.Disposable{get decorations(){return this._decorations.values()}constructor(){super(),this._decorations=new g.SortedList((o=>o==null?void 0:o.marker.line)),this._onDecorationRegistered=this.register(new _.EventEmitter),this.onDecorationRegistered=this._onDecorationRegistered.event,this._onDecorationRemoved=this.register(new _.EventEmitter),this.onDecorationRemoved=this._onDecorationRemoved.event,this.register((0,u.toDisposable)((()=>this.reset())))}registerDecoration(o){if(o.marker.isDisposed)return;const h=new d(o);if(h){const v=h.marker.onDispose((()=>h.dispose()));h.onDispose((()=>{h&&(this._decorations.delete(h)&&this._onDecorationRemoved.fire(h),v.dispose())})),this._decorations.insert(h),this._onDecorationRegistered.fire(h)}return h}reset(){for(const o of this._decorations.values())o.dispose();this._decorations.clear()}*getDecorationsAtCell(o,h,v){let T=0,S=0;for(const C of this._decorations.getKeyIterator(h))T=C.options.x??0,S=T+(C.options.width??1),o>=T&&o<S&&(!v||(C.options.layer??"bottom")===v)&&(yield C)}forEachDecorationAtCell(o,h,v,T){this._decorations.forEachByKey(h,(S=>{w=S.options.x??0,M=w+(S.options.width??1),o>=w&&o<M&&(!v||(S.options.layer??"bottom")===v)&&T(S)}))}}c.DecorationService=b;class d extends u.Disposable{get isDisposed(){return this._isDisposed}get backgroundColorRGB(){return this._cachedBg===null&&(this.options.backgroundColor?this._cachedBg=m.css.toColor(this.options.backgroundColor):this._cachedBg=void 0),this._cachedBg}get foregroundColorRGB(){return this._cachedFg===null&&(this.options.foregroundColor?this._cachedFg=m.css.toColor(this.options.foregroundColor):this._cachedFg=void 0),this._cachedFg}constructor(o){super(),this.options=o,this.onRenderEmitter=this.register(new _.EventEmitter),this.onRender=this.onRenderEmitter.event,this._onDispose=this.register(new _.EventEmitter),this.onDispose=this._onDispose.event,this._cachedBg=null,this._cachedFg=null,this.marker=o.marker,this.options.overviewRulerOptions&&!this.options.overviewRulerOptions.position&&(this.options.overviewRulerOptions.position="full")}dispose(){this._onDispose.fire(),super.dispose()}}},4348:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.InstantiationService=c.ServiceCollection=void 0;const m=f(2585),_=f(8343);class u{constructor(...w){this._entries=new Map;for(const[M,b]of w)this.set(M,b)}set(w,M){const b=this._entries.get(w);return this._entries.set(w,M),b}forEach(w){for(const[M,b]of this._entries.entries())w(M,b)}has(w){return this._entries.has(w)}get(w){return this._entries.get(w)}}c.ServiceCollection=u,c.InstantiationService=class{constructor(){this._services=new u,this._services.set(m.IInstantiationService,this)}setService(g,w){this._services.set(g,w)}getService(g){return this._services.get(g)}createInstance(g,...w){const M=(0,_.getServiceDependencies)(g).sort(((l,o)=>l.index-o.index)),b=[];for(const l of M){const o=this._services.get(l.id);if(!o)throw new Error(`[createInstance] ${g.name} depends on UNKNOWN service ${l.id}.`);b.push(o)}const d=M.length>0?M[0].index:w.length;if(w.length!==d)throw new Error(`[createInstance] First service dependency of ${g.name} at position ${d+1} conflicts with ${w.length} static arguments`);return new g(...w,...b)}}},7866:function(z,c,f){var m=this&&this.__decorate||function(d,l,o,h){var v,T=arguments.length,S=T<3?l:h===null?h=Object.getOwnPropertyDescriptor(l,o):h;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")S=Reflect.decorate(d,l,o,h);else for(var C=d.length-1;C>=0;C--)(v=d[C])&&(S=(T<3?v(S):T>3?v(l,o,S):v(l,o))||S);return T>3&&S&&Object.defineProperty(l,o,S),S},_=this&&this.__param||function(d,l){return function(o,h){l(o,h,d)}};Object.defineProperty(c,"__esModule",{value:!0}),c.traceCall=c.setTraceLogger=c.LogService=void 0;const u=f(844),g=f(2585),w={trace:g.LogLevelEnum.TRACE,debug:g.LogLevelEnum.DEBUG,info:g.LogLevelEnum.INFO,warn:g.LogLevelEnum.WARN,error:g.LogLevelEnum.ERROR,off:g.LogLevelEnum.OFF};let M,b=c.LogService=class extends u.Disposable{get logLevel(){return this._logLevel}constructor(d){super(),this._optionsService=d,this._logLevel=g.LogLevelEnum.OFF,this._updateLogLevel(),this.register(this._optionsService.onSpecificOptionChange("logLevel",(()=>this._updateLogLevel()))),M=this}_updateLogLevel(){this._logLevel=w[this._optionsService.rawOptions.logLevel]}_evalLazyOptionalParams(d){for(let l=0;l<d.length;l++)typeof d[l]=="function"&&(d[l]=d[l]())}_log(d,l,o){this._evalLazyOptionalParams(o),d.call(console,(this._optionsService.options.logger?"":"xterm.js: ")+l,...o)}trace(d,...l){var o;this._logLevel<=g.LogLevelEnum.TRACE&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.trace.bind(this._optionsService.options.logger))??console.log,d,l)}debug(d,...l){var o;this._logLevel<=g.LogLevelEnum.DEBUG&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.debug.bind(this._optionsService.options.logger))??console.log,d,l)}info(d,...l){var o;this._logLevel<=g.LogLevelEnum.INFO&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.info.bind(this._optionsService.options.logger))??console.info,d,l)}warn(d,...l){var o;this._logLevel<=g.LogLevelEnum.WARN&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.warn.bind(this._optionsService.options.logger))??console.warn,d,l)}error(d,...l){var o;this._logLevel<=g.LogLevelEnum.ERROR&&this._log(((o=this._optionsService.options.logger)==null?void 0:o.error.bind(this._optionsService.options.logger))??console.error,d,l)}};c.LogService=b=m([_(0,g.IOptionsService)],b),c.setTraceLogger=function(d){M=d},c.traceCall=function(d,l,o){if(typeof o.value!="function")throw new Error("not supported");const h=o.value;o.value=function(...v){if(M.logLevel!==g.LogLevelEnum.TRACE)return h.apply(this,v);M.trace(`GlyphRenderer#${h.name}(${v.map((S=>JSON.stringify(S))).join(", ")})`);const T=h.apply(this,v);return M.trace(`GlyphRenderer#${h.name} return`,T),T}}},7302:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.OptionsService=c.DEFAULT_OPTIONS=void 0;const m=f(8460),_=f(844),u=f(6114);c.DEFAULT_OPTIONS={cols:80,rows:24,cursorBlink:!1,cursorStyle:"block",cursorWidth:1,cursorInactiveStyle:"outline",customGlyphs:!0,drawBoldTextInBrightColors:!0,documentOverride:null,fastScrollModifier:"alt",fastScrollSensitivity:5,fontFamily:"courier-new, courier, monospace",fontSize:15,fontWeight:"normal",fontWeightBold:"bold",ignoreBracketedPasteMode:!1,lineHeight:1,letterSpacing:0,linkHandler:null,logLevel:"info",logger:null,scrollback:1e3,scrollOnUserInput:!0,scrollSensitivity:1,screenReaderMode:!1,smoothScrollDuration:0,macOptionIsMeta:!1,macOptionClickForcesSelection:!1,minimumContrastRatio:1,disableStdin:!1,allowProposedApi:!1,allowTransparency:!1,tabStopWidth:8,theme:{},rescaleOverlappingGlyphs:!1,rightClickSelectsWord:u.isMac,windowOptions:{},windowsMode:!1,windowsPty:{},wordSeparator:" ()[]{}',\"`",altClickMovesCursor:!0,convertEol:!1,termName:"xterm",cancelEvents:!1,overviewRulerWidth:0};const g=["normal","bold","100","200","300","400","500","600","700","800","900"];class w extends _.Disposable{constructor(b){super(),this._onOptionChange=this.register(new m.EventEmitter),this.onOptionChange=this._onOptionChange.event;const d={...c.DEFAULT_OPTIONS};for(const l in b)if(l in d)try{const o=b[l];d[l]=this._sanitizeAndValidateOption(l,o)}catch(o){console.error(o)}this.rawOptions=d,this.options={...d},this._setupOptions(),this.register((0,_.toDisposable)((()=>{this.rawOptions.linkHandler=null,this.rawOptions.documentOverride=null})))}onSpecificOptionChange(b,d){return this.onOptionChange((l=>{l===b&&d(this.rawOptions[b])}))}onMultipleOptionChange(b,d){return this.onOptionChange((l=>{b.indexOf(l)!==-1&&d()}))}_setupOptions(){const b=l=>{if(!(l in c.DEFAULT_OPTIONS))throw new Error(`No option with key "${l}"`);return this.rawOptions[l]},d=(l,o)=>{if(!(l in c.DEFAULT_OPTIONS))throw new Error(`No option with key "${l}"`);o=this._sanitizeAndValidateOption(l,o),this.rawOptions[l]!==o&&(this.rawOptions[l]=o,this._onOptionChange.fire(l))};for(const l in this.rawOptions){const o={get:b.bind(this,l),set:d.bind(this,l)};Object.defineProperty(this.options,l,o)}}_sanitizeAndValidateOption(b,d){switch(b){case"cursorStyle":if(d||(d=c.DEFAULT_OPTIONS[b]),!(function(l){return l==="block"||l==="underline"||l==="bar"})(d))throw new Error(`"${d}" is not a valid value for ${b}`);break;case"wordSeparator":d||(d=c.DEFAULT_OPTIONS[b]);break;case"fontWeight":case"fontWeightBold":if(typeof d=="number"&&1<=d&&d<=1e3)break;d=g.includes(d)?d:c.DEFAULT_OPTIONS[b];break;case"cursorWidth":d=Math.floor(d);case"lineHeight":case"tabStopWidth":if(d<1)throw new Error(`${b} cannot be less than 1, value: ${d}`);break;case"minimumContrastRatio":d=Math.max(1,Math.min(21,Math.round(10*d)/10));break;case"scrollback":if((d=Math.min(d,4294967295))<0)throw new Error(`${b} cannot be less than 0, value: ${d}`);break;case"fastScrollSensitivity":case"scrollSensitivity":if(d<=0)throw new Error(`${b} cannot be less than or equal to 0, value: ${d}`);break;case"rows":case"cols":if(!d&&d!==0)throw new Error(`${b} must be numeric, value: ${d}`);break;case"windowsPty":d=d??{}}return d}}c.OptionsService=w},2660:function(z,c,f){var m=this&&this.__decorate||function(w,M,b,d){var l,o=arguments.length,h=o<3?M:d===null?d=Object.getOwnPropertyDescriptor(M,b):d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")h=Reflect.decorate(w,M,b,d);else for(var v=w.length-1;v>=0;v--)(l=w[v])&&(h=(o<3?l(h):o>3?l(M,b,h):l(M,b))||h);return o>3&&h&&Object.defineProperty(M,b,h),h},_=this&&this.__param||function(w,M){return function(b,d){M(b,d,w)}};Object.defineProperty(c,"__esModule",{value:!0}),c.OscLinkService=void 0;const u=f(2585);let g=c.OscLinkService=class{constructor(w){this._bufferService=w,this._nextId=1,this._entriesWithId=new Map,this._dataByLinkId=new Map}registerLink(w){const M=this._bufferService.buffer;if(w.id===void 0){const v=M.addMarker(M.ybase+M.y),T={data:w,id:this._nextId++,lines:[v]};return v.onDispose((()=>this._removeMarkerFromLink(T,v))),this._dataByLinkId.set(T.id,T),T.id}const b=w,d=this._getEntryIdKey(b),l=this._entriesWithId.get(d);if(l)return this.addLineToLink(l.id,M.ybase+M.y),l.id;const o=M.addMarker(M.ybase+M.y),h={id:this._nextId++,key:this._getEntryIdKey(b),data:b,lines:[o]};return o.onDispose((()=>this._removeMarkerFromLink(h,o))),this._entriesWithId.set(h.key,h),this._dataByLinkId.set(h.id,h),h.id}addLineToLink(w,M){const b=this._dataByLinkId.get(w);if(b&&b.lines.every((d=>d.line!==M))){const d=this._bufferService.buffer.addMarker(M);b.lines.push(d),d.onDispose((()=>this._removeMarkerFromLink(b,d)))}}getLinkData(w){var M;return(M=this._dataByLinkId.get(w))==null?void 0:M.data}_getEntryIdKey(w){return`${w.id};;${w.uri}`}_removeMarkerFromLink(w,M){const b=w.lines.indexOf(M);b!==-1&&(w.lines.splice(b,1),w.lines.length===0&&(w.data.id!==void 0&&this._entriesWithId.delete(w.key),this._dataByLinkId.delete(w.id)))}};c.OscLinkService=g=m([_(0,u.IBufferService)],g)},8343:(z,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.createDecorator=c.getServiceDependencies=c.serviceRegistry=void 0;const f="di$target",m="di$dependencies";c.serviceRegistry=new Map,c.getServiceDependencies=function(_){return _[m]||[]},c.createDecorator=function(_){if(c.serviceRegistry.has(_))return c.serviceRegistry.get(_);const u=function(g,w,M){if(arguments.length!==3)throw new Error("@IServiceName-decorator can only be used to decorate a parameter");(function(b,d,l){d[f]===d?d[m].push({id:b,index:l}):(d[m]=[{id:b,index:l}],d[f]=d)})(u,g,M)};return u.toString=()=>_,c.serviceRegistry.set(_,u),u}},2585:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.IDecorationService=c.IUnicodeService=c.IOscLinkService=c.IOptionsService=c.ILogService=c.LogLevelEnum=c.IInstantiationService=c.ICharsetService=c.ICoreService=c.ICoreMouseService=c.IBufferService=void 0;const m=f(8343);var _;c.IBufferService=(0,m.createDecorator)("BufferService"),c.ICoreMouseService=(0,m.createDecorator)("CoreMouseService"),c.ICoreService=(0,m.createDecorator)("CoreService"),c.ICharsetService=(0,m.createDecorator)("CharsetService"),c.IInstantiationService=(0,m.createDecorator)("InstantiationService"),(function(u){u[u.TRACE=0]="TRACE",u[u.DEBUG=1]="DEBUG",u[u.INFO=2]="INFO",u[u.WARN=3]="WARN",u[u.ERROR=4]="ERROR",u[u.OFF=5]="OFF"})(_||(c.LogLevelEnum=_={})),c.ILogService=(0,m.createDecorator)("LogService"),c.IOptionsService=(0,m.createDecorator)("OptionsService"),c.IOscLinkService=(0,m.createDecorator)("OscLinkService"),c.IUnicodeService=(0,m.createDecorator)("UnicodeService"),c.IDecorationService=(0,m.createDecorator)("DecorationService")},1480:(z,c,f)=>{Object.defineProperty(c,"__esModule",{value:!0}),c.UnicodeService=void 0;const m=f(8460),_=f(225);class u{static extractShouldJoin(w){return(1&w)!=0}static extractWidth(w){return w>>1&3}static extractCharKind(w){return w>>3}static createPropertyValue(w,M,b=!1){return(16777215&w)<<3|(3&M)<<1|(b?1:0)}constructor(){this._providers=Object.create(null),this._active="",this._onChange=new m.EventEmitter,this.onChange=this._onChange.event;const w=new _.UnicodeV6;this.register(w),this._active=w.version,this._activeProvider=w}dispose(){this._onChange.dispose()}get versions(){return Object.keys(this._providers)}get activeVersion(){return this._active}set activeVersion(w){if(!this._providers[w])throw new Error(`unknown Unicode version "${w}"`);this._active=w,this._activeProvider=this._providers[w],this._onChange.fire(w)}register(w){this._providers[w.version]=w}wcwidth(w){return this._activeProvider.wcwidth(w)}getStringCellWidth(w){let M=0,b=0;const d=w.length;for(let l=0;l<d;++l){let o=w.charCodeAt(l);if(55296<=o&&o<=56319){if(++l>=d)return M+this.wcwidth(o);const T=w.charCodeAt(l);56320<=T&&T<=57343?o=1024*(o-55296)+T-56320+65536:M+=this.wcwidth(T)}const h=this.charProperties(o,b);let v=u.extractWidth(h);u.extractShouldJoin(h)&&(v-=u.extractWidth(b)),M+=v,b=h}return M}charProperties(w,M){return this._activeProvider.charProperties(w,M)}}c.UnicodeService=u}},E={};function O(z){var c=E[z];if(c!==void 0)return c.exports;var f=E[z]={exports:{}};return A[z].call(f.exports,f,f.exports,O),f.exports}var I={};return(()=>{var z=I;Object.defineProperty(z,"__esModule",{value:!0}),z.Terminal=void 0;const c=O(9042),f=O(3236),m=O(844),_=O(5741),u=O(8285),g=O(7975),w=O(7090),M=["cols","rows"];class b extends m.Disposable{constructor(l){super(),this._core=this.register(new f.Terminal(l)),this._addonManager=this.register(new _.AddonManager),this._publicOptions={...this._core.options};const o=v=>this._core.options[v],h=(v,T)=>{this._checkReadonlyOptions(v),this._core.options[v]=T};for(const v in this._core.options){const T={get:o.bind(this,v),set:h.bind(this,v)};Object.defineProperty(this._publicOptions,v,T)}}_checkReadonlyOptions(l){if(M.includes(l))throw new Error(`Option "${l}" can only be set in the constructor`)}_checkProposedApi(){if(!this._core.optionsService.rawOptions.allowProposedApi)throw new Error("You must set the allowProposedApi option to true to use proposed API")}get onBell(){return this._core.onBell}get onBinary(){return this._core.onBinary}get onCursorMove(){return this._core.onCursorMove}get onData(){return this._core.onData}get onKey(){return this._core.onKey}get onLineFeed(){return this._core.onLineFeed}get onRender(){return this._core.onRender}get onResize(){return this._core.onResize}get onScroll(){return this._core.onScroll}get onSelectionChange(){return this._core.onSelectionChange}get onTitleChange(){return this._core.onTitleChange}get onWriteParsed(){return this._core.onWriteParsed}get element(){return this._core.element}get parser(){return this._parser||(this._parser=new g.ParserApi(this._core)),this._parser}get unicode(){return this._checkProposedApi(),new w.UnicodeApi(this._core)}get textarea(){return this._core.textarea}get rows(){return this._core.rows}get cols(){return this._core.cols}get buffer(){return this._buffer||(this._buffer=this.register(new u.BufferNamespaceApi(this._core))),this._buffer}get markers(){return this._checkProposedApi(),this._core.markers}get modes(){const l=this._core.coreService.decPrivateModes;let o="none";switch(this._core.coreMouseService.activeProtocol){case"X10":o="x10";break;case"VT200":o="vt200";break;case"DRAG":o="drag";break;case"ANY":o="any"}return{applicationCursorKeysMode:l.applicationCursorKeys,applicationKeypadMode:l.applicationKeypad,bracketedPasteMode:l.bracketedPasteMode,insertMode:this._core.coreService.modes.insertMode,mouseTrackingMode:o,originMode:l.origin,reverseWraparoundMode:l.reverseWraparound,sendFocusMode:l.sendFocus,wraparoundMode:l.wraparound}}get options(){return this._publicOptions}set options(l){for(const o in l)this._publicOptions[o]=l[o]}blur(){this._core.blur()}focus(){this._core.focus()}input(l,o=!0){this._core.input(l,o)}resize(l,o){this._verifyIntegers(l,o),this._core.resize(l,o)}open(l){this._core.open(l)}attachCustomKeyEventHandler(l){this._core.attachCustomKeyEventHandler(l)}attachCustomWheelEventHandler(l){this._core.attachCustomWheelEventHandler(l)}registerLinkProvider(l){return this._core.registerLinkProvider(l)}registerCharacterJoiner(l){return this._checkProposedApi(),this._core.registerCharacterJoiner(l)}deregisterCharacterJoiner(l){this._checkProposedApi(),this._core.deregisterCharacterJoiner(l)}registerMarker(l=0){return this._verifyIntegers(l),this._core.registerMarker(l)}registerDecoration(l){return this._checkProposedApi(),this._verifyPositiveIntegers(l.x??0,l.width??0,l.height??0),this._core.registerDecoration(l)}hasSelection(){return this._core.hasSelection()}select(l,o,h){this._verifyIntegers(l,o,h),this._core.select(l,o,h)}getSelection(){return this._core.getSelection()}getSelectionPosition(){return this._core.getSelectionPosition()}clearSelection(){this._core.clearSelection()}selectAll(){this._core.selectAll()}selectLines(l,o){this._verifyIntegers(l,o),this._core.selectLines(l,o)}dispose(){super.dispose()}scrollLines(l){this._verifyIntegers(l),this._core.scrollLines(l)}scrollPages(l){this._verifyIntegers(l),this._core.scrollPages(l)}scrollToTop(){this._core.scrollToTop()}scrollToBottom(){this._core.scrollToBottom()}scrollToLine(l){this._verifyIntegers(l),this._core.scrollToLine(l)}clear(){this._core.clear()}write(l,o){this._core.write(l,o)}writeln(l,o){this._core.write(l),this._core.write(`\r
`,o)}paste(l){this._core.paste(l)}refresh(l,o){this._verifyIntegers(l,o),this._core.refresh(l,o)}reset(){this._core.reset()}clearTextureAtlas(){this._core.clearTextureAtlas()}loadAddon(l){this._addonManager.loadAddon(this,l)}static get strings(){return c}_verifyIntegers(...l){for(const o of l)if(o===1/0||isNaN(o)||o%1!=0)throw new Error("This API only accepts integers")}_verifyPositiveIntegers(...l){for(const o of l)if(o&&(o===1/0||isNaN(o)||o%1!=0||o<0))throw new Error("This API only accepts positive integers")}}z.Terminal=b})(),I})()))})($u)),$u.exports}var H2=B2(),Iu={exports:{}},T0;function U2(){return T0||(T0=1,(function(p,x){(function(A,E){p.exports=E()})(self,(()=>(()=>{var A={};return(()=>{var E=A;Object.defineProperty(E,"__esModule",{value:!0}),E.FitAddon=void 0,E.FitAddon=class{activate(O){this._terminal=O}dispose(){}fit(){const O=this.proposeDimensions();if(!O||!this._terminal||isNaN(O.cols)||isNaN(O.rows))return;const I=this._terminal._core;this._terminal.rows===O.rows&&this._terminal.cols===O.cols||(I._renderService.clear(),this._terminal.resize(O.cols,O.rows))}proposeDimensions(){if(!this._terminal||!this._terminal.element||!this._terminal.element.parentElement)return;const O=this._terminal._core,I=O._renderService.dimensions;if(I.css.cell.width===0||I.css.cell.height===0)return;const z=this._terminal.options.scrollback===0?0:O.viewport.scrollBarWidth,c=window.getComputedStyle(this._terminal.element.parentElement),f=parseInt(c.getPropertyValue("height")),m=Math.max(0,parseInt(c.getPropertyValue("width"))),_=window.getComputedStyle(this._terminal.element),u=f-(parseInt(_.getPropertyValue("padding-top"))+parseInt(_.getPropertyValue("padding-bottom"))),g=m-(parseInt(_.getPropertyValue("padding-right"))+parseInt(_.getPropertyValue("padding-left")))-z;return{cols:Math.max(2,Math.floor(g/I.css.cell.width)),rows:Math.max(1,Math.floor(u/I.css.cell.height))}}}})(),A})()))})(Iu)),Iu.exports}var $2=U2();const M0={background:"#0f1116",foreground:"#eceef2",cursor:"#d97757"},A0={background:"#fafafa",foreground:"#18181b",cursor:"#c96442",selectionBackground:"rgba(201, 100, 66, 0.18)"},I2=({rpc:p,allowPTY:x,scopes:A,activeRootId:E,theme:O="light"})=>{const[I,z]=R.useState(!1),[c,f]=R.useState([]),[m,_]=R.useState(""),[u,g]=R.useState(""),w=R.useRef(null),M=R.useRef(new Map);R.useEffect(()=>{if(p)return p.onNotification(l=>{if(l.method==="pty.output"){const{session_id:o,data_b64:h}=l.params||{},v=M.current.get(o);if(v&&h){const T=atob(h),S=new Uint8Array(T.length);for(let C=0;C<T.length;C++)S[C]=T.charCodeAt(C);v.term.write(S)}}else if(l.method==="pty.exit"){const{session_id:o,exit_code:h}=l.params||{},v=M.current.get(o);v&&v.term.writeln(`\r
[process exited with code ${h??0}]`)}})},[p]),R.useEffect(()=>{const l=O==="light"?A0:M0;M.current.forEach(({term:o})=>{o.options.theme=l})},[O]),R.useEffect(()=>{if(!I||!m||!w.current)return;const l=M.current.get(m);if(!l)return;const o=w.current;o.innerHTML="",l.term.open(o),l.fit.fit(),l.term.focus();const h=new ResizeObserver(()=>{l.fit.fit(),p==null||p.call("pty.resize",{session_id:m,cols:l.term.cols,rows:l.term.rows}).catch(()=>{})});return h.observe(o),()=>h.disconnect()},[I,m,p]);const b=async l=>{if(p){g(""),z(!0);try{const o=await p.call("pty.open",{scope:l,root_id:E,cols:110,rows:22}),h=new H2.Terminal({fontFamily:'"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',fontSize:12.5,cursorBlink:!0,theme:O==="light"?A0:M0}),v=new $2.FitAddon;h.loadAddon(v),h.onData(S=>{const C=new TextEncoder().encode(S);let y="";for(let D=0;D<C.length;D++)y+=String.fromCharCode(C[D]);p.call("pty.input",{session_id:o.session_id,data_b64:btoa(y)}).catch(()=>{})}),M.current.set(o.session_id,{term:h,fit:v});const T=l==="windows"?"Windows: PowerShell":`${l.toUpperCase()}: bash`;f(S=>[...S,{sessionId:o.session_id,scope:o.scope,label:T}]),_(o.session_id)}catch(o){g(o.message||"Failed to open terminal")}}},d=async l=>{await(p==null?void 0:p.call("pty.close",{session_id:l}).catch(()=>{}));const o=M.current.get(l);o==null||o.term.dispose(),M.current.delete(l),f(h=>{var T;const v=h.filter(S=>S.sessionId!==l);return m===l&&_(((T=v[0])==null?void 0:T.sessionId)||""),v})};return a.jsxs("div",{className:"terminal-drawer",children:[a.jsxs("div",{className:"terminal-header",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,overflowX:"auto"},children:[a.jsxs("button",{className:"btn ghost",onClick:()=>z(l=>!l),style:{height:26},children:[a.jsx(Y0,{size:13}),"Terminal",I?a.jsx(Wo,{size:13}):a.jsx(z1,{size:13})]}),c.map(l=>a.jsxs("div",{className:`chip ${m===l.sessionId?"accent":""}`,style:{cursor:"pointer",paddingRight:4},onClick:()=>{_(l.sessionId),z(!0)},children:[a.jsx("span",{className:"mono",children:l.label}),a.jsx("button",{className:"btn ghost icon-only",style:{width:18,height:18},onClick:o=>{o.stopPropagation(),d(l.sessionId)},"aria-label":"Close terminal",children:a.jsx(Go,{size:11})})]},l.sessionId))]}),a.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:x?A.map(l=>a.jsxs("button",{className:"btn",style:{height:24,fontSize:11.5},onClick:()=>b(l.name),children:[a.jsx(fs,{size:12}),l.name==="windows"?"Windows: PowerShell":`${l.name.toUpperCase()}: Shell`]},l.name)):a.jsx("span",{className:"chip warn",children:"PTY disabled by host policy"})})]}),I&&a.jsx("div",{className:"terminal-body",style:{background:O==="light"?"#fafafa":"#0f1116"},children:u?a.jsx("div",{style:{padding:12,color:"var(--err)",fontSize:12.5},children:u}):c.length===0?a.jsx("div",{style:{padding:16,color:"var(--muted)",fontSize:12.5},children:"Click a scope button above to launch an interactive remote shell."}):a.jsx("div",{ref:w,style:{width:"100%",height:"100%"}})})]})},D0=232,qu=188,R0=360,q2=()=>{var W;const[p,x]=R.useState(()=>localStorage.getItem("reins_ui_theme")==="dark"?"dark":"light"),[A,E]=R.useState(()=>localStorage.getItem("reins_sidebar_collapsed")==="1"),[O,I]=R.useState(()=>{const ne=Number(localStorage.getItem("reins_sidebar_w"));return Number.isFinite(ne)&&ne>=qu&&ne<=R0?ne:D0}),[z,c]=R.useState(!1),[f,m]=R.useState({checked:!1,authenticated:!1,localMode:!1,userName:"",oauth:[]}),[_,u]=R.useState([]),[g,w]=R.useState(""),[M,b]=R.useState(null),[d,l]=R.useState(null),[o,h]=R.useState([]),[v,T]=R.useState(!1),[S,C]=R.useState("harnesses"),[y,D]=R.useState(""),[$,q]=R.useState(!1),[V,B]=R.useState(!1),[G,Q]=R.useState(!1),[te,le]=R.useState(null),[K,k]=R.useState(null),L=R.useRef(null),[F,X]=R.useState(null);R.useEffect(()=>{document.documentElement.setAttribute("data-theme",p),document.documentElement.classList.toggle("dark",p==="dark"),localStorage.setItem("reins_ui_theme",p)},[p]),R.useEffect(()=>{localStorage.setItem("reins_sidebar_collapsed",A?"1":"0")},[A]),R.useEffect(()=>{localStorage.setItem("reins_sidebar_w",String(O))},[O]),R.useEffect(()=>{const ne=ae=>{(ae.metaKey||ae.ctrlKey)&&ae.key.toLowerCase()==="k"?(ae.preventDefault(),B(be=>!be)):(ae.metaKey||ae.ctrlKey)&&ae.key.toLowerCase()==="b"&&(ae.preventDefault(),E(be=>!be))};return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[]);const ie=ne=>{if(A)return;ne.preventDefault();const ae=ne.clientX,be=O;c(!0);const ve=Ue=>{const Me=Math.min(R0,Math.max(qu,Math.round(be+(Ue.clientX-ae))));I(Me)},Ee=()=>{c(!1),window.removeEventListener("pointermove",ve),window.removeEventListener("pointerup",Ee)};window.addEventListener("pointermove",ve),window.addEventListener("pointerup",Ee)},H=ne=>{var Ue;l(ne);const ae=(Ue=ne.gpus)==null?void 0:Ue[0],be=ae&&ae.vram_total_mb>0?Math.round(ae.vram_used_mb/ae.vram_total_mb*100):0,ve=new Date((ne.timestamp||Math.floor(Date.now()/1e3))*1e3),Ee=`${ve.getHours().toString().padStart(2,"0")}:${ve.getMinutes().toString().padStart(2,"0")}:${ve.getSeconds().toString().padStart(2,"0")}`;h(Me=>[...Me.slice(-19),{label:Ee,cpu:ne.cpu_pct,vram:be}])},J=async()=>{var ne;try{const ae=await ii("/api/auth/me");m({checked:!0,authenticated:ae.authenticated,localMode:ae.local_mode,userName:((ne=ae.user)==null?void 0:ne.name)||"Owner",oauth:ae.oauth||[]}),ae.authenticated&&await Y()}catch{m({checked:!0,authenticated:!1,localMode:!1,userName:"",oauth:[]})}},Y=async ne=>{const be=(await ii("/api/hosts")).hosts||[];if(u(be),ne)w(ne);else if(!g&&be.length>0){const ve=be.find(Ee=>Ee.online)||be[0];w(ve.id)}};R.useEffect(()=>{if(window.location.hash.startsWith("#token=")){const ne=decodeURIComponent(window.location.hash.slice(7));ne&&localStorage.setItem("reins_token",ne),window.history.replaceState(null,"",window.location.pathname)}J()},[]),R.useEffect(()=>{var ve;if(!f.authenticated||!g)return;h([]),(ve=L.current)==null||ve.close();const ne=new Ib(g);L.current=ne,X(ne);const ae=ne.onConnectionChange(Ee=>{T(Ee),Ee&&(ne.call("host.info",{}).then(Ue=>{var Me;b(Ue),((Me=Ue.roots)==null?void 0:Me.length)>0&&D(Oe=>Ue.roots.some(Ie=>Ie.id===Oe)?Oe:Ue.roots[0].id)}).catch(()=>{}),ne.call("telemetry.snapshot",{}).then(Ue=>H(Ue)).catch(()=>{}))}),be=ne.onNotification(Ee=>{var Ue,Me;if(Ee.method==="telemetry.tick")H(Ee.params);else if(Ee.method==="relay.host_status"){const{online:Oe,host_info:Ie}=Ee.params||{};Ie&&(b(Ie),((Ue=Ie.roots)==null?void 0:Ue.length)>0&&D(Fe=>Ie.roots.some(Re=>Re.id===Fe)?Fe:Ie.roots[0].id)),u(Fe=>Fe.map(Re=>Re.id===g?{...Re,online:!!Oe}:Re))}else if(Ee.method==="roots.changed"){const Oe=((Me=Ee.params)==null?void 0:Me.roots)||[];b(Ie=>Ie&&{...Ie,roots:Oe})}});return()=>{ae(),be(),ne.close()}},[f.authenticated,g]);const P=async()=>{await ii("/api/auth/logout",{method:"POST"}).catch(()=>{}),localStorage.removeItem("reins_token"),m(ne=>({...ne,authenticated:!1}))};if(!f.checked)return a.jsx("div",{style:{display:"grid",placeItems:"center",height:"100%",color:"var(--muted)",fontSize:13},children:"Initializing OpenReins…"});if(!f.authenticated)return a.jsx(Jb,{oauthProviders:f.oauth,onAuthenticated:J});const N=_.find(ne=>ne.id===g),ce=(W=d==null?void 0:d.gpus)==null?void 0:W[0],Z=!!(N!=null&&N.online&&v),se=ne=>{C(ne),Q(!1)},fe=[{id:"harnesses",label:"AI Harnesses",icon:a.jsx(ed,{size:15})},{id:"workbench",label:"Files & Git",icon:a.jsx(td,{size:15})},{id:"entries",label:"Entry Points",icon:a.jsx(rd,{size:15})},{id:"roots",label:"Host & Roots",icon:a.jsx(sd,{size:15})}];return a.jsxs("div",{className:"app-shell",children:[a.jsx("div",{className:`sidebar-backdrop ${G?"open":""}`,onClick:()=>Q(!1)}),a.jsxs("aside",{className:`sidebar ${A?"collapsed":""} ${z?"resizing":""} ${G?"mobile-open":""}`,style:A?void 0:{width:O,minWidth:qu},children:[a.jsxs("div",{className:"sidebar-brand",children:[a.jsxs("div",{className:"brand-mark",children:[a.jsx("span",{style:{width:24,height:24,borderRadius:7,background:"var(--accent)",color:"#fff",display:"grid",placeItems:"center",fontWeight:750,fontSize:13,flexShrink:0},children:"R"}),!A&&a.jsx("span",{children:"OpenReins"})]}),!A&&a.jsx(St,{content:"Collapse sidebar",shortcut:"⌘B",side:"right",children:a.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:26,height:26},onClick:()=>E(!0),"aria-label":"Collapse sidebar",children:a.jsx(q0,{size:15})})})]}),!A&&a.jsxs("div",{className:"sidebar-section-label",children:[a.jsx("span",{children:"Workstations"}),a.jsx(St,{content:"Pair Workstation",side:"right",children:a.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:22,height:22},onClick:()=>q(!0),"aria-label":"Pair Device",children:a.jsx(fs,{size:14})})})]}),a.jsxs("div",{className:"host-list",children:[!A&&_.length===0&&a.jsx(tt,{variant:"primary",size:"sm",style:{margin:"4px 6px"},icon:a.jsx(fs,{size:13}),onClick:()=>q(!0),children:"Pair First Device"}),_.map(ne=>A?a.jsx(St,{content:`${ne.name} (${ne.online?"online":"offline"})`,side:"right",children:a.jsxs("button",{type:"button",className:`host-item ${ne.id===g?"active":""}`,style:{position:"relative"},"aria-label":ne.name,onClick:()=>{w(ne.id),Q(!1)},children:[a.jsx("span",{style:{fontWeight:650,fontSize:12.5},children:(ne.name||"H").slice(0,1).toUpperCase()}),a.jsx("span",{className:`status-dot ${ne.online?"online":""}`,style:{position:"absolute",right:5,bottom:5,width:6,height:6}})]})},ne.id):a.jsxs("button",{type:"button",className:`host-item ${ne.id===g?"active":""}`,onClick:()=>{w(ne.id),Q(!1)},children:[a.jsxs("div",{className:"host-row",children:[a.jsx("span",{className:`status-dot ${ne.online?"online":""}`}),a.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:ne.name})]}),a.jsx("div",{className:"scope-chips",children:(ne.scopes||[]).map(ae=>a.jsx("span",{className:"mono",style:{fontSize:10.5,color:"var(--muted)"},children:ae.name},ae.name))})]},ne.id))]}),!A&&a.jsx("div",{className:"sidebar-section-label",children:"Workspace"}),a.jsx("nav",{className:"nav-list",children:fe.map(ne=>A?a.jsx(St,{content:ne.label,side:"right",children:a.jsx("button",{type:"button",className:`nav-item ${S===ne.id?"active":""}`,"aria-label":ne.label,onClick:()=>se(ne.id),children:ne.icon})},ne.id):a.jsxs("button",{type:"button",className:`nav-item ${S===ne.id?"active":""}`,onClick:()=>se(ne.id),children:[ne.icon," ",ne.label]},ne.id))}),a.jsxs("div",{className:"sidebar-footer",children:[!A&&a.jsxs("div",{style:{minWidth:0},children:[a.jsx("div",{style:{fontSize:12.5,fontWeight:550,overflow:"hidden",textOverflow:"ellipsis"},children:f.userName}),a.jsx("div",{style:{fontSize:11,color:"var(--muted)"},children:f.localMode?"Local Mode":"Cloud Hub"})]}),a.jsx("div",{style:{display:"flex",gap:4},children:!f.localMode&&a.jsx(St,{content:"Sign out",side:A?"right":"top",children:a.jsx("button",{type:"button",className:"btn ghost icon-only",onClick:P,"aria-label":"Sign out",children:a.jsx(rb,{size:15})})})})]}),!A&&a.jsx("div",{className:"sidebar-resizer",role:"separator","aria-orientation":"vertical","aria-label":"Resize navigation sidebar",title:"Drag to resize · Double-click to reset",onPointerDown:ie,onDoubleClick:()=>I(D0)})]}),a.jsxs("div",{className:"main-area",children:[a.jsxs("header",{className:"topbar",children:[a.jsxs("div",{className:"topbar-left",children:[a.jsx("button",{type:"button",className:"btn ghost icon-only mobile-only",onClick:()=>Q(!0),"aria-label":"Open navigation",children:a.jsx(cb,{size:16})}),A&&a.jsx(St,{content:"Expand sidebar",shortcut:"⌘B",side:"bottom",children:a.jsx("button",{type:"button",className:"btn ghost icon-only",style:{width:28,height:28},onClick:()=>E(!1),"aria-label":"Expand sidebar",children:a.jsx(F0,{size:15})})}),a.jsx("span",{style:{fontWeight:600,fontSize:13.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(N==null?void 0:N.name)||"No Host Selected"}),a.jsx(at,{tone:Z?"success":"neutral",live:Z,dot:!Z,children:Z?"Online":"Offline"}),M&&a.jsxs("span",{className:"mono",style:{fontSize:11,color:"var(--muted)"},children:[M.os,"/",M.arch]})]}),a.jsxs("div",{className:"topbar-right",children:[d&&a.jsxs("div",{className:"telemetry-strip tabular mono",children:[a.jsxs("span",{children:[a.jsx(O0,{size:12,style:{verticalAlign:"-2px",marginRight:4}}),d.cpu_pct.toFixed(0),"%"]}),a.jsxs("span",{children:[d.mem_used_mb,"/",d.mem_total_mb,"M"]}),ce&&a.jsxs("span",{children:[ce.name.replace("NVIDIA GeForce ","")," ",ce.vram_used_mb,"/",ce.vram_total_mb,"M (",ce.util_pct,"% · ",ce.temp_c,"°C)"]})]}),a.jsx(ld,{size:"sm","aria-label":"Color theme",value:p,onChange:ne=>x(ne),options:[{value:"light",label:"Light",icon:a.jsx(K0,{size:12})},{value:"dark",label:"Dark",icon:a.jsx(I0,{size:12})}]}),a.jsx(St,{content:"Command Menu",shortcut:"⌘K",children:a.jsx(tt,{variant:"secondary",size:"sm",icon:a.jsx(nn,{size:13}),onClick:()=>B(!0),children:a.jsx("span",{className:"mono",style:{fontSize:11},children:"⌘K"})})})]})]}),a.jsxs("div",{className:"workspace-body",children:[S==="workbench"&&a.jsx(ly,{rpc:F,hostInfo:M,activeRootId:y,onSelectRoot:D,onOpenSearch:()=>B(!0),selectedJumpPath:te}),S==="harnesses"&&a.jsx(S2,{rpc:F,hostInfo:M,queuedPrompt:K}),S==="entries"&&a.jsx(O2,{hosts:_,activeHostId:g,hostInfo:M}),S==="roots"&&a.jsx(by,{rpc:F,hostInfo:M,telemetry:d,telemetryHistory:o,onHostUpdated:ne=>b(ne)}),a.jsx(I2,{rpc:F,allowPTY:(M==null?void 0:M.allow_pty)??!0,scopes:(M==null?void 0:M.scopes)||[],activeRootId:y,theme:p})]})]}),a.jsx(vx,{open:$,onClose:()=>q(!1),onPaired:ne=>Y(ne)}),a.jsx(Ax,{open:V,onClose:()=>B(!1),rpc:F,rootId:y,theme:p,onNavigateTab:ne=>se(ne),onOpenPair:()=>q(!0),onToggleTheme:()=>x(ne=>ne==="dark"?"light":"dark"),onSelectPath:(ne,ae)=>{se("workbench"),le({path:ne,isDir:ae})},onAskAssistant:ne=>{se("harnesses"),k({id:Date.now(),text:ne})}})]})};_1.createRoot(document.getElementById("root")).render(a.jsx(c1.StrictMode,{children:a.jsx(q2,{})}));
